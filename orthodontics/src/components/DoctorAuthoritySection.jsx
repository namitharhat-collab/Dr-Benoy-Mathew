import React from 'react';
import { ArrowRight, Award, ShieldCheck, Check } from './Icons';
import { scrollToForm } from '../utils/scroll';

export default function DoctorAuthoritySection() {

  return (
    <section id="doctor" className="py-20 lg:py-28 bg-clinic-cream border-b border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Doctor Profile with Dr. Benoy Mathew's Photograph */}
          <div className="lg:col-span-5">
            <div className="relative">
              
              {/* Decorative background framing */}
              <div className="absolute -inset-3 bg-gradient-to-br from-brand-100 via-slate-100 to-slate-200/70 rounded-3xl -rotate-1 -z-10" />

              {/* Polished Doctor Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-soft-xl border border-slate-200/90 text-center">
                
                {/* Doctor Photograph Container */}
<<<<<<< HEAD
                
<div className="relative mx-auto w-full aspect-square max-w-[340px] rounded-2xl overflow-hidden shadow-soft-md border border-slate-200/90 bg-slate-100 group">
  <img
    src={`${import.meta.env.BASE_URL}assets/dr-benoy-mathew.webp`}
    alt="Dr. Benoy Mathew - Specialized Orthodontist"
    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
    loading="lazy"
    decoding="async"
    width="600"
    height="600"
  />

  {/* Gradient vignette */}



=======
                <div className="relative mx-auto w-full aspect-square max-w-[340px] rounded-2xl overflow-hidden shadow-soft-md border border-slate-200/90 bg-slate-100 group">
                  <img
                    src="/assets/dr-benoy-mathew.webp"
                    alt="Dr. Benoy Mathew - Specialized Orthodontist"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    width="600"
                    height="600"
                  />
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)

                  {/* Gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent pointer-events-none" />

                  {/* Top Badge */}
                  <div className="absolute top-3.5 left-3.5 glass-card px-3 py-1 rounded-full text-xs font-bold text-charcoal-900 border border-white/70 shadow-sm flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand-500" />
                    <span>Orthodontist</span>
                  </div>

                  {/* Bottom Image Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-left">
                    <p className="text-white text-xs font-semibold drop-shadow-sm">
                      Specialized Lingual Orthodontics Practice
                    </p>
                  </div>
                </div>

                {/* Name & Credentials Header */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <h3 className="text-2xl font-bold text-charcoal-900 tracking-tight">
                    Dr. Benoy Mathew
                  </h3>
                  <p className="text-sm font-semibold text-brand-600 mt-0.5 uppercase tracking-wider">
                    Orthodontist
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2 text-xs text-charcoal-600 bg-slate-50 py-2 px-3.5 rounded-full border border-slate-200/80">
                    <ShieldCheck className="w-4 h-4 text-brand-500" />
                    <span>Expert Guidance & Personalized Treatment</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Right Column: Authority Messaging & CTA */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200/60 text-xs font-bold text-brand-700 uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-brand-600" />
              <span>Orthodontic Expertise</span>
            </div>

            {/* Headline Exactly As Requested */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-[1.2]">
              Your Smile Transformation Starts with the Right Expert
            </h2>

            {/* Content Exactly As Provided */}
            <div className="space-y-4 text-charcoal-600 text-base sm:text-lg leading-relaxed">
              <p className="font-semibold text-charcoal-800 text-lg">
                Choosing the right orthodontic treatment is an important decision.
              </p>
              <p>
                Get expert guidance from Dr. Benoy Mathew and understand how Lingual Orthodontics can help address your teeth alignment concerns.
              </p>
              <p>
                Discover your treatment options through a personalized consultation.
              </p>
            </div>

            {/* Highlight Trust Box */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-soft-sm space-y-3">
              <h4 className="text-sm font-bold text-charcoal-900 uppercase tracking-wider">
                What to Expect During Your Consultation
              </h4>
              <ul className="space-y-2.5 text-sm text-charcoal-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
                  <span>Comprehensive assessment of your teeth alignment, bite, and smile goals.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
                  <span>Clear explanation of how lingual braces fit discreetly behind your teeth.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
                  <span>Personalized discussion regarding treatment plan, timeline, and suitability.</span>
                </li>
              </ul>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <a
                href="#lead-form"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl font-bold text-white bg-brand-500 hover:bg-brand-600 active:bg-brand-700 shadow-brand-glow hover:shadow-lg transition-all duration-200 group cursor-pointer"
              >
<<<<<<< HEAD
                <span>Book Your Free Consultation Now!</span>
=======
                <span>Book Your Consultation Now!</span>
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
