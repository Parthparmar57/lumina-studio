
import React from 'react';
import { motion } from 'framer-motion';
import { TEAM } from '../constants';

const TeamSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#C5A059] text-[10px] font-bold tracking-[0.4em] uppercase mb-4 block">Our Visionaries</span>
          <h2 className="font-serif text-5xl mb-6">Meet the Creatives</h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            The talent behind the lens. We are a collective of artists dedicated to the pursuit of visual excellence and emotional truth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {TEAM.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-8 shadow-sm">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                
                {/* Subtle Overlay with Role */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                  <motion.div 
                    initial={{ y: 20 }}
                    whileInView={{ y: 0 }}
                    className="text-center"
                  >
                    <span className="text-white text-[10px] font-bold tracking-[0.4em] uppercase">
                      {member.role}
                    </span>
                  </motion.div>
                </div>
              </div>

              <div className="text-center px-4">
                <h3 className="font-serif text-2xl mb-2 group-hover:text-[#C5A059] transition-colors">
                  {member.name}
                </h3>
                <p className="text-gray-400 text-xs font-bold tracking-widest uppercase mb-4">
                  {member.role}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
