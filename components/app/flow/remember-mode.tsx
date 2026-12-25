"use client"

import { useEffect } from "react"
import { MODE_COOKIE, modeCookieValue, type Mode } from "@/lib/app/modes"

// Keeps the chosen side and goal for the session, so pages reached from the sidebar
// still know who the visitor is. The URL stays the source of truth inside the flow.
export function RememberMode({ mode }: { mode: Mode | null }) {
  useEffect(() => {
    if (!mode) return
    document.cookie = `${MODE_COOKIE}=${modeCookieValue(mode)}; path=/app; max-age=${60 * 60 * 12}; samesite=lax`
  }, [mode])
  return null
}
