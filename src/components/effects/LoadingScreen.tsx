'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const loadingSteps = [
  "INITIALIZING...",
  "Loading Backend Systems...",
  "Loading ETL Engine...",
  "Connecting Automation Services...",
  "Launching DATA_PIPELINE...",
  "Welcome.. to Lobby !!",
];

export const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalDuration = 3500;
    const stepDuration = totalDuration / loadingSteps.length;
    
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return p + (100 / (totalDuration / 50));
      });
    }, 50);

    // Text steps animation
    const stepInterval = setInterval(() => {
      setStepIndex(i => {
        if (i >= loadingSteps.length - 1) {
          clearInterval(stepInterval);
          setTimeout(onComplete, 500); // Wait half a sec at 100%
          return i;
        }
        return i + 1;
      });
    }, stepDuration);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center font-terminal"
    >
      <div className="w-full max-w-md px-6">
        <div className="flex justify-between text-primary text-sm mb-2">
          <span>{loadingSteps[stepIndex]}</span>
          <span>{Math.floor(progress)}%</span>
        </div>
        
        <div className="h-1 w-full bg-surface border border-border-main rounded overflow-hidden">
          <motion.div 
            className="h-full bg-primary shadow-[0_0_15px_rgba(0,229,255,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};
