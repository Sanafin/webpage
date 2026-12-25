import "server-only"
import { cookies } from "next/headers"
import { TRACK_COOKIE, parseTrack, type Track } from "@/lib/app/modes"

export type SP = Record<string, string | string[] | undefined>

/** First value of a search param, as a string. */
export const one = (sp: SP, k: string) => {
  const v = sp[k]
  return (Array.isArray(v) ? v[0] : v) ?? undefined
}

/** The track (already reimbursed or not): from the URL first, then from the cookie the flow writes. */
export async function readTrack(sp: SP): Promise<Track | null> {
  return parseTrack(one(sp, "track")) ?? parseTrack((await cookies()).get(TRACK_COOKIE)?.value)
}

/** What the visitor typed about today's contract on Screen 1, carried in the URL. */
export type Before = { start: "ffs" | "outcome"; paid?: string; forWhat?: string; between?: string; file?: string }
export function readBefore(sp: SP): Before | null {
  const start = one(sp, "start")
  if (start !== "ffs" && start !== "outcome") return null
  const clip = (s?: string) => (s ? s.slice(0, 120) : undefined)
  return { start, paid: clip(one(sp, "b_paid")), forWhat: clip(one(sp, "b_for")), between: clip(one(sp, "b_between")), file: clip(one(sp, "b_file")) }
}

/** The flow state to carry into the next link. */
export function carry(track: Track | null, before: Before | null): Record<string, string | undefined> {
  return {
    track: track ?? undefined,
    start: before?.start,
    b_paid: before?.paid,
    b_for: before?.forWhat,
    b_between: before?.between,
    b_file: before?.file,
  }
}
