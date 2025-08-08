import { useState } from 'react';
import { FileText, Search, Filter, Calendar } from 'lucide-react';
import { format, isValid, parseISO } from 'date-fns';

export default function Logs({ isDarkMode }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const logs = [
    { id: 1, type: 'device', message: 'Living Room Fan turned on', timestamp: '2024-03-15 14:30:00', user: 'System' },
    { id: 2, type: 'device', message: 'Kitchen Light turned off', timestamp: '2024-03-15 14:25:00', user: 'John Doe' },
    { id: 3, type: 'system', message: 'System update completed', timestamp: '2024-03-15 14:20:00', user: 'System' },
    { id: 4, type: 'user', message: 'New user John Doe added', timestamp: '2024-03-15 14:15:00', user: 'Admin' },
    { id: 5, type: 'device', message: 'Garden Pump status changed', timestamp: '2024-03-15 14:10:00', user: 'Jane Smith' },
  ];

  const filteredLogs = logs.filter(log => {
    const searchFields = [
      log.message.toLowerCase(),
      log.user.toLowerCase(),
      log.type.toLowerCase(),
      log.timestamp
    ];
    const matchesSearch = searchFields.some(field => field.includes(searchTerm.toLowerCase()));
    const matchesFilter = filterType === 'all' || log.type === filterType;
    const matchesDate = !dateFilter || (isValid(parseISO(dateFilter)) &&
      log.timestamp.startsWith(dateFilter.split('T')[0]));

    return matchesSearch && matchesFilter && matchesDate;
  });

  return (
    <main className={`flex-1 p-8 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-100'}`}>
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md p-6`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <FileText className="text-indigo-500" size={24} />
            <h2 className="text-xl font-semibold">System Logs</h2>
          </div>
          <div className="flex space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`pl-10 pr-4 py-2 rounded-lg border hover:ring-1 hover:ring-indigo-600 focus:ring-indigo-500 focus:ring outline-none ${isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white'
                    : 'bg-white border-gray-300'
                  } focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className={`rounded-lg border hover:ring-1 hover:ring-indigo-600 focus:ring-indigo-500 focus:ring outline-none pl-10 pr-4 py-2 ${isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white'
                    : 'bg-white border-gray-300'
                  }`}
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={`px-4 py-2 rounded-lg border ${isDarkMode
                  ? 'bg-gray-700 border-gray-600 text-white'
                  : 'bg-white border-gray-300'
                } focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
            >
              <option value="all">All Types</option>
              <option value="device">Device</option>
              <option value="system">System</option>
              <option value="user">User</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className={`border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Message</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">User</th>
              </tr>
            </thead>
            <tbody className={`${isDarkMode ? 'divide-y divide-gray-700' : 'divide-y divide-gray-200'}`}>
              {filteredLogs.map((log) => (
                <tr key={log.id} className={`${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{log.timestamp}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${log.type === 'device'
                        ? 'bg-blue-100 text-blue-800'
                        : log.type === 'system'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                      {log.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{log.message}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{log.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}