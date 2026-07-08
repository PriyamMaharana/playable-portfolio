'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const HeroCharacter = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const showPopup = isHovered || isClicked;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
      className="relative flex justify-center items-end h-[400px] w-[300px] cursor-crosshair pointer-events-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsClicked(!isClicked)}
    >
      {/* Holographic Interface (Appears on Hover) */}
      <motion.div 
        initial={{ opacity: 0, y: 10, scale: 0.95 }}
        animate={{ 
          opacity: showPopup ? 1 : 0, 
          y: showPopup ? -8 : 10, 
          scale: showPopup ? 1 : 0.95 
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="absolute top-[20%] left-[65%] w-44 bg-surface/90 backdrop-blur-md border border-primary/40 rounded p-3 pointer-events-none shadow-[0_0_20px_rgba(0,229,255,0.2)] z-50"
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-muted font-terminal">ID:</span>
            <span className="text-[10px] text-text-main font-terminal">080726</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-muted font-terminal">NAME:</span>
            <span className="text-[10px] text-text-main font-terminal">PRIYAM MAHARANA</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-muted font-terminal">CLASS:</span>
            <span className="text-[10px] text-text-main font-terminal">SOFTWARE ENGINEER</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-muted font-terminal">STATUS:</span>
            <span className="text-[10px] text-success font-terminal">AVAILABLE</span>
          </div>
        </div>
        {/* Connection line to character */}
        <div className="absolute top-1/2 -left-6 w-6 h-px bg-primary/40" />
      </motion.div>

      {/* Floor reflection (below character) */}
      <div className={`absolute bottom-[-10px] w-[150px] h-4 blur-xl rounded-full transition-all duration-300 ${showPopup ? 'bg-primary/40 blur-2xl' : 'bg-primary/20'}`} />
      <div className={`absolute bottom-[-5px] w-[80px] h-2 blur-md rounded-full transition-all duration-300 ${showPopup ? 'bg-primary/60' : 'bg-primary/40'}`} />
      <div className="absolute bottom-[-2px] w-[60px] h-1 bg-black/50 blur-[2px] rounded-full" />

      {/* ENGINEER AVATAR SILHOUETTE (Facing away) */}
      <motion.div 
        animate={{ y: [0, -4, 0] }} // Very subtle breathing animation
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-[140px] h-[320px] flex flex-col items-center origin-bottom"
      >
        {/* Head (Back) */}
        <div className="w-16 h-20 bg-surface border border-primary/20 rounded-t-[40px] rounded-b-[20px] shadow-[inset_0_-10px_20px_rgba(0,0,0,0.8)] relative z-20 overflow-hidden">
           <div className="absolute top-0 right-0 w-8 h-8 bg-primary/10 blur-[10px]" /> {/* Blue rim light on head */}
        </div>
        
        {/* Torso (Back of Dark Hoodie) */}
        <div className="w-28 h-36 bg-surface border-x border-t border-primary/20 rounded-t-[30px] rounded-b-[10px] -mt-2 relative z-10 flex justify-center shadow-[inset_0_-20px_30px_rgba(0,0,0,0.8)]">
           {/* Hood outline / seam on back */}
           <div className="w-16 h-12 bg-card border border-primary/10 rounded-b-full absolute -top-2 opacity-50" />
           {/* Laptop Bag (Back view) */}
           <div className="absolute top-4 w-20 h-24 bg-card border border-border-main rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary/20 rounded-full" />
           </div>
           {/* Blue rim light on right shoulder */}
           <div className="absolute top-0 right-0 w-4 h-full bg-primary/10 blur-[8px]" />
        </div>
        
        {/* Legs (Back of Cargo Pants) */}
        <div className="flex gap-2 -mt-4 relative z-0">
          <div className="w-11 h-40 bg-surface border border-primary/10 rounded-b-md relative shadow-[inset_0_-10px_20px_rgba(0,0,0,0.8)]">
            {/* Right leg rim light */}
            <div className="absolute top-0 right-0 w-2 h-full bg-primary/5 blur-[5px]" />
          </div>
          <div className="w-11 h-40 bg-surface border border-primary/10 rounded-b-md relative shadow-[inset_0_-10px_20px_rgba(0,0,0,0.8)]" />
        </div>

        {/* Feet (Back of White Sneakers) */}
        <div className="flex gap-4 -mt-2 relative z-0">
          <div className="w-12 h-6 bg-muted/80 rounded-t-xl rounded-b-sm border-b border-black shadow-[inset_0_-2px_5px_rgba(0,0,0,0.5)]" />
          <div className="w-12 h-6 bg-muted/80 rounded-t-xl rounded-b-sm border-b border-black shadow-[inset_0_-2px_5px_rgba(0,0,0,0.5)]" />
        </div>
      </motion.div>
    </motion.div>
  );
};
