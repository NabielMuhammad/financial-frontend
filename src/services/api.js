// src/services/api.js — Secured API service with retry logic

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const REQUEST_TIMEOUT = 15000;
const CHAT_TIMEOUT = 120000; // 120 detik — Ollama bisa lambat saat pertama kali load model
const MAX_RETRIES = 2;
const isDev = process.env.NODE_ENV === 'development';

/**
 * Fetch wrapper with timeout, security headers, and retry logic
 */
const secureFetch = async (url, options = {}, retries = 0, timeout = REQUEST_TIMEOUT) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  const token = localStorage.getItem('auth_token');

  const defaultHeaders = {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers: { ...defaultHeaders, ...options.headers },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    // Handle 401 — token expired or invalid
    if (response.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.dispatchEvent(new CustomEvent('auth:expired'));
    }

    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout — server tidak merespons');
    }
    // Retry on network errors
    if (retries < MAX_RETRIES && error.message === 'Failed to fetch') {
      const delay = Math.pow(2, retries) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
      return secureFetch(url, options, retries + 1);
    }
    throw error;
  }
};

// =====================================================
// MOCK API — Only used when backend is unavailable (dev)
// =====================================================
const mockApi = {
  generateMockToken: (userId, name) => {
    if (!isDev) return null;
    const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({
      id: userId,
      name,
      exp: Math.floor(Date.now() / 1000) + 3600
    }));
    return `${header}.${payload}.mock-signature`;
  },

  getChatResponse: (message) => {
    const lower = message.toLowerCase();
    const responses = [
      { keywords: ['diversifikasi', 'portofolio'], reply: '🎯 Strategi Diversifikasi:\n\nPer Sektor:\n• Perbankan: 20-25%\n• Konsumer: 15-20%\n• Infrastruktur: 15-20%\n• Teknologi: 10-15%\n\n💡 Jangan taruh semua telur dalam satu keranjang!', suggestions: ['Apa itu PE ratio?', 'Strategi DCA', 'Analisis BBCA'] },
      { keywords: ['pe ratio', 'pe '], reply: 'PE Ratio = Harga Saham ÷ Laba per Saham (EPS)\n\n📊 Interpretasi:\n• PE < 10: Mungkin undervalued\n• PE 10-20: Range normal\n• PE > 20: Mungkin overvalued\n\n⚠️ Bandingkan PE dengan industri sejenis!', suggestions: ['Apa itu PBV?', 'Diversifikasi', 'Stop loss'] },
      { keywords: ['saham'], reply: 'Saham adalah bukti kepemilikan perusahaan.\n\nJenis:\n• Blue chip: Stabil\n• Growth stock: Pertumbuhan tinggi\n• Dividend stock: Dividen rutin', suggestions: ['PE ratio?', 'Cara investasi', 'Diversifikasi'] },
    ];
    const match = responses.find(r => r.keywords.some(k => lower.includes(k)));
    return match || {
      reply: 'Saya dapat membantu dengan analisis fundamental, teknikal, dan strategi investasi saham Indonesia. Silakan tanyakan topik yang Anda minati!',
      suggestions: ['Apa itu saham?', 'PE ratio?', 'Diversifikasi']
    };
  }
};

