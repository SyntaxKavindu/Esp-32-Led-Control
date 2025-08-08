import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, Moon, Sun } from 'lucide-react';
import Notifications from '../Notifications/Notifications';
import Sidebar from './Sidebar';
import useDeviceStore from '../../store/useDeviceStore';

export default function DashboardLayout({ children, isDarkMode, toggleTheme }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  const currentPage = location.pathname.split('/')[1] || 'dashboard';

  const { getDevices, isLoadingDevices } = useDeviceStore();

  useEffect(() => {
    getDevices();
  }, [getDevices]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`flex h-full min-h-screen ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-100'}`}>
      <Sidebar currentPage={currentPage} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className={`${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white'} shadow-sm h-14`}>
          <div className="flex justify-between items-center px-8 h-full">
            <h1 className="text-lg font-semibold capitalize">
              {currentPage}
            </h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full transition-all duration-200 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <div className="relative" ref={notificationRef}>
                <button
                  className={`p-2 rounded-full transition-all duration-200 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setShowNotifications(!showNotifications)}
                  title="Notifications"
                >
                  <Bell size={18} />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                {showNotifications && <Notifications isDarkMode={isDarkMode} />}
              </div>
              <div className="relative" ref={profileRef}>
                <button
                  className={`flex items-center space-x-2 rounded-full p-1.5 transition-all duration-200 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setShowProfile(!showProfile)}
                  title="Profile Menu"
                >
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="Profile"
                    className="w-7 h-7 rounded-full"
                  />
                  <ChevronDown size={14} />
                </button>
                {showProfile && (
                  <div className={`absolute right-0 mt-2 w-48 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-xl py-2 z-10`}>
                    <a href="#" className={`block px-4 py-2 text-sm ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>Your Profile</a>
                    <a href="#" className={`block px-4 py-2 text-sm ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>Settings</a>
                    <div className="border-t border-gray-100 my-1"></div>
                    <a href="#" onClick={() => navigate('/login')} className={`block px-4 py-2 text-sm text-red-600 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>Sign out</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>
        {
          isLoadingDevices && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 animate-fadeIn">
              <div className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} p-6 rounded-2xl shadow-2xl flex flex-col items-center space-y-4 border`}>
                {/* Animated Loader */}
                <div className="relative w-12 h-12">
                  <div className="w-12 h-12 border-4 border-t-transparent border-blue-500 rounded-full animate-spin"></div>
                </div>

                {/* Loading Text */}
                <span className={`text-lg font-semibold ${isDarkMode ? " text-gray-700" : "text-gray-300"}`}>Loading devices...</span>
              </div>
            </div>
          )
        }
        {children}
      </div>
    </div>
  );
}

