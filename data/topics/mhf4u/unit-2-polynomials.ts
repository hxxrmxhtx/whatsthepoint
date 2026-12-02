import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mhf4uUnit2Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-polynomial-end-behaviour-zeros",
    title: "Polynomial Graphs: End Behaviour, Zeros & Multiplicity",
    teaser: "How can you sketch a roller-coaster section from its equation without a calculator?",
    level: "core",
    tags: ["polynomial functions", "end behaviour", "zeros", "multiplicity", "degree", "turning points", "factored form"],
    covers: [0],
    whyLearn: [
      {
        q: "How do coaster designers make the track touch the ground without crossing it?",
        a: "A zero of multiplicity 2 makes the graph bounce off the x-axis. In a factored polynomial like ⟦(x - 25)^2⟧, the track dips to ground level at x = 25 and rises again.",
      },
      {
        q: "What decides where a polynomial graph heads at the far left and right?",
        a: "Only the degree and the sign of the leading coefficient. For large |x| the leading term ⟦ax^n⟧ outgrows everything else.",
      },
      {
        q: "How many bumps can a polynomial have?",
        a: "At most n − 1 turning points for degree n. A cubic has at most 2 turning points; a quartic at most 3.",
      },
    ],
    coreMath: {
      summary:
        "A **polynomial function** of degree n has the form ⟦f(x) = a_nx^n + \\dots + a_1x + a_0⟧. Its **end behaviour** depends on n and ⟦a_n⟧: even degree means both ends go the same way; odd degree means they go opposite ways; a positive leading coefficient means the right end rises. In **factored form** ⟦a(x - r_1)^{m_1}(x - r_2)^{m_2}\\cdots⟧, each **zero** ⟦r⟧ has **multiplicity** m: the graph **crosses** at m = 1, **bounces** (touches) at m = 2, and **flattens** while crossing at m = 3.",
      formulas: [
        { label: "Factored form", latex: tex`f(x) = a(x - r_1)^{m_1}(x - r_2)^{m_2}\cdots,\quad \text{degree} = m_1 + m_2 + \cdots` },
        { label: "End behaviour", latex: tex`\begin{array}{c|cc} & a > 0 & a < 0 \\ \hline n \text{ even} & \nwarrow\ \nearrow & \swarrow\ \searrow \\ n \text{ odd} & \swarrow\ \nearrow & \nwarrow\ \searrow \end{array}` },
        { label: "Turning points", latex: tex`\text{at most } n - 1` },
      ],
      keyIdeas: [
        "The y-intercept is f(0): multiply a by the constant parts of each factor.",
        "Odd multiplicity → sign changes at the zero; even multiplicity → no sign change.",
        "To find a, substitute one known point that isn't a zero.",
        "A degree-n polynomial has at most n real zeros.",
      ],
    },
    civilian: {
      title: "A roller-coaster section",
      scenario:
        "A designer models one 60 m section of track as ⟦h(x) = -0.0002x(x - 25)^2(x - 60)⟧ metres above the ground. The zeros are 0 (start at the loading station), 25 (multiplicity 2: the track skims ground level and rises again) and 60 (the end of the section). At x = 10 the track is ⟦0.0002(10)(225)(50) = 22.5⟧ m high; at x = 45 it's 54 m. The degree is 4 with a negative leading coefficient, so outside the section the curve would fall at both ends.",
      figures: [
        { label: "Zeros", value: "0, 25 (×2), 60" },
        { label: "Height at x = 10", value: "22.5 m" },
        { label: "Height at x = 45", value: "54 m" },
      ],
      takeaway: "Factored form tells you exactly where a polynomial meets the axis and how.",
    },
    careers: [
      { title: "Roller Coaster Engineer", sector: "Entertainment", description: "Builds track profiles from polynomial pieces, controlling where the track dips, levels and climbs." },
      { title: "Data Scientist", sector: "Tech", description: "Fits polynomial models to data and checks their end behaviour before trusting predictions outside the data." },
      { title: "Automotive Designer", sector: "Manufacturing", description: "Uses polynomial curves to shape smooth car body panels that meet at exactly the right points." },
    ],
    mathInAction: {
      problem:
        "For ⟦P(x) = -2(x + 1)^2(x - 3)(x + 4)⟧:\n(a) State the degree, leading coefficient and end behaviour.\n(b) State each zero, its multiplicity and the graph's behaviour there.\n(c) Find the y-intercept.\n(d) What is the maximum number of turning points?",
      parts: ["Degree and end behaviour", "Zeros", "y-intercept", "Turning points"],
      steps: [
        { text: "(a) Add the multiplicities: 2 + 1 + 1 = 4. Leading coefficient −2 (expand the x terms: ⟦-2x^4⟧). Even degree, negative a: falls left and falls right." },
        { text: "(b) x = −1 (multiplicity 2): bounces. x = 3 and x = −4 (multiplicity 1): crosses." },
        { text: "(c) Substitute x = 0.", latex: tex`P(0) = -2(1)^2(-3)(4) = 24` },
        { text: "(d) A degree-4 polynomial has at most 4 − 1 = 3 turning points." },
      ],
      answer: "(a) Degree **4**, leading coefficient **−2**, **falls on both ends**. (b) **−4** (cross), **−1** (×2, bounce), **3** (cross). (c) **24**. (d) At most **3**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "zero-builder",
      title: "Polynomial Zero Builder",
      mission: "Place zeros, choose their multiplicities and set the leading coefficient. Watch the graph cross, bounce or flatten, and check the end behaviour and sign chart.",
      challenges: [
        "Build the worked solution's polynomial: zeros −4, −1 (×2) and 3 with a = −2. Is the y-intercept 24?",
        "Make a degree-3 polynomial that rises on the right and bounces at x = 2.",
        "Switch one zero to ×3. Describe how the graph changes at that zero.",
        "Switch to Match the mystery graph and match three in a row.",
      ],
      config: { startTab: "build" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-polynomial-division",
    title: "Polynomial Division, Remainder & Factor Theorems",
    teaser: "If you know a box's volume and one dimension, how do you find the other two?",
    level: "core",
    tags: ["long division", "synthetic division", "remainder theorem", "factor theorem", "polynomials", "quotient"],
    covers: [1],
    migratedFrom: "Remainder & Factor Theorems",
    whyLearn: [
      {
        q: "How do you find the missing dimensions of a box?",
        a: "Volume = length × width × height. If the volume is a polynomial and one dimension is x + 1, dividing by x + 1 leaves the product of the other two, ready to factor.",
      },
      {
        q: "What's the shortcut for checking whether (x − 3) is a factor?",
        a: "The remainder theorem: dividing P(x) by (x − c) leaves remainder P(c). So just evaluate P(3). If it's 0, (x − 3) is a factor. No division needed.",
      },
      {
        q: "Does polynomial division show up outside math class?",
        a: "Yes. The error-checking codes (CRC) that protect Wi-Fi packets and downloads divide polynomials and check the remainder to catch corrupted data.",
      },
    ],
    coreMath: {
      summary:
        "Dividing a polynomial P(x) by a divisor gives a quotient Q(x) and remainder R: ⟦P(x) = D(x)Q(x) + R(x)⟧. Use **long division** for any divisor, or **synthetic division** for divisors (x − c). The **remainder theorem** says the remainder when P(x) is divided by (x − c) is P(c); more generally, dividing by (ax − b) leaves ⟦P\\left(\\frac{b}{a}\\right)⟧. The **factor theorem** follows: (x − c) is a factor if and only if P(c) = 0.",
      formulas: [
        { label: "Division statement", latex: tex`P(x) = (x - c)\,Q(x) + R` },
        { label: "Remainder theorem", latex: tex`R = P(c) \qquad \text{for } (ax - b):\ R = P\!\left(\tfrac{b}{a}\right)` },
        { label: "Factor theorem", latex: tex`(x - c) \text{ is a factor} \iff P(c) = 0` },
      ],
      keyIdeas: [
        "Include a 0 coefficient for any missing power before dividing.",
        "In synthetic division, use c (not −c) for a divisor x − c.",
        "The quotient's degree is one less than P's when dividing by a linear factor.",
        "Always check by multiplying: divisor × quotient + remainder = P(x).",
      ],
    },
    civilian: {
      title: "Finding a box's other dimensions",
      scenario:
        "A shipping box has volume ⟦V(x) = x^3 + 7x^2 + 14x + 8⟧ cm³, and its height is ⟦x + 1⟧. Synthetic division by (x + 1) uses c = −1: the bottom row is 1, 6, 8, 0. The remainder is 0, so the base area is ⟦x^2 + 6x + 8 = (x + 2)(x + 4)⟧. For x = 10 cm the box is 11 × 12 × 14 cm, and ⟦V(10) = 1848⟧ cm³ matches ⟦11 \\times 12 \\times 14 = 1848⟧ ✓.",
      figures: [
        { label: "Volume", value: "x³ + 7x² + 14x + 8" },
        { label: "Factors", value: "(x + 1)(x + 2)(x + 4)" },
        { label: "x = 10", value: "11 × 12 × 14 cm" },
      ],
      takeaway: "Division undoes multiplication, so it recovers missing factors.",
    },
    careers: [
      { title: "Network Engineer", sector: "Telecom", description: "Uses cyclic redundancy checks, built on polynomial division remainders, to detect corrupted data packets." },
      { title: "Packaging Engineer", sector: "Manufacturing", description: "Works backward from volume formulas to find box dimensions that meet capacity and shipping limits." },
      { title: "Control Systems Engineer", sector: "Robotics", description: "Divides and factors polynomial transfer functions to analyse and stabilise motors and drones." },
    ],
    mathInAction: {
      problem:
        "Let ⟦P(x) = 2x^3 - 3x^2 - 11x + 6⟧.\n(a) Divide P(x) by (x − 3) using synthetic division.\n(b) Without dividing, find the remainder when P(x) is divided by (x + 1).\n(c) Show that (2x − 1) is a factor, then factor P(x) fully.",
      parts: ["Synthetic division", "Remainder theorem", "Factor fully"],
      steps: [
        { text: "(a) Use c = 3 with coefficients 2, −3, −11, 6. Bring down 2; 2·3 = 6, −3 + 6 = 3; 3·3 = 9, −11 + 9 = −2; −2·3 = −6, 6 − 6 = 0.", latex: tex`P(x) = (x - 3)(2x^2 + 3x - 2) + 0` },
        { text: "(b) Remainder = P(−1).", latex: tex`P(-1) = -2 - 3 + 11 + 6 = 12` },
        { text: "(c) For (2x − 1), evaluate ⟦P\\left(\\tfrac{1}{2}\\right)⟧.", latex: tex`P\!\left(\tfrac{1}{2}\right) = \tfrac{1}{4} - \tfrac{3}{4} - \tfrac{11}{2} + 6 = 0` },
        { text: "Factor the quotient from (a).", latex: tex`2x^2 + 3x - 2 = (2x - 1)(x + 2) \Rightarrow P(x) = (x - 3)(2x - 1)(x + 2)` },
      ],
      answer: "(a) **Q(x) = 2x² + 3x − 2**, remainder **0**. (b) Remainder **12**. (c) **P(x) = (x − 3)(2x − 1)(x + 2)**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "division-machine",
      title: "Division Machine: Synthetic Division",
      mission: "Run synthetic division one step at a time. Then compare the remainder with P(c): the remainder theorem says they always match.",
      challenges: [
        "Divide 2x³ − 3x² − 11x + 6 by x − 3. Is the remainder 0?",
        "Try c = −1. Does the remainder equal P(−1) = 12?",
        "Find every integer c from −5 to 5 that gives remainder 0. What are the factors?",
        "Change the constant term so that (x − 1) becomes a factor.",
      ],
      config: { startTab: "divide", coeffs: [2, -3, -11, 6] },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-factoring-higher-degree",
    title: "Factoring Polynomials of Degree 3 & Higher",
    teaser: "How much metal is left when you hollow out a cube?",
    level: "core",
    tags: ["factoring", "rational root theorem", "sum and difference of cubes", "grouping", "quadratic form", "factor theorem"],
    covers: [2],
    whyLearn: [
      {
        q: "How do you factor a cubic with no obvious common factor?",
        a: "Guess smart. The rational root theorem lists the only possible rational zeros, the factor theorem tests them, and division finishes the job.",
      },
      {
        q: "Is there a pattern for ⟦x^3 - 27⟧?",
        a: "Yes: ⟦a^3 - b^3 = (a - b)(a^2 + ab + b^2)⟧. A 10 cm metal cube with a 3 cm cube hollowed out has ⟦10^3 - 3^3 = 973⟧ cm³ left, and the factors 7 × 139 come straight from the pattern.",
      },
      {
        q: "Why go to the trouble of factoring at all?",
        a: "Factored form reveals the zeros, which are the solutions to equations, the break-even points and the places where a graph meets the axis.",
      },
    ],
    coreMath: {
      summary:
        "Strategies for degree 3 and higher: **common factor** first; **grouping** (⟦x^3 + 2x^2 - 9x - 18 = x^2(x + 2) - 9(x + 2)⟧); **sum or difference of cubes**; **quadratic form** (⟦x^4 - 5x^2 + 4⟧ with ⟦u = x^2⟧); and the **rational root theorem** with the **factor theorem**: any rational zero p/q has p dividing the constant term and q dividing the leading coefficient. Test candidates, divide out each factor found, and factor what remains.",
      formulas: [
        { label: "Sum and difference of cubes", latex: tex`a^3 + b^3 = (a + b)(a^2 - ab + b^2) \qquad a^3 - b^3 = (a - b)(a^2 + ab + b^2)` },
        { label: "Rational root theorem", latex: tex`\text{zero } \tfrac{p}{q}:\quad p \mid a_0,\quad q \mid a_n` },
        { label: "Quadratic form", latex: tex`x^4 - 5x^2 + 4 = (x^2 - 1)(x^2 - 4) = (x - 1)(x + 1)(x - 2)(x + 2)` },
      ],
      keyIdeas: [
        "Always look for a common factor first.",
        "Test the easiest candidates (±1, ±2) first; use P(1) = sum of the coefficients.",
        "The quadratic factor in a sum or difference of cubes doesn't factor over the reals.",
        "Check by expanding or by evaluating at a convenient x-value.",
      ],
    },
    civilian: {
      title: "A hollow metal cube",
      scenario:
        "A machinist mills a cube of side x cm and cuts a 3 cm cube cavity inside it to reduce weight. The metal left is ⟦x^3 - 27⟧ cm³. Using the difference of cubes, ⟦x^3 - 27 = (x - 3)(x^2 + 3x + 9)⟧. For a 10 cm cube: ⟦(7)(100 + 30 + 9) = 7 \\times 139 = 973⟧ cm³, which matches ⟦1000 - 27⟧. At 7.9 g/cm³ for steel, that's about 7.7 kg instead of 7.9 kg.",
      figures: [
        { label: "Metal left", value: "x³ − 27 cm³" },
        { label: "Factored", value: "(x − 3)(x² + 3x + 9)" },
        { label: "x = 10", value: "973 cm³" },
      ],
      takeaway: "Factoring patterns turn awkward expressions into products you can evaluate and solve.",
    },
    careers: [
      { title: "Machinist", sector: "Skilled Trades", description: "Calculates the volume and mass of parts with cavities and holes to meet weight specifications." },
      { title: "Computer Algebra Developer", sector: "Software", description: "Programs the rational root theorem and factoring algorithms that power calculators and math software." },
      { title: "Materials Engineer", sector: "Engineering", description: "Solves polynomial equations that describe stress, heat flow and material properties." },
    ],
    mathInAction: {
      problem:
        "Factor fully.\n(a) ⟦x^4 - 5x^2 + 4⟧\n(b) ⟦2x^3 + x^2 - 13x + 6⟧\n(c) ⟦8x^3 - 125⟧\n(d) ⟦x^3 + 2x^2 - 9x - 18⟧",
      parts: ["Quadratic form", "Rational root theorem", "Difference of cubes", "Grouping"],
      steps: [
        { text: "(a) Let ⟦u = x^2⟧: ⟦u^2 - 5u + 4 = (u - 1)(u - 4)⟧.", latex: tex`(x^2 - 1)(x^2 - 4) = (x - 1)(x + 1)(x - 2)(x + 2)` },
        { text: "(b) Candidates: ±1, ±2, ±3, ±6, ±½, ±3⁄2. Test x = 2.", latex: tex`P(2) = 16 + 4 - 26 + 6 = 0 \Rightarrow (x - 2) \text{ is a factor}` },
        { text: "Divide and factor the quotient.", latex: tex`2x^3 + x^2 - 13x + 6 = (x - 2)(2x^2 + 5x - 3) = (x - 2)(2x - 1)(x + 3)` },
        { text: "(c) a = 2x, b = 5.", latex: tex`8x^3 - 125 = (2x - 5)(4x^2 + 10x + 25)` },
        { text: "(d) Group in pairs.", latex: tex`x^2(x + 2) - 9(x + 2) = (x + 2)(x - 3)(x + 3)` },
      ],
      answer: "(a) **(x − 1)(x + 1)(x − 2)(x + 2)**. (b) **(x − 2)(2x − 1)(x + 3)**. (c) **(2x − 5)(4x² + 10x + 25)**. (d) **(x + 2)(x − 3)(x + 3)**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "division-machine",
      title: "Division Machine: Factor Finder",
      mission: "The factor finder lists every rational-root candidate and tests each with the factor theorem. Green candidates are zeros; the machine divides them out and shows the factored form.",
      challenges: [
        "Factor 2x³ + x² − 13x + 6. Which candidates are zeros?",
        "Enter x³ − 27 (coefficients 1, 0, 0, −27). Why is only one candidate a zero?",
        "Make it degree 4 and enter x⁴ − 5x² + 4. Do you get all four factors?",
        "Find a cubic with leading coefficient 3 that has the zero 2/3.",
      ],
      config: { startTab: "factor", coeffs: [2, 1, -13, 6] },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-solving-polynomial-equations",
    title: "Solving Polynomial Equations",
    teaser: "What size squares should you cut from a sheet of cardboard to make a 1008 cm³ box?",
    level: "core",
    tags: ["polynomial equations", "factoring", "graphing", "intersections", "optimization", "box problem"],
    covers: [3],
    whyLearn: [
      {
        q: "Can there be more than one right answer to a design problem?",
        a: "Yes. A box made from a 20 × 30 cm sheet holds 1008 cm³ with 3 cm cut-outs and also with about 4.92 cm cut-outs. A cubic equation can have several valid solutions.",
      },
      {
        q: "What if the equation won't factor nicely?",
        a: "Graph both sides and find the intersections. Technology gives accurate decimal solutions when algebra doesn't.",
      },
      {
        q: "How do you know which solutions make sense?",
        a: "Check the context. A cut-out of 17.08 cm solves the equation but is impossible on a sheet that's only 20 cm wide.",
      },
    ],
    coreMath: {
      summary:
        "To solve a polynomial equation algebraically: move everything to one side so it equals 0, **factor** fully (common factors, patterns, factor theorem), then set each factor equal to 0. If factoring stalls at a quadratic, use the quadratic formula. **Graphically**, the solutions of ⟦P(x) = k⟧ are the x-coordinates where ⟦y = P(x)⟧ meets ⟦y = k⟧. In applications, reject solutions outside the allowed domain.",
      formulas: [
        { label: "Zero product property", latex: tex`(x - a)(x - b)(x - c) = 0 \Rightarrow x = a,\ b \text{ or } c` },
        { label: "Box volume", latex: tex`V(x) = x(30 - 2x)(20 - 2x),\quad 0 < x < 10` },
        { label: "Leftover quadratic", latex: tex`x^2 - 22x + 84 = 0 \Rightarrow x = 11 \pm \sqrt{37}` },
      ],
      keyIdeas: [
        "Never divide both sides by a variable expression: you'd lose solutions.",
        "A degree-n equation has at most n real solutions.",
        "State exact answers (radicals) before rounding.",
        "Graphing confirms how many real solutions to expect.",
      ],
    },
    civilian: {
      title: "Building an open-top box",
      scenario:
        "Cut equal squares of side x from the corners of a 20 cm × 30 cm sheet and fold up the sides: ⟦V = x(30 - 2x)(20 - 2x)⟧. For 1008 cm³: ⟦4x^3 - 100x^2 + 600x - 1008 = 0⟧, or ⟦x^3 - 25x^2 + 150x - 252 = 0⟧. Testing x = 3 gives 0, so ⟦(x - 3)(x^2 - 22x + 84) = 0⟧ and ⟦x = 3⟧ or ⟦x = 11 \\pm \\sqrt{37}⟧. Only 3 cm and about 4.92 cm fit (x must be less than 10). The largest possible box, with x ≈ 3.92 cm, holds about 1056 cm³.",
      figures: [
        { label: "Equation", value: "x(30 − 2x)(20 − 2x) = 1008" },
        { label: "Valid cuts", value: "3 cm or ≈ 4.92 cm" },
        { label: "Max volume", value: "≈ 1056 cm³" },
      ],
      takeaway: "Polynomial equations can have several real answers; context decides which to keep.",
    },
    careers: [
      { title: "Packaging Designer", sector: "Manufacturing", description: "Solves volume equations to choose cut and fold dimensions that hold a target amount with the least material." },
      { title: "Operations Research Analyst", sector: "Business", description: "Sets up and solves polynomial models to find production levels that meet targets." },
      { title: "Aerospace Engineer", sector: "Aerospace", description: "Solves high-degree polynomial equations for stability, trajectory and structural design." },
    ],
    mathInAction: {
      problem:
        "(a) Solve ⟦x^3 - 25x^2 + 150x - 252 = 0⟧ exactly.\n(b) Which solutions are valid for the box made from a 20 cm × 30 cm sheet?\n(c) Solve ⟦x^4 - 13x^2 + 36 = 0⟧.",
      parts: ["Solve the cubic", "Check the context", "Quartic in quadratic form"],
      steps: [
        { text: "(a) Test x = 3.", latex: tex`27 - 225 + 450 - 252 = 0 \Rightarrow (x - 3) \text{ is a factor}` },
        { text: "Divide and solve the quotient with the quadratic formula.", latex: tex`(x - 3)(x^2 - 22x + 84) = 0 \Rightarrow x = 3,\ x = \frac{22 \pm \sqrt{148}}{2} = 11 \pm \sqrt{37}` },
        { text: "(b) Need 0 < x < 10 (the sheet is 20 cm wide). ⟦11 - \\sqrt{37} \\approx 4.92⟧ works; ⟦11 + \\sqrt{37} \\approx 17.08⟧ doesn't." },
        { text: "(c) Let ⟦u = x^2⟧.", latex: tex`u^2 - 13u + 36 = 0 \Rightarrow (u - 4)(u - 9) = 0 \Rightarrow x^2 = 4 \text{ or } 9 \Rightarrow x = \pm 2,\ \pm 3` },
      ],
      answer: "(a) **x = 3, 11 ± √37**. (b) **3 cm** and **11 − √37 ≈ 4.92 cm**. (c) **x = ±2, ±3**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Cardboard Box Designer",
      mission: "The blue curve is the box volume V(x) for cut size x and the green line is your target volume. Move the target and read the intersections: those are the solutions.",
      challenges: [
        "With target 1008, read both valid solutions. Do they match the worked solution?",
        "Find the largest target volume that still has a solution. What cut size gives it?",
        "Set the target to 500. How many valid cut sizes are there?",
        "Change the sheet to 25 × 25 with sliders W and L. What's the new maximum volume?",
      ],
      expressions: [
        { id: "W", latex: "W=20", slider: { min: 10, max: 40, step: 1 } },
        { id: "L", latex: "L=30", slider: { min: 10, max: 40, step: 1 } },
        { id: "T", latex: "T=1008", slider: { min: 0, max: 2500, step: 4 } },
        { id: "V", latex: "V\\left(x\\right)=x\\left(L-2x\\right)\\left(W-2x\\right)", hidden: true },
        { id: "Vg", latex: "y=V\\left(x\\right)\\left\\{0\\le x\\le\\frac{\\min\\left(W,L\\right)}{2}\\right\\}", color: "blue" },
        { id: "Tg", latex: "y=T", color: "green", lineStyle: "DASHED" },
        { id: "s1", latex: "\\left(3,1008\\right)", color: "red", label: "x = 3", showLabel: true },
      ],
      bounds: { left: -1, right: 13, bottom: -200, top: 1600 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-polynomial-inequalities",
    title: "Polynomial Inequalities & Sign Charts",
    teaser: "For which sales volumes does a small business actually make a profit?",
    level: "core",
    tags: ["polynomial inequalities", "sign chart", "interval notation", "test points", "profit", "zeros"],
    covers: [4],
    whyLearn: [
      {
        q: "When is a product line profitable?",
        a: "When the profit polynomial is positive. Solving ⟦P(x) > 0⟧ gives the whole range of sales that make money, not just the break-even points.",
      },
      {
        q: "Why not just solve P(x) = 0?",
        a: "The zeros only mark where the sign might change. You need the intervals between them to know where P is above or below zero.",
      },
      {
        q: "What's a sign chart?",
        a: "A table that tracks the sign of each factor on each interval. Multiply the signs and you know the sign of P without graphing.",
      },
    ],
    coreMath: {
      summary:
        "To solve a **polynomial inequality** such as ⟦P(x) > 0⟧: move everything to one side, **factor** fully, find the zeros, and mark them on a number line to split it into intervals. Use a **sign chart** (or test points) to find the sign of P on each interval. Choose the intervals that satisfy the inequality, including the zeros if the inequality is ⟦\\ge⟧ or ⟦\\le⟧. Graphically, the solution is where the curve is above (or below) the x-axis.",
      formulas: [
        { label: "Example", latex: tex`x^3 - 4x^2 - x + 4 > 0 \iff (x - 4)(x - 1)(x + 1) > 0` },
        { label: "Sign chart", latex: tex`\begin{array}{c|cccc} & (-\infty, -1) & (-1, 1) & (1, 4) & (4, \infty) \\ \hline P(x) & - & + & - & + \end{array}` },
        { label: "Solution", latex: tex`x \in (-1, 1) \cup (4, \infty)` },
      ],
      keyIdeas: [
        "Signs alternate at zeros of odd multiplicity and stay the same at even multiplicity.",
        "Use round brackets for > and <, square brackets for ≥ and ≤.",
        "Never multiply or divide by an expression whose sign you don't know.",
        "Check with one test point from each interval.",
      ],
    },
    civilian: {
      title: "Finding the profitable range",
      scenario:
        "A small company estimates its weekly profit, in thousands of dollars, from selling x hundred units as ⟦P(x) = -0.5x^3 + 6x^2 - 10x⟧. Factoring, ⟦P(x) = -0.5x(x - 2)(x - 10)⟧. The zeros are 0, 2 and 10. Testing x = 6 gives ⟦P(6) = 48⟧, positive. So the company profits when 200 < sales < 1000 units: too few sales can't cover costs, and pushing past 1000 requires so much overtime and shipping that profit vanishes.",
      figures: [
        { label: "Zeros", value: "0, 2, 10 (hundreds)" },
        { label: "P(6)", value: "$48 000 profit" },
        { label: "Profitable", value: "2 < x < 10" },
      ],
      takeaway: "Inequalities answer “for which values?”, not just “at which values?”.",
    },
    careers: [
      { title: "Small Business Owner", sector: "Business", description: "Uses profit models to find the range of sales and prices that keep the business in the black." },
      { title: "Pharmacologist", sector: "Health Science", description: "Solves inequalities to find dose ranges where a drug is effective but below toxic levels." },
      { title: "Environmental Engineer", sector: "Environment", description: "Finds the ranges of time or flow where pollutant levels stay within legal limits." },
    ],
    mathInAction: {
      problem:
        "(a) Solve ⟦x^3 - 4x^2 - x + 4 > 0⟧.\n(b) Solve ⟦-0.5x^3 + 6x^2 - 10x \\ge 0⟧ for ⟦x \\ge 0⟧.\n(c) Solve ⟦(x - 2)^2(x + 3) \\le 0⟧.",
      parts: ["Cubic inequality", "Profit inequality", "Repeated zero"],
      steps: [
        { text: "(a) Factor by grouping.", latex: tex`x^2(x - 4) - (x - 4) = (x - 4)(x - 1)(x + 1)` },
        { text: "Sign chart: − on (−∞, −1), + on (−1, 1), − on (1, 4), + on (4, ∞).", latex: tex`x \in (-1, 1) \cup (4, \infty)` },
        { text: "(b) Factor: ⟦-0.5x(x - 2)(x - 10) \\ge 0⟧. Test x = 1: negative. x = 6: positive. x = 11: negative.", latex: tex`x \in \{0\} \cup [2, 10]` },
        { text: "(c) ⟦(x - 2)^2 \\ge 0⟧ always, so the sign comes from (x + 3). It's ≤ 0 when x ≤ −3, plus the zero x = 2.", latex: tex`x \in (-\infty, -3] \cup \{2\}` },
      ],
      answer: "(a) **(−1, 1) ∪ (4, ∞)**. (b) **x = 0 or 2 ≤ x ≤ 10**. (c) **(−∞, −3] ∪ {2}**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Profit Zone Shader",
      mission: "The blue curve is the profit P(x). The green region shades where P(x) ≥ 0. Adjust the costs and watch the profitable range change.",
      challenges: [
        "Read the profitable range from the green shading. Does it match 2 ≤ x ≤ 10?",
        "Increase the fixed-cost coefficient c. What happens to the break-even points?",
        "Find c so that the company only just breaks even at one sales level.",
        "Add the purple line y = 20. For which x is profit at least $20 000?",
      ],
      expressions: [
        { id: "c", latex: "c=10", slider: { min: 0, max: 20, step: 0.5 } },
        { id: "P", latex: "P\\left(x\\right)=-0.5x^{3}+6x^{2}-cx", color: "blue" },
        { id: "shade", latex: "0\\le y\\le P\\left(x\\right)\\left\\{x\\ge0\\right\\}", color: "green" },
        { id: "goal", latex: "y=20", color: "purple", lineStyle: "DASHED", hidden: true },
      ],
      bounds: { left: -1, right: 13, bottom: -40, top: 80 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-polynomial-families-modelling",
    title: "Families of Polynomials & Modelling",
    teaser: "If a company broke even in months 0, 4 and 10, can you predict month 6?",
    level: "core",
    tags: ["families of functions", "polynomial modelling", "zeros", "leading coefficient", "finding a", "prediction"],
    covers: [5],
    whyLearn: [
      {
        q: "What do polynomials with the same zeros have in common?",
        a: "They form a family ⟦y = k(x - r_1)(x - r_2)\\cdots⟧. Every member crosses the x-axis at the same places; only the vertical stretch k differs.",
      },
      {
        q: "How do you pick the right family member?",
        a: "Use one more point. If profit was $48k in month 2, substitute it to solve for k. That single point pins down the whole model.",
      },
      {
        q: "Can a model be trusted far into the future?",
        a: "Be careful. Polynomial end behaviour shoots to ±∞, which rarely happens in real life. Use models mainly within the range of your data.",
      },
    ],
    coreMath: {
      summary:
        "A **family of polynomial functions** shares the same zeros: ⟦f(x) = k(x - r_1)(x - r_2)\\cdots(x - r_n)⟧, where k is any non-zero real number. Changing k stretches the graph vertically (and reflects it if k < 0) but keeps the x-intercepts. To find a specific member, substitute a known point that isn't a zero and solve for k. Families can also share a y-intercept or other features; the strategy is the same.",
      formulas: [
        { label: "Family with zeros", latex: tex`f(x) = k(x - r_1)(x - r_2)\cdots(x - r_n),\quad k \ne 0` },
        { label: "Find k from a point", latex: tex`P(2) = 48:\ k(2)(2 - 4)(2 - 10) = 32k = 48 \Rightarrow k = 1.5` },
        { label: "Model", latex: tex`P(t) = 1.5t(t - 4)(t - 10)` },
      ],
      keyIdeas: [
        "All family members have the same zeros and the same multiplicities.",
        "k determines the y-intercept and the end behaviour's direction.",
        "Repeated zeros must be written with their exponent in the family equation.",
        "Check the model against another known value if you have one.",
      ],
    },
    civilian: {
      title: "Modelling a start-up's profit",
      scenario:
        "A start-up broke even (profit $0) at launch (month 0), again in month 4 after its first expansion, and in month 10. In month 2 it made $48 000. The family is ⟦P(t) = kt(t - 4)(t - 10)⟧ (in thousands). Substitute (2, 48): ⟦32k = 48⟧, so k = 1.5. The model predicts ⟦P(6) = 1.5(6)(2)(-4) = -72⟧: a $72 000 loss in month 6, between the second and third break-even points. Investors would want to plan for that dip.",
      figures: [
        { label: "Break-even months", value: "0, 4, 10" },
        { label: "Model", value: "P = 1.5t(t − 4)(t − 10)" },
        { label: "Month 6", value: "−$72 000" },
      ],
      takeaway: "Zeros give the family; one extra point picks the member.",
    },
    careers: [
      { title: "Business Analyst", sector: "Business", description: "Builds simple models from known break-even points and data to forecast profit and loss." },
      { title: "Biostatistician", sector: "Health Research", description: "Fits polynomial curves to growth data and tests how well each model predicts new results." },
      { title: "Civil Engineer", sector: "Infrastructure", description: "Chooses polynomial curves through fixed anchor points to design road and ramp profiles." },
    ],
    mathInAction: {
      problem:
        "(a) Write the family of cubic functions with zeros −1, 2 and 5.\n(b) Find the member whose y-intercept is 20.\n(c) Find the member that passes through (3, 24).\n(d) Find the quartic with a double zero at 1, zeros at −2 and 4, passing through (0, 16).",
      parts: ["Family", "Given y-intercept", "Given a point", "Quartic with a double zero"],
      steps: [
        { text: "(a)", latex: tex`f(x) = k(x + 1)(x - 2)(x - 5),\quad k \ne 0` },
        { text: "(b) f(0) = k(1)(−2)(−5) = 10k = 20.", latex: tex`k = 2 \Rightarrow f(x) = 2(x + 1)(x - 2)(x - 5)` },
        { text: "(c) f(3) = k(4)(1)(−2) = −8k = 24.", latex: tex`k = -3 \Rightarrow f(x) = -3(x + 1)(x - 2)(x - 5)` },
        { text: "(d) ⟦g(x) = k(x - 1)^2(x + 2)(x - 4)⟧; g(0) = k(1)(2)(−4) = −8k = 16.", latex: tex`k = -2 \Rightarrow g(x) = -2(x - 1)^2(x + 2)(x - 4)` },
      ],
      answer: "(a) **f(x) = k(x + 1)(x − 2)(x − 5)**. (b) **k = 2**. (c) **k = −3**. (d) **g(x) = −2(x − 1)²(x + 2)(x − 4)**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "zero-builder",
      title: "Polynomial Zero Builder: Mystery Match",
      mission: "Each mystery graph is one member of a family. Read its zeros and multiplicities, then use the y-intercept to find the exact leading coefficient.",
      challenges: [
        "Match the first mystery graph. What was its leading coefficient?",
        "Before checking, predict a from the y-intercept using a × (product of the factor constants).",
        "Find two different family members of the mystery graph by changing only a.",
        "Match three mystery graphs in a row.",
      ],
      config: { startTab: "mystery", a: 1 },
    },
  },
]
