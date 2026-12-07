import React, { useState } from 'react';
import { MessageCircle, X } from './Icons';
import { CONFIG } from '../config';
import { trackContact } from '../utils/metaPixel';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(CONFIG.WHATSAPP_MESSAGE)}`;

  return (
    <div className="hidden sm:flex fixed bottom-6 right-5 z-40 flex-col items-end">
      
      {/* Floating Tooltip Bubble */}
      {showTooltip && (
        <div className="mb-2 bg-white px-3.5 py-2 rounded-2xl shadow-soft-lg border border-slate-200/90 text-charcoal-800 text-xs flex items-center gap-2 max-w-[210px]">
          <div>
            <p className="font-bold text-charcoal-900 leading-tight">Chat with our team</p>
            <p className="text-[11px] text-charcoal-500 leading-tight">Have questions on lingual braces?</p>
          </div>
          <button 
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContact({ method: 'whatsapp', location: 'floating_whatsapp_desktop' })}
        aria-label="Chat on WhatsApp with Dr. Benoy Mathew's Clinic"
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-soft-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="sr-only">Chat on WhatsApp</span>
        
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-ping -z-10" />
      </a>
    </div>
  );
}
