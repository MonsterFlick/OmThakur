/**
 * SoWeBuild Motion Design Tokens v2.0
 * Canonical physics and timing for Lenis, GSAP ScrollTrigger, and micro-interactions.
 */

export const LENIS_CONFIG = {
  duration: 1.15,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical' as const,
  gestureOrientation: 'vertical' as const,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.8,
  autoRaf: false, // Driven strictly by gsap.ticker for frame-locked ScrollTrigger sync
} as const;

export const MOTION_DURATION = {
  instant: 0.15,
  fast: 0.28,
  base: 0.55,
  slow: 0.9,
  cinematic: 1.25,
} as const;

export const MOTION_STAGGER = {
  tight: 0.04,
  base: 0.07,
  relaxed: 0.12,
} as const;

export const GSAP_EASINGS = {
  micro: 'power2.out',
  ui: 'power3.out',
  reveal: 'expo.out',
  cinematic: 'power4.out',
  inOut: 'power3.inOut',
} as const;

export const SCROLL_TRIGGERS = {
  revealStart: 'top 86%',
  lateRevealStart: 'top 94%',
  pinStart: 'top top',
  scrubTight: 0.5,
  scrubBase: 1.0,
} as const;

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
