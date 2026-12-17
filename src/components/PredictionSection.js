import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Activity, ChevronDown, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import StockChart from './StockChart';

const STOCKS = [
  { value: 'BBCA', label: 'BBCA \u2014 Bank Central Asia' },
  { value: 'BBRI', label: 'BBRI \u2014 Bank Rakyat Indonesia' },
  { value: 'BMRI', label: 'BMRI \u2014 Bank Mandiri' },
  { value: 'TLKM', label: 'TLKM \u2014 Telkom Indonesia' },
  { value: 'ASII', label: 'ASII \u2014 Astra International' },
  { value: 'GOTO', label: 'GOTO \u2014 GoTo Gojek Tokopedia' },
  { value: 'UNVR', label: 'UNVR \u2014 Unilever Indonesia' },
  { value: 'ICBP', label: 'ICBP \u2014 Indofood CBP' },
];

const PredictionSection = ({ predictions, onGetPrediction, isLoading }) => {
  const [selectedStock, setSelectedStock] = useState('BBCA');
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const handlePredict = async () => { await onGetPrediction(selectedStock); };
  const selectedLabel = STOCKS.find(s => s.value === selectedStock)?.label || selectedStock;

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'BUY': return 'text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/20';
      case 'SELL': return 'text-[#f43f5e] bg-[#f43f5e]/10 border border-[#f43f5e]/20';
      default: return 'text-[#f59e0b] bg-[#f59e0b]/10 border border-[#f59e0b]/20';
    }
  };

  return (
    <section id="prediksi" className="bg-lambo-carbony py-24 overflow-hidden border-t border-lambo-graphite-border">
      <div className="container mx-auto px-4 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center bg-lambo-carbon-deep border border-lambo-graphite-border px-4 py-1.5 mb-4 text-xs text-lambo-pearl font-lambo uppercase tracking-widest">
            PREDIKSI AI
          </span>
          <h2 className="text-3xl md:text-5xl font-lambo tracking-lambo text-lambo-pearl mb-4 uppercase">
            PREDIKSI HARGA SAHAM
          </h2>
          <p className="text-lambo-steel-mid max-w-xl mx-auto font-lambo uppercase tracking-lambo text-sm">
            Model Machine Learning menganalisis data historis untuk memberikan prediksi pergerakan harga.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-lambo-carbon-deep border border-lambo-graphite-border p-6 lg:p-8"
          >
            <div className="mb-8">
              <label className="flex items-center gap-2 text-lambo-pearl font-lambo text-sm mb-3 tracking-lambo uppercase">
                <Activity className="h-4 w-4 text-lambo-giallo" /> PILIH SAHAM
              </label>
              <div className="relative">
                <button 
                  onClick={() => setIsSelectOpen(!isSelectOpen)} 
                  className="w-full text-left flex items-center justify-between border border-lambo-graphite-border bg-lambo-carbony text-lambo-pearl px-4 py-4 font-lambo tracking-lambo uppercase focus:border-lambo-giallo transition-colors outline-none" 
                  type="button"
                >
                  <span>{selectedLabel}</span>
                  <ChevronDown className={`h-4 w-4 text-lambo-steel-mid transition-transform ${isSelectOpen ? 'rotate-180' : ''}`} />
                </button>
                {isSelectOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-lambo-carbony border border-lambo-graphite-border max-h-48 overflow-y-auto z-10">
                    {STOCKS.map((stock) => (
                      <button 
                        key={stock.value} 
                        onClick={() => { setSelectedStock(stock.value); setIsSelectOpen(false); }} 
                        className={`w-full text-left px-4 py-3 font-lambo tracking-lambo text-sm uppercase transition-colors ${selectedStock === stock.value ? 'text-lambo-giallo bg-lambo-pure/50' : 'text-lambo-steel-mid hover:bg-lambo-pure hover:text-lambo-pearl'}`}
                      >
                        {stock.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button 
              onClick={handlePredict} 
              disabled={isLoading} 
              className="btn-giallo w-full justify-center py-4 font-lambo tracking-lambo disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  MENGANALISIS...
                </span>
              ) : 'DAPATKAN PREDIKSI AI'}
            </button>

            {predictions && !isLoading && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8"
              >
                <div className="border border-lambo-giallo bg-lambo-carbony p-6">
                  <h3 className="font-lambo text-lg tracking-lambo text-lambo-pearl mb-6 text-center flex items-center justify-center gap-2 uppercase">
                    <Activity className="h-5 w-5 text-lambo-giallo" /> HASIL PREDIKSI — {predictions.symbol || selectedStock}
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-lambo-carbon-deep border border-lambo-graphite-border p-5 text-center">
                      <TrendingUp className="h-6 w-6 text-[#10b981] mx-auto mb-3" />
                      <div className="text-2xl font-bold text-[#10b981] font-mono mb-1">Rp {predictions.predicted_price?.toLocaleString()}</div>
                      <div className="text-xs text-lambo-steel-mid font-lambo tracking-lambo uppercase">PREDIKSI HARGA</div>
                    </div>
                    <div className="bg-lambo-carbon-deep border border-lambo-graphite-border p-5 text-center">
                      <div className="relative w-12 h-12 mx-auto mb-3">
                        <svg className="transform -rotate-90 w-12 h-12" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#313131" strokeWidth="3" />
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#ffc000" strokeWidth="3" strokeDasharray={`${(predictions.confidence || 0) * 0.88} 88`} strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-lambo-giallo">
                          {predictions.confidence}%
                        </div>
                      </div>
                      <div className="text-xs text-lambo-steel-mid font-lambo tracking-lambo uppercase">KEYAKINAN</div>
                    </div>
                    <div className="bg-lambo-carbon-deep border border-lambo-graphite-border p-5 text-center">
                      {predictions.trend === 'SELL' ? <TrendingDown className="h-6 w-6 text-[#f43f5e] mx-auto mb-3" /> : <TrendingUp className="h-6 w-6 text-[#10b981] mx-auto mb-3" />}
                      <div className={`text-lg font-bold mb-1 inline-block px-4 py-1 font-lambo tracking-lambo uppercase ${getTrendColor(predictions.trend)}`}>
                        {predictions.trend}
                      </div>
                      <div className="text-xs text-lambo-steel-mid font-lambo tracking-lambo uppercase mt-2">SINYAL</div>
                    </div>
                  </div>

                  {predictions.note && (
                    <div className="mt-6 p-4 bg-[#f59e0b]/5 border border-[#f59e0b]/20 flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-[#f59e0b] flex-shrink-0" />
                      <p className="text-sm font-lambo uppercase tracking-lambo text-[#f59e0b] opacity-90">{predictions.note}</p>
                    </div>
                  )}
                  
                  <p className="text-[10px] text-lambo-steel-mid font-lambo tracking-lambo uppercase text-center mt-6">
                    ⚠️ PREDIKSI AI BUKAN NASIHAT INVESTASI. SELALU LAKUKAN RISET SENDIRI.
                  </p>
                </div>
                
                <div className="mt-8 border border-lambo-graphite-border p-4 bg-lambo-carbon-deep">
                  <StockChart symbol={predictions.symbol || selectedStock} predictions={predictions} />
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PredictionSection;