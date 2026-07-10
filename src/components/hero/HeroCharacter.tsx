'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const HeroCharacter = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 4000 + Math.random() * 2000);
    return () => clearInterval(blinkInterval);
  }, []);

  const showPopup = isHovered || isClicked;

  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => {
        setIsHovered(false);
        setIsClicked(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
      className="relative flex justify-center items-end h-[420px] w-[350px] pointer-events-none"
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
        className="absolute top-[10%] left-[70%] w-44 bg-surface/60 backdrop-blur-md border border-primary/40 rounded p-3 pointer-events-none shadow-[0_0_20px_rgba(0,229,255,0.2)] z-50"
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
        <div className="absolute top-1/2 -left-8 w-8 h-px bg-primary/40" />
      </motion.div>

      {/* Lighting & Shadows */}
      <div className={`absolute bottom-[-10px] w-[160px] h-4 blur-xl rounded-full transition-all duration-300 ${showPopup ? 'bg-primary/50 blur-2xl' : 'bg-primary/20'}`} />
      <div className={`absolute bottom-[-5px] w-[90px] h-2 blur-md rounded-full transition-all duration-300 ${showPopup ? 'bg-primary/60' : 'bg-primary/40'}`} />
      <div className="absolute bottom-[-2px] w-[60px] h-1 bg-black/60 blur-[2px] rounded-full" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[100%] h-[40vh] bg-primary/10 blur-[120px]" /> {/* Floor bounce */}

      {/* ENGINEER AVATAR SILHOUETTE (Relaxed Stance) */}
      <motion.div 
        animate={{ 
          y: [0, -3, 0], // Breathing
          rotateZ: [0, 0.5, 0] // Subtle weight shift
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-[160px] h-[330px] flex flex-col items-center origin-bottom"
      >
        {/* White overhead highlight */}
        <div className="absolute -top-4 w-32 h-10 bg-white/5 blur-xl rounded-full pointer-events-none" />

        {/* Head (Slightly tilted) */}
        <motion.div
                className={`w-16 h-20 bg-surface border rounded-t-[40px] rounded-b-[20px] relative z-20 overflow-hidden cursor-crosshair pointer-events-auto transition-all duration-300 ${
                showPopup ? 'border-primary/50 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.8),0_0_20px_rgba(0,229,255,0.4)]' : 'border-primary/20 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.8)]'
              }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => setIsClicked(!isClicked)}
                animate={{ rotateZ: [-2, 1, -2] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                 <div className="absolute top-0 right-0 w-8 h-8 bg-primary/20 blur-[10px]" /> {/* Blue rim light on head */}
                 {isBlinking && <div className="absolute inset-0 bg-black opacity-70" />}
               </motion.div>
        
        {/* Torso (Dark Tech Hoodie & Jacket) */}
        <div className="w-28 h-36 bg-gradient-to-b from-surface to-surface/80 border-x border-t border-primary/20 rounded-t-[30px] rounded-b-[10px] -mt-2 relative z-10 flex justify-center shadow-[inset_0_-20px_30px_rgba(0,0,0,0.8)]">
           
           {/* Left Arm (Relaxed) */}
           <motion.div 
             animate={{ rotateZ: [8, 10, 8] }}
             transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
             className="absolute top-3 -left-6 w-7 h-[110px] bg-surface border border-primary/10 rounded-full shadow-[inset_0_-10px_20px_rgba(0,0,0,0.9)] flex items-end pb-1 justify-center origin-top -z-10"
           >
             {/* Smart Watch */}
             <div className="w-[26px] h-[10px] bg-card border border-primary/30 rounded-[2px] mb-2 relative overflow-hidden flex items-center justify-center">
                <div className="w-4 h-1 bg-primary/50" />
                <div className="absolute inset-0 bg-primary/40 animate-pulse" />
             </div>
             {/* Fabric folds */}
             <div className="absolute top-1/3 left-1 w-4 h-1 border-t border-primary/10 rounded-full rotate-12" />
           </motion.div>

           {/* Right Arm (Slightly bent) */}
           <motion.div 
             animate={{ rotateZ: [-12, -14, -12] }}
             transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
             className="absolute top-2 -right-5 w-7 h-[115px] bg-surface border border-primary/10 rounded-full shadow-[inset_0_-10px_20px_rgba(0,0,0,0.9)] origin-top -z-10"
           >
             <div className="absolute top-0 right-0 w-3 h-full bg-primary/30 blur-[6px] rounded-r-full" />
             <div className="absolute top-1/2 right-1 w-4 h-1 border-t border-primary/10 rounded-full -rotate-12" />
           </motion.div>

           {/* Tech Jacket Seams & Zipper */}
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface/20 via-transparent to-black/40 mix-blend-multiply" />
           <div className="absolute top-[40%] left-2 right-2 h-px bg-black/40" />
           <div className="absolute top-[60%] left-4 right-4 h-px bg-black/30" />
           <div className="absolute top-0 bottom-0 left-1/2 w-[1.5px] bg-black/50" /> {/* Main zipper */}
           <div className="absolute top-0 left-[40%] w-[1px] h-12 bg-black/60 rotate-2" /> {/* Left hoodie string */}
           <div className="absolute top-0 right-[40%] w-[1px] h-10 bg-black/60 -rotate-2" /> {/* Right hoodie string */}

           {/* Hood outline / seam on back */}
           <div className="w-[70px] h-[45px] bg-card border border-primary/10 rounded-b-[30px] absolute -top-2 opacity-60 shadow-[0_8px_15px_rgba(0,0,0,0.7)]" />
           
           {/* Laptop Bag (Detailed Back View) */}
           <motion.div 
             animate={{ y: [0, 1, 0], rotateZ: [0, -0.5, 0] }}
             transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
             className="absolute top-6 w-[85px] h-[100px] bg-[#0a0f18] border border-border-main/80 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.9)] flex flex-col items-center z-10"
           >
              <div className="absolute -top-1 w-10 h-1.5 bg-[#1a2333] rounded-t-sm" /> {/* Handle */}
              <div className="absolute top-3 w-10 h-1 bg-primary/20 rounded-full shadow-[0_0_5px_rgba(0,229,255,0.3)]" />
              
              {/* Backpack Zippers & Straps */}
              <div className="w-full h-full relative">
                <div className="absolute top-0 bottom-0 left-3 w-px bg-black/80" />
                <div className="absolute top-0 bottom-0 right-3 w-px bg-black/80" />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 border border-border-main/30 rounded-sm bg-[#121926]" />
              </div>

              {/* ID Badge clipped to backpack side */}
              <div className="absolute top-6 -right-2 w-3.5 h-6 bg-card border border-primary/50 rounded-[2px] shadow-[0_0_10px_rgba(0,229,255,0.4)] rotate-[15deg] flex flex-col items-center pt-[2px] z-20">
                <div className="w-2 h-2 bg-primary/50 rounded-[1px] mb-[3px]" />
                <div className="w-2.5 h-[1.5px] bg-primary/40 mb-[2px]" />
                <div className="w-1.5 h-[1.5px] bg-primary/40" />
              </div>
           </motion.div>

           {/* Blue rim light on right shoulder */}
           <div className="absolute top-0 right-0 w-5 h-[80%] bg-primary/20 blur-[10px] rounded-tr-[35px]" />
           <div className="absolute top-0 left-0 w-3 h-[40%] bg-white/5 blur-[5px] rounded-tl-[35px]" /> {/* Left fill light */}
        </div>
        
        {/* Legs (Cargo Pants with weight shift) */}
        <div className="flex gap-1.5 -mt-3 relative z-0 ml-1">
          {/* Left Leg (Straight, bearing weight) */}
          <div className="w-12 h-[150px] bg-surface border border-primary/10 rounded-b-lg relative shadow-[inset_0_-10px_30px_rgba(0,0,0,0.9)] overflow-hidden">
            <div className="absolute top-1/4 left-0 w-full h-px bg-black/30" /> {/* Cargo seam */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-black/30" />
            <div className="absolute top-1/2 left-1 w-2 h-8 border-l border-primary/5 rounded-l-md" /> {/* Pocket outline */}
          </div>
          {/* Right Leg (Slightly relaxed/bent) */}
          <div className="w-[46px] h-[148px] bg-surface border border-primary/10 rounded-b-lg relative shadow-[inset_0_-10px_30px_rgba(0,0,0,0.9)] overflow-hidden mt-[2px] rotate-1 origin-top">
            {/* Right leg rim light */}
            <div className="absolute top-0 right-0 w-3 h-full bg-primary/10 blur-[6px]" />
            <div className="absolute top-1/4 left-0 w-full h-px bg-black/30" />
            <div className="absolute top-1/2 left-0 w-full h-px bg-black/30" />
          </div>
        </div>

        {/* Feet (White Sneakers detailed) */}
        <div className="flex gap-4 -mt-2 relative z-0 ml-1">
          {/* Left Foot */}
          <div className="w-[50px] h-[26px] bg-muted/80 rounded-t-xl rounded-b-sm border-b-2 border-black shadow-[inset_0_-4px_8px_rgba(0,0,0,0.7)] relative overflow-hidden">
             <div className="absolute top-2 left-2 w-6 h-px bg-white/20" /> {/* Laces hint */}
             <div className="absolute bottom-0 w-full h-1.5 bg-[#0a0f18]" /> {/* Sole */}
          </div>
          {/* Right Foot (Slightly angled) */}
          <div className="w-[48px] h-[26px] bg-muted/80 rounded-t-xl rounded-b-sm border-b-2 border-black shadow-[inset_0_-4px_8px_rgba(0,0,0,0.7)] relative overflow-hidden rotate-2 origin-left">
             <div className="absolute top-2 left-2 w-6 h-px bg-white/20" />
             <div className="absolute bottom-0 w-full h-1.5 bg-[#0a0f18]" />
             <div className="absolute right-0 top-0 w-2 h-full bg-primary/20 blur-[3px]" /> {/* Rim light on shoe */}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
