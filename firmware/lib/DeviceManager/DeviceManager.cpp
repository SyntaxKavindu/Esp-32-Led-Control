#include "DeviceManager.h"

DeviceManager::DeviceManager() : devices{}, deviceCount{0}
{
    // Initialize the EEPROM
    if (EEPROM.begin(EEPROM_SIZE))
    {
        Serial.println("EEPROM initialized.");

        // Load devices from the EEPROM
        this->loadFromEEPROM();

        // Set the devices pinMode and status
        for (const Device &device : this->devices)
        {
            pinMode(device.gpioPin, OUTPUT);
            digitalWrite(device.gpioPin, device.status);
        }

        Serial.println("Device Manager initialized.");
    }
    else
    {
        Serial.println("Failed to initialize EEPROM.");
    }
}

DeviceManager::~DeviceManager()
{
    // Free EEPROM memory
    EEPROM.end();
}
// Load devices from EEPROM
void DeviceManager::loadFromEEPROM()

{
    EEPROM.get(0, this->deviceCount);
    Serial.println("Device Count: " + String(this->deviceCount));

    int address{sizeof(this->deviceCount)};
    Device device{};

    Serial.println("Loading devices from EEPROM...");

    while (this->devices.size() < this->deviceCount)
    {
        Serial.println("Reading Device: " + String(this->devices.size() + 1));

        // Read the next device from the EEPROM
        EEPROM.get(address, device);

        if (std::strlen(device.id) == 0 || std::strlen(device.type) == 0) // Invalid or empty data
        {
            Serial.println("Invalid data or end of EEPROM reached.");
            break; // Stop loading if invalid data is found
        }

        this->devices.push_back(device); // Add device to the vector
        address += sizeof(Device);       // Move to the next address in EEPROM
    }

    if (devices.empty())
    {
        Serial.println("No valid devices found in EEPROM.");
    }
    else
    {
        Serial.println(String(this->deviceCount) + " Devices loaded successfully.");
    }
}

// Save devices to EEPROM
void DeviceManager::saveToEEPROM() const
{
    EEPROM.put(0, this->deviceCount);

    // Ensure we have enough space in EEPROM
    int totalSize = sizeof(this->deviceCount) + this->deviceCount * sizeof(Device);
    if (totalSize > EEPROM_SIZE)
    {
        Serial.println("Error: Not enough EEPROM space.");
        return;
    }

    int address = sizeof(this->deviceCount);
    Serial.println("Saving devices to EEPROM...");

    // Write all devices in one go (avoiding multiple commits)
    for (const Device &device : this->devices)
    {
        EEPROM.put(address, device);
        address += sizeof(Device); // Move to the next address
    }

    EEPROM.commit(); // Commit once after all writes
    Serial.println("Devices saved to EEPROM.");
}

// Clear EEPROM
void DeviceManager::clearEEPROM() const noexcept
{
    // Erase the entire EEPROM
    for (int i = 0; i < EEPROM_SIZE; ++i)
    {
        EEPROM.write(i, 0);
    }

    // Save the changes
    EEPROM.commit();
}

// Generate Random Device ID
String DeviceManager::generateRandomId() const
{
    const char charset[] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    String id = "";
    for (int i = 0; i < 5; i++)
    {
        id += charset[random(sizeof(charset) - 1)];
    }
    return id;
}

// Get all devices
std::vector<Device> DeviceManager::getDevices() const
{
    return devices;
}

// Add a new device
Device DeviceManager::addDevice(const String &title, const String &type, int &gpioPin)
{
    Device newDevice{};
    this->generateRandomId().toCharArray(newDevice.id, sizeof(newDevice.id));
    title.toCharArray(newDevice.title, sizeof(newDevice.title));
    type.toCharArray(newDevice.type, sizeof(newDevice.type));
    newDevice.gpioPin = gpioPin;
    newDevice.status = false;                          // Default status is ON
    this->devices.push_back(newDevice);                // Add the device to the vector
    ++this->deviceCount;                               // Increment the device count
    this->saveToEEPROM();                              // Save devices to the EEPROM
    pinMode(newDevice.gpioPin, OUTPUT);                // Set the pin mode
    digitalWrite(newDevice.gpioPin, newDevice.status); // Set the initial status
    return newDevice;
}

// Delete a device by ID
bool DeviceManager::deleteDevice(String deviceId)
{
    for (size_t i = 0; i < this->devices.size(); ++i)
    {
        if (devices[i].id == deviceId.c_str())
        {
            devices.erase(devices.begin() + i);
            this->deviceCount--;  // Decrement the device count
            this->saveToEEPROM(); // Save devices to the EEPROM
            return true;
        }
    }
    return false;
}

// Delete all Devices in the vector
void DeviceManager::deleteAllDevices()
{
    // Set the devices status to low status
    for (const Device &device : this->devices)
    {
        digitalWrite(device.gpioPin, LOW);
    }
    this->devices.clear();
    this->deviceCount = 0; // Reset the device count
    this->clearEEPROM();   // Clear EEPROM
}

// Toggle the status of a device by ID
bool DeviceManager::toggleDeviceStatus(String &deviceId)
{
    for (Device &device : this->devices)
    {
        if (deviceId.equals(device.id))
        {
            device.status = !device.status;              // Toggle the status
            digitalWrite(device.gpioPin, device.status); // Update the pin status
            this->saveToEEPROM();                        // Save the changes
            return true;
        }
    }
    return false;
}

// Get Device status by ID
bool DeviceManager::getDeviceStatus(String &deviceId) const
{
    for (const Device &device : this->devices)
    {
        if (deviceId.equals(device.id))
        {
            return device.status;
        }
    }
    return false; // Device not found
}