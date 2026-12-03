import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcv4uUnit1Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-rates-secants-tangents",
    title: "Rates of Change: Secants & Tangents",
    teaser: "How fast is a skydiver falling exactly 3 seconds after jumping?",
    level: "core",
    tags: ["rate of change", "secant", "tangent", "average velocity", "instantaneous velocity", "slope"],
    covers: [0],
    whyLearn: [
      {
        q: "How fast is a skydiver falling 3 seconds after jumping?",
        a: "Ignoring air resistance, the fall distance is ⟦s = 4.9t^2⟧. The average speed over the first 3 s is 14.7 m/s, but at exactly t = 3 s it's 29.4 m/s: double the average.",
      },
      {
        q: "What's the difference between a secant and a tangent?",
        a: "A secant cuts a curve at two points; its slope is an average rate. A tangent just touches at one point; its slope is the instantaneous rate, the core idea of calculus.",
      },
      {
        q: "Why does calculus matter for instantaneous rates?",
        a: "Speedometers, heart monitors, stock tickers and weather radar all report how fast something is changing right now. Calculus makes that exact.",
      },
    ],
    coreMath: {
      summary:
        "The **average rate of change** of f on ⟦[a, b]⟧ is the slope of the **secant** ⟦m_{\\text{sec}} = \\frac{f(b) - f(a)}{b - a}⟧. The **instantaneous rate of change** at x = a is the slope of the **tangent**: the value the secant slopes approach as the second point slides toward the first. With ⟦b = a + h⟧, ⟦m_{\\text{tan}} = \\lim_{h \\to 0}\\frac{f(a + h) - f(a)}{h}⟧. The tangent line is then ⟦y - f(a) = m_{\\text{tan}}(x - a)⟧.",
      formulas: [
        { label: "Secant slope", latex: tex`m_{\text{sec}} = \frac{f(a + h) - f(a)}{h}` },
        { label: "Tangent slope", latex: tex`m_{\text{tan}} = \lim_{h \to 0}\frac{f(a + h) - f(a)}{h}` },
        { label: "Tangent line", latex: tex`y - f(a) = m_{\text{tan}}(x - a)` },
      ],
      keyIdeas: [
        "Average rates use an interval; instantaneous rates use a single point.",
        "Shrink h from both sides to estimate a tangent slope numerically.",
        "Rates always carry units: output per input.",
        "A horizontal tangent (slope 0) often marks a peak or valley.",
      ],
    },
    civilian: {
      title: "A skydiver's first seconds",
      scenario:
        "In the first seconds of a jump, before air resistance matters much, a skydiver falls ⟦s(t) = 4.9t^2⟧ metres. From 0 to 3 s, the average speed is ⟦\\frac{44.1 - 0}{3} = 14.7⟧ m/s. Shrinking the interval around t = 3: ⟦\\frac{s(3.1) - s(3)}{0.1} = 29.89⟧, ⟦\\frac{s(3.01) - s(3)}{0.01} = 29.449⟧… These approach 29.4 m/s, about 106 km/h, the instantaneous speed at 3 s.",
      figures: [
        { label: "Average, 0–3 s", value: "14.7 m/s" },
        { label: "At t = 3 s", value: "29.4 m/s" },
        { label: "≈ km/h", value: "106" },
      ],
      takeaway: "Average and instantaneous rates can be very different. Tangents capture the moment.",
    },
    careers: [
      { title: "Skydiving Instructor", sector: "Recreation", description: "Understands how fall speed builds over time to plan safe deployment altitudes and timing." },
      { title: "Data Scientist", sector: "Tech", description: "Computes instantaneous growth rates from data streams to detect trends and anomalies early." },
      { title: "Automotive Test Engineer", sector: "Manufacturing", description: "Measures instantaneous speeds and accelerations during crash and braking tests." },
    ],
    mathInAction: {
      problem:
        "For ⟦f(x) = x^3⟧:\n(a) Find the average rate of change from x = 1 to x = 3.\n(b) Use ⟦\\lim_{h \\to 0}\\frac{f(2 + h) - f(2)}{h}⟧ to find the slope of the tangent at x = 2.\n(c) Write the equation of the tangent line at x = 2.",
      parts: ["Average rate", "Tangent slope by limit", "Tangent line"],
      steps: [
        { text: "(a)", latex: tex`\frac{27 - 1}{3 - 1} = 13` },
        { text: "(b) Expand ⟦(2 + h)^3 = 8 + 12h + 6h^2 + h^3⟧.", latex: tex`\frac{(2 + h)^3 - 8}{h} = \frac{12h + 6h^2 + h^3}{h} = 12 + 6h + h^2` },
        { text: "Let h → 0.", latex: tex`m_{\text{tan}} = 12` },
        { text: "(c) Point (2, 8), slope 12.", latex: tex`y - 8 = 12(x - 2) \Rightarrow y = 12x - 16` },
      ],
      answer: "(a) **13**. (b) **12**. (c) **y = 12x − 16**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "rate-lab",
      title: "Rate of Change Lab: Secant to Tangent",
      mission: "Choose a point on a curve and shrink the gap h. Watch the secant slope settle on the tangent slope, then turn on the tangent to confirm.",
      challenges: [
        "On the Medicine curve at t = 2, record the secant slopes for h = 1, 0.1 and 0.001.",
        "Find the time where the tangent is horizontal. What's happening to the concentration?",
        "Switch to Thrown ball. At what time is the instantaneous velocity 0?",
        "Explain why a negative h from the left would give the same limit for these smooth curves.",
      ],
      config: { fn: "medicine", a: 2 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-limits",
    title: "Limits: Algebraic, One-Sided & at Infinity",
    teaser: "Why does printing more yearbooks make each one cheaper, but never below $8?",
    level: "core",
    tags: ["limits", "one-sided limits", "limits at infinity", "rationalizing", "factoring", "horizontal asymptotes"],
    covers: [1],
    migratedFrom: "Limits to Infinity & Asymptotes",
    whyLearn: [
      {
        q: "Why can't the cost per yearbook fall below the printing cost?",
        a: "With a $2000 setup fee and $8 per book, the average cost ⟦\\frac{2000 + 8n}{n}⟧ is $28 for 100 books, $10 for 1000, and $8.20 for 10 000. Its limit as n → ∞ is $8.",
      },
      {
        q: "What does a limit actually describe?",
        a: "The value a function approaches as the input approaches some number, whether or not the function ever reaches it, or is even defined there.",
      },
      {
        q: "Why do we need algebra to find limits?",
        a: "Substituting often gives ⟦\\frac{0}{0}⟧, which tells you nothing. Factoring, rationalizing or simplifying removes the problem so the true value appears.",
      },
    ],
    coreMath: {
      summary:
        "⟦\\lim_{x \\to a} f(x) = L⟧ means f(x) gets arbitrarily close to L as x approaches a (from both sides). The limit exists only if the **one-sided limits** ⟦\\lim_{x \\to a^-}⟧ and ⟦\\lim_{x \\to a^+}⟧ are equal. If direct substitution gives ⟦\\frac{0}{0}⟧, **factor and cancel** or **rationalize**. For **limits at infinity** of rational functions, divide every term by the highest power of x in the denominator; the result gives the horizontal asymptote.",
      formulas: [
        { label: "Factor and cancel", latex: tex`\lim_{x \to 3}\frac{x^2 - 9}{x - 3} = \lim_{x \to 3}(x + 3) = 6` },
        { label: "Rationalize", latex: tex`\lim_{x \to 0}\frac{\sqrt{x + 4} - 2}{x} = \lim_{x \to 0}\frac{1}{\sqrt{x + 4} + 2} = \frac{1}{4}` },
        { label: "At infinity", latex: tex`\lim_{x \to \infty}\frac{2x^2 - 5}{x^2 + 3x} = \lim_{x \to \infty}\frac{2 - 5/x^2}{1 + 3/x} = 2` },
      ],
      keyIdeas: [
        "Try direct substitution first; only use algebra if you get 0/0.",
        "A limit can exist even where the function is undefined.",
        "If the one-sided limits differ, the limit does not exist.",
        "⟦\\frac{c}{x^n} \\to 0⟧ as ⟦x \\to \\pm\\infty⟧.",
      ],
    },
    civilian: {
      title: "The cost of a yearbook",
      scenario:
        "A school's yearbook printer charges a $2000 setup fee plus $8 per copy. The average cost per book is ⟦A(n) = \\frac{2000 + 8n}{n} = 8 + \\frac{2000}{n}⟧. For 100 books it's $28 each; for 1000, $10; for 10 000, $8.20. As n → ∞, ⟦\\frac{2000}{n} \\to 0⟧, so ⟦\\lim_{n \\to \\infty} A(n) = 8⟧. No order is ever big enough to get below $8 a book.",
      figures: [
        { label: "100 books", value: "$28.00 each" },
        { label: "1000 books", value: "$10.00 each" },
        { label: "Limit", value: "$8.00" },
      ],
      takeaway: "Limits at infinity describe long-run behaviour, like the lowest possible average cost.",
    },
    careers: [
      { title: "Cost Accountant", sector: "Business", description: "Analyses how average costs approach their limits as production scales up." },
      { title: "Physicist", sector: "Science", description: "Uses limits to describe behaviour near singularities and at very large or small scales." },
      { title: "Algorithm Analyst", sector: "Software", description: "Uses limits at infinity to compare how algorithms scale as data sizes grow." },
    ],
    mathInAction: {
      problem:
        "Evaluate each limit, if it exists.\n(a) ⟦\\lim_{x \\to 3}\\dfrac{x^2 - 9}{x - 3}⟧\n(b) ⟦\\lim_{x \\to 0}\\dfrac{\\sqrt{x + 4} - 2}{x}⟧\n(c) ⟦\\lim_{x \\to \\infty}\\dfrac{2x^2 - 5}{x^2 + 3x}⟧\n(d) ⟦\\lim_{x \\to 0}\\dfrac{|x|}{x}⟧",
      parts: ["Factor", "Rationalize", "At infinity", "One-sided"],
      steps: [
        { text: "(a) Substitution gives 0/0. Factor.", latex: tex`\frac{(x - 3)(x + 3)}{x - 3} = x + 3 \to 6` },
        { text: "(b) Multiply by the conjugate.", latex: tex`\frac{(\sqrt{x + 4} - 2)(\sqrt{x + 4} + 2)}{x(\sqrt{x + 4} + 2)} = \frac{x}{x(\sqrt{x + 4} + 2)} = \frac{1}{\sqrt{x + 4} + 2} \to \frac{1}{4}` },
        { text: "(c) Divide each term by x².", latex: tex`\frac{2 - 5/x^2}{1 + 3/x} \to \frac{2 - 0}{1 + 0} = 2` },
        { text: "(d) For x > 0, |x|/x = 1; for x < 0, |x|/x = −1.", latex: tex`\lim_{x \to 0^-} = -1 \ne 1 = \lim_{x \to 0^+} \Rightarrow \text{does not exist}` },
      ],
      answer: "(a) **6**. (b) **1/4**. (c) **2**. (d) **Does not exist** (one-sided limits −1 and 1).",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "limit-explorer",
      title: "Limit Explorer",
      mission: "Sneak up on a point from both sides, or push x toward infinity, and read the table. Decide whether the limit exists and what it is.",
      challenges: [
        "On Hole, shrink h to 0.00001. What do both rows approach? Is f(2) defined?",
        "On Jump, compare the two rows. Why does the limit not exist?",
        "On Limit at infinity, how large must x be for f(x) to be within 0.001 of 3?",
        "On sin x ÷ x, predict the limit before you look, then check.",
      ],
      config: { fn: "hole" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-continuity",
    title: "Continuity & Types of Discontinuity",
    teaser: "Why does parking cost jump at the start of every new hour?",
    level: "core",
    tags: ["continuity", "discontinuity", "removable", "jump", "infinite", "piecewise functions"],
    covers: [2],
    whyLearn: [
      {
        q: "Why do parking fees jump suddenly?",
        a: "A garage charging $4 for each started hour costs $4 at 59 minutes but $8 at 61 minutes. The graph is a staircase: a jump discontinuity at every whole hour.",
      },
      {
        q: "What does it mean for a function to be continuous?",
        a: "You can draw it without lifting your pencil. Formally, at x = a the function is defined, the limit exists, and the two are equal.",
      },
      {
        q: "Why does continuity matter in calculus?",
        a: "Many key theorems (like the Intermediate Value Theorem) only work for continuous functions, and a function must be continuous to be differentiable.",
      },
    ],
    coreMath: {
      summary:
        "A function f is **continuous at x = a** if three conditions hold: f(a) is defined, ⟦\\lim_{x \\to a} f(x)⟧ exists, and ⟦\\lim_{x \\to a} f(x) = f(a)⟧. If any condition fails, there's a **discontinuity**. A **removable** discontinuity (a hole) has a limit but f(a) is missing or wrong. A **jump** discontinuity has different one-sided limits. An **infinite** discontinuity has a vertical asymptote. Polynomials, exponentials, sine and cosine are continuous everywhere.",
      formulas: [
        { label: "Continuity at a", latex: tex`\lim_{x \to a} f(x) = f(a)` },
        { label: "Removable", latex: tex`\frac{x^2 - 1}{x - 1}:\ \text{hole at } (1, 2)` },
        { label: "Making a piecewise function continuous", latex: tex`f(x) = \begin{cases} x + k, & x < 2 \\ x^2, & x \ge 2 \end{cases}:\ 2 + k = 4 \Rightarrow k = 2` },
      ],
      keyIdeas: [
        "Check all three conditions; the third is the one most often missed.",
        "At a piecewise boundary, compare the left limit, the right limit and the value.",
        "Rational functions are continuous everywhere except where the denominator is 0.",
        "Removable discontinuities can be “fixed” by redefining one point.",
      ],
    },
    civilian: {
      title: "Paying for parking",
      scenario:
        "A downtown garage charges $4 for every started hour, up to a daily maximum of $24. Park 2 h 59 min: 3 started hours, $12. Park 3 h 1 min: 4 started hours, $16. The cost function ⟦C(t) = 4\\lceil t \\rceil⟧ has jump discontinuities at t = 1, 2, 3, …: the limit from the left at t = 3 is $12, but from the right it's $16. After 6 hours the graph is flat at $24: continuous from then on.",
      figures: [
        { label: "2 h 59 min", value: "$12" },
        { label: "3 h 1 min", value: "$16" },
        { label: "Daily max", value: "$24" },
      ],
      takeaway: "Step-shaped pricing creates jump discontinuities at every threshold.",
    },
    careers: [
      { title: "Pricing Strategist", sector: "Business", description: "Designs tiered and step pricing, knowing exactly where customers face jumps in cost." },
      { title: "Control Systems Engineer", sector: "Engineering", description: "Ensures signals sent to motors are continuous to prevent jerky, damaging motion." },
      { title: "Tax Policy Analyst", sector: "Government", description: "Studies tax brackets and benefit cut-offs that create discontinuities in take-home income." },
    ],
    mathInAction: {
      problem:
        "(a) Classify the discontinuities of ⟦f(x) = \\dfrac{x^2 - 1}{x - 1}⟧ and ⟦g(x) = \\dfrac{1}{x - 3}⟧.\n(b) Find k so that ⟦h(x) = \\begin{cases} x + k, & x < 2 \\\\ x^2, & x \\ge 2 \\end{cases}⟧ is continuous.\n(c) Is ⟦p(x) = \\begin{cases} x^2, & x < 2 \\\\ x, & x \\ge 2 \\end{cases}⟧ continuous at x = 2?",
      parts: ["Classify", "Find k", "Check continuity"],
      steps: [
        { text: "(a) f simplifies to x + 1 for x ≠ 1: the limit is 2 but f(1) is undefined, so a removable discontinuity at x = 1. g has a vertical asymptote at x = 3: an infinite discontinuity." },
        { text: "(b) The left limit is 2 + k; the right limit and value are 2² = 4.", latex: tex`2 + k = 4 \Rightarrow k = 2` },
        { text: "(c) Left limit: 2² = 4. Right limit and value: p(2) = 2.", latex: tex`\lim_{x \to 2^-} p(x) = 4 \ne 2 = \lim_{x \to 2^+} p(x)` },
        { text: "The one-sided limits differ: a jump discontinuity at x = 2." },
      ],
      answer: "(a) f: **removable** at x = 1; g: **infinite** at x = 3. (b) **k = 2**. (c) **No**: a **jump** at x = 2.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "limit-explorer",
      title: "Limit Explorer: Spot the Discontinuity",
      mission: "Each function breaks at one point. Use the table and graph to decide which continuity condition fails, and classify the discontinuity.",
      challenges: [
        "On Jump, which of the three continuity conditions fails?",
        "On Hole, which condition fails? How could you redefine one point to fix it?",
        "On Vertical asymptote, explain why no redefinition could make it continuous.",
        "Is sin x ÷ x continuous at 0? What single value would make it continuous?",
      ],
      config: { fn: "jump" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-first-principles",
    title: "The Derivative from First Principles",
    teaser: "How can one formula give a rocket's speed at every moment of its climb?",
    level: "core",
    tags: ["derivative", "first principles", "limit definition", "difference quotient", "f′(x)", "velocity"],
    covers: [3],
    whyLearn: [
      {
        q: "How do engineers know a rocket's speed at every instant?",
        a: "If altitude is ⟦h(t) = 5t^2⟧, the limit definition gives the derivative ⟦h'(t) = 10t⟧: a formula for velocity at any time. At 8 s it's 80 m/s.",
      },
      {
        q: "What does “first principles” mean?",
        a: "Finding the derivative directly from the limit of the difference quotient, before using any shortcut rules. It's how the rules themselves are proved.",
      },
      {
        q: "Why learn the long way if there are shortcuts?",
        a: "First principles show why the rules work, and they handle new functions that no rule covers yet.",
      },
    ],
    coreMath: {
      summary:
        "The **derivative** of f is the function ⟦f'(x) = \\lim_{h \\to 0}\\frac{f(x + h) - f(x)}{h}⟧, provided the limit exists. It gives the slope of the tangent (the instantaneous rate of change) at every x. To use **first principles**: substitute into the difference quotient, expand and simplify, cancel the factor h, then let h → 0. Notation: ⟦f'(x)⟧, ⟦\\frac{dy}{dx}⟧, ⟦y'⟧.",
      formulas: [
        { label: "Definition", latex: tex`f'(x) = \lim_{h \to 0}\frac{f(x + h) - f(x)}{h}` },
        { label: "Example", latex: tex`f(x) = x^2 - 3x \Rightarrow \frac{2xh + h^2 - 3h}{h} = 2x + h - 3 \to 2x - 3` },
        { label: "Reciprocal and root", latex: tex`\frac{d}{dx}\frac{1}{x} = -\frac{1}{x^2} \qquad \frac{d}{dx}\sqrt{x} = \frac{1}{2\sqrt{x}}` },
      ],
      keyIdeas: [
        "Simplify until h cancels; only then let h → 0.",
        "For fractions, combine over a common denominator first.",
        "For roots, multiply by the conjugate.",
        "The derivative is a function: one formula gives every slope.",
      ],
    },
    civilian: {
      title: "A model rocket's climb",
      scenario:
        "A model rocket's altitude for the first few seconds is ⟦h(t) = 5t^2⟧ metres. From first principles: ⟦\\frac{5(t + h)^2 - 5t^2}{h} = \\frac{10th + 5h^2}{h} = 10t + 5h \\to 10t⟧. So the velocity is ⟦h'(t) = 10t⟧ m/s. At 2 s it's 20 m/s; at 8 s, 80 m/s (288 km/h). A single derivative formula replaces endless secant calculations.",
      figures: [
        { label: "Altitude", value: "h(t) = 5t²" },
        { label: "Velocity", value: "h′(t) = 10t" },
        { label: "At 8 s", value: "80 m/s" },
      ],
      takeaway: "The derivative turns a position formula into a velocity formula for every moment at once.",
    },
    careers: [
      { title: "Aerospace Engineer", sector: "Aerospace", description: "Derives velocity and acceleration from position models to design rockets and flight controllers." },
      { title: "Mathematician", sector: "Research", description: "Proves differentiation rules from the limit definition so every other scientist can rely on them." },
      { title: "Financial Engineer", sector: "Finance", description: "Uses derivatives of pricing models to measure how sensitive investments are to change." },
    ],
    mathInAction: {
      problem:
        "Use first principles to find the derivative of each function.\n(a) ⟦f(x) = x^2 - 3x⟧\n(b) ⟦g(x) = \\dfrac{1}{x}⟧\n(c) ⟦k(x) = \\sqrt{x}⟧, then find k′(9).",
      parts: ["Polynomial", "Reciprocal", "Square root"],
      steps: [
        { text: "(a) Expand and simplify.", latex: tex`\frac{(x + h)^2 - 3(x + h) - x^2 + 3x}{h} = \frac{2xh + h^2 - 3h}{h} = 2x + h - 3 \to 2x - 3` },
        { text: "(b) Combine the fractions.", latex: tex`\frac{\frac{1}{x + h} - \frac{1}{x}}{h} = \frac{x - (x + h)}{hx(x + h)} = \frac{-1}{x(x + h)} \to -\frac{1}{x^2}` },
        { text: "(c) Multiply by the conjugate.", latex: tex`\frac{\sqrt{x + h} - \sqrt{x}}{h}\cdot\frac{\sqrt{x + h} + \sqrt{x}}{\sqrt{x + h} + \sqrt{x}} = \frac{1}{\sqrt{x + h} + \sqrt{x}} \to \frac{1}{2\sqrt{x}}` },
        { text: "Evaluate at 9.", latex: tex`k'(9) = \frac{1}{2(3)} = \tfrac{1}{6}` },
      ],
      answer: "(a) **f′(x) = 2x − 3**. (b) **g′(x) = −1/x²**. (c) **k′(x) = 1/(2√x)**, **k′(9) = 1/6**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "First Principles Visualizer",
      mission: "The red line is the secant through x = a and x = a + h. The orange dots plot the difference quotient at many points. Shrink h and watch the dots become the derivative 2x − 3.",
      challenges: [
        "With f(x) = x² − 3x, shrink h to 0.01. What line do the dots form? Compare with 2x − 3 (green).",
        "Move a to 1.5. What's the secant slope as h → 0? Why?",
        "Change f to √x (type \\sqrt{x}). Do the dots match 1/(2√x)?",
        "Change f to 1/x. What happens to the dots near x = 0?",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=x^{2}-3x", color: "blue" },
        { id: "h", latex: "h=1", slider: { min: 0.01, max: 2, step: 0.01 } },
        { id: "a", latex: "a=3", slider: { min: -2, max: 5, step: 0.1 } },
        { id: "sec", latex: "y=f\\left(a\\right)+\\frac{f\\left(a+h\\right)-f\\left(a\\right)}{h}\\left(x-a\\right)", color: "red" },
        { id: "X", latex: "X=\\left[-2,-1.75,...,5\\right]" },
        { id: "dq", latex: "\\left(X,\\frac{f\\left(X+h\\right)-f\\left(X\\right)}{h}\\right)", color: "orange" },
        { id: "d", latex: "y=2x-3", color: "green", lineStyle: "DASHED", hidden: true },
      ],
      bounds: { left: -3, right: 6, bottom: -6, top: 10 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-differentiability",
    title: "Differentiability: Where Derivatives Fail",
    teaser: "Why do roller coasters never have sharp corners?",
    level: "core",
    tags: ["differentiability", "corner", "cusp", "vertical tangent", "continuity", "one-sided derivatives"],
    covers: [4],
    whyLearn: [
      {
        q: "Why are roller-coaster tracks always smooth?",
        a: "At a sharp corner the slope changes instantly, which would mean an enormous jolt for riders. Designers make the track differentiable everywhere so the direction changes gradually.",
      },
      {
        q: "Can a continuous function fail to have a derivative?",
        a: "Yes. ⟦|x|⟧ is continuous at 0, but its slope jumps from −1 to 1 there. No single tangent line fits, so the derivative doesn't exist.",
      },
      {
        q: "Where else can derivatives fail?",
        a: "At corners, cusps, vertical tangents and any discontinuity. Spotting these on a graph is a key skill before using calculus rules.",
      },
    ],
    coreMath: {
      summary:
        "f is **differentiable** at x = a if ⟦f'(a)⟧ exists: the left and right difference quotients approach the same finite number. Differentiability implies continuity, but not the reverse. A derivative fails to exist at: a **corner** (one-sided slopes differ, e.g. |x| at 0), a **cusp** (slopes go to +∞ and −∞, e.g. ⟦x^{2/3}⟧ at 0), a **vertical tangent** (slope → ∞, e.g. ⟦x^{1/3}⟧ at 0), and any **discontinuity**.",
      formulas: [
        { label: "One-sided derivatives", latex: tex`f'_-(a) = \lim_{h \to 0^-}\frac{f(a + h) - f(a)}{h} \qquad f'_+(a) = \lim_{h \to 0^+}\frac{f(a + h) - f(a)}{h}` },
        { label: "Corner", latex: tex`f(x) = |x - 2|:\ f'_-(2) = -1,\ f'_+(2) = 1` },
        { label: "Key relationship", latex: tex`\text{differentiable} \Rightarrow \text{continuous},\ \text{but not conversely}` },
      ],
      keyIdeas: [
        "Check continuity first: if f isn't continuous at a, it isn't differentiable there.",
        "At a piecewise boundary, compare the derivatives of the two pieces.",
        "Corners and cusps are visible as sharp points on the graph.",
        "A vertical tangent means the slope is infinite, so no derivative.",
      ],
    },
    civilian: {
      title: "Designing a smooth coaster transition",
      scenario:
        "A track design joins a parabola ⟦y = x^2⟧ (for x ≤ 1) to a straight climb ⟦y = 2x - 1⟧ (for x > 1). Both pieces give y = 1 at x = 1, so the track is continuous. The parabola's slope at x = 1 is 2x = 2, and the line's slope is 2: they match, so the track is differentiable and riders feel no jolt. If the straight piece were ⟦y = 3x - 2⟧ instead, it would still connect, but the slope would jump from 2 to 3: a corner.",
      figures: [
        { label: "Value at x = 1", value: "1 = 1 ✓" },
        { label: "Slopes at x = 1", value: "2 = 2 ✓" },
        { label: "With 3x − 2", value: "corner (2 ≠ 3)" },
      ],
      takeaway: "Smooth joins need matching values and matching slopes.",
    },
    careers: [
      { title: "Roller Coaster Designer", sector: "Entertainment", description: "Joins track sections so both height and slope match, keeping rides smooth and safe." },
      { title: "Highway Engineer", sector: "Transportation", description: "Designs transition curves so steering changes gradually between straight roads and bends." },
      { title: "Computer Graphics Programmer", sector: "Games & Film", description: "Uses smooth spline curves whose pieces join with matching slopes to draw natural-looking shapes." },
    ],
    mathInAction: {
      problem:
        "(a) Show that ⟦f(x) = |x - 2|⟧ is not differentiable at x = 2.\n(b) Is ⟦g(x) = \\begin{cases} x^2, & x \\le 1 \\\\ 2x - 1, & x > 1 \\end{cases}⟧ differentiable at x = 1?\n(c) Explain why ⟦k(x) = x^{1/3}⟧ is not differentiable at x = 0.",
      parts: ["Corner", "Piecewise join", "Vertical tangent"],
      steps: [
        { text: "(a) For h < 0, |h|/h = −1; for h > 0, |h|/h = 1.", latex: tex`f'_-(2) = -1 \ne 1 = f'_+(2) \Rightarrow \text{corner, not differentiable}` },
        { text: "(b) Continuity: 1² = 1 and 2(1) − 1 = 1 ✓. Slopes: left 2x = 2, right 2.", latex: tex`g'_-(1) = 2 = g'_+(1) \Rightarrow \text{differentiable}` },
        { text: "(c) The difference quotient at 0 is ⟦\\frac{h^{1/3}}{h} = h^{-2/3}⟧, which grows without bound as h → 0.", latex: tex`\lim_{h \to 0} h^{-2/3} = \infty \Rightarrow \text{vertical tangent}` },
      ],
      answer: "(a) Not differentiable: one-sided slopes **−1 and 1** (corner). (b) **Yes**: values and slopes both match. (c) The slope → **∞** (vertical tangent).",
    },
    tryItOut: {
      mode: "desmos",
      title: "Corner Detector",
      mission: "The red and green lines are the left and right secants at x = a. Shrink h. If their slopes approach the same value, the function is differentiable there.",
      challenges: [
        "With f(x) = |x − 2| and a = 2, shrink h. What do the left and right slopes approach?",
        "Move a to 3. Is f differentiable there?",
        "Change f to x^(2/3) (type x^{2/3}) and a = 0. What do you see?",
        "Change f to x² and a = 2. Do the slopes agree?",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=\\left|x-2\\right|", color: "blue" },
        { id: "a", latex: "a=2", slider: { min: -2, max: 5, step: 0.5 } },
        { id: "h", latex: "h=1", slider: { min: 0.01, max: 2, step: 0.01 } },
        { id: "mL", latex: "m_{L}=\\frac{f\\left(a\\right)-f\\left(a-h\\right)}{h}" },
        { id: "mR", latex: "m_{R}=\\frac{f\\left(a+h\\right)-f\\left(a\\right)}{h}" },
        { id: "L", latex: "y=f\\left(a\\right)+m_{L}\\left(x-a\\right)\\left\\{x\\le a\\right\\}", color: "red" },
        { id: "R", latex: "y=f\\left(a\\right)+m_{R}\\left(x-a\\right)\\left\\{x\\ge a\\right\\}", color: "green" },
      ],
      bounds: { left: -2, right: 6, bottom: -2, top: 5 },
    },
  },
]
