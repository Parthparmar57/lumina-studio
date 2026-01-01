
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO } from '../constants';

const CATEGORIES = ['All', 'Wedding', 'Portrait', 'Commercial', 'Cinematic'] as const;

const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<typeof CATEGORIES[number]>('All');

  const filteredItems = activeCategory === 'All' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(item => item.category === activeCategory);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-[#C5A059] text-[10px] font-bold tracking-[0.4em] uppercase mb-4 block">Selected Works</span>
            <h2 className="font-serif text-4xl md:text-6xl">Portfolio Showcase</h2>
          </div>
          
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative pb-1 text-xs font-bold tracking-widest uppercase transition-colors duration-300 ${
                  activeCategory === cat ? 'text-[#C5A059]' : 'text-gray-400 hover:text-gray-900'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="masonry-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="masonry-item group relative overflow-hidden cursor-pointer bg-gray-100"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                  <div className="text-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <span className="text-white/60 text-[10px] font-bold tracking-[0.3em] uppercase block mb-2">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-2xl text-white px-6">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
