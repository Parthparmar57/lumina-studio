
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const ServicesSlider: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({
    target: targetRef,
    axis: 'x'
  });

  return (
    <section className="py-24 bg-[#FCFAFA] overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <div className="max-w-xl">
          <span className="text-[#C5A059] text-[10px] font-bold tracking-[0.4em] uppercase mb-4 block">Crafting Excellence</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Our Creative Expertise</h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            From intimate weddings to high-end commercial campaigns, we bring your vision to life with precision and soul.
          </p>
        </div>
      </div>

      <div className="relative group">
        <div 
          ref={targetRef}
          className="flex overflow-x-auto space-x-8 px-6 pb-12 scrollbar-hide no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ y: -10 }}
              className="flex-shrink-0 w-[300px] md:w-[450px] bg-white group/card relative overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-[400px] overflow-hidden">
                <motion.img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover/card:bg-black/40 transition-colors duration-500" />
              </div>
              
              <div className="p-10">
                <h3 className="font-serif text-3xl mb-4">{service.title}</h3>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                  {service.description}
                </p>
                <button 
                  onClick={() => onNavigate('portfolio')}
                  className="flex items-center space-x-2 text-xs font-bold tracking-[0.2em] uppercase text-gray-900 group-hover/card:text-[#C5A059] transition-colors"
                >
                  <span>Explore Service</span>
                  <ArrowRight size={14} className="group-hover/card:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Background Text */}
        <div className="absolute -bottom-20 left-0 w-full text-[15rem] font-serif text-gray-100/50 pointer-events-none select-none z-[-1] whitespace-nowrap overflow-hidden">
          PASSION CREATIVITY ARTISTRY EMOTION
        </div>
      </div>
    </section>
  );
};

export default ServicesSlider;
