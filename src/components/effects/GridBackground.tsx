'use client';

import { motion } from 'framer-motion';
import { Ceiling } from './environment/Ceiling';
import { Floor } from './environment/Floor';
import { ServerRacks } from './environment/ServerRacks';

export const GridBackground = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#0a1220]" style={{ perspective: 1200 }}>
      
      {/* 
        CINEMATIC CAMERA RIG (V10.0 Stability)
        Strictly 1px vertical sway over 15 seconds. No horizontal sway.
        Hardware accelerated and totally rigid.
      */}
      <motion.div 
        animate={{ 
          y: [0, -1, 0, 1, 0]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 will-change-transform backface-hidden"
        style={{ transformStyle: 'preserve-3d', transform: 'translate3d(0,0,0)' }}
      >
        
        {/* Layer: Primary Corridor Architecture */}
        <ServerRacks />
        <Floor />
        <Ceiling />

        {/* Ambient Bounce Light (V10.0) - Guarantees shadows never drop to pitch black */}
        <div className="absolute inset-0 z-10 bg-[#00e5ff] opacity-[0.05] mix-blend-screen pointer-events-none" />

      </motion.div>

      {/* Layer: Atmospheric Fade & Distant Haze (V10.0)
          Crisp, depth-revealing haze instead of dark muddy fog.
      */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#0a1220_80%)]" />
         
         {/* Low floor mist / Volumetric blue light - revealing architecture */}
         <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[1200px] h-[400px] bg-[#00e5ff] opacity-[0.03] blur-[80px] rounded-[100%] mix-blend-screen" />
         
         {/* Distant core haze - 45% visibility at the end */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00e5ff] opacity-[0.05] blur-[100px] rounded-full mix-blend-screen" />
      </div>

      {/* Layer: Subtle Atmospheric Particles */}
      <div className="absolute inset-0 z-[20] pointer-events-none opacity-15 overflow-hidden mix-blend-screen">
         {[...Array(40)].map((_, i) => {
           const rand1 = ((i * 17) % 100) / 100;
           const rand2 = ((i * 31) % 100) / 100;
           const rand3 = ((i * 73) % 100) / 100;
           return (
             <div 
               key={i} 
               className="absolute bg-[#e6f4f1] rounded-full opacity-60 animate-pulse"
               style={{
                 width: `${rand1 * 2 + 1}px`,
                 height: `${rand1 * 2 + 1}px`,
                 top: `${rand2 * 100}%`,
                 left: `${rand3 * 100}%`,
                 animationDuration: `${rand1 * 3 + 2}s`,
                 animationDelay: `${rand2 * 2}s`
               }}
             />
           );
         })}
      </div>

      {/* Global Post-Processing Overlays (Physical noise/grain) */}
      <div className="absolute inset-0 pointer-events-none z-[100] mix-blend-overlay opacity-15">
        <div 
          className="absolute inset-0"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
        />
      </div>

    </div>
  );
};
