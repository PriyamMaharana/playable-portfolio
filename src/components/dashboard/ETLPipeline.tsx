'use client';

import { motion } from 'framer-motion';
import { FileText, Cpu, Filter, Database, LineChart } from 'lucide-react';

const steps = [
  { label: 'CSV/API', icon: <FileText className="w-5 h-5" /> },
  { label: 'Validation', icon: <Filter className="w-5 h-5" /> },
  { label: 'Transformation', icon: <Cpu className="w-5 h-5" /> },
  { label: 'Warehouse', icon: <Database className="w-5 h-5" /> },
  { label: 'Analytics', icon: <LineChart className="w-5 h-5" /> },
];

export const ETLPipeline = () => {
  return (
    <div className="w-full bg-surface/30 border border-border-main rounded-xl p-8 overflow-hidden relative">
      <h3 className="text-xs font-terminal text-muted uppercase tracking-widest mb-8 text-center">Data Pipeline Flow</h3>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 relative z-10 max-w-4xl mx-auto">
        {steps.map((step, index) => (
          <div key={step.label} className="flex flex-col md:flex-row items-center w-full md:w-auto relative">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-card border border-border-main flex items-center justify-center text-primary relative group">
                <div className="absolute inset-0 bg-primary/10 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                {step.icon}
              </div>
              <span className="text-xs text-muted font-medium text-center">{step.label}</span>
            </div>

            {index < steps.length - 1 && (
              <div className="h-8 w-px md:h-px md:w-16 lg:w-24 bg-border-main relative my-2 md:my-0 md:mx-4 flex-shrink-0">
                <motion.div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 md:-top-1 md:left-0 md:translate-x-0 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(0,229,255,0.8)]"
                  animate={{ 
                    y: [0, 32],
                    x: [0, 0]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    display: 'none'
                  }}
                />
                 {/* Desktop horizontal animation */}
                 <motion.div 
                  className="hidden md:block absolute -top-1 left-0 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(0,229,255,0.8)]"
                  animate={{ x: [0, typeof window !== 'undefined' && window.innerWidth >= 1024 ? 96 : 64] }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.5
                  }}
                />
                 {/* Mobile vertical animation */}
                 <motion.div 
                  className="md:hidden absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(0,229,255,0.8)]"
                  animate={{ y: [0, 32] }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.5
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Background glow for the pipeline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-1/2 bg-primary/5 blur-[100px] pointer-events-none" />
    </div>
  );
};
