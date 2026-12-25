"use client"

import { useEffect } from "react"
import { TRACK_COOKIE, type Track } from "@/lib/app/modes"

// Keeps the chosen track for the session, so pages reached from the sidebar still
// know it. The URL stays the source of truth inside the flow.
export function RememberTrack({ track }: { track: Track | null }) {
  useEffect(() => {
    if (!track) return
    document.cookie = `${TRACK_COOKIE}=${track}; path=/app; max-age=${60 * 60 * 12}; samesite=lax`
  }, [track])
  return null
}
