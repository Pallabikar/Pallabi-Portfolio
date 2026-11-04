'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import DepthGalleryCanvas, { ProjectData } from './DepthGalleryCanvas';

const projects: ProjectData[] = [
  {
    title: 'Sports Festival India',
    category: 'Full-stack Event Platform',
    description: "Official digital portal for India's Biggest Sports Festival by All Odisha Gym Association. Features national championship registrations, athlete onboarding, event schedules, and dynamic ticketing.",
    image: '/images/sportsfestival.png',
    color: '#f97316',
    bgColor: '#140c06',
    blob1Color: '#7c2d12',
    blob2Color: '#ea580c',
    github: 'https://github.com/sportsfestivalindia-boop/event-website.git',
    live: 'https://sportsfestivalindia.com/',
  },
  {
    title: 'Illusory Design',
    category: 'Frontend Engineering',
    description: 'An immersive digital experience pushing the boundaries of WebGL and motion design to showcase high-end creative studio aesthetics.',
    image: '/images/illusory.png',
    color: '#10b981',
    bgColor: '#0a1913',
    blob1Color: '#064e3b',
    blob2Color: '#059669',
    github: 'https://github.com/Pallabikar/illusory-main.git',
    live: 'https://www.illusorydesignstudios.com',
  },
  {
    title: 'Omvikrealcon',
    category: 'Luxury Real Estate',
    description: 'A premium real estate platform showcasing heritage and modern construction projects in Odisha, focusing on luxury, quality, and sustainable development.',
    image: '/images/omvik.png',
    color: '#9ca3af',
    bgColor: '#111827',
    blob1Color: '#374151',
    blob2Color: '#6b7280',
    github: 'https://github.com/Pallabikar/illusory-main.git',
    live: 'https://omvikrealcon.com/',
  },
  {
    title: 'Archik Construction',
    category: 'Full-stack Development',
    description: 'A high-performance construction management platform built with Next.js, featuring a custom CMS and optimized search capabilities for architectural visibility.',
    image: '/images/archik.png',
    color: '#f59e0b',
    bgColor: '#171412',
    blob1Color: '#78350f',
    blob2Color: '#d97706',
    github: 'https://github.com/Pallabikar/archik-construction.git',
    live: 'https://www.archikconstruction.com',
  },
  {
    title: 'Codename Sanskruti',
    category: 'Heritage & Real Estate',
    description: 'A distinctive real estate and cultural landmark platform designed to showcase premium residential developments with traditional elegance.',
    image: '/images/sanskruti.png',
    color: '#e11d48',
    bgColor: '#1a0b12',
    blob1Color: '#881337',
    blob2Color: '#be123c',
    github: 'https://github.com/Pallabikar/Codename-Sanskruti.git',
    live: 'https://www.sanskruti.ind.in/',
  },
  {
    title: 'Botmate',
    category: 'AI-Powered Digital Marketing',
    description: 'An AI-driven digital marketing agency landing page showcasing tailored strategies, SEO optimization, performance marketing, and custom web experiences.',
    image: '/images/botmate.png',
    color: '#6366f1',
    bgColor: '#090d16',
    blob1Color: '#1e1b4b',
    blob2Color: '#4f46e5',
    github: 'https://github.com/contactbotmate-ai/botmate-web.git',
    live: 'https://botmate.co.in/',
  },
  {
    title: 'Manakatha Event',
    category: 'Event Management Platform',
    description: 'A dynamic event management and ticketing platform designed for seamless booking, event discovery, and interactive user experiences.',
    image: '/images/manakatha.png',
    color: '#a855f7',
    bgColor: '#14091f',
    blob1Color: '#581c87',
    blob2Color: '#9333ea',
    github: 'https://github.com/Pallabikar/manakatha-event.git',
    live: 'https://manakatha-event.vercel.app/',
  },
  {
    title: 'AI T-Shirt Generator',
    category: 'Three.js / Generative AI',
    description: 'An interactive 3D platform where users can design custom t-shirts using AI-generated textures and real-time 3D visualization powered by Three.js.',
    image: '/images/ai_t_shirt_mockup.png',
    color: '#38bdf8',
    bgColor: '#091524',
    blob1Color: '#0f172a',
    blob2Color: '#0284c7',
    github: 'https://github.com/Pallabikar/AI_T_SHIRT-GENERATOR.git',
    live: 'https://ai-t-shirt-generator.vercel.app',
  },
  {
    title: 'Interview AI',
    category: 'Machine Learning',
    description: 'A comprehensive interview preparation suite utilizing machine learning algorithms to provide real-time feedback and technical skill assessments.',
    image: '/images/interview.png',
    color: '#ec4899',
    bgColor: '#1f131a',
    blob1Color: '#701a75',
    blob2Color: '#db2777',
    github: 'https://github.com/Pallabikar/interview-ai.git',
    live: 'https://interview-ai-two-beryl.vercel.app',
  },
  {
    title: 'PallabiX-intellegence',
    category: 'AI / LLM Engineering',
    description: 'An advanced AI assistant designed with real-time search grounding and deterministic logic, providing highly accurate and context-aware responses.',
    image: '/images/pallabi-x-intellegence.png',
    color: '#8b5cf6',
    bgColor: '#0c0a21',
    blob1Color: '#312e81',
    blob2Color: '#7c3aed',
    github: 'https://github.com/Pallabikar/PallabiX-intellegence.git',
    live: 'https://pallabi-x-intellegence.vercel.app/',
  },
  {
    title: 'Bake It Baby',
    category: 'E-commerce / Aesthetic UX',
    description: 'A minimalist, aesthetic bakery platform designed for small moments, featuring an immersive shopping experience and a curated lofi soundtrack.',
    image: '/images/bake-it-baby.png',
    color: '#f43f5e',
    bgColor: '#1c1017',
    blob1Color: '#831843',
    blob2Color: '#e11d48',
    github: 'https://github.com/Pallabikar/Bake-It-Baby.git',
    live: 'https://bake-it-baby.vercel.app/',
  },
];

