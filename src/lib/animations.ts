import type { Variants } from 'framer-motion';

// Standardized Spring Physics
// Used for Layouts, Modals, Popovers, and Dropdowns to ensure a consistent, premium "bouncy but fast" feel.
export const springConfig = {
  type: 'spring' as const,
  stiffness: 350,
  damping: 25,
  mass: 0.5,
};

export const getAccessibleSpring = (shouldReduceMotion: boolean | null) => {
  if (shouldReduceMotion) {
    return { type: 'tween' as const, duration: 0.1 };
  }
  return springConfig;
};

// Subtle, elegant fade-up for content blocks, cards, and text
export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  },
  exit: { opacity: 0, y: 10, transition: { duration: 0.2 } },
};

// Orchestrates children animations (e.g. lists, grids)
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

export const scaleInVariant: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: springConfig 
  },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } },
};
