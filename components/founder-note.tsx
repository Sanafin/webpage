import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { site } from "@/lib/site"
import wasuCutout from "@/components/ui/profiles/wasu_cutout.webp"

// The mission band: a face and one line, the way Headspace and sweetgreen set a mission
// (big type on a warm plate, the person cut out against a bold shape). Few words: the
// milestones are three short rows. Every line repeats a fact already on the page.

const milestones = [
  { when: "2027", what: "Swiss metabolic health. One insurer, one clinic, one check." },
  { when: "Next", what: "Every chronic condition with a result that can be measured." },
  { when: "Then", what: "Every health system. Same contract, any currency." },
] as const

export function FounderNote() {
  return (
    <section id="founders" aria-labelledby="founder-note-title" className="relative !py-0">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <Reveal y={56} className="relative overflow-hidden rounded-[32px] bg-[#efe3d6]">
          <div className="grid md:grid-cols-[1.15fr_1fr]">
            <div className="relative z-10 p-7 sm:p-10 md:p-14 lg:p-16">
              <p className="text-[13px] text-[#6f6660]">Our mission</p>
              <h2
                id="founder-note-title"
                className="mt-4 font-display text-[2.1rem] leading-[1.08] text-[#1f1a17] sm:text-5xl md:text-[3.4rem] lg:text-[3.8rem]"
              >
                Care paid for the <em className="font-serif italic font-normal">results</em> it brings.
              </h2>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-[#6f6660] sm:text-lg">
                In every health system. Starting in Switzerland.
              </p>
              <ul className="mt-8 max-w-md divide-y divide-[#dfd0c0] border-y border-[#dfd0c0]">
                {milestones.map((m) => (
                  <li key={m.when} className="grid grid-cols-[56px_1fr] gap-4 py-3">
                    <span className="text-[15px] text-[#1f1a17]">{m.when}</span>
                    <span className="text-[15px] leading-snug text-[#6f6660]">{m.what}</span>
                  </li>
                ))}
              </ul>
              <footer className="mt-8 text-[15px] leading-relaxed text-[#6f6660]">
                <span className="block font-medium text-[#1f1a17]">{site.ceo.name}</span>
                {site.ceo.title} · PhD in sustainable finance in healthcare, ETH Zurich
              </footer>
              <Link
                href="#team"
                className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-[15px] text-[#1f1a17] underline decoration-[#cdbba7] underline-offset-4 hover:decoration-[#1f1a17]"
              >
                Meet the team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* The portrait rises out of a brass disc and is cut by the band's bottom edge. */}
            <div className="relative order-first h-[300px] overflow-hidden [clip-path:inset(0)] sm:h-[360px] md:order-none md:h-auto md:min-h-[560px] md:overflow-visible md:[clip-path:none]">
              <div
                aria-hidden="true"
                className="absolute left-1/2 bottom-[-35%] aspect-square w-[110%] -translate-x-1/2 rounded-full bg-[#e0a85a] md:left-auto md:right-[6%] md:bottom-[-14%] md:w-[88%] md:max-w-[520px] md:translate-x-0"
              />
              <Image
                src={wasuCutout}
                alt={`${site.ceo.name}, ${site.ceo.title} of Sanafin`}
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 40vw, 80vw"
                className="absolute bottom-0 left-1/2 h-[96%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom md:left-auto md:right-[2%] md:h-[92%] md:translate-x-0"
                priority={false}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
