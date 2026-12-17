import React from 'react';
import { TrendingUp, Github, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-dark-900 to-dark-950 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4 group w-fit">
              <div className="p-2 rounded-xl bg-accent-blue/10 group-hover:bg-accent-blue/20 transition-colors">
                <TrendingUp className="h-5 w-5 text-accent-blue" />
              </div>
              <span className="text-lg font-bold gradient-text">InvestMentor</span>
            </a>
            <p className="text-dark-500 text-sm leading-relaxed max-w-sm mb-6">
              Platform edukasi investasi saham Indonesia dengan teknologi AI. Belajar, simulasi, dan analisis dalam satu tempat.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Github className="h-4 w-4" />, href: 'https://github.com', label: 'GitHub' },
                { icon: <Twitter className="h-4 w-4" />, href: 'https://twitter.com', label: 'Twitter' },
                { icon: <Mail className="h-4 w-4" />, href: 'mailto:support@investmentor.id', label: 'Email' },
              ].map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-dark-500 hover:text-accent-blue hover:border-accent-blue/30 transition-all" aria-label={social.label}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Platform</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Simulasi Trading', id: 'simulasi' },
                { label: 'Prediksi AI', id: 'prediksi' },
                { label: 'Fitur Unggulan', id: 'fitur' },
                { label: 'Real-time Stocks', id: 'realtime' },
              ].map((link) => (
                <li key={link.id}><a href={`#${link.id}`} className="text-dark-500 hover:text-accent-blue transition-colors text-sm">{link.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Kontak</h4>
            <ul className="space-y-2.5">
              <li><a href="mailto:support@investmentor.id" className="text-dark-500 hover:text-accent-blue transition-colors text-sm">support@investmentor.id</a></li>
              <li className="text-dark-500 text-sm">Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-dark-600 text-xs">{'\u00a9'} {new Date().getFullYear()} InvestMentor. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" onClick={(e) => e.preventDefault()} className="text-dark-600 hover:text-dark-400 text-xs transition-colors">Privacy Policy</a>
            <a href="/terms" onClick={(e) => e.preventDefault()} className="text-dark-600 hover:text-dark-400 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;