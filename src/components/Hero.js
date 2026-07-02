import React from 'react';
import { ChevronRight, TrendingUp, Users, Target, BarChart3 } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  const stats = [
    { icon: <Users className="h-4 w-4 text-accent-blue" />, value: '10K+', label: 'Users Aktif' },
    { icon: <Target className="h-4 w-4 text-accent-emerald" />, value: '95%', label: 'Akurasi AI' },
    { icon: <BarChart3 className="h-4 w-4 text-accent-purple" />, value: '50+', label: 'Saham IDX' },
  ];

  const portfolioStocks = [
    { symbol: 'BBCA', change: '+2.3%', positive: true },
    { symbol: 'BBRI', change: '-1.2%', positive: false },
    { symbol: 'TLKM', change: '+0.8%', positive: true },
    { symbol: 'ASII', change: '+1.5%', positive: true },
  ];

  return (
    <section id="home" className="mesh-gradient min-h-screen flex items-center relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center glass-card-light px-4 py-2 mb-8">
              <span className="text-sm text-dark-300">
                🚀 Platform Edukasi #1 di Indonesia
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Belajar Investasi{' '}
              <br className="hidden sm:block" />
              Saham dengan{' '}
              <span className="gradient-text">AI Assistant</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-dark-400 mb-8 max-w-lg leading-relaxed">
              Platform edukasi dengan simulasi trading, prediksi harga AI, dan chatbot cerdas untuk membantu perjalanan investasi Anda.
            </p>

            {/* CTA */}
            <button
              onClick={onGetStarted}
              className="btn-glow text-lg px-8 py-4 flex items-center justify-center gap-2 mb-10"
            >
              Mulai Sekarang
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Stats */}
            <div className="flex flex-wrap gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className={`glass-card-light px-5 py-3 flex items-center gap-3 animate-fade-in animation-delay-${(i + 2) * 100}`}
                >
                  <div className="p-1.5 rounded-lg bg-white/5">{stat.icon}</div>
                  <div>
                    <div className="text-white font-bold text-lg">{stat.value}</div>
                    <div className="text-dark-500 text-xs">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Portfolio Card */}
          <div className="animate-float animation-delay-300">
            <div className="glass-card p-6 relative">
              {/* Card glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-accent-blue/20 via-accent-purple/20 to-accent-cyan/20 rounded-2xl blur-xl opacity-50" />

              <div className="relative">
                {/* Card Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-accent-blue/10">
                      <TrendingUp className="h-5 w-5 text-accent-blue" />
                    </div>
                    <h3 className="font-semibold text-white">Portfolio Simulator</h3>
                  </div>
                  <span className="text-xs text-dark-500">Live</span>
                </div>

                {/* Stock rows */}
                <div className="space-y-3 mb-6">
                  {portfolioStocks.map((stock) => (
                    <div
                      key={stock.symbol}
                      className="flex justify-between items-center p-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center text-xs font-bold text-white">
                          {stock.symbol.substring(0, 2)}
                        </div>
                        <span className="text-dark-200 font-medium text-sm">{stock.symbol}</span>
                      </div>
                      <span className={`font-semibold text-sm ${stock.positive ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                        {stock.change}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-dark-600 to-transparent mb-4" />

                {/* Total */}
                <div className="flex justify-between items-center">
                  <span className="text-dark-500 text-sm">Total Nilai</span>
                  <span className="text-2xl font-bold gradient-text">Rp 24.970.000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;