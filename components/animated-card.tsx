"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { cardHover } from "@/lib/animations"
import type { ReactNode } from "react"

interface AnimatedCardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function AnimatedCard({ children, className, onClick }: AnimatedCardProps) {
  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      variants={cardHover}
      onClick={onClick}
      className={onClick ? "cursor-pointer" : ""}
    >
      <Card className={className}>{children}</Card>
    </motion.div>
  )
}
