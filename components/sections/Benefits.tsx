import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import BlurCard from '../ui/BlurCard';
import { TrendingUp, ShieldCheck, Zap } from 'lucide-react';

const Benefits = () => {
  return (
    <section className="py-24 bg-black relative">
       <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="container mx-auto px-4">
        <SectionLabel text="Benefits" />
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">Maximize efficiency and impact</h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
          Discover the key benefits of partnering with us.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <TrendingUp className="w-5 h-5" />,
              title: "Cost reduction",
              desc: "Optimize business processes and streamline operations to significantly minimize costs and maximize overall efficiency."
            },
            {
              icon: <ShieldCheck className="w-5 h-5" />,
              title: "Improved outcomes",
              desc: "Leverage powerful data-driven insights and innovative strategies to enhance business performance and achieve superior outcomes."
            },
            {
              icon: <Zap className="w-5 h-5" />,
              title: "Increased productivity",
              desc: "Enhance group performance and output by automating redundant tasks, refining processes, and speeding up business functions."
            }
          ].map((item, index) => (
            <div key={index} className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-indigo-500/30 hover:to-purple-500/10 transition-all duration-500">
              <div className="bg-[#0a0a0a] rounded-xl p-8 h-full relative z-10">
                 <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-300 mb-6 border border-white/10 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                    {item.icon}
                 </div>
                 <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                 <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                 </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;