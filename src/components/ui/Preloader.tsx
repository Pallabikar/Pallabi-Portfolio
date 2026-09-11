'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform float uProgress;
  uniform vec3 uColor;

  float rand(vec2 n) { 
    return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
  }

  float noise(vec2 p){
    vec2 ip = floor(p);
    vec2 u = fract(p);
    u = u * u * (3.0 - 2.0 * u);
    
    float res = mix(
      mix(rand(ip), rand(ip + vec2(1.0, 0.0)), u.x),
      mix(rand(ip + vec2(0.0, 1.0)), rand(ip + vec2(1.0, 1.0)), u.x),
      u.y
    );
    return res * res;
  }

  void main() {
    float n = noise(vUv * 5.0);
    float edge = 0.185;
    float disolve = smoothstep(1.0 - uProgress - edge, 1.0 - uProgress + edge, n);
    float alpha = 1.0 - disolve;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shaderMaterialRef = useRef<THREE.ShaderMaterial | null>(null);

  // 1. Progress Counter
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setIsExiting(true);
          setTimeout(() => setIsLoaded(true), 1200);
          return 100;
        }
        const diff = Math.random() * 12 + 4;
        return Math.min(oldProgress + diff, 100);
      });
    }, 90);

    return () => clearInterval(timer);
  }, []);

  // 2. WebGL Dissolve Shader Background
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      uniforms: {
        uColor: { value: new THREE.Color('#1a0d1e') },
        uProgress: { value: 1.5 },
      },
    });
    shaderMaterialRef.current = material;

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    let frameId: number;
    const renderLoop = () => {
      frameId = requestAnimationFrame(renderLoop);
      renderer.render(scene, camera);
    };
    renderLoop();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      material.dispose();
      renderer.dispose();
    };
  }, []);

  // Update Shader Uniform based on progress
  useEffect(() => {
    if (shaderMaterialRef.current) {
      // Map progress (0 to 100) to uProgress (1.5 down to -0.5)
      const mappedProgress = 1.5 - (progress / 100) * 2.0;
      shaderMaterialRef.current.uniforms.uProgress.value = mappedProgress;
    }
  }, [progress]);

  const titleText = "PALLABI KAR — CREATIVE TECHNOLOGIST & DEVELOPER";

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[9999] bg-[#0c0612] text-white flex flex-col items-center justify-center overflow-hidden"
        >
          {/* WebGL Dissolve Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0 block"
          />

          {/* Morphing SVG Wave Curtain Transition */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <motion.path
              fill="#1a0d1e"
              initial={{ d: "M 0 0 V 100 Q 50 100 100 100 V 0 z" }}
              animate={
                isExiting
                  ? { d: "M 0 0 V 0 Q 50 0 100 0 V 0 z" }
                  : { d: "M 0 0 V 100 Q 50 100 100 100 V 0 z" }
              }
              transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            />
          </svg>

          {/* Top Staggered Text */}
          <div className="absolute top-16 w-full text-center px-6 z-20 overflow-hidden">
            <div className="inline-flex flex-wrap justify-center gap-[0.2em] font-sans text-[10px] sm:text-xs uppercase tracking-[0.5em] opacity-60">
              {titleText.split("").map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.015, duration: 0.5 }}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Center Main Content */}
          <div className="relative z-20 w-full max-w-4xl px-10 flex flex-col items-center">
            {/* Progress Counter & Line */}
            <div className="w-full flex items-center justify-between gap-6">
              <span className="font-mono text-2xl sm:text-4xl font-bold tracking-widest text-purple-400">
                {String(Math.floor(progress)).padStart(3, '0')}
                <span className="text-sm text-white/40">%</span>
              </span>

              <div className="flex-1 h-[2px] bg-white/10 relative overflow-hidden rounded-full">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 origin-left"
                  style={{ scaleX: progress / 100 }}
                  transition={{ ease: "easeOut", duration: 0.1 }}
                />
              </div>

              <span className="font-mono text-xs uppercase tracking-widest text-white/40 hidden sm:inline">
                LOAD
              </span>
            </div>

            {/* Motion Title Reveal */}
            <div className="mt-12 text-center overflow-hidden">
              <motion.h1
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 0.15 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-heading text-6xl sm:text-8xl md:text-[11rem] tracking-tighter uppercase leading-none select-none pointer-events-none bg-gradient-to-b from-white to-purple-500/20 bg-clip-text text-transparent"
              >
                INITIALIZING
              </motion.h1>
            </div>
          </div>

          {/* Bottom Spinner & Status */}
          <div className="absolute bottom-16 z-20 flex flex-col items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              className="w-7 h-7 border-2 border-purple-500/30 border-t-purple-400 rounded-full"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              BarbaJS Motion Preloader
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
