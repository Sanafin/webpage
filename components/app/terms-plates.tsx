import type { Contract } from "@/lib/demo/types"
import { chf } from "@/lib/demo/data"

// The contract's terms as one plate group: the same shape on the proposal review and
// on the contract detail page. Plain words in the label, the engine term in mono.
export function TermsPlates({ contract: c, cutoffLabel }: { contract: Contract; cutoffLabel: { plain: string; tech: string } }) {
  const plates: Array<{ k: string; v: string; m: string; mono?: boolean; words?: boolean }> = [
    { k: "Committed", v: chf(c.committedChf), m: `${chf(c.perPatientChf)} per patient` },
    { k: "Base / outcome-linked", v: `${Math.round(c.baseShare * 100)} / ${Math.round((1 - c.baseShare) * 100)} %`, m: "of the per-patient amount" },
    { k: cutoffLabel.plain, v: `${c.cutoff} of 100`, m: cutoffLabel.tech, mono: true },
    { k: "Insurer → care provider", v: c.payer, m: c.provider, words: true },
  ]
  return (
    <section aria-label="Contract terms" className="grid gap-px overflow-hidden rounded-[24px] bg-[#ece7e2] sm:grid-cols-2 lg:grid-cols-4">
      {plates.map((p) => (
        <div key={p.k} className="min-w-0 bg-[#f5f1ed] px-5 py-4">
          <p className="text-[12px] text-[#766d67]">{p.k}</p>
          <p className={`mt-1 break-words text-[#1f1a17] ${p.words ? "text-[14px] leading-snug" : "font-mono text-[15px] tabular-nums"}`}>{p.v}</p>
          <p className={`mt-0.5 text-[12px] break-words text-[#766d67] ${p.mono ? "font-mono" : ""}`}>{p.m}</p>
        </div>
      ))}
    </section>
  )
}
