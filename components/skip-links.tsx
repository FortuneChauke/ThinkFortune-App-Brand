"use client"

export function SkipLinks() {
  const handleSkip = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.focus()
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="sr-only focus-within:not-sr-only">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault()
          handleSkip("main-content")
        }}
        className="fixed top-4 left-4 z-[9999] bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-4 focus:ring-offset-background"
      >
        Skip to main content
      </a>
      <a
        href="#table-of-contents"
        onClick={(e) => {
          e.preventDefault()
          handleSkip("table-of-contents")
        }}
        className="fixed top-16 left-4 z-[9999] bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-4 focus:ring-offset-background"
      >
        Skip to navigation
      </a>
    </div>
  )
}
