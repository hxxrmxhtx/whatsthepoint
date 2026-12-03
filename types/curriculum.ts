/**
 * What's the Point? — curriculum type system.
 *
 * Hierarchy: Course → Unit → Topic Box.
 * Every Topic Box carries the six mandatory sections:
 *   1. whyLearn       — "Why Learn This?"
 *   2. coreMath       — "The Core Math"
 *   3. civilian       — "Everyday Civilian Life"
 *   4. careers        — "Careers & Industry"
 *   5. mathInAction   — "The Math in Action" (problem + step-by-step solution)
 *   6. tryItOut       — "Try It Out" (widget | curated activity | desmos)
 *
 * Depth rules are enforced at build time by lib/validate.ts.
 */

export type CourseId = "mth1w" | "mpm2d" | "mcr3u" | "mhf4u" | "mcv4u" | "mdm4u" | "general"

export type TopicLevel = "core" | "enriched"

/* ---------- Section 1: Why Learn This? ---------- */
export interface HookQA {
  /** Curiosity-driven, concrete question. */
  q: string
  /** Punchy, specific answer (no "math helps you think" filler). */
  a: string
}

/* ---------- Section 2: The Core Math ---------- */
export interface Formula {
  label: string
  /** KaTeX-compatible LaTeX (rendered display-mode). */
  latex: string
  note?: string
}

export interface CoreMath {
  /** 2–4 sentence conceptual explanation. Inline math may use $...$ delimiters. */
  summary: string
  formulas: Formula[]
  /** Short "remember this" bullets. Inline $...$ allowed. */
  keyIdeas: string[]
}

/* ---------- Section 3: Everyday Civilian Life ---------- */
export interface CivilianScenario {
  title: string
  /** Relatable situation with real numbers. Inline $...$ allowed. */
  scenario: string
  /** Optional quick stat chips, e.g. { label: "Monthly fee", value: "$15" } */
  figures?: { label: string; value: string }[]
  takeaway: string
}

/* ---------- Section 4: Careers & Industry ---------- */
export interface Career {
  title: string
  /** 1–2 sentences on how this role uses THIS topic. */
  description: string
  /** Optional sector tag shown as a badge. */
  sector?: string
}

/* ---------- Section 5: The Math in Action ---------- */
export interface SolutionStep {
  /** Plain-language step. Inline $...$ allowed. */
  text: string
  /** Optional display-mode LaTeX line under the step. */
  latex?: string
}

export interface MathInAction {
  /** Exam-style word problem. Inline $...$ allowed. */
  problem: string
  /** Optional sub-parts (a), (b), ... */
  parts?: string[]
  steps: SolutionStep[]
  /** Final, boxed answer in a sentence. Inline $...$ allowed. */
  answer: string
}

/* ---------- Section 6: Try It Out (polymorphic) ---------- */
export type WidgetId =
  | "coordinate-battleship"
  | "break-even-simulator"
  | "compound-interest-lab"
  | "trig-height-clinometer"
  | "vector-crosswind-sim"
  | "probability-lab"
  | "poll-rigging-lab"
  | "chart-truth-lab"
  | "mean-median-lab"
  | "dice-experiment-lab"
  | "can-design-studio"
  | "tv-size-checker"
  | "prime-sieve"
  | "factor-lab"
  | "projectile-launch"
  | "quadratic-optimizer"
  | "triangle-lab"
  | "function-machine"
  | "decay-lab"
  | "log-guess"
  | "unit-circle-lab"
  | "sinusoid-lab"
  | "amortization-xray"
  | "zero-builder"
  | "division-machine"
  | "rational-lab"
  | "wave-mixer"
  | "log-scale-lab"
  | "rate-lab"
  | "limit-explorer"
  | "slope-tracer"
  | "optimization-studio"
  | "motion-lab"
  | "vector-product-lab"
  | "counting-lab"
  | "fair-game-lab"
  | "spread-lab"
  | "normal-lab"
  | "regression-lab"
  | "number-sense-lab"
  | "algebra-lab"
  | "representation-lab"
  | "scale-factor-lab"
  | "accumulation-tank"
  | "media-literacy-lab"
  | "fee-detective"
  | "reasoning-lab"

