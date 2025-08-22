import React, { useState } from 'react';
import { TrendingUp, LogOut, X, Menu } from 'lucide-react';


const Navbar = ({ user, onLogout, onShowAuth }) => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-800">InvestMentor</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition">Beranda</button>
            <button onClick={() => scrollToSection('simulasi')} className="text-gray-700 hover:text-blue-600 transition">Simulasi</button>
            <button onClick={() => scrollToSection('prediksi')} className="text-gray-700 hover:text-blue-600 transition">Prediksi</button>
            <button onClick={() => scrollToSection('chatbot')} className="text-gray-700 hover:text-blue-600 transition">AI Assistant</button>
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Halo, {user.name}</span>
                <button onClick={onLogout} className="flex items-center space-x-1 text-red-600 hover:text-red-700">
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button onClick={() => onShowAuth('login')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Masuk
              </button>
            )}
          </div>
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {isOpen && (
          <div className="md:hidden py-4 border-t flex flex-col space-y-4">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 text-left">Beranda</button>
            <button onClick={() => scrollToSection('simulasi')} className="text-gray-700 text-left">Simulasi</button>
            <button onClick={() => scrollToSection('prediksi')} className="text-gray-700 text-left">Prediksi</button>
            <button onClick={() => scrollToSection('chatbot')} className="text-gray-700 text-left">AI Assistant</button>
            {user ? (
              <button onClick={onLogout} className="flex items-center space-x-1 text-red-600">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            ) : (
              <button onClick={() => onShowAuth('login')} className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full">
                Masuk
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;