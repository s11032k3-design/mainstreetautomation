import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2, MessageSquare, ChevronRight, Store, Send, ShieldCheck, HeartHandshake } from 'lucide-react';
import { WorkflowService } from '../types';


export const DEFAULT_SERVICES: WorkflowService[] = [
  {
    id: 'lead-gen',
    tabLabel: "Local Lead Gen Engine",
    title: "The Local Lead Gen Engine",
    subtitle: "Never let another phone call or Google Map lead go cold.",
    impactScore: "RESCUES 10-18 NEW CLIENTS / MO",
    idealFor: ["Alteration & Tailor Shops", "Hair Salons & Spas", "Bespoke Dressmakers"],
    features: [
      "4-Second Missed Call Auto-Text feedback layer",
      "Dual SMS checkout greeting prompts",
      "Direct calendar synchronization (Square/Clover/Acuity)",
      "Automatic Yelp-to-Text routing"
    ],
    visualFlow: {
      start: "Caller dials shop line",
      step2: "Call goes unanswered (busy fitting)",
      action: "MainStreet Auto-Texts: 'How can we help?'",
      outcome: "Client books alterations via provided link"
    },
    blurb: "When callers are hit with a voicemail, they hang up immediately. Our Lead Gen engine catches the prospect immediately on text, answering basic booking questions and providing a calendar link while they are still in the mood to book."
  },
  {
    id: 'retention',
    tabLabel: "Customer Retention System",
    title: "The Customer Retention System",
    subtitle: "Breathe life back into past checkout cards & client contacts.",
    impactScore: "BOOSTS REPEAT VISIT RATES BY 24%",
    idealFor: ["Nail Salons", "Fashion Boutiques", "Gift Shops"],
    features: [
      "Smart POS customer history syncing",
      "Bespoke segmenting (Fashion lovers vs. basic tailors)",
      "Automatic warm-backs for inactive customers (60+ days offline)",
      "Seasonal VIP SMS collection drops with low-friction links"
    ],
    visualFlow: {
      start: "POS record triggers 60 days of inactivity",
      step2: "AI segments client list by previous stylist/buys",
      action: "Texts warm-back promotion with 10% discount",
      outcome: "Stylist calendar fills up on quiet weekday"
    },
    blurb: "It is 5 times cheaper to retain a salon or boutique regular than to acquire a new one. This system acts as a digital marketer, checking store buying patterns and texting personal notices about new arrivals, vacant slots, or seasonal events."
  },
  {
    id: 'admin-pilot',
    tabLabel: "Administrative Autopilot",
    title: "The Administrative Autopilot",
    subtitle: "Take manual copy-pasting & follow-ups completely off your hands.",
    impactScore: "SAVES 8-10 HANDS-ON ADMIN HOURS / WEEK",
    idealFor: ["Boutiques", "Dry Cleaners", "Any busy local owner"],
    features: [
      "Dynamic appointment confirmation dialog pipelines",
      "Autonomous Google Review booster texts in 24h",
      "Digital fitting reminder SMS with instant click reschedules",
      "Direct private feedback channel for unsatisfied customers"
    ],
    visualFlow: {
      start: "Customer checks out or finishes fitting",
      step2: "Delight timer waits 24 hours autonomously",
      action: "SMS asks: 'Loved your look? Leave Google review:'",
      outcome: "Shop moves to top of local organic maps search"
    },
    blurb: "Stop spending late evenings sorting through texts or sending manual appointment reminders. The Admin Autopilot handles confirmation messages, reviews, and cancellations with 1-click controls, and updates your books."
  }
];

interface ServicesDetailProps {
  servicesList?: WorkflowService[];
}

