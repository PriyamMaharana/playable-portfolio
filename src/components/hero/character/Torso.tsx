'use client';

import { motion } from 'framer-motion';

export const Torso = () => {
  return (
    <div className="relative z-20 w-[130px] h-[170px] mt-[-10px]">
      <motion.div 
        animate={{ 
          rotateY: [-2, 2, -2],
          rotateX: [0, 1, 0],
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="w-full h-full relative"
      >
        {/* AAA Technical Hoodie Base */}
        <div className="absolute inset-x-2 top-0 bottom-4 bg-[#0a0c10] rounded-t-[40px] rounded-b-[10px] shadow-[inset_0_20px_40px_rgba(0,0,0,0.9),inset_-5px_0_15px_rgba(255,255,255,0.02)] overflow-hidden border border-[#1a1c23]">
           
           {/* Carbon Fiber Shoulder Accents */}
           <div className="absolute top-0 left-0 right-0 h-[40px] bg-[#111318] opacity-90 shadow-[0_5px_10px_rgba(0,0,0,0.8)]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, #222 2px, #222 4px)' }} />

           {/* Fabric Texture (Micro-noise pattern for realism) */}
           <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, #000 2px, #000 4px)' }} />

           {/* Realistic Fabric Folds & Wrinkles */}
           {/* Chest Fold */}
           <div className="absolute top-[40%] left-[15%] w-[50%] h-[15px] bg-[#000] opacity-80 rounded-full blur-[4px] transform rotate-[10deg]" />
           {/* Stomach Crease */}
           <div className="absolute top-[70%] left-[25%] w-[60%] h-[20px] bg-[#000] opacity-90 rounded-full blur-[6px] transform -rotate-[8deg]" />
           {/* Armpit wrinkles */}
           <div className="absolute top-[25%] left-[5%] w-[25px] h-[45px] bg-[#000] opacity-70 rounded-full blur-[5px] transform rotate-[25deg]" />
           
           {/* Fabric stitching & seams (Tactical layout) */}
           <div className="absolute top-[25%] left-0 w-full h-[2px] bg-[#000] opacity-80 shadow-[0_1px_1px_rgba(255,255,255,0.05)]" />
           <div className="absolute top-[45%] left-0 w-full h-[2px] bg-[#000] opacity-80 shadow-[0_1px_1px_rgba(255,255,255,0.05)]" />
           <div className="absolute top-0 bottom-0 left-[49%] w-[4px] bg-[#050608] border-x border-[#000]" />
           
           {/* Zipper pull */}
           <div className="absolute top-[35%] left-[48%] w-[6px] h-[18px] bg-[#1a1c23] border border-[#333] rounded-sm shadow-[0_2px_4px_rgba(0,0,0,0.9)]" />
        </div>

        {/* Corporate ID Badge / Access Card */}
        <div className="absolute top-[45%] left-[68%] w-[18px] h-[28px] bg-[#08090c] border border-[#333] rounded-[3px] shadow-[0_5px_10px_rgba(0,0,0,0.9)] transform rotate-[12deg] flex flex-col items-center py-1 z-30">
           <div className="w-[10px] h-[10px] bg-[#111318] border border-[#222] rounded-full overflow-hidden flex items-center justify-center">
             <div className="w-[4px] h-[4px] bg-white/20 rounded-full" />
           </div>
           <div className="w-[12px] h-[2px] bg-[#444] mt-[4px]" />
           <div className="w-[8px] h-[2px] bg-[#444] mt-[2px]" />
           <div className="absolute top-[-5px] left-1/2 -translate-x-1/2 w-[8px] h-[6px] border-[2px] border-[#333] rounded-t-full" />
        </div>

        {/* Slim Tactical Backpack */}
        <div className="absolute top-[10%] right-[-12px] w-[35px] h-[115px] bg-[#08090c] rounded-r-[12px] shadow-[inset_10px_0_20px_rgba(0,0,0,1),10px_10px_20px_rgba(0,0,0,0.9)] border-y border-r border-[#1a1c23] transform -skew-y-[4deg] z-[-1] overflow-hidden">
           {/* Backpack texture */}
           <div className="absolute inset-0 opacity-40 mix-blend-multiply" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent 0, transparent 4px, #000 4px, #000 8px)' }} />
           {/* Status indicator on backpack */}
           <div className="absolute top-[20px] right-[5px] w-[4px] h-[4px] bg-cyan-500 rounded-full shadow-[0_0_5px_#06b6d4]" />
        </div>
        
        {/* Backpack Straps */}
        <div className="absolute top-[5%] right-[8%] w-[18px] h-[145px] bg-[#050608] border border-[#111] rounded-full shadow-[3px_3px_15px_rgba(0,0,0,0.9),inset_-2px_0_5px_rgba(255,255,255,0.05)] transform rotate-[16deg] z-10" />
        <div className="absolute top-[5%] left-[8%] w-[18px] h-[145px] bg-[#050608] border border-[#111] rounded-full shadow-[-3px_3px_15px_rgba(0,0,0,0.9),inset_2px_0_5px_rgba(255,255,255,0.05)] transform -rotate-[16deg] z-10" />

        {/* Right Arm (Holding Tablet / Screen) */}
        <motion.div 
          animate={{ rotateZ: [-2, 1, -2] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[-10px] w-[32px] h-[105px] bg-[#0a0c10] border border-[#11131a] rounded-full shadow-[-5px_5px_15px_rgba(0,0,0,0.9),inset_-5px_0_10px_rgba(255,255,255,0.02)] origin-top transform rotate-[-15deg] z-30"
        >
          {/* Carbon Fiber Shoulder Guard */}
          <div className="absolute top-0 left-0 w-full h-[30px] rounded-t-full opacity-80 shadow-[0_2px_5px_#000]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, #222 2px, #222 4px)' }} />
          
          {/* Smart Watch / Wrist Computer */}
          <div className="absolute bottom-[20%] left-[-2px] w-[36px] h-[12px] bg-[#050608] border border-[#1a1c23] rounded-sm shadow-[0_2px_5px_rgba(0,0,0,0.9)] flex items-center justify-center z-20">
             <div className="w-[18px] h-[6px] bg-[#b0efff]/60 rounded-[1px] shadow-[0_0_4px_#b0efff]" />
          </div>
          
          {/* Tactical Glove (Replacing bare hand) */}
          <div className="absolute bottom-[-15px] left-[5px] w-[22px] h-[22px] bg-[#111318] border border-[#050608] rounded-md shadow-[inset_0_-5px_10px_rgba(0,0,0,0.8)] flex overflow-hidden">
             {/* Glove knuckles */}
             <div className="w-[6px] h-[10px] bg-[#1a1c23] rounded-sm m-1" />
          </div>
          
          {/* The Device (Engineering Tablet) */}
          <div className="absolute bottom-[-25px] left-[-15px] w-[40px] h-[60px] bg-[#030405] border-[2px] border-[#1a1c23] rounded-md shadow-[0_10px_20px_rgba(0,0,0,0.9)] transform -rotate-[20deg] flex flex-col p-1 z-10">
             <div className="w-full h-[5px] flex justify-between px-1 mb-1">
                <div className="w-[3px] h-[3px] bg-green-500 rounded-full" />
                <div className="w-[10px] h-[2px] bg-[#333]" />
             </div>
             <div className="w-full flex-1 bg-[#0a0c10] rounded-sm overflow-hidden flex flex-col gap-[2px] p-1 border border-[#111]">
                <div className="w-[90%] h-[2px] bg-[#444]" />
                <div className="w-[70%] h-[2px] bg-[#333]" />
                <div className="w-[85%] h-[2px] bg-[#222]" />
                <div className="mt-auto w-full h-[15px] bg-[#11131a] flex gap-1 p-[2px]">
                   <div className="flex-1 bg-[#1a1c23]" />
                   <div className="flex-1 bg-[#1a1c23]" />
                </div>
             </div>
          </div>
        </motion.div>

        {/* Left Arm (Relaxed) */}
        <motion.div 
          animate={{ rotateZ: [2, 5, 2] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[-5px] w-[32px] h-[110px] bg-[#0a0c10] border border-[#11131a] rounded-full shadow-[5px_5px_15px_rgba(0,0,0,0.9),inset_5px_0_10px_rgba(255,255,255,0.02)] origin-top transform rotate-[10deg] z-[-1]"
        >
          {/* Carbon Fiber Shoulder Guard */}
          <div className="absolute top-0 left-0 w-full h-[30px] rounded-t-full opacity-80 shadow-[0_2px_5px_#000]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, #222 2px, #222 4px)' }} />
          
          {/* Tactical Glove (Replacing bare hand) */}
          <div className="absolute bottom-[-10px] left-[5px] w-[22px] h-[22px] bg-[#111318] border border-[#050608] rounded-md shadow-[inset_0_-5px_10px_rgba(0,0,0,0.8)]" />
        </motion.div>

      </motion.div>
    </div>
  );
};
