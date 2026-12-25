import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { requireSession } from "@/lib/app-auth"
import { engineTerms, flowCopy, flowHref, isBuyer, modes, stepHeadings } from "@/lib/app/modes"
import { carry, readBefore, readMode, type SP } from "@/lib/app/mode-server"
import { chf, getContract } from "@/lib/demo/data"
import { FlowFrame, FlowNav, btnInk, btnQuiet } from "@/components/app/flow/flow-frame"
import { BeforeAfter } from "@/components/app/flow/before-after"
import { FundsBars } from "@/components/app/funds-bars"

export const metadata: Metadata = { title: "The money" }

export default async function MoneyPage({ searchParams }: { searchParams: Promise<SP> }) {
  await requireSession()
  const sp = await searchParams
  const mode = await readMode(sp)
  if (!mode) redirect("/app/new")
  const before = readBefore(sp)
  const state = carry(mode, before)
  const copy = modes[mode.side][mode.goal]
  const met = getContract("demo-t2d-high-fhir")!
  const short = getContract("demo-t2d-high-csv")!
  const buyer = isBuyer(mode)
  const base = Math.round(met.baseShare * 100)
  const pool = met.payout?.bonusPoolChf
  const fixed = met.payout?.fixedBaseChf

  // Buyers read what comes back first; sellers read what is released first.
  const bars = buyer ? [short, met] : [met, short]
  const labels = {
    [met.id]: `Results met · score ${met.scores?.composite} of 100`,
    [short.id]: `Results fall short · score ${short.scores?.composite} of 100`,
  }

  const rows: Array<[string, string, string]> = [
    ["Committed", chf(met.committedChf), `${chf(met.perPatientChf)} per patient · ${met.cohortSize} patients`],
    ["Base / outcome-linked", `${base} / ${100 - base} %`, fixed !== undefined && pool !== undefined ? `${chf(fixed)} base · ${chf(pool)} on results` : "of the per-patient amount"],
    [engineTerms.cutoff.plain, `${met.cutoff} of 100`, engineTerms.cutoff.tech],
    ["Risk split", flowCopy.riskSplit, ""],
  ]

  return (
    <FlowFrame step={3} state={state} mode={mode} title={stepHeadings.money} lead={copy.moneyLead}>
      {before && <BeforeAfter before={before} contract={met} mode={mode} />}

      <section aria-label="Where the money goes" className="rounded-[24px] border border-[#ece7e2] bg-white p-5 sm:p-6">
        <h2 className="mb-5 text-[16px] font-medium">{copy.moneyFirst}</h2>
        <FundsBars contracts={bars} labels={labels} />
        <p className="mt-4 text-[13px] text-[#6f6660]">
          {buyer
            ? `Score below ${met.cutoff}: all ${chf(short.settlement?.returnedToPayerChf ?? 0)} comes back to you.`
            : `Score of ${met.cutoff} or more: ${chf(met.settlement?.payeeAmountChf ?? 0)} is released to you.`}
        </p>
      </section>

      <dl className="mt-8 divide-y divide-[#ece7e2] border-y border-[#ece7e2]">
        {rows.map(([k, v, m]) => (
          <div key={k} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
            <dt className="text-[14px] text-[#6f6660]">{k}</dt>
            <dd>
              <span className={`block text-[15px] text-[#1f1a17] ${/^[\dC]/.test(v) ? "font-mono tabular-nums" : ""}`}>{v}</span>
              {m && <span className={`mt-0.5 block text-[12px] text-[#766d67] ${m.includes("WZW") ? "font-mono" : ""}`}>{m}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-[13px] text-[#6f6660]">{flowCopy.formOfPayment}</p>
      <p className="mt-1 text-[12px] text-[#766d67]">{flowCopy.exampleCaption}</p>

      <FlowNav
        back={<Link href={flowHref("/app/new/result", state)} className={btnQuiet}>{flowCopy.back}</Link>}
        next={<Link href={flowHref("/app/new/review", state)} className={btnInk}>{flowCopy.next}</Link>}
      />
    </FlowFrame>
  )
}
