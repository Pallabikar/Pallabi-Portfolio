'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: 'JA Homes',
    category: 'Real Estate Platform',
    description: 'A modern real estate platform designed to help users find their dream homes with ease, featuring comprehensive property listings and a sleek user interface.',
    image: '/projects/jahomes.png',
    color: '#0f172a', // Deep Slate
    textColor: '#ffffff',
    github: 'https://github.com/infojahomess-star/ja-homes.git',
    live: 'https://jahomess.com/',
  },
  {
    title: 'Omvikrealcon',
    category: 'Luxury Real Estate',
    description: 'A premium real estate platform showcasing heritage and modern construction projects in Odisha, focusing on luxury, quality, and sustainable development.',
    image: '/projects/omvik.png',
    color: '#1a1a1a', // Modern Dark
    textColor: '#ffffff',
    github: 'https://github.com/Pallabikar/illusory-main.git',
    live: 'https://omvikrealcon.com/',
  },
  {
    title: 'Botmate',
    category: 'AI-Powered Digital Marketing',
    description: 'An AI-driven digital marketing agency landing page showcasing tailored strategies, SEO optimization, performance marketing, and custom web experiences.',
    image: '/projects/botmate.png',
    color: '#0f172a', // Deep Slate
    textColor: '#ffffff',
    github: 'https://github.com/contactbotmate-ai/botmate-web.git',
    live: 'https://botmate.co.in/',
  },
  {
    title: 'Bake It Baby',
    category: 'E-commerce / Aesthetic UX',
    description: 'A minimalist, aesthetic bakery platform designed for small moments, featuring an immersive shopping experience and a curated lofi soundtrack.',
    image: '/projects/bake-it-baby.png',
    color: '#fce4ec', // Light Pink
    textColor: '#1a1a1a',
    github: 'https://github.com/Pallabikar/Bake-It-Baby.git',
    live: 'https://bake-it-baby.vercel.app/',
  },
  {
    title: 'Archik Construction',
    category: 'Full-stack Development',
    description: 'A high-performance construction management platform built with Next.js, featuring a custom CMS and optimized search capabilities for architectural visibility.',
    image: '/projects/archik.png',
    color: '#e4ddd3', // Beige
    textColor: '#1a1a1a',
    github: 'https://github.com/Pallabikar/archik-construction.git',
    live: 'https://www.archikconstruction.com',
  },
  {
    title: 'Illusory Design',
    category: 'Frontend Engineering',
    description: 'An immersive digital experience pushing the boundaries of WebGL and motion design to showcase high-end creative studio aesthetics.',
    image: '/projects/illusory.png',
    color: '#d4e4d3', // Soft Green
    textColor: '#1a1a1a',
    github: 'https://github.com/Pallabikar/illusory-main.git',
    live: 'https://www.illusorydesignstudios.com',
  },
  {
    title: 'PallabiX-intellegence',
    category: 'AI / LLM Engineering',
    description: 'An advanced AI assistant designed with real-time search grounding and deterministic logic, providing highly accurate and context-aware responses.',
    image: '/projects/pallabi-x-intellegence.png',
    color: '#0f172a', // Deep Slate / Navy
    textColor: '#ffffff',
    github: 'https://github.com/Pallabikar/PallabiX-intellegence.git',
    live: 'https://pallabi-x-intellegence.vercel.app/',
  },
  {
    title: 'Interview AI',
    category: 'Machine Learning',
    description: 'A comprehensive interview preparation suite utilizing machine learning algorithms to provide real-time feedback and technical skill assessments.',
    image: '/projects/interview.png',
    color: '#f5c7c1', // Accent Pink
    textColor: '#1a1a1a',
    github: 'https://github.com/Pallabikar/interview-ai.git',
    live: 'https://interview-ai-two-beryl.vercel.app',
  },
  {
    title: 'AI T-Shirt Generator',
    category: 'Three.js / Generative AI',
    description: 'An interactive 3D platform where users can design custom t-shirts using AI-generated textures and real-time 3D visualization powered by Three.js.',
    image: '/projects/ai_t_shirt_mockup.png',
    color: '#1a1a1a', // Black
    textColor: '#ffffff',
    github: 'https://github.com/Pallabikar/AI_T_SHIRT-GENERATOR.git',
    live: 'https://ai-t-shirt-generator.vercel.app',
  },
  {
    title: 'Panda-studio',
    category: '3D Digital Studio / React',
    description: 'A cutting-edge 3D digital studio experience built with React and Vite, featuring immersive interactions and high-fidelity visual storytelling.',
    image: '/projects/panda_studio_mockup.png',
    color: '#1a1a1a', // Modern Dark
    textColor: '#ffffff',
    github: 'https://github.com/Pallabikar/Panda-studio.git',
    live: 'https://panda-studio-chi.vercel.app',
  },
];

export default function Projects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${(projects.length - 1) * 100}%`]);
  
  // Background color interpolation
  const backgroundColor = useTransform(
    scrollYProgress,
    projects.map((_, i) => i / (projects.length - 1)),
    projects.map((p) => p.color)
  );

  return (
    <section ref={targetRef} id="projects" className="relative h-[800vh] md:h-[800vh] antialiased">
      <motion.div 
        style={{ backgroundColor: isMobile ? 'transparent' : backgroundColor }}
        className="md:sticky top-0 flex h-auto md:h-screen items-start md:items-center overflow-visible md:overflow-hidden transition-colors duration-700 bg-[#1a1a1a]"
      >
        <motion.div 
          style={{ x: isMobile ? 0 : x }} 
          className="flex flex-col md:flex-row gap-0 w-full"
        >
          {projects.map((project, index) => (
            <div 
              key={project.title} 
              className="group relative min-h-screen md:h-screen w-full md:w-screen flex-shrink-0 flex items-center justify-center p-6 md:p-20"
              style={{ 
                color: project.textColor,
                backgroundColor: isMobile ? project.color : 'transparent' 
              }}
            >
              <div className="container mx-auto grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Content */}
                <div className="order-2 lg:order-1 text-center lg:text-left">
                  <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="block font-sans text-[10px] md:text-xs uppercase tracking-[0.4em] opacity-40 mb-4"
                  >
                    {project.category}
                  </motion.span>
                  <motion.h3 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl sm:text-5xl md:text-8xl font-heading mb-6 md:mb-8 tracking-tighter"
                  >
                    {project.title}
                  </motion.h3>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-serif italic text-lg md:text-2xl opacity-60 mb-8 md:mb-12 max-w-lg mx-auto lg:mx-0"
                  >
                    {project.description}
                  </motion.p>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center lg:justify-start"
                  >
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center lg:justify-start gap-2 text-[10px] md:text-xs uppercase tracking-widest font-bold border-b border-current pb-1 hover:opacity-50 transition-opacity"
                    >
                      Visit Project <ExternalLink size={14} />
                    </a>
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center lg:justify-start gap-2 text-[10px] md:text-xs uppercase tracking-widest font-bold border-b border-current pb-1 hover:opacity-50 transition-opacity"
                    >
                      Source Code <Github size={14} />
                    </a>
                  </motion.div>
                </div>

                {/* Image */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="order-1 lg:order-2 relative aspect-[16/10] w-full bg-white/5 rounded-sm overflow-hidden shadow-2xl"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority={index === 0}
                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </motion.div>
              </div>

              {/* Number Indicator */}
              <div className="absolute top-6 right-6 md:top-10 md:right-10 font-heading text-2xl md:text-4xl opacity-10">
                0{index + 1}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}


