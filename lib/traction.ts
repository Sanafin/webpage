import type { StaticImageData } from "next/image"

import innoboosterLogo from "@/components/ui/logo/innobooster.png"
import venturekickLogo from "@/components/ui/logo/venturekick-claim.png"
import innosuisseCoachingLogo from "@/components/ui/logo/innosuisse-initial-coaching.png"
import talentkickLogo from "@/components/ui/logo/talentkick.png"
import sicLogo from "@/components/ui/logo/SIC-logo.png"
import sftaLogo from "@/components/ui/logo/sfta_logo.png"
import sipOstLogo from "@/components/ui/logo/sip-ost.png"
import sphLogo from "@/components/ui/logo/student-project-house.png"
import bridgeLogo from "@/components/ui/logo/bridge.png"

export type Backer = {
  name: string
  shortName?: string
  logo: StaticImageData
  // Say plainly what the relationship is. None of these organisations holds equity.
  relationship: "Award" | "Grant" | "Coaching" | "Programme" | "Membership"
  year?: number
  description: string
  sourceUrl?: string
  // Shown in the hero proof row
  inHero?: boolean
  // Logo height in that row, for lockups that need more room to stay legible
  logoClass?: string
}

// The four modes of the platform: two sides, each for care that is reimbursed today and
// care that is not yet. The timeline groups partners by mode so all four are visible.
export type ModeId = "pay-reimbursed" | "pay-new" | "deliver-reimbursed" | "deliver-new"

export type Mode = {
  id: ModeId
  side: "buyer" | "seller"
  // Plain words for the side and the pathway type, shown as the group heading
  who: string
  pathway: "Care reimbursed today" | "Care not yet reimbursed"
  // What this side comes for, one line
  goal: string
}

export const modes: Mode[] = [
  {
    id: "pay-reimbursed",
    side: "buyer",
    who: "Pays for care",
    pathway: "Care reimbursed today",
    goal: "Pay for results in care you already pay for.",
  },
  {
    id: "pay-new",
    side: "buyer",
    who: "Pays for care",
    pathway: "Care not yet reimbursed",
    goal: "Try something new without carrying the risk.",
  },
  {
    id: "deliver-reimbursed",
    side: "seller",
    who: "Delivers care",
    pathway: "Care reimbursed today",
    goal: "Get rewarded for the outcomes you deliver.",
  },
  {
    id: "deliver-new",
    side: "seller",
    who: "Delivers care",
    pathway: "Care not yet reimbursed",
    goal: "Reach the market with a new product, paid when it works.",
  },
]

export type Loi = {
  // Partner described by type. Set `named` to true only with written permission.
  partnerType: string
  name?: string
  named?: boolean
  kind: "insurer" | "hospital" | "digital-health" | "university" | "provider"
  // Which side of the contract this partner sits on
  side: "buyer" | "seller"
  // Which of the four modes the partnership is in: side x whether the care is reimbursed today
  mode: ModeId
  // False for partners on board without a signed letter; they stay out of the LOI count
  loi?: boolean
  country: string
  focus: string
  signed?: string // "Jun 2026"
  status: string
  // Where the partnership stands on the shared pathway: 1 letter of intent,
  // 2 proof of concept, 3 implementation, 4 scale.
  stage: 1 | 2 | 3 | 4
}

