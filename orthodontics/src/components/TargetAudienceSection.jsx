import React from 'react';
import { CheckCircle2, ArrowRight, Sparkles, UserCheck } from './Icons';
import { scrollToForm } from '../utils/scroll';

export default function TargetAudienceSection() {

  const criteria = [
    "You want straight teeth without visible braces.",
    "You are a working professional who prefers a discreet treatment.",
    "You feel conscious about wearing traditional braces.",
    "You have crooked, crowded, or misaligned teeth.",
    "You want to maintain your natural appearance during orthodontic treatment.",
    "You want to smile confidently in photographs and social situations."
  ];

  return (
    <section id="candidate" className="py-20 lg:py-28 bg-clinic-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Split Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Criteria Checklist & CTA */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200/60 text-xs font-bold text-brand-700 uppercase tracking-wider">
              <UserCheck className="w-3.5 h-3.5 text-brand-600" />
              <span>Candidacy Assessment</span>
            </div>

            {/* Headline Exactly As Provided */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-[1.2]">
              Is Lingual Orthodontics Right for You?
            </h2>

            {/* Introduction Lead */}
            <p className="text-lg font-semibold text-charcoal-800">
              Lingual braces may be an ideal option if:
            </p>

            {/* Criteria List - All 6 Items Exactly As Provided */}
            <div className="space-y-3.5 pt-1">
              {criteria.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-sm hover:border-brand-300 transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm sm:text-base font-medium text-charcoal-800 leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Concluding Clinical Assessment Note Exactly As Provided */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-100/80 border border-slate-200 text-xs sm:text-sm text-charcoal-700 leading-relaxed">
              Your orthodontist will assess your teeth and bite to determine whether Lingual Orthodontics is suitable for you.
            </div>

            {/* Primary Section CTA Button */}
            <div className="pt-2">
              <a
                href="#lead-form"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl font-bold text-white bg-brand-500 hover:bg-brand-600 active:bg-brand-700 shadow-brand-glow hover:shadow-lg transition-all duration-200 group cursor-pointer"
              >
                <span>Find Out If You're a Candidate for Invisible Braces!</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

          {/* Right Column: Lifestyle Visual & Candidate Card */}
          <div className="lg:col-span-5">
            <div className="relative">
              
              {/* Outer Decorative Glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-brand-200/40 to-slate-200/50 rounded-3xl blur-xl -z-10" />

              {/* Card Container */}
              <div className="rounded-3xl overflow-hidden shadow-soft-xl border border-slate-200/90 bg-white">
                
                {/* Visual Image */}
                <div className="relative aspect-[4/4] sm:aspect-[4/5] overflow-hidden">
                  <img
<<<<<<< HEAD
                    src={`${import.meta.env.BASE_URL}assets/hero-lingual-smile.webp`}
=======
                    src="/assets/hero-lingual-smile.webp"
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
                    alt="Adult smiling with full confidence and invisible lingual braces"
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                    width="600"
                    height="750"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />

                  {/* Floating Badge */}
                  <div className="absolute top-4 right-4 glass-card px-3.5 py-1.5 rounded-full text-xs font-bold text-charcoal-900 border border-white/60 shadow-soft-sm flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                    <span>Discreet Treatment</span>
                  </div>

                  {/* Bottom Insight Card */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-white/80 shadow-soft-md text-charcoal-900">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                        Personalized Care
                      </span>
                      <span className="text-[11px] font-semibold text-charcoal-500">
                        Dr. Benoy Mathew
                      </span>
                    </div>
                    <p className="text-xs text-charcoal-700 font-medium leading-relaxed">
                      Customized brackets tailored specifically to your unique dental anatomy.
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
