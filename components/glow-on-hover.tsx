"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface GlowOnHoverProps {
  children: ReactNode
  className?: string
  glowColor?: string
}

export function GlowOnHover({ children, className, glowColor = "rgba(201,169,97,0.4)" }: GlowOnHoverProps) {
  return (
    <motion.div
      className={className}
      whileHover={{
        boxShadow: `0 0 20px ${glowColor}`,
      }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}
