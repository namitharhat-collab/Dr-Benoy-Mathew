import React from 'react';
import { CheckCircle2, Phone, Mail, MapPin, ArrowLeft, Sparkles, ShieldCheck } from './Icons';
import { CONFIG } from '../config';
import { trackContact } from '../utils/metaPixel';

export default function ThankYouPage({ onBackToHome }) {
  const handleBackToHome = () => {
    if (onBackToHome) {
      onBackToHome();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-clinic-cream flex flex-col font-sans selection:bg-brand-500 selection:text-white">
      {/* Top Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="/" onClick={(e) => { e.preventDefault(); handleBackToHome(); }} className="group">
            <img
              src="/assets/red-logo-.webp"
              alt="Dr. Benoy Mathew - Orthodontist"
              className="h-10 sm:h-12 w-auto object-contain"
              width="240"
              height="55"
            />
          </a>

          <button
            onClick={handleBackToHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-charcoal-700 hover:text-brand-600 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 hero-mesh flex items-center justify-center">
        <div className="max-w-3xl w-full mx-auto space-y-8">
          
          {/* Main Confirmation Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-soft-xl border border-slate-200/90 text-center relative overflow-hidden">
            
            {/* Top decorative accent */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-500 via-brand-600 to-brand-500" />

            {/* Success Icon */}
            <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-6 shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-bold text-brand-700 uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Consultation Request Confirmed</span>
            </div>

            {/* Headline Exactly As Requested */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-[1.15] mb-3">
              Thank You for Registering!
            </h1>

            {/* Subheading Exactly As Requested */}
            <p className="text-lg sm:text-xl font-bold text-brand-600 mb-8">
              Your Request Has Been Successfully Submitted!
            </p>

            {/* Content Exactly As Provided */}
            <div className="space-y-4 text-charcoal-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
              <p className="font-semibold text-charcoal-800">
                Thank you for taking the first step towards a confident smile with Lingual Orthodontics.
              </p>
              <p>
<<<<<<< HEAD
                Our team will contact you shortly on your registered WhatsApp number to assist you with your free consultation.
=======
                Our team will contact you shortly on your registered WhatsApp number to assist you with your consultation.
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
              </p>
              <p className="pt-2">
                We look forward to connecting with you!
              </p>
              
              {/* Slogan Highlight */}
              <div className="pt-4 pb-2">
                <span className="inline-block text-xl sm:text-2xl font-extrabold text-charcoal-900 tracking-tight bg-slate-50 py-2.5 px-6 rounded-2xl border border-slate-200/80">
                  Invisible Braces. <span className="text-brand-500">Visible Confidence.</span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-center">
              <button
                onClick={handleBackToHome}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-charcoal-800 bg-slate-100 hover:bg-slate-200 hover:text-brand-600 transition-all cursor-pointer shadow-soft-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Home</span>
              </button>
            </div>

          </div>

          {/* Contact Us Card Exactly As Provided */}
          <div className="bg-white rounded-3xl p-7 sm:p-9 shadow-soft-lg border border-slate-200/90">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-2xl font-bold text-charcoal-900 tracking-tight">
                  Contact Us
                </h2>
                <p className="text-sm font-semibold text-brand-600 mt-0.5">
                  Dr. Benoy Mathew
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Email */}
              <a
                href={`mailto:${CONFIG.EMAIL}`}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-brand-300 hover:bg-brand-50/20 transition-all group block"
              >
                <div className="flex items-center gap-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  <Mail className="w-4 h-4 text-brand-600" />
                  <span>Email</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-charcoal-900 group-hover:text-brand-600 transition-colors whitespace-nowrap overflow-hidden text-ellipsis">
                  {CONFIG.EMAIL}
                </p>
              </a>

              {/* Phone */}
              <a
                href={`tel:${CONFIG.PHONE.replace(/\s+/g, '')}`}
                onClick={() => trackContact({ method: 'phone', location: 'thank_you_page' })}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-brand-300 hover:bg-brand-50/20 transition-all group block"
              >
                <div className="flex items-center gap-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  <Phone className="w-4 h-4 text-brand-600" />
                  <span>Phone</span>
                </div>
                <p className="text-sm font-semibold text-charcoal-900 group-hover:text-brand-600 transition-colors">
                  {CONFIG.PHONE}
                </p>
              </a>

              {/* Address */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  <MapPin className="w-4 h-4 text-brand-600" />
                  <span>Address</span>
                </div>
                <p className="text-xs text-charcoal-700 leading-relaxed font-medium">
                  {CONFIG.ADDRESS}
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-charcoal-950 text-slate-400 py-6 border-t border-charcoal-800 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Dr. Benoy Mathew. All rights reserved. Lingual Orthodontics.</p>
        </div>
      </footer>
    </div>
  );
}
