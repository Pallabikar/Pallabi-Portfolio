'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PortalTransitionProps {
  isTriggered: boolean;
  onTransitionComplete?: () => void;
}

export default function PortalTransition({ isTriggered, onTransitionComplete }: PortalTransitionProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isTriggered) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        if (onTransitionComplete) onTransitionComplete();
      }, 1200); // Wait for transition duration
      return () => clearTimeout(timer);
    }
  }, [isTriggered, onTransitionComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Outer Portal Ring */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1.2, 3],
              opacity: [0, 1, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="w-[500px] h-[500px] rounded-full border-[20px] border-primary/50 blur-[2px] shadow-[0_0_100px_rgba(124,58,237,0.5)]"
          />

          {/* Inner Glow */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1.5, 4],
              opacity: [0, 0.8, 0],
            }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
            className="absolute w-[300px] h-[300px] rounded-full bg-gradient-radial from-secondary/40 to-transparent blur-[50px]"
          />

          {/* Aperture Mask Effect */}
          <motion.div
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ 
              clipPath: [
                'circle(0% at 50% 50%)',
                'circle(100% at 50% 50%)',
                'circle(0% at 50% 50%)' 
              ]
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm z-[-1]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
