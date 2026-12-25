import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ClosingMedia } from "@/components/closing-media"
import { CTA } from "@/lib/site"
import { Reveal } from "@/components/reveal"
import { Settle } from "@/components/fx"

// Closing band: two equal cards, one per audience, on the still-life world. The band
// settles into place with the scroll and the two cards follow it up.
export function CTASection() {
  return (
    <section id="contact" aria-labelledby="closing-title" className="relative z-10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <Settle className="relative overflow-hidden rounded-[32px] bg-[#ebe4db]">
          <ClosingMedia />
          <div className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-r from-[#ebe4db] via-[#ebe4db]/80 to-[#ebe4db]/20" aria-hidden="true" />

          <div className="relative px-5 py-8 sm:px-8 md:px-12 md:py-16">
            <h2 id="closing-title" className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-[#1f1a17] mb-3 max-w-2xl">
              Paying for what helps patients, <span className="text-[#1f1a17]/55">with proof.</span>
            </h2>
            <p className="mb-8 max-w-md text-base text-[#675e58]">Switzerland first. Then every health system.</p>

            <div className="grid gap-4 md:grid-cols-2 md:max-w-3xl">
              <Reveal className="flex flex-col rounded-3xl bg-white/90 p-6 backdrop-blur" delay={0.1}>
                <p className="text-[13px] text-[#6f6660] mb-2">Insurers and care providers</p>
                <p className="flex-1 text-[17px] leading-snug text-[#1f1a17] mb-5">Insurers: join the 2027 pilot. Providers: tell us the result you can deliver. 25 minutes, no slides.</p>
                <Link
                  href="/call"
                  data-cta="book_call"
                  data-location="closing"
                  className="mt-auto inline-flex min-h-11 items-center justify-center rounded-full bg-[#d1480f] px-6 py-2.5 text-[15px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(209,72,15,0.55)] transition-colors hover:bg-[#b23d0c]"
                >
                  {CTA.buyer}
                </Link>
                <p className="mt-3 text-center text-[12px] text-[#6f6660]">Funded pilot, no budget needed to start · Reply within one working day · NDA on request</p>
              </Reveal>

              <Reveal className="flex flex-col rounded-3xl bg-white/90 p-6 backdrop-blur" delay={0.22}>
                <p className="text-[13px] text-[#6f6660] mb-2">Investors</p>
                <p className="flex-1 text-[17px] leading-snug text-[#1f1a17] mb-5">Investing in healthcare payments or fintech infrastructure?</p>
                <Link
                  href="/#investors"
                  data-cta="request_deck"
                  data-location="closing"
                  className="mt-auto inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#1f1a17] px-6 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#3a322d]"
                >
                  {CTA.investor}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-[12px] text-[#6f6660]">Sent personally by the CEO · view-only link</p>
              </Reveal>
            </div>
            <p className="mt-6 text-[11px] text-[#8a817b] md:absolute md:bottom-4 md:right-6 md:mt-0">AI-generated image</p>
          </div>
        </Settle>
      </div>
    </section>
  )
}
