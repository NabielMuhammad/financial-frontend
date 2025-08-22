import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import StockList from './components/StockList';
import PredictionSection from './components/PredictionSection';
import ChatbotSection from './components/ChatbotSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import apiService from './services/api';

const App = () => {
  const [user, setUser] = useState(null);
  const [authModal, setAuthModal] = useState({ isOpen: false, type: 'login' });
  
  const [stocks] = useState([
    { symbol: 'BBCA', name: 'Bank Central Asia', price: 8750, change: 1.2 },
    { symbol: 'BBRI', name: 'Bank Rakyat Indonesia', price: 4520, change: -0.5 },
    { symbol: 'TLKM', name: 'Telkom Indonesia', price: 3280, change: 2.1 },
    { symbol: 'ASII', name: 'Astra International', price: 6420, change: 0.8 },
  ]);
  const [predictions, setPredictions] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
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
      const userData = { name: response.name, token: response.token };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setAuthModal({ isOpen: false, type: 'login' });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const handleGetPrediction = async (symbol) => {
    // Simulasi pemanggilan API untuk prediksi
    setPredictions({
      predicted_price: Math.floor(Math.random() * 10000) + 3000,
      confidence: Math.floor(Math.random() * 30) + 70,
      trend: ['BUY', 'SELL', 'HOLD'][Math.floor(Math.random() * 3)]
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        user={user} 
        onLogout={handleLogout}
        onShowAuth={(type) => setAuthModal({ isOpen: true, type })}
      />
      <main>
        <Hero onGetStarted={() => user ? document.getElementById('simulasi').scrollIntoView({ behavior: 'smooth' }) : setAuthModal({ isOpen: true, type: 'register' })} />
        <Features />
        <StockList stocks={stocks} user={user} />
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
    </div>
  );
};

export default App;