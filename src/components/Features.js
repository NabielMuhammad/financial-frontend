import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard = ({ feature, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col h-full bg-lambo-pearl group cursor-pointer"
    >
      <div className="p-6 border border-b-0 border-lambo-ash-border flex-grow flex flex-col group-hover:border-lambo-graphite-border transition-colors">
        <div className="font-lambo text-[12px] uppercase text-lambo-steel-mid tracking-lambo mb-4 flex justify-between items-center">
          <span>{feature.date}</span>
          <ArrowRight size={16} className="text-lambo-carbony opacity-0 group-hover:opacity-100 group-hover:text-lambo-giallo transition-all transform -translate-x-2 group-hover:translate-x-0" />
        </div>
        <h3 className="font-lambo text-2xl uppercase text-lambo-carbony tracking-lambo mb-4 leading-tight">
          {feature.title}
        </h3>
        <p className="font-lambo text-base uppercase text-lambo-anvil tracking-lambo opacity-80 leading-relaxed">
          {feature.description}
        </p>
      </div>
      
      {/* Full bleed image below at 0px radius */}
      <div className="h-48 md:h-56 w-full overflow-hidden border border-lambo-ash-border group-hover:border-lambo-graphite-border transition-colors">
        <img 
          src={feature.image} 
          alt={feature.title} 
          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
      </div>
    </motion.div>
  );
};

const Features = () => {
  const features = [
    { 
      title: 'Simulasi Trading', 
      description: 'Berlatih trading dengan uang virtual dan data real-time tanpa risiko.', 
      date: '10 SEP 2026',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80'
    },
    { 
      title: 'Prediksi AI LSTM', 
      description: 'Model LSTM menganalisis pola historis untuk akurasi prediksi maksimal.', 
      date: '08 SEP 2026',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80'
    },
    { 
      title: 'Asisten Cerdas', 
      description: 'Chatbot AI siap menjawab pertanyaan teknikal Anda kapan saja.', 
      date: '05 SEP 2026',
      image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=800&q=80'
    },
    { 
      title: 'Edukasi Terstruktur', 
      description: 'Materi pembelajaran dari tingkat pemula hingga tingkat lanjut mahir.', 
      date: '01 SEP 2026',
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80'
    },
    { 
      title: 'Data Real-Time', 
      description: 'Harga saham yang diperbarui detik demi detik melalui sistem WebSocket.', 
      date: '28 AUG 2026',
      image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=800&q=80'
    },
    { 
      title: 'Keamanan Tingkat Tinggi', 
      description: 'Data pengguna dilindungi dengan enkripsi standar militer terjamin.', 
      date: '20 AUG 2026',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80'
    },
  ];

  return (
    <section id="fitur" className="bg-lambo-pearl py-12 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Heading Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title-block flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-lambo-ash-border pb-8"
        >
          <h2 className="font-lambo text-[40px] md:text-[54px] uppercase text-lambo-carbony tracking-lambo leading-[1.13] mb-4 md:mb-0">
            FITUR UTAMA<br />PLATFORM
          </h2>
          <a href="#" className="font-lambo text-[12px] uppercase text-lambo-carbony tracking-lambo hover:text-lambo-steel-mid transition-colors flex items-center gap-2 group">
            DESCUBRIR FITUR <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Three-Column Story Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;