import React from 'react';
import { ArrowRight, Linkedin, Twitter, Instagram, Facebook, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black pt-20 pb-10 relative border-t border-white/5">
       {/* Large CTA */}
       <div className="container mx-auto px-4 text-center mb-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white text-black text-xs font-bold mb-6">
             <div className="w-2 h-2 bg-black rounded-full"></div> Radison
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
             Let's talk about <br />
             your next big move
          </h2>
          <p className="text-gray-400 mb-10">Hop on a call with us to see how our <br/> services can accelerate your growth.</p>
          
          <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-all flex items-center gap-2 mx-auto shadow-[0_0_30px_rgba(79,70,229,0.3)]">
             Book a discovery call <ArrowRight size={16} />
          </button>
          
          {/* Bottom Nav */}
          <div className="mt-16 flex flex-wrap justify-center gap-4 md:gap-8">
             {['Process', 'Services', 'Benefits', 'Plans', 'Contact'].map((item) => (
                <a key={item} href="#" className="px-4 py-2 rounded-full bg-[#0f0f0f] border border-white/5 text-xs text-gray-300 hover:text-white hover:border-white/20 transition-all">
                   {item}
                </a>
             ))}
          </div>
       </div>

       {/* Bottom Footer */}
       <div className="container mx-auto px-4 border-t border-white/5 pt-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
             <div className="md:col-span-2">
                <div className="flex items-center gap-2 mb-4 text-white font-bold text-xl">
                   <div className="w-6 h-6 grid grid-cols-2 gap-0.5">
                      <div className="bg-white rounded-tl-sm"></div>
                      <div className="bg-white/50 rounded-tr-sm"></div>
                      <div className="bg-white/50 rounded-bl-sm"></div>
                      <div className="bg-white rounded-br-sm"></div>
                   </div>
                   Radison
                </div>
                <p className="text-gray-400 text-xs max-w-xs mb-6">Your trusted partner in AI solutions, creating smarter systems for smarter businesses.</p>
                <div className="flex gap-3">
                   {[Linkedin, Twitter, Instagram, Facebook, Github].map((Icon, i) => (
                      <a key={i} href="#" className="w-8 h-8 rounded bg-[#1a1a1a] flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                         <Icon size={14} />
                      </a>
                   ))}
                </div>
             </div>
             
             <div>
                <h4 className="text-white font-medium mb-4">Sections</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                   <li><a href="#" className="hover:text-white transition-colors">Process</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Benefits</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Plans</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
             </div>

             <div>
                <h4 className="text-white font-medium mb-4">Pages</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                   <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Coming soon</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">404</a></li>
                </ul>
             </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center mt-16 pt-8 border-t border-white/5">
             <div className="text-[10px] text-gray-500 mb-4 md:mb-0">
                Visioned and Crafted by <span className="text-gray-300">Kanishk Dubey</span>
             </div>
             <div className="bg-white text-black px-3 py-1 rounded text-[10px] font-bold flex items-center gap-1">
                <div className="w-3 h-3 bg-black rounded-sm"></div> Made in Framer
             </div>
          </div>
       </div>
    </footer>
  );
};

export default Footer;