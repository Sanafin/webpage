import { Reveal } from "@/components/reveal"
import { Words } from "@/components/fx"

// SPIN, step three: the implication. What paying for activity costs each party. A split: the three
// costs on the left, one real-looking scene from the payer side on the right. Short on purpose: it should fit well inside one screen.

const costs = [
  {
    who: "Insurers and public payers",
    text: "You pay full price for care that does not work. Your premiums keep rising.",
  },
  {
    who: "Clinics, digital health, medtech, pharma",
    text: "Your better care earns nothing more. Your new product waits years for reimbursement.",
  },
  {
    who: "Patients",
    text: "They get the care that is paid for, not the care that works.",
  },
] as const

export function Implication() {
  return (
    <section id="implication" aria-labelledby="implication-title" className="relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-3xl">
          <p className="mb-4 text-[13px] text-[#6f6660]">What it costs</p>
          <h2 id="implication-title" className="font-display text-4xl sm:text-5xl leading-[1.04] text-[#1f1a17]">
            <Words text="Money can't tell care that works from care that bills." />
          </h2>
        </Reveal>
        <div className="mt-12 grid items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
          <div className="grid gap-8">
            {costs.map((c, i) => (
              <Reveal key={c.who} delay={0.1 + i * 0.1}>
                <p className="text-[13px] text-[#6f6660]">{c.who}</p>
                <p className="mt-2 max-w-md text-[19px] leading-snug text-[#1f1a17]">{c.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <figure>
              <div className="overflow-hidden rounded-[24px] bg-[#f5f1ed]">
                <img
                  src="/media/implication-insurer.webp"
                  alt="Two colleagues at a health insurer's office reading printed claims statements together"
                  width={1400}
                  height={1056}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 text-[12px] text-[#8a817b]">Who pays decides what gets done. AI-generated image.</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
