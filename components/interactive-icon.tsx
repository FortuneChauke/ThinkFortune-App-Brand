"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface InteractiveIconProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function InteractiveIcon({ children, className, onClick }: InteractiveIconProps) {
  return (
    <motion.div
      className={`cursor-pointer ${className}`}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9, rotate: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}
