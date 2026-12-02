"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

/* ---------------- Tab 1: vending machines (function or not?) ---------------- */

interface Machine {
  name: string
  buttons: string[]
  /** each button maps to one or more possible snacks; more than one = not a function */
  map: Record<string, string[]>
  isFunction: boolean
  why: string
}

const MACHINES: Machine[] = [
  {
    name: "Machine 1",
    buttons: ["A1", "A2", "A3", "A4"],
    map: { A1: ["Chips"], A2: ["Pretzels"], A3: ["Granola bar"], A4: ["Cookies"] },
    isFunction: true,
    why: "Every button always gives the same single snack. One input → exactly one output: a function.",
  },
  {
    name: "Machine 2",
    buttons: ["B1", "B2", "B3", "B4"],
    map: { B1: ["Water"], B2: ["Water"], B3: ["Juice"], B4: ["Iced tea"] },
    isFunction: true,
    why: "B1 and B2 both give water, but that's allowed. Different inputs may share an output. Each input still has exactly one output: a function.",
  },
  {
    name: "Machine 3",
    buttons: ["C1", "C2", "C3", "C4"],
    map: { C1: ["Gum"], C2: ["Mints"], C3: ["Gum"], C4: ["Chips", "Candy bar"] },
    isFunction: false,
    why: "C4 sometimes gives chips and sometimes a candy bar. One input with two possible outputs breaks the rule: not a function. On a graph, that's a vertical line hitting two points.",
  },
  {
    name: "Machine 4",
    buttons: ["D1", "D2", "D3"],
    map: { D1: ["Popcorn", "Nachos"], D2: ["Soda"], D3: ["Soda"] },
    isFunction: false,
    why: "D1 gives two different snacks for the same button, so the machine is a relation, but not a function.",
  },
]

function Vending() {
  const [mi, setMi] = useState(0)
  const [log, setLog] = useState<{ b: string; s: string }[]>([])
  const [verdict, setVerdict] = useState<boolean | null>(null)
  const m = MACHINES[mi]

  const press = (b: string) => {
    const opts = m.map[b]
    const s = opts[Math.floor(Math.random() * opts.length)]
    setLog((l) => [...l.slice(-19), { b, s }])
  }
  const pairs = useMemo(() => {
    const seen = new Map<string, Set<string>>()
    log.forEach(({ b, s }) => {
      if (!seen.has(b)) seen.set(b, new Set())
      seen.get(b)!.add(s)
    })
    return seen
  }, [log])
  const outputs = [...new Set(Object.values(m.map).flat())]
  const switchTo = (i: number) => {
    setMi(i)
    setLog([])
    setVerdict(null)
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A function is a machine where every input gives <strong className="text-foreground">exactly one</strong> output. Press each button a few times, watch the mapping
        diagram, then decide: is this machine a function?
      </p>
      <Segmented label="Machine" value={String(mi)} onChange={(v) => switchTo(Number(v))} options={MACHINES.map((x, i) => ({ value: String(i), label: x.name }))} />
      <div className="grid gap-4 md:grid-cols-[minmax(0,240px)_1fr]">
        <div className="rounded-xl border border-border bg-card p-3">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Press a button</p>
          <div className="grid grid-cols-2 gap-2">
            {m.buttons.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => press(b)}
                className="h-12 rounded-lg border-2 border-primary/40 bg-primary-soft font-mono text-lg font-black text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {b}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Last result: {log.length ? `${log[log.length - 1].b} → ${log[log.length - 1].s}` : "—"}</p>
        </div>
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox="0 0 420 220" className="h-auto w-full" role="img" aria-label="Mapping diagram from buttons to snacks">
            <ellipse cx="90" cy="110" rx="70" ry="100" fill="none" stroke="var(--viz-axis)" />
            <ellipse cx="330" cy="110" rx="80" ry="100" fill="none" stroke="var(--viz-axis)" />
            <text x="90" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--viz-axis)">Inputs (domain)</text>
            <text x="330" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--viz-axis)">Outputs (range)</text>
            {m.buttons.map((b, i) => {
              const y = 40 + (i * 140) / Math.max(m.buttons.length - 1, 1)
              return (
                <g key={b}>
                  {[...(pairs.get(b) ?? [])].map((s) => {
                    const j = outputs.indexOf(s)
                    const y2 = 40 + (j * 140) / Math.max(outputs.length - 1, 1)
                    const multi = (pairs.get(b)?.size ?? 0) > 1
                    return <line key={s} x1="112" y1={y} x2="272" y2={y2} stroke={multi ? "var(--danger)" : "var(--viz-1)"} strokeWidth={multi ? 3 : 2} markerEnd="url(#arr)" />
                  })}
                  <text x="90" y={y + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--foreground)">{b}</text>
                </g>
              )
            })}
            {outputs.map((s, j) => (
              <text key={s} x="330" y={40 + (j * 140) / Math.max(outputs.length - 1, 1) + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--foreground)">
                {s}
              </text>
            ))}
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="var(--viz-axis)" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-foreground">Verdict:</span>
        <Btn variant="secondary" onClick={() => setVerdict(true)} disabled={!log.length}>It's a function</Btn>
        <Btn variant="secondary" onClick={() => setVerdict(false)} disabled={!log.length}>Not a function</Btn>
      </div>
      {verdict !== null && <Feedback tone={verdict === m.isFunction ? "good" : "bad"}>{verdict === m.isFunction ? "Correct. " : "Not quite. "}{m.why}</Feedback>}
    </div>
  )
}

