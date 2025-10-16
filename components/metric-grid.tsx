"use client"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface Metric {
  label: string
  value: string | number
  icon?: string
  unit?: string
  color?: string
}

interface MetricGridProps {
  metrics: Metric[]
  columns?: 2 | 3 | 4
  className?: string
  animated?: boolean
}

export function MetricGrid({ metrics, columns = 3, className, animated = true }: MetricGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20,
      },
    },
  }

  return (
    <motion.div
      className={cn(
        "grid gap-3",
        columns === 2 && "grid-cols-1 sm:grid-cols-2",
        columns === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className,
      )}
      initial={animated ? "hidden" : undefined}
      whileInView={animated ? "visible" : undefined}
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      {metrics.map((metric, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          className="glass-liquid-depth rounded-lg p-4 border border-primary/20 text-center"
          whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0, 0, 0, 0.15)" }}
        >
          {metric.icon && <div className="text-xl mb-1">{metric.icon}</div>}
          <div className="text-sm text-muted-foreground mb-1">{metric.label}</div>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-2xl font-bold" style={{ color: metric.color || "var(--foreground)" }}>
              {metric.value}
            </span>
            {metric.unit && <span className="text-sm text-muted-foreground">{metric.unit}</span>}
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
