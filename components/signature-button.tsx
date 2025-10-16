"use client"

import { motion } from "framer-motion"
import { timing, easing, hover, tap } from "@/lib/motion-language"
import { cn } from "@/lib/utils"
import type React from "react"

interface SignatureButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary" | "ghost"
  className?: string
  disabled?: boolean
}

export function SignatureButton({
  children,
  onClick,
  variant = "primary",
  className,
  disabled = false,
}: SignatureButtonProps) {
  const variants = {
    primary: "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20",
    secondary: "glass-liquid-depth border-primary/30 text-foreground",
    ghost: "bg-transparent hover:bg-muted/20 text-foreground",
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative px-6 py-3 rounded-lg font-medium overflow-hidden transition-colors",
        variants[variant],
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
      whileHover={!disabled ? hover.lift : undefined}
      whileTap={!disabled ? tap.press : undefined}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: timing.normal,
        ease: easing.signature,
      }}
    >
      {/* Shimmer effect */}
      {variant === "primary" && !disabled && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
            ease: "linear",
          }}
        />
      )}

      {/* Content */}
      <span className="relative z-10">{children}</span>

      {/* Glow on hover */}
      {!disabled && (
        <motion.div
          className="absolute inset-0 bg-primary/20 rounded-lg blur-xl"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: timing.fast }}
        />
      )}
    </motion.button>
  )
}
