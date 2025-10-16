"use client"

import { useTheme } from "next-themes"
import { useEffect, useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useToast } from "@/components/toast"

export interface BackgroundSettings {
  meshGradient: boolean
  gridOverlay: boolean
  organicBlobs: boolean
  colorZones: boolean
  glassmorphism: boolean
  reducedMotion: boolean
  showQuickNavigation: boolean
}

interface SettingsPanelProps {
  backgroundSettings: BackgroundSettings
  onBackgroundSettingsChange: (settings: BackgroundSettings) => void
  isOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function SettingsPanel({
  backgroundSettings,
  onBackgroundSettingsChange,
  isOpen: controlledIsOpen,
  onOpenChange,
}: SettingsPanelProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const { addToast } = useToast()
  const settingsRef = useRef<HTMLDivElement>(null)

  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen
  const setIsOpen = onOpenChange || setInternalIsOpen

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, setIsOpen])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen, setIsOpen])

  const toggleBackgroundSetting = (key: keyof BackgroundSettings) => {
    onBackgroundSettingsChange({
      ...backgroundSettings,
      [key]: !backgroundSettings[key],
    })
  }

  const enableAllBackgrounds = () => {
    onBackgroundSettingsChange({
      ...backgroundSettings,
      meshGradient: true,
      gridOverlay: true,
      organicBlobs: true,
      colorZones: true,
    })
  }

  const disableAllBackgrounds = () => {
    onBackgroundSettingsChange({
      ...backgroundSettings,
      meshGradient: false,
      gridOverlay: false,
      organicBlobs: false,
      colorZones: false,
    })
  }

  const activeBackgroundCount = Object.entries(backgroundSettings)
    .filter(([key]) => key !== "glassmorphism" && key !== "reducedMotion" && key !== "showQuickNavigation")
    .filter(([, value]) => value).length

  const handleExport = async () => {
    setIsExporting(true)
    addToast("Preparing brand guide export...", "info")

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const brandData = {
        colors: {
          primary: "#C9A961",
          secondary: "#B87333",
          accent: "#D4AF77",
          background: "#FAF8F5",
          foreground: "#1A1A1A",
        },
        typography: {
          heading: "Space Grotesk",
          body: "GT Walsheim Pro",
          accent: "Inter",
        },
        spacing: {
          base: "4px",
          scale: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128],
        },
      }

      const blob = new Blob([JSON.stringify(brandData, null, 2)], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "thinkfortune-brand-guide.json"
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      addToast("Brand guide exported successfully!", "success")
    } catch (error) {
      addToast("Failed to export brand guide", "error")
    } finally {
      setIsExporting(false)
    }
  }

  if (!mounted) {
    return null
  }

  const themes = [
    { value: "light", label: "Light", icon: "☀️" },
    { value: "dark", label: "Dark", icon: "🌙" },
    { value: "system", label: "System", icon: "💻" },
  ]

  const currentTheme = themes.find((t) => t.value === theme) || themes[2]

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[1500]"
            />

            <div className="fixed inset-0 z-[1600] flex items-start justify-center pt-[10vh] px-4">
              <motion.div
                ref={settingsRef}
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-2xl"
              >
                <Card className="bg-background/95 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden">
                  {/* Header */}
                  <div className="p-6 border-b border-border/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <svg
                            className="w-5 h-5 text-primary"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                            />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div>
                          <h2 className="text-xl font-semibold text-foreground">Settings</h2>
                          <p className="text-sm text-muted-foreground">Customize your brand guide experience</p>
                        </div>
                      </div>
                      <kbd className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded border border-border">
                        ESC
                      </kbd>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="max-h-[70vh] overflow-y-auto custom-scrollbar">
                    {/* 2. APPEARANCE MODES */}
                    <div className="p-6 border-b border-border/50">
                      <h3 className="font-semibold text-foreground mb-1 text-sm uppercase tracking-wider opacity-60">
                        2. Appearance Modes
                      </h3>
                      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="text-lg">{currentTheme.icon}</span>
                        Color Scheme
                      </h4>
                      <div className="grid grid-cols-3 gap-3">
                        {themes.map((themeOption) => (
                          <button
                            key={themeOption.value}
                            onClick={() => setTheme(themeOption.value)}
                            className={`flex flex-col items-center gap-2 px-4 py-4 text-sm rounded-lg transition-all ${
                              theme === themeOption.value
                                ? "bg-primary/10 text-primary border border-primary/20 scale-105"
                                : "text-foreground hover:bg-muted/50 border border-transparent"
                            }`}
                          >
                            <span className="text-2xl">{themeOption.icon}</span>
                            <span className="text-xs font-medium">{themeOption.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 3. SURFACE STYLES */}
                    <div className="p-6 border-b border-border/50">
                      <h3 className="font-semibold text-foreground mb-1 text-sm uppercase tracking-wider opacity-60">
                        3. Surface Styles
                      </h3>
                      <h4 className="font-semibold text-foreground mb-3">Visual Effects</h4>
                      <button
                        onClick={() => toggleBackgroundSetting("glassmorphism")}
                        className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-all ${
                          backgroundSettings.glassmorphism
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "text-foreground hover:bg-muted/50 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20" />
                          <span>Glassmorphism</span>
                        </div>
                        {backgroundSettings.glassmorphism && <span className="text-primary font-bold">✓</span>}
                      </button>
                    </div>

                    {/* 4. BACKGROUND EFFECTS */}
                    <div className="p-6 border-b border-border/50">
                      <h3 className="font-semibold text-foreground mb-1 text-sm uppercase tracking-wider opacity-60">
                        4. Background Effects
                      </h3>
                      <h4 className="font-semibold text-foreground mb-3 flex items-center justify-between">
                        <span>Environmental</span>
                        {activeBackgroundCount > 0 && (
                          <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                            {activeBackgroundCount} active
                          </span>
                        )}
                      </h4>
                      <div className="space-y-2">
                        <button
                          onClick={() => toggleBackgroundSetting("meshGradient")}
                          className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-all ${
                            backgroundSettings.meshGradient
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "text-foreground hover:bg-muted/50 border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-gradient-to-br from-primary/20 to-secondary/20" />
                            <span>Mesh Gradient</span>
                          </div>
                          {backgroundSettings.meshGradient && <span className="text-primary font-bold">✓</span>}
                        </button>

                        <button
                          onClick={() => toggleBackgroundSetting("gridOverlay")}
                          className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-all ${
                            backgroundSettings.gridOverlay
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "text-foreground hover:bg-muted/50 border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded border border-muted-foreground/20" />
                            <span>Grid Overlay</span>
                          </div>
                          {backgroundSettings.gridOverlay && <span className="text-primary font-bold">✓</span>}
                        </button>

                        <button
                          onClick={() => toggleBackgroundSetting("organicBlobs")}
                          className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-all ${
                            backgroundSettings.organicBlobs
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "text-foreground hover:bg-muted/50 border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-sm" />
                            <span>Organic Blobs</span>
                          </div>
                          {backgroundSettings.organicBlobs && <span className="text-primary font-bold">✓</span>}
                        </button>

                        <button
                          onClick={() => toggleBackgroundSetting("colorZones")}
                          className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-all ${
                            backgroundSettings.colorZones
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "text-foreground hover:bg-muted/50 border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-gradient-to-br from-orange-500/20 to-blue-500/20" />
                            <span>Color Zones</span>
                          </div>
                          {backgroundSettings.colorZones && <span className="text-primary font-bold">✓</span>}
                        </button>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <Button
                          onClick={enableAllBackgrounds}
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs bg-transparent"
                        >
                          Enable All
                        </Button>
                        <Button
                          onClick={disableAllBackgrounds}
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs bg-transparent"
                        >
                          Disable All
                        </Button>
                      </div>
                    </div>

                    {/* 5. MOTION & ANIMATIONS */}
                    <div className="p-6 border-b border-border/50">
                      <h3 className="font-semibold text-foreground mb-1 text-sm uppercase tracking-wider opacity-60">
                        5. Motion & Animations
                      </h3>
                      <h4 className="font-semibold text-foreground mb-3">Dynamics</h4>
                      <button
                        onClick={() => toggleBackgroundSetting("reducedMotion")}
                        className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-all ${
                          backgroundSettings.reducedMotion
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "text-foreground hover:bg-muted/50 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <svg
                            className="w-8 h-8"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span>Reduce Motion</span>
                        </div>
                        {backgroundSettings.reducedMotion && <span className="text-primary font-bold">✓</span>}
                      </button>
                    </div>

                    {/* 6. NAVIGATION */}
                    <div className="p-6 border-b border-border/50">
                      <h3 className="font-semibold text-foreground mb-1 text-sm uppercase tracking-wider opacity-60">
                        6. Navigation
                      </h3>
                      <h4 className="font-semibold text-foreground mb-3">Display Options</h4>
                      <button
                        onClick={() => toggleBackgroundSetting("showQuickNavigation")}
                        className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-all ${
                          backgroundSettings.showQuickNavigation
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "text-foreground hover:bg-muted/50 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <svg
                            className="w-8 h-8"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                          >
                            <circle cx="12" cy="5" r="1.5" fill="currentColor" />
                            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                            <circle cx="12" cy="19" r="1.5" fill="currentColor" />
                          </svg>
                          <span>Show Dot Navigation</span>
                        </div>
                        {backgroundSettings.showQuickNavigation && <span className="text-primary font-bold">✓</span>}
                      </button>
                    </div>

                    {/* Export Section */}
                    <div className="p-6">
                      <h3 className="font-semibold text-foreground mb-1 text-sm uppercase tracking-wider opacity-60">
                        Export
                      </h3>
                      <h4 className="font-semibold text-foreground mb-3">Download Brand Guide</h4>
                      <Button
                        onClick={handleExport}
                        disabled={isExporting}
                        className="w-full bg-transparent"
                        variant="outline"
                      >
                        {isExporting ? (
                          <>
                            <motion.svg
                              className="w-4 h-4 mr-2"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                              />
                            </motion.svg>
                            Exporting...
                          </>
                        ) : (
                          <>
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                            Export Brand Guide
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-3 border-t border-border/50 bg-muted/30">
                    <div className="flex items-center justify-center text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <kbd className="px-2 py-1 bg-background rounded border border-border">ESC</kbd>
                        <span>Close</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
