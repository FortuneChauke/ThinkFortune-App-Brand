/**
 * ThinkFortune Co. Signature Motion Language
 *
 * A coordinated, orchestrated animation system that defines the brand's unique movement personality.
 * All animations follow these principles:
 * - Elegance: Smooth, refined movements that feel premium
 * - Fluidity: Liquid-like transitions that flow naturally
 * - Synchronization: Coordinated timing across multiple elements
 * - Purposeful: Every animation serves a functional purpose
 */

// Core timing system - all animations use these values for consistency
export const timing = {
  instant: 0.15,
  fast: 0.25,
  normal: 0.4,
  slow: 0.6,
  slower: 0.8,
  slowest: 1.2,
} as const

// Signature easing curves - defines the brand's movement personality
export const easing = {
  // Primary easing - smooth and elegant
  signature: [0.4, 0.0, 0.2, 1] as const,

  // Entrance animations - confident and welcoming
  enter: [0.0, 0.0, 0.2, 1] as const,

  // Exit animations - graceful departure
  exit: [0.4, 0.0, 1, 1] as const,

  // Elastic - playful but refined
  elastic: [0.68, -0.55, 0.265, 1.55] as const,

  // Liquid - flowing and organic
  liquid: [0.25, 0.46, 0.45, 0.94] as const,
} as const

// Spring configurations for physics-based animations
export const spring = {
  // Gentle spring - subtle bounce
  gentle: {
    type: "spring" as const,
    stiffness: 200,
    damping: 20,
  },

  // Responsive spring - quick and snappy
  responsive: {
    type: "spring" as const,
    stiffness: 400,
    damping: 25,
  },

  // Bouncy spring - playful energy
  bouncy: {
    type: "spring" as const,
    stiffness: 300,
    damping: 15,
  },

  // Smooth spring - fluid motion
  smooth: {
    type: "spring" as const,
    stiffness: 150,
    damping: 30,
  },
} as const

// Orchestrated stagger patterns
export const stagger = {
  // Quick cascade - rapid succession
  quick: {
    staggerChildren: 0.05,
    delayChildren: 0.1,
  },

  // Normal cascade - balanced rhythm
  normal: {
    staggerChildren: 0.1,
    delayChildren: 0.2,
  },

  // Slow cascade - dramatic reveal
  slow: {
    staggerChildren: 0.15,
    delayChildren: 0.3,
  },

  // Wave pattern - flowing sequence
  wave: {
    staggerChildren: 0.08,
    delayChildren: 0.15,
  },
} as const

// Signature animation variants
export const variants = {
  // Fade and rise - elegant entrance
  fadeRise: {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: timing.normal,
        ease: easing.enter,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: timing.fast,
        ease: easing.exit,
      },
    },
  },

  // Liquid blur - smooth focus transition
  liquidBlur: {
    hidden: { opacity: 0, filter: "blur(20px)", scale: 0.95 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration: timing.slow,
        ease: easing.liquid,
      },
    },
    exit: {
      opacity: 0,
      filter: "blur(10px)",
      scale: 1.05,
      transition: {
        duration: timing.normal,
        ease: easing.exit,
      },
    },
  },

  // Scale bloom - expanding reveal
  scaleBloom: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: spring.gentle,
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: timing.fast,
        ease: easing.exit,
      },
    },
  },

  // Slide cascade - directional flow
  slideRight: {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: timing.normal,
        ease: easing.signature,
      },
    },
  },

  slideLeft: {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: timing.normal,
        ease: easing.signature,
      },
    },
  },

  // Rotate reveal - dimensional entrance
  rotateReveal: {
    hidden: { opacity: 0, rotateX: -15, scale: 0.95 },
    visible: {
      opacity: 1,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: timing.slow,
        ease: easing.signature,
      },
    },
  },

  // Glow pulse - attention-drawing
  glowPulse: {
    initial: { boxShadow: "0 0 0 rgba(201, 169, 97, 0)" },
    animate: {
      boxShadow: ["0 0 0 rgba(201, 169, 97, 0)", "0 0 20px rgba(201, 169, 97, 0.4)", "0 0 0 rgba(201, 169, 97, 0)"],
      transition: {
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  },
} as const

// Orchestrated container variants for coordinated animations
export const container = {
  // Standard stagger container
  stagger: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        ...stagger.normal,
        staggerChildren: 0.1,
      },
    },
  },

  // Quick reveal container
  quickReveal: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        ...stagger.quick,
      },
    },
  },

  // Wave cascade container
  wave: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        ...stagger.wave,
      },
    },
  },

  // Synchronized container - all children animate together
  synchronized: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0,
      },
    },
  },
} as const

// Hover interactions - consistent across the brand
export const hover = {
  // Lift - subtle elevation
  lift: {
    y: -4,
    transition: {
      duration: timing.fast,
      ease: easing.signature,
    },
  },

  // Scale - gentle growth
  scale: {
    scale: 1.05,
    transition: spring.responsive,
  },

  // Glow - luminous feedback
  glow: {
    boxShadow: "0 8px 32px rgba(201, 169, 97, 0.3)",
    transition: {
      duration: timing.fast,
      ease: easing.signature,
    },
  },

  // Tilt - dimensional depth
  tilt: {
    rotateY: 5,
    rotateX: 2,
    transition: {
      duration: timing.normal,
      ease: easing.signature,
    },
  },
} as const

// Tap interactions - press feedback
export const tap = {
  // Press - subtle compression
  press: {
    scale: 0.98,
    transition: {
      duration: timing.instant,
      ease: easing.signature,
    },
  },

  // Shrink - more pronounced
  shrink: {
    scale: 0.95,
    transition: spring.responsive,
  },
} as const

