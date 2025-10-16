"use client"

import { motion, AnimatePresence } from "framer-motion"
import { SpinnerLoader, LiquidLoader } from "./loading-states"

interface LoadingOverlayProps {
  isLoading: boolean
  message?: string
  variant?: "spinner" | "liquid"
}

export function LoadingOverlay({ isLoading, message, variant = "spinner" }: LoadingOverlayProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
            className="flex flex-col items-center gap-4"
          >
            {variant === "spinner" ? <SpinnerLoader size={48} /> : <LiquidLoader />}
            {message && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground text-sm"
              >
                {message}
              </motion.p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
