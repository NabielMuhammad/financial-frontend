const API_BASE_URL = 'http://localhost:5000/api';

const apiService = {
  login: async (credentials) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login gagal');
      return data;
    } catch (error) {
      console.log('Real API not available, using mock API');
      await new Promise(resolve => setTimeout(resolve, 1000));
      if (credentials.email === 'demo@example.com' && credentials.password === 'password') {
        return { name: 'Demo User', token: 'mock-token-123' };
      }
      throw new Error('Email atau password salah (Mock API)');
    }
  },
  
  register: async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Registrasi gagal');
      return data;
    } catch (error) {
      console.log('Real API not available, using mock API for registration');
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { name: userData.name, token: 'mock-token-456' };
    }
  },

  // TAMBAHAN: Function untuk chat dengan Deepseek AI
  sendChatMessage: async (message) => {
    try {
      const response = await fetch(`${API_BASE_URL}/chat/deepseek`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` // Jika pakai auth
        },
        body: JSON.stringify({ message })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Chat error');
      return data;
    } catch (error) {
      console.error('Chat API error:', error);
      throw error;
    }
  }
};

export default apiService;