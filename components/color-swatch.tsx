"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useToast } from "@/components/toast"

interface ColorSwatchProps {
  color: string
  name: string
  hex: string
  description?: string
  featured?: boolean
}

export function ColorSwatch({ color, name, hex, description, featured }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false)
  const { addToast } = useToast()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(true)
      addToast(`Copied ${hex} to clipboard!`, "success")

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (err) {
      addToast("Failed to copy", "error")
    }
  }

  return (
    <motion.div
      className="flex items-center gap-4 group cursor-pointer relative"
      onClick={handleCopy}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <motion.div
        className={`w-16 h-16 rounded border border-border shadow-sm relative overflow-hidden ${featured ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}
        style={{ backgroundColor: color }}
        whileHover={{ boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}
      >
        {/* Copy indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={copied ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          className="absolute inset-0 bg-[#8B9B7E]/90 flex items-center justify-center"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
      </motion.div>
      <div className="flex-1">
        <p className="font-medium text-foreground">{name}</p>
        <p className="text-sm text-muted-foreground">{hex}</p>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
      </div>
      {/* Hover hint */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileHover={{ opacity: 1, x: 0 }}
        className="absolute right-0 top-1/2 -translate-y-1/2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
      >
        Click to copy
      </motion.div>
    </motion.div>
  )
}
