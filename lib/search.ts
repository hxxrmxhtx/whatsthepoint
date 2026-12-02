import type { SearchEntry } from "@/types/curriculum"

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "")

/** Lightweight ranked search: every query word must match somewhere; title/tag hits rank higher. */
export function searchTopics(index: SearchEntry[], query: string): SearchEntry[] {
  const words = norm(query).split(/\s+/).filter(Boolean)
  if (!words.length) return index
  const scored: { e: SearchEntry; score: number }[] = []
  for (const e of index) {
    const title = norm(e.title)
    const tags = norm(e.tags.join(" "))
    const course = norm(`${e.courseCode} ${e.unitLabel}`)
    const teaser = norm(e.teaser)
    let score = 0
    let ok = true
    for (const w of words) {
      let s = 0
      if (title.includes(w)) s += title.startsWith(w) ? 6 : 4
      if (tags.includes(w)) s += 3
      if (course.includes(w)) s += 2
      if (teaser.includes(w)) s += 1
      if (s === 0) {
        ok = false
        break
      }
      score += s
    }
    if (ok) scored.push({ e, score })
  }
  return scored.sort((a, b) => b.score - a.score).map((x) => x.e)
}