// Programmes and awards that support Sanafin. Only list what can be shown publicly.
export const backers: Backer[] = [
  {
    name: "Venture Kick",
    logo: venturekickLogo,
    relationship: "Award",
    description: "Stage 1 winner. Kick Foundation initiative for Swiss science-based start-ups.",
    sourceUrl: "https://www.venturekick.ch/",
    inHero: true,
  },
  {
    name: "Innovation Booster Sustainable Digital Finance",
    shortName: "Innovation Booster",
    logo: innoboosterLogo,
    relationship: "Award",
    description: "Winner. Innosuisse-funded programme, CHF 20,000 non-dilutive.",
    sourceUrl: "https://ibsdf.ch/",
    inHero: true,
    logoClass: "h-12",
  },
  {
    name: "BRIDGE Proof of Concept",
    shortName: "BRIDGE",
    logo: bridgeLogo,
    relationship: "Grant",
    description: "Proof of Concept grant. Joint programme of the Swiss National Science Foundation and Innosuisse.",
    sourceUrl: "https://www.bridge.ch/",
    inHero: false,
    logoClass: "h-7",
  },
  {
    name: "Innosuisse Initial Coaching",
    shortName: "Innosuisse",
    logo: innosuisseCoachingLogo,
    relationship: "Coaching",
    description: "Initial Coaching supported by Innosuisse, the Swiss Innovation Agency.",
    sourceUrl: "https://www.innosuisse.admin.ch/",
    inHero: false,
    logoClass: "h-[68px]",
  },
  {
    name: "Talent Kick",
    logo: talentkickLogo,
    relationship: "Programme",
    description: "Start-up programme participation.",
    inHero: false,
  },
  {
    name: "SIC",
    logo: sicLogo,
    relationship: "Programme",
    description: "Programme participation.",
    inHero: false,
  },
  {
    name: "Swiss Finance + Technology Association",
    shortName: "SFTA",
    logo: sftaLogo,
    relationship: "Membership",
    description: "Member. Open verification thread with insurers.",
    sourceUrl: "https://swissfintech.org/",
    inHero: true,
  },
  {
    name: "Switzerland Innovation Park Ost",
    shortName: "SIP Ost",
    logo: sipOstLogo,
    relationship: "Programme",
    description: "Startfeld start-up support at Switzerland Innovation Park Ost, St.Gallen.",
    sourceUrl: "https://www.switzerland-innovation.com/ost",
    inHero: true,
    logoClass: "h-11",
  },
  // Keep last: the funders come first, this is the small print of the row.
  {
    name: "Student Project House, ETH Zurich and University of St.Gallen",
    shortName: "Student Project House",
    logo: sphLogo,
    relationship: "Programme",
    description: "Member of the Student Project House of ETH Zurich and the University of St.Gallen.",
    sourceUrl: "https://sph.ethz.ch/",
    inHero: true,
    logoClass: "h-6",
  },
]

// Design partners on the shared pathway, anonymised on purpose: partners are described by
// type, never by name or logo, unless they have agreed to be named publicly. Buyers first,
// then sellers, so the list mirrors the two sides of the contract.
export const lois: Loi[] = [
  {
    partnerType: "Swiss, German and Austrian health insurers",
    named: false,
    kind: "insurer",
    mode: "pay-new",
    side: "buyer",
    loi: false,
    country: "Switzerland, Germany and Austria",
    focus: "2027 pilot",
    status: "On board",
    stage: 1,
  },
  {
    partnerType: "Swiss cantonal hospital",
    name: "HOCH Ostschweiz",
    named: false,
    kind: "hospital",
    mode: "deliver-reimbursed",
    side: "seller",
    country: "Switzerland",
    focus: "Diabetes care",
    signed: "Jun 2026",
    status: "Under way",
    stage: 3,
  },
  {
    partnerType: "Swiss digital health company",
    name: "Elysia Solutions GmbH",
    named: false,
    kind: "digital-health",
    mode: "deliver-new",
    side: "seller",
    country: "Switzerland",
    focus: "Pilot partner",
    status: "Active",
    stage: 2,
  },
  {
    partnerType: "University longevity medicine centre",
    named: false,
    kind: "university",
    mode: "deliver-new",
    side: "seller",
    country: "Switzerland",
    focus: "Validation",
    status: "Scoping",
    stage: 1,
  },
  {
    partnerType: "Preventive health provider",
    named: false,
    kind: "provider",
    mode: "deliver-new",
    side: "seller",
    country: "Switzerland",
    focus: "Validation",
    status: "Scoping",
    stage: 1,
  },
]

// Only partners with a signed letter count towards the proof line in the hero.
export const signedLois = lois.filter((l) => l.loi !== false)

export const sideLabel: Record<Loi["side"], string> = { buyer: "Pays for care", seller: "Delivers care" }

export const pathway = ["Letter of intent", "Proof of concept", "Implementation", "Scale"] as const

export function loiLabel(loi: Loi): string {
  return loi.named && loi.name ? loi.name : loi.partnerType
}
