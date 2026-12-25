// The two-sided contracting flow: two sides, two goals, four modes, one process.
// Every word a visitor reads in the flow lives here, so the copy can be reviewed as
// one table. Figures are never written here: screens take them from the fixtures
// (lib/demo/fixtures.json) through lib/demo/data.ts. Client-safe; no server imports.

export type Side = "pay" | "deliver"
export type Goal = "reimbursed" | "new"
export type Start = "blank" | "ffs" | "outcome"
export type Mode = { side: Side; goal: Goal }

// ------------------------------------------------------------------ Screen 0
export const sides: Record<Side, { tile: string; who: string; you: string }> = {
  pay: {
    tile: "I pay for care",
    who: "Health insurers, cantons, employers, pension and accident funds.",
    you: "You pay for care",
  },
  deliver: {
    tile: "I deliver care",
    who: "Clinics, hospitals, care programmes, digital health, medtech and pharma.",
    you: "You deliver care",
  },
}

export type ModeCopy = {
  /** Screen 0 tile, bold line */
  tile: string
  /** Screen 0 tile, one line under it */
  tileLine: string
  /** The short goal in the mode line: "You pay for care · {short} · change" */
  short: string
  /** Screen 2 heading */
  resultHeading: string
  /** Screen 2 lead, one sentence */
  resultLead: string
  /** Screen 3 lead: buyers hear what comes back, sellers what is released */
  moneyLead: string
  /** Screen 3: the sentence above the funds bars */
  moneyFirst: string
  /** Screen 4 value card title */
  valueTitle: string
  /** Screen 4 value card, one line under the figure */
  valueLine: string
  /** One line naming the other side's gain. Both sides win. */
  otherSide: string
  /** Who the proposal goes to, in plain words */
  otherParty: string
}

export const modes: Record<Side, Record<Goal, ModeCopy>> = {
  pay: {
    reimbursed: {
      tile: "Pay for results in care you already pay for.",
      tileLine: "Save over time through better care. Pay less for care that does not perform.",
      short: "results in care you already pay for",
      resultHeading: "What you pay for",
      resultLead: "Part of each payment follows these results.",
      moneyLead: "Results not met? Money comes back to you.",
      moneyFirst: "What comes back to you, and what is released.",
      valueTitle: "Returned to you if results are not met",
      valueLine: "The outcome-linked share that was not earned.",
      otherSide: "Your care provider earns more for better results.",
      otherParty: "care provider",
    },
    new: {
      tile: "Try something new without carrying the risk.",
      tileLine: "Pay for a new product or programme only when it works.",
      short: "something new, without the risk",
      resultHeading: "What you pay for",
      resultLead: "You pay when these results are met.",
      moneyLead: "If it does not work, your money comes back.",
      moneyFirst: "What comes back to you, and what is released.",
      valueTitle: "You pay only when it works",
      valueLine: "Released when it works. Returned when it does not.",
      otherSide: "The maker gets a fair way into the system.",
      otherParty: "maker",
    },
  },
  deliver: {
    reimbursed: {
      tile: "Get rewarded for the outcomes you deliver.",
      tileLine: "Fee-for-service does not pay for results. This contract does.",
      short: "rewarded for the outcomes you deliver",
      resultHeading: "What you commit to deliver",
      resultLead: "Meet these results and the outcome-linked share is yours.",
      moneyLead: "Results met? The money is released to you.",
      moneyFirst: "What is released to you, and what goes back.",
      valueTitle: "Released to you on verified results",
      valueLine: "Your base payment plus the outcome-linked share earned.",
      otherSide: "The insurer pays for results it can check.",
      otherParty: "insurer",
    },
    new: {
      tile: "Get market access for a new product or service.",
      tileLine: "Enter the system through a contract that pays when your product works.",
      short: "market access for a new product",
      resultHeading: "What you commit to deliver",
      resultLead: "Show these results and your product gets paid.",
      moneyLead: "Results met? The money is released to you.",
      moneyFirst: "What is released to you, and what goes back.",
      valueTitle: "Your product paid for on results, inside the system",
      valueLine: "Paid through a contract, not a one-off trial.",
      otherSide: "The insurer tries it without carrying the risk.",
      otherParty: "insurer",
    },
  },
}

