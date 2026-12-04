import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcv4uUnit3Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-increasing-extrema",
    title: "Critical Points, Increasing Intervals & Extrema",
    teaser: "When is a delivery drone highest, and when is it lowest?",
    level: "core",
    tags: ["critical points", "increasing", "decreasing", "local extrema", "absolute extrema", "first derivative test"],
    covers: [0],
    whyLearn: [
      {
        q: "How do you find the highest point of a flight without graphing?",
        a: "Set the derivative of altitude to 0. Those critical points, plus the endpoints, are the only candidates for the highest and lowest points.",
      },
      {
        q: "How do you know whether a function is rising or falling?",
        a: "Check the sign of f′: positive means increasing, negative means decreasing. A sign change at a critical point reveals a local max or min.",
      },
      {
        q: "Can the highest point be at an endpoint?",
        a: "Yes. On a closed interval, compare the function values at the critical points and at both endpoints. A drone can end its flight higher than its first peak.",
      },
    ],
    coreMath: {
      summary:
        "f is **increasing** where ⟦f'(x) > 0⟧ and **decreasing** where ⟦f'(x) < 0⟧. **Critical numbers** are where ⟦f'(x) = 0⟧ or f′ is undefined. **First derivative test**: if f′ changes from + to − at c, f(c) is a **local maximum**; from − to +, a **local minimum**; no sign change, neither. On a closed interval [a, b], the **absolute** max and min occur at critical numbers or endpoints: evaluate f at each and compare.",
      formulas: [
        { label: "Critical numbers", latex: tex`f'(c) = 0 \text{ or } f'(c) \text{ undefined}` },
        { label: "Example", latex: tex`f(x) = x^3 - 6x^2 + 9x + 1 \Rightarrow f'(x) = 3(x - 1)(x - 3)` },
        { label: "Closed interval method", latex: tex`\text{compare } f(a),\ f(b) \text{ and } f(c) \text{ for each critical } c \in (a, b)` },
      ],
      keyIdeas: [
        "Use a sign chart for f′ to find intervals of increase and decrease.",
        "f′(c) = 0 doesn't guarantee an extremum (e.g. x³ at 0).",
        "Local extrema need a sign change in f′.",
        "Absolute extrema on a closed interval always exist for continuous functions.",
      ],
    },
    civilian: {
      title: "A delivery drone's flight",
      scenario:
        "A drone's altitude over an 8-minute test is ⟦h(t) = t^3 - 12t^2 + 36t + 10⟧ m. Then ⟦h'(t) = 3t^2 - 24t + 36 = 3(t - 2)(t - 6)⟧, so the critical times are t = 2 and t = 6. It rises until t = 2 (42 m), descends until t = 6 (10 m) and rises again to 42 m at t = 8. Comparing ⟦h(0) = 10⟧, ⟦h(2) = 42⟧, ⟦h(6) = 10⟧ and ⟦h(8) = 42⟧: the absolute max is 42 m (at t = 2 and t = 8) and the absolute min is 10 m (at t = 0 and t = 6).",
      figures: [
        { label: "Critical times", value: "t = 2, 6 min" },
        { label: "Absolute max", value: "42 m" },
        { label: "Absolute min", value: "10 m" },
      ],
      takeaway: "Critical points plus endpoints give every candidate for the highest and lowest values.",
    },
    careers: [
      { title: "Drone Operations Engineer", sector: "Logistics & Aerospace", description: "Analyses flight profiles to keep drones within altitude limits and airspace rules." },
      { title: "Supply Chain Analyst", sector: "Business", description: "Finds when inventory peaks and dips to plan warehouse space and orders." },
      { title: "Hydrologist", sector: "Environment", description: "Identifies peak and minimum river levels from flow models to plan flood protection." },
    ],
    mathInAction: {
      problem:
        "For ⟦f(x) = x^3 - 6x^2 + 9x + 1⟧:\n(a) Find the critical numbers.\n(b) Find the intervals of increase and decrease.\n(c) Classify each critical point.\n(d) Find the absolute max and min on [0, 4].",
      parts: ["Critical numbers", "Intervals", "Classify", "Absolute extrema"],
      steps: [
        { text: "(a)", latex: tex`f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0 \Rightarrow x = 1,\ 3` },
        { text: "(b) Sign chart for f′: + on (−∞, 1), − on (1, 3), + on (3, ∞).", latex: tex`\text{increasing on } (-\infty, 1) \cup (3, \infty),\quad \text{decreasing on } (1, 3)` },
        { text: "(c) + to − at x = 1: local max f(1) = 5. − to + at x = 3: local min f(3) = 1." },
        { text: "(d) Evaluate the candidates.", latex: tex`f(0) = 1,\ f(1) = 5,\ f(3) = 1,\ f(4) = 5` },
        { text: "Absolute max 5 (at x = 1 and x = 4); absolute min 1 (at x = 0 and x = 3)." },
      ],
      answer: "(a) **x = 1, 3**. (b) Increasing on **(−∞, 1) ∪ (3, ∞)**, decreasing on **(1, 3)**. (c) **Local max (1, 5)**, **local min (3, 1)**. (d) Absolute max **5**, absolute min **1**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Derivative Sign Detective",
      mission: "The blue curve is f and the dashed orange curve is f′. Where f′ is above the axis, f is green (rising); below, f is red (falling). Drag the endpoints of the interval to find absolute extrema.",
      challenges: [
        "Read the critical numbers from where f′ crosses zero. Do they match x = 1 and 3?",
        "With the interval [0, 4], which points give the absolute max and min?",
        "Shrink the interval to [0, 2]. Where are the absolute extrema now?",
        "Edit f to the drone model t³ − 12t² + 36t + 10 and zoom out. Check the answers.",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=x^{3}-6x^{2}+9x+1", hidden: true },
        { id: "fp", latex: "y=f'\\left(x\\right)", color: "orange", lineStyle: "DASHED" },
        { id: "up", latex: "y=f\\left(x\\right)\\left\\{f'\\left(x\\right)\\ge0\\right\\}", color: "green" },
        { id: "dn", latex: "y=f\\left(x\\right)\\left\\{f'\\left(x\\right)\\le0\\right\\}", color: "red" },
        { id: "a", latex: "a=0", slider: { min: -1, max: 5, step: 0.5 } },
        { id: "b", latex: "b=4", slider: { min: -1, max: 5, step: 0.5 } },
        { id: "ends", latex: "\\left(a,f\\left(a\\right)\\right),\\left(b,f\\left(b\\right)\\right)", color: "purple", label: "endpoint", showLabel: true },
        { id: "crit", latex: "\\left(1,f\\left(1\\right)\\right),\\left(3,f\\left(3\\right)\\right)", color: "black" },
      ],
      bounds: { left: -1.5, right: 5.5, bottom: -6, top: 10 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-concavity-second-derivative",
    title: "Concavity, Inflection Points & the Second Derivative Test",
    teaser: "How can you tell the moment a product's sales growth starts to slow?",
    level: "core",
    tags: ["concavity", "inflection point", "second derivative", "second derivative test", "curve sketching", "growth"],
    covers: [1],
    migratedFrom: "Curve Sketching & Second Derivatives",
    whyLearn: [
      {
        q: "When does a hit product's growth start to slow?",
        a: "At the inflection point, where the second derivative changes sign. Sales still rise, but each week's increase is smaller than the last. Marketers watch for this moment.",
      },
      {
        q: "What does concavity tell you that the first derivative doesn't?",
        a: "Whether the slope itself is increasing (concave up, like a cup) or decreasing (concave down, like a cap). It describes how growth is changing.",
      },
      {
        q: "Is there a quicker way to classify critical points?",
        a: "The second derivative test: if f′(c) = 0 and f″(c) > 0, it's a local min; if f″(c) < 0, a local max. One evaluation replaces a whole sign chart.",
      },
    ],
    coreMath: {
      summary:
        "f is **concave up** where ⟦f''(x) > 0⟧ (slopes increasing, graph holds water) and **concave down** where ⟦f''(x) < 0⟧. A **point of inflection** is where concavity changes, so f″ changes sign (usually where ⟦f''(x) = 0⟧). **Second derivative test**: if ⟦f'(c) = 0⟧ and ⟦f''(c) > 0⟧, f has a local min at c; if ⟦f''(c) < 0⟧, a local max; if ⟦f''(c) = 0⟧, the test is inconclusive.",
      formulas: [
        { label: "Concavity", latex: tex`f''(x) > 0:\ \text{concave up} \qquad f''(x) < 0:\ \text{concave down}` },
        { label: "Example", latex: tex`f(x) = x^4 - 4x^3:\ f'' = 12x^2 - 24x = 12x(x - 2)` },
        { label: "Second derivative test", latex: tex`f'(c) = 0,\ f''(c) > 0 \Rightarrow \text{local min};\quad f''(c) < 0 \Rightarrow \text{local max}` },
      ],
      keyIdeas: [
        "f″(c) = 0 is a candidate, not a guarantee; check for a sign change.",
        "An inflection point is where f′ has a local max or min (steepest point).",
        "Concave up and increasing means growth is accelerating.",
        "If the second derivative test is inconclusive, use the first derivative test.",
      ],
    },
    civilian: {
      title: "A new phone's sales",
      scenario:
        "Total sales (thousands) of a new phone t weeks after launch are modelled by ⟦S(t) = -2t^3 + 18t^2 + 10t⟧ for 0 ≤ t ≤ 6. Weekly sales rate: ⟦S'(t) = -6t^2 + 36t + 10⟧. Then ⟦S''(t) = -12t + 36⟧, which is 0 at t = 3. Before week 3 the curve is concave up (sales accelerating); after, concave down (still selling, but more slowly). At the inflection point, the sales rate peaks at ⟦S'(3) = 64⟧ thousand phones per week.",
      figures: [
        { label: "S″(t) = 0", value: "t = 3 weeks" },
        { label: "Peak rate", value: "64 000 / week" },
        { label: "After week 3", value: "concave down" },
      ],
      takeaway: "Inflection points mark where growth stops speeding up and starts slowing down.",
    },
    careers: [
      { title: "Product Marketing Manager", sector: "Tech", description: "Watches for the inflection point in adoption curves to plan the next campaign or product." },
      { title: "Epidemiologist", sector: "Public Health", description: "Identifies when case growth turns concave down, signalling that an outbreak is slowing." },
      { title: "Structural Engineer", sector: "Construction", description: "Uses concavity of beam deflection curves to locate bending stresses." },
    ],
    mathInAction: {
      problem:
        "For ⟦f(x) = x^4 - 4x^3⟧:\n(a) Find the critical numbers and classify them.\n(b) Find the intervals of concavity and the points of inflection.",
      parts: ["Critical points", "Concavity"],
      steps: [
        { text: "(a)", latex: tex`f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3) = 0 \Rightarrow x = 0,\ 3` },
        { text: "Second derivative test at x = 3: ⟦f''(3) = 108 - 72 = 36 > 0⟧, so local min f(3) = −27. At x = 0, f″(0) = 0: inconclusive. f′ is negative on both sides of 0 (no sign change), so x = 0 is neither." },
        { text: "(b)", latex: tex`f''(x) = 12x^2 - 24x = 12x(x - 2)` },
        { text: "Sign chart: + on (−∞, 0), − on (0, 2), + on (2, ∞). Inflection points where it changes sign.", latex: tex`(0, 0) \text{ and } (2, -16)` },
      ],
      answer: "(a) **x = 3: local min (3, −27)**; **x = 0: neither** (horizontal tangent). (b) Concave up on **(−∞, 0) ∪ (2, ∞)**, down on **(0, 2)**; inflection points **(0, 0)** and **(2, −16)**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Concavity Colour Map",
      mission: "The curve is blue where it's concave up (f″ > 0) and orange where it's concave down (f″ < 0). Turn on f′ and f″ to see how they line up with the shape.",
      challenges: [
        "Find the inflection points from the colour change. Do they match (0, 0) and (2, −16)?",
        "Turn on f″. How does its sign match the colours?",
        "Turn on f′. Where is f′ at a local max or min? Compare with the inflection points.",
        "Edit f to the phone sales model −2x³ + 18x² + 10x and find its inflection point.",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=x^{4}-4x^{3}", hidden: true },
        { id: "cu", latex: "y=f\\left(x\\right)\\left\\{f''\\left(x\\right)\\ge0\\right\\}", color: "blue" },
        { id: "cd", latex: "y=f\\left(x\\right)\\left\\{f''\\left(x\\right)\\le0\\right\\}", color: "orange" },
        { id: "d1", latex: "y=f'\\left(x\\right)", color: "green", lineStyle: "DASHED", hidden: true },
        { id: "d2", latex: "y=f''\\left(x\\right)", color: "purple", lineStyle: "DASHED", hidden: true },
        { id: "ip", latex: "\\left(0,f\\left(0\\right)\\right),\\left(2,f\\left(2\\right)\\right)", color: "red", label: "inflection", showLabel: true },
      ],
      bounds: { left: -2, right: 5, bottom: -35, top: 25 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-curve-sketching",
    title: "Curve Sketching with Calculus",
    teaser: "Can you sketch a medicine's concentration curve exactly, with no graphing calculator?",
    level: "core",
    tags: ["curve sketching", "asymptotes", "critical points", "inflection points", "rational functions", "complete analysis"],
    covers: [2],
    whyLearn: [
      {
        q: "Why sketch by hand when software can graph?",
        a: "Software shows a window; analysis guarantees you haven't missed a peak, an asymptote or a hidden wiggle off-screen. Engineers use both.",
      },
      {
        q: "What does a complete analysis include?",
        a: "Domain, intercepts, symmetry, asymptotes, intervals of increase and decrease, extrema, concavity and inflection points. Together they pin down the shape exactly.",
      },
      {
        q: "Where is curve sketching used in real work?",
        a: "Pharmacology (dose curves), economics (cost curves), physics (potential energy) and any field where you need to know a function's full behaviour.",
      },
    ],
    coreMath: {
      summary:
        "**Curve-sketching checklist**: (1) domain; (2) intercepts; (3) symmetry (even/odd); (4) asymptotes (vertical, horizontal, oblique); (5) f′: critical numbers, intervals of increase/decrease, local extrema; (6) f″: concavity and points of inflection; (7) plot the key points and join them with the right shape. For ⟦f(x) = \\frac{x}{x^2 + 1}⟧: odd, HA y = 0, max ⟦\\left(1, \\frac{1}{2}\\right)⟧, min ⟦\\left(-1, -\\frac{1}{2}\\right)⟧, inflection at 0 and ⟦\\pm\\sqrt{3}⟧.",
      formulas: [
        { label: "First derivative", latex: tex`f(x) = \frac{x}{x^2 + 1} \Rightarrow f'(x) = \frac{1 - x^2}{(x^2 + 1)^2}` },
        { label: "Second derivative", latex: tex`f''(x) = \frac{2x(x^2 - 3)}{(x^2 + 1)^3}` },
        { label: "Key points", latex: tex`(\pm 1, \pm\tfrac{1}{2}) \text{ extrema},\quad (0, 0),\ \left(\pm\sqrt{3}, \pm\tfrac{\sqrt{3}}{4}\right) \text{ inflection}` },
      ],
      keyIdeas: [
        "Symmetry halves the work.",
        "The sign of f′ and f″ on each interval gives one of four shapes.",
        "Asymptotes come from the original function, not its derivatives.",
        "Check a few extra points if any region is unclear.",
      ],
    },
    civilian: {
      title: "A medicine's concentration curve",
      scenario:
        "A drug's concentration is ⟦C(t) = \\frac{50t}{t^2 + 4}⟧ mg/L. The quotient rule gives ⟦C'(t) = \\frac{50(4 - t^2)}{(t^2 + 4)^2}⟧, which is 0 at t = 2: the peak, ⟦C(2) = 12.5⟧ mg/L. C′ > 0 before 2 h (rising) and < 0 after (falling). The horizontal asymptote C = 0 shows the drug eventually clears. The second derivative is 0 at t = 0 and ⟦t = 2\\sqrt{3} \\approx 3.46⟧ h, where the decline is fastest.",
      figures: [
        { label: "Peak", value: "12.5 mg/L at 2 h" },
        { label: "Fastest decline", value: "t ≈ 3.46 h" },
        { label: "Long run", value: "C → 0" },
      ],
      takeaway: "Calculus confirms exactly where a curve peaks, bends and levels off.",
    },
    careers: [
      { title: "Pharmacokinetic Modeller", sector: "Health Science", description: "Analyses concentration curves to find peaks, clearance rates and safe dosing intervals." },
      { title: "Quantitative Analyst", sector: "Finance", description: "Studies the full shape of pricing and risk curves, not just a few values." },
      { title: "Physics Researcher", sector: "Science", description: "Sketches potential-energy curves to find stable and unstable equilibrium points." },
    ],
    mathInAction: {
      problem:
        "Sketch ⟦f(x) = \\dfrac{x}{x^2 + 1}⟧ using a complete analysis: domain, intercepts, symmetry, asymptotes, extrema, concavity and inflection points.",
      parts: ["Domain and intercepts", "Symmetry and asymptotes", "Extrema", "Concavity"],
      steps: [
        { text: "Domain ℝ (the denominator is never 0). Only intercept: (0, 0)." },
        { text: "f(−x) = −f(x): odd (origin symmetry). Degree of numerator < degree of denominator: HA y = 0. No VA." },
        { text: "Critical numbers.", latex: tex`f'(x) = \frac{1 - x^2}{(x^2 + 1)^2} = 0 \Rightarrow x = \pm 1:\ \text{max } \left(1, \tfrac{1}{2}\right),\ \text{min } \left(-1, -\tfrac{1}{2}\right)` },
        { text: "Inflection points.", latex: tex`f''(x) = \frac{2x(x^2 - 3)}{(x^2 + 1)^3} = 0 \Rightarrow x = 0,\ \pm\sqrt{3}` },
        { text: "Concave down on (−∞, −√3) and (0, √3); concave up on (−√3, 0) and (√3, ∞)." },
      ],
      answer: "Odd function through **(0, 0)**, **HA y = 0**, **max (1, ½)**, **min (−1, −½)**, inflection at **x = 0, ±√3**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Curve Sketch Checker",
      mission: "Sketch the curve yourself first, then reveal the graph and its key points. The sliders change the model to C(t) = Dt ÷ (t² + k).",
      challenges: [
        "With D = 1 and k = 1 (the worked solution), check the max, min and inflection points.",
        "Set D = 50 and k = 4 for the medicine model, then zoom out (scroll or pinch) until the peak is in view. Is it at (2, 12.5)?",
        "Where is the curve falling fastest for D = 50, k = 4? Compare with 2√3.",
        "Predict how changing k moves the peak, then test it.",
      ],
      expressions: [
        { id: "D", latex: "D=1", slider: { min: 1, max: 60, step: 1 } },
        { id: "k", latex: "k=1", slider: { min: 0.5, max: 10, step: 0.5 } },
        { id: "f", latex: "f\\left(x\\right)=\\frac{Dx}{x^{2}+k}", color: "blue" },
        { id: "ext", latex: "\\left(\\left[-\\sqrt{k},\\sqrt{k}\\right],f\\left(\\left[-\\sqrt{k},\\sqrt{k}\\right]\\right)\\right)", color: "red", label: "extremum", showLabel: true },
        { id: "inf", latex: "\\left(\\left[-\\sqrt{3k},0,\\sqrt{3k}\\right],f\\left(\\left[-\\sqrt{3k},0,\\sqrt{3k}\\right]\\right)\\right)", color: "purple", label: "inflection", showLabel: true },
        { id: "ha", latex: "y=0", color: "green", lineStyle: "DASHED" },
      ],
      bounds: { left: -6, right: 6, bottom: -1, top: 1 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-optimization",
    title: "Optimization Problems",
    teaser: "What size squares should you cut to make the biggest possible box?",
    level: "core",
    tags: ["optimization", "maximum", "minimum", "box problem", "fencing", "cost minimization"],
    covers: [3],
    whyLearn: [
      {
        q: "What's the biggest box you can fold from a 20 × 30 cm sheet?",
        a: "Volume ⟦V(x) = x(30 - 2x)(20 - 2x)⟧. Setting V′(x) = 0 gives a cut of about 3.92 cm and a maximum volume of about 1056 cm³.",
      },
      {
        q: "How do companies decide where to lay pipelines or roads?",
        a: "They write total cost as a function of the route and minimize it with derivatives. Going partly across a river and partly along the shore can save millions.",
      },
      {
        q: "Is there a standard method?",
        a: "Yes: draw, define variables, write the quantity to optimize as a function of one variable, find its domain, set the derivative to 0, and check endpoints.",
      },
    ],
    coreMath: {
      summary:
        "**Optimization** steps: (1) sketch and label; (2) write the **objective function** to maximize or minimize; (3) use a **constraint** to reduce it to one variable; (4) state the domain; (5) find critical numbers (set the derivative to 0); (6) test them, plus the endpoints, to find the absolute max or min; (7) answer the question in context with units.",
      formulas: [
        { label: "Box", latex: tex`V(x) = x(30 - 2x)(20 - 2x),\quad V'(x) = 12x^2 - 200x + 600 = 0 \Rightarrow x \approx 3.92` },
        { label: "Fence along a river", latex: tex`A = x(1200 - 2x),\quad A' = 1200 - 4x = 0 \Rightarrow x = 300` },
        { label: "Can with least surface area", latex: tex`V = \pi r^2h \text{ fixed} \Rightarrow h = 2r` },
      ],
      keyIdeas: [
        "Always reduce to one variable before differentiating.",
        "State the domain from the physical situation.",
        "Check endpoints; the answer isn't always at a critical point.",
        "Use the second derivative or a sign chart to confirm max vs min.",
      ],
    },
    civilian: {
      title: "Fencing a riverside pasture",
      scenario:
        "A farmer has 1200 m of fencing to enclose a rectangular pasture along a straight river (no fence needed on the river side). With width x (the two sides) and length 1200 − 2x: ⟦A(x) = x(1200 - 2x)⟧, domain 0 < x < 600. ⟦A'(x) = 1200 - 4x = 0⟧ gives x = 300. Since A″ = −4 < 0, it's a maximum: 300 m × 600 m = 180 000 m² (18 hectares). The long side is twice the short sides.",
      figures: [
        { label: "A(x)", value: "x(1200 − 2x)" },
        { label: "Best width", value: "300 m" },
        { label: "Max area", value: "180 000 m²" },
      ],
      takeaway: "Optimization turns a design question into finding where a derivative equals zero.",
    },
    careers: [
      { title: "Industrial Engineer", sector: "Manufacturing", description: "Minimizes material, time and cost in production processes using optimization." },
      { title: "Logistics Planner", sector: "Transportation", description: "Optimizes delivery routes and warehouse layouts to cut fuel and time." },
      { title: "Agricultural Engineer", sector: "Agriculture", description: "Designs fields, irrigation and storage to make the most of limited land and materials." },
    ],
    mathInAction: {
      problem:
        "(a) Cut equal squares from the corners of a 20 cm × 30 cm sheet to make an open box. Find the cut size that maximizes the volume and the maximum volume.\n(b) A 355 mL (cm³) can must use the least metal. Find its radius and height.",
      parts: ["Box", "Can"],
      steps: [
        { text: "(a) Domain 0 < x < 10.", latex: tex`V = 4x^3 - 100x^2 + 600x \Rightarrow V' = 12x^2 - 200x + 600 = 0` },
        { text: "Quadratic formula.", latex: tex`x = \frac{200 \pm \sqrt{11\,200}}{24} \approx 3.92 \text{ or } 12.74` },
        { text: "Only 3.92 is in the domain. V(3.92) ≈ 1056 cm³ (and V = 0 at both endpoints), so it's the max." },
        { text: "(b) ⟦h = \\frac{355}{\\pi r^2}⟧, so surface area ⟦S = 2\\pi r^2 + \\frac{710}{r}⟧.", latex: tex`S' = 4\pi r - \frac{710}{r^2} = 0 \Rightarrow r = \sqrt[3]{\frac{355}{2\pi}} \approx 3.84 \text{ cm},\ h = 2r \approx 7.67 \text{ cm}` },
      ],
      answer: "(a) Cut **≈ 3.92 cm** squares; max volume **≈ 1056 cm³**. (b) **r ≈ 3.84 cm**, **h ≈ 7.67 cm** (height = diameter).",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "optimization-studio",
      title: "Optimization Studio",
      mission: "Find the biggest box by adjusting the cut size until the tangent is flat. Then switch to the pipeline and find the cheapest landing point.",
      challenges: [
        "With a 20 × 30 sheet, find the cut where V′ ≈ 0. Does it match 3.92 cm?",
        "Make the sheet square (25 × 25). Is the best cut one-sixth of the side?",
        "In the pipeline, find the cheapest landing point with the default costs.",
        "Make underwater pipe twice as expensive. How far downstream does the best landing point move?",
      ],
      config: { startTab: "box" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-related-rates",
    title: "Related Rates",
    teaser: "How fast is a plane moving away from a radar station?",
    level: "core",
    tags: ["related rates", "implicit differentiation", "chain rule", "ladder problem", "radar", "rates"],
    covers: [4],
    whyLearn: [
      {
        q: "How fast is a plane moving away from a radar station?",
        a: "A plane at 6 km altitude flying at 800 km/h is 8 km past the station horizontally, so it's 10 km away. The distance grows at ⟦\\frac{8}{10} \\times 800 = 640⟧ km/h, slower than the plane's own speed.",
      },
      {
        q: "Why does a sliding ladder's top move at a different speed than its bottom?",
        a: "Its length is fixed, so ⟦x^2 + y^2 = 25⟧ links the two positions. Differentiating links their rates: ⟦x\\frac{dx}{dt} + y\\frac{dy}{dt} = 0⟧.",
      },
      {
        q: "What makes a problem “related rates”?",
        a: "Two or more quantities change over time and are linked by an equation. Knowing one rate lets you find another.",
      },
    ],
    coreMath: {
      summary:
        "In a **related rates** problem, quantities that change with time are linked by an equation. Steps: (1) draw and label variables (don't substitute changing values yet); (2) write the equation relating them; (3) **differentiate both sides with respect to t** (implicit differentiation with the chain rule); (4) substitute the known values at the instant asked; (5) solve for the unknown rate, with units and sign.",
      formulas: [
        { label: "Ladder", latex: tex`x^2 + y^2 = 25 \Rightarrow 2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0` },
        { label: "Balloon", latex: tex`V = \tfrac{4}{3}\pi r^3 \Rightarrow \frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}` },
        { label: "Radar distance", latex: tex`s^2 = x^2 + h^2 \Rightarrow \frac{ds}{dt} = \frac{x}{s}\cdot\frac{dx}{dt}` },
      ],
      keyIdeas: [
        "Only substitute values after differentiating.",
        "Constants (like a fixed ladder length) have derivative 0.",
        "A negative rate means the quantity is decreasing.",
        "Use similar triangles or Pythagoras to relate the variables.",
      ],
    },
    civilian: {
      title: "Tracking a plane on radar",
      scenario:
        "A plane flies level at 6 km altitude and 800 km/h directly over a radar station. Let x be its horizontal distance and s its straight-line distance: ⟦s^2 = x^2 + 36⟧. Differentiating, ⟦2s\\frac{ds}{dt} = 2x\\frac{dx}{dt}⟧. When x = 8 km, s = 10 km, so ⟦\\frac{ds}{dt} = \\frac{8}{10}(800) = 640⟧ km/h. As the plane gets farther away, ⟦\\frac{x}{s}⟧ approaches 1 and the radar sees it receding at almost its full 800 km/h.",
      figures: [
        { label: "Relation", value: "s² = x² + 36" },
        { label: "At x = 8 km", value: "s = 10 km" },
        { label: "ds/dt", value: "640 km/h" },
      ],
      takeaway: "Differentiate the relationship, then substitute the moment you care about.",
    },
    careers: [
      { title: "Air Traffic Controller", sector: "Aviation", description: "Interprets radar data where closing and receding speeds depend on geometry, not just aircraft speed." },
      { title: "Civil Engineer", sector: "Infrastructure", description: "Calculates how fast water levels rise in reservoirs and tanks of different shapes." },
      { title: "Medical Researcher", sector: "Health Science", description: "Relates the growth rate of a tumour's radius to the growth rate of its volume." },
    ],
    mathInAction: {
      problem:
        "(a) A 5 m ladder leans against a wall. Its foot slides away at 0.5 m/s. How fast is the top sliding down when the foot is 3 m from the wall?\n(b) A balloon is inflated at 100 cm³/s. How fast is its radius growing when r = 10 cm?",
      parts: ["Ladder", "Balloon"],
      steps: [
        { text: "(a) ⟦x^2 + y^2 = 25⟧. When x = 3, y = 4.", latex: tex`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0 \Rightarrow \frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}` },
        { text: "Substitute.", latex: tex`\frac{dy}{dt} = -\frac{3}{4}(0.5) = -0.375 \text{ m/s}` },
        { text: "(b) Differentiate ⟦V = \\tfrac{4}{3}\\pi r^3⟧.", latex: tex`100 = 4\pi(10)^2\frac{dr}{dt} \Rightarrow \frac{dr}{dt} = \frac{100}{400\pi} \approx 0.0796 \text{ cm/s}` },
      ],
      answer: "(a) The top slides down at **0.375 m/s**. (b) The radius grows at **≈ 0.080 cm/s**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Sliding Ladder",
      mission: "Drag the foot of the 5 m ladder away from the wall with slider x. The readout shows how fast the top slides when the foot moves at 0.5 m/s.",
      challenges: [
        "At x = 3, is the top's speed 0.375 m/s downward?",
        "Move x toward 5. What happens to the top's speed? Why?",
        "At what x do the foot and the top move at the same speed?",
        "Change the ladder length L to 8 m. Repeat the first challenge with x = 4.8.",
      ],
      expressions: [
        { id: "L", latex: "L=5", slider: { min: 3, max: 10, step: 0.5 } },
        { id: "x", latex: "x_{1}=3", slider: { min: 0.1, max: 9.9, step: 0.1 } },
        { id: "y", latex: "y_{1}=\\sqrt{L^{2}-x_{1}^{2}}" },
        { id: "lad", latex: "\\left(x_{1}t,y_{1}\\left(1-t\\right)\\right)", color: "orange" },
        { id: "wall", latex: "x=0", color: "black" },
        { id: "rate", latex: "r_{top}=-\\frac{x_{1}}{y_{1}}\\cdot0.5" },
        { id: "top", latex: "\\left(0,y_{1}\\right)", color: "red", label: "top", showLabel: true },
        { id: "foot", latex: "\\left(x_{1},0\\right)", color: "blue", label: "foot", showLabel: true },
      ],
      bounds: { left: -1, right: 11, bottom: -1, top: 11 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-motion-calculus",
    title: "Motion: Displacement, Velocity & Acceleration",
    teaser: "A car goes forward, reverses, then goes forward again. How far did it really travel?",
    level: "core",
    tags: ["motion", "velocity", "acceleration", "speeding up", "slowing down", "total distance"],
    covers: [5],
    whyLearn: [
      {
        q: "How can a car end up 36 m from the start but travel 44 m?",
        a: "Displacement only counts where you end up. If the car backs up for part of the trip, the total distance is larger. Calculus finds the turning points where velocity is 0.",
      },
      {
        q: "When is a car speeding up?",
        a: "When velocity and acceleration have the same sign. Braking while reversing (negative velocity, positive acceleration) means slowing down.",
      },
      {
        q: "Where are motion derivatives used outside class?",
        a: "Vehicle telemetry, sports analytics, robotics and video-game physics all compute velocity and acceleration from position data.",
      },
    ],
    coreMath: {
      summary:
        "For a particle moving along a line with position ⟦s(t)⟧: **velocity** ⟦v = s'(t)⟧, **acceleration** ⟦a = v'(t) = s''(t)⟧. The particle is **at rest** when v = 0, moving in the positive direction when v > 0 and the negative direction when v < 0. It **speeds up** when v and a have the same sign. **Displacement** = s(end) − s(start); **total distance** adds the distances of each leg between turning points (where v changes sign).",
      formulas: [
        { label: "Derivatives", latex: tex`v(t) = s'(t),\quad a(t) = s''(t)` },
        { label: "Example", latex: tex`s(t) = t^3 - 9t^2 + 24t \Rightarrow v = 3(t - 2)(t - 4),\ a = 6t - 18` },
        { label: "Total distance", latex: tex`|s(2) - s(0)| + |s(4) - s(2)| + |s(6) - s(4)| = 20 + 4 + 20 = 44` },
      ],
      keyIdeas: [
        "Find turning points by solving v(t) = 0.",
        "Speed is |v|; it can increase while velocity decreases (if v < 0).",
        "Displacement can be smaller than distance travelled.",
        "Sketch a motion diagram along a number line to check your answers.",
      ],
    },
    civilian: {
      title: "A car manoeuvring in a lot",
      scenario:
        "A car's position along a straight lane is ⟦s(t) = t^3 - 9t^2 + 24t⟧ m. Its velocity ⟦v(t) = 3(t - 2)(t - 4)⟧ is 0 at t = 2 s and t = 4 s. It drives forward to 20 m, reverses to 16 m, then goes forward to 36 m at t = 6 s. Displacement: 36 m. Total distance: 20 + 4 + 20 = 44 m. Between 2 s and 3 s, v and a are both negative: the car is speeding up in reverse.",
      figures: [
        { label: "At rest", value: "t = 2 s and 4 s" },
        { label: "Displacement", value: "36 m" },
        { label: "Total distance", value: "44 m" },
      ],
      takeaway: "Turning points split a motion into legs; add their lengths for total distance.",
    },
    careers: [
      { title: "Robotics Engineer", sector: "Robotics", description: "Programs motion profiles with controlled velocity and acceleration so robots move precisely." },
      { title: "Sports Biomechanist", sector: "Athletics", description: "Measures athletes' velocity and acceleration to improve technique and prevent injury." },
      { title: "Game Physics Programmer", sector: "Entertainment", description: "Updates characters' positions each frame from velocity and acceleration." },
    ],
    mathInAction: {
      problem:
        "A particle moves with ⟦s(t) = t^3 - 9t^2 + 24t⟧ (m) for 0 ≤ t ≤ 6.\n(a) Find v(t) and a(t).\n(b) When is the particle at rest?\n(c) When is it speeding up?\n(d) Find the displacement and the total distance travelled.",
      parts: ["Derivatives", "At rest", "Speeding up", "Distance"],
      steps: [
        { text: "(a)", latex: tex`v(t) = 3t^2 - 18t + 24 = 3(t - 2)(t - 4) \qquad a(t) = 6t - 18` },
        { text: "(b) v = 0 at t = 2 s and t = 4 s." },
        { text: "(c) v: + on (0, 2), − on (2, 4), + on (4, 6). a: − on (0, 3), + on (3, 6). Same signs on (2, 3) and (4, 6).", latex: tex`\text{speeding up on } (2, 3) \cup (4, 6)` },
        { text: "(d) s(0) = 0, s(2) = 20, s(4) = 16, s(6) = 36.", latex: tex`\text{displacement } 36 - 0 = 36 \text{ m};\quad \text{distance } 20 + 4 + 20 = 44 \text{ m}` },
      ],
      answer: "(a) **v = 3(t − 2)(t − 4)**, **a = 6t − 18**. (b) **t = 2 s, 4 s**. (c) **(2, 3) ∪ (4, 6)**. (d) Displacement **36 m**, distance **44 m**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "motion-lab",
      title: "Motion Lab: Car on a Straight Road",
      mission: "Play the car's motion and watch the velocity and acceleration arrows. The distance counter adds up every metre travelled, including reversing.",
      challenges: [
        "Pause at t = 2 and t = 4. What do you notice about the velocity arrow?",
        "When is the car speeding up while reversing?",
        "At t = 6, compare the distance travelled with the position. Explain the difference.",
        "Switch to Mass on a spring. When is it speeding up?",
      ],
      config: { preset: "car" },
    },
  },
]
