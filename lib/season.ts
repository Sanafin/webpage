// The New Year greeting shows itself for a short window and then steps aside on its
// own. Dates are inclusive and read in the visitor's local time. To retire the greeting
// for good, remove <NewYearGreeting /> from app/page.tsx and the bar swap in header.tsx.
export const NEW_YEAR = {
  year: 2027,
  from: new Date(2026, 11, 25),
  until: new Date(2027, 0, 11, 23, 59, 59),
} as const

export function inNewYearWindow(now: Date = new Date()) {
  return now >= NEW_YEAR.from && now <= NEW_YEAR.until
}
