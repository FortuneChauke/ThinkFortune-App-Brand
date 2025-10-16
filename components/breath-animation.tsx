"use client"

import { motion } from "framer-motion"
import type React from "react"

interface BreathAnimationProps {
  children: React.ReactNode
  duration?: number
  scale?: [number, number]
  className?: string
}

export function BreathAnimation({ children, duration = 4, scale = [1, 1.02], className }: BreathAnimationProps) {
  return (
    <motion.div
      className={className}
      animate={{
        scale,
      }}
      transition={{
        duration,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  )
}
