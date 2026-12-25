// The two-sided contracting flow: two sides, two goals, four modes, one process.
// Every word a visitor reads in the flow lives here, so the copy can be reviewed as
// one table. Figures are never written here: screens take them from the fixtures
// (lib/demo/fixtures.json) through lib/demo/data.ts. Client-safe; no server imports.

export type Track = "reimbursed" | "new"
export type Start = "blank" | "ffs" | "outcome"

// Every contract has both sides, so the flow asks one thing only: is the care
// already reimbursed? Each screen then shows what the insurer and the care
// provider (or maker) each get. Both sides win is the message.

// ------------------------------------------------------------------ Screen 0
export type TrackCopy = {
  /** Screen 0 tile: small label, bold line, one line under it */
  label: string
  tile: string
  tileLine: string
  /** One line per side under the tile */
  buyerLine: string
  sellerLine: string
  /** The short track in the mode line: "{short} · change" */
  short: string
  /** What the selling side is called in this track */
  seller: string
  /** Screen 2 */
  resultLead: string
  /** Screen 3 */
  moneyLead: string
  /** Screen 4 value card: one title, then one half per side */
  valueTitle: string
  buyerTitle: string
  buyerLine2: string
  sellerTitle: string
  sellerLine2: string
}

export const tracks: Record<Track, TrackCopy> = {
  reimbursed: {
    label: "Already reimbursed",
    tile: "Pay for results in care that is already paid for.",
    tileLine: "Fee-for-service does not pay for results. This contract does.",
    buyerLine: "Save over time. Pay less for care that does not perform.",
    sellerLine: "Get rewarded for the outcomes you deliver.",
    short: "Care that is already reimbursed",
    seller: "care provider",
    resultLead: "Part of each payment follows these results.",
    moneyLead: "Released when results are met. Returned when they are not.",
    valueTitle: "What each side gets",
    buyerTitle: "For the insurer",
    buyerLine2: "Returned if results are not met.",
    sellerTitle: "For the care provider",
    sellerLine2: "Released on verified results.",
  },
  new: {
    label: "Not yet reimbursed",
    tile: "Bring in something new, paid when it works.",
    tileLine: "A contract that pays for a new product or programme on results.",
    buyerLine: "Try something new without carrying the risk.",
    sellerLine: "Get market access for a new product or service.",
    short: "Care that is not yet reimbursed",
    seller: "maker",
    resultLead: "The product is paid for when these results are met.",
    moneyLead: "Released when it works. Returned when it does not.",
    valueTitle: "What each side gets",
    buyerTitle: "For the insurer",
    buyerLine2: "You pay only when it works.",
    sellerTitle: "For the maker",
    sellerLine2: "Your product paid for on results, inside the system.",
  },
}

export const chooser = {
  question: "Is the care already reimbursed?",
  buyer: "Insurer",
  seller: "Care provider or maker",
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
  between: "Between whom?",
  betweenHint: "For example an insurer and a clinic network",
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
  { slug: "", label: "Kind of care" },
  { slug: "start", label: "Starting point" },
  { slug: "result", label: "The result" },
  { slug: "money", label: "The money" },
  { slug: "review", label: "Review" },
] as const

export const stepHeadings = {
  result: "What counts as a result",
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
export const parseTrack = (v: unknown): Track | null => (v === "reimbursed" || v === "new" ? v : null)

export function parseStart(v: unknown): Start {
  return v === "ffs" || v === "outcome" ? v : "blank"
}

export const TRACK_COOKIE = "sf_track"

/** Builds a URL that carries the whole flow state in search params. */
export function flowHref(path: string, state: Record<string, string | undefined | null>) {
  const q = new URLSearchParams()
  for (const [k, v] of Object.entries(state)) if (v) q.set(k, v)
  const s = q.toString()
  return s ? `${path}?${s}` : path
}
