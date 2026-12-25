import Link from "next/link"
import { flowHref, modes, sides, flowCopy, type Mode } from "@/lib/app/modes"
import { RememberMode } from "@/components/app/flow/remember-mode"

// "You pay for care · results in care you already pay for · change"
export function ModeLine({ mode, className = "" }: { mode: Mode; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-1.5 text-[13px] text-[#766d67] ${className}`}>
      <RememberMode mode={mode} />
      <span className="text-[#1f1a17]">{sides[mode.side].you}</span>
      <span aria-hidden="true">·</span>
      <span>{modes[mode.side][mode.goal].short}</span>
      <span aria-hidden="true">·</span>
      <Link
        href={flowHref("/app/new", { side: mode.side, goal: mode.goal })}
        className="inline-flex min-h-11 items-center text-[#1f1a17] underline decoration-[#d9d1ca] underline-offset-4 hover:decoration-[#1f1a17]"
      >
        {flowCopy.change}
      </Link>
    </p>
  )
}
