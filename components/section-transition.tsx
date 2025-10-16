"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface SectionTransitionProps {
  children: ReactNode
  className?: string
  index?: number
}

export function SectionTransition({ children, className, index = 0 }: SectionTransitionProps) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-150px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.4, 0.0, 0.2, 1],
      }}
    >
      {children}
    </motion.section>
  )
}
