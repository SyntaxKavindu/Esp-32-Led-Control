#pragma once
#include <EEPROM.h>
#include <vector>
#include <string>
#include <cstring>

// Custom Libraries
#include "Device.h"

#define EEPROM_SIZE 4096

// Class to manage devices
class DeviceManager
{
private:
    std::vector<Device> devices{};
    int deviceCount{0};

    // Load devices from EEPROM
    void loadFromEEPROM();

    // Save devices to EEPROM
    void saveToEEPROM() const;

    // Clear EEPROM
    void clearEEPROM() const noexcept;

    String generateRandomId() const;

public:
    DeviceManager();

    // Get all devices
    std::vector<Device> getDevices() const;

    // Add a new device
    Device addDevice(const String &title, const String &type, int &gpioPin);

    // Delete a device
    bool deleteDevice(String deviceId);

    // Delete all devices
    void deleteAllDevices();

    // Set Device Status
    bool toggleDeviceStatus(String &deviceId);

    // Get Device Status
    bool getDeviceStatus(String &deviceId) const;

    ~DeviceManager();
};