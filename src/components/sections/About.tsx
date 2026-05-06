'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="relative py-32 bg-[#e4ddd3] text-[#1a1a1a] border-t border-black/5 overflow-hidden">
      
      {/* 🎨 Animated Gradient Background */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-30 blur-3xl"
        animate={{
          background: [
            'radial-gradient(circle at 20% 30%, #ff0080, transparent)',
            'radial-gradient(circle at 80% 70%, #7928ca, transparent)',
            'radial-gradient(circle at 50% 50%, #2afadf, transparent)',
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="container mx-auto px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-start">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="relative text-6xl sm:text-8xl md:text-[10rem] font-heading leading-[0.8] mb-12 tracking-tighter group">
              BEYOND <br />
              <span className="font-serif italic text-5xl sm:text-6xl md:text-8xl lowercase">
                the code
              </span>

              {/* ✨ Gradient shimmer */}
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 blur-xl transition duration-700"></span>
            </h2>

            <p className="font-serif italic text-2xl md:text-3xl opacity-60 max-w-lg mb-12">
              Bridging the gap between robust full-stack architecture and sophisticated machine learning.
            </p>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="space-y-12"
          >
            
            <div className="relative border-l-2 border-black/10 pl-10 group">
              <h3 className="font-heading text-4xl mb-6">PHILOSOPHY</h3>

              <p className="font-sans text-lg leading-relaxed opacity-70">
                I believe that modern software should be as intelligent as it is reliable. My approach 
                blends full-stack engineering discipline with the power of data-driven intelligence, 
                creating systems that learn, adapt, and scale.
              </p>

              {/* 🎨 Gradient accent line */}
              <span className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-pink-500 via-purple-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition duration-500"></span>
            </div>

            <div className="relative border-l-2 border-black/10 pl-10 group">
              <h3 className="font-heading text-4xl mb-6">INTEGRATION</h3>

              <p className="font-sans text-lg leading-relaxed opacity-70">
                Machine learning isn't just a feature—it's the core. By integrating predictive models 
                directly into the application architecture, I build solutions that provide 
                unprecedented value and efficiency.
              </p>

              {/* 🎨 Gradient accent line */}
              <span className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-purple-500 via-cyan-400 to-pink-500 opacity-0 group-hover:opacity-100 transition duration-500"></span>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}