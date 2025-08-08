import { useState, useEffect } from 'react';
import { Bell, Lock, Shield } from 'lucide-react';

export default function Settings({ isDarkMode }) {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      deviceAlerts: true
    },
    security: {
      twoFactor: false,
      sessionTimeout: '30',
      passwordExpiry: '90'
    },
    preferences: {
      language: 'en',
      timezone: 'UTC'
    }
  });

  useEffect(() => {
    // Auto-save settings whenever they change
    localStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  const handleNotificationChange = (key) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key]
      }
    }));
  };

  const handleSecurityChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      security: {
        ...prev.security,
        [key]: key === 'twoFactor' ? !prev.security[key] : value
      }
    }));
  };

  const handlePreferenceChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: value
      }
    }));
  };

  return (
    <main className={`flex-1 p-8 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-100'}`}>
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md p-6`}>
        <h2 className="text-xl font-semibold mb-6">Settings</h2>

        <div className="space-y-8">
          {/* Notifications Section */}
          <section>
            <div className="flex items-center space-x-2 mb-4">
              <Bell className="text-indigo-500" size={24} />
              <h3 className="text-lg font-semibold">Notifications</h3>
            </div>
            <div className="grid gap-4">
              {Object.entries(settings.notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                  <button
                    onClick={() => handleNotificationChange(key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      value ? 'bg-indigo-600' : isDarkMode ? 'bg-gray-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Security Section */}
          <section>
            <div className="flex items-center space-x-2 mb-4">
              <Lock className="text-indigo-500" size={24} />
              <h3 className="text-lg font-semibold">Security</h3>
            </div>
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Two-Factor Authentication</span>
                <button
                  onClick={() => handleSecurityChange('twoFactor')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.security.twoFactor ? 'bg-indigo-600' : isDarkMode ? 'bg-gray-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.security.twoFactor ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Session Timeout (minutes)</span>
                <select
                  value={settings.security.sessionTimeout}
                  onChange={(e) => handleSecurityChange('sessionTimeout', e.target.value)}
                  className={`px-3 py-1 rounded-lg border ${
                    isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                  }`}
                >
                  <option value="15">15</option>
                  <option value="30">30</option>
                  <option value="60">60</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Password Expiry (days)</span>
                <select
                  value={settings.security.passwordExpiry}
                  onChange={(e) => handleSecurityChange('passwordExpiry', e.target.value)}
                  className={`px-3 py-1 rounded-lg border ${
                    isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                  }`}
                >
                  <option value="30">30</option>
                  <option value="60">60</option>
                  <option value="90">90</option>
                </select>
              </div>
            </div>
          </section>

          {/* Preferences Section */}
          <section>
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="text-indigo-500" size={24} />
              <h3 className="text-lg font-semibold">Preferences</h3>
            </div>
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Language</span>
                <select
                  value={settings.preferences.language}
                  onChange={(e) => handlePreferenceChange('language', e.target.value)}
                  className={`px-3 py-1 rounded-lg border ${
                    isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                  }`}
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Timezone</span>
                <select
                  value={settings.preferences.timezone}
                  onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
                  className={`px-3 py-1 rounded-lg border ${
                    isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                  }`}
                >
                  <option value="UTC">UTC</option>
                  <option value="EST">EST</option>
                  <option value="PST">PST</option>
                </select>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}