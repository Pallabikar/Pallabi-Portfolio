'use client';

import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import styles from './FloatingTechIcons.module.css';
import { TECH_STACK, TechItem } from '@/config/techStackConfig';

export interface FloatingTechIconsProps {
  variant?: 'default' | 'minimal' | 'full';
  interactive?: boolean;
  speed?: number;
  size?: 'small' | 'medium' | 'large';
  customTechs?: TechItem[];
}

const FloatingTechIcons: React.FC<FloatingTechIconsProps> = ({ 
  interactive = true,
  speed = 1,
  size = 'large',
  customTechs,
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const technologies = customTechs || TECH_STACK;

  // Spacious orbital radius
  const sizeConfigs = {
    small: { radius: 110, iconSize: 42, containerHeight: 420 },
    medium: { radius: 160, iconSize: 52, containerHeight: 520 },
    large: { radius: 210, iconSize: 58, containerHeight: 620 },
  };

  const { radius, iconSize, containerHeight } = sizeConfigs[size] || sizeConfigs.large;

  if (!isMounted) {
    return (
      <div className={styles.container} style={{ minHeight: containerHeight }}>
        <div className={styles.wrapper} />
      </div>
    );
  }

  const orbitDuration = 35 / speed;

  return (
    <div className={styles.container} style={{ minHeight: containerHeight }}>
      <div className={styles.wrapper}>
        
        {/* Visual Orbital Ring SVG */}
        <svg className={styles.orbitSvg} width={radius * 2 + 80} height={radius * 2 + 80} viewBox="0 0 500 500">
          <defs>
            <linearGradient id="orbitGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          {/* Inner pulse ring */}
          <circle cx="250" cy="250" r={radius * 0.55} className={styles.innerRing} />
          {/* Main orbit track */}
          <circle
            cx="250"
            cy="250"
            r={radius}
            fill="none"
            stroke="url(#orbitGlow)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            className={styles.trackLine}
          />
        </svg>

        {/* Center glowing core */}
        <motion.div 
          className={styles.centerCore}
          animate={{ scale: [1, 1.15, 1], boxShadow: ['0 0 20px rgba(139,92,246,0.3)', '0 0 45px rgba(59,130,246,0.6)', '0 0 20px rgba(139,92,246,0.3)'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className={styles.coreInner}>
            <span className={styles.coreIcon}>⚡</span>
            <span className={styles.coreText}>CORE</span>
          </div>
        </motion.div>

        {/* Orbit Rotating Container */}
        <motion.div
          className={styles.orbit}
          style={{ width: radius * 2, height: radius * 2 }}
          animate={{ rotate: 360 }}
          transition={{
            duration: orbitDuration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {technologies.map((tech, index) => {
            const angle = (index / technologies.length) * 360;
            const x = radius * Math.cos((angle * Math.PI) / 180);
            const y = radius * Math.sin((angle * Math.PI) / 180);

            return (
              <div
                key={tech.id}
                className={styles.iconPositioner}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
              >
                {/* Counter rotate so icons remain upright while orbit spins */}
                <motion.div
                  className={styles.iconWrapper}
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: orbitDuration,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <motion.div
                    className={styles.icon}
                    style={{
                      width: iconSize,
                      height: iconSize,
                      backgroundColor: 'rgba(15, 23, 42, 0.75)',
                      borderColor: tech.color,
                      boxShadow: `0 0 15px ${tech.color}40, inset 0 0 10px ${tech.color}20`,
                    }}
                    whileHover={interactive ? { scale: 1.25, boxShadow: `0 0 25px ${tech.color}80` } : undefined}
                    animate={interactive ? { y: [0, -6, 0] } : {}}
                    transition={{
                      y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.15 },
                    }}
                  >
                    <span className={styles.iconContent}>{tech.icon}</span>
                  </motion.div>
                  
                  {/* Tooltip */}
                  <div className={styles.tooltip}>
                    <span className={styles.tooltipName}>{tech.name}</span>
                    <span className={styles.tooltipCategory}>{tech.description}</span>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* Ambient Grid Pattern */}
        <div className={styles.grid} />
      </div>

      {/* Stats bar */}
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>{technologies.length}+</span>
          <span className={styles.statLabel}>Core Technologies</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.statItem}>
          <span className={styles.statNumber}>100%</span>
          <span className={styles.statLabel}>Full-Stack & AI Stack</span>
        </div>
      </div>
    </div>
  );
};

export default FloatingTechIcons;
