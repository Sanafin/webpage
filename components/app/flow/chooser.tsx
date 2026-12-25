import Link from "next/link"
import { flowHref, modes, sides, stepHeadings, flowCopy, type Goal, type Mode, type Side } from "@/lib/app/modes"
import { chf, getContract, getTemplate } from "@/lib/demo/data"
import { Reveal } from "@/components/reveal"
import { StepRail } from "@/components/app/flow/step-rail"
import { RememberMode } from "@/components/app/flow/remember-mode"

const tileBase =
  "group flex min-h-[132px] flex-col justify-between gap-6 rounded-[18px] p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1a17] sm:min-h-[168px] sm:p-6"
const tileState = (selected: boolean, dimmed: boolean) =>
  selected ? "bg-white ring-1 ring-[#1f1a17]" : dimmed ? "bg-[#f5f1ed] text-[#766d67] hover:bg-white" : "bg-[#f5f1ed] hover:bg-white"

// Screen 0. Two questions, each a row of large tiles, one bento on the screen.
// Choosing a side reloads with ?side=…; choosing a goal moves on to Screen 1.
export function Chooser({ side, mode }: { side: Side | null; mode: Mode | null }) {
  const example = getContract("demo-t2d-high-fhir")
  const t = getTemplate()
  const goals: Goal[] = ["reimbursed", "new"]
  const goalLabel: Record<Goal, string> = { reimbursed: "Already reimbursed", new: "Not yet reimbursed" }
  return (
    <div className="mx-auto max-w-4xl">
      <RememberMode mode={mode} />
      <StepRail current={0} state={{ side: side ?? undefined }} />
      <Reveal as="section" y={12}>
        <div className="rounded-[24px] border border-[#ece7e2] bg-[#fbfaf8] p-2 sm:p-3">
          <h1 className="font-display px-3 pt-3 pb-4 text-[28px] leading-tight tracking-tight sm:px-4 sm:pt-4 sm:text-[34px]">{stepHeadings.who}</h1>
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
            {(Object.keys(sides) as Side[]).map((s) => (
              <Link key={s} href={`${flowHref("/app/new", { side: s })}#why`} aria-current={side === s ? "true" : undefined} className={`${tileBase} ${tileState(side === s, !!side && side !== s)}`}>
                <span className="text-[22px] leading-tight tracking-tight text-[#1f1a17] sm:text-[26px]">{sides[s].tile}</span>
                <span className="text-[13.5px] leading-snug text-[#6f6660]">{sides[s].who}</span>
              </Link>
            ))}
          </div>

          <div id="why" className="scroll-mt-32">
            <h2 className={`font-display px-3 pt-8 pb-4 text-[24px] leading-tight tracking-tight sm:px-4 sm:text-[28px] ${side ? "text-[#1f1a17]" : "text-[#766d67]"}`}>{stepHeadings.why}</h2>
            {side ? (
              <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
                {goals.map((g) => {
                  const m = modes[side][g]
                  const selected = mode?.side === side && mode.goal === g
                  return (
                    <Link key={g} href={flowHref("/app/new/start", { side, goal: g })} className={`${tileBase} justify-start! ${tileState(selected, false)}`}>
                      <span className="text-[12.5px] text-[#766d67]">{goalLabel[g]}</span>
                      <span>
                        <span className="block text-[20px] leading-tight font-medium tracking-tight text-[#1f1a17] sm:text-[22px]">{m.tile}</span>
                        <span className="mt-2 block text-[13.5px] leading-snug text-[#6f6660]">{m.tileLine}</span>
                      </span>
                    </Link>
                  )
                })}
              </div>
            ) : (
              <p className="px-3 pb-4 text-[14px] text-[#766d67] sm:px-4">Choose who you are first.</p>
            )}
          </div>
        </div>
      </Reveal>
      {example && (
        <p className="mt-5 font-mono text-[12px] leading-relaxed text-[#766d67]">
          example contract · {t.name} · {example.cohortSize} patients · {chf(example.committedChf)} · {t.episodeMonths} months
          <span className="block font-sans text-[12px]">{flowCopy.exampleCaption}</span>
        </p>
      )}
    </div>
  )
}
