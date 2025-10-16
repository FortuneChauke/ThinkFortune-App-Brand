"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

export function SectionControls() {
  const [isOpen, setIsOpen] = useState(false)

  const expandAll = () => {
    window.dispatchEvent(new Event("expandAllSections"))
  }

  const collapseAll = () => {
    window.dispatchEvent(new Event("collapseAllSections"))
  }

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 bg-background/60 backdrop-blur-md border border-border/50 text-foreground rounded-full shadow-md hover:border-primary/50 hover:bg-background/80 hover:scale-105 transition-all duration-200 flex items-center justify-center"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Section controls"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[1400]"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-12 right-0 z-[1500]"
            >
              <Card className="bg-background/95 backdrop-blur-xl border border-white/20 shadow-2xl p-4 min-w-[200px]">
                <div className="space-y-2">
                  <Button
                    onClick={() => {
                      expandAll()
                      setIsOpen(false)
                    }}
                    variant="ghost"
                    className="w-full justify-start text-sm hover:bg-muted"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Expand All
                  </Button>
                  <Button
                    onClick={() => {
                      collapseAll()
                      setIsOpen(false)
                    }}
                    variant="ghost"
                    className="w-full justify-start text-sm hover:bg-muted"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                    </svg>
                    Collapse All
                  </Button>
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
