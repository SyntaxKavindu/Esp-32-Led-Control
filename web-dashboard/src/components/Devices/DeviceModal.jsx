import { useState, useEffect } from 'react';
import { X, Fan, Lightbulb, Waves } from 'lucide-react';
import Select from 'react-select';
import useDeviceStore from '../../store/useDeviceStore';

export default function DeviceModal({ isDarkMode, editingDevice, closeModel }) {
  const [deviceTitle, setDeviceTitle] = useState('');
  const [selectedDeviceType, setSelectedDeviceType] = useState(null);
  const [selectedGPIO, setSelectedGPIO] = useState(null);

  const { addDevices, storeDevices } = useDeviceStore();

  useEffect(() => {
    if (editingDevice) {
      setDeviceTitle(editingDevice.title);
      setSelectedDeviceType(deviceTypes.find(type => type.value === editingDevice.type));
      setSelectedGPIO(gpioPins.find(pin => pin.value === editingDevice.gpioPin));
    }
  }, []);

  const deviceTypes = [
    { value: 'fan', label: 'Fan', icon: Fan },
    { value: 'light', label: 'Light', icon: Lightbulb },
    { value: 'pump', label: 'Pump', icon: Waves }
  ];

  const gpioPins = [
    { value: 2, label: 'GPIO 2 (PWM, LED, ADC2_CH2)' },
    { value: 4, label: 'GPIO 4 (PWM, ADC2_CH0, Touch 0)' },
    { value: 5, label: 'GPIO 5 (PWM, SPI_SS)' },
    { value: 12, label: 'GPIO 12 (PWM, ADC2_CH5, Touch 5, HSPI MISO)' },
    { value: 13, label: 'GPIO 13 (PWM, ADC2_CH4, Touch 4, HSPI MOSI)' },
    { value: 14, label: 'GPIO 14 (PWM, ADC2_CH6, Touch 6, HSPI SCK)' },
    { value: 15, label: 'GPIO 15 (PWM, ADC2_CH3, Touch 3, HSPI SS)' },
    { value: 16, label: 'GPIO 16 (PWM, UART2_RX)' },
    { value: 17, label: 'GPIO 17 (PWM, UART2_TX)' },
    { value: 18, label: 'GPIO 18 (PWM, SPI_SCK)' },
    { value: 19, label: 'GPIO 19 (PWM, SPI_MISO, I²C_SCL)' },
    { value: 21, label: 'GPIO 21 (PWM, I²C_SDA)' },
    { value: 22, label: 'GPIO 22 (PWM, I²C_SCL)' },
    { value: 23, label: 'GPIO 23 (PWM, SPI_MOSI)' },
    { value: 25, label: 'GPIO 25 (PWM, ADC2_CH8, DAC1)' },
    { value: 26, label: 'GPIO 26 (PWM, ADC2_CH9, DAC2)' },
    { value: 27, label: 'GPIO 27 (PWM, ADC2_CH7, Touch 7)' },
    { value: 32, label: 'GPIO 32 (PWM, ADC1_CH4, Touch 9)' },
    { value: 33, label: 'GPIO 33 (PWM, ADC1_CH5, Touch 8)' }
  ];

  const usedPins = storeDevices.map(device => device.gpioPin);
  const availableGpioPins = gpioPins.filter(pin => !usedPins.includes(pin.value));

  const CustomOption = ({ innerProps, label, data }) => {
    const Icon = data.icon;
    return (
      <div
        {...innerProps}
        className={`flex items-center space-x-2 px-3 py-2 cursor-pointer ${isDarkMode ? 'hover:bg-gray-500' : 'hover:bg-gray-100'}`}
      >
        {Icon && <Icon size={20} className="text-indigo-500" />}
        <span>{label}</span>
      </div>
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!deviceTitle || !selectedDeviceType || !selectedGPIO) return;

    const formData = new FormData();
    formData.append("title", deviceTitle);
    formData.append("type", selectedDeviceType.value);
    formData.append("gpioPin", selectedGPIO.value);

    await addDevices(formData);

    // Close modal
    closeModel();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-xl w-full max-w-md p-6`}>
        <form onSubmit={handleSubmit}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">{editingDevice ? 'Edit Device' : 'Add New Device'}</h2>
            <button
              onClick={closeModel}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Device Title</label>
              <input
                type="text"
                value={deviceTitle}
                onChange={(e) => setDeviceTitle(e.target.value)}
                className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : ''
                  }`}
                placeholder="Enter device title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Device Type</label>
              <Select
                value={selectedDeviceType}
                onChange={setSelectedDeviceType}
                options={deviceTypes}
                components={{ Option: CustomOption }}
                isSearchable={true}
                styles={{
                  control: (base) => ({
                    ...base,
                    backgroundColor: isDarkMode ? '#374151' : 'white',
                    borderColor: isDarkMode ? '#4B5563' : '#D1D5DB',
                  }),
                  menu: (base) => ({
                    ...base,
                    backgroundColor: isDarkMode ? '#374151' : 'white',
                  }),
                  singleValue: (base) => ({
                    ...base,
                    color: isDarkMode ? 'white' : 'black',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }),
                }}
                className="text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">GPIO Pin</label>
              <Select
                value={selectedGPIO}
                onChange={setSelectedGPIO}
                options={availableGpioPins}
                isSearchable={true}
                styles={{
                  control: (base) => ({
                    ...base,
                    backgroundColor: isDarkMode ? '#374151' : 'white',
                    borderColor: isDarkMode ? '#4B5563' : '#D1D5DB',
                  }),
                  menu: (base) => ({
                    ...base,
                    backgroundColor: isDarkMode ? '#374151' : 'white',
                  }),
                  option: (base, { isFocused, isSelected }) => ({
                    ...base,
                    backgroundColor: isSelected
                      ? isDarkMode ? '#4F46E5' : '#4F46E5'
                      : isFocused
                        ? isDarkMode ? '#4B5563' : '#F3F4F6'
                        : 'transparent',
                    color: isSelected
                      ? 'white'
                      : isDarkMode ? 'white' : 'black',
                  }),
                  singleValue: (base) => ({
                    ...base,
                    color: isDarkMode ? 'white' : 'black',
                  }),
                }}
                className="text-sm"
              />
            </div>
          </div>

          <div className="mt-8 flex justify-end space-x-3">
            <button
              onClick={closeModel}
              className={`px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 ${isDarkMode ? 'text-gray-300 border-gray-600 hover:bg-gray-700' : 'text-gray-700'
                }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!deviceTitle || !selectedDeviceType || !selectedGPIO}
              className={`px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${deviceTitle && selectedDeviceType && selectedGPIO
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
            >
              {editingDevice ? 'Update Device' : 'Add Device'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}