import Link from "next/link"
import { ArrowRight, Gamepad2, Presentation, Search, Sparkles } from "lucide-react"
import { COURSES, courseStats, getTopicContext } from "@/data"
import { TopicCard } from "@/components/topic/TopicCard"
import { HomeSearch } from "@/components/layout/HomeSearch"
import { buildSearchIndex } from "@/data"

const FLAGSHIPS: { topicId: string; widget: string; blurb: string }[] = [
  { topicId: "mpm2d-distance-formula", widget: "Coordinate Battleship", blurb: "Sink ships with sonar circles, the distance formula and midpoint torpedoes." },
  { topicId: "mpm2d-break-even-word-problems", widget: "Break-Even Simulator", blurb: "Run a food truck or a school dance and watch the cost and revenue lines cross." },
  { topicId: "mth1w-simple-compound-interest", widget: "Compound Interest Lab", blurb: "Simple vs compound interest, starting early vs late, and the credit card trap." },
  { topicId: "mpm2d-primary-trig-ratios-elevation", widget: "Clinometer Height Finder", blurb: "Measure towers and boats with an angle and tan θ." },
  { topicId: "mcv4u-vector-addition-resultants", widget: "Crosswind Landing Sim", blurb: "Steer a plane into the wind so the resultant vector lands you on the runway." },
  { topicId: "mdm4u-conditional-probability-monty-hall", widget: "Probability Lab", blurb: "Monty Hall, a Galton board and a password cracker in one lab." },
]

export default function HomePage() {
  const index = buildSearchIndex()
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(60rem_24rem_at_20%_-10%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent),radial-gradient(40rem_20rem_at_90%_0%,color-mix(in_oklab,var(--sec-career)_14%,transparent),transparent)]"
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-14 text-center sm:px-6 sm:pt-20">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> Ontario Grades 9–12 · MTH1W → MDM4U
          </p>
          <h1 className="text-balance text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
            What&apos;s the Point? <span aria-hidden="true">🎯</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
            The real-world reason behind every formula, before the lesson starts. Hooks, careers, exam-style problems and hands-on interactives for every unit.
          </p>
          <div className="mx-auto mt-8 max-w-2xl text-left">
            <HomeSearch index={index} />
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6" aria-labelledby="courses-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="courses-heading" className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Pick a course
            </h2>
            <p className="mt-1 text-muted-foreground">Course → Unit → Topic. Any topic is two clicks away.</p>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COURSES.map((c) => {
            const s = courseStats(c)
            return (
              <li key={c.id} data-course={c.id}>
                <Link
                  href={`/course/${c.id}`}
                  className="card-shadow group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-course/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xl font-black tracking-tight text-course">{c.code}</span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">{c.grade}</span>
                  </div>
                  <p className="mt-2 font-bold leading-snug text-card-foreground">{c.name}</p>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <span>
                      {s.units} units · {s.topics} topic{s.topics === 1 ? "" : "s"} live
                    </span>
                    <ArrowRight className="h-4 w-4 text-course transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              </li>
            )
          })}
          <li className="rounded-2xl border border-dashed border-border p-5 text-sm leading-relaxed text-muted-foreground">
            <p className="flex items-center gap-2 font-bold text-foreground">
              <Presentation className="h-4 w-4 text-primary" aria-hidden="true" /> Teaching from the projector?
            </p>
            <p className="mt-2">
              Press <kbd className="rounded border border-border bg-muted px-1 font-mono">/</kbd> to search, turn on <strong className="text-foreground">Projector</strong> for
              bigger text, and use the section bar on each topic to jump between the six parts.
            </p>
          </li>
        </ul>
      </section>

      {/* Flagship interactives */}
      <section className="border-y border-border bg-card/60" aria-labelledby="labs-heading">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 id="labs-heading" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            <Gamepad2 className="h-7 w-7 text-sec-try" aria-hidden="true" /> Flagship interactive labs
          </h2>
          <p className="mt-1 text-muted-foreground">Built-in mini-apps that work in light and dark mode, on a projector or a phone.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FLAGSHIPS.map((f) => {
              const ctx = getTopicContext(f.topicId)
              if (!ctx) return null
              return (
                <li key={f.topicId}>
                  <TopicCard
                    t={{
                      id: ctx.topic.id,
                      title: f.widget,
                      teaser: f.blurb,
                      level: ctx.topic.level,
                      tryMode: ctx.topic.tryItOut.mode,
                      courseId: ctx.course.id,
                      eyebrow: `${ctx.course.code} · ${ctx.topic.title}`,
                    }}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6">
        <Search className="mx-auto h-6 w-6 text-muted-foreground" aria-hidden="true" />
        <p className="mt-3 text-muted-foreground">
          Every topic box has the same six parts: <strong className="text-foreground">Why Learn This?</strong>, <strong className="text-foreground">The Core Math</strong>,{" "}
          <strong className="text-foreground">Everyday Civilian Life</strong>, <strong className="text-foreground">Careers &amp; Industry</strong>,{" "}
          <strong className="text-foreground">The Math in Action</strong> and <strong className="text-foreground">Try It Out</strong>.
        </p>
      </section>
    </div>
  )
}
