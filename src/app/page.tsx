'use client';

import { Hero } from "@/components/hero/Hero";
import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="flex flex-col min-h-screen">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full h-full"
          >
            <ParallaxWrapper>
              <Hero />
            </ParallaxWrapper>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ParallaxWrapper = ({ children }: { children: React.ReactNode }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized mouse position (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      animate={{
        x: mousePosition.x * -10, // Subtle inverse movement
        y: mousePosition.y * -10,
        rotateX: mousePosition.y * 2,
        rotateY: mousePosition.x * -2,
      }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
}
