'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import FooterBackgroundCanvas from './FooterBackgroundCanvas';

export default function Footer() {

  // 🔥 Liquid cursor motion
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const blobX = useTransform(smoothX, (v) => v - 200);
  const blobY = useTransform(smoothY, (v) => v - 200);

  return (
    <footer 
      className="relative py-24 overflow-hidden bg-[#1a0d1e] text-white"
      onMouseMove={(e) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }}
    >
      {/* 🔮 3D WebGL Halftone Spherical Helix Background */}
      <FooterBackgroundCanvas />

      {/* 🌊 Liquid Blob */}
      <motion.div
        style={{ x: blobX, y: blobY }}
        className="pointer-events-none absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-indigo-500/30 blur-3xl opacity-40"
      />

      {/* 🌊 Noise Overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay bg-[url('/noise.png')]" />

      {/* Massive Marquee */}
      <div className="relative flex overflow-x-hidden border-y border-white/5 py-10 mb-20 group">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="whitespace-nowrap flex"
        >
          {[1, 2, 3, 4].map((i) => (
            <span 
              key={i} 
              className="text-[5rem] sm:text-[8rem] md:text-[15rem] font-heading leading-none px-10 opacity-10 group-hover:opacity-100 transition-opacity duration-1000 select-none"
            >
              LET&apos;S WORK TOGETHER —
            </span>
          ))}
        </motion.div>
      </div>

      <div className="container mx-auto px-10 relative z-10">
        <div className="grid md:grid-cols-2 gap-20 items-end">

          {/* Left */}
          <div>
            <h4 className="font-serif italic text-2xl sm:text-4xl md:text-6xl mb-12 max-w-md">
              Have a project in mind? Let&apos;s talk.
            </h4>

            <a 
              href="mailto:kpallabi918@gmail.com" 
              className="relative text-xl sm:text-2xl md:text-4xl font-heading tracking-tight border-b-2 border-accent-pink pb-2 hover:text-accent-pink transition-colors group break-words"
            >
              kpallabi918@gmail.com

              {/* 🌊 Liquid underline */}
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-accent-pink scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></span>
            </a>
          </div>

          {/* Right */}
          <div className="flex flex-col items-start md:items-end gap-10">

            <div className="flex gap-10 text-[10px] uppercase tracking-[0.3em] font-sans text-white/40 flex-wrap">

              {[
                { name: 'Instagram', link: '#' },
                { name: 'LinkedIn', link: 'https://www.linkedin.com/in/pallabikar7890' },
                { name: 'Twitter / X', link: '#' },
                { name: 'GitHub', link: 'https://github.com/Pallabikar' },
                { name: 'Vercel', link: 'https://vercel.com/pallabis-projects' },
              ].map((item) => (
                <a 
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative hover:text-white transition-colors group"
                  aria-label={`Follow on ${item.name}`}
                >
                  {item.name}

                  {/* 🌊 Liquid hover glow */}
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/10 blur-lg transition duration-500"></span>
                </a>
              ))}

            </div>

            <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">
              © {new Date().getFullYear()} PALLABI KAR. ALL RIGHTS RESERVED.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}