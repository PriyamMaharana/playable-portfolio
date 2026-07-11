'use client';

import { motion } from 'framer-motion';

export const LaptopBag = () => (
  <motion.div 
    animate={{ y: [0, 1.5, 0], rotateZ: [0, -0.5, 0] }}
    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
    className="absolute top-[15px] left-[15px] w-[80px] h-[105px] z-30"
  >
    {/* Backpack Base Structure */}
    <div className="absolute inset-0 bg-[#080c12] rounded-[15px_15px_20px_20px] border border-[#1a2333]/60 shadow-[0_15px_25px_rgba(0,0,0,0.9),_inset_-5px_-5px_15px_rgba(0,0,0,0.9)] overflow-hidden">
       
       {/* Hardshell Tech Texture */}
       <div className="absolute top-2 left-2 right-2 bottom-6 border border-white/5 rounded-[10px] bg-[#05080c] shadow-inner" style={{ backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.02) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.02) 75%, transparent 75%, transparent)' }}>
          {/* Diagonal Structural Crease */}
          <div className="absolute top-0 left-[20%] w-px h-full bg-black shadow-[1px_0_0_rgba(255,255,255,0.05)] transform rotate-12" />
          <div className="absolute top-0 right-[20%] w-px h-full bg-black shadow-[1px_0_0_rgba(255,255,255,0.05)] transform -rotate-12" />
       </div>

       {/* Bottom Pouch Section */}
       <div className="absolute bottom-0 w-full h-[25px] bg-[#030508] border-t border-black shadow-[inset_0_5px_10px_rgba(0,0,0,0.5)] flex items-center justify-center gap-4">
          <div className="w-8 h-1 bg-[#1a2333] rounded-full shadow-[0_1px_0_rgba(255,255,255,0.1)]" />
       </div>
    </div>

    {/* Shoulder Straps (Wrapping around to the front) */}
    {/* Left Strap */}
    <div className="absolute top-[5px] left-[-15px] w-[20px] h-[40px] bg-[#030508] rounded-[10px_0_0_10px] border-y border-l border-[#1a2333]/30 shadow-[0_5px_10px_rgba(0,0,0,0.8)] transform -rotate-12 z-[-1]">
       {/* Strap padding detail */}
       <div className="absolute top-2 left-1 w-2 h-6 bg-[#111824] rounded-sm" />
    </div>
    {/* Right Strap */}
    <div className="absolute top-[5px] right-[-15px] w-[20px] h-[40px] bg-[#030508] rounded-[0_10px_10px_0] border-y border-r border-[#1a2333]/30 shadow-[0_5px_10px_rgba(0,0,0,0.8)] transform rotate-12 z-[-1]">
       <div className="absolute top-2 right-1 w-2 h-6 bg-[#111824] rounded-sm" />
    </div>

    {/* Engineering Activity Indicator LED */}
    <motion.div 
      animate={{ opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" 
    />
    
    {/* Secondary Status LED */}
    <motion.div 
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 3 }}
      className="absolute top-4 right-7 w-1 h-1 rounded-full bg-secondary shadow-[0_0_5px_var(--color-secondary)]" 
    />

    {/* Carabiner / Keyring attachment */}
    <div className="absolute bottom-[20px] right-[-5px] w-[10px] h-[15px] border-2 border-[#1a2333] rounded-full transform rotate-45" />

  </motion.div>
);
