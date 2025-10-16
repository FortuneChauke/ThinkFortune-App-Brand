"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SkeletonGridProps {
  rows?: number
  columns?: number
  className?: string
}

export function SkeletonGrid({ rows = 3, columns = 3, className }: SkeletonGridProps) {
  return (
    <div className={cn(`grid gap-4`, className)} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {Array.from({ length: rows * columns }).map((_, i) => (
        <motion.div
          key={i}
          className="glass-liquid-depth rounded-lg p-6 space-y-3"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
        >
          <div className="shimmer h-4 bg-muted/30 rounded w-3/4" />
          <div className="shimmer h-3 bg-muted/20 rounded w-full" />
          <div className="shimmer h-3 bg-muted/20 rounded w-5/6" />
        </motion.div>
      ))}
    </div>
  )
}
