'use client';

import { motion } from 'framer-motion';

export const Legs = () => {
  return (
    <div className="relative z-10 w-[120px] h-[150px] mt-[-15px]">
      
      {/* Tactical Harness / Belt Area */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[35px] bg-[#0c0e12] rounded-[10px] shadow-[inset_0_5px_10px_rgba(0,0,0,0.9)] z-10">
         {/* Utility Belt Base */}
         <div className="absolute top-[5px] left-[-2px] right-[-2px] h-[12px] bg-[#050608] border-y border-[#1a1c23] shadow-[0_2px_5px_rgba(0,0,0,0.8)]" />
         
         {/* Heavy Tactical Buckle */}
         <div className="absolute top-[3px] left-1/2 -translate-x-1/2 w-[22px] h-[16px] bg-[#11131a] rounded-[2px] shadow-[0_2px_5px_rgba(0,0,0,0.9)] border border-[#333] flex items-center justify-center">
            <div className="w-[12px] h-[2px] bg-[#333]" />
         </div>
         
         {/* Side Pouches */}
         <div className="absolute top-[5px] left-[5px] w-[15px] h-[18px] bg-[#0a0c10] border border-[#1a1c23] rounded-sm shadow-[0_2px_4px_#000]" />
         <div className="absolute top-[5px] right-[5px] w-[20px] h-[15px] bg-[#0a0c10] border border-[#1a1c23] rounded-sm shadow-[0_2px_4px_#000]" />
      </div>

      <motion.div 
        animate={{ 
          y: [0, 1.5, 0], // Subtle settling
        }}
        transition={{ 
          duration: 3.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-[10px] inset-x-0 bottom-0 flex justify-between px-3"
      >
        
        {/* Right Leg (Tactical Pants) */}
        <div className="relative w-[40px] h-full">
          <div className="absolute top-0 w-full h-[120px] bg-[#0a0c10] border-l border-[#1a1c23] rounded-[20px] shadow-[inset_10px_0_15px_rgba(0,0,0,0.9),-5px_0_10px_rgba(255,255,255,0.02)] overflow-hidden">
             
             {/* Tech Fabric Texture */}
             <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, #000 2px, #000 4px)' }} />

             {/* Dynamic Fabric Folds */}
             <div className="absolute top-[35%] left-[10%] w-[70%] h-[2px] bg-[#000] opacity-80 transform -rotate-[15deg] shadow-[0_1px_2px_rgba(255,255,255,0.02)]" />
             <div className="absolute top-[75%] left-[5%] w-[50%] h-[2px] bg-[#000] opacity-70 transform rotate-[10deg]" />
             
             {/* Carbon Fiber Knee Pad */}
             <div className="absolute top-[55%] left-1/2 -translate-x-1/2 w-[24px] h-[30px] bg-[#11131a] rounded-[5px] border border-[#222] shadow-[0_5px_10px_rgba(0,0,0,0.9)] overflow-hidden">
                <div className="absolute inset-0 opacity-80 mix-blend-screen" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, #333 2px, #333 4px)' }} />
             </div>

             {/* Hard Shell Cargo Pocket */}
             <div className="absolute top-[35%] right-[-6px] w-[22px] h-[35px] bg-[#08090c] border border-[#1a1c23] rounded-l-[4px] shadow-[inset_2px_0_5px_rgba(255,255,255,0.05),-5px_5px_10px_rgba(0,0,0,0.8)] flex flex-col items-center py-2">
                <div className="w-[12px] h-[2px] bg-[#333]" />
             </div>
          </div>
          
          {/* Right Sneaker (Cyberpunk Techwear style) */}
          <div className="absolute bottom-0 right-[-5px] w-[50px] h-[35px] bg-[#11131a] border-t border-[#333] rounded-[15px] rounded-br-[5px] rounded-tl-[20px] shadow-[0_10px_20px_rgba(0,0,0,0.9),inset_-5px_-5px_10px_rgba(0,0,0,0.6)] overflow-hidden">
             {/* Aggressive Sole */}
             <div className="absolute bottom-0 w-full h-[12px] bg-[#050608] border-t border-[#1a1c23] flex justify-evenly">
                <div className="w-[10px] h-full bg-[#111] transform -skew-x-[20deg]" />
                <div className="w-[10px] h-full bg-[#111] transform -skew-x-[20deg]" />
             </div>
             
             {/* High-tech Strap (Replacing laces) */}
             <div className="absolute top-0 right-[10px] w-[22px] h-[15px] bg-[#1a1c23] rounded-bl-[10px] border-b border-l border-[#333] flex items-center justify-center">
                <div className="w-[12px] h-[4px] bg-[#0a0c10] border border-[#444] rounded-[1px]" />
             </div>

             {/* Small Cyan Accent LED */}
             <div className="absolute bottom-[15px] left-[5px] w-[6px] h-[2px] bg-cyan-500/80 shadow-[0_0_5px_#06b6d4]" />
             
             {/* Dirt/Wear */}
             <div className="absolute bottom-[12px] left-0 w-[20px] h-[10px] bg-[#000] opacity-50 blur-[2px]" />
          </div>
        </div>

        {/* Left Leg (Tactical Pants) */}
        <div className="relative w-[40px] h-full transform scale-x-[-1]">
          <div className="absolute top-0 w-full h-[120px] bg-[#0a0c10] border-l border-[#1a1c23] rounded-[20px] shadow-[inset_10px_0_15px_rgba(0,0,0,0.9),-5px_0_10px_rgba(255,255,255,0.02)] overflow-hidden">
             
             {/* Tech Fabric Texture */}
             <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, #000 2px, #000 4px)' }} />

             {/* Dynamic Fabric Folds */}
             <div className="absolute top-[40%] left-[15%] w-[70%] h-[2px] bg-[#000] opacity-80 transform -rotate-[20deg] shadow-[0_1px_2px_rgba(255,255,255,0.02)]" />
             <div className="absolute top-[80%] left-[10%] w-[50%] h-[2px] bg-[#000] opacity-70 transform rotate-[15deg]" />
             
             {/* Carbon Fiber Knee Pad */}
             <div className="absolute top-[58%] left-1/2 -translate-x-1/2 w-[24px] h-[30px] bg-[#11131a] rounded-[5px] border border-[#222] shadow-[0_5px_10px_rgba(0,0,0,0.9)] overflow-hidden">
                <div className="absolute inset-0 opacity-80 mix-blend-screen" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, #333 2px, #333 4px)' }} />
             </div>

             {/* Hard Shell Cargo Pocket */}
             <div className="absolute top-[40%] right-[-6px] w-[22px] h-[35px] bg-[#08090c] border border-[#1a1c23] rounded-l-[4px] shadow-[inset_2px_0_5px_rgba(255,255,255,0.05),-5px_5px_10px_rgba(0,0,0,0.8)] flex flex-col items-center py-2">
                <div className="w-[12px] h-[2px] bg-[#333]" />
             </div>
          </div>
          
          {/* Left Sneaker (Cyberpunk Techwear style) */}
          <div className="absolute bottom-0 right-[-5px] w-[50px] h-[35px] bg-[#11131a] border-t border-[#333] rounded-[15px] rounded-br-[5px] rounded-tl-[20px] shadow-[0_10px_20px_rgba(0,0,0,0.9),inset_-5px_-5px_10px_rgba(0,0,0,0.6)] overflow-hidden">
             {/* Aggressive Sole */}
             <div className="absolute bottom-0 w-full h-[12px] bg-[#050608] border-t border-[#1a1c23] flex justify-evenly">
                <div className="w-[10px] h-full bg-[#111] transform -skew-x-[20deg]" />
                <div className="w-[10px] h-full bg-[#111] transform -skew-x-[20deg]" />
             </div>
             
             {/* High-tech Strap */}
             <div className="absolute top-0 right-[10px] w-[22px] h-[15px] bg-[#1a1c23] rounded-bl-[10px] border-b border-l border-[#333] flex items-center justify-center">
                <div className="w-[12px] h-[4px] bg-[#0a0c10] border border-[#444] rounded-[1px]" />
             </div>

             {/* Small Cyan Accent LED */}
             <div className="absolute bottom-[15px] left-[5px] w-[6px] h-[2px] bg-cyan-500/80 shadow-[0_0_5px_#06b6d4]" />
             
             {/* Dirt/Wear */}
             <div className="absolute bottom-[12px] left-0 w-[20px] h-[10px] bg-[#000] opacity-50 blur-[2px]" />
          </div>
        </div>

      </motion.div>
    </div>
  );
};
