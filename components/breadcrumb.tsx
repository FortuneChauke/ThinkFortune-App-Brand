"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface BreadcrumbProps {
  sections: Array<{ id: string; title: string; category?: string }>
  isVisible?: boolean
}

export function Breadcrumb({ sections, isVisible = true }: BreadcrumbProps) {
  const [activeSection, setActiveSection] = useState<{ title: string; category?: string } | null>(null)

  useEffect(() => {
    const scrollContainer = document.querySelector("main")
    if (!scrollContainer) return

    const visibleSections = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = sections.find((s) => s.id === entry.target.id)
          if (!section) return

          if (entry.isIntersecting) {
            // Store the intersection ratio for each visible section
            visibleSections.set(entry.target.id, entry.intersectionRatio)
          } else {
            // Remove from visible sections when not intersecting
            visibleSections.delete(entry.target.id)
          }
        })

        // Find the section with the highest intersection ratio
        let maxRatio = 0
        let mostVisibleId = ""

        visibleSections.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio
            mostVisibleId = id
          }
        })

        // Update active section to the most visible one
        if (mostVisibleId) {
          const section = sections.find((s) => s.id === mostVisibleId)
          if (section) {
            setActiveSection({ title: section.title, category: section.category })
          }
        }
      },
      {
        root: scrollContainer,
        rootMargin: "-10% 0px -60% 0px",
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
      },
    )

    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [sections])

  return (
    <AnimatePresence mode="wait">
      {isVisible && activeSection && (
        <motion.div
          key={activeSection.title}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="flex items-center gap-2 text-sm"
        >
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="h-4 w-px bg-border/30 mx-2 origin-left"
          />
          {activeSection.category && (
            <>
              <span className="text-primary font-medium">{activeSection.category}</span>
              <span className="text-muted-foreground">/</span>
            </>
          )}
          <span className="text-foreground font-medium">{activeSection.title}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
