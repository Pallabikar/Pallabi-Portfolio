'use client';

import React, { useState, useRef, useCallback } from 'react';
import styles from './ProximityTechGrid.module.css';

export interface TechCard {
  id: string;
  title: string;
  icon: string;
  tag?: string;
  color: string;
  x: string;
  y: string;
  r: string;
}

const TECH_ITEMS: TechCard[] = [
  { id: '1', title: 'React / Next.js', icon: '⚛️', tag: 'Frontend', color: '#61dafb', x: '4%', y: '4%', r: '-3deg' },
  { id: '2', title: 'TypeScript', icon: 'TS', tag: 'Core', color: '#3178c6', x: '27%', y: '2%', r: '2deg' },
  { id: '3', title: 'Python', icon: '🐍', tag: 'AI / Backend', color: '#3776ab', x: '52%', y: '4%', r: '-1deg' },
  { id: '4', title: 'PyTorch', icon: '🔥', tag: 'ML Engine', color: '#ee4c2c', x: '78%', y: '3%', r: '4deg' },
  
  { id: '5', title: 'Node.js', icon: '⬢', tag: 'Runtime', color: '#68a063', x: '10%', y: '26%', r: '2deg' },
  { id: '6', title: 'LLMs & RAG', icon: '🤖', tag: 'GenAI', color: '#a78bfa', x: '36%', y: '24%', r: '-4deg' },
  { id: '7', title: 'PostgreSQL', icon: '🐘', tag: 'Database', color: '#336791', x: '62%', y: '25%', r: '1deg' },
  { id: '8', title: 'MongoDB', icon: '🍃', tag: 'NoSQL', color: '#13aa52', x: '84%', y: '27%', r: '-2deg' },

  { id: '9', title: 'GraphQL', icon: '◇', tag: 'API Layer', color: '#e1165a', x: '3%', y: '50%', r: '-2deg' },
  { id: '10', title: 'Docker', icon: '🐳', tag: 'Containers', color: '#2496ed', x: '26%', y: '48%', r: '3deg' },
  { id: '11', title: 'Computer Vision', icon: '👁️', tag: 'AI Vision', color: '#38bdf8', x: '52%', y: '49%', r: '-3deg' },
  { id: '12', title: 'Tailwind CSS', icon: '🎨', tag: 'Styling', color: '#06b6d4', x: '78%', y: '49%', r: '2deg' },

  { id: '13', title: 'Redis Cache', icon: '⚡', tag: 'In-Memory', color: '#dc2626', x: '12%', y: '72%', r: '1deg' },
  { id: '14', title: 'Kubernetes', icon: '☸', tag: 'Orchestration', color: '#326ce5', x: '38%', y: '70%', r: '-3deg' },
  { id: '15', title: 'AWS Cloud', icon: '☁️', tag: 'Infra', color: '#ff9900', x: '64%', y: '71%', r: '2deg' },

  { id: '16', title: 'System Architecture', icon: '🏗️', tag: 'Engineering', color: '#f59e0b', x: '16%', y: '89%', r: '-1deg' },
  { id: '17', title: 'CI/CD Pipelines', icon: '⚙️', tag: 'Automation', color: '#ec4899', x: '46%', y: '90%', r: '3deg' },
  { id: '18', title: 'REST APIs', icon: '🔌', tag: 'Backend', color: '#10b981', x: '74%', y: '89%', r: '-2deg' },
];

export default function ProximityTechGrid() {
  const [radius, setRadius] = useState<number>(200);
  const [maxScale, setMaxScale] = useState<number>(2.2);
  const [duration, setDuration] = useState<number>(0.35);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Update proximity scale on mouse movement
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!stageRef.current) return;
      const mx = e.clientX;
      const my = e.clientY;

      cardsRef.current.forEach((card) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const dist = Math.hypot(mx - cx, my - cy);
        
        // Proximity math: 0 when dist >= radius, 1 when dist = 0
        const p = Math.max(0, Math.min(1, (radius - dist) / radius));
        const scale = 1 + (maxScale - 1) * p;

        card.style.transition = `transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1)`;
        card.style.transform = `scale(${scale})`;
        card.style.zIndex = p > 0.1 ? Math.round(p * 100).toString() : '1';
        
        // Glow accent effect based on proximity
        if (p > 0.1) {
          card.style.boxShadow = `0 12px 35px rgba(0, 0, 0, 0.6), 0 0 ${p * 25}px rgba(16, 185, 129, ${p * 0.4})`;
        } else {
          card.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
        }
      });
    },
    [radius, maxScale, duration]
  );

  // Smooth reset on mouse leave
  const handleMouseLeave = useCallback(() => {
    cardsRef.current.forEach((card) => {
      if (!card) return;
      card.style.transition = `transform ${duration * 1.5}s ease-out, box-shadow 0.4s ease`;
      card.style.transform = 'scale(1)';
      card.style.zIndex = '1';
      card.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
    });
  }, [duration]);

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.badge}>Interactive Proximity Engine</span>
        <h2 className={styles.title}>PROXIMITY TECH GRID</h2>
        <p className={styles.subtitle}>
          Hover across the grid to reveal & expand technology capabilities based on cursor proximity.
        </p>
      </div>

      {/* Control Sliders */}
      <div className={styles.controls}>
        <div className={styles.controlGroup}>
          <label>Proximity Radius</label>
          <input
            type="range"
            min="80"
            max="400"
            step="10"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          />
          <span className={styles.rangeValue}>{radius}px</span>
        </div>

        <div className={styles.controlGroup}>
          <label>Max Scale</label>
          <input
            type="range"
            min="1.2"
            max="3.5"
            step="0.1"
            value={maxScale}
            onChange={(e) => setMaxScale(Number(e.target.value))}
          />
          <span className={styles.rangeValue}>{maxScale.toFixed(1)}×</span>
        </div>

        <div className={styles.controlGroup}>
          <label>Response Speed</label>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          />
          <span className={styles.rangeValue}>{duration.toFixed(2)}s</span>
        </div>
      </div>

      {/* Stage Canvas */}
      <div
        className={styles.stage}
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className={styles.grid}>
          {TECH_ITEMS.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={styles.card}
              style={
                {
                  '--x': item.x,
                  '--y': item.y,
                  '--r': item.r,
                } as React.CSSProperties
              }
            >
              <div
                className={styles.cardIcon}
                style={{
                  borderColor: `${item.color}40`,
                  backgroundColor: `${item.color}15`,
                }}
              >
                <span className={styles.iconContent} style={{ color: item.color }}>{item.icon}</span>
              </div>
              <div className={styles.cardText}>
                <span className={styles.cardTitle}>{item.title}</span>
                {item.tag && <span className={styles.cardTag}>{item.tag}</span>}
              </div>
            </div>
          ))}
        </div>
        <span className={styles.stageLabel}>✦ move cursor across stage to scale items</span>
      </div>
    </div>
  );
}
