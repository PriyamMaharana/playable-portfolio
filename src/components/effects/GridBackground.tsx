'use client';

import { motion } from 'framer-motion';

export const GridBackground = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-background perspective-1000">
      
      {/* ---------------------------------------------------------------------------------- */}
      {/* DEEP BACKGROUND OPERATIONS CENTER */}
      {/* ---------------------------------------------------------------------------------- */}
      <div className="absolute inset-0 pointer-events-none z-[-2]">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/10 via-transparent to-primary/5 opacity-30" />
        {/* Silhouette of distant server racks (placeholder gradient to simulate depth since we don't have SVG) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_10%,rgba(0,229,255,0.05)_11%,transparent_12%,transparent_40%,rgba(0,229,255,0.05)_41%,transparent_42%)] opacity-20 bg-[length:100px_100%]" />
      </div>

      {/* ---------------------------------------------------------------------------------- */}
      {/* BACKGROUND (Furthest point in corridor) */}
      {/* ---------------------------------------------------------------------------------- */}
      <div className="absolute inset-0 flex justify-center opacity-80 z-0">
        <div className="absolute top-[20%] w-full max-w-5xl h-[60%] bg-gradient-to-b from-surface/40 to-background border-x border-primary/10 blur-[2px]">
          <div className="w-full h-full flex justify-around opacity-20">
            {[...Array(6)].map((_, i) => (
              <div key={`bg-wall-panel-${i}`} className="w-px h-full bg-primary/30" />
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-background/90 to-background" />
      </div>

      {/* ---------------------------------------------------------------------------------- */}
      {/* LAYER 1: WALLS & CORRIDOR SEPARATORS */}
      {/* ---------------------------------------------------------------------------------- */}
      {/* Midground Corridor Dividers (Steel Beams) */}
      <div className="absolute inset-0 flex justify-between px-10 md:px-32 opacity-40 z-10 pointer-events-none">
        <div className="w-12 h-full bg-surface border-x border-black shadow-[20px_0_50px_rgba(0,0,0,0.9)] relative flex items-center">
           <div className="absolute top-[40%] right-0 w-4 h-16 bg-primary/20 border-l border-primary/50" /> {/* Control box */}
           <div className="absolute top-1/2 w-full h-px bg-primary/30 shadow-[0_0_10px_rgba(0,229,255,1)]" />
        </div>
        <div className="w-12 h-full bg-surface border-x border-black shadow-[-20px_0_50px_rgba(0,0,0,0.9)] relative flex items-center">
           <div className="absolute top-[60%] left-0 w-4 h-12 bg-primary/20 border-r border-primary/50" />
           <div className="absolute top-1/2 w-full h-px bg-primary/30 shadow-[0_0_10px_rgba(0,229,255,1)]" />
           
           {/* Engineering Tool Locker Silhouette */}
           <div className="absolute bottom-[20%] left-12 w-24 h-48 bg-[#080d14] border-l border-t border-black/80 shadow-[inset_10px_10px_20px_rgba(0,0,0,0.9)] flex flex-col items-center justify-end pb-4 z-[-1]">
              <div className="w-[80%] h-1 bg-warning/20 mb-2" />
              <div className="w-[80%] h-1 bg-warning/20 mb-2" />
              <div className="text-[6px] text-muted font-terminal">MAINTENANCE</div>
           </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------------------------- */}
      {/* GLASS MAINTENANCE ROOMS */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[30%] left-[10%] w-[30%] h-[40%] bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg" />
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[40%] bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg" />
      </div>
      {/* ---------------------------------------------------------------------------------- */}
      {/* LAYER 2: FLOOR & CABLE CHANNELS */}
      {/* ---------------------------------------------------------------------------------- */}
      <div className="absolute bottom-0 left-[-50%] right-[-50%] h-[50vh] opacity-60 z-20">
        <div 
          className="absolute inset-0 bg-surface border-t border-primary/20"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0,0,0,0.5) 4px, transparent 4px),
              linear-gradient(to bottom, rgba(0,0,0,0.5) 4px, transparent 4px),
              linear-gradient(to right, var(--color-border-main) 1px, transparent 1px),
              linear-gradient(to bottom, var(--color-border-main) 1px, transparent 1px)
            `,
            backgroundSize: '240px 240px, 240px 240px, 60px 60px, 60px 60px',
            transform: 'perspective(1000px) rotateX(75deg) translateY(50px)',
            transformOrigin: 'top center',
          }}
        >
          {/* Cable Channels (Thick recessed lines in floor) */}
          <div className="absolute top-0 left-[25%] w-4 h-full bg-background border-x border-primary/30 shadow-[inset_0_0_10px_rgba(0,0,0,1)]" />
          <div className="absolute top-0 right-[25%] w-4 h-full bg-background border-x border-primary/30 shadow-[inset_0_0_10px_rgba(0,0,0,1)]" />
          
          {/* Blue LED Strips bordering cable channels */}
          <div className="absolute top-0 left-[25%] -ml-1 w-[2px] h-full bg-primary shadow-[0_0_15px_rgba(0,229,255,0.8)]" />
          <div className="absolute top-0 right-[25%] -mr-1 w-[2px] h-full bg-primary shadow-[0_0_15px_rgba(0,229,255,0.8)]" />
          
          {/* Floor Hazard Tape */}
          <div className="absolute top-0 left-[23%] w-2 h-full opacity-40 mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(45deg, var(--color-warning) 0px, var(--color-warning) 10px, black 10px, black 20px)' }} />
          <div className="absolute top-0 right-[23%] w-2 h-full opacity-40 mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(-45deg, var(--color-warning) 0px, var(--color-warning) 10px, black 10px, black 20px)' }} />
          
          {/* Floor Reflection Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-surface/80 mix-blend-multiply" />
        </div>
      </div>

      {/* ---------------------------------------------------------------------------------- */}
      {/* LAYER 3: CEILING, DUCTS & PIPES */}
      {/* ---------------------------------------------------------------------------------- */}
      <div className="absolute top-0 left-0 right-0 h-[35vh] opacity-70 z-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-surface to-transparent border-b border-border-main/30 flex flex-col">
          {/* Main cooling duct */}
          <div className="w-full h-8 bg-card border-b border-black shadow-[0_20px_30px_rgba(0,0,0,0.9)] flex items-end px-20">
            <div className="w-full h-1 bg-black/50" />
          </div>
          {/* Utility Pipes */}
          <div className="w-full h-2 mt-4 bg-primary/20 border-y border-primary/40 shadow-[0_5px_10px_rgba(0,229,255,0.2)]" />
          <div className="w-full h-1 mt-2 bg-muted/20 border-y border-muted/40 shadow-[0_5px_10px_rgba(0,0,0,0.5)]" />
          
          {/* Transverse Steel Beams */}
          <div className="absolute inset-0 flex justify-around">
            {[...Array(12)].map((_, i) => (
              <div key={`beam-${i}`} className="h-full w-6 bg-card border-x border-black/50 shadow-[0_15px_30px_rgba(0,0,0,0.9)] relative flex justify-center">
                {/* White Soft Lights on Beams */}
                <div className="absolute bottom-0 w-full h-1.5 bg-white/40 shadow-[0_0_20px_rgba(255,255,255,0.6)]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------------------------- */}
      {/* LAYER 4: SERVER INFRASTRUCTURE & EQUIPMENT */}
      {/* ---------------------------------------------------------------------------------- */}
      <div className="absolute inset-x-0 bottom-[15vh] h-[45vh] flex justify-between px-2 md:px-12 opacity-80 z-30 pointer-events-none">
        
        {/* Left Side (UPS & Server Racks) */}
        <div className="flex gap-4 perspective-1000 rotateY(20deg) origin-left">
          {/* UPS System */}
          <div className="w-16 md:w-24 h-[80%] mt-[20%] border-2 border-black bg-surface flex flex-col p-2 shadow-[20px_0_40px_rgba(0,0,0,0.9)] relative">
            <div className="w-full h-8 bg-card border border-black/50 rounded-sm mb-2 flex flex-col justify-center items-center">
               <div className="w-8 h-1 bg-success/80 shadow-[0_0_5px_rgba(34,197,94,0.8)]" />
            </div>
            {[...Array(3)].map((_, i) => (
              <div key={`ups-batt-${i}`} className="w-full flex-1 bg-card border border-black/50 rounded-sm mb-1" />
            ))}
          </div>

          {/* Server Racks */}
          {[...Array(3)].map((_, i) => (
            <div key={`rack-l-${i}`} className="w-24 md:w-36 h-full border-2 border-border-main bg-card flex flex-col gap-1.5 p-2 shadow-[20px_0_40px_rgba(0,0,0,0.9)] relative overflow-hidden">
              {/* Rack Numbering */}
              <div className="absolute top-1 left-2 text-[8px] text-muted font-terminal font-bold opacity-50">R-{10 + i}</div>
              
              {/* QR Code Placeholder for Rack Identification */}
              <div className="absolute top-1 right-1 w-2 h-2 bg-white/20 rounded-[1px] opacity-40 shadow-[0_0_2px_rgba(255,255,255,0.5)] flex flex-wrap p-[0.5px] gap-[0.5px]">
                <div className="w-[3px] h-[3px] bg-black/60 rounded-[0.5px]" />
                <div className="w-[1.5px] h-[1.5px] bg-black/60 rounded-[0.5px]" />
                <div className="w-[1.5px] h-[1.5px] bg-black/60 rounded-[0.5px]" />
                <div className="w-[3px] h-[3px] bg-black/60 rounded-[0.5px]" />
              </div>
              <div className="h-3" /> {/* Top spacing */}
              
              {/* Server Slots with realistic detailing */}
              {[...Array(12)].map((_, j) => {
                const isDriveArray = j === 2 || j === 3;
                const isSwitch = j === 7;
                
                if (isDriveArray) {
                  return (
                    <div key={`server-l-${j}`} className="w-full h-8 bg-surface border border-black/80 rounded-sm flex flex-wrap gap-[2px] p-1">
                      {[...Array(8)].map((_, d) => (
                        <div key={`drive-${d}`} className="w-[calc(12.5%-2px)] h-full bg-card border border-black/50 relative">
                           <motion.div 
                              animate={{ opacity: [0, 1, 0] }}
                              transition={{ duration: 0.1, repeat: Infinity, repeatDelay: Math.random() * 2 }}
                              className="absolute bottom-0.5 right-0.5 w-[3px] h-[3px] bg-primary rounded-full" 
                           />
                        </div>
                      ))}
                    </div>
                  );
                }
                
                if (isSwitch) {
                  return (
                    <div key={`server-l-${j}`} className="w-full h-4 bg-surface border border-black/80 rounded-sm flex items-center justify-between px-1">
                      <div className="flex gap-0.5">
                        {[...Array(8)].map((_, p) => (
                          <motion.div 
                            key={`port-${p}`}
                            animate={{ backgroundColor: ['var(--color-success)', 'var(--color-surface)', 'var(--color-success)'] }}
                            transition={{ duration: 0.5, repeat: Infinity, delay: Math.random() }}
                            className="w-1.5 h-1.5 border border-black"
                          />
                        ))}
                      </div>
                      <div className="w-6 h-px bg-primary/50" /> {/* Fiber optic routing line */}
                    </div>
                  );
                }

                return (
                  <div key={`server-l-${j}`} className="w-full h-5 bg-surface/50 border border-black/50 rounded-sm flex items-center px-2 gap-2 relative">
                    <div className="w-1/2 h-1 bg-black/40 rounded-full" /> {/* Vents */}
                    <motion.div 
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: Math.random() * 0.5 + 0.5, repeat: Infinity, delay: Math.random() }}
                      className="absolute right-2 w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--color-primary)', boxShadow: '0 0 5px var(--color-primary)' }}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Right Side (Diagnostic Terminal & Racks) */}
        <div className="flex gap-4 perspective-1000 rotateY(-20deg) origin-right">
          {[...Array(3)].map((_, i) => (
            <div key={`rack-r-${i}`} className="w-24 md:w-36 h-full border-2 border-border-main bg-card flex flex-col gap-1.5 p-2 shadow-[-20px_0_40px_rgba(0,0,0,0.9)]">
              {/* Rack Numbering */}
              <div className="text-[8px] text-muted font-terminal font-bold opacity-50 text-right w-full">R-{20 + i}</div>
              
              {[...Array(12)].map((_, j) => {
                const isWarning = (i * 2 + j * 7) % 11 === 0;
                return (
                  <div key={`server-r-${j}`} className="w-full h-5 bg-surface/50 border border-black/50 rounded-sm flex items-center px-2 gap-2 justify-end relative">
                    <motion.div 
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: Math.random() * 0.5 + 0.5, repeat: Infinity, delay: Math.random() }}
                      className="absolute left-2 w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: isWarning ? 'var(--color-warning)' : 'var(--color-success)', boxShadow: `0 0 5px ${isWarning ? 'var(--color-warning)' : 'var(--color-success)'}` }}
                    />
                    <div className="w-1/2 h-1 bg-black/40 rounded-full" />
                  </div>
                );
              })}
            </div>
          ))}

          {/* Diagnostic Terminal */}
          <div className="w-20 md:w-32 h-[60%] mt-[40%] border-2 border-black bg-surface flex flex-col items-center p-2 shadow-[-20px_0_40px_rgba(0,0,0,0.9)]">
             <div className="w-full h-16 bg-card border border-primary/50 rounded flex items-center justify-center relative overflow-hidden">
                {/* ETL Job Dashboard */}
                <div className="absolute inset-0 flex flex-col p-1">
                  <div className="text-[6px] text-primary font-terminal opacity-80 mb-0.5">ETL_PIPELINE_ACTIVE</div>
                  <div className="flex-1 relative flex items-end gap-[1px]">
                    {[...Array(10)].map((_, barIdx) => (
                      <motion.div
                        key={`bar-${barIdx}`}
                        animate={{ height: [`${20 + Math.random() * 40}%`, `${40 + Math.random() * 60}%`, `${20 + Math.random() * 40}%`] }}
                        transition={{ duration: 1 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
                        className="flex-1 bg-primary/40 border-t border-primary/80"
                      />
                    ))}
                  </div>
                  {/* Overlay sine wave */}
                  <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 100 20" preserveAspectRatio="none">
                    <motion.path
                      animate={{ strokeDashoffset: [100, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      d="M0 10 Q 12 2, 25 10 T 50 10 T 75 10 T 100 10"
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="0.5"
                      strokeDasharray="100"
                    />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-primary/10 shadow-[inset_0_0_10px_rgba(0,229,255,0.5)]" />
             </div>
             <div className="w-[80%] h-2 bg-black mt-2 rounded-sm" /> {/* Keyboard */}
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------------------------- */}
      {/* LAYER 5: GLASS REFLECTIONS & PIPELINE STATUS */}
      {/* ---------------------------------------------------------------------------------- */}
      <div className="absolute inset-0 flex justify-center pointer-events-none mix-blend-screen opacity-15 z-40">
        <div className="w-[80%] h-full bg-gradient-to-tr from-primary/30 via-transparent to-primary/30 transform skew-x-12" />
        <div className="absolute top-0 right-[25%] w-[5%] h-full bg-white/10 transform -skew-x-12 blur-sm" />
      </div>

      {/* ---------------------------------------------------------------------------------- */}
      {/* LAYER 6: AMBIENT FOG & LIGHTING BLOOM */}
      {/* ---------------------------------------------------------------------------------- */}
      <div className="absolute inset-0 pointer-events-none z-50 mix-blend-lighten">
        <motion.div
          animate={{ x: [-20, 20, -20], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 w-[120%] h-[50vh] left-[-10%] bg-gradient-to-t from-primary/10 via-surface/5 to-transparent blur-3xl"
        />
        
        {/* Dynamic Lighting Glows */}
        <div className="absolute top-[5%] left-[50%] translate-x-[-50%] w-[80%] h-[30%] rounded-full bg-white/5 blur-[150px]" /> {/* Ceiling ambient */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[100%] h-[40vh] bg-primary/10 blur-[120px]" /> {/* Floor bounce */}
      </div>

    </div>
  );
};
