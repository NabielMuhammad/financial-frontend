import React, { useRef, useState } from 'react';
import { ArrowRight, Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = ({ onGetStarted }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] bg-lambo-carbony flex items-center overflow-hidden">
      {/* VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/Vidio.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay agar teks tetap terbaca dengan kontras tajam */}
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 w-full">
        <div className="w-full lg:w-3/4 pt-20 pb-32">
          
          {/* Eyebrow Label */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 uppercase text-lambo-pearl text-sm tracking-widest font-lambo flex items-center gap-3"
          >
            <div className="w-8 h-[2px] bg-lambo-giallo"></div>
            Platform Edukasi Investasi
          </motion.div>

          {/* Monolithic Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-[72px] lg:text-[100px] leading-[0.95] text-lambo-pearl font-lambo tracking-lambo mb-8"
          >
            KECERDASAN<br />
            BUATAN<br />
            UNTUK SAHAM
          </motion.h1>

          {/* Body Copy */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lambo-pearl text-lg mb-12 max-w-lg uppercase font-lambo tracking-lambo leading-relaxed opacity-80"
          >
            Simulasi trading tanpa risiko, prediksi harga berbasis AI, dan asisten cerdas dalam satu antarmuka eksklusif.
          </motion.p>

          {/* Action Row */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-6"
          >
            <button onClick={onGetStarted} className="btn-giallo font-lambo tracking-lambo group">
              MULAI SEKARANG <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#fitur" onClick={(e) => { e.preventDefault(); document.getElementById('fitur')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-ghost-dark font-lambo tracking-lambo uppercase text-sm group">
              PELAJARI FITUR <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Hero slide indicator and pause control anchored to bottom right */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 right-10 z-10 hidden lg:flex items-center gap-6"
      >
        <div className="flex gap-4">
          <div className="w-10 h-0.5 bg-lambo-pearl"></div>
          <div className="w-10 h-0.5 bg-lambo-steel-mid"></div>
          <div className="w-10 h-0.5 bg-lambo-steel-mid"></div>
        </div>
        <button
          onClick={togglePlay}
          className="border border-lambo-pearl w-10 h-10 flex items-center justify-center hover:bg-lambo-pearl hover:text-lambo-carbony transition-colors text-lambo-pearl"
          title={isPlaying ? 'Pause Video' : 'Play Video'}
        >
          {isPlaying
            ? <Pause size={14} />
            : <Play size={14} className="ml-1" />
          }
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;