"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/toast"
import { motion } from "framer-motion"

interface ExportButtonProps {
  className?: string
}

export function ExportButton({ className }: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false)
  const { addToast } = useToast()

  const handleExport = async () => {
    setIsExporting(true)
    addToast("Preparing brand guide export...", "info")

    try {
      // Simulate export process
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Create a simple text export of brand colors and typography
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

  return (
    <Button onClick={handleExport} disabled={isExporting} className={className} variant="outline">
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
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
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
  )
}
