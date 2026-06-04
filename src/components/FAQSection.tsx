import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Bot, Sparkles } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqList: FAQItem[] = [
    {
      question: "Does this replace my existing business phone number?",
      answer: "Not at all. Our system operates as an intelligent overlay on top of your existing landline, mobile, or VoIP business number. When a call is missed or goes unanswered, our server-side platform instantly triggers the automated text-back to the customer, preserving your primary voice relationships."
    },
    {
      question: "How fast is the missed call auto-text sent to customers?",
      answer: "Outbound texts are triggered within 4 seconds of a call going unanswered or being disconnected. This responsive 'golden-window' timing is critical because it captures the customer while they are still holding their phone, preventing them from returning to Google to call your competitors."
    },
    {
      question: "Do we need to install complex software or buy new hardware?",
      answer: "No. The entire system is managed on our cloud-native servers, so there is absolutely no software to install or hardware to purchase. It works silently in the background. You receive confirmed bookings and lead details directly on your phone or your existing booking calendar."
    },
    {
      question: "How does the assistant connect to our calendar (like Square, Acuity, or Clover)?",
      answer: "We support native secure API integrations with leading platforms such as Square Appointments, Clover, Acuity, Calendly, and Shopify. The AI-driven response layer automatically checks your active calendar slot availability and securely logs new appointments in real-time."
    },
    {
      question: "Is SMS text automation legally compliant with carrier regulations?",
      answer: "Yes, 100%. We register every storefront's outbound line under strict A2P 10DLC (Application-to-Person 10-Digit Long Code) telecommunication guidelines. Our systems automatically support native compliance workflows, including immediate opt-out keywords (STOP, CANCEL) and business entity filtering, protecting your storefront from penalties."
    }
  ];

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#F8FAFC] border-t border-b border-slate-200" id="faq-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3 py-1 bg-blue-50 text-[#3182CE] text-xs font-bold uppercase tracking-widest rounded-full">
            Common Objections
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-4 mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600 font-sans leading-relaxed">
            Everything you need to know about setting up hands-free automation for your local business storefront.
          </p>
        </div>

        {/* Accordion Layout */}
        <div className="space-y-4" id="faq-accordion">
          {faqList.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs hover:shadow-xs transition-shadow duration-200"
                id={`faq-item-${index}`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                  id={`faq-trigger-${index}`}
                >
                  <div className="flex items-center gap-3.5">
                    <HelpCircle className="h-5 w-5 text-[#3182CE] shrink-0" />
                    <span className="font-bold text-slate-900 text-sm sm:text-base font-sans tracking-tight leading-snug">
                      {item.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-slate-400 shrink-0"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 font-sans leading-relaxed border-t border-slate-100 mt-[-1px]">
                        <p className="text-slate-600">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Helper Assist notice */}
        <div className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 text-[#3182CE] rounded-lg">
              <Bot className="h-5.5 w-5.5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Have a unique business system or use-case?</h4>
              <p className="text-xs text-slate-500 font-sans">Our AI systems can be tailored for specialized requirements.</p>
            </div>
          </div>
          <button 
            type="button"
            onClick={() => {
              const contactSec = document.getElementById('contact');
              if (contactSec) {
                contactSec.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-5 py-2.5 bg-[#1A365D] hover:bg-[#3182CE] text-white font-semibold text-xs tracking-wider uppercase rounded-md shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
            Talk to an Expert
          </button>
        </div>

      </div>
    </section>
  );
}
