#include <Arduino.h>
#include <WiFi.h>
#include <ESPAsyncWebServer.h>
#include <ArduinoJson.h>
#include <ESPmDNS.h>

// Custom Libraries
#include "DeviceManager.h"

// Wifi SSID and Password
constexpr const char *ESP32_SSID{"ESP32_HUB"};     // ESP 32 Wifi SSID
constexpr const char *ESP32_PASSWORD{"123456789"}; // ESP 32 Wifi Password
constexpr const char *SSID{""};         // Wifi Router SSID
constexpr const char *PASSWORD{""};     // Wifi Router Password

// Timeout for WiFi connection (in seconds)
const int WIFI_TIMEOUT = 20;

// Async Web Server
AsyncWebServer server(80);

// Device Manager
DeviceManager deviceManager;

void connectToWiFi();

// Routes Definitions
void handleRoot(AsyncWebServerRequest *request);
void handleGetDevices(AsyncWebServerRequest *request);
void handleAddDevices(AsyncWebServerRequest *request);
void handleNotFound(AsyncWebServerRequest *request);
void handleDeleteDevice(AsyncWebServerRequest *request);
void handleDeleteAllDevices(AsyncWebServerRequest *request);
void handleSetStatus(AsyncWebServerRequest *request);
void handleOptionRequest(AsyncWebServerRequest *request);

void setup()
{
    Serial.begin(921600); // Start serial communication
    while (!Serial)
    {
        ; // Wait for the serial port to be ready
    }

    // Now initialize device manager inside the setup
    deviceManager = DeviceManager{};

    // Connect to WiFi
    connectToWiFi();

    // Change ESP32 Wifi Mode
    WiFi.mode(WIFI_AP_STA);

    // Set Soft Configuration
    // WiFi.softAPConfig(IPAddress(192, 168, 100, 1), IPAddress(192, 168, 100, 1), IPAddress(255, 255, 255, 0));

    // Start the ESP32 as an Access Point
    // WiFi.softAP(ESP32_SSID, ESP32_PASSWORD);
    // Print the IP address of the ESP32
    // Serial.print("Access Point IP address: ");
    // Serial.println(WiFi.softAPIP().toString());

    // Set up mDNS responder
    if (MDNS.begin("esp32"))
    {
        Serial.println("MDNS responder started");
    }

    // Define routes
    server.on("/", HTTP_GET, handleRoot); // Route Route
    server.on("/api/devices", HTTP_GET, handleGetDevices);                // Get Devices Route
    server.on("/api/devices", HTTP_OPTIONS, handleOptionRequest);
    server.on("/api/devices", HTTP_POST, handleAddDevices);               // Add Devices Route
    server.on("/api/devices/all", HTTP_DELETE, handleDeleteAllDevices);   // Get Device Route
    server.on("/api/devices/*", HTTP_DELETE, handleDeleteDevice);         // Delete Device Route
    server.on("/api/device/status/*", HTTP_OPTIONS, handleOptionRequest); // Set Status Option Request
    server.on("/api/device/status/*", HTTP_PUT, handleSetStatus);         // Set Device State
    server.onNotFound(handleNotFound);                                    // If the requested route does not exist, send a 404 error response

    // Start the server
    server.begin();
    Serial.println("Web server started");
    Serial.println("Server Can Access IP Address: " + WiFi.localIP().toString() + " " + WiFi.softAPIP().toString());
}

void loop()
{
}

// Connect to Existing Wifi Network
void connectToWiFi()
{
    Serial.print("Connecting to WiFi...");
    WiFi.begin(SSID, PASSWORD);

    unsigned long startAttemptTime = millis();

    // Wait for connection or timeout
    while (WiFi.status() != WL_CONNECTED && millis() - startAttemptTime < WIFI_TIMEOUT * 1000)
    {
        delay(500);
        Serial.print(".");
    }

    // Check if the connection was successful
    if (WiFi.status() != WL_CONNECTED)
    {
        Serial.println("\nFailed to connect to WiFi!");
        if (WiFi.status() == WL_NO_SSID_AVAIL)
        {
            Serial.println("Error: SSID not found. Please check your SSID.");
        }
        else if (WiFi.status() == WL_CONNECT_FAILED)
        {
            Serial.println("Error: Connection failed. Please check your password.");
        }
        else
        {
            Serial.println("Error: Unknown connection error.");
        }
    }
    else
    {
        Serial.println("\nWiFi connected!");
        Serial.println("Wifi IP address: " + WiFi.localIP().toString());
    }
}
void sendResponse(AsyncWebServerRequest *request, int code, String contentType, String message)
{
    AsyncWebServerResponse *response = request->beginResponse(code, contentType, message);
    response->addHeader("Access-Control-Allow-Origin", "*");
    response->addHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    response->addHeader("Access-Control-Allow-Headers", "Content-Type");
    request->send(response);
}

