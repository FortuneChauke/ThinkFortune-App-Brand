"use client"

import { motion } from "framer-motion"

interface PulseDotProps {
  className?: string
  color?: string
}

export function PulseDot({ className, color = "bg-primary" }: PulseDotProps) {
  return (
    <div className={`relative inline-flex ${className}`}>
      <motion.span
        className={`absolute inline-flex h-full w-full rounded-full ${color} opacity-75`}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.75, 0, 0.75],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <span className={`relative inline-flex rounded-full h-3 w-3 ${color}`} />
    </div>
  )
}
