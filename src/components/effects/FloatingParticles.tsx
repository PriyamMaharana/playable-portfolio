'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  width: number;
  height: number;
  left: number;
  top: number;
  duration: number;
  xRange: number;
  opacityRange: number;
}

export const FloatingParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate dust particles
    const generatedParticles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      width: Math.random() * 2 + 1,
      height: Math.random() * 2 + 1,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 30 + 30, // Much slower
      xRange: Math.random() * 60 - 30,
      opacityRange: Math.random() * 0.2 + 0.05,
    }));
    setParticles(generatedParticles);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none mix-blend-screen">
      
      {/* Soft atmospheric fog */}
      <motion.div
        animate={{ x: [-50, 50, -50], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[-20%] w-[140%] h-[60%] bg-primary/5 blur-[100px] rounded-[100%]"
      />
      
      {/* Environmental Haze */}
      <motion.div
        animate={{ y: [-20, 20, -20], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        className="absolute bottom-0 left-[-10%] w-[120%] h-[40%] bg-surface/20 blur-[80px]"
      />

      {/* Floating Dust Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/40 blur-[1px]"
          style={{
            width: p.width + 'px',
            height: p.height + 'px',
            left: p.left + 'vw',
            top: p.top + 'vh',
          }}
          animate={{
            y: [0, -150, 0],
            x: [0, p.xRange, 0],
            opacity: [0, p.opacityRange, 0],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
