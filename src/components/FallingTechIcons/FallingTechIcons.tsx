'use client';

import React, { useRef, useState, useEffect } from 'react';
import Matter from 'matter-js';
import './FallingTechIcons.css';

export interface FallingTechItem {
  id: string;
  name: string;
  icon: string;
  color: string;
  isText?: boolean;
}

const DEFAULT_TECHS: FallingTechItem[] = [
  { id: '1', name: 'React', icon: '⚛️', color: '#61dafb' },
  { id: '2', name: 'Next.js', icon: '▲', color: '#ffffff' },
  { id: '3', name: 'TypeScript', icon: 'TS', color: '#3178c6', isText: true },
  { id: '4', name: 'Node.js', icon: '⬢', color: '#68a063' },
  { id: '5', name: 'Python', icon: '🐍', color: '#3776ab' },
  { id: '6', name: 'PyTorch', icon: '🔥', color: '#ee4c2c' },
  { id: '7', name: 'LLMs & AI', icon: '🤖', color: '#a78bfa' },
  { id: '8', name: 'PostgreSQL', icon: '🐘', color: '#336791' },
  { id: '9', name: 'MongoDB', icon: '🍃', color: '#13aa52' },
  { id: '10', name: 'GraphQL', icon: '◇', color: '#e1165a' },
  { id: '11', name: 'Docker', icon: '🐳', color: '#2496ed' },
  { id: '12', name: 'Tailwind CSS', icon: '🎨', color: '#06b6d4' },
  { id: '13', name: 'Git', icon: '⚙️', color: '#f05032' },
  { id: '14', name: 'Computer Vision', icon: '👁️', color: '#38bdf8' },
  { id: '15', name: 'System Design', icon: '🏗️', color: '#f59e0b' },
  { id: '16', name: 'Redis', icon: '⚡', color: '#dc2626' },
  { id: '17', name: 'Kubernetes', icon: '☸', color: '#326ce5' },
  { id: '18', name: 'AWS Cloud', icon: '☁️', color: '#ff9900' },
  { id: '19', name: 'REST APIs', icon: '🔌', color: '#10b981' },
  { id: '20', name: 'Scikit-Learn', icon: '📊', color: '#f59e0b' },
  { id: '21', name: 'JavaScript', icon: 'JS', color: '#f7df1e', isText: true },
  { id: '22', name: 'Linux', icon: '🐧', color: '#fcc624' },
  { id: '23', name: 'FastAPI', icon: '🚀', color: '#059669' },
  { id: '24', name: 'LangChain', icon: '🔗', color: '#8b5cf6' },
];

export interface FallingTechIconsProps {
  items?: FallingTechItem[];
  gravity?: number;
  trigger?: 'auto' | 'scroll' | 'hover' | 'click';
}

const FallingTechIcons: React.FC<FallingTechIconsProps> = ({
  items = DEFAULT_TECHS,
  gravity = 0.8,
  trigger = 'hover',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const [effectStarted, setEffectStarted] = useState(false);

  useEffect(() => {
    if (trigger === 'auto') {
      setEffectStarted(true);
      return;
    }
    if (trigger === 'scroll' && containerRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setEffectStarted(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(containerRef.current);
      return () => observer.disconnect();
    }
  }, [trigger]);

  useEffect(() => {
    if (!effectStarted || !containerRef.current || !wrapperRef.current || !canvasContainerRef.current) return;

    const { Engine, Render, World, Bodies, Runner, Mouse, MouseConstraint } = Matter;

    const containerRect = containerRef.current.getBoundingClientRect();
    const width = containerRect.width;
    const height = Math.max(containerRect.height, 360);

    if (width <= 0 || height <= 0) return;

    const engine = Engine.create();
    engine.world.gravity.y = gravity;

    const render = Render.create({
      element: canvasContainerRef.current,
      engine,
      options: {
        width,
        height,
        background: 'transparent',
        wireframes: false
      }
    });

    const boundaryOptions = {
      isStatic: true,
      render: { fillStyle: 'transparent' }
    };
    const floor = Bodies.rectangle(width / 2, height + 25, width, 50, boundaryOptions);
    const leftWall = Bodies.rectangle(-25, height / 2, 50, height, boundaryOptions);
    const rightWall = Bodies.rectangle(width + 25, height / 2, 50, height, boundaryOptions);
    const ceiling = Bodies.rectangle(width / 2, -25, width, 50, boundaryOptions);

    const iconElements = wrapperRef.current.querySelectorAll<HTMLElement>('.tech-icon-circle');
    const iconBodies = Array.from(iconElements).map(elem => {
      const rect = elem.getBoundingClientRect();

      const x = rect.left - containerRect.left + rect.width / 2;
      const y = rect.top - containerRect.top + rect.height / 2;
      const radius = (rect.width / 2) || 34;

      const body = Bodies.circle(x, y, radius, {
        render: { fillStyle: 'transparent' },
        restitution: 0.88,
        frictionAir: 0.015,
        friction: 0.15
      });

      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 8,
        y: (Math.random() - 0.5) * 4
      });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.12);
      return { elem, body };
    });

    iconBodies.forEach(({ elem, body }) => {
      elem.style.position = 'absolute';
      elem.style.left = `${body.position.x}px`;
      elem.style.top = `${body.position.y}px`;
      elem.style.transform = 'translate(-50%, -50%)';
    });

    const mouse = Mouse.create(containerRef.current);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.9,
        render: { visible: false }
      }
    });
    render.mouse = mouse;

    World.add(engine.world, [floor, leftWall, rightWall, ceiling, mouseConstraint, ...iconBodies.map(ib => ib.body)]);

    const runner = Runner.create();
    Runner.run(runner, engine);
    Render.run(render);

    let animationFrameId: number;

    const updateLoop = () => {
      iconBodies.forEach(({ body, elem }) => {
        const { x, y } = body.position;
        elem.style.left = `${x}px`;
        elem.style.top = `${y}px`;
        elem.style.transform = `translate(-50%, -50%) rotate(${body.angle}rad)`;
      });
      Matter.Engine.update(engine);
      animationFrameId = requestAnimationFrame(updateLoop);
    };
    updateLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      Render.stop(render);
      Runner.stop(runner);
      if (render.canvas && canvasContainerRef.current && canvasContainerRef.current.contains(render.canvas)) {
        canvasContainerRef.current.removeChild(render.canvas);
      }
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [effectStarted, gravity]);

  const handleTrigger = () => {
    if (!effectStarted && (trigger === 'click' || trigger === 'hover')) {
      setEffectStarted(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className="falling-physics-container"
      onMouseEnter={trigger === 'hover' ? handleTrigger : undefined}
      onClick={trigger === 'click' ? handleTrigger : undefined}
    >
      <div ref={wrapperRef} className="falling-pills-wrapper">
        {items.map((item) => (
          <div
            key={item.id}
            className="tech-icon-circle"
            title={item.name}
            style={{
              borderColor: `${item.color}80`,
              boxShadow: `0 10px 25px ${item.color}30, inset 0 0 12px ${item.color}20`,
            }}
          >
            <span
              className={item.isText || item.icon.length > 2 ? "tech-icon-text" : "tech-icon-symbol"}
              style={{ color: item.color }}
            >
              {item.icon}
            </span>
          </div>
        ))}
      </div>
      <div ref={canvasContainerRef} className="falling-physics-canvas" />
      <span className="falling-physics-hint">✦ Interactive Physics Stage — Hover / Toss 24+ Tech Spheres</span>
    </div>
  );
};

export default FallingTechIcons;
