'use client';

import { motion } from 'framer-motion';

export const HeroContent = () => {
  return (
    <div className="flex flex-col items-start z-10 w-full max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-4 flex flex-col items-start"
      >
        <h2 className="font-heading font-medium text-xl md:text-2xl text-primary uppercase tracking-[0.2em] mb-2 flex items-center gap-4">
          <span className="w-12 h-px bg-primary inline-block"></span>
          PROJECT ATLAS
        </h2>
        <h2 className="font-heading font-medium text-lg text-muted uppercase tracking-widest mt-2 mb-1">
          WELCOME TO
        </h2>
        <h1 className="font-heading font-bold text-5xl sm:text-6xl md:text-[5rem] leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-text-main to-muted drop-shadow-[0_0_30px_rgba(248,250,252,0.15)]">
          THE DATA<br />PIPELINE
        </h1>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mb-8 w-full flex flex-col items-start"
      >
        <p className="text-primary text-lg md:text-xl font-medium tracking-wide mb-2">
          Interactive Engineering Portfolio
        </p>
        <p className="text-text-main text-sm md:text-base leading-relaxed font-light font-terminal max-w-xl text-muted/80">
          Software Engineer <span className="text-primary/50 px-2">|</span> Backend Systems <span className="text-primary/50 px-2">|</span> ETL Pipelines <span className="text-primary/50 px-2">|</span> Automation <span className="text-primary/50 px-2">|</span> Document Intelligence
        </p>
      </motion.div>
    </div>
  );
};
