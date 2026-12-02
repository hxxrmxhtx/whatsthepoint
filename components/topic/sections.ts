import { Briefcase, Coffee, FlaskConical, Gamepad2, Lightbulb, Sigma, type LucideIcon } from "lucide-react"

export interface SectionMeta {
  id: string
  n: number
  title: string
  short: string
  color: string // CSS var
  Icon: LucideIcon
}

export const SECTIONS: SectionMeta[] = [
  { id: "why", n: 1, title: "Why Learn This?", short: "Why", color: "var(--sec-why)", Icon: Lightbulb },
  { id: "core", n: 2, title: "The Core Math", short: "Core Math", color: "var(--sec-core)", Icon: Sigma },
  { id: "life", n: 3, title: "Everyday Civilian Life", short: "Everyday Life", color: "var(--sec-life)", Icon: Coffee },
  { id: "careers", n: 4, title: "Careers & Industry", short: "Careers", color: "var(--sec-career)", Icon: Briefcase },
  { id: "action", n: 5, title: "The Math in Action", short: "In Action", color: "var(--sec-action)", Icon: FlaskConical },
  { id: "try", n: 6, title: "Try It Out", short: "Try It Out", color: "var(--sec-try)", Icon: Gamepad2 },
]
