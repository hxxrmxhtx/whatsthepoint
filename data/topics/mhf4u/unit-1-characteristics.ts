import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mhf4uUnit1Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-key-features-intervals",
    title: "Key Features: Intervals of Increase & Decrease",
    teaser: "Where on a hiking trail are you climbing, and where are you going downhill?",
    level: "core",
    tags: ["key features", "intervals of increase", "turning points", "maximum", "minimum", "domain and range", "interval notation"],
    covers: [0],
    whyLearn: [
      {
        q: "How do analysts describe a stock chart in one sentence?",
        a: "They name the intervals: rising from January to April, falling until June, then rising again. Intervals of increase and decrease, plus the turning points between them, summarise any graph.",
      },
      {
        q: "What's the difference between a local and an absolute maximum?",
        a: "A local maximum is a hilltop compared with its neighbours. The absolute maximum is the highest point on the whole domain. A trail can have a small summit and still end higher than it.",
      },
      {
        q: "Why use interval notation?",
        a: "It's precise and short. “Increasing on (0, 2) ∪ (4, 6)” says exactly where, and the round brackets show that turning points belong to neither interval.",
      },
    ],
    coreMath: {
      summary:
        "A function is **increasing** on an interval if its y-values rise as x moves right, and **decreasing** if they fall. The points where it switches are **turning points**: **local maxima** (hilltops) and **local minima** (valleys). The **absolute** max or min is the highest or lowest value over the whole domain, which may occur at an endpoint. Together with the **domain**, **range**, **zeros**, **y-intercept** and **end behaviour**, these are the key features used to describe any graph.",
      formulas: [
        { label: "Increasing on an interval", latex: tex`x_1 < x_2 \Rightarrow f(x_1) < f(x_2)` },
        { label: "Decreasing on an interval", latex: tex`x_1 < x_2 \Rightarrow f(x_1) > f(x_2)` },
        { label: "Interval notation", latex: tex`(a, b) \text{ excludes endpoints},\quad [a, b] \text{ includes them},\quad \cup \text{ joins intervals}` },
      ],
      keyIdeas: [
        "Describe intervals using x-values, not y-values.",
        "Turning points are not part of an interval of increase or decrease, so use round brackets.",
        "A function can have several local maxima but only one absolute maximum value.",
        "On a restricted domain, check the endpoints for absolute extremes.",
      ],
    },
    civilian: {
      title: "Reading a trail elevation profile",
      scenario:
        "A 6 km trail's elevation is modelled by ⟦E(x) = x^3 - 9x^2 + 24x + 200⟧ metres, for ⟦0 \\le x \\le 6⟧ km. The trailhead is at 200 m. You climb to a local maximum of 220 m at 2 km, descend to a local minimum of 216 m at 4 km, then climb to the end at 236 m. So E is increasing on (0, 2) ∪ (4, 6) and decreasing on (2, 4). The absolute maximum is 236 m at the endpoint, not at the first summit.",
      figures: [
        { label: "Local max", value: "220 m at 2 km" },
        { label: "Local min", value: "216 m at 4 km" },
        { label: "Absolute max", value: "236 m at 6 km" },
      ],
      takeaway: "Turning points split a graph into rising and falling stretches; endpoints can hide the true maximum.",
    },
    careers: [
      { title: "Financial Analyst", sector: "Finance", description: "Describes stock and sales charts by their intervals of growth and decline and their turning points to guide investment decisions." },
      { title: "Civil Engineer", sector: "Infrastructure", description: "Reads elevation profiles to find highs, lows and grades along proposed roads, rail lines and trails." },
      { title: "Climate Scientist", sector: "Environment", description: "Identifies periods of warming and cooling and local extremes in temperature records." },
    ],
    mathInAction: {
      problem:
        "For ⟦f(x) = x^3 - 3x^2 - 9x + 5⟧, graphing technology shows turning points at (−1, 10) and (3, −22).\n(a) State the intervals of increase and decrease.\n(b) Classify each turning point.\n(c) State the domain, range, y-intercept and end behaviour.\n(d) How many real zeros does f have? Explain using the turning points.",
      parts: ["Intervals", "Classify turning points", "Other key features", "Number of zeros"],
      steps: [
        { text: "(a) The leading coefficient is positive and the degree is 3, so the graph rises, falls between the turning points, then rises again.", latex: tex`\text{increasing: } (-\infty, -1) \cup (3, \infty) \qquad \text{decreasing: } (-1, 3)` },
        { text: "(b) (−1, 10) is a local maximum; (3, −22) is a local minimum. Neither is absolute, since the cubic goes to ±∞." },
        { text: "(c) A polynomial accepts all real x, and a cubic takes every real value.", latex: tex`D = \mathbb{R},\quad R = \mathbb{R},\quad f(0) = 5,\quad x \to -\infty: f \to -\infty,\ x \to \infty: f \to \infty` },
        { text: "(d) The local max is above the x-axis and the local min is below it, so the graph crosses the x-axis before −1, between −1 and 3, and after 3: three real zeros." },
      ],
      answer: "(a) Increasing on **(−∞, −1) ∪ (3, ∞)**, decreasing on **(−1, 3)**. (b) **Local max (−1, 10)**, **local min (3, −22)**. (c) Domain and range **ℝ**, y-intercept **5**, falls left and rises right. (d) **Three** real zeros.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Rising & Falling Highlighter",
      mission: "The curve is coloured green where it rises and red where it falls. Drag the point P along the curve and watch its secant slope change sign at the turning points.",
      challenges: [
        "Read the intervals of increase and decrease from the colours. Do they match the worked solution?",
        "Move P to each turning point. What is the slope there?",
        "Change the constant term with slider c. Which features change and which don't?",
        "Find a value of c that gives exactly two real zeros. What's special about the graph there?",
      ],
      expressions: [
        { id: "c", latex: "c=5", slider: { min: -30, max: 30, step: 1 } },
        { id: "f", latex: "f\\left(x\\right)=x^{3}-3x^{2}-9x+c", hidden: true },
        { id: "up1", latex: "y=f\\left(x\\right)\\left\\{x\\le-1\\right\\}", color: "green" },
        { id: "dn", latex: "y=f\\left(x\\right)\\left\\{-1\\le x\\le3\\right\\}", color: "red" },
        { id: "up2", latex: "y=f\\left(x\\right)\\left\\{x\\ge3\\right\\}", color: "green" },
        { id: "a", latex: "a=0", slider: { min: -3, max: 5, step: 0.1 } },
        { id: "P", latex: "\\left(a,f\\left(a\\right)\\right)", color: "blue", label: "P", showLabel: true },
        { id: "m", latex: "m=\\frac{f\\left(a+0.001\\right)-f\\left(a\\right)}{0.001}" },
        { id: "tp", latex: "\\left(-1,f\\left(-1\\right)\\right),\\left(3,f\\left(3\\right)\\right)", color: "purple" },
      ],
      bounds: { left: -4, right: 6, bottom: -35, top: 25 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-even-odd-symmetry",
    title: "Even & Odd Functions: Symmetry",
    teaser: "Why do bridge engineers only need to calculate half an arch?",
    level: "core",
    tags: ["even functions", "odd functions", "symmetry", "f(−x)", "y-axis symmetry", "point symmetry"],
    covers: [0],
    whyLearn: [
      {
        q: "Why do designers love symmetric shapes?",
        a: "An arch modelled by an even function is a mirror image across its centre line. Engineers calculate one half and know the other half automatically, halving the work and guaranteeing balance.",
      },
      {
        q: "What makes a function odd?",
        a: "Rotating its graph 180° about the origin leaves it unchanged. Sound waves like ⟦\\sin x⟧ are odd: flipping both time and pressure gives the same wave, which is why noise cancellation can work.",
      },
      {
        q: "Can you tell symmetry without graphing?",
        a: "Yes. Substitute −x. If you get f(x) back, it's even. If you get −f(x), it's odd. Polynomials with only even powers are even; with only odd powers, they're odd.",
      },
    ],
    coreMath: {
      summary:
        "A function is **even** if ⟦f(-x) = f(x)⟧ for every x in its domain: its graph is symmetric about the **y-axis**. It is **odd** if ⟦f(-x) = -f(x)⟧: its graph has **point symmetry about the origin** (a 180° rotation leaves it unchanged). Most functions are **neither**. To test algebraically, replace x with −x, simplify, and compare with f(x) and −f(x).",
      formulas: [
        { label: "Even", latex: tex`f(-x) = f(x) \quad \text{e.g. } x^2,\ x^4 - 3x^2,\ |x|,\ \cos x` },
        { label: "Odd", latex: tex`f(-x) = -f(x) \quad \text{e.g. } x^3,\ x^3 - 4x,\ \tfrac{1}{x},\ \sin x` },
        { label: "Test", latex: tex`f(x) = x^3 + 1:\quad f(-x) = -x^3 + 1 \ne f(x),\ \ne -f(x) \Rightarrow \text{neither}` },
      ],
      keyIdeas: [
        "An odd function defined at 0 must pass through the origin.",
        "Adding a constant to an odd function usually destroys its symmetry.",
        "A polynomial with a mix of even and odd powers is neither even nor odd.",
        "The only function that is both even and odd is f(x) = 0.",
      ],
    },
    civilian: {
      title: "Designing half an arch",
      scenario:
        "A pedestrian bridge arch spans 80 m and rises 40 m: ⟦y = 40 - 0.025x^2⟧ with x measured from the centre. Since only ⟦x^2⟧ appears, ⟦f(-x) = f(x)⟧: the arch is even. The support at 20 m right of centre must be ⟦40 - 0.025(400) = 30⟧ m tall, so the one 20 m left of centre is also 30 m, with no extra calculation. Builders cut identical pairs of supports from one set of plans.",
      figures: [
        { label: "Arch", value: "y = 40 − 0.025x²" },
        { label: "At x = ±20 m", value: "30 m" },
        { label: "Symmetry", value: "even (y-axis)" },
      ],
      takeaway: "Even functions let you design half and mirror the rest.",
    },
    careers: [
      { title: "Structural Engineer", sector: "Construction", description: "Uses symmetric (even) models for arches and trusses so each side carries an equal share of the load." },
      { title: "Audio Engineer", sector: "Music & Media", description: "Works with odd and even harmonics; knowing a wave's symmetry tells you which overtones it contains." },
      { title: "Graphic Designer", sector: "Design", description: "Builds logos and patterns using mirror and rotational symmetry, the visual versions of even and odd functions." },
    ],
    mathInAction: {
      problem:
        "Determine algebraically whether each function is even, odd or neither.\n(a) ⟦f(x) = x^4 - 3x^2⟧\n(b) ⟦g(x) = x^3 - 4x⟧\n(c) ⟦h(x) = x^3 + 1⟧\n(d) ⟦k(x) = \\dfrac{2x}{x^2 + 1}⟧",
      parts: ["Quartic", "Cubic", "Shifted cubic", "Rational"],
      steps: [
        { text: "(a) Substitute −x.", latex: tex`f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2 = f(x) \Rightarrow \text{even}` },
        { text: "(b)", latex: tex`g(-x) = -x^3 + 4x = -(x^3 - 4x) = -g(x) \Rightarrow \text{odd}` },
        { text: "(c)", latex: tex`h(-x) = -x^3 + 1,\quad -h(x) = -x^3 - 1 \Rightarrow \text{neither}` },
        { text: "(d)", latex: tex`k(-x) = \frac{-2x}{x^2 + 1} = -k(x) \Rightarrow \text{odd}` },
      ],
      answer: "(a) **Even**. (b) **Odd**. (c) **Neither**. (d) **Odd**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Symmetry Detector",
      mission: "The blue curve is f(x). Turn on the green f(−x) and the orange −f(−x). If green lands exactly on blue, f is even; if orange does, f is odd.",
      challenges: [
        "With f(x) = x³ − 4x, which comparison curve matches? Classify f.",
        "Change f to x⁴ − 3x². Which curve matches now?",
        "Change f to x³ + 1. Do either of the comparison curves match?",
        "Invent a function that is odd and passes through (2, 5). Check it here.",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=x^{3}-4x", color: "blue" },
        { id: "e", latex: "y=f\\left(-x\\right)", color: "green", lineStyle: "DASHED", hidden: true },
        { id: "o", latex: "y=-f\\left(-x\\right)", color: "orange", lineStyle: "DASHED", hidden: true },
        { id: "O", latex: "\\left(0,0\\right)", color: "red", label: "origin", showLabel: true },
      ],
      bounds: { left: -5, right: 5, bottom: -10, top: 10 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-transformations-key-points",
    title: "Transformations & Mapping Key Points",
    teaser: "How can one parent graph become a snowboard halfpipe, a logo curve and a volume fade?",
    level: "core",
    tags: ["transformations", "mapping rule", "stretch", "compression", "reflection", "translation", "parent functions"],
    covers: [1],
    whyLearn: [
      {
        q: "How do designers reuse one curve for many products?",
        a: "Stretching, flipping and shifting a parent function changes its size, direction and position without changing its basic shape. A halfpipe wall is just ⟦y = x^2⟧ stretched and shifted.",
      },
      {
        q: "Why is the order of transformations important?",
        a: "Stretches and reflections are applied before translations. Shifting then stretching moves the graph to a different place than stretching then shifting.",
      },
      {
        q: "What's the fastest way to sketch a transformed graph?",
        a: "Map a handful of key points with one rule, ⟦(x, y) \\to \\left(\\frac{x}{k} + d,\\ ay + c\\right)⟧, plot them and join them with the parent's shape.",
      },
    ],
    coreMath: {
      summary:
        "Any parent function f can be transformed to ⟦y = a f(k(x - d)) + c⟧. **a** stretches vertically by |a| (and reflects in the x-axis if a < 0); **k** compresses horizontally by a factor of ⟦\\frac{1}{|k|}⟧ (and reflects in the y-axis if k < 0); **d** shifts right; **c** shifts up. Apply the **mapping rule** to key points of the parent, plus any asymptotes, then sketch.",
      formulas: [
        { label: "General form", latex: tex`y = a\,f\big(k(x - d)\big) + c` },
        { label: "Mapping rule", latex: tex`(x, y) \to \left(\frac{x}{k} + d,\ ay + c\right)` },
        { label: "Factor k first", latex: tex`f(2x - 6) = f\big(2(x - 3)\big):\ \text{shift } 3 \text{ right, not } 6` },
      ],
      keyIdeas: [
        "Horizontal changes act “opposite” to what you see: (x − 3) shifts right, 2x compresses.",
        "Do stretches and reflections before translations.",
        "Asymptotes move with translations only: a vertical asymptote x = p becomes x = p/k + d.",
        "Check one mapped point by substituting it into the final equation.",
      ],
    },
    civilian: {
      title: "Shaping a snowboard halfpipe",
      scenario:
        "A halfpipe cross-section must be 10 m wide and 4 m deep with its bottom at x = 5. Start with ⟦y = x^2⟧, shift right 5 and stretch vertically: ⟦y = a(x - 5)^2⟧. The wall must reach 4 m at x = 0: ⟦a(25) = 4⟧, so ⟦a = 0.16⟧. The design is ⟦y = 0.16(x - 5)^2⟧. Every point of the parent maps by ⟦(x, y) \\to (x + 5,\\ 0.16y)⟧; for example (5, 25) becomes (10, 4), the top of the far wall.",
      figures: [
        { label: "Parent", value: "y = x²" },
        { label: "Design", value: "y = 0.16(x − 5)²" },
        { label: "Wall height", value: "4 m at x = 0 and 10" },
      ],
      takeaway: "Transformations turn a parent shape into a design with exactly the size and position you need.",
    },
    careers: [
      { title: "Industrial Designer", sector: "Manufacturing", description: "Scales and shifts standard curves to fit products like ramps, bottles and furniture to exact dimensions." },
      { title: "Animator", sector: "Film & Games", description: "Uses stretches, reflections and translations to move and reshape characters and motion paths frame by frame." },
      { title: "Audio Producer", sector: "Music", description: "Shapes volume fades and filter curves by transforming standard response curves in editing software." },
    ],
    mathInAction: {
      problem:
        "The function ⟦g(x) = -\\tfrac{1}{2} f\\big(2(x - 3)\\big) + 4⟧ is a transformation of ⟦f(x) = x^3⟧.\n(a) Describe the transformations in order.\n(b) Write the mapping rule.\n(c) Map the key points (−2, −8), (−1, −1), (0, 0), (1, 1), (2, 8).\n(d) Verify one image point using the equation of g.",
      parts: ["Describe", "Mapping rule", "Map key points", "Verify"],
      steps: [
        { text: "(a) a = −½: vertical compression by ½ and reflection in the x-axis. k = 2: horizontal compression by ½. Then shift 3 right and 4 up." },
        { text: "(b) Mapping rule.", latex: tex`(x, y) \to \left(\tfrac{x}{2} + 3,\ -\tfrac{1}{2}y + 4\right)` },
        { text: "(c) Apply it to each point.", latex: tex`(-2,-8)\to(2, 8),\ (-1,-1)\to(2.5, 4.5),\ (0,0)\to(3, 4),\ (1,1)\to(3.5, 3.5),\ (2,8)\to(4, 0)` },
        { text: "(d) Check (4, 0).", latex: tex`g(4) = -\tfrac{1}{2}\big(2(4 - 3)\big)^3 + 4 = -\tfrac{1}{2}(8) + 4 = 0 \ \checkmark` },
      ],
      answer: "(a) Compress vertically by ½, reflect in the x-axis, compress horizontally by ½, shift **3 right** and **4 up**. (b) **(x, y) → (x/2 + 3, −y/2 + 4)**. (c) **(2, 8), (2.5, 4.5), (3, 4), (3.5, 3.5), (4, 0)**. (d) g(4) = 0 ✓.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Transformation Studio",
      mission: "The dashed curve is the parent y = x³ and the blue curve is y = a·f(k(x − d)) + c. The orange points are the mapped key points. Recreate the worked solution, then experiment.",
      challenges: [
        "Set a = −0.5, k = 2, d = 3, c = 4. Do the orange points match the worked solution?",
        "Make k negative. What happens, and why does it look like a reflection in the x-axis for a cubic?",
        "Edit f to √x (type \\sqrt{x}). Where does the starting point (0, 0) map to?",
        "Find settings that map (1, 1) to (5, −2).",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=x^{3}", color: "black", lineStyle: "DASHED" },
        { id: "a", latex: "a=1", slider: { min: -3, max: 3, step: 0.5 } },
        { id: "k", latex: "k=1", slider: { min: -3, max: 3, step: 0.5 } },
        { id: "d", latex: "d=0", slider: { min: -5, max: 5, step: 1 } },
        { id: "c", latex: "c=0", slider: { min: -5, max: 5, step: 1 } },
        { id: "g", latex: "y=af\\left(k\\left(x-d\\right)\\right)+c", color: "blue" },
        { id: "X", latex: "X=\\left[-2,-1,0,1,2\\right]" },
        { id: "pts", latex: "\\left(\\frac{X}{k}+d,af\\left(X\\right)+c\\right)", color: "orange" },
      ],
      bounds: { left: -6, right: 8, bottom: -10, top: 12 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-inverse-functions",
    title: "Inverse Functions & Their Graphs",
    teaser: "How do you undo a currency conversion, or an exponential, exactly?",
    level: "core",
    tags: ["inverse functions", "reflection in y = x", "one-to-one", "domain restriction", "logarithm preview", "f⁻¹"],
    covers: [2],
    whyLearn: [
      {
        q: "How does a currency app convert both ways?",
        a: "If ⟦U(c) = 0.72c⟧ converts Canadian to US dollars at an assumed rate, the inverse ⟦U^{-1}(u) = \\frac{u}{0.72}⟧ converts back. An inverse undoes the original exactly.",
      },
      {
        q: "Why does an inverse graph look like a mirror image?",
        a: "The inverse swaps every (x, y) for (y, x), which reflects the graph in the line y = x. The exponential ⟦2^x⟧ reflects into the logarithm ⟦\\log_2 x⟧.",
      },
      {
        q: "Why do some functions need restricted domains first?",
        a: "⟦x^2⟧ sends both 3 and −3 to 9, so its inverse wouldn't know which to return. Restricting to x ≥ 0 makes it one-to-one, and the inverse becomes ⟦\\sqrt{x}⟧.",
      },
    ],
    coreMath: {
      summary:
        "The **inverse** ⟦f^{-1}⟧ reverses f: if ⟦f(a) = b⟧ then ⟦f^{-1}(b) = a⟧. Its graph is the **reflection of f in y = x**, so the domain and range swap. To find the equation, write y = f(x), **swap x and y**, and solve for y. The inverse is itself a function only if f is **one-to-one** (passes the horizontal line test); otherwise restrict f's domain first. Composing a function with its inverse gives back the input: ⟦f(f^{-1}(x)) = x⟧.",
      formulas: [
        { label: "Definition", latex: tex`f(a) = b \iff f^{-1}(b) = a` },
        { label: "Finding the inverse", latex: tex`y = \frac{2x - 5}{3} \;\xrightarrow{\text{swap}}\; x = \frac{2y - 5}{3} \;\Rightarrow\; f^{-1}(x) = \frac{3x + 5}{2}` },
        { label: "Undoing", latex: tex`f\big(f^{-1}(x)\big) = x \qquad f^{-1}\big(f(x)\big) = x` },
      ],
      keyIdeas: [
        "⟦f^{-1}(x)⟧ is not ⟦\\frac{1}{f(x)}⟧.",
        "Domain of ⟦f^{-1}⟧ = range of f, and range of ⟦f^{-1}⟧ = domain of f.",
        "Points on y = x are their own images under reflection, so f and its inverse meet there (if they meet on that line).",
        "The inverse of ⟦y = b^x⟧ is ⟦y = \\log_b x⟧.",
      ],
    },
    civilian: {
      title: "Converting money both ways",
      scenario:
        "Suppose 1 Canadian dollar buys 0.72 US dollars, and the exchange booth also charges a flat $3 fee: ⟦U(c) = 0.72c - 3⟧. For C$200, you get ⟦0.72(200) - 3 = 141⟧ US dollars. To plan how many Canadian dollars you need for US$250, use the inverse: swap and solve to get ⟦U^{-1}(u) = \\frac{u + 3}{0.72}⟧, so ⟦U^{-1}(250) = \\frac{253}{0.72} \\approx 351.39⟧. You'd need about C$351.39.",
      figures: [
        { label: "Forward", value: "U(c) = 0.72c − 3" },
        { label: "Inverse", value: "(u + 3) ÷ 0.72" },
        { label: "US$250 costs", value: "≈ C$351.39" },
      ],
      takeaway: "An inverse answers the backwards question: what input gives this output?",
    },
    careers: [
      { title: "Foreign Exchange Trader", sector: "Finance", description: "Converts between currencies in both directions, accounting for fees, using functions and their inverses." },
      { title: "Cryptographer", sector: "Cybersecurity", description: "Designs encryption functions whose inverses are easy with the key and practically impossible without it." },
      { title: "Sensor Engineer", sector: "Electronics", description: "Inverts calibration functions to turn a sensor's voltage reading back into temperature, pressure or speed." },
    ],
    mathInAction: {
      problem:
        "(a) Find the inverse of ⟦f(x) = \\dfrac{2x - 5}{3}⟧ and verify that ⟦f(f^{-1}(x)) = x⟧.\n(b) For ⟦g(x) = x^2 - 4⟧, restrict the domain so the inverse is a function, then find ⟦g^{-1}⟧ and state its domain and range.\n(c) The point (3, 8) lies on ⟦y = 2^x⟧. Which point lies on its inverse, and what's the inverse's equation?",
      parts: ["Linear inverse", "Restricting a quadratic", "Exponential inverse"],
      steps: [
        { text: "(a) Swap x and y and solve.", latex: tex`x = \frac{2y - 5}{3} \Rightarrow 3x + 5 = 2y \Rightarrow f^{-1}(x) = \frac{3x + 5}{2}` },
        { text: "Verify.", latex: tex`f\big(f^{-1}(x)\big) = \frac{2\cdot\frac{3x + 5}{2} - 5}{3} = \frac{3x}{3} = x \ \checkmark` },
        { text: "(b) Restrict to ⟦x \\ge 0⟧ (the right half of the parabola). Swap and solve.", latex: tex`x = y^2 - 4 \Rightarrow y = \sqrt{x + 4},\quad D = \{x \ge -4\},\ R = \{y \ge 0\}` },
        { text: "(c) Swap the coordinates: (8, 3). The inverse of ⟦2^x⟧ is the logarithm.", latex: tex`y = \log_2 x,\quad \log_2 8 = 3 \ \checkmark` },
      ],
      answer: "(a) **f⁻¹(x) = (3x + 5)/2**. (b) Restrict to **x ≥ 0**; **g⁻¹(x) = √(x + 4)**, domain **x ≥ −4**, range **y ≥ 0**. (c) **(8, 3)** lies on **y = log₂ x**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Mirror in y = x",
      mission: "The blue curve is y = bˣ and the orange curve is its inverse, drawn by swapping x and y. Move point P and watch its mirror image Q on the inverse.",
      challenges: [
        "With b = 2, move P to x = 3. What are Q's coordinates? Write the inverse equation.",
        "Change b to 10. Where does the inverse cross the x-axis? Why for every base?",
        "Find a base b where the curve and its inverse touch the line y = x. (Hint: try b near 1.44.)",
        "Explain why the inverse has a vertical asymptote at x = 0.",
      ],
      expressions: [
        { id: "b", latex: "b=2", slider: { min: 1.1, max: 10, step: 0.01 } },
        { id: "f", latex: "y=b^{x}", color: "blue" },
        { id: "inv", latex: "x=b^{y}", color: "orange" },
        { id: "mirror", latex: "y=x", color: "black", lineStyle: "DASHED" },
        { id: "p", latex: "p=1", slider: { min: -3, max: 3.5, step: 0.1 } },
        { id: "P", latex: "\\left(p,b^{p}\\right)", color: "blue", label: "P", showLabel: true },
        { id: "Q", latex: "\\left(b^{p},p\\right)", color: "orange", label: "Q", showLabel: true },
      ],
      bounds: { left: -4, right: 10, bottom: -4, top: 10 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-average-instantaneous-rates",
    title: "Average vs Instantaneous Rates of Change",
    teaser: "Your phone's speedometer app shows one number, but your trip had thousands of speeds.",
    level: "core",
    tags: ["rate of change", "secant", "tangent", "difference quotient", "average velocity", "instantaneous velocity"],
    covers: [3],
    whyLearn: [
      {
        q: "What does a speed camera actually measure?",
        a: "Your instantaneous speed: the rate of change of position at one moment. Your average speed over a whole trip can be legal while your speed at the camera isn't.",
      },
      {
        q: "How do you measure a rate at a single instant?",
        a: "Take average rates over smaller and smaller intervals. For a ball at t = 1 s, the secant slopes 19.5, 19.95, 19.995… close in on 20 m/s.",
      },
      {
        q: "Why is this the doorway to calculus?",
        a: "The limit of these secant slopes is the derivative, the main idea of MCV4U. Everything from rocket guidance to economics builds on it.",
      },
    ],
    coreMath: {
      summary:
        "The **average rate of change** of f from x = a to x = b is the slope of the **secant** line: ⟦\\frac{f(b) - f(a)}{b - a}⟧. The **instantaneous rate of change** at x = a is the slope of the **tangent** line there. Estimate it with the **difference quotient** ⟦\\frac{f(a + h) - f(a)}{h}⟧ for smaller and smaller h, or by averaging a secant just before and just after a. Rates always have units of “output per input”.",
      formulas: [
        { label: "Average rate", latex: tex`\frac{\Delta y}{\Delta x} = \frac{f(b) - f(a)}{b - a}` },
        { label: "Difference quotient", latex: tex`\frac{f(a + h) - f(a)}{h}` },
        { label: "Instantaneous rate", latex: tex`\lim_{h \to 0}\frac{f(a + h) - f(a)}{h}` },
      ],
      keyIdeas: [
        "A secant needs two points; a tangent touches at one.",
        "The sign of the rate tells you whether the function is increasing or decreasing.",
        "At a turning point, the instantaneous rate is 0.",
        "For a linear function, every average and instantaneous rate is the same.",
      ],
    },
    civilian: {
      title: "Checking a run with your phone",
      scenario:
        "A running app logs your distance. You covered 5 km in 25 minutes, so your average speed was ⟦\\frac{5}{25} = 0.2⟧ km/min, or 12 km/h. But during a sprint between minute 20 and minute 21 you covered 0.28 km: an average of 0.28 km/min (16.8 km/h) over that one minute. Narrowing the interval to 6 seconds (0.1 min) gives an even better estimate of your speed at that moment.",
      figures: [
        { label: "Whole run", value: "12 km/h average" },
        { label: "Minute 20–21", value: "16.8 km/h" },
        { label: "Shorter interval", value: "closer to the instant" },
      ],
      takeaway: "Shrinking the interval turns an average rate into an instantaneous one.",
    },
    careers: [
      { title: "Sports Data Analyst", sector: "Athletics", description: "Computes instantaneous speeds and accelerations from GPS and video data to compare athletes' performances." },
      { title: "Traffic Safety Engineer", sector: "Transportation", description: "Compares spot speeds with average speeds to set speed limits and evaluate road designs." },
      { title: "Economist", sector: "Finance & Government", description: "Uses instantaneous rates such as marginal cost and the inflation rate to guide policy decisions." },
    ],
    mathInAction: {
      problem:
        "A ball's height is ⟦h(t) = -5t^2 + 30t + 1⟧ (metres, seconds).\n(a) Find the average rate of change from t = 1 to t = 3.\n(b) Estimate the instantaneous rate of change at t = 1 using h = 0.1, 0.01 and 0.001.\n(c) Interpret both answers.",
      parts: ["Average rate", "Estimate the instantaneous rate", "Interpret"],
      steps: [
        { text: "(a) Evaluate at the endpoints.", latex: tex`h(1) = 26,\quad h(3) = 46 \Rightarrow \frac{46 - 26}{3 - 1} = 10 \text{ m/s}` },
        { text: "(b) Compute difference quotients from t = 1.", latex: tex`\frac{h(1.1) - h(1)}{0.1} = 19.5,\quad \frac{h(1.01) - h(1)}{0.01} = 19.95,\quad \frac{h(1.001) - h(1)}{0.001} = 19.995` },
        { text: "The values approach 20.", latex: tex`\text{instantaneous rate at } t = 1 \approx 20 \text{ m/s}` },
        { text: "(c) Between 1 s and 3 s the ball rose 10 m/s on average, but at exactly 1 s it was rising twice as fast: it slows down as it climbs." },
      ],
      answer: "(a) **10 m/s**. (b) **19.5, 19.95, 19.995** → about **20 m/s**. (c) The ball rises **10 m/s on average** over [1, 3] but **20 m/s at t = 1**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "rate-lab",
      title: "Rate of Change Lab: Thrown Ball",
      mission: "Pick a point on the ball's path and shrink the gap h. Watch the secant slope settle on the instantaneous rate, then switch on the tangent to check.",
      challenges: [
        "The lab's ball follows h = −4.9t² + 20t + 2, a different throw from the worked problem. At t = 1, record the secant slopes for h = 1, 0.1 and 0.001. What value are they approaching?",
        "Find the time when the instantaneous rate is 0. What is happening to the ball then?",
        "Find a time when the ball is falling at about 10 m/s.",
        "Switch to the Investment model. Why does the rate keep growing?",
      ],
      config: { fn: "ball", a: 1 },
    },
  },
]
