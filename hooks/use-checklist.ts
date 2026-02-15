"use client"

import { useState, useCallback } from "react"

export function useChecklist(storageKey: string) {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") return {}
    try {
      const stored = localStorage.getItem(storageKey)
      return stored ? JSON.parse(stored) : {}
    } catch {
      return {}
    }
  })

  const toggle = useCallback(
    (id: string) => {
      setChecked((prev) => {
        const next = { ...prev, [id]: !prev[id] }
        try {
          localStorage.setItem(storageKey, JSON.stringify(next))
        } catch {
          // Storage not available
        }
        return next
      })
    },
    [storageKey]
  )

  const resetAll = useCallback(() => {
    setChecked({})
    try {
      localStorage.removeItem(storageKey)
    } catch {
      // Storage not available
    }
  }, [storageKey])

  const isChecked = useCallback(
    (id: string) => !!checked[id],
    [checked]
  )

  const checkedCount = Object.values(checked).filter(Boolean).length

  return { checked, toggle, resetAll, isChecked, checkedCount }
}