export default function ServicesDetail({ servicesList = DEFAULT_SERVICES }: ServicesDetailProps) {
  const [activeTab, setActiveTab] = useState<string>('lead-gen');

  const currentService = servicesList.find(s => s.id === activeTab) || servicesList[0] || DEFAULT_SERVICES[0];


  return (
    <section className="py-20 bg-white" id="services-detail">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3 py-1 bg-blue-50 text-[#3182CE] text-xs font-bold uppercase tracking-widest rounded-full">
            Service Blueprints
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-4 mb-3">
            Pre-assembled systems, zero coding required.
          </h2>
          <p className="text-sm text-slate-500 font-sans leading-relaxed">
            Choose the custom-crafted core engine that matches your immediate storefront constraint.
          </p>
        </div>

        {/* Tab Headers */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 border-b border-slate-200 pb-5" id="services-tabs">
          {servicesList.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              className={`px-5 py-2.5 rounded-md font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${activeTab === service.id ? 'bg-[#1A365D] text-white shadow-md' : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200'}`}
            >
              {service.tabLabel}
            </button>
          ))}
        </div>

        {/* Active Tab Service Display View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-10 shadow-xs"
            id="service-display-pane"
          >
            
            {/* Left Side: Features and copy (6 columns) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3.5 mb-5">
                  <span className="text-[10px] font-bold tracking-wider text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-md uppercase">
                    {currentService.impactScore}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2 font-sans">
                  {currentService.title}
                </h3>
                <p className="text-sm text-slate-500 font-sans tracking-wide italic mb-5 leading-normal">
                  "{currentService.subtitle}"
                </p>

                <p className="text-sm text-slate-600 font-sans leading-relaxed mb-6">
                  {currentService.blurb}
                </p>

                {/* Features Checklist */}
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-3.5">Included Automation Blocks:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {currentService.features.map((feature, i) => (
                    <div key={i} className="flex gap-2.5 items-start text-xs text-slate-600 font-sans">
                      <CheckCircle2 className="h-4.5 w-4.5 text-[#3182CE] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal Business Types */}
              <div className="border-t border-slate-250 pt-5 mt-6 flex flex-wrap items-center gap-2">
                <Store className="h-4 w-4 text-slate-400 shrink-0 mr-1" />
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mr-1">Ideal Stores:</span>
                {currentService.idealFor.map((biz, idx) => (
                  <span key={idx} className="bg-white border border-slate-200 text-slate-600 text-[10px] font-sans font-semibold px-2.5 py-1 rounded-full shadow-2xs">
                    {biz}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Side: Animated Workflow simulator (5 columns) */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs relative">
                
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Pipeline Diagnostic</span>
                  </div>
                  <HeartHandshake className="h-4.5 w-4.5 text-[#3182CE]" />
                </div>

                {/* Flow boxes */}
                <div className="flex flex-col gap-3 font-sans">
                  
                  {/* Step 1 */}
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl relative group hover:border-blue-200 transition-all">
                    <span className="absolute right-3 top-3 text-[9px] font-mono text-slate-400">01</span>
                    <p className="text-[10px] uppercase font-mono font-bold text-slate-400">Trigger</p>
                    <p className="text-xs font-bold text-[#1A365D] mt-0.5">{currentService.visualFlow.start}</p>
                  </div>

                  <div className="flex justify-center -my-1">
                    <ChevronRight className="h-4 w-4 text-slate-300 rotate-90" />
                  </div>

                  {/* Step 2 */}
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl relative group hover:border-blue-200 transition-all">
                    <span className="absolute right-3 top-3 text-[9px] font-mono text-slate-400">02</span>
                    <p className="text-[10px] uppercase font-mono font-bold text-slate-400">Condition</p>
                    <p className="text-xs font-bold text-[#1A365D] mt-0.5">{currentService.visualFlow.step2}</p>
                  </div>

                  <div className="flex justify-center -my-1">
                    <ChevronRight className="h-4 w-4 text-slate-300 rotate-90" />
                  </div>

                  {/* Action */}
                  <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl relative group hover:border-blue-300 transition-all">
                    <span className="absolute right-3 top-3 text-[10px] font-mono text-[#3182CE] font-bold">MainStreet Action</span>
                    <p className="text-[10px] uppercase font-mono font-bold text-[#3182CE]">Automated Output</p>
                    <p className="text-xs font-bold text-[#1A365D] mt-0.5">{currentService.visualFlow.action}</p>
                  </div>

                  <div className="flex justify-center -my-1">
                    <ChevronRight className="h-4 w-4 text-emerald-400 rotate-90" />
                  </div>

                  {/* Outcome */}
                  <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl relative group hover:border-emerald-300 transition-all">
                    <span className="absolute right-3 top-3 text-[10px] font-mono text-emerald-600 font-bold">Solved</span>
                    <p className="text-[10px] uppercase font-mono font-bold text-emerald-600">Impact Result</p>
                    <p className="text-xs font-bold text-emerald-950 mt-0.5">{currentService.visualFlow.outcome}</p>
                  </div>

                </div>

              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
