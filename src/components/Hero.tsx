import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, PhoneMissed, MessageSquare, Star, ArrowRight, Play, CheckCircle } from 'lucide-react';
import { Screen } from '../types';

interface HeroProps {
  setScreen: (screen: Screen) => void;
}

export default function Hero({ setScreen }: HeroProps) {
  const [activeStep, setActiveStep] = useState<'missed' | 'ai' | 'outcome'>('missed');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stepsInfo = {
    missed: {
      title: "1. Phone Rings, Stylist is Busy",
      desc: "An organic prospect calls your salon or tailor shop while you are working. Normally lost forever.",
      badge: "Lost Revenue Trigger"
    },
    ai: {
      title: "2. Clean Automated Text Sent",
      desc: "Our engine responds within 4 seconds with a bespoke booking link, keeping them from calling competitors.",
      badge: "4s Engagement Window"
    },
    outcome: {
      title: "3. Direct Appointment Confirmed",
      desc: "The client reserves their spot in seconds. The appointment directly syncs with Square or Clover.",
      badge: "Revenue Rescued!"
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] border-b border-slate-200 py-16 md:py-24" id="hero">
      {/* Background radial soft light */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-slate-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex self-center lg:self-start items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full mb-6 font-semibold text-xs text-[#3182CE]"
            >
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="uppercase font-bold tracking-widest text-[10px]">AI for Local Business</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1A365D] tracking-tight leading-[1.1] mb-6"
              id="hero-title"
            >
              We give business owners <span className="text-[#3182CE]">10 hours back</span> a week.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-slate-600 font-sans leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8"
              id="hero-subtitle"
            >
              Custom AI assistants that rescue missed calls and grow your local business while you focus on your craft.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full"
              id="hero-ctas"
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto px-8 py-4 bg-[#3182CE] text-white rounded-lg font-bold shadow-lg shadow-blue-200 hover:scale-105 transition-transform flex items-center justify-center gap-2 cursor-pointer"
              >
                Get Started Now
                <ArrowRight className="h-5 w-5" />
              </button>
              
              <button
                onClick={() => scrollToSection('features')}
                className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-lg font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current text-slate-700" />
                See How It Works
              </button>
            </motion.div>

            {/* Quick stats list */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-4 border-t border-slate-200/65 pt-8 mt-10 text-left max-w-md mx-auto lg:mx-0"
              id="hero-stats"
            >
              <div>
                <p className="font-display font-bold text-2xl lg:text-3xl text-[#1a365d]">98%</p>
                <p className="text-xs text-slate-500 font-sans font-medium">Text Open Rate</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl lg:text-3xl text-[#1a365d]">Under 4s</p>
                <p className="text-xs text-slate-500 font-sans font-medium">Response Speed</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl lg:text-3xl text-[#3182CE]">80%</p>
                <p className="text-xs text-slate-500 font-sans font-medium">Admin Automation</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Abstract Interactive SVG flow & pathway */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="w-full max-w-md bg-white border border-slate-100 rounded-3xl shadow-xl overflow-hidden p-6 relative"
              id="interactive-canvas-container"
            >
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#1A365D] to-[#3182CE]"></div>
              
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-sm font-display font-bold text-[#1A365D] uppercase tracking-wider">Live System Pipeline</h3>
                  <p className="text-xs text-slate-400">Click steps below to simulate data flows</p>
                </div>
                <span className="text-[10px] font-mono font-bold bg-[#3182CE]/10 text-[#3182CE] px-2 py-0.5 rounded-full uppercase">
                  Interactive
                </span>
              </div>

              {/* Pathway Interactive Display Grid */}
              <div className="relative h-60 bg-slate-50 rounded-2xl border border-slate-100/80 p-4 mb-6 flex flex-col justify-between overflow-hidden">
                {/* SVG connection lanes with moving dash-array */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  {/* Missed call -> AI Router Route */}
                  <path 
                    d="M 60,60 C 120,60 120,120 180,120" 
                    fill="none" 
                    stroke="#CBD5E1" 
                    strokeWidth="2" 
                    strokeDasharray={activeStep === 'missed' ? '4 4' : 'none'}
                    className={activeStep === 'missed' ? 'text-[#3182CE] stroke-blue-400 font-bold' : ''}
                  />
                  {activeStep === 'missed' && (
                    <circle r="4" fill="#3182CE">
                      <animateMotion dur="2s" repeatCount="indefinite" path="M 60,60 C 120,60 120,120 180,120" />
                    </circle>
                  )}

                  {/* AI Router -> Phone Outcome Route */}
                  <path 
                    d="M 180,120 C 240,120 240,180 300,180" 
                    fill="none" 
                    stroke="#CBD5E1" 
                    strokeWidth="2"
                    strokeDasharray={activeStep === 'ai' ? '4 4' : 'none'}
                  />
                  {activeStep === 'ai' && (
                    <circle r="4" fill="#3182CE">
                      <animateMotion dur="1.5s" repeatCount="indefinite" path="M 180,120 C 240,120 240,180 300,180" />
                    </circle>
                  )}

                  {/* Complete Pathway Circle Pulse */}
                  <path 
                    d="M 180,120 C 250,120 250,55 310,55" 
                    fill="none" 
                    stroke="#CBD5E1" 
                    strokeWidth="2"
                  />
                  {activeStep === 'outcome' && (
                    <circle r="4" fill="#10B981">
                      <animateMotion dur="1s" repeatCount="indefinite" path="M 180,120 C 250,120 250,55 310,55" />
                    </circle>
                  )}
                </svg>

                {/* Node 1: Call Trigger */}
                <div className="flex justify-between items-start z-10">
                  <div 
                    onClick={() => setActiveStep('missed')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl cursor-pointer transition-all ${activeStep === 'missed' ? 'bg-[#1A365D] text-white shadow-md scale-105' : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'}`}
                  >
                    <PhoneMissed className={`h-4 w-4 ${activeStep === 'missed' ? 'text-red-400 animate-pulse' : 'text-slate-400'}`} />
                    <span className="text-xs font-mono font-medium">Missed Call</span>
                  </div>

                  {/* Node 3: SMS Success / Stars */}
                  <div 
                    onClick={() => setActiveStep('outcome')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl cursor-pointer transition-all ${activeStep === 'outcome' ? 'bg-emerald-600 text-white shadow-md scale-105' : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300'}`}
                  >
                    <Star className={`h-4 w-4 fill-current ${activeStep === 'outcome' ? 'text-amber-300 animate-spin' : 'text-amber-400'}`} strokeWidth={0.5} />
                    <span className="text-xs font-mono font-medium">Booking Confirmed</span>
                  </div>
                </div>

                {/* Node 2: AI Engine Centered */}
                <div className="flex justify-center z-10">
                  <div 
                    onClick={() => setActiveStep('ai')}
                    className={`flex flex-col items-center p-3 rounded-2xl cursor-pointer transition-all text-center w-36 ${activeStep === 'ai' ? 'bg-[#3182CE] text-white shadow-lg scale-110 border border-blue-400' : 'bg-white text-slate-700 border border-slate-100 shadow-sm hover:border-blue-200'}`}
                  >
                    <div className={`p-1.5 rounded-lg mb-1 ${activeStep === 'ai' ? 'bg-blue-600' : 'bg-slate-100'}`}>
                      <MessageSquare className="h-4 w-4 text-[#3182CE] text-inherit" />
                    </div>
                    <span className="text-[11px] font-sans font-bold leading-none">MainStreet Engine</span>
                    <span className="text-[8px] font-mono opacity-80 mt-1">Autonomous Agent</span>
                  </div>
                </div>

                {/* Simulated Output Dialog box at bottom of grid */}
                <div className="z-10 bg-white/95 rounded-xl p-2.5 shadow-sm border border-slate-200/60 flex items-center gap-2.5 min-h-[46px]">
                  <AnimatePresence mode="wait">
                    {activeStep === 'missed' && (
                      <motion.div
                        key="missed-chat"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="flex items-center gap-2 w-full"
                      >
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-ping shrink-0" />
                        <p className="text-[11px] text-slate-700 font-sans leading-tight">
                          <strong>Inbound:</strong> Client called salon to book color appointment, hung up.
                        </p>
                      </motion.div>
                    )}

                    {activeStep === 'ai' && (
                      <motion.div
                        key="ai-chat"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="flex items-center gap-2 w-full"
                      >
                        <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                        <p className="text-[11px] text-[#1A365D] font-mono leading-tight">
                          <strong>Outbound Text:</strong> <em>"Sorry missed you! Book here: mainstreet.ai/slot"</em>
                        </p>
                      </motion.div>
                    )}

                    {activeStep === 'outcome' && (
                      <motion.div
                        key="outcome-chat"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="flex items-center gap-2 w-full font-sans"
                      >
                        <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                        <p className="text-[11px] text-slate-800 leading-tight">
                          <strong>Outcome:</strong> Client booked 10 AM Balayage. Square updated autonomously.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Explanatory Tab Info below grid */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 min-h-[110px]" id="step-description">
                <span className="inline-block text-[9px] font-mono font-bold tracking-widest text-[#3182CE] bg-[#3182CE]/10 px-2.5 py-0.5 rounded-full uppercase mb-1.5">
                  {stepsInfo[activeStep].badge}
                </span>
                <h4 className="text-xs font-display font-bold text-[#1A365D] mb-1">{stepsInfo[activeStep].title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">{stepsInfo[activeStep].desc}</p>
              </div>

              {/* Button controllers to select manually */}
              <div className="grid grid-cols-3 gap-2 mt-4" id="sim-controls">
                {(['missed', 'ai', 'outcome'] as const).map((step) => (
                  <button
                    key={step}
                    onClick={() => setActiveStep(step)}
                    className={`py-1.5 px-1 bg-slate-50 hover:bg-slate-100 text-[10px] font-mono rounded-lg transition-all capitalize border ${activeStep === step ? 'border-[#3182CE] bg-white text-[#3182CE] font-bold' : 'border-slate-200/50 text-slate-500'}`}
                  >
                    Step {step === 'missed' ? '1' : step === 'ai' ? '2' : '3'}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
