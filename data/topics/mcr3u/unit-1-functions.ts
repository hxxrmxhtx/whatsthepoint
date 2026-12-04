import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcr3uUnit1Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-relations-vs-functions",
    title: "Relations vs Functions & the Vertical Line Test",
    teaser: "Why does a vending machine that sometimes gives you the wrong snack break the most important rule in math?",
    level: "core",
    tags: ["relations", "functions", "vertical line test", "mapping diagram", "domain", "range", "ordered pairs"],
    covers: [0],
    whyLearn: [
      {
        q: "Why would a vending machine be called “broken” in math class?",
        a: "If pressing B4 sometimes gives chips and sometimes a candy bar, the machine isn't a function: one input has two outputs. Every app, calculator and spreadsheet formula is built to be a function, so the same input always gives the same answer.",
      },
      {
        q: "Why does your phone ask “which number?” when you call Mom?",
        a: "If one contact name maps to two phone numbers, “call Mom” is a relation, not a function. The phone can't pick an output, so it asks you. Databases are designed so each ID maps to exactly one record for the same reason.",
      },
      {
        q: "How can you spot a function from a graph in one second?",
        a: "Sweep a vertical line across it. If the line ever hits the graph twice, some x-value has two y-values, so it's not a function. A circle fails; a parabola opening up or down passes.",
      },
    ],
    coreMath: {
      summary:
        "A **relation** is any set of ordered pairs (x, y). A **function** is a special relation where every input x has **exactly one** output y. Different inputs may share an output (that's fine), but one input can never have two outputs. Test with a **mapping diagram** (no input has two arrows), a **table** (no repeated x with different y), or the **vertical line test** on a graph. The set of all inputs is the **domain** and the set of all outputs is the **range**.",
      formulas: [
        { label: "Function definition", latex: tex`\text{for each } x \in \text{domain, there is exactly one } y` },
        { label: "Not a function (example)", latex: tex`x^2 + y^2 = 25:\ x = 3 \Rightarrow y = \pm 4` },
        { label: "Function (example)", latex: tex`y = x^2 - 4:\ \text{each } x \text{ gives one } y` },
      ],
      keyIdeas: [
        "Many-to-one is allowed (two buttons can both give water). One-to-many is not.",
        "Vertical line test: a vertical line hits the graph at most once.",
        "Equations with ⟦y^2⟧ or ⟦\\pm⟧ often fail, because two y-values match one x.",
        "Real-world functions: time → temperature, distance → fare, student ID → name.",
      ],
    },
    civilian: {
      title: "The school's student database",
      scenario:
        "Your school stores records by student number. Student number → name is a function: 384 512 always gives the same student. But name → student number is not a function: there are three students named Alex Chen, so “Alex Chen” has three outputs. That's why the office asks for your student number, not your name, when you pick up your timetable. Similarly, a taxi fare of ⟦F(d) = 4.25 + 1.75d⟧ is a function: an 8 km trip always costs $18.25.",
      figures: [
        { label: "Student # → name", value: "function ✓" },
        { label: "Name → student #", value: "not a function ✗" },
        { label: "8 km taxi", value: "$18.25" },
      ],
      takeaway: "Systems work only when each input has one output. That's exactly what “function” means.",
    },
    careers: [
      { title: "Database Administrator", sector: "Tech", description: "Designs tables so each key (like a student or customer ID) maps to exactly one record, making lookups reliable." },
      { title: "Software Tester", sector: "Tech", description: "Checks that features behave as functions: the same input must always produce the same output, or there's a bug." },
      { title: "Data Analyst", sector: "Business", description: "Cleans spreadsheets where one ID accidentally has two values, a relation that must be fixed before any analysis." },
    ],
    mathInAction: {
      problem:
        "Determine whether each relation is a function. Explain your reasoning.\n(a) {(1, 4), (2, 5), (3, 4), (4, 7)}\n(b) {(2, 3), (2, −3), (5, 1)}\n(c) ⟦x^2 + y^2 = 25⟧\n(d) ⟦y = x^2 - 4⟧\n(e) A taxi fare ⟦F(d) = 4.25 + 1.75d⟧, where d is distance in km. Find F(8).",
      parts: ["Set of pairs (a)", "Set of pairs (b)", "Circle", "Parabola", "Taxi fare"],
      steps: [
        { text: "(a) The x-values 1, 2, 3, 4 are all different. y = 4 appears twice, but for different inputs, which is allowed. Function." },
        { text: "(b) x = 2 maps to both 3 and −3. One input, two outputs: not a function." },
        { text: "(c) Solve for y and test x = 3.", latex: tex`y = \pm\sqrt{25 - x^2},\quad x = 3 \Rightarrow y = 4 \text{ or } -4` },
        { text: "Two outputs for one input (the graph is a circle, which fails the vertical line test). Not a function." },
        { text: "(d) Every x gives exactly one value of ⟦x^2 - 4⟧ (a parabola passes the vertical line test). Function." },
        { text: "(e) Each distance gives one fare. Function.", latex: tex`F(8) = 4.25 + 1.75(8) = \$18.25` },
      ],
      answer: "(a) **Function**. (b) **Not a function**. (c) **Not a function**. (d) **Function**. (e) **Function**, and an 8 km ride costs **$18.25**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "function-machine",
      title: "Function Machine: Function or Not?",
      mission: "Test four vending machines. Press each button several times and watch the mapping diagram, then decide which machines are functions.",
      challenges: [
        "Classify all four machines correctly. Which one is a function even though two buttons give the same snack?",
        "How many presses of a button do you need before you can be confident the machine is a function? Can you ever be 100% sure?",
        "Draw the mapping diagram for Machine 3 by hand and point out where it breaks the rule.",
        "Invent your own machine that is a relation but not a function, and describe it to a partner.",
      ],
      config: { startTab: "vending" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-function-notation-domain-range",
    title: "Function Notation, Domain & Range",
    teaser: "What does f(3) = 62.5 tell you about your phone battery, and when does the model stop making sense?",
    level: "core",
    tags: ["function notation", "domain", "range", "interval notation", "set notation", "evaluating functions"],
    covers: [1],
    migratedFrom: "Domain, Range & Inverses",
    whyLearn: [
      {
        q: "What does B(3) = 62.5 mean?",
        a: "Function notation packs a whole sentence into a few symbols: “after 3 hours, the battery is at 62.5%”. Spreadsheets use the same idea: =B(3) is a formula evaluated at one input.",
      },
      {
        q: "Why does every app crash if you type a negative age?",
        a: "Because a negative age is outside the function's domain, the inputs that make sense. Good programmers state the domain and reject anything outside it before running the formula.",
      },
      {
        q: "Why can't a square root formula take every number?",
        a: "⟦\\sqrt{x - 3}⟧ has no real value when x < 3, so its domain is x ≥ 3. Finding the domain first stops you from plugging in impossible values.",
      },
    ],
    coreMath: {
      summary:
        "**Function notation** ⟦f(x)⟧ names the function and its input: ⟦f(3)⟧ means “substitute 3 for x”. You can substitute expressions too, like ⟦f(a + 1)⟧. The **domain** is every allowed input and the **range** is every resulting output. Restrictions come from math (no dividing by zero, no square roots of negatives) and from context (time can't be negative). Write them in **set notation** ⟦\\{x \\in \\mathbb{R} \\mid x \\ge 3\\}⟧ or **interval notation** ⟦[3, \\infty)⟧.",
      formulas: [
        { label: "Evaluating", latex: tex`f(x) = 2x^2 - 3x + 1 \Rightarrow f(-2) = 2(4) + 6 + 1 = 15` },
        { label: "Set notation", latex: tex`\{x \in \mathbb{R} \mid x \ge 3\}` },
        { label: "Interval notation", latex: tex`[3, \infty) \quad \text{square bracket: included; round: excluded}` },
        { label: "Domain restrictions", latex: tex`\sqrt{g(x)}:\ g(x) \ge 0 \qquad \frac{1}{g(x)}:\ g(x) \ne 0` },
      ],
      keyIdeas: [
        "⟦f(x)⟧ is the output, not f times x.",
        "Use brackets when substituting: ⟦f(-2)⟧ means ⟦2(-2)^2⟧, not ⟦-2^2⟧.",
        "Infinity always gets a round bracket: ⟦[3, \\infty)⟧.",
        "To find the range, think about the graph: what's the lowest and highest output?",
      ],
    },
    civilian: {
      title: "Reading your phone's battery model",
      scenario:
        "Your phone drains steadily while streaming: ⟦B(t) = 100 - 12.5t⟧, where t is hours and B is battery percentage. ⟦B(3) = 62.5⟧: after 3 hours, 62.5% is left. The battery dies when ⟦B(t) = 0⟧, at t = 8. So the realistic domain is ⟦\\{t \\in \\mathbb{R} \\mid 0 \\le t \\le 8\\}⟧ = [0, 8] and the range is [0, 100]. Plugging in t = 10 gives −25%, which is mathematically fine but physically impossible.",
      figures: [
        { label: "B(3)", value: "62.5%" },
        { label: "Domain", value: "[0, 8] hours" },
        { label: "Range", value: "[0, 100]%" },
      ],
      takeaway: "The equation works for any number; the domain tells you which numbers actually make sense.",
    },
    careers: [
      { title: "App Developer", sector: "Tech", description: "Validates inputs against a function's domain (no negative quantities, no dates in the future) before calculating anything." },
      { title: "Pharmacist", sector: "Health Care", description: "Works with dosage functions that are only valid for certain weight and age ranges, the domain of the formula." },
      { title: "Engineer", sector: "Engineering", description: "States the domain where a model is valid, such as temperatures a material can handle, so it isn't used outside safe limits." },
    ],
    mathInAction: {
      problem:
        "Let ⟦f(x) = 2x^2 - 3x + 1⟧.\n(a) Find ⟦f(-2)⟧.\n(b) Find and simplify ⟦f(a + 1)⟧.\n(c) Solve ⟦f(x) = 6⟧.\n(d) State the domain and range of ⟦g(x) = \\sqrt{x - 3} + 2⟧ in set and interval notation.",
      parts: ["Evaluate f(−2)", "Substitute an expression", "Solve f(x) = 6", "Domain and range of g"],
      steps: [
        { text: "(a) Substitute with brackets.", latex: tex`f(-2) = 2(-2)^2 - 3(-2) + 1 = 8 + 6 + 1 = 15` },
        { text: "(b) Replace every x with (a + 1) and expand.", latex: tex`2(a + 1)^2 - 3(a + 1) + 1 = 2a^2 + 4a + 2 - 3a - 3 + 1 = 2a^2 + a` },
        { text: "(c) Set equal to 6 and factor.", latex: tex`2x^2 - 3x - 5 = 0 \Rightarrow (2x - 5)(x + 1) = 0 \Rightarrow x = \tfrac{5}{2} \text{ or } x = -1` },
        { text: "(d) The square root needs ⟦x - 3 \\ge 0⟧. The smallest root value is 0, so the smallest output is 2.", latex: tex`D = \{x \in \mathbb{R} \mid x \ge 3\} = [3, \infty) \qquad R = \{y \in \mathbb{R} \mid y \ge 2\} = [2, \infty)` },
      ],
      answer: "(a) **15**. (b) **2a² + a**. (c) **x = 5/2 or x = −1**. (d) Domain **[3, ∞)**, range **[2, ∞)**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Domain & Range Window",
      mission: "The curve is drawn only between x = L and x = R. Move the endpoints and the peak; Desmos reports the lowest and highest outputs so you can write the range.",
      challenges: [
        "With the default settings, write the domain and range in interval notation.",
        "Move L and R so the peak is outside the domain. How does the range change?",
        "Make the range exactly [−3, 4] by moving only L and R.",
        "Explain why the domain and range here have square brackets, not round ones.",
      ],
      expressions: [
        { id: "h", latex: "h=1", slider: { min: -4, max: 6, step: 0.5 } },
        { id: "k", latex: "k=4", slider: { min: -4, max: 8, step: 0.5 } },
        { id: "L", latex: "L=-2", slider: { min: -6, max: 6, step: 0.5 } },
        { id: "R", latex: "R=4", slider: { min: -6, max: 8, step: 0.5 } },
        { id: "f", latex: "f\\left(x\\right)=-0.5\\left(x-h\\right)^{2}+k", hidden: true },
        { id: "g", latex: "y=f\\left(x\\right)\\left\\{L\\le x\\le R\\right\\}", color: "blue" },
        { id: "ends", latex: "\\left[\\left(L,f\\left(L\\right)\\right),\\left(R,f\\left(R\\right)\\right)\\right]", color: "blue" },
        { id: "Ys", latex: "Y_{s}=f\\left(\\left[L,L+0.01...R\\right]\\right)", hidden: true },
        { id: "lo", latex: "y_{low}=\\min\\left(Y_{s}\\right)" },
        { id: "hi", latex: "y_{high}=\\max\\left(Y_{s}\\right)" },
      ],
      bounds: { left: -7, right: 9, bottom: -10, top: 9 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-parent-functions",
    title: "The Parent Functions",
    teaser: "Why does driving 120 km/h instead of 100 only save you ten minutes on a 100 km trip?",
    level: "core",
    tags: ["parent functions", "linear", "quadratic", "square root", "reciprocal", "absolute value", "graph shapes"],
    covers: [2],
    whyLearn: [
      {
        q: "Why does speeding barely save time?",
        a: "Travel time is ⟦t = \\frac{100}{v}⟧, a reciprocal function. Going from 50 to 100 km/h saves an hour, but going from 100 to 120 km/h saves only 10 minutes. The reciprocal curve flattens out as speed grows.",
      },
      {
        q: "Why does doubling your speed quadruple your braking distance?",
        a: "Braking distance is roughly proportional to speed squared: a quadratic. At 50 km/h a car might need about 14 m to stop on dry pavement; at 100 km/h, about 56 m. That's ⟦2^2 = 4⟧ times as far.",
      },
      {
        q: "Why learn just five basic graphs?",
        a: "Almost every function in high school is one of these parents stretched, flipped or shifted. Recognize the parent and you know the shape before you plot a single point.",
      },
    ],
    coreMath: {
      summary:
        "Five **parent functions** are the building blocks of most models. **Linear** ⟦f(x) = x⟧: constant rate. **Quadratic** ⟦f(x) = x^2⟧: a U-shaped parabola. **Square root** ⟦f(x) = \\sqrt{x}⟧: starts at the origin and grows ever more slowly. **Reciprocal** ⟦f(x) = \\frac{1}{x}⟧: two branches with asymptotes on both axes. **Absolute value** ⟦f(x) = |x|⟧: a V. Learn each one's shape, key points, domain and range.",
      formulas: [
        { label: "Linear & quadratic", latex: tex`f(x) = x:\ D, R = \mathbb{R} \qquad f(x) = x^2:\ D = \mathbb{R},\ R = [0, \infty)` },
        { label: "Square root", latex: tex`f(x) = \sqrt{x}:\ D = [0, \infty),\ R = [0, \infty)` },
        { label: "Reciprocal", latex: tex`f(x) = \frac{1}{x}:\ D = \{x \ne 0\},\ R = \{y \ne 0\}` },
        { label: "Absolute value", latex: tex`f(x) = |x|:\ D = \mathbb{R},\ R = [0, \infty)` },
      ],
      keyIdeas: [
        "Key points to memorize: ⟦\\sqrt{x}⟧ passes through (0, 0), (1, 1), (4, 2), (9, 3).",
        "⟦\\frac{1}{x}⟧ passes through (1, 1) and (−1, −1) and never touches either axis.",
        "Quadratic and absolute value are symmetric about the y-axis; the others aren't.",
        "Use first differences to spot linear data; for ⟦x^2⟧, second differences are constant.",
      ],
    },
    civilian: {
      title: "The 100 km drive",
      scenario:
        "You're driving 100 km to a cottage. Time is ⟦t(v) = \\frac{100}{v}⟧, a reciprocal function of speed. At 50 km/h it takes 2 h; at 100 km/h, 1 h; at 120 km/h, ⟦100 \\div 120 \\approx 0.83⟧ h, which is 50 minutes. Going 20 km/h over the limit saves just 10 minutes and roughly increases your braking distance by ⟦(120/100)^2 = 1.44⟧ times. The reciprocal curve explains why speeding is a bad trade.",
      figures: [
        { label: "50 km/h", value: "2 h" },
        { label: "100 km/h", value: "1 h" },
        { label: "120 km/h", value: "50 min" },
      ],
      takeaway: "Knowing which parent function describes a situation tells you how it behaves before you calculate anything.",
    },
    careers: [
      { title: "Traffic Safety Analyst", sector: "Transportation", description: "Uses quadratic braking models and reciprocal travel-time models to set speed limits and explain them to the public." },
      { title: "Quality Engineer", sector: "Manufacturing", description: "Uses absolute value to measure how far parts are from their target size; |measured − target| must stay under the tolerance." },
      { title: "Physicist", sector: "Science", description: "Recognizes square-root and reciprocal relationships, such as wave speed in shallow water or light intensity, by their graph shapes." },
    ],
    mathInAction: {
      problem:
        "Identify the parent function that fits each table, then state its domain and range.\n(a) x: 0, 1, 4, 9 → y: 0, 1, 2, 3\n(b) x: −2, −1, 0, 1, 2 → y: 2, 1, 0, 1, 2\n(c) x: 1, 2, 4, 0.5 → y: 1, 0.5, 0.25, 2\n(d) x: −2, −1, 0, 1, 2 → y: 4, 1, 0, 1, 4",
      parts: ["Table (a)", "Table (b)", "Table (c)", "Table (d)"],
      steps: [
        { text: "(a) Each y is the square root of x: ⟦\\sqrt{9} = 3⟧.", latex: tex`f(x) = \sqrt{x},\quad D = [0, \infty),\ R = [0, \infty)` },
        { text: "(b) Outputs are the distance from 0, symmetric, in a V.", latex: tex`f(x) = |x|,\quad D = \mathbb{R},\ R = [0, \infty)` },
        { text: "(c) Each y is 1 divided by x: doubling x halves y.", latex: tex`f(x) = \frac{1}{x},\quad D = \{x \ne 0\},\ R = \{y \ne 0\}` },
        { text: "(d) Symmetric, but growing like squares (1, 4), not like distances. First differences −3, −1, 1, 3; second differences constant.", latex: tex`f(x) = x^2,\quad D = \mathbb{R},\ R = [0, \infty)` },
      ],
      answer: "(a) **√x**: D = [0, ∞), R = [0, ∞). (b) **|x|**: D = ℝ, R = [0, ∞). (c) **1/x**: D = {x ≠ 0}, R = {y ≠ 0}. (d) **x²**: D = ℝ, R = [0, ∞).",
    },
    tryItOut: {
      mode: "desmos",
      title: "Parent Function Line-Up",
      mission: "All five parent functions are here, each in its own colour. Turn them on one at a time (click the circles) and compare their shapes, key points and domains.",
      challenges: [
        "Which parents pass through both (0, 0) and (1, 1)? Which pass through (−1, 1)?",
        "Which three parents share the range [0, ∞)? Which two have a restricted domain?",
        "Find where √x and x² cross. Between those points, which is bigger?",
        "Which parent would you use to model a car's braking distance, and why?",
      ],
      expressions: [
        { id: "lin", latex: "y=x", color: "black" },
        { id: "quad", latex: "y=x^{2}", color: "blue" },
        { id: "sqrt", latex: "y=\\sqrt{x}", color: "green" },
        { id: "rec", latex: "y=\\frac{1}{x}", color: "red" },
        { id: "abs", latex: "y=\\left|x\\right|", color: "purple" },
        { id: "keys", latex: "\\left[(0,0),(1,1),(-1,1),(4,2)\\right]", color: "orange" },
      ],
      bounds: { left: -5, right: 5, bottom: -4, top: 5 },
      squareAxes: true,
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-transformations-of-functions",
    title: "Transformations: y = af(k(x − d)) + c",
    teaser: "Can four numbers turn one simple curve into any skateboard ramp, sound wave or logo you want?",
    level: "core",
    tags: ["transformations", "stretch", "compression", "reflection", "translation", "mapping rule", "af(k(x−d))+c"],
    covers: [3],
    whyLearn: [
      {
        q: "How do designers resize a logo without redrawing it?",
        a: "They apply transformations: stretch it, flip it, slide it. Graphing software does exactly what ⟦y = af(k(x - d)) + c⟧ does: four numbers control the size, direction and position of any shape.",
      },
      {
        q: "Why do I have to factor out k first?",
        a: "In ⟦f(2x - 6)⟧, the shift is not 6. Factor: ⟦f(2(x - 3))⟧, so the graph moves right 3. Skipping this step is the most common transformation mistake.",
      },
      {
        q: "How do sound engineers make a voice deeper?",
        a: "Compressing or stretching a sound wave horizontally changes its pitch; stretching it vertically changes the volume. Those are the k and a in the transformation equation.",
      },
    ],
    coreMath: {
      summary:
        "Every transformed function has the form ⟦y = af(k(x - d)) + c⟧. **a** stretches vertically by a factor of |a| (and reflects in the x-axis if a < 0). **k** stretches horizontally by a factor of ⟦\\frac{1}{|k|}⟧ (and reflects in the y-axis if k < 0). **d** shifts horizontally, and **c** shifts vertically. Apply stretches and reflections first, then translations. The **mapping rule** moves each point of the parent at once.",
      formulas: [
        { label: "General form", latex: tex`y = af\big(k(x - d)\big) + c` },
        { label: "Mapping rule", latex: tex`(x, y) \;\to\; \left(\frac{x}{k} + d,\ ay + c\right)` },
        { label: "Factor k first", latex: tex`f(2x - 6) = f\big(2(x - 3)\big) \Rightarrow d = 3` },
      ],
      keyIdeas: [
        "Horizontal changes act “opposite”: ⟦k = 2⟧ compresses by ⟦\\tfrac{1}{2}⟧, and ⟦x - 3⟧ moves right.",
        "Vertical changes act directly: ⟦a = 2⟧ doubles heights, ⟦+ c⟧ moves up.",
        "Transform key points of the parent with the mapping rule, then sketch through them.",
        "Domain and range change too: shifts move them, reflections can flip them.",
      ],
    },
    civilian: {
      title: "Designing a skate ramp",
      scenario:
        "A skate-park designer starts from the parent ⟦y = x^2⟧ and needs a ramp that starts 1 m from the wall, rises half as steeply, and sits on a 0.3 m platform. That's ⟦y = 0.5(x - 1)^2 + 0.3⟧, built for ⟦1 \\le x \\le 3⟧. At the far end the lip is ⟦0.5(3 - 1)^2 + 0.3 = 2.3⟧ m high. Changing just a, d or c lets the designer try dozens of ramps without starting over.",
      figures: [
        { label: "Ramp", value: "y = 0.5(x − 1)² + 0.3" },
        { label: "Start", value: "x = 1 m" },
        { label: "Lip height", value: "2.3 m" },
      ],
      takeaway: "One parent plus four numbers describes a whole family of designs.",
    },
    careers: [
      { title: "Graphic Designer", sector: "Design", description: "Scales, flips and repositions logos and icons with transformation tools that work just like a, k, d and c." },
      { title: "Audio Engineer", sector: "Music & Media", description: "Stretches and compresses sound waves to change pitch and tempo, and shifts them in time to sync tracks." },
      { title: "Animator", sector: "Film & Games", description: "Reuses one motion curve for many characters by transforming it: bigger jumps, faster runs, delayed starts." },
    ],
    mathInAction: {
      problem:
        "Let ⟦f(x) = \\sqrt{x}⟧ and ⟦g(x) = -2f(3x + 3) - 4⟧.\n(a) Rewrite g in the form ⟦af(k(x - d)) + c⟧ and describe the transformations.\n(b) Write the mapping rule and find the images of (4, 2) and (9, 3).\n(c) State the domain and range of g.",
      parts: ["Describe the transformations", "Mapping rule and images", "Domain and range"],
      steps: [
        { text: "Factor k out of the bracket.", latex: tex`g(x) = -2f\big(3(x + 1)\big) - 4 \Rightarrow a = -2,\ k = 3,\ d = -1,\ c = -4` },
        { text: "Vertical stretch by 2, reflection in the x-axis, horizontal compression by ⟦\\tfrac{1}{3}⟧, then 1 left and 4 down." },
        { text: "Mapping rule.", latex: tex`(x, y) \to \left(\frac{x}{3} - 1,\ -2y - 4\right)` },
        { text: "Apply it to the two key points.", latex: tex`(4, 2) \to \left(\tfrac{1}{3},\ -8\right) \qquad (9, 3) \to (2,\ -10)` },
        { text: "The parent's domain [0, ∞) starts at x = 0, which maps to ⟦0/3 - 1 = -1⟧. The reflection flips the range below c = −4.", latex: tex`D = [-1, \infty) \qquad R = (-\infty, -4]` },
      ],
      answer: "(a) **g(x) = −2f(3(x + 1)) − 4**: stretch by 2, reflect in the x-axis, compress by 1/3, left 1, down 4. (b) **(x, y) → (x/3 − 1, −2y − 4)**; images **(1/3, −8)** and **(2, −10)**. (c) Domain **[−1, ∞)**, range **(−∞, −4]**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Transformation Studio",
      mission: "The dotted curve is the parent f(x) = √x; the blue curve is af(k(x − d)) + c. Move the four sliders and watch the orange key points follow the mapping rule.",
      challenges: [
        "Build g(x) = −2f(3(x + 1)) − 4 from the worked solution. Do the orange points land on (1/3, −8) and (2, −10)?",
        "Make k negative. Which way does the curve now point, and why?",
        "Change the parent: edit f(x) to x² or |x|. Do the same sliders still work the same way?",
        "Find values of a, k, d and c so the curve starts at (2, 1) and passes through (4, 5).",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=\\sqrt{x}", color: "black", lineStyle: "DOTTED" },
        { id: "a", latex: "a=1", slider: { min: -4, max: 4, step: 0.5 } },
        { id: "k", latex: "k=1", slider: { min: -4, max: 4, step: 0.5 } },
        { id: "d", latex: "d=0", slider: { min: -6, max: 6, step: 0.5 } },
        { id: "c", latex: "c=0", slider: { min: -10, max: 6, step: 0.5 } },
        { id: "g", latex: "y=af\\left(k\\left(x-d\\right)\\right)+c", color: "blue" },
        { id: "P", latex: "\\left[\\left(\\frac{0}{k}+d,a\\cdot0+c\\right),\\left(\\frac{4}{k}+d,a\\cdot2+c\\right),\\left(\\frac{9}{k}+d,a\\cdot3+c\\right)\\right]", color: "orange" },
      ],
      bounds: { left: -6, right: 10, bottom: -12, top: 8 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-inverse-functions",
    title: "Inverse Functions",
    teaser: "How does a secret code work, and why do some codes become impossible to crack back?",
    level: "core",
    tags: ["inverse functions", "one-to-one", "horizontal line test", "reflection in y = x", "restricting the domain", "encryption"],
    covers: [4],
    migratedFrom: "Inverse Functions",
    whyLearn: [
      {
        q: "How do you convert 77°F back to Celsius?",
        a: "Use the inverse function. ⟦F = 1.8C + 32⟧ undoes to ⟦C = \\frac{F - 32}{1.8}⟧, so 77°F is ⟦(77 - 32) \\div 1.8 = 25⟧°C. Every conversion tool you use has an inverse built in.",
      },
      {
        q: "How do encryption and decryption fit together?",
        a: "Encryption is a function; decryption is its inverse. If the code is “multiply by 3, add 5”, decoding is “subtract 5, divide by 3”, undoing each step in reverse order.",
      },
      {
        q: "Why can't every function be undone?",
        a: "If two inputs give the same output, like ⟦(-2)^2 = 2^2 = 4⟧, the inverse wouldn't know which to return. Only one-to-one functions have inverses that are functions. Otherwise you restrict the domain first.",
      },
    ],
    coreMath: {
      summary:
        "The **inverse** ⟦f^{-1}⟧ reverses f: if ⟦f(a) = b⟧, then ⟦f^{-1}(b) = a⟧. To find it algebraically, swap x and y, then solve for y. The graph of ⟦f^{-1}⟧ is the reflection of f in the line ⟦y = x⟧, and the domain and range swap. The inverse is a function only if f is **one-to-one** (it passes the **horizontal line test**); otherwise, **restrict the domain** of f first.",
      formulas: [
        { label: "Finding an inverse", latex: tex`y = 3x + 5 \;\xrightarrow{\text{swap}}\; x = 3y + 5 \;\Rightarrow\; f^{-1}(x) = \frac{x - 5}{3}` },
        { label: "Undo each other", latex: tex`f\big(f^{-1}(x)\big) = x \qquad f^{-1}\big(f(x)\big) = x` },
        { label: "Points swap", latex: tex`(a, b) \text{ on } f \iff (b, a) \text{ on } f^{-1}` },
      ],
      keyIdeas: [
        "⟦f^{-1}(x)⟧ does not mean ⟦\\frac{1}{f(x)}⟧.",
        "Horizontal line test: if any horizontal line hits f twice, its inverse isn't a function.",
        "To make ⟦x^2⟧ invertible, restrict it to ⟦x \\ge 0⟧; then ⟦f^{-1}(x) = \\sqrt{x}⟧.",
        "Domain of f = range of ⟦f^{-1}⟧, and range of f = domain of ⟦f^{-1}⟧.",
      ],
    },
    civilian: {
      title: "Travel weather in Florida",
      scenario:
        "Your phone shows Florida weather in Fahrenheit. The conversion is ⟦F(C) = 1.8C + 32⟧. To read a Fahrenheit forecast, you need the inverse: swap and solve to get ⟦C(F) = \\frac{F - 32}{1.8}⟧. A forecast of 77°F is ⟦(77 - 32) \\div 1.8 = 25⟧°C, which is shorts weather. Check: ⟦1.8(25) + 32 = 77⟧ ✓. The two formulas undo each other perfectly because the conversion is one-to-one.",
      figures: [
        { label: "F(C)", value: "1.8C + 32" },
        { label: "Inverse", value: "(F − 32) ÷ 1.8" },
        { label: "77°F", value: "25°C" },
      ],
      takeaway: "Every reversible conversion is a function paired with its inverse.",
    },
    careers: [
      { title: "Cryptographer", sector: "Cybersecurity", description: "Designs encryption functions whose inverses are easy for the receiver but practically impossible for anyone without the key." },
      { title: "Sensor Engineer", sector: "Electronics", description: "Inverts a sensor's voltage-to-temperature function so the device can display the real temperature from the voltage it measures." },
      { title: "Financial Analyst", sector: "Finance", description: "Inverts growth formulas to answer “how long until?” or “what rate do I need?” instead of “how much will I have?”" },
    ],
    mathInAction: {
      problem:
        "(a) Find the inverse of ⟦f(x) = 3x + 5⟧ and verify that ⟦f(f^{-1}(11)) = 11⟧.\n(b) Let ⟦g(x) = (x - 2)^2 + 1⟧. Explain why its inverse is not a function.\n(c) Restrict the domain of g so that its inverse is a function, then find ⟦g^{-1}(x)⟧ and state its domain. Verify with the point (5, 10).",
      parts: ["Linear inverse", "Why g fails", "Restrict and invert g"],
      steps: [
        { text: "(a) Swap x and y, then solve.", latex: tex`x = 3y + 5 \Rightarrow y = \frac{x - 5}{3}` },
        { text: "Verify.", latex: tex`f^{-1}(11) = \frac{11 - 5}{3} = 2 \qquad f(2) = 3(2) + 5 = 11 \ \checkmark` },
        { text: "(b) g is a parabola with vertex (2, 1). For example, g(1) = g(3) = 2, so it fails the horizontal line test and isn't one-to-one." },
        { text: "(c) Keep only the right half: ⟦x \\ge 2⟧. Swap and solve, taking the positive root.", latex: tex`x = (y - 2)^2 + 1 \Rightarrow y = \sqrt{x - 1} + 2,\quad x \ge 1` },
        { text: "Verify with (5, 10): g(5) = 9 + 1 = 10, so ⟦g^{-1}(10)⟧ should be 5.", latex: tex`g^{-1}(10) = \sqrt{9} + 2 = 5 \ \checkmark` },
      ],
      answer: "(a) **f⁻¹(x) = (x − 5)/3**, and f(f⁻¹(11)) = 11 ✓. (b) It isn't one-to-one (g(1) = g(3)). (c) Restrict to **x ≥ 2**: **g⁻¹(x) = √(x − 1) + 2**, domain **x ≥ 1**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "function-machine",
      title: "Function Machine: Inverse Cipher",
      mission: "Encrypt a secret message with f(x) = ax + b, then decode it with the inverse. Switch to the broken cipher to see what happens when a function isn't one-to-one.",
      challenges: [
        "With a = 3 and b = 5, write the inverse function and decode the first three numbers by hand.",
        "Change a and b. Does the inverse always undo the code? Explain why.",
        "Turn on the broken cipher. Which pairs of letters get the same code number?",
        "How could you restrict the broken cipher's domain (the letters allowed) so it becomes decodable?",
      ],
      config: { startTab: "cipher" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-piecewise-functions",
    title: "Piecewise Functions & Combining Functions",
    teaser: "Why does your phone bill jump so fast once you pass your data limit?",
    level: "core",
    tags: ["piecewise functions", "tiered pricing", "step functions", "operations on functions", "sum of functions", "continuity"],
    covers: [5],
    migratedFrom: "Piecewise Functions",
    whyLearn: [
      {
        q: "Why does a data overage feel like a cliff?",
        a: "A plan might charge $40 for up to 10 GB, then $15 for each extra GB. That's a piecewise function: flat, then steep. Using 14 GB costs ⟦40 + 15(4) = \\$100⟧, two and a half times the base price.",
      },
      {
        q: "How do tax brackets work?",
        a: "Income tax is piecewise: each slice of income is taxed at its own rate. Earning more never lowers your take-home pay, because only the dollars above a threshold are taxed at the higher rate.",
      },
      {
        q: "How do you combine two cost formulas?",
        a: "Add the functions. An electricity bill is the energy charge ⟦C(x)⟧ plus a flat delivery fee: ⟦T(x) = C(x) + 25⟧. Operations on functions build complex models from simple pieces.",
      },
    ],
    coreMath: {
      summary:
        "A **piecewise function** uses different rules on different parts of its domain, written with a brace and a condition for each piece. To evaluate, first find which condition the input satisfies, then use that rule. Graph each piece only over its interval, with a closed dot where the endpoint is included and an open dot where it isn't. If the pieces meet with no jump, the function is **continuous**. Functions can also be combined: ⟦(f + g)(x) = f(x) + g(x)⟧, and similarly for −, × and ÷.",
      formulas: [
        { label: "Phone plan", latex: tex`C(g) = \begin{cases} 40, & 0 \le g \le 10 \\ 40 + 15(g - 10), & g > 10 \end{cases}` },
        { label: "Operations", latex: tex`(f + g)(x) = f(x) + g(x) \qquad (fg)(x) = f(x)\,g(x)` },
        { label: "Continuity check at x = a", latex: tex`\text{left piece at } a = \text{right piece at } a` },
      ],
      keyIdeas: [
        "Check the conditions carefully: ≤ vs < decides which piece owns the boundary point.",
        "Each x-value must belong to exactly one piece, or it isn't a function.",
        "In tiered pricing, write the higher tier as “base cost + rate × amount over the threshold”.",
        "The domain of f + g is where both f and g are defined.",
      ],
    },
    civilian: {
      title: "The data overage trap",
      scenario:
        "Your plan: $40/month for up to 10 GB, then $15 per GB over. That's ⟦C(g) = 40⟧ for ⟦0 \\le g \\le 10⟧ and ⟦C(g) = 40 + 15(g - 10)⟧ for ⟦g > 10⟧. Streaming a 4 GB season on vacation (14 GB total) costs ⟦40 + 15(4) = \\$100⟧. A plan at $65 for 20 GB would have been cheaper for any month over about 11.7 GB. Both pieces equal $40 at g = 10, so the graph is continuous, but its slope suddenly jumps from 0 to 15.",
      figures: [
        { label: "Up to 10 GB", value: "$40" },
        { label: "14 GB", value: "$100" },
        { label: "Slope after 10 GB", value: "$15/GB" },
      ],
      takeaway: "Piecewise models show exactly where the rules change, which is where the surprises in your bills come from.",
    },
    careers: [
      { title: "Tax Accountant", sector: "Finance", description: "Calculates income tax with piecewise bracket functions, applying each rate only to the slice of income in its bracket." },
      { title: "Utility Rate Analyst", sector: "Energy", description: "Designs tiered electricity and water prices as piecewise functions that encourage conservation." },
      { title: "Logistics Pricing Specialist", sector: "Shipping", description: "Builds shipping-cost functions with weight tiers and adds fuel surcharges as separate functions." },
    ],
    mathInAction: {
      problem:
        "A utility charges 10¢ per kWh for the first 600 kWh in a month and 12¢ per kWh for usage above that.\n(a) Write a piecewise function C(x) for the energy cost in dollars.\n(b) Find C(450) and C(900).\n(c) A bill's energy charge is $120. How many kWh were used?\n(d) A $25 delivery fee is added each month. Write the total bill T(x) as a combination of functions.",
      parts: ["Piecewise function", "Evaluate", "Solve for usage", "Combine functions"],
      steps: [
        { text: "First tier: 0.10x. Above 600 kWh: the first 600 cost $60, plus 0.12 per extra kWh.", latex: tex`C(x) = \begin{cases} 0.10x, & 0 \le x \le 600 \\ 60 + 0.12(x - 600), & x > 600 \end{cases}` },
        { text: "450 is in the first tier; 900 is in the second.", latex: tex`C(450) = 0.10(450) = \$45 \qquad C(900) = 60 + 0.12(300) = \$96` },
        { text: "$120 is more than $60, so the usage is in the second tier.", latex: tex`60 + 0.12(x - 600) = 120 \Rightarrow x - 600 = 500 \Rightarrow x = 1100 \text{ kWh}` },
        { text: "The total bill is the sum of the energy function and a constant function.", latex: tex`T(x) = C(x) + 25` },
      ],
      answer: "(a) **C(x) = 0.10x** for 0 ≤ x ≤ 600 and **C(x) = 60 + 0.12(x − 600)** for x > 600. (b) **C(450) = $45**, **C(900) = $96**. (c) **1100 kWh**. (d) **T(x) = C(x) + 25**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Data Plan Designer",
      mission: "The blue graph is a phone plan: base price B for up to G gigabytes, then R dollars per extra GB. The green line is a flat unlimited plan. Find when each plan is the better deal.",
      challenges: [
        "With the default plan, find the cost of 14 GB. Does it match Everyday Life?",
        "Find the usage where the blue and green plans cost the same.",
        "Change R to 10. How many GB can you now use before the unlimited plan is cheaper?",
        "Design a plan (B, G, R) that's cheaper than the unlimited plan for anyone using up to 15 GB.",
      ],
      expressions: [
        { id: "B", latex: "B=40", slider: { min: 20, max: 80, step: 5 } },
        { id: "G", latex: "G=10", slider: { min: 2, max: 30, step: 1 } },
        { id: "R", latex: "R=15", slider: { min: 2, max: 25, step: 1 } },
        { id: "plan", latex: "y=\\left\\{0\\le x\\le G:B,x>G:B+R\\left(x-G\\right)\\right\\}", color: "blue" },
        { id: "U", latex: "U=65", slider: { min: 30, max: 120, step: 5 } },
        { id: "unl", latex: "y=U\\left\\{x\\ge0\\right\\}", color: "green", lineStyle: "DASHED" },
        { id: "pt", latex: "\\left(G,B\\right)", color: "blue" },
      ],
      bounds: { left: -1, right: 25, bottom: -10, top: 160 },
    },
  },
]
