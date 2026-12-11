import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from './Icons';
import { CONFIG } from '../config';
import { scrollToForm, scrollToSection } from '../utils/scroll';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSectionClick = (e, href) => scrollToSection(e, href, () => setMobileMenuOpen(false));
  const handleFormClick = (e) => scrollToForm(e, () => setMobileMenuOpen(false));

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3' 
          : 'bg-white/80 backdrop-blur-sm border-b border-slate-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo - EXACT Original Brand Logo */}
          <a href="#" className="flex items-center group transition-transform focus:outline-none">
            <img 
<<<<<<< HEAD
  src={`${import.meta.env.BASE_URL}assets/red-logo-.webp`}
  alt="Dr. Benoy Mathew - Orthodontist" 
=======
              src="/assets/red-logo-.webp" 
              alt="Dr. Benoy Mathew - Orthodontist" 
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
              className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              width="240"
              height="55"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {CONFIG.NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.href)}
                className="text-sm font-medium text-charcoal-700 hover:text-brand-600 transition-colors cursor-pointer py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

<<<<<<< HEAD
          {/* Right Action: Book Free Consultation Button */}
=======
          {/* Right Action: Book Consultation Button */}
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#lead-form"
              onClick={handleFormClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-brand-500 hover:bg-brand-600 active:bg-brand-700 shadow-brand-glow hover:shadow-lg transition-all duration-200 group cursor-pointer"
            >
<<<<<<< HEAD
              <span>Book Free Consultation</span>
=======
              <span>Book Consultation</span>
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href="#lead-form"
              onClick={handleFormClick}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-brand-500 shadow-sm"
            >
              Consultation
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 text-charcoal-700 hover:text-brand-600 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl">
          <nav className="flex flex-col space-y-3 mb-5">
            {CONFIG.NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.href)}
                className="text-base font-medium text-charcoal-800 hover:text-brand-600 px-2 py-1.5 rounded-md hover:bg-slate-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#lead-form"
            onClick={handleFormClick}
            className="w-full py-3 px-4 rounded-xl text-center font-bold text-white bg-brand-500 hover:bg-brand-600 shadow-brand-glow flex items-center justify-center gap-2"
          >
<<<<<<< HEAD
            <span>Book Free Consultation</span>
=======
            <span>Book Consultation</span>
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
