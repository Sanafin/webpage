"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import { CTA, studio } from "@/lib/site"
import { AwardBar } from "@/components/award-badge"
import { NewYearBar, Seasonal } from "@/components/new-year-greeting"

const navLinks = [
  { href: "/#how", label: "How it works" },
  { href: "/demo", label: "See it work" },
  { href: "/pilot", label: "2027 pilot" },
  { href: "/#traction", label: "Evidence" },
  { href: "/#team", label: "Team" },
  { href: "/#faq", label: "FAQ" },
  { href: "/join", label: "Careers" },
]

// `announce` adds the award bar above the header; it folds away once the page scrolls.
// `minimal` keeps only the logo and one quiet link home, for focused pages such as /join.
export function Header({
  tone = "light",
  announce = false,
  minimal = false,
}: {
  tone?: "light" | "dark"
  announce?: boolean
  minimal?: boolean
}) {
  const dark = tone === "dark"
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // One shared scroll value, read on motion's frame loop rather than a scroll listener
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, "change", (y) => setIsScrolled(y > 20))

  useEffect(() => {
    if (!mobileMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {announce && (
        <div className={`overflow-hidden transition-[height] duration-300 motion-reduce:transition-none ${isScrolled ? "h-0" : "h-10"}`} aria-hidden={isScrolled} inert={isScrolled}>
          <Seasonal fallback={<AwardBar />}>
            <NewYearBar />
          </Seasonal>
        </div>
      )}
      <div
        className={`transition-all duration-300 motion-reduce:transition-none ${
          isScrolled
            ? dark
              ? "bg-[#120d0b]/92 backdrop-blur-md border-b border-white/10 py-3"
              : "bg-white/80 backdrop-blur-md border-b border-[#ece7e2] py-3"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center rounded-sm transition-opacity hover:opacity-80">
            <Image
              src="/images/sanafin_logo.png"
              alt="Sanafin"
              width={110}
              height={36}
              className={`h-7 w-auto ${dark ? "brightness-0 invert" : ""}`}
              style={{ height: "28px", width: "auto" }}
              priority
            />
          </Link>

          {minimal ? (
            <Link href="/" className="nav-link text-[14px] text-[#1f1a17]/70 hover:text-[#1f1a17]">
              What Sanafin does
            </Link>
          ) : (
          <>
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm" aria-label="Main">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`nav-link whitespace-nowrap text-[14px] ${dark ? "text-[#fffaf6]/70 hover:text-[#fffaf6]" : "text-[#1f1a17]/70 hover:text-[#1f1a17]"}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 xl:gap-5">
            <a
              href={studio.login}
              data-cta="studio_login"
              data-location="header"
              className={`nav-link whitespace-nowrap text-[14px] ${dark ? "text-[#fffaf6]/70 hover:text-[#fffaf6]" : "text-[#1f1a17]/70 hover:text-[#1f1a17]"}`}
            >
              {CTA.login}
            </a>
            <Link
              href="/#investors"
              data-cta="request_deck"
              data-location="header"
              className={`nav-link whitespace-nowrap text-[14px] ${dark ? "text-[#fffaf6]/70 hover:text-[#fffaf6]" : "text-[#1f1a17]/70 hover:text-[#1f1a17]"}`}
            >
              For investors
            </Link>
            <Link
              href="/call"
              data-cta="book_call"
              data-location="header"
              className="px-4 py-2 text-white rounded-full text-[14px] font-medium cursor-pointer transition-colors duration-200 bg-[#d1480f] hover:bg-[#b23d0c]"
            >
              {CTA.buyer}
            </Link>
          </div>

          <button
            type="button"
            className={`icon-action lg:hidden -m-2.5 inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg p-2.5 ${dark ? "text-[#fffaf6] hover:bg-white/10" : "text-[#2f241f] hover:bg-[#f2e8e1]"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="sr-only">{mobileMenuOpen ? "Close main menu" : "Open main menu"}</span>
            {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
          </>
          )}
        </div>

        <AnimatePresence>
          {mobileMenuOpen && !minimal && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              id="mobile-navigation"
              className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-[#ece7e2] overflow-hidden shadow-lg"
            >
              <div className="space-y-1 px-6 pb-6 pt-4">
                {[...navLinks, { href: "/#investors", label: "For investors" }].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-lg px-3 py-3 text-[15px] text-[#1f1a17]/80 hover:text-[#1f1a17] hover:bg-[#f3efeb] transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href={studio.login}
                  data-cta="studio_login"
                  data-location="mobile-menu"
                  className="block rounded-lg px-3 py-3 text-[15px] text-[#1f1a17]/80 hover:text-[#1f1a17] hover:bg-[#f3efeb] transition-colors"
                >
                  {CTA.login} to Outcome Studio
                </a>
                <div className="pt-4">
                  <Link
                    href="/call"
                    data-cta="book_call"
                    data-location="mobile-menu"
                    className="inline-flex min-h-11 items-center justify-center w-full px-4 py-2.5 bg-[#d1480f] text-white hover:bg-[#b23d0c] rounded-full text-[15px] font-medium text-center cursor-pointer transition-colors duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {CTA.buyer}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
