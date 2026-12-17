import React, { useState } from 'react';
import { Menu, Search } from 'lucide-react';

const Navbar = ({ onShowAuth, user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed w-full z-50 bg-lambo-carbony text-lambo-pearl h-16 flex items-center border-b border-lambo-graphite-border">
        <div className="w-full px-4 lg:px-8 flex justify-between items-center h-full">
          
          {/* Left: Menu */}
          <div className="flex-1 flex items-center relative">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`flex items-center gap-3 transition-colors ${isMenuOpen ? 'text-lambo-giallo' : 'hover:text-lambo-giallo'}`}
            >
              <Menu size={20} />
              <span className="font-lambo text-xs tracking-lambo uppercase hidden md:block mt-1">MENU</span>
            </button>
            
            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute top-full left-0 mt-4 w-64 bg-lambo-carbon-deep border border-lambo-graphite-border shadow-2xl z-50">
                <div className="flex flex-col">
                  <a href="#home" onClick={() => setIsMenuOpen(false)} className="px-6 py-4 font-lambo tracking-lambo text-sm hover:bg-lambo-pure hover:text-lambo-giallo transition-colors border-b border-lambo-graphite-border uppercase">
                    Beranda
                  </a>
                  <a href="#fitur" onClick={() => setIsMenuOpen(false)} className="px-6 py-4 font-lambo tracking-lambo text-sm hover:bg-lambo-pure hover:text-lambo-giallo transition-colors border-b border-lambo-graphite-border uppercase">
                    Fitur Utama
                  </a>
                  <a href="#simulasi" onClick={() => setIsMenuOpen(false)} className="px-6 py-4 font-lambo tracking-lambo text-sm hover:bg-lambo-pure hover:text-lambo-giallo transition-colors border-b border-lambo-graphite-border uppercase">
                    Simulasi Trading
                  </a>
                  <a href="#prediksi" onClick={() => setIsMenuOpen(false)} className="px-6 py-4 font-lambo tracking-lambo text-sm hover:bg-lambo-pure hover:text-lambo-giallo transition-colors uppercase">
                    Prediksi AI
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Center: Logo */}
          <div className="flex-1 flex justify-center">
            <a href="#" className="font-lambo text-2xl tracking-widest font-bold uppercase">
              INVESTMENTOR
            </a>
          </div>

          {/* Right: Actions / Auth */}
          <div className="flex-1 flex justify-end items-center gap-6">
            <button className="hover:text-lambo-giallo transition-colors">
              <Search size={20} />
            </button>
            
            <div className="hidden md:block">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="font-lambo text-xs tracking-lambo uppercase mt-1">{user.name}</span>
                  <button onClick={onLogout} className="btn-outline-lambo text-xs py-2 px-4 font-lambo tracking-lambo uppercase">
                    Logout
                  </button>
                </div>
              ) : (
                <button onClick={() => onShowAuth('login')} className="btn-ghost-dark font-lambo text-xs tracking-lambo uppercase mt-1">
                  LOGIN / REGISTER
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
      
      {/* Overlay to close menu when clicking outside */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-transparent" 
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;