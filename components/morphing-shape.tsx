"use client"

import { motion } from "framer-motion"

interface MorphingShapeProps {
  className?: string
}

export function MorphingShape({ className }: MorphingShapeProps) {
  return (
    <motion.div
      className={`rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 ${className}`}
      animate={{
        borderRadius: ["50%", "40%", "50%", "60%", "50%"],
        rotate: [0, 90, 180, 270, 360],
      }}
      transition={{
        duration: 10,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    />
  )
}