/* ---------------- Tab 2: inverse cipher ---------------- */

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

function Cipher() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(5)
  const [msg, setMsg] = useState("MEET AT NOON")
  const [broken, setBroken] = useState(false)
  const f = (x: number) => (broken ? (x - 13) ** 2 : a * x + b)
  const clean = msg.toUpperCase().replace(/[^A-Z ]/g, "").slice(0, 24)
  const nums = clean.split("").map((c) => (c === " " ? null : letters.indexOf(c) + 1))
  const coded = nums.map((n) => (n === null ? null : f(n)))
  const decode = (y: number): string => {
    if (broken) {
      const xs = [13 - Math.sqrt(y), 13 + Math.sqrt(y)].filter((x) => x >= 1 && x <= 26 && Number.isInteger(x))
      const uniq = [...new Set(xs)]
      return uniq.length === 1 ? letters[uniq[0] - 1] : uniq.map((x) => letters[x - 1]).join("/")
    }
    const x = (y - b) / a
    return letters[x - 1] ?? "?"
  }
  const decoded = coded.map((y) => (y === null ? " " : decode(y))).join("")
  const ambiguous = broken && coded.some((y) => y !== null && y > 0)

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Turn each letter into a number (A = 1 … Z = 26), then encrypt it with a function. To read the message, your friend applies the <strong className="text-foreground">inverse
        function</strong>, which undoes every step in reverse order.
      </p>
      <label className="block text-sm font-medium text-foreground">
        Secret message
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          className="mt-1 block h-10 w-full max-w-md rounded-lg border border-border bg-card px-3 font-mono uppercase text-foreground outline-none focus:border-primary"
        />
      </label>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="ci-a" label="Multiply by a" value={a} min={2} max={9} step={1} onChange={setA} />
        <Slider id="ci-b" label="Then add b" value={b} min={0} max={20} step={1} onChange={setB} />
      </div>
      <label className="flex items-center gap-2 text-sm text-foreground">
        <input type="checkbox" checked={broken} onChange={(e) => setBroken(e.target.checked)} className="size-4 accent-[var(--primary)]" />
        Use the broken cipher f(x) = (x − 13)² instead
      </label>
      <div className="grid gap-2 md:grid-cols-2">
        <Stat label="Encryption" value={broken ? "f(x) = (x − 13)²" : `f(x) = ${a}x + ${b}`} />
        <Stat label="Decryption (inverse)" value={broken ? "no single inverse!" : `f⁻¹(x) = (x − ${b}) ÷ ${a}`} tone={broken ? "bad" : "good"} />
      </div>
      <div className="space-y-2 rounded-xl border border-border bg-card p-3 font-mono text-sm">
        <p className="text-muted-foreground">Letters → numbers: <span className="text-foreground">{nums.map((n) => (n === null ? "·" : n)).join(" ")}</span></p>
        <p className="text-muted-foreground">Encrypted (sent): <span className="font-bold text-primary">{coded.map((n) => (n === null ? "·" : n)).join(" ")}</span></p>
        <p className="text-muted-foreground">Decrypted by friend: <span className={cn("font-bold", ambiguous ? "text-danger" : "text-success")}>{decoded}</span></p>
      </div>
      <Feedback tone={ambiguous ? "bad" : "good"}>
        {ambiguous
          ? "The broken cipher sends A (1) and Y (25) to the same number, 144. It isn't one-to-one, so its inverse isn't a function, and your friend can't tell which letter you meant."
          : `Each letter gives a different code, so f is one-to-one and has an inverse. Undo “× ${a}, then + ${b}” by doing “− ${b}, then ÷ ${a}”.`}
      </Feedback>
    </div>
  )
}

export default function FunctionMachine(cfg: WidgetConfigMap["function-machine"]) {
  const [tab, setTab] = useState<"vending" | "cipher">(cfg.startTab ?? "vending")
  return (
    <div className="space-y-4">
      <Segmented
        label="Function machine mode"
        value={tab}
        onChange={setTab}
        options={[
          { value: "vending", label: "Function or not?" },
          { value: "cipher", label: "Inverse cipher" },
        ]}
      />
      {tab === "vending" ? <Vending /> : <Cipher />}
    </div>
  )
}
