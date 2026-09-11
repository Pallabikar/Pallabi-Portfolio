'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface HorizontalScrollTextProps {
  headingText?: string;
  subText?: string;
}

export default function HorizontalScrollText({
  headingText = "PASSION & purpose",
  subText = "Integrated MCA Student & Full-Stack Developer integrating AI/ML intelligence into scalable, user-focused web applications."
}: HorizontalScrollTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Calculate horizontal translation based on scroll
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-78%']);

  const wordsHeading = headingText.split(' ');
  const wordsSub = subText.split(' ');

  return (
    <div ref={containerRef} className="relative h-[240vh] w-full">
      {/* Sticky Container - No background box */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden pointer-events-none">
        <motion.div
          style={{ x }}
          className="flex items-center whitespace-nowrap gap-8 sm:gap-12 pl-[5vw] pr-[30vw] select-none"
        >
          {/* Heading Words */}
          <div className="flex items-center gap-4 sm:gap-6">
            {wordsHeading.map((word, wIdx) => (
              <span
                key={`h-${wIdx}`}
                className="inline-flex text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-black uppercase tracking-tighter text-[#1a1a1a] leading-none"
              >
                {word.split('').map((char, cIdx) => (
                  <AnimatedChar
                    key={`h-${wIdx}-${cIdx}`}
                    char={char}
                    index={wIdx * 10 + cIdx}
                    progress={scrollYProgress}
                  />
                ))}
              </span>
            ))}
          </div>

          {/* Separator Accent */}
          <span className="text-3xl sm:text-5xl md:text-7xl font-mono text-purple-600 px-4">
            ✦
          </span>

          {/* Subtext Paragraph Words */}
          <div className="flex items-center gap-3 sm:gap-5">
            {wordsSub.map((word, wIdx) => (
              <span
                key={`s-${wIdx}`}
                className="inline-flex text-2xl sm:text-4xl md:text-6xl font-serif italic text-[#1a1a1a]/85 font-normal leading-none"
              >
                {word.split('').map((char, cIdx) => (
                  <AnimatedChar
                    key={`s-${wIdx}-${cIdx}`}
                    char={char}
                    index={100 + wIdx * 8 + cIdx}
                    progress={scrollYProgress}
                  />
                ))}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function AnimatedChar({ char, index, progress }: { char: string; index: number; progress: any }) {
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  // Deterministic pseudo-random offsets based on character index
  const r1 = Math.sin(index * 12.9898) * 100;
  const r2 = Math.cos(index * 4.1414) * 20;

  const y = useTransform(progress, [0, 0.15, 0.85, 1], [r1, 0, 0, -r1]);
  const rotate = useTransform(progress, [0, 0.15, 0.85, 1], [r2, 0, 0, -r2]);

  if (!isMounted) {
    return <span className="inline-block">{char}</span>;
  }

  return (
    <motion.span
      style={{ y, rotate }}
      className="inline-block"
    >
      {char}
    </motion.span>
  );
}
