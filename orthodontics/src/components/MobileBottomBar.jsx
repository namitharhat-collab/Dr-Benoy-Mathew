import React from 'react';
import { MessageCircle, ArrowRight, Sparkles } from './Icons';
import { CONFIG } from '../config';
import { trackContact } from '../utils/metaPixel';
import { scrollToForm } from '../utils/scroll';

export default function MobileBottomBar() {
  const whatsappUrl = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(CONFIG.WHATSAPP_MESSAGE)}`;

  return (
    <div className="fixed bottom-3 left-3 right-3 z-50 sm:hidden">
      <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl p-2 shadow-2xl flex items-center gap-2">
        {/* Quick WhatsApp Action */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackContact({
              method: 'whatsapp',
              location: 'mobile_bottom_bar'
            })
          }
          aria-label="Direct WhatsApp Consultation"
          className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center flex-shrink-0 shadow-sm active:scale-95 transition-transform"
        >
          <MessageCircle className="w-6 h-6" />
        </a>

        {/* Full-Time Mobile Floating Consultation CTA */}
        <a
          href="#lead-form"
          onClick={scrollToForm}
          className="flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-center text-white bg-brand-500 hover:bg-brand-600 active:bg-brand-700 shadow-brand-glow flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          <Sparkles className="w-4 h-4 text-brand-200 animate-pulse" />
<<<<<<< HEAD
          <span>Book Free Consultation</span>
=======
          <span>Book Consultation</span>
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
