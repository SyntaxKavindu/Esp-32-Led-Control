import { useState, useEffect } from 'react';
import { Clock, CircuitBoard, Settings, Users, Key, Search, Calendar } from 'lucide-react';
import { format, formatDistanceToNow, isValid, parseISO } from 'date-fns';

export default function RecentActivities({ isDarkMode }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [activities, setActivities] = useState(() => {
    const savedActivities = localStorage.getItem('activities');
    if (savedActivities) {
      try {
        return JSON.parse(savedActivities);
      } catch (e) {
        console.error('Error parsing saved activities:', e);
        return [];
      }
    }
    const now = new Date();
    return [
      {
        id: 1,
        type: 'device',
        message: 'Living Room Fan turned on',
        timestamp: now.toISOString(),
        time: 'Just now'
      },
      {
        id: 2,
        type: 'device',
        message: 'Kitchen Light turned off',
        timestamp: new Date(now.getTime() - 5 * 60000).toISOString(),
        time: '5 minutes ago'
      },
      {
        id: 3,
        type: 'system',
        message: 'System update completed',
        timestamp: new Date(now.getTime() - 10 * 60000).toISOString(),
        time: '10 minutes ago'
      },
      {
        id: 4,
        type: 'user',
        message: 'New user John Doe added',
        timestamp: new Date(now.getTime() - 15 * 60000).toISOString(),
        time: '15 minutes ago'
      },
      {
        id: 5,
        type: 'device',
        message: 'Living Room Fan turned off',
        timestamp: new Date(now.getTime() - 20 * 60000).toISOString(),
        time: '20 minutes ago'
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('activities', JSON.stringify(activities));
    } catch (e) {
      console.error('Error saving activities:', e);
    }
  }, [activities]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivities(prev => prev.map(activity => {
        try {
          const date = parseISO(activity.timestamp);
          return {
            ...activity,
            time: isValid(date) ? formatDistanceToNow(date, { addSuffix: true }) : 'Invalid date'
          };
        } catch (e) {
          console.error('Error updating activity time:', e);
          return activity;
        }
      }));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const getActivityIcon = (type, size = 20) => {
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

  const formatDate = (timestamp) => {
    try {
      const date = parseISO(timestamp);
      return isValid(date) ? format(date, 'MMM dd, yyyy HH:mm') : 'Invalid date';
    } catch (e) {
      console.error('Error formatting date:', e);
      return 'Invalid date';
    }
  };

  const filteredActivities = activities.filter(activity => {
    const searchFields = [
      activity.message.toLowerCase(),
      activity.type.toLowerCase(),
      activity.timestamp
    ];
    const matchesSearch = searchFields.some(field => field.includes(searchTerm.toLowerCase()));
    const matchesFilter = filterType === 'all' || activity.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md p-4 sm:p-6`}>
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h2 className="text-xl font-semibold">Recent Activities</h2>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} size={18} />
              <input
                type="text"
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full sm:w-auto rounded-lg pl-10 pr-4 py-2 ${isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white focus:ring-indigo-500'
                    : 'bg-neutral-50 border border-gray-300 focus:ring-indigo-500'
                  }`}
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={`w-full sm:w-auto rounded-lg px-4 py-2 ${isDarkMode
                  ? 'bg-gray-700 border-gray-600 text-white focus:ring-indigo-500'
                  : 'bg-neutral-50 border border-gray-300 focus:ring-indigo-500'
                }`}
            >
              <option value="all">All Types</option>
              <option value="device">Device</option>
              <option value="system">System</option>
              <option value="user">User</option>
              <option value="settings">Settings</option>
            </select>
          </div>
        </div>

        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 sm:pr-4">
          {filteredActivities.map(activity => (
            <div key={activity.id} className={`flex items-start space-x-4 p-3 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} rounded-lg transition-colors duration-200`}>
              <div className="flex-shrink-0 mt-1">
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium break-words">{activity.message}</p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <div className="flex items-center space-x-1">
                    <Clock size={14} className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {activity.time}
                    </p>
                  </div>
                  <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>•</span>
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {formatDate(activity.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}