// Handle the root route
void handleRoot(AsyncWebServerRequest *request)
{
    sendResponse(request, 200, "text/plain", "ESP 32 Server is Running...");
}

// Handle the GET /api/devices route
void handleGetDevices(AsyncWebServerRequest *request)
{
    std::vector<Device> devices = deviceManager.getDevices();
    // Serial.println(devices.size());
    JsonDocument doc{}; // JSON
    JsonArray array = doc.to<JsonArray>();
    for (const Device &device : devices)
    {
        JsonObject deviceObject = array.add<JsonObject>();
        deviceObject["id"] = device.id;
        deviceObject["title"] = device.title;
        deviceObject["type"] = device.type;
        deviceObject["gpioPin"] = device.gpioPin;
        deviceObject["status"] = device.status;
    }
    String response{};
    serializeJson(doc, response);
    sendResponse(request, 200, " application/json", response);
}

// Handle the POST /api/devices route
void handleAddDevices(AsyncWebServerRequest *request)
{
    // Check if the request has a body
    if (request->hasParam("title", true) && request->hasParam("type", true) && request->hasParam("gpioPin", true))
    {
        // Get the body of the request
        String title = request->getParam("title", true)->value();
        String type = request->getParam("type", true)->value();
        int gpioPin = request->getParam("gpioPin", true)->value().toInt();
        // Create a new device
        Device device = deviceManager.addDevice(title, type, gpioPin);
        JsonDocument doc{};
        doc["id"] = device.id;
        doc["title"] = device.title;
        doc["type"] = device.type;
        doc["gpioPin"] = device.gpioPin;
        doc["status"] = device.status;
        String response{};
        serializeJson(doc, response);
        sendResponse(request, 201, "application/json", response);
    }
    else
    {
        sendResponse(request, 400, "application/json", "{\"message\":\"Missing required parameters\"}");
    }
}

// Handle the DELETE /api/devices/:id route
void handleDeleteDevice(AsyncWebServerRequest *request)
{
    // Check if the request has a parameter
    if (request->hasParam("id", true))
    {
        // Get the parameter value
        String id = request->getParam("id", true)->value();
        // Delete the device
        bool success = deviceManager.deleteDevice(id);
        if (success)
        {
            sendResponse(request, 200, "application/json", "{\"message\":\"Device deleted successfully\"}");
        }
        else
        {
            sendResponse(request, 404, "application/json", "{\"message\":\"Device not found\"}");
        }
    }
    else
    {
        sendResponse(request, 400, "application/json", "{\"message\":\"Missing required parameter: id\"}");
    }
}

// Handle the Set State Options request
void handleOptionRequest(AsyncWebServerRequest *request)
{
    AsyncWebServerResponse *response = request->beginResponse(200);
    response->addHeader("Access-Control-Allow-Origin", "*");
    response->addHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    response->addHeader("Access-Control-Allow-Headers", "Content-Type");
    request->send(response);
}

// Handle the 404 Not Found route

// Handle the PUT /api/device/status/:id route
void handleSetStatus(AsyncWebServerRequest *request)
{
    // Extract the ID from the URL
    String id = request->url().substring(strlen("/api/device/status/"));
    // Check if the request has a parameter
    if (id.length() > 0)
    {
        Serial.println("Parameter" + id);
        // Set the device status
        bool success = deviceManager.toggleDeviceStatus(id);
        if (success)
        {
            JsonDocument doc{};
            doc["status"] = deviceManager.getDeviceStatus(id);
            doc["message"] = "Device status updated successfully";

            String response;
            serializeJson(doc, response);
            sendResponse(request, 200, "application/json", response);
        }
        else
        {
            sendResponse(request, 404, "application/json", "{\"message\":\"Device not found\"}");
        }
    }
    else
    {
        sendResponse(request, 400, "application/json", "{\"message\":\"Missing required parameters: id, status\"}");
    }
}

// Handle the DELETE /api/devices route
void handleDeleteAllDevices(AsyncWebServerRequest *request)
{
    // Delete all devices
    deviceManager.deleteAllDevices();
    sendResponse(request, 200, "application/json", "{\"message\":\"All devices deleted successfully\"}");
}

// Handle the 404 Not Found route
void handleNotFound(AsyncWebServerRequest *request)
{
    sendResponse(request, 404, "text/plain", "Request URL Not Found!");
}