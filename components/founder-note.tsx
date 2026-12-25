import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { site } from "@/lib/site"
import wasuProfile from "@/components/ui/profiles/wasu_profile.webp"

// A face and the mission right after the pilot ask: the CEO's portrait beside what Sanafin
// is for and what it expects to achieve, by when. Every line repeats a fact already on the
// page; the first milestone is the 2027 pilot. A plain plate; the block pulls up into place.

const milestones = [
  { when: "2027", what: "The first outcome contracts in Swiss metabolic health: an insurer, a clinic, an independent check." },
  { when: "Next", what: "Every chronic condition where a result can be measured and paid for." },
  { when: "Then", what: "Every health system. The same contract, four fields, any currency." },
] as const
export function FounderNote() {
  return (
    <section id="founders" aria-labelledby="founder-note-title" className="relative !py-0">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <Reveal y={56} className="relative overflow-hidden rounded-[32px] bg-[#f5f1ed] p-6 sm:p-8 md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,280px)_1fr] md:gap-14 lg:grid-cols-[minmax(0,320px)_1fr]">
            <div className="relative aspect-[4/5] w-40 overflow-hidden rounded-[24px] bg-[#fbfaf8] sm:w-48 md:w-full">
              <Image
                src={wasuProfile}
                alt={`${site.ceo.name}, ${site.ceo.title} of Sanafin`}
                fill
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 280px, 192px"
                className="object-cover object-top"
              />
            </div>
            <div className="max-w-2xl md:py-6">
              <p className="text-[13px] text-[#6f6660]">Our mission</p>
              <h2 id="founder-note-title" className="mt-3 font-display text-2xl leading-snug text-balance text-[#1f1a17] sm:text-3xl md:text-[2.2rem] md:leading-[1.2]">
                Care paid for the results it brings, in every health system.
              </h2>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#6f6660]">
                Today care is paid only for what is done. We write contracts that add a result both sides agree on,
                checked by an independent party, paid when it is reached.
              </p>
              <ul className="mt-7 max-w-xl divide-y divide-[#e6dfd8] border-y border-[#e6dfd8]">
                {milestones.map((m) => (
                  <li key={m.when} className="grid gap-1 py-3 sm:grid-cols-[72px_1fr] sm:gap-6">
                    <span className="text-[15px] text-[#1f1a17]">{m.when}</span>
                    <span className="text-[15px] leading-snug text-[#6f6660]">{m.what}</span>
                  </li>
                ))}
              </ul>
              <footer className="mt-7 text-[15px] leading-relaxed text-[#6f6660]">
                <span className="block font-medium text-[#1f1a17]">{site.ceo.name}</span>
                {site.ceo.title} · PhD in healthcare financing, ETH Zurich
              </footer>
              <Link
                href="#team"
                className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-[15px] text-[#1f1a17] underline decoration-[#d9d1ca] underline-offset-4 hover:decoration-[#1f1a17]"
              >
                Meet the team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
