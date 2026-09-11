'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import DownloadResumeButton from '@/components/ui/DownloadResumeButton';

const navItems = [
  { name: 'Home', href: '#home', num: '①' },
  { name: 'Projects', href: '#projects', num: '②' },
  { name: 'About', href: '#about', num: '③' },
  { name: 'Contact', href: '#contact', num: '④' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    window.dispatchEvent(new CustomEvent('trigger-portal'));
    if (href.startsWith('#')) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-[100] transition-all duration-300',
        isScrolled ? 'py-4' : 'py-8'
      )}
    >
      <div className="container mx-auto px-10 flex justify-between items-center">
        <Link 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="text-2xl font-heading tracking-tighter mix-blend-difference text-white"
          aria-label="Pallabi Kar Portfolio Home"
        >
          PALLABI.
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-[10px] uppercase tracking-[0.2em] font-sans text-white/50 hover:text-white transition-all duration-500 relative group flex items-start gap-1"
            >
              <span className="text-[8px] text-white/30 group-hover:text-accent-pink transition-colors">{item.num}</span>
              {item.name}
            </Link>
          ))}
          <DownloadResumeButton variant="navbar" />
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} /> : <div className="flex flex-col gap-1"><div className="w-6 h-px bg-white" /><div className="w-4 h-px bg-white self-end" /></div>}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-[#0A0A0A] z-[110] flex flex-col justify-center items-center gap-8 md:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-5xl font-heading tracking-tighter hover:text-accent-pink transition-colors"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.num} {item.name}
              </Link>
            ))}
            <DownloadResumeButton variant="hero" className="mt-4" />
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-10 right-10 text-white"
            >
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

