import React from 'react';
import { TrendingUp } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-dark-900 to-dark-950 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 rounded-lg bg-accent-blue/10">
                <TrendingUp className="h-6 w-6 text-accent-blue" />
              </div>
              <span className="text-xl font-bold gradient-text">InvestMentor</span>
            </div>
            <p className="text-dark-500 text-sm leading-relaxed max-w-sm">
              Platform pembelajaran investasi saham terpercaya dengan teknologi AI untuk membantu perjalanan investasi Anda.
            </p>
          </div>

          {/* Features Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Fitur</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Simulasi Trading', id: 'simulasi' },
                { label: 'Prediksi AI', id: 'prediksi' },
                { label: 'AI Assistant', id: 'chatbot' },
                { label: 'Real-time Stocks', id: 'realtime' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-dark-500 hover:text-accent-blue transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Hubungi Kami</h4>
            <ul className="space-y-2.5">
              <li className="text-dark-500 text-sm">📧 support@investmentor.id</li>
              <li className="text-dark-500 text-sm">📱 Follow us on social media</li>
              <li className="text-dark-500 text-sm">🏢 Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8">
          <p className="text-dark-600 text-sm text-center">
            &copy; {new Date().getFullYear()} InvestMentor. All rights reserved. Built with ❤️ for Indonesian investors.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;