/** Per-widget configuration, strongly typed per widget id. */
export interface WidgetConfigMap {
  "coordinate-battleship": { mode?: "coordinates" | "distance" | "midpoint"; gridSize?: number }
  "break-even-simulator": {
    scenario?: string
    fixedCost?: number
    pricePerUnit?: number
    costPerUnit?: number
    unitLabel?: string
  }
  "compound-interest-lab": {
    principal?: number
    ratePercent?: number
    years?: number
    monthlyContribution?: number
    startTab?: "growth" | "early-vs-late" | "debt"
  }
  "trig-height-clinometer": { mode?: "elevation" | "depression"; targetName?: string }
  "vector-crosswind-sim": { windSpeed?: number; windFromDeg?: number; airspeed?: number }
  "probability-lab": { startTab?: "monty" | "galton" | "password" }
  "poll-rigging-lab": { sampleSize?: number; startTab?: "sample" | "wording" }
  "chart-truth-lab": { startTab?: "axis" | "type" }
  "mean-median-lab": { startTab?: "salaries" | "grades" }
  "dice-experiment-lab": { startTab?: "mystery" | "sums" }
  "can-design-studio": { volume?: number }
  "tv-size-checker": { diagonal?: number; cabinetWidthCm?: number; cabinetHeightCm?: number }
  "prime-sieve": { startTab?: "sieve" | "goldbach" | "gcf" }
  "factor-lab": { startTab?: "expand" | "lockpick" | "square" }
  "projectile-launch": { speed?: number; angle?: number; height?: number }
  "quadratic-optimizer": { startTab?: "tickets" | "fence" }
  "triangle-lab": { startTab?: "shadow" | "ssa" | "sine" | "cosine" }
  "function-machine": { startTab?: "vending" | "cipher" }
  "decay-lab": { startTab?: "caffeine" | "carbon" | "doubling" }
  "log-guess": { max?: number }
  "unit-circle-lab": { startTab?: "dial" | "quiz"; radians?: boolean }
  "sinusoid-lab": { startTab?: "ferris" | "tides" }
  "amortization-xray": { startTab?: "mortgage" | "salary" }
  "zero-builder": { startTab?: "build" | "mystery"; a?: number }
  "division-machine": { startTab?: "divide" | "factor"; coeffs?: number[]; c?: number }
  "rational-lab": { startTab?: "tank" | "cost" }
  "wave-mixer": { startTab?: "cancel" | "beats" }
  "log-scale-lab": { startTab?: "richter" | "decibel" | "ph" }
  "rate-lab": { fn?: "ball" | "money" | "tide" | "medicine"; a?: number }
  "limit-explorer": { fn?: "hole" | "jump" | "asymptote" | "infinity" | "sinx" }
  "slope-tracer": { startTab?: "trace" | "guess"; fn?: "square" | "cubic" | "sin" | "exp" | "ln" }
  "optimization-studio": { startTab?: "box" | "pipeline" }
  "motion-lab": { preset?: "car" | "ball" | "spring" }
  "vector-product-lab": { startTab?: "dot" | "cross" }
  "counting-lab": { startTab?: "anagram" | "grid" | "lottery" }
  "fair-game-lab": { startTab?: "carnival" | "insurance" }
  "spread-lab": { startTab?: "deviation" | "boxplot" }
  "normal-lab": { startTab?: "area" | "compare" | "ci" | "clt" }
  "regression-lab": { startTab?: "guess" | "fit"; dataset?: "study" | "icecream" | "car" }
  "number-sense-lab": { startTab?: "bedmas" | "buzzer" | "units" }
  "algebra-lab": { startTab?: "rearrange" | "myths" }
  "representation-lab": { story?: "plan" | "ball" | "savings" | "coffee" }
  "scale-factor-lab": { startTab?: "statue" | "pizza" }
  "accumulation-tank": { start?: number }
  "media-literacy-lab": { startTab?: "headlines" | "gurus" }
  "fee-detective": { startTab?: "card" | "fees" }
  "reasoning-lab": { startTab?: "conjecture" | "marker" }
}

