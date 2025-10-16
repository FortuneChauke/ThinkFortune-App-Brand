"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { useToast } from "@/components/toast"
import { MagneticButton } from "@/components/magnetic-button"
import { useState, useEffect } from "react"
import { TableOfContents } from "@/components/table-of-contents"
import type { BackgroundSettings } from "@/components/settings-panel"
import Image from "next/image"
import { ProgressIndicator } from "@/components/progress-indicator"
import { Breadcrumb } from "@/components/breadcrumb"
import { QuickNavigation } from "@/components/quick-navigation"
import { Search } from "@/components/search"
import { CollapsibleSection } from "@/components/collapsible-section"
import { SectionControls } from "@/components/section-controls"
import { ColorSwatch } from "@/components/color-swatch"
import { DataTable } from "@/components/data-table"
import { StatCard } from "@/components/stat-card"
import { AnimatedChart } from "@/components/animated-chart"
import { ProgressRing } from "@/components/progress-ring"
import { MetricGrid } from "@/components/metric-grid"
import { ControlStrip } from "@/components/control-strip"
import { SettingsPanel } from "@/components/settings-panel"

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0.0, 0.2, 1] },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.4, 0.0, 0.2, 1] },
  },
}

const sections = [
  { id: "color-palette", title: "Color Palette", category: "Foundation" },
  { id: "glassmorphism", title: "Glassmorphism Effects", category: "Foundation" },
  { id: "semantic-colors", title: "Semantic Colors", category: "Foundation" },
  { id: "color-scales", title: "Color Scales", category: "Foundation" },
  { id: "interactive-states", title: "Interactive States", category: "Foundation" },
  { id: "typography", title: "Typography", category: "Foundation" },
  { id: "responsive-typography", title: "Responsive Typography", category: "Foundation" },
  { id: "spacing", title: "Spacing Scale", category: "Foundation" },
  { id: "grid-layout", title: "Grid & Layout", category: "Foundation" },
  { id: "border-radius", title: "Border Radius", category: "Foundation" },
  { id: "elevation", title: "Elevation System", category: "Foundation" },
  { id: "motion-guidelines", title: "Motion Guidelines", category: "Foundation" },
  { id: "design-principles", title: "Design Principles", category: "Foundation" },
  { id: "component-patterns", title: "Component Patterns", category: "Components" },
  { id: "data-visualization", title: "Data Visualization", category: "Components" },
  { id: "loading-states", title: "Loading States", category: "Patterns" },
  { id: "form-validation", title: "Form Validation", category: "Patterns" },
  { id: "empty-states", title: "Empty States", category: "Patterns" },
  { id: "toast-notifications", title: "Toast Notifications", category: "Patterns" },
  { id: "z-index", title: "Z-Index Scale", category: "Architecture" },
  { id: "design-tokens", title: "Design Tokens", category: "Architecture" },
  { id: "accessibility", title: "Accessibility", category: "Accessibility" },
  { id: "interactive-demos", title: "Interactive Demos", category: "Interactive Demos" },
  { id: "background-controls", title: "Background Controls", category: "Interactive Demos" },
]

