
import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1.2;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 1200);
          return 100;
        }
        return next;
      });
    }, 25);
    return () => clearInterval(timer);
  }, [onComplete]);

  // Explicitly typing variants to avoid string literal inference issues with transition.ease
  const containerVariants: Variants = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const letterVariants: Variants = {
    initial: { opacity: 0, y: 10, filter: 'blur(10px)' },
    animate: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 1.5, ease: "easeOut" } 
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Pulse */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute w-[800px] h-[800px] bg-[#C5A059] rounded-full blur-[200px] pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Dune Text */}
        <motion.div 
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="flex space-x-8 mb-12"
        >
          {["D", "U", "N", "E"].map((char, i) => (
            <motion.span
              key={i}
              variants={letterVariants}
              className="text-white text-5xl md:text-7xl font-syncopate font-bold tracking-widest"
              style={{ textShadow: '0 0 30px rgba(255,255,255,0.2)' }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>

        {/* Cinematic Progress Bar */}
        <div className="w-[280px] space-y-4">
          <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              className="absolute h-full bg-[#C5A059] shadow-[0_0_15px_#C5A059]"
            />
          </div>
          <div className="flex justify-between items-center">
            <motion.span 
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[9px] uppercase tracking-[0.5em] text-white/40"
            >
              Initializing Archive
            </motion.span>
            <span className="text-[9px] text-[#C5A059] font-mono">{Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 1 }}
        className="absolute bottom-12 text-[8px] uppercase tracking-[0.6em] text-white"
      >
        L E G E N D A R Y &nbsp; P I C T U R E S
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
