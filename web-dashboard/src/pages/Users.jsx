import { useEffect, useState } from 'react';
import { UserPlus, Edit2, Trash2, Shield, ShieldOff, X } from 'lucide-react';
import toast from 'react-hot-toast';

function DeleteConfirmationModal({ isDarkMode, onClose, onConfirm, userName }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-xl w-full max-w-md p-6`}>
        <h3 className="text-xl font-semibold mb-4">Confirm Delete</h3>
        <p className={`mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Are you sure you want to delete the user "{userName}"? This action cannot be undone.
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

function UserModal({ isDarkMode, onClose, editingUser, onSave }) {
  const [formData, setFormData] = useState({
    name: editingUser?.name || '',
    email: editingUser?.email || '',
    password: '',
    role: editingUser?.role || 'user',
    status: editingUser?.status || 'active'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-xl w-full max-w-md p-6`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">{editingUser ? 'Edit User' : 'Add New User'}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'border-gray-300'
                }`}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'border-gray-300'
                }`}
              required
            />
          </div>

          {!editingUser && (
            <div>
              <label className="block text-sm font-medium mb-2">Temporary Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'border-gray-300'
                  }`}
                required={!editingUser}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Role</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'border-gray-300'
                }`}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {editingUser && (
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'border-gray-300'
                  }`}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          )}

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 border rounded-lg transition-all duration-200 ${isDarkMode ? 'border-gray-600 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-50'
                }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:shadow-lg transition-all duration-300"
            >
              {editingUser ? 'Update User' : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Users({ isDarkMode }) {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('users');
    return savedUsers ? JSON.parse(savedUsers) : [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'active' },
      { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'user', status: 'inactive' },
      { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'user', status: 'active' },
    ];
  });

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [currentUserRole] = useState('admin'); // In a real app, this would come from auth context
  const [deletingUser, setDeletingUser] = useState(null);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const handleAddUser = () => {
    if (currentUserRole !== 'admin') {
      toast.error('Only administrators can add users');
      return;
    }
    setEditingUser(null);
    setShowModal(true);
  };

  const handleEditUser = (user) => {
    if (currentUserRole !== 'admin') {
      toast.error('Only administrators can edit users');
      return;
    }
    setEditingUser(user);
    setShowModal(true);
  };

  const handleDeleteUser = (id) => {
    if (currentUserRole !== 'admin') {
      toast.error('Only administrators can delete users');
      return;
    }
    const userToDelete = users.find(user => user.id === id);
    setDeletingUser(userToDelete);
  };

  const handleSaveUser = (userData) => {
    if (editingUser) {
      setUsers(users.map(user =>
        user.id === editingUser.id ? { ...user, ...userData } : user
      ));
      toast.success('User updated successfully');
    } else {
      setUsers([...users, { ...userData, id: Date.now() }]);
      toast.success('User added successfully');
    }
    setShowModal(false);
  };

  return (
    <main className={`flex-1 p-8 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-100'}`}>
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md p-6`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">User Management</h2>
          <button
            onClick={handleAddUser}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg flex items-center space-x-2 hover:shadow-lg transition-all duration-300"
          >
            <UserPlus size={20} />
            <span>Add User</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className={`border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className={`${isDarkMode ? 'divide-y divide-gray-700' : 'divide-y divide-gray-200'}`}>
              {users.map(user => (
                <tr key={user.id} className={`${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors duration-200`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <img
                          className="h-10 w-10 rounded-full"
                          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}
                          alt={user.name}
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium">{user.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === 'admin'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-blue-100 text-blue-800'
                      }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs ${user.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                      }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleEditUser(user)}
                        className={`text-blue-600 hover:text-blue-900 ${isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100'} p-1 rounded-full transition-colors duration-200`}
                        title="Edit user"
                      >
                        <Edit2 size={18} />
                      </button>
                      {user.role !== 'admin' && (
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className={`text-red-600 hover:text-red-900 ${isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100'} p-1 rounded-full transition-colors duration-200`}
                          title="Delete user"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                      {currentUserRole === 'admin' && (
                        <button
                          onClick={() => handleEditUser({ ...user, role: user.role === 'admin' ? 'user' : 'admin' })}
                          className={`${user.role === 'admin' ? 'text-purple-600 hover:text-purple-900' : 'text-gray-600 hover:text-gray-900'} ${isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100'} p-1 rounded-full transition-colors duration-200`}
                          title={`${user.role === 'admin' ? 'Remove' : 'Grant'} admin rights`}
                        >
                          {user.role === 'admin' ? <Shield size={18} /> : <ShieldOff size={18} />}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {deletingUser && (
        <DeleteConfirmationModal
          isDarkMode={isDarkMode}
          onClose={() => setDeletingUser(null)}
          onConfirm={() => {
            setUsers(users.filter(user => user.id !== deletingUser.id));
            toast.success('User deleted successfully');
            setDeletingUser(null);
          }}
          userName={deletingUser.name}
        />
      )}

      {showModal && (
        <UserModal
          isDarkMode={isDarkMode}
          onClose={() => {
            setShowModal(false);
            setEditingUser(null);
          }}
          editingUser={editingUser}
          onSave={handleSaveUser}
        />
      )}
    </main>
  );
}