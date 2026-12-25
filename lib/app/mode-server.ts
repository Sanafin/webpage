import "server-only"
import { cookies } from "next/headers"
import { MODE_COOKIE, parseMode, parseModeCookie, type Mode } from "@/lib/app/modes"

export type SP = Record<string, string | string[] | undefined>

/** First value of a search param, as a string. */
export const one = (sp: SP, k: string) => {
  const v = sp[k]
  return (Array.isArray(v) ? v[0] : v) ?? undefined
}

/** The side and goal: from the URL first, then from the cookie the flow writes. */
export async function readMode(sp: SP): Promise<Mode | null> {
  return parseMode({ side: one(sp, "side"), goal: one(sp, "goal") }) ?? parseModeCookie((await cookies()).get(MODE_COOKIE)?.value)
}

/** What the visitor typed about today's contract on Screen 1, carried in the URL. */
export type Before = { start: "ffs" | "outcome"; paid?: string; forWhat?: string; toWhom?: string; file?: string }
export function readBefore(sp: SP): Before | null {
  const start = one(sp, "start")
  if (start !== "ffs" && start !== "outcome") return null
  const clip = (s?: string) => (s ? s.slice(0, 120) : undefined)
  return { start, paid: clip(one(sp, "b_paid")), forWhat: clip(one(sp, "b_for")), toWhom: clip(one(sp, "b_to")), file: clip(one(sp, "b_file")) }
}

/** The flow state to carry into the next link. */
export function carry(mode: Mode | null, before: Before | null): Record<string, string | undefined> {
  return {
    side: mode?.side,
    goal: mode?.goal,
    start: before?.start,
    b_paid: before?.paid,
    b_for: before?.forWhat,
    b_to: before?.toWhom,
    b_file: before?.file,
  }
}
