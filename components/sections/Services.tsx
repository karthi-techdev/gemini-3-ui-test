
import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import BlurCard from '../ui/BlurCard';
import ScrollReveal from '../ui/ScrollReveal';
import { MessageSquare, Bot, Users, LineChart, Mic, Video, FileText, Sparkles } from 'lucide-react';

const Services = () => {
  return (
    <section className="py-24 bg-black relative z-10">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <SectionLabel text="Services" />
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">Innovative services for growth</h2>
          <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
            Tailored solutions to streamline, innovate, and grow.
          </p>
        </ScrollReveal>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
          
          {/* Chatbot */}
          <ScrollReveal delay={0} className="col-span-1">
            <BlurCard className="p-6 flex flex-col h-full" spotlight={true}>
              <div className="bg-[#1a1a1a] rounded-lg border border-white/5 p-3 mb-6 h-40 flex flex-col justify-end relative overflow-hidden">
                <div className="space-y-2">
                  <div className="bg-white/10 w-2/3 p-2 rounded-lg rounded-tl-none text-[10px] text-gray-300 animate-pulse">How can I help you?</div>
                  <div className="bg-indigo-600/50 w-1/2 p-2 rounded-lg rounded-tr-none self-end ml-auto text-[10px] text-white text-right">Show me analytics.</div>
                </div>
                <div className="mt-3 bg-white/5 rounded-full p-2 flex items-center justify-between px-4">
                  <span className="text-xs text-gray-500">Ask me something...</span>
                  <Sparkles size={12} className="text-indigo-400" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Business Chatbot</h3>
              <p className="text-sm text-gray-400 mt-auto">Enhance customer interactions by automating responses with intelligent chatbots.</p>
            </BlurCard>
          </ScrollReveal>

          {/* Content Creation */}
          <ScrollReveal delay={100} className="col-span-1">
            <BlurCard className="p-6 flex flex-col h-full" spotlight={true}>
              <div className="bg-[#1a1a1a] rounded-lg border border-white/5 p-3 mb-6 h-40 flex flex-col relative">
                <div className="flex items-center justify-center bg-white/5 rounded p-1 mb-3 border border-white/5">
                  <span className="text-[10px] text-gray-400">Generate content...</span>
                </div>
                <div className="grid grid-cols-3 gap-2 flex-1">
                  <div className="bg-white/5 rounded border border-white/5 animate-pulse"></div>
                  <div className="bg-white/5 rounded border border-white/5 animate-pulse delay-100"></div>
                  <div className="bg-white/5 rounded border border-white/5 animate-pulse delay-200"></div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Content Creation</h3>
              <p className="text-sm text-gray-400 mt-auto">Effortlessly generate high-quality, engaging content tailored to your audience.</p>
            </BlurCard>
          </ScrollReveal>

          {/* Lead Generation */}
          <ScrollReveal delay={200} className="col-span-1">
            <BlurCard className="p-6 flex flex-col h-full" spotlight={true}>
              <div className="bg-[#1a1a1a] rounded-lg border border-white/5 p-3 mb-6 h-40 flex flex-col relative">
                  <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-[8px]">JD</div>
                      <div className="text-[10px] text-white">Jack Daniel</div>
                  </div>
                  <div className="bg-white/5 p-2 rounded border border-white/5 mb-2">
                      <div className="text-[8px] text-gray-400">Verified Lead</div>
                  </div>
                  <button className="mt-auto w-full bg-white/10 py-1 rounded text-[10px] text-white border border-white/10 hover:bg-white/20 transition-colors">Generate Leads</button>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Lead Generation</h3>
              <p className="text-sm text-gray-400 mt-auto">Strengthen your sales pipeline by identifying, targeting, and attracting prospects.</p>
            </BlurCard>
          </ScrollReveal>

          {/* Data Insights (Wider) */}
          <ScrollReveal delay={300} className="col-span-1 md:col-span-2 lg:col-span-2">
            <BlurCard className="p-6 flex flex-col h-full" spotlight={true}>
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 bg-[#1a1a1a] rounded-lg border border-white/5 p-4 h-40 relative overflow-hidden group">
                  <div className="absolute inset-x-0 bottom-0 h-24 flex items-end gap-1 px-4 pb-4">
                    {[40, 60, 30, 70, 50, 80, 90].map((h, i) => (
                      <div key={i} style={{height: `${h}%`}} className="flex-1 bg-gradient-to-t from-indigo-600 to-purple-600 rounded-t-sm opacity-80 group-hover:opacity-100 group-hover:scale-y-110 transition-all duration-300 origin-bottom"></div>
                    ))}
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="text-xs text-gray-400">Work Efficiency</div>
                    <div className="text-lg font-bold text-white">+23%</div>
                  </div>
                </div>
                <div className="w-full md:w-1/3 bg-[#1a1a1a] rounded-lg border border-white/5 p-4 flex flex-col justify-center text-center">
                  <div className="text-3xl font-bold text-indigo-400 mb-1">48.9%</div>
                  <div className="text-[10px] text-gray-500">Overall improvement compared to previous week</div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Data Insights</h3>
              <p className="text-sm text-gray-400">Extract actionable insights from complex data sets to drive informed decisions and accelerate business growth.</p>
            </BlurCard>
          </ScrollReveal>

          {/* AI Consulting */}
          <ScrollReveal delay={400} className="col-span-1">
            <BlurCard className="p-6 flex flex-col h-full" spotlight={true}>
              <div className="bg-[#1a1a1a] rounded-lg border border-white/5 p-3 mb-6 h-40 grid grid-cols-2 gap-2">
                  <div className="bg-green-500/10 border border-green-500/20 rounded flex flex-col items-center justify-center text-green-400">
                    <Mic size={16} />
                    <span className="text-[8px] mt-1">On Call</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded flex flex-col items-center justify-center text-gray-400">
                    <Video size={16} />
                  </div>
                  <div className="col-span-2 bg-red-500/20 border border-red-500/30 rounded flex items-center justify-center text-red-400">
                    <span className="text-[10px]">End Call</span>
                  </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">AI Consulting</h3>
              <p className="text-sm text-gray-400 mt-auto">Work with our experts to develop personalized AI strategies that streamline operations.</p>
            </BlurCard>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};

export default Services;
