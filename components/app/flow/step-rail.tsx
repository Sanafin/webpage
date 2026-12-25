import Link from "next/link"
import { Check } from "lucide-react"
import { flowHref, steps } from "@/lib/app/modes"

// The five steps to a proposal. Current step in ink, done steps with a thin teal
// check (and a link back), later steps muted. Phones get "Step 3 of 5".
export function StepRail({ current, state }: { current: number; state: Record<string, string | undefined> }) {
  return (
    <nav aria-label="Steps to a proposal" className="sticky top-0 z-10 -mx-5 mb-8 border-b border-[#ece7e2] bg-[#fbfaf8]/95 px-5 backdrop-blur-md sm:-mx-8 sm:px-8 md:top-14">
      <p className="flex min-h-11 items-center text-[13px] md:hidden">
        <span className="font-medium text-[#1f1a17]">
          Step {current + 1} of {steps.length}
        </span>
        <span className="ml-1.5 text-[#766d67]">· {steps[current].label}</span>
      </p>
      <ol className="hidden md:flex md:items-stretch">
        {steps.map((s, i) => {
          const done = i < current
          const isCurrent = i === current
          const inner = (
            <>
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] ${
                  done ? "border border-[#14b8a6] text-[#0f766e]" : isCurrent ? "bg-[#1f1a17] text-white" : "border border-[#d9d1ca] text-[#766d67]"
                }`}
                aria-hidden="true"
              >
                {done ? <Check className="h-3 w-3" strokeWidth={1.75} /> : i + 1}
              </span>
              <span className={isCurrent ? "font-medium text-[#1f1a17]" : done ? "text-[#1f1a17]" : "text-[#766d67]"}>{s.label}</span>
            </>
          )
          return (
            <li key={s.label} className={`flex-1 border-b-2 ${isCurrent ? "border-[#1f1a17]" : "border-transparent"}`} aria-current={isCurrent ? "step" : undefined}>
              {done ? (
                <Link href={flowHref(`/app/new${s.slug ? `/${s.slug}` : ""}`, state)} className="flex min-h-12 items-center gap-2.5 text-[13px] hover:underline">
                  {inner}
                </Link>
              ) : (
                <span className="flex min-h-12 items-center gap-2.5 text-[13px]">{inner}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
