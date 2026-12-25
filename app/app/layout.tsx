import type { Metadata } from "next"

// Private preview. Indexing is refused here, by X-Robots-Tag in next.config.mjs and by
// robots.txt. The session check lives one level down so /app/login stays reachable.
// The root layout's description and home canonical are site-wide defaults; this noindex
// tree describes itself and carries no canonical at all.
export const metadata: Metadata = {
  title: { default: "Outcome Studio", template: "%s · Outcome Studio" },
  description:
    "Outcome Studio is Sanafin's private preview for insurers and care providers: outcome contracts, settlements and the audit trail behind them, on example data. Sign in with the passcode shared after a discovery call.",
  alternates: { canonical: null },
  robots: { index: false, follow: false },
}

export default function AppRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