export type WidgetTryItOut = {
  [K in WidgetId]: {
    mode: "interactive-widget"
    widget: K
    title: string
    /** One-sentence mission telling students what to do. */
    mission: string
    /** 2–4 escalating challenges. */
    challenges: string[]
    config?: WidgetConfigMap[K]
  }
}[WidgetId]

export type ActivityProvider =
  | "PhET"
  | "GeoGebra"
  | "Seeing Theory"
  | "NRICH"
  | "Desmos Classroom"
  | "Blockly Games"
  | "CEMC"
  | "CODAP"
  | "FCAC (Canada.ca)"
  | "Bank of Canada"
  | "Euclidea"
  | "Rossman/Chance Applets"
  | "Gapminder"
  | "Our World in Data"
  | "Mathigon"
  | "Explained Visually"

export interface CuratedActivityTryItOut {
  mode: "curated-activity"
  provider: ActivityProvider
  title: string
  /** Canonical launch URL (opens in a new tab). */
  url: string
  /** Only set when the provider explicitly permits iframe embedding. */
  embedUrl?: string
  mission: string
  challenges: string[]
  /** e.g. "8–12 min" */
  timeEstimate: string
}

export interface DesmosExpression {
  id: string
  latex: string
  color?: "blue" | "red" | "green" | "purple" | "orange" | "black"
  /** Slider bounds for "a=1" style expressions. */
  slider?: { min: number; max: number; step: number }
  hidden?: boolean
  label?: string
  showLabel?: boolean
  pointStyle?: "POINT" | "OPEN" | "CROSS"
  lineStyle?: "SOLID" | "DASHED" | "DOTTED"
}

export interface DesmosBounds {
  left: number
  right: number
  bottom: number
  top: number
}

export interface DesmosTryItOut {
  mode: "desmos"
  title: string
  mission: string
  challenges: string[]
  expressions: DesmosExpression[]
  /** REQUIRED: guaranteed framing so the key features are on screen. */
  bounds: DesmosBounds
  /**
   * Keep 1:1 axis scaling (needed for circles / perpendicular lines to LOOK right).
   * The requested bounds box is always kept fully visible; one axis is widened to match the canvas aspect.
   */
  squareAxes?: boolean
}

export type TryItOut = WidgetTryItOut | CuratedActivityTryItOut | DesmosTryItOut

/* ---------- Topic Box ---------- */
export interface Topic {
  /** Globally unique, URL-safe slug, e.g. "mpm2d-distance-formula". */
  id: string
  title: string
  /** Hook question shown on the card. */
  teaser: string
  level: TopicLevel
  tags: string[]
  /** Indices into the parent unit's `expectations` that this topic covers. */
  covers: number[]
  /** Title of the legacy topic this box replaces/expands, if any. */
  migratedFrom?: string

  whyLearn: HookQA[]
  coreMath: CoreMath
  civilian: CivilianScenario
  careers: Career[]
  mathInAction: MathInAction
  tryItOut: TryItOut
}

/** Authoring shape inside course files (ids injected by the registry). */
export type TopicInput = Topic

export interface Unit {
  /** e.g. "mth1w-u2" */
  id: string
  /** null for Enriched / Extension units. */
  number: number | null
  title: string
  kind: TopicLevel
  /** One-line "Unit Motivation Overview" for the projector. */
  motivation: string
  /** Curriculum expectations from Ontario_Math_Grades9-12_Topics.pdf. */
  expectations: string[]
  topics: Topic[]
}

export interface Course {
  id: CourseId
  code: string
  name: string
  /** Display grade, e.g. "Grade 9" or "Grades 9–12". */
  grade: string
  /** Short tab label, e.g. "MTH1W (Gr 9)". */
  tabLabel: string
  pathway: string
  description: string
  units: Unit[]
}

/** Lightweight shape passed to client search. */
export interface SearchEntry {
  id: string
  title: string
  teaser: string
  courseId: CourseId
  courseCode: string
  unitTitle: string
  unitLabel: string
  level: TopicLevel
  tags: string[]
  tryMode: TryItOut["mode"]
}
