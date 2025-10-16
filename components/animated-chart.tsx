"use client"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface DataPoint {
  label: string
  value: number
  color?: string
}

interface AnimatedChartProps {
  data: DataPoint[]
  type?: "bar" | "line"
  className?: string
  height?: number
  animated?: boolean
}

export function AnimatedChart({ data, type = "bar", className, height = 200, animated = true }: AnimatedChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value))

  const getLinePath = () => {
    if (type !== "line" || data.length === 0) return ""

    const width = 100 / data.length
    const points = data.map((point, index) => {
      const x = index * width + width / 2
      const y = 100 - (point.value / maxValue) * 100
      return `${x},${y}`
    })

    return `M ${points.join(" L ")}`
  }

  return (
    <div className={cn("glass-liquid-depth rounded-xl p-6 border border-primary/20", className)}>
      <div className="relative" style={{ height: `${height}px` }}>
        {type === "line" && (
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>
            <motion.path
              d={getLinePath()}
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={animated ? { pathLength: 0, opacity: 0 } : { pathLength: 1 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
              }}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}

        <div className="flex items-end justify-between gap-4 h-full relative">
          {data.map((point, index) => {
            const heightPercent = (point.value / maxValue) * 100

            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2 h-full">
                <div className="flex-1 w-full flex flex-col items-center justify-end relative">
                  <motion.div
                    className="absolute -top-6 left-1/2 -translate-x-1/2 bg-primary/10 backdrop-blur-sm px-2 py-0.5 rounded text-xs font-semibold text-primary whitespace-nowrap z-10"
                    initial={animated ? { opacity: 0, y: 10 } : { opacity: 1 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1 + 0.3,
                    }}
                  >
                    {point.value.toLocaleString()}
                  </motion.div>

                  {type === "bar" ? (
                    <motion.div
                      className="w-full rounded-t-lg relative group overflow-hidden"
                      style={{
                        background: point.color || "linear-gradient(to top, var(--primary), var(--accent))",
                      }}
                      initial={animated ? { height: 0, opacity: 0 } : { height: `${heightPercent}%` }}
                      whileInView={{ height: `${heightPercent}%`, opacity: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{
                        duration: 1,
                        delay: index * 0.15,
                        ease: [0.4, 0.0, 0.2, 1],
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent"
                        initial={{ y: "100%" }}
                        animate={{ y: "-100%" }}
                        transition={{
                          duration: 2,
                          delay: index * 0.15 + 1,
                          ease: "easeInOut",
                        }}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      className="absolute w-4 h-4 rounded-full shadow-lg ring-2 ring-background z-20"
                      style={{
                        background: point.color || "linear-gradient(135deg, var(--primary), var(--accent))",
                        bottom: `${heightPercent}%`,
                      }}
                      initial={animated ? { scale: 0, opacity: 0 } : { scale: 1 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{
                        duration: 0.6,
                        delay: index * 0.1 + 0.5,
                        type: "spring",
                        stiffness: 200,
                      }}
                      whileHover={{ scale: 1.5 }}
                    >
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: point.color || "var(--primary)",
                        }}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: index * 0.2,
                        }}
                      />
                    </motion.div>
                  )}
                </div>
                <motion.span
                  className="text-xs text-muted-foreground font-medium"
                  initial={animated ? { opacity: 0 } : { opacity: 1 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1 + 0.2,
                  }}
                >
                  {point.label}
                </motion.span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
