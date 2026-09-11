'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Cpu, Zap } from 'lucide-react';
import DownloadResumeButton from '@/components/ui/DownloadResumeButton';
import FallingTechIcons from '@/components/FallingTechIcons/FallingTechIcons';
import HorizontalScrollText from '@/components/ui/HorizontalScrollText';

export default function About() {
  return (
    <section id="about" className="relative py-20 bg-[#e4ddd3] text-[#1a1a1a] border-t border-black/5 overflow-hidden">
      
      {/* 🎨 Animated Gradient Backdrop */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-25 blur-3xl"
        animate={{
          background: [
            'radial-gradient(circle at 20% 30%, #ff0080, transparent)',
            'radial-gradient(circle at 80% 70%, #7928ca, transparent)',
            'radial-gradient(circle at 50% 50%, #2afadf, transparent)',
          ],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* 📜 Horizontal Scroll Text Animation (No Background Box) */}
      <div className="w-full">
        <div className="px-10 container mx-auto pt-10">
          <span className="text-xs uppercase tracking-[0.4em] opacity-50 block font-mono font-semibold">
            ✦ About Me ✦
          </span>
        </div>

        <HorizontalScrollText
          headingText="PASSION & purpose"
          subText="Integrated MCA Student & Full-Stack Developer integrating AI/ML intelligence into scalable, user-focused web applications."
        />
      </div>

      <div className="container mx-auto px-10 relative z-10 -mt-20">
        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* Left Column: Summary & Pills */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 border border-black/10 rounded-full text-xs font-semibold">
                <GraduationCap size={15} className="text-emerald-700" /> Integrated MCA (AI/ML)
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 border border-black/10 rounded-full text-xs font-semibold">
                <Code2 size={15} className="text-cyan-700" /> React.js & Python
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 border border-black/10 rounded-full text-xs font-semibold">
                <Cpu size={15} className="text-purple-700" /> AI/ML Integration
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 border border-black/10 rounded-full text-xs font-semibold">
                <Zap size={15} className="text-amber-700" /> Automation Engineer
              </span>
            </div>

            {/* Resume Button */}
            <div>
              <DownloadResumeButton variant="hero" />
            </div>
          </motion.div>

          {/* Right Column: Detailed Story & Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="space-y-10"
          >
            
            {/* Pillar 1 */}
            <div className="relative border-l-2 border-black/15 pl-8 group">
              <h3 className="font-black text-2xl sm:text-3xl tracking-tight mb-3 uppercase flex items-center gap-3">
                <GraduationCap size={24} className="text-emerald-600" />
                ACADEMIC & TECHNICAL FOUNDATION
              </h3>
              <p className="font-sans text-base sm:text-lg leading-relaxed opacity-75">
                Currently pursuing an <strong>Integrated Master of Computer Applications (MCA)</strong> specializing in 
                <strong> Artificial Intelligence and Machine Learning</strong>. I combine rigorous computer science fundamentals with 
                modern web development to build responsive, robust applications powered by <strong>React.js</strong> and <strong>Python</strong>.
              </p>
              <span className="absolute left-0 top-0 h-full w-[2.5px] bg-gradient-to-b from-emerald-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition duration-500" />
            </div>

            {/* Pillar 2 */}
            <div className="relative border-l-2 border-black/15 pl-8 group">
              <h3 className="font-black text-2xl sm:text-3xl tracking-tight mb-3 uppercase flex items-center gap-3">
                <Cpu size={24} className="text-purple-600" />
                INTEGRATING AI/ML INTO WEB SYSTEMS
              </h3>
              <p className="font-sans text-base sm:text-lg leading-relaxed opacity-75">
                I focus on closing the gap between raw machine learning algorithms and intuitive user interfaces. 
                By embedding predictive models and intelligent features directly into scalable full-stack web architectures, 
                I create web solutions that are as smart as they are accessible.
              </p>
              <span className="absolute left-0 top-0 h-full w-[2.5px] bg-gradient-to-b from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition duration-500" />
            </div>

            {/* Pillar 3 */}
            <div className="relative border-l-2 border-black/15 pl-8 group">
              <h3 className="font-black text-2xl sm:text-3xl tracking-tight mb-3 uppercase flex items-center gap-3">
                <Zap size={24} className="text-amber-600" />
                AUTOMATION & SCALABILITY PHILOSOPHY
              </h3>
              <p className="font-sans text-base sm:text-lg leading-relaxed opacity-75">
                Automation is key to modern efficiency. Whether it's streamlining data pipelines, automating repetitive workflows, 
                or crafting clean, modular code bases, my goal is to deliver software that scales effortlessly while maintaining a superior user experience.
              </p>
              <span className="absolute left-0 top-0 h-full w-[2.5px] bg-gradient-to-b from-amber-500 to-orange-500 opacity-0 group-hover:opacity-100 transition duration-500" />
            </div>

          </motion.div>

        </div>

        {/* 🌟 FALLING TECH PHYSICS ICONS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-28 text-center"
        >
          <span className="text-xs uppercase tracking-[0.35em] font-mono text-[#1a1a1a]/50 block mb-3 font-semibold">
            ✦ Interactive Toolkit ✦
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