export default function Projects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProgress(latest);
    const calculatedIndex = Math.min(
      Math.floor(latest * projects.length),
      projects.length - 1
    );
    if (calculatedIndex !== activeIndex) {
      setActiveIndex(calculatedIndex);
    }
  });

  const activeProject = projects[activeIndex] || projects[0];

  return (
    <section
      ref={targetRef}
      id="projects"
      style={{ height: `${projects.length * 100}vh` }}
      className="relative antialiased bg-[#050508] text-white"
    >
      {/* Sticky WebGL Experience Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        
        {/* Background WebGL 3D Depth Canvas (Desktop & Tablet) */}
        {!isMobile && (
          <DepthGalleryCanvas
            projects={projects}
            scrollProgress={scrollProgress}
          />
        )}

        {/* Section Header */}
        <header className="relative z-20 pt-8 px-6 md:px-16 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            </span>
            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] font-mono text-white/60">
                Selected Works
              </h2>
              <p className="text-sm font-semibold text-white/90">
                Depth Gallery Experience
              </p>
            </div>
          </div>

          {/* Project Counter */}
          <div className="font-mono text-sm tracking-widest px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
            <span className="text-purple-400 font-bold">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-white/40"> / {String(projects.length).padStart(2, '0')}</span>
          </div>
        </header>

        {/* Main Content Layout */}
        <div className="relative z-20 flex-1 container mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 items-center pointer-events-none">
          
          {/* Left Column: Interactive Typography & Details */}
          <div className="lg:col-span-6 pointer-events-auto space-y-6 max-w-xl">
            <motion.div
              key={activeProject.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="space-y-4"
            >
              {/* Category Tag */}
              <span className="inline-block px-3 py-1 text-[11px] font-mono uppercase tracking-widest rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-purple-300">
                {activeProject.category}
              </span>

              {/* Title */}
              <h3 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-white via-white/90 to-white/60 bg-clip-text text-transparent">
                {activeProject.title}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base md:text-lg text-white/70 font-light leading-relaxed backdrop-blur-sm bg-black/20 p-4 rounded-xl border border-white/5">
                {activeProject.description}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={activeProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-purple-400 hover:text-black transition-all shadow-lg hover:shadow-purple-500/25 active:scale-95"
                >
                  <span>Visit Live Demo</span>
                  <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-6 py-3 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/15 transition-all active:scale-95"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Mobile Image Fallback Card */}
          {isMobile && (
            <div className="lg:col-span-6 pointer-events-auto mt-6">
              <motion.div
                key={activeProject.image}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
              >
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          )}
        </div>

        {/* Bottom Bar: Progress Indicator & Dots */}
        <footer className="relative z-20 pb-8 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4 pointer-events-auto">
          {/* Timeline Dots Nav */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full py-2">
            {projects.map((proj, idx) => (
              <button
                key={proj.title}
                onClick={() => {
                  if (targetRef.current) {
                    const totalHeight = targetRef.current.clientHeight - window.innerHeight;
                    const targetScroll = (idx / (projects.length - 1)) * totalHeight + targetRef.current.offsetTop;
                    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                  }
                }}
                className={`group relative h-2 rounded-full transition-all duration-500 ${
                  idx === activeIndex
                    ? 'w-10 bg-purple-400'
                    : 'w-2 bg-white/20 hover:bg-white/50'
                }`}
                title={proj.title}
              >
                {/* Tooltip on hover */}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block text-[10px] font-mono whitespace-nowrap px-2 py-1 rounded bg-black/80 text-white border border-white/10 pointer-events-none">
                  {proj.title}
                </span>
              </button>
            ))}
          </div>

          {/* Scroll Down Prompt */}
          <div className="flex items-center gap-2 text-xs font-mono text-white/40 uppercase tracking-widest">
            <span>Scroll depth</span>
            <ArrowRight className="w-3 h-3 animate-pulse" />
          </div>
        </footer>

      </div>
    </section>
  );
}



