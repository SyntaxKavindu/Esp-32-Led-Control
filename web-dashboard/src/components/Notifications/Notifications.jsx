import { Clock, CircuitBoard, Settings, Users, Key } from 'lucide-react';

export default function Notifications({ isDarkMode }) {
  const notifications = [
    { id: 1, type: 'device', message: 'Living Room Fan turned on', time: '2 minutes ago' },
    { id: 2, type: 'device', message: 'Kitchen Light turned off', time: '5 minutes ago' },
    { id: 3, type: 'system', message: 'System update available', time: '10 minutes ago' },
    { id: 4, type: 'user', message: 'New user login detected', time: '15 minutes ago' },
  ];

  const getNotificationIcon = (type, size = 20) => {
    switch (type) {
      case 'device':
        return <CircuitBoard size={size} className="text-indigo-500" />;
      case 'system':
        return <Settings size={size} className="text-blue-500" />;
      case 'user':
        return <Users size={size} className="text-green-500" />;
      case 'settings':
        return <Key size={size} className="text-purple-500" />;
      default:
        return <Clock size={size} className="text-gray-400" />;
    }
  };

  return (
    <div className={`absolute right-0 mt-2 w-80 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-xl py-2 z-10 max-h-[400px] overflow-y-auto`}>
      <div className="px-4 py-2 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">Notifications</h3>
          <span className={`text-xs ${isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'} cursor-pointer`}>
            Mark all as read
          </span>
        </div>
      </div>
      {notifications.map((notification) => (
        <div key={notification.id} className={`px-4 py-3 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors duration-200`}>
          <div className="flex items-start">
            <div className="flex-shrink-0 mt-1">
              {getNotificationIcon(notification.type)}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">{notification.message}</p>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{notification.time}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}