"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

const fact = (n: number) => {
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}
const nCr = (n: number, r: number) => {
  if (r < 0 || r > n) return 0
  r = Math.min(r, n - r)
  let v = 1
  for (let i = 1; i <= r; i++) v = (v * (n - r + i)) / i
  return Math.round(v)
}
const nPr = (n: number, r: number) => {
  let v = 1
  for (let i = 0; i < r; i++) v *= n - i
  return v
}
const fmt = (v: number) => v.toLocaleString("en-CA")

/* ---------------- Anagram machine: permutations with identical items ---------------- */

const WORDS = ["BOOK", "LEVEL", "BANANA", "TORONTO", "MISSISSIPPI"]

function Anagram() {
  const [word, setWord] = useState("BANANA")
  const [found, setFound] = useState<string[]>([])
  const [last, setLast] = useState<string | null>(null)
  const counts = useMemo(() => {
    const m = new Map<string, number>()
    for (const ch of word) m.set(ch, (m.get(ch) ?? 0) + 1)
    return [...m.entries()]
  }, [word])
  const total = fact(word.length) / counts.reduce((p, [, c]) => p * fact(c), 1)
  const shuffle = () => {
    const a = word.split("")
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a.join("")
  }
  const run = (k: number) => {
    const set = new Set(found)
    let s = ""
    for (let i = 0; i < k; i++) {
      s = shuffle()
      set.add(s)
    }
    setLast(s)
    setFound([...set])
  }
  const pick = (w: string) => {
    setWord(w)
    setFound([])
    setLast(null)
  }
  const repeated = counts.filter(([, c]) => c > 1)
  const done = found.length >= total
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        How many different “words” can you make by rearranging all the letters? Swapping two identical letters makes the <em>same</em> word, so you divide those
        duplicates out.
      </p>
      <Segmented label="Word" value={word} onChange={pick} options={WORDS.map((w) => ({ value: w, label: w }))} />
      <div className="flex flex-wrap gap-1.5" aria-label="Letter tiles">
        {(last ?? word).split("").map((ch, i) => (
          <span
            key={i}
            className={cn(
              "grid h-10 w-9 place-items-center rounded-lg border font-mono text-lg font-bold",
              repeated.some(([c]) => c === ch) ? "border-primary/50 bg-primary-soft text-primary" : "border-border bg-card text-foreground",
            )}
          >
            {ch}
          </span>
        ))}
      </div>
      <div className="rounded-xl border border-border bg-card p-3 font-mono text-sm text-foreground">
        {word.length}! ÷ ({counts.map(([c, k]) => `${k}! for ${c}`).join(", ")}) = {fmt(fact(word.length))} ÷ {fmt(counts.reduce((p, [, c]) => p * fact(c), 1))} ={" "}
        <strong className="text-primary">{fmt(total)}</strong>
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => run(1)}>Shuffle once</Btn>
        <Btn variant="secondary" onClick={() => run(100)}>Shuffle 100×</Btn>
        <Btn variant="secondary" onClick={() => run(1000)}>Shuffle 1000×</Btn>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="If all letters were different" value={fmt(fact(word.length))} />
        <Stat label="Distinct arrangements" value={fmt(total)} tone="accent" />
        <Stat label="Distinct ones you've found" value={fmt(found.length)} tone={done ? "good" : "default"} sub={`${((found.length / total) * 100).toFixed(1)}% of all`} />
      </div>
      {found.length > 0 && total <= 60 && (
        <div className="flex max-h-40 flex-wrap gap-1 overflow-auto rounded-xl border border-border bg-viz-surface p-2">
          {[...found].sort().map((f) => (
            <span key={f} className="rounded bg-card px-1.5 py-0.5 font-mono text-xs text-foreground ring-1 ring-border">
              {f}
            </span>
          ))}
        </div>
      )}
      {found.length > 0 && (
        <Feedback tone={done ? "good" : "info"}>
          {done
            ? `You've found all ${fmt(total)}. The formula was right: no random shuffle can produce a ${fmt(total + 1)}th distinct word.`
            : total > 5000
              ? `With ${fmt(total)} possible arrangements, random shuffling will take a very long time to find them all. That's why we count with formulas instead of listing.`
              : `Keep shuffling. Notice how new words get rarer as you approach ${fmt(total)}: most shuffles repeat one you already have.`}
        </Feedback>
      )}
    </div>
  )
}

/* ---------------- Grid routes: Pascal's rule with roadblocks ---------------- */

