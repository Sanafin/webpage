import type { Contract } from "@/lib/demo/types"
import { chf } from "@/lib/demo/data"
import { tracks, type Track } from "@/lib/app/modes"
import { programmeName } from "@/components/app/flow/before-after"

function Figure({ label, value, tone = "ink", mono }: { label: string; value: string; tone?: "ink" | "teal"; mono?: string }) {
  return (
    <div>
      <p className="text-[13px] text-[#6f6660]">{label}</p>
      <p className={`mt-1 font-mono text-[26px] leading-none tabular-nums tracking-tight sm:text-[30px] ${tone === "teal" ? "text-[#0f766e]" : "text-[#1f1a17]"}`}>{value}</p>
      {mono && <p className="mt-1.5 font-mono text-[11.5px] text-[#766d67]">{mono}</p>}
    </div>
  )
}

function Half({ title, line, children }: { title: string; line: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 p-5 sm:p-7">
      <h3 className="text-[18px] leading-snug tracking-tight text-[#1f1a17] sm:text-[20px]">{title}</h3>
      <p className="mt-1 text-[14px] text-[#6f6660]">{line}</p>
      <div className="mt-5 space-y-5">{children}</div>
    </div>
  )
}

// What each side gets, side by side, each backed by a fixture figure.
// `met` is the contract whose results were met; `short` the one whose score fell short.
export function ValueCard({ track, met, short }: { track: Track; met: Contract; short: Contract }) {
  const copy = tracks[track]
  const released = met.settlement?.payeeAmountChf ?? 0
  return (
    <section aria-label={copy.valueTitle} className="overflow-hidden rounded-[24px] border border-[#1f1a17] bg-white">
      <h2 className="sr-only">{copy.valueTitle}</h2>
      <div className="grid divide-y divide-[#ece7e2] md:grid-cols-2 md:divide-x md:divide-y-0">
        <Half title={copy.buyerTitle} line={copy.buyerLine2}>
          {track === "reimbursed" ? (
            <>
              <Figure label="Returned" value={chf(met.settlement?.returnedToPayerChf ?? 0)} mono="returned_to_payer_chf" />
              <Figure label="Cost below benchmark" value={chf(met.summary.savingsChf)} mono={met.summary.savingsPct !== null ? `${met.summary.savingsPct} % below · savings_chf` : "savings_chf"} />
            </>
          ) : (
            <>
              <Figure label="Returned" value={chf(short.settlement?.returnedToPayerChf ?? 0)} mono={`second example · score ${short.scores?.composite} of 100`} />
              <Figure label="Cost below benchmark when it works" value={chf(met.summary.savingsChf)} mono="savings_chf" />
            </>
          )}
        </Half>
        <Half title={copy.sellerTitle} line={copy.sellerLine2}>
          <Figure label="Released" value={chf(released)} tone="teal" mono={`score ${met.scores?.composite} of 100`} />
          {track === "reimbursed" && met.payout ? (
            <Figure label="Outcome-linked share earned" value={chf(met.payout.bonusEarnedChf)} mono={`of ${chf(met.payout.bonusPoolChf)} · ${met.payout.bonusPoolUtilisationPct} %`} />
          ) : (
            <div>
              <p className="text-[13px] text-[#6f6660]">Programme</p>
              <p className="mt-1 text-[20px] leading-tight tracking-tight text-[#1f1a17]">{programmeName(met)}</p>
              <p className="mt-1.5 font-mono text-[11.5px] text-[#766d67]">template {met.templateId}</p>
            </div>
          )}
        </Half>
      </div>
    </section>
  )
}
