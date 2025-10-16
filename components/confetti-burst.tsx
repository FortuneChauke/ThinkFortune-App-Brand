"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  color: string
  rotation: number
  scale: number
}

interface ConfettiBurstProps {
  trigger: boolean
  onComplete?: () => void
}

export function ConfettiBurst({ trigger, onComplete }: ConfettiBurstProps) {
  const [particles, setParticles] = useState<Particle[]>([])

  const colors = ["#C9A961", "#B87333", "#D4AF77", "#8B9B7E", "#F5F5F0"]

  useEffect(() => {
    if (trigger) {
      const newParticles: Particle[] = Array.from({ length: 30 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 200 - 100,
        y: Math.random() * 200 - 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        scale: Math.random() * 0.5 + 0.5,
      }))

      setParticles(newParticles)

      setTimeout(() => {
        setParticles([])
        onComplete?.()
      }, 1500)
    }
  }, [trigger])

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] flex items-center justify-center">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-3 h-3 rounded-sm"
          style={{ backgroundColor: particle.color }}
          initial={{ x: 0, y: 0, opacity: 1, scale: particle.scale, rotate: 0 }}
          animate={{
            x: particle.x,
            y: particle.y,
            opacity: 0,
            rotate: particle.rotation,
          }}
          transition={{
            duration: 1.5,
            ease: [0.4, 0.0, 0.2, 1],
          }}
        />
      ))}
    </div>
  )
}
