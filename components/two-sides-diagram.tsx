"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { DrawPath, EASE } from "@/components/fx"
import { example } from "@/lib/examples"
import { media } from "@/lib/media"
import { pairs, sideLabel, type PathwayType } from "@/lib/traction"

// The two-sided contract as one picture, on the page's one dark technical panel. Buyer on the
// left, seller on the right, the outcome contract between them. A verified outcome travels from
// the seller to the buyer along the top arc, the payment from the buyer to the seller along the
// bottom, each as a glowing capsule carrying its figure. Behind it, the brand film: the teal and
// amber marbles crossing the brass threshold, which is the same metaphor in objects.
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
  reimbursed: "Reimbursed today · yes",
  new: "Reimbursed today · not yet",
}

const CYCLE_MS = 5600

// Geometry in a 1000 × 420 box. Nodes are HTML, positioned in the same percentages.
const W = 1000
const H = 520
const L = 265
const R = 735
const MID = 260
const TOP = `M ${L} ${MID} C ${L + 80} 30, ${R - 80} 30, ${R} ${MID}`
const TOP_REV = `M ${R} ${MID} C ${R - 80} 30, ${L + 80} 30, ${L} ${MID}`
const BOTTOM = `M ${L} ${MID} C ${L + 80} 490, ${R - 80} 490, ${R} ${MID}`

// Sparkline of the example HbA1c trend, 120 × 40
function sparkline(values: readonly number[]) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pts = values.map((v, i) => [(i / (values.length - 1)) * 120, 36 - ((v - min) / (max - min)) * 32])
  return pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ")
}

function Swap({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.p
        key={id}
        className={className}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {children}
      </motion.p>
    </AnimatePresence>
  )
}

const glass = "rounded-2xl border border-white/12 bg-white/[0.07] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur-md"

function BuyerNode({ pair, className = "" }: { pair: (typeof pairs)[number]; className?: string }) {
  return (
    <div className={`${glass} px-5 py-4 ${className}`}>
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">{sideLabel.buyer}</p>
      <Swap id={`buyer-${pair.id}`} className="mt-2 min-h-[2.5em] font-display text-[17px] leading-snug text-white lg:text-[19px]">
        {pair.buyerGoal}
      </Swap>
      <p className="mt-2 text-[12px] text-white/55">{examples[pair.id].buyer}</p>
      <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-3">
        <span className="text-[11px] text-white/50">Budget, with custodian</span>
        <span className="font-mono text-[14px] tabular-nums text-[#ffb08a]">{example.committed}</span>
      </div>
    </div>
  )
}

function SellerNode({ pair, className = "" }: { pair: (typeof pairs)[number]; className?: string }) {
  return (
    <div className={`${glass} px-5 py-4 ${className}`}>
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">{sideLabel.seller}</p>
      <Swap id={`seller-${pair.id}`} className="mt-2 min-h-[2.5em] font-display text-[17px] leading-snug text-white lg:text-[19px]">
        {pair.sellerGoal}
      </Swap>
      <p className="mt-2 text-[12px] text-white/55">{examples[pair.id].seller}</p>
      <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/10 pt-3">
        <div>
          <p className="text-[11px] text-white/50">HbA1c, 6 months</p>
          <p className="font-mono text-[14px] tabular-nums text-[#5eead4]">{example.delta}</p>
        </div>
        <svg viewBox="0 0 120 40" className="h-8 w-24 overflow-visible" aria-hidden="true">
          <DrawPath d={sparkline(example.trend)} fill="none" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" delay={0.6} />
        </svg>
      </div>
    </div>
  )
}

function Contract({ pair, className = "" }: { pair: (typeof pairs)[number]; className?: string }) {
  const rows = [
    ["Result", example.threshold.value],
    ["Check", "Independent"],
    ["Price", example.committed],
  ]
  return (
    <div className={`rounded-2xl bg-[#fbfaf8] px-5 py-4 text-[#1f1a17] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)] ${className}`}>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6f6660]">Outcome contract</p>
      <Swap id={`centre-${pair.id}`} className="mt-1 whitespace-nowrap font-mono text-[12px] text-[#0f766e]">
        {centre[pair.id]}
      </Swap>
      <dl className="mt-3 divide-y divide-[#ece7e2] border-y border-[#ece7e2]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between py-1.5">
            <dt className="text-[12px] text-[#6f6660]">{k}</dt>
            <dd className="font-mono text-[12px] tabular-nums text-[#1f1a17]">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex items-center justify-center gap-2 text-[12px] text-[#0f766e]">
        {[0, 1].map((i) => (
          <svg key={i} viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
            <circle cx="8" cy="8" r="7.5" fill="#14b8a6" />
            <DrawPath d="M4.5 8.5l2.5 2.5 4.5-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" delay={1 + i * 0.3} duration={0.5} />
          </svg>
        ))}
        Signed by both sides
      </div>
    </div>
  )
}

