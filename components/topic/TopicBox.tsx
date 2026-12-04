import Link from "next/link"
import { ArrowLeft, ArrowRight, ChevronRight, Lightbulb } from "lucide-react"
import type { ReactNode } from "react"
import type { TopicContext } from "@/data"
import { unitLabel } from "@/data"
import { RichText, Tex } from "@/components/ui/math"
import { CourseChip, LevelBadge } from "@/components/ui/badges"
import { TryItOut } from "@/components/tryitout/TryItOut"
import { HookCards } from "./HookCards"
import { SectionNav } from "./SectionNav"
import { SolutionAccordion } from "./SolutionAccordion"
import { SECTIONS } from "./sections"

function Section({ id, children }: { id: string; children: ReactNode }) {
  const s = SECTIONS.find((x) => x.id === id)!
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-48" style={{ ["--tint" as string]: s.color }}>
      <h2 id={`${id}-h`} className="mb-4 flex items-center gap-3 text-2xl font-extrabold tracking-tight text-foreground">
        <span className="tint grid h-10 w-10 place-items-center rounded-xl border" aria-hidden="true">
          <s.Icon className="h-5 w-5" style={{ color: s.color }} />
        </span>
        <span>
          <span className="block font-mono text-xs font-bold uppercase tracking-widest" style={{ color: s.color }}>
            Part {s.n}
          </span>
          {s.title}
        </span>
      </h2>
      {children}
    </section>
  )
}

export function TopicBox({ ctx }: { ctx: TopicContext }) {
  const { topic: t, course, unit, prev, next } = ctx
  return (
    <article data-course={course.id}>
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-5xl px-4 pb-8 pt-6 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm font-semibold text-muted-foreground">
            <Link href={`/course/${course.id}`} className="hover:text-foreground">
              {course.code}
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <Link href={`/course/${course.id}#${unit.id}`} className="hover:text-foreground">
              {unitLabel(unit)}
            </Link>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <CourseChip code={`${course.code} · ${course.grade}`} courseId={course.id} />
            {t.level === "enriched" && <LevelBadge />}
          </div>
          <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{t.title}</h1>
          <p className="mt-4 flex max-w-3xl gap-2.5 text-balance text-lg font-medium leading-relaxed text-muted-foreground sm:text-xl">
            <Lightbulb className="mt-1 h-5 w-5 shrink-0 text-sec-why" aria-hidden="true" />
            {t.teaser}
          </p>
        </div>
      </header>

      <SectionNav />

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-10 sm:px-6">
        {/* 1 · Why Learn This? */}
        <Section id="why">
          <HookCards items={t.whyLearn.map((h) => ({ q: <RichText text={h.q} />, a: <RichText text={h.a} /> }))} />
        </Section>

        {/* 2 · The Core Math */}
        <Section id="core">
          <div className="space-y-5">
            <p className="max-w-3xl text-[1.05rem] leading-relaxed text-foreground">
              <RichText text={t.coreMath.summary} />
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              {t.coreMath.formulas.map((f) => (
                <div key={f.label} className="tint min-w-0 rounded-xl border p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-sec-core">{f.label}</p>
                  <Tex latex={f.latex} block className="mt-2 text-foreground" />
                  {f.note && <p className="mt-1 text-sm text-muted-foreground">{f.note}</p>}
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <p className="mb-2 text-sm font-bold text-foreground">Remember</p>
              <ul className="space-y-2">
                {t.coreMath.keyIdeas.map((k, i) => (
                  <li key={i} className="flex gap-2.5 leading-relaxed text-muted-foreground">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sec-core" aria-hidden="true" />
                    <RichText text={k} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* 3 · Everyday Civilian Life */}
        <Section id="life">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-bold text-card-foreground">{t.civilian.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                <RichText text={t.civilian.scenario} />
              </p>
              {t.civilian.figures && (
                <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {t.civilian.figures.map((f) => (
                    <div key={f.label} className="tint rounded-lg border px-3 py-2">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{f.label}</dt>
                      <dd className="mt-0.5 font-mono text-base font-bold text-sec-life">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            <p className="tint-strong border-t border-border px-5 py-3 text-[0.95rem] font-semibold leading-relaxed text-card-foreground sm:px-6">
              <span className="text-sec-life">Takeaway: </span>
              <RichText text={t.civilian.takeaway} />
            </p>
          </div>
        </Section>

        {/* 4 · Careers & Industry */}
        <Section id="careers">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.careers.map((c) => (
              <li key={c.title} className="flex flex-col rounded-xl border border-border bg-card p-4 sm:p-5">
                {c.sector && <p className="text-[11px] font-bold uppercase tracking-wider text-sec-career">{c.sector}</p>}
                <h3 className="mt-0.5 text-base font-bold text-card-foreground">{c.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  <RichText text={c.description} />
                </p>
              </li>
            ))}
          </ul>
        </Section>

        {/* 5 · The Math in Action */}
        <Section id="action">
          <div className="space-y-4">
            <div className="tint rounded-2xl border p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-sec-action">Exam-style problem</p>
              <p className="mt-2 whitespace-pre-line text-[1.05rem] leading-relaxed text-card-foreground">
                <RichText text={t.mathInAction.problem} />
              </p>
              {t.mathInAction.parts && (
                <ol className="mt-3 flex flex-wrap gap-2 text-sm">
                  {t.mathInAction.parts.map((p, i) => (
                    <li key={i} className="rounded-full border border-border bg-card px-3 py-1 font-medium text-muted-foreground">
                      <span className="font-bold text-foreground">({String.fromCharCode(97 + i)})</span> {p}
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <SolutionAccordion
              steps={t.mathInAction.steps.map((s, i) => (
                <div key={i}>
                  <RichText text={s.text} />
                  {s.latex && <Tex latex={s.latex} block className="mt-1.5 rounded-lg bg-math px-3 py-1 text-foreground" />}
                </div>
              ))}
              answer={<RichText text={t.mathInAction.answer} />}
            />
          </div>
        </Section>

        {/* 6 · Try It Out */}
        <Section id="try">
          <TryItOut data={t.tryItOut} />
        </Section>

        {/* Prev / next within the unit */}
        <nav aria-label="More topics in this unit" className="grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
          {prev ? (
            <Link href={`/topic/${prev.id}`} className="group rounded-xl border border-border bg-card p-4 hover:border-course/60">
              <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous in {unit.number === null ? "this unit" : `Unit ${unit.number}`}
              </span>
              <span className="mt-1 block font-bold text-card-foreground">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/topic/${next.id}`} className="group rounded-xl border border-border bg-card p-4 text-right hover:border-course/60">
              <span className="flex items-center justify-end gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Next in {unit.number === null ? "this unit" : `Unit ${unit.number}`} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 block font-bold text-card-foreground">{next.title}</span>
            </Link>
          ) : (
            <Link href={`/course/${course.id}#${unit.id}`} className="rounded-xl border border-border bg-card p-4 text-right hover:border-course/60">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">End of unit</span>
              <span className="mt-1 block font-bold text-card-foreground">Back to {unitLabel(unit)}</span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  )
}
