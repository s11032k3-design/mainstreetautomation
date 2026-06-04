import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, ArrowRight, Zap, Play, CheckCircle2, ChevronRight, 
  Sparkles, Layers, RefreshCw, Terminal, Star
} from 'lucide-react';
import { WorkflowProject } from '../types';

interface WorkflowProjectsSectionProps {
  projectsList: WorkflowProject[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export default function WorkflowProjectsSection({ projectsList }: WorkflowProjectsSectionProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(projectsList[0]?.id || null);

  const activeProject = projectsList.find(p => p.id === selectedProjectId) || projectsList[0];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#F8FAFC] border-b border-slate-200" id="workflow-projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-3,5 py-1 bg-blue-50 text-[#3182CE] text-[11px] font-mono font-bold uppercase tracking-widest rounded-full">
                Live Integrations
              </span>
              <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-mono font-bold uppercase tracking-widest rounded-md border border-indigo-100 flex items-center gap-1">
                <Cpu className="h-3 w-3" /> Powered by n8n
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1A365D] tracking-tight mt-4 mb-4">
              Automation Blueprints & n8n Workflows
            </h2>
            <p className="text-sm sm:text-base text-slate-650 font-sans leading-relaxed">
              Explore our production-ready, hands-free automation networks. Built on n8n, these secure workflows link your business metrics, communication lines, and calendars perfectly.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl font-mono text-[10px] text-slate-500 max-w-xs shrink-0 self-start sm:self-center">
            <span className="font-bold text-slate-800 flex items-center gap-1.5 uppercase mb-1">
              <Terminal className="h-3.5 w-3.5 text-blue-500 animate-pulse" /> Integration Engine
            </span>
            Active nodes compile securely in private environment with zero on-site code.
          </div>
        </motion.div>

        {/* Dynamic Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Interactive Navigation Rail & Small Cards (Col Span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans px-1">
              Select Automation Recipe
            </span>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col gap-3"
            >
              {projectsList.map((project) => {
                const isActive = project.id === selectedProjectId;
                return (
                  <motion.div
                    variants={itemVariants}
                    key={project.id}
                    whileHover={{ x: isActive ? 0 : 4 }}
                    className={`p-4 rounded-xl border transition-all cursor-pointer text-left relative overflow-hidden ${
                      isActive 
                        ? 'bg-[#1A365D] border-[#1A365D] text-white shadow-lg shadow-blue-900/10' 
                        : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                    }`}
                    onClick={() => setSelectedProjectId(project.id)}
                  >
                    {/* Active Background Glow */}
                    {isActive && (
                      <div className="absolute inset-x-0 bottom-0 h-1 bg-[#3182CE]" />
                    )}

                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1.5">
                          <span className={`text-[9px] font-mono font-bold tracking-widest px-2 py-0.5 rounded uppercase ${
                            isActive ? 'bg-blue-500/30 text-blue-200' : 'bg-blue-50 text-blue-600'
                          }`}>
                            {project.platform} Config
                          </span>
                          <span className={`text-[9px] font-mono font-medium opacity-80 ${
                            isActive ? 'text-emerald-300' : 'text-slate-500'
                          }`}>
                            {project.savingHours}
                          </span>
                        </div>
                        <h4 className="font-bold text-sm sm:text-base leading-snug font-sans">
                          {project.title}
                        </h4>
                      </div>
                      
                      <div className={`p-1.5 rounded-lg shrink-0 mt-1 ${
                        isActive ? 'bg-white/10 text-white' : 'bg-slate-50 text-slate-400'
                      }`}>
                        <ChevronRight className="h-4 w-4" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Micro Callout Info */}
            <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-50 text-xs text-slate-600 font-sans mt-3">
              <span className="font-bold text-[#1A365D] flex items-center gap-1.5 mb-1 bg-transparent">
                <Sparkles className="h-4 w-4 text-[#3182CE] animate-spin" /> Custom workflows built on demand
              </span>
              We design specialized nodes connecting custom CRM tools, custom boutique catalogs, or regional phone carriers upon consultation.
            </div>
          </div>

