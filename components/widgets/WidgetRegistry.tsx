"use client"

import dynamic from "next/dynamic"
import type { ComponentType } from "react"
import type { WidgetConfigMap, WidgetId } from "@/types/curriculum"

function Loading() {
  return (
    <div className="grid h-72 place-items-center rounded-xl border border-dashed border-border bg-muted/40 text-sm text-muted-foreground">
      Loading interactive…
    </div>
  )
}

/**
 * Central widget registry. Each widget is code-split and client-only
 * (they use randomness + animation, so SSR would cause hydration mismatches).
 * To add a widget: create the component, add its id to WidgetId + WidgetConfigMap
 * in types/curriculum.ts, and register it here. TypeScript enforces the rest.
 */
export const WIDGETS: { [K in WidgetId]: { name: string; component: ComponentType<WidgetConfigMap[K]> } } = {
  "coordinate-battleship": {
    name: "Coordinate Battleship",
    component: dynamic(() => import("./CoordinateBattleship"), { ssr: false, loading: Loading }),
  },
  "break-even-simulator": {
    name: "Break-Even Simulator",
    component: dynamic(() => import("./BreakEvenSimulator"), { ssr: false, loading: Loading }),
  },
  "compound-interest-lab": {
    name: "Compound Interest Lab",
    component: dynamic(() => import("./CompoundInterestLab"), { ssr: false, loading: Loading }),
  },
  "trig-height-clinometer": {
    name: "Clinometer Height Finder",
    component: dynamic(() => import("./TrigHeightClinometer"), { ssr: false, loading: Loading }),
  },
  "vector-crosswind-sim": {
    name: "Crosswind Landing Simulator",
    component: dynamic(() => import("./VectorCrosswindSim"), { ssr: false, loading: Loading }),
  },
  "probability-lab": {
    name: "Probability Lab: Monty Hall · Galton · Passwords",
    component: dynamic(() => import("./ProbabilityGaltonMontyLab"), { ssr: false, loading: Loading }),
  },
  "poll-rigging-lab": {
    name: "Poll-Rigging Lab",
    component: dynamic(() => import("./PollRiggingLab"), { ssr: false, loading: Loading }),
  },
  "chart-truth-lab": {
    name: "Chart Truth Lab",
    component: dynamic(() => import("./ChartTruthLab"), { ssr: false, loading: Loading }),
  },
  "mean-median-lab": {
    name: "Mean vs Median Lab",
    component: dynamic(() => import("./MeanMedianLab"), { ssr: false, loading: Loading }),
  },
  "dice-experiment-lab": {
    name: "Loaded-Die Inspector",
    component: dynamic(() => import("./DiceExperimentLab"), { ssr: false, loading: Loading }),
  },
  "can-design-studio": {
    name: "Soda-Can Design Studio",
    component: dynamic(() => import("./CanDesignStudio"), { ssr: false, loading: Loading }),
  },
  "tv-size-checker": {
    name: "TV Size Mythbuster",
    component: dynamic(() => import("./TvSizeChecker"), { ssr: false, loading: Loading }),
  },
  "prime-sieve": {
    name: "Prime Sieve & Factor Lab",
    component: dynamic(() => import("./PrimeSieve"), { ssr: false, loading: Loading }),
  },
  "factor-lab": {
    name: "Factor Lab",
    component: dynamic(() => import("./FactorLab"), { ssr: false, loading: Loading }),
  },
  "projectile-launch": {
    name: "Projectile Launch Challenge",
    component: dynamic(() => import("./ProjectileLaunch"), { ssr: false, loading: Loading }),
  },
  "quadratic-optimizer": {
    name: "Quadratic Optimizer",
    component: dynamic(() => import("./QuadraticOptimizer"), { ssr: false, loading: Loading }),
  },
  "triangle-lab": {
    name: "Triangle Lab",
    component: dynamic(() => import("./TriangleLab"), { ssr: false, loading: Loading }),
  },
  "function-machine": {
    name: "Function Machine",
    component: dynamic(() => import("./FunctionMachine"), { ssr: false, loading: Loading }),
  },
  "decay-lab": {
    name: "Exponential Decay Lab",
    component: dynamic(() => import("./DecayLab"), { ssr: false, loading: Loading }),
  },
  "log-guess": {
    name: "Logarithm Guessing Game",
    component: dynamic(() => import("./LogGuess"), { ssr: false, loading: Loading }),
  },
  "unit-circle-lab": {
    name: "Unit Circle Lab",
    component: dynamic(() => import("./UnitCircleLab"), { ssr: false, loading: Loading }),
  },
  "sinusoid-lab": {
    name: "Sinusoid Lab",
    component: dynamic(() => import("./SinusoidLab"), { ssr: false, loading: Loading }),
  },
  "amortization-xray": {
    name: "Mortgage & Series X-Ray",
    component: dynamic(() => import("./AmortizationXray"), { ssr: false, loading: Loading }),
  },
  "zero-builder": {
    name: "Polynomial Zero Builder",
    component: dynamic(() => import("./ZeroBuilder"), { ssr: false, loading: Loading }),
  },
  "division-machine": {
    name: "Division Machine",
    component: dynamic(() => import("./DivisionMachine"), { ssr: false, loading: Loading }),
  },
  "rational-lab": {
    name: "Rational Function Lab",
    component: dynamic(() => import("./RationalLab"), { ssr: false, loading: Loading }),
  },
  "wave-mixer": {
    name: "Wave Mixer",
    component: dynamic(() => import("./WaveMixer"), { ssr: false, loading: Loading }),
  },
  "log-scale-lab": {
    name: "Log Scale Lab",
    component: dynamic(() => import("./LogScaleLab"), { ssr: false, loading: Loading }),
  },
  "rate-lab": {
    name: "Rate of Change Lab",
    component: dynamic(() => import("./RateLab"), { ssr: false, loading: Loading }),
  },
  "limit-explorer": {
    name: "Limit Explorer",
    component: dynamic(() => import("./LimitExplorer"), { ssr: false, loading: Loading }),
  },
  "slope-tracer": {
    name: "Slope Tracer",
    component: dynamic(() => import("./SlopeTracer"), { ssr: false, loading: Loading }),
  },
  "optimization-studio": {
    name: "Optimization Studio",
    component: dynamic(() => import("./OptimizationStudio"), { ssr: false, loading: Loading }),
  },
  "motion-lab": {
    name: "Motion Lab",
    component: dynamic(() => import("./MotionLab"), { ssr: false, loading: Loading }),
  },
  "vector-product-lab": {
    name: "Vector Product Lab",
    component: dynamic(() => import("./VectorProductLab"), { ssr: false, loading: Loading }),
  },
  "counting-lab": {
    name: "Counting Lab: Anagrams · Grid Routes · Lottery Odds",
    component: dynamic(() => import("./CountingLab"), { ssr: false, loading: Loading }),
  },
  "fair-game-lab": {
    name: "Expected Value Lab: Fun-Fair Wheel · Phone Insurance",
    component: dynamic(() => import("./FairGameLab"), { ssr: false, loading: Loading }),
  },
  "spread-lab": {
    name: "Spread Lab: Standard Deviation · Histogram & Box Plot",
    component: dynamic(() => import("./SpreadLab"), { ssr: false, loading: Loading }),
  },
  "normal-lab": {
    name: "Normal Lab: Areas · z-Scores · Confidence Intervals · CLT",
    component: dynamic(() => import("./NormalLab"), { ssr: false, loading: Loading }),
  },
  "regression-lab": {
    name: "Regression Lab: Guess r · Fit the Line",
    component: dynamic(() => import("./RegressionLab"), { ssr: false, loading: Loading }),
  },
  "number-sense-lab": {
    name: "Number Sense Lab: Order of Operations · Estimation · Units",
    component: dynamic(() => import("./NumberSenseLab"), { ssr: false, loading: Loading }),
  },
  "algebra-lab": {
    name: "Algebra Lab: Formula Rearranger · Myth Buster",
    component: dynamic(() => import("./AlgebraLab"), { ssr: false, loading: Loading }),
  },
  "representation-lab": {
    name: "Function Rosetta Stone: Words · Table · Graph · Equation",
    component: dynamic(() => import("./RepresentationLab"), { ssr: false, loading: Loading }),
  },
  "scale-factor-lab": {
    name: "Scale Factor Lab: Giant Statue · Pizza Deal",
    component: dynamic(() => import("./ScaleFactorLab"), { ssr: false, loading: Loading }),
  },
  "accumulation-tank": {
    name: "Rate vs Accumulation Tank",
    component: dynamic(() => import("./AccumulationTank"), { ssr: false, loading: Loading }),
  },
  "media-literacy-lab": {
    name: "Media Literacy Lab: Headline Flaws · Coin-Flip Gurus",
    component: dynamic(() => import("./MediaLiteracyLab"), { ssr: false, loading: Loading }),
  },
  "fee-detective": {
    name: "Borrowing Lab: Credit Cards · Hidden Fees",
    component: dynamic(() => import("./FeeDetective"), { ssr: false, loading: Loading }),
  },
  "reasoning-lab": {
    name: "Reasoning Lab: Conjectures · Be the Teacher",
    component: dynamic(() => import("./ReasoningLab"), { ssr: false, loading: Loading }),
  },
}

export function RenderWidget<K extends WidgetId>({ id, config }: { id: K; config?: WidgetConfigMap[K] }) {
  const Comp = WIDGETS[id].component as ComponentType<WidgetConfigMap[K]>
  return <Comp {...((config ?? {}) as WidgetConfigMap[K])} />
}
