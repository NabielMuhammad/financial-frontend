import React from 'react';
import { BarChart3, Brain, Bot, BookOpen } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <BarChart3 className="h-7 w-7 text-accent-blue" />,
      bgColor: 'bg-accent-blue/10',
      title: 'Simulasi Trading',
      description: 'Berlatih trading dengan uang virtual dan data real-time tanpa risiko kerugian.',
    },
    {
      icon: <Brain className="h-7 w-7 text-accent-purple" />,
      bgColor: 'bg-accent-purple/10',
      title: 'Prediksi AI',
      description: 'Gunakan machine learning untuk memprediksi pergerakan harga saham.',
    },
    {
      icon: <Bot className="h-7 w-7 text-accent-emerald" />,
      bgColor: 'bg-accent-emerald/10',
      title: 'AI Chatbot',
      description: 'Dapatkan jawaban instan untuk pertanyaan investasi Anda.',
    },
    {
      icon: <BookOpen className="h-7 w-7 text-accent-amber" />,
      bgColor: 'bg-accent-amber/10',
      title: 'Edukasi Lengkap',
      description: 'Pelajari dasar-dasar investasi saham dengan mudah dan terstruktur.',
    },
  ];

  return (
    <section className="section-darker py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 text-center relative">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-fade-in">
          Fitur Unggulan
        </h2>
        <p className="text-lg text-dark-400 mb-14 max-w-2xl mx-auto animate-fade-in animation-delay-100">
          Platform pembelajaran investasi yang komprehensif dan didukung teknologi AI
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`glass-card p-6 text-left hover:border-accent-blue/30 hover:-translate-y-1 transition-all duration-300 group animate-fade-in animation-delay-${(index + 1) * 100}`}
            >
              <div className={`inline-flex p-3 rounded-xl ${feature.bgColor} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-dark-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;