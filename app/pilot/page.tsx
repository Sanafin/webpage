import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTA, site } from "@/lib/site"
import { backers } from "@/lib/traction"

const description =
  "Sanafin is running a 2027 pilot where a clinic gets paid when patients get healthier, not for each visit. It is already funded. We invite Swiss health insurers to shape it with us. 55-second film inside."

export const metadata: Metadata = {
  title: "Come shape our 2027 pilot with us",
  description,
  alternates: { canonical: "/pilot" },
  openGraph: {
    title: "Come shape our 2027 pilot with us | Sanafin",
    description,
    url: "/pilot",
    images: [{ url: "/media/insurer-demo-poster.jpg", width: 1920, height: 1080, alt: "Title card of the Sanafin insurer demo: a teal and an amber marble on a brass rod, on cream linen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Come shape our 2027 pilot with us | Sanafin",
    description,
    images: ["/media/insurer-demo-poster.jpg"],
  },
}

// The three steps the film walks through, in the order they appear on screen.
const steps = [
  { n: "01", title: "Describe the care", text: "The clinic says what it does, for whom, and what should get better." },
  { n: "02", title: "Put a price on it", text: "The clinic names its cost. You see what you pay today, what you would pay for the result, and what you could save." },
  { n: "03", title: "Agree and sign", text: "Both sides sign a letter of intent. The clinic gets paid when the result is confirmed." },
]

// Only the three big ones: the two awards and the BRIDGE grant.
const funders = ["Venture Kick", "Innovation Booster", "BRIDGE"]
const backing = funders.map((n) => backers.find((b) => (b.shortName ?? b.name) === n)).filter((b) => b !== undefined)
// One short line each, plainer than the shared descriptions in lib/traction.ts.
const backingLine: Record<string, string> = {
  "Venture Kick": "Stage 1 winner.",
  "Innovation Booster": "Winner. CHF 20,000, funded by Innosuisse.",
  BRIDGE: "Proof of Concept grant from the Swiss National Science Foundation and Innosuisse.",
}

// One calm column, built to be shared as a link in an outreach email: the invitation
// to the 2027 pilot study, the film, the three steps it shows, who stands behind the
// work, and one ask. Not linked from the main navigation on purpose.
export default function PilotPage() {
  return (
    <div className="page-wrapper min-h-screen flex flex-col">
      <Header minimal />
      <main id="main" className="landing-page flex-grow pt-32 md:pt-40 pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <section aria-labelledby="pilot-title">
            <p className="text-[13px] text-[#766d67]">An invitation for Swiss health insurers</p>
            <h1 id="pilot-title" className="mt-3 font-display text-4xl sm:text-5xl leading-[1.08] text-[#1f1a17]">
              Come shape our 2027 pilot with us. <span className="text-[rgba(31,26,23,.45)]">It is funded. It is open. We want you in it.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#766d67]">
              The idea is simple. A clinic gets paid when its patients get healthier, not for each visit. An independent
              check confirms the result first.
            </p>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#766d67]">
              Swiss innovation grants already pay for the pilot, so you do not need a budget to join. Tell us which patients
              matter most to you, and we will build it around them.
            </p>
          </section>

          <section aria-labelledby="film-title" className="mt-16">
            <h2 id="film-title" className="text-[13px] text-[#766d67]">
              See it in 55 seconds
            </h2>
            <figure className="mt-3">
              <div className="overflow-hidden rounded-[18px] border border-[#e6dfd8] bg-[#1f1a17] shadow-[0_40px_100px_-40px_rgba(47,36,31,0.35)]">
                <video
                  className="block aspect-video w-full"
                  src="/media/insurer-demo.mp4"
                  poster="/media/insurer-demo-poster.jpg"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Sanafin insurer demo: describing a care programme, pricing the outcome, and signing a pilot in Outcome Studio"
                />
              </div>
              <figcaption className="mt-3 text-[13px] leading-relaxed text-[#766d67]">
                Example data. The numbers are early estimates, not an offer.
              </figcaption>
            </figure>

            <ol className="mt-8 border-t border-[#ece7e2]">
              {steps.map((s) => (
                <li key={s.n} className="grid gap-2 border-b border-[#ece7e2] py-5 sm:grid-cols-[3rem_12rem_1fr] sm:gap-6">
                  <span className="font-mono text-[13px] text-[#766d67] tabular-nums">{s.n}</span>
                  <span className="text-[16px] text-[#1f1a17]">{s.title}</span>
                  <p className="text-[15px] leading-relaxed text-[#766d67]">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="backing-title" className="mt-20">
            <h2 id="backing-title" className="font-display text-3xl sm:text-4xl leading-[1.1] text-[#1f1a17]">
              Funded by Swiss innovation programmes.
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#766d67]">
              Sanafin started as a doctorate at ETH Zurich. Three programmes fund our work. None of them owns a share.
            </p>

            <ul className="mt-8 border-t border-[#ece7e2]">
              {backing.map((b) => (
                <li key={b.name} className="grid items-center gap-3 border-b border-[#ece7e2] py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
                  <div className="flex h-14 items-center">
                    <Image src={b.logo} alt={b.name} className={`${b.logoClass ?? "h-8"} w-auto max-w-[11rem] object-contain`} style={{ width: "auto" }} />
                  </div>
                  <div>
                    <p className="text-[15px] text-[#1f1a17]">
                      {b.sourceUrl ? (
                        <a href={b.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:underline hover:decoration-[#d9d1ca] hover:underline-offset-4">
                          {b.name}
                        </a>
                      ) : (
                        b.name
                      )}
                      <span className="text-[#766d67]"> · {b.relationship}</span>
                    </p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-[#766d67]">{backingLine[b.shortName ?? b.name] ?? b.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="ask-title" className="mt-20">
            <h2 id="ask-title" className="font-display text-3xl sm:text-4xl leading-[1.1] text-[#1f1a17]">
              Want in? Let&apos;s talk.
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#766d67]">
              A 25-minute call is enough. Tell us which patients matter to you and what proof you would need. We bring the
              clinic, the numbers and the independent check.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/call"
                data-cta="book_call"
                data-location="pilot"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#d1480f] px-6 py-2.5 text-[15px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(209,72,15,0.55)] transition-colors hover:bg-[#b23d0c]"
              >
                {CTA.buyer}
              </Link>
              <a href={`mailto:${site.contactEmail}`} className="text-[15px] text-[#1f1a17] underline underline-offset-4 decoration-[#1f1a17]/30 hover:decoration-[#1f1a17]">
                or write to {site.contactEmail}
              </a>
            </div>
            <p className="mt-4 text-[13px] text-[#766d67]">We reply within one working day. NDA on request. This is an invitation, not an offer.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
