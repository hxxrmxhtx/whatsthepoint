import { Gamepad2, LineChart, MonitorPlay, Sparkles } from "lucide-react"
import type { TryItOut } from "@/types/curriculum"
import { cn } from "@/lib/utils"

export function LevelBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-warning/40 bg-warning/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-warning",
        className,
      )}
    >
      <Sparkles className="h-3 w-3" aria-hidden="true" /> Enriched / AP
    </span>
  )
}

const TRY = {
  "interactive-widget": { label: "Interactive", Icon: Gamepad2 },
  "curated-activity": { label: "Activity", Icon: MonitorPlay },
  desmos: { label: "Live graph", Icon: LineChart },
} as const

export function TryModeBadge({ mode, compact }: { mode: TryItOut["mode"]; compact?: boolean }) {
  const { label, Icon } = TRY[mode]
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
      <Icon className="h-3 w-3" aria-hidden="true" />
      {!compact || mode !== "desmos" ? label : "Graph"}
    </span>
  )
}

export function CourseChip({ code, courseId, className }: { code: string; courseId: string; className?: string }) {
  return (
    <span
      data-course={courseId}
      className={cn("tint inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold text-course", className)}
      style={{ ["--tint" as string]: "var(--course)" }}
    >
      {code}
    </span>
  )
}
