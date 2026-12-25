import type { Scores } from "@/lib/demo/types"
import { verdictLabel } from "@/lib/demo/data"
import { engineTerms } from "@/lib/app/modes"

const pillars: Array<{ key: keyof Omit<Scores, "composite" | "verdict">; label: string; sub: string }> = [
  { key: "wirksamkeit", label: engineTerms.wirksamkeit.plain, sub: engineTerms.wirksamkeit.tech },
  { key: "zweckmaessigkeit", label: engineTerms.zweckmaessigkeit.plain, sub: engineTerms.zweckmaessigkeit.tech },
  { key: "wirtschaftlichkeit", label: engineTerms.wirtschaftlichkeit.plain, sub: engineTerms.wirtschaftlichkeit.tech },
]

// The three WZW pillars and the composite against the release cut-off.
export function Pillars({ scores, cutoff }: { scores: Scores; cutoff: number }) {
  const meets = scores.composite >= cutoff
  return (
    <div>
      <ul className="space-y-3">
        {pillars.map((p) => (
          <li key={p.key}>
            <div className="flex items-baseline justify-between text-[13px]">
              <span className="text-[#1f1a17]">
                {p.label}
                <span className="block font-mono text-[11px] text-[#766d67]">{p.sub}</span>
              </span>
              <span className="font-mono tabular-nums text-[#1f1a17]">{scores[p.key]} / 100</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#f5f1ed]">
              <span className="block h-full rounded-full bg-[#1f1a17]" style={{ width: `${scores[p.key]}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#ece7e2] pt-4">
        <div>
          <p className={`text-[22px] leading-none tracking-tight ${meets ? "text-[#0f766e]" : "text-[#1f1a17]"}`}>
            {engineTerms.composite.plain} <span className="font-mono tabular-nums">{scores.composite}</span> of 100
          </p>
          <p className="mt-1.5 font-mono text-[11.5px] text-[#766d67]">
            {engineTerms.composite.tech} · cut-off {cutoff}
          </p>
        </div>
        <p className={`font-mono text-[13px] ${meets ? "text-[#0f766e]" : "text-[#766d67]"}`}>{verdictLabel(scores.verdict)}</p>
      </div>
    </div>
  )
}
