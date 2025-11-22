
import React, { useRef } from 'react';
import SectionLabel from '../ui/SectionLabel';
import BlurCard from '../ui/BlurCard';
import { Search, Code2, Rocket, CheckCircle2, BarChart3, Settings } from 'lucide-react';
import { AnimatedBeam } from '../ui/AnimatedBeam';
import ScrollReveal from '../ui/ScrollReveal';

const Process = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const div1Ref = useRef<HTMLDivElement>(null);
  const div2Ref = useRef<HTMLDivElement>(null);
  const div3Ref = useRef<HTMLDivElement>(null);

  return (
    <section className="py-24 bg-black relative" ref={containerRef}>
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <SectionLabel text="Process" />
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">Your path to excellence</h2>
          <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
            A simple, effective approach to deliver excellence.
          </p>
        </ScrollReveal>

        {/* Desktop Beams (Hidden on mobile) */}
        <div className="hidden md:block absolute inset-0 pointer-events-none z-0 top-64">
           <AnimatedBeam
             containerRef={containerRef}
             fromRef={div1Ref}
             toRef={div2Ref}
             curvature={-50}
             endYOffset={0}
             startYOffset={0}
             gradientStartColor="#818cf8" // Indigo 400
             gradientStopColor="#c084fc" // Purple 400
           />
           <AnimatedBeam
             containerRef={containerRef}
             fromRef={div2Ref}
             toRef={div3Ref}
             curvature={50}
             endYOffset={0}
             startYOffset={0}
             gradientStartColor="#c084fc" 
             gradientStopColor="#818cf8"
             reverse={true}
           />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          
          {/* Card 1: Discovery */}
          <ScrollReveal delay={0}>
            <div ref={div1Ref} className="h-full">
              <BlurCard className="p-6 group h-full" spotlight={true}>
                {/* Mockup UI Area */}
                <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg h-48 mb-6 border border-white/5 relative overflow-hidden flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500">
                  <div className="absolute inset-4 flex gap-4">
                      <div className="w-1/2 h-full bg-white/5 rounded border border-white/5 p-2">
                        <div className="w-full h-2 bg-white/10 rounded mb-2"></div>
                        <div className="w-2/3 h-2 bg-white/10 rounded mb-4"></div>
                        <div className="flex gap-2 mt-auto">
                            <BarChart3 className="text-indigo-500 w-8 h-8" />
                        </div>
                      </div>
                      <div className="w-1/2 h-full bg-white/5 rounded border border-white/5 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full border-4 border-indigo-500/30 flex items-center justify-center relative">
                            <div className="w-2 h-2 bg-indigo-500 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
                            <div className="w-2 h-2 bg-indigo-500 rounded-full z-10"></div>
                        </div>
                      </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">Discovery & Analysis</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  We dive deep into your needs, exploring ideas and defining strategies for long-term success.
                </p>
              </BlurCard>
            </div>
          </ScrollReveal>

          {/* Card 2: Development */}
          <ScrollReveal delay={200}>
            <div ref={div2Ref} className="h-full">
              <BlurCard className="p-6 group h-full" spotlight={true}>
                <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg h-48 mb-6 border border-white/5 relative overflow-hidden flex flex-col p-4 group-hover:scale-[1.02] transition-transform duration-500">
                    <div className="w-full flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    </div>
                    <div className="space-y-2 font-mono text-[10px] text-green-400/80">
                      <p className="animate-pulse">&gt; initializing_core_modules...</p>
                      <p className="delay-75">&gt; optimizing_neural_networks...</p>
                      <p className="text-white delay-150">&gt; build_complete_</p>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <Code2 className="text-purple-500 w-10 h-10 opacity-50" />
                    </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">Development & Test</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  We craft tailored solutions for your goals and rigorously test them for top-notch reliability.
                </p>
              </BlurCard>
            </div>
          </ScrollReveal>

          {/* Card 3: Launch */}
          <ScrollReveal delay={400}>
            <div ref={div3Ref} className="h-full">
              <BlurCard className="p-6 group h-full" spotlight={true}>
                <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg h-48 mb-6 border border-white/5 relative overflow-hidden p-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500">
                    <div className="w-3/4 bg-black/40 rounded-lg border border-white/5 p-3 backdrop-blur-sm shadow-lg">
                      <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] text-gray-400">Security</span>
                          <CheckCircle2 className="w-3 h-3 text-green-500" />
                      </div>
                      <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] text-gray-400">Efficiency</span>
                          <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="w-full h-full bg-green-500 animate-[loading_2s_ease-in-out_infinite]"></div>
                          </div>
                      </div>
                      <div className="flex justify-between items-center">
                          <span className="text-[10px] text-gray-400">Status</span>
                          <span className="text-[10px] text-green-400 animate-pulse">Active</span>
                      </div>
                    </div>
                    <Rocket className="absolute top-4 right-4 text-blue-500 w-6 h-6 opacity-40" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">Launch & Maintain</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  We deploy your solution seamlessly and ensure its continued performance with ongoing care.
                </p>
              </BlurCard>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};

export default Process;
