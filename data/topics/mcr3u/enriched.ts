import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcr3uEnrichedTopics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-radian-measure",
    title: "Radian Measure & Angular Speed",
    teaser: "How does your car know how fast it's going just by counting wheel turns?",
    level: "enriched",
    tags: ["radians", "arc length", "angular speed", "unit circle", "conversion", "MHF4U preview"],
    covers: [0],
    whyLearn: [
      {
        q: "How does a speedometer work?",
        a: "It counts how fast the wheels spin. A tire of radius 0.33 m turning at 800 rpm sweeps ⟦800 \\times 2\\pi \\approx 5027⟧ radians a minute, and ⟦v = r\\omega⟧ gives about 99.5 km/h.",
      },
      {
        q: "Why do mathematicians prefer radians to degrees?",
        a: "In radians, arc length is simply ⟦a = r\\theta⟧, with no conversion factor. Calculus formulas for sine and cosine only work cleanly in radians, which is why MHF4U and MCV4U switch to them.",
      },
      {
        q: "What exactly is one radian?",
        a: "The angle that cuts off an arc equal to the radius. Since the whole circumference is ⟦2\\pi r⟧, a full turn is ⟦2\\pi⟧ radians ≈ 6.28, and one radian ≈ 57.3°.",
      },
    ],
    coreMath: {
      summary:
        "A **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius. A full rotation is ⟦2\\pi⟧ rad = 360°, so ⟦\\pi⟧ rad = 180°. Convert by multiplying by ⟦\\frac{\\pi}{180^\\circ}⟧ or ⟦\\frac{180^\\circ}{\\pi}⟧. With θ in radians, **arc length** is ⟦a = r\\theta⟧ and **linear speed** is ⟦v = r\\omega⟧, where ω is the **angular speed** in radians per unit time.",
      formulas: [
        { label: "Conversion", latex: tex`\pi \text{ rad} = 180^\circ \qquad 30^\circ = \tfrac{\pi}{6},\ 45^\circ = \tfrac{\pi}{4},\ 60^\circ = \tfrac{\pi}{3},\ 90^\circ = \tfrac{\pi}{2}` },
        { label: "Arc length", latex: tex`a = r\theta \quad (\theta \text{ in radians})` },
        { label: "Angular and linear speed", latex: tex`\omega = \frac{\theta}{t} \qquad v = r\omega` },
      ],
      keyIdeas: [
        "Radians have no unit symbol: “θ = 2” means 2 radians.",
        "1 rpm (revolution per minute) = ⟦2\\pi⟧ rad/min.",
        "The special angles become fractions of π; learn them like the degree versions.",
        "Check your calculator mode: DEG and RAD give very different answers.",
      ],
    },
    civilian: {
      title: "From wheel spin to speedometer",
      scenario:
        "A car tire has a radius of 0.33 m and is turning at 800 revolutions per minute. Angular speed: ⟦\\omega = 800 \\times 2\\pi \\approx 5027⟧ rad/min. Linear speed: ⟦v = r\\omega = 0.33 \\times 5027 \\approx 1659⟧ m/min, which is about 99.5 km/h. Put on bigger tires without recalibrating and the speedometer reads low, because each turn now covers more road.",
      figures: [
        { label: "Wheel speed", value: "800 rpm" },
        { label: "Angular speed", value: "≈ 5027 rad/min" },
        { label: "Car speed", value: "≈ 99.5 km/h" },
      ],
      takeaway: "Radians link spinning to distance with a single multiplication.",
    },
    careers: [
      { title: "Automotive Engineer", sector: "Manufacturing", description: "Converts wheel and engine angular speeds into vehicle speed and calibrates speedometers for tire sizes." },
      { title: "Robotics Technician", sector: "Robotics", description: "Programs motor rotations in radians to move robot wheels and arms precise distances." },
      { title: "Astronomer", sector: "Science", description: "Measures tiny angles in radians to calculate the sizes and distances of planets and stars." },
    ],
    mathInAction: {
      problem:
        "(a) Convert 150° to radians (exact) and 2.5 rad to degrees (one decimal).\n(b) Find the arc length cut off by an angle of ⟦\\frac{5\\pi}{6}⟧ on a circle of radius 12 cm.\n(c) A wheel of radius 0.33 m turns at 800 rpm. Find the vehicle's speed in km/h.",
      parts: ["Conversions", "Arc length", "Speed"],
      steps: [
        { text: "(a) Multiply by π/180° or 180°/π.", latex: tex`150^\circ \cdot \frac{\pi}{180^\circ} = \frac{5\pi}{6} \qquad 2.5 \cdot \frac{180^\circ}{\pi} \approx 143.2^\circ` },
        { text: "(b) Use a = rθ.", latex: tex`a = 12 \cdot \frac{5\pi}{6} = 10\pi \approx 31.4 \text{ cm}` },
        { text: "(c) Angular speed in rad/min.", latex: tex`\omega = 800 \times 2\pi \approx 5026.5 \text{ rad/min}` },
        { text: "Linear speed, then convert.", latex: tex`v = 0.33(5026.5) \approx 1658.8 \text{ m/min} \times \frac{60}{1000} \approx 99.5 \text{ km/h}` },
      ],
      answer: "(a) **5π/6** and **≈ 143.2°**. (b) **10π ≈ 31.4 cm**. (c) About **99.5 km/h**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "unit-circle-lab",
      title: "Unit Circle Lab in Radians",
      mission: "Spin the terminal arm with angles shown in radians. Learn to recognise π/6, π/4, π/3 and their relatives all the way around the circle.",
      challenges: [
        "Find the angle 5π/6. What is its reference angle in radians?",
        "Which radian angles have sin θ = −1/2?",
        "How many radians is one full turn, and roughly how many is a quarter turn as a decimal?",
        "Try the exact-value quiz and convert each degree angle to radians before you answer.",
      ],
      config: { startTab: "dial", radians: true },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-rates-of-change",
    title: "Average & Instantaneous Rates of Change",
    teaser: "Your trip averaged 100 km/h, so why did the officer clock you at 112?",
    level: "enriched",
    tags: ["rate of change", "secant", "tangent", "slope", "average velocity", "instantaneous velocity", "calculus preview"],
    covers: [1],
    whyLearn: [
      {
        q: "Can you get a speeding ticket if your average speed was legal?",
        a: "Yes. Toronto to Ottawa (450 km) in 4.5 hours averages 100 km/h, but a radar gun measures your speed at one instant. Average and instantaneous rates are different questions.",
      },
      {
        q: "How do you measure speed at a single instant?",
        a: "Take the average over shorter and shorter time intervals. The secant slopes 9.71, 10.151, 10.195… close in on 10.2 m/s. That limiting idea is the heart of calculus.",
      },
      {
        q: "Where else do rates of change show up?",
        a: "Pandemic case growth, how fast a phone battery drains, marginal cost in business and how quickly a medication's concentration falls. Any “per” quantity is a rate of change.",
      },
    ],
    coreMath: {
      summary:
        "The **average rate of change** of f over ⟦[a, b]⟧ is the slope of the **secant** line joining ⟦(a, f(a))⟧ and ⟦(b, f(b))⟧: ⟦\\frac{f(b) - f(a)}{b - a}⟧. The **instantaneous rate of change** at x = a is the slope of the **tangent** line there. Estimate it by computing secant slopes over smaller and smaller intervals ⟦[a, a + h]⟧ and watching what value they approach as h gets close to 0.",
      formulas: [
        { label: "Average rate (secant slope)", latex: tex`\frac{\Delta y}{\Delta x} = \frac{f(b) - f(a)}{b - a}` },
        { label: "Difference quotient", latex: tex`\frac{f(a + h) - f(a)}{h}` },
        { label: "Instantaneous rate (tangent slope)", latex: tex`\lim_{h \to 0}\frac{f(a + h) - f(a)}{h}` },
      ],
      keyIdeas: [
        "Units of a rate are “output units per input unit”, like m/s or $/item.",
        "A positive rate means increasing; negative means decreasing; zero can mean a max or min.",
        "Use small h on both sides of a to get a better estimate.",
        "For a linear function, average and instantaneous rates are always equal.",
      ],
    },
    civilian: {
      title: "The radar trap",
      scenario:
        "You drive the 450 km from Toronto to Ottawa in 4.5 hours, so your average speed is ⟦\\frac{450}{4.5} = 100⟧ km/h, the posted limit on many parts of Highway 401. But you passed a transport truck near Kingston, and for those few seconds the speedometer read 112 km/h. A radar gun measures the instantaneous rate, the tangent slope, not the secant slope of the whole trip.",
      figures: [
        { label: "Distance", value: "450 km" },
        { label: "Average speed", value: "100 km/h" },
        { label: "Instant at radar", value: "112 km/h" },
      ],
      takeaway: "An average hides the fastest and slowest moments; instantaneous rates reveal them.",
    },
    careers: [
      { title: "Traffic Engineer", sector: "Transportation", description: "Compares average travel speeds with spot speeds to set limits and time traffic lights." },
      { title: "Economist", sector: "Government & Finance", description: "Uses marginal rates (instantaneous change in cost or revenue per unit) to guide production and policy." },
      { title: "Sports Scientist", sector: "Athletics", description: "Measures an athlete's instantaneous speed and acceleration from video frames to fine-tune technique." },
    ],
    mathInAction: {
      problem:
        "A ball's height is ⟦h(t) = -4.9t^2 + 20t + 2⟧ (metres, seconds).\n(a) Find the average rate of change of height from t = 0 to t = 2.\n(b) Estimate the instantaneous rate of change at t = 1 using h = 0.1, 0.01 and 0.001.\n(c) Interpret your answer to (b).",
      parts: ["Average rate", "Estimate instantaneous rate", "Interpret"],
      steps: [
        { text: "(a) Evaluate at the endpoints.", latex: tex`h(0) = 2,\quad h(2) = 22.4 \quad \Rightarrow \quad \frac{22.4 - 2}{2 - 0} = 10.2 \text{ m/s}` },
        { text: "(b) h(1) = 17.1. Compute secant slopes from t = 1.", latex: tex`\frac{h(1.1) - h(1)}{0.1} = 9.71,\quad \frac{h(1.01) - h(1)}{0.01} = 10.151,\quad \frac{h(1.001) - h(1)}{0.001} = 10.1951` },
        { text: "The slopes approach 10.2.", latex: tex`\text{instantaneous rate at } t = 1 \approx 10.2 \text{ m/s}` },
        { text: "(c) At exactly 1 second, the ball is rising at about 10.2 m/s. (Here it happens to equal the average over [0, 2], because t = 1 is the midpoint of a quadratic's interval.)" },
      ],
      answer: "(a) **10.2 m/s**. (b) Slopes **9.71, 10.151, 10.1951** → about **10.2 m/s**. (c) At t = 1 s the ball is **rising at about 10.2 m/s**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Secant-to-Tangent Zoom",
      mission: "The orange secant joins two points on the ball's height curve. Shrink h toward 0 and watch the secant turn into the tangent at t = a.",
      challenges: [
        "With a = 1, shrink h from 1 to 0.01. What value does the secant slope approach?",
        "Move a to the top of the arc. What is the tangent slope there, and why?",
        "Find a time when the ball is falling at about 10 m/s.",
        "Make h negative. Does the slope approach the same value from the other side?",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=-4.9x^{2}+20x+2", color: "blue" },
        { id: "a", latex: "a=1", slider: { min: 0, max: 4, step: 0.05 } },
        { id: "h", latex: "h=1", slider: { min: -1, max: 1, step: 0.01 } },
        { id: "m", latex: "m=\\frac{f\\left(a+h\\right)-f\\left(a\\right)}{h}" },
        { id: "sec", latex: "y=f\\left(a\\right)+m\\left(x-a\\right)", color: "orange" },
        { id: "P", latex: "\\left(a,f\\left(a\\right)\\right)", color: "red", label: "P", showLabel: true },
        { id: "Q", latex: "\\left(a+h,f\\left(a+h\\right)\\right)", color: "orange", label: "Q", showLabel: true },
      ],
      bounds: { left: -0.5, right: 4.5, bottom: -5, top: 25 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-fibonacci-binomial",
    title: "Fibonacci, the Golden Ratio & the Binomial Theorem",
    teaser: "How many ways can you climb 10 stairs taking one or two at a time?",
    level: "enriched",
    tags: ["Fibonacci", "golden ratio", "recurrence relation", "binomial theorem", "Pascal's triangle", "combinations", "contest math"],
    covers: [2],
    whyLearn: [
      {
        q: "How many ways can you climb 10 stairs, one or two at a time?",
        a: "Your last step is either a single or a double, so ways(n) = ways(n − 1) + ways(n − 2). That's the Fibonacci recurrence, and the answer for 10 stairs is 89.",
      },
      {
        q: "Why does the golden ratio keep appearing?",
        a: "The ratios of consecutive Fibonacci numbers, 55/34 ≈ 1.6176 and 89/55 ≈ 1.6182, close in on ⟦\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618⟧. Sunflower spirals often come in Fibonacci counts like 34 and 55.",
      },
      {
        q: "How can you expand ⟦(2x - 1)^5⟧ without multiplying five brackets?",
        a: "The binomial theorem uses row 5 of Pascal's triangle (1, 5, 10, 10, 5, 1) to write it in one line: ⟦32x^5 - 80x^4 + 80x^3 - 40x^2 + 10x - 1⟧.",
      },
    ],
    coreMath: {
      summary:
        "A **recurrence relation** defines each term from earlier ones. The **Fibonacci** sequence is ⟦F_1 = F_2 = 1⟧, ⟦F_n = F_{n-1} + F_{n-2}⟧. The ratio ⟦\\frac{F_{n+1}}{F_n}⟧ approaches the **golden ratio** ⟦\\varphi = \\frac{1 + \\sqrt{5}}{2}⟧, the positive root of ⟦x^2 = x + 1⟧. The **binomial theorem** expands ⟦(a + b)^n⟧ using the entries of row n of Pascal's triangle, ⟦\\binom{n}{k}⟧, which count the ways to choose k items from n.",
      formulas: [
        { label: "Fibonacci", latex: tex`F_n = F_{n-1} + F_{n-2},\quad F_1 = F_2 = 1` },
        { label: "Golden ratio", latex: tex`\lim_{n \to \infty}\frac{F_{n+1}}{F_n} = \varphi = \frac{1 + \sqrt{5}}{2} \approx 1.618` },
        { label: "Binomial theorem", latex: tex`(a + b)^n = \sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k` },
      ],
      keyIdeas: [
        "Any two positive starting values give ratios that approach φ.",
        "⟦\\binom{n}{k}⟧ is the k-th entry (starting at 0) in row n of Pascal's triangle.",
        "In ⟦(a + b)^n⟧, the powers of a go down while the powers of b go up; they always add to n.",
        "Include signs and coefficients inside a and b: in ⟦(2x - 1)^5⟧, a = 2x and b = −1.",
      ],
    },
    civilian: {
      title: "Counting stair-climbing patterns",
      scenario:
        "There are 10 steps up to a portable classroom and you take them 1 or 2 at a time. For 1 step there's 1 way; for 2 steps, 2 ways (1+1 or 2). After that, each count is the sum of the previous two: 3, 5, 8, 13, 21, 34, 55, 89. So 10 steps can be climbed in 89 different ways. Taking those stairs twice a day, you could use a new pattern every school day for about 9 weeks.",
      figures: [
        { label: "Rule", value: "ways(n) = ways(n−1) + ways(n−2)" },
        { label: "10 steps", value: "89 ways" },
        { label: "89 ÷ 55", value: "≈ 1.618" },
      ],
      takeaway: "Recurrences turn a hard counting problem into simple addition.",
    },
    careers: [
      { title: "Algorithm Designer", sector: "Tech", description: "Uses recurrence relations and dynamic programming to count possibilities and analyse algorithm speed." },
      { title: "Graphic Designer", sector: "Design", description: "Uses golden-ratio proportions in layouts, logos and grids to create balanced compositions." },
      { title: "Statistician", sector: "Research", description: "Uses binomial coefficients to calculate probabilities of k successes in n trials." },
    ],
    mathInAction: {
      problem:
        "(a) List ⟦F_1⟧ to ⟦F_{12}⟧ and compute ⟦F_{11}/F_{10}⟧ to four decimal places.\n(b) Show that ⟦\\varphi = \\frac{1 + \\sqrt{5}}{2}⟧ satisfies ⟦\\varphi^2 = \\varphi + 1⟧.\n(c) Expand ⟦(2x - 1)^5⟧ using the binomial theorem.",
      parts: ["Fibonacci ratios", "Golden ratio property", "Binomial expansion"],
      steps: [
        { text: "(a) Add the previous two each time.", latex: tex`1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 \qquad \frac{89}{55} \approx 1.6182` },
        { text: "(b) Square φ.", latex: tex`\varphi^2 = \frac{1 + 2\sqrt{5} + 5}{4} = \frac{3 + \sqrt{5}}{2} = \frac{1 + \sqrt{5}}{2} + 1 = \varphi + 1` },
        { text: "(c) Row 5: 1, 5, 10, 10, 5, 1, with a = 2x and b = −1.", latex: tex`(2x)^5 + 5(2x)^4(-1) + 10(2x)^3(-1)^2 + 10(2x)^2(-1)^3 + 5(2x)(-1)^4 + (-1)^5` },
        { text: "Simplify.", latex: tex`32x^5 - 80x^4 + 80x^3 - 40x^2 + 10x - 1` },
      ],
      answer: "(a) **1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144**; **89/55 ≈ 1.6182**. (b) Both sides equal **(3 + √5)/2**. (c) **32x⁵ − 80x⁴ + 80x³ − 40x² + 10x − 1**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Ratio Race to φ",
      mission: "The dots show the ratio of consecutive terms of a Fibonacci-style sequence that starts with p and q. Change the starting values and see whether the ratios still settle on the golden ratio (dashed line).",
      challenges: [
        "With p = q = 1, by which term is the ratio within 0.001 of 1.618?",
        "Start with p = 2 and q = 1 (the Lucas numbers). Do the ratios still approach φ?",
        "Try a wild start like p = 1 and q = 20. How many terms until the ratio is close to φ?",
        "Explain why the starting values stop mattering after many terms.",
      ],
      expressions: [
        { id: "phi", latex: "g=\\frac{1+\\sqrt{5}}{2}" },
        { id: "F", latex: "F\\left(n\\right)=\\frac{g^{n}-\\left(1-g\\right)^{n}}{\\sqrt{5}}" },
        { id: "p", latex: "p=1", slider: { min: 1, max: 20, step: 1 } },
        { id: "q", latex: "q=1", slider: { min: 1, max: 20, step: 1 } },
        { id: "G", latex: "G\\left(n\\right)=pF\\left(n-2\\right)+qF\\left(n-1\\right)" },
        { id: "N", latex: "N=\\left[1,2,...,15\\right]" },
        { id: "ratios", latex: "\\left(N,\\frac{G\\left(N+1\\right)}{G\\left(N\\right)}\\right)", color: "blue" },
        { id: "gline", latex: "y=g", color: "orange", lineStyle: "DASHED" },
      ],
      bounds: { left: 0, right: 16, bottom: 0, top: 3.5 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-absolute-value-equations",
    title: "Absolute Value Equations & Inequalities",
    teaser: "How do factories decide whether a bolt is “close enough” to the right size?",
    level: "enriched",
    tags: ["absolute value", "equations", "inequalities", "tolerance", "extraneous solutions", "distance"],
    covers: [4],
    whyLearn: [
      {
        q: "How do factories decide if a part passes inspection?",
        a: "A bolt meant to be 50 mm long with a tolerance of 0.2 mm passes if ⟦|L - 50| \\le 0.2⟧, that is, if it's between 49.8 and 50.2 mm. Every quality check is an absolute value inequality.",
      },
      {
        q: "What does absolute value really measure?",
        a: "Distance from zero, or with ⟦|x - a|⟧, distance from a. So ⟦|x - 3| = 5⟧ asks which numbers are 5 units from 3: 8 and −2.",
      },
      {
        q: "Why do some absolute value solutions fail the check?",
        a: "When the other side contains x, splitting into two cases can create answers that don't work in the original. In ⟦|x + 1| = 2x - 4⟧, x = 1 would need ⟦|2| = -2⟧, which is impossible.",
      },
    ],
    coreMath: {
      summary:
        "⟦|x|⟧ is the distance from x to 0, so ⟦|x| = x⟧ if ⟦x \\ge 0⟧ and ⟦-x⟧ if ⟦x < 0⟧. To solve ⟦|A| = B⟧, split into the cases ⟦A = B⟧ and ⟦A = -B⟧, then **check** each answer (B must be ≥ 0). For inequalities: ⟦|A| < B⟧ means ⟦-B < A < B⟧ (between), and ⟦|A| > B⟧ means ⟦A < -B⟧ or ⟦A > B⟧ (outside). Graphically, solutions are where ⟦y = |A|⟧ meets, or lies below or above, the other side.",
      formulas: [
        { label: "Definition", latex: tex`|x| = \begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}` },
        { label: "Equations", latex: tex`|A| = B \;\Rightarrow\; A = B \ \text{or} \ A = -B \quad (B \ge 0)` },
        { label: "Inequalities", latex: tex`|A| < B \iff -B < A < B \qquad |A| > B \iff A < -B \ \text{or} \ A > B` },
      ],
      keyIdeas: [
        "⟦|x - a| \\le t⟧ describes all values within t of a: a tolerance.",
        "An absolute value can never equal a negative number.",
        "Always substitute back when the right side has a variable.",
        "The graph of ⟦y = |ax - b|⟧ is a V with its vertex on the x-axis at ⟦x = \\frac{b}{a}⟧.",
      ],
    },
    civilian: {
      title: "Quality control on the assembly line",
      scenario:
        "An Ontario auto-parts plant makes bolts that should be 50 mm long, with a tolerance of ±0.2 mm. A bolt of length L passes if ⟦|L - 50| \\le 0.2⟧, so ⟦49.8 \\le L \\le 50.2⟧. A bolt measured at 50.15 mm passes (it's 0.15 mm off); one at 49.75 mm fails (0.25 mm off). Inspection software runs this exact inequality on thousands of parts per hour.",
      figures: [
        { label: "Target", value: "50 mm" },
        { label: "Rule", value: "|L − 50| ≤ 0.2" },
        { label: "Pass range", value: "49.8–50.2 mm" },
      ],
      takeaway: "Absolute value inequalities are the math of “close enough”.",
    },
    careers: [
      { title: "Quality Control Inspector", sector: "Manufacturing", description: "Checks that measured dimensions fall within tolerance using absolute value inequalities." },
      { title: "Pharmacist", sector: "Health Care", description: "Ensures compounded doses are within an allowed percentage of the prescribed amount." },
      { title: "Machinist", sector: "Skilled Trades", description: "Reads blueprints with ± tolerances and cuts parts so every dimension stays within them." },
    ],
    mathInAction: {
      problem:
        "Solve each equation or inequality, checking every answer in the original.\n(a) ⟦|2x - 3| = 7⟧\n(b) ⟦|2x - 3| < 7⟧\n(c) ⟦|x + 1| = 2x - 4⟧",
      parts: ["Equation", "Inequality", "Check for extraneous roots"],
      steps: [
        { text: "(a) Two cases.", latex: tex`2x - 3 = 7 \Rightarrow x = 5 \qquad 2x - 3 = -7 \Rightarrow x = -2` },
        { text: "(b) “Less than” means between.", latex: tex`-7 < 2x - 3 < 7 \Rightarrow -4 < 2x < 10 \Rightarrow -2 < x < 5` },
        { text: "(c) Case 1.", latex: tex`x + 1 = 2x - 4 \Rightarrow x = 5 \quad \text{check: } |6| = 6 \ \checkmark` },
        { text: "Case 2.", latex: tex`x + 1 = -(2x - 4) \Rightarrow 3x = 3 \Rightarrow x = 1 \quad \text{check: } |2| = -2 \ \times` },
      ],
      answer: "(a) **x = 5 or x = −2**. (b) **−2 < x < 5**. (c) **x = 5** only (x = 1 is extraneous).",
    },
    tryItOut: {
      mode: "desmos",
      title: "V-Graph Solver",
      mission: "The blue V is y = |ax − b| and the orange line is y = mx + c. Solutions to the equation are where they meet; the shaded band shows where the V is below a horizontal line.",
      challenges: [
        "With the defaults (|2x − 3| and y = 7), read off both solutions.",
        "Set the orange line to y = 2x − 4 and the V to |x + 1|. How many intersections are there? Which algebraic answer was extraneous?",
        "Find a value of c (with m = 0) that gives exactly one solution. Where is it?",
        "Use the shaded band to read the solution of |2x − 3| < 7 as an interval.",
      ],
      expressions: [
        { id: "a", latex: "a=2", slider: { min: -4, max: 4, step: 0.5 } },
        { id: "b", latex: "b=3", slider: { min: -10, max: 10, step: 1 } },
        { id: "m", latex: "m=0", slider: { min: -4, max: 4, step: 0.5 } },
        { id: "c", latex: "c=7", slider: { min: -10, max: 12, step: 1 } },
        { id: "V", latex: "y=\\left|ax-b\\right|", color: "blue" },
        { id: "L", latex: "y=mx+c", color: "orange" },
        { id: "band", latex: "\\left|ax-b\\right|<c\\left\\{m=0\\right\\}", color: "green" },
      ],
      bounds: { left: -6, right: 9, bottom: -3, top: 14 },
    },
  },
  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-radical-equations",
    title: "Radical Equations & Extraneous Roots",
    teaser: "How do police estimate a car's speed from its skid marks?",
    level: "enriched",
    tags: ["radical equations", "square roots", "extraneous roots", "squaring both sides", "skid marks", "checking solutions"],
    covers: [4],
    migratedFrom: "Radical Equations",
    whyLearn: [
      {
        q: "How can skid marks reveal a car's speed?",
        a: "Collision investigators use ⟦v = \\sqrt{254fd}⟧ km/h, where d is the skid length in metres and f is the road's friction coefficient. 40 m of skid on dry asphalt (f = 0.7) means about 84 km/h.",
      },
      {
        q: "Why do radical equations need checking?",
        a: "Squaring both sides can create solutions that don't work in the original. In ⟦\\sqrt{x + 7} = x - 5⟧, squaring gives x = 9 or x = 2, but x = 2 would need ⟦3 = -3⟧.",
      },
      {
        q: "Where else do square roots appear in formulas?",
        a: "Pendulum periods, the distance to the horizon, falling times and the Pythagorean theorem all involve square roots, and solving them backwards means solving radical equations.",
      },
    ],
    coreMath: {
      summary:
        "A **radical equation** has the variable under a root. To solve: **isolate** one radical, **square** both sides (or raise to the matching power), solve the resulting equation, and **check every answer** in the original. Squaring can introduce **extraneous roots**, because both ⟦a⟧ and ⟦-a⟧ square to the same thing. With two radicals, isolate one, square, then isolate and square again.",
      formulas: [
        { label: "Isolate and square", latex: tex`\sqrt{x + 7} = x - 5 \Rightarrow x + 7 = x^2 - 10x + 25` },
        { label: "Check", latex: tex`x = 9:\ \sqrt{16} = 4 \ \checkmark \qquad x = 2:\ \sqrt{9} = 3 \ne -3 \ \times` },
        { label: "Skid-mark speed", latex: tex`v = \sqrt{254fd} \Rightarrow d = \frac{v^2}{254f}` },
      ],
      keyIdeas: [
        "A square root is never negative, so ⟦\\sqrt{A} = B⟧ requires B ≥ 0.",
        "Isolate the radical before squaring; don't square a sum term by term.",
        "Check in the original equation, not the squared one.",
        "The radicand must be ≥ 0 for a real square root.",
      ],
    },
    civilian: {
      title: "Reading skid marks",
      scenario:
        "After a collision, investigators measure 40 m of skid marks on dry asphalt (friction coefficient about 0.7). Speed: ⟦v = \\sqrt{254(0.7)(40)} = \\sqrt{7112} \\approx 84⟧ km/h. Working backwards, a car braking from 100 km/h on the same road would skid ⟦d = \\frac{100^2}{254(0.7)} \\approx 56⟧ m. On wet pavement, with lower friction, the same speed leaves much longer marks.",
      figures: [
        { label: "Skid length", value: "40 m" },
        { label: "Estimated speed", value: "≈ 84 km/h" },
        { label: "From 100 km/h", value: "≈ 56 m skid" },
      ],
      takeaway: "Solving radical formulas backwards turns evidence into answers.",
    },
    careers: [
      { title: "Collision Reconstructionist", sector: "Law Enforcement", description: "Estimates vehicle speeds from skid marks and crush damage using square-root formulas." },
      { title: "Civil Engineer", sector: "Transportation", description: "Calculates safe stopping distances to set speed limits and design intersections." },
      { title: "Physicist", sector: "Science", description: "Solves radical equations from formulas for pendulums, falling objects and orbits." },
    ],
    mathInAction: {
      problem:
        "(a) Solve ⟦\\sqrt{x + 7} = x - 5⟧.\n(b) Solve ⟦\\sqrt{2x + 3} - \\sqrt{x + 1} = 1⟧.\n(c) Skid marks are 40 m long on a road with f = 0.7. Estimate the speed.",
      parts: ["One radical", "Two radicals", "Skid marks"],
      steps: [
        { text: "(a) Square both sides.", latex: tex`x + 7 = x^2 - 10x + 25 \Rightarrow x^2 - 11x + 18 = 0 \Rightarrow (x - 9)(x - 2) = 0` },
        { text: "Check: x = 9 gives 4 = 4 ✓; x = 2 gives 3 = −3 ✗. So x = 9." },
        { text: "(b) Isolate one radical and square.", latex: tex`\sqrt{2x + 3} = 1 + \sqrt{x + 1} \Rightarrow 2x + 3 = 1 + 2\sqrt{x + 1} + x + 1 \Rightarrow x + 1 = 2\sqrt{x + 1}` },
        { text: "Let ⟦u = \\sqrt{x + 1}⟧: ⟦u^2 = 2u⟧, so u = 0 or u = 2, giving x = −1 or x = 3. Check: x = −1: 1 − 0 = 1 ✓; x = 3: 3 − 2 = 1 ✓." },
        { text: "(c)", latex: tex`v = \sqrt{254(0.7)(40)} = \sqrt{7112} \approx 84 \text{ km/h}` },
      ],
      answer: "(a) **x = 9** (x = 2 is extraneous). (b) **x = −1 or x = 3**. (c) About **84 km/h**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Where Extraneous Roots Come From",
      mission: "The blue curve is y = √(x + 7) and the orange line is y = x − 5. The dashed curve is y = −√(x + 7): squaring can't tell blue and dashed apart, so the extra root appears where the line meets the dashed curve.",
      challenges: [
        "Find the real intersection of blue and orange. Does it match x = 9?",
        "Find where the line meets the dashed curve. Which algebraic root is that?",
        "Change the line's intercept c. Find a value of c with no real solution.",
        "Turn on the skid-mark curve v = √(254 × 0.7 × d) and read the speed for d = 40.",
      ],
      expressions: [
        { id: "r", latex: "y=\\sqrt{x+7}", color: "blue" },
        { id: "rn", latex: "y=-\\sqrt{x+7}", color: "blue", lineStyle: "DASHED" },
        { id: "c", latex: "c=-5", slider: { min: -12, max: 10, step: 0.5 } },
        { id: "l", latex: "y=x+c", color: "orange" },
        { id: "skid", latex: "y=\\sqrt{254\\cdot0.7x}\\left\\{x\\ge0\\right\\}", color: "green", hidden: true },
      ],
      bounds: { left: -9, right: 14, bottom: -6, top: 8 },
    },
  },
]
