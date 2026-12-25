import { Reveal } from "@/components/reveal"
import { Words } from "@/components/fx"
import { example } from "@/lib/examples"
import { pairs, sideLabel, type PathwayType } from "@/lib/traction"

// SPIN, step four: the need-payoff. The core message as a picture: one contract, two parties who sign it. Left, who sits on
// each side and why they come. Right, the artefact only this product makes: the term sheet
// both sides sign, in tabular mono, with the two signatures at the bottom. Split structure,
// so it reads differently from the stat row above and the timeline below.

// Who usually sits on each side of each pair. The pairs themselves (label, buyer goal, seller
// goal) come from lib/traction.ts, so this section and the traction timeline say the same words.
const examples: Record<PathwayType, { buyer: string; seller: string }> = {
  reimbursed: {
    buyer: "Health insurers, cantons, public payers",
    seller: "Clinics, hospitals, physician networks",
  },
  new: {
    buyer: "Insurers' innovation teams, supplementary insurers, employers",
    seller: "Digital health ventures, medtech, pharmaceutical companies",
  },
}

const terms = [
  ["Buyer", example.funder],
  ["Seller", example.manufacturer],
  ["Pathway", example.programme],
  ["Reimbursed today", "No · new service"],
  ["Result", `${example.threshold.label} ${example.threshold.value}`],
  ["Risk split", "Shared · set by Sanafin's model"],
  ["Check", "Independent · method published"],
  ["Budget", `${example.committed} · ${example.cohort} patients`],
  ["Paid on", "Verified result, as agreed"],
] as const

export function TwoSides() {
  return (
    <section id="two-sides" aria-labelledby="two-sides-title" className="relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:items-start">
          <div>
            <Reveal className="max-w-2xl">
              <p className="mb-4 text-[13px] text-[#6f6660]">Two kinds of care, one contract</p>
              <h2 id="two-sides-title" className="font-display text-4xl sm:text-5xl leading-[1.04] text-[#1f1a17]">
                <Words text="One contract. Both sides win." />
              </h2>
              <p className="mt-5 max-w-xl text-base sm:text-lg text-[#6f6660]">
                Every contract has a buyer and a seller. Our risk-sharing algorithms, built on our research, set
                terms both can win with. We work with both sides until the incentives are realistic.
              </p>
            </Reveal>

            <div className="mt-10 space-y-10">
              {pairs.map((pair, i) => (
                <Reveal key={pair.id} delay={0.1 + i * 0.12}>
                  <h3 className="text-lg font-medium text-[#1f1a17]">{pair.label}</h3>
                  <ul className="mt-3 grid divide-y divide-[#ece7e2] border-y border-[#ece7e2] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                    {(["buyer", "seller"] as const).map((side) => (
                      <li key={side} className="py-4 sm:first:pr-8 sm:last:pl-8">
                        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#6f6660]">{sideLabel[side]}</p>
                        <p className="mt-2 text-[15px] leading-snug text-[#1f1a17]">{side === "buyer" ? pair.buyerGoal : pair.sellerGoal}</p>
                        <p className="mt-1.5 text-[13px] text-[#6f6660]">{examples[pair.id][side]}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15} className="lg:sticky lg:top-28">
            <figure>
              <div className="overflow-hidden rounded-[24px] border border-[#e6dfd8] bg-white shadow-[0_40px_100px_-50px_rgba(47,36,31,0.35)]">
                <div className="flex items-center justify-between border-b border-[#ece7e2] px-6 py-4">
                  <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#6f6660]">Outcome contract</p>
                  <p className="font-mono text-[12px] text-[#6f6660]">example data</p>
                </div>
                <dl className="px-6 py-2">
                  {terms.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-[#f1ece7] py-3 last:border-b-0 sm:grid-cols-[10rem_1fr]">
                      <dt className="font-mono text-[12px] text-[#6f6660] pt-0.5">{k}</dt>
                      <dd className="font-mono text-[13px] tabular-nums text-[#1f1a17]">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="grid grid-cols-2 gap-4 border-t border-[#ece7e2] bg-[#fbfaf8] px-6 py-4">
                  {["Buyer", "Seller"].map((p) => (
                    <div key={p} className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#14b8a6]" aria-hidden="true">
                        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M2.5 6.5l2.5 2.5 4.5-5" />
                        </svg>
                      </span>
                      <p className="font-mono text-[12px] text-[#0f766e]">{p} signed</p>
                    </div>
                  ))}
                </div>
              </div>
              <figcaption className="mt-4 text-[13px] text-[#6f6660]">
                A contract as both sides see it in Outcome Studio. Synthetic data, not an offer.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