// Scroll-triggered animations
export const scroll = {
  // Viewport settings for scroll animations
  viewport: {
    once: true,
    margin: "-100px",
    amount: 0.3,
  },

  // Fade in on scroll
  fadeIn: {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: timing.slow,
        ease: easing.enter,
      },
    },
  },

  // Scale in on scroll
  scaleIn: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: spring.gentle,
    },
  },
} as const

// Signature gesture animations
export const gesture = {
  // Drag constraints
  drag: {
    dragConstraints: { left: 0, right: 0, top: 0, bottom: 0 },
    dragElastic: 0.2,
    dragTransition: { bounceStiffness: 300, bounceDamping: 20 },
  },

  // Swipe thresholds
  swipe: {
    threshold: 50,
    velocity: 500,
  },
} as const

// Parallax configurations
export const parallax = {
  // Subtle depth - minimal movement
  subtle: {
    speed: 0.2,
    scale: 1.02,
  },

  // Medium depth - balanced parallax
  medium: {
    speed: 0.5,
    scale: 1.05,
  },

  // Deep parallax - dramatic depth
  deep: {
    speed: 0.8,
    scale: 1.1,
  },
} as const

// Magnetic cursor configurations
export const magnetic = {
  // Gentle pull - subtle attraction
  gentle: {
    strength: 0.3,
    radius: 100,
    transition: {
      duration: timing.normal,
      ease: easing.liquid,
    },
  },

  // Strong pull - noticeable attraction
  strong: {
    strength: 0.6,
    radius: 150,
    transition: {
      duration: timing.fast,
      ease: easing.signature,
    },
  },

  // Intense pull - dramatic attraction
  intense: {
    strength: 1,
    radius: 200,
    transition: {
      duration: timing.instant,
      ease: easing.elastic,
    },
  },
} as const

// Morphing transition configurations
export const morph = {
  // Shape morph - organic transformation
  shape: {
    duration: 10,
    ease: "easeInOut",
    repeat: Number.POSITIVE_INFINITY,
  },

  // Scale morph - size transformation
  scale: {
    duration: 8,
    ease: "easeInOut",
    repeat: Number.POSITIVE_INFINITY,
  },

  // Color morph - hue transformation
  color: {
    duration: 6,
    ease: "linear",
    repeat: Number.POSITIVE_INFINITY,
  },
} as const

// Advanced stagger patterns
export const advancedStagger = {
  // Grid pattern - 2D cascade
  grid: {
    staggerChildren: 0.05,
    delayChildren: 0.1,
    staggerDirection: 1,
  },

  // Radial pattern - center outward
  radial: {
    staggerChildren: 0.08,
    delayChildren: 0.15,
    from: "center",
  },

  // Random pattern - organic reveal
  random: {
    staggerChildren: 0.1,
    delayChildren: 0.2,
    from: "random",
  },
} as const

// Scroll-linked animation configurations
export const scrollLinked = {
  // Progress indicator
  progress: {
    scaleX: [0, 1],
    transformOrigin: "left",
  },

  // Fade in on scroll
  fadeIn: {
    opacity: [0, 1],
    y: [100, 0],
    transition: {
      duration: timing.slow,
      ease: easing.enter,
    },
  },

  // Scale in on scroll
  scaleIn: {
    opacity: [0, 1],
    scale: [0.8, 1],
    transition: spring.gentle,
  },

  // Rotate in on scroll
  rotateIn: {
    opacity: [0, 1],
    rotateX: [-15, 0],
    transition: {
      duration: timing.slow,
      ease: easing.signature,
    },
  },
} as const

// Velocity-based animation configurations
export const velocity = {
  // Trail effect
  trail: {
    duration: 0.6,
    ease: "easeOut",
    opacity: [1, 0],
    x: [0, 100],
    scaleX: [1, 0.5],
  },

  // Momentum scroll
  momentum: {
    type: "inertia" as const,
    velocity: 0,
    power: 0.8,
    timeConstant: 700,
  },
} as const

// Page transition configurations
export const pageTransition = {
  // Enter transition
  enter: {
    opacity: [0, 1],
    y: [50, 0],
    scale: [0.98, 1],
    filter: ["blur(10px)", "blur(0px)"],
    transition: {
      duration: timing.slow,
      ease: easing.enter,
    },
  },

  // Exit transition
  exit: {
    opacity: [1, 0],
    y: [0, -30],
    scale: [1, 1.02],
    filter: ["blur(0px)", "blur(5px)"],
    transition: {
      duration: timing.normal,
      ease: easing.exit,
    },
  },

  // Crossfade
  crossfade: {
    duration: timing.slow,
    ease: easing.signature,
  },
} as const

// Gesture animation configurations
export const gestureAnimations = {
  // Swipe left
  swipeLeft: {
    x: [-200, 0],
    rotate: [-10, 0],
    opacity: [0, 1],
    transition: {
      duration: timing.normal,
      ease: easing.signature,
    },
  },

  // Swipe right
  swipeRight: {
    x: [200, 0],
    rotate: [10, 0],
    opacity: [0, 1],
    transition: {
      duration: timing.normal,
      ease: easing.signature,
    },
  },

  // Pull to refresh
  pullRefresh: {
    y: [0, 80],
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 30,
    },
  },

  // Elastic bounce
  elasticBounce: {
    scale: [1, 1.15, 0.95, 1.05, 1],
    transition: {
      duration: timing.normal,
      ease: easing.elastic,
    },
  },
} as const
