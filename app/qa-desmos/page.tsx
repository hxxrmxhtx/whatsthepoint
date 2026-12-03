import type { Metadata } from "next"
import { allTopicContexts } from "@/data"
import { DesmosAudit } from "./DesmosAudit"

export const metadata: Metadata = { title: "Desmos QA", robots: { index: false, follow: false } }

export default function Page() {
  const items = allTopicContexts()
    .filter((c) => c.topic.tryItOut.mode === "desmos")
    .map((c) => {
      const t = c.topic.tryItOut as Extract<typeof c.topic.tryItOut, { mode: "desmos" }>
      return { id: c.topic.id, expressions: t.expressions, bounds: t.bounds, squareAxes: !!t.squareAxes }
    })
  return <DesmosAudit items={items} />
}
