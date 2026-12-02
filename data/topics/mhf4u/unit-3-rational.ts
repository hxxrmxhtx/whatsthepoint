import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mhf4uUnit3Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-reciprocal-functions",
    title: "Reciprocal Functions",
    teaser: "Why does adding more painters help less and less?",
    level: "core",
    tags: ["reciprocal functions", "1/f(x)", "vertical asymptotes", "horizontal asymptote", "invariant points", "inverse variation"],
    covers: [0],
    whyLearn: [
      {
        q: "Why doesn't doubling the crew always halve the time saved?",
        a: "If a job takes 12 hours of work, n painters need ⟦T = \\frac{12}{n}⟧ hours. Going from 1 to 2 painters saves 6 hours; going from 6 to 7 saves only about 17 minutes. Reciprocal functions flatten out.",
      },
      {
        q: "What happens to 1/f(x) where f(x) = 0?",
        a: "You'd divide by zero, so the reciprocal shoots off to ±∞: a vertical asymptote. Every zero of f becomes an asymptote of 1/f.",
      },
      {
        q: "Are any points unchanged by taking the reciprocal?",
        a: "Yes. Wherever f(x) = 1 or −1, the reciprocal is also 1 or −1. These invariant points anchor the sketch.",
      },
    ],
    coreMath: {
      summary:
        "The **reciprocal** of a function f is ⟦y = \\frac{1}{f(x)}⟧. To sketch it from f: each **zero** of f becomes a **vertical asymptote**; where f is large, ⟦\\frac{1}{f}⟧ is close to 0 (so a linear or quadratic f gives a **horizontal asymptote** y = 0); points where ⟦f(x) = \\pm 1⟧ are **invariant**; and ⟦\\frac{1}{f}⟧ has the same sign as f but is increasing where f is decreasing (and vice versa). A maximum of f becomes a minimum of ⟦\\frac{1}{f}⟧.",
      formulas: [
        { label: "Reciprocal", latex: tex`y = \frac{1}{f(x)}` },
        { label: "Linear example", latex: tex`f(x) = x - 3 \Rightarrow y = \frac{1}{x - 3}:\ \text{VA } x = 3,\ \text{HA } y = 0` },
        { label: "Quadratic example", latex: tex`y = \frac{1}{x^2 - 4}:\ \text{VAs } x = \pm 2,\ \text{HA } y = 0,\ y\text{-int } -\tfrac{1}{4}` },
      ],
      keyIdeas: [
        "Same sign: where f is positive, so is 1/f.",
        "Invariant points: solve f(x) = 1 and f(x) = −1.",
        "A vertex of a parabola at (h, k) becomes a turning point (h, 1/k) of the reciprocal, if k ≠ 0.",
        "If f has no zeros, 1/f has no vertical asymptotes.",
      ],
    },
    civilian: {
      title: "Hiring painters",
      scenario:
        "Painting a house takes 12 person-hours, so with n painters it takes ⟦T(n) = \\frac{12}{n}⟧ hours. One painter: 12 h. Two: 6 h (saving 6 h). Three: 4 h (saving 2 h). Six: 2 h. Seven: about 1.71 h, saving only about 17 minutes. At $40 per painter-hour the cost stays $480 regardless, but the time saved per extra painter shrinks toward 0: the graph approaches its horizontal asymptote T = 0.",
      figures: [
        { label: "Model", value: "T = 12/n" },
        { label: "1 → 2 painters", value: "saves 6 h" },
        { label: "6 → 7 painters", value: "saves ≈ 17 min" },
      ],
      takeaway: "Reciprocal relationships show diminishing returns.",
    },
    careers: [
      { title: "Project Manager", sector: "Construction", description: "Balances crew size against time, knowing that extra workers give diminishing time savings." },
      { title: "Electrical Engineer", sector: "Electronics", description: "Uses reciprocal relationships like current = voltage ÷ resistance when designing circuits." },
      { title: "Photographer", sector: "Media", description: "Works with shutter speeds and f-stops, which follow reciprocal and inverse-square relationships with light." },
    ],
    mathInAction: {
      problem:
        "Given ⟦f(x) = x^2 - 4⟧, sketch ⟦g(x) = \\dfrac{1}{x^2 - 4}⟧ by finding:\n(a) the vertical and horizontal asymptotes;\n(b) the y-intercept and any turning point;\n(c) the invariant points;\n(d) the intervals where g is positive.",
      parts: ["Asymptotes", "Intercept and turning point", "Invariant points", "Sign"],
      steps: [
        { text: "(a) Zeros of f: x = ±2 are the vertical asymptotes. f grows without bound, so g → 0: horizontal asymptote y = 0." },
        { text: "(b) f has its minimum at (0, −4), so g has a local maximum at (0, −¼), which is also the y-intercept.", latex: tex`g(0) = \frac{1}{-4} = -\tfrac{1}{4}` },
        { text: "(c) Solve f(x) = ±1.", latex: tex`x^2 - 4 = 1 \Rightarrow x = \pm\sqrt{5} \qquad x^2 - 4 = -1 \Rightarrow x = \pm\sqrt{3}` },
        { text: "(d) g has the same sign as f, which is positive for |x| > 2.", latex: tex`g(x) > 0 \text{ on } (-\infty, -2) \cup (2, \infty)` },
      ],
      answer: "(a) **VAs x = ±2**, **HA y = 0**. (b) **(0, −¼)**, a local maximum. (c) **(±√5, 1)** and **(±√3, −1)**. (d) **(−∞, −2) ∪ (2, ∞)**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Reciprocal Shadow",
      mission: "The dashed curve is f(x) = a(x − p)(x − q) and the blue curve is its reciprocal 1/f(x). The purple lines y = ±1 show where the two graphs share invariant points.",
      challenges: [
        "With the defaults (x² − 4), find both vertical asymptotes and the turning point of the reciprocal.",
        "Move p and q together until they meet. What happens to the vertical asymptotes?",
        "Make a = −1. How does the reciprocal change?",
        "Add 5 to f with slider c so f has no zeros. How many vertical asymptotes does 1/f have now?",
      ],
      expressions: [
        { id: "a", latex: "a=1", slider: { min: -2, max: 2, step: 0.5 } },
        { id: "p", latex: "p=-2", slider: { min: -5, max: 5, step: 0.5 } },
        { id: "q", latex: "q=2", slider: { min: -5, max: 5, step: 0.5 } },
        { id: "c", latex: "c=0", slider: { min: -5, max: 8, step: 0.5 } },
        { id: "f", latex: "f\\left(x\\right)=a\\left(x-p\\right)\\left(x-q\\right)+c", color: "black", lineStyle: "DASHED" },
        { id: "g", latex: "y=\\frac{1}{f\\left(x\\right)}", color: "blue" },
        { id: "inv", latex: "y=\\pm1", color: "purple", lineStyle: "DOTTED" },
      ],
      bounds: { left: -7, right: 7, bottom: -5, top: 5 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-asymptotes-holes",
    title: "Asymptotes, Holes & Discontinuities",
    teaser: "Why does a camera lens need to be farther from the sensor for close-up shots?",
    level: "core",
    tags: ["vertical asymptotes", "horizontal asymptotes", "oblique asymptotes", "holes", "discontinuity", "rational functions"],
    covers: [1],
    whyLearn: [
      {
        q: "How does a camera focus on objects at different distances?",
        a: "The lens equation gives the image distance as a rational function of object distance. With a 50 mm lens, a subject 2 m away focuses about 51.3 mm behind the lens; as the subject approaches 50 mm, the image distance blows up: a vertical asymptote.",
      },
      {
        q: "What's the difference between a hole and an asymptote?",
        a: "Both come from a zero denominator. If the factor cancels with the numerator, it's a single missing point (a hole). If it doesn't cancel, the graph shoots off to infinity.",
      },
      {
        q: "When does a graph have a slanted asymptote?",
        a: "When the numerator's degree is exactly one more than the denominator's. Long division reveals the line the graph approaches.",
      },
    ],
    coreMath: {
      summary:
        "For a **rational function** ⟦f(x) = \\frac{p(x)}{q(x)}⟧, factor both parts first. A factor that **cancels** gives a **hole** (a point discontinuity). A remaining zero of q gives a **vertical asymptote**. Compare degrees for end behaviour: if deg p < deg q, the **horizontal asymptote** is y = 0; if the degrees are equal, it's ⟦y = \\frac{\\text{leading coefficient of } p}{\\text{leading coefficient of } q}⟧; if deg p = deg q + 1, divide to find an **oblique asymptote**.",
      formulas: [
        { label: "Hole", latex: tex`\frac{x^2 - 1}{x - 1} = x + 1,\ x \ne 1 \Rightarrow \text{hole at } (1, 2)` },
        { label: "Equal degrees", latex: tex`y = \frac{2x + 1}{x - 3}:\ \text{VA } x = 3,\ \text{HA } y = 2` },
        { label: "Oblique asymptote", latex: tex`\frac{x^2 + 1}{x - 1} = x + 1 + \frac{2}{x - 1} \Rightarrow y = x + 1` },
      ],
      keyIdeas: [
        "Always factor and cancel before naming asymptotes.",
        "A graph may cross a horizontal asymptote, but never a vertical one.",
        "Find a hole's y-value by substituting into the simplified function.",
        "Check the behaviour near each VA by testing a value just left and right of it.",
      ],
    },
    civilian: {
      title: "Focusing a camera lens",
      scenario:
        "For a lens with focal length f = 50 mm, the image forms at ⟦d_i = \\frac{50\\,d_o}{d_o - 50}⟧ mm, where ⟦d_o⟧ is the subject's distance. For a subject 2 m (2000 mm) away, ⟦d_i = \\frac{100\\,000}{1950} \\approx 51.3⟧ mm. For a far mountain, ⟦d_i⟧ approaches 50 mm (horizontal asymptote ⟦d_i = 50⟧). As the subject moves closer toward 50 mm, ⟦d_i⟧ grows without bound (vertical asymptote ⟦d_o = 50⟧), which is why macro photography needs extension tubes.",
      figures: [
        { label: "Model", value: "dᵢ = 50dₒ ÷ (dₒ − 50)" },
        { label: "Subject at 2 m", value: "dᵢ ≈ 51.3 mm" },
        { label: "Asymptotes", value: "dₒ = 50, dᵢ = 50" },
      ],
      takeaway: "Asymptotes describe limits a real system approaches but can't reach.",
    },
    careers: [
      { title: "Optical Engineer", sector: "Technology", description: "Designs lenses for phones and cameras using rational lens equations and their asymptotes." },
      { title: "Pharmacokineticist", sector: "Health Science", description: "Models drug concentrations with rational functions that level off toward a horizontal asymptote." },
      { title: "Economist", sector: "Finance", description: "Uses average-cost functions whose horizontal asymptotes show the lowest cost per unit achievable." },
    ],
    mathInAction: {
      problem:
        "For ⟦f(x) = \\dfrac{2x^2 - 8}{x^2 - x - 2}⟧, find:\n(a) any holes;\n(b) the vertical and horizontal asymptotes;\n(c) the x- and y-intercepts.",
      parts: ["Holes", "Asymptotes", "Intercepts"],
      steps: [
        { text: "Factor both parts.", latex: tex`f(x) = \frac{2(x - 2)(x + 2)}{(x - 2)(x + 1)}` },
        { text: "(a) (x − 2) cancels, so there's a hole at x = 2. Use the simplified function for its y-value.", latex: tex`f(x) = \frac{2(x + 2)}{x + 1},\ x \ne 2 \Rightarrow \text{hole at } \left(2, \tfrac{8}{3}\right)` },
        { text: "(b) The remaining zero of the denominator gives the VA. The degrees are equal, so divide the leading coefficients.", latex: tex`\text{VA } x = -1 \qquad \text{HA } y = \tfrac{2}{1} = 2` },
        { text: "(c) x-intercept from the simplified numerator; y-intercept from f(0).", latex: tex`x = -2 \qquad f(0) = \frac{-8}{-2} = 4` },
      ],
      answer: "(a) **Hole at (2, 8/3)**. (b) **VA x = −1**, **HA y = 2**. (c) **x-intercept −2**, **y-intercept 4**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Hole or Asymptote?",
      mission: "The blue curve is f(x) = 2(x − h)(x + 2) ÷ ((x − h)(x + 1)). The open circle marks the hole. Move h and watch what cancels.",
      challenges: [
        "With h = 2, find the hole, the vertical asymptote and the horizontal asymptote.",
        "Set h = −1. What happens to the vertical asymptote now that the factor appears twice in the denominator?",
        "Set h = −2. Where is the hole, and what happens to the x-intercept?",
        "Turn on the lens model (orange). Read its two asymptotes.",
      ],
      expressions: [
        { id: "h", latex: "h=2", slider: { min: -4, max: 4, step: 1 } },
        { id: "f", latex: "y=\\frac{2\\left(x-h\\right)\\left(x+2\\right)}{\\left(x-h\\right)\\left(x+1\\right)}", color: "blue" },
        { id: "hole", latex: "\\left(h,\\frac{2\\left(h+2\\right)}{h+1}\\right)", color: "red", label: "hole", showLabel: true },
        { id: "va", latex: "x=-1", color: "red", lineStyle: "DASHED" },
        { id: "ha", latex: "y=2", color: "green", lineStyle: "DASHED" },
        { id: "lens", latex: "y=\\frac{50x}{x-50}\\left\\{x>0\\right\\}", color: "orange", hidden: true },
      ],
      bounds: { left: -8, right: 8, bottom: -8, top: 10 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-graphing-rational-functions",
    title: "Graphing Rational Functions",
    teaser: "How much medicine is in your blood 2 hours after a dose, and when is it nearly gone?",
    level: "core",
    tags: ["graphing rational functions", "sign chart", "intercepts", "asymptotes", "drug concentration", "behaviour near asymptotes"],
    covers: [2],
    migratedFrom: "Polynomial & Rational Functions",
    whyLearn: [
      {
        q: "How do pharmacists know when a medicine peaks?",
        a: "Concentration models like ⟦C(t) = \\frac{50t}{t^2 + 4}⟧ rise, peak and then fade toward 0. This one peaks at 12.5 mg/L after 2 hours.",
      },
      {
        q: "Is there a reliable recipe for sketching rational functions?",
        a: "Yes: domain, intercepts, asymptotes, a sign chart, then behaviour near each asymptote. Five steps and you can sketch almost any of them without technology.",
      },
      {
        q: "Can a graph cross its horizontal asymptote?",
        a: "Yes. A horizontal asymptote only describes end behaviour. ⟦\\frac{x + 1}{x^2 - 4}⟧ crosses y = 0 at x = −1 and still approaches it at both ends.",
      },
    ],
    coreMath: {
      summary:
        "To graph ⟦f(x) = \\frac{p(x)}{q(x)}⟧: (1) factor and state the **domain**; (2) find **holes**, **x-intercepts** (zeros of the simplified numerator) and the **y-intercept** f(0); (3) find **vertical** and **horizontal/oblique asymptotes**; (4) make a **sign chart** using every zero of the numerator and denominator; (5) check the behaviour on each side of each VA (does f go to +∞ or −∞?). Then sketch, joining the pieces smoothly.",
      formulas: [
        { label: "Example", latex: tex`f(x) = \frac{x + 1}{(x - 2)(x + 2)}` },
        { label: "Features", latex: tex`x\text{-int } -1,\ y\text{-int } -\tfrac{1}{4},\ \text{VAs } x = \pm 2,\ \text{HA } y = 0` },
        { label: "Drug model", latex: tex`C(t) = \frac{50t}{t^2 + 4},\quad C(2) = 12.5 \text{ (peak)},\quad C \to 0` },
      ],
      keyIdeas: [
        "Signs can only change at zeros or vertical asymptotes.",
        "Near a VA, test a value just to the left and just to the right.",
        "If the denominator is never zero (like t² + 4), there's no vertical asymptote.",
        "Use a few extra points to check the shape between features.",
      ],
    },
    civilian: {
      title: "Tracking a medicine dose",
      scenario:
        "After a dose, a medicine's blood concentration is modelled by ⟦C(t) = \\frac{50t}{t^2 + 4}⟧ mg/L, t hours later. The denominator is never 0, so there's no vertical asymptote. C(1) = 10, C(2) = 12.5 (the peak) and C(6) = 7.5. The degree of the numerator is less than the denominator's, so C → 0: the medicine clears from the body. If the effective level is above 8 mg/L, the dose works from about 0.7 h to about 5.5 h.",
      figures: [
        { label: "Peak", value: "12.5 mg/L at 2 h" },
        { label: "C(6)", value: "7.5 mg/L" },
        { label: "Asymptote", value: "C = 0" },
      ],
      takeaway: "A rational model's features (peak, asymptote, sign) are the story of the dose.",
    },
    careers: [
      { title: "Pharmacist", sector: "Health Care", description: "Interprets concentration curves to advise on dose timing, overlaps and when a medicine wears off." },
      { title: "Biomedical Engineer", sector: "Health Technology", description: "Designs drug-delivery devices using rational models of how concentrations rise and fall." },
      { title: "Environmental Chemist", sector: "Environment", description: "Models how pollutant concentrations build and then disperse in lakes and air." },
    ],
    mathInAction: {
      problem:
        "Sketch ⟦f(x) = \\dfrac{x + 1}{x^2 - 4}⟧.\n(a) State the domain, intercepts and asymptotes.\n(b) Complete a sign chart.\n(c) Describe the behaviour near x = 2.",
      parts: ["Features", "Sign chart", "Near the asymptote"],
      steps: [
        { text: "(a) ⟦x^2 - 4 = (x - 2)(x + 2)⟧, so the domain is ⟦x \\ne \\pm 2⟧. Nothing cancels.", latex: tex`x\text{-int } -1,\quad f(0) = -\tfrac{1}{4},\quad \text{VAs } x = \pm 2,\quad \text{HA } y = 0` },
        { text: "(b) Critical values −2, −1, 2. Test x = −3, −1.5, 0, 3.", latex: tex`\begin{array}{c|cccc} & (-\infty, -2) & (-2, -1) & (-1, 2) & (2, \infty) \\ \hline f & - & + & - & + \end{array}` },
        { text: "(c) Just left of 2, f < 0, so f → −∞. Just right of 2, f > 0, so f → +∞." },
        { text: "As x → ±∞, f → 0; it approaches from below on the left and from above on the right." },
      ],
      answer: "(a) Domain **x ≠ ±2**, x-int **−1**, y-int **−¼**, VAs **x = ±2**, HA **y = 0**. (b) **−, +, −, +**. (c) **f → −∞** from the left of 2 and **+∞** from the right.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Medicine Curve Designer",
      mission: "The blue curve is C(t) = Dt ÷ (t² + k). Change the dose D and the clearance constant k, and see how the peak time, peak level and the effective window (above the green line) change.",
      challenges: [
        "With D = 50 and k = 4, confirm the peak is 12.5 mg/L at t = 2 h.",
        "Double the dose. Does the peak time change? Does the peak height?",
        "Change k to 9. When is the new peak? (Hint: it's at t = √k.)",
        "Find D and k so the level stays above 8 mg/L for at least 6 hours.",
      ],
      expressions: [
        { id: "D", latex: "D=50", slider: { min: 10, max: 150, step: 5 } },
        { id: "k", latex: "k=4", slider: { min: 1, max: 25, step: 1 } },
        { id: "C", latex: "y=\\frac{Dx}{x^{2}+k}\\left\\{x\\ge0\\right\\}", color: "blue" },
        { id: "eff", latex: "y=8", color: "green", lineStyle: "DASHED" },
        { id: "pk", latex: "\\left(\\sqrt{k},\\frac{D\\sqrt{k}}{2k}\\right)", color: "red", label: "peak", showLabel: true },
      ],
      bounds: { left: -1, right: 24, bottom: -2, top: 30 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-rational-equations-inequalities",
    title: "Solving Rational Equations & Inequalities",
    teaser: "How many hoodies must your class sell so each one costs less than $25 to make?",
    level: "core",
    tags: ["rational equations", "rational inequalities", "restrictions", "sign chart", "average cost", "extraneous solutions"],
    covers: [3],
    whyLearn: [
      {
        q: "How many items must you order before the per-item cost is low enough?",
        a: "Average cost ⟦A(n) = \\frac{600 + 18n}{n}⟧ falls as n grows. Solving ⟦A(n) \\le 25⟧ gives n ≥ 86 hoodies.",
      },
      {
        q: "Why can't you just multiply both sides by the denominator in an inequality?",
        a: "If the denominator is negative, multiplying flips the inequality. Since you don't know its sign, move everything to one side and use a sign chart instead.",
      },
      {
        q: "What's an extraneous solution?",
        a: "A value that makes a denominator 0. It may pop out of the algebra, but it's not allowed in the original equation, so you must reject it.",
      },
    ],
    coreMath: {
      summary:
        "To solve a **rational equation**, state the **restrictions** (values that make any denominator 0), multiply both sides by the lowest common denominator, solve the resulting polynomial equation, and reject any solution that violates a restriction. To solve a **rational inequality**, move everything to one side, combine into a single fraction ⟦\\frac{p(x)}{q(x)}⟧, find the zeros of p and q, and use a **sign chart**. Zeros of q are never included.",
      formulas: [
        { label: "Equation", latex: tex`\frac{2}{x - 1} = \frac{3}{x + 2},\ x \ne 1, -2 \Rightarrow 2(x + 2) = 3(x - 1) \Rightarrow x = 7` },
        { label: "Inequality setup", latex: tex`\frac{x + 3}{x - 2} \ge 2 \iff \frac{x + 3 - 2(x - 2)}{x - 2} \ge 0 \iff \frac{7 - x}{x - 2} \ge 0` },
        { label: "Solution", latex: tex`2 < x \le 7` },
      ],
      keyIdeas: [
        "Write restrictions before you start.",
        "Only multiply an inequality by an expression you know is positive.",
        "Critical values come from both the numerator and the denominator.",
        "Denominator zeros are always excluded, even for ≥ or ≤.",
      ],
    },
    civilian: {
      title: "Ordering class hoodies",
      scenario:
        "The supplier charges a $600 design and setup fee plus $18 per hoodie. Average cost per hoodie: ⟦A(n) = \\frac{600 + 18n}{n}⟧. The class wants to sell them for $25 and at least break even: ⟦\\frac{600 + 18n}{n} \\le 25⟧. Since n > 0, multiply by n safely: ⟦600 + 18n \\le 25n⟧, so ⟦n \\ge \\frac{600}{7} \\approx 85.7⟧. The class needs at least 86 orders. With 50 orders, each hoodie would cost $30 to make.",
      figures: [
        { label: "Average cost", value: "A(n) = (600 + 18n)/n" },
        { label: "Break-even", value: "n ≥ 86" },
        { label: "50 orders", value: "$30 each" },
      ],
      takeaway: "Rational inequalities find the threshold where spreading a fixed cost makes a plan work.",
    },
    careers: [
      { title: "Event Planner", sector: "Hospitality", description: "Calculates how many tickets must sell so the per-person cost of a venue and catering fits the budget." },
      { title: "Manufacturing Accountant", sector: "Business", description: "Solves average-cost inequalities to set minimum production runs." },
      { title: "Chemical Engineer", sector: "Engineering", description: "Solves rational equations for mixture concentrations and flow rates in chemical processes." },
    ],
    mathInAction: {
      problem:
        "(a) Solve ⟦\\dfrac{2}{x - 1} = \\dfrac{3}{x + 2}⟧.\n(b) Solve ⟦\\dfrac{x}{x - 3} + \\dfrac{2}{x} = \\dfrac{3}{x - 3}⟧.\n(c) Solve ⟦\\dfrac{x + 3}{x - 2} \\ge 2⟧.",
      parts: ["Simple equation", "Extraneous root", "Inequality"],
      steps: [
        { text: "(a) Restrictions x ≠ 1, −2. Cross-multiply.", latex: tex`2(x + 2) = 3(x - 1) \Rightarrow 2x + 4 = 3x - 3 \Rightarrow x = 7` },
        { text: "(b) Restrictions x ≠ 0, 3. Multiply by x(x − 3).", latex: tex`x^2 + 2(x - 3) = 3x \Rightarrow x^2 - x - 6 = 0 \Rightarrow (x - 3)(x + 2) = 0` },
        { text: "x = 3 is a restriction, so reject it. The only solution is x = −2." },
        { text: "(c) Subtract 2 and combine.", latex: tex`\frac{x + 3 - 2x + 4}{x - 2} = \frac{7 - x}{x - 2} \ge 0` },
        { text: "Critical values 2 and 7. Sign: − on (−∞, 2), + on (2, 7), − on (7, ∞). Include 7 (numerator zero), exclude 2.", latex: tex`2 < x \le 7` },
      ],
      answer: "(a) **x = 7**. (b) **x = −2** (x = 3 is extraneous). (c) **2 < x ≤ 7**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "rational-lab",
      title: "Rational Function Lab: Average Cost",
      mission: "Set the setup fee, cost per hoodie and selling price. The lab solves the rational inequality A(n) ≤ price and marks the break-even order size.",
      challenges: [
        "With $600, $18 and $25, confirm you need at least 86 orders.",
        "Set the price equal to the cost per hoodie. Why is there no solution?",
        "Find the setup fee that makes 50 orders exactly enough at $25 each.",
        "Explain how the horizontal asymptote limits how low the price can go.",
      ],
      config: { startTab: "cost" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-rational-applications",
    title: "Rational Function Applications: Mixtures, Work & Speed",
    teaser: "Two Zambonis are faster than one, but exactly how much faster?",
    level: "core",
    tags: ["rational applications", "work problems", "concentration", "mixture", "rates", "asymptotes"],
    covers: [4],
    whyLearn: [
      {
        q: "If one Zamboni takes 15 minutes and another takes 10, how long together?",
        a: "Add their rates: ⟦\\frac{1}{15} + \\frac{1}{10} = \\frac{1}{6}⟧ of the rink per minute, so 6 minutes. Work problems are rational equations.",
      },
      {
        q: "Why does a salt tank never reach the incoming concentration?",
        a: "Concentration is (salt) ÷ (total volume), a rational function whose horizontal asymptote is the incoming concentration. It gets closer every minute but never arrives.",
      },
      {
        q: "Where else do rates combine like this?",
        a: "Pipes filling pools, resistors in parallel circuits, and round-trip speed problems with a current or wind all lead to rational equations.",
      },
    ],
    coreMath: {
      summary:
        "Many applications produce rational functions. **Work problems**: if A finishes a job in a hours and B in b hours, their rates add, ⟦\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{t}⟧, where t is the time working together. **Mixture problems**: concentration = amount of substance ÷ total volume, e.g. ⟦C(t) = \\frac{krt}{V_0 + rt}⟧ for brine flowing into water. **Speed problems**: time = distance ÷ speed, so a current c changes times to ⟦\\frac{d}{v + c}⟧ and ⟦\\frac{d}{v - c}⟧. Set up the equation, state the restrictions, solve, and check that the answer makes sense.",
      formulas: [
        { label: "Work", latex: tex`\frac{1}{a} + \frac{1}{b} = \frac{1}{t}` },
        { label: "Mixing tank", latex: tex`C(t) = \frac{k\,r\,t}{V_0 + r\,t} \to k` },
        { label: "Speed with a current", latex: tex`T = \frac{d}{v + c} + \frac{d}{v - c}` },
      ],
      keyIdeas: [
        "Add rates, not times.",
        "In context, reject negative times, speeds or volumes.",
        "The horizontal asymptote is the long-run value of the model.",
        "Check the answer: together must be faster than either alone.",
      ],
    },
    civilian: {
      title: "Resurfacing the ice",
      scenario:
        "At a Canadian rink, the older Zamboni resurfaces the ice in 15 minutes and the newer one in 10. Working together (each taking half the rink), their combined rate is ⟦\\frac{1}{15} + \\frac{1}{10} = \\frac{2 + 3}{30} = \\frac{1}{6}⟧ rink per minute: 6 minutes total. If the arena wants the job done in 5 minutes, a third machine would need ⟦\\frac{1}{5} - \\frac{1}{6} = \\frac{1}{30}⟧, a 30-minute machine.",
      figures: [
        { label: "Rates", value: "1/15 + 1/10" },
        { label: "Together", value: "6 min" },
        { label: "For 5 min", value: "add a 30-min machine" },
      ],
      takeaway: "Rates add; times combine through reciprocals.",
    },
    careers: [
      { title: "Water Treatment Operator", sector: "Utilities", description: "Calculates chemical concentrations as treated water mixes into reservoirs and tanks." },
      { title: "Operations Manager", sector: "Logistics", description: "Combines the work rates of machines and crews to schedule jobs and meet deadlines." },
      { title: "Marine Navigator", sector: "Shipping", description: "Accounts for currents and winds in travel-time calculations using rational models." },
    ],
    mathInAction: {
      problem:
        "(a) A 200 L tank holds pure water. Brine with 50 g/L of salt flows in at 10 L/min. Write C(t) and find when the concentration reaches 30 g/L.\n(b) A pool fills in 4 h using two pipes. Pipe A alone takes 6 h. How long does pipe B take alone?\n(c) What happens to C(t) in the long run?",
      parts: ["Mixing tank", "Work problem", "Long-run behaviour"],
      steps: [
        { text: "(a) Salt after t min: 50(10t) = 500t g. Volume: 200 + 10t L.", latex: tex`C(t) = \frac{500t}{200 + 10t} = \frac{50t}{20 + t}` },
        { text: "Set C(t) = 30.", latex: tex`50t = 30(20 + t) \Rightarrow 20t = 600 \Rightarrow t = 30 \text{ min}` },
        { text: "(b) Let B take x hours.", latex: tex`\frac{1}{6} + \frac{1}{x} = \frac{1}{4} \Rightarrow \frac{1}{x} = \frac{1}{12} \Rightarrow x = 12 \text{ h}` },
        { text: "(c) Degrees are equal: HA ⟦C = \\frac{50}{1} = 50⟧. The concentration approaches 50 g/L but never reaches it." },
      ],
      answer: "(a) **C(t) = 50t/(20 + t)**; **30 g/L at t = 30 min**. (b) **12 h**. (c) C → **50 g/L** (horizontal asymptote).",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "rational-lab",
      title: "Rational Function Lab: Mixing Tank",
      mission: "Control the starting water, inflow rate and incoming concentration. The lab solves for when the tank reaches your target concentration.",
      challenges: [
        "Use 200 L, 10 L/min and 50 g/L. Does 30 g/L happen at 30 minutes?",
        "Double the inflow rate. How much sooner is 30 g/L reached?",
        "Set the target to 50 g/L. Why is it never reached?",
        "Find settings that reach 40 g/L in under 20 minutes.",
      ],
      config: { startTab: "tank" },
    },
  },
]
