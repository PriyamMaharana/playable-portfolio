'use client';

export const Floor = () => {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
      
      {/* 
        TRUE AAA 3D FLOOR PLANE 
        Depth: 6000px (representing ~100 meters)
        Width: 6000px (Massive scale)
      */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 h-[6000px] w-[6000px] bg-[#030405] flex flex-col origin-top shadow-[inset_0_0_2000px_rgba(0,0,0,1)]"
        style={{
          transform: 'translateY(600px) rotateX(90deg)', 
          transformStyle: 'preserve-3d'
        }}
      >
        {/* WEAR & OXIDATION NOISE */}
        <div 
          className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none z-30"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
        />

        {/* MODULAR TITANIUM PLATES (Brushed Gunmetal V10.0 - Brighter for visibility) */}
        <div 
          className="absolute inset-0 z-10"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20px 20px, #080c14 4px, transparent 5px),
              radial-gradient(circle at 355px 20px, #080c14 4px, transparent 5px),
              radial-gradient(circle at 20px 355px, #080c14 4px, transparent 5px),
              radial-gradient(circle at 355px 355px, #080c14 4px, transparent 5px),
              radial-gradient(circle at 50% 50%, #000000 0%, transparent 60%),
              linear-gradient(90deg, #080c14 0px, #080c14 6px, transparent 6px),
              linear-gradient(0deg, #080c14 0px, #080c14 6px, transparent 6px),
              linear-gradient(135deg, #0a101a 0%, #040810 100%)
            `,
            backgroundSize: '375px 375px'
          }}
        />

        {/* SECONDARY MAINTENANCE PANELS */}
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-wrap content-start overflow-hidden opacity-40">
           {[...Array(64)].map((_, i) => {
             // Deterministic placement
             const left = ((i * 37) % 80) + 10;
             return (
               <div key={`panel-${i}`} className="w-[187.5px] h-[375px] border-[4px] border-[#010101] flex justify-center items-center" style={{ marginLeft: `${left}%` }}>
                 <div className="w-[100px] h-[200px] border border-[#222] bg-[#08090c] flex flex-col justify-between p-2">
                    <div className="w-full h-[4px] bg-[#000]" />
                    <div className="text-[10px] font-mono text-[#444] opacity-50 transform rotate-90">MNT-{(i*13)%99}</div>
                    <div className="w-full h-[4px] bg-[#000]" />
                 </div>
               </div>
             )
           })}
        </div>

        {/* ENGINEERING WALKWAYS (Left and Right edges) */}
        {/* Left Walkway */}
        <div className="absolute top-0 bottom-0 left-0 w-[600px] bg-[#08090c] border-r-[12px] border-[#020203] shadow-[30px_0_60px_rgba(0,0,0,0.8)] z-20 flex">
           {/* Diamond Plate Texture */}
           <div className="absolute inset-0 opacity-30 mix-blend-multiply" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 10px), repeating-linear-gradient(-45deg, #000 0, #000 2px, transparent 2px, transparent 10px)' }} />
           {/* Walkway Edge Highlights */}
           <div className="absolute right-0 top-0 bottom-0 w-[4px] bg-[#333] shadow-[0_0_10px_#fff]" />
           {/* Scuff marks and oil */}
           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />
        </div>

        {/* Right Walkway */}
        <div className="absolute top-0 bottom-0 right-0 w-[600px] bg-[#08090c] border-l-[12px] border-[#020203] shadow-[-30px_0_60px_rgba(0,0,0,0.8)] z-20 flex">
           <div className="absolute inset-0 opacity-30 mix-blend-multiply" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 10px), repeating-linear-gradient(-45deg, #000 0, #000 2px, transparent 2px, transparent 10px)' }} />
           <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#333] shadow-[0_0_10px_#fff]" />
           <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-transparent to-transparent" />
        </div>

        {/* RECESSED CABLE CHANNELS & EMBEDDED LED GUIDE LIGHTS */}
        {/* We place 4 sets of double-strips across the floor (8 total) */}
        {[1000, 2200, 3800, 5000].map((pos, index) => (
          <div key={`channel-${index}`} className="absolute top-0 bottom-0 w-[80px] bg-[#020203] border-x-[4px] border-[#0a0c10] shadow-[inset_0_0_30px_#000] z-10 flex justify-between px-2 items-center opacity-90" style={{ left: `${pos}px` }}>
             {/* Fiber/Power Cables */}
             <div className="w-[8px] h-full bg-[#111] shadow-[0_0_5px_#000]" />
             
             {/* Embedded Blue LED Guide Strip */}
             <div className="w-[4px] h-full bg-[#00e5ff] shadow-[0_0_20px_#00e5ff] opacity-80" />
             <div className="w-[4px] h-full bg-[#00e5ff] shadow-[0_0_20px_#00e5ff] opacity-80" />
             
             <div className="w-[12px] h-full bg-[#1a1c23] shadow-[0_0_5px_#000]" />
          </div>
        ))}

        {/* SEMI-POLISHED FLOOR REFLECTION (V10.0 - 30% reflectivity) */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1600px] flex flex-col justify-between py-[200px] pointer-events-none z-20">
           {[...Array(16)].map((_, i) => (
              <div 
                key={`reflection-${i}`} 
                className="w-[800px] h-[150px] bg-[#b0efff] mx-auto my-[100px] blur-[120px] opacity-[0.30] mix-blend-screen" 
              />
           ))}
        </div>

        {/* ATMOSPHERIC FOG & DARKNESS AT HORIZON (V10.0) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1220] via-[#0a1220]/80 to-transparent z-40 pointer-events-none" />
      </div>

    </div>
  );
};
