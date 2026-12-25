import Link from "next/link"
import { chooser, flowCopy, flowHref, tracks, type Track } from "@/lib/app/modes"
import { chf, getContract, getTemplate } from "@/lib/demo/data"
import { Reveal } from "@/components/reveal"
import { StepRail } from "@/components/app/flow/step-rail"

// Screen 0. One question, two large tiles, one bento on the screen. Every contract
// has both sides, so each tile names what the insurer and the other side get.
export function Chooser({ track }: { track: Track | null }) {
  const example = getContract("demo-t2d-high-fhir")
  const t = getTemplate()
  return (
    <div className="mx-auto max-w-4xl">
      <StepRail current={0} state={{ track: track ?? undefined }} />
      <Reveal as="section" y={12}>
        <div className="rounded-[24px] border border-[#ece7e2] bg-[#fbfaf8] p-2 sm:p-3">
          <h1 className="font-display px-3 pt-3 pb-4 text-[28px] leading-tight tracking-tight sm:px-4 sm:pt-4 sm:text-[34px]">{chooser.question}</h1>
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
            {(Object.keys(tracks) as Track[]).map((k) => {
              const m = tracks[k]
              const selected = track === k
              return (
                <Link
                  key={k}
                  href={flowHref("/app/new/start", { track: k })}
                  aria-current={selected ? "true" : undefined}
                  className={`flex flex-col gap-5 rounded-[18px] p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1a17] sm:p-6 ${
                    selected ? "bg-white ring-1 ring-[#1f1a17]" : "bg-[#f5f1ed] hover:bg-white"
                  }`}
                >
                  <span className="text-[13px] text-[#766d67]">{m.label}</span>
                  <span>
                    <span className="block text-[22px] leading-tight tracking-tight text-[#1f1a17] sm:text-[24px]">{m.tile}</span>
                    <span className="mt-2 block text-[14px] leading-snug text-[#6f6660]">{m.tileLine}</span>
                  </span>
                  <dl className="mt-auto divide-y divide-[#e6dfd8] border-t border-[#e6dfd8] text-[13.5px] leading-snug">
                    <div className="py-2.5">
                      <dt className="text-[12px] text-[#766d67]">{chooser.buyer}</dt>
                      <dd className="text-[#1f1a17]">{m.buyerLine}</dd>
                    </div>
                    <div className="pt-2.5">
                      <dt className="text-[12px] text-[#766d67]">{chooser.seller}</dt>
                      <dd className="text-[#1f1a17]">{m.sellerLine}</dd>
                    </div>
                  </dl>
                </Link>
              )
            })}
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
