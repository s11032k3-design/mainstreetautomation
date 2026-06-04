import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PhoneCall, Mail, Star, ChevronDown, ChevronUp, Clock, ShieldCheck, Sparkles } from 'lucide-react';

interface FeatureCard {
  id: string;
  title: string;
  badge: string;
  metric: string;
  colorClass: string;
  icon: any;
  tagline: string;
  shortDesc: string;
  detailedWorkflow: string[];
}

export default function Features() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const featuresList: FeatureCard[] = [
    {
      id: 'missed-call-text',
      title: "Missed Call Text Back",
      badge: "Most Popular",
      metric: "RESCUE 12+ LEADS/MO",
      colorClass: "from-blue-500 to-[#1A365D]",
      icon: PhoneCall,
      tagline: "Unanswered calls are lost dollars. We solve that instantly.",
      shortDesc: "Automatically texts clients back the split second you miss a call. Prompts them with a friendly greeting and a direct booking link so you never lose business to competitors.",
      detailedWorkflow: [
        "Inbound prospect dials your salon, boutique, or tailoring shop.",
        "Line is busy, or you are concentrated on pins/colors/fittings.",
        "MainStreet SMS Router detects the missed call within 2.5 seconds.",
        "Your customer receives a personalized, conversational automated text.",
        "Customer opens booking link or replies to secure their service slot."
      ]
    },
    {
      id: 'autopilot-newsletter',
      title: "Autopilot Newsletters & SMS",
      badge: "High Growth",
      metric: "+24% RETENTION RATE",
      colorClass: "from-[#3182CE] to-blue-800",
      icon: Mail,
      tagline: "Sync your POS & bring past customer lists back to life.",
      shortDesc: "Taps directly into Square or Clover. Filters past clients by purchase history and texts or emails them highly tailored, non-spammy boutique collections or opening hours.",
      detailedWorkflow: [
        "MainStreet securely syncs with your POS client lists (Square/Clover API).",
        "AI segments clients based on styling preferences, last spent, or favorite services.",
        "System crafts specific SMS or email notifications (e.g., 'Selected Linen Blouse arrivals' for boutique regulars).",
        "Opt-outs and A2P 10DLC legal registrations are pre-configured autonomously.",
        "Old clients book recurring services or drop by within 48 hours."
      ]
    },
    {
      id: 'review-booster',
      title: "Google Review Booster",
      badge: "SEO Accelerator",
      metric: "STRIKE 5-STAR REVIEWS",
      colorClass: "from-emerald-500 to-[#1A365D]",
      icon: Star,
      tagline: "Get recommended by Google automatically.",
      shortDesc: "Automatically requests 5-star Google review links from happy brick-and-mortar customers exactly 24 hours after a job or checkout, driving you straight to the top of Google Maps.",
      detailedWorkflow: [
        "Customer checks out at your shop and card is swiped.",
        "System waits for the 'delight window' (24 hours after completion).",
        "Pings a soft, personal text: 'How was Elena's work yesterday? Leave rating:'",
        "Positive responses are directed straight to your public Google Business Profile.",
        "Negative feedback is routed privately to the owner to rescue the client relationship."
      ]
    }
  ];

  const handleToggle = (id: string) => {
    if (expandedCard === id) {
      setExpandedCard(null);
    } else {
      setExpandedCard(id);
    }
  };

  return (
    <section className="py-20 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Entrance Animation priorities */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#3182CE] bg-blue-50 px-3 py-1.5 rounded-full uppercase">
            Proven AI Integrations
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1A365D] tracking-tight mt-4 mb-4">
            Custom systems that run fully hands-free.
          </h2>
          <p className="text-base text-slate-600 font-sans leading-relaxed">
            We don't do complex developer codes. We set up pre-built automation modules tailored specifically to local service shops. They attach neatly to your existing business number.
          </p>
        </div>

        {/* Dynamic Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuresList.map((feature) => {
            const IconComponent = feature.icon;
            const isExpanded = expandedCard === feature.id;

            return (
              <motion.div
                key={feature.id}
                layout
                whileHover={{ y: -6 }}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between overflow-hidden"
              >
                {/* Visual Accent Corner Gradient */}
                <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${feature.colorClass} opacity-10 rounded-bl-3xl -z-10`} />

                <div>
                  {/* Header metadata row */}
                  <div className="flex justify-between items-center mb-5">
                    <span className="text-[10px] font-mono font-bold text-[#3182CE] bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {feature.badge}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      {feature.metric}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className={`w-10 h-10 ${
                      feature.id === 'missed-call-text' ? 'bg-blue-50 text-[#3182CE]' :
                      feature.id === 'review-booster' ? 'bg-green-50 text-green-600' :
                      'bg-purple-50 text-purple-600'
                    } rounded-lg flex items-center justify-center`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      {feature.title}
                    </h3>
                  </div>

                  {/* Tagline */}
                  <p className="text-xs font-semibold text-[#3182CE] font-sans mb-3 opacity-90 leading-snug">
                    "{feature.tagline}"
                  </p>

                  {/* Short Description */}
                  <p className="text-xs text-slate-600 leading-relaxed font-sans mb-6">
                    {feature.shortDesc}
                  </p>
                </div>

                {/* Micro-interaction Expansion Area */}
                <div>
                  <button
                    onClick={() => handleToggle(feature.id)}
                    className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:text-blue-600 text-xs text-slate-600 font-medium tracking-wide flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span>{isExpanded ? "Hide Blueprint" : "Verify AI Workflow"}</span>
                    {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-4 pt-4 border-t border-slate-100 overflow-hidden"
                      >
                        <h4 className="text-[10px] font-mono font-bold text-[#1A365D] uppercase tracking-wider mb-2.5 flex items-center gap-1">
                          <Sparkles className="h-3 w-3 text-[#3182CE]" />
                          Step-by-Step Automation:
                        </h4>
                        <ol className="flex flex-col gap-2 font-sans pl-1">
                          {feature.detailedWorkflow.map((step, idx) => (
                            <li key={idx} className="flex gap-2 items-start text-[11px] text-slate-500 leading-relaxed">
                              <span className="w-4 h-4 rounded-full bg-blue-50 text-[#3182CE] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                        
                        <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-[#3182CE] shrink-0" />
                          <span className="text-[10px] text-slate-500 font-mono">
                            Estimated development setup time: <strong>24 Hours</strong>
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Small outcome banner bottom */}
        <div className="mt-14 bg-slate-50 border border-slate-100/70 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-display font-bold text-[#1A365D]">Pre-Configured Local Regulations Built-in</p>
              <p className="text-[11px] text-slate-500">Every message fully registers with A2P carrier guidelines to prevent blocking.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="text-xs font-mono font-bold text-[#3182CE] bg-[#3182CE]/10 px-4 py-2 rounded-xl hover:bg-[#3182CE] hover:text-white transition-all tracking-wide"
          >
            Audit My Phone Number
          </a>
        </div>

      </div>
    </section>
  );
}
