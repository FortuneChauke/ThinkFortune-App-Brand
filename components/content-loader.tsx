"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ContentLoaderProps {
  type?: "card" | "list" | "profile" | "table"
  count?: number
  className?: string
}

export function ContentLoader({ type = "card", count = 3, className }: ContentLoaderProps) {
  const renderCard = (index: number) => (
    <motion.div
      key={index}
      className="glass-liquid-depth rounded-xl p-6 space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <div className="shimmer h-32 bg-muted/30 rounded-lg" />
      <div className="space-y-2">
        <div className="shimmer h-4 bg-muted/30 rounded w-3/4" />
        <div className="shimmer h-3 bg-muted/20 rounded w-full" />
        <div className="shimmer h-3 bg-muted/20 rounded w-5/6" />
      </div>
    </motion.div>
  )

  const renderList = (index: number) => (
    <motion.div
      key={index}
      className="glass-liquid-depth rounded-lg p-4 flex items-center gap-4"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
    >
      <div className="shimmer w-12 h-12 bg-muted/30 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="shimmer h-4 bg-muted/30 rounded w-1/2" />
        <div className="shimmer h-3 bg-muted/20 rounded w-3/4" />
      </div>
    </motion.div>
  )

  const renderProfile = () => (
    <motion.div
      className="glass-liquid-depth rounded-xl p-8 space-y-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center gap-6">
        <div className="shimmer w-24 h-24 bg-muted/30 rounded-full" />
        <div className="flex-1 space-y-3">
          <div className="shimmer h-6 bg-muted/30 rounded w-1/3" />
          <div className="shimmer h-4 bg-muted/20 rounded w-1/2" />
        </div>
      </div>
      <div className="space-y-3">
        <div className="shimmer h-4 bg-muted/20 rounded w-full" />
        <div className="shimmer h-4 bg-muted/20 rounded w-5/6" />
        <div className="shimmer h-4 bg-muted/20 rounded w-4/6" />
      </div>
    </motion.div>
  )

  const renderTable = (index: number) => (
    <motion.div
      key={index}
      className="glass-liquid-depth rounded-lg p-4 flex items-center gap-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex-1">
          <div className="shimmer h-4 bg-muted/30 rounded" />
        </div>
      ))}
    </motion.div>
  )

  return (
    <div className={cn("space-y-4", className)}>
      {type === "card" && Array.from({ length: count }).map((_, i) => renderCard(i))}
      {type === "list" && Array.from({ length: count }).map((_, i) => renderList(i))}
      {type === "profile" && renderProfile()}
      {type === "table" && Array.from({ length: count }).map((_, i) => renderTable(i))}
    </div>
  )
}
