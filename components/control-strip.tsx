"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

interface ControlStripProps {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  onSearchOpen: () => void
  onSettingsOpen: () => void
}

export function ControlStrip({ menuOpen, setMenuOpen, onSearchOpen, onSettingsOpen }: ControlStripProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isHoveringZone, setIsHoveringZone] = useState(false)

  useEffect(() => {
    if (!isHoveringZone && !menuOpen) {
      const timer = setTimeout(() => setIsExpanded(false), 300)
      return () => clearTimeout(timer)
    }
  }, [isHoveringZone, menuOpen])

  useEffect(() => {
    if (menuOpen) {
      setIsExpanded(true)
    }
  }, [menuOpen])

  return (
    <>
      <div
        className="fixed left-0 top-0 h-screen w-12 z-[1250]"
        onMouseEnter={() => {
          setIsHoveringZone(true)
          setIsExpanded(true)
        }}
        onMouseLeave={() => setIsHoveringZone(false)}
      />

      <motion.div
        initial={{ x: -64 }}
        animate={{ x: isExpanded ? 0 : -64 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        onMouseEnter={() => setIsHoveringZone(true)}
        onMouseLeave={() => setIsHoveringZone(false)}
        className="fixed left-0 top-0 h-screen w-16 z-[1300] bg-background/80 backdrop-blur-xl border-r border-border/50 shadow-2xl"
      >
        <div className="h-full flex flex-col items-center justify-center gap-6 py-8">
          {/* Menu/Burger Button */}
          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-10 h-10 bg-background/60 backdrop-blur-md border border-border/50 text-foreground rounded-full shadow-md hover:border-primary/50 hover:bg-background/80 hover:scale-105 transition-all duration-200 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Toggle Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>

          {/* Search Button */}
          <motion.button
            onClick={onSearchOpen}
            className="w-10 h-10 bg-background/60 backdrop-blur-md border border-border/50 text-foreground rounded-full shadow-md hover:border-primary/50 hover:bg-background/80 hover:scale-105 transition-all duration-200 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Search (⌘K)"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </motion.button>

          <motion.button
            onClick={onSettingsOpen}
            className="w-10 h-10 bg-background/60 backdrop-blur-md border border-border/50 text-foreground rounded-full shadow-md hover:border-primary/50 hover:bg-background/80 hover:scale-105 transition-all duration-200 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Settings"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </motion.button>
        </div>
      </motion.div>
    </>
  )
}
