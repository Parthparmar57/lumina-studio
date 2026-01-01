
import React from 'react';
import HeroSlider from '../components/HeroSlider';
import ServicesSlider from '../components/ServicesSlider';
import PortfolioSection from '../components/PortfolioSection';
import TestimonialSlider from '../components/TestimonialSlider';
import TeamSection from '../components/TeamSection';
import { motion } from 'framer-motion';

const Home: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <main>
      <HeroSlider onNavigate={onNavigate} />
      
      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1000" className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl" alt="About Lumina" />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 border-2 border-[#C5A059] -z-10" />
            </motion.div>
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-[#C5A059] text-[10px] font-bold tracking-[0.4em] uppercase mb-4 block">The Studio Philosophy</span>
            <h2 className="font-serif text-5xl mb-8 leading-tight">Every Frame Tells a Story Waiting to be Heard.</h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              At Lumina, we believe that photography is more than just a visual medium. It is an exploration of human emotion, a capture of the fleeting moment, and a celebration of light. 
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-10">
              Founded in 2012, our London-based studio has spent over a decade refining the art of visual storytelling. We don't just provide services; we partner with you to immortalize your most precious memories or elevate your brand's visual identity.
            </p>
            <button 
              onClick={() => onNavigate('portfolio')}
              className="group flex items-center space-x-4 text-xs font-bold tracking-[0.2em] uppercase"
            >
              <span className="pb-1 border-b border-gray-900 group-hover:border-[#C5A059] transition-colors">Learn more about us</span>
              <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-gray-900 group-hover:text-white transition-all">
                →
              </div>
            </button>
          </div>
        </div>
      </section>

      <ServicesSlider onNavigate={onNavigate} />
      <PortfolioSection />
      
      {/* Why Choose Us */}
      <section className="py-24 bg-[#FCFAFA]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl mb-6">Why Creative Souls Choose Us</h2>
            <div className="w-20 h-[1px] bg-[#C5A059] mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Bespoke Approach", desc: "No two stories are alike. We tailor every session to reflect your unique personality and aesthetic." },
              { title: "Advanced Optics", desc: "Using only top-tier cinematic equipment and high-end lenses to ensure breathtaking clarity." },
              { title: "Artistic Post-Production", desc: "Our signature color grading and retouching process creates that timeless, editorial look." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05 }}
                className="p-10 bg-white border border-gray-50 text-center transition-all duration-300 hover:shadow-xl"
              >
                <span className="text-4xl font-serif text-[#C5A059] mb-6 block">0{i + 1}</span>
                <h4 className="text-xs font-bold tracking-widest uppercase mb-4">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />

      <TestimonialSlider />

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-gray-900">
        <div className="absolute inset-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover" alt="CTA BG" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="font-serif text-5xl md:text-7xl text-white mb-10">Let's Create Magic Together</h2>
          <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
            Ready to book your session or discuss a project? Our team is excited to hear your story.
          </p>
          <button 
            onClick={() => onNavigate('contact')}
            className="px-12 py-5 bg-[#C5A059] text-white text-xs font-bold tracking-[0.3em] uppercase hover:bg-white hover:text-gray-900 transition-all duration-500 shadow-xl"
          >
            Get in Touch
          </button>
        </div>
      </section>
    </main>
  );
};

export default Home;
