"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

export interface BackgroundSettings {
  meshGradient: boolean
  gridOverlay: boolean
  organicBlobs: boolean
  colorZones: boolean
}

interface BackgroundControlsProps {
  settings: BackgroundSettings
  onSettingsChange: (settings: BackgroundSettings) => void
}

export function BackgroundControls({ settings, onSettingsChange }: BackgroundControlsProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleSetting = (key: keyof BackgroundSettings) => {
    onSettingsChange({
      ...settings,
      [key]: !settings[key],
    })
  }

  const enableAll = () => {
    onSettingsChange({
      meshGradient: true,
      gridOverlay: true,
      organicBlobs: true,
      colorZones: true,
    })
  }

  const disableAll = () => {
    onSettingsChange({
      meshGradient: false,
      gridOverlay: false,
      organicBlobs: false,
      colorZones: false,
    })
  }

  const activeCount = Object.values(settings).filter(Boolean).length

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 bg-background/60 backdrop-blur-md border border-border/50 text-foreground rounded-full shadow-md hover:border-primary/50 hover:bg-background/80 hover:scale-105 transition-all duration-200 flex items-center justify-center relative"
        title="Background Controls"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
          />
        </svg>
        {activeCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
            {activeCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[1300]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 z-[1400] w-72 bg-background/80 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="p-4 border-b border-border/50">
                <h3 className="font-semibold text-foreground mb-1">Background Effects</h3>
                <p className="text-xs text-muted-foreground">Toggle individual background layers</p>
              </div>

              <div className="p-2">
                <button
                  onClick={() => toggleSetting("meshGradient")}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-colors ${
                    settings.meshGradient
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-foreground hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-primary/20 to-secondary/20" />
                    <span>Mesh Gradient</span>
                  </div>
                  {settings.meshGradient && <span className="text-primary">✓</span>}
                </button>

                <button
                  onClick={() => toggleSetting("gridOverlay")}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-colors ${
                    settings.gridOverlay
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-foreground hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-grid-overlay bg-muted" />
                    <span>Grid Overlay</span>
                  </div>
                  {settings.gridOverlay && <span className="text-primary">✓</span>}
                </button>

                <button
                  onClick={() => toggleSetting("organicBlobs")}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-colors ${
                    settings.organicBlobs
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-foreground hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-organic-blobs bg-muted" />
                    <span>Organic Blobs</span>
                  </div>
                  {settings.organicBlobs && <span className="text-primary">✓</span>}
                </button>

                <button
                  onClick={() => toggleSetting("colorZones")}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-colors ${
                    settings.colorZones
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-foreground hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-orange-500/20 to-blue-500/20" />
                    <span>Color Zones</span>
                  </div>
                  {settings.colorZones && <span className="text-primary">✓</span>}
                </button>
              </div>

              <div className="p-4 border-t border-border/50 flex gap-2">
                <Button onClick={enableAll} size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                  Enable All
                </Button>
                <Button onClick={disableAll} size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                  Disable All
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
