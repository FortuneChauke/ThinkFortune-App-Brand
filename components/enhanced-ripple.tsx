"use client"

import type React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import type { MouseEvent } from "react"

interface EnhancedRippleProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  rippleColor?: string
  rippleSize?: "small" | "medium" | "large"
  multiRipple?: boolean
  liquidEffect?: boolean
}

interface Ripple {
  x: number
  y: number
  id: number
}

const rippleSizes = {
  small: 200,
  medium: 400,
  large: 600,
}

export function EnhancedRipple({
  children,
  className,
  onClick,
  rippleColor = "rgba(201, 169, 97, 0.4)",
  rippleSize = "medium",
  multiRipple = false,
  liquidEffect = false,
}: EnhancedRippleProps) {
  const [ripples, setRipples] = useState<Ripple[]>([])

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newRipple = {
      x,
      y,
      id: Date.now(),
    }

    setRipples((prev) => (multiRipple ? [...prev, newRipple] : [newRipple]))

    setTimeout(
      () => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id))
      },
      liquidEffect ? 1200 : 800,
    )

    onClick?.()
  }

  const maxSize = rippleSizes[rippleSize]

  return (
    <div className={`relative overflow-hidden ${className}`} onClick={handleClick}>
      {children}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
              background: liquidEffect ? `radial-gradient(circle, ${rippleColor} 0%, transparent 70%)` : rippleColor,
              filter: liquidEffect ? "blur(8px)" : "blur(2px)",
            }}
            initial={{
              width: 0,
              height: 0,
              opacity: 1,
              x: 0,
              y: 0,
            }}
            animate={{
              width: maxSize,
              height: maxSize,
              opacity: 0,
              x: -maxSize / 2,
              y: -maxSize / 2,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: liquidEffect ? 1.2 : 0.8,
              ease: liquidEffect ? [0.4, 0.0, 0.2, 1] : "easeOut",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
