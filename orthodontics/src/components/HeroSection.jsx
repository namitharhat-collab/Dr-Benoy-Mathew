import React from 'react';
import { ArrowDown, Check, Sparkles, EyeOff, ShieldCheck, CheckCircle2 } from './Icons';
import LeadForm from './LeadForm';
import { scrollToForm } from '../utils/scroll';

export default function HeroSection({ onLeadSubmitted }) {

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 lg:pb-24 overflow-hidden hero-mesh">
      {/* Decorative ambient background accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-brand-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-slate-200/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Trust Eyebrow */}
        <div className="flex items-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white shadow-soft-sm border border-slate-200/80 text-xs font-semibold text-charcoal-800">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            <span>Dr. Benoy Mathew</span>
            <span className="text-slate-300">•</span>
            <span className="text-brand-600 font-bold">Lingual Orthodontics Specialist</span>
          </div>
        </div>

        {/* Hero Split Layout Grid: Left Content, Right Lead Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headlines, Content, CTA */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-charcoal-900 tracking-tight leading-[1.12]">
              Invisible Braces. <br />
              <span className="text-brand-500 inline-block">Visible Confidence.</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl sm:text-2xl font-bold text-charcoal-800 tracking-tight">
              Straighten Your Teeth Without Showing Your Braces!
            </p>

            {/* Supplied Content Exactly as Provided */}
            <div className="space-y-4 text-charcoal-600 text-base sm:text-lg leading-relaxed font-normal">
              <p className="font-semibold text-charcoal-800 text-lg">
                Want a perfectly aligned smile but worried about wearing visible braces?
              </p>
              <p>
                With Lingual Orthodontics, you can straighten your teeth without compromising your appearance. Unlike traditional braces, lingual braces are placed behind your teeth, keeping them virtually invisible when you smile, speak, or interact with others.
              </p>
              <p>
                Enjoy your everyday life, attend meetings, take pictures, and smile confidently while working towards the smile you've always wanted.
              </p>
            </div>

            {/* Quick Benefits Bullet Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal-700 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200/80 shadow-soft-sm">
                <div className="w-6 h-6 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                  <EyeOff className="w-3.5 h-3.5" />
                </div>
                <span>100% Behind Teeth</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal-700 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200/80 shadow-soft-sm">
                <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Custom Fitted</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal-700 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200/80 shadow-soft-sm">
                <div className="w-6 h-6 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span>Discreet & Natural</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2 flex items-center gap-4">
              <a
                href="#lead-form"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-white bg-brand-500 hover:bg-brand-600 active:bg-brand-700 shadow-brand-glow hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
<<<<<<< HEAD
                <span>Book Your Free Consultation Today!</span>
=======
                <span>Book Your Consultation Today!</span>
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            {/* Additional Trust Indicators */}
            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-charcoal-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Specialized Orthodontic Practice
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-500" /> Individualized Care
              </span>
              <span className="text-slate-300">•</span>
              <span>Zero Front-Facing Metal</span>
            </div>

          </div>

          {/* Right Column: Lead Form Prominently Positioned */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Subtle decorative glow around the lead form */}
              <div className="absolute -inset-2 bg-gradient-to-r from-brand-500/10 to-slate-200/40 rounded-3xl blur-xl -z-10" />
              
              <LeadForm 
                id="lead-form"
<<<<<<< HEAD
                buttonText="Book My Free Consultation"
                title="Book Your Free Consultation"
=======
                buttonText="Book My Consultation"
                title="Book Your Consultation"
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
                subtitle="Fill in your details below to schedule your personalized smile assessment with Dr. Benoy Mathew."
                variant="hero"
                onSuccess={onLeadSubmitted}
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
