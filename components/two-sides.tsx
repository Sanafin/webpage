import { Reveal } from "@/components/reveal"
import { Words } from "@/components/fx"
import { TwoSidesDiagram } from "@/components/two-sides-diagram"

// SPIN, step four: the need-payoff. The core message as one animated picture: a buyer, a
// seller, and the outcome contract between them, with outcomes flowing one way and money the
// other. The two pairs (care reimbursed today, care not yet reimbursed) cycle through the same
// picture. Band structure, so it reads differently from the editorial above and the timeline below.
export function TwoSides() {
  return (
    <section id="two-sides" aria-labelledby="two-sides-title" className="relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-4 text-[13px] text-[#6f6660]">Two kinds of care, one contract</p>
          <h2 id="two-sides-title" className="font-display text-4xl sm:text-5xl leading-[1.04] text-[#1f1a17]">
            <Words text="One contract. Both sides win." />
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#6f6660]">
            Every contract has a buyer and a seller. Our risk-sharing algorithms, built on our research, set terms
            both can win with. We work with both sides until the incentives are realistic.
          </p>
        </Reveal>

        <Reveal className="relative overflow-hidden rounded-[32px] bg-[#f5f1ed] px-4 py-8 sm:px-8 sm:py-10 md:px-12">
          <TwoSidesDiagram />
        </Reveal>
      </div>
    </section>
  )
}
