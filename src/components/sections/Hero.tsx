'use client';

import React, { useEffect, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import Link from 'next/link';
import { Geologica } from 'next/font/google';
import DownloadResumeButton from '@/components/ui/DownloadResumeButton';

/* ───────────────────────────────────────── */
/* 🔤 FONT SETUP */
/* ───────────────────────────────────────── */

const geologica = Geologica({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
});

/* ───────────────────────────────────────── */
/* 🌍 GREETINGS */
/* ───────────────────────────────────────── */

const GREETINGS = [
  { text: "Hello", color: "#00f0ff" },
  { text: "Hi", color: "#ff2d55" },
  { text: "Namaste", color: "#facc15" },
  { text: "Swagatam", color: "#4ade80" },
  { text: "Bonjour", color: "#a78bfa" },
];

/* ───────────────────────────────────────── */
/* ✨ TAGLINES */
/* ───────────────────────────────────────── */

const TAGLINES = [
  "Turning Ideas Into Scalable Systems",
  "Build > Learn > Repeat",
  "Coffee → Code → Deploy ☕",
  "Creating Impact Through Code",
];

/* ───────────────────────────────────────── */
/* 🔥 Greeting Rotator */
/* ───────────────────────────────────────── */

function GreetingRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % GREETINGS.length);
    }, 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="h-[1.2em] overflow-hidden flex justify-center items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -80, opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6 }}
          style={{ color: GREETINGS[index].color }}
          className="font-black uppercase tracking-tight"
        >
          {GREETINGS[index].text}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/* ───────────────────────────────────────── */
/* 💡 Tagline Rotator */
/* ───────────────────────────────────────── */

function TaglineRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % TAGLINES.length);
    }, 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="h-6 overflow-hidden mt-6">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="text-white/40 text-sm tracking-wide"
        >
          {TAGLINES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

/* ───────────────────────────────────────── */
/* 🌌 Ambient Background */
/* ───────────────────────────────────────── */

function AmbientBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ x: [0, 100, -100, 0], y: [0, -80, 80, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-3xl rounded-full top-1/4 left-1/4"
      />
      <motion.div
        animate={{ x: [0, -120, 120, 0], y: [0, 100, -100, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-3xl rounded-full bottom-1/4 right-1/4"
      />
    </div>
  );
}

/* ───────────────────────────────────────── */
/* 🚀 HERO */
/* ───────────────────────────────────────── */

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center bg-[#080808] text-white overflow-hidden ${geologica.className}`}
    >
      {/* Background */}
      <AmbientBackground />

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto">
        
        <h1
          className="font-black uppercase leading-[0.85] tracking-tight flex flex-col items-center"
          style={{ fontSize: 'clamp(2.5rem, 12vw, 10rem)' }}
        >
          {/* 🌍 Greetings */}
          <div className="overflow-hidden mb-4 md:mb-0">
            <GreetingRotator />
          </div>

          {/* 💻 Outline Text */}
          <div
            className="mt-2 text-transparent break-words w-full"
            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}
          >
            BUILDING <br className="md:hidden" /> SMART SYSTEMS
          </div>
        </h1>

        {/* 🔁 Rotating Taglines */}
        <TaglineRotator />

        {/* CTA */}
        <div className="mt-12 flex flex-wrap gap-4 justify-center items-center">
          <Link
            href="#projects"
            className="text-xs uppercase tracking-[0.3em] text-white/70 hover:text-white transition-all border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 backdrop-blur-md"
          >
            Explore Work →
          </Link>
          <DownloadResumeButton variant="hero" />
        </div>
      </motion.div>
    </section>
  );
}