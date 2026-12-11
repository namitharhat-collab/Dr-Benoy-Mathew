import React from 'react';
import { ArrowUp, ShieldCheck } from './Icons';
import { CONFIG } from '../config';
import { scrollToForm, scrollToSection, scrollToTop } from '../utils/scroll';

export default function Footer() {

  return (
    <footer className="bg-charcoal-950 text-slate-400 pt-16 pb-24 sm:pb-16 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-charcoal-800">
          
          {/* Brand Info & Logo */}
          <div className="md:col-span-5 space-y-4">
            <div className="bg-white p-2.5 rounded-xl inline-block shadow-sm">
              <img 
<<<<<<< HEAD
                src={`${import.meta.env.BASE_URL}assets/red-logo-.webp`}
=======
                src="/assets/red-logo-.webp" 
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
                alt="Dr. Benoy Mathew - Orthodontist" 
                className="h-10 w-auto object-contain"
                width="220"
                height="50"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Specialized Lingual Orthodontics treatment. Straighten your teeth discreetly with custom braces fitted behind your teeth.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-brand-400" />
              <span>Personalized Clinical Orthodontic Care</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {CONFIG.NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="hover:text-brand-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Consultation Information */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
<<<<<<< HEAD
              Free Consultation
=======
              Consultation
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Book your personalized consultation to discuss your smile goals and suitability for lingual braces.
            </p>
            <div className="pt-2">
              <button
                onClick={scrollToForm}
                className="text-xs font-bold text-brand-400 hover:text-brand-300 underline underline-offset-4 cursor-pointer"
              >
<<<<<<< HEAD
                Schedule Free Smile Assessment &rarr;
=======
                Schedule Smile Assessment &rarr;
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
              </button>
            </div>
          </div>

        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Dr. Benoy Mathew. All rights reserved. Lingual Orthodontics.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Medical disclaimer note */}
        <div className="mt-4 pt-4 border-t border-charcoal-900 text-[11px] text-slate-600 leading-relaxed text-center sm:text-left">
          Note: Individual orthodontic results and treatment durations vary depending on teeth and bite condition. Suitability for Lingual Orthodontics is determined after a clinical examination by Dr. Benoy Mathew.
        </div>

      </div>
    </footer>
  );
}
