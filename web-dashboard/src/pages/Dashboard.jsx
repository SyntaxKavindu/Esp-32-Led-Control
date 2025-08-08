import { motion } from 'framer-motion';
import { Fan, Lightbulb, Waves } from 'lucide-react';
import RecentActivities from '../components/Dashboard/RecentActivities';

import useDeviceStore from '../store/useDeviceStore';

export default function Dashboard({ isDarkMode }) {

  const { storeDevices, setDeviceStatus } = useDeviceStore();

  const handleToggleDevice = (id, title) => {
    setDeviceStatus(id, title);
  };

  const getDeviceIcon = (type, status, size = 24) => {
    const props = {
      size,
      className: `${status ? 'text-green-500' : 'text-red-500'} transition-all duration-300`
    };

    switch (type) {
      case 'fan':
        return (
          <motion.div
            animate={{ rotate: status ? 360 : 0 }}
            transition={{ repeat: status ? Infinity : 0, duration: 1, ease: "linear" }}
          >
            <Fan {...props} />
          </motion.div>
        );
      case 'light':
        return (
          <motion.div
            animate={{
              color: status ? "#22c55e" : "#ffffff",
              textShadow: status ? "0px 0px 20px #22c55e, 0px 0px 40px #16a34a" : "none",
              WebkitTextStroke: status ? "1px #16a34a" : "0px transparent",
            }}
            transition={{ duration: 0.5 }}
          >
            <Lightbulb {...props} />
          </motion.div>
        );
      case 'pump':
        return (
          <motion.div
            animate={{
              y: status ? [0, 10, -10, 0] : 0,
              opacity: status ? 1 : 0.5,
            }}
            transition={{
              duration: 2,
              repeat: status ? Infinity : 0,
              repeatType: "loop",
              ease: "easeInOut",
            }}
          >
            <Waves {...props} />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <main className={`flex-1 p-8 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-100'}`}>
      <div className="flex flex-col justify-between h-full gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {storeDevices.map(device => (
            <div
              key={device.id}
              onClick={() => handleToggleDevice(device.id, device.title)}
              className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105`}
            >
              <div className="p-6">
                <div className="flex flex-col items-center">
                  <div className={`w-20 h-20 flex items-center shadow-lg justify-center rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'} hover:ring-1 hover:ring-yellow-100 transition-all duration-300`}>
                    {getDeviceIcon(device.type, device.status, 40)}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{device.title}</h3>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>GPIO Pin: {device.gpioPin}</p>
                  <span className={`mt-2 px-3 py-1 rounded-full text-xs ${device.status
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                    }`}>
                    {device.status ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <RecentActivities isDarkMode={isDarkMode} />
      </div>
    </main>
  );
}