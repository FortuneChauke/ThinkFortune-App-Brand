"use client"

import type React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type GlassVariant = "frosted" | "liquid" | "crystal" | "aurora" | "prismatic"
type GlassIntensity = "subtle" | "medium" | "intense"

interface GlassCardProps {
  children: React.ReactNode
  variant?: GlassVariant
  intensity?: GlassIntensity
  className?: string
  animated?: boolean
  interactive?: boolean
}

const variantStyles = {
  frosted: {
    subtle: "bg-background/40 backdrop-blur-md border-border/40",
    medium: "bg-background/30 backdrop-blur-lg border-border/50",
    intense: "bg-background/20 backdrop-blur-2xl border-border/60",
  },
  liquid: {
    subtle: "bg-gradient-to-br from-primary/10 via-background/50 to-secondary/10 backdrop-blur-lg border-primary/20",
    medium: "bg-gradient-to-br from-primary/15 via-background/40 to-secondary/15 backdrop-blur-xl border-primary/30",
    intense: "bg-gradient-to-br from-primary/20 via-background/30 to-secondary/20 backdrop-blur-2xl border-primary/40",
  },
  crystal: {
    subtle: "bg-background/70 backdrop-blur-sm border-2 border-border/60",
    medium: "bg-background/60 backdrop-blur-md border-2 border-border/70",
    intense: "bg-background/50 backdrop-blur-lg border-2 border-border/80",
  },
  aurora: {
    subtle: "bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 backdrop-blur-lg border-primary/15",
    medium: "bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 backdrop-blur-xl border-primary/25",
    intense: "bg-gradient-to-br from-primary/15 via-accent/15 to-secondary/15 backdrop-blur-2xl border-primary/35",
  },
  prismatic: {
    subtle: "bg-background/40 backdrop-blur-lg border border-transparent",
    medium: "bg-background/30 backdrop-blur-xl border border-transparent",
    intense: "bg-background/20 backdrop-blur-2xl border border-transparent",
  },
}

export function GlassCard({
  children,
  variant = "frosted",
  intensity = "medium",
  className,
  animated = false,
  interactive = false,
}: GlassCardProps) {
  const baseStyles = variantStyles[variant][intensity]

  return (
    <motion.div
      className={cn(
        "rounded-lg border overflow-hidden relative",
        baseStyles,
        interactive && "transition-all duration-300 hover:scale-[1.02] hover:shadow-lg cursor-pointer",
        variant === "prismatic" && "glass-border-gradient",
        className,
      )}
      initial={animated ? { opacity: 0, y: 20 } : undefined}
      animate={animated ? { opacity: 1, y: 0 } : undefined}
      transition={animated ? { duration: 0.4, ease: [0.4, 0.0, 0.2, 1] } : undefined}
      whileHover={interactive ? { y: -4 } : undefined}
    >
      {variant === "liquid" && animated && (
        <div className="absolute inset-0 opacity-50 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 animate-[liquidFlow_8s_ease_infinite]" />
        </div>
      )}
      {variant === "aurora" && (
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute inset-0 bg-mesh-gradient" />
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
