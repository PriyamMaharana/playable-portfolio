'use client';

import { motion } from 'framer-motion';
import { Play, Book } from 'lucide-react';

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
      className="fixed top-0 left-0 lg:left-72 right-0 h-16 z-40 bg-surface/10 backdrop-blur-md border-b border-border-main/50 px-6 flex items-center justify-between pointer-events-auto"
    >
      {/* Left Side - Current Mission */}
      <div className="flex items-center">
        <div className="bg-card/40 rounded px-4 py-2 relative overflow-hidden flex flex-col justify-center">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
          <span className="text-[10px] text-primary font-terminal tracking-widest uppercase mb-0.5">CURRENT MISSION</span>
          <span className="text-sm text-text-main font-body font-medium leading-tight">Build Intelligent Engineering Software</span>
        </div>
      </div>

      {/* Right Side - Actions */}
      <div className="flex items-center gap-3 hidden sm:flex">
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-terminal tracking-wider text-muted hover:text-text-main hover:bg-surface/50 border border-transparent transition-all">
          <Book className="w-3.5 h-3.5" />
          <span>MISSION LOG</span>
        </button>
        <button className="flex items-center gap-1.5 px-4 py-1.5 rounded text-xs font-terminal tracking-widest text-background bg-primary hover:bg-primary/90 shadow-[0_0_10px_rgba(0,229,255,0.3)] hover:shadow-[0_0_20px_rgba(0,229,255,0.6)] transition-all font-bold group">
          <Play className="w-3.5 h-3.5 fill-background group-hover:scale-110 transition-transform" />
          <span>START MISSION</span>
        </button>
      </div>
    </motion.nav>
  );
};
