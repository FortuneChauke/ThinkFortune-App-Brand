"use client"

import React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react"
import { useState } from "react"

interface Column<T> {
  key: keyof T
  header: string
  sortable?: boolean
  render?: (value: T[keyof T], row: T) => React.ReactNode
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  className?: string
  glassEffect?: boolean
  animated?: boolean
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  className,
  glassEffect = true,
  animated = true,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{ key: keyof T; direction: "asc" | "desc" } | null>(null)

  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key]
      const bValue = b[sortConfig.key]

      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1
      return 0
    })
  }, [data, sortConfig])

  const handleSort = (key: keyof T) => {
    setSortConfig((current) => {
      if (!current || current.key !== key) {
        return { key, direction: "asc" }
      }
      if (current.direction === "asc") {
        return { key, direction: "desc" }
      }
      return null
    })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <div
      className={cn(
        "rounded-lg border overflow-hidden",
        glassEffect && "glass-liquid-depth",
        !glassEffect && "bg-card",
        className,
      )}
    >
      <div className="overflow-x-auto custom-scrollbar">
        <motion.table
          className="w-full"
          initial={animated ? "hidden" : undefined}
          whileInView={animated ? "visible" : undefined}
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          <thead className="border-b border-border/50 bg-muted/30">
            <tr>
              {columns.map((column) => (
                <th key={String(column.key)} className="px-6 py-4 text-left">
                  {column.sortable ? (
                    <button
                      onClick={() => handleSort(column.key)}
                      className="flex items-center gap-2 font-semibold text-sm text-foreground hover:text-primary transition-colors group"
                    >
                      {column.header}
                      <span className="text-muted-foreground group-hover:text-primary transition-colors">
                        {sortConfig?.key === column.key ? (
                          sortConfig.direction === "asc" ? (
                            <ArrowUp className="w-4 h-4" />
                          ) : (
                            <ArrowDown className="w-4 h-4" />
                          )
                        ) : (
                          <ArrowUpDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                  ) : (
                    <span className="font-semibold text-sm text-foreground">{column.header}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, rowIndex) => (
              <motion.tr
                key={rowIndex}
                variants={rowVariants}
                className="border-b border-border/30 hover:bg-muted/20 transition-colors"
              >
                {columns.map((column) => (
                  <td key={String(column.key)} className="px-6 py-4 text-sm text-foreground/80">
                    {column.render ? column.render(row[column.key], row) : String(row[column.key])}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      </div>
    </div>
  )
}
