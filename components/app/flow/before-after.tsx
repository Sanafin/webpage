import type { Contract } from "@/lib/demo/types"
import { chf, getTemplate } from "@/lib/demo/data"
import { beforeForm, type Mode } from "@/lib/app/modes"
import type { Before } from "@/lib/app/mode-server"

export const programmeName = (c: Contract) => c.name.split(" · ")[0]

// Today's terms on the left (what the visitor typed), the proposed terms on the right
// (the fixture contract). No maths between the two: a split, not a calculation.
export function BeforeAfter({ before, contract: c, mode }: { before: Before; contract: Contract; mode: Mode | null }) {
  const side = mode?.side ?? "pay"
  const t = getTemplate()
  const base = Math.round(c.baseShare * 100)
  const rows: Array<[string, string | undefined, string]> = [
    [beforeForm.paid.replace("?", ""), before.paid, `${chf(c.perPatientChf)} per patient · ${base} % base, ${100 - base} % on results`],
    [beforeForm.forWhat.replace("?", ""), before.forWhat, `${programmeName(c)} · three results over ${t.episodeMonths} months`],
    [beforeForm.toWhom[side].replace("?", ""), before.toWhom, side === "pay" ? c.provider : c.payer],
  ]
  return (
    <section aria-label="Today and proposed" className="mb-8 grid overflow-hidden rounded-[24px] border border-[#ece7e2] bg-white md:grid-cols-2">
      <div className="border-b border-[#ece7e2] p-5 md:border-r md:border-b-0 sm:p-6">
        <p className="text-[12.5px] text-[#766d67]">{beforeForm.stripBefore}</p>
        <dl className="mt-3 space-y-3">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[12px] text-[#766d67]">{k}</dt>
              <dd className={`text-[14px] break-words ${v ? "text-[#1f1a17]" : "text-[#766d67]"}`}>{v || beforeForm.notGiven}</dd>
            </div>
          ))}
          {before.file && (
            <div>
              <dt className="text-[12px] text-[#766d67]">File</dt>
              <dd className="font-mono text-[12.5px] break-all text-[#1f1a17]">{before.file}</dd>
            </div>
          )}
        </dl>
      </div>
      <div className="bg-[#fcfbfa] p-5 sm:p-6">
        <p className="text-[12.5px] text-[#1f1a17]">{beforeForm.stripAfter}</p>
        <dl className="mt-3 space-y-3">
          {rows.map(([k, , after]) => (
            <div key={k}>
              <dt className="text-[12px] text-[#766d67]">{k}</dt>
              <dd className="text-[14px] break-words text-[#1f1a17]">{after}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
