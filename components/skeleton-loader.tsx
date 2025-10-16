"use client"

import { motion } from "framer-motion"
import { shimmer } from "@/lib/animations"

interface SkeletonLoaderProps {
  variant?: "card" | "text" | "heading" | "color-swatch" | "typography-sample"
  count?: number
  className?: string
}

export function SkeletonLoader({ variant = "card", count = 1, className = "" }: SkeletonLoaderProps) {
  const skeletons = Array.from({ length: count }, (_, i) => i)

  const renderSkeleton = () => {
    switch (variant) {
      case "card":
        return (
          <motion.div
            className={`bg-card/60 backdrop-blur-sm border border-border/50 rounded-lg p-6 ${className}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="shimmer h-6 w-3/4 rounded mb-4"
              variants={shimmer}
              initial="initial"
              animate="animate"
            />
            <motion.div
              className="shimmer h-4 w-full rounded mb-2"
              variants={shimmer}
              initial="initial"
              animate="animate"
            />
            <motion.div
              className="shimmer h-4 w-5/6 rounded mb-2"
              variants={shimmer}
              initial="initial"
              animate="animate"
            />
            <motion.div className="shimmer h-4 w-4/6 rounded" variants={shimmer} initial="initial" animate="animate" />
          </motion.div>
        )

      case "text":
        return (
          <div className={`space-y-2 ${className}`}>
            <motion.div className="shimmer h-4 w-full rounded" variants={shimmer} initial="initial" animate="animate" />
            <motion.div className="shimmer h-4 w-5/6 rounded" variants={shimmer} initial="initial" animate="animate" />
            <motion.div className="shimmer h-4 w-4/6 rounded" variants={shimmer} initial="initial" animate="animate" />
          </div>
        )

      case "heading":
        return (
          <motion.div
            className={`shimmer h-8 w-2/3 rounded ${className}`}
            variants={shimmer}
            initial="initial"
            animate="animate"
          />
        )

      case "color-swatch":
        return (
          <motion.div
            className={`bg-card/60 backdrop-blur-sm border border-border/50 rounded-lg p-4 ${className}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="shimmer h-24 w-full rounded-lg mb-3"
              variants={shimmer}
              initial="initial"
              animate="animate"
            />
            <motion.div
              className="shimmer h-4 w-1/2 rounded mb-2"
              variants={shimmer}
              initial="initial"
              animate="animate"
            />
            <motion.div className="shimmer h-3 w-3/4 rounded" variants={shimmer} initial="initial" animate="animate" />
          </motion.div>
        )

      case "typography-sample":
        return (
          <motion.div
            className={`bg-card/60 backdrop-blur-sm border border-border/50 rounded-lg p-6 ${className}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="shimmer h-10 w-full rounded mb-4"
              variants={shimmer}
              initial="initial"
              animate="animate"
            />
            <motion.div
              className="shimmer h-6 w-5/6 rounded mb-3"
              variants={shimmer}
              initial="initial"
              animate="animate"
            />
            <motion.div
              className="shimmer h-4 w-full rounded mb-2"
              variants={shimmer}
              initial="initial"
              animate="animate"
            />
            <motion.div className="shimmer h-4 w-4/5 rounded" variants={shimmer} initial="initial" animate="animate" />
          </motion.div>
        )

      default:
        return (
          <motion.div
            className={`shimmer h-20 w-full rounded ${className}`}
            variants={shimmer}
            initial="initial"
            animate="animate"
          />
        )
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="space-y-4">
      {skeletons.map((i) => (
        <div key={i}>{renderSkeleton()}</div>
      ))}
    </motion.div>
  )
}
