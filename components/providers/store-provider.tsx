"use client"

import { useEffect } from "react"
import { useTaskStore } from "@/stores/task-store"

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { initialize, initialized } = useTaskStore()

  useEffect(() => {
    if (!initialized) {
      initialize()
    }
  }, [initialize, initialized])

  return <>{children}</>
}
