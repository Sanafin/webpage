import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { requireSession } from "@/lib/app-auth"
import { engineTerms, flowCopy, flowHref, modes, stepHeadings } from "@/lib/app/modes"
import { carry, readBefore, readMode, type SP } from "@/lib/app/mode-server"
import { getContract, getTemplate } from "@/lib/demo/data"
import { FlowFrame, FlowNav, btnPrimary, btnQuiet } from "@/components/app/flow/flow-frame"
import { BeforeAfter, programmeName } from "@/components/app/flow/before-after"
import { ValueCard } from "@/components/app/flow/value-card"
import { TermsPlates } from "@/components/app/terms-plates"

export const metadata: Metadata = { title: "Review and propose" }

export default async function ReviewPage({ searchParams }: { searchParams: Promise<SP> }) {
  await requireSession()
  const sp = await searchParams
  const mode = await readMode(sp)
  if (!mode) redirect("/app/new")
  const before = readBefore(sp)
  const state = carry(mode, before)
  const copy = modes[mode.side][mode.goal]
  const met = getContract("demo-t2d-high-fhir")!
  const short = getContract("demo-t2d-high-csv")!
  const t = getTemplate()
  const otherName = mode.side === "pay" ? met.provider : met.payer

  return (
    <FlowFrame step={4} state={state} mode={mode} title={stepHeadings.review}>
      <header className="mb-5">
        <p className="text-[12.5px] text-[#766d67]">Proposal to the {copy.otherParty} · {otherName}</p>
        <h2 className="mt-1 text-[22px] leading-tight tracking-tight sm:text-[26px]">{programmeName(met)}</h2>
        <p className="mt-1 text-[14px] text-[#6f6660]">
          {met.cohortSize} patients · {t.episodeMonths} months · three results, checked independently
        </p>
      </header>

      {before && <BeforeAfter before={before} contract={met} mode={mode} />}

      <TermsPlates contract={met} cutoffLabel={engineTerms.cutoff} />

      <div className="mt-6">
        <ValueCard mode={mode} met={met} short={short} />
      </div>
      <p className="mt-3 text-[12px] text-[#766d67]">
        Risk split: {flowCopy.riskSplit}. {flowCopy.exampleCaption}
      </p>

      <FlowNav
        back={<Link href={flowHref("/app/new/money", state)} className={btnQuiet}>{flowCopy.back}</Link>}
        next={
          <Link href={flowHref(`/app/contracts/${met.id}`, { ...state, proposal: "1" })} className={btnPrimary}>
            {flowCopy.send}
          </Link>
        }
      />
    </FlowFrame>
  )
}