          {/* Right: Rich Visual Node Sandbox & Technical Specs (Col Span 7) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeProject && (
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8"
                >
                  {/* Top Header metrics inside Sandbox */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5 mb-6">
                    <div>
                      <span className="text-[10px] font-mono text-[#3182CE] font-bold bg-blue-50 px-2.5 py-1 rounded uppercase tracking-wider inline-block">
                        {activeProject.complexity} level node
                      </span>
                      <h3 className="text-xl font-bold font-sans tracking-tight text-slate-900 mt-2">
                        {activeProject.title}
                      </h3>
                    </div>

                    <div className="text-right sm:text-right self-start sm:self-center shrink-0">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans block">Efficiency Yield</span>
                      <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded inline-block mt-1 font-mono">
                        {activeProject.savingHours}
                      </span>
                    </div>
                  </div>

                  {/* Summary copy */}
                  <p className="text-xs sm:text-sm text-slate-650 font-sans leading-relaxed mb-6">
                    {activeProject.description}
                  </p>

                  {/* --- INTEGRATED VISUAL NODE PATHWAY DIAGRAM --- */}
                  <div className="bg-slate-900 text-slate-350 rounded-2xl p-6 mb-6 font-mono text-[11px] relative overflow-hidden border border-slate-950">
                    <div className="absolute top-2.5 right-3 flex items-center gap-1.5 opacity-40">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span className="text-[9px] uppercase tracking-wider font-bold">Flow active</span>
                    </div>

                    <h5 className="text-slate-450 text-[10px] uppercase font-bold tracking-widest mb-4 flex items-center gap-1.5">
                      <Layers className="h-4 w-4 text-indigo-400" /> n8n Visualizer Execution Trace
                    </h5>

                    {/* Nodes grid line */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 relative z-10 py-2">
                      
                      {/* Node 1: Trigger */}
                      <div className="w-full md:w-1/3 bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col gap-1 shadow-sm text-slate-300 relative">
                        <span className="text-[8px] font-bold uppercase tracking-wider text-amber-400 font-sans">1. Webhook Trigger</span>
                        <p className="font-bold text-slate-100 text-xs truncate whitespace-nowrap">{activeProject.trigger}</p>
                        <span className="text-[8px] text-slate-500 italic mt-0.5">Listens 24/7 on secure API URL</span>
                        {/* Node type anchor dot */}
                        <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-slate-900 hidden md:block"></div>
                      </div>

                      {/* Direction arrow line */}
                      <div className="shrink-0 text-slate-600 flex items-center justify-center transform rotate-90 md:rotate-0 my-0.5">
                        <ArrowRight className="h-4 w-4 animate-pulse text-indigo-400" />
                      </div>

                      {/* Node 2: Dynamic Action Node */}
                      <div className="w-full md:w-1/3 bg-slate-950 border border-indigo-900/50 rounded-xl p-3.5 flex flex-col gap-1 shadow-sm text-slate-300 relative">
                        <span className="text-[8px] font-bold uppercase tracking-wider text-indigo-400 font-sans">2. n8n Node Chain</span>
                        <div className="flex flex-col gap-1 mt-0.5">
                          {activeProject.actions.slice(0, 2).map((act, i) => (
                            <span key={i} className="text-[10px] text-slate-300 truncate flex items-center gap-1 font-sans">
                              <span className="w-1 h-1 rounded-full bg-indigo-400"></span> {act}
                            </span>
                          ))}
                        </div>
                        {/* Anchor dots */}
                        <div className="absolute left-[-6px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-slate-900 hidden md:block"></div>
                        <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-slate-900 hidden md:block"></div>
                      </div>

                      {/* Direction arrow line */}
                      <div className="shrink-0 text-slate-600 flex items-center justify-center transform rotate-90 md:rotate-0 my-0.5">
                        <ArrowRight className="h-4 w-4 animate-pulse text-indigo-400" />
                      </div>

                      {/* Node 3: Target Output Destination */}
                      <div className="w-full md:w-1/3 bg-slate-950 border border-slate-850 rounded-xl p-3.5 flex flex-col gap-1 shadow-sm text-slate-300 relative">
                        <span className="text-[8px] font-bold uppercase tracking-wider text-emerald-400 font-sans">3. Live Despatch</span>
                        <p className="font-bold text-slate-100 text-xs truncate whitespace-nowrap">{activeProject.actions[2] || "Update Calendar Hub"}</p>
                        <span className="text-[8px] text-slate-500 mt-0.5">Delivered to final customer device</span>
                        {/* Anchor dot */}
                        <div className="absolute left-[-6px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-slate-900 hidden md:block"></div>
                      </div>

                    </div>
                  </div>

                  {/* Technical Specifications checklist */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-sans mb-3 flex items-center gap-1">
                      <Star className="h-4 w-4 text-amber-400 fill-amber-400" /> Included Workflow Node Chain Action Steps
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeProject.actions.map((act, index) => (
                        <div key={index} className="flex gap-2.5 items-start">
                          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-xs text-slate-700 leading-normal font-sans font-medium">
                            {act}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
