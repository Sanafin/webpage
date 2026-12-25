import type { Track } from "@/lib/app/modes"
import { Reveal } from "@/components/reveal"
import { StepRail } from "@/components/app/flow/step-rail"
import { ModeLine } from "@/components/app/flow/mode-line"

// One screen of the proposal flow: step rail, the editable side-and-goal line, the
// question as the page heading, then the screen's content.
export function FlowFrame({
  step,
  state,
  track,
  title,
  lead,
  children,
}: {
  step: number
  state: Record<string, string | undefined>
  track: Track | null
  title: string
  lead?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <StepRail current={step} state={state} />
      {track && <ModeLine track={track} className="-mt-3 mb-2" />}
      <Reveal as="section" y={12}>
        <h1 className="font-display text-[28px] leading-tight tracking-tight sm:text-[34px]">{title}</h1>
        {lead && <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#6f6660]">{lead}</p>}
      </Reveal>
      <div className="mt-8">{children}</div>
    </div>
  )
}

export function FlowNav({ back, next }: { back?: React.ReactNode; next: React.ReactNode }) {
  return <div className="mt-10 flex flex-col-reverse gap-3 border-t border-[#ece7e2] pt-6 sm:flex-row sm:items-center sm:justify-between">{back ?? <span />}{next}</div>
}

export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[#f15d22] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#d94f18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1a17]"
export const btnInk =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[#1f1a17] px-6 text-[14px] font-medium text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f15d22]"
export const btnQuiet = "inline-flex min-h-11 items-center justify-center rounded-full px-4 text-[14px] text-[#766d67] hover:text-[#1f1a17]"
