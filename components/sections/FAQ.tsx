import React, { useState } from 'react';
import SectionLabel from '../ui/SectionLabel';
import { ChevronDown } from 'lucide-react';
import { AccordionItem } from '../../types';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: AccordionItem[] = [
    { question: "What are AI development services?", answer: "AI development services involve creating custom artificial intelligence solutions such as machine learning models, chatbots, NLP systems, and automation tools tailored to business needs." },
    { question: "What types of processes can be automated using AI?", answer: "We can automate data entry, customer support via chatbots, lead generation, report generation, inventory management, and more." },
    { question: "How long does it take to implement AI automation?", answer: "Implementation timelines vary based on complexity, but typical projects range from 4 to 12 weeks." },
    { question: "Will AI automation disrupt my current operations?", answer: "Our goal is seamless integration. We design solutions that work alongside your existing workflows with minimal disruption." },
    { question: "How much does AI automation cost?", answer: "Costs vary depending on the scale and complexity. We offer tiered pricing plans to fit different budgets, as seen in our pricing section." }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionLabel text="FAQs" />
        <h2 className="text-4xl font-bold text-center text-white mb-4">We're here to help</h2>
        <p className="text-gray-400 text-center mb-12">FAQs designed to provide the information you need.</p>

        <div className="space-y-3">
           {faqs.map((faq, index) => (
              <div key={index} className="border border-white/5 rounded-lg bg-[#0a0a0a] overflow-hidden">
                 <button 
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left focus:outline-none hover:bg-white/5 transition-colors"
                 >
                    <span className="text-sm font-medium text-gray-200">{faq.question}</span>
                    <ChevronDown size={16} className={`text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
                 </button>
                 <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="p-5 pt-0 text-sm text-gray-400 leading-relaxed border-t border-white/5">
                       {faq.answer}
                    </div>
                 </div>
              </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;