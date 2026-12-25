import type { Contract } from "@/lib/demo/types"
import { chf } from "@/lib/demo/data"
import { modes, type Mode } from "@/lib/app/modes"
import { programmeName } from "@/components/app/flow/before-after"

function Figure({ label, value, tone = "ink", mono }: { label: string; value: string; tone?: "ink" | "teal"; mono?: string }) {
  return (
    <div>
      <p className="text-[13px] text-[#6f6660]">{label}</p>
      <p className={`mt-1 font-mono text-[30px] leading-none tabular-nums tracking-tight sm:text-[36px] ${tone === "teal" ? "text-[#0f766e]" : "text-[#1f1a17]"}`}>{value}</p>
      {mono && <p className="mt-1.5 font-mono text-[11.5px] text-[#766d67]">{mono}</p>}
    </div>
  )
}

// The one thing this visitor came for, in their words, backed by a fixture figure.
// `met` is the contract whose results were met; `short` the one whose score fell short.
export function ValueCard({ mode, met, short }: { mode: Mode; met: Contract; short: Contract }) {
  const copy = modes[mode.side][mode.goal]
  const released = met.settlement?.payeeAmountChf ?? 0
  const key = `${mode.side}.${mode.goal}` as const

  let body: React.ReactNode
  if (key === "pay.reimbursed") {
    body = (
      <div className="grid gap-6 sm:grid-cols-2">
        <Figure label="Returned to you" value={chf(met.settlement?.returnedToPayerChf ?? 0)} mono="returned_to_payer_chf" />
        <Figure label="Cost below benchmark" value={chf(met.summary.savingsChf)} mono={met.summary.savingsPct !== null ? `${met.summary.savingsPct} % below · savings_chf` : "savings_chf"} />
      </div>
    )
  } else if (key === "pay.new") {
    body = (
      <div className="grid gap-6 sm:grid-cols-2">
        <Figure label="Released when it works" value={chf(released)} tone="teal" mono={`score ${met.scores?.composite} of 100`} />
        <Figure label="Returned when it does not" value={chf(short.settlement?.returnedToPayerChf ?? 0)} mono={`second example · score ${short.scores?.composite} of 100`} />
      </div>
    )
  } else if (key === "deliver.reimbursed") {
    body = (
      <div className="grid gap-6 sm:grid-cols-2">
        <Figure label="Released to you" value={chf(released)} tone="teal" mono="payee_amount_chf" />
        {met.payout && (
          <Figure
            label="Outcome-linked share earned"
            value={chf(met.payout.bonusEarnedChf)}
            mono={`of ${chf(met.payout.bonusPoolChf)} · ${met.payout.bonusPoolUtilisationPct} %`}
          />
        )}
      </div>
    )
  } else {
    body = (
      <div className="grid gap-6 sm:grid-cols-2">
        <Figure label="Released to you" value={chf(released)} tone="teal" mono="payee_amount_chf" />
        <div>
          <p className="text-[13px] text-[#6f6660]">Programme</p>
          <p className="mt-1 text-[20px] leading-tight tracking-tight text-[#1f1a17]">{programmeName(met)}</p>
          <p className="mt-1.5 font-mono text-[11.5px] text-[#766d67]">template {met.templateId}</p>
        </div>
      </div>
    )
  }

  return (
    <section aria-label="What you get" className="rounded-[24px] border border-[#1f1a17] bg-white p-5 sm:p-7">
      <h2 className="text-[20px] leading-snug tracking-tight text-[#1f1a17] sm:text-[24px]">{copy.valueTitle}</h2>
      <p className="mt-1 text-[14px] text-[#6f6660]">{copy.valueLine}</p>
      <div className="mt-6">{body}</div>
      <p className="mt-6 border-t border-[#ece7e2] pt-4 text-[14px] text-[#1f1a17]">{copy.otherSide}</p>
    </section>
  )
}
