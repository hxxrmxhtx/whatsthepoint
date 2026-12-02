import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mpm2dUnit4Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-parabola-key-features",
    title: "Graphing Parabolas: Key Features",
    teaser: "How high does a soccer ball go, and exactly when does it land?",
    level: "core",
    tags: ["parabola", "vertex", "axis of symmetry", "zeros", "y-intercept", "maximum", "minimum", "projectile"],
    covers: [0],
    migratedFrom: "Quadratics & Revenue Optimization",
    whyLearn: [
      {
        q: "Why does every thrown ball follow the same shape?",
        a: "Gravity pulls down at a constant rate while the ball moves forward steadily, so height is a quadratic function of distance. The path is a parabola every time, from a free kick to a basketball shot to water from a fountain.",
      },
      {
        q: "Which feature tells a goalkeeper how high to jump?",
        a: "The vertex: the highest point. For ⟦h = -5t^2 + 15t⟧ the ball peaks at 11.25 m after 1.5 s, exactly halfway between when it was kicked (t = 0) and when it lands (t = 3).",
      },
      {
        q: "Will a 4.5 m truck fit under a parabolic bridge arch?",
        a: "Only if the arch is higher than 4.5 m at the truck's edges, not just at the centre. Engineers use the axis of symmetry and the equation to check the height at any distance from the middle.",
      },
    ],
    coreMath: {
      summary:
        "The graph of a quadratic relation is a **parabola**. Its key features: the **vertex** (the maximum or minimum point), the **axis of symmetry** (the vertical line through the vertex that splits the parabola into mirror images), the **zeros** or x-intercepts (where y = 0), the **y-intercept** (where x = 0), and the **direction of opening** (up if a > 0, giving a minimum; down if a < 0, giving a maximum). The axis of symmetry is always halfway between the zeros.",
      formulas: [
        { label: "Axis of symmetry from the zeros", latex: tex`x = \frac{r + s}{2}` },
        { label: "Axis of symmetry from standard form", latex: tex`y = ax^2 + bx + c \;\Rightarrow\; x = -\frac{b}{2a}` },
        { label: "Optimal value", latex: tex`\text{max/min value} = y\text{-coordinate of the vertex}` },
        { label: "Domain and range (opening down)", latex: tex`\{x \in \mathbb{R}\},\quad \{y \in \mathbb{R} \mid y \le k\}` },
      ],
      keyIdeas: [
        "Find the axis of symmetry first; substitute it to get the vertex.",
        "In real problems, restrict the domain: a ball's flight only exists between launch and landing.",
        "Points at the same height are the same distance from the axis of symmetry.",
        "First differences of a quadratic aren't constant, but second differences are.",
      ],
    },
    civilian: {
      title: "The splash-pad fountain",
      scenario:
        "A splash-pad fountain shoots water in an arc modelled by ⟦h = -0.25x^2 + 1.5x⟧, where x is horizontal distance from the nozzle and h is height, both in metres. Setting h = 0: ⟦-0.25x(x - 6) = 0⟧, so the water leaves at x = 0 and lands at x = 6 m. The axis of symmetry is x = 3, and the peak height is ⟦-0.25(9) + 1.5(3) = 2.25⟧ m. A kid who's 1.4 m tall can stand right under the peak and stay dry.",
      figures: [
        { label: "Lands at", value: "6 m" },
        { label: "Axis of symmetry", value: "x = 3" },
        { label: "Max height", value: "2.25 m" },
      ],
      takeaway: "Zeros tell you where; the vertex tells you how high. Together they describe the whole arc.",
    },
    careers: [
      { title: "Sports Analyst", sector: "Sports", description: "Fits parabolas to ball-tracking data to measure launch angles, peak heights and hang time for players and coaches." },
      { title: "Civil Engineer", sector: "Infrastructure", description: "Designs parabolic arches and checks clearance under bridges using the vertex and axis of symmetry." },
      { title: "Fountain & Water Feature Designer", sector: "Design", description: "Calculates where water jets peak and land so streams hit their targets and don't splash walkways." },
    ],
    mathInAction: {
      problem:
        "A soccer ball is kicked from the ground. Its height in metres after t seconds is ⟦h = -5t^2 + 15t⟧.\n(a) When does the ball land?\n(b) Find the axis of symmetry and the maximum height.\n(c) How high is the ball after 0.5 s?\n(d) State the domain and range in this context.",
      parts: ["Landing time", "Axis and max height", "Height at 0.5 s", "Domain and range"],
      steps: [
        { text: "Set h = 0 and factor out the common factor.", latex: tex`-5t^2 + 15t = 0 \Rightarrow -5t(t - 3) = 0 \Rightarrow t = 0 \text{ or } t = 3` },
        { text: "The ball is kicked at t = 0 and lands at t = 3 s. The axis of symmetry is halfway between the zeros.", latex: tex`t = \frac{0 + 3}{2} = 1.5` },
        { text: "Substitute t = 1.5 to get the vertex.", latex: tex`h = -5(1.5)^2 + 15(1.5) = -11.25 + 22.5 = 11.25 \text{ m}` },
        { text: "Height at 0.5 s.", latex: tex`h = -5(0.5)^2 + 15(0.5) = -1.25 + 7.5 = 6.25 \text{ m}` },
        { text: "The model only applies while the ball is in the air.", latex: tex`\text{domain: } 0 \le t \le 3 \qquad \text{range: } 0 \le h \le 11.25` },
      ],
      answer: "(a) **3 s**. (b) Axis **t = 1.5**, max height **11.25 m**. (c) **6.25 m**. (d) Domain **0 ≤ t ≤ 3**, range **0 ≤ h ≤ 11.25**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "projectile-launch",
      title: "Projectile Launch Challenge",
      mission: "Hit the target by tuning launch speed, angle and height. Watch the vertex, axis of symmetry and zero update as the parabola changes.",
      challenges: [
        "Hit 3 targets in a row. Which feature of the parabola did you watch most?",
        "With speed 15 m/s and height 0, find the angle that lands the ball farthest. What's special about it?",
        "Find two different angles that land at the same distance. How are they related?",
        "Raise the launch height. Which features change, and which stay the same?",
      ],
      config: { speed: 15, angle: 45, height: 1 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-quadratic-forms",
    title: "Standard, Vertex & Factored Forms",
    teaser: "Same bridge arch, three equations: why does each one answer a different question?",
    level: "core",
    tags: ["standard form", "vertex form", "factored form", "quadratic relations", "converting forms", "parabola", "bridge arch"],
    covers: [1],
    whyLearn: [
      {
        q: "How high is the arch? Where does it touch the ground? How high is the start?",
        a: "Each question has a best form. Vertex form ⟦a(x - h)^2 + k⟧ shows the peak. Factored form ⟦a(x - r)(x - s)⟧ shows where it hits zero. Standard form ⟦ax^2 + bx + c⟧ shows the starting height c.",
      },
      {
        q: "Why do engineers rewrite the same equation?",
        a: "Because converting is faster than calculating. To check a bridge's clearance they want vertex form; to place the footings they want factored form. Converting once saves many steps later.",
      },
      {
        q: "Can every parabola be written in factored form?",
        a: "Only if it crosses the x-axis. A parabola that floats above the axis (like ⟦y = x^2 + 4⟧) has no real zeros, so it has standard and vertex forms but no real factored form.",
      },
    ],
    coreMath: {
      summary:
        "A quadratic relation can be written three ways. **Standard form** ⟦y = ax^2 + bx + c⟧ gives the y-intercept c. **Vertex form** ⟦y = a(x - h)^2 + k⟧ gives the vertex (h, k) and axis x = h. **Factored form** ⟦y = a(x - r)(x - s)⟧ gives the zeros r and s. The value of a is the same in all three forms: it controls the direction of opening and the stretch. Convert vertex or factored form to standard form by expanding; convert standard form to factored form by factoring, or to vertex form by completing the square.",
      formulas: [
        { label: "Standard form", latex: tex`y = ax^2 + bx + c \quad (y\text{-intercept } c)` },
        { label: "Vertex form", latex: tex`y = a(x - h)^2 + k \quad (\text{vertex } (h, k))` },
        { label: "Factored form", latex: tex`y = a(x - r)(x - s) \quad (\text{zeros } r, s)` },
        { label: "Vertex from factored form", latex: tex`h = \frac{r + s}{2}, \quad k = a(h - r)(h - s)` },
      ],
      keyIdeas: [
        "In vertex form the sign of h is opposite to what you see: ⟦(x + 4)^2⟧ means h = −4.",
        "The y-intercept is easy from any form: substitute x = 0.",
        "If a > 0 the vertex is a minimum; if a < 0 it's a maximum.",
        "Expand carefully: square the bracket first, then multiply by a, then add k.",
      ],
    },
    civilian: {
      title: "One bridge, three equations",
      scenario:
        "A footbridge arch spans 40 m and rises 20 m in the middle. With the left base at the origin, its factored form is ⟦y = -0.05x(x - 40)⟧: zeros at 0 and 40 m. Its vertex form is ⟦y = -0.05(x - 20)^2 + 20⟧: peak (20, 20). Its standard form is ⟦y = -0.05x^2 + 2x⟧: y-intercept 0. All three give the same heights: at x = 10, each gives 15 m.",
      figures: [
        { label: "Factored", value: "−0.05x(x − 40)" },
        { label: "Vertex", value: "−0.05(x − 20)² + 20" },
        { label: "Standard", value: "−0.05x² + 2x" },
      ],
      takeaway: "Pick the form that answers the question you're asking, and convert when you need a different answer.",
    },
    careers: [
      { title: "Structural Engineer", sector: "Engineering", description: "Switches between forms of an arch's equation: vertex form for clearance checks and factored form to place supports." },
      { title: "Physics Researcher", sector: "Science", description: "Converts measured trajectory equations into vertex form to read off peak height and timing directly." },
      { title: "Game Developer", sector: "Tech", description: "Stores jump arcs in vertex form so designers can set the peak height and position directly." },
    ],
    mathInAction: {
      problem:
        "A parabola is given in vertex form: ⟦y = 2(x - 3)^2 - 8⟧.\n(a) State the vertex, axis of symmetry and direction of opening.\n(b) Write the equation in standard form and state the y-intercept.\n(c) Write the equation in factored form and state the zeros.",
      parts: ["Vertex, axis, opening", "Standard form", "Factored form"],
      steps: [
        { text: "Read from vertex form: h = 3, k = −8, a = 2 > 0.", latex: tex`\text{vertex } (3, -8),\ \text{axis } x = 3,\ \text{opens up}` },
        { text: "Expand: square the bracket, multiply by 2, then subtract 8.", latex: tex`2(x^2 - 6x + 9) - 8 = 2x^2 - 12x + 18 - 8 = 2x^2 - 12x + 10` },
        { text: "The y-intercept is the constant term: 10." },
        { text: "Factor the standard form: common factor 2, then two numbers with product 5 and sum −6.", latex: tex`2x^2 - 12x + 10 = 2(x^2 - 6x + 5) = 2(x - 1)(x - 5)` },
        { text: "Check: the zeros 1 and 5 are equally spaced around the axis x = 3. ✓" },
      ],
      answer: "(a) Vertex **(3, −8)**, axis **x = 3**, opens **up**. (b) **y = 2x² − 12x + 10**, y-intercept **10**. (c) **y = 2(x − 1)(x − 5)**, zeros **1 and 5**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Three-Lens Decoder",
      mission: "The arch is built from factored form a(x − r)(x − s). Desmos calculates the vertex and standard-form coefficients live. Change the sliders and watch all three forms update together.",
      challenges: [
        "With the default bridge (a = −0.05, r = 0, s = 40), read off the vertex and the standard-form coefficients B and C.",
        "Move r and s apart without changing a. What happens to the height of the vertex?",
        "Set a = 2, r = 1 and s = 5. Do B and C match the worked solution's standard form?",
        "Find r and s so the vertex is at x = 10 and the arch is 30 m wide.",
      ],
      expressions: [
        { id: "a", latex: "a=-0.05", slider: { min: -0.5, max: 2, step: 0.01 } },
        { id: "r", latex: "r=0", slider: { min: -10, max: 40, step: 1 } },
        { id: "s", latex: "s=40", slider: { min: -10, max: 50, step: 1 } },
        { id: "arch", latex: "y=a\\left(x-r\\right)\\left(x-s\\right)", color: "blue" },
        { id: "h", latex: "h=\\frac{r+s}{2}" },
        { id: "k", latex: "k=a\\left(h-r\\right)\\left(h-s\\right)" },
        { id: "V", latex: "\\left(h,k\\right)", color: "purple", label: "vertex", showLabel: true },
        { id: "B", latex: "B=-a\\left(r+s\\right)" },
        { id: "C", latex: "C=ars" },
        { id: "Y", latex: "\\left(0,C\\right)", color: "green", label: "y-intercept", showLabel: true },
      ],
      bounds: { left: -5, right: 45, bottom: -6, top: 26 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-transformations-parabola",
    title: "Transformations of y = x²",
    teaser: "Can you steer a basketball shot into the hoop just by changing three numbers?",
    level: "core",
    tags: ["transformations", "vertical stretch", "reflection", "translation", "vertex form", "parabola", "y = x²"],
    covers: [2],
    whyLearn: [
      {
        q: "How do video games make every character jump differently?",
        a: "They use one jump curve, ⟦y = x^2⟧ flipped upside-down, and transform it: stretch it for a higher jump, shift it to where the character is. Three numbers (a, h, k) describe every possible arc.",
      },
      {
        q: "How does a basketball shot go in?",
        a: "A shot released at 1.8 m that peaks at 3.6 m, 3 m out, follows ⟦y = -0.2(x - 3)^2 + 3.6⟧. At 4.6 m away it's at about 3.09 m: just above a 3.05 m rim. Change a, h or k slightly and it clanks off.",
      },
      {
        q: "Why is the h in ⟦(x - h)^2⟧ “backwards”?",
        a: "The vertex is where the bracket equals zero. ⟦(x - 3)^2⟧ is zero when x = 3, so the graph moves right 3, even though there's a minus sign.",
      },
    ],
    coreMath: {
      summary:
        "Every parabola is a transformation of the **parent** ⟦y = x^2⟧. In ⟦y = a(x - h)^2 + k⟧: **a** stretches vertically when ⟦|a| > 1⟧, compresses when ⟦0 < |a| < 1⟧, and **reflects** in the x-axis when a < 0. **h** translates the graph horizontally (right if h > 0), and **k** translates it vertically (up if k > 0). The vertex moves from (0, 0) to (h, k). Apply stretches and reflections before translations when mapping points: ⟦(x, y) \\to (x + h,\\ ay + k)⟧.",
      formulas: [
        { label: "Transformed parabola", latex: tex`y = a(x - h)^2 + k` },
        { label: "Mapping rule", latex: tex`(x, y) \;\to\; (x + h,\ ay + k)` },
        { label: "Step pattern from the vertex", latex: tex`\text{over } 1, 2, 3 \;\Rightarrow\; \text{up } 1a, 4a, 9a` },
      ],
      keyIdeas: [
        "a changes the shape; h and k only move it.",
        "From the vertex, the parent steps are over 1 up 1, over 2 up 4. Multiply the “up” values by a.",
        "Two parabolas with the same |a| are congruent: the same shape in different places.",
        "Order matters for points: stretch/reflect first, then translate.",
      ],
    },
    civilian: {
      title: "Sinking a basketball shot",
      scenario:
        "A player releases the ball 1.8 m above the floor. Its path is ⟦y = -0.2(x - 3)^2 + 3.6⟧, where x is horizontal distance in metres. Compared with ⟦y = x^2⟧ it's reflected (a < 0), compressed by 0.2, shifted right 3 and up 3.6. Check the release: ⟦-0.2(0 - 3)^2 + 3.6 = 1.8⟧ ✓. At the hoop, 4.6 m away: ⟦-0.2(1.6)^2 + 3.6 \\approx 3.09⟧ m, just over the 3.05 m rim. A shot with a = −0.25 would be at 2.96 m there: front rim.",
      figures: [
        { label: "Release", value: "(0, 1.8)" },
        { label: "Peak", value: "(3, 3.6)" },
        { label: "Height at hoop", value: "≈ 3.09 m" },
      ],
      takeaway: "a, h and k are the three dials of every arc. Small changes decide swish or miss.",
    },
    careers: [
      { title: "Game Physics Programmer", sector: "Entertainment", description: "Transforms one base curve into thousands of jump, throw and explosion arcs by changing a, h and k in code." },
      { title: "Animator", sector: "Film & Media", description: "Shapes motion paths for bouncing and flying objects using stretched and shifted parabolas so movement looks natural." },
      { title: "Sports Coach / Biomechanist", sector: "Sports Science", description: "Compares an athlete's shot arc to an ideal parabola and adjusts release height and angle to raise accuracy." },
    ],
    mathInAction: {
      problem:
        "(a) Describe the transformations that map ⟦y = x^2⟧ onto ⟦y = -2(x + 4)^2 + 5⟧. State the vertex, axis of symmetry, maximum or minimum value, and y-intercept.\n(b) The parabola ⟦y = x^2⟧ is stretched vertically by 3, reflected in the x-axis, translated 2 right and 1 down. Write its equation and find its y-intercept.",
      parts: ["Describe and analyse", "Build the equation"],
      steps: [
        { text: "Read a = −2, h = −4, k = 5: vertical stretch by 2, reflection in the x-axis, translation 4 left and 5 up." },
        { text: "Vertex and axis.", latex: tex`\text{vertex } (-4, 5),\ \ \text{axis } x = -4` },
        { text: "a < 0, so it opens down: maximum value 5.", latex: tex`y_{\max} = 5` },
        { text: "y-intercept: substitute x = 0.", latex: tex`y = -2(0 + 4)^2 + 5 = -32 + 5 = -27` },
        { text: "(b) Stretch by 3 and reflect: a = −3. Right 2: h = 2. Down 1: k = −1.", latex: tex`y = -3(x - 2)^2 - 1` },
        { text: "y-intercept.", latex: tex`y = -3(0 - 2)^2 - 1 = -12 - 1 = -13` },
      ],
      answer: "(a) Stretch by 2, reflect, 4 left, 5 up; vertex **(−4, 5)**, axis **x = −4**, **max 5**, y-intercept **−27**. (b) **y = −3(x − 2)² − 1**, y-intercept **−13**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Thread the Parabola",
      mission: "Use the a, h and k sliders to transform y = x² so it passes through all three red target points.",
      challenges: [
        "Thread all three red points. What are a, h and k?",
        "Change only a. Which features of the parabola stay fixed?",
        "Make a parabola congruent to yours that opens up and has its vertex at the origin.",
        "Predict the y-intercept of your threaded parabola before checking it on the graph.",
      ],
      expressions: [
        { id: "a", latex: "a=1", slider: { min: -3, max: 3, step: 0.25 } },
        { id: "h", latex: "h=0", slider: { min: -5, max: 7, step: 0.5 } },
        { id: "k", latex: "k=0", slider: { min: -4, max: 9, step: 0.5 } },
        { id: "par", latex: "y=a\\left(x-h\\right)^{2}+k", color: "blue" },
        { id: "parent", latex: "y=x^{2}", color: "black", lineStyle: "DOTTED" },
        { id: "targets", latex: "\\left[(1,2),(3,6),(5,2)\\right]", color: "red", label: "targets" },
        { id: "V", latex: "\\left(h,k\\right)", color: "purple", label: "vertex", showLabel: true },
      ],
      bounds: { left: -6, right: 8, bottom: -4, top: 10 },
      squareAxes: true,
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-completing-the-square",
    title: "Completing the Square",
    teaser: "How can a business find its maximum profit without drawing a single graph?",
    level: "core",
    tags: ["completing the square", "vertex form", "maximum", "minimum", "profit", "algebra tiles", "optimization"],
    covers: [3],
    whyLearn: [
      {
        q: "How can you find maximum profit without graphing?",
        a: "Rewrite the profit equation in vertex form. ⟦P = -5x^2 + 200x - 1500⟧ becomes ⟦P = -5(x - 20)^2 + 500⟧: the best price is $20 and the maximum profit is $500. Completing the square does the conversion.",
      },
      {
        q: "Where does the quadratic formula come from?",
        a: "From completing the square on ⟦ax^2 + bx + c = 0⟧. Every step of the formula is a step of this technique, which is why it works for every quadratic.",
      },
      {
        q: "Why is it called completing the square?",
        a: "Picture ⟦x^2 + 6x⟧ as algebra tiles: an x-by-x square and six x-strips. Split the strips 3 and 3 around the square and a 3-by-3 corner is missing. Adding 9 completes the square: ⟦x^2 + 6x + 9 = (x + 3)^2⟧.",
      },
    ],
    coreMath: {
      summary:
        "**Completing the square** converts standard form to vertex form. Steps: (1) factor a out of the ⟦x^2⟧ and x terms; (2) take half the x-coefficient and square it; (3) add and subtract that square inside the bracket; (4) group the perfect square trinomial as ⟦(x + \\tfrac{b}{2})^2⟧; (5) multiply out the subtracted term and simplify. Adding and subtracting the same number keeps the expression equal; it just changes its shape.",
      formulas: [
        { label: "Key identity", latex: tex`x^2 + bx = \left(x + \frac{b}{2}\right)^2 - \left(\frac{b}{2}\right)^2` },
        { label: "Full conversion", latex: tex`ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}` },
        { label: "Worked example", latex: tex`3x^2 - 18x + 7 = 3(x^2 - 6x + 9 - 9) + 7 = 3(x - 3)^2 - 20` },
      ],
      keyIdeas: [
        "Factor a out of the first two terms only, never from the constant.",
        "The number you add is always ⟦(b/2)^2⟧ of the bracket's x-coefficient.",
        "When you take the subtracted term out of the bracket, multiply it by a.",
        "Check by expanding your vertex form back to standard form.",
      ],
    },
    civilian: {
      title: "Pricing fundraiser T-shirts",
      scenario:
        "A student council models T-shirt profit as ⟦P = -5x^2 + 200x - 1500⟧, where x is the price in dollars. Completing the square: ⟦-5(x^2 - 40x) - 1500 = -5[(x - 20)^2 - 400] - 1500 = -5(x - 20)^2 + 500⟧. Without a graph, the council knows the best price is $20 and the maximum profit is $500. Charging $25 instead gives ⟦-5(25)^2 + 500 = 375⟧: $125 less.",
      figures: [
        { label: "Vertex form", value: "−5(x − 20)² + 500" },
        { label: "Best price", value: "$20" },
        { label: "Max profit", value: "$500" },
      ],
      takeaway: "Vertex form puts the answer to “what's the best?” right in the equation.",
    },
    careers: [
      { title: "Pricing Analyst", sector: "Retail", description: "Converts revenue and profit models to vertex form to find the price that maximizes profit for a product line." },
      { title: "Satellite Dish Engineer", sector: "Telecom", description: "Completes the square on a dish's parabola equation to locate its focus, where the receiver must sit." },
      { title: "Data Scientist", sector: "Tech", description: "Uses completing the square inside optimization algorithms that find the lowest error when fitting models to data." },
    ],
    mathInAction: {
      problem:
        "(a) Write ⟦y = 3x^2 - 18x + 7⟧ in vertex form by completing the square.\n(b) State the vertex and the minimum value.\n(c) What constant must be added to ⟦x^2 + 10x⟧ to make a perfect square trinomial? Write the trinomial in factored form.",
      parts: ["Complete the square", "Vertex and minimum", "Perfect square trinomial"],
      steps: [
        { text: "Factor 3 out of the first two terms.", latex: tex`y = 3(x^2 - 6x) + 7` },
        { text: "Half of −6 is −3, and ⟦(-3)^2 = 9⟧. Add and subtract 9 inside the bracket.", latex: tex`y = 3(x^2 - 6x + 9 - 9) + 7` },
        { text: "Group the perfect square and move −9 out, multiplying it by 3.", latex: tex`y = 3(x - 3)^2 - 27 + 7 = 3(x - 3)^2 - 20` },
        { text: "Read the vertex. a = 3 > 0, so it's a minimum.", latex: tex`\text{vertex } (3, -20),\ \ y_{\min} = -20` },
        { text: "(c) Half of 10 is 5, and ⟦5^2 = 25⟧.", latex: tex`x^2 + 10x + 25 = (x + 5)^2` },
      ],
      answer: "(a) **y = 3(x − 3)² − 20**. (b) Vertex **(3, −20)**, minimum value **−20**. (c) Add **25**: **x² + 10x + 25 = (x + 5)²**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "factor-lab",
      title: "Factor Lab: Complete the Square",
      mission: "Split the bx strip in half around the x² square, then add the missing corner tile. See why the number you add is always (b ÷ 2)².",
      challenges: [
        "For b = 8, predict the size of the missing corner before adding it.",
        "Write x² + 12x in the form (x + p)² − q using the tiles.",
        "Explain with the picture why the corner is always (b/2)² and not b².",
        "Use the identity to write y = x² + 6x + 2 in vertex form. What's the vertex?",
      ],
      config: { startTab: "square" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-quadratic-formula-discriminant",
    title: "The Quadratic Formula & Discriminant",
    teaser: "Can you tell whether a rocket will reach 125 m before solving anything?",
    level: "core",
    tags: ["quadratic formula", "discriminant", "nature of roots", "real roots", "no solution", "projectile", "solving"],
    covers: [4],
    whyLearn: [
      {
        q: "What if a quadratic won't factor?",
        a: "Most real-world quadratics have messy decimal coefficients and never factor nicely. The quadratic formula solves every one of them, no guessing required.",
      },
      {
        q: "Can you know if a solution exists before solving?",
        a: "Yes: the discriminant ⟦b^2 - 4ac⟧. Positive means two solutions, zero means one, negative means none. Engineers use it to answer yes/no questions, like “does the ball ever reach 7 m?”, instantly.",
      },
      {
        q: "Will the model rocket clear 125 m?",
        a: "For ⟦h = -4.9t^2 + 49t + 2⟧, setting h = 125 gives a discriminant of −9.8. Negative: it never gets there. Its peak is 124.5 m, just half a metre short.",
      },
    ],
    coreMath: {
      summary:
        "For any quadratic equation ⟦ax^2 + bx + c = 0⟧ (with ⟦a \\ne 0⟧), the **quadratic formula** gives the solutions. The expression under the square root, the **discriminant** ⟦D = b^2 - 4ac⟧, tells you the **nature of the roots** before you solve: D > 0 gives two distinct real roots (the parabola crosses the x-axis twice), D = 0 gives one repeated real root (it touches the axis at its vertex), and D < 0 gives no real roots (it never reaches the axis).",
      formulas: [
        { label: "Quadratic formula", latex: tex`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}` },
        { label: "Discriminant", latex: tex`D = b^2 - 4ac` },
        { label: "Nature of roots", latex: tex`D > 0: \text{ 2 real roots} \quad D = 0: \text{ 1 real root} \quad D < 0: \text{ no real roots}` },
      ],
      keyIdeas: [
        "Rearrange to ⟦= 0⟧ first, then identify a, b and c with their signs.",
        "Put brackets around negative b when substituting: ⟦-(-7) = 7⟧.",
        "If D is a perfect square, the quadratic could have been factored.",
        "In context, reject roots that don't make sense (negative time, negative length).",
      ],
    },
    civilian: {
      title: "Will the ball clear the fence?",
      scenario:
        "You kick a ball from 1 m up: ⟦h = -4.9t^2 + 9.8t + 1⟧. Does it ever reach 2 m (the fence)? Set h = 2: ⟦-4.9t^2 + 9.8t - 1 = 0⟧. ⟦D = 9.8^2 - 4(-4.9)(-1) = 96.04 - 19.6 = 76.44 > 0⟧: yes, twice (once going up, once coming down). Does it reach 7 m? ⟦D = 96.04 - 4(4.9)(6) = -21.56 < 0⟧: no. Its peak is only 5.9 m.",
      figures: [
        { label: "Reach 2 m?", value: "D = 76.44 ✓" },
        { label: "Reach 7 m?", value: "D = −21.56 ✗" },
        { label: "Peak", value: "5.9 m" },
      ],
      takeaway: "The discriminant answers “can it happen?” in one line, before you do any heavy solving.",
    },
    careers: [
      { title: "Aerospace Engineer", sector: "Aerospace", description: "Uses the discriminant to check whether a rocket or drone can reach a target altitude, and the quadratic formula to time the moment it does." },
      { title: "Traffic Safety Engineer", sector: "Transportation", description: "Solves quadratic stopping-distance equations to set safe speed limits and yellow-light timings." },
      { title: "Financial Analyst", sector: "Finance", description: "Solves quadratic profit models to find break-even prices that don't factor neatly, using the formula every time." },
    ],
    mathInAction: {
      problem:
        "A model rocket's height in metres after t seconds is ⟦h = -4.9t^2 + 49t + 2⟧.\n(a) When is the rocket at a height of 100 m?\n(b) Use the discriminant to decide whether the rocket reaches 125 m.\n(c) When does the rocket hit the ground?",
      parts: ["Times at 100 m", "Does it reach 125 m?", "Landing time"],
      steps: [
        { text: "Set h = 100 and rearrange to = 0.", latex: tex`-4.9t^2 + 49t - 98 = 0` },
        { text: "Divide every term by −4.9 to simplify.", latex: tex`t^2 - 10t + 20 = 0` },
        { text: "Apply the formula with a = 1, b = −10, c = 20.", latex: tex`t = \frac{10 \pm \sqrt{100 - 80}}{2} = 5 \pm \sqrt{5} \approx 2.76 \text{ s or } 7.24 \text{ s}` },
        { text: "(b) Set h = 125: ⟦-4.9t^2 + 49t - 123 = 0⟧.", latex: tex`D = 49^2 - 4(-4.9)(-123) = 2401 - 2410.8 = -9.8 < 0` },
        { text: "D is negative, so there is no real solution: the rocket never reaches 125 m." },
        { text: "(c) Set h = 0 and use the formula with a = −4.9, b = 49, c = 2. Keep the positive root.", latex: tex`t = \frac{-49 - \sqrt{2401 + 39.2}}{-9.8} \approx 10.04 \text{ s}` },
      ],
      answer: "(a) At about **2.76 s** (going up) and **7.24 s** (coming down). (b) **No**: D = −9.8 < 0. (c) It lands after about **10.04 s**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Discriminant Radar",
      mission: "Slide a, b and c. Watch the discriminant D and the roots (red points) change as the parabola crosses, touches or misses the x-axis.",
      challenges: [
        "Find values of a, b and c that give D = 0. What does the parabola do at the x-axis?",
        "Start with y = x² − 2x − 3. Change only c until the roots disappear. What is D at that moment?",
        "Make a negative. Does that change whether the parabola has real roots? Explain using D.",
        "Find a quadratic with two roots whose D is a perfect square. Factor it to check.",
      ],
      expressions: [
        { id: "a", latex: "a=1", slider: { min: -3, max: 3, step: 0.25 } },
        { id: "b", latex: "b=-2", slider: { min: -8, max: 8, step: 0.5 } },
        { id: "c", latex: "c=-3", slider: { min: -8, max: 8, step: 0.5 } },
        { id: "par", latex: "y=ax^{2}+bx+c", color: "blue" },
        { id: "D", latex: "D=b^{2}-4ac" },
        { id: "r1", latex: "\\left(\\frac{-b+\\sqrt{D}}{2a},0\\right)", color: "red" },
        { id: "r2", latex: "\\left(\\frac{-b-\\sqrt{D}}{2a},0\\right)", color: "red" },
      ],
      bounds: { left: -8, right: 8, bottom: -8, top: 8 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-quadratic-modelling-optimization",
    title: "Modelling with Quadratics: Optimization",
    teaser: "If raising the ticket price scares people away, what price brings in the most money?",
    level: "core",
    tags: ["optimization", "revenue", "maximum area", "quadratic modelling", "vertex", "business", "fencing"],
    covers: [5],
    whyLearn: [
      {
        q: "Why don't concerts just charge as much as possible?",
        a: "Higher prices lose fans. Revenue = price × people, and when price goes up while attendance goes down, the product is a parabola with a peak. Price too low or too high both earn less than the vertex price.",
      },
      {
        q: "What's the biggest pen you can make with 200 m of fence along a river?",
        a: "With width x, area is ⟦x(200 - 2x)⟧. Its zeros are 0 and 100, so the vertex is at x = 50: a 50 m by 100 m pen of 5000 m². It's twice as long as it is wide, not a square.",
      },
      {
        q: "How do streaming services set their price?",
        a: "They test prices and model subscribers against price. Revenue is quadratic, so they look for its vertex, the price where more money per subscriber stops outweighing subscribers lost.",
      },
    ],
    coreMath: {
      summary:
        "Many “best” questions are quadratic. In **revenue problems**, let x be the number of price increases: price = (base + change·x) and quantity = (base − loss·x), so revenue ⟦R(x)⟧ is a product of two linear factors, already in factored form. In **area problems**, express one dimension in terms of the other using the fixed perimeter. Then the **vertex** gives the optimal x and the optimal value. In factored form, the vertex is halfway between the zeros.",
      formulas: [
        { label: "Revenue model", latex: tex`R(x) = (\text{price})(\text{quantity}) = (p_0 + x)(q_0 - dx)` },
        { label: "Optimal x (halfway between zeros)", latex: tex`x_{\text{best}} = \frac{r + s}{2}` },
        { label: "Fence along a river", latex: tex`A(x) = x(L - 2x) \;\Rightarrow\; x_{\text{best}} = \frac{L}{4}` },
      ],
      keyIdeas: [
        "Define the variable clearly: “x = number of $1 increases”, not just “x = price”.",
        "Find the zeros of the factored model; average them to get the vertex.",
        "Answer the actual question: the best price, not just the value of x.",
        "Check the domain: attendance and lengths can't be negative.",
      ],
    },
    civilian: {
      title: "Building a dog run by the river",
      scenario:
        "You have 200 m of fencing to build a rectangular dog run beside a river; the river side needs no fence. If each side away from the river is x m, the side parallel to the river is ⟦200 - 2x⟧ m, so the area is ⟦A = x(200 - 2x)⟧. The zeros are x = 0 and x = 100, so the vertex is at x = 50. The best run is 50 m by 100 m: ⟦50 \\times 100 = 5000⟧ m². A square 66 m × 66 m (using 198 m of fence) would only give about 4356 m².",
      figures: [
        { label: "Area model", value: "x(200 − 2x)" },
        { label: "Best width", value: "50 m" },
        { label: "Max area", value: "5000 m²" },
      ],
      takeaway: "Write the area as a product, find its zeros, and the vertex is the best design.",
    },
    careers: [
      { title: "Revenue Manager", sector: "Hospitality & Airlines", description: "Models demand against price for hotel rooms and plane seats, then sets prices near the vertex of the revenue curve." },
      { title: "Agricultural Planner", sector: "Agriculture", description: "Maximizes fenced grazing area or crop beds for a fixed budget of fencing or irrigation pipe." },
      { title: "Event Promoter", sector: "Entertainment", description: "Tests ticket prices against expected attendance to choose a price that maximizes revenue without empty seats." },
    ],
    mathInAction: {
      problem:
        "A concert venue sells tickets for $20 and 600 people attend. Market research shows that each $1 increase in price will lose 20 people.\n(a) Write an equation for revenue R in terms of x, the number of $1 increases.\n(b) Find the zeros of R.\n(c) Find the ticket price that maximizes revenue, and the maximum revenue.",
      parts: ["Revenue equation", "Zeros", "Best price and max revenue"],
      steps: [
        { text: "Price is ⟦20 + x⟧ and attendance is ⟦600 - 20x⟧.", latex: tex`R(x) = (20 + x)(600 - 20x)` },
        { text: "Set each factor to zero.", latex: tex`20 + x = 0 \Rightarrow x = -20 \qquad 600 - 20x = 0 \Rightarrow x = 30` },
        { text: "The vertex is halfway between the zeros.", latex: tex`x = \frac{-20 + 30}{2} = 5` },
        { text: "Five $1 increases: the price is $25 and attendance is 500.", latex: tex`R(5) = (25)(500) = \$12\,500` },
        { text: "Compare: the original revenue was ⟦20 \\times 600 = \\$12\\,000⟧, so raising the price to $25 earns $500 more even though 100 fewer people come." },
      ],
      answer: "(a) **R = (20 + x)(600 − 20x)**. (b) Zeros **x = −20 and x = 30**. (c) Charge **$25** for a maximum revenue of **$12 500**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "quadratic-optimizer",
      title: "Quadratic Optimizer",
      mission: "Find the best ticket price for a concert and the biggest pen you can fence beside a river. Watch the vertex of each revenue or area parabola.",
      challenges: [
        "Find the price increase that maximizes revenue. Does it match the worked solution?",
        "Change the people lost per $1 to 30. What's the new best price?",
        "In Fence along a river, find the maximum area for 300 m of fence. Is the best shape a square?",
        "Explain why the best width with a river is always one-quarter of the fence length.",
      ],
      config: { startTab: "tickets" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-line-parabola-intersections",
    title: "Intersections of Lines and Parabolas",
    teaser: "How do you know whether a laser beam will hit, graze or miss a curved shield?",
    level: "core",
    tags: ["linear-quadratic systems", "intersection", "tangent line", "discriminant", "break-even", "systems of equations"],
    covers: [6],
    whyLearn: [
      {
        q: "When does a company make a profit if revenue curves but costs are linear?",
        a: "Profit happens between the two points where the revenue parabola crosses the cost line. Solving the system gives the break-even quantities, and in between is the profit window.",
      },
      {
        q: "Will the interceptor reach the falling package?",
        a: "A drone climbing in a straight line and a package falling on a parabola meet where the two equations are equal. Solving tells you when and where, or proves they never meet.",
      },
      {
        q: "How do you find a line that just touches a curve?",
        a: "A tangent line meets a parabola exactly once. Set the equations equal and force the discriminant to be zero. It's the same idea calculus uses for slopes.",
      },
    ],
    coreMath: {
      summary:
        "To find where a line ⟦y = mx + k⟧ meets a parabola ⟦y = ax^2 + bx + c⟧, set the expressions equal, rearrange into one quadratic equation, and solve. Substitute each x back into the line to get the y-coordinates. The **discriminant** of the combined equation tells you how many intersection points there are: D > 0 means two (the line is a **secant**), D = 0 means one (the line is **tangent**), and D < 0 means none.",
      formulas: [
        { label: "Set the equations equal", latex: tex`ax^2 + bx + c = mx + k \;\Rightarrow\; ax^2 + (b - m)x + (c - k) = 0` },
        { label: "Number of intersections", latex: tex`D = (b - m)^2 - 4a(c - k)` },
        { label: "Tangent condition", latex: tex`D = 0` },
      ],
      keyIdeas: [
        "Always substitute x back into the line (it's simpler) to find y.",
        "Two intersections: secant. One: tangent. None: the line misses.",
        "Break-even with a quadratic revenue gives two break-even points, with profit only between them.",
        "To find a value of k for a tangent, write D in terms of k and solve D = 0.",
      ],
    },
    civilian: {
      title: "The profit window for phone cases",
      scenario:
        "A small business sells custom phone cases. Revenue is ⟦R = -0.5x^2 + 40x⟧ and cost is ⟦C = 10x + 300⟧, where x is thousands of cases and both are in thousands of dollars. Break-even: ⟦-0.5x^2 + 40x = 10x + 300⟧, so ⟦x^2 - 60x + 600 = 0⟧ and ⟦x = 30 \\pm \\sqrt{300}⟧, giving x ≈ 12.7 or 47.3. The business profits only when it sells between about 12 700 and 47 300 cases. Too few won't cover costs; too many means prices have dropped too far.",
      figures: [
        { label: "Break-even 1", value: "≈ 12 700 cases" },
        { label: "Break-even 2", value: "≈ 47 300 cases" },
        { label: "Profit window", value: "between them" },
      ],
      takeaway: "Where a line and a parabola cross, something important changes: profit, collision or contact.",
    },
    careers: [
      { title: "Business Strategist", sector: "Business", description: "Finds where curved revenue and straight-line cost models intersect to define the production range that actually makes money." },
      { title: "Defence Systems Engineer", sector: "Aerospace & Defence", description: "Calculates where a straight-line interceptor path crosses a curved trajectory to time an interception." },
      { title: "Optical Engineer", sector: "Physics & Tech", description: "Finds where light rays (lines) meet curved mirrors and lenses (parabolas) to design headlights, telescopes and solar cookers." },
    ],
    mathInAction: {
      problem:
        "A parabola is given by ⟦y = x^2 - 4x + 7⟧ and a line by ⟦y = 2x + k⟧.\n(a) If k = −1, find the points of intersection.\n(b) Find the value of k for which the line is tangent to the parabola, and the point of tangency.\n(c) For what values of k does the line miss the parabola?",
      parts: ["Intersections when k = −1", "Tangent value of k", "When the line misses"],
      steps: [
        { text: "Set the equations equal with k = −1 and rearrange.", latex: tex`x^2 - 4x + 7 = 2x - 1 \Rightarrow x^2 - 6x + 8 = 0` },
        { text: "Factor and solve, then substitute into the line.", latex: tex`(x - 2)(x - 4) = 0 \Rightarrow (2, 3) \text{ and } (4, 7)` },
        { text: "(b) In general: ⟦x^2 - 6x + (7 - k) = 0⟧. Set the discriminant to zero.", latex: tex`D = 36 - 4(7 - k) = 8 + 4k = 0 \Rightarrow k = -2` },
        { text: "With D = 0, the single root is ⟦x = \\frac{6}{2} = 3⟧; substitute into the line.", latex: tex`y = 2(3) - 2 = 4 \quad \Rightarrow \quad (3, 4)` },
        { text: "(c) The line misses when D < 0.", latex: tex`8 + 4k < 0 \Rightarrow k < -2` },
      ],
      answer: "(a) **(2, 3) and (4, 7)**. (b) **k = −2**, tangent at **(3, 4)**. (c) The line misses when **k < −2**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Laser vs Shield",
      mission: "The blue parabola is a curved shield; the orange line is a laser beam y = mx + k. Adjust m and k to make the laser hit twice, graze once, or miss.",
      challenges: [
        "With m = 2, find the value of k where the two red points merge into one. Does it match the worked solution?",
        "Keep k = −1 and change the slope m. Can you make the laser miss the shield?",
        "Find a horizontal line (m = 0) that is tangent to the parabola. Which point does it touch?",
        "Explain how the value of D predicts what you see before you move the sliders.",
      ],
      expressions: [
        { id: "par", latex: "y=x^{2}-4x+7", color: "blue" },
        { id: "m", latex: "m=2", slider: { min: -6, max: 6, step: 0.5 } },
        { id: "k", latex: "k=-1", slider: { min: -8, max: 10, step: 0.5 } },
        { id: "line", latex: "y=mx+k", color: "orange" },
        { id: "D", latex: "D=\\left(-4-m\\right)^{2}-4\\left(7-k\\right)" },
        { id: "p1", latex: "\\left(\\frac{4+m+\\sqrt{D}}{2},m\\cdot\\frac{4+m+\\sqrt{D}}{2}+k\\right)", color: "red" },
        { id: "p2", latex: "\\left(\\frac{4+m-\\sqrt{D}}{2},m\\cdot\\frac{4+m-\\sqrt{D}}{2}+k\\right)", color: "red" },
      ],
      bounds: { left: -2, right: 8, bottom: -4, top: 14 },
    },
  },
]
