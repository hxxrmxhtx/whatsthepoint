import katex from "katex"
import type { Course, Topic } from "../types/curriculum"

/**
 * Build-time quality gate. Every Topic Box must fully populate all six sections.
 * Called from generateStaticParams, so `next build` FAILS on a shallow or broken topic.
 */
const PLACEHOLDER = /\b(TODO|TBD|lorem|ipsum|add remaining|placeholder|coming soon)\b/i

function checkTex(latex: string, where: string, errors: string[], display: boolean) {
  try {
    katex.renderToString(latex, { throwOnError: true, displayMode: display, strict: "ignore" })
  } catch (e) {
    errors.push(`${where}: invalid LaTeX "${latex.slice(0, 60)}": ${(e as Error).message.slice(0, 120)}`)
  }
}

function checkRich(text: string, where: string, errors: string[]) {
  const opens = (text.match(/⟦/g) ?? []).length
  const closes = (text.match(/⟧/g) ?? []).length
  if (opens !== closes) errors.push(`${where}: unbalanced ⟦ ⟧ delimiters`)
  for (const m of text.matchAll(/⟦([^⟧]+)⟧/g)) checkTex(m[1], where, errors, false)
  if (PLACEHOLDER.test(text)) errors.push(`${where}: contains placeholder text`)
}

function checkPlain(text: string, where: string, errors: string[]) {
  if (/[⟦⟧]/.test(text)) errors.push(`${where}: plain-text field must not contain ⟦ ⟧ math (use Unicode)`)
  if (PLACEHOLDER.test(text)) errors.push(`${where}: contains placeholder text`)
}

export function validateTopic(t: Topic, expectationCount: number): string[] {
  const e: string[] = []
  const at = (s: string) => `[${t.id}] ${s}`

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.id)) e.push(at("id must be kebab-case"))
  if (t.title.length < 4) e.push(at("title too short"))
  if (t.teaser.length < 30) e.push(at("teaser hook too short"))
  if (t.tags.length < 3) e.push(at("need ≥ 3 search tags"))
  if (t.covers.length === 0) e.push(at("must cover ≥ 1 unit expectation"))
  t.covers.forEach((i) => {
    if (i < 0 || i >= expectationCount) e.push(at(`covers index ${i} out of range`))
  })

  // 1. Why Learn This?
  if (t.whyLearn.length < 3 || t.whyLearn.length > 4) e.push(at("Why Learn This needs 3–4 hooks"))
  t.whyLearn.forEach((h, i) => {
    if (h.q.length < 20) e.push(at(`hook ${i + 1} question too short`))
    if (h.a.length < 60) e.push(at(`hook ${i + 1} answer too shallow (< 60 chars)`))
    checkRich(h.q, at(`hook ${i + 1}`), e)
    checkRich(h.a, at(`hook ${i + 1}`), e)
  })

  // 2. Core Math
  if (t.coreMath.summary.length < 150) e.push(at("Core Math summary too short"))
  if (t.coreMath.formulas.length < 2) e.push(at("Core Math needs ≥ 2 formulas"))
  if (t.coreMath.keyIdeas.length < 3) e.push(at("Core Math needs ≥ 3 key ideas"))
  checkRich(t.coreMath.summary, at("summary"), e)
  t.coreMath.formulas.forEach((f) => checkTex(f.latex, at(`formula "${f.label}"`), e, true))
  t.coreMath.keyIdeas.forEach((k) => checkRich(k, at("key idea"), e))

  // 3. Everyday Civilian Life
  if (t.civilian.scenario.length < 200) e.push(at("Civilian scenario too short"))
  if (!/\d/.test(t.civilian.scenario)) e.push(at("Civilian scenario must include real numbers"))
  checkRich(t.civilian.scenario, at("civilian"), e)
  checkRich(t.civilian.takeaway, at("civilian takeaway"), e)

  // 4. Careers
  if (t.careers.length < 3) e.push(at("Careers needs ≥ 3 cards"))
  t.careers.forEach((c) => {
    if (c.description.length < 60) e.push(at(`career "${c.title}" description too shallow`))
    checkRich(c.description, at(`career ${c.title}`), e)
  })

  // 5. Math in Action
  if (t.mathInAction.problem.length < 80) e.push(at("Math in Action problem too short"))
  if (t.mathInAction.steps.length < 3) e.push(at("Solution needs ≥ 3 steps"))
  checkRich(t.mathInAction.problem, at("problem"), e)
  checkRich(t.mathInAction.answer, at("answer"), e)
  t.mathInAction.steps.forEach((s, i) => {
    checkRich(s.text, at(`step ${i + 1}`), e)
    if (s.latex) checkTex(s.latex, at(`step ${i + 1}`), e, true)
  })

  // 6. Try It Out
  const tio = t.tryItOut
  checkPlain(tio.mission, at("mission"), e)
  if (tio.challenges.length < 2 || tio.challenges.length > 5) e.push(at("Try It Out needs 2–5 challenges"))
  tio.challenges.forEach((c) => checkPlain(c, at("challenge"), e))
  if (tio.mode === "desmos") {
    const b = tio.bounds
    if (!(b.right > b.left && b.top > b.bottom)) e.push(at("Desmos bounds are empty or inverted"))
    if (tio.expressions.filter((x) => !x.hidden).length === 0) e.push(at("Desmos has no visible expressions"))
    const ids = tio.expressions.map((x) => x.id)
    if (new Set(ids).size !== ids.length) e.push(at("Desmos expression ids must be unique"))
  }
  if (tio.mode === "curated-activity") {
    if (!/^https:\/\//.test(tio.url)) e.push(at("activity url must be https"))
    if (tio.embedUrl && !/^https:\/\//.test(tio.embedUrl)) e.push(at("embedUrl must be https"))
  }
  return e
}

export function validateCurriculum(courses: Course[]): void {
  const errors: string[] = []
  const seen = new Set<string>()
  for (const c of courses) {
    const unitIds = new Set<string>()
    for (const u of c.units) {
      if (unitIds.has(u.id)) errors.push(`duplicate unit id ${u.id}`)
      unitIds.add(u.id)
      if (u.expectations.length === 0) errors.push(`${u.id} has no curriculum expectations`)
      for (const t of u.topics) {
        if (seen.has(t.id)) errors.push(`duplicate topic id ${t.id}`)
        seen.add(t.id)
        if (u.kind === "enriched" && t.level !== "enriched") errors.push(`[${t.id}] topics in an Enriched unit must be level "enriched"`)
        errors.push(...validateTopic(t, u.expectations.length))
      }
    }
  }
  if (errors.length) {
    throw new Error(`Curriculum validation failed (${errors.length} issue${errors.length > 1 ? "s" : ""}):\n- ${errors.join("\n- ")}`)
  }
}
