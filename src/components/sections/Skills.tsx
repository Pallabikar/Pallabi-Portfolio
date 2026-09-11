'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import FallingTechIcons from '@/components/FallingTechIcons/FallingTechIcons';

/* ───────────────────────────────────────── */
/* 🧠 DATA */
/* ───────────────────────────────────────── */

const skillCategories = [
  {
    title: 'Full-stack Dev',
    skills: ['React / Next.js', 'Typescript / Node.js', 'PostgreSQL / MongoDB', 'GraphQL / REST APIs'],
  },
  {
    title: 'AI & Machine Learning',
    skills: ['PyTorch / Scikit-learn', 'LLM Integration', 'Computer Vision', 'Data Engineering'],
  },
  {
    title: 'Architecture',
    skills: ['Scalable Systems', 'Cloud Infrastructure', 'CI/CD Pipelines', 'Technical Design'],
  },
];

/* ───────────────────────────────────────── */
/* 🚀 SKILLS */
/* ───────────────────────────────────────── */

export default function Skills() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="about" className="py-32 bg-[#e4ddd3] text-[#1a1a1a]">
      <div className="container mx-auto px-10">

        {/* 🔥 HEADER (Morph Reveal) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <span className="text-xs uppercase tracking-[0.4em] opacity-40 mb-6 block">
            Capabilities
          </span>

          <motion.h2
            layout
            className="text-5xl sm:text-7xl md:text-9xl tracking-tighter leading-[0.8] font-black"
          >
            <motion.span layout> SOLUTIONS FOR </motion.span>
            <br />
            <motion.span
              layout
              className="italic text-4xl sm:text-6xl md:text-8xl lowercase font-light"
            >
              the digital age
            </motion.span>
          </motion.h2>
        </motion.div>

        {/* 🔥 GRID */}
        <LayoutGroup>
          <div className="grid md:grid-cols-3 gap-16 mb-24">

            {skillCategories.map((cat, i) => {
              const isActive = active === i;

              return (
                <motion.div
                  key={cat.title}
                  layout
                  onHoverStart={() => setActive(i)}
                  onHoverEnd={() => setActive(null)}
                  transition={{ layout: { duration: 0.5, ease: 'easeInOut' } }}
                  className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-500
                    ${isActive ? 'bg-black text-white scale-105 shadow-2xl' : 'bg-transparent'}
                  `}
                >

                  {/* 🟢 Morph Background Glow */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        layoutId="hover-bg"
                        className="absolute inset-0 rounded-2xl bg-black"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                      />
                    )}
                  </AnimatePresence>

                  {/* CONTENT */}
                  <div className="relative z-10">

                    {/* TITLE */}
                    <motion.h3
                      layout
                      className="text-3xl mb-6 font-bold"
                    >
                      {cat.title}
                    </motion.h3>

                    {/* LINE (Morph width) */}
                    <motion.div
                      layout
                      className="h-[2px] bg-black/20 mb-6"
                      animate={{
                        width: isActive ? '100%' : '40%',
                        backgroundColor: isActive ? '#fff' : 'rgba(0,0,0,0.2)',
                      }}
                      transition={{ duration: 0.4 }}
                    />

                    {/* SKILLS */}
                    <ul className="space-y-4">
                      {cat.skills.map((skill, index) => (
                        <motion.li
                          key={skill}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 0.6, y: 0 }}
                          whileHover={{ x: 8, opacity: 1 }}
                          transition={{ delay: index * 0.08 }}
                          className={`text-lg italic transition-all duration-300 ${
                            isActive ? 'opacity-90' : 'opacity-60'
                          }`}
                        >
                          {skill}
                        </motion.li>
                      ))}
                    </ul>

                  </div>
                </motion.div>
              );
            })}

          </div>
        </LayoutGroup>

        {/* 🌟 FALLING TECH PHYSICS ICONS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <span className="text-xs uppercase tracking-[0.35em] font-mono text-[#1a1a1a]/50 block mb-3 font-semibold">
            ✦ Interactive Playground ✦
          </span>
          <h3 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#1a1a1a] uppercase mb-3">
            Tech Stack In Motion
          </h3>
          <p className="text-sm sm:text-base text-[#1a1a1a]/60 max-w-xl mx-auto mb-10 font-serif italic">
            Hover, grab, or toss any sphere to explore my full-stack architecture & AI toolkit.
          </p>

          <FallingTechIcons trigger="hover" gravity={0.7} />
        </motion.div>

      </div>
    </section>
  );
}