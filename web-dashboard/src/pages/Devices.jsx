import { useState } from 'react';
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import toast from 'react-hot-toast';
import DeviceModal from '../components/Devices/DeviceModal';
import useDeviceStore from '../store/useDeviceStore';

function DeleteConfirmationModal({ isDarkMode, onClose, onConfirm, deviceName }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-xl w-full max-w-md p-6`}>
        <h3 className="text-xl font-semibold mb-4">Confirm Delete</h3>
        <p className={`mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Are you sure you want to delete the device &quot;{deviceName}&quot;? This action cannot be undone.
        </p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className={`px-4 py-2 rounded-lg ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Devices({ isDarkMode }) {
  const [showAddDevice, setShowAddDevice] = useState(false);
  const [editingDevice, setEditingDevice] = useState(null);
  const [deletingDevice, setDeletingDevice] = useState(null);
  const [devices, setDevices] = useState([
    { id: 1, title: 'Living Room Fan', type: 'fan', gpio: 18, status: true, enabled: true },
    { id: 2, title: 'Kitchen Light', type: 'light', gpio: 23, status: false, enabled: true },
    { id: 3, title: 'Garden Pump', type: 'pump', gpio: 24, status: true, enabled: true },
    { id: 4, title: 'Bedroom Light', type: 'light', gpio: 25, status: true, enabled: true },
  ]);

  const { storeDevices, setDeviceStatus } = useDeviceStore();

  const handleEditDevice = (device) => {
    setEditingDevice(device);
    setShowAddDevice(true);
  };

  const handleDeleteDevice = (id) => {
    const deviceToDelete = devices.find(device => device.id === id);
    setDeletingDevice(deviceToDelete);
  };

  const handleToggleEnabled = (id) => {
    setDevices(devices.map(device => {
      if (device.id === id) {
        const newEnabled = !device.enabled;
        toast.success(`Device ${newEnabled ? 'enabled' : 'disabled'} successfully`);
        return { ...device, enabled: newEnabled, status: false };
      }
      return device;
    }));
  };

  return (
    <main className={`flex-1 p-8 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-100'}`}>
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md p-6`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Device Management</h2>
          <button
            onClick={() => {
              setEditingDevice(null);
              setShowAddDevice(true);
            }}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg flex items-center space-x-2 hover:shadow-lg transition-all duration-300"
          >
            <Plus size={20} />
            <span>Add Device</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className={`border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Device</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">GPIO Pin</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Enabled</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className={`${isDarkMode ? 'divide-y divide-gray-700' : 'divide-y divide-gray-200'}`}>
              {storeDevices.map(device => (
                <tr key={device.id} className={`${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors duration-200`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{device.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${device.type === 'fan'
                      ? 'bg-blue-100 text-blue-800'
                      : device.type === 'light'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                      }`}>
                      {device.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    GPIO {device.gpioPin}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => setDeviceStatus(device.id, device.title)}
                      //disabled={!device.enabled}
                      // className={`px-2 py-1 rounded-full text-xs ${!device.enabled
                      //   ? 'bg-gray-100 text-gray-800 cursor-not-allowed'
                      //   : device.status
                      //     ? 'bg-green-100 text-green-800'
                      //     : 'bg-red-100 text-red-800'
                      //   }`}
                      className={`px-2 py-1 rounded-full text-xs ${device.status
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                        }`}
                      // title={device.enabled ? 'Click to toggle device status' : 'Device is disabled'}
                      title='Click to toggle device status'
                    >
                      {device.status ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleToggleEnabled(device.id)}
                      className="transition-colors duration-200"
                      title={`Click to ${device.enabled ? 'disable' : 'enable'} device`}
                    >
                      {device.enabled ? (
                        <ToggleRight size={24} className="text-green-500" />
                      ) : (
                        <ToggleLeft size={24} className="text-red-500" />
                      )}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleEditDevice(device)}
                        className={`text-blue-600 hover:text-blue-900 ${isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100'} p-1 rounded-full transition-colors duration-200`}
                        title="Edit device"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteDevice(device.id)}
                        className={`text-red-600 hover:text-red-900 ${isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100'} p-1 rounded-full transition-colors duration-200`}
                        title="Delete device"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {deletingDevice && (
        <DeleteConfirmationModal
          isDarkMode={isDarkMode}
          onClose={() => setDeletingDevice(null)}
          onConfirm={() => {
            setDevices(devices.filter(device => device.id !== deletingDevice.id));
            toast.success('Device deleted successfully');
            setDeletingDevice(null);
          }}
          deviceName={deletingDevice.title}
        />
      )}

      {showAddDevice && (
        <DeviceModal
          isDarkMode={isDarkMode}
          closeModel={() => {
            setShowAddDevice(false);
            setEditingDevice(null);
          }}
          editingDevice={editingDevice}
        />
      )}
    </main>
  );
}