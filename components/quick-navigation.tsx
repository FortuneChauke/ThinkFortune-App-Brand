"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Tooltip } from "@/components/tooltip"

interface QuickNavigationProps {
  sections: Array<{ id: string; title: string; category?: string }>
}

export function QuickNavigation({ sections }: QuickNavigationProps) {
  const [activeSection, setActiveSection] = useState<string>("")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const scrollContainer = document.querySelector("main")
    if (!scrollContainer) return

    const handleScroll = () => {
      setIsVisible(scrollContainer.scrollTop > 300)
    }

    const visibleSections = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio)
          } else {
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

        if (mostVisibleId) {
          setActiveSection(mostVisibleId)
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

    scrollContainer.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => {
      observer.disconnect()
      scrollContainer.removeEventListener("scroll", handleScroll)
    }
  }, [sections])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    const scrollContainer = document.querySelector("main")
    if (element && scrollContainer) {
      const elementTop = element.offsetTop
      scrollContainer.scrollTo({ top: elementTop - 100, behavior: "smooth" })
    }
  }

  const scrollToTop = () => {
    const scrollContainer = document.querySelector("main")
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed right-6 top-1/2 -translate-y-1/2 z-[1100] flex flex-col gap-2"
        >
          {sections.map((section) => (
            <Tooltip key={section.id} content={section.title} position="left">
              <motion.button
                onClick={() => scrollToSection(section.id)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeSection === section.id
                    ? "bg-primary scale-125 ring-2 ring-primary/30"
                    : "bg-muted hover:bg-primary/50 hover:scale-110"
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`Go to ${section.title}`}
              />
            </Tooltip>
          ))}

          <div className="h-px bg-border my-2" />

          <Tooltip content="Back to top" position="left">
            <motion.button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Scroll to top"
            >
              <svg
                className="w-4 h-4 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </motion.button>
          </Tooltip>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
