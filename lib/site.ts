// Single source of truth for labels, links and identity used across the site.
// Copy that appears in more than one place lives here so it cannot drift.

export const site = {
  name: "Sanafin",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sanafin.tech",
  tagline: "Contracts that pay for health outcomes.",
  title: "Sanafin | Contracts that pay for health outcomes",
  description:
    "Sanafin is the contracting platform for outcome-based payment in health care. Insurers and care providers agree what result counts, who checks it and what is paid when it is reached, for care that is already reimbursed and for new care that is not yet. Sanafin's research-based risk-sharing algorithms set terms both sides can win with. An independent check confirms the result, then the money moves. Started with metabolic health in Switzerland. Now looking for Swiss health insurers for a funded 2027 pilot. Funds sit with a licensed custody partner, never with Sanafin.",
  // The one-sentence positioning every section is built on.
  positioning:
    "Sanafin is the contracting platform for outcome-based payment in health care: those who pay for care and those who deliver it agree what result counts, who checks it and what is paid when it is reached, for reimbursed care and for new care that is not yet reimbursed. An independent check confirms the result, then the money moves. Funds sit with a licensed custody partner, never with Sanafin.",
  doodleUrl: "https://doodle.com/bp/wasumekniran/discover-sanafin",
  linkedin: "https://linkedin.com/company/sanafin",
  ceo: { name: "Dr. Wasu Mekniran", firstName: "Wasu", title: "CEO" },
  // Public address, also on the imprint. Deck requests and contact go here.
  contactEmail: "hello@sanafin.tech",
  // Legal entity and postal address: imprint, privacy policy, footer and structured data read these.
  legal: {
    name: "Sanafin Research",
    street: "Engelgasse 12",
    postalCode: "9000",
    city: "St. Gallen",
    country: "Switzerland",
    // Swiss enterprise identification number (UID), from the commercial register.
    uid: "CHE-461.879.186",
  },
  legalLine: "Sanafin Research · St. Gallen, Switzerland",
} as const

// Two sales calls to action (buyer, investor) plus the product itself: Outcome Studio is live, so the
// page links straight into it. Do not introduce further labels.
export const CTA = {
  buyer: "Book a discovery call",
  investor: "Request the deck",
  studio: "Try Outcome Studio",
  login: "Log in",
} as const

// The live product. The landing page only links here; sign-up and sign-in happen in the studio.
export const studio = {
  url: "https://studio.sanafin.tech",
  start: "https://studio.sanafin.tech/start",
  login: "https://studio.sanafin.tech/login",
} as const

// Words that must never appear in public copy. Enforced by scripts/check-copy.mjs.
export const FORBIDDEN_COPY = [
  "escrow",
  "blockchain",
  "EVM",
  "smart contract",
  "CHF 1.5",
  "TAM",
  "guarantee",
  "real-time",
  "Backed by",
  "HIPAA",
  "SOC 2",
] as const
