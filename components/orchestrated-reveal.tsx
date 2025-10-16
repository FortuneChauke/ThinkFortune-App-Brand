"use client"

import { motion } from "framer-motion"
import { timing, easing, stagger } from "@/lib/motion-language"
import type React from "react"

interface OrchestratedRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export function OrchestratedReveal({ children, delay = 0, className }: OrchestratedRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: timing.normal,
        delay,
        ease: easing.signature,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{
          duration: timing.slow,
          delay: delay + 0.1,
          ease: easing.enter,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

interface CascadeRevealProps {
  children: React.ReactNode[]
  speed?: "quick" | "normal" | "slow"
  className?: string
}

export function CascadeReveal({ children, speed = "normal", className }: CascadeRevealProps) {
  const staggerConfig = stagger[speed]

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: staggerConfig,
        },
      }}
    >
      {children.map((child, index) => (
        <motion.div
          key={index}
          variants={{
            hidden: { opacity: 0, y: 30, scale: 0.95 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: {
                duration: timing.normal,
                ease: easing.signature,
              },
            },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  )
}
