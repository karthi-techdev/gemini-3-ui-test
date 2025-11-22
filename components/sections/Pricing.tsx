
import React, { useState } from 'react';
import SectionLabel from '../ui/SectionLabel';
import BlurCard from '../ui/BlurCard';
import ScrollReveal from '../ui/ScrollReveal';
import { Check } from 'lucide-react';
import { PricingPlan } from '../../types';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('annually');

  const plans: PricingPlan[] = [
    {
      name: "Basic",
      price: "$480",
      period: "/month",
      description: "Essential tools and features for starting your journey with ease.",
      features: ["Basic workflow automation", "Basic chatbot development", "60 content request", "E-mail support", "1 consultation a month"],
      cta: "Go with this plan",
      isPopular: false
    },
    {
      name: "Professional",
      price: "$960",
      period: "/month",
      description: "Advanced capabilities designed to meet growing business needs.",
      features: ["Advance workflow automation", "Advance chatbot development", "150 content request", "E-mail support", "2 consultation a month"],
      cta: "Go with this plan",
      isPopular: false
    },
    {
      name: "Enterprises",
      price: "Custom",
      period: "",
      description: "Comprehensive solutions tailored for large-scale business success.",
      features: ["Custom workflow automation", "Custom chatbot development", "Unlimited content request", "24hr priority support", "Unlimited consultation a month"],
      cta: "Schedule a call",
      isPopular: true
    }
  ];

  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <SectionLabel text="Plans" />
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">Flexible plans for growth</h2>
          <p className="text-gray-400 text-center mb-10 max-w-xl mx-auto">
            Transparent pricing designed to fit your requirements.
          </p>
        </ScrollReveal>

        {/* Toggle */}
        <ScrollReveal delay={100}>
          <div className="flex justify-center mb-16">
            <div className="bg-white/5 p-1 rounded-lg border border-white/10 flex relative">
              <div 
                className={`absolute top-1 bottom-1 rounded-md bg-indigo-600 shadow-lg transition-all duration-300 ease-in-out ${billingCycle === 'annually' ? 'left-1 w-[calc(50%-4px)]' : 'left-[50%] w-[calc(50%-4px)]'}`}
              ></div>
              <button 
                onClick={() => setBillingCycle('annually')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all relative z-10 ${billingCycle === 'annually' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
              >
                Annually
              </button>
              <button 
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all relative z-10 ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
              >
                Monthly
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <ScrollReveal key={index} delay={index * 100} className="h-full">
              <BlurCard highlight={plan.isPopular} className="p-8 flex flex-col h-full" spotlight={true}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 rounded bg-white/5 border border-white/10">
                    <div className="w-4 h-4 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-sm"></div>
                  </div>
                  <span className="text-lg font-medium text-white">{plan.name}</span>
                </div>

                <div className="mb-4 flex items-baseline">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-sm text-gray-500 ml-2">{plan.period}</span>
                </div>

                <p className="text-gray-400 text-sm mb-8 h-10">{plan.description}</p>

                <button className={`w-full py-3 rounded-lg text-sm font-medium mb-8 transition-all ${plan.isPopular ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]' : 'bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'}`}>
                  {plan.cta}
                </button>

                <div className="space-y-4 mt-auto">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 w-4 h-4 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center shrink-0 text-indigo-400">
                        <Check size={10} />
                      </div>
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </BlurCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
