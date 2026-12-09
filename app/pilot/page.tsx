import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { AwardBadge } from "@/components/award-badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTA, site } from "@/lib/site"
import { backers } from "@/lib/traction"

const description =
  "Sanafin is preparing a 2027 pilot study where a clinic is paid for a health result, not for visits. Our grants fund the study. We invite Swiss health insurers to help shape it. 55-second film inside."

export const metadata: Metadata = {
  title: "Help shape our 2027 pilot study",
  description,
  alternates: { canonical: "/pilot" },
  openGraph: {
    title: "Help shape our 2027 pilot study | Sanafin",
    description,
    url: "/pilot",
    images: [{ url: "/media/insurer-demo-poster.jpg", width: 1920, height: 1080, alt: "Title card of the Sanafin insurer demo: a teal and an amber marble on a brass rod, on cream linen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Help shape our 2027 pilot study | Sanafin",
    description,
    images: ["/media/insurer-demo-poster.jpg"],
  },
}

// The three steps the film walks through, in the order they appear on screen.
const steps = [
  { n: "01", title: "Describe the programme", text: "The clinic says what it does, for whom, and what result it will measure. Sanafin turns that into a result you can check." },
  { n: "02", title: "Price the outcome", text: "The clinic adds its real cost. You see what you pay today, what you would pay for the result, and what you save over the years." },
  { n: "03", title: "Agree and sign", text: "Both sides sign a non-binding letter of intent for a paid pilot. The clinic is paid only when the result is checked." },
]

// Every programme behind the work, awards first, the Student Project House last.
const awards = backers.filter((b) => b.relationship === "Award")
const programmes = backers.filter((b) => b.relationship !== "Award")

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
            <p className="text-[13px] text-[#766d67]">For Swiss health insurers · 2027 pilot study</p>
            <h1 id="pilot-title" className="mt-3 font-display text-4xl sm:text-5xl leading-[1.08] text-[#1f1a17]">
              Help shape our 2027 pilot study. <span className="text-[rgba(31,26,23,.45)]">Our grants fund it. You bring the questions.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#766d67]">
              In the study, a clinic is paid for a health result, not for visits. The result is checked by an independent
              evaluation before any money moves. We are now choosing which patient group, which result and which checks to
              test, and we want insurers at the table from the start.
            </p>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#766d67]">
              Swiss innovation grants pay for the study, so joining does not mean committing a budget. It means telling us
              what you would need to see before you would pay this way.
            </p>
          </section>

          <section aria-labelledby="film-title" className="mt-16">
            <h2 id="film-title" className="text-[13px] text-[#766d67]">
              How it works, in 55 seconds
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
                Prototype with example data. The figures come from Sanafin&apos;s early health-economic model and are
                estimates for discussion, not a quote.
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
              Who stands behind the work.
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#766d67]">
              Sanafin grew out of a doctorate at ETH Zurich on paying for prevention. The work is funded and supported by Swiss
              innovation programmes. None of them holds a share in the company.
            </p>

            <div className="mt-8 flex items-center gap-5">
              <AwardBadge award="ventureKick" zoom={0.8} />
              <AwardBadge award="innovationBooster" zoom={0.8} />
            </div>

            <ul className="mt-8 border-t border-[#ece7e2]">
              {[...awards, ...programmes].map((b) => (
                <li key={b.name} className="grid items-center gap-3 border-b border-[#ece7e2] py-4 sm:grid-cols-[10rem_1fr] sm:gap-8">
                  <div className="flex h-12 items-center">
                    <Image src={b.logo} alt={b.name} className={`${b.logoClass ?? "h-8"} w-auto max-w-[9.5rem] object-contain`} style={{ width: "auto" }} />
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
                    <p className="mt-0.5 text-[13px] leading-relaxed text-[#766d67]">{b.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="ask-title" className="mt-20">
            <h2 id="ask-title" className="font-display text-3xl sm:text-4xl leading-[1.1] text-[#1f1a17]">
              Tell us what you would need to join.
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#766d67]">
              A 25-minute call with a founder is enough to start. You say which patient group matters to you and what proof
              you would want. We bring the clinic, the model and the evaluation.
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
            <p className="mt-4 text-[13px] text-[#766d67]">Reply within one working day. NDA on request. Nothing on this page is a promise or a quote.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
