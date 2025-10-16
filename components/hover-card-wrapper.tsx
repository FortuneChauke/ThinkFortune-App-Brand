"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface HoverCardWrapperProps {
  children: ReactNode
  className?: string
  intensity?: "subtle" | "medium" | "strong"
}

export function HoverCardWrapper({ children, className, intensity = "medium" }: HoverCardWrapperProps) {
  const intensityConfig = {
    subtle: { y: -2, scale: 1.01, shadow: "0 4px 12px rgba(0,0,0,0.15)" },
    medium: { y: -4, scale: 1.02, shadow: "0 8px 24px rgba(0,0,0,0.25)" },
    strong: { y: -8, scale: 1.03, shadow: "0 12px 40px rgba(0,0,0,0.35)" },
  }

  const config = intensityConfig[intensity]

  return (
    <motion.div
      className={className}
      whileHover={{
        y: config.y,
        scale: config.scale,
        boxShadow: config.shadow,
      }}
      transition={{ duration: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
