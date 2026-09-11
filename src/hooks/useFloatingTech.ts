'use client';

/**
 * useFloatingTech Hook
 * 
 * Custom React Hook for managing floating tech icons component logic.
 * Handles animation state, configuration, and responsive behavior.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  TECH_STACK,
  COMPONENT_CONFIG,
  getPreset,
  mergeConfig,
  TechItem,
} from '@/config/techStackConfig';

export interface FloatingTechOptions {
  preset?: string;
  speed?: number;
  size?: 'small' | 'medium' | 'large';
  interactive?: boolean;
  customTechs?: TechItem[] | null;
  customConfig?: Partial<typeof COMPONENT_CONFIG>;
}

export const useFloatingTech = (options: FloatingTechOptions = {}) => {
  const {
    preset = 'standard',
    speed = 1,
    size = 'medium',
    interactive = true,
    customTechs = null,
    customConfig = {},
  } = options;

  // State management
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Get preset or use defaults
  const presetConfig = useMemo(() => {
    return getPreset(preset);
  }, [preset]);

  // Merge configurations
  const mergedConfig = useMemo(() => {
    return mergeConfig(customConfig);
  }, [customConfig]);

  // Determine technologies to use
  const technologies = useMemo(() => {
    if (customTechs) return customTechs;
    return presetConfig.technologies || TECH_STACK;
  }, [customTechs, presetConfig]);

  // Calculate orbital radius based on size
  const orbitRadius = useMemo(() => {
    const sizeConfig = mergedConfig.sizes[size];
    if (isMobile) return sizeConfig.radius * 0.6;
    if (isTablet) return sizeConfig.radius * 0.85;
    return sizeConfig.radius;
  }, [size, isMobile, isTablet, mergedConfig]);

  // Animation duration based on speed
  const animationDuration = useMemo(() => {
    return mergedConfig.animation.orbitDuration / speed;
  }, [speed, mergedConfig]);

  // Responsive behavior
  useEffect(() => {
    setIsMounted(true);

    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < mergedConfig.breakpoints.tablet);
      setIsTablet(width < mergedConfig.breakpoints.desktop);
    };

    // Initial check
    handleResize();

    // Add listener with debounce
    const timeoutId = setTimeout(() => {
      window.addEventListener('resize', handleResize);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mergedConfig.breakpoints]);

  // Keyboard navigation handler
  const handleKeyboardNavigation = useCallback(
    (event: KeyboardEvent) => {
      if (!interactive || focusedIndex === null) return;

      const key = event.key;
      let newIndex = focusedIndex;

      switch (key) {
        case 'ArrowRight':
        case 'ArrowDown':
          newIndex = (focusedIndex + 1) % technologies.length;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          newIndex = (focusedIndex - 1 + technologies.length) % technologies.length;
          break;
        case 'Tab':
          newIndex = (focusedIndex + 1) % technologies.length;
          break;
        case 'Escape':
          setFocusedIndex(null);
          return;
        default:
          return;
      }

      event.preventDefault();
      setFocusedIndex(newIndex);
    },
    [focusedIndex, interactive, technologies.length]
  );

  // Hover handlers
  const handleIconHover = useCallback((index: number) => {
    setHoveredIndex(index);
  }, []);

  const handleIconLeave = useCallback(() => {
    setHoveredIndex(null);
  }, []);

  // Check if animation should be reduced
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Visibility check (for lazy loading optimization)
  const isVisible = useMemo(() => {
    return isMounted && !prefersReducedMotion;
  }, [isMounted, prefersReducedMotion]);

  // Performance metrics
  const performanceMetrics = useMemo(
    () => ({
      iconCount: technologies.length,
      animationDuration,
      orbitRadius,
      useReducedMotion: prefersReducedMotion,
      responsiveMode: isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop',
    }),
    [technologies.length, animationDuration, orbitRadius, prefersReducedMotion, isMobile, isTablet]
  );

  return {
    // State
    isMounted,
    isMobile,
    isTablet,
    focusedIndex,
    hoveredIndex,
    isVisible,
    prefersReducedMotion,

    // Configuration
    technologies,
    config: {
      speed,
      size,
      interactive,
      orbitRadius,
      animationDuration,
      ...mergedConfig,
    },

    // Utilities
    handlers: {
      handleKeyboardNavigation,
      handleIconHover,
      handleIconLeave,
    },

    // Computed
    isFocused: (index: number) => focusedIndex === index,
    isHovered: (index: number) => hoveredIndex === index,
    getIconStyle: (index: number) => ({
      zIndex: hoveredIndex === index ? 20 : focusedIndex === index ? 15 : 10,
    }),

    // Metrics
    metrics: performanceMetrics,

    // Setter functions
    setFocusedIndex,
    setHoveredIndex,
  };
};

/**
 * useMediaQuery Hook
 */
export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }

    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
};

/**
 * useWindowSize Hook
 */
export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }, 150);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  return windowSize;
};

/**
 * useAnimationPerformance Hook
 */
export const useAnimationPerformance = () => {
  const [fps, setFps] = useState(60);
  const [isSmooth, setIsSmooth] = useState(true);

  useEffect(() => {
    let frameCount = 0;
    let startTime = Date.now();
    let animationId: number;

    const countFrame = () => {
      frameCount++;
      const currentTime = Date.now();

      if (currentTime >= startTime + 1000) {
        setFps(frameCount);
        setIsSmooth(frameCount > 50);
        frameCount = 0;
        startTime = currentTime;
      }

      animationId = requestAnimationFrame(countFrame);
    };

    animationId = requestAnimationFrame(countFrame);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return { fps, isSmooth };
};

export default useFloatingTech;
