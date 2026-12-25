import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { Words } from "@/components/fx"
import { CTA } from "@/lib/site"

// The ask, made concrete. After "how it works" a budget owner wants to know what a pilot
// costs, what they must bring and what they get back before they book anything. Every
// line here repeats a fact already on the page (FAQ, /pilot), gathered in one place.
// Editorial heading, two hairline lists, one CTA row. No container, so it sits between
// the rail above and the founder plate below without looking like either.

const bring = [
  { who: "Insurers", what: "The patients that matter to you, and a budget owner at the table." },
  { who: "Care providers", what: "The result you can deliver, and how you measure it today." },
  { who: "Both", what: "Data access and a sign-off. We handle the rest." },
] as const

const get = [
  { what: "A signed outcome contract", detail: "Result, check and price, written as a letter of intent." },
  { what: "An independent verification report", detail: "In week two, on your own patients." },
  { what: "The numbers", detail: "What you pay today, what you would pay for the result, what you would save." },
] as const

export function PilotOffer() {
  return (
    <section id="pilot" aria-labelledby="pilot-offer-title" className="relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-3xl">
          <p className="mb-4 text-[13px] text-[#6f6660]">The 2027 pilot</p>
          <h2 id="pilot-offer-title" className="font-display text-4xl sm:text-5xl leading-[1.04] text-[#1f1a17]">
            <Words text="The pilot is funded. It costs you time, not money." />
          </h2>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-[#6f6660]">
            Three Swiss programmes pay for the work. One insurer, one patient group, one clinic. You would be among the
            first, and you shape how it is built.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal delay={0.1}>
            <p className="text-[13px] text-[#6f6660]">You bring</p>
            <ul className="mt-3 divide-y divide-[#ece7e2] border-y border-[#ece7e2]">
              {bring.map((b) => (
                <li key={b.who} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-6">
                  <span className="text-[15px] text-[#1f1a17]">{b.who}</span>
                  <span className="text-[15px] leading-snug text-[#6f6660]">{b.what}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-[13px] text-[#6f6660]">You get</p>
            <ul className="mt-3 divide-y divide-[#ece7e2] border-y border-[#ece7e2]">
              {get.map((g) => (
                <li key={g.what} className="py-4">
                  <p className="text-[15px] text-[#1f1a17]">{g.what}</p>
                  <p className="mt-0.5 text-[15px] leading-snug text-[#6f6660]">{g.detail}</p>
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
            Two weeks from the first call to the first report.{" "}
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
