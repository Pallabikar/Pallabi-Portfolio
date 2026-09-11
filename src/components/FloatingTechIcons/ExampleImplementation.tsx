'use client';

import React, { Suspense } from 'react';
import FloatingTechIcons from './FloatingTechIcons';
import { useFloatingTech } from '@/hooks/useFloatingTech';
import styles from './FloatingTechIcons.module.css';

function SkeletonLoader() {
  return (
    <div className={styles.container}>
      <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm animate-pulse">
        Loading Tech Stack...
      </div>
    </div>
  );
}

export function HeroWithTechStack() {
  const { isMobile } = useFloatingTech();

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-6">
          Full Stack Developer & AI Engineer
        </h1>
        <p className="text-slate-400 text-lg mb-8">
          Building scalable, intelligent, and high-performance web applications.
        </p>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:opacity-90 transition">
            View My Work
          </button>
          <button className="px-6 py-3 border border-slate-700 text-slate-200 rounded-lg font-semibold hover:bg-slate-800 transition">
            Get In Touch
          </button>
        </div>
      </div>

      <div className="flex justify-center items-center">
        <Suspense fallback={<SkeletonLoader />}>
          <FloatingTechIcons
            size={isMobile ? 'small' : 'large'}
            speed={1.2}
            interactive={true}
          />
        </Suspense>
      </div>
    </section>
  );
}

export function TechStackShowcase() {
  const { isMobile } = useFloatingTech({
    preset: 'fullStack',
    speed: 1,
  });

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">
          My Technology Stack
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          A curated collection of tools and technologies I use to build exceptional digital experiences.
        </p>
      </div>

      <Suspense fallback={<SkeletonLoader />}>
        <FloatingTechIcons
          size={isMobile ? 'medium' : 'large'}
          speed={0.9}
          interactive={!isMobile}
        />
      </Suspense>
    </section>
  );
}

export default function ExampleImplementation() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-12">
      <HeroWithTechStack />
      <hr className="my-16 border-slate-800" />
      <TechStackShowcase />
    </div>
  );
}
