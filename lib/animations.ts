// Reusable animation variants for consistent motion throughout the app

export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0.0, 0.2, 1] },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: [0.4, 0.0, 0.2, 1] },
  },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.4, 0.0, 0.2, 1] },
  },
}

export const slideInFromLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.4, 0.0, 0.2, 1] },
  },
}

export const slideInFromRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.4, 0.0, 0.2, 1] },
  },
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.4, 0.0, 0.2, 1] },
  },
}

export const hoverLift = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -8,
    scale: 1.02,
    transition: { duration: 0.25, ease: [0.4, 0.0, 0.2, 1] },
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1 },
  },
}

export const cardHover = {
  rest: {
    y: 0,
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  hover: {
    y: -4,
    boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
    transition: { duration: 0.3, ease: [0.4, 0.0, 0.2, 1] },
  },
}

export const pulseGlow = {
  initial: { boxShadow: "0 0 0 0 rgba(201,169,97,0.4)" },
  animate: {
    boxShadow: ["0 0 0 0 rgba(201,169,97,0.4)", "0 0 0 10px rgba(201,169,97,0)", "0 0 0 0 rgba(201,169,97,0)"],
    transition: {
      duration: 2,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeOut",
    },
  },
}

export const rotateIn = {
  hidden: { opacity: 0, rotate: -180, scale: 0 },
  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 400, damping: 17 },
  },
}

export const bounceIn = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 500, damping: 15 },
  },
}

export const shimmer = {
  initial: { backgroundPosition: "-200% 0" },
  animate: {
    backgroundPosition: "200% 0",
    transition: {
      duration: 2,
      repeat: Number.POSITIVE_INFINITY,
      ease: "linear",
    },
  },
}

// Spring configurations
export const springConfigs = {
  gentle: { type: "spring" as const, stiffness: 300, damping: 20 },
  snappy: { type: "spring" as const, stiffness: 400, damping: 17 },
  bouncy: { type: "spring" as const, stiffness: 500, damping: 15 },
  stiff: { type: "spring" as const, stiffness: 600, damping: 25 },
}

// Easing curves
export const easings = {
  easeOutCubic: [0.4, 0.0, 0.2, 1] as [number, number, number, number],
  easeInOutCubic: [0.65, 0.0, 0.35, 1] as [number, number, number, number],
  easeOutQuart: [0.25, 1, 0.5, 1] as [number, number, number, number],
}
