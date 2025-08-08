import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Settings, Users,
  FileText, CircuitBoard
} from 'lucide-react';

export default function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: CircuitBoard, label: 'Devices', path: '/devices' },
    { icon: Users, label: 'Users', path: '/users' },
    { icon: FileText, label: 'Logs', path: '/logs' },
    { icon: Settings, label: 'Settings', path: '/settings' }
  ];

  return (
    <div className="w-16 bg-gradient-to-b from-indigo-700 to-indigo-900 text-white flex flex-col items-center py-6 space-y-8">
      {menuItems.map(({ icon: Icon, label, path }) => (
        <div key={path} className="relative group">
          <div
            className={`p-3 rounded-full cursor-pointer transition-all duration-300 
              ${location.pathname === path
                ? 'bg-indigo-500 opacity-95 shadow-lg transform scale-110'
                : 'hover:bg-indigo-400 hover:opacity-50 hover:shadow-lg hover:scale-105'}`}
            onClick={() => navigate(path)}
            title={label}
          >
            <Icon size={24} />
          </div>
          <div className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}