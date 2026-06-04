import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { Sparkles, TrendingUp, HelpCircle, ArrowRight, ShieldAlert } from 'lucide-react';

export default function ROICalculator() {
  const [weeklyHours, setWeeklyHours] = useState<number>(5);
  const [hourlyRate, setHourlyRate] = useState<number>(40);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  // Calculations
  const weeklyHoursSaved = parseFloat((weeklyHours * 0.80).toFixed(1));
  const annualMoneySaved = Math.round(weeklyHoursSaved * hourlyRate * 52);
  const daysOffEquivalent = parseFloat(((weeklyHoursSaved * 52) / 8).toFixed(1)); // 8-hour workday

  // Trigger high contrast scale animation when sliding values
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 200);
    return () => clearTimeout(timer);
  }, [weeklyHours, hourlyRate]);

  return (
    <section className="py-20 bg-[#F8FAFC] border-t border-b border-slate-200" id="roi-calculator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="px-3 py-1 bg-blue-50 text-[#3182CE] text-xs font-bold uppercase tracking-widest rounded-full">
            Time & Capital Simulator
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-4 mb-3">
            Calculate your rescued revenue.
          </h2>
          <p className="text-sm text-slate-600 font-sans leading-relaxed">
            Local biz owners lose average 10+ hours a week responding to Yelp chats, missed dials, and review management. Put a price on your time to see what you rescue.
          </p>
        </div>

        {/* Calculator Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Panel: Sliders (Size 7 columns) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
            
            {/* Slider 1: Hours spent manually */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <label htmlFor="hours-slider" className="text-sm font-display font-bold text-[#1A365D] flex items-center gap-1.5">
                  Manual Admin/Unreturned Texts Clicked (Weekly)
                  <span className="text-xs font-normal text-slate-400 font-sans">(Fittings, follow ups, callbacks)</span>
                </label>
                <span className="font-mono text-xl font-bold text-[#3182CE] bg-blue-50 px-3 py-1 rounded-xl">
                  {weeklyHours} Hrs
                </span>
              </div>
              <input
                id="hours-slider"
                type="range"
                min="1"
                max="20"
                step="1"
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#3182CE]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-2">
                <span>1 Hour</span>
                <span>10 Hours</span>
                <span>20 Hours</span>
              </div>
            </div>

            {/* Slider 2: Estimated value per hour */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <label id="value-slider-label" className="text-sm font-display font-bold text-[#1A365D] flex items-center gap-1.5">
                  Est. Hourly Value of Your Work
                  <span className="text-xs font-normal text-slate-400 font-sans">(Value of stylings/tailor jobs/general service)</span>
                </label>
                <span className="font-mono text-xl font-bold text-[#3182CE] bg-blue-50 px-3 py-1 rounded-xl">
                  ${hourlyRate}/Hr
                </span>
              </div>
              <input
                aria-labelledby="value-slider-label"
                type="range"
                min="20"
                max="150"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#3182CE]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-2">
                <span>$20/Hr (Filing)</span>
                <span>$85/Hr (Average Stylist)</span>
                <span>$150/Hr (Lead Tailor)</span>
              </div>
            </div>

            {/* Soft reminder box for business cost awareness */}
            <div className="mt-6 p-4 sm:p-5 bg-amber-50/50 border border-amber-100 rounded-2xl flex gap-3.5 items-start">
              <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-amber-900">The 62% Standard Industry Leak</p>
                <p className="text-[11px] text-amber-800 leading-relaxed font-sans mt-0.5">
                  Small business lines go unanswered 62% of the time. Every missed salon call is around $80-$120 of services which bypasses your calendar to the nearest available competitor down the block.
                </p>
              </div>
            </div>

          </div>

          {/* Right Panel: Output ROI (Size 5 columns - High contrast Deep Executive blue bg) */}
          <div className="lg:col-span-5 bg-[#1A365D] text-white p-6 sm:p-10 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden" id="roi-results-pane">
            {/* Background vector accents */}
            <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-blue-800/30 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute top-10 right-10 w-32 h-32 bg-blue-700/20 rounded-full blur-2xl pointer-events-none"></div>

            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="p-1 px-2.5 bg-[#3182CE] text-white text-[10px] font-mono font-bold uppercase tracking-widest rounded-md">
                  Simulation Outputs
                </span>
                <span className="text-slate-400 text-xs font-sans">80% Efficiency Model</span>
              </div>

              {/* Stat 1: Hours Back */}
              <div className="mb-8">
                <p className="text-xs text-slate-300 font-mono tracking-wider uppercase mb-1">Weekly Hours Saved</p>
                <div className="flex items-baseline gap-2">
                  <motion.span 
                    animate={{ scale: isAnimating ? 1.05 : 1 }}
                    className="text-4xl sm:text-5xl font-display font-extrabold text-white transition-transform inline-block"
                  >
                    {weeklyHoursSaved}
                  </motion.span>
                  <span className="text-lg text-slate-300 font-sans">Hours returned / week</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Freeing you to focus purely on physical service adjustments.</p>
              </div>

              {/* Stat 2: Annual money saved */}
              <div className="mb-8 p-5 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-xs text-blue-300 font-mono tracking-wider uppercase mb-1 font-bold">Annual Capital Rescued</p>
                <div className="flex items-baseline gap-1">
                  <motion.span 
                    animate={{ scale: isAnimating ? 1.1 : 1 }}
                    className="text-4xl sm:text-5xl font-display font-black text-white text-[#3182CE] transition-transform inline-block"
                  >
                    ${annualMoneySaved.toLocaleString()}
                  </motion.span>
                  <span className="text-sm text-slate-300 font-sans">/ Year saved</span>
                </div>
                <div className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-300 font-sans">
                  <TrendingUp className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>That's <strong>${(annualMoneySaved/12).toFixed(0)}/mo</strong> directly returned to cash flow.</span>
                </div>
              </div>
            </div>

            {/* Equivalent value analysis */}
            <div className="border-t border-blue-900/40 pt-6 mt-6">
              <div className="flex gap-3 items-center">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Sparkles className="h-4 w-4 text-amber-300 fill-amber-300" />
                </div>
                <div>
                  <p className="text-xs font-display font-bold text-white">How much holiday does that buy back?</p>
                  <p className="text-[11px] text-slate-300 leading-tight mt-0.5">
                    Rescued time equals <strong>{daysOffEquivalent} full workdays</strong> of restful holiday per year.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Call to action anchor linking to contact form */}
        <div className="text-center mt-10">
          <p className="text-xs text-slate-500 font-sans">
            Ready to secure these savings? Let us review your phone configurations. 
            <a href="#contact" className="text-[#3182CE] font-bold inline-flex items-center gap-1 hover:underline ml-1">
              Book a custom verification audit now <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
