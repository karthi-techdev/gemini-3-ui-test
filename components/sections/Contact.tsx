import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-24 bg-black border-t border-white/5">
      <div className="container mx-auto px-4">
         <SectionLabel text="Contacts" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Left Info */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ask whatever you have in your mind</h2>
            <p className="text-gray-400 mb-10 max-w-md">
              Whether you have questions or are ready to discuss your business, we're here to help. Reach out today.
            </p>

            <div className="space-y-4 text-gray-300">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-indigo-500" />
                <span className="text-sm">admin@radision.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-indigo-500" />
                <span className="text-sm">(969) 819-8061</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-indigo-500" />
                <span className="text-sm">43 Roselle St. New York</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-[#0f0f0f] p-8 rounded-2xl border border-white/5">
             <form className="space-y-6">
                <div>
                   <label className="block text-xs text-gray-400 mb-2">Name</label>
                   <input type="text" placeholder="Jane Smith" className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors" />
                </div>
                <div>
                   <label className="block text-xs text-gray-400 mb-2">Email</label>
                   <input type="email" placeholder="jane@framer.com" className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors" />
                </div>
                <div>
                   <label className="block text-xs text-gray-400 mb-2">Message</label>
                   <textarea placeholder="Hi, I am reaching out for..." rows={4} className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none"></textarea>
                </div>
                <button type="button" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition-all">
                   Submit
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;