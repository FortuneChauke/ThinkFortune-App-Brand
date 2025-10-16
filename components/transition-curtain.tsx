"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

interface TransitionCurtainProps {
  isTransitioning: boolean
  direction?: "horizontal" | "vertical" | "radial"
}

export function TransitionCurtain({ isTransitioning, direction = "horizontal" }: TransitionCurtainProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (isTransitioning) {
      setShow(true)
    } else {
      const timer = setTimeout(() => setShow(false), 800)
      return () => clearTimeout(timer)
    }
  }, [isTransitioning])

  const horizontalVariants = {
    initial: { scaleX: 0, originX: 0 },
    animate: { scaleX: 1, originX: 0 },
    exit: { scaleX: 0, originX: 1 },
  }

  const verticalVariants = {
    initial: { scaleY: 0, originY: 0 },
    animate: { scaleY: 1, originY: 0 },
    exit: { scaleY: 0, originY: 1 },
  }

  const radialVariants = {
    initial: { scale: 0, opacity: 1 },
    animate: { scale: 3, opacity: 1 },
    exit: { scale: 3, opacity: 0 },
  }

  const variants =
    direction === "horizontal" ? horizontalVariants : direction === "vertical" ? verticalVariants : radialVariants

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9998] pointer-events-none"
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.6, ease: [0.4, 0.0, 0.2, 1] }}
        >
          {direction === "radial" ? (
            <motion.div
              className="absolute top-1/2 left-1/2 w-full h-full bg-gradient-to-br from-primary/20 via-background to-accent/20 backdrop-blur-xl rounded-full"
              variants={variants}
              style={{ transformOrigin: "center" }}
            />
          ) : (
            <motion.div
              className="w-full h-full bg-gradient-to-br from-primary/20 via-background to-accent/20 backdrop-blur-xl"
              variants={variants}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
