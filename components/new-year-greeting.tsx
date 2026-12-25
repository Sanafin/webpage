"use client"

import Link from "next/link"
import { useSyncExternalStore, type ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { inNewYearWindow, NEW_YEAR } from "@/lib/season"

// Seasonal greeting, late December to mid January. Split structure, no plate: a short
// editorial note on the left, one still on the right. The still keeps to the brand world
// (linen, brass threshold line, the teal and amber marbles) and is captioned as a picture,
// not a product. The server HTML is rendered inside the window; after it, the visitor's
// clock hides the block and the award bar returns.

export function Seasonal({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  // Server and first client render agree (the build happens inside the window); the
  // local clock takes over after hydration so nothing lingers past the window.
  const show = useSyncExternalStore(
    () => () => {},
    () => inNewYearWindow(),
    () => true,
  )
  return <>{show ? children : fallback}</>
}

export function NewYearBar() {
  return (
    <Link
      href="/pilot"
      className="group flex h-10 items-center justify-center gap-2.5 bg-[#1f1a17] px-4 text-[12.5px] text-white/75 transition-colors hover:text-white sm:text-[13px]"
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5eead4]" aria-hidden="true" />
      <span className="truncate">
        <span className="font-medium text-white">Happy New Year</span>
        <span className="hidden sm:inline"> from the Sanafin team · {NEW_YEAR.year} is our pilot year</span>
        <span className="sm:hidden"> · {NEW_YEAR.year} is our pilot year</span>
      </span>
      <span className="hidden shrink-0 items-center gap-1 rounded-full border border-white/20 px-2.5 py-0.5 text-[12px] text-white transition-colors group-hover:border-white/40 sm:inline-flex">
        See the pilot
        <span aria-hidden="true">→</span>
      </span>
    </Link>
  )
}

export function NewYearGreeting() {
  return (
    <Seasonal>
      <section id="new-year" aria-labelledby="new-year-title" className="relative !py-0">
        <Reveal className="relative isolate overflow-hidden">
          {/* The still is the band itself: stretched edge to edge, the brass 2027 on the right,
              the note sitting in the empty linen on the left. Phones get the square crop with
              the marbles low in the frame and the note above them. */}
          <picture>
            <source media="(min-width: 48rem)" srcSet="/media/new-year-2027.webp" width={2400} height={1600} />
            <img
              src="/media/new-year-2027-square.webp"
              alt={`Brass numerals reading ${NEW_YEAR.year} on cream linen, with a thin brass line and two glass marbles, one teal and one amber, resting just past it`}
              width={1200}
              height={1200}
              loading="lazy"
              className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_82%] md:object-[72%_50%]"
            />
          </picture>
          {/* A breath of paper behind the words so they read on the weave, fading out before the numerals */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(251,250,248,0.82)_0%,rgba(251,250,248,0.55)_45%,rgba(251,250,248,0)_70%)] md:bg-[linear-gradient(90deg,rgba(251,250,248,0.78)_0%,rgba(251,250,248,0.55)_38%,rgba(251,250,248,0)_60%)]"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-6">
            <div className="flex min-h-[640px] flex-col justify-start py-14 sm:min-h-[560px] md:min-h-[520px] md:justify-center md:py-24 lg:min-h-[580px]">
              <div className="max-w-md">
                <h2 id="new-year-title" className="font-display text-[2.2rem] leading-[1.06] text-[#1f1a17] sm:text-[2.8rem]">
                  Happy New Year.
                </h2>
                <p className="mt-5 text-[16px] leading-relaxed text-[#5f5650] sm:text-[17px]">
                  Thank you to the clinics, insurers, researchers and programmes who worked with us in {NEW_YEAR.year - 1}.
                  In {NEW_YEAR.year} we run our first pilots. Here is to a year where good care gets paid for the results
                  it brings.
                </p>
                <p className="mt-5 text-[14px] text-[#6f6660]">The Sanafin team, St. Gallen</p>
                <Link
                  href="/pilot"
                  className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-[15px] text-[#1f1a17] underline decoration-[#c9b58f] underline-offset-4 hover:decoration-[#1f1a17]"
                >
                  See the {NEW_YEAR.year} pilot
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <p className="absolute bottom-4 right-6 text-[12px] text-[#6f6660]">Illustration</p>
        </Reveal>
      </section>
    </Seasonal>
  )
}
