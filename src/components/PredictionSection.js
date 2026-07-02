import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

const PredictionSection = ({ predictions, onGetPrediction }) => {
  const [selectedStock, setSelectedStock] = useState('BBCA');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetPrediction = async () => {
    setIsLoading(true);
    await onGetPrediction(selectedStock);
    setIsLoading(false);
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'BUY': return 'text-accent-emerald bg-accent-emerald/10';
      case 'SELL': return 'text-accent-rose bg-accent-rose/10';
      default: return 'text-accent-amber bg-accent-amber/10';
    }
  };

  return (
    <section id="prediksi" className="section-darker py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4 animate-fade-in">
          Prediksi Harga Saham
        </h2>
        <p className="text-lg text-dark-400 text-center mb-12 animate-fade-in animation-delay-100">
          Gunakan AI untuk memprediksi pergerakan saham
        </p>

        <div className="max-w-4xl mx-auto glass-card p-8 animate-fade-in animation-delay-200">
          {/* Stock Selector */}
          <div className="flex items-center gap-3 mb-4">
            <Activity className="h-5 w-5 text-accent-purple" />
            <span className="text-dark-300 font-medium">Pilih Saham</span>
          </div>
          <select
            value={selectedStock}
            onChange={(e) => setSelectedStock(e.target.value)}
            className="input-glow w-full mb-5"
          >
            <option value="BBCA">Bank Central Asia (BBCA)</option>
            <option value="BBRI">Bank Rakyat Indonesia (BBRI)</option>
            <option value="TLKM">Telkom Indonesia (TLKM)</option>
            <option value="ASII">Astra International (ASII)</option>
          </select>

          <button
            onClick={handleGetPrediction}
            disabled={isLoading}
            className="btn-glow w-full py-4 text-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Menganalisis...
              </span>
            ) : (
              'Dapatkan Prediksi AI'
            )}
          </button>

          {/* Results */}
          {predictions && (
            <div className="mt-8 animate-scale-in">
              <div className="gradient-border glass-card-light p-6">
                <h3 className="text-lg font-semibold text-white mb-6 text-center flex items-center justify-center gap-2">
                  <Activity className="h-5 w-5 text-accent-purple" />
                  Hasil Prediksi untuk {selectedStock}
                </h3>

                <div className="grid md:grid-cols-3 gap-4">
                  {/* Predicted Price */}
                  <div className="glass-card-light p-5 text-center">
                    <div className="flex justify-center mb-2">
                      <TrendingUp className="h-6 w-6 text-accent-emerald" />
                    </div>
                    <div className="text-2xl font-bold text-accent-emerald mb-1">
                      Rp {predictions.predicted_price.toLocaleString()}
                    </div>
                    <div className="text-sm text-dark-500">Prediksi Harga</div>
                  </div>

                  {/* Confidence */}
                  <div className="glass-card-light p-5 text-center">
                    <div className="flex justify-center mb-2">
                      <div className="relative w-12 h-12">
                        <svg className="transform -rotate-90 w-12 h-12" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(59,130,246,0.15)" strokeWidth="3" />
                          <circle
                            cx="18" cy="18" r="14" fill="none"
                            stroke="#3b82f6" strokeWidth="3"
                            strokeDasharray={`${predictions.confidence * 0.88} 88`}
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-accent-blue mb-1">
                      {predictions.confidence}%
                    </div>
                    <div className="text-sm text-dark-500">Tingkat Keyakinan</div>
                  </div>

                  {/* Trend */}
                  <div className="glass-card-light p-5 text-center">
                    <div className="flex justify-center mb-2">
                      {predictions.trend === 'SELL'
                        ? <TrendingDown className="h-6 w-6 text-accent-rose" />
                        : <TrendingUp className="h-6 w-6 text-accent-emerald" />}
                    </div>
                    <div className={`text-2xl font-bold mb-1 inline-block px-4 py-1 rounded-full ${getTrendColor(predictions.trend)}`}>
                      {predictions.trend}
                    </div>
                    <div className="text-sm text-dark-500 mt-1">Rekomendasi</div>
                  </div>
                </div>

                {/* Disclaimer */}
                <p className="text-xs text-dark-600 text-center mt-5">
                  ⚠️ Ini hanya prediksi AI dan bukan nasihat investasi. Selalu lakukan riset sendiri.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PredictionSection;