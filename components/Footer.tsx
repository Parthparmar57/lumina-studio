
import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h2 className="font-serif text-3xl font-medium mb-6">LUMINA<span className="text-[#C5A059]">.</span></h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Creating cinematic stories through high-end photography and videography. We believe every moment has a soul.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="text-gray-400 hover:text-[#C5A059] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-[#C5A059] transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-[#C5A059] transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-8">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#C5A059] transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-[#C5A059] transition-colors">Portfolios</a></li>
              <li><a href="#" className="hover:text-[#C5A059] transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-[#C5A059] transition-colors">Journal</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-8">Studio</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-center space-x-3">
                <MapPin size={16} className="text-[#C5A059]" />
                <span>123 Creative Lane, London, UK</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-[#C5A059]" />
                <span>+44 (0) 20 1234 5678</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-[#C5A059]" />
                <span>hello@luminastudios.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-8">Newsletter</h3>
            <p className="text-sm text-gray-500 mb-6">Join our creative community for updates.</p>
            <div className="flex border-b border-gray-300 pb-2 focus-within:border-[#C5A059] transition-colors">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-transparent text-sm w-full outline-none placeholder:text-gray-300"
              />
              <button className="text-xs font-bold tracking-widest uppercase hover:text-[#C5A059]">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400">
          <p>© 2024 LUMINA STUDIOS. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 mt-4 md:next-0">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
