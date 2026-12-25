import type { Metadata } from "next"
import { requireSession } from "@/lib/app-auth"
import { readTrack, type SP } from "@/lib/app/mode-server"
import { Chooser } from "@/components/app/flow/chooser"

export const metadata: Metadata = { title: "New proposal" }

export default async function NewProposalPage({ searchParams }: { searchParams: Promise<SP> }) {
  await requireSession()
  return <Chooser track={await readTrack(await searchParams)} />
}
