import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const AuthModal = ({ isOpen, type, onClose, onSubmit, onSwitchType }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  }, [isOpen, type]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (type === 'register' && formData.password !== formData.confirmPassword) {
      alert('Password tidak cocok');
      return;
    }
    setIsLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      alert(error.message);
    }
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{type === 'login' ? 'Masuk' : 'Daftar'}</h2>
          <button onClick={onClose}><X /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {type === 'register' && (
            <input 
              type="text" 
              placeholder="Nama" 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              required
            />
          )}
          <input 
            type="email" 
            placeholder="Email" 
            value={formData.email} 
            onChange={e => setFormData({...formData, email: e.target.value})} 
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={formData.password} 
            onChange={e => setFormData({...formData, password: e.target.value})} 
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            required
          />
          {type === 'register' && (
            <input 
              type="password" 
              placeholder="Konfirmasi Password" 
              value={formData.confirmPassword} 
              onChange={e => setFormData({...formData, confirmPassword: e.target.value})} 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              required
            />
          )}
          <button 
            type="submit" 
            disabled={isLoading} 
            className="w-full py-3 rounded-lg font-semibold bg-blue-600 text-white disabled:bg-gray-400 hover:bg-blue-700 transition duration-200"
          >
            {isLoading ? 'Memproses...' : (type === 'login' ? 'Masuk' : 'Daftar')}
          </button>
        </form>
        <div className="text-center mt-4">
          <button onClick={() => onSwitchType(type === 'login' ? 'register' : 'login')} className="text-blue-600 hover:text-blue-800">
            {type === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Masuk'}
          </button>
        </div>
        {type === 'login' && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">
              <strong>Demo (jika API tidak tersedia):</strong><br/>
              Email: demo@example.com<br/>
              Password: password
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
export default AuthModal;