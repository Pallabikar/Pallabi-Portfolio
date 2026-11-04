'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Code2, 
  Cpu, 
  Zap, 
  Sparkles, 
  ArrowUpRight, 
  Layers, 
  Activity,
  Terminal,
  CheckCircle2
} from 'lucide-react';
import DownloadResumeButton from '@/components/ui/DownloadResumeButton';
import FallingTechIcons from '@/components/FallingTechIcons/FallingTechIcons';

const pillars = [
  {
    icon: GraduationCap,
    iconColor: 'text-emerald-400',
    borderColor: 'group-hover:border-emerald-500/40',
    accentGradient: 'from-emerald-500/20 to-transparent',
    title: 'Academic & AI/ML Depth',
    tag: 'Specialization',
    description:
      'Pursuing an Integrated Master of Computer Applications (MCA) focused on AI & ML. Combining mathematical foundations, neural models, and PyTorch pipelines with rigorous computer science theory.',
  },
  {
    icon: Cpu,
    iconColor: 'text-purple-400',
    borderColor: 'group-hover:border-purple-500/40',
    accentGradient: 'from-purple-500/20 to-transparent',
    title: 'AI Grounding & Full-Stack Systems',
    tag: 'Engineering',
    description:
      'Bridging standalone AI models with responsive web architectures. Integrating LLM reasoning, RAG search grounding, and predictive analytics into production-grade Next.js applications.',
  },
  {
    icon: Zap,
    iconColor: 'text-amber-400',
    borderColor: 'group-hover:border-amber-500/40',
    accentGradient: 'from-amber-500/20 to-transparent',
    title: 'Automation & Kinetic Motion',
    tag: 'Philosophy',
    description:
      'Eliminating friction with automated Python workflows and streamlined pipelines, while delivering tactile 60 FPS motion and WebGL experiences that captivate users.',
  },
];

const highlights = [
  { value: '11+', label: 'Shipped Projects & Live Apps', detail: 'Real-world platforms' },
  { value: 'AI / ML', label: 'Integrated MCA Specialization', detail: 'Machine learning depth' },
  { value: '60 FPS', label: 'WebGL & Kinetic Motion', detail: 'Hardware-accelerated UI' },
  { value: 'Full-Stack', label: 'End-to-End Architecture', detail: 'From model to production' },
];

const marqueeItems = [
  'INTEGRATED MCA (AI/ML)',
  'REACT 19 & NEXT.JS',
  'PYTHON & PYTORCH',
  'THREE.JS & WEBGL',
  'LLM GROUNDING & RAG',
  'SYSTEM ARCHITECTURE',
  'AUTOMATION WORKFLOWS',
  'REST & GRAPHQL APIS',
  'DETERMINISTIC AI SYSTEMS',
];

