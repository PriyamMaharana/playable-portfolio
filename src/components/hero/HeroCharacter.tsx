'use client';

import { motion } from 'framer-motion';
import { Head } from './character/Head';
import { Torso } from './character/Torso';
import { Legs } from './character/Legs';
import { useState, useEffect } from 'react';

export const HeroCharacter = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Organic Blinking System
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
      
      if (Math.random() > 0.7) {
        setTimeout(() => {
          setIsBlinking(true);
          setTimeout(() => setIsBlinking(false), 150);
        }, 200);
      }
    }, 4000 + Math.random() * 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  const showPopup = isHovered || isClicked;

  return (
    // Reduced scale to 0.55 to make the corridor massive (Phase E)
    <div className="absolute bottom-[2%] right-[20%] z-40 pointer-events-auto group scale-[0.55] origin-bottom transform-gpu">
      
      {/* 
         AAA Cinematic Lighting Layers (Phase E)
         Heavy contact shadows to completely ground the character.
      */}
      {/* Sharp Contact Shadow right under feet (Darker) */}
      <div className="absolute bottom-[-2px] left-1/2 -translate-x-1/2 w-[140px] h-[10px] bg-[#000] blur-[3px] rounded-full z-0 opacity-100" />
      
      {/* Core Ambient Occlusion */}
      <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-[240px] h-[25px] bg-[#000] blur-[10px] rounded-full z-0 opacity-100" />
      
      {/* Wider Falloff Shadow */}
      <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-[350px] h-[40px] bg-[#000] blur-[25px] rounded-full z-0 opacity-80" />
      
      {/* Realistic Floor Bounce (Subtle cyan/white reflecting off the gunmetal floor) */}
      <div className="absolute bottom-[0px] left-1/2 -translate-x-1/2 w-[250px] h-[50px] bg-[#00e5ff] blur-[40px] rounded-full z-0 mix-blend-screen opacity-20 pointer-events-none" />

      {/* Environmental Blue Rim Light (Bounces light up onto the character's legs/torso) */}
      <div className="absolute inset-x-[-50px] bottom-0 h-[300px] bg-gradient-to-t from-[#00e5ff] to-transparent opacity-10 mix-blend-screen pointer-events-none z-50 rounded-[100px]" style={{ maskImage: 'radial-gradient(ellipse at bottom, black 20%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at bottom, black 20%, transparent 70%)' }} />
      
      {/* Interactive Hitbox */}
      <div 
        className="absolute inset-[-40px] z-50 cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => { setIsHovered(false); setIsClicked(false); }}
        onClick={() => setIsClicked(!isClicked)}
      />

      {/* Main Character Rig with Stable Breathing (No sub-pixel jitter) */}
      <motion.div 
        animate={{ 
          y: [0, -2, 0], // Integer pixel breathing
          rotateZ: [0, -0.2, 0] // Slightly larger but stable rotation
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="relative flex flex-col items-center drop-shadow-[0_10px_20px_rgba(0,0,0,1)] filter will-change-transform"
      >
        <Head 
          showPopup={showPopup} 
          isBlinking={isBlinking} 
          setIsHovered={setIsHovered}
          setIsClicked={setIsClicked}
          isClicked={isClicked}
        />
        <Torso />
        <Legs />
      </motion.div>
    </div>
  );
};
