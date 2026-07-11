'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const FloatingParticles = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [dustParticles, setDustParticles] = useState<any[]>([]);
  const [steamVents, setSteamVents] = useState<any[]>([]);

  useEffect(() => {
    // Generate micro fine dust
    const generatedDustParticles = Array.from({ length: 250 }).map(() => ({
      x: (Math.random() - 0.5) * 120, // Spread across wider width
      y: Math.random() * 100, 
      animX: (Math.random() - 0.5) * 20,
      opacity: Math.random() * 0.1 + 0.05, // very faint
      scale: Math.random() * 0.1 + 0.05, // extremely tiny
      duration: 15 + Math.random() * 40, // very slow drift
      delay: Math.random() * -30,
    }));

    // Generate occasional floor steam bursts
    const generatedSteamVents = Array.from({ length: 6 }).map(() => ({
      x: (Math.random() - 0.5) * 80, // along the corridor floor
      duration: 6 + Math.random() * 5,
      delay: Math.random() * -10,
    }));

    setDustParticles(generatedDustParticles);
    setSteamVents(generatedSteamVents);
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="absolute inset-0 z-40 pointer-events-none overflow-hidden" style={{ transformStyle: 'preserve-3d' }}>
      
      {/* COLD VOLUMETRIC HAZE */}
      <div className="absolute inset-0 flex justify-center opacity-[0.10]">
         <div className="w-[1800px] h-[150vh] bg-gradient-to-b from-white/5 to-transparent blur-[120px] transform translate-y-[-300px]" />
      </div>

      {/* STEAM FROM FLOOR VENTS */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[3000px] h-[600px] pointer-events-none">
        {steamVents.map((vent, i) => (
          <motion.div
            key={`steam-${i}`}
            className="absolute bottom-[-100px] w-[400px] h-[600px] bg-gradient-to-t from-white/10 to-transparent blur-[60px] mix-blend-screen"
            style={{ left: `${50 + vent.x}%` }}
            animate={{
              y: [0, -400],
              opacity: [0, 0.15, 0],
              scaleX: [0.5, 1.5, 2],
            }}
            transition={{
              duration: vent.duration,
              repeat: Infinity,
              delay: vent.delay,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* SUBTLE FLOOR MIST */}
      <div className="absolute bottom-0 left-0 w-full h-[400px] bg-gradient-to-t from-white/5 to-transparent blur-[80px] mix-blend-screen opacity-20" />

      {/* MICRO DUST MOTES (Realistic, catching the logical light) */}
      <div className="absolute inset-0 w-full h-full">
        {dustParticles.map((p, i) => (
          <motion.div
            key={`dust-${i}`}
            className="absolute bg-white rounded-full mix-blend-screen shadow-[0_0_1px_#fff]"
            style={{
              left: `${50 + p.x}%`,
              top: `${p.y}%`,
              width: '1px',
              height: '1px',
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, p.animX, 0],
              opacity: [0, p.opacity, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

    </div>
  );
};
