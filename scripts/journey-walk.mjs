// Journey walk: drives every public user journey on the built site with a real browser
// and fails loudly when one breaks. Run it against a local production build:
//
//   APP_PASSCODE=... APP_SESSION_SECRET=... npm run build && npm start   # one terminal
//   APP_PASSCODE=... npm run walk                                        # another
//
// Playwright is not a dependency of the site. Install it once, outside package.json
// if you like:  npm i --no-save playwright && npx playwright install chromium
// Settings (all optional): WALK_BASE_URL (default http://127.0.0.1:3000), WALK_OUT
// (screenshot folder, default <tmp>/sanafin-walk), APP_PASSCODE (walks /app when set),
// PLAYWRIGHT_CHROMIUM (path to a Chromium binary when Playwright's own is not installed).
//
// Lessons baked in from the first walks that never finished: never navigate to external
// hosts (assert the link instead), read mailto: hrefs rather than clicking them, target
// #passcode-error (not [role=alert], which Next's route announcer also carries), launch
// Chromium with --no-sandbox in containers, and keep a global watchdog.

import fs from "node:fs"
import os from "node:os"
import path from "node:path"

const BASE = (process.env.WALK_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "")
const OUT = process.env.WALK_OUT || path.join(os.tmpdir(), "sanafin-walk")
const PASSCODE = process.env.APP_PASSCODE || ""
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "phone", width: 390, height: 844 },
]
const ACT_SECONDS = [9, 14, 13, 10] // components/demo/walkthrough.tsx, full (non-compact) schedule

let chromium
try {
  ;({ chromium } = await import("playwright"))
} catch {
  console.error("journey-walk: playwright is not installed. Run: npm i --no-save playwright && npx playwright install chromium")
  process.exit(2)
}

fs.mkdirSync(OUT, { recursive: true })
setTimeout(() => {
  console.error("journey-walk: watchdog fired after 10 minutes")
  process.exit(3)
}, 10 * 60 * 1000).unref()

const results = []
function check(journey, name, ok, detail = "") {
  results.push({ journey, name, ok: Boolean(ok), detail: String(detail) })
  console.log(`${ok ? "PASS" : "FAIL"}  ${journey} · ${name}${detail ? ` — ${detail}` : ""}`)
  return Boolean(ok)
}
function skip(journey, name, why) {
  results.push({ journey, name, ok: true, skipped: true, detail: why })
  console.log(`SKIP  ${journey} · ${name} — ${why}`)
}

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM || undefined,
  args: ["--no-sandbox"],
})

async function openPage(context, journey) {
  const page = await context.newPage()
  page.setDefaultTimeout(20000)
  page.errors = []
  page.on("pageerror", (e) => page.errors.push(`pageerror: ${e.message}`))
  page.on("console", (m) => {
    if (m.type() !== "error") return
    const text = m.text()
    // mailto: and other non-http navigations are aborted by headless Chromium by design.
    if (/ERR_ABORTED|mailto:/.test(text)) return
    page.errors.push(`console: ${text}`)
  })
  page.journey = journey
  return page
}
const shot = (page, name) => {
  const file = path.join(OUT, `${name}.png`)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  return page.screenshot({ path: file }).catch(() => {})
}
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth)
const brokenImages = (page) =>
  page.$$eval("img", (imgs) => imgs.filter((i) => i.getClientRects().length > 0 && i.complete && i.naturalWidth === 0).map((i) => i.getAttribute("src")))
const mainText = (page) => page.locator("main").innerText()
async function journey(name, fn) {
  try {
    await fn()
  } catch (e) {
    check(name, "journey completed without a thrown error", false, String(e).split("\n")[0])
  }
}
async function finishPage(page, label) {
  check(page.journey, `${label}: no console or page errors`, page.errors.length === 0, page.errors.slice(0, 3).join(" | "))
  await page.close()
}

