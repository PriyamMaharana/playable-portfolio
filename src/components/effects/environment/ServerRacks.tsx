'use client';

// Standardized Engineering Rack Module
const RackModule = ({ isLeft, index }: { isLeft: boolean, index: number }) => {
  // Deterministic pseudo-random based on index
  const seed = (index * 13) % 100;
  const isMaintenance = seed > 80;

  return (
    <div className="w-[500px] h-[1600px] relative border-x-[4px] border-[#020203] bg-[#050608] flex-shrink-0 flex items-center justify-center shadow-[inset_0_0_100px_rgba(0,0,0,1)]">
       
       {/* Heavy Structural Frame (Titanium Alloy / Brushed Steel V10.0 - Brighter) */}
       <div className={`absolute top-0 bottom-0 ${isLeft ? 'right-0' : 'left-0'} w-[30px] bg-[#11151f] border-x-[2px] border-[#080a0f] shadow-[0_0_50px_rgba(0,0,0,1)] z-30 flex flex-col items-center py-[300px]`}>
          <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent 0, transparent 1px, #fff 1px, #fff 2px)' }} />
          <div className="text-[#888] font-mono text-[14px] rotate-90 tracking-widest whitespace-nowrap z-10">MODULE-{index.toString().padStart(2, '0')}</div>
          
          {/* Vertical Frosted Acrylic Light Bar (Soft Wall Glow Phase C) */}
          <div className="mt-[200px] w-[12px] h-[600px] bg-white/10 border border-white/20 rounded-full flex items-center justify-center blur-[1px] shadow-[0_0_40px_rgba(0,229,255,0.15)] z-10">
             <div className="w-[4px] h-[90%] bg-[#b0efff] shadow-[0_0_20px_#b0efff] opacity-90" />
          </div>
       </div>

       {/* Server Rack Body */}
       <div className="w-[400px] h-[1200px] bg-[#0c0e12] border-[16px] border-[#161a25] rounded-[16px] p-2 flex flex-col gap-4 shadow-[inset_0_0_80px_#000,_0_0_30px_rgba(0,0,0,0.8)] relative z-20">
          
          {/* Engineering Storytelling Label */}
          <div className="absolute -top-[40px] left-1/2 -translate-x-1/2 text-[#666] font-mono text-[10px] tracking-widest bg-[#0a0c10] px-4 py-1 border border-[#000]">
             RACK-A{index.toString().padStart(2, '0')}
          </div>

          {isMaintenance ? (
             <div className="w-full h-full bg-[#050608] border-[4px] border-[#0a0c10] flex flex-col items-center justify-center p-8">
                <div className="w-[120px] h-[120px] bg-[#111] rounded-full flex items-center justify-center shadow-[inset_0_5px_15px_#000]">
                   <div className="w-[80px] h-[80px] bg-[#0c0e12] rounded-full border-[4px] border-[#1a1c23]" />
                </div>
                <div className="mt-8 text-[#ffb800]/80 font-mono text-[14px] tracking-widest text-center shadow-[0_0_20px_rgba(255,184,0,0.2)]">OFFLINE<br/>MAINTENANCE</div>
             </div>
          ) : (
             <div className="w-full h-full bg-[#020203] border-[4px] border-[#0a0c10] relative flex flex-col p-[2px] gap-[2px] overflow-hidden">
                
                {/* Smoked Tempered Glass Overlay (V10.0 - Reduced opacity for hardware visibility) */}
                <div className="absolute inset-0 bg-[#020305]/40 mix-blend-multiply pointer-events-none z-30" />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none z-30 mix-blend-screen" />
                <div className="absolute inset-0 shadow-[inset_0_0_60px_#000] pointer-events-none z-30" />

                {/* Horizontal Servers (Dense Hardware) */}
                {[...Array(32)].map((_, j) => {
                   const r1 = ((index + j) * 17) % 100;
                   const r2 = ((index + j) * 31) % 100;
                   const isStorage = r1 > 70;

                   return (
                     <div key={`server-${j}`} className="flex-1 w-full bg-[#08090c] border-b border-[#111] flex items-center px-4 justify-between z-10 relative">
                        {/* Server Front Plate Texture */}
                        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent 0, transparent 4px, #000 4px, #000 6px)' }} />
                        
                        <div className="flex gap-3 items-center relative z-10">
                           {/* Asynchronous LEDs with Physical Light Spill (V10.0 - Stronger Glow) */}
                           {r1 > 20 && <div className="w-[5px] h-[5px] rounded-full bg-[#00e5ff] shadow-[0_0_20px_rgba(0,229,255,0.8)]" style={{ animation: `pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite ${r2 * 0.05}s` }} />}
                           {r2 > 50 && <div className="w-[5px] h-[5px] rounded-full bg-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.8)]" style={{ animation: `pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite ${r1 * 0.05}s` }} />}
                           {r1 < 10 && <div className="w-[5px] h-[5px] rounded-full bg-[#ff3333] shadow-[0_0_20px_rgba(255,51,51,0.8)]" style={{ animation: `pulse 0.5s cubic-bezier(0.4, 0, 0.6, 1) infinite ${r2 * 0.05}s` }} />}
                        </div>

                        <div className="relative z-10 opacity-90">
                           {isStorage ? (
                              <div className="flex gap-[4px]">
                                 {[...Array(10)].map((_, k) => (
                                    <div key={k} className="w-[10px] h-[20px] bg-[#1a1c23] border border-[#000]" />
                                 ))}
                              </div>
                           ) : (
                              <div className="flex gap-2 items-center">
                                 <div className="w-[60px] h-[8px] bg-[#1a1c23]" />
                                 <div className="w-[30px] h-[8px] bg-[#1a1c23]" />
                              </div>
                           )}
                        </div>
                     </div>
                   );
                })}
             </div>
          )}

          {/* Lower Access Panel */}
          <div className="h-[100px] w-full bg-[#0c1018] border-[4px] border-[#0a0c10] flex items-center justify-between px-6">
             <div className="w-[12px] h-[12px] rounded-full bg-[#111] shadow-[inset_0_2px_5px_#000]" />
             <div className="flex gap-4">
                <div className="w-[60px] h-[10px] bg-[#050608] rounded-full" />
                <div className="w-[60px] h-[10px] bg-[#050608] rounded-full" />
             </div>
             <div className="w-[12px] h-[12px] rounded-full bg-[#111] shadow-[inset_0_2px_5px_#000]" />
          </div>
       </div>
    </div>
  );
};

export const ServerRacks = () => {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
      
      {/* LEFT WALL */}
      <div 
        className="absolute top-1/2 left-0 h-[1600px] w-[6000px] bg-[#03060c] flex origin-left shadow-[inset_-500px_0_1000px_#000]"
        style={{
          transform: 'translateY(-50%) rotateY(90deg) translateZ(2000px)', // reduced corridor width to 4000px total
          transformStyle: 'preserve-3d'
        }}
      >
        {[...Array(12)].map((_, i) => (
          <RackModule key={`left-${i}`} isLeft={true} index={i} />
        ))}
      </div>

      {/* RIGHT WALL */}
      <div 
        className="absolute top-1/2 right-0 h-[1600px] w-[6000px] bg-[#03060c] flex origin-right shadow-[inset_500px_0_1000px_#000]"
        style={{
          transform: 'translateY(-50%) rotateY(-90deg) translateZ(2000px)',
          flexDirection: 'row-reverse',
          transformStyle: 'preserve-3d'
        }}
      >
        {[...Array(12)].map((_, i) => (
          <RackModule key={`right-${i}`} isLeft={false} index={i + 12} />
        ))}
      </div>

    </div>
  );
};
