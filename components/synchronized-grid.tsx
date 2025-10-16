"use client"

import { motion } from "framer-motion"
import { timing, easing } from "@/lib/motion-language"
import { cn } from "@/lib/utils"
import type React from "react"

interface SynchronizedGridProps {
  children: React.ReactNode[]
  columns?: 2 | 3 | 4
  className?: string
  pattern?: "cascade" | "wave" | "radial" | "synchronized"
}

export function SynchronizedGrid({ children, columns = 3, className, pattern = "cascade" }: SynchronizedGridProps) {
  const getDelay = (index: number) => {
    const row = Math.floor(index / columns)
    const col = index % columns

    switch (pattern) {
      case "cascade":
        return index * 0.1
      case "wave":
        return (row + col) * 0.08
      case "radial":
        const centerRow = Math.floor(children.length / columns / 2)
        const centerCol = Math.floor(columns / 2)
        const distance = Math.sqrt(Math.pow(row - centerRow, 2) + Math.pow(col - centerCol, 2))
        return distance * 0.1
      case "synchronized":
        return 0
      default:
        return index * 0.1
    }
  }

  return (
    <div className={cn(`grid gap-6`, className)} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {children.map((child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: timing.slow,
            delay: getDelay(index),
            ease: easing.signature,
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  )
}
