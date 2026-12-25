import Link from "next/link"
import { flowHref, tracks, flowCopy, type Track } from "@/lib/app/modes"
import { RememberTrack } from "@/components/app/flow/remember-mode"

// "Care that is already reimbursed · change"
export function ModeLine({ track, className = "" }: { track: Track; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-1.5 text-[13px] text-[#766d67] ${className}`}>
      <RememberTrack track={track} />
      <span className="text-[#1f1a17]">{tracks[track].short}</span>
      <span aria-hidden="true">·</span>
      <Link
        href={flowHref("/app/new", { track })}
        className="inline-flex min-h-11 items-center text-[#1f1a17] underline decoration-[#d9d1ca] underline-offset-4 hover:decoration-[#1f1a17]"
      >
        {flowCopy.change}
      </Link>
    </p>
  )
}
