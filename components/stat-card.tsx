"use client"

import type React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  change?: number
  trend?: "up" | "down" | "neutral"
  icon?: React.ReactNode
  className?: string
  animated?: boolean
}

export function StatCard({ title, value, change, trend = "neutral", icon, className, animated = true }: StatCardProps) {
  const trendColors = {
    up: "text-success",
    down: "text-error",
    neutral: "text-muted-foreground",
  }

  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus

  return (
    <motion.div
      className={cn("glass-liquid-depth rounded-xl p-6 border border-primary/20", className)}
      initial={animated ? { opacity: 0, y: 20 } : undefined}
      whileInView={animated ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0, 0, 0, 0.15)" }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {icon && <div className="text-primary">{icon}</div>}
      </div>

      <div className="space-y-2">
        <motion.p
          className="text-3xl font-bold text-foreground"
          initial={animated ? { scale: 0.8, opacity: 0 } : undefined}
          whileInView={animated ? { scale: 1, opacity: 1 } : undefined}
          viewport={{ once: true }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          {value}
        </motion.p>

        {change !== undefined && (
          <div className={cn("flex items-center gap-1 text-sm font-medium", trendColors[trend])}>
            <TrendIcon className="w-4 h-4" />
            <span>{Math.abs(change)}%</span>
            <span className="text-muted-foreground text-xs">vs last period</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
