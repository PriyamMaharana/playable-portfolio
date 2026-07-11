'use client';

export const OpsCenterBackground = () => {
  return (
    <div className="absolute inset-0 bg-[#040508] overflow-hidden -z-10">
      
      {/* 
        TRUE AAA 3D CAMERA CONTAINER 
        Matches the new grounded perspective.
      */}
      <div 
         className="absolute inset-0 pointer-events-none"
         style={{
            perspective: '1000px',
            perspectiveOrigin: '50% 60%', // Camera placed slightly higher to see the massive floor
            transformStyle: 'preserve-3d'
         }}
      >
         {/* LAYER 8: Atmospheric Vanishing Point */}
         {/* Realistic soft volumetric depth fade (fades to dark steel/black, no blue neon) */}
         <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[12000px] h-[12000px] bg-[radial-gradient(circle_at_center,rgba(20,25,35,0.6)_0%,rgba(4,5,8,0.95)_15%,rgba(4,5,8,1)_40%)] pointer-events-none"
            style={{ transform: 'translateZ(-3000px)', transformStyle: 'preserve-3d' }}
         />
         
         <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[24000px] h-[24000px] bg-[#040508] pointer-events-none"
            style={{ transform: 'translateZ(-4000px)', transformStyle: 'preserve-3d' }}
         />

      </div>

      {/* Heavy Foreground Vignette to frame the AAA scene */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#040508_100%)] pointer-events-none z-40 opacity-95" />
    </div>
  );
};
