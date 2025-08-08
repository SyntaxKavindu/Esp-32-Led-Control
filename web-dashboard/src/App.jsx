import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Devices from './pages/Devices';
import Users from './pages/Users';
import Logs from './pages/Logs';
import Settings from './pages/Settings';
import DashboardLayout from './components/Layout/DashboardLayout';
import { useThemeContext } from './context/themeContext';

function App() {

  const { isDarkMode, toggleTheme } = useThemeContext();

  const isAuthenticated = true;

  // Wrap protected routes with DashboardLayout
  const ProtectedRoute = ({ children }) => {
    // Replace with actual auth check

    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }

    return (
      <DashboardLayout isDarkMode={isDarkMode} toggleTheme={toggleTheme}>
        {children}
      </DashboardLayout>
    );
  };

  const RedirectAuthentication = ({ children }) => {

    if (isAuthenticated) {
      return <Navigate to="/" replace />;
    }

    return (children);
  }

  return (
    <>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={
          <RedirectAuthentication>
            <Login />
          </RedirectAuthentication>
        } />
        <Route path="/register" element={
          <RedirectAuthentication>
            <Register />
          </RedirectAuthentication>
        } />
        <Route path="/forgot-password" element={
          <RedirectAuthentication>
            <ForgotPassword />
          </RedirectAuthentication>
        } />

        {/* Protected routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard isDarkMode={isDarkMode} />
          </ProtectedRoute>
        } />
        <Route path="/devices" element={
          <ProtectedRoute>
            <Devices isDarkMode={isDarkMode} />
          </ProtectedRoute>
        } />
        <Route path="/users" element={
          <ProtectedRoute>
            <Users isDarkMode={isDarkMode} />
          </ProtectedRoute>
        } />
        <Route path="/logs" element={
          <ProtectedRoute>
            <Logs isDarkMode={isDarkMode} />
          </ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute>
            <Settings isDarkMode={isDarkMode} />
          </ProtectedRoute>
        } />

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster position="top-right" />
    </>
  );
}

export default App;