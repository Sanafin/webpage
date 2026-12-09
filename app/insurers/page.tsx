import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTA, site } from "@/lib/site"

const description =
  "A 55-second look at how a Swiss health insurer and a clinic agree on a health result, put a price on it, and pay only when it is checked. Example data, not a customer."

export const metadata: Metadata = {
  title: "How an insurer pays for results, in 55 seconds",
  description,
  alternates: { canonical: "/insurers" },
  openGraph: {
    title: "Pay for health outcomes, not for visits | Sanafin",
    description,
    url: "/insurers",
    images: [{ url: "/media/insurer-demo-poster.jpg", width: 1920, height: 1080, alt: "Title card of the Sanafin insurer demo: a teal and an amber marble on a brass rod, on cream linen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pay for health outcomes, not for visits | Sanafin",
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

// One calm column, built to be shared as a link in an outreach email: title, the film,
// the three steps it shows, and one ask. Not linked from the main navigation on purpose.
export default function InsurersPage() {
  return (
    <div className="page-wrapper min-h-screen flex flex-col">
      <Header minimal />
      <main id="main" className="landing-page flex-grow pt-32 md:pt-40 pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <section aria-labelledby="insurers-title">
            <p className="text-[13px] text-[#766d67]">For Swiss health insurers</p>
            <h1 id="insurers-title" className="mt-3 font-display text-4xl sm:text-5xl leading-[1.08] text-[#1f1a17]">
              How an insurer pays for results, <span className="text-[rgba(31,26,23,.45)]">in 55 seconds.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#766d67]">
              A clinic and an insurer agree on a health result, put a price on it, and pay only when it is checked. Example
              data, not a customer.
            </p>
          </section>

          <figure className="mt-10">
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
              Prototype with example data. The figures come from Sanafin&apos;s early health-economic model and are estimates
              for discussion, not a quote.
            </figcaption>
          </figure>

          <section aria-labelledby="steps-title" className="mt-20">
            <h2 id="steps-title" className="text-[13px] text-[#766d67]">
              What the film shows
            </h2>
            <ol className="mt-3 border-t border-[#ece7e2]">
              {steps.map((s) => (
                <li key={s.n} className="grid gap-2 border-b border-[#ece7e2] py-5 sm:grid-cols-[3rem_12rem_1fr] sm:gap-6">
                  <span className="font-mono text-[13px] text-[#766d67] tabular-nums">{s.n}</span>
                  <span className="text-[16px] text-[#1f1a17]">{s.title}</span>
                  <p className="text-[15px] leading-relaxed text-[#766d67]">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="ask-title" className="mt-20">
            <h2 id="ask-title" className="font-display text-3xl sm:text-4xl leading-[1.1] text-[#1f1a17]">
              We are shaping a 2027 pilot with Swiss insurers. <span className="text-[rgba(31,26,23,.45)]">Tell us what you would need to join.</span>
            </h2>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/call"
                data-cta="book_call"
                data-location="insurers"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#d1480f] px-6 py-2.5 text-[15px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(209,72,15,0.55)] transition-colors hover:bg-[#b23d0c]"
              >
                {CTA.buyer}
              </Link>
              <a href={`mailto:${site.contactEmail}`} className="text-[15px] text-[#1f1a17] underline underline-offset-4 decoration-[#1f1a17]/30 hover:decoration-[#1f1a17]">
                or write to {site.contactEmail}
              </a>
            </div>
            <p className="mt-4 text-[13px] text-[#766d67]">25 minutes with a founder. Reply within one working day. NDA on request.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
