import { ChevronRight } from 'lucide-react';


const Hero = ({ onGetStarted }) => (
  <section id="home" className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Belajar Investasi Saham dengan <span className="text-blue-600">AI Assistant</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Platform edukasi dengan simulasi trading, prediksi harga AI, dan chatbot cerdas.
          </p>
          <button 
            onClick={onGetStarted} 
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center"
          >
            Mulai Sekarang <ChevronRight className="ml-2 h-5 w-5" />
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-2xl p-6">
          <h3 className="font-semibold text-gray-800 mb-4">Portfolio Simulator</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">BBCA</span>
              <span className="text-green-600 font-semibold">+2.3%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">BBRI</span>
              <span className="text-red-600 font-semibold">-1.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">TLKM</span>
              <span className="text-green-600 font-semibold">+0.8%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">ASII</span>
              <span className="text-green-600 font-semibold">+1.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default Hero;