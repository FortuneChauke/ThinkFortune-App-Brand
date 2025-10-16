"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface KeyboardShortcutsProps {
  isOpen: boolean
  onClose: () => void
}

export function KeyboardShortcuts({ isOpen, onClose }: KeyboardShortcutsProps) {
  const shortcuts = [
    { key: "?", description: "Show keyboard shortcuts" },
    { key: "K", description: "Open search", modifier: "Ctrl" },
    { key: "M", description: "Toggle menu" },
    { key: "E", description: "Expand all sections" },
    { key: "C", description: "Collapse all sections" },
    { key: "T", description: "Scroll to top" },
    { key: "↑/↓", description: "Navigate sections" },
    { key: "Esc", description: "Close dialogs" },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1400]"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: [0.4, 0.0, 0.2, 1] }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-[1500]"
          >
            <Card className="bg-background/95 backdrop-blur-xl border border-border shadow-2xl p-6 mx-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Keyboard Shortcuts</h2>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full hover:bg-muted transition-colors flex items-center justify-center"
                  aria-label="Close shortcuts"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-3">
                {shortcuts.map((shortcut, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <span className="text-sm text-muted-foreground">{shortcut.description}</span>
                    <div className="flex items-center gap-1">
                      {shortcut.modifier && (
                        <>
                          <Badge className="bg-muted text-foreground border border-border font-mono text-xs px-2 py-1">
                            {shortcut.modifier}
                          </Badge>
                          <span className="text-muted-foreground">+</span>
                        </>
                      )}
                      <Badge className="bg-muted text-foreground border border-border font-mono text-xs px-2 py-1">
                        {shortcut.key}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground text-center">
                  Press <kbd className="px-2 py-1 bg-muted rounded text-foreground">?</kbd> anytime to toggle this
                  dialog
                </p>
              </div>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export function useKeyboardShortcuts(callbacks: {
  onToggleMenu?: () => void
  onOpenSearch?: () => void
  onExpandAll?: () => void
  onCollapseAll?: () => void
  onScrollToTop?: () => void
}) {
  const [showShortcuts, setShowShortcuts] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }

      // Show shortcuts dialog
      if (e.key === "?" && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        setShowShortcuts((prev) => !prev)
        return
      }

      // Close dialogs with Escape
      if (e.key === "Escape") {
        setShowShortcuts(false)
        return
      }

      // Toggle menu with M
      if (e.key === "m" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        callbacks.onToggleMenu?.()
        return
      }

      // Open search with Ctrl/Cmd + K
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        callbacks.onOpenSearch?.()
        return
      }

      // Expand all sections with E
      if (e.key === "e" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        callbacks.onExpandAll?.()
        return
      }

      // Collapse all sections with C
      if (e.key === "c" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        callbacks.onCollapseAll?.()
        return
      }

      // Scroll to top with T
      if (e.key === "t" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        callbacks.onScrollToTop?.()
        return
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [callbacks])

  return { showShortcuts, setShowShortcuts }
}
