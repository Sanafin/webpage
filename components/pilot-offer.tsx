import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { Words } from "@/components/fx"
import { CTA } from "@/lib/site"

// The ask, written for the person who has to sign. Their fear is personal: "I brought in a
// start-up and it cost us money, data or face." Their reward is personal too: a report with
// real numbers, and being the one who moved first. Every line repeats a fact already in the
// FAQ or on /pilot. Editorial heading, two hairline lists, one CTA row, no container.

const risk = [
  { k: "Money", v: "None. Three Swiss programmes pay for the first pilots." },
  { k: "Data", v: "Pseudonymised. Hosted where you decide." },
  { k: "Commitment", v: "A letter of intent, not a contract." },
] as const

const reward = [
  { k: "In week two", v: "An independent verification report on your own patients." },
  { k: "For your board", v: "What you pay today, what a result would cost, what you would save." },
  { k: "For you", v: "You moved first, with ETH Zurich and HSG research behind you." },
] as const

export function PilotOffer() {
  return (
    <section id="pilot" aria-labelledby="pilot-offer-title" className="relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-3xl">
          <p className="mb-4 text-[13px] text-[#6f6660]">The 2027 pilot</p>
          <h2 id="pilot-offer-title" className="font-display text-4xl sm:text-5xl leading-[1.04] text-[#1f1a17]">
            <Words text="The first pilots are funded. For a limited time." />
          </h2>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-[#6f6660]">
            One insurer, one patient group, one clinic. No budget line. You bring the patients.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal delay={0.1}>
            <p className="text-[13px] text-[#6f6660]">What you risk</p>
            <ul className="mt-3 divide-y divide-[#ece7e2] border-y border-[#ece7e2]">
              {risk.map((r) => (
                <li key={r.k} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-6">
                  <span className="text-[15px] text-[#1f1a17]">{r.k}</span>
                  <span className="text-[15px] leading-snug text-[#6f6660]">{r.v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-[13px] text-[#6f6660]">What you get</p>
            <ul className="mt-3 divide-y divide-[#ece7e2] border-y border-[#ece7e2]">
              {reward.map((r) => (
                <li key={r.k} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-6">
                  <span className="text-[15px] text-[#1f1a17]">{r.k}</span>
                  <span className="text-[15px] leading-snug text-[#6f6660]">{r.v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Link
            href="/call"
            data-cta="book_call"
            data-location="pilot"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#d1480f] px-6 py-2.5 text-[15px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(209,72,15,0.55)] transition-colors hover:bg-[#b23d0c]"
          >
            {CTA.buyer}
          </Link>
          <p className="text-[14px] text-[#6f6660]">
            Funding covers the first pilots only.{" "}
            <Link href="/pilot" className="underline decoration-[#d9d1ca] underline-offset-4 hover:text-[#1f1a17]">
              Read the pilot page
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}
