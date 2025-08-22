import React, { useState } from 'react';


const PredictionSection = ({ predictions, onGetPrediction }) => {
  const [selectedStock, setSelectedStock] = useState('BBCA');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetPrediction = async () => {
    setIsLoading(true);
    await onGetPrediction(selectedStock);
    setIsLoading(false);
  };

  return (
    <section id="prediksi" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-800 text-center mb-4">Prediksi Harga Saham</h2>
        <p className="text-xl text-gray-600 text-center mb-12">Gunakan AI untuk memprediksi pergerakan saham</p>
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 border">
          <select 
            value={selectedStock} 
            onChange={(e) => setSelectedStock(e.target.value)} 
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="BBCA">Bank Central Asia (BBCA)</option>
            <option value="BBRI">Bank Rakyat Indonesia (BBRI)</option>
            <option value="TLKM">Telkom Indonesia (TLKM)</option>
            <option value="ASII">Astra International (ASII)</option>
          </select>
          <button 
            onClick={handleGetPrediction}
            disabled={isLoading}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition duration-200 disabled:bg-gray-400"
          >
            {isLoading ? 'Menganalisis...' : 'Dapatkan Prediksi AI'}
          </button>
          {predictions && (
            <div className="mt-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Hasil Prediksi untuk {selectedStock}</h3>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-2xl font-bold text-green-600 mb-1">Rp {predictions.predicted_price.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Prediksi Harga</div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{predictions.confidence}%</div>
                  <div className="text-sm text-gray-600">Tingkat Keyakinan</div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className={`text-2xl font-bold mb-1 ${
                    predictions.trend === 'BUY' ? 'text-green-600' : 
                    predictions.trend === 'SELL' ? 'text-red-600' : 'text-yellow-600'
                  }`}>
                    {predictions.trend}
                  </div>
                  <div className="text-sm text-gray-600">Rekomendasi</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
export default PredictionSection;