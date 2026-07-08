'use client';

import { motion } from 'framer-motion';

export const GridBackground = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-background perspective-1000">
      
      {/* Layer 1 — Facility Architecture (Corridor depth) */}
      <div className="absolute inset-0 flex justify-center">
        {/* Distant Wall */}
        <div className="absolute top-[30%] w-full max-w-4xl h-[40%] bg-surface/20 border-x border-border-main/50 blur-[2px]" />
        {/* Left Wall Perspective */}
        <div className="absolute left-0 top-0 w-1/4 h-full bg-gradient-to-r from-background via-surface/30 to-transparent border-r border-border-main/30" />
        {/* Right Wall Perspective */}
        <div className="absolute right-0 top-0 w-1/4 h-full bg-gradient-to-l from-background via-surface/30 to-transparent border-l border-border-main/30" />
      </div>

      {/* Layer 3 — Ceiling */}
      <div className="absolute top-0 left-0 right-0 h-[30vh] bg-gradient-to-b from-surface to-transparent opacity-80 border-b border-primary/10 flex justify-around">
        {/* Beams */}
        {[...Array(8)].map((_, i) => (
          <div key={`beam-${i}`} className="h-full w-4 bg-background border-x border-border-main shadow-[0_10px_30px_rgba(0,0,0,0.8)] relative">
            <div className="absolute bottom-0 w-full h-1 bg-primary/40 shadow-[0_0_15px_rgba(0,229,255,1)]" />
          </div>
        ))}
      </div>

      {/* Layer 2 — Floor */}
      <div 
        className="absolute bottom-0 left-[-50%] right-[-50%] h-[60vh] opacity-20 border-t border-primary/30"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--color-primary) 1px, transparent 1px),
            linear-gradient(to bottom, var(--color-primary) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          transform: 'perspective(1000px) rotateX(75deg) translateY(100px)',
          transformOrigin: 'top center',
          boxShadow: 'inset 0 100px 100px -50px var(--color-background)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* World Navigation (Doors) */}
      <div className="absolute top-[40%] left-0 right-0 flex justify-between px-12 md:px-32 opacity-40">
        <div className="flex flex-col items-center gap-2 transform perspective-500 rotateY(20deg)">
          <div className="w-24 h-40 border border-primary/40 bg-surface/50 rounded-t-lg relative overflow-hidden">
             <div className="absolute top-0 w-full h-1 bg-success shadow-[0_0_10px_rgba(34,197,94,1)]" />
             <div className="absolute inset-x-0 top-1/2 h-px bg-primary/20" />
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-2 transform perspective-500 rotateY(-20deg)">
          <div className="w-24 h-40 border border-danger/40 bg-surface/50 rounded-t-lg relative overflow-hidden">
             <div className="absolute top-0 w-full h-1 bg-danger shadow-[0_0_10px_rgba(239,68,68,1)]" />
             <div className="absolute inset-x-0 top-1/2 h-px bg-danger/20" />
          </div>
        </div>
      </div>

      {/* Layer 4 — Server Infrastructure */}
      <div className="absolute inset-x-0 bottom-[10vh] h-[50vh] flex justify-between px-4 lg:px-20 opacity-30 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div key={`rack-${i}`} className="w-16 md:w-32 h-full border border-primary/20 bg-card/50 flex flex-col gap-2 p-2 relative shadow-2xl">
            <div className="w-full h-4 bg-primary/10 border-b border-primary/30" />
            {[...Array(6)].map((_, j) => {
              const isSuccess = (i * 7 + j * 11) % 3 === 0;
              const duration = ((i + j) % 5) * 0.3 + 0.5;
              const delay = ((i * j) % 7) * 0.2;
              
              return (
                <div key={`led-${j}`} className="flex gap-2">
                  <motion.div 
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration, repeat: Infinity, delay }}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: isSuccess ? 'var(--color-success)' : 'var(--color-primary)' }}
                  />
                </div>
              );
            })}
            {/* Fiber Optic lines */}
            <div className="absolute right-0 top-10 bottom-0 w-0.5 bg-gradient-to-b from-primary to-transparent opacity-50" />
          </div>
        ))}
      </div>

      {/* Clean, realistic environment without floating UI overlays */}

      {/* Layer 5 — Ambient Fog */}
      <motion.div
        animate={{ x: [0, -50, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 w-[150%] h-[30vh] bg-gradient-to-t from-primary/10 to-transparent blur-3xl opacity-60"
      />
      
      {/* Dynamic Lighting Glows */}
      <div className="absolute top-[20%] left-[50%] translate-x-[-50%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-[150px]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-primary/10 blur-[100px]" />
    </div>
  );
};
