# What's the Point? 🎯

Ontario Grades 9–12 math motivation platform: real-world hooks, careers, exam-style problems and hands-on interactives for **MTH1W → MPM2D → MCR3U → MHF4U → MCV4U → MDM4U**, plus **General Foundations**.

```bash
npm install
npm run dev            # http://localhost:3000
npm run validate:data  # quality-gate every Topic Box (also runs during build)
npm run typecheck
npm run build          # static export of every course + topic page
```

Stack: Next.js 16 (App Router, fully static) · React 19 · Tailwind CSS v4 · next-themes · KaTeX · lucide-react.

## Architecture

```
types/curriculum.ts                 Strict types: Course → Unit → Topic (6 sections) + polymorphic TryItOut
data/courses/<course>.ts            One file per course: units + PDF curriculum expectations
data/topics/<course>/unit-N-*.ts    Topic Boxes, one file per unit (anti-monolith)
data/index.ts                       Ordered COURSES registry, topic lookup, search index
lib/validate.ts                     Build-time quality gate (depth rules + KaTeX parse + Desmos bounds)
components/widgets/WidgetRegistry   Code-split registry of built-in interactive widgets
components/tryitout/                TryItOut renderer: interactive-widget | curated-activity | desmos
components/topic/                   TopicBox (server) + client islands (hooks, solution, section nav)
app/                                /  ·  /course/[courseId]  ·  /topic/[topicId]
```

### Theme system
- `next-themes` with `attribute="class"`, `defaultTheme="system"`, `storageKey="wtp-theme"`. A blocking script sets `<html class>` before paint (no flash).
- `<html suppressHydrationWarning>`.
- Tailwind v4 dark variant: `@custom-variant dark (&:where(.dark, .dark *))`, which matches `<html>` itself.
- **Only semantic tokens** (`bg-card`, `text-muted-foreground`, `--sec-*`, `--viz-*`, `--course`). No hard-coded hex in components. Widgets draw SVG with `var(--viz-*)`, so they re-theme instantly.
- Desmos re-themes live via `updateSettings({ invertedColors })`.

### Adding a Topic Box
1. Add an object to the right `data/topics/<course>/unit-N-*.ts` file (create one and import it into `data/courses/<course>.ts` if needed).
2. Fill all six sections. Inline math in prose uses **⟦ … ⟧** (so `$5` never breaks); formulas use LaTeX via ``String.raw`...` ``. Missions and challenges are plain Unicode text.
3. Set `covers` to the indices of the unit expectations it teaches (drives the coverage checklist on course pages).
4. `npm run validate:data`. The build fails on shallow content, broken LaTeX or empty Desmos bounds.

### Try It Out modes
| Mode | When to use | Notes |
|---|---|---|
| `interactive-widget` | A built-in mini-app teaches it best | `widget` id + typed `config` (see `WidgetConfigMap`) |
| `curated-activity` | A vetted external sim (PhET, GeoGebra, Seeing Theory, Blockly…) | `embedUrl` only when the provider allows iframes; always has a Launch link |
| `desmos` | Only when manipulating a live graph is the best demo | `bounds` required and validated; `squareAxes: true` for circles and perpendicular lines |

### Adding a widget
Create `components/widgets/MyWidget.tsx`, add its id to `WidgetId` + `WidgetConfigMap` in `types/curriculum.ts`, register it in `WidgetRegistry.tsx`. TypeScript then enforces correct `config` in every topic that uses it.

See `docs/PHASE_CHECKLIST.md` for the unit-by-unit status and the Phase 2 plan.
