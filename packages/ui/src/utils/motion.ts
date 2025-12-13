/**
 * Presets d'animation Framer Motion — Design System MINCOM AVI
 * Usage léger et professionnel
 */

import type { Variants, Transition } from 'framer-motion';

// Transitions de base
export const transitions = {
  fast: { duration: 0.15, ease: 'easeOut' } as Transition,
  normal: { duration: 0.25, ease: 'easeOut' } as Transition,
  slow: { duration: 0.4, ease: 'easeOut' } as Transition,
  spring: { type: 'spring', stiffness: 300, damping: 30 } as Transition,
} as const;

// Variants pour fade
export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.normal },
  exit: { opacity: 0, transition: transitions.fast },
};

// Variants pour slide up
export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: transitions.normal },
  exit: { opacity: 0, y: -10, transition: transitions.fast },
};

// Variants pour slide down
export const slideDownVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: transitions.normal },
  exit: { opacity: 0, y: 10, transition: transitions.fast },
};

// Variants pour scale
export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: transitions.spring },
  exit: { opacity: 0, scale: 0.95, transition: transitions.fast },
};

// Variants pour stagger children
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

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

// Props communes pour les éléments animés
export const motionProps = {
  fade: {
    initial: 'hidden',
    animate: 'visible',
    exit: 'exit',
    variants: fadeVariants,
  },
  slideUp: {
    initial: 'hidden',
    animate: 'visible',
    exit: 'exit',
    variants: slideUpVariants,
  },
  slideDown: {
    initial: 'hidden',
    animate: 'visible',
    exit: 'exit',
    variants: slideDownVariants,
  },
  scale: {
    initial: 'hidden',
    animate: 'visible',
    exit: 'exit',
    variants: scaleVariants,
  },
} as const;