export default function About() {
  return (
    <section 
      id="about" 
      className="relative py-28 bg-[#07070b] text-white overflow-hidden border-t border-white/5"
    >
      {/* 🌌 Animated Ambient Radial Mesh Lights */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[15%] left-[10%] w-[550px] h-[550px] rounded-full bg-purple-600/15 blur-[130px]"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            x: [0, -50, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[40%] -right-[10%] w-[600px] h-[600px] rounded-full bg-cyan-600/15 blur-[140px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 30, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-[10%] left-[25%] w-[500px] h-[500px] rounded-full bg-pink-600/10 blur-[130px]"
        />
        {/* Subtle noise grain */}
        <div className="absolute inset-0 opacity-[0.035] mix-blend-overlay bg-[url('/noise.png')] pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 sm:px-10 relative z-10">

        {/* ✦ Top Eyebrow & Header ✦ */}
        <div className="max-w-4xl space-y-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-inner"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span className="text-xs uppercase tracking-[0.35em] font-mono font-semibold text-purple-200">
              ✦ About Me ✦
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase leading-[0.95]"
          >
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">Intelligence</span> into scalable digital experiences.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/70 max-w-2xl font-light leading-relaxed"
          >
            Integrated MCA (AI/ML) candidate blending computational machine learning with modern full-stack craftsmanship, 3D WebGL motion, and automated architectures.
          </motion.p>
        </div>

      </div>

      {/* 🚀 Awwwards-style Kinetic Infinite Ribbon */}
      <div className="relative border-y border-white/10 py-4 my-10 bg-white/[0.02] backdrop-blur-sm overflow-hidden select-none">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          className="whitespace-nowrap flex items-center gap-8 w-max"
        >
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="flex items-center gap-8 text-xs sm:text-sm font-mono tracking-[0.25em] text-white/50 uppercase">
              <span>{item}</span>
              <span className="text-purple-400/80">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="container mx-auto px-6 sm:px-10 relative z-10 pt-6">

        {/* 🍱 Modern Bento Grid Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">

          {/* Left Large Bento Card: Persona & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative p-8 sm:p-12 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl flex flex-col justify-between overflow-hidden group hover:border-purple-500/30 transition-all duration-500 shadow-2xl"
          >
            {/* Ambient card top-right glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/20 transition-all duration-700" />

            <div className="space-y-6 relative z-10">
              
              {/* Availability Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                <span>Available for Full-Stack & AI Roles</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1">
                  Pallabi Kar
                </h3>
                <p className="text-sm font-mono text-purple-300 uppercase tracking-widest">
                  Integrated MCA Scholar • Full-Stack & AI Engineer
                </p>
              </div>

              <div className="space-y-4 text-white/80 font-light leading-relaxed text-sm sm:text-base">
                <p>
                  I specialize in closing the divide between theoretical computational intelligence and polished, production-grade web systems. Pursuing an <strong className="text-white font-semibold">Integrated Master of Computer Applications (MCA)</strong> specializing in <strong className="text-white font-semibold">Artificial Intelligence & Machine Learning</strong>, I build applications where algorithmic rigor meets refined user experiences.
                </p>
                <p>
                  From engineering large-scale event web platforms like <span className="text-white font-semibold underline decoration-orange-500/60 underline-offset-4">Sports Festival India</span> to constructing deterministic AI search assistants and 3D WebGL depth galleries, I focus on software that is robust, performant, and intuitive.
                </p>
              </div>

              {/* Skills Tags */}
              <div className="pt-2 flex flex-wrap gap-2">
                {[
                  'Integrated MCA (AI/ML)',
                  'React 19 & Next.js',
                  'Python & PyTorch',
                  'Deterministic AI / RAG',
                  'Three.js & WebGL',
                  'FastAPI & Node.js',
                  'PostgreSQL & MongoDB',
                  'Automation Engineering',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-mono text-white/80 hover:bg-white/[0.1] hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

            {/* CTAs */}
            <div className="pt-10 flex flex-wrap items-center gap-4 relative z-10">
              <DownloadResumeButton variant="hero" />

              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/15 text-xs font-semibold uppercase tracking-widest text-white transition-all shadow-lg active:scale-95"
              >
                <span>Explore Works (11)</span>
                <ArrowUpRight className="w-4 h-4 text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

          </motion.div>

          {/* Right Bento Card: 3 Core Technical Pillars */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.15 }}
                  className={`relative p-6 sm:p-7 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl flex-1 group ${pillar.borderColor} transition-all duration-500 overflow-hidden shadow-xl hover:translate-y-[-2px]`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${pillar.accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-2xl bg-white/[0.06] border border-white/10">
                        <Icon className={`w-5 h-5 ${pillar.iconColor}`} />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/50">
                        {pillar.tag}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white tracking-tight uppercase group-hover:text-purple-200 transition-colors">
                      {pillar.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* 📊 Key Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-lg hover:border-white/20 transition-all text-center space-y-2 group"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight bg-gradient-to-r from-white via-white/90 to-purple-300 bg-clip-text text-transparent group-hover:scale-105 transition-transform">
                {item.value}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/90">
                {item.label}
              </div>
              <div className="text-[11px] font-mono text-white/40">
                {item.detail}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 🌟 Interactive Physics Tech Toolkit */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-6 sm:p-10 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl relative overflow-hidden shadow-2xl"
        >
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <span className="text-xs uppercase tracking-[0.35em] font-mono text-purple-300/80 block font-semibold">
              ✦ Interactive Physics Toolkit ✦
            </span>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white uppercase">
              Tech Stack In Motion
            </h3>
            <p className="text-xs sm:text-sm text-white/60 font-serif italic">
              Hover, grab, or toss any sphere to explore my full-stack architecture & AI toolkit.
            </p>
          </div>

          <FallingTechIcons trigger="hover" gravity={0.7} />
        </motion.div>

      </div>
    </section>
  );
}
