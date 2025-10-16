"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SkeletonLoader } from "./skeleton-loader"

interface CollapsibleSectionProps {
  id: string
  title: string
  category?: string
  children: React.ReactNode
  defaultOpen?: boolean
  className?: string
}

export function CollapsibleSection({
  id,
  title,
  category,
  children,
  defaultOpen = true,
  className = "",
}: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`section-${id}`)
      return saved !== null ? JSON.parse(saved) : defaultOpen
    }
    return defaultOpen
  })
  const [isLoading, setIsLoading] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    localStorage.setItem(`section-${id}`, JSON.stringify(isOpen))
  }, [isOpen, id])

  // Listen for global expand/collapse events
  useEffect(() => {
    const handleExpandAll = () => setIsOpen(true)
    const handleCollapseAll = () => setIsOpen(false)

    window.addEventListener("expandAllSections", handleExpandAll)
    window.addEventListener("collapseAllSections", handleCollapseAll)

    return () => {
      window.removeEventListener("expandAllSections", handleExpandAll)
      window.removeEventListener("collapseAllSections", handleCollapseAll)
    }
  }, [])

  const handleToggle = () => {
    if (!isOpen) {
      setIsLoading(true)
      setTimeout(() => setIsLoading(false), 300)
    }
    setIsOpen(!isOpen)
  }

  return (
    <section id={id} className={`border-b border-border overflow-hidden ${className}`}>
      <button
        onClick={handleToggle}
        className="w-full text-left hover:bg-muted/30 transition-colors duration-200 group"
        aria-expanded={isOpen}
        aria-controls={`${id}-content`}
      >
        <div className="container mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              {category && (
                <>
                  <span className="text-sm font-medium text-primary">{category}</span>
                  <span className="text-muted-foreground">/</span>
                </>
              )}
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">{title}</h2>
            </div>
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
            className="flex-shrink-0"
          >
            <svg
              className="w-6 h-6 text-primary group-hover:text-primary/80 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-content`}
            ref={contentRef}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="container mx-auto px-6 pb-16">
              {isLoading ? <SkeletonLoader variant="card" count={2} /> : children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
