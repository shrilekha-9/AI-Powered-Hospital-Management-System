import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Save, Shield } from 'lucide-react';
import api from '../api/axiosConfig';

const Settings = () => {
  const { user } = useAuth();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage({ text: 'New passwords do not match!', type: 'error' });
      return;
    }
    
    setLoading(true);
    setMessage({ text: '', type: '' });
    
    try {
      // Endpoint to be created in backend
      await api.post('/users/change-password', {
        oldPassword,
        newPassword
      });
      setMessage({ text: 'Password successfully updated!', type: 'success' });
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setMessage({ 
        text: err.response?.data?.message || 'Failed to change password. Ensure old password is correct.', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
      <div className="glass-panel p-8 bg-white/80 border-l-4 border-l-gray-700 shadow-sm rounded-2xl">
        <h2 className="text-3xl font-black text-gray-800 mb-2 tracking-tight">Account Settings</h2>
        <p className="text-gray-600 font-medium">Manage your profile, security preferences, and enterprise audit logs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="glass-panel p-6 bg-white/80 rounded-2xl col-span-1 border-t-4 border-t-blue-500">
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600">
              <User className="w-12 h-12" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">{user?.email}</h3>
            <span className="px-3 py-1 mt-2 bg-blue-50 text-blue-700 font-bold text-xs rounded-full border border-blue-200 uppercase tracking-wider">
              {user?.role}
            </span>
          </div>
          <hr className="my-6 border-gray-100" />
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium text-sm">Account Status</span>
              <span className="text-green-600 font-bold text-sm flex items-center gap-1"><Shield className="w-4 h-4"/> Active</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium text-sm">2FA Enabled</span>
              <span className="text-gray-400 font-bold text-sm">Pending</span>
            </div>
          </div>
        </div>

        {/* Password Change Form */}
        <div className="glass-panel p-6 bg-white/80 rounded-2xl col-span-1 lg:col-span-2 border-t-4 border-t-purple-500">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-6">
            <Lock className="text-purple-600 w-5 h-5" /> Security
          </h3>
          
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
            {message.text && (
              <div className={`p-3 rounded-lg text-sm font-medium ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-green-50 text-green-700 border border-green-100'}`}>
                {message.text}
              </div>
            )}
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Current Password</label>
              <input 
                type="password" 
                value={oldPassword}
                onChange={e => setOldPassword(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">New Password</label>
              <input 
                type="password" 
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Confirm New Password</label>
              <input 
                type="password" 
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="mt-4 flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-bold transition disabled:opacity-50"
            >
              <Save className="w-4 h-4" /> {loading ? 'Saving...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