function Grid() {
  const [E, setE] = useState(5)
  const [N, setN] = useState(3)
  const [blocked, setBlocked] = useState<Set<string>>(new Set())
  const [route, setRoute] = useState<[number, number][] | null>(null)
  const key = (x: number, y: number) => `${x},${y}`
  const ways = useMemo(() => {
    const w: number[][] = []
    for (let x = 0; x <= E; x++) {
      w[x] = []
      for (let y = 0; y <= N; y++) {
        if (blocked.has(key(x, y))) w[x][y] = 0
        else if (x === 0 && y === 0) w[x][y] = 1
        else w[x][y] = (x > 0 ? w[x - 1][y] : 0) + (y > 0 ? w[x][y - 1] : 0)
      }
    }
    return w
  }, [E, N, blocked])
  const total = ways[E][N]
  const free = nCr(E + N, N)
  const toggle = (x: number, y: number) => {
    if ((x === 0 && y === 0) || (x === E && y === N)) return
    const b = new Set(blocked)
    if (b.has(key(x, y))) b.delete(key(x, y))
    else b.add(key(x, y))
    setBlocked(b)
    setRoute(null)
  }
  const randomRoute = () => {
    if (total === 0) return
    const path: [number, number][] = [[E, N]]
    let x = E
    let y = N
    while (x > 0 || y > 0) {
      const fromW = x > 0 ? ways[x - 1][y] : 0
      const fromS = y > 0 ? ways[x][y - 1] : 0
      if (Math.random() * (fromW + fromS) < fromW) x--
      else y--
      path.push([x, y])
    }
    setRoute(path.reverse())
  }
  const cell = 64
  const pad = 30
  const W = E * cell + pad * 2
  const H = N * cell + pad * 2
  const px = (x: number) => pad + x * cell
  const py = (y: number) => H - pad - y * cell
  const resize = (e: number, n: number) => {
    setE(e)
    setN(n)
    setBlocked(new Set())
    setRoute(null)
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Walk from home (bottom-left) to school (top-right) moving only <strong>East</strong> or <strong>North</strong>. Each number is how many shortest routes reach that
        corner: the sum of the corner to its left and the corner below it (Pascal's rule). <strong>Click a corner to close it for construction.</strong>
      </p>
      <div className="overflow-x-auto rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[620px]" role="img" aria-label="Street grid with route counts at each corner">
          {Array.from({ length: E + 1 }, (_, x) => (
            <line key={`v${x}`} x1={px(x)} x2={px(x)} y1={py(0)} y2={py(N)} stroke="var(--viz-grid)" strokeWidth="6" strokeLinecap="round" />
          ))}
          {Array.from({ length: N + 1 }, (_, y) => (
            <line key={`h${y}`} x1={px(0)} x2={px(E)} y1={py(y)} y2={py(y)} stroke="var(--viz-grid)" strokeWidth="6" strokeLinecap="round" />
          ))}
          {route && (
            <polyline points={route.map(([x, y]) => `${px(x)},${py(y)}`).join(" ")} fill="none" stroke="var(--viz-2)" strokeWidth="5" strokeLinejoin="round" />
          )}
          {Array.from({ length: E + 1 }, (_, x) =>
            Array.from({ length: N + 1 }, (_, y) => {
              const b = blocked.has(key(x, y))
              const end = (x === 0 && y === 0) || (x === E && y === N)
              return (
                <g key={key(x, y)} onClick={() => toggle(x, y)} style={{ cursor: end ? "default" : "pointer" }}>
                  <circle
                    cx={px(x)}
                    cy={py(y)}
                    r="17"
                    fill={b ? "var(--danger)" : end ? "var(--primary)" : "var(--card)"}
                    stroke={b ? "var(--danger)" : "var(--viz-1)"}
                    strokeWidth="2"
                  />
                  <text x={px(x)} y={py(y) + 4} textAnchor="middle" fontSize={ways[x][y] > 999 ? 9 : 12} fontWeight="700" fill={b || end ? "#fff" : "var(--foreground)"}>
                    {b ? "✕" : ways[x][y]}
                  </text>
                </g>
              )
            }),
          )}
          <text x={px(0)} y={py(0) + 28} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--viz-axis)">
            HOME
          </text>
          <text x={px(E)} y={py(N) - 22} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--viz-axis)">
            SCHOOL
          </text>
        </svg>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="cl-e" label="Blocks East" value={E} min={1} max={8} onChange={(v) => resize(v, N)} />
        <Slider id="cl-n" label="Blocks North" value={N} min={1} max={6} onChange={(v) => resize(E, v)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={randomRoute} disabled={total === 0}>
          Show a random route
        </Btn>
        <Btn variant="secondary" onClick={() => { setBlocked(new Set()); setRoute(null) }}>
          Reopen all corners
        </Btn>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Routes with no closures" value={fmt(free)} sub={`C(${E + N}, ${N})`} />
        <Stat label="Routes now" value={fmt(total)} tone={total === 0 ? "bad" : "accent"} />
        <Stat label="Routes lost to closures" value={fmt(free - total)} tone={free - total > 0 ? "bad" : "default"} />
      </div>
      <Feedback tone={total === 0 ? "bad" : "info"}>
        {total === 0
          ? "Every route is cut off. Reopen a corner."
          : blocked.size === 0
            ? `Every route is a string of ${E} E's and ${N} N's, like ${"E".repeat(E)}${"N".repeat(N)}. Choosing which ${N} of the ${E + N} moves are North gives C(${E + N}, ${N}) = ${fmt(free)}.`
            : `Indirect counting: total routes minus routes through the closures = ${fmt(free)} − ${fmt(free - total)} = ${fmt(total)}.`}
      </Feedback>
    </div>
  )
}

