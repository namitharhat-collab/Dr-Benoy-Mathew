import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowRight } from './Icons';
import { scrollToForm } from '../utils/scroll';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const toggleItem = (index) => {
    setOpenIndex(prev => prev === index ? -1 : index);
  };

  const faqs = [
    {
      question: "What is Lingual Orthodontics?",
      answer: "Lingual Orthodontics is a teeth-straightening treatment where braces are attached to the inner surfaces of your teeth, keeping them hidden from the front."
    },
    {
      question: "Are lingual braces completely invisible?",
      answer: "Lingual braces are positioned behind your teeth, making them virtually invisible during everyday interactions."
    },
    {
      question: "Can lingual braces correct crooked teeth?",
      answer: "Yes. They can address several alignment concerns, including crooked, crowded, and spaced teeth, depending on your individual condition."
    },
    {
      question: "Are lingual braces suitable for adults?",
      answer: "Yes. They are a popular discreet orthodontic option for adults who prefer not to wear visible braces."
    },
    {
      question: "Will lingual braces affect my speech?",
      answer: "Some people experience temporary speech adjustments initially. Most gradually adapt as they get used to the braces."
    },
    {
      question: "How much do lingual braces cost?",
      answer: "The cost depends on your dental condition, treatment complexity, and customized treatment plan. A consultation will help determine the estimated cost."
    }
  ];

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white border-b border-slate-200/80 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-charcoal-700 uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-brand-600" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-[1.2]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-charcoal-600">
            Clear, straightforward answers about lingual braces and treatment discretion.
          </p>
        </div>

        {/* Clean Accordion Layout */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen 
                    ? 'bg-slate-50/80 border-brand-300 shadow-soft-sm' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="w-full py-5 px-6 sm:px-7 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-charcoal-900 pr-4">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? 'bg-brand-500 text-white rotate-180' : 'bg-slate-100 text-charcoal-600'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-7 pb-6 pt-1 text-sm sm:text-base text-charcoal-600 leading-relaxed border-t border-slate-100">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-brand-50/60 border border-brand-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-base font-bold text-charcoal-900">
              Have specific questions about your teeth?
            </h4>
            <p className="text-xs text-charcoal-600 mt-0.5">
              Get direct clarity from Dr. Benoy Mathew during your consultation.
            </p>
          </div>
          <a
            href="#lead-form"
            onClick={scrollToForm}
            className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-brand-500 hover:bg-brand-600 transition-colors shadow-sm whitespace-nowrap cursor-pointer flex items-center gap-1.5"
          >
            <span>Ask During Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