// =====================================================
// API Service
// =====================================================
const apiService = {
  login: async (credentials) => {
    try {
      const response = await secureFetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login gagal');
      if (data.token) localStorage.setItem('auth_token', data.token);
      return data;
    } catch (error) {
      if (isDev && (error.message === 'Failed to fetch' || error.name === 'TypeError')) {
        console.warn('[DEV] Backend not available, using mock login');
        await new Promise(resolve => setTimeout(resolve, 800));
        if (credentials.email === 'demo@example.com' && credentials.password === 'Password1') {
          const token = mockApi.generateMockToken(1, 'Demo User');
          localStorage.setItem('auth_token', token);
          return { name: 'Demo User', token };
        }
        throw new Error('Email atau password salah');
      }
      throw error;
    }
  },

  register: async (userData) => {
    try {
      const response = await secureFetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        body: JSON.stringify(userData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Registrasi gagal');
      if (data.token) localStorage.setItem('auth_token', data.token);
      return data;
    } catch (error) {
      if (isDev && (error.message === 'Failed to fetch' || error.name === 'TypeError')) {
        console.warn('[DEV] Backend not available, using mock register');
        await new Promise(resolve => setTimeout(resolve, 800));
        const token = mockApi.generateMockToken(Date.now(), userData.name);
        localStorage.setItem('auth_token', token);
        return { name: userData.name, token };
      }
      throw error;
    }
  },

  logout: async () => {
    try {
      await secureFetch(`${API_BASE_URL}/auth/logout`, { method: 'POST' });
    } catch { /* ignore */ } finally {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
    }
  },

  sendChatMessage: async (message) => {
    try {
      const response = await secureFetch(`${API_BASE_URL}/chat/stock-ai`, {
        method: 'POST',
        body: JSON.stringify({ message }),
      }, 0, CHAT_TIMEOUT);
      const data = await response.json();
      if (!response.ok) {
        if (data && data.reply) return data;
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return data;
    } catch (error) {
      if (error.message === 'Failed to fetch' || error.name === 'TypeError' || error.message.includes('timeout')) {
        if (isDev) console.warn('[DEV] Backend not available, using mock chat');
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockResponse = mockApi.getChatResponse(message);
        return {
          reply: mockResponse.reply,
          suggestions: mockResponse.suggestions,
          confidence: 0.8,
          topic: 'mock_response',
          model: isDev ? 'mock-fallback-dev' : 'fallback',
          timestamp: new Date().toISOString(),
        };
      }
      throw error;
    }
  },

  getPrediction: async (symbol) => {
    try {
      const response = await secureFetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        body: JSON.stringify({ symbol }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Prediksi gagal');
      return data;
    } catch (error) {
      if (isDev && (error.message === 'Failed to fetch' || error.name === 'TypeError')) {
        console.warn('[DEV] Backend not available, prediction unavailable');
        throw new Error('Server prediksi tidak tersedia. Pastikan backend sudah berjalan.');
      }
      throw error;
    }
  },

  // =====================================================
  // PORTFOLIO API
  // =====================================================
  getPortfolio: async () => {
    try {
      const response = await secureFetch(`${API_BASE_URL}/portfolio`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Gagal mengambil portofolio');
      return data;
    } catch (error) {
      if (isDev && (error.message === 'Failed to fetch' || error.name === 'TypeError')) {
        console.warn('[DEV] Backend not available, using mock portfolio');
        return { balance: 100000000, totalInvested: 0, totalAssets: 100000000, holdings: [], recentTransactions: [] };
      }
      throw error;
    }
  },

  buyStock: async (stockData) => {
    try {
      const response = await secureFetch(`${API_BASE_URL}/portfolio/buy`, {
        method: 'POST',
        body: JSON.stringify(stockData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Gagal membeli saham');
      return data;
    } catch (error) {
      if (isDev && (error.message === 'Failed to fetch' || error.name === 'TypeError')) {
        console.warn('[DEV] Backend not available for buy');
        throw new Error('Server tidak tersedia. Pastikan backend sudah berjalan.');
      }
      throw error;
    }
  },

  sellStock: async (stockData) => {
    try {
      const response = await secureFetch(`${API_BASE_URL}/portfolio/sell`, {
        method: 'POST',
        body: JSON.stringify(stockData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Gagal menjual saham');
      return data;
    } catch (error) {
      if (isDev && (error.message === 'Failed to fetch' || error.name === 'TypeError')) {
        console.warn('[DEV] Backend not available for sell');
        throw new Error('Server tidak tersedia. Pastikan backend sudah berjalan.');
      }
      throw error;
    }
  },
};

export default apiService;