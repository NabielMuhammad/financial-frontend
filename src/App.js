import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import RealTimeStocks from './components/RealTimeStocks';
import StockList from './components/StockList';
import PredictionSection from './components/PredictionSection';
import ChatbotSection from './components/ChatbotSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';
import NewsSection from './components/NewsSection';
import apiService from './services/api';
import { isTokenExpired, clearAuthData } from './utils/security';

export const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-dark-900 flex items-center justify-center p-8">
          <div className="glass-card p-8 max-w-md text-center">
            <div className="text-4xl mb-4">{'\u26a0\ufe0f'}</div>
            <h2 className="text-xl font-bold text-white mb-2">Terjadi Kesalahan</h2>
            <p className="text-dark-400 text-sm mb-6">Aplikasi mengalami error. Silakan muat ulang halaman.</p>
            <button onClick={() => window.location.reload()} className="btn-glow px-6 py-2.5">Muat Ulang</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const INITIAL_STOCKS = [
  { symbol: 'BBCA', name: 'Bank Central Asia', price: 10250, change: 0.75 },
  { symbol: 'BBRI', name: 'Bank Rakyat Indonesia', price: 4820, change: -0.41 },
  { symbol: 'BMRI', name: 'Bank Mandiri', price: 6750, change: 1.12 },
  { symbol: 'TLKM', name: 'Telkom Indonesia', price: 3080, change: -0.65 },
  { symbol: 'ASII', name: 'Astra International', price: 5150, change: 0.49 },
  { symbol: 'GOTO', name: 'GoTo Gojek Tokopedia', price: 68, change: 1.49 },
  { symbol: 'UNVR', name: 'Unilever Indonesia', price: 2380, change: -1.24 },
  { symbol: 'ICBP', name: 'Indofood CBP', price: 11800, change: 0.85 },
];

const App = () => {
  const [user, setUser] = useState(null);
  const [authModal, setAuthModal] = useState({ isOpen: false, type: 'login' });
  const [notification, setNotification] = useState(null);
  const [stocks] = useState(INITIAL_STOCKS);
  const [predictions, setPredictions] = useState(null);
  const [predictionLoading, setPredictionLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState('home'); // 'home' or 'dashboard'

  const showNotification = useCallback((message, type = 'info') => {
    setNotification({ message, type, id: Date.now() });
    setTimeout(() => setNotification(null), 4000);
  }, []);

  useEffect(() => {
    try {
      const userData = localStorage.getItem('user');
      const token = localStorage.getItem('auth_token');
      if (userData && token) {
        if (isTokenExpired(token)) {
          clearAuthData();
          showNotification('Sesi Anda telah berakhir. Silakan login kembali.', 'warning');
          return;
        }
        setUser(JSON.parse(userData));
      }
    } catch {
      clearAuthData();
    }
    const handleExpired = () => {
      setUser(null);
      setCurrentPage('home');
      showNotification('Sesi Anda telah berakhir. Silakan login kembali.', 'warning');
    };
    window.addEventListener('auth:expired', handleExpired);
    return () => window.removeEventListener('auth:expired', handleExpired);
  }, [showNotification]);

  const handleAuth = async (formData) => {
    let response;
    if (authModal.type === 'login') {
      response = await apiService.login({ email: formData.email, password: formData.password });
    } else {
      response = await apiService.register(formData);
    }
    if (response?.token && response?.name) {
      const userData = { name: response.name };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setAuthModal({ isOpen: false, type: 'login' });
      showNotification(`Selamat datang, ${response.name}! \ud83c\udf89`, 'success');
    }
  };

  const handleLogout = () => {
    apiService.logout();
    setUser(null);
    setCurrentPage('home');
    showNotification('Anda telah logout.', 'info');
  };

  const handleBuyStock = async (stock) => {
    if (!user) { setAuthModal({ isOpen: true, type: 'login' }); return; }
    try {
      const result = await apiService.buyStock({
        symbol: stock.symbol,
        name: stock.name,
        price: stock.price,
        shares: 100, // 1 lot = 100 lembar
      });
      showNotification(`${result.message} \ud83d\udcc8`, 'success');
    } catch (error) {
      showNotification(error.message || 'Gagal membeli saham', 'error');
    }
  };

  const handleGetPrediction = async (symbol) => {
    setPredictionLoading(true);
    try {
      const result = await apiService.getPrediction(symbol);
      setPredictions(result);
    } catch {
      setPredictions({
        symbol,
        predicted_price: Math.floor(Math.random() * 10000) + 3000,
        confidence: Math.floor(Math.random() * 30) + 70,
        trend: ['BUY', 'SELL', 'HOLD'][Math.floor(Math.random() * 3)],
        note: 'Data simulasi \u2014 server prediksi tidak tersedia'
      });
    } finally {
      setPredictionLoading(false);
    }
  };

  const contextValue = { user, showNotification, setAuthModal, currentPage, setCurrentPage };

  return (
    <ErrorBoundary>
      <AppContext.Provider value={contextValue}>
        <div className="min-h-screen bg-dark-900">
          <header>
            <Navbar user={user} onLogout={handleLogout} onShowAuth={(type) => setAuthModal({ isOpen: true, type })} onShowPortfolio={() => setCurrentPage('dashboard')} onShowHome={() => setCurrentPage('home')} currentPage={currentPage} />
          </header>

          {currentPage === 'dashboard' && user ? (
            <Dashboard user={user} onBack={() => setCurrentPage('home')} onShowNotification={showNotification} />
          ) : (
            <>
              <main>
                <Hero onGetStarted={() => user ? document.getElementById('simulasi')?.scrollIntoView({ behavior: 'smooth' }) : setAuthModal({ isOpen: true, type: 'register' })} />
                <Features />
                <RealTimeStocks />
                <StockList stocks={stocks} user={user} onBuyStock={handleBuyStock} />
                <PredictionSection predictions={predictions} onGetPrediction={handleGetPrediction} isLoading={predictionLoading} />
                <NewsSection />
              </main>
              <Footer />
            </>
          )}

          <ChatbotSection />
          <AuthModal isOpen={authModal.isOpen} type={authModal.type} onClose={() => setAuthModal({ isOpen: false, type: 'login' })} onSubmit={handleAuth} onSwitchType={(type) => setAuthModal({ isOpen: true, type })} />
          {notification && (
            <div className="toast-container animate-slide-up" key={notification.id}>
              <div className={`glass-card px-5 py-3.5 flex items-center gap-3 shadow-2xl max-w-sm ${notification.type === 'success' ? 'border-accent-emerald/30' : notification.type === 'warning' ? 'border-accent-amber/30' : notification.type === 'error' ? 'border-accent-rose/30' : 'border-accent-blue/30'}`}>
                <span className={`text-sm font-medium ${notification.type === 'success' ? 'text-accent-emerald' : notification.type === 'warning' ? 'text-accent-amber' : notification.type === 'error' ? 'text-accent-rose' : 'text-accent-blue'}`}>{notification.message}</span>
                <button onClick={() => setNotification(null)} className="text-dark-500 hover:text-dark-300 transition-colors ml-2 flex-shrink-0">{'\u2715'}</button>
              </div>
            </div>
          )}
        </div>
      </AppContext.Provider>
    </ErrorBoundary>
  );
};

export default App;