// ---------------------------------------------------------------- static HTML
{
  const j = "static"
  const html = await (await fetch(`${BASE}/`)).text()
  check(j, "hero CTAs are in the server HTML", (html.match(/data-location="hero"/g) || []).length >= 3 && !html.includes("BAILOUT_TO_CLIENT_SIDE_RENDERING"))
  const sups = [...html.matchAll(/href="#src-(\d+)"/g)].map((m) => Number(m[1]))
  check(j, "footnotes run in reading order", sups.every((n, i) => n === i + 1), sups.join(","))
  const login = await (await fetch(`${BASE}/app/login`)).text()
  check(j, "/app/login carries no canonical and its own description", !login.includes('rel="canonical"') && /name="description" content="Outcome Studio/.test(login))
  for (const p of ["/robots.txt", "/sitemap.xml"]) check(j, `${p} responds`, (await fetch(`${BASE}${p}`)).status === 200)
}

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, isMobile: vp.name === "phone" })
  const phone = vp.name === "phone"
  const tag = (s) => `${vp.name}/${s}`

  // -------------------------------------------------------------- buyer
  await journey("buyer", async () => {
    const j = "buyer"
    const page = await openPage(context, j)
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" })
    const hero = page.locator('a[data-cta="book_call"][data-location="hero"]')
    check(j, tag("hero primary CTA is a link"), (await hero.count()) === 1 && (await hero.getAttribute("href")) === "/call")
    await hero.click()
    await page.waitForURL("**/call")
    check(j, tag("hero CTA lands on /call"), new URL(page.url()).pathname === "/call")
    await page.waitForLoadState("networkidle")
    const doodle = page.locator('a[data-cta="doodle_open"]').first()
    const href = (await doodle.getAttribute("href")) || ""
    check(j, tag("scheduler link opens Doodle in a new tab"), href.startsWith("https://doodle.com/") && (await doodle.getAttribute("target")) === "_blank" && /noopener/.test((await doodle.getAttribute("rel")) || ""), href)
    await shot(page, tag("call"))
    await page.goto(`${BASE}/call?role=funder`, { waitUntil: "networkidle" })
    check(j, tag("?role=funder preselects the insurer chip"), (await page.locator('[role="radio"][aria-checked="true"]').count()) >= 1)
    if (phone) {
      await page.goto(`${BASE}/`, { waitUntil: "networkidle" })
      await page.locator("header button[aria-expanded]").first().click()
      const menuCta = page.locator('a[data-cta="book_call"]:visible').first()
      await menuCta.click()
      await page.waitForURL("**/call")
      check(j, tag("phone menu CTA lands on /call"), new URL(page.url()).pathname === "/call")
    }
    await finishPage(page, tag("buyer"))
  })

  // -------------------------------------------------------------- investor
  await journey("investor", async () => {
    const j = "investor"
    const page = await openPage(context, j)
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" })
    if (phone) await page.locator("header button[aria-expanded]").first().click()
    await page.locator('a[href="/#investors"]:visible').first().click()
    const inView = await page
      .waitForFunction(
        () => {
          const r = document.getElementById("investors")?.getBoundingClientRect()
          return Boolean(r && r.top < window.innerHeight && r.bottom > 0)
        },
        null,
        { timeout: 5000 },
      )
      .then(() => true, () => false)
    check(j, tag("For investors reaches #investors"), inView, page.url())
    const form = page.locator("#investors form").first()
    await form.locator('input[name="name"]').fill("Walk Tester")
    await form.locator('input[name="firm"]').fill("Walk Capital")
    await form.locator('input[name="email"]').fill("walk@example.com")
    await form.locator('[name="note"]').fill("journey walk")
    await form.locator('button[type="submit"]').click()
    const again = page.locator('#investors a:has-text("Open the email again")')
    await again.waitFor({ timeout: 10000 })
    const mailto = decodeURIComponent((await again.getAttribute("href")) || "")
    check(j, tag("deck request composes a complete email"), mailto.startsWith("mailto:hello@sanafin.tech") && ["Walk Tester", "Walk Capital", "walk@example.com", "journey walk"].every((v) => mailto.includes(v)))
    await shot(page, tag("deck-success"))
    await page.reload({ waitUntil: "networkidle" })
    await page.locator('#investors form button[type="submit"]').first().click()
    await page.waitForTimeout(300)
    check(j, tag("empty deck form is blocked with messages"), (await page.locator('#investors [aria-invalid="true"]').count()) >= 1)
    await page.goto(`${BASE}/?for=investors`, { waitUntil: "networkidle" })
    check(j, tag("?for=investors swaps the hero pill"), (await page.locator('a[data-cta="request_deck"][data-location="hero"]').count()) === 1)
    await finishPage(page, tag("investor"))
  })

  // -------------------------------------------------------------- demo walkthrough
  await journey("demo", async () => {
    const j = "demo"
    const page = await openPage(context, j)
    if (!phone) {
      await page.goto(`${BASE}/demo`, { waitUntil: "networkidle" })
      const total = ACT_SECONDS.reduce((a, b) => a + b, 0)
      await page.waitForTimeout((total + 4) * 1000)
      const txt = await mainText(page)
      check(j, tag("autoplay reaches Settle at its final frame"), txt.includes("Payment is released, in one block.") && (await page.locator('button[aria-label="Replay"]').count()) === 1)
      await shot(page, tag("demo-settled"))
      await page.close()
    }
    const p1 = await openPage(context, j)
    await p1.goto(`${BASE}/demo#settle:fail`, { waitUntil: "networkidle" })
    await p1.waitForTimeout(1200)
    check(j, tag("deep link #settle:fail shows the returned outcome"), (await mainText(p1)).includes("Nothing is released"))
    await finishPage(p1, tag("demo deep link"))
    // The hash is read when the walkthrough mounts, so each deep link gets its own document.
    const p2 = await openPage(context, j)
    await p2.goto(`${BASE}/demo#verify`, { waitUntil: "networkidle" })
    await p2.waitForTimeout(1200)
    await p2.locator('[role="radio"]:has-text("Cohort falls short")').click()
    await p2.waitForTimeout(1200)
    const t2 = await mainText(p2)
    check(j, tag("scenario swap while paused shows the fail frame"), t2.includes("insufficient") && /\b50\b/.test(t2))
    await shot(p2, tag("demo-verify-fail"))
    await finishPage(p2, tag("demo"))
  })

  // -------------------------------------------------------------- studio
  await journey("studio", async () => {
    const j = "studio"
    if (!PASSCODE) {
      skip(j, tag("private preview"), "set APP_PASSCODE to walk /app")
    } else {
      const page = await openPage(context, j)
      await page.goto(`${BASE}/app`, { waitUntil: "networkidle" })
      check(j, tag("/app redirects to the login door"), new URL(page.url()).pathname === "/app/login")
      await page.fill("#passcode", "not-the-passcode")
      await page.click('button[type="submit"]')
      await page.locator("#passcode-error").waitFor({ timeout: 10000 })
      check(j, tag("wrong passcode shows the inline error"), await page.locator("#passcode-error").isVisible())
      await page.fill("#passcode", PASSCODE)
      await page.click('button[type="submit"]')
      await page.waitForURL((u) => u.pathname === "/app", { timeout: 20000 })
      check(j, tag("right passcode opens the dashboard"), true)
      const cookie = (await context.cookies(`${BASE}/app`)).find((c) => c.name === "sf_app")
      check(j, tag("session cookie is scoped and httpOnly"), Boolean(cookie && cookie.path === "/app" && cookie.httpOnly))
      for (const route of ["/app/contracts", "/app/evidence", "/app/settlements", "/app/audit-log", "/app/data-sources"]) {
        const res = await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" })
        const body = await page.locator("body").innerText()
        check(j, tag(`${route} renders`), res.status() === 200 && !/Something went wrong|Application error/.test(body))
      }
      await page.goto(`${BASE}/app/contracts`, { waitUntil: "networkidle" })
      const links = await page.$$eval('a[href^="/app/contracts/"]', (as) => [...new Set(as.map((a) => a.getAttribute("href")))])
      check(j, tag("contract list links to detail pages"), links.length >= 1, String(links.length))
      const detail = links.find((h) => /high/.test(h)) || links[0]
      if (detail) {
        await page.goto(`${BASE}${detail}`, { waitUntil: "networkidle" })
        const audit = page.locator('[role="tab"]:has-text("Audit"), button:has-text("Audit")').first()
        if (await audit.count()) {
          await audit.click()
          await page.waitForTimeout(500)
        }
        check(j, tag("contract audit trail fits the viewport"), (await overflow(page)) <= vp.width, `scrollWidth ${await overflow(page)}`)
        await shot(page, tag("studio-contract"))
      }
      await page.locator('form button:has-text("Sign out"):visible').first().click()
      await page.waitForURL("**/app/login", { timeout: 20000 })
      await page.goto(`${BASE}/app`, { waitUntil: "networkidle" })
      check(j, tag("sign out ends the session"), new URL(page.url()).pathname === "/app/login")
      await finishPage(page, tag("studio"))
    }
  })

  // -------------------------------------------------------------- crawl
  await journey("crawl", async () => {
    const j = "crawl"
    const routes = ["/", "/call", "/demo", "/pilot", "/join", "/imprint", "/privacy", "/terms", "/api-docs", "/eden-framework", "/app/login"]
    const seen = new Map()
    const page = await openPage(context, j)
    for (const route of routes) {
      const res = await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" })
      check(j, tag(`${route} responds`), res && res.status() === 200, res ? String(res.status()) : "no response")
      if (phone) check(j, tag(`${route} has no horizontal overflow`), (await overflow(page)) <= vp.width, `scrollWidth ${await overflow(page)}`)
      const broken = await brokenImages(page)
      check(j, tag(`${route} has no broken images`), broken.length === 0, broken.join(", "))
      const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")))
      for (const h of hrefs) {
        if (!h || h.startsWith("#") || h.startsWith("mailto:") || h.startsWith("tel:") || /^https?:\/\//.test(h)) continue
        const target = h.split("#")[0]
        if (!target || seen.has(target)) continue
        seen.set(target, (await fetch(`${BASE}${target}`, { redirect: "follow" })).status)
      }
      // Sanafin's own subdomains (the studio) open in the same tab on purpose.
      const external = await page.$$eval('a[href^="http"]', (as) =>
        as
          .filter((a) => {
            const host = new URL(a.href).hostname
            if (a.href.startsWith(location.origin) || host === "sanafin.tech" || host.endsWith(".sanafin.tech")) return false
            return !(a.target === "_blank" && /noopener/.test(a.rel))
          })
          .map((a) => a.href),
      )
      check(j, tag(`${route} external links open safely`), external.length === 0, external.slice(0, 3).join(", "))
    }
    const dead = [...seen].filter(([, s]) => s >= 400)
    check(j, tag("no internal link is dead"), dead.length === 0, dead.map(([u, s]) => `${u} ${s}`).join(", "))
    await finishPage(page, tag("crawl"))
  })

  await context.close()
}

await browser.close()
const failed = results.filter((r) => !r.ok)
fs.writeFileSync(path.join(OUT, "summary.json"), JSON.stringify({ base: BASE, results }, null, 2))
console.log(`\n${results.length - failed.length}/${results.length} checks pass · screenshots and summary.json in ${OUT}`)
if (failed.length) {
  console.log("Failed:")
  for (const f of failed) console.log(`  ${f.journey} · ${f.name}${f.detail ? ` — ${f.detail}` : ""}`)
  process.exit(1)
}
