import { BarChart3, Brain, Bot, BookOpen } from 'lucide-react';


const Features = () => {
  const features = [
    { 
      icon: <BarChart3 className="h-12 w-12 text-blue-600" />, 
      title: "Simulasi Trading", 
      description: "Berlatih trading dengan uang virtual dan data real-time." 
    },
    { 
      icon: <Brain className="h-12 w-12 text-purple-600" />, 
      title: "Prediksi AI", 
      description: "Gunakan machine learning untuk memprediksi pergerakan harga." 
    },
    { 
      icon: <Bot className="h-12 w-12 text-green-600" />, 
      title: "AI Chatbot", 
      description: "Dapatkan jawaban instan untuk pertanyaan investasi Anda." 
    },
    { 
      icon: <BookOpen className="h-12 w-12 text-orange-600" />, 
      title: "Edukasi Lengkap", 
      description: "Pelajari dasar-dasar investasi saham dengan mudah." 
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Fitur Unggulan</h2>
        <p className="text-xl text-gray-600 mb-12">Platform pembelajaran investasi yang komprehensif</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-xl hover:shadow-lg transition duration-300 border border-gray-100">
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Features;