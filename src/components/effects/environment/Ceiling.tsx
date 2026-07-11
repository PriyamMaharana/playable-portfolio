'use client';

export const Ceiling = () => {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
      
      {/* 
        TRUE AAA 3D CEILING PLANE 
        Depth: 6000px (representing ~100 meters)
        Width: 6000px (Massive scale to meet the walls)
      */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 h-[6000px] w-[6000px] bg-[#020203] flex flex-col origin-top shadow-[inset_0_0_2000px_rgba(0,0,0,1)]"
        style={{
          transform: 'translateY(-600px) rotateX(-90deg)', 
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Dirt & Oxidation Overlay */}
        <div 
          className="absolute inset-0 opacity-30 mix-blend-overlay z-10 pointer-events-none"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
        />

        {/* 25 ARCHITECTURAL MODULES (approx 240px depth each) */}
        <div className="absolute inset-0 flex flex-col">
          {[...Array(25)].map((_, i) => (
            <div key={`ceiling-bay-${i}`} className="w-full h-[240px] relative border-b-[30px] border-[#08090c] shadow-[0_30px_60px_rgba(0,0,0,0.9),_inset_0_0_50px_rgba(0,0,0,0.8)] z-20 flex justify-center bg-[#050608]">
              
              {/* Layer 1: Heavy Structural Cross Beams (The Arch Base) */}
              <div className="absolute bottom-[-30px] left-0 right-0 h-[30px] bg-gradient-to-b from-[#11131a] to-[#040508] shadow-[0_20px_40px_rgba(0,0,0,1)]" />

              {/* Layer 2: Perpendicular Support Beams & Structural Edge Lighting */}
              <div className="absolute top-0 bottom-0 left-[20%] w-[40px] bg-[#0c0e12] border-x-[4px] border-[#040508] shadow-[inset_0_0_10px_#000]">
                 {/* Blue Accent Light (20% Brightness - V10.0) */}
                 <div className="absolute top-0 bottom-0 right-[-2px] w-[2px] bg-[#00e5ff] opacity-20 shadow-[0_0_15px_#00e5ff]" />
              </div>
              <div className="absolute top-0 bottom-0 right-[20%] w-[40px] bg-[#0c0e12] border-x-[4px] border-[#040508] shadow-[inset_0_0_10px_#000]">
                 {/* Blue Accent Light (20% Brightness - V10.0) */}
                 <div className="absolute top-0 bottom-0 left-[-2px] w-[2px] bg-[#00e5ff] opacity-20 shadow-[0_0_15px_#00e5ff]" />
              </div>
              <div className="absolute top-0 bottom-0 left-[35%] w-[20px] bg-[#08090c] border-x-[2px] border-[#000] shadow-[inset_0_0_10px_#000]" />
              <div className="absolute top-0 bottom-0 right-[35%] w-[20px] bg-[#08090c] border-x-[2px] border-[#000] shadow-[inset_0_0_10px_#000]" />

              {/* Layer 4: Engineering Panels (Aluminum finish) */}
              <div className="absolute inset-x-[45%] top-4 bottom-4 bg-[#0a0c10] border border-[#1a1c23] shadow-[inset_0_0_30px_#000] flex justify-between p-2">
                 <div className="w-[10px] h-full bg-[#050608]" />
                 <div className="w-[10px] h-full bg-[#050608]" />
                 {/* Screws */}
                 <div className="absolute top-2 left-2 w-1 h-1 bg-[#333] rounded-full" />
                 <div className="absolute top-2 right-2 w-1 h-1 bg-[#333] rounded-full" />
                 <div className="absolute bottom-2 left-2 w-1 h-1 bg-[#333] rounded-full" />
                 <div className="absolute bottom-2 right-2 w-1 h-1 bg-[#333] rounded-full" />
              </div>

              {/* Layer 5: Hidden Cable Trays (Visible in shadows) */}
              <div className="absolute top-0 bottom-0 left-[25%] w-[100px] bg-[#020203] border-x-[2px] border-[#000] shadow-[inset_0_0_50px_#000] flex px-2 gap-2 opacity-80">
                 {[...Array(6)].map((_, j) => (
                   <div key={`cable-l-${j}`} className="w-[8px] h-full bg-[#0a0a0a] shadow-[1px_0_0_rgba(255,255,255,0.02)] border-x border-[#000]" />
                 ))}
              </div>
              <div className="absolute top-0 bottom-0 right-[25%] w-[100px] bg-[#020203] border-x-[2px] border-[#000] shadow-[inset_0_0_50px_#000] flex px-2 gap-2 opacity-80">
                 {[...Array(6)].map((_, j) => (
                   <div key={`cable-r-${j}`} className="w-[8px] h-full bg-[#0a0a0a] shadow-[1px_0_0_rgba(255,255,255,0.02)] border-x border-[#000]" />
                 ))}
              </div>

              {/* Layer 3: Recessed Lighting Channels (V10.0 - 70% brightness Cool White 5600K) */}
              <div className="absolute top-0 bottom-[30px] left-[30%] w-[60px] bg-[#020203] border-x-[8px] border-[#0a0c10] shadow-[inset_0_0_20px_#000] flex items-center justify-center">
                 <div className="w-[24px] h-full bg-[#f4fbf9] shadow-[0_0_40px_rgba(230,244,241,0.5)] opacity-[0.70]" />
              </div>
              <div className="absolute top-0 bottom-[30px] right-[30%] w-[60px] bg-[#020203] border-x-[8px] border-[#0a0c10] shadow-[inset_0_0_20px_#000] flex items-center justify-center">
                 <div className="w-[24px] h-full bg-[#f4fbf9] shadow-[0_0_40px_rgba(230,244,241,0.5)] opacity-[0.70]" />
              </div>
              
            </div>
          ))}
        </div>

        {/* Horizon Shadow Fade & Volumetric Soft Fade (V10.0) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1220] via-[#0a1220]/80 to-transparent z-40 pointer-events-none opacity-100" />
      </div>

    </div>
  );
};
