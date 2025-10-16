"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface SearchResult {
  id: string
  title: string
  category?: string
  snippet: string
  relevance: number
}

interface SearchProps {
  sections: Array<{ id: string; title: string; category?: string }>
  isOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Search({ sections, isOpen: controlledIsOpen, onOpenChange }: SearchProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const searchRef = useRef<HTMLDivElement>(null)

  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen
  const setIsOpen = onOpenChange || setInternalIsOpen

  // Keyboard shortcut to open search (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === "Escape") {
        setIsOpen(false)
        setQuery("")
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [setIsOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0))
      } else if (e.key === "Enter" && results[selectedIndex]) {
        e.preventDefault()
        scrollToSection(results[selectedIndex].id)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, results, selectedIndex])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsOpen(false)
        setQuery("")
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen, setIsOpen])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    const searchQuery = query.toLowerCase()
    const searchResults: SearchResult[] = []

    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (!element) return

      const text = element.textContent || ""
      const lowerText = text.toLowerCase()

      if (
        section.title.toLowerCase().includes(searchQuery) ||
        section.category?.toLowerCase().includes(searchQuery) ||
        lowerText.includes(searchQuery)
      ) {
        const index = lowerText.indexOf(searchQuery)
        const start = Math.max(0, index - 50)
        const end = Math.min(text.length, index + searchQuery.length + 50)
        let snippet = text.slice(start, end).trim()

        if (start > 0) snippet = "..." + snippet
        if (end < text.length) snippet = snippet + "..."

        let relevance = 0
        if (section.title.toLowerCase().includes(searchQuery)) relevance += 10
        if (section.category?.toLowerCase().includes(searchQuery)) relevance += 5
        relevance += (text.match(new RegExp(searchQuery, "gi")) || []).length

        searchResults.push({
          id: section.id,
          title: section.title,
          category: section.category,
          snippet,
          relevance,
        })
      }
    })

    searchResults.sort((a, b) => b.relevance - a.relevance)
    setResults(searchResults.slice(0, 10))
  }, [query, sections])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
      setIsOpen(false)
      setQuery("")
    }
  }

  const highlightMatch = (text: string, query: string) => {
    if (!query) return text

    const parts = text.split(new RegExp(`(${query})`, "gi"))
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-primary/30 text-foreground">
          {part}
        </mark>
      ) : (
        part
      ),
    )
  }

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

            <div className="fixed inset-0 z-[1600] flex items-start justify-center pt-[20vh] px-4">
              <motion.div
                ref={searchRef}
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-4xl"
              >
                <Card className="bg-background/95 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden">
                  <div className="p-4 border-b border-border/50">
                    <div className="relative">
                      <svg
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                        />
                      </svg>
                      <Input
                        autoFocus
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search brand guide..."
                        className="pl-10 pr-4 h-12 text-lg border-0 focus:ring-0 bg-transparent"
                      />
                      <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs bg-muted text-muted-foreground rounded border border-border">
                        ESC
                      </kbd>
                    </div>
                  </div>

                  <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
                    {query && results.length === 0 && (
                      <div className="p-8 text-center text-muted-foreground">
                        <svg
                          className="w-12 h-12 mx-auto mb-3 opacity-50"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                          />
                        </svg>
                        <p className="font-medium">No results found for "{query}"</p>
                        <p className="text-sm mt-1">Try different keywords or check your spelling</p>
                      </div>
                    )}

                    {!query && (
                      <div className="p-8 text-center text-muted-foreground">
                        <svg
                          className="w-12 h-12 mx-auto mb-3 opacity-50"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                          />
                        </svg>
                        <p className="mb-2 font-medium">Search through the brand guide</p>
                        <p className="text-sm">Try searching for colors, typography, components, or patterns</p>
                        <div className="flex flex-wrap gap-2 justify-center mt-4">
                          <Badge
                            variant="outline"
                            className="cursor-pointer hover:bg-primary/10 hover:border-primary transition-colors"
                            onClick={() => setQuery("color")}
                          >
                            color
                          </Badge>
                          <Badge
                            variant="outline"
                            className="cursor-pointer hover:bg-primary/10 hover:border-primary transition-colors"
                            onClick={() => setQuery("typography")}
                          >
                            typography
                          </Badge>
                          <Badge
                            variant="outline"
                            className="cursor-pointer hover:bg-primary/10 hover:border-primary transition-colors"
                            onClick={() => setQuery("button")}
                          >
                            button
                          </Badge>
                          <Badge
                            variant="outline"
                            className="cursor-pointer hover:bg-primary/10 hover:border-primary transition-colors"
                            onClick={() => setQuery("spacing")}
                          >
                            spacing
                          </Badge>
                        </div>
                      </div>
                    )}

                    {results.length > 0 && (
                      <div className="p-2">
                        <div className="px-4 py-2 text-sm text-muted-foreground">
                          Found {results.length} result{results.length !== 1 ? "s" : ""}
                        </div>
                        {results.map((result, index) => (
                          <button
                            key={result.id}
                            onClick={() => scrollToSection(result.id)}
                            className={`w-full text-left p-4 rounded-lg transition-colors duration-200 group ${
                              index === selectedIndex ? "bg-primary/10 border border-primary/30" : "hover:bg-muted/50"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-8 h-8 rounded flex items-center justify-center flex-shrink-0 transition-colors ${
                                  index === selectedIndex ? "bg-primary/20" : "bg-primary/10 group-hover:bg-primary/20"
                                }`}
                              >
                                <svg
                                  className="w-4 h-4 text-primary"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  strokeWidth={2}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                                  />
                                </svg>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  {result.category && (
                                    <span className="text-xs text-primary font-medium">{result.category}</span>
                                  )}
                                  {result.category && <span className="text-muted-foreground">/</span>}
                                  <h4 className="font-medium text-foreground">{highlightMatch(result.title, query)}</h4>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                  {highlightMatch(result.snippet, query)}
                                </p>
                              </div>
                              <svg
                                className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-opacity ${
                                  index === selectedIndex ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                              </svg>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="p-3 border-t border-border/50 bg-muted/30">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <kbd className="px-2 py-1 bg-background rounded border border-border">↑</kbd>
                          <kbd className="px-2 py-1 bg-background rounded border border-border">↓</kbd>
                          <span>Navigate</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <kbd className="px-2 py-1 bg-background rounded border border-border">↵</kbd>
                          <span>Select</span>
                        </div>
                      </div>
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
