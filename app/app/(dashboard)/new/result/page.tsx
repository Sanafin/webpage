import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { requireSession } from "@/lib/app-auth"
import { flowCopy, flowHref, modes, ruleWords } from "@/lib/app/modes"
import { carry, readBefore, readMode, type SP } from "@/lib/app/mode-server"
import { getContract, getRules, getTemplate, shortHash } from "@/lib/demo/data"
import { FlowFrame, FlowNav, btnInk, btnQuiet } from "@/components/app/flow/flow-frame"
import { BeforeAfter } from "@/components/app/flow/before-after"

export const metadata: Metadata = { title: "The result" }

const metric: Record<string, string> = { hba1cChange: "hba1c_change", tir: "cgm_time_in_range", weightLossPct: "weight_loss_pct" }

export default async function ResultPage({ searchParams }: { searchParams: Promise<SP> }) {
  await requireSession()
  const sp = await searchParams
  const mode = await readMode(sp)
  if (!mode) redirect("/app/new")
  const before = readBefore(sp)
  const state = carry(mode, before)
  const copy = modes[mode.side][mode.goal]
  const c = getContract("demo-t2d-high-fhir")!
  const t = getTemplate()
  const rules = getRules()

  return (
    <FlowFrame step={2} state={state} mode={mode} title={copy.resultHeading} lead={copy.resultLead}>
      {before && <BeforeAfter before={before} contract={c} mode={mode} />}

      <ol className="divide-y divide-[#ece7e2] border-y border-[#ece7e2]">
        {rules.map((r, i) => (
          <li key={r.id} className="grid grid-cols-[28px_1fr] gap-x-3 py-4 sm:grid-cols-[36px_1fr_auto] sm:items-baseline">
            <span className="font-mono text-[12px] text-[#766d67]">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="block text-[16px] leading-snug text-[#1f1a17]">{ruleWords[r.id] ?? r.label}</span>
              <span className="mt-1 block font-mono text-[12px] text-[#766d67]">
                {metric[r.metric] ?? r.metric} {r.operator} {r.target} {r.unit}
              </span>
            </span>
            <span className="col-start-2 mt-1 font-mono text-[12px] text-[#766d67] sm:col-start-3 sm:mt-0">weight {r.weight}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[13.5px] text-[#6f6660]">
        {flowCopy.allRules} Measured over {t.episodeMonths} months, for {c.cohortSize} patients.
      </p>

      <section aria-label="Who confirms the result" className="mt-8 rounded-[24px] border border-[#ece7e2] bg-white p-5 sm:p-6">
        <p className="text-[16px] text-[#1f1a17]">{flowCopy.independentCheck}</p>
        <p className="mt-1 text-[13.5px] text-[#6f6660]">Both sides see the same report.</p>
        {c.integrity && (
          <p className="mt-4 font-mono text-[12px] leading-relaxed text-[#766d67]">
            verification run · audit hash {shortHash(c.integrity.auditHash, 16)}
            {c.integrity.reverify?.chainValid ? <span className="text-[#0f766e]"> · re-checked, matches</span> : null}
          </p>
        )}
        <p className="mt-3 text-[12px] text-[#766d67]">{flowCopy.exampleCaption}</p>
      </section>

      <FlowNav
        back={<Link href={flowHref("/app/new/start", state)} className={btnQuiet}>{flowCopy.back}</Link>}
        next={<Link href={flowHref("/app/new/money", state)} className={btnInk}>{flowCopy.next}</Link>}
      />
    </FlowFrame>
  )
}
