import React from 'react';
import { EyeOff, Sparkles, Sliders, CheckCircle2, UserCheck, ArrowRight } from './Icons';
import { scrollToForm } from '../utils/scroll';

export default function BenefitsSection() {

  const benefits = [
    {
      number: "01",
      icon: EyeOff,
      title: "Virtually Invisible Treatment",
      description: "The braces are placed behind your teeth, making them difficult to notice when you smile or speak.",
      highlight: "Concealed Behind Teeth"
    },
    {
      number: "02",
      icon: Sparkles,
      title: "Confidence in Every Situation",
      description: "Attend meetings, social gatherings, and special occasions without worrying about visible braces.",
      highlight: "Uncompromised Self-Assurance"
    },
    {
      number: "03",
      icon: Sliders,
      title: "Customized for Your Teeth",
      description: "Lingual braces are customized to fit the inner surfaces of your teeth for a personalized treatment experience.",
      highlight: "Precision Custom Fit"
    },
    {
      number: "04",
      icon: CheckCircle2,
      title: "Effective Teeth Alignment",
      description: "Helps correct various orthodontic concerns, including crowded teeth, gaps, and certain bite irregularities.",
      highlight: "Comprehensive Alignment"
    },
    {
      number: "05",
      icon: UserCheck,
      title: "Designed for Your Lifestyle",
      description: "An excellent option for adults and suitable teenagers who prefer a discreet alternative to conventional braces.",
      highlight: "Fits Modern Lifestyles"
    }
  ];

  return (
    <section id="benefits" className="py-20 lg:py-28 bg-white border-y border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-charcoal-700 uppercase tracking-wider mb-4">
            <span>Core Advantages</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-[1.2]">
            Why Choose Lingual Braces?
          </h2>
          <p className="mt-4 text-lg text-charcoal-600 leading-relaxed">
            Discover a smarter, more discreet way to achieve a beautifully aligned smile.
          </p>
        </div>

        {/* 5 Premium Benefit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            const isFifth = idx === 4;
            return (
              <div
                key={benefit.title}
                className={`group bg-white rounded-2xl p-7 sm:p-8 border border-slate-200/90 shadow-soft-sm hover:shadow-soft-lg hover:border-brand-300 transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                  isFifth ? 'md:col-span-2 lg:col-span-1 bg-gradient-to-br from-white via-white to-brand-50/30' : ''
                }`}
              >
                {/* Accent top border highlight on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-brand-500 transition-colors" />

                <div>
                  {/* Top row with icon and number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 border border-brand-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black text-slate-200 group-hover:text-brand-200 transition-colors font-mono">
                      {benefit.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-charcoal-900 mb-3 tracking-tight group-hover:text-brand-600 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-charcoal-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Bottom pill tag */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-charcoal-500 group-hover:text-charcoal-800 transition-colors">
                    {benefit.highlight}
                  </span>
                  <span className="text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-4px] group-hover:translate-x-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}

          {/* Quick CTA Card filling the 6th slot in 3-column desktop layout */}
          <div className="bg-charcoal-900 text-white rounded-2xl p-7 sm:p-8 shadow-soft-xl flex flex-col justify-between border border-charcoal-800">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-wider mb-3">
                Next Step
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight">
                Ready for a Discreet Smile?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Schedule a one-on-one evaluation with Dr. Benoy Mathew to explore lingual treatment.
              </p>
            </div>
            <div className="mt-6">
              <a
                href="#lead-form"
                onClick={scrollToForm}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-center text-white bg-brand-500 hover:bg-brand-600 shadow-brand-glow transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
<<<<<<< HEAD
                <span>Book Free Consultation</span>
=======
                <span>Book Consultation</span>
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