// ------------------------------------------------------------------ Screen 1
export const starts: Record<Start, { tile: string; line: string }> = {
  blank: { tile: "A blank contract", line: "We fill in an example to start." },
  ffs: { tile: "An existing fee-for-service contract", line: "Turn today's contract into an outcome contract." },
  outcome: { tile: "An existing outcome contract", line: "Improve the return of a contract you have." },
}

export const beforeForm = {
  heading: "Tell us about today's contract",
  paid: "What is paid today?",
  paidHint: "For example CHF 1,500 per patient",
  forWhat: "For what?",
  forWhatHint: "For example six coaching sessions",
  toWhom: { pay: "To whom?", deliver: "By whom?" } as Record<Side, string>,
  toWhomHint: { pay: "For example a clinic network", deliver: "For example a health insurer" } as Record<Side, string>,
  file: "Add the contract file",
  fileHint: "PDF or Word. It stays on your device.",
  fileChosen: "Added",
  submit: "Continue",
  stripBefore: "Today",
  stripAfter: "Proposed",
  notGiven: "Not given",
}

// ------------------------------------------------------------------ Steps
export const steps = [
  { slug: "", label: "Who and why" },
  { slug: "start", label: "Starting point" },
  { slug: "result", label: "The result" },
  { slug: "money", label: "The money" },
  { slug: "review", label: "Review" },
] as const

export const stepHeadings = {
  who: "Who are you?",
  why: "What are you here for?",
  start: "Start from?",
  money: "Set the money",
  review: "Review and propose",
}

// Plain words first; the rule's metric goes in mono underneath (built from the fixture).
export const ruleWords: Record<string, string> = {
  hba1c_reduction: "Blood sugar drops by at least half a point",
  cgm_time_in_range: "Blood sugar stays in range most of the day",
  weight_loss: "Weight drops by at least 5 %",
}

export const flowCopy = {
  independentCheck: "An independent check confirms every result.",
  allRules: "A patient counts when all three are met.",
  riskSplit: "Shared · set by Sanafin's model",
  formOfPayment: "How the money moves is set on the platform.",
  send: "Send proposal to the other side",
  back: "Back",
  next: "Continue",
  change: "change",
  exampleCaption: "Example data from a verification run on synthetic patients.",
  proposalBanner: "Example proposal. The other side would see this same page.",
}

// ------------------------------------------------------------------ Plain labels for engine terms
// Shown on the contract detail page: plain words in ink, the technical term in mono under it.
export const engineTerms = {
  composite: { plain: "Score", tech: "WZW composite" },
  cutoff: { plain: "Score needed", tech: "WZW composite cut-off" },
  wzw: { plain: "How the results scored", tech: "WZW evaluation" },
  wirksamkeit: { plain: "Does it work", tech: "Wirksamkeit" },
  zweckmaessigkeit: { plain: "Is it the right care", tech: "Zweckmässigkeit" },
  wirtschaftlichkeit: { plain: "Is it worth the cost", tech: "Wirtschaftlichkeit" },
  economics: { plain: "Value for money", tech: "health economics" },
  icer: { plain: "Cost per healthy year gained", tech: "ICER · CHF / QALY" },
  qaly: { plain: "Healthy time gained per patient", tech: "QALY gain" },
}

// ------------------------------------------------------------------ Helpers
export function parseMode(sp: { side?: unknown; goal?: unknown }): Mode | null {
  const side = sp.side === "pay" || sp.side === "deliver" ? sp.side : null
  const goal = sp.goal === "reimbursed" || sp.goal === "new" ? sp.goal : null
  return side && goal ? { side, goal } : null
}

export function parseSide(v: unknown): Side | null {
  return v === "pay" || v === "deliver" ? v : null
}

export function parseStart(v: unknown): Start {
  return v === "ffs" || v === "outcome" ? v : "blank"
}

export const MODE_COOKIE = "sf_mode"
export const modeCookieValue = (m: Mode) => `${m.side}.${m.goal}`
export function parseModeCookie(v: string | undefined): Mode | null {
  if (!v) return null
  const [side, goal] = v.split(".")
  return parseMode({ side, goal })
}

/** Builds an /app/new URL that carries the whole flow state in search params. */
export function flowHref(path: string, state: Record<string, string | undefined | null>) {
  const q = new URLSearchParams()
  for (const [k, v] of Object.entries(state)) if (v) q.set(k, v)
  const s = q.toString()
  return s ? `${path}?${s}` : path
}

export const isBuyer = (m: Mode) => m.side === "pay"
