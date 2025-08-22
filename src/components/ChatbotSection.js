import React, { useState } from 'react';
import apiService from '../services/api';

const ChatbotSection = () => {
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Halo! Saya AI Investment Assistant yang dipowered oleh Deepseek. Ada yang bisa saya bantu tentang investasi saham?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const newMessages = [...messages, { type: 'user', text: input }];
    setMessages(newMessages);
    const userInput = input;
    setInput('');
    setIsLoading(true);

    try {
      // Menggunakan Deepseek API melalui backend
      const response = await apiService.sendChatMessage(userInput);
      
      setMessages([...newMessages, { 
        type: 'bot', 
        text: response.reply || response.message || 'Maaf, terjadi kesalahan dalam memproses permintaan Anda.' 
      }]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Fallback ke response manual jika Deepseek API gagal
      const predefinedResponses = {
        'apa itu saham': 'Saham adalah bukti kepemilikan suatu perusahaan. Ketika Anda membeli saham, Anda menjadi pemegang saham dan memiliki hak atas sebagian aset dan keuntungan perusahaan.',
        'bagaimana cara investasi': 'Langkah investasi saham: 1) Buka rekening sekuritas, 2) Tentukan tujuan investasi, 3) Riset perusahaan, 4) Diversifikasi portfolio, 5) Monitor secara berkala.',
        'apa itu diversifikasi': 'Diversifikasi adalah strategi menyebarkan investasi ke berbagai instrumen untuk mengurangi risiko. Jangan taruh semua telur dalam satu keranjang!',
        'kapan waktu terbaik beli saham': 'Waktu terbaik adalah ketika harga saham undervalued dibanding nilai fundamentalnya. Gunakan analisis teknikal dan fundamental untuk menentukan timing.',
        'apa itu PE ratio': 'Price to Earnings Ratio adalah perbandingan harga saham dengan laba per saham. PE rendah bisa menandakan saham undervalued, tapi perlu analisis lebih lanjut.',
      };

      let response = 'Maaf, saya sedang mengalami gangguan koneksi. Coba tanyakan tentang: "apa itu saham", "bagaimana cara investasi", "apa itu diversifikasi", "kapan waktu terbaik beli saham", atau "apa itu PE ratio".';
      
      // Check for predefined responses sebagai fallback
      const lowerInput = userInput.toLowerCase();
      Object.keys(predefinedResponses).forEach(key => {
        if (lowerInput.includes(key)) {
          response = predefinedResponses[key];
        }
      });

      setMessages([...newMessages, { type: 'bot', text: response }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="chatbot" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-800 text-center mb-4">AI Investment Assistant</h2>
        <p className="text-xl text-gray-600 text-center mb-12">Powered by Deepseek - Tanyakan apapun tentang investasi saham</p>
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border">
          <div className="h-96 overflow-y-auto p-6 space-y-4 border-b">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`px-4 py-2 rounded-lg max-w-xs lg:max-w-md ${
                  msg.type === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-xs text-gray-500 ml-2">Deepseek AI sedang berpikir...</span>
                </div>
              </div>
            )}
          </div>
          <div className="p-4 flex gap-4">
            <input 
              value={input} 
              onChange={e => setInput(e.target.value)} 
              onKeyPress={e => e.key === 'Enter' && sendMessage()} 
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="Tanya tentang investasi saham..." 
              disabled={isLoading}
            />
            <button 
              onClick={sendMessage} 
              disabled={isLoading}
              className={`px-6 py-3 rounded-lg transition duration-200 ${
                isLoading 
                  ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isLoading ? 'Mengirim...' : 'Kirim'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatbotSection;