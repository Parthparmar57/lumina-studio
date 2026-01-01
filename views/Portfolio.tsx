
import React from 'react';
import PortfolioSection from '../components/PortfolioSection';
import { motion } from 'framer-motion';

const Portfolio: React.FC = () => {
  return (
    <div className="pt-32">
      <section className="container mx-auto px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <span className="text-[#C5A059] text-[10px] font-bold tracking-[0.4em] uppercase mb-4 block">Visual Archive</span>
          <h1 className="font-serif text-6xl md:text-8xl mb-8">Selected works across a decade.</h1>
          <p className="text-gray-500 text-xl leading-relaxed">
            Our portfolio is a collection of fleeting moments captured forever. We invite you to explore our vision.
          </p>
        </motion.div>
      </section>
      
      <PortfolioSection />
      
      {/* Featured Reel placeholder */}
      <section className="py-24 bg-[#FCFAFA]">
        <div className="container mx-auto px-6">
          <div className="relative aspect-video bg-black overflow-hidden group shadow-2xl">
             <img src="https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[3s]" alt="Reel" />
             <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-24 h-24 rounded-full border border-white/50 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white group-hover:text-gray-900 transition-all duration-500 backdrop-blur-sm">
                  <span className="ml-1">▶</span>
                </button>
             </div>
             <div className="absolute bottom-8 left-8">
                <span className="text-white/60 text-[10px] font-bold tracking-[0.3em] uppercase block mb-1">2024 SHOWREEL</span>
                <h3 className="text-white font-serif text-3xl">Cinematic Highlights</h3>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
