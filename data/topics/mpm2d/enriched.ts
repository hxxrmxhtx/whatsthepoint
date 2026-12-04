import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mpm2dEnrichedTopics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-circle-theorems",
    title: "Circle Theorems & Angle Chasing",
    teaser: "Why does a soccer goal look exactly the same width from every point on a certain curve?",
    level: "enriched",
    tags: ["circle theorems", "inscribed angle", "central angle", "cyclic quadrilateral", "tangent", "angle chasing", "proof", "Euclid contest"],
    covers: [0],
    migratedFrom: "Circle Geometry Theorems",
    whyLearn: [
      {
        q: "Why do some seats in a stadium see the field at the same angle?",
        a: "Every point on an arc through both goalposts sees the goal at the same angle: the inscribed angle theorem. Stadium and theatre designers use it to give whole sections the same view.",
      },
      {
        q: "How do carpenters find the centre of a round table with just a square?",
        a: "An angle in a semicircle is always 90°. Put the square's corner on the edge: where its two sides cross the edge are the ends of a diameter. Do it twice and the two diameters cross at the centre.",
      },
      {
        q: "Why do contest problems love circles?",
        a: "Circle theorems turn one known angle into many others. Euclid and Galois contest problems often hinge on spotting a cyclic quadrilateral or a tangent-radius right angle.",
      },
    ],
    coreMath: {
      summary:
        "A **central angle** has its vertex at the centre; an **inscribed angle** has its vertex on the circle. Key theorems: the inscribed angle is **half** the central angle subtending the same arc; inscribed angles subtending the same arc are **equal**; an angle inscribed in a **semicircle** is 90°; opposite angles of a **cyclic quadrilateral** add to 180°; a **tangent** is perpendicular to the radius at the point of contact; and the angle between a tangent and a chord equals the inscribed angle on the opposite side of the chord. **Angle chasing** strings these together.",
      formulas: [
        { label: "Inscribed angle theorem", latex: tex`\angle ACB = \tfrac{1}{2}\angle AOB` },
        { label: "Cyclic quadrilateral", latex: tex`\angle A + \angle C = 180^\circ,\quad \angle B + \angle D = 180^\circ` },
        { label: "Tangent and radius", latex: tex`OT \perp \text{tangent at } T` },
        { label: "Angle in a semicircle", latex: tex`AB \text{ a diameter} \Rightarrow \angle ACB = 90^\circ` },
      ],
      keyIdeas: [
        "Mark every radius you see: they're equal, which makes isosceles triangles.",
        "Look for the arc an angle “stands on”; every angle standing on the same arc is equal.",
        "If a quadrilateral's opposite angles add to 180°, it can be inscribed in a circle.",
        "Draw the radius to a tangent point: it gives you a right angle for free.",
      ],
    },
    civilian: {
      title: "Finding the centre of a round table",
      scenario:
        "You need to drill a hole in the exact centre of a round tabletop. Place the corner of a carpenter's square on the edge. Its legs cross the edge 72 cm and 96 cm from the corner. Because the angle at the corner is 90°, those two crossing points are the ends of a diameter: ⟦\\sqrt{72^2 + 96^2} = 120⟧ cm. Mark that diameter, rotate the square, and mark a second one. They cross at the centre, 60 cm from the edge.",
      figures: [
        { label: "Legs meet edge at", value: "72 cm & 96 cm" },
        { label: "Diameter", value: "120 cm" },
        { label: "Radius", value: "60 cm" },
      ],
      takeaway: "The angle-in-a-semicircle theorem turns a carpenter's square into a centre finder.",
    },
    careers: [
      { title: "Stadium / Theatre Designer", sector: "Architecture", description: "Arranges seats along arcs so whole sections see the stage or goal at the same viewing angle." },
      { title: "Machinist", sector: "Manufacturing", description: "Uses chord, tangent and inscribed-angle relationships to locate bolt circles and centres on round parts." },
      { title: "Astronomer", sector: "Science", description: "Uses angles subtended by arcs and tangent lines to calculate sizes and distances of planets and moons." },
    ],
    mathInAction: {
      problem:
        "Points A, B, C and D lie on a circle with centre O. C and D are on opposite sides of chord AB, with C on the major arc. ∠AOB = 140°.\n(a) Find ∠ACB.\n(b) Find ∠ADB.\n(c) A tangent is drawn at A. Find the angle between the tangent and chord AB, on the side of D.",
      parts: ["Inscribed angle ∠ACB", "Opposite angle ∠ADB", "Tangent–chord angle"],
      steps: [
        { text: "∠ACB is inscribed and stands on the same arc AB as the central angle.", latex: tex`\angle ACB = \tfrac{1}{2}(140^\circ) = 70^\circ` },
        { text: "ACBD is a cyclic quadrilateral, so opposite angles C and D are supplementary.", latex: tex`\angle ADB = 180^\circ - 70^\circ = 110^\circ` },
        { text: "△OAB is isosceles (OA = OB are radii), so its base angles are equal.", latex: tex`\angle OAB = \frac{180^\circ - 140^\circ}{2} = 20^\circ` },
        { text: "The radius OA is perpendicular to the tangent at A.", latex: tex`\text{angle between tangent and } AB = 90^\circ - 20^\circ = 70^\circ` },
        { text: "Check: this equals the inscribed angle ∠ACB on the opposite side of the chord, as the tangent–chord theorem says. ✓" },
      ],
      answer: "(a) **70°**. (b) **110°**. (c) **70°**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Inscribed Angle Explorer",
      mission: "Point P moves around the circle as you change t. Watch the inscribed angle at P compared with the fixed central angle at O.",
      challenges: [
        "Move P around the top part of the circle. Does the angle at P change? Compare it with the central angle.",
        "Move P onto the bottom arc (between A and B). What's the angle now, and how does it relate to the first one?",
        "Explain why the two values in challenge 2 add to 180° using a cyclic quadrilateral.",
        "Move A and B so that AB is a diameter (try B = (5, 0) and A = (−5, 0) by editing their coordinates). What's the angle at P?",
      ],
      expressions: [
        { id: "circ", latex: "x^{2}+y^{2}=25", color: "black" },
        { id: "A", latex: "A=\\left(-4,-3\\right)", color: "blue", label: "A", showLabel: true },
        { id: "B", latex: "B=\\left(4,-3\\right)", color: "blue", label: "B", showLabel: true },
        { id: "O", latex: "O=\\left(0,0\\right)", color: "purple", label: "O", showLabel: true },
        { id: "t", latex: "t=1.6", slider: { min: 0, max: 6.28, step: 0.01 } },
        { id: "P", latex: "P=\\left(5\\cos t,5\\sin t\\right)", color: "red", label: "P", showLabel: true },
        { id: "tri", latex: "\\operatorname{polygon}\\left(A,P,B\\right)", color: "red" },
        { id: "ctr", latex: "\\operatorname{polygon}\\left(A,O,B\\right)", color: "purple" },
        { id: "angP", latex: "\\theta_{P}=\\frac{180}{\\pi}\\arccos\\left(\\frac{\\left(A.x-P.x\\right)\\left(B.x-P.x\\right)+\\left(A.y-P.y\\right)\\left(B.y-P.y\\right)}{\\operatorname{distance}\\left(A,P\\right)\\operatorname{distance}\\left(B,P\\right)}\\right)" },
        { id: "angO", latex: "\\theta_{O}=\\frac{180}{\\pi}\\arccos\\left(\\frac{A.x\\cdot B.x+A.y\\cdot B.y}{\\operatorname{distance}\\left(A,O\\right)\\operatorname{distance}\\left(B,O\\right)}\\right)" },
      ],
      bounds: { left: -7, right: 7, bottom: -7, top: 7 },
      squareAxes: true,
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-quadratic-inequalities",
    title: "Quadratic Inequalities",
    teaser: "What's the full range of ticket prices that still brings in at least $12 000?",
    level: "enriched",
    tags: ["quadratic inequalities", "sign chart", "intervals", "linear-quadratic systems", "revenue", "stopping distance"],
    covers: [2],
    whyLearn: [
      {
        q: "Is there one right price, or a range of good ones?",
        a: "Usually a range. For ⟦R = (20 + x)(600 - 20x)⟧, revenue stays at or above $12 000 for every price from $20 to $30. A quadratic inequality finds the whole window, not just the best point.",
      },
      {
        q: "How fast can you drive and still stop within 50 m?",
        a: "If stopping distance is modelled by ⟦d = 0.01v^2 + 0.2v⟧ (v in km/h), solving ⟦0.01v^2 + 0.2v \\le 50⟧ gives v ≤ about 61 km/h. Above that, you can't stop in time.",
      },
      {
        q: "Why does the answer to a quadratic inequality come in pieces?",
        a: "A parabola is above the x-axis on one side, below in the middle (or the other way round). The zeros split the number line into intervals, and the sign stays the same within each one.",
      },
    ],
    coreMath: {
      summary:
        "To solve a **quadratic inequality** like ⟦ax^2 + bx + c < 0⟧: (1) move everything to one side; (2) find the zeros by factoring or the formula; (3) the zeros split the number line into intervals; (4) test one value in each interval (or picture the parabola) to see where the expression is positive or negative; (5) write the solution as an interval, using closed endpoints for ≤ or ≥. If the parabola opens up, it's negative between the zeros and positive outside them.",
      formulas: [
        { label: "Opening up, two zeros r < s", latex: tex`a(x - r)(x - s) < 0 \iff r < x < s` },
        { label: "Outside the zeros", latex: tex`a(x - r)(x - s) > 0 \iff x < r \text{ or } x > s \quad (a > 0)` },
        { label: "Example", latex: tex`x^2 - x - 12 < 0 \Rightarrow (x - 4)(x + 3) < 0 \Rightarrow -3 < x < 4` },
      ],
      keyIdeas: [
        "Never divide an inequality by an expression that might be negative.",
        "Multiplying or dividing by a negative number flips the inequality sign.",
        "A sign chart for each factor shows exactly where the product is positive or negative.",
        "In context, intersect your answer with the realistic domain (prices and speeds can't be negative).",
      ],
    },
    civilian: {
      title: "The price window for a concert",
      scenario:
        "The venue's revenue is ⟦R = (20 + x)(600 - 20x)⟧ for x one-dollar increases. When is ⟦R \\ge 12\\,000⟧? Expand: ⟦12\\,000 + 200x - 20x^2 \\ge 12\\,000⟧, so ⟦200x - 20x^2 \\ge 0⟧, or ⟦20x(10 - x) \\ge 0⟧. The zeros are 0 and 10, and the parabola opens down, so it's non-negative between them: ⟦0 \\le x \\le 10⟧. Any price from $20 to $30 keeps revenue at or above $12 000; $25 is the best.",
      figures: [
        { label: "Inequality", value: "20x(10 − x) ≥ 0" },
        { label: "Solution", value: "0 ≤ x ≤ 10" },
        { label: "Price window", value: "$20 to $30" },
      ],
      takeaway: "Inequalities answer “which values are good enough?”, which is often more useful than a single best value.",
    },
    careers: [
      { title: "Traffic Engineer", sector: "Transportation", description: "Solves quadratic stopping-distance inequalities to set speed limits that let drivers stop within the visible distance." },
      { title: "Product Manager", sector: "Business", description: "Finds the range of prices and production levels where a product stays profitable, not just the single best point." },
      { title: "Safety Engineer", sector: "Engineering", description: "Determines the range of loads or speeds for which stress stays below a safe limit in a quadratic model." },
    ],
    mathInAction: {
      problem:
        "(a) Solve ⟦x^2 - x - 12 < 0⟧.\n(b) Solve ⟦2x^2 + 5x - 3 \\ge 0⟧.\n(c) A car's stopping distance in metres is modelled by ⟦d = 0.01v^2 + 0.2v⟧, where v is the speed in km/h. For what speeds is the stopping distance at most 50 m?",
      parts: ["Strict inequality", "Inequality with ≥", "Stopping distance"],
      steps: [
        { text: "(a) Factor: ⟦(x - 4)(x + 3) < 0⟧. Zeros at −3 and 4. The parabola opens up, so it's negative between the zeros.", latex: tex`-3 < x < 4` },
        { text: "(b) Factor: ⟦(2x - 1)(x + 3) \\ge 0⟧. Zeros at −3 and ⟦\\tfrac{1}{2}⟧. Opening up, so it's non-negative outside the zeros, including them.", latex: tex`x \le -3 \quad \text{or} \quad x \ge \tfrac{1}{2}` },
        { text: "(c) Set up and multiply by 100 to clear decimals.", latex: tex`0.01v^2 + 0.2v - 50 \le 0 \Rightarrow v^2 + 20v - 5000 \le 0` },
        { text: "The quadratic formula gives the positive zero.", latex: tex`v = \frac{-20 + \sqrt{400 + 20\,000}}{2} \approx 61.4` },
        { text: "Opening up, so it's ≤ 0 between the zeros. Speeds can't be negative.", latex: tex`0 \le v \le 61.4 \text{ km/h}` },
      ],
      answer: "(a) **−3 < x < 4**. (b) **x ≤ −3 or x ≥ ½**. (c) Speeds up to about **61 km/h**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Inequality Interval Shader",
      mission: "The shaded band shows every x where x² − x − 12 is less than c. Move c and watch the solution interval grow, shrink or vanish.",
      challenges: [
        "With c = 0, read the shaded interval. Does it match the worked solution for (a)?",
        "Find the value of c where the shaded band just disappears. What point on the parabola is that?",
        "Change the inequality sign in Desmos to “>”. Describe the new shaded region in words.",
        "For c = 8, use the graph to estimate the interval, then check it with the quadratic formula.",
      ],
      expressions: [
        { id: "c", latex: "c=0", slider: { min: -14, max: 14, step: 0.5 } },
        { id: "par", latex: "y=x^{2}-x-12", color: "blue" },
        { id: "lev", latex: "y=c", color: "orange", lineStyle: "DASHED" },
        { id: "shade", latex: "x^{2}-x-12<c", color: "green" },
      ],
      bounds: { left: -8, right: 9, bottom: -15, top: 15 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-vieta-complex-preview",
    title: "Vieta's Formulas & a Preview of i",
    teaser: "Can you know what two hidden roots add and multiply to without ever finding them?",
    level: "enriched",
    tags: ["Vieta's formulas", "sum of roots", "product of roots", "complex numbers", "imaginary unit", "i", "contest math"],
    covers: [3],
    whyLearn: [
      {
        q: "A room has a 34 m perimeter and a 60 m² floor. What are its dimensions?",
        a: "The length and width add to 17 and multiply to 60, so they're the roots of ⟦t^2 - 17t + 60 = 0⟧: 5 m and 12 m. Vieta's formulas turn “sum and product” puzzles straight into quadratics.",
      },
      {
        q: "What happens when a quadratic has no real roots?",
        a: "Mathematicians invented ⟦i⟧, where ⟦i^2 = -1⟧. Then ⟦x^2 + 4 = 0⟧ has roots ⟦\\pm 2i⟧. Electrical engineers use these complex numbers every day for alternating current.",
      },
      {
        q: "Why do contest writers love Vieta?",
        a: "Questions like “find the sum of the squares of the roots” can be answered without solving: ⟦r^2 + s^2 = (r + s)^2 - 2rs⟧. Vieta turns ugly roots into clean numbers.",
      },
    ],
    coreMath: {
      summary:
        "For ⟦ax^2 + bx + c = 0⟧ with roots r and s, **Vieta's formulas** say the sum of the roots is ⟦-\\frac{b}{a}⟧ and the product is ⟦\\frac{c}{a}⟧. This works even when the roots are irrational or not real. Conversely, a quadratic with roots r and s is ⟦x^2 - (r + s)x + rs = 0⟧. When the discriminant is negative, the roots involve the **imaginary unit** ⟦i = \\sqrt{-1}⟧: they come as a pair ⟦p \\pm qi⟧, and their sum and product are still real.",
      formulas: [
        { label: "Sum and product of roots", latex: tex`r + s = -\frac{b}{a} \qquad rs = \frac{c}{a}` },
        { label: "Quadratic from its roots", latex: tex`x^2 - (r + s)x + rs = 0` },
        { label: "Imaginary unit", latex: tex`i^2 = -1 \qquad \sqrt{-k} = i\sqrt{k}\ (k > 0)` },
        { label: "Useful identity", latex: tex`r^2 + s^2 = (r + s)^2 - 2rs` },
      ],
      keyIdeas: [
        "Check Vieta answers by solving the quadratic when it factors.",
        "Irrational roots come in conjugate pairs ⟦p \\pm \\sqrt{q}⟧, and their sum and product are rational.",
        "Complex roots come in pairs ⟦p \\pm qi⟧ too.",
        "Multiplying by ⟦i⟧ rotates a number 90° on the complex plane: ⟦i \\cdot i⟧ is a 180° turn, which is why ⟦i^2 = -1⟧.",
      ],
    },
    civilian: {
      title: "Carpet and baseboards",
      scenario:
        "You're renovating a rectangular room. You bought 34 m of baseboard to go around the edge and 60 m² of carpet for the floor. Length + width = 17 and length × width = 60, so they're the roots of ⟦t^2 - 17t + 60 = 0⟧. Factoring: ⟦(t - 5)(t - 12) = 0⟧, so the room is 5 m by 12 m. If instead the carpet were 80 m², ⟦t^2 - 17t + 80 = 0⟧ has ⟦D = 289 - 320 < 0⟧: no real room has that perimeter and area.",
      figures: [
        { label: "Sum (half perimeter)", value: "17 m" },
        { label: "Product (area)", value: "60 m²" },
        { label: "Room", value: "5 m × 12 m" },
      ],
      takeaway: "Sum and product are enough to rebuild the quadratic, and the discriminant tells you if a real answer exists.",
    },
    careers: [
      { title: "Electrical Engineer", sector: "Engineering", description: "Uses complex numbers (written with j instead of i) to analyse alternating-current circuits, where voltage and current are out of step." },
      { title: "Control Systems Engineer", sector: "Robotics & Aerospace", description: "Studies the roots of characteristic equations, including complex ones, to decide whether a drone or robot arm will stay stable or wobble." },
      { title: "Competitive Math Coach", sector: "Education", description: "Teaches Vieta's formulas and complex numbers as shortcuts for Euclid, Galois and olympiad problems." },
    ],
    mathInAction: {
      problem:
        "(a) Without solving, find the sum and product of the roots of ⟦2x^2 - 7x + 3 = 0⟧. Then verify by solving.\n(b) Find a quadratic equation with integer coefficients whose roots are ⟦2 + \\sqrt{3}⟧ and ⟦2 - \\sqrt{3}⟧.\n(c) Solve ⟦x^2 + 4 = 0⟧ and check that Vieta's formulas still work.",
      parts: ["Sum and product, then verify", "Build a quadratic from roots", "Complex roots"],
      steps: [
        { text: "(a) a = 2, b = −7, c = 3.", latex: tex`r + s = -\frac{-7}{2} = \frac{7}{2} \qquad rs = \frac{3}{2}` },
        { text: "Verify: ⟦2x^2 - 7x + 3 = (2x - 1)(x - 3)⟧, so the roots are ⟦\\tfrac{1}{2}⟧ and 3.", latex: tex`\tfrac{1}{2} + 3 = \tfrac{7}{2} \ \checkmark \qquad \tfrac{1}{2} \times 3 = \tfrac{3}{2} \ \checkmark` },
        { text: "(b) Sum and product of the conjugate pair.", latex: tex`(2 + \sqrt{3}) + (2 - \sqrt{3}) = 4 \qquad (2 + \sqrt{3})(2 - \sqrt{3}) = 4 - 3 = 1` },
        { text: "Use ⟦x^2 - (\\text{sum})x + \\text{product} = 0⟧.", latex: tex`x^2 - 4x + 1 = 0` },
        { text: "(c) ⟦x^2 = -4⟧, so ⟦x = \\pm\\sqrt{-4} = \\pm 2i⟧. Check: ⟦(2i)^2 = 4i^2 = -4⟧ ✓.", latex: tex`2i + (-2i) = 0 = -\tfrac{0}{1} \qquad (2i)(-2i) = -4i^2 = 4 = \tfrac{4}{1}` },
      ],
      answer: "(a) Sum **7/2**, product **3/2** (roots ½ and 3). (b) **x² − 4x + 1 = 0**. (c) **x = ±2i**; sum 0 and product 4 match Vieta.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Vieta's Root Spy",
      mission: "Move the two roots R and s. Desmos shows their sum S and product P, and the dashed parabola x² − Sx + P lands exactly on top of (x − R)(x − s).",
      challenges: [
        "Set R = 5 and s = 12. Read S and P. Do they match the room in Everyday Life?",
        "Find two roots with sum 4 and product 1. Are they whole numbers? Compare with the worked solution.",
        "Make R = −s. What happens to S, and what does the parabola look like?",
        "Raise the parabola with k until it no longer touches the x-axis. What does that tell you about its roots?",
      ],
      expressions: [
        { id: "R", latex: "R=5", slider: { min: -6, max: 14, step: 0.25 } },
        { id: "s", latex: "s=12", slider: { min: -6, max: 14, step: 0.25 } },
        { id: "S", latex: "S=R+s" },
        { id: "P", latex: "P=rs" },
        { id: "f", latex: "y=\\left(x-R\\right)\\left(x-s\\right)", color: "blue" },
        { id: "g", latex: "y=x^{2}-Sx+P", color: "orange", lineStyle: "DASHED" },
        { id: "k", latex: "k=0", slider: { min: 0, max: 60, step: 1 } },
        { id: "h", latex: "y=\\left(x-R\\right)\\left(x-s\\right)+k", color: "purple", lineStyle: "DOTTED" },
        { id: "roots", latex: "\\left[\\left(R,0\\right),\\left(s,0\\right)\\right]", color: "red" },
      ],
      bounds: { left: -8, right: 16, bottom: -60, top: 40 },
    },
  },
]
