
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Facebook, ArrowRight } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', service: 'Wedding', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [aiInspiration, setAiInspiration] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const generateInspiration = async () => {
    if (!formState.message) return;
    setAiInspiration("Thinking...");
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Given this user's project description: "${formState.message}", suggest a creative and emotional visual theme or style for a photography session. Keep it under 60 words, sounding premium and artistic.`,
      });
      setAiInspiration(response.text || "Capture the light of your soul.");
    } catch (err) {
      setAiInspiration("Let's create something breathtaking together.");
    }
  };

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-[#C5A059] text-[10px] font-bold tracking-[0.4em] uppercase mb-4 block">Say Hello</span>
            <h1 className="font-serif text-6xl mb-12">Let's start your story.</h1>
            
            <div className="space-y-12 mb-16">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-[#FDF5E6] flex items-center justify-center text-[#C5A059]">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-400">Email Us</h4>
                  <p className="text-xl font-serif">hello@luminastudios.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-[#FDF5E6] flex items-center justify-center text-[#C5A059]">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-400">Call Us</h4>
                  <p className="text-xl font-serif">+44 (0) 20 1234 5678</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-[#FDF5E6] flex items-center justify-center text-[#C5A059]">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-400">Visit Us</h4>
                  <p className="text-xl font-serif">123 Creative Lane, London, UK</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-6">
              <a href="#" className="flex items-center space-x-2 text-xs font-bold tracking-widest uppercase text-gray-400 hover:text-gray-900 transition-colors">
                <Instagram size={16} /> <span>Instagram</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-xs font-bold tracking-widest uppercase text-gray-400 hover:text-gray-900 transition-colors">
                <Facebook size={16} /> <span>Facebook</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-12 shadow-2xl border border-gray-50"
          >
            {isSubmitted ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-[#FDF5E6] rounded-full flex items-center justify-center text-[#C5A059] mx-auto mb-8">
                  <ArrowRight size={32} />
                </div>
                <h2 className="font-serif text-4xl mb-4">Message Received.</h2>
                <p className="text-gray-500">We'll get back to you within 24 hours to discuss your project.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-10 text-xs font-bold tracking-widest uppercase text-[#C5A059] border-b border-[#C5A059] pb-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input 
                      type="text" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      placeholder="Your Name"
                      className="w-full bg-transparent border-b border-gray-200 py-4 outline-none focus:border-gray-900 transition-colors placeholder:text-gray-300" 
                    />
                  </div>
                  <div className="relative group">
                    <input 
                      type="email" 
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      placeholder="Your Email"
                      className="w-full bg-transparent border-b border-gray-200 py-4 outline-none focus:border-gray-900 transition-colors placeholder:text-gray-300" 
                    />
                  </div>
                </div>

                <div className="relative">
                  <select 
                    value={formState.service}
                    onChange={(e) => setFormState({...formState, service: e.target.value})}
                    className="w-full bg-transparent border-b border-gray-200 py-4 outline-none focus:border-gray-900 transition-colors text-gray-400 appearance-none"
                  >
                    <option>Wedding Story</option>
                    <option>Portrait Session</option>
                    <option>Commercial Shoot</option>
                    <option>Cinematic Film</option>
                  </select>
                  <div className="absolute right-0 bottom-4 pointer-events-none text-gray-300">▼</div>
                </div>

                <div className="relative group">
                  <textarea 
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    placeholder="Tell us about your project/vision"
                    className="w-full bg-transparent border-b border-gray-200 py-4 outline-none focus:border-gray-900 transition-colors resize-none placeholder:text-gray-300"
                  />
                </div>

                {/* AI Assistant Feature */}
                {formState.message.length > 10 && (
                  <div className="p-6 bg-[#FDF5E6] border-l-4 border-[#C5A059]">
                    <h5 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-2">Creative Assistant</h5>
                    {aiInspiration ? (
                       <p className="text-sm italic text-gray-700 leading-relaxed">{aiInspiration}</p>
                    ) : (
                      <button 
                        type="button"
                        onClick={generateInspiration}
                        className="text-xs font-bold text-[#C5A059] hover:underline"
                      >
                        Suggest a creative theme for my project...
                      </button>
                    )}
                  </div>
                )}

                <button 
                  disabled={isSubmitting}
                  className="w-full py-5 bg-gray-900 text-white text-xs font-bold tracking-[0.3em] uppercase hover:bg-[#C5A059] transition-all duration-500 disabled:bg-gray-400"
                >
                  {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
