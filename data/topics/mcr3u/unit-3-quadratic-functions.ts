import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcr3uUnit3Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-quadratic-max-min",
    title: "Maximum & Minimum Values of Quadratic Functions",
    teaser: "What monthly price makes a streaming app the most money, when every price rise loses subscribers?",
    level: "core",
    tags: ["quadratic functions", "vertex form", "completing the square", "maximum", "minimum", "optimization", "revenue"],
    covers: [0, 1],
    whyLearn: [
      {
        q: "How do apps choose their subscription price?",
        a: "They model revenue as price × subscribers. If raising the price by $1 loses 1000 of 20 000 subscribers, revenue is a downward parabola. Completing the square finds its vertex: the most profitable price.",
      },
      {
        q: "What's the biggest field you can fence and split into three pens?",
        a: "With 600 m of fence, the area is ⟦w(300 - 2w)⟧. Its maximum, 11 250 m², happens at w = 75 m. Every farmer, architect and planner faces this kind of fixed-budget problem.",
      },
      {
        q: "Why not just graph it on a calculator?",
        a: "Vertex form gives the exact answer and works with parameters, like a price that changes every season. Algebra lets you build a formula for the optimum once and reuse it forever.",
      },
    ],
    coreMath: {
      summary:
        "Every quadratic function ⟦f(x) = ax^2 + bx + c⟧ has a **maximum** (if a < 0) or **minimum** (if a > 0) at its vertex. Find the vertex by **completing the square** to reach vertex form ⟦a(x - h)^2 + k⟧, by averaging the zeros of the factored form, or with ⟦x = -\\frac{b}{2a}⟧. In optimization problems: define the variable, write the quantity to maximize as a quadratic, find the vertex, and answer in context.",
      formulas: [
        { label: "Vertex form", latex: tex`f(x) = a(x - h)^2 + k \quad \text{optimal value } k \text{ at } x = h` },
        { label: "Vertex formula", latex: tex`h = -\frac{b}{2a}, \qquad k = f(h)` },
        { label: "Completing the square", latex: tex`-1000x^2 + 10\,000x + 200\,000 = -1000(x - 5)^2 + 225\,000` },
      ],
      keyIdeas: [
        "Always check whether the parabola opens up or down: that decides max or min.",
        "The vertex x-value is the decision (price, width); the y-value is the result (revenue, area).",
        "With fences, count every piece of fencing carefully before writing the perimeter equation.",
        "Check the domain: prices and lengths must stay positive.",
      ],
    },
    civilian: {
      title: "Pricing a streaming app",
      scenario:
        "An app charges $10/month and has 20 000 subscribers. Each $1 increase loses 1000 subscribers. With x one-dollar increases, revenue is ⟦R(x) = (10 + x)(20\\,000 - 1000x) = -1000x^2 + 10\\,000x + 200\\,000⟧. Completing the square: ⟦R(x) = -1000(x - 5)^2 + 225\\,000⟧. The best price is $15 (15 000 subscribers), earning $225 000 a month, up from $200 000. Raising the price to $20 would bring revenue back down to $200 000.",
      figures: [
        { label: "Vertex form", value: "−1000(x − 5)² + 225 000" },
        { label: "Best price", value: "$15/month" },
        { label: "Max revenue", value: "$225 000/month" },
      ],
      takeaway: "The vertex is the sweet spot where a higher price stops paying for the customers it loses.",
    },
    careers: [
      { title: "Pricing Strategist", sector: "Tech & Retail", description: "Models revenue against price as a quadratic and sets subscription or product prices near the vertex." },
      { title: "Agricultural Engineer", sector: "Agriculture", description: "Maximizes enclosed area or crop yield for a fixed budget of fencing, irrigation or fertilizer." },
      { title: "Operations Analyst", sector: "Business", description: "Finds production levels that minimize cost per unit, often the vertex of a quadratic cost model." },
    ],
    mathInAction: {
      problem:
        "A farmer has 600 m of fencing to enclose a rectangular field and divide it into three equal pens with two fences parallel to the width.\n(a) If the width is w, write an expression for the length.\n(b) Write the total area as a function of w.\n(c) Complete the square to find the maximum area and the dimensions that give it.",
      parts: ["Length in terms of w", "Area function", "Maximum area"],
      steps: [
        { text: "There are 4 widths (two ends plus two dividers) and 2 lengths.", latex: tex`4w + 2L = 600 \Rightarrow L = 300 - 2w` },
        { text: "Area = width × length.", latex: tex`A(w) = w(300 - 2w) = -2w^2 + 300w` },
        { text: "Complete the square: factor out −2, add and subtract ⟦75^2⟧.", latex: tex`A = -2(w^2 - 150w + 5625 - 5625) = -2(w - 75)^2 + 11\,250` },
        { text: "The vertex is (75, 11 250). The length is ⟦300 - 2(75) = 150⟧ m." },
        { text: "Check the fencing: ⟦4(75) + 2(150) = 600⟧ m. ✓" },
      ],
      answer: "(a) **L = 300 − 2w**. (b) **A(w) = −2w² + 300w**. (c) Max area **11 250 m²** with a **75 m by 150 m** field.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "quadratic-optimizer",
      title: "Quadratic Optimizer",
      mission: "Find the most profitable ticket price and the biggest riverside pen. In each case, read the vertex off the parabola, then confirm it by completing the square.",
      challenges: [
        "Set the ticket scenario to $10, 1000 people and 50 lost per $1. Find the best price, then confirm by completing the square.",
        "In Fence along a river, find the maximum area for 400 m of fence.",
        "Write the vertex form of the revenue function for your ticket scenario.",
        "Why is the best riverside pen not a square? Use the area equation to explain.",
      ],
      config: { startTab: "tickets" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-quadratic-equations-discriminant",
    title: "Quadratic Equations, the Discriminant & Parameters",
    teaser: "Can a stunt car clear the ledge? The discriminant answers before anyone gets hurt.",
    level: "core",
    tags: ["quadratic formula", "discriminant", "nature of roots", "families of quadratics", "parameter k", "tangent", "exact solutions"],
    covers: [2],
    whyLearn: [
      {
        q: "Will the stunt car reach a 6 m ledge?",
        a: "If its path is ⟦h = -0.05x^2 + 0.8x + 2⟧, setting h = 6 gives a discriminant of −0.16. Negative means never. The stunt team knows before the engine starts that the car peaks at 5.2 m.",
      },
      {
        q: "How do engineers design something to just barely touch?",
        a: "A camshaft, a laser grazing a mirror, or a road meeting a curve at a tangent: they solve for the parameter that makes the discriminant exactly zero, the point where two solutions merge into one.",
      },
      {
        q: "Why keep answers exact, like ⟦\\frac{5 \\pm \\sqrt{57}}{4}⟧?",
        a: "Exact answers keep full precision for later steps and show structure. Decimals are for the final measurement, not the middle of a calculation.",
      },
    ],
    coreMath: {
      summary:
        "Solve ⟦ax^2 + bx + c = 0⟧ by factoring when possible, or with the **quadratic formula** always. The **discriminant** ⟦D = b^2 - 4ac⟧ predicts the number of real roots: two if D > 0, one if D = 0, none if D < 0. When a coefficient is an unknown **parameter** k, a whole **family** of quadratics results. Set D > 0, D = 0 or D < 0 and solve for k to find which members have two, one or no real roots, or when a line is tangent to a parabola.",
      formulas: [
        { label: "Quadratic formula", latex: tex`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}` },
        { label: "Discriminant", latex: tex`D = b^2 - 4ac` },
        { label: "Parameter example", latex: tex`x^2 + kx + 9 = 0:\ D = k^2 - 36 = 0 \Rightarrow k = \pm 6` },
      ],
      keyIdeas: [
        "Leave answers as exact radicals unless a decimal is asked for.",
        "For a parameter, D = 0 gives the boundary; test a value to decide which side gives D > 0.",
        "Line tangent to parabola: substitute, rearrange to = 0, set D = 0.",
        "A perfect-square discriminant means the quadratic factors over the integers (if a, b and c are integers).",
      ],
    },
    civilian: {
      title: "Planning a stunt jump",
      scenario:
        "A stunt car leaves a ramp on the path ⟦h = -0.05x^2 + 0.8x + 2⟧ (metres). Can it reach a 6 m ledge? ⟦-0.05x^2 + 0.8x - 4 = 0⟧ has ⟦D = 0.64 - 0.8 = -0.16 < 0⟧: no. A 5 m ledge? ⟦D = 0.64 - 4(0.05)(3) = 0.04 > 0⟧: yes, at x = 6 m and x = 10 m. The ledge must start between 6 m and 10 m from the ramp, because the car's peak height is only 5.2 m.",
      figures: [
        { label: "Reach 6 m?", value: "D < 0 ✗" },
        { label: "Reach 5 m?", value: "D > 0 ✓" },
        { label: "At 5 m", value: "x = 6 and x = 10" },
      ],
      takeaway: "The discriminant is a yes/no test; the formula then tells you exactly where.",
    },
    careers: [
      { title: "Stunt Coordinator", sector: "Film", description: "Works with engineers who model jump trajectories so ramps and landing zones are placed exactly where the vehicle can reach." },
      { title: "Optical Engineer", sector: "Physics & Tech", description: "Solves for the parameter that makes a light ray just touch a curved mirror, a discriminant-equals-zero condition." },
      { title: "Mechanical Designer", sector: "Engineering", description: "Designs cams and gears whose surfaces must meet tangentially, using parameter families of curves." },
    ],
    mathInAction: {
      problem:
        "(a) Solve ⟦2x^2 - 5x - 4 = 0⟧. Give exact answers and decimals to two places.\n(b) For what values of k does ⟦x^2 + kx + 9 = 0⟧ have (i) one real root, (ii) two real roots, (iii) no real roots?\n(c) Find k so that the line ⟦y = 2x + k⟧ is tangent to ⟦y = x^2⟧.",
      parts: ["Exact solutions", "Family of quadratics", "Tangent line"],
      steps: [
        { text: "(a) a = 2, b = −5, c = −4.", latex: tex`x = \frac{5 \pm \sqrt{25 + 32}}{4} = \frac{5 \pm \sqrt{57}}{4} \approx 3.14 \text{ or } -0.64` },
        { text: "(b) The discriminant depends on k.", latex: tex`D = k^2 - 36` },
        { text: "One root when D = 0; two when D > 0; none when D < 0.", latex: tex`k = \pm 6 \qquad |k| > 6 \qquad -6 < k < 6` },
        { text: "(c) Set the equations equal and rearrange.", latex: tex`x^2 = 2x + k \Rightarrow x^2 - 2x - k = 0` },
        { text: "Tangent means exactly one intersection.", latex: tex`D = 4 + 4k = 0 \Rightarrow k = -1` },
      ],
      answer: "(a) **x = (5 ± √57)/4** ≈ **3.14 or −0.64**. (b) (i) **k = ±6**, (ii) **k < −6 or k > 6**, (iii) **−6 < k < 6**. (c) **k = −1**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Family of Parabolas",
      mission: "The blue parabola is y = x² + kx + 9. As you slide k, watch the discriminant D and the number of x-intercepts change.",
      challenges: [
        "Find both values of k where the parabola just touches the x-axis. Do they match the worked solution?",
        "What path does the vertex follow as k changes? (Turn on the orange curve to check your guess.)",
        "Edit the equation to y = kx² + 4x + 1. Which k gives exactly one root?",
        "Explain why the parabola never has real roots when −6 < k < 6, using both D and the picture.",
      ],
      expressions: [
        { id: "k", latex: "k=2", slider: { min: -10, max: 10, step: 0.5 } },
        { id: "par", latex: "y=x^{2}+kx+9", color: "blue" },
        { id: "D", latex: "D=k^{2}-36" },
        { id: "V", latex: "\\left(-\\frac{k}{2},9-\\frac{k^{2}}{4}\\right)", color: "purple", label: "vertex", showLabel: true },
        { id: "path", latex: "y=9-x^{2}", color: "orange", lineStyle: "DASHED", hidden: true },
      ],
      bounds: { left: -9, right: 9, bottom: -10, top: 20 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-quadratic-inequalities",
    title: "Quadratic Inequalities",
    teaser: "What range of ticket prices keeps a concert at least $5000 in profit?",
    level: "core",
    tags: ["quadratic inequalities", "sign chart", "interval notation", "profit window", "test points"],
    covers: [3],
    whyLearn: [
      {
        q: "Why do businesses want a price range, not one price?",
        a: "Real prices get rounded, discounted and changed. Knowing every price that still meets the profit target ($30 to $50 in our concert model) gives managers room to move.",
      },
      {
        q: "When is a thrown ball above 16 m?",
        a: "For ⟦h = -5t^2 + 20t + 1⟧, solving ⟦h > 16⟧ gives 1 < t < 3. A camera operator knows exactly which 2-second window to film.",
      },
      {
        q: "Why can't I just solve it like an equation?",
        a: "An equation gives the boundary points; an inequality asks which side of them works. A sign chart or the shape of the parabola tells you whether the answer lies between the roots or outside them.",
      },
    ],
    coreMath: {
      summary:
        "To solve a **quadratic inequality**: move everything to one side so the other is 0; find the roots; then use a **sign chart** (test a value in each interval) or the parabola's shape to decide where the expression is positive or negative. If ⟦a > 0⟧, the quadratic is negative between its roots and positive outside them; if ⟦a < 0⟧, it's the reverse. Use square brackets for ≤ and ≥ (roots included) and round brackets for < and >.",
      formulas: [
        { label: "Between the roots (a > 0)", latex: tex`(x - r)(x - s) < 0 \iff r < x < s` },
        { label: "Outside the roots (a > 0)", latex: tex`(x - r)(x - s) \ge 0 \iff x \le r \text{ or } x \ge s` },
        { label: "Profit window", latex: tex`-20p^2 + 1600p - 25\,000 \ge 5000 \iff 30 \le p \le 50` },
      ],
      keyIdeas: [
        "Dividing by a negative flips the inequality sign.",
        "If the quadratic has no real roots, it's always positive or always negative: check one value.",
        "Write answers in interval notation: ⟦(-\\infty, -3] \\cup [5, \\infty)⟧.",
        "In context, combine with the realistic domain.",
      ],
    },
    civilian: {
      title: "Setting the concert ticket price",
      scenario:
        "A promoter models profit as ⟦P(p) = -20p^2 + 1600p - 25\\,000⟧ for a ticket price of p dollars. She needs at least $5000 profit. ⟦-20p^2 + 1600p - 30\\,000 \\ge 0⟧; dividing by −20 flips the sign: ⟦p^2 - 80p + 1500 \\le 0⟧, so ⟦(p - 30)(p - 50) \\le 0⟧. Any price from $30 to $50 works, and $40 gives the maximum of $7000.",
      figures: [
        { label: "Target", value: "P ≥ $5000" },
        { label: "Price window", value: "$30 ≤ p ≤ $50" },
        { label: "Best", value: "$40 → $7000" },
      ],
      takeaway: "The inequality gives the safe range; the vertex gives the best point inside it.",
    },
    careers: [
      { title: "Event Promoter", sector: "Entertainment", description: "Uses profit inequalities to find the range of ticket prices that keeps a show profitable." },
      { title: "Safety Engineer", sector: "Engineering", description: "Solves inequalities to find the speeds, loads or temperatures that keep a system within its safe limits." },
      { title: "Sports Videographer", sector: "Media", description: "Uses projectile models to find the time windows when a ball or athlete is in frame above a set height." },
    ],
    mathInAction: {
      problem:
        "Solve each inequality and write the answer in interval notation.\n(a) ⟦x^2 - 2x - 15 \\ge 0⟧\n(b) ⟦-2x^2 + 7x + 4 > 0⟧\n(c) A ball's height is ⟦h(t) = -5t^2 + 20t + 1⟧ metres. For what times is it higher than 16 m?",
      parts: ["Outside the roots", "Negative leading coefficient", "Projectile window"],
      steps: [
        { text: "(a) Factor: ⟦(x - 5)(x + 3) \\ge 0⟧. Roots −3 and 5; opens up, so non-negative outside the roots.", latex: tex`(-\infty, -3] \cup [5, \infty)` },
        { text: "(b) Multiply by −1 and flip the sign.", latex: tex`2x^2 - 7x - 4 < 0 \Rightarrow (2x + 1)(x - 4) < 0` },
        { text: "Opens up, so negative between the roots.", latex: tex`\left(-\tfrac{1}{2},\ 4\right)` },
        { text: "(c) Set up, then divide by −5 (flip).", latex: tex`-5t^2 + 20t - 15 > 0 \Rightarrow t^2 - 4t + 3 < 0 \Rightarrow (t - 1)(t - 3) < 0` },
        { text: "Between the roots.", latex: tex`1 < t < 3` },
      ],
      answer: "(a) **(−∞, −3] ∪ [5, ∞)**. (b) **(−½, 4)**. (c) Above 16 m for **1 < t < 3** seconds.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Profit Window Finder",
      mission: "The blue curve is the concert profit P(p). The green band shades every price where profit is at least the target T. Move T and watch the price window grow and shrink.",
      challenges: [
        "With T = 5000, read the price window. Does it match the worked algebra?",
        "Find the largest target T that still has a price window. What point on the curve is that?",
        "Set T = 0. What does the window mean for the promoter?",
        "Write the inequality for T = 6000 and solve it algebraically. Check against the shading.",
      ],
      expressions: [
        { id: "P", latex: "P\\left(x\\right)=-20x^{2}+1600x-25000", color: "blue" },
        { id: "T", latex: "T=5000", slider: { min: -5000, max: 8000, step: 500 } },
        { id: "line", latex: "y=T", color: "orange", lineStyle: "DASHED" },
        { id: "band", latex: "P\\left(x\\right)\\ge T", color: "green" },
      ],
      bounds: { left: 0, right: 80, bottom: -12000, top: 10000 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-modelling-quadratics",
    title: "Modelling with Quadratic Functions",
    teaser: "Can five height measurements predict exactly when a ball will land?",
    level: "core",
    tags: ["quadratic modelling", "second differences", "projectile motion", "vertex form", "parabolic arch", "data"],
    covers: [4],
    whyLearn: [
      {
        q: "How do sports apps track the ball's flight?",
        a: "They measure its height a few times, notice the second differences are constant (the signature of a quadratic), and fit a parabola. From that model they predict the peak and the landing before it happens.",
      },
      {
        q: "Will a sailboat fit under a parabolic bridge?",
        a: "Model the arch from its span and height, then solve for where it's taller than the mast. A 60 m wide, 18 m high arch leaves a 24.5 m wide channel for a 15 m mast.",
      },
      {
        q: "Why is gravity always quadratic?",
        a: "Constant acceleration means the speed changes linearly, so the height changes quadratically. On Earth that gives ⟦h = -4.9t^2 + v_0t + h_0⟧, the same shape for every falling object.",
      },
    ],
    coreMath: {
      summary:
        "To **model** with a quadratic: check that data has constant **second differences** (equal time steps), or that the situation involves constant acceleration or a product of linear quantities. Choose the most useful form: **vertex form** when you know the peak, **factored form** when you know the zeros, **standard form** when you know the starting value. Find a from one more known point. Then use the model to predict, and check its domain.",
      formulas: [
        { label: "Projectile motion (metres, seconds)", latex: tex`h(t) = -4.9t^2 + v_0t + h_0` },
        { label: "a from second differences (step Δt)", latex: tex`a = \frac{\text{2nd difference}}{2(\Delta t)^2}` },
        { label: "Arch from span and height", latex: tex`y = a(x - h)^2 + k,\ \text{through a base point}` },
      ],
      keyIdeas: [
        "Place the origin where it makes the equation simplest (often at the base or the centre).",
        "Constant second differences confirm a quadratic; constant first differences mean linear.",
        "Models are only valid in their domain: a ball's model ends when it lands.",
        "Compare predictions with new data to judge the model.",
      ],
    },
    civilian: {
      title: "Predicting a ball's landing from data",
      scenario:
        "A sensor records a ball's height every 0.5 s: 1.5, 9.75, 15.5, 18.75, 19.5 m. First differences: 8.25, 5.75, 3.25, 0.75. Second differences are all −2.5: quadratic! ⟦a = -2.5 \\div (2 \\times 0.5^2) = -5⟧. The model ⟦h = -5t^2 + 19t + 1.5⟧ fits every point. It predicts a peak of 19.55 m at t = 1.9 s and a landing at ⟦t = \\frac{19 + \\sqrt{391}}{10} \\approx 3.88⟧ s, before the ball even comes down.",
      figures: [
        { label: "2nd differences", value: "−2.5 (constant)" },
        { label: "Model", value: "h = −5t² + 19t + 1.5" },
        { label: "Lands", value: "≈ 3.88 s" },
      ],
      takeaway: "A few measurements plus the right model let you predict the rest of the flight.",
    },
    careers: [
      { title: "Sports Data Analyst", sector: "Sports", description: "Fits parabolas to ball-tracking data to measure launch angle, peak height and hang time for broadcasts and coaching." },
      { title: "Bridge Engineer", sector: "Infrastructure", description: "Models parabolic arches to calculate clearance for ships and trucks and where supports must go." },
      { title: "Ballistics Expert", sector: "Forensics", description: "Reconstructs trajectories from evidence using quadratic motion models." },
    ],
    mathInAction: {
      problem:
        "A parabolic bridge arch spans 60 m across a river and is 18 m high at its centre.\n(a) Place the origin at the left base and write the equation of the arch.\n(b) A sailboat's mast is 15 m tall. How wide is the channel where it can safely pass under the arch?\n(c) How high is the arch 10 m from one base?",
      parts: ["Equation", "Safe channel width", "Height 10 m from a base"],
      steps: [
        { text: "The vertex is at (30, 18). Use vertex form and the base point (0, 0) to find a.", latex: tex`0 = a(0 - 30)^2 + 18 \Rightarrow 900a = -18 \Rightarrow a = -0.02` },
        { text: "So the arch is:", latex: tex`y = -0.02(x - 30)^2 + 18` },
        { text: "(b) The mast fits where the arch is at least 15 m high.", latex: tex`-0.02(x - 30)^2 + 18 \ge 15 \Rightarrow (x - 30)^2 \le 150` },
        { text: "Take square roots.", latex: tex`|x - 30| \le \sqrt{150} \approx 12.25 \Rightarrow 17.75 \le x \le 42.25` },
        { text: "The channel is about ⟦2 \\times 12.25 = 24.5⟧ m wide." },
        { text: "(c) Substitute x = 10.", latex: tex`y = -0.02(10 - 30)^2 + 18 = -8 + 18 = 10 \text{ m}` },
      ],
      answer: "(a) **y = −0.02(x − 30)² + 18**. (b) A channel about **24.5 m** wide (from x ≈ 17.75 to 42.25 m). (c) **10 m** high.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "projectile-launch",
      title: "Projectile Launch Challenge",
      mission: "Launch at targets and study the quadratic model behind each path: its equation, vertex and landing point.",
      challenges: [
        "Hit a target, then write the equation shown in vertex form by completing the square.",
        "Set the launch height to 0. How do the zeros of the equation relate to the launch and landing?",
        "Set the launch height to 0 and the speed to 20 m/s. Find two angles that land at the same distance. What's the relationship?",
        "Which launch setting changes the y-intercept only? Which changes a?",
      ],
      config: { speed: 15, angle: 50, height: 1.5 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-linear-quadratic-systems",
    title: "Linear-Quadratic & Quadratic-Quadratic Systems",
    teaser: "Where exactly do two overlapping steel arches need to be welded together?",
    level: "core",
    tags: ["systems of equations", "linear-quadratic", "quadratic-quadratic", "intersection points", "substitution", "discriminant"],
    covers: [5],
    whyLearn: [
      {
        q: "Where do two bridge arches cross?",
        a: "Set their equations equal. For arches ⟦y = -0.1x^2 + 4x⟧ and ⟦y = -0.05x^2 + 2x + 10⟧, they meet at x ≈ 5.86 m and x ≈ 34.14 m, both at a height of exactly 20 m. That's where the welds go.",
      },
      {
        q: "Will an interceptor's straight path meet a curved trajectory?",
        a: "Solve the line-parabola system. Two solutions mean two chances to intercept, one means a single grazing contact, none means a miss.",
      },
      {
        q: "Can two parabolas ever meet more than twice?",
        a: "No. Subtracting two quadratics gives at most a quadratic, which has at most two real roots. So two different parabolas meet at 0, 1 or 2 points, unless they're identical.",
      },
    ],
    coreMath: {
      summary:
        "To solve a **linear-quadratic** or **quadratic-quadratic** system, set the two expressions for y equal (substitution), rearrange into a single quadratic equation, and solve. Substitute each x-value back (into the simpler equation) to find y. The discriminant of the combined equation tells you in advance whether there are two, one or no intersection points.",
      formulas: [
        { label: "Set equal", latex: tex`f(x) = g(x) \;\Rightarrow\; f(x) - g(x) = 0` },
        { label: "Example", latex: tex`x^2 - 4 = -x^2 + 2x + 8 \Rightarrow 2x^2 - 2x - 12 = 0` },
        { label: "Number of intersections", latex: tex`D > 0: 2 \qquad D = 0: 1 \qquad D < 0: 0` },
      ],
      keyIdeas: [
        "Substitute back into the linear equation when there is one: it's simpler and less error-prone.",
        "Always give answers as ordered pairs (x, y).",
        "If the x² terms cancel, the “quadratic” system is really linear: at most one intersection.",
        "Sketch first to know how many intersections to expect.",
      ],
    },
    civilian: {
      title: "Welding two steel arches",
      scenario:
        "A sculpture has two parabolic steel arches: ⟦y = -0.1x^2 + 4x⟧ and ⟦y = -0.05x^2 + 2x + 10⟧. Setting them equal: ⟦-0.05x^2 + 2x - 10 = 0⟧, or ⟦x^2 - 40x + 200 = 0⟧. So ⟦x = 20 \\pm \\sqrt{200} \\approx 5.86⟧ or 34.14 m. Both points are exactly 20 m high: ⟦-0.1(5.86)^2 + 4(5.86) \\approx 20⟧. The welder marks the arches at those two spots.",
      figures: [
        { label: "Equation", value: "x² − 40x + 200 = 0" },
        { label: "Crossings", value: "x ≈ 5.86 and 34.14 m" },
        { label: "Height", value: "20 m" },
      ],
      takeaway: "Setting two models equal finds exactly where two real objects meet.",
    },
    careers: [
      { title: "Structural Steel Fabricator", sector: "Construction", description: "Calculates where curved and straight members intersect to cut and weld them precisely." },
      { title: "Collision Avoidance Engineer", sector: "Aerospace & Automotive", description: "Solves trajectory systems to predict whether and when two vehicles' paths cross." },
      { title: "Economist", sector: "Finance", description: "Finds where curved cost and revenue models meet, giving break-even points for a business." },
    ],
    mathInAction: {
      problem:
        "Solve each system.\n(a) ⟦y = x^2 - 3x + 2⟧ and ⟦y = 2x - 4⟧\n(b) ⟦y = x^2 - 4⟧ and ⟦y = -x^2 + 2x + 8⟧\n(c) Without solving, show that ⟦y = x^2 + 3⟧ and ⟦y = x⟧ don't intersect.",
      parts: ["Linear-quadratic", "Quadratic-quadratic", "No intersection"],
      steps: [
        { text: "(a) Set equal and rearrange.", latex: tex`x^2 - 3x + 2 = 2x - 4 \Rightarrow x^2 - 5x + 6 = 0 \Rightarrow (x - 2)(x - 3) = 0` },
        { text: "Substitute into the line.", latex: tex`x = 2: y = 0 \qquad x = 3: y = 2 \quad \Rightarrow (2, 0),\ (3, 2)` },
        { text: "(b) Set equal and simplify.", latex: tex`x^2 - 4 = -x^2 + 2x + 8 \Rightarrow 2x^2 - 2x - 12 = 0 \Rightarrow x^2 - x - 6 = 0` },
        { text: "Factor and substitute into ⟦y = x^2 - 4⟧.", latex: tex`(x - 3)(x + 2) = 0 \Rightarrow (3, 5),\ (-2, 0)` },
        { text: "(c) ⟦x^2 + 3 = x \\Rightarrow x^2 - x + 3 = 0⟧.", latex: tex`D = 1 - 12 = -11 < 0 \Rightarrow \text{no intersection}` },
      ],
      answer: "(a) **(2, 0) and (3, 2)**. (b) **(3, 5) and (−2, 0)**. (c) D = −11 < 0, so **no intersection**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Two-Arch Welding Points",
      mission: "Two parabolic arches cross. Adjust the second arch with the sliders and watch the red intersection points move, merge into one, or disappear.",
      challenges: [
        "With the default arches, find both intersection points. Do they match Everyday Life?",
        "Change c₂ until the arches just touch at one point. What's c₂?",
        "Make the arches never meet. What does that mean for the discriminant?",
        "Set a₂ = −0.1 so both x² terms are equal. The red points vanish because the formula divides by zero. How many intersections can there be now, and why? (Hint: the x² terms cancel.)",
      ],
      expressions: [
        { id: "A1", latex: "f\\left(x\\right)=-0.1x^{2}+4x", color: "blue" },
        { id: "a2", latex: "a_{2}=-0.05", slider: { min: -0.2, max: -0.01, step: 0.01 } },
        { id: "b2", latex: "b_{2}=2", slider: { min: 0, max: 6, step: 0.5 } },
        { id: "c2", latex: "c_{2}=10", slider: { min: -10, max: 40, step: 1 } },
        { id: "A2", latex: "g\\left(x\\right)=a_{2}x^{2}+b_{2}x+c_{2}", color: "orange" },
        { id: "qa", latex: "q_{a}=-0.1-a_{2}", hidden: true },
        { id: "qb", latex: "q_{b}=4-b_{2}", hidden: true },
        { id: "D", latex: "D=q_{b}^{2}+4q_{a}c_{2}" },
        { id: "x1", latex: "x_{1}=\\frac{-q_{b}+\\sqrt{D}}{2q_{a}}", hidden: true },
        { id: "x2", latex: "x_{2}=\\frac{-q_{b}-\\sqrt{D}}{2q_{a}}", hidden: true },
        { id: "pts", latex: "\\left[\\left(x_{1},f\\left(x_{1}\\right)\\right),\\left(x_{2},f\\left(x_{2}\\right)\\right)\\right]", color: "red" },
      ],
      bounds: { left: -5, right: 45, bottom: -5, top: 45 },
    },
  },
]
