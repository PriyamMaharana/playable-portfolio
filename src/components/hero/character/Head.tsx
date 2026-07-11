'use client';

import { motion } from 'framer-motion';
import { Dispatch, SetStateAction } from 'react';

interface HeadProps {
  showPopup: boolean;
  isBlinking: boolean;
  setIsHovered: Dispatch<SetStateAction<boolean>>;
  setIsClicked: Dispatch<SetStateAction<boolean>>;
  isClicked: boolean;
}

export const Head = ({ showPopup, isBlinking, setIsHovered, setIsClicked, isClicked }: HeadProps) => {
  return (
    <div className="relative z-30 perspective-500">

      {/* Head Turning Animation Wrapper */}
      <motion.div
        animate={{
          rotateY: showPopup ? -20 : [0, 10, 0, -8, 0], // Tracks UI popup on hover
          rotateX: showPopup ? 5 : [0, -2, 0, 2, 0], // Looks slightly up at UI
          rotateZ: showPopup ? 5 : [0, 1, 0, -1, 0],
        }}
        transition={{
          duration: showPopup ? 0.4 : 12,
          repeat: showPopup ? 0 : Infinity,
          ease: "easeInOut"
        }}
        className="relative w-[70px] h-[85px] transform-style-3d cursor-pointer"
      >

        {/* Main Helmet Base (Matte Black / Graphite) */}
        <div className="absolute inset-0 bg-[#13151c] rounded-[30px] rounded-b-[20px] shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.9),inset_5px_5px_15px_rgba(255,255,255,0.05)] overflow-hidden z-10 border-[2px] border-[#222]">
          
          {/* Carbon Fiber Texture Overlay */}
          <div className="absolute inset-0 opacity-20 mix-blend-multiply" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 4px), repeating-linear-gradient(-45deg, #000 0, #000 2px, transparent 2px, transparent 4px)' }} />

          {/* Helmet Ridge / Crown detailing */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[30px] h-[20px] bg-[#0c0e12] rounded-b-lg border-b border-x border-[#333] shadow-[0_5px_10px_rgba(0,0,0,0.5)]" />

          {/* AI Engineering Visor (Wide Cyan Glow) */}
          <div className="absolute top-[30%] left-[-5%] right-[-5%] h-[35px] bg-[#020203] border-y-[3px] border-[#0a0c10] shadow-[0_10px_20px_rgba(0,0,0,0.9),inset_0_0_15px_rgba(0,229,255,0.2)] flex items-center justify-center px-4 overflow-hidden transform -rotate-[2deg]">
            
            {/* Visor Core Light */}
            <motion.div 
              animate={{ 
                opacity: isBlinking ? 0.3 : 0.9,
                scaleY: isBlinking ? 0.1 : 1 
              }}
              transition={{ duration: 0.1 }}
              className="w-full h-[6px] bg-[#00e5ff] rounded-full shadow-[0_0_20px_#00e5ff,_0_0_40px_rgba(0,229,255,0.4)]"
            />
            
            {/* Holographic grid lines inside visor */}
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(90deg, transparent 0, transparent 4px, #00e5ff 4px, #00e5ff 5px)', backgroundSize: '5px 100%' }} />
          </div>

          {/* Lower Jaw / Respirator Area */}
          <div className="absolute bottom-[5px] left-1/2 -translate-x-1/2 w-[40px] h-[25px] bg-[#0c0e12] border-t border-[#333] rounded-[10px] flex justify-center items-end pb-1 shadow-[inset_0_5px_10px_#000]">
             {/* Breathing Vents */}
             <div className="flex gap-1 opacity-50">
                <div className="w-[3px] h-[8px] bg-[#000] rounded-sm" />
                <div className="w-[3px] h-[10px] bg-[#000] rounded-sm" />
                <div className="w-[3px] h-[8px] bg-[#000] rounded-sm" />
             </div>
          </div>

          {/* Earpiece / Neural Link (Right side of helmet) */}
          <div className="absolute top-[45%] right-[-2px] w-[8px] h-[20px] bg-[#0a0c10] rounded-l-sm border border-[#444] shadow-[0_5px_10px_rgba(0,0,0,0.9)]">
            <div className="absolute top-[4px] left-[2px] w-[4px] h-[4px] bg-[#ffb800] rounded-full shadow-[0_0_10px_#ffb800]" />
          </div>

          {/* Chin / Neck Shadow */}
          <div className="absolute bottom-0 left-0 w-full h-[10px] bg-[#000] opacity-80 blur-[3px]" />
        </div>

      </motion.div>
    </div>
  );
};