export default function Home() {
  const { addToast } = useToast()
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [stripVisible, setStripVisible] = useState(false)

  const [backgroundSettings, setBackgroundSettings] = useState<BackgroundSettings>({
    meshGradient: true,
    gridOverlay: true,
    organicBlobs: true,
    colorZones: true,
    glassmorphism: false,
    reducedMotion: false,
    showQuickNavigation: false,
  })

  useEffect(() => {
    console.log("[v0] Background settings changed:", backgroundSettings)
  }, [backgroundSettings])

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("backgroundSettings")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        console.log("[v0] Loaded settings from localStorage:", parsed)
        setBackgroundSettings(parsed)
      } catch (e) {
        console.error("Failed to parse background settings")
      }
    } else {
      console.log("[v0] No saved settings found, using defaults")
    }
  }, [])

  // Save settings to localStorage when they change
  useEffect(() => {
    console.log("[v0] Saving settings to localStorage:", backgroundSettings)
    localStorage.setItem("backgroundSettings", JSON.stringify(backgroundSettings))
  }, [backgroundSettings])

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.scrollTop > 100) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    const mainElement = document.querySelector("main")
    if (mainElement) {
      mainElement.addEventListener("scroll", handleScroll)
      return () => mainElement.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setStripVisible(e.clientX < 80 || menuOpen)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [menuOpen])

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError("")
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      setEmailError("Please enter a valid email address")
    } else {
      setEmailError("")
    }
  }

  // Apply reduced motion if setting is enabled
  const applyReducedMotion = backgroundSettings.reducedMotion ? "reduced" : "normal"

  return (
    <div
      className="flex h-screen w-screen overflow-hidden bg-background text-foreground relative"
      style={{ "--motion-preference": applyReducedMotion } as React.CSSProperties}
    >
      <ProgressIndicator />

      <ControlStrip
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        backgroundSettings={backgroundSettings}
        onBackgroundSettingsChange={setBackgroundSettings}
        onSearchOpen={() => setSearchOpen(true)}
        onSettingsOpen={() => setSettingsOpen(true)}
      />

      {backgroundSettings.showQuickNavigation && <QuickNavigation sections={sections} />}

      <Search sections={sections} isOpen={searchOpen} onOpenChange={setSearchOpen} />

      <SettingsPanel
        isOpen={settingsOpen}
        onOpenChange={setSettingsOpen}
        backgroundSettings={backgroundSettings}
        onBackgroundSettingsChange={setBackgroundSettings}
      />

      <TableOfContents isOpen={menuOpen} setIsOpen={setMenuOpen} sections={sections} stripVisible={stripVisible} />

      <main className={`flex-1 h-full overflow-y-auto transition-all duration-300 ${menuOpen ? "pl-80" : "pl-0"}`}>
        <div
          className={`fixed z-[1200] pointer-events-none transition-all duration-700 ease-out ${
            isScrolled ? "top-4 right-4 left-auto" : "top-6 left-0 right-0"
          }`}
        >
          <div className={`${isScrolled ? "" : "container mx-auto px-6 flex justify-center"}`}>
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                scale: isScrolled ? 0.85 : 1,
              }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className={`pointer-events-auto flex items-center gap-2 sm:gap-3 md:gap-4 px-3 sm:px-4 py-2 bg-background/40 backdrop-blur-xl border border-white/20 rounded-full shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-700 ease-out ${
                isScrolled ? "gap-0 px-2 py-2" : ""
              }`}
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
              }}
            >
              <div className="flex items-center gap-3">
                <Image
                  src="https://thinkfortune.co/wp-content/uploads/thinkfortune-co-white-and-glow-x800.png"
                  alt="ThinkFortune"
                  width={32}
                  height={32}
                  className={`w-auto transition-all duration-700 ease-out ${isScrolled ? "h-7" : "h-6 sm:h-8"}`}
                  priority
                />
              </div>

              {isScrolled && <Breadcrumb sections={sections} isVisible={isScrolled} />}

              {!isScrolled && (
                <div>
                  <SectionControls />
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Hero Section */}
        <motion.section
          className={`border-b border-border relative ${backgroundSettings.meshGradient ? "bg-mesh-gradient" : ""} ${backgroundSettings.organicBlobs ? "bg-organic-blobs" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-1" />}
          <div className="container mx-auto px-6 py-20 relative z-10">
            <motion.h1
              className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 tracking-tight"
              variants={fadeInUp}
            >
              ThinkFortune Co.
            </motion.h1>
            <motion.p className="font-accent text-2xl md:text-3xl text-primary mb-4" variants={fadeInUp}>
              Brand Design System
            </motion.p>
            <motion.p className="text-lg text-muted-foreground max-w-2xl leading-relaxed" variants={fadeInUp}>
              A comprehensive guide to our visual identity, showcasing the premium aesthetic that defines our brand
              through sophisticated design principles and elegant execution.
            </motion.p>
          </div>
        </motion.section>

        <section
          className={`bg-muted/30 border-b border-border ${backgroundSettings.colorZones ? "bg-zone-warm" : ""}`}
        >
          <div className="container mx-auto px-6 py-8">
            <h2 className="text-3xl font-bold text-primary mb-2">Foundation</h2>
            <p className="text-muted-foreground">Core design elements that form the basis of our visual system</p>
          </div>
        </section>

        <CollapsibleSection
          id="color-palette"
          title="Color Palette"
          category="Foundation"
          className={`relative border-b border-border ${backgroundSettings.gridOverlay ? "bg-grid-overlay" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-2" />}
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Our carefully curated colors evoke luxury, trust, and timeless elegance.
          </p>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Primary Colors */}
            <motion.div variants={staggerItem} className="h-full">
              <Card className="h-full bg-card/80 backdrop-blur-sm border border-border/50 p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:bg-card/90 transition-all duration-300">
                <h3 className="text-xl font-semibold mb-4 text-foreground">Primary</h3>
                <div className="space-y-3">
                  <ColorSwatch color="#0A0A0A" name="Midnight Black" hex="#0A0A0A" />
                  <ColorSwatch color="#F5F5F0" name="Warm White" hex="#F5F5F0" />
                </div>
              </Card>
            </motion.div>

            {/* Accent Colors */}
            <motion.div variants={staggerItem} className="h-full">
              <Card className="h-full bg-card/80 backdrop-blur-sm border border-border/50 p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:bg-card/90 transition-all duration-300">
                <h3 className="text-xl font-semibold mb-4 text-foreground">Accents</h3>
                <div className="space-y-3">
                  <ColorSwatch color="#C9A961" name="Golden Earth" hex="#C9A961" featured />
                  <ColorSwatch color="#B87333" name="Soft Copper" hex="#B87333" />
                </div>
              </Card>
            </motion.div>

            {/* Supporting Colors */}
            <motion.div variants={staggerItem} className="h-full">
              <Card className="h-full bg-card/80 backdrop-blur-sm border border-border/50 p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:bg-card/90 transition-all duration-300">
                <h3 className="text-xl font-semibold mb-4 text-foreground">Supporting</h3>
                <div className="space-y-3">
                  <ColorSwatch color="#1A1A1A" name="Deep Charcoal" hex="#1A1A1A" />
                  <ColorSwatch color="#D4AF77" name="Muted Gold" hex="#D4AF77" />
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </CollapsibleSection>

        <CollapsibleSection
          id="glassmorphism"
          title="Glassmorphism Effects"
          category="Foundation"
          className={`${backgroundSettings.meshGradient ? "bg-mesh-gradient" : ""} ${backgroundSettings.organicBlobs ? "bg-organic-blobs" : ""} ${backgroundSettings.colorZones ? "from-primary/5 via-background to-secondary/5 bg-gradient-to-br" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-1" />}
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-3" />}
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Sophisticated glass effects that add depth and modern elegance to our design system.
          </p>

          <div className="space-y-12">
            {/* Basic Glass Variations */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Basic Glass Variations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="glass-heavy-frost p-8 shadow-2xl glass-highlight-top">
                  <h4 className="text-xl font-semibold text-foreground mb-3">Heavy Frost</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Maximum blur with reflective highlight for prominent UI elements
                  </p>
                  <div className="space-y-2 text-xs font-mono text-muted-foreground">
                    <p>backdrop-blur-2xl</p>
                    <p>bg-background/35</p>
                    <p>+ top highlight</p>
                  </div>
                </Card>

                <Card className="glass-liquid-animated p-8 shadow-xl glass-blob-morph border border-primary/30">
                  <h4 className="text-xl font-semibold text-foreground mb-3">Liquid Glass</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Flowing gradient animation with morphing background
                  </p>
                  <div className="space-y-2 text-xs font-mono text-muted-foreground">
                    <p>animated gradient</p>
                    <p>morphing blob</p>
                    <p>backdrop-blur-lg</p>
                  </div>
                </Card>

                <Card className="glass-light-mist p-8 shadow-lg hover:backdrop-blur-md transition-all duration-300">
                  <h4 className="text-xl font-semibold text-foreground mb-3">Light Mist</h4>
                  <p className="text-sm text-muted-foreground mb-4">Minimal blur that intensifies on hover</p>
                  <div className="space-y-2 text-xs font-mono text-muted-foreground">
                    <p>blur(2px)</p>
                    <p>bg-background/70</p>
                    <p>hover: blur-md</p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Layered Glass Depth */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Layered Glass Depth</h3>
              <div className="relative h-80 rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20" />
                <Card className="glass-layer-back absolute top-8 left-8 right-32 bottom-32 p-6 shadow-2xl">
                  <p className="text-sm text-muted-foreground">Background Layer - Heavy blur</p>
                </Card>
                <Card className="glass-layer-mid absolute top-16 left-16 right-16 bottom-16 p-6 shadow-xl">
                  <p className="text-sm text-muted-foreground">Middle Layer - Medium blur</p>
                </Card>
                <Card className="glass-layer-front absolute top-24 left-24 right-8 bottom-8 p-6 shadow-lg">
                  <p className="text-sm font-medium text-foreground">Front Layer - Light blur</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Layered glass creates depth perception through varying blur intensities
                  </p>
                </Card>
              </div>
            </div>

            {/* Color-Tinted Glass */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Color-Tinted Glass</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="glass-tint-primary p-8 shadow-lg glass-interactive glass-highlight-edge">
                  <h4 className="text-xl font-semibold text-foreground mb-3">Primary Tint</h4>
                  <p className="text-sm text-muted-foreground">Golden Earth tint with edge highlight</p>
                </Card>

                <Card className="glass-tint-secondary p-8 shadow-lg glass-interactive glass-highlight-edge">
                  <h4 className="text-xl font-semibold text-foreground mb-3">Secondary Tint</h4>
                  <p className="text-sm text-muted-foreground">Soft Copper tint with edge highlight</p>
                </Card>

                <Card className="glass-tint-accent p-8 shadow-lg glass-interactive glass-highlight-edge">
                  <h4 className="text-xl font-semibold text-foreground mb-3">Accent Tint</h4>
                  <p className="text-sm text-muted-foreground">Muted Gold tint with edge highlight</p>
                </Card>
              </div>
            </div>

            {/* Enhanced Border Treatments */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Enhanced Border Treatments</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="glass-frosted glass-border-flow p-8 shadow-xl">
                  <h4 className="text-xl font-semibold text-foreground mb-3">Flowing Gradient</h4>
                  <p className="text-sm text-muted-foreground mb-4">Smooth gradient flow animation</p>
                  <div className="space-y-2 text-xs font-mono text-muted-foreground">
                    <p>linear gradient flow</p>
                    <p>3s smooth animation</p>
                  </div>
                </Card>

                <Card className="glass-frosted glass-border-shimmer p-8 shadow-xl">
                  <h4 className="text-xl font-semibold text-foreground mb-3">Shimmer Sweep</h4>
                  <p className="text-sm text-muted-foreground mb-4">Light sweep across border</p>
                  <div className="space-y-2 text-xs font-mono text-muted-foreground">
                    <p>shimmer effect</p>
                    <p>2.5s ease-in-out</p>
                  </div>
                </Card>

                <Card className="glass-frosted glass-border-pulse p-8 shadow-xl">
                  <h4 className="text-xl font-semibold text-foreground mb-3">Pulsing Glow</h4>
                  <p className="text-sm text-muted-foreground mb-4">Breathing glow animation</p>
                  <div className="space-y-2 text-xs font-mono text-muted-foreground">
                    <p>box-shadow pulse</p>
                    <p>2s infinite</p>
                  </div>
                </Card>
              </div>

              <div className="mt-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Enhanced Liquid Glass</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="glass-liquid-enhanced p-8 shadow-xl">
                    <h5 className="text-lg font-semibold text-foreground mb-3">Realistic Refraction</h5>
                    <p className="text-sm text-muted-foreground">
                      Multi-layer gradients with enhanced depth perception and realistic light refraction
                    </p>
                  </Card>

                  <Card className="glass-liquid-caustic-enhanced p-8 shadow-xl">
                    <h5 className="text-lg font-semibold text-foreground mb-3">Animated Caustics</h5>
                    <p className="text-sm text-muted-foreground">
                      Flowing caustic light patterns that mimic light through water
                    </p>
                  </Card>

                  <Card className="glass-frosted-textured p-8 shadow-xl">
                    <h5 className="text-lg font-semibold text-foreground mb-3">Textured Frost</h5>
                    <p className="text-sm text-muted-foreground">
                      Subtle noise texture adds realistic frosted glass appearance
                    </p>
                  </Card>

                  <Card className="glass-liquid-wave-enhanced p-8 shadow-xl">
                    <h5 className="text-lg font-semibold text-foreground mb-3">Wave Distortion</h5>
                    <p className="text-sm text-muted-foreground">Flowing gradients with wave-like shine effect</p>
                  </Card>
                </div>
              </div>
            </div>

            {/* Crystal Clear Glass */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Crystal Clear Glass</h3>
              <Card className="glass-crystal-clear p-12 shadow-xl">
                <div className="max-w-2xl mx-auto text-center">
                  <h4 className="text-2xl font-semibold text-foreground mb-4">Premium Clarity</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Minimal blur with strong borders creates a crystal-clear glass effect, perfect for showcasing
                    important content while maintaining the sophisticated glass aesthetic. The high transparency ensures
                    maximum readability.
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Glass Usage Guidelines */}
          <Card className="mt-12 glass-frosted glass-highlight-top p-8 shadow-2xl">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Advanced Glassmorphism Guidelines</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-medium text-foreground mb-3">Layering Strategy</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Use heavier blur for background layers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Lighter blur for foreground elements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Create depth through blur intensity variation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Maintain 3-4 distinct depth levels maximum</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-3">Color Tinting</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Use brand colors at 3-8% opacity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Match tint to content context</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Combine with appropriate blur intensity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Test contrast for accessibility</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-3">Interactive Enhancements</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Increase blur on hover for feedback</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Add subtle lift with transform</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Use ripple effects for click feedback</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Smooth transitions (300ms recommended)</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-3">Performance Considerations</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Limit backdrop-blur usage on mobile</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Use will-change for animated glass</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Avoid nesting multiple blur layers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Test on lower-end devices</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </CollapsibleSection>

        <CollapsibleSection
          id="semantic-colors"
          title="Semantic Colors"
          category="Foundation"
          className={backgroundSettings.colorZones ? "bg-zone-cool" : ""}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Functional colors for states and feedback that maintain our sophisticated aesthetic.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-16 h-16 rounded bg-[#8B9B7E] border border-border shadow-sm" />
                <div>
                  <p className="font-medium text-foreground">Success</p>
                  <p className="text-sm text-muted-foreground">#8B9B7E</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Muted sage green for confirmations and positive actions</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-16 h-16 rounded bg-[#D4A574] border border-border shadow-sm" />
                <div>
                  <p className="font-medium text-foreground">Warning</p>
                  <p className="text-sm text-muted-foreground">#D4A574</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Amber gold for cautions and important notices</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-16 h-16 rounded bg-[#8B4049] border border-border shadow-sm" />
                <div>
                  <p className="font-medium text-foreground">Error</p>
                  <p className="text-sm text-muted-foreground">#8B4049</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Deep burgundy for errors and destructive actions</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-16 h-16 rounded bg-[#6B7B8C] border border-border shadow-sm" />
                <div>
                  <p className="font-medium text-foreground">Info</p>
                  <p className="text-sm text-muted-foreground">#6B7B8C</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Slate blue for informational messages</p>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="color-scales"
          title="Color Tint & Shade Scales"
          category="Foundation"
          className={backgroundSettings.gridOverlay ? "bg-grid-overlay" : ""}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Systematic variations of Golden Earth for flexible design applications.
          </p>

          <Card className="bg-card border border-border p-8 shadow-lg">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Golden Earth Scale</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <div className="h-24 rounded mb-2" style={{ backgroundColor: "#faf8f3" }} />
                <p className="text-sm font-medium text-foreground">Golden 50</p>
                <p className="text-xs text-muted-foreground">#FAF8F3</p>
                <p className="text-xs text-muted-foreground mt-1">Subtle backgrounds</p>
              </div>
              <div>
                <div className="h-24 rounded mb-2" style={{ backgroundColor: "#f5f0e6" }} />
                <p className="text-sm font-medium text-foreground">Golden 100</p>
                <p className="text-xs text-muted-foreground">#F5F0E6</p>
                <p className="text-xs text-muted-foreground mt-1">Light accents</p>
              </div>
              <div>
                <div className="h-24 rounded mb-2" style={{ backgroundColor: "#ebe0c7" }} />
                <p className="text-sm font-medium text-foreground">Golden 200</p>
                <p className="text-xs text-muted-foreground">#EBE0C7</p>
                <p className="text-xs text-muted-foreground mt-1">Hover states</p>
              </div>
              <div>
                <div className="h-24 rounded mb-2" style={{ backgroundColor: "#ddc89d" }} />
                <p className="text-sm font-medium text-foreground">Golden 300</p>
                <p className="text-xs text-muted-foreground">#DDC89D</p>
                <p className="text-xs text-muted-foreground mt-1">Borders</p>
              </div>
              <div>
                <div className="h-24 rounded mb-2" style={{ backgroundColor: "#d4b57f" }} />
                <p className="text-sm font-medium text-foreground">Golden 400</p>
                <p className="text-xs text-muted-foreground">#D4B57F</p>
                <p className="text-xs text-muted-foreground mt-1">Muted emphasis</p>
              </div>
              <div>
                <div className="h-24 rounded mb-2 border-2 border-primary" style={{ backgroundColor: "#c9a961" }} />
                <p className="text-sm font-medium text-foreground">Golden 500</p>
                <p className="text-xs text-muted-foreground">#C9A961</p>
                <p className="text-xs text-muted-foreground mt-1">Base color</p>
              </div>
              <div>
                <div className="h-24 rounded mb-2" style={{ backgroundColor: "#b89448" }} />
                <p className="text-sm font-medium text-foreground">Golden 600</p>
                <p className="text-xs text-muted-foreground">#B89448</p>
                <p className="text-xs text-muted-foreground mt-1">Hover states</p>
              </div>
              <div>
                <div className="h-24 rounded mb-2" style={{ backgroundColor: "#9a7a38" }} />
                <p className="text-sm font-medium text-foreground">Golden 700</p>
                <p className="text-xs text-muted-foreground">#9A7A38</p>
                <p className="text-xs text-muted-foreground mt-1">Active states</p>
              </div>
              <div>
                <div className="h-24 rounded mb-2" style={{ backgroundColor: "#7d6330" }} />
                <p className="text-sm font-medium text-foreground">Golden 800</p>
                <p className="text-xs text-muted-foreground">#7D6330</p>
                <p className="text-xs text-muted-foreground mt-1">Dark text</p>
              </div>
              <div>
                <div className="h-24 rounded mb-2" style={{ backgroundColor: "#665129" }} />
                <p className="text-sm font-medium text-foreground">Golden 900</p>
                <p className="text-xs text-muted-foreground">#665129</p>
                <p className="text-xs text-muted-foreground mt-1">Darkest shade</p>
              </div>
            </div>
            <div className="mt-8 p-4 bg-muted rounded">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Usage:</strong> Lighter tints (50-400) for backgrounds and subtle
                accents. Base (500) for primary actions. Darker shades (600-900) for hover states, text, and borders.
              </p>
            </div>
          </Card>
        </CollapsibleSection>

        <CollapsibleSection
          id="interactive-states"
          title="Interactive States"
          category="Foundation"
          className={backgroundSettings.colorZones ? "bg-zone-neutral" : ""}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Consistent feedback for user interactions across all components.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-foreground">State Definitions</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-foreground mb-1">Hover</p>
                  <p className="text-sm text-muted-foreground mb-2">Golden Earth at 85% opacity with subtle glow</p>
                  <div className="h-12 bg-primary/85 rounded flex items-center justify-center text-primary-foreground">
                    Hover State
                  </div>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Active</p>
                  <p className="text-sm text-muted-foreground mb-2">Golden Earth at 100% with increased shadow</p>
                  <div className="h-12 bg-primary rounded flex items-center justify-center text-primary-foreground shadow-md">
                    Active State
                  </div>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Disabled</p>
                  <p className="text-sm text-muted-foreground mb-2">40% opacity with reduced saturation</p>
                  <div className="h-12 bg-muted rounded flex items-center justify-center text-muted-foreground opacity-40">
                    Disabled State
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Focus States</h3>
              <p className="text-sm text-muted-foreground mb-4">
                2px golden outline with 4px offset for accessibility compliance
              </p>
              <div className="space-y-4">
                <Button className="w-full ring-2 ring-primary ring-offset-4 ring-offset-background">
                  Focused Button
                </Button>
                <Input
                  placeholder="Focused input field"
                  className="ring-2 ring-primary ring-offset-4 ring-offset-background"
                />
              </div>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="typography"
          title="Typography"
          category="Foundation"
          className={`${backgroundSettings.organicBlobs ? "bg-organic-blobs" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-2" />}
          <p className="text-muted-foreground mb-12 leading-relaxed">
            A sophisticated pairing of Space Grotesk for headlines and GT Walsheim Pro for body text, creating a modern
            and highly readable typographic system.
          </p>

          <div className="space-y-12">
            {/* Headings */}
            <Card className="bg-card border border-border p-8 shadow-lg">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-foreground mb-2">Space Grotesk</h3>
                <p className="text-muted-foreground">Primary heading font - Modern, geometric, and bold</p>
              </div>
              <div className="space-y-4">
                <p className="text-5xl font-bold text-foreground tracking-tight leading-tight">The quick brown fox</p>
                <p className="text-4xl font-semibold text-foreground tracking-tight leading-tight">
                  The quick brown fox
                </p>
                <p className="text-3xl font-medium text-foreground tracking-tight leading-snug">The quick brown fox</p>
                <p className="text-2xl text-foreground tracking-tight leading-snug">The quick brown fox</p>
              </div>
            </Card>

            {/* Body Text */}
            <Card className="bg-card border border-border p-8 shadow-lg">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-foreground mb-2">GT Walsheim Pro</h3>
                <p className="text-muted-foreground">Body text font - Clean, versatile, and highly readable</p>
              </div>
              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed tracking-wide">
                  The quick brown fox jumps over the lazy dog. This is our primary body text font, designed for optimal
                  readability across all devices and screen sizes.
                </p>
                <p className="text-base text-foreground leading-relaxed tracking-wide">
                  The quick brown fox jumps over the lazy dog. This is our primary body text font, designed for optimal
                  readability across all devices and screen sizes.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed tracking-wide">
                  The quick brown fox jumps over the lazy dog. This is our primary body text font, designed for optimal
                  readability across all devices and screen sizes.
                </p>
              </div>
            </Card>

            {/* Accent Font */}
            <Card className="bg-card border border-border p-8 shadow-lg">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-foreground mb-2">Inter</h3>
                <p className="text-muted-foreground">Accent font - For UI elements, captions, and labels</p>
              </div>
              <div className="space-y-4">
                <p className="font-accent text-lg text-foreground leading-relaxed tracking-wide">
                  The quick brown fox jumps over the lazy dog. Inter provides excellent legibility for UI elements and
                  smaller text sizes.
                </p>
                <p className="font-accent text-sm text-muted-foreground leading-relaxed tracking-wide">
                  Perfect for captions, labels, and interface elements that need clarity and precision.
                </p>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Typography Scale</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Font Pairing</p>
                  <div className="space-y-2">
                    <p className="text-base leading-normal">
                      <strong>Space Grotesk:</strong> All headings (H1-H6), titles, and display text
                    </p>
                    <p className="text-base leading-normal">
                      <strong>GT Walsheim Pro:</strong> Body text, paragraphs, and UI elements
                    </p>
                    <p className="text-base leading-normal">
                      <strong>Inter:</strong> UI elements, captions, labels, and small text
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Line-height Scale</p>
                  <div className="space-y-2">
                    <p className="text-base leading-tight">Tight (1.2) - For large headings and display text</p>
                    <p className="text-base leading-normal">Normal (1.5) - For standard body text</p>
                    <p className="text-base leading-relaxed">Relaxed (1.75) - For long-form content</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Letter-spacing</p>
                  <div className="space-y-2">
                    <p className="text-3xl tracking-tighter">-0.02em for large headings</p>
                    <p className="text-base tracking-wide">0.01em for body text</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Responsive Scale</p>
                  <p className="text-base text-foreground">
                    Heading sizes reduce by 20-30% on mobile devices for optimal readability
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="responsive-typography"
          title="Responsive Typography Scale"
          category="Foundation"
          className={`${backgroundSettings.colorZones ? "bg-zone-accent" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Fluid typography that adapts smoothly across all screen sizes without breakpoint jumps.
          </p>

          <Card className="bg-card border border-border p-8 shadow-lg">
            <div className="space-y-8">
              <div>
                <p className="text-sm text-muted-foreground mb-2">H1: clamp(2rem, 5vw, 3.5rem)</p>
                <h1 className="font-bold text-foreground" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                  Large Heading
                </h1>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">H2: clamp(1.5rem, 4vw, 2.5rem)</p>
                <h2 className="font-bold text-foreground" style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)" }}>
                  Medium Heading
                </h2>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">H3: clamp(1.25rem, 3vw, 2rem)</p>
                <h3 className="font-bold text-foreground" style={{ fontSize: "clamp(1.25rem, 3vw, 2rem)" }}>
                  Small Heading
                </h3>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Body: clamp(0.875rem, 2vw, 1rem)</p>
                <p className="text-foreground" style={{ fontSize: "clamp(0.875rem, 2vw, 1rem)" }}>
                  Body text that scales smoothly from mobile to desktop, maintaining optimal readability at every
                  viewport size without abrupt changes.
                </p>
              </div>
            </div>
            <div className="mt-8 p-4 bg-muted rounded">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Benefits:</strong> Maintains hierarchy across all screen sizes,
                smooth scaling without breakpoint jumps, optimal readability at every viewport.
              </p>
            </div>
          </Card>
        </CollapsibleSection>

        <CollapsibleSection
          id="elevation"
          title="Elevation System"
          category="Foundation"
          className={`${backgroundSettings.meshGradient ? "bg-mesh-gradient" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Layered shadows create depth hierarchy and visual interest.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border border-border p-8" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
              <h3 className="text-xl font-semibold text-foreground mb-2">Level 1 - Cards</h3>
              <p className="text-sm text-muted-foreground mb-3">0 2px 8px rgba(0,0,0,0.15)</p>
              <p className="text-muted-foreground">Subtle elevation for standard cards and containers</p>
            </Card>

            <Card className="bg-card border border-border p-8" style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}>
              <h3 className="text-xl font-semibold text-foreground mb-2">Level 2 - Modals</h3>
              <p className="text-sm text-muted-foreground mb-3">0 8px 24px rgba(0,0,0,0.25)</p>
              <p className="text-muted-foreground">Medium elevation for modals and overlays</p>
            </Card>

            <Card className="bg-card border border-border p-8" style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.35)" }}>
              <h3 className="text-xl font-semibold text-foreground mb-2">Level 3 - Dropdowns</h3>
              <p className="text-sm text-muted-foreground mb-3">0 12px 40px rgba(0,0,0,0.35)</p>
              <p className="text-muted-foreground">High elevation for dropdowns and popovers</p>
            </Card>

            <Card
              className="bg-card border border-primary/30 p-8"
              style={{ boxShadow: "0 0 20px rgba(201,169,97,0.15)" }}
            >
              <h3 className="text-xl font-semibold text-foreground mb-2">Glow - Accents</h3>
              <p className="text-sm text-muted-foreground mb-3">0 0 20px rgba(201,169,97,0.15)</p>
              <p className="text-muted-foreground">Subtle golden glow for featured elements</p>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="motion-guidelines"
          title="Motion Guidelines"
          category="Foundation"
          className={`${backgroundSettings.gridOverlay ? "bg-grid-overlay" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Elegant transitions that enhance user experience without distraction.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-3">Duration</h3>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-foreground">Fast - 150ms</p>
                  <p className="text-sm text-muted-foreground">Hover states, micro-interactions</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Normal - 250ms</p>
                  <p className="text-sm text-muted-foreground">Standard transitions, fades</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Slow - 400ms</p>
                  <p className="text-sm text-muted-foreground">Page transitions, complex animations</p>
                </div>
              </div>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-3">Easing</h3>
              <p className="text-sm text-muted-foreground mb-3">cubic-bezier(0.4, 0.0, 0.2, 1)</p>
              <p className="text-muted-foreground">
                Elegant easing function for smooth, natural-feeling transitions that start quickly and end gently
              </p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-3">Use Cases</h3>
              <div className="space-y-3">
                <Button className="w-full transition-all duration-150 hover:scale-105">Hover (150ms)</Button>
                <Button className="w-full transition-all duration-[250ms]">Standard (250ms)</Button>
                <Button className="w-full transition-all duration-[400ms]">Page Load (400ms)</Button>
              </div>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="design-principles"
          title="Design Principles"
          category="Foundation"
          className={`relative ${backgroundSettings.organicBlobs ? "bg-organic-blobs" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-1" />}
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-3" />}
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Core values that guide every design decision we make.
          </p>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={staggerItem} className="h-full">
              <Card className="h-full bg-card border border-border p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col">
                <motion.div
                  className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-6 h-6 rounded-full bg-primary" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">Subtle Sophistication</h3>
                <p className="text-muted-foreground leading-relaxed flex-1">
                  Elegance through restraint. We favor understated luxury over flashy displays, letting quality speak
                  for itself.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={staggerItem} className="h-full">
              <Card className="h-full bg-card border border-border p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col">
                <motion.div
                  className="w-12 h-12 rounded bg-secondary/10 flex items-center justify-center mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-6 h-6 rounded-full bg-secondary" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">Tactile Elegance</h3>
                <p className="text-muted-foreground leading-relaxed flex-1">
                  Soft shadows and gentle transitions create depth and dimension, inviting exploration.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={staggerItem} className="h-full">
              <Card className="h-full bg-card border border-border p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col">
                <motion.div
                  className="w-12 h-12 rounded bg-accent/10 flex items-center justify-center mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-6 h-6 rounded-full bg-accent" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">Trust & Authority</h3>
                <p className="text-muted-foreground leading-relaxed flex-1">
                  Professional polish combined with warm, approachable design builds confidence and lasting
                  relationships.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </CollapsibleSection>

        <section
          className={`bg-muted/30 border-b border-border ${backgroundSettings.colorZones ? "bg-zone-warm" : ""}`}
        >
          <div className="container mx-auto px-6 py-8">
            <h2 className="text-3xl font-bold text-primary mb-2">Interactions</h2>
            <p className="text-muted-foreground">Motion, animations, and interactive behaviors</p>
          </div>
        </section>

        <CollapsibleSection
          id="interaction-feedback"
          title="Interactive States"
          category="Interactions"
          className="border-b border-border"
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Consistent feedback for user interactions across all components.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-foreground">State Definitions</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-foreground mb-1">Hover</p>
                  <p className="text-sm text-muted-foreground mb-2">Golden Earth at 85% opacity with subtle glow</p>
                  <div className="h-12 bg-primary/85 rounded flex items-center justify-center text-primary-foreground">
                    Hover State
                  </div>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Active</p>
                  <p className="text-sm text-muted-foreground mb-2">Golden Earth at 100% with increased shadow</p>
                  <div className="h-12 bg-primary rounded flex items-center justify-center text-primary-foreground shadow-md">
                    Active State
                  </div>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Disabled</p>
                  <p className="text-sm text-muted-foreground mb-2">40% opacity with reduced saturation</p>
                  <div className="h-12 bg-muted rounded flex items-center justify-center text-muted-foreground opacity-40">
                    Disabled State
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Focus States</h3>
              <p className="text-sm text-muted-foreground mb-4">
                2px golden outline with 4px offset for accessibility compliance
              </p>
              <div className="space-y-4">
                <Button className="w-full ring-2 ring-primary ring-offset-4 ring-offset-background">
                  Focused Button
                </Button>
                <Input
                  placeholder="Focused input field"
                  className="ring-2 ring-primary ring-offset-4 ring-offset-background"
                />
              </div>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection id="spacing" title="Spacing Scale" category="Foundation" className="border-b border-border">
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Consistent 4px base unit spacing system for visual rhythm and harmony.
          </p>

          <Card className="bg-card border border-border p-8 shadow-lg">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-1 h-4 bg-primary rounded" />
                <p className="text-foreground">4px (0.25rem) - Minimal spacing</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-4 bg-primary rounded" />
                <p className="text-foreground">8px (0.5rem) - Tight spacing</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-3 h-4 bg-primary rounded" />
                <p className="text-foreground">12px (0.75rem) - Compact spacing</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 bg-primary rounded" />
                <p className="text-foreground">16px (1rem) - Standard spacing for related elements</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-4 bg-primary rounded" />
                <p className="text-foreground">24px (1.5rem) - Comfortable spacing between components</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-4 bg-primary rounded" />
                <p className="text-foreground">32px (2rem) - Generous spacing for section breaks</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-4 bg-primary rounded" />
                <p className="text-foreground">48px (3rem) - Large spacing for major sections</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-4 bg-primary rounded" />
                <p className="text-foreground">64px (4rem) - Extra large spacing</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-24 h-4 bg-primary rounded" />
                <p className="text-foreground">96px (6rem) - Hero spacing</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 h-4 bg-primary rounded" />
                <p className="text-foreground">128px (8rem) - Maximum spacing</p>
              </div>
            </div>
          </Card>
        </CollapsibleSection>

        <CollapsibleSection
          id="grid-layout"
          title="Grid & Layout System"
          category="Foundation"
          className={`${backgroundSettings.meshGradient ? "bg-mesh-gradient" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Responsive breakpoints and container widths for consistent layouts across devices.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-2">Mobile</h3>
              <p className="text-sm text-muted-foreground mb-3">320-640px</p>
              <p className="text-muted-foreground">Single column layout for optimal mobile experience</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-2">Tablet</h3>
              <p className="text-sm text-muted-foreground mb-3">641-1024px</p>
              <p className="text-muted-foreground">2 column grid for tablet devices</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-2">Desktop</h3>
              <p className="text-sm text-muted-foreground mb-3">1025-1440px</p>
              <p className="text-muted-foreground">3-4 column grid for desktop screens</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-2">Wide</h3>
              <p className="text-sm text-muted-foreground mb-3">1441px+</p>
              <p className="text-muted-foreground">Max-width container for ultra-wide displays</p>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="border-radius"
          title="Border Radius Scale"
          category="Foundation"
          className="border-b border-border"
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Minimal corner rounding that maintains our sophisticated, architectural aesthetic.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card border border-border p-6 shadow-lg rounded-none">
              <div className="w-20 h-20 bg-primary mb-4 rounded-none flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-background" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">None</h3>
              <p className="text-sm text-muted-foreground mb-2">0px</p>
              <p className="text-muted-foreground text-sm">Sharp corners, default for most elements</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg" style={{ borderRadius: "2px" }}>
              <div
                className="w-20 h-20 bg-primary mb-4 flex items-center justify-center"
                style={{ borderRadius: "2px" }}
              >
                <div className="w-3 h-3 rounded-full bg-background" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Subtle</h3>
              <p className="text-sm text-muted-foreground mb-2">2px</p>
              <p className="text-muted-foreground text-sm">Minimal rounding for buttons, inputs</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg" style={{ borderRadius: "4px" }}>
              <div
                className="w-20 h-20 bg-primary mb-4 flex items-center justify-center"
                style={{ borderRadius: "4px" }}
              >
                <div className="w-3 h-3 rounded-full bg-background" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Soft</h3>
              <p className="text-sm text-muted-foreground mb-2">4px</p>
              <p className="text-muted-foreground text-sm">Default for cards, larger components</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg rounded-lg">
              <div className="w-20 h-20 bg-primary mb-4 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-background" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Round</h3>
              <p className="text-sm text-muted-foreground mb-2">9999px</p>
              <p className="text-muted-foreground text-sm">Pills, avatars, circular elements</p>
            </Card>
          </div>
        </CollapsibleSection>

        <section
          className={`bg-muted/30 border-b border-border ${backgroundSettings.colorZones ? "bg-zone-cool" : ""}`}
        >
          <div className="container mx-auto px-6 py-8">
            <h2 className="text-3xl font-bold text-primary mb-2">Components</h2>
            <p className="text-muted-foreground">Reusable UI elements and their variations</p>
          </div>
        </section>

        {/* UI Components Section */}
        <CollapsibleSection
          id="component-patterns"
          title="Component Patterns"
          category="Components"
          className={`relative ${backgroundSettings.organicBlobs ? "bg-organic-blobs" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-2" />}
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Consistent, elegant interface elements that embody our brand values.
          </p>

          <div className="space-y-8">
            {/* Buttons */}
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300">
                    Solid Golden
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/10 transition-all duration-300 bg-transparent"
                  >
                    Outline
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="ghost" className="text-foreground hover:bg-muted transition-all duration-300">
                    Ghost
                  </Button>
                </motion.div>
              </div>
            </Card>

            {/* Cards */}
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Cards</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-muted border border-border p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h4 className="text-xl font-semibold text-foreground mb-2">Standard Card</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Transparent borders and subtle shadows create depth without overwhelming content.
                  </p>
                </Card>
                <Card className="bg-gradient-to-br from-card to-muted border border-primary/20 p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <h4 className="text-xl font-semibold text-foreground mb-2">Featured Card</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Subtle gradients, golden accents, and hover lift highlight important content.
                  </p>
                </Card>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Input Fields</h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Standard Input</label>
                  <Input
                    placeholder="Enter your email"
                    className="border-border focus:border-primary focus:ring-primary transition-all duration-250"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Underline Style</label>
                  <Input
                    placeholder="Elegant underline input"
                    className="border-0 border-b-2 border-border focus:border-primary rounded-none px-0 focus:ring-0 transition-all duration-250"
                  />
                </div>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Badges</h3>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-primary/20 text-primary border border-primary/30">Featured</Badge>
                <Badge className="bg-[#8B9B7E]/20 text-[#8B9B7E] border border-[#8B9B7E]/30">Success</Badge>
                <Badge className="bg-[#D4A574]/20 text-[#D4A574] border border-[#D4A574]/30">Warning</Badge>
                <Badge className="bg-[#8B4049]/20 text-[#8B4049] border border-[#8B4049]/30">Error</Badge>
                <Badge className="bg-muted text-muted-foreground border border-border">Default</Badge>
              </div>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="data-visualization"
          title="Data Visualization & Tables"
          category="Components"
          className={`${backgroundSettings.meshGradient ? "bg-mesh-gradient" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Elegant data presentation with liquid glass styling, interactive tables, animated charts, and metric
            displays.
          </p>

          <div className="space-y-12">
            {/* Data Table */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Interactive Data Table</h3>
              <DataTable
                data={[
                  { id: 1, name: "Brand Identity", status: "Complete", progress: 100, date: "2024-01-15" },
                  { id: 2, name: "Design System", status: "In Progress", progress: 75, date: "2024-02-20" },
                  { id: 3, name: "Component Library", status: "In Progress", progress: 60, date: "2024-03-10" },
                  { id: 4, name: "Documentation", status: "Pending", progress: 30, date: "2024-04-05" },
                  { id: 5, name: "User Testing", status: "Pending", progress: 15, date: "2024-05-12" },
                ]}
                columns={[
                  { key: "name", label: "Project Name", sortable: true },
                  { key: "status", label: "Status", sortable: true },
                  { key: "progress", label: "Progress", sortable: true },
                  { key: "date", label: "Due Date", sortable: true },
                ]}
              />
            </div>

            {/* Stat Cards */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Stat Cards</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Users" value="12,543" change={12.5} trend="up" icon="👥" />
                <StatCard title="Revenue" value="$45,231" change={8.2} trend="up" icon="💰" />
                <StatCard title="Conversion Rate" value="3.24%" change={-2.1} trend="down" icon="📊" />
              </div>
            </div>

            {/* Charts */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Animated Charts</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-card/60 backdrop-blur-xl border border-border/50 p-6 shadow-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-4">Monthly Revenue</h4>
                  <AnimatedChart
                    data={[
                      { label: "Jan", value: 4200 },
                      { label: "Feb", value: 5100 },
                      { label: "Mar", value: 4800 },
                      { label: "Apr", value: 6300 },
                      { label: "May", value: 7200 },
                      { label: "Jun", value: 6800 },
                    ]}
                    type="bar"
                    height={200}
                  />
                </Card>
                <Card className="bg-card/60 backdrop-blur-xl border border-border/50 p-6 shadow-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-4">User Growth</h4>
                  <AnimatedChart
                    data={[
                      { label: "Jan", value: 1200 },
                      { label: "Feb", value: 1900 },
                      { label: "Mar", value: 2400 },
                      { label: "Apr", value: 3100 },
                      { label: "May", value: 3800 },
                      { label: "Jun", value: 4500 },
                    ]}
                    type="line"
                    height={200}
                  />
                </Card>
              </div>
            </div>

            {/* Progress Rings */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Progress Rings</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex flex-col items-center">
                  <ProgressRing progress={85} size={120} strokeWidth={8} />
                  <p className="text-sm text-muted-foreground mt-3">Design</p>
                </div>
                <div className="flex flex-col items-center">
                  <ProgressRing progress={92} size={120} strokeWidth={8} />
                  <p className="text-sm text-muted-foreground mt-3">Development</p>
                </div>
                <div className="flex flex-col items-center">
                  <ProgressRing progress={67} size={120} strokeWidth={8} />
                  <p className="text-sm text-muted-foreground mt-3">Testing</p>
                </div>
                <div className="flex flex-col items-center">
                  <ProgressRing progress={45} size={120} strokeWidth={8} />
                  <p className="text-sm text-muted-foreground mt-3">Documentation</p>
                </div>
              </div>
            </div>

            {/* Metric Grid */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Metric Grid</h3>
              <MetricGrid
                metrics={[
                  { label: "Active Projects", value: "24", icon: "📁" },
                  { label: "Team Members", value: "12", icon: "👨‍💼" },
                  { label: "Completed Tasks", value: "156", icon: "✅" },
                  { label: "Pending Reviews", value: "8", icon: "⏳" },
                  { label: "Client Satisfaction", value: "98%", icon: "⭐" },
                  { label: "On-Time Delivery", value: "94%", icon: "🎯" },
                ]}
              />
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="accessibility"
          title="Accessibility Standards"
          category="Accessibility"
          className={`${backgroundSettings.gridOverlay ? "bg-grid-overlay" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Inclusive design principles ensuring our brand is accessible to everyone.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4">Contrast Ratios</h3>
              <p className="text-muted-foreground mb-4">Minimum 4.5:1 for body text, 3:1 for large text</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-background rounded">
                  <span className="text-foreground">Foreground on Background</span>
                  <Badge className="bg-[#8B9B7E]/20 text-[#8B9B7E] border border-[#8B9B7E]/30">Pass</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-primary rounded">
                  <span className="text-primary-foreground">Primary Foreground</span>
                  <Badge className="bg-[#8B9B7E]/20 text-[#8B9B7E] border border-[#8B9B7E]/30">Pass</Badge>
                </div>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4">Focus Indicators</h3>
              <p className="text-muted-foreground mb-4">Always visible, never removed for keyboard navigation</p>
              <div className="space-y-3">
                <Button className="w-full focus:ring-2 focus:ring-primary focus:ring-offset-4 focus:ring-offset-background">
                  Keyboard Accessible
                </Button>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4">Touch Targets</h3>
              <p className="text-muted-foreground mb-4">Minimum 44x44px for all interactive elements</p>
              <div className="flex gap-3">
                <Button size="lg" className="min-w-[44px] min-h-[44px]">
                  Large
                </Button>
                <Button className="min-w-[44px] min-h-[44px]">Default</Button>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4">Screen Readers</h3>
              <p className="text-muted-foreground mb-4">Semantic HTML and ARIA labels for assistive technology</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>✓ Semantic HTML elements (header, nav, main, footer)</p>
                <p>✓ ARIA labels for interactive components</p>
                <p>✓ Alt text for all meaningful images</p>
              </div>
            </Card>
          </div>
        </CollapsibleSection>

        <section
          className={`bg-muted/30 border-b border-border ${backgroundSettings.colorZones ? "bg-zone-accent" : ""}`}
        >
          <div className="container mx-auto px-6 py-8">
            <h2 className="font-serif text-3xl font-bold text-primary mb-2">Patterns</h2>
            <p className="text-muted-foreground">Common UX patterns and feedback mechanisms</p>
          </div>
        </section>

        <CollapsibleSection
          id="loading-states"
          title="Loading States & Skeletons"
          category="Patterns"
          className={`${backgroundSettings.meshGradient ? "bg-mesh-gradient" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Consistent loading experiences that maintain user engagement during data fetching.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Skeleton Screens</h3>
              <p className="text-sm text-muted-foreground mb-4">Deep Charcoal with subtle shimmer effect</p>
              <div className="space-y-3">
                <div className="h-4 bg-[#1A1A1A] rounded shimmer" />
                <div className="h-4 bg-[#1A1A1A] rounded shimmer w-3/4" />
                <div className="h-4 bg-[#1A1A1A] rounded shimmer w-1/2" />
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Spinner</h3>
              <p className="text-sm text-muted-foreground mb-4">Circular with Golden Earth accent, 800ms rotation</p>
              <div className="flex justify-center">
                <div className="w-12 h-12 border-4 border-muted border-t-primary rounded-full animate-spin" />
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Progress Bar</h3>
              <p className="text-sm text-muted-foreground mb-4">Transparent gold border with filled background</p>
              <div className="w-full h-2 bg-muted border border-primary/30 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-2/3 transition-all duration-300" />
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Shimmer Effect</h3>
              <p className="text-sm text-muted-foreground mb-4">Golden Earth gradient at 10% opacity, 1.5s animation</p>
              <div className="h-24 bg-[#1A1A1A] rounded shimmer" />
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="form-validation"
          title="Form Validation Patterns"
          category="Patterns"
          className="border-b border-border"
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Clear feedback system for form inputs with semantic colors and helpful messaging.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Success State</h3>
              <p className="text-sm text-muted-foreground mb-4">Muted sage border + checkmark icon</p>
              <div className="space-y-2">
                <Input
                  placeholder="email@example.com"
                  className="border-[#8B9B7E] focus:ring-[#8B9B7E]"
                  defaultValue="valid@email.com"
                />
                <p className="text-sm text-[#8B9B7E] flex items-center gap-2">
                  <span>✓</span> Email is valid
                </p>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Error State</h3>
              <p className="text-sm text-muted-foreground mb-4">Deep burgundy border + error icon + helper text</p>
              <div className="space-y-2">
                <Input
                  placeholder="email@example.com"
                  className="border-[#8B4049] focus:ring-[#8B4049]"
                  defaultValue="invalid"
                />
                <p className="text-sm text-[#8B4049] flex items-center gap-2">
                  <span>✕</span> Please enter a valid email address
                </p>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Warning State</h3>
              <p className="text-sm text-muted-foreground mb-4">Amber gold border + warning icon</p>
              <div className="space-y-2">
                <Input
                  placeholder="Password"
                  type="password"
                  className="border-[#D4A574] focus:ring-[#D4A574]"
                  defaultValue="weak"
                />
                <p className="text-sm text-[#D4A574] flex items-center gap-2">
                  <span>⚠</span> Password strength: weak
                </p>
              </div>
            </Card>
          </div>

          <Card className="bg-card border border-border p-6 shadow-lg mt-6">
            <h3 className="font-serif text-lg font-semibold text-foreground mb-3">Validation Guidelines</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Inline validation: Real-time for email/password fields
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                On-blur validation: For other input types to avoid interruption
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Error messages: Below input, 14px, burgundy color
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Success indicators: Subtle checkmark, sage green accent
              </li>
            </ul>
          </Card>
        </CollapsibleSection>

        <CollapsibleSection
          id="empty-states"
          title="Empty States"
          category="Patterns"
          className="border-b border-border"
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Thoughtful zero-data experiences that encourage action and maintain engagement.
          </p>

          <Card className="bg-card border border-border p-12 shadow-lg text-center">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-primary/30 flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">No items yet</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Get started by creating your first item. It only takes a moment to begin your journey.
              </p>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Create your first item</Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Illustration Style</h3>
              <p className="text-sm text-muted-foreground">Minimal line art in Golden Earth with 1.5px stroke weight</p>
            </Card>
            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Messaging</h3>
              <p className="text-sm text-muted-foreground">Encouraging, action-oriented copy that guides next steps</p>
            </Card>
            <Card className="bg-card border border-border p-6 shadow-lg">
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Call to Action</h3>
              <p className="text-sm text-muted-foreground">Clear next step with prominent primary button</p>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="toast-notifications"
          title="Toast Notification System"
          category="Patterns"
          className="border-b border-border"
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Consistent feedback messages that inform without interrupting the user experience.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Position & Behavior</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>
                    <strong className="text-foreground">Position:</strong> Top-right, 24px from edges
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>
                    <strong className="text-foreground">Animation:</strong> Slide in from right + fade
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>
                    <strong className="text-foreground">Max stack:</strong> 3 toasts, oldest dismissed first
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>
                    <strong className="text-foreground">Dismiss:</strong> X button + auto-dismiss + swipe gesture
                  </span>
                </li>
              </ul>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Duration Guidelines</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-[#6B7B8C]/10 border border-[#6B7B8C]/30 rounded">
                  <span className="text-foreground">Info</span>
                  <Badge className="bg-[#6B7B8C]/20 text-[#6B7B8C]">3s</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#8B9B7E]/10 border border-[#8B9B7E]/30 rounded">
                  <span className="text-foreground">Success</span>
                  <Badge className="bg-[#8B9B7E]/20 text-[#8B9B7E]">5s</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#8B4049]/10 border border-[#8B4049]/30 rounded">
                  <span className="text-foreground">Error</span>
                  <Badge className="bg-[#8B4049]/20 text-[#8B4049]">7s</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#D4A574]/10 border border-[#D4A574]/30 rounded">
                  <span className="text-foreground">Warning</span>
                  <Badge className="bg-[#D4A574]/20 text-[#D4A574]">Persistent</Badge>
                </div>
              </div>
            </Card>
          </div>
        </CollapsibleSection>

        <section
          className={`bg-muted/30 border-b border-border ${backgroundSettings.colorZones ? "bg-zone-neutral" : ""}`}
        >
          <div className="container mx-auto px-6 py-8">
            <h2 className="font-serif text-3xl font-bold text-primary mb-2">Architecture</h2>
            <p className="text-muted-foreground">System-level design decisions and technical foundations</p>
          </div>
        </section>

        <CollapsibleSection
          id="z-index"
          title="Z-Index Scale"
          category="Architecture"
          className={`border-b border-border relative ${backgroundSettings.meshGradient ? "bg-mesh-gradient" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          {backgroundSettings.meshGradient && <div className="bg-blob-layer-3" />}
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Prevent stacking context chaos with a systematic layering hierarchy.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">Base</h3>
                <Badge className="bg-muted text-muted-foreground">0</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Default content layer</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">Dropdown</h3>
                <Badge className="bg-primary/20 text-primary">1000</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Dropdown menus</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">Sticky</h3>
                <Badge className="bg-primary/20 text-primary">1100</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Sticky headers</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">Fixed</h3>
                <Badge className="bg-primary/20 text-primary">1200</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Fixed elements</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">Modal Backdrop</h3>
                <Badge className="bg-primary/20 text-primary">1300</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Modal overlays</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">Modal Content</h3>
                <Badge className="bg-primary/20 text-primary">1400</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Modal dialogs</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">Popover</h3>
                <Badge className="bg-primary/20 text-primary">1500</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Popover menus</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">Tooltip</h3>
                <Badge className="bg-primary/20 text-primary">1600</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Tooltip overlays</p>
            </Card>

            <Card className="bg-card border border-border p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">Toast</h3>
                <Badge className="bg-primary text-primary-foreground">1700</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Toast notifications</p>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="design-tokens"
          title="Design Tokens Architecture"
          category="Architecture"
          className="border-b border-border"
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Organize tokens hierarchically for easy theming, white-label versions, and design system scalability.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border border-border p-8 shadow-lg">
              <div className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center mb-4">
                <div className="w-6 h-6 rounded bg-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">Primitive Tokens</h3>
              <p className="text-sm text-muted-foreground mb-4">Raw values - colors, sizes, spacing</p>
              <div className="space-y-2 text-xs font-mono text-muted-foreground">
                <p>--golden-500: #C9A961</p>
                <p>--spacing-4: 1rem</p>
                <p>--radius-soft: 0.25rem</p>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <div className="w-12 h-12 rounded bg-secondary/10 flex items-center justify-center mb-4">
                <div className="w-6 h-6 rounded bg-secondary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">Semantic Tokens</h3>
              <p className="text-sm text-muted-foreground mb-4">Purpose-based - primary, success, danger</p>
              <div className="space-y-2 text-xs font-mono text-muted-foreground">
                <p>--primary: var(--golden-500)</p>
                <p>--success: #8B9B7E</p>
                <p>--error: #8B4049</p>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <div className="w-12 h-12 rounded bg-accent/10 flex items-center justify-center mb-4">
                <div className="w-6 h-6 rounded bg-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">Component Tokens</h3>
              <p className="text-sm text-muted-foreground mb-4">Component-specific - button-bg, card-shadow</p>
              <div className="space-y-2 text-xs font-mono text-muted-foreground">
                <p>--button-bg: var(--primary)</p>
                <p>--card-shadow: var(--shadow-sm)</p>
                <p>--input-border: var(--border)</p>
              </div>
            </Card>
          </div>

          <Card className="bg-card border border-border p-6 shadow-lg mt-8">
            <h3 className="font-serif text-lg font-semibold text-foreground mb-3">Benefits</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Easy theming and white-label versions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Consistent design language across products</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Simplified dark/light mode implementation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Scalable design system architecture</span>
              </li>
            </ul>
          </Card>
        </CollapsibleSection>

        <CollapsibleSection
          id="accessibility"
          title="Accessibility Standards"
          category="Accessibility"
          className={`${backgroundSettings.gridOverlay ? "bg-grid-overlay" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Inclusive design principles ensuring our brand is accessible to everyone.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4">Contrast Ratios</h3>
              <p className="text-muted-foreground mb-4">Minimum 4.5:1 for body text, 3:1 for large text</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-background rounded">
                  <span className="text-foreground">Foreground on Background</span>
                  <Badge className="bg-[#8B9B7E]/20 text-[#8B9B7E] border border-[#8B9B7E]/30">Pass</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-primary rounded">
                  <span className="text-primary-foreground">Primary Foreground</span>
                  <Badge className="bg-[#8B9B7E]/20 text-[#8B9B7E] border border-[#8B9B7E]/30">Pass</Badge>
                </div>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4">Focus Indicators</h3>
              <p className="text-muted-foreground mb-4">Always visible, never removed for keyboard navigation</p>
              <div className="space-y-3">
                <Button className="w-full focus:ring-2 focus:ring-primary focus:ring-offset-4 focus:ring-offset-background">
                  Keyboard Accessible
                </Button>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4">Touch Targets</h3>
              <p className="text-muted-foreground mb-4">Minimum 44x44px for all interactive elements</p>
              <div className="flex gap-3">
                <Button size="lg" className="min-w-[44px] min-h-[44px]">
                  Large
                </Button>
                <Button className="min-w-[44px] min-h-[44px]">Default</Button>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4">Screen Readers</h3>
              <p className="text-muted-foreground mb-4">Semantic HTML and ARIA labels for assistive technology</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>✓ Semantic HTML elements (header, nav, main, footer)</p>
                <p>✓ ARIA labels for interactive components</p>
                <p>✓ Alt text for all meaningful images</p>
              </div>
            </Card>
          </div>
        </CollapsibleSection>

        <section
          className={`bg-muted/30 border-b border-border ${backgroundSettings.colorZones ? "bg-zone-accent" : ""}`}
        >
          <div className="container mx-auto px-6 py-8">
            <h2 className="font-serif text-3xl font-bold text-primary mb-2">Interactive Demos</h2>
            <p className="text-muted-foreground">Live examples showcasing our design system in action</p>
          </div>
        </section>

        <CollapsibleSection
          id="interactive-demos"
          title="Interactive Demos"
          category="Interactive Demos"
          className={`relative border-b border-border ${backgroundSettings.meshGradient ? "bg-mesh-gradient" : ""} ${backgroundSettings.organicBlobs ? "bg-organic-blobs" : ""} ${backgroundSettings.glassmorphism ? "bg-glassmorphism-layer" : ""}`}
        >
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-1" />}
          {backgroundSettings.organicBlobs && <div className="bg-blob-layer-2" />}
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Live examples demonstrating our interaction patterns in action.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Toast Notifications Demo */}
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Toast Notifications</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Click buttons to trigger different toast notification types
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => addToast("This is an informational message", "info")}
                  className="bg-[#6B7B8C] hover:bg-[#6B7B8C]/90"
                >
                  Info Toast
                </Button>
                <Button
                  onClick={() => addToast("Action completed successfully!", "success")}
                  className="bg-[#8B9B7E] hover:bg-[#8B9B7E]/90"
                >
                  Success Toast
                </Button>
                <Button
                  onClick={() => addToast("Something went wrong. Please try again.", "error")}
                  className="bg-[#8B4049] hover:bg-[#8B4049]/90"
                >
                  Error Toast
                </Button>
                <Button
                  onClick={() => addToast("Warning: This action cannot be undone", "warning")}
                  className="bg-[#D4A574] hover:bg-[#D4A574]/90"
                >
                  Warning Toast
                </Button>
              </div>
            </Card>

            {/* Magnetic Button Demo */}
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Magnetic Button</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Move your cursor near the button to see the magnetic effect
              </p>
              <div className="flex justify-center py-8">
                <MagneticButton
                  onClick={() => addToast("Magnetic button clicked!", "success")}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Hover Near Me
                </MagneticButton>
              </div>
            </Card>

            {/* Real-time Form Validation Demo */}
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Real-time Validation</h3>
              <p className="text-sm text-muted-foreground mb-6">Type in the email field to see live validation</p>
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    validateEmail(e.target.value)
                  }}
                  className={`transition-all duration-200 ${
                    emailError
                      ? "border-[#8B4049] focus:ring-[#8B4049]"
                      : email && !emailError
                        ? "border-[#8B9B7E] focus:ring-[#8B9B7E]"
                        : ""
                  }`}
                />
                {emailError && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-[#8B4049] flex items-center gap-2"
                  >
                    <span>✕</span> {emailError}
                  </motion.p>
                )}
                {email && !emailError && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-[#8B9B7E] flex items-center gap-2"
                  >
                    <span>✓</span> Email is valid
                  </motion.p>
                )}
              </div>
            </Card>

            {/* Interactive Card Demo */}
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Interactive Card</h3>
              <p className="text-sm text-muted-foreground mb-6">Hover and click to see animations</p>
              <motion.div
                whileHover={{
                  y: -8,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.4, 0.0, 0.2, 1] }}
                onClick={() => addToast("Card clicked!", "info")}
              >
                <Card className="bg-gradient-to-br from-card to-muted border border-primary/20 p-6 cursor-pointer">
                  <h4 className="font-serif text-lg font-semibold text-foreground mb-2">Featured Content</h4>
                  <p className="text-muted-foreground text-sm">
                    This card lifts on hover and scales down when clicked, providing tactile feedback.
                  </p>
                </Card>
              </motion.div>
            </Card>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="background-controls"
          title="Background Controls"
          category="Interactive Demos"
          className="border-b border-border bg-muted/30"
        >
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Interactive controls to customize the background effects throughout the brand guide.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Available Effects</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded bg-gradient-to-br from-primary/20 to-secondary/20 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Mesh Gradient</p>
                    <p className="text-sm text-muted-foreground">
                      Flowing multi-point radial gradients with smooth animations
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded bg-grid-overlay bg-muted flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Grid Overlay</p>
                    <p className="text-sm text-muted-foreground">Geometric dot grid with pulsing animation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded bg-organic-blobs bg-muted flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Organic Blobs</p>
                    <p className="text-sm text-muted-foreground">Floating, morphing blob shapes at multiple depths</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded bg-gradient-to-br from-orange-500/20 to-blue-500/20 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Color Zones</p>
                    <p className="text-sm text-muted-foreground">
                      Dynamic color shifts between sections for visual hierarchy
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-card border border-border p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">How to Use</h3>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <p>
                    Click the <strong className="text-foreground">grid icon</strong> in the island header to open
                    background controls
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <p>
                    Toggle individual effects on/off by clicking each option. Active effects show a{" "}
                    <strong className="text-foreground">checkmark</strong>
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <p>
                    Use <strong className="text-foreground">"Enable All"</strong> or{" "}
                    <strong className="text-foreground">"Disable All"</strong> for quick presets
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <p>
                    Your preferences are <strong className="text-foreground">automatically saved</strong> and persist
                    across sessions via localStorage.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </CollapsibleSection>
      </main>
    </div>
  )
}
