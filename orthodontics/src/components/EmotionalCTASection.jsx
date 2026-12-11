import React from 'react';
import { ArrowRight, Sparkles, CheckCircle } from './Icons';
import { scrollToForm } from '../utils/scroll';

export default function EmotionalCTASection() {

  return (
    <section className="py-20 lg:py-24 bg-charcoal-950 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-brand-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-brand-700/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Subtle geometric grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="max-w-4xl mx-auto text-center space-y-7">
          
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold text-brand-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Smile Transformation</span>
          </div>

          {/* Headline Exactly As Requested */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            Don't Let Visible Braces <br className="hidden sm:inline" />
            <span className="text-brand-400">Hold Back Your Smile!</span>
          </h2>

          {/* Content Exactly As Provided */}
          <div className="space-y-4 text-slate-300 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto font-normal">
            <p className="font-semibold text-white">
              You deserve to feel confident every time you smile.
            </p>
            <p>
              With Lingual Orthodontics, you can work towards straighter teeth while keeping your treatment discreet.
            </p>
            <p>
              Take the first step towards your smile transformation with expert orthodontic guidance from Dr. Benoy Mathew.
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#lead-form"
              onClick={scrollToForm}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-base text-white bg-brand-500 hover:bg-brand-600 active:bg-brand-700 shadow-brand-glow hover:shadow-xl transition-all duration-200 group cursor-pointer"
            >
<<<<<<< HEAD
              <span>Book Your Free Consultation Today!</span>
=======
              <span>Book Your Consultation Today!</span>
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-brand-400" /> Advanced Lingual Orthodontics
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-brand-400" /> One-On-One Clinical Consultation
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-brand-400" /> Complete Treatment Discretion
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
