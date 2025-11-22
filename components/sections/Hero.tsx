
import React from 'react';
import { ArrowRight, Zap, BarChart2, Globe, Cpu, Cloud, Layers, Command } from 'lucide-react';
import StarField from '../ui/StarField';
import Marquee from '../ui/Marquee';
import ScrollReveal from '../ui/ScrollReveal';

const Hero = () => {
  const logos = [
    { name: "Logoipsum", icon: <Zap size={24} /> },
    { name: "Flowbase", icon: <Layers size={24} /> },
    { name: "TechSpace", icon: <Cpu size={24} /> },
    { name: "Cloudify", icon: <Cloud size={24} /> },
    { name: "DataViz", icon: <BarChart2 size={24} /> },
    { name: "GlobalNet", icon: <Globe size={24} /> },
    { name: "CmdLine", icon: <Command size={24} /> },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background Effects */}
      <StarField className="opacity-40" />
      
      {/* Glow Orbs - Optimized with hardware acceleration */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen will-change-transform" />
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none mix-blend-screen will-change-transform" />

      <div className="container mx-auto px-4 relative z-10 text-center max-w-5xl flex flex-col items-center">
        
        <ScrollReveal delay={0}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 mb-8 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-default">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Radison - AI Automation Partner
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Transforming workflows with AI <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-purple-400 animate-gradient">
              powered automation
            </span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Experience the future of business with intelligent, scalable automation solutions tailored to your needs.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
            <button className="group relative px-8 py-3.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all active:scale-95 overflow-hidden">
              <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-500 ease-out -skew-x-12 -translate-x-full" />
              <span className="relative flex items-center gap-2">
                Our Services <ArrowRight size={16} />
              </span>
            </button>
            <button className="px-8 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all active:scale-95 backdrop-blur-sm">
              See Plans
            </button>
          </div>
        </ScrollReveal>

        {/* Logo Marquee with Fade Masks */}
        <ScrollReveal delay={400} className="w-full max-w-4xl">
           <div className="relative w-full overflow-hidden mask-image-fade">
              {/* Left/Right Fade Mask */}
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
              
              <Marquee className="py-4" pauseOnHover={true}>
                 {logos.map((logo, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xl font-bold font-sans text-gray-500 px-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer">
                       <span className="opacity-80">{logo.icon}</span>
                       {logo.name}
                    </div>
                 ))}
              </Marquee>
           </div>
        </ScrollReveal>
      </div>

      {/* About Intro */}
      <div className="container mx-auto px-4 mt-32 text-center max-w-3xl">
        <ScrollReveal delay={500}>
          <div className="inline-block px-4 py-1 mb-6 rounded-full bg-zinc-900 text-zinc-400 text-xs tracking-widest uppercase font-semibold border border-white/5">
            Who We Are
          </div>
        </ScrollReveal>
        <ScrollReveal delay={600} blur={true}>
          <h2 className="text-3xl md:text-4xl font-medium text-white leading-tight">
            We are Radison, we help founders like you to automate their day to day business operations with the help of AI
          </h2>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Hero;
