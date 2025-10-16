"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

type ToastType = "info" | "success" | "error" | "warning"

interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

interface ToastContextType {
  toasts: Toast[]
  addToast: (message: string, type: ToastType, duration?: number) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((message: string, type: ToastType, duration?: number) => {
    const id = Math.random().toString(36).substring(7)
    const toast: Toast = { id, message, type, duration }

    setToasts((prev) => {
      // Max 3 toasts, remove oldest if needed
      const newToasts = prev.length >= 3 ? prev.slice(1) : prev
      return [...newToasts, toast]
    })

    // Auto-dismiss based on type
    if (type !== "warning") {
      const defaultDuration = type === "info" ? 3000 : type === "success" ? 5000 : 7000
      setTimeout(() => {
        removeToast(id)
      }, duration || defaultDuration)
    }
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error("useToast must be used within ToastProvider")
  }
  return context
}

function ToastContainer({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: string) => void }) {
  return (
    <div className="fixed top-6 right-6 z-[1700] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  )
}

function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: (id: string) => void }) {
  const colors = {
    info: { bg: "bg-[#6B7B8C]/10", border: "border-[#6B7B8C]/30", text: "text-[#6B7B8C]" },
    success: { bg: "bg-[#8B9B7E]/10", border: "border-[#8B9B7E]/30", text: "text-[#8B9B7E]" },
    error: { bg: "bg-[#8B4049]/10", border: "border-[#8B4049]/30", text: "text-[#8B4049]" },
    warning: { bg: "bg-[#D4A574]/10", border: "border-[#D4A574]/30", text: "text-[#D4A574]" },
  }

  const color = colors[toast.type]

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={(e, info) => {
        if (info.offset.x > 100) {
          onRemove(toast.id)
        }
      }}
      className={`${color.bg} ${color.border} border backdrop-blur-sm rounded p-4 shadow-lg min-w-[300px] max-w-[400px] pointer-events-auto`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className={`text-sm ${color.text} flex-1`}>{toast.message}</p>
        <button
          onClick={() => onRemove(toast.id)}
          className={`${color.text} hover:opacity-70 transition-opacity flex-shrink-0`}
          aria-label="Close notification"
        >
          <X size={16} />
        </button>
      </div>
    </motion.div>
  )
}
