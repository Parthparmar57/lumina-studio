
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 1,
    title: "Turning Moments into Timeless Stories",
    subtitle: "HIGH-END WEDDING & LIFESTYLE PHOTOGRAPHY",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920",
    cta: "View Portfolio",
    target: "portfolio"
  },
  {
    id: 2,
    title: "Capturing the Essence of Your Vision",
    subtitle: "COMMERCIAL & BRAND STORYTELLING",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1920",
    cta: "Our Services",
    target: "portfolio"
  },
  {
    id: 3,
    title: "Emotions Framed in Light",
    subtitle: "ARTISTIC PORTRAITS & CINEMATIC FILMS",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1920",
    cta: "Book a Shoot",
    target: "contact"
  }
];

const HeroSlider: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {/* Zoom Effect */}
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 6, ease: "linear" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_SLIDES[index].image})` }}
          />
          <div className="absolute inset-0 bg-black/40" />
          
          <div className="absolute inset-0 flex items-center justify-center text-center px-6">
            <div className="max-w-4xl">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="inline-block text-white/80 text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase mb-6"
              >
                {HERO_SLIDES[index].subtitle}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 1 }}
                className="font-serif text-5xl md:text-8xl text-white mb-10 leading-[1.1]"
              >
                {HERO_SLIDES[index].title}
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6"
              >
                <button 
                  onClick={() => onNavigate(HERO_SLIDES[index].target)}
                  className="px-10 py-4 bg-white text-gray-900 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#C5A059] hover:text-white transition-all duration-300"
                >
                  {HERO_SLIDES[index].cta}
                </button>
                <button 
                  onClick={() => onNavigate('contact')}
                  className="px-10 py-4 border border-white text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-gray-900 transition-all duration-300"
                >
                  Book Session
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-10 left-10 flex space-x-4 z-20">
        <button 
          onClick={prevSlide}
          className="p-3 border border-white/20 text-white hover:bg-white/10 transition-colors rounded-full"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={nextSlide}
          className="p-3 border border-white/20 text-white hover:bg-white/10 transition-colors rounded-full"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 right-10 flex space-x-3 z-20">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-[2px] transition-all duration-500 ${index === i ? 'w-12 bg-[#C5A059]' : 'w-6 bg-white/30'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
