import { Reveal } from "@/components/reveal"
import { Words } from "@/components/fx"

// SPIN, step three: the implication. What paying for activity costs each party. Editorial
// structure, no container and no hairlines, so it sits between the dark band and the split
// without looking like either. Short on purpose: it should fit well inside one screen.

const costs = [
  {
    who: "Insurers and public payers",
    text: "Pay full price for care that does not work. Premiums keep rising.",
  },
  {
    who: "Clinics, digital health, medtech, pharma",
    text: "Better care earns nothing more. A new product that works waits years for reimbursement.",
  },
  {
    who: "Patients",
    text: "Get the care that is paid for, not the care that works.",
  },
] as const

export function Implication() {
  return (
    <section id="implication" aria-labelledby="implication-title" className="relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-3xl">
          <p className="mb-4 text-[13px] text-[#6f6660]">What it costs</p>
          <h2 id="implication-title" className="font-display text-4xl sm:text-5xl leading-[1.04] text-[#1f1a17]">
            <Words text="Money can't tell valuable care from merely billable care." />
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-10">
          {costs.map((c, i) => (
            <Reveal key={c.who} delay={0.1 + i * 0.1}>
              <p className="text-[13px] text-[#6f6660]">{c.who}</p>
              <p className="mt-2 max-w-xs text-[17px] leading-snug text-[#1f1a17]">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
