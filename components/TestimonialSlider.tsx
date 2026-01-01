
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { Quote, Star } from 'lucide-react';

const TestimonialSlider: React.FC = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-[#FDF5E6]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <Quote className="text-[#C5A059] mb-10" size={40} strokeWidth={1} />
          
          <div className="max-w-3xl min-h-[300px] flex items-center justify-center relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <div className="flex space-x-1 mb-6">
                  {[...Array(TESTIMONIALS[idx].rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>
                
                <p className="font-serif text-2xl md:text-3xl italic text-gray-800 leading-relaxed mb-10">
                  "{TESTIMONIALS[idx].content}"
                </p>
                
                <div className="flex items-center space-x-4">
                  <img 
                    src={TESTIMONIALS[idx].image} 
                    alt={TESTIMONIALS[idx].name} 
                    className="w-12 h-12 rounded-full grayscale"
                  />
                  <div className="text-left">
                    <h5 className="font-bold text-xs tracking-widest uppercase">{TESTIMONIALS[idx].name}</h5>
                    <span className="text-gray-400 text-[10px] tracking-widest uppercase">{TESTIMONIALS[idx].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="flex space-x-3 mt-12">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === i ? 'bg-[#C5A059] w-6' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
