import React from 'react';
import { ArrowRight, Sparkles } from './Icons';
import { scrollToForm } from '../utils/scroll';

export default function ProblemSection() {

  return (
    <section id="about" className="py-20 lg:py-28 bg-white border-y border-slate-200/80 relative overflow-hidden">
      {/* Subtle decorative background blur */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-brand-50/50 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Editorial Image Side */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              {/* Decorative background framing */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-brand-100/70 via-slate-100 to-transparent rounded-3xl -rotate-1 -z-10" />
              
              <div className="rounded-2xl overflow-hidden shadow-soft-lg border border-slate-200/90 bg-white">
                <img
<<<<<<< HEAD
  src={`${import.meta.env.BASE_URL}assets/editorial-confident-adult.webp`}
=======
                  src="/assets/editorial-confident-adult.webp"
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
                  alt="Confident working professional adult smiling naturally at work without visible braces"
                  className="w-full h-[460px] sm:h-[500px] object-cover object-top"
                  loading="lazy"
                  decoding="async"
                  width="700"
                  height="850"
                />
              </div>

              {/* Editorial Pull-Badge */}
              <div className="absolute -bottom-5 -right-3 sm:right-6 bg-charcoal-900 text-white p-4 sm:p-5 rounded-2xl shadow-soft-xl max-w-xs border border-charcoal-700">
                <div className="flex items-center gap-2 text-brand-400 text-xs font-bold uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Uncompromised Aesthetics</span>
                </div>
                <p className="text-xs text-slate-300 leading-snug">
                  Smile freely during meetings, presentations, and social engagements.
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Content Side */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-xs font-bold text-charcoal-700 uppercase tracking-wider">
              <span>Section 02</span>
              <span className="text-slate-300">•</span>
              <span className="text-brand-600">The Discreet Alternative</span>
            </div>

            {/* Headline Exactly As Requested */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-[1.2]">
              What If You Could Straighten Your Teeth Without Anyone Noticing?
            </h2>

            {/* Content Exactly As Provided */}
            <div className="space-y-4 text-charcoal-600 text-base sm:text-lg leading-relaxed">
              <p>
                For many people, the desire for straight teeth comes with one concern: visible braces.
              </p>
              <p>
                You may want to correct your crooked teeth but hesitate because of how traditional braces look.
              </p>
              <p>
                You might be a working professional, a student, or someone who simply prefers a more discreet treatment option.
              </p>
            </div>

            {/* Emphasized Callout Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-brand-50/70 border border-brand-200/80 shadow-soft-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-500" />
              <div className="space-y-3">
                <p className="text-charcoal-900 font-bold text-lg sm:text-xl leading-snug">
                  You don't have to choose between improving your smile and maintaining your confidence.
                </p>
                <p className="text-charcoal-700 text-base leading-relaxed">
                  Lingual Orthodontics offers a discreet way to align your teeth with braces placed on the inner surfaces, keeping them hidden from the front.
                </p>
              </div>
            </div>

            {/* Quick Action Button */}
            <div className="pt-2">
              <a
                href="#lead-form"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700 group transition-colors"
              >
                <span>Learn more about how lingual braces work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
