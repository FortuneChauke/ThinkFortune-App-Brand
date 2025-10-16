"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface AnimatedUnderlineProps {
  children: ReactNode
  className?: string
}

export function AnimatedUnderline({ children, className }: AnimatedUnderlineProps) {
  return (
    <motion.span className={`relative inline-block ${className}`} initial="rest" whileHover="hover" animate="rest">
      {children}
      <motion.span
        className="absolute bottom-0 left-0 h-[2px] bg-primary"
        variants={{
          rest: { width: 0 },
          hover: { width: "100%" },
        }}
        transition={{ duration: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
      />
    </motion.span>
  )
}
