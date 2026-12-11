import React, { useState, useRef } from 'react';
import { User, Phone, Mail, MapPin, ShieldCheck, ArrowRight, Loader2, Sparkles } from './Icons';
import { submitLead } from '../config';
import { trackLead } from '../utils/metaPixel';

const FORM_FIELDS = [
  {
    name: 'name',
    label: 'Full Name',
    required: true,
    type: 'text',
    placeholder: 'e.g. Sarah Jenkins',
    Icon: User,
  },
  {
    name: 'whatsapp',
    label: 'WhatsApp Number',
    required: true,
    type: 'tel',
    placeholder: 'e.g. +91 98765 43210',
    Icon: Phone,
  },
  {
    name: 'location',
    label: 'Location / City',
    required: true,
    type: 'text',
    placeholder: 'e.g. Kochi / Bangalore',
    Icon: MapPin,
  },
  {
    name: 'email',
    label: 'Email Address',
    required: false,
    type: 'email',
    placeholder: 'e.g. name@example.com',
    Icon: Mail,
  },
];

export default function LeadForm({ 
  id = "lead-form", 
<<<<<<< HEAD
  buttonText = "Book My Free Consultation", 
  title = "Book Your Free Consultation",
=======
  buttonText = "Book My Consultation", 
  title = "Book Your Consultation",
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
  subtitle = "Fill in the details below to schedule your personalized smile assessment.",
  variant = "hero",
  onSuccess
}) {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    location: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitLockRef = useRef(false);

  const validate = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Please enter at least 2 characters';
    }

    // WhatsApp validation
    const cleanPhone = formData.whatsapp.replace(/[\s\-\(\)\+]/g, '');
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'WhatsApp number is required';
    } else if (cleanPhone.length < 8 || !/^\d+$/.test(cleanPhone)) {
      newErrors.whatsapp = 'Please enter a valid phone number (min 8 digits)';
    }

    // Email validation (optional)
    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    // Location validation
    if (!formData.location.trim()) {
      newErrors.location = 'Your city / location is required';
    } else if (formData.location.trim().length < 2) {
      newErrors.location = 'Please specify your location';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || submitLockRef.current) return;
    if (!validate()) return;

    submitLockRef.current = true;
    setIsSubmitting(true);
    try {
      const submittedAt = new Date().toISOString();
      const result = await submitLead({
        ...formData,
        submittedAt,
        formLocation: variant
      });

      if (!result || result.success === false) {
        throw new Error(result?.message || 'Lead submission failed');
      }

      const submissionKey = `${variant}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      trackLead({ formLocation: variant, submissionKey });
      
      if (onSuccess) {
        onSuccess(formData);
      } else if (typeof window !== 'undefined') {
        window.history.pushState({ lead: formData }, '', '/thank-you');
        window.dispatchEvent(new Event('popstate'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      console.error('Lead submission failed:', err);
      alert('Something went wrong. Please try again or reach out directly on WhatsApp.');
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  return (
    <div 
      id={id} 
      className="w-full bg-white rounded-2xl shadow-soft-xl border border-slate-200/90 transition-all p-6 sm:p-7"
    >
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 text-brand-600 border border-brand-200/60 uppercase tracking-wider">
<<<<<<< HEAD
            <Sparkles className="w-3 h-3 text-brand-500" /> Free Smile Assessment
=======
            <Sparkles className="w-3 h-3 text-brand-500" /> Smile Assessment
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-charcoal-900 tracking-tight">
          {title}
        </h3>
        <p className="text-charcoal-600 text-xs sm:text-sm mt-1 leading-relaxed">
          {subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {FORM_FIELDS.map(({ name, label, required, type, placeholder, Icon }) => {
          const fieldId = `${name}-${variant}`;
          const error = errors[name];
          return (
            <div key={name}>
              <label htmlFor={fieldId} className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                {label}{' '}
                {required ? (
                  <span className="text-brand-500">*</span>
                ) : (
                  <span className="text-charcoal-400 font-normal">(Optional)</span>
                )}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-400">
                  <Icon className="w-4 h-4" />
                </div>
                <input
                  id={fieldId}
                  name={name}
                  type={type}
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  className={`w-full pl-10 pr-4 py-3 bg-slate-50/70 border rounded-xl text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    error
                      ? 'border-red-400 focus:ring-red-400/40 bg-red-50/20'
                      : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                  }`}
                />
              </div>
              {error && <p className="text-xs text-red-600 mt-1 font-medium">{error}</p>}
            </div>
          );
        })}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 py-3.5 px-6 rounded-xl font-bold text-white bg-brand-500 hover:bg-brand-600 active:bg-brand-700 shadow-brand-glow hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Processing Request...</span>
            </>
          ) : (
            <>
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>

        {/* Micro-trust indicators */}
        <div className="pt-2 flex items-center justify-center gap-4 text-[11px] text-charcoal-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 100% Confidential
          </span>
          <span className="inline-block w-1 h-1 rounded-full bg-slate-300"></span>
          <span>Zero-Obligation Consultation</span>
        </div>
      </form>
    </div>
  );
}
