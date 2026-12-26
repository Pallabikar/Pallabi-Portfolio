'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';

const SESSION_KEY = 'pallabi_loader_seen';

function getCaption(progress: number): string {
  if (progress < 25) return 'Cooker pe code chadha hai';
  if (progress < 55) return '1 seeti...';
  if (progress < 88) return 'BOOM! Sab bahar aa gaye';
  return 'Deploy ho gaya!';
}

export default function Preloader() {
  const [shouldShow, setShouldShow] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPageReady, setIsPageReady] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);

  // Finish and fade out
  const finishLoader = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setProgress(100);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        setShouldShow(false);
      }, 650);
    }, 350);
  }, []);

  // Check sessionStorage, reduced motion, and page readiness
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        return;
      }
    } catch {
      // ignore
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsReducedMotion(reduced);
    setShouldShow(true);

    if (document.readyState === 'complete') {
      setIsPageReady(true);
    } else {
      const onLoad = () => setIsPageReady(true);
      window.addEventListener('load', onLoad, { once: true });
      return () => window.removeEventListener('load', onLoad);
    }
  }, []);

  // Fallback timer for reduced motion or if video fails
  useEffect(() => {
    if (!shouldShow) return;
    if (!isReducedMotion && !videoFailed) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 99) {
          clearInterval(interval);
          return 99;
        }
        return Math.min(prev + 4, 99);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [shouldShow, isReducedMotion, videoFailed]);

  // When progress reaches 99 and page is ready, complete to 100 and fade out
  useEffect(() => {
    if (!shouldShow) return;
    if (progress >= 99 && isPageReady) {
      finishLoader();
    }
  }, [shouldShow, progress, isPageReady, finishLoader]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    const ratio = video.currentTime / video.duration;
    const next = Math.min(Math.floor(ratio * 99), 99);
    setProgress((prev) => (next > prev ? next : prev));
  };

  const handleVideoEnded = () => {
    setProgress(99);
    if (isPageReady) {
      finishLoader();
    }
  };

  const handleVideoError = () => {
    setVideoFailed(true);
    finishLoader();
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  if (!shouldShow) return null;

  const caption = getCaption(progress);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] bg-[#0b070e] text-white flex items-center justify-center overflow-hidden"
        >
          {/* Decorative CSS border-image frame (no fill, thinner on mobile) */}
          <div
            className="relative w-full h-full flex items-center justify-center border-[18px] sm:border-[34px] md:border-[48px] border-transparent box-border"
            style={{
              borderImageSource: 'url(/border.png)',
              borderImageSlice: 120,
              borderImageRepeat: 'round',
            }}
          >
            {/* Media Container */}
            <div className="relative w-full h-full bg-[#0b070e] overflow-hidden flex items-center justify-center">
              {isReducedMotion || videoFailed ? (
                <img
                  src="/loader.jpg"
                  alt="Loading portfolio"
                  className="w-full h-full object-cover opacity-90"
                />
              ) : (
                <video
                  ref={videoRef}
                  src="/loader.mp4"
                  poster="/loader.jpg"
                  autoPlay
                  muted
                  playsInline
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleVideoEnded}
                  onError={handleVideoError}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Subtle gradient scrim for legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/40" />

              {/* Top Controls: Sound & Skip */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2.5">
                {!isReducedMotion && !videoFailed && (
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/55 hover:bg-black/80 border border-white/20 backdrop-blur-md text-xs font-mono uppercase tracking-wider text-white transition cursor-pointer"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-4 h-4 text-rose-400" />
                        <span className="hidden sm:inline">Sound Off</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4 text-emerald-400" />
                        <span className="hidden sm:inline">Sound On</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={finishLoader}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md text-xs font-mono uppercase tracking-widest text-white transition cursor-pointer"
                >
                  <span>Skip</span>
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Dynamic Caption */}
              <div className="absolute top-5 left-5 sm:top-8 sm:left-8 z-20 max-w-md pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={caption}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="px-4 py-2 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-xs sm:text-sm md:text-base font-mono font-semibold text-amber-300 tracking-wide shadow-lg"
                  >
                    {caption}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Large 0 to 100 Counter: Right on Desktop, Bottom on Mobile */}
              <div className="
                absolute z-20 pointer-events-none select-none
                bottom-5 left-1/2 -translate-x-1/2
                md:bottom-auto md:left-auto md:translate-x-0 md:right-10 md:top-1/2 md:-translate-y-1/2
                flex flex-col items-center md:items-end
              ">
                <div className="flex items-baseline gap-1 px-5 py-2.5 rounded-2xl bg-black/50 border border-white/10 backdrop-blur-md shadow-2xl">
                  <span className="text-5xl sm:text-6xl md:text-8xl font-black font-mono tracking-tighter text-white tabular-nums">
                    {String(progress).padStart(2, '0')}
                  </span>
                  <span className="text-lg sm:text-xl md:text-2xl font-mono font-bold text-purple-400">
                    %
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
