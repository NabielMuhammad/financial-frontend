// src/services/api.js — Secured API service with env variables and proper token handling

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const REQUEST_TIMEOUT = 15000; // 15 seconds

/**
 * Fetch wrapper with timeout and security headers
 */
const secureFetch = async (url, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  // Get token from localStorage (stored as separate key)
  const token = localStorage.getItem('auth_token');

  const defaultHeaders = {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest', // CSRF protection
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout — server tidak merespons');
    }
    throw error;
  }
};

const apiService = {
  login: async (credentials) => {
    try {
      const response = await secureFetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login gagal');

      // Store token separately for proper retrieval
      if (data.token) {
        localStorage.setItem('auth_token', data.token);
      }
      return data;
    } catch (error) {
      // Check if it's a network error (API not available)
      if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
        console.log('Real API not available, using mock API');
        await new Promise((resolve) => setTimeout(resolve, 1000));
        if (credentials.email === 'demo@example.com' && credentials.password === 'password') {
          const mockToken = 'mock-token-123';
          localStorage.setItem('auth_token', mockToken);
          return { name: 'Demo User', token: mockToken };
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

      if (data.token) {
        localStorage.setItem('auth_token', data.token);
      }
      return data;
    } catch (error) {
      if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
        console.log('Real API not available, using mock API for registration');
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const mockToken = 'mock-token-456';
        localStorage.setItem('auth_token', mockToken);
        return { name: userData.name, token: mockToken };
      }
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },

  sendChatMessage: async (message) => {
    try {
      const response = await secureFetch(`${API_BASE_URL}/chat/stock-ai`, {
        method: 'POST',
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      // Only fall back to mock if it's a network/connection error
      if (error.message === 'Failed to fetch' || error.name === 'TypeError' || error.message.includes('timeout')) {
        console.error('API Error, using fallback:', error.message);

        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Mock AI Response berdasarkan keyword
        const lowerMessage = message.toLowerCase();
        let mockReply = '';
        let mockSuggestions = [];

        if (lowerMessage.includes('diversifikasi') || lowerMessage.includes('portofolio')) {
          mockReply = `🎯 Strategi Diversifikasi:\n\nPer Sektor:\n• Perbankan: 20-25%\n• Konsumer: 15-20%\n• Infrastruktur: 15-20%\n• Teknologi: 10-15%\n• Komoditas: 10-15%\n• Lainnya: 10-15%\n\nPer Cap Size:\n• Large Cap: 60-70%\n• Mid Cap: 20-30%\n• Small Cap: 5-15%\n\n💡 Prinsip: Jangan taruh semua telur dalam satu keranjang!`;
          mockSuggestions = ['Apa itu PE ratio?', 'Strategi DCA', 'Analisis BBCA'];
        } else if (lowerMessage.includes('pe ratio') || lowerMessage.includes('pe ')) {
          mockReply = `PE Ratio = Harga Saham ÷ Laba per Saham (EPS)\n\n📊 Interpretasi PE Ratio:\n• PE < 10: Mungkin undervalued (atau ada masalah)\n• PE 10-20: Range normal\n• PE > 20: Mungkin overvalued (atau growth stock)\n\n⚠️ Tips: Bandingkan PE dengan industri sejenis, jangan lihat angka absolut saja!`;
          mockSuggestions = ['Apa itu PBV?', 'Bagaimana cara diversifikasi?', 'Stop loss strategy'];
        } else if (lowerMessage.includes('pbv') || lowerMessage.includes('book value')) {
          mockReply = `PBV Ratio = Harga Saham ÷ Nilai Buku per Saham\n\n📈 Interpretasi:\n• PBV < 1: Harga di bawah nilai buku (mungkin undervalued)\n• PBV = 1: Harga sesuai nilai buku\n• PBV > 1: Harga di atas nilai buku (premium)\n\n🏦 Cocok untuk: Sektor perbankan, properti, manufaktur`;
          mockSuggestions = ['Apa itu PE ratio?', 'Analisis BBCA', 'Strategi investasi'];
        } else if (lowerMessage.includes('dca') || lowerMessage.includes('dollar cost')) {
          mockReply = `💰 Dollar Cost Averaging (DCA):\n\nCara Kerja:\n• Investasi jumlah tetap secara rutin (bulanan)\n• Membeli lebih banyak saat harga turun\n• Membeli lebih sedikit saat harga naik\n\nKeuntungan:\n✅ Mengurangi impact volatilitas\n✅ Disiplin investasi\n✅ Tidak perlu timing market\n\nCocok untuk: Investor pemula dan sibuk`;
          mockSuggestions = ['Diversifikasi portofolio', 'Stop loss strategy', 'Analisis fundamental'];
        } else if (lowerMessage.includes('bbca') || lowerMessage.includes('bca')) {
          mockReply = `🏦 BCA (BBCA) - Bank Central Asia:\n\nFundamental Kuat:\n• ROE konsisten > 15%\n• NIM stabil ~6%\n• NPL rendah < 1%\n• Fee income diversified\n\nKelebihan:\n✅ Digital banking leader\n✅ Network ATM terluas\n✅ Brand premium\n\nRisk: Regulasi BI, economic slowdown\n\n*Selalu cek laporan keuangan terbaru!*`;
          mockSuggestions = ['Analisis BBRI', 'PE ratio BBCA', 'Sektor perbankan'];
        } else if (lowerMessage.includes('bbri') || lowerMessage.includes('bri')) {
          mockReply = `🏦 BRI (BBRI) - Bank Rakyat Indonesia:\n\nStrengths:\n• Market leader mikro & UMKM\n• Network terluas di Indonesia\n• NIM tertinggi di big-4 banks\n• Digitalisasi progresif\n\nKey Metrics to Watch:\n• NPL ratio (target < 3%)\n• Cost of fund\n• Fee-based income growth\n\nCatalyst: Pemulihan ekonomi, kredit UMKM`;
          mockSuggestions = ['Analisis BBCA', 'Bandingkan BBRI vs BBCA', 'Sektor perbankan'];
        } else if (lowerMessage.includes('saham') && !lowerMessage.includes('analisis')) {
          mockReply = `Saham adalah bukti kepemilikan suatu perusahaan. Ketika Anda membeli saham, Anda menjadi pemegang saham dan berhak atas:\n\n• Dividen (jika ada)\n• Hak suara dalam RUPS\n• Capital gain dari kenaikan harga\n\nJenis Saham:\n• Blue chip: Saham perusahaan besar dan stabil\n• Growth stock: Saham dengan pertumbuhan tinggi\n• Dividend stock: Saham dengan dividen rutin\n\n*Disclaimer: Ini bukan nasihat investasi. Selalu lakukan riset sendiri.*`;
          mockSuggestions = ['Apa itu PE ratio?', 'Cara memulai investasi', 'Diversifikasi portofolio'];
        } else if (lowerMessage.includes('stop loss') || lowerMessage.includes('cut loss')) {
          mockReply = `🛡️ Stop Loss Strategy:\n\nTeknik Stop Loss:\n• Percentage-based: 5-10% dari harga beli\n• Technical-based: Di bawah support\n• Time-based: Jika tidak perform dalam X bulan\n\nMoney Management:\n• Risk max 2-5% per trade\n• Position sizing sesuai risk tolerance\n• Review portfolio berkala\n\n💡 Quote: "Cut your losses short, let your profits run!"`;
          mockSuggestions = ['Manajemen risiko', 'Support dan resistance', 'Position sizing'];
        } else if (lowerMessage.includes('support') || lowerMessage.includes('resistance')) {
          mockReply = `📈 Support & Resistance:\n\nSupport: Level harga dimana tekanan beli kuat\nResistance: Level harga dimana tekanan jual kuat\n\n🔍 Cara Identifikasi:\n• Lihat historical high/low\n• Volume tinggi di level tertentu\n• Psychological numbers (1000, 5000, dll)\n\n⚡ Trading Signal:\n• Breakout resistance = bullish\n• Breakdown support = bearish`;
          mockSuggestions = ['Analisis teknikal', 'Moving average', 'Volume analysis'];
        } else {
          mockReply = `Saya dapat membantu Anda dengan berbagai topik investasi saham:\n\n📊 Analisis Fundamental\n• PE Ratio, PBV, ROE, DER\n• Laporan keuangan\n• Valuasi saham\n\n📈 Analisis Teknikal\n• Support & Resistance\n• Moving Average\n• Chart patterns\n\n💰 Strategi Investasi\n• Dollar Cost Averaging (DCA)\n• Diversifikasi portofolio\n• Value vs Growth investing\n\n🏦 Analisis Saham Individual\n• BBCA, BBRI, BMRI, GOTO\n• Sektor-sektor di IDX\n\nSilakan tanyakan topik yang Anda minati!`;
          mockSuggestions = ['Apa itu saham?', 'Apa itu PE ratio?', 'Bagaimana cara diversifikasi?'];
        }

        return {
          reply: mockReply,
          suggestions: mockSuggestions,
          confidence: 0.8,
          topic: 'mock_response',
          model: 'mock-ai-fallback',
          timestamp: new Date().toISOString(),
        };
      }
      throw error;
    }
  },
};

export default apiService;