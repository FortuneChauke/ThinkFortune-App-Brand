"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import type { ReactNode } from "react"

interface AnimatedBadgeProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function AnimatedBadge({ children, className, delay = 0 }: AnimatedBadgeProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.3, delay, type: "spring", stiffness: 400, damping: 17 },
        },
      }}
      initial="hidden"
      animate="visible"
    >
      <Badge className={className}>{children}</Badge>
    </motion.div>
  )
}
