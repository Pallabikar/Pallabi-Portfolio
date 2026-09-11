'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ProjectData {
  title: string;
  category: string;
  description: string;
  image: string;
  color: string;
  bgColor: string;
  blob1Color: string;
  blob2Color: string;
  github: string;
  live: string;
}

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;

  uniform vec3 uBackgroundColor;
  uniform vec3 uBlob1Color;
  uniform vec3 uBlob2Color;
  uniform float uNoiseStrength;
  uniform float uBlobRadius;
  uniform float uBlobRadiusSecondary;
  uniform float uBlobStrength;
  uniform float uTime;
  uniform float uVelocityIntensity;

  float random(vec2 coord) {
    return fract(sin(dot(coord, vec2(12.9898, 78.233))) * 43758.5453123);
  }

  void main() {
    vec3 color = uBackgroundColor;

    float animTime = uTime * 0.00028;
    vec2 blob1Center = vec2(
      0.50 + sin(animTime * 1.000) * 0.13 + sin(animTime * 1.618) * 0.05,
      0.48 + cos(animTime * 0.794) * 0.09 + cos(animTime * 1.272) * 0.03
    );
    vec2 blob2Center = vec2(
      0.35 + cos(animTime * 0.927) * 0.11 + cos(animTime * 1.414) * 0.04,
      0.55 + sin(animTime * 1.175) * 0.07 + sin(animTime * 0.618) * 0.03
    );

    float blob1 = smoothstep(uBlobRadius, 0.0, distance(vUv, blob1Center));
    float blob2 = smoothstep(uBlobRadiusSecondary, 0.0, distance(vUv, blob2Center));

    vec3 blob1SoftColor = mix(uBlob1Color, uBackgroundColor, 0.35);
    vec3 blob2SoftColor = mix(uBlob2Color, uBackgroundColor, 0.35);
    color = mix(color, blob1SoftColor, blob1 * uBlobStrength);
    color = mix(color, blob2SoftColor, blob2 * uBlobStrength);

    color += uVelocityIntensity * 0.10;

    float grain = random(vUv * vec2(1387.13, 947.91)) - 0.5;
    color += grain * uNoiseStrength;
    color = clamp(color, 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
  }
`;

interface DepthGalleryCanvasProps {
  projects: ProjectData[];
  scrollProgress: number; // 0 to 1
  onProjectChange?: (index: number) => void;
}

export default function DepthGalleryCanvas({
  projects,
  scrollProgress,
}: DepthGalleryCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const width = containerRef.current.clientWidth || window.innerWidth;
    const height = containerRef.current.clientHeight || window.innerHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    const planeGap = 5.0;
    const firstPlaneOffset = 5.0;

    const maxCameraZ = firstPlaneOffset;
    const minCameraZ = -((projects.length - 1) * planeGap);
    camera.position.set(0, 0, maxCameraZ);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.autoClear = false;

    // 3. GLSL Background Quad
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const bgMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uBackgroundColor: { value: new THREE.Color(projects[0].bgColor) },
        uBlob1Color: { value: new THREE.Color(projects[0].blob1Color) },
        uBlob2Color: { value: new THREE.Color(projects[0].blob2Color) },
        uNoiseStrength: { value: 0.04 },
        uBlobRadius: { value: 0.65 },
        uBlobRadiusSecondary: { value: 0.5 },
        uBlobStrength: { value: 0.9 },
        uTime: { value: 0 },
        uVelocityIntensity: { value: 0 },
      },
    });

    const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMaterial);
    bgScene.add(bgMesh);

    // 4. Load Project Image Textures & Create 3D Planes
    const textureLoader = new THREE.TextureLoader();
    const planeGeometry = new THREE.PlaneGeometry(3, 2);
    const planes: THREE.Mesh[] = [];

    projects.forEach((proj, index) => {
      const material = new THREE.MeshBasicMaterial({
        color: proj.bgColor,
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
        opacity: index === 0 ? 1 : 0,
      });

      const mesh = new THREE.Mesh(planeGeometry, material);
      mesh.position.set(index % 2 === 0 ? -0.8 : 0.8, 0, -index * planeGap);
      mesh.userData = {
        bgColor: new THREE.Color(proj.bgColor),
        blob1Color: new THREE.Color(proj.blob1Color),
        blob2Color: new THREE.Color(proj.blob2Color),
      };

      textureLoader.load(
        proj.image,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          material.map = texture;
          material.color.set('#ffffff');
          material.needsUpdate = true;
        },
        undefined,
        () => {
          // Fallback on load error
          material.color.set(proj.bgColor);
        }
      );

      scene.add(mesh);
      planes.push(mesh);
    });

    // 5. Pointer Parallax
    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);

    const handlePointerMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.set(x, -y);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // 6. Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth || window.innerWidth;
      const h = containerRef.current.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    window.addEventListener('resize', handleResize);

    // 7. Animation & Render Loop
    let animationFrameId: number;
    let prevProgress = scrollProgress;
    let velocity = 0;

    const animate = (time: number) => {
      animationFrameId = requestAnimationFrame(animate);

      // Lerp pointer parallax
      pointerCurrent.lerp(pointerTarget, 0.08);

      // Calculate camera Z based on scrollProgress
      const currentScrollProgress = scrollProgressRef.current;
      const targetCameraZ = maxCameraZ - currentScrollProgress * (maxCameraZ - minCameraZ);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCameraZ, 0.1);

      // Velocity calculation for GLSL shader intensity
      const deltaProgress = currentScrollProgress - prevProgress;
      prevProgress = currentScrollProgress;
      velocity = THREE.MathUtils.lerp(velocity, Math.abs(deltaProgress) * 50, 0.1);

      // Update GLSL background uniforms & mood interpolation
      bgMaterial.uniforms.uTime.value = time;
      bgMaterial.uniforms.uVelocityIntensity.value = THREE.MathUtils.clamp(velocity, 0, 1);

      // Find current project index based on camera position
      const rawIndex = (maxCameraZ - camera.position.z) / planeGap;
      const currentIndex = THREE.MathUtils.clamp(Math.floor(rawIndex), 0, projects.length - 1);
      const nextIndex = Math.min(currentIndex + 1, projects.length - 1);
      const blend = THREE.MathUtils.clamp(rawIndex - currentIndex, 0, 1);

      // Lerp background mood colors
      const curProj = projects[currentIndex];
      const nextProj = projects[nextIndex];

      const curBg = new THREE.Color(curProj.bgColor);
      const nextBg = new THREE.Color(nextProj.bgColor);
      const curB1 = new THREE.Color(curProj.blob1Color);
      const nextB1 = new THREE.Color(nextProj.blob1Color);
      const curB2 = new THREE.Color(curProj.blob2Color);
      const nextB2 = new THREE.Color(nextProj.blob2Color);

      bgMaterial.uniforms.uBackgroundColor.value.copy(curBg).lerp(nextBg, blend);
      bgMaterial.uniforms.uBlob1Color.value.copy(curB1).lerp(nextB1, blend);
      bgMaterial.uniforms.uBlob2Color.value.copy(curB2).lerp(nextB2, blend);

      // Update plane visibility & 3D Parallax motion
      planes.forEach((plane, idx) => {
        let opacity = 0;
        if (idx === currentIndex) opacity = 1 - blend;
        if (idx === nextIndex) opacity = Math.max(opacity, blend);

        const mat = plane.material as THREE.MeshBasicMaterial;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, opacity, 0.15);

        // 3D Parallax tilt & shift
        const depthDiff = Math.abs(camera.position.z - plane.position.z);
        if (depthDiff < 10) {
          const parallaxX = pointerCurrent.x * 0.25;
          const parallaxY = pointerCurrent.y * 0.15;
          plane.rotation.x = -pointerCurrent.y * 0.08;
          plane.rotation.y = pointerCurrent.x * 0.08;
          plane.position.x = (idx % 2 === 0 ? -0.8 : 0.8) + parallaxX;
          plane.position.y = parallaxY;
        }
      });

      // Render WebGL layers
      renderer.clear(true, true, true);
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      bgMaterial.dispose();
      planes.forEach((p) => {
        p.geometry.dispose();
        (p.material as THREE.Material).dispose();
      });
    };
  }, [projects]);

  // Keep scrollProgress ref updated without re-triggering effect
  const scrollProgressRef = useRef(scrollProgress);
  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
