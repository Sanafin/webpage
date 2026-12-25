"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { DrawPath, EASE } from "@/components/fx"
import { pairs, sideLabel, type PathwayType } from "@/lib/traction"

// The two-sided contract as one picture (Base / Altitude pattern on Mobbin: the parties on the
// sides, the platform in the middle, the flows labelled on the arcs). Outcomes travel from the
// seller to the buyer along the top arc, money from the buyer to the seller along the bottom.
// The two pairs (care reimbursed today, care not yet reimbursed) cycle every few seconds and
// swap the goal on each side, so a skimmer sees all four modes without clicking.

const examples: Record<PathwayType, { buyer: string; seller: string }> = {
  reimbursed: {
    buyer: "Insurers, cantons, public payers",
    seller: "Clinics, hospitals, physician networks",
  },
  new: {
    buyer: "Insurers' innovation teams, employers",
    seller: "Digital health, medtech, pharma",
  },
}

const centre: Record<PathwayType, string> = {
  reimbursed: "Reimbursed today: yes",
  new: "Reimbursed today: not yet",
}

const CYCLE_MS = 5200

// Geometry in a 1000 × 440 box. Nodes are HTML, positioned in the same percentages.
const W = 1000
const H = 400
const L = 250 // right edge of the buyer node
const R = 750 // left edge of the seller node
const MID = 200
const TOP = `M ${L} ${MID} C ${L + 90} 60, ${R - 90} 60, ${R} ${MID}`
const BOTTOM = `M ${L} ${MID} C ${L + 90} 340, ${R - 90} 340, ${R} ${MID}`
// Reversed path for a dot that travels seller → buyer
const TOP_REV = `M ${R} ${MID} C ${R - 90} 60, ${L + 90} 60, ${L} ${MID}`

function Swap({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.p
        key={id}
        className={className}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        {children}
      </motion.p>
    </AnimatePresence>
  )
}

function Node({
  side,
  pair,
  className,
}: {
  side: "buyer" | "seller"
  pair: (typeof pairs)[number]
  className: string
}) {
  return (
    <div className={`rounded-2xl border border-[#e6dfd8] bg-white/95 px-5 py-4 shadow-[0_18px_50px_-30px_rgba(47,36,31,0.4)] backdrop-blur ${className}`}>
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#6f6660]">{sideLabel[side]}</p>
      <Swap id={`${side}-${pair.id}`} className="mt-2 min-h-[2.6em] text-[15px] leading-snug text-[#1f1a17]">
        {side === "buyer" ? pair.buyerGoal : pair.sellerGoal}
      </Swap>
      <p className="mt-2 text-[12px] text-[#6f6660]">{examples[pair.id][side]}</p>
    </div>
  )
}

export function TwoSidesDiagram() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const pair = pairs[index]

  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % pairs.length), CYCLE_MS)
    return () => clearInterval(t)
  }, [reduce, paused])

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* Pair switch: both labels always visible, the active one filled; a thin bar shows the cycle */}
      <div role="tablist" aria-label="Which kind of care" className="mx-auto flex w-full items-center gap-1 rounded-full border border-[#e6dfd8] bg-white p-1 sm:w-fit">
        {pairs.map((p, i) => {
          const active = i === index
          return (
            <button
              key={p.id}
              role="tab"
              aria-selected={active}
              onClick={() => {
                setIndex(i)
                setPaused(true)
              }}
              className={`relative min-h-10 flex-1 rounded-full px-3 text-[13px] leading-tight transition-colors sm:flex-none sm:whitespace-nowrap sm:px-4 sm:text-[14px] ${active ? "text-white" : "text-[#1f1a17]/70 hover:text-[#1f1a17]"}`}
            >
              {active && (
                <motion.span layoutId="two-sides-tab" className="absolute inset-0 rounded-full bg-[#1f1a17]" transition={{ duration: 0.45, ease: EASE }} />
              )}
              <span className="relative">{p.label}</span>
            </button>
          )
        })}
      </div>

      {/* Desktop: the picture */}
      <div className="relative mx-auto mt-8 hidden max-w-5xl md:block" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <DrawPath d={TOP} fill="none" stroke="#14b8a6" strokeWidth="2" strokeDasharray="6 6" delay={0.2} />
          <DrawPath d={BOTTOM} fill="none" stroke="#f15d22" strokeWidth="2" strokeDasharray="6 6" delay={0.4} />
          {!reduce && (
            <>
              {/* Outcome travels seller → buyer */}
              <circle r="6" fill="#14b8a6">
                <animateMotion dur="3.6s" repeatCount="indefinite" path={TOP_REV} />
              </circle>
              {/* Payment travels buyer → seller */}
              <circle r="6" fill="#f15d22">
                <animateMotion dur="3.6s" repeatCount="indefinite" begin="1.8s" path={BOTTOM} />
              </circle>
            </>
          )}
        </svg>

        {/* Arc labels */}
        <div className="absolute left-1/2 -translate-x-1/2" style={{ top: "11%" }}>
          <p className="whitespace-nowrap rounded-full bg-[#14b8a6]/10 px-3 py-1 text-[13px] text-[#0f766e]">
            ← Health outcome · checked independently
          </p>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2" style={{ top: "82%" }}>
          <p className="whitespace-nowrap rounded-full bg-[#f15d22]/10 px-3 py-1 text-[13px] text-[#c4460f]">
            Payment · released when the result is reached →
          </p>
        </div>

        {/* Nodes */}
        <Node side="buyer" pair={pair} className="absolute left-0 top-1/2 w-[25%] -translate-y-1/2" />
        <div className="absolute left-1/2 top-1/2 w-[26%] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-[#1f1a17] px-5 py-4 text-white shadow-[0_24px_60px_-30px_rgba(31,26,23,0.6)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">Outcome contract</p>
          <p className="mt-2 text-[15px] leading-snug">Result · Check · Price</p>
          <Swap id={`centre-${pair.id}`} className="mt-2 font-mono text-[12px] text-[#5eead4]">
            {centre[pair.id]}
          </Swap>
        </div>
        <Node side="seller" pair={pair} className="absolute right-0 top-1/2 w-[25%] -translate-y-1/2" />
      </div>

      {/* Phones: the same picture stacked, with the two flows as a rail on the left */}
      <div className="relative mt-8 md:hidden">
        <div className="absolute bottom-6 left-3 top-6 w-px border-l-2 border-dashed border-[#d9d1ca]" aria-hidden="true" />
        <ol className="space-y-4 pl-10">
          <li>
            <Node side="buyer" pair={pair} className="" />
          </li>
          <li className="flex items-center gap-2 text-[13px] text-[#c4460f]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f15d22]" aria-hidden="true" />
            Payment ↓ when the result is reached
          </li>
          <li className="rounded-2xl bg-[#1f1a17] px-5 py-4 text-white">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">Outcome contract</p>
            <p className="mt-2 text-[15px] leading-snug">Result · Check · Price</p>
            <Swap id={`centre-m-${pair.id}`} className="mt-2 font-mono text-[12px] text-[#5eead4]">
              {centre[pair.id]}
            </Swap>
          </li>
          <li className="flex items-center gap-2 text-[13px] text-[#0f766e]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#14b8a6]" aria-hidden="true" />
            Health outcome ↑ independently checked
          </li>
          <li>
            <Node side="seller" pair={pair} className="" />
          </li>
        </ol>
      </div>
    </div>
  )
}
