import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { requireSession } from "@/lib/app-auth"
import { beforeForm, flowCopy, flowHref, parseStart, starts, stepHeadings, type Start } from "@/lib/app/modes"
import { carry, one, readBefore, readMode, type SP } from "@/lib/app/mode-server"
import { chf, getContract, getTemplate } from "@/lib/demo/data"
import { FlowFrame, FlowNav, btnInk, btnQuiet } from "@/components/app/flow/flow-frame"
import { FileDrop } from "@/components/app/flow/file-drop"
import { programmeName } from "@/components/app/flow/before-after"

export const metadata: Metadata = { title: "Starting point" }

const field =
  "form-field mt-1.5 block min-h-11 w-full rounded-xl border border-[#e6dfd8] bg-white px-3.5 text-[15px] text-[#1f1a17] placeholder:text-[#9a908a] focus:border-[#1f1a17] focus:outline-none"

export default async function StartPage({ searchParams }: { searchParams: Promise<SP> }) {
  await requireSession()
  const sp = await searchParams
  const mode = await readMode(sp)
  if (!mode) redirect("/app/new")
  const start = parseStart(one(sp, "start"))
  const before = readBefore(sp)
  const state = carry(mode, before)
  const c = getContract("demo-t2d-high-fhir")!
  const t = getTemplate()

  return (
    <FlowFrame step={1} state={{ ...state, start }} mode={mode} title={stepHeadings.start}>
      <div className="grid gap-2 rounded-[24px] border border-[#ece7e2] p-2 sm:grid-cols-3 sm:gap-3 sm:p-3">
        {(Object.keys(starts) as Start[]).map((s) => {
          const selected = s === start
          return (
            <Link
              key={s}
              href={`${flowHref("/app/new/start", { side: mode.side, goal: mode.goal, start: s })}${s === "blank" ? "" : "#today"}`}
              aria-current={selected ? "true" : undefined}
              className={`flex min-h-[120px] flex-col justify-between gap-4 rounded-[18px] p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1a17] ${
                selected ? "bg-white ring-1 ring-[#1f1a17]" : "bg-[#f5f1ed] hover:bg-white"
              }`}
            >
              <span className="text-[18px] leading-snug tracking-tight text-[#1f1a17]">{starts[s].tile}</span>
              <span className="text-[13.5px] leading-snug text-[#6f6660]">{starts[s].line}</span>
            </Link>
          )
        })}
      </div>

      {start === "blank" ? (
        <>
          <section aria-label="The example we start from" className="mt-8">
            <p className="text-[13px] text-[#766d67]">We start from this example.</p>
            <dl className="mt-3 divide-y divide-[#ece7e2] border-y border-[#ece7e2] text-[14px]">
              {[
                ["Programme", programmeName(c)],
                ["Patients", `${c.cohortSize}`],
                ["Length", `${t.episodeMonths} months`],
                ["Committed", chf(c.committedChf)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[#6f6660]">{k}</dt>
                  <dd className="font-mono tabular-nums text-[#1f1a17]">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[12px] text-[#766d67]">{flowCopy.exampleCaption}</p>
          </section>
          <FlowNav
            back={<Link href={flowHref("/app/new", { side: mode.side, goal: mode.goal })} className={btnQuiet}>{flowCopy.back}</Link>}
            next={<Link href={flowHref("/app/new/result", { side: mode.side, goal: mode.goal })} className={btnInk}>{flowCopy.next}</Link>}
          />
        </>
      ) : (
        <form id="today" action="/app/new/result" method="get" className="mt-8 scroll-mt-32">
          <input type="hidden" name="side" value={mode.side} />
          <input type="hidden" name="goal" value={mode.goal} />
          <input type="hidden" name="start" value={start} />
          <h2 className="text-[17px] font-medium">{beforeForm.heading}</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <div className="space-y-5">
              <label className="block text-[14px] text-[#1f1a17]">
                {beforeForm.paid}
                <input name="b_paid" defaultValue={before?.paid} placeholder={beforeForm.paidHint} maxLength={120} className={field} />
              </label>
              <label className="block text-[14px] text-[#1f1a17]">
                {beforeForm.forWhat}
                <input name="b_for" defaultValue={before?.forWhat} placeholder={beforeForm.forWhatHint} maxLength={120} className={field} />
              </label>
              <label className="block text-[14px] text-[#1f1a17]">
                {beforeForm.toWhom[mode.side]}
                <input name="b_to" defaultValue={before?.toWhom} placeholder={beforeForm.toWhomHint[mode.side]} maxLength={120} className={field} />
              </label>
            </div>
            <div className="md:pt-6">
              <FileDrop label={beforeForm.file} hint={beforeForm.fileHint} chosenLabel={beforeForm.fileChosen} initial={before?.file} />
            </div>
          </div>
          <FlowNav
            back={<Link href={flowHref("/app/new", { side: mode.side, goal: mode.goal })} className={btnQuiet}>{flowCopy.back}</Link>}
            next={<button type="submit" className={btnInk}>{beforeForm.submit}</button>}
          />
        </form>
      )}
    </FlowFrame>
  )
}
