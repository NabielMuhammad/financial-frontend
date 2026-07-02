import React, { useState } from 'react';
import { TrendingUp, LogOut, X, Menu } from 'lucide-react';

const Navbar = ({ user, onLogout, onShowAuth }) => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const navLinks = [
    { label: 'Beranda', id: 'home' },
    { label: 'Simulasi', id: 'simulasi' },
    { label: 'Prediksi', id: 'prediksi' },
    { label: 'AI Assistant', id: 'chatbot' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="p-2 rounded-lg bg-accent-blue/10">
              <TrendingUp className="h-6 w-6 text-accent-blue" />
            </div>
            <span className="text-xl font-bold gradient-text">InvestMentor</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="px-4 py-2 text-dark-400 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-300 text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple flex items-center justify-center text-white text-sm font-bold">
                    {user.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <span className="text-dark-300 text-sm font-medium">Halo, {user.name}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-1.5 text-dark-400 hover:text-accent-rose transition-colors duration-300 text-sm"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => onShowAuth('login')}
                className="btn-glow text-sm px-5 py-2"
              >
                Masuk
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-dark-400 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/5 animate-slide-down">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-dark-300 hover:text-white text-left px-4 py-3 rounded-lg hover:bg-white/5 transition-all duration-300"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 mt-2 border-t border-white/5">
                {user ? (
                  <button
                    onClick={onLogout}
                    className="flex items-center space-x-2 text-accent-rose px-4 py-3 w-full text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                ) : (
                  <button
                    onClick={() => { onShowAuth('login'); setIsOpen(false); }}
                    className="btn-glow w-full text-center py-3"
                  >
                    Masuk
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;