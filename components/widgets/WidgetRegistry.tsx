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
}

export function RenderWidget<K extends WidgetId>({ id, config }: { id: K; config?: WidgetConfigMap[K] }) {
  const Comp = WIDGETS[id].component as ComponentType<WidgetConfigMap[K]>
  return <Comp {...((config ?? {}) as WidgetConfigMap[K])} />
}
