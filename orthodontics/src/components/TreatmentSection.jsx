import React from 'react';
import { ArrowRight, Eye, EyeOff } from './Icons';
import { scrollToForm } from '../utils/scroll';

export default function TreatmentSection() {

  return (
    <section className="py-20 lg:py-28 bg-clinic-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/60 text-xs font-bold text-brand-700 uppercase tracking-wider mb-4">
            <span>Advanced Dental Technology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-[1.2]">
            Meet Lingual Orthodontics – <span className="text-brand-500">Braces Hidden Behind Your Teeth</span>
          </h2>
        </div>

        {/* Educational Visual Card Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-soft-xl border border-slate-200/90 mb-14">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
            
            {/* Visual Image */}
            <div className="lg:col-span-8">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-soft-md bg-slate-50">
                <img
<<<<<<< HEAD
                  src={`${import.meta.env.BASE_URL}assets/lingual-vs-traditional-braces.webp`}
=======
                  src="/assets/lingual-vs-traditional-braces.webp"
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
                  alt="Medical comparison showing Traditional Braces attached to outer teeth surfaces versus Lingual Braces hidden on the inner surface behind teeth"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="675"
                />
                
                {/* Visual caption */}
                <div className="p-3 bg-white/95 border-t border-slate-100 flex items-center justify-between text-xs text-charcoal-600">
                  <span className="font-semibold text-charcoal-800">
                    Clinical Comparison: Traditional Outer Braces vs. Lingual Inner Braces
                  </span>
                  <span className="text-brand-600 font-bold hidden sm:inline">
                    Discreet Engineering
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Summary Side Info */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  <Eye className="w-4 h-4 text-slate-600" /> Traditional Braces
                </div>
                <p className="text-xs text-charcoal-600 leading-relaxed">
                  Brackets and archwires are affixed directly to the front (facial) surface, making them visible whenever you smile.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-brand-50/80 border border-brand-200">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-600 uppercase tracking-wider mb-1">
                  <EyeOff className="w-4 h-4 text-brand-600" /> Lingual Braces
                </div>
                <p className="text-xs text-charcoal-700 leading-relaxed">
                  Custom-engineered brackets are mounted precisely on the inside (lingual/palatal) surface, remaining completely concealed from view.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#lead-form"
                  onClick={scrollToForm}
                  className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-center text-white bg-charcoal-900 hover:bg-black transition-colors block shadow-soft-sm"
                >
                  Consult on Lingual Braces
                </a>
              </div>
            </div>

          </div>

          {/* Supplied Content Exactly As Provided */}
          <div className="border-t border-slate-200/80 pt-8 mt-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4 text-charcoal-600 text-base leading-relaxed">
              <p className="font-medium text-charcoal-800 text-lg">
                Lingual Orthodontics is an advanced orthodontic treatment that straightens your teeth using customized braces attached to their inner surfaces.
              </p>
              <p>
                Unlike conventional braces, which are visible on the front of your teeth, lingual braces remain hidden from view.
              </p>
              <p>
                They work by applying controlled pressure to gradually move your teeth into their desired positions.
              </p>
              <p>
                Whether you have crowded teeth, gaps, or alignment concerns, Lingual Orthodontics may offer a discreet solution based on your individual dental condition.
              </p>
            </div>

            {/* Highlighted Callout */}
            <div className="bg-gradient-to-br from-brand-50 to-white p-7 sm:p-8 rounded-2xl border-2 border-brand-200/80 shadow-soft-sm flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 mb-2">
                Key Advantage
              </span>
              <p className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 leading-tight mb-4">
                Get the smile you want without the look of traditional braces.
              </p>
              <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                Receive the full straightening power of fixed orthodontics with 100% visual discretion during your entire treatment.
              </p>
              <div>
                <a
                  href="#lead-form"
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-brand-500 hover:bg-brand-600 shadow-brand-glow transition-all"
                >
<<<<<<< HEAD
                  <span>Book Your Free Consultation</span>
=======
                  <span>Book Your Consultation</span>
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
