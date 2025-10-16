"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

interface TableOfContentsProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  sections: Array<{ id: string; title: string; category: string }>
  stripVisible?: boolean
}

export function TableOfContents({ isOpen, setIsOpen, sections, stripVisible = false }: TableOfContentsProps) {
  const [activeSection, setActiveSection] = useState<string>("")
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const scrollContainer = document.querySelector("main")
    if (!scrollContainer) return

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

    return () => observer.disconnect()
  }, [sections])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    const scrollContainer = document.querySelector("main")
    if (element && scrollContainer) {
      const elementTop = element.offsetTop
      scrollContainer.scrollTo({ top: elementTop - 100, behavior: "smooth" })
      setIsOpen(false)
    }
  }

  const groupedSections = sections.reduce(
    (acc, section) => {
      if (!acc[section.category]) {
        acc[section.category] = []
      }
      acc[section.category].push(section)
      return acc
    },
    {} as Record<string, typeof sections>,
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1000]"
            onClick={() => setIsOpen(false)}
          />

          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ duration: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
            style={{ left: stripVisible ? "64px" : "0px" }}
            className={`fixed top-0 bottom-0 w-80 bg-background/95 backdrop-blur-xl border-r border-border z-[1100] overflow-y-auto custom-scrollbar transition-all duration-300 ${
              isMobile ? "sticky" : ""
            }`}
          >
            <div className="p-6">
              <div
                className={`flex items-center justify-between mb-6 ${isMobile ? "sticky top-0 bg-background/95 backdrop-blur-xl z-10 py-4 -mt-4" : ""}`}
              >
                <h2 className="font-serif text-2xl font-bold text-foreground">Contents</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full hover:bg-muted transition-colors flex items-center justify-center"
                  aria-label="Close menu"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="space-y-6">
                {Object.entries(groupedSections).map(([category, items]) => (
                  <div key={category}>
                    <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">{category}</h3>
                    <ul className="space-y-1">
                      {items.map((section) => (
                        <motion.li key={section.id} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                          <button
                            onClick={() => scrollToSection(section.id)}
                            className={`w-full text-left px-3 py-2 rounded text-sm transition-all duration-200 ${
                              activeSection === section.id
                                ? "bg-primary/10 text-primary font-medium border-l-2 border-primary"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                            }`}
                          >
                            {section.title}
                          </button>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
