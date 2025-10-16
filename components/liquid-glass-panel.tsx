"use client"

import type React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface LiquidGlassPanelProps {
  children: React.ReactNode
  className?: string
  flowSpeed?: "slow" | "medium" | "fast"
  morphing?: boolean
  glowIntensity?: "low" | "medium" | "high"
}

const flowSpeeds = {
  slow: "12s",
  medium: "8s",
  fast: "5s",
}

const glowIntensities = {
  low: "0 0 20px rgba(201, 169, 97, 0.1)",
  medium: "0 0 30px rgba(201, 169, 97, 0.2), inset 0 0 20px rgba(201, 169, 97, 0.1)",
  high: "0 0 40px rgba(201, 169, 97, 0.3), inset 0 0 30px rgba(201, 169, 97, 0.15)",
}

export function LiquidGlassPanel({
  children,
  className,
  flowSpeed = "medium",
  morphing = true,
  glowIntensity = "medium",
}: LiquidGlassPanelProps) {
  return (
    <motion.div
      className={cn("relative rounded-2xl overflow-hidden border border-primary/30", className)}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.4, 0.0, 0.2, 1] }}
      style={{
        boxShadow: glowIntensities[glowIntensity],
      }}
    >
      {/* Liquid flowing gradient background */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "linear-gradient(135deg, rgba(201, 169, 97, 0.2), rgba(184, 115, 51, 0.15), rgba(212, 175, 119, 0.2), rgba(201, 169, 97, 0.15))",
          backgroundSize: "400% 400%",
          animation: `liquidFlow ${flowSpeeds[flowSpeed]} ease infinite`,
        }}
      />

      {/* Morphing blob overlay */}
      {morphing && (
        <>
          <motion.div
            className="absolute w-[150%] h-[150%] -top-1/4 -left-1/4 opacity-40"
            style={{
              background: "radial-gradient(circle, rgba(201, 169, 97, 0.3) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
            animate={{
              borderRadius: ["60% 40% 30% 70% / 60% 30% 70% 40%", "30% 60% 70% 40% / 50% 60% 30% 60%"],
            }}
            transition={{
              duration: 10,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute w-[120%] h-[120%] -bottom-1/4 -right-1/4 opacity-30"
            style={{
              background: "radial-gradient(circle, rgba(184, 115, 51, 0.25) 0%, transparent 70%)",
              filter: "blur(50px)",
            }}
            animate={{
              borderRadius: ["40% 60% 50% 50% / 60% 40% 60% 40%", "60% 40% 30% 70% / 40% 60% 50% 50%"],
            }}
            transition={{
              duration: 12,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        </>
      )}

      {/* Glass layer with backdrop blur */}
      <div className="absolute inset-0 backdrop-blur-xl bg-background/20" />

      {/* Highlight overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 p-6">{children}</div>
    </motion.div>
  )
}
