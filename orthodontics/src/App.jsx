import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import TreatmentSection from './components/TreatmentSection';
import BenefitsSection from './components/BenefitsSection';
import TargetAudienceSection from './components/TargetAudienceSection';
import EmotionalCTASection from './components/EmotionalCTASection';
import DoctorAuthoritySection from './components/DoctorAuthoritySection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileBottomBar from './components/MobileBottomBar';
import ThankYouPage from './components/ThankYouPage';
import {
  trackSpaPageView,
  trackViewContent,
  trackCompleteRegistration
} from './utils/metaPixel';

export default function App() {
  const getInitialRoute = () => {
    if (typeof window === 'undefined') return '/';
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (path.includes('thank-you') || hash.includes('thank-you')) {
      return '/thank-you';
    }
    return '/';
  };

  const [route, setRoute] = useState(getInitialRoute);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    trackSpaPageView(route);
    trackViewContent(route);
    trackCompleteRegistration(route);
  }, [route]);

  const navigate = (to) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(to);
  };

  if (route === '/thank-you') {
    return <ThankYouPage onBackToHome={() => navigate('/')} />;
  }

  return (
    <div className="min-h-screen bg-clinic-cream flex flex-col font-sans selection:bg-brand-500 selection:text-white pb-20 sm:pb-0">
      {/* 1. Sticky Navigation Header */}
      <Header />

      <main className="flex-1">
        {/* Section 1: Split-Layout Hero with Lead Form on the Right Side */}
        <HeroSection onLeadSubmitted={() => navigate('/thank-you')} />

        {/* Section 2: Problem and Emotional Connection */}
        <ProblemSection />

        {/* Section 3: Treatment Explanation with 3D Comparison Visual */}
        <TreatmentSection />

        {/* Section 4: 5 Premium Benefit Cards */}
        <BenefitsSection />

        {/* Section 5: Target Audience Assessment */}
        <TargetAudienceSection />

        {/* Section 6: High-Impact Emotional CTA */}
        <EmotionalCTASection />

        {/* Section 7: Doctor Authority & Consultation Booking */}
        <DoctorAuthoritySection />

        {/* Section 8: Frequently Asked Questions Accordion */}
        <FAQSection />
      </main>

      {/* Footer with Logo and Links */}
      <Footer />

      {/* Floating Action WhatsApp Button (Desktop & Tablet) */}
      <FloatingWhatsApp />

      {/* Full-Time Mobile Floating Consultation CTA Button */}
      <MobileBottomBar />
    </div>
  );
}
