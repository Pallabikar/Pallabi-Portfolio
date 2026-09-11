'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles } from 'lucide-react';

export interface DownloadResumeButtonProps {
  variant?: 'hero' | 'navbar' | 'compact';
  className?: string;
}

export default function DownloadResumeButton({
  variant = 'hero',
  className = '',
}: DownloadResumeButtonProps) {
  const resumeUrl = '/PALLABI_KAR_RESUME.pdf';

  if (variant === 'navbar') {
    return (
      <motion.a
        href={resumeUrl}
        download="PALLABI_KAR_RESUME.pdf"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        className={`relative group inline-flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-sans font-bold text-white bg-black/80 rounded-full overflow-hidden border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.3)] backdrop-blur-md ${className}`}
      >
        {/* Animated Gradient Border Ring */}
        <motion.span
          className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#10b981,#3b82f6,#ec4899,#10b981)] opacity-70 group-hover:opacity-100"
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          style={{ zIndex: 0 }}
        />

        <span className="absolute inset-[1px] bg-[#0c0c0e] rounded-full z-[1]" />

        {/* Shimmer Light Beam */}
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent z-[2]"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <span className="relative z-[3] flex items-center gap-2">
          <motion.div
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Download size={13} className="text-emerald-400 group-hover:text-emerald-300" />
          </motion.div>
          <span className="tracking-widest text-emerald-300">RESUME</span>
        </span>
      </motion.a>
    );
  }

  // Hero / Prominent Ultra-Animated Variant
  return (
    <div className={`relative inline-block group ${className}`}>
      {/* 🔮 Pulsing Ambient Glow Aura */}
      <motion.div
        className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-purple-600 opacity-60 blur-lg group-hover:opacity-100 group-hover:blur-xl transition duration-500"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.5, 0.85, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* 🚀 Main Button */}
      <motion.a
        href={resumeUrl}
        download="PALLABI_KAR_RESUME.pdf"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.93 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        className="relative inline-flex items-center gap-3 px-9 py-4 text-xs uppercase tracking-[0.3em] font-sans font-black text-white bg-[#09090b] rounded-full overflow-hidden border border-emerald-400/40 shadow-2xl z-10 cursor-pointer"
      >
        {/* 🌈 Continuous Spinning Conic Border */}
        <motion.span
          className="absolute inset-[-200%] bg-[conic-gradient(from_0deg,#10b981,#06b6d4,#8b5cf6,#ec4899,#10b981)] opacity-70 group-hover:opacity-100"
          animate={{ rotate: 360 }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
          style={{ zIndex: 0 }}
        />

        {/* Inner Dark Core */}
        <span className="absolute inset-[1.5px] bg-[#0c0c0e] rounded-full z-[1] group-hover:bg-[#121218] transition-colors" />

        {/* ⚡ Sweeping Shimmer Beam */}
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent z-[2]"
          animate={{ x: ['-120%', '220%'] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Button Content */}
        <span className="relative z-[3] flex items-center gap-3">
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center justify-center p-1.5 rounded-full bg-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition-colors"
          >
            <Download size={15} />
          </motion.div>

          <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-emerald-300 group-hover:from-emerald-300 group-hover:to-cyan-300 transition-colors">
            Download Resume
          </span>

          <Sparkles size={14} className="text-amber-400 animate-pulse ml-1" />
        </span>
      </motion.a>
    </div>
  );
}
