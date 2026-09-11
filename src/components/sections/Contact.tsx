'use client';

import React from 'react';
import { motion } from 'framer-motion';

const contactLinks = [
  { name: 'Instagram', href: '#' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/pallabikar7890' },
  { name: 'Twitter / X', href: '#' },
  { name: 'GitHub', href: 'https://github.com/Pallabikar' },
  { name: 'Vercel', href: 'https://vercel.com/pallabis-projects' },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-[#1a0d1e] text-white overflow-hidden">
      
      {/* 🔥 Grain Overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay bg-[url('/noise.png')]" />

      {/* 🔥 Gradient Glow */}
      <div className="pointer-events-none absolute inset-0 opacity-20 blur-3xl">
        <div className="w-full h-full bg-gradient-to-r from-purple-500/20 via-transparent to-pink-500/20 animate-pulse" />
      </div>

      <div className="container mx-auto px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <span className="font-sans text-xs uppercase tracking-[0.4em] opacity-40 mb-10 block">
              Collaboration
            </span>

            <h2 className="text-6xl sm:text-8xl md:text-[10rem] font-heading leading-[0.8] mb-8 tracking-tighter mix-blend-difference">
              LET&apos;S <br />
              <span className="font-serif italic text-5xl sm:text-6xl md:text-8xl lowercase">
                integrate
              </span>
            </h2>

            <div className="space-y-4 max-w-lg">
              <p className="text-base sm:text-lg text-white/80 font-sans leading-relaxed">
                Building something with automation, AI, or a full stack product? I&apos;d like to hear about it.
              </p>
              <p className="text-xs sm:text-sm text-purple-300/90 font-mono leading-relaxed border-l-2 border-purple-400/50 pl-4 py-1">
                Currently open to full stack, Python automation, and early AI engineering roles or collaborations.
              </p>
            </div>
          </motion.div>

          <div className="flex flex-col justify-end space-y-12 md:space-y-20">
            
            {/* Email */}
            <div className="space-y-4">
              <span className="font-sans text-[10px] uppercase tracking-widest text-white/30">
                Direct Link
              </span>

              <a 
                href="mailto:kpallabi918@gmail.com" 
                className="block text-2xl sm:text-4xl md:text-6xl font-heading tracking-tight hover:text-accent-pink transition-colors border-b border-white/10 pb-4 relative group break-words"
              >
                kpallabi918@gmail.com

                {/* 🔥 Hover Glow Line */}
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500"></span>
              </a>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 gap-10">
              {contactLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative font-serif italic text-2xl md:text-3xl opacity-60 hover:opacity-100 transition-all duration-500 group"
                >
                  {link.name}

                  {/* 🔥 Underline Animation */}
                  <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500"></span>

                  {/* 🔥 Blend Hover Effect */}
                  <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 blur-xl transition duration-500 mix-blend-overlay"></span>
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}