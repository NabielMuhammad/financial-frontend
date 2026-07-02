import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import RealTimeStocks from './components/RealTimeStocks';
import StockList from './components/StockList';
import PredictionSection from './components/PredictionSection';
import ChatbotSection from './components/ChatbotSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import apiService from './services/api';
import { isTokenExpired } from './utils/security';

const App = () => {
  const [user, setUser] = useState(null);
  const [authModal, setAuthModal] = useState({ isOpen: false, type: 'login' });
  const [notification, setNotification] = useState(null);

  const [stocks] = useState([
    { symbol: 'BBCA', name: 'Bank Central Asia', price: 8750, change: 1.2 },
    { symbol: 'BBRI', name: 'Bank Rakyat Indonesia', price: 4520, change: -0.5 },
    { symbol: 'TLKM', name: 'Telkom Indonesia', price: 3280, change: 2.1 },
    { symbol: 'ASII', name: 'Astra International', price: 6420, change: 0.8 },
  ]);
  const [predictions, setPredictions] = useState(null);

  // Show toast notification
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Load user and validate token on mount
  useEffect(() => {
    try {
      const userData = localStorage.getItem('user');
      const token = localStorage.getItem('auth_token');

      if (userData && token) {
        // Check if token is expired
        if (isTokenExpired(token)) {
          localStorage.removeItem('user');
          localStorage.removeItem('auth_token');
          showNotification('Sesi Anda telah berakhir. Silakan login kembali.', 'warning');
          return;
        }
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      // If localStorage data is corrupted, clean it up
      localStorage.removeItem('user');
      localStorage.removeItem('auth_token');
    }
  }, []);

  const handleAuth = async (formData) => {
    let response;
    if (authModal.type === 'login') {
      response = await apiService.login({ email: formData.email, password: formData.password });
    } else {
      response = await apiService.register(formData);
    }

    if (response && response.token && response.name) {
      const userData = { name: response.name };
      // Store user data WITHOUT token (token stored separately in api.js)
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setAuthModal({ isOpen: false, type: 'login' });
      showNotification(`Selamat datang, ${response.name}! 🎉`, 'success');
    }
  };

  const handleLogout = () => {
    apiService.logout(); // Clean up both user and token
    setUser(null);
    showNotification('Anda telah logout.', 'info');
  };

  const handleBuyStock = (stock) => {
    if (!user) {
      setAuthModal({ isOpen: true, type: 'login' });
      return;
    }
    showNotification(`Simulasi: Berhasil membeli ${stock.symbol} @ Rp ${stock.price.toLocaleString()} 📈`, 'success');
  };

  const handleGetPrediction = async (symbol) => {
    // Simulasi pemanggilan API untuk prediksi
    setPredictions({
      predicted_price: Math.floor(Math.random() * 10000) + 3000,
      confidence: Math.floor(Math.random() * 30) + 70,
      trend: ['BUY', 'SELL', 'HOLD'][Math.floor(Math.random() * 3)],
    });
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar
        user={user}
        onLogout={handleLogout}
        onShowAuth={(type) => setAuthModal({ isOpen: true, type })}
      />
      <main>
        <Hero
          onGetStarted={() =>
            user
              ? document.getElementById('simulasi')?.scrollIntoView({ behavior: 'smooth' })
              : setAuthModal({ isOpen: true, type: 'register' })
          }
        />
        <Features />
        <RealTimeStocks />
        <StockList stocks={stocks} user={user} onBuyStock={handleBuyStock} />
        <PredictionSection predictions={predictions} onGetPrediction={handleGetPrediction} />
        <ChatbotSection />
      </main>
      <Footer />

      <AuthModal
        isOpen={authModal.isOpen}
        type={authModal.type}
        onClose={() => setAuthModal({ isOpen: false, type: 'login' })}
        onSubmit={handleAuth}
        onSwitchType={(type) => setAuthModal({ isOpen: true, type })}
      />

      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
          <div
            className={`glass-card px-5 py-3.5 flex items-center gap-3 shadow-2xl max-w-sm ${
              notification.type === 'success'
                ? 'border-accent-emerald/30'
                : notification.type === 'warning'
                ? 'border-accent-amber/30'
                : notification.type === 'error'
                ? 'border-accent-rose/30'
                : 'border-accent-blue/30'
            }`}
          >
            <span
              className={`text-sm font-medium ${
                notification.type === 'success'
                  ? 'text-accent-emerald'
                  : notification.type === 'warning'
                  ? 'text-accent-amber'
                  : notification.type === 'error'
                  ? 'text-accent-rose'
                  : 'text-accent-blue'
              }`}
            >
              {notification.message}
            </span>
            <button
              onClick={() => setNotification(null)}
              className="text-dark-500 hover:text-dark-300 transition-colors ml-2"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;