// A capsule that rides along a path: the figure that the flow carries
function Capsule({ path, begin, color, text, width }: { path: string; begin: string; color: string; text: string; width: number }) {
  return (
    <g filter="url(#glow)">
      <animateMotion dur="4.2s" repeatCount="indefinite" begin={begin} path={path} />
      <rect x={-width / 2} y="-15" width={width} height="30" rx="15" fill={color} />
      <text x="0" y="5" textAnchor="middle" fontSize="13" fontFamily="var(--font-mono, monospace)" fill="#1f1a17" fontWeight="500">
        {text}
      </text>
    </g>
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
    <div className="relative overflow-hidden rounded-[32px] bg-[#1f1a17] text-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* The brand film behind the picture: two marbles and a brass threshold on linen */}
      {reduce ? (
        <img src={media.filmPoster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
      ) : (
        <video className="absolute inset-0 h-full w-full object-cover opacity-50" src={media.film} poster={media.filmPoster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,26,23,0.92)_0%,rgba(31,26,23,0.78)_45%,rgba(31,26,23,0.94)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:20px_20px]" aria-hidden="true" />
      <div className="pointer-events-none absolute left-[18%] top-[15%] h-[55%] w-[30%] rounded-full bg-[#14b8a6]/20 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-[18%] top-[35%] h-[55%] w-[30%] rounded-full bg-[#f15d22]/25 blur-[110px]" aria-hidden="true" />

      <div className="relative px-4 py-8 sm:px-8 sm:py-10 md:px-12">
        {/* Pair switch: both labels always visible, the active one filled */}
        <div role="tablist" aria-label="Which kind of care" className="mx-auto flex w-full items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1 backdrop-blur sm:w-fit">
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
                className={`relative min-h-10 flex-1 rounded-full px-3 text-[13px] leading-tight transition-colors sm:flex-none sm:whitespace-nowrap sm:px-5 sm:text-[14px] ${active ? "text-[#1f1a17]" : "text-white/65 hover:text-white"}`}
              >
                {active && <motion.span layoutId="two-sides-tab" className="absolute inset-0 rounded-full bg-[#fbfaf8]" transition={{ duration: 0.45, ease: EASE }} />}
                <span className="relative">{p.label}</span>
              </button>
            )
          })}
        </div>

        {/* Desktop: the picture */}
        <div className="relative mx-auto mt-10 hidden max-w-5xl md:block" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="arc-teal" x1="0" x2="1">
                <stop offset="0" stopColor="#14b8a6" stopOpacity="0.2" />
                <stop offset="0.5" stopColor="#5eead4" />
                <stop offset="1" stopColor="#14b8a6" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="arc-orange" x1="0" x2="1">
                <stop offset="0" stopColor="#f15d22" stopOpacity="0.2" />
                <stop offset="0.5" stopColor="#ffb08a" />
                <stop offset="1" stopColor="#f15d22" stopOpacity="0.2" />
              </linearGradient>
              <filter id="glow" x="-40%" y="-100%" width="180%" height="300%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* Soft halo under each arc, then the arc itself drawing in */}
            <path d={TOP} fill="none" stroke="#14b8a6" strokeOpacity="0.25" strokeWidth="14" filter="url(#glow)" />
            <path d={BOTTOM} fill="none" stroke="#f15d22" strokeOpacity="0.25" strokeWidth="14" filter="url(#glow)" />
            <DrawPath d={TOP} fill="none" stroke="url(#arc-teal)" strokeWidth="3" strokeLinecap="round" delay={0.2} />
            <DrawPath d={BOTTOM} fill="none" stroke="url(#arc-orange)" strokeWidth="3" strokeLinecap="round" delay={0.4} />
            {!reduce && (
              <>
                <Capsule path={TOP_REV} begin="0s" color="#5eead4" text={`${example.delta} · verified`} width={168} />
                <Capsule path={BOTTOM} begin="2.1s" color="#ffb08a" text={`${example.milestones[0].amount} · released`} width={190} />
              </>
            )}
          </svg>

          {/* Flow labels */}
          <p className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px] text-[#5eead4]" style={{ top: "-1%" }}>
            ← Health outcome, checked by an independent party
          </p>
          <p className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px] text-[#ffb08a]" style={{ top: "95%" }}>
            Payment, released when the result is reached →
          </p>

          {/* Nodes */}
          <BuyerNode pair={pair} className="absolute left-0 top-1/2 w-[26%] -translate-y-1/2" />
          <Contract pair={pair} className="absolute left-1/2 top-1/2 w-[27%] -translate-x-1/2 -translate-y-1/2" />
          <SellerNode pair={pair} className="absolute right-0 top-1/2 w-[26%] -translate-y-1/2" />
        </div>

        {/* Phones: the same picture stacked, with the two flows as a rail on the left */}
        <div className="relative mt-8 md:hidden">
          <div className="absolute bottom-8 left-[5px] top-8 w-px bg-gradient-to-b from-[#ffb08a] via-white/20 to-[#5eead4]" aria-hidden="true" />
          <ol className="space-y-4 pl-7">
            <li>
              <BuyerNode pair={pair} />
            </li>
            <li className="flex items-center gap-2 text-[13px] text-[#ffb08a]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f15d22] shadow-[0_0_14px_#f15d22]" aria-hidden="true" />
              Payment ↓ when the result is reached
            </li>
            <li>
              <Contract pair={pair} />
            </li>
            <li className="flex items-center gap-2 text-[13px] text-[#5eead4]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#14b8a6] shadow-[0_0_14px_#14b8a6]" aria-hidden="true" />
              Health outcome ↑ independently checked
            </li>
            <li>
              <SellerNode pair={pair} />
            </li>
          </ol>
        </div>

        <p className="mt-6 text-center text-[12px] text-white/45">Example figures from a synthetic pilot, not an offer.</p>
      </div>
    </div>
  )
}
