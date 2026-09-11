'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { HalftonePass } from 'three/examples/jsm/postprocessing/HalftonePass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const pathGenerator = (arrangement: string, radius: number, turns: number) => {
  if (arrangement === 'conical-helix') {
    return (t: number) => {
      const theta = Math.PI * t;
      const phi = turns * theta;
      const x = radius * Math.cos(phi) * theta;
      const y = radius * Math.sin(phi) * theta;
      const z = -4 * radius * (t - 0.5);
      return { x, y, z };
    };
  } else if (arrangement === 'circle') {
    return (t: number) => {
      const theta = Math.PI * 2 * t;
      const phi = turns * theta;
      const x = radius * Math.cos(phi);
      const y = radius * Math.sin(phi);
      const z = 0;
      return { x, y, z };
    };
  } else if (arrangement === 'spiral') {
    return (t: number) => {
      const theta = Math.PI * t;
      const phi = turns * theta;
      const x = radius * Math.cos(phi) * t * 3;
      const y = radius * Math.sin(phi) * t * 3;
      const z = 0;
      return { x, y, z };
    };
  } else if (arrangement === 'rotated-spirograph') {
    return (t: number) => {
      const R = radius;
      const r = R * 0.33;
      const d = R * 0.83;
      const toroidalRadius = R * 0.11;
      const theta = turns * 2 * Math.PI * t;
      const phi = turns * 6 * Math.PI * t;
      const baseX = (R - r) * Math.cos(theta) + d * Math.cos(((R - r) / r) * theta);
      const baseY = (R - r) * Math.sin(theta) - d * Math.sin(((R - r) / r) * theta);
      const x = baseX;
      const y = baseY * Math.cos(phi) - toroidalRadius * Math.sin(phi);
      const z = baseY * Math.sin(phi) + toroidalRadius * Math.cos(phi);
      return { x, y, z };
    };
  } else {
    // spherical-helix
    return (t: number) => {
      const theta = Math.PI * t;
      const phi = turns * theta;
      const x = radius * Math.sin(theta) * Math.cos(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(theta);
      return { x, y, z };
    };
  }
};

export default function FooterBackgroundCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 400;

    // SCENE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1a0d1e'); // Harmonized with Footer background

    // LIGHT
    const hemisphereLight = new THREE.HemisphereLight(0xa855f7, 0x1e1b4b, 3);
    hemisphereLight.position.set(-10, 10, 0);
    scene.add(hemisphereLight);

    // CAMERA
    const camera = new THREE.OrthographicCamera();
    camera.position.set(0, 0, 40);
    camera.lookAt(0, 0, 0);
    camera.near = 0.01;
    camera.far = 1000;

    const cameraAnchor = new THREE.Group();
    cameraAnchor.add(camera);
    scene.add(cameraAnchor);

    camera.zoom = 1;
    camera.updateProjectionMatrix();
    cameraAnchor.rotation.reorder('YXZ');
    cameraAnchor.rotation.y = Math.PI * 0.25;
    cameraAnchor.rotation.x = -Math.PI * 0.25;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
      canvas,
      preserveDrawingBuffer: true,
      antialias: true,
      alpha: true,
    });

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));

    const params = {
      shape: 1,
      radius: 2,
      rotateR: Math.PI / 12,
      rotateB: (Math.PI / 12) * 2,
      rotateG: (Math.PI / 12) * 3,
      scatter: 0,
      blending: 1,
      blendingMode: 1,
      greyscale: false,
      disable: false,
    };

    const halfToneEffect = new HalftonePass(params);
    composer.addPass(halfToneEffect);

    const outputEffect = new OutputPass();
    composer.addPass(outputEffect);

    // INSTANCED MESH SEQUENCE
    const objectCount = 1000;
    const geometry = new THREE.BoxGeometry(0.8, 0.8, 0.8);
    const material = new THREE.MeshPhongMaterial({
      color: 0xc084fc,
      flatShading: true,
      transparent: true,
      opacity: 0.85,
    });

    const instanceMesh = new THREE.InstancedMesh(geometry, material, objectCount);
    instanceMesh.frustumCulled = false;
    scene.add(instanceMesh);

    const posGenerator = pathGenerator('spherical-helix', 10, 23);
    const objectsData = new Array(objectCount).fill(0).map((_, i) => ({
      id: i,
      t: 0,
      scale: Math.sin((i / objectCount) * Math.PI) * 0.5 + 0.1,
    }));

    const updateMesh = (progress: number) => {
      const dummy = new THREE.Object3D();
      for (let i = 0; i < objectCount; i++) {
        // Smooth cyclical offset animation
        const currentT = ((progress * 0.2 + (i / objectCount)) % 1);
        const { scale } = objectsData[i];
        const { x, y, z } = posGenerator(currentT);

        dummy.position.set(x, y, z);
        dummy.scale.set(scale, scale, scale);
        dummy.lookAt(0, 0, 0);
        dummy.updateMatrix();

        instanceMesh.setMatrixAt(i, dummy.matrix);
      }
      instanceMesh.instanceMatrix.needsUpdate = true;
    };

    // RESIZE
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth || window.innerWidth;
      const h = containerRef.current.clientHeight || 400;
      const pixelRatio = window.devicePixelRatio || 1;

      const boundingBoxSize = 26;
      const aspectRatio = w / h;

      if (aspectRatio < 1) {
        camera.left = -boundingBoxSize / 2;
        camera.right = boundingBoxSize / 2;
        camera.top = boundingBoxSize / 2 / aspectRatio;
        camera.bottom = -boundingBoxSize / 2 / aspectRatio;
      } else {
        camera.left = (-boundingBoxSize / 2) * aspectRatio;
        camera.right = (boundingBoxSize / 2) * aspectRatio;
        camera.top = boundingBoxSize / 2;
        camera.bottom = -boundingBoxSize / 2;
      }

      camera.updateProjectionMatrix();

      composer.setSize(w, h);
      composer.setPixelRatio(Math.min(pixelRatio, 1));
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(pixelRatio, 1));
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // ANIMATION LOOP
    let animationFrameId: number;
    let startTime = performance.now();

    const animate = (now: number) => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = (now - startTime) / 1000;

      // Slow rotation for camera anchor
      cameraAnchor.rotation.y = Math.PI * 0.25 + elapsed * 0.15;

      updateMesh(elapsed);
      composer.render();
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
