
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { label: 'Process', href: '#' },
    { label: 'Services', href: '#' },
    { label: 'Benefits', href: '#' },
    { label: 'Plans', href: '#' },
  ];

  return (
    <>
      {/* Floating Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[1000px] bg-[#0f0f0f]/80 backdrop-blur-md border border-white/10 rounded-full px-4 md:px-6 py-3 flex items-center justify-between shadow-2xl transition-all duration-300">
        <div className="flex items-center gap-8">
           {/* Logo */}
           <a href="#" className="flex items-center gap-2 group" onClick={() => setIsOpen(false)}>
             <div className="w-5 h-5 grid grid-cols-2 gap-0.5 cursor-pointer shrink-0 group-hover:opacity-80 transition-opacity">
                 <div className="bg-white rounded-tl-[1px]"></div>
                 <div className="bg-white/50 rounded-tr-[1px]"></div>
                 <div className="bg-white/50 rounded-bl-[1px]"></div>
                 <div className="bg-white rounded-br-[1px]"></div>
              </div>
              <span className="font-bold text-sm tracking-wide text-white md:hidden">Radison</span>
           </a>

            {/* Desktop Links */}
            <div className="hidden md:flex gap-8 text-xs font-medium text-gray-300">
               {navLinks.map((link) => (
                 <a key={link.label} href={link.href} className="hover:text-white transition-colors">
                   {link.label}
                 </a>
               ))}
            </div>
        </div>

        <div className="flex items-center gap-3">
             <button className="hidden md:block bg-white text-black px-5 py-2 rounded-full text-xs font-bold hover:bg-gray-200 transition-colors">
               Get Started
             </button>

             {/* Mobile Toggle */}
             <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="md:hidden text-white p-2 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
                aria-label="Toggle menu"
             >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
             </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-32 px-6 md:hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-5 pointer-events-none'
        }`}
      >
         <div className="flex flex-col items-center gap-8">
           <div className="flex flex-col gap-6 w-full items-center">
             {navLinks.map((link, idx) => (
               <a 
                 key={link.label} 
                 href={link.href} 
                 onClick={() => setIsOpen(false)} 
                 className={`text-2xl font-medium text-gray-300 hover:text-white transition-all duration-500 transform ${
                    isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                 }`}
                 style={{ transitionDelay: `${idx * 100}ms` }}
               >
                 {link.label}
               </a>
             ))}
           </div>
           
           <div className={`w-full h-px bg-white/10 my-2 transition-all duration-700 delay-300 ${isOpen ? 'scale-x-100' : 'scale-x-0'}`}></div>
           
           <button 
             className={`bg-indigo-600 hover:bg-indigo-500 text-white w-full max-w-xs py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all duration-500 delay-500 transform ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
             }`}
             onClick={() => setIsOpen(false)}
           >
               Get Started
           </button>
         </div>
      </div>
    </>
  );
};

export default Navbar;
