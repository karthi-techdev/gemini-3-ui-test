import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import { Testimonial } from '../../types';

const testimonials: Testimonial[] = [
  {
    name: "Dean Watson",
    role: "Managing director",
    company: "Farmland",
    image: "https://picsum.photos/100/100?random=1",
    text: "\"Radison transformed our workflow with incredible AI solutions. Their expertise truly exceeded all expectations!\""
  },
  {
    name: "Emily Zhang",
    role: "CEO",
    company: "Futuresync",
    image: "https://picsum.photos/100/100?random=2",
    text: "\"Radison provided game-changing insights that helped us optimize processes and scale operations fast.\""
  },
  {
    name: "James Carter",
    role: "Marketing director",
    company: "Innolystic",
    image: "https://picsum.photos/100/100?random=3",
    text: "\"Radison's AI tools revolutionized how we work, saving time and driving our productivity forward.\""
  },
  {
    name: "Liam Walker",
    role: "Product manager",
    company: "Brightpath",
    image: "https://picsum.photos/100/100?random=4",
    text: "\"Working with Radison has been seamless. Their solutions are both innovative and highly effective.\""
  },
  {
    name: "Miguel Torres",
    role: "IT consultant",
    company: "Alphaedge",
    image: "https://picsum.photos/100/100?random=5",
    text: "\"Thanks to Radison, we've achieved incredible growth by automating tasks and improving accuracy.\""
  },
  {
    name: "Priya Sharma",
    role: "Founder",
    company: "NexGen",
    image: "https://picsum.photos/100/100?random=6",
    text: "\"The team at Radison delivered outstanding results, improving our efficiency beyond what we imagined!\""
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <SectionLabel text="Testimonials" />
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">Trusted by satisfied clients</h2>
        <p className="text-gray-400 text-center mb-16">Discover how we've driven growth and innovation.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-colors">
               <p className="text-gray-300 text-sm leading-relaxed mb-6 h-20">{item.text}</p>
               <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                     <div className="text-white text-sm font-medium">{item.name}</div>
                     <div className="text-xs text-gray-500">{item.role} : {item.company}</div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;