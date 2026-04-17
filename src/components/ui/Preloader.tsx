'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoaded(true), 500);
          return 100;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[9999] bg-[#1a0d1e] text-white flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Top Text */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-20 w-full text-center"
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.5em] opacity-40">
              PALLABI KAR — CREATIVE TECHNOLOGIST & DEVELOPER
            </span>
          </motion.div>

          {/* Center Content */}
          <div className="relative w-full flex flex-col items-center">
            {/* Horizontal Line Container */}
            <div className="relative w-full flex items-center justify-between px-10 md:px-20">
              <span className="font-heading text-xl md:text-2xl tabular-nums opacity-40">
                {Math.floor(progress)}%
              </span>
              
              <div className="flex-1 h-[1px] bg-white/10 mx-10 relative overflow-hidden">
                <motion.div 
                  className="absolute inset-0 bg-accent-pink origin-left"
                  style={{ scaleX: progress / 100 }}
                />
              </div>

              <span className="font-heading text-xl md:text-2xl tabular-nums opacity-40">
                {Math.floor(progress)}%
              </span>
            </div>

            {/* Subtext */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.1 }}
              className="mt-10 font-heading text-8xl md:text-[12rem] tracking-tighter select-none pointer-events-none"
            >
              INITIALIZING
            </motion.div>
          </div>

          {/* Bottom Spinner */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 w-8 h-8 border border-white/20 border-t-accent-pink rounded-full"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
