"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

const sgn = (n: number) => (n < 0 ? `− ${Math.abs(n)}` : `+ ${n}`)
const term = (c: number, v: string, first = false) => {
  if (c === 0) return ""
  const abs = Math.abs(c)
  const body = `${abs === 1 && v ? "" : abs}${v}`
  if (first) return `${c < 0 ? "−" : ""}${body}`
  return ` ${c < 0 ? "−" : "+"} ${body}`
}
const poly = (a: number, b: number, c: number) => `${term(a, "x²", true)}${term(b, "x")}${term(c, "")}`.trim() || "0"

/* ---------------- Tab 1: area-model expander ---------------- */
function Expand() {
  const [p, setP] = useState(4)
  const [q, setQ] = useState(2)
  const [x, setX] = useState(6)
  const S = 22 // px per unit
  const W = (x + Math.max(p, 0)) * S
  const H = (x + Math.max(q, 0)) * S
  const neg = p < 0 || q < 0
  const tiles = [
    { label: "x²", w: x, h: x, fill: "var(--viz-1)", value: x * x },
    { label: `${p}x`, w: Math.abs(p), h: x, fill: "var(--viz-3)", value: p * x },
    { label: `${q}x`, w: x, h: Math.abs(q), fill: "var(--viz-4)", value: q * x },
    { label: `${p * q}`, w: Math.abs(p), h: Math.abs(q), fill: "var(--viz-2)", value: p * q },
  ]
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A room is (x {sgn(p)}) by (x {sgn(q)}) metres. Its area splits into four rectangles, and those four pieces are the four terms of the expansion.
      </p>
      <div className="grid gap-4 md:grid-cols-[minmax(0,360px)_1fr]">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          {neg ? (
            <div className="grid h-64 place-items-center p-4 text-center text-sm text-muted-foreground">
              With a negative number the “rectangle” has a piece taken away, which is hard to draw. Use the table on the right: the four products still give the four
              terms.
            </div>
          ) : (
            <svg viewBox={`-4 -4 ${W + 8} ${H + 8}`} className="h-auto max-h-80 w-full" role="img" aria-label="Area model of a binomial product">
              <rect x={0} y={0} width={x * S} height={x * S} fill={tiles[0].fill} opacity={0.3} stroke={tiles[0].fill} strokeWidth="2" />
              <rect x={x * S} y={0} width={p * S} height={x * S} fill={tiles[1].fill} opacity={0.3} stroke={tiles[1].fill} strokeWidth="2" />
              <rect x={0} y={x * S} width={x * S} height={q * S} fill={tiles[2].fill} opacity={0.3} stroke={tiles[2].fill} strokeWidth="2" />
              <rect x={x * S} y={x * S} width={p * S} height={q * S} fill={tiles[3].fill} opacity={0.3} stroke={tiles[3].fill} strokeWidth="2" />
              <text x={(x * S) / 2} y={(x * S) / 2 + 5} textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--foreground)">x²</text>
              {p > 0 && <text x={x * S + (p * S) / 2} y={(x * S) / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--foreground)">{p}x</text>}
              {q > 0 && <text x={(x * S) / 2} y={x * S + (q * S) / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--foreground)">{q}x</text>}
              {p > 0 && q > 0 && <text x={x * S + (p * S) / 2} y={x * S + (q * S) / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--foreground)">{p * q}</text>}
            </svg>
          )}
        </div>
        <div className="space-y-3">
          <Slider id="ex-p" label="First binomial: x + p" value={p} min={-6} max={8} step={1} onChange={setP} format={(v) => `p = ${v}`} />
          <Slider id="ex-q" label="Second binomial: x + q" value={q} min={-6} max={8} step={1} onChange={setQ} format={(v) => `q = ${v}`} />
          <Slider id="ex-x" label="Test value of x (to check)" value={x} min={1} max={10} step={1} onChange={setX} />
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full text-center font-mono text-sm">
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th className="p-2">×</th>
                  <th className="p-2">x</th>
                  <th className="p-2">{p}</th>
                </tr>
              </thead>
              <tbody className="text-foreground">
                <tr className="border-t border-border">
                  <th className="bg-muted p-2 text-muted-foreground">x</th>
                  <td className="p-2">x²</td>
                  <td className="p-2">{p}x</td>
                </tr>
                <tr className="border-t border-border">
                  <th className="bg-muted p-2 text-muted-foreground">{q}</th>
                  <td className="p-2">{q}x</td>
                  <td className="p-2">{p * q}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Feedback tone="info">
        (x {sgn(p)})(x {sgn(q)}) = {poly(1, p + q, p * q)}. Check with x = {x}: ({x + p})({x + q}) = {(x + p) * (x + q)} and {x * x} {sgn((p + q) * x)}{" "}
        {sgn(p * q)} = {x * x + (p + q) * x + p * q}. ✓
      </Feedback>
    </div>
  )
}

/* ---------------- Tab 2: factor-pair lockpick ---------------- */
function newLock(level: number) {
  const pick = () => {
    let v = 0
    while (v === 0) v = Math.floor(Math.random() * (level === 1 ? 9 : 13)) - (level === 1 ? 0 : 6)
    return v
  }
  const r = pick()
  const s = pick()
  const a = level === 3 ? [2, 3, 4, 6][Math.floor(Math.random() * 4)] : 1
  return { a, r, s }
}

function Lockpick() {
  const [level, setLevel] = useState(1)
  const [lock, setLock] = useState(() => newLock(1))
  const [m, setM] = useState("")
  const [n, setN] = useState("")
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [streak, setStreak] = useState(0)
  // ax² + bx + c where (ax + ?)... For a = 1: (x + r)(x + s). For a > 1: (ax + r)(x + s)
  const b = lock.a === 1 ? lock.r + lock.s : lock.r + lock.a * lock.s
  const c = lock.r * lock.s
  const ac = lock.a * c

  const check = () => {
    const mm = Number(m)
    const nn = Number(n)
    if (!Number.isFinite(mm) || !Number.isFinite(nn) || m === "" || n === "") return
    const ok = mm * nn === ac && mm + nn === b
    setMsg(
      ok
        ? {
            ok: true,
            text:
              lock.a === 1
                ? `Unlocked! ${mm} × ${nn} = ${c} and ${mm} + ${nn} = ${b}, so x² ${sgn(b)}x ${sgn(c)} = (x ${sgn(mm)})(x ${sgn(nn)}).`
                : `Unlocked! Split the middle: ${lock.a}x² ${sgn(mm)}x ${sgn(nn)}x ${sgn(c)}, then group to get (${lock.a}x ${sgn(lock.r)})(x ${sgn(lock.s)}).`,
          }
        : { ok: false, text: `${mm} × ${nn} = ${mm * nn} (need ${ac}) and ${mm} + ${nn} = ${mm + nn} (need ${b}). Try another pair.` },
    )
    setStreak((s) => (ok ? s + 1 : 0))
  }
  const next = (lv = level) => {
    setLock(newLock(lv))
    setM("")
    setN("")
    setMsg(null)
  }
  const pairs = useMemo(() => {
    const out: [number, number][] = []
    const A = Math.abs(ac)
    for (let d = 1; d <= A; d++) if (A % d === 0) out.push([d, ac / d])
    return out
  }, [ac])

  return (
    <div className="space-y-4">
      <Segmented
        label="Difficulty"
        value={String(level)}
        onChange={(v) => {
          setLevel(Number(v))
          next(Number(v))
        }}
        options={[
          { value: "1", label: "Level 1: positive" },
          { value: "2", label: "Level 2: negatives" },
          { value: "3", label: "Level 3: a ≠ 1" },
        ]}
      />
      <div className="rounded-xl border border-border bg-card p-5 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Crack the vault</p>
        <p className="mt-1 font-mono text-3xl font-black text-foreground">{poly(lock.a, b, c)}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <div className="rounded-lg border border-primary/40 bg-primary-soft px-4 py-2">
            <p className="text-xs font-semibold text-muted-foreground">Product dial</p>
            <p className="font-mono text-xl font-bold text-primary">{lock.a === 1 ? `c = ${c}` : `a × c = ${ac}`}</p>
          </div>
          <div className="rounded-lg border border-primary/40 bg-primary-soft px-4 py-2">
            <p className="text-xs font-semibold text-muted-foreground">Sum dial</p>
            <p className="font-mono text-xl font-bold text-primary">b = {b}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-end gap-2">
        {[
          { v: m, set: setM, id: "lp-m", label: "First number" },
          { v: n, set: setN, id: "lp-n", label: "Second number" },
        ].map((f) => (
          <label key={f.id} className="text-sm font-medium text-foreground">
            {f.label}
            <input
              id={f.id}
              inputMode="numeric"
              value={f.v}
              onChange={(e) => f.set(e.target.value.replace(/[^\d-]/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && check()}
              className="mt-1 block h-10 w-28 rounded-lg border border-border bg-card px-3 font-mono text-foreground outline-none focus:border-primary"
            />
          </label>
        ))}
        <Btn onClick={check}>Try the pair</Btn>
        <Btn variant="secondary" onClick={() => next()}>
          New vault
        </Btn>
      </div>
      {msg && <Feedback tone={msg.ok ? "good" : "bad"}>{msg.text}</Feedback>}
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Streak" value={streak} tone={streak >= 3 ? "good" : "default"} />
        <Stat label={`Positive factor pairs of ${Math.abs(ac)}`} value={pairs.length} sub="then think about the signs" />
      </div>
    </div>
  )
}

/* ---------------- Tab 3: completing the square tiles ---------------- */
function Square() {
  const [b, setB] = useState(6)
  const [added, setAdded] = useState(false)
  const half = b / 2
  const x = 6
  const S = 26
  const total = (x + half) * S
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Start with x² + {b}x. Split the {b}x strip into two halves of {half}x and put one on each side of the x² square. A corner is missing. Fill it in to complete the
        square.
      </p>
      <div className="grid gap-4 md:grid-cols-[minmax(0,340px)_1fr]">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox={`-4 -4 ${total + 8} ${total + 8}`} className="h-auto max-h-80 w-full" role="img" aria-label="Algebra tiles completing the square">
            <rect x={0} y={0} width={x * S} height={x * S} fill="var(--viz-1)" opacity={0.3} stroke="var(--viz-1)" strokeWidth="2" />
            <text x={(x * S) / 2} y={(x * S) / 2 + 6} textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--foreground)">x²</text>
            <rect x={x * S} y={0} width={half * S} height={x * S} fill="var(--viz-3)" opacity={0.3} stroke="var(--viz-3)" strokeWidth="2" />
            <text x={x * S + (half * S) / 2} y={(x * S) / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--foreground)">{half}x</text>
            <rect x={0} y={x * S} width={x * S} height={half * S} fill="var(--viz-3)" opacity={0.3} stroke="var(--viz-3)" strokeWidth="2" />
            <text x={(x * S) / 2} y={x * S + (half * S) / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--foreground)">{half}x</text>
            <rect
              x={x * S}
              y={x * S}
              width={half * S}
              height={half * S}
              fill={added ? "var(--viz-2)" : "none"}
              opacity={added ? 0.55 : 1}
              stroke="var(--viz-2)"
              strokeWidth="2.5"
              strokeDasharray={added ? undefined : "6 4"}
            />
            <text x={x * S + (half * S) / 2} y={x * S + (half * S) / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill={added ? "var(--foreground)" : "var(--viz-2)"}>
              {added ? half * half : "?"}
            </text>
          </svg>
        </div>
        <div className="space-y-3">
          <Slider id="cs-b" label="Coefficient b in x² + bx" value={b} min={2} max={12} step={2} onChange={(v) => { setB(v); setAdded(false) }} />
          <Btn onClick={() => setAdded((a) => !a)} variant={added ? "secondary" : "primary"}>
            {added ? "Remove the corner" : `Add the missing corner (${half}² = ${half * half})`}
          </Btn>
          <div className={cn("rounded-xl border p-4 font-mono text-base", added ? "border-success/40 bg-success/10 text-foreground" : "border-border bg-card text-muted-foreground")}>
            {added ? (
              <>
                x² + {b}x + {half * half} = (x + {half})²
                <br />
                so x² + {b}x = (x + {half})² − {half * half}
              </>
            ) : (
              <>x² + {b}x = a square with a missing corner…</>
            )}
          </div>
        </div>
      </div>
      <Feedback tone={added ? "good" : "info"}>
        {added
          ? `The corner is always (b ÷ 2)² = ${half * half}. Adding it makes a perfect square, and subtracting it again keeps the expression equal. That's completing the square.`
          : `The missing corner is a ${half} by ${half} square. How big is it?`}
      </Feedback>
    </div>
  )
}

export default function FactorLab(cfg: WidgetConfigMap["factor-lab"]) {
  const [tab, setTab] = useState<"expand" | "lockpick" | "square">(cfg.startTab ?? "expand")
  return (
    <div className="space-y-4">
      <Segmented
        label="Factor lab mode"
        value={tab}
        onChange={setTab}
        options={[
          { value: "expand", label: "Area-model expander" },
          { value: "lockpick", label: "Factor-pair lockpick" },
          { value: "square", label: "Complete the square" },
        ]}
      />
      {tab === "expand" ? <Expand /> : tab === "lockpick" ? <Lockpick /> : <Square />}
    </div>
  )
}
