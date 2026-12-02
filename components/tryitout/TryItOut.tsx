"use client"

import { Clock, ExternalLink, Gamepad2, LineChart, MonitorPlay, Target } from "lucide-react"
import { useState } from "react"
import type { CuratedActivityTryItOut, TryItOut as TryItOutData } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { RenderWidget } from "@/components/widgets/WidgetRegistry"
import { DesmosGraph } from "./DesmosGraph"

const MODE_META = {
  "interactive-widget": { label: "Built-in interactive", Icon: Gamepad2 },
  "curated-activity": { label: "Curated activity", Icon: MonitorPlay },
  desmos: { label: "Live graph · Desmos", Icon: LineChart },
} as const

function Challenges({ items }: { items: string[] }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false))
  const count = done.filter(Boolean).length
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-bold text-foreground">Challenges</p>
        <span className="font-mono text-xs text-muted-foreground">
          {count}/{items.length} done
        </span>
      </div>
      <ol className="space-y-2">
        {items.map((c, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed">
              <input
                type="checkbox"
                checked={done[i]}
                onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                className="mt-1 h-4 w-4 shrink-0"
              />
              <span className={cn("text-muted-foreground", done[i] && "line-through opacity-70")}>
                <span className="mr-1 font-semibold text-foreground">{i + 1}.</span>
                {c}
              </span>
            </label>
          </li>
        ))}
      </ol>
    </div>
  )
}

function CuratedActivity({ data }: { data: CuratedActivityTryItOut }) {
  const [embedded, setEmbedded] = useState(false)
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{data.provider}</p>
          <p className="text-lg font-bold text-foreground">{data.title}</p>
          <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {data.timeEstimate}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.embedUrl && (
            <button
              type="button"
              onClick={() => setEmbedded((e) => !e)}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-semibold text-foreground hover:bg-muted"
            >
              <MonitorPlay className="h-4 w-4" aria-hidden="true" /> {embedded ? "Hide embed" : "Open here"}
            </button>
          )}
          <a
            href={data.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Launch activity <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      {embedded && data.embedUrl && (
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <iframe
            src={data.embedUrl}
            title={data.title}
            className="aspect-[4/3] w-full md:aspect-video"
            allow="fullscreen"
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-popups"
          />
        </div>
      )}
    </div>
  )
}

export function TryItOut({ data }: { data: TryItOutData }) {
  const meta = MODE_META[data.mode]
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
          <meta.Icon className="h-3.5 w-3.5" aria-hidden="true" /> {meta.label}
        </span>
        <h4 className="text-lg font-bold text-foreground">{data.title}</h4>
      </div>

      <div className="tint flex items-start gap-3 rounded-xl border p-4" style={{ ["--tint" as string]: "var(--sec-try)" }}>
        <Target className="mt-0.5 h-5 w-5 shrink-0 text-sec-try" aria-hidden="true" />
        <p className="text-[0.95rem] leading-relaxed text-foreground">
          <span className="font-bold text-sec-try">Mission: </span>
          {data.mission}
        </p>
      </div>

      {data.mode === "interactive-widget" && (
        <div className="rounded-2xl border border-border bg-background p-3 sm:p-5">
          <RenderWidget id={data.widget} config={data.config} />
        </div>
      )}
      {data.mode === "curated-activity" && <CuratedActivity data={data} />}
      {data.mode === "desmos" && <DesmosGraph expressions={data.expressions} bounds={data.bounds} label={data.title} squareAxes={data.squareAxes} />}

      <Challenges items={data.challenges} />
    </div>
  )
}
