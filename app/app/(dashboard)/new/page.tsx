import type { Metadata } from "next"
import { requireSession } from "@/lib/app-auth"
import { parseSide } from "@/lib/app/modes"
import { one, readMode, type SP } from "@/lib/app/mode-server"
import { Chooser } from "@/components/app/flow/chooser"

export const metadata: Metadata = { title: "New proposal" }

export default async function NewProposalPage({ searchParams }: { searchParams: Promise<SP> }) {
  await requireSession()
  const sp = await searchParams
  const urlSide = parseSide(one(sp, "side"))
  const mode = await readMode(sp)
  // A side picked in the URL wins over the remembered one; the goal only counts if it belongs to that side.
  const side = urlSide ?? mode?.side ?? null
  return <Chooser side={side} mode={mode && mode.side === side ? mode : null} />
}
