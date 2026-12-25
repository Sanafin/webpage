"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Reveal } from "@/components/reveal"
import { EASE, Words } from "@/components/fx"
import { CTA } from "@/lib/site"

// The ask, written for the person who has to sign, on either side. Their fear is personal:
// "I brought in a start-up and it cost us money, data or face." Their reward is personal
// too: a report with real numbers, and being the one who moved first. A switch picks the
// side; the lines repeat facts already in the FAQ or on /pilot. Editorial heading, two
// hairline lists, one CTA row, no container.

type Side = "buyer" | "seller"

const sides: { id: Side; label: string; sub: string; risk: [string, string][]; get: [string, string][] }[] = [
  {
    id: "buyer",
    label: "I pay for care",
    sub: "One insurer, one patient group, one clinic. No budget line. You bring the patients.",
    risk: [
      ["Money", "None. Three Swiss programmes pay for the first pilots."],
      ["Data", "Pseudonymised. Hosted where you decide."],
      ["Commitment", "A letter of intent, not a contract."],
    ],
    get: [
      ["In week two", "An independent verification report on your own patients."],
      ["For your board", "What you pay today, what a result would cost, what you would save."],
      ["For you", "You moved first, with ETH Zurich and HSG research behind you."],
    ],
  },
  {
    id: "seller",
    label: "I deliver care",
    sub: "One insurer, one patient group, one clinic. No fee in the funded pilot. You bring the result you can deliver.",
    risk: [
      ["Money", "None in the funded pilot. Commercial pilots carry a small fee for verification and payment."],
      ["Data", "Pseudonymised. Your patients stay with you."],
      ["Commitment", "A letter of intent, not a contract."],
    ],
    get: [
      ["In week two", "An independent report that proves your result."],
      ["For your business", "A price for the result, next to what fee-for-service pays today."],
      ["For you", "An insurer at the table, and a signed contract to show the next one."],
    ],
  },
]

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <ul className="mt-3 divide-y divide-[#ece7e2] border-y border-[#ece7e2]">
      {rows.map(([k, v]) => (
        <li key={k} className="grid gap-1 py-4 sm:grid-cols-[130px_1fr] sm:gap-6">
          <span className="text-[15px] text-[#1f1a17]">{k}</span>
          <span className="text-[15px] leading-snug text-[#6f6660]">{v}</span>
        </li>
      ))}
    </ul>
  )
}

export function PilotOffer() {
  const [side, setSide] = useState<Side>("buyer")
  const s = sides.find((x) => x.id === side) ?? sides[0]

  return (
    <section id="pilot" aria-labelledby="pilot-offer-title" className="relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-3xl">
          <p className="mb-4 text-[13px] text-[#6f6660]">The 2027 pilot</p>
          <h2 id="pilot-offer-title" className="font-display text-4xl sm:text-5xl leading-[1.04] text-[#1f1a17]">
            <Words text="The first pilots are funded. For a limited time." />
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <div role="tablist" aria-label="Which side are you on" className="flex w-fit items-center gap-1 rounded-full border border-[#e6dfd8] bg-[#f5f1ed] p-1">
            {sides.map((x) => {
              const active = x.id === side
              return (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSide(x.id)}
                  className={`relative min-h-10 rounded-full px-5 text-[14px] transition-colors ${active ? "text-white" : "text-[#6f6660] hover:text-[#1f1a17]"}`}
                >
                  {active && <motion.span layoutId="pilot-side-tab" className="absolute inset-0 rounded-full bg-[#1f1a17]" transition={{ duration: 0.4, ease: EASE }} />}
                  <span className="relative">{x.label}</span>
                </button>
              )
            })}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={s.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="max-w-xl text-base sm:text-lg text-[#6f6660]"
            >
              {s.sub}
            </motion.p>
          </AnimatePresence>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16"
          >
            <div>
              <p className="text-[13px] text-[#6f6660]">What you risk</p>
              <Rows rows={s.risk} />
            </div>
            <div>
              <p className="text-[13px] text-[#6f6660]">What you get</p>
              <Rows rows={s.get} />
            </div>
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.2} className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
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
