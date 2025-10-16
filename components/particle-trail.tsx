"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import type { MouseEvent } from "react"

interface Particle {
  id: number
  x: number
  y: number
}

export function ParticleTrail() {
  const [particles, setParticles] = useState<Particle[]>([])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const newParticle: Particle = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    }

    setParticles((prev) => [...prev.slice(-10), newParticle])
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) => prev.filter((p) => Date.now() - p.id < 1000))
    }, 100)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998]" onMouseMove={handleMouseMove as any}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full bg-primary/40"
          style={{ left: particle.x, top: particle.y }}
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      ))}
    </div>
  )
}
