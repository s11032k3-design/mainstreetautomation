import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Mail, Phone, Building, User, HelpCircle, Send, Sparkles, MessageSquare } from 'lucide-react';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  onAddSubmission?: (lead: {
    fullName: string;
    businessName: string;
    phoneNumber: string;
    email: string;
    biggestPainPoint: string;
  }) => void;
}

export default function ContactSection({ onAddSubmission }: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    businessName: '',
    phoneNumber: '',
    email: '',
    biggestPainPoint: ''
  });


  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateField = (name: string, value: string) => {
    let err = "";
    if (name === 'fullName' && value.trim().length === 0) {
      err = "Your full name is required to book audits.";
    }
    if (name === 'businessName' && value.trim().length === 0) {
      err = "Please enter your store or boutique name.";
    }
    if (name === 'phoneNumber') {
      const cleaned = value.replace(/\D/g, "");
      if (cleaned.length < 10) {
        err = "Please specify a valid 10-digit business phone.";
      }
    }
    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        err = "Please enter a valid business email.";
      }
    }
    if (name === 'biggestPainPoint' && value.trim().length === 0) {
      err = "Please describe at least one manual task.";
    }

    setErrors(prev => ({
      ...prev,
      [name]: err
    }));
  };

  const handleInputChange = (name: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Strict block validation check 
    const keyErrors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) keyErrors.fullName = "Name is required";
    if (!formData.businessName.trim()) keyErrors.businessName = "Business Name is required";
    if (formData.phoneNumber.replace(/\D/g, "").length < 10) keyErrors.phoneNumber = "Valid phone is required";
    if (!formData.email.trim()) keyErrors.email = "Email is required";
    if (!formData.biggestPainPoint.trim()) keyErrors.biggestPainPoint = "Please list a pain point";

    if (Object.keys(keyErrors).length > 0) {
      setErrors(keyErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API registration delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onAddSubmission) {
        onAddSubmission({
          fullName: formData.fullName,
          businessName: formData.businessName,
          phoneNumber: formData.phoneNumber,
          email: formData.email,
          biggestPainPoint: formData.biggestPainPoint
        });
      }
    }, 1500);
  };

  return (
    <section className="py-20 bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Panel: Direct Pitch & Core stats (Size 5 col) */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="text-xs font-mono font-bold tracking-widest text-[#3182CE] bg-blue-50 px-3 py-1.5 rounded-full uppercase">
              Free 15-Min Audit
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1A365D] tracking-tight mt-4 mb-4">
              Book your complimentary audit.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed mb-8">
              We look at your phone numbers, Google Map listings, and Square checkout pathways, pinpointing exactly where manual hours leak. We'll show you how to plug those holes in 48 hours.
            </p>

            <div className="flex flex-col gap-4 max-w-sm mx-auto lg:mx-0">
              <div className="flex items-center gap-3.5">
                <div className="p-2 bg-blue-50 text-[#1a365d] rounded-lg shrink-0">
                  <span className="text-xs font-mono font-black text-[#3182CE]">1</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 font-sans">
                  We look at your current missed call handling structure.
                </p>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="p-2 bg-blue-50 text-[#1a365d] rounded-lg shrink-0">
                  <span className="text-xs font-mono font-black text-[#3182CE]">2</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 font-sans">
                  We calculate concrete time-return indicators for past-buyer marketing.
                </p>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="p-2 bg-blue-50 text-[#1a365d] rounded-lg shrink-0">
                  <span className="text-xs font-mono font-black text-[#3182CE]">3</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 font-sans">
                  Provide custom mock SMS drafts suited directly to your salon or alterations shop.
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel: The Interactive Form or Success Card (Size 7 col) */}
          <div className="lg:col-span-7">
            <div className="bg-[#1A365D] text-white p-6 sm:p-10 rounded-2xl shadow-xl relative overflow-hidden" id="contact-wrapper">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  // The Lead Capture form
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5 z-10 relative"
                    id="lead-capture-form"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="fullName" className="text-xs font-bold text-blue-200">Owner Name</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-200/50" />
                          <input
                            id="fullName"
                            type="text"
                            placeholder="Sarah Henderson"
                            value={formData.fullName}
                            onChange={(e) => handleInputChange('fullName', e.target.value)}
                            className={`w-full bg-white/10 border ${errors.fullName ? 'border-red-400 focus:bg-white/15' : 'border-white/20 focus:bg-white/15 focus:ring-blue-300'} rounded-lg py-3 pl-10 pr-4 text-xs font-sans text-white placeholder:text-blue-100/50 outline-none transition-all focus:ring-2`}
                          />
                        </div>
                        {errors.fullName && <span className="text-[10px] font-medium text-red-300 font-mono mt-0.5">{errors.fullName}</span>}
                      </div>

                      {/* Business Name */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="businessName" className="text-xs font-bold text-blue-200">Business Name</label>
                        <div className="relative">
                          <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-200/50" />
                          <input
                            id="businessName"
                            type="text"
                            placeholder="MainStreet Tailor Shop"
                            value={formData.businessName}
                            onChange={(e) => handleInputChange('businessName', e.target.value)}
                            className={`w-full bg-white/10 border ${errors.businessName ? 'border-red-400 focus:bg-white/15' : 'border-white/20 focus:bg-white/15 focus:ring-blue-300'} rounded-lg py-3 pl-10 pr-4 text-xs font-sans text-white placeholder:text-blue-100/50 outline-none transition-all focus:ring-2`}
                          />
                        </div>
                        {errors.businessName && <span className="text-[10px] font-medium text-red-300 font-mono mt-0.5">{errors.businessName}</span>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Mobile Phone number */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="phoneNumber" className="text-xs font-bold text-blue-200">Valid Mobile Phone</label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-200/50" />
                          <input
                            id="phoneNumber"
                            type="tel"
                            placeholder="(555) 019-2834"
                            value={formData.phoneNumber}
                            onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                            className={`w-full bg-white/10 border ${errors.phoneNumber ? 'border-red-400 focus:bg-white/15' : 'border-white/20 focus:bg-white/15 focus:ring-blue-300'} rounded-lg py-3 pl-10 pr-4 text-xs font-sans text-white placeholder:text-blue-100/50 outline-none transition-all focus:ring-2`}
                          />
                        </div>
                        {errors.phoneNumber && <span className="text-[10px] font-medium text-red-300 font-mono mt-0.5">{errors.phoneNumber}</span>}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-xs font-bold text-blue-200">Business Email</label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-200/50" />
                          <input
                            id="email"
                            type="email"
                            placeholder="owner@myboutique.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className={`w-full bg-white/10 border ${errors.email ? 'border-red-400 focus:bg-white/15' : 'border-white/20 focus:bg-white/15 focus:ring-blue-300'} rounded-lg py-3 pl-10 pr-4 text-xs font-sans text-white placeholder:text-blue-100/50 outline-none transition-all focus:ring-2`}
                          />
                        </div>
                        {errors.email && <span className="text-[10px] font-medium text-red-300 font-mono mt-0.5">{errors.email}</span>}
                      </div>
                    </div>

                    {/* Question text-area */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="biggestPainPoint" className="text-xs font-bold text-blue-200">What manual task takes up most of your time?</label>
                      <div className="relative">
                        <HelpCircle className="absolute left-3.5 top-3.5 h-4 w-4 text-blue-200/50" />
                        <textarea
                          id="biggestPainPoint"
                          rows={3}
                          placeholder="Calling clients back for appointments, sending manual reminder texts, asking for google reviews..."
                          value={formData.biggestPainPoint}
                          onChange={(e) => handleInputChange('biggestPainPoint', e.target.value)}
                          className={`w-full bg-white/10 border ${errors.biggestPainPoint ? 'border-red-400 focus:bg-white/15' : 'border-white/20 focus:bg-white/15 focus:ring-blue-300'} rounded-lg py-3 pl-10 pr-4 text-xs font-sans text-white placeholder:text-blue-100/50 outline-none transition-all focus:ring-2`}
                        />
                      </div>
                      {errors.biggestPainPoint && <span className="text-[10px] font-medium text-red-300 font-mono mt-0.5">{errors.biggestPainPoint}</span>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#3182CE] hover:bg-opacity-95 disabled:bg-slate-500 text-white font-sans font-bold text-sm py-3.5 rounded-lg transition-all shadow-lg hover:scale-101 cursor-pointer flex justify-center items-center gap-2"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping text-white"></span>
                          Generating Audit Blueprint...
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 justify-center">
                          Book Free Audit Now
                          <Send className="h-3.5 w-3.5 text-white" />
                        </span>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  // Interactive Success State Card with checks, and custom SMS simulation!
                  <motion.div
                    key="success-container"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-6"
                    id="audit-success-panel"
                  >
                    {/* Pulsing check circle SVG */}
                    <div className="w-16 h-16 bg-emerald-550/30 rounded-full flex items-center justify-center border border-emerald-500 mb-6 relative">
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
                        className="p-1 px-1.5"
                      >
                        <Check className="h-8 w-8 text-emerald-400" strokeWidth={3} />
                      </motion.div>
                      <span className="absolute -inset-1.5 bg-emerald-500/20 rounded-full -z-10 animate-ping"></span>
                    </div>

                    <h3 className="text-2xl font-black text-white tracking-tight mb-2 font-sans">
                      Audit Request Received!
                    </h3>
                    <p className="text-sm text-blue-200 font-sans max-w-sm mb-8 leading-relaxed">
                      Check your phone—our AI assistant is texting you your booking link right now.
                    </p>

                    {/* Simulating phone mock on successful submit */}
                    <div className="w-full max-w-sm bg-slate-950 text-white rounded-2xl p-4 shadow-xl border border-slate-800 text-left font-sans">
                      <div className="flex justify-between items-center border-b border-slate-850 pb-2 mb-3">
                        <span className="text-[9px] font-mono font-bold text-slate-400">MainStreet Assistant</span>
                        <span className="text-[9px] font-mono bg-blue-500 px-2 py-0.5 rounded text-white py-px leading-none">Delivered</span>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        {/* Text bubble */}
                        <div className="bg-slate-800 text-slate-100 rounded-2xl rounded-tl-none p-3 max-w-[85%] self-start relative">
                          <p className="text-[11px] font-sans leading-relaxed">
                            "Hi <strong>{formData.fullName.split(' ')[0]}</strong>! We just registered the audit block for <strong>{formData.businessName}</strong>. 🤖 Let's connect tomorrow. Tap this link to confirm: <span className="text-blue-400 underline cursor-pointer">mainstreet.ai/sh/confirm</span>"
                          </p>
                        </div>
                        <span className="text-[8px] font-mono text-slate-500 self-start pl-1">Delivered: Just now</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-mono font-bold text-blue-300 bg-[transparent] hover:underline mt-8 cursor-pointer"
                    >
                      &larr; Submit Another Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Decorative Abstract Element */}
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-[#3182CE] rounded-full blur-3xl opacity-30"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
