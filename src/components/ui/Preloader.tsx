'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';

const SESSION_KEY = 'pallabi_loader_seen';
const LILAC_BG = '#C4A6C2';

function getCaption(progress: number): string {
  if (progress < 25) return 'Cooker pe code chadha hai';
  if (progress < 55) return '1 seeti...';
  if (progress < 85) return 'BOOM! Sab bahar aa gaye';
  return 'Deploy ho gaya!';
}

export default function Preloader() {
  const [shouldShow, setShouldShow] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPageReady, setIsPageReady] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [showPosterFallback, setShowPosterFallback] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const videoStartedRef = useRef(false);
  const completedRef = useRef(false);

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
      }, 500);
    }, 250);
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

  // Hard 6-second max cap & 2-second video start timeout
  useEffect(() => {
    if (!shouldShow) return;

    const startTimeout = setTimeout(() => {
      if (!videoStartedRef.current) {
        setShowPosterFallback(true);
      }
    }, 2000);

    const maxCapTimeout = setTimeout(() => {
      finishLoader();
    }, 6000);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(maxCapTimeout);
    };
  }, [shouldShow, finishLoader]);

  // Progress timer for reduced motion or poster fallback
  useEffect(() => {
    if (!shouldShow) return;
    if (!isReducedMotion && !showPosterFallback) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 99) {
          clearInterval(interval);
          return 99;
        }
        return Math.min(prev + 5, 99);
      });
    }, 80);

    return () => clearInterval(interval);
  }, [shouldShow, isReducedMotion, showPosterFallback]);

  // When progress reaches 99 and page is ready, complete to 100 and fade out
  useEffect(() => {
    if (!shouldShow) return;
    if (progress >= 99 && isPageReady) {
      finishLoader();
    }
  }, [shouldShow, progress, isPageReady, finishLoader]);

  const handleVideoPlaying = () => {
    videoStartedRef.current = true;
  };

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
    setShowPosterFallback(true);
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
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{ backgroundColor: LILAC_BG }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
        >
          {/* Outer CSS dashed cable-style border in tangerine & mint (12px mobile, 24px desktop) */}
          <div
            className="relative w-full h-full box-border p-[12px] md:p-[24px]"
            style={{
              background:
                'repeating-linear-gradient(135deg, #f97316 0px, #f97316 18px, #34d399 18px, #34d399 36px)',
            }}
          >
            {/* Inner Lilac Stage */}
            <div
              style={{ backgroundColor: LILAC_BG }}
              className="relative w-full h-full overflow-hidden flex items-center justify-center"
            >
              {isReducedMotion || showPosterFallback ? (
                <img
                  src="/loader.jpg"
                  alt="Loading portfolio"
                  className="w-full h-full object-contain"
                />
              ) : (
                <video
                  ref={videoRef}
                  src="/loader-small.mp4"
                  poster="/loader.jpg"
                  preload="auto"
                  autoPlay
                  muted
                  playsInline
                  onPlaying={handleVideoPlaying}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleVideoEnded}
                  onError={handleVideoError}
                  className="w-full h-full object-contain"
                />
              )}

              {/* Caption: Cream pill, top centre */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={caption}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="whitespace-nowrap px-4 py-1.5 rounded-full bg-[#fef9ef] text-[#2e1036] text-xs sm:text-sm font-mono font-bold tracking-wide shadow-sm"
                  >
                    {caption}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Sound & Skip: Small, top right */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
                {!isReducedMotion && !showPosterFallback && (
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fef9ef]/90 hover:bg-[#fef9ef] text-[#2e1036] text-[11px] font-mono font-semibold transition cursor-pointer shadow-sm"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                    <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Sound'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={finishLoader}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2e1036] hover:bg-[#43184f] text-[#fef9ef] text-[11px] font-mono font-semibold uppercase tracking-wider transition cursor-pointer shadow-sm"
                >
                  <span>Skip</span>
                  <SkipForward className="w-3 h-3" />
                </button>
              </div>

              {/* Counter: Large dark plum number with no box, bottom right */}
              <div className="absolute bottom-4 right-5 sm:bottom-6 sm:right-8 z-20 pointer-events-none select-none flex items-baseline gap-0.5 text-[#2e1036]">
                <span className="text-5xl sm:text-6xl md:text-8xl font-black font-mono tracking-tighter tabular-nums leading-none">
                  {String(progress).padStart(2, '0')}
                </span>
                <span className="text-xl sm:text-2xl md:text-3xl font-mono font-bold">
                  %
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
