/**
 * Tech Stack Configuration
 * 
 * Centralized configuration for the Floating Tech Icons component.
 */

export interface TechItem {
  id: number;
  name: string;
  icon: string;
  color: string;
  category: string;
  description: string;
}

export const TECH_STACK: TechItem[] = [
  // Frontend Technologies
  {
    id: 1,
    name: 'React',
    icon: '⚛️',
    color: '#61dafb',
    category: 'frontend',
    description: 'UI Library',
  },
  {
    id: 2,
    name: 'Next.js',
    icon: '▲',
    color: '#ffffff',
    category: 'frontend',
    description: 'React Framework',
  },
  {
    id: 3,
    name: 'TypeScript',
    icon: 'TS',
    color: '#3178c6',
    category: 'frontend',
    description: 'Type Safety',
  },
  {
    id: 4,
    name: 'Tailwind',
    icon: '🎨',
    color: '#06b6d4',
    category: 'frontend',
    description: 'CSS Framework',
  },

  // Backend Technologies
  {
    id: 5,
    name: 'Node.js',
    icon: '⬢',
    color: '#68a063',
    category: 'backend',
    description: 'Runtime',
  },
  {
    id: 6,
    name: 'Express',
    icon: '🔌',
    color: '#90c53f',
    category: 'backend',
    description: 'Web Framework',
  },
  {
    id: 7,
    name: 'GraphQL',
    icon: '◇',
    color: '#e1165a',
    category: 'backend',
    description: 'API Query Language',
  },
  {
    id: 8,
    name: 'Python',
    icon: '🐍',
    color: '#3776ab',
    category: 'backend',
    description: 'AI/ML Language',
  },

  // Database Technologies
  {
    id: 9,
    name: 'MongoDB',
    icon: '🍃',
    color: '#13aa52',
    category: 'database',
    description: 'NoSQL DB',
  },
  {
    id: 10,
    name: 'PostgreSQL',
    icon: '🐘',
    color: '#336791',
    category: 'database',
    description: 'Relational DB',
  },

  // DevOps & Tools
  {
    id: 11,
    name: 'Docker',
    icon: '🐳',
    color: '#2496ed',
    category: 'devops',
    description: 'Containerization',
  },
  {
    id: 12,
    name: 'Git',
    icon: '⚙️',
    color: '#f05032',
    category: 'tools',
    description: 'Version Control',
  },

  // AI/ML
  {
    id: 13,
    name: 'AI/ML',
    icon: '🤖',
    color: '#ff6b6b',
    category: 'ai',
    description: 'Machine Learning',
  },
];

export const COMPONENT_CONFIG = {
  // Animation settings
  animation: {
    orbitDuration: 30, // seconds for full rotation
    floatDuration: 3,  // seconds for floating animation
    transitionDuration: 0.3, // seconds for hover effects
  },

  // Size configurations
  sizes: {
    small: {
      radius: 80,
      iconSize: 32,
      containerHeight: 400,
    },
    medium: {
      radius: 120,
      iconSize: 48,
      containerHeight: 500,
    },
    large: {
      radius: 160,
      iconSize: 64,
      containerHeight: 600,
    },
  },

  // Color scheme
  colors: {
    background: '#0f172a',
    backgroundSecondary: '#1a1f3a',
    textPrimary: '#e2e8f0',
    textSecondary: '#94a3b8',
    border: '#334155',
    centerDot: '#ffffff',
    gradientStart: '#3b82f6',
    gradientEnd: '#8b5cf6',
  },

  // Responsive breakpoints
  breakpoints: {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
  },

  // Feature flags
  features: {
    showStats: true,
    showGrid: true,
    showTooltips: true,
    enableInteractive: true,
  },
};

export interface PresetConfig {
  technologies: TechItem[];
  size: 'small' | 'medium' | 'large';
  speed: number;
  interactive: boolean;
}

export const PRESETS: Record<string, PresetConfig> = {
  // Minimal setup
  minimal: {
    technologies: TECH_STACK.slice(0, 6),
    size: 'small',
    speed: 0.8,
    interactive: false,
  },

  // Standard setup
  standard: {
    technologies: TECH_STACK.slice(0, 9),
    size: 'medium',
    speed: 1,
    interactive: true,
  },

  // Full-featured setup
  fullStack: {
    technologies: TECH_STACK,
    size: 'large',
    speed: 1.2,
    interactive: true,
  },

  // AI-focused stack
  aiEngineer: {
    technologies: TECH_STACK.filter(
      (tech) => ['backend', 'ai', 'database'].includes(tech.category)
    ),
    size: 'medium',
    speed: 1,
    interactive: true,
  },

  // Frontend-focused stack
  frontendDeveloper: {
    technologies: TECH_STACK.filter(
      (tech) => ['frontend', 'tools'].includes(tech.category)
    ),
    size: 'medium',
    speed: 1,
    interactive: true,
  },
};

export const getTechByCategory = (category: string): TechItem[] => {
  return TECH_STACK.filter((tech) => tech.category === category);
};

export const addTechnology = (tech: Omit<TechItem, 'id'>): TechItem[] => {
  const maxId = Math.max(...TECH_STACK.map((t) => t.id), 0);
  return [...TECH_STACK, { ...tech, id: maxId + 1 }];
};

export const getPreset = (presetName: string): PresetConfig => {
  return PRESETS[presetName] || PRESETS.standard;
};

export const mergeConfig = (customConfig: Partial<typeof COMPONENT_CONFIG>) => {
  return {
    ...COMPONENT_CONFIG,
    ...customConfig,
    animation: { ...COMPONENT_CONFIG.animation, ...customConfig.animation },
    colors: { ...COMPONENT_CONFIG.colors, ...customConfig.colors },
    features: { ...COMPONENT_CONFIG.features, ...customConfig.features },
  };
};

const config = {
  TECH_STACK,
  COMPONENT_CONFIG,
  PRESETS,
  getTechByCategory,
  addTechnology,
  getPreset,
  mergeConfig,
};

export default config;