/* ---------------- Lottery odds: combinations ---------------- */

const GAMES = [
  { id: "649", label: "Lotto 6/49", n: 49, r: 6 },
  { id: "max", label: "Lotto Max 7/50", n: 50, r: 7 },
  { id: "pick", label: "Daily pick 3/20", n: 20, r: 3 },
]

function Lottery() {
  const [n, setN] = useState(49)
  const [r, setR] = useState(6)
  const [order, setOrder] = useState<"no" | "yes">("no")
  const c = nCr(n, r)
  const p = nPr(n, r)
  const ways = order === "no" ? c : p
  const years = ways / 52
  const stackM = (ways * 0.1) / 1000
  const rr = Math.min(r, n)
  const matches = Array.from({ length: rr + 1 }, (_, k) => ({ k, ways: nCr(r, k) * nCr(n - r, r - k) })).reverse()
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A lottery draws {r} different numbers from 1 to {n}. In a real lottery the order of the draw doesn't matter, so the number of possible tickets is a{" "}
        <strong>combination</strong>.
      </p>
      <div className="flex flex-wrap gap-2">
        {GAMES.map((g) => (
          <Btn key={g.id} variant={n === g.n && r === g.r ? "primary" : "secondary"} onClick={() => { setN(g.n); setR(g.r) }}>
            {g.label}
          </Btn>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="cl-n2" label="Numbers to choose from (n)" value={n} min={10} max={60} onChange={(v) => { setN(v); if (r > v) setR(v) }} />
        <Slider id="cl-r" label="Numbers drawn (r)" value={r} min={1} max={Math.min(8, n)} onChange={setR} />
      </div>
      <Segmented
        label="Does order matter"
        value={order}
        onChange={setOrder}
        options={[
          { value: "no", label: "Order doesn't matter (combination)" },
          { value: "yes", label: "Order matters (permutation)" },
        ]}
      />
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label={order === "no" ? `C(${n}, ${r})` : `P(${n}, ${r})`} value={fmt(ways)} tone="accent" />
        <Stat label="Chance of jackpot" value={`1 in ${fmt(ways)}`} />
        <Stat label="One ticket a week" value={`${fmt(Math.round(years))} yrs`} sub="expected wait" />
        <Stat label="Stack of tickets (0.1 mm each)" value={stackM >= 1000 ? `${(stackM / 1000).toFixed(1)} km` : `${stackM.toFixed(stackM < 10 ? 1 : 0)} m`} sub="CN Tower = 553 m" />
      </div>
      {order === "yes" && (
        <Feedback tone="info">
          P({n}, {r}) ÷ C({n}, {r}) = {fmt(p)} ÷ {fmt(c)} = {fmt(Math.round(p / c))} = {r}!. Each set of {r} numbers can be drawn in {r}! orders, and a lottery treats them
          all as the same ticket.
        </Feedback>
      )}
      <div className="rounded-xl border border-border bg-card p-3">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Chance of matching exactly k numbers on one ticket</p>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-muted-foreground">
              <th className="py-1">Matches</th>
              <th>Ways: C({r}, k) × C({n - r}, {r} − k)</th>
              <th className="text-right">Probability</th>
            </tr>
          </thead>
          <tbody className="font-mono tabular-nums">
            {matches.map((m) => (
              <tr key={m.k} className="border-t border-border">
                <td className="py-1 text-foreground">{m.k}</td>
                <td className="text-foreground">{fmt(m.ways)}</td>
                <td className="text-right text-foreground">{m.ways === 0 ? "0" : `1 in ${fmt(Math.round(c / m.ways))}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function CountingLab(cfg: WidgetConfigMap["counting-lab"]) {
  const [tab, setTab] = useState<"anagram" | "grid" | "lottery">(cfg.startTab ?? "grid")
  return (
    <div className="space-y-4">
      <Segmented
        label="Counting lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "anagram", label: "Anagram machine" },
          { value: "grid", label: "City-grid routes" },
          { value: "lottery", label: "Lottery odds" },
        ]}
      />
      {tab === "anagram" ? <Anagram /> : tab === "grid" ? <Grid /> : <Lottery />}
    </div>
  )
}
