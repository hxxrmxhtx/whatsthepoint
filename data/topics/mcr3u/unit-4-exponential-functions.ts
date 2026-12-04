import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcr3uUnit4Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-exponent-laws-review",
    title: "Exponent Laws & Rational Exponents in Context",
    teaser: "How many 4 MB photos fit on a 256 GB phone, and why is the answer a power of 2?",
    level: "core",
    tags: ["exponent laws", "rational exponents", "powers of 2", "data storage", "simplifying", "common bases"],
    covers: [0],
    whyLearn: [
      {
        q: "Why do phone storage sizes go 64, 128, 256, 512 GB?",
        a: "Computers count in powers of 2. 256 GB is about ⟦2^{38}⟧ bytes and a 4 MB photo is about ⟦2^{22}⟧ bytes, so you can store ⟦2^{38} \\div 2^{22} = 2^{16} = 65\\,536⟧ photos. Exponent laws do the division instantly.",
      },
      {
        q: "What does ⟦2^{1/3}⟧ mean for bacteria?",
        a: "If a colony doubles every hour, it multiplies by ⟦2^{1/3} \\approx 1.26⟧ every 20 minutes. Three of those steps multiply to 2. Rational exponents describe growth between whole time steps.",
      },
      {
        q: "Why rewrite everything with the same base?",
        a: "⟦4^3⟧ and ⟦8^2⟧ look unrelated, but they're ⟦2^6⟧ and ⟦2^6⟧, so they're equal. Matching bases is the key move for simplifying and for solving exponential equations.",
      },
    ],
    coreMath: {
      summary:
        "The **exponent laws** let you multiply, divide and raise powers without calculating: add exponents when multiplying the same base, subtract when dividing, multiply when raising a power to a power. They hold for negative and **rational exponents** too: ⟦a^{m/n} = (\\sqrt[n]{a})^m⟧. A powerful strategy is to rewrite numbers as powers of a **common base** (like 4 = 2², 8 = 2³, 27 = 3³), then simplify the exponents.",
      formulas: [
        { label: "Laws", latex: tex`a^m a^n = a^{m+n} \qquad \frac{a^m}{a^n} = a^{m-n} \qquad (a^m)^n = a^{mn} \qquad (ab)^n = a^nb^n` },
        { label: "Rational and negative", latex: tex`a^{m/n} = \left(\sqrt[n]{a}\right)^m \qquad a^{-n} = \frac{1}{a^n}` },
        { label: "Common bases", latex: tex`\frac{2^5 \cdot 4^3}{8^2} = \frac{2^5 \cdot 2^6}{2^6} = 2^5 = 32` },
      ],
      keyIdeas: [
        "Laws only combine powers with the same base: ⟦2^3 \\cdot 3^2⟧ can't be combined.",
        "⟦(a + b)^2 \\ne a^2 + b^2⟧: exponent laws don't apply to sums.",
        "Rewrite roots as fractional exponents to use the laws.",
        "Give final answers with positive exponents.",
      ],
    },
    civilian: {
      title: "Filling up your phone",
      scenario:
        "A 256 GB phone holds about ⟦256 \\times 2^{30} = 2^8 \\times 2^{30} = 2^{38}⟧ bytes. A 4 MB photo is ⟦4 \\times 2^{20} = 2^{22}⟧ bytes. The number of photos is ⟦\\frac{2^{38}}{2^{22}} = 2^{16} = 65\\,536⟧, ignoring the space the system and apps take up. Doubling to 512 GB adds one to the exponent: ⟦2^{17} = 131\\,072⟧ photos.",
      figures: [
        { label: "256 GB", value: "2³⁸ bytes" },
        { label: "4 MB photo", value: "2²² bytes" },
        { label: "Photos", value: "2¹⁶ = 65 536" },
      ],
      takeaway: "With a common base, a hard division becomes a simple subtraction of exponents.",
    },
    careers: [
      { title: "Computer Engineer", sector: "Tech", description: "Works in powers of 2 every day to size memory, storage and network buffers." },
      { title: "Microbiologist", sector: "Science", description: "Uses exponent laws and fractional exponents to predict bacterial populations between doubling times." },
      { title: "Astronomer", sector: "Science", description: "Multiplies and divides huge distances and masses written in scientific notation using exponent laws." },
    ],
    mathInAction: {
      problem:
        "Simplify, writing answers with positive exponents.\n(a) ⟦\\dfrac{2^5 \\cdot 4^3}{8^2}⟧\n(b) ⟦\\dfrac{27^{1/3} \\cdot 9^{3/2}}{3^{-2}}⟧ (as a power of 3 and as a number)\n(c) ⟦\\left(x^{2/3}y^{-1/2}\\right)^6⟧",
      parts: ["Common base 2", "Common base 3", "Variables"],
      steps: [
        { text: "(a) Rewrite with base 2.", latex: tex`\frac{2^5 \cdot (2^2)^3}{(2^3)^2} = \frac{2^5 \cdot 2^6}{2^6} = 2^5 = 32` },
        { text: "(b) Rewrite with base 3.", latex: tex`\frac{(3^3)^{1/3} \cdot (3^2)^{3/2}}{3^{-2}} = \frac{3^1 \cdot 3^3}{3^{-2}}` },
        { text: "Subtract exponents.", latex: tex`3^{1 + 3 - (-2)} = 3^6 = 729` },
        { text: "(c) Multiply each exponent by 6.", latex: tex`x^{4}y^{-3} = \frac{x^4}{y^3}` },
      ],
      answer: "(a) **32**. (b) **3⁶ = 729**. (c) **x⁴/y³**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "decay-lab",
      title: "Exponential Lab: Doubling Bacteria",
      mission: "A colony doubles every hour. Slide the time in 5-minute steps and see the growth factor written as a rational exponent of 2.",
      challenges: [
        "At 20 minutes the factor is 2^(1/3). Show that three 20-minute steps make one doubling.",
        "Find the time when the factor is 2^(3/2). How many bacteria are there then?",
        "Use exponent laws to show that the factor after 40 minutes squared equals the factor after 80 minutes.",
        "Predict the population after 4 hours using only powers of 2, then check.",
      ],
      config: { startTab: "doubling" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-graphing-exponential-functions",
    title: "Graphing Exponential Growth & Decay",
    teaser: "Why do viral videos explode while your phone's resale value melts away?",
    level: "core",
    tags: ["exponential functions", "growth", "decay", "asymptote", "y = ab^x", "growth factor", "graphs"],
    covers: [1],
    migratedFrom: "Exponential Growth",
    whyLearn: [
      {
        q: "Why do viral trends seem to come out of nowhere?",
        a: "Exponential growth looks flat at first, then shoots up. 500 followers growing 8% a week becomes 1079 after 10 weeks, but about 27 000 after a year. The same percentage, applied again and again, explodes.",
      },
      {
        q: "Why does exponential decay never quite reach zero?",
        a: "Each step keeps a fraction of what's left. Half of a half of a half… gets tiny but never vanishes. The graph approaches the x-axis as a horizontal asymptote.",
      },
      {
        q: "How can you tell growth from decay at a glance?",
        a: "Look at the base b in ⟦y = ab^x⟧. If b > 1 it grows; if 0 < b < 1 it decays. A 5% growth rate means b = 1.05; a 5% decay rate means b = 0.95.",
      },
    ],
    coreMath: {
      summary:
        "An **exponential function** has the form ⟦y = ab^x⟧ with ⟦b > 0, b \\ne 1⟧. **a** is the initial value (the y-intercept) and **b** is the **growth factor**: each step of 1 in x multiplies y by b. If ⟦b > 1⟧, it's **growth**; if ⟦0 < b < 1⟧, it's **decay**. For a percentage rate r, ⟦b = 1 + r⟧ for growth and ⟦b = 1 - r⟧ for decay. The graph has a **horizontal asymptote** at y = 0, domain ⟦\\mathbb{R}⟧ and, for a > 0, range ⟦y > 0⟧.",
      formulas: [
        { label: "Exponential function", latex: tex`y = ab^x` },
        { label: "Growth and decay rates", latex: tex`b = 1 + r \ (\text{growth}) \qquad b = 1 - r \ (\text{decay})` },
        { label: "Key properties (a > 0)", latex: tex`y\text{-int } a,\quad \text{asymptote } y = 0,\quad D = \mathbb{R},\ R = (0, \infty)` },
      ],
      keyIdeas: [
        "Equal steps in x give equal ratios (not equal differences) in y.",
        "The graph never touches its asymptote.",
        "⟦y = a(\\tfrac{1}{2})^x⟧ is the reflection of ⟦y = a(2)^x⟧ in the y-axis.",
        "Exponential growth eventually beats any polynomial, no matter how slow it starts.",
      ],
    },
    civilian: {
      title: "Growing a channel",
      scenario:
        "A new channel has 500 followers and grows 8% per week: ⟦F(t) = 500(1.08)^t⟧. After 10 weeks, ⟦500(1.08)^{10} \\approx 1079⟧ followers. After 52 weeks, about 27 000. Meanwhile a $1200 phone losing 30% of its value a year follows ⟦V(t) = 1200(0.7)^t⟧: $588 after 2 years. Both graphs come from the same form ⟦ab^x⟧; only the base decides which way they go.",
      figures: [
        { label: "Followers", value: "500(1.08)ᵗ" },
        { label: "After 10 weeks", value: "≈ 1079" },
        { label: "Phone value", value: "1200(0.7)ᵗ" },
      ],
      takeaway: "Same equation, different base: b > 1 explodes, b < 1 fades toward zero.",
    },
    careers: [
      { title: "Social Media Strategist", sector: "Marketing", description: "Models follower growth rates as exponentials to set realistic goals and spot when a campaign takes off." },
      { title: "Epidemiologist", sector: "Public Health", description: "Tracks whether infections are in exponential growth or decay to decide when public health measures are needed." },
      { title: "Investment Analyst", sector: "Finance", description: "Compares assets that grow or lose value at percentage rates using exponential models." },
    ],
    mathInAction: {
      problem:
        "Compare ⟦f(x) = 3(2)^x⟧ and ⟦g(x) = 3\\left(\\tfrac{1}{2}\\right)^x⟧.\n(a) State the y-intercept, asymptote, domain and range of each.\n(b) Which is increasing and which is decreasing?\n(c) Find f(4) and g(4).\n(d) How are the two graphs related?",
      parts: ["Key features", "Increasing or decreasing", "Evaluate at 4", "Relationship"],
      steps: [
        { text: "(a) Both have a = 3, so the y-intercept is 3. Both have asymptote y = 0, domain ⟦\\mathbb{R}⟧ and range ⟦y > 0⟧." },
        { text: "(b) f has b = 2 > 1, so it's increasing (growth). g has ⟦b = \\tfrac{1}{2} < 1⟧, so it's decreasing (decay)." },
        { text: "(c) Evaluate.", latex: tex`f(4) = 3(2)^4 = 48 \qquad g(4) = 3\left(\tfrac{1}{2}\right)^4 = \tfrac{3}{16}` },
        { text: "(d) ⟦\\left(\\tfrac{1}{2}\\right)^x = 2^{-x}⟧, so ⟦g(x) = f(-x)⟧: g is the reflection of f in the y-axis.", latex: tex`g(x) = 3(2)^{-x} = f(-x)` },
      ],
      answer: "(a) Both: y-intercept **3**, asymptote **y = 0**, domain **ℝ**, range **y > 0**. (b) **f increases**, **g decreases**. (c) **f(4) = 48**, **g(4) = 3/16**. (d) They're **reflections in the y-axis**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Growth vs Decay Sliders",
      mission: "The blue curve is y = a · bˣ. Slide b across 1 and watch growth turn into decay. Compare with the dashed reflection.",
      challenges: [
        "Set b = 1.08 and a = 500. Find y at x = 10. Does it match the follower example?",
        "Set b = 1. What happens to the graph, and why isn't b = 1 allowed?",
        "Find b so that the curve halves every 1 unit. Then every 3 units.",
        "Turn on the reflection. Write its equation two different ways.",
      ],
      expressions: [
        { id: "a", latex: "a=3", slider: { min: 0.5, max: 600, step: 0.5 } },
        { id: "b", latex: "b=2", slider: { min: 0.1, max: 3, step: 0.01 } },
        { id: "f", latex: "y=a\\cdot b^{x}", color: "blue" },
        { id: "r", latex: "y=a\\cdot b^{-x}", color: "orange", lineStyle: "DASHED", hidden: true },
        { id: "asym", latex: "y=0", color: "red", lineStyle: "DOTTED" },
        { id: "yi", latex: "\\left(0,a\\right)", color: "blue", label: "y-intercept", showLabel: true },
      ],
      bounds: { left: -6, right: 12, bottom: -5, top: 60 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-half-life-doubling",
    title: "Half-Life, Doubling Time & Exponential Models",
    teaser: "How much of your afternoon coffee is still in your body at bedtime?",
    level: "core",
    tags: ["half-life", "doubling time", "exponential decay", "carbon dating", "caffeine", "radioactive decay", "rule of 72"],
    covers: [2],
    migratedFrom: "Half-Life & Carbon Dating",
    whyLearn: [
      {
        q: "Why can a 3 p.m. coffee keep you awake?",
        a: "Caffeine's half-life is about 5 hours in many adults. 160 mg at 3 p.m. is still about 61 mg at 10 p.m., a strong dose. Half-life models explain why sleep doctors suggest stopping caffeine by early afternoon.",
      },
      {
        q: "How do scientists date a woolly mammoth bone?",
        a: "Carbon-14 has a half-life of about 5730 years. If a bone has 25% of its original C-14, two half-lives have passed: about 11 460 years.",
      },
      {
        q: "How fast does money double?",
        a: "At 6% per year, ⟦1.06^t = 2⟧ gives about 11.9 years. The “rule of 72” (72 ÷ 6 = 12) is a mental shortcut for doubling time.",
      },
    ],
    coreMath: {
      summary:
        "When a quantity halves every fixed period, use the **half-life** model ⟦A = A_0\\left(\\tfrac{1}{2}\\right)^{t/h}⟧, where h is the half-life. When it doubles every fixed period, use the **doubling** model ⟦A = A_0(2)^{t/d}⟧. The exponent ⟦t/h⟧ counts how many half-lives (or doublings) have passed. **Compound interest** ⟦A = P(1 + i)^n⟧ is the same kind of model. Match the time units in t and h before calculating.",
      formulas: [
        { label: "Half-life", latex: tex`A = A_0\left(\tfrac{1}{2}\right)^{t/h}` },
        { label: "Doubling time", latex: tex`A = A_0(2)^{t/d}` },
        { label: "Compound interest", latex: tex`A = P(1 + i)^n` },
        { label: "Rule of 72 (estimate)", latex: tex`\text{doubling time} \approx \frac{72}{\text{rate in \%}}` },
      ],
      keyIdeas: [
        "Count half-lives: 25% left means 2 half-lives; 12.5% means 3.",
        "Units must match: if h is in days, t must be in days.",
        "Half-life doesn't depend on the starting amount.",
        "When the number of half-lives isn't a whole number, use the full exponent ⟦t/h⟧.",
      ],
    },
    civilian: {
      title: "Coffee and sleep",
      scenario:
        "You drink a 160 mg iced coffee at 3 p.m. With a 5-hour half-life, the caffeine left after t hours is ⟦A = 160\\left(\\tfrac{1}{2}\\right)^{t/5}⟧. At 8 p.m. (one half-life): 80 mg. At 11 p.m. (t = 8): ⟦160(0.5)^{1.6} \\approx 53⟧ mg, still about a third of the original dose, roughly the amount in a can of cola. That's why an afternoon coffee can delay sleep.",
      figures: [
        { label: "3 p.m.", value: "160 mg" },
        { label: "8 p.m.", value: "80 mg" },
        { label: "11 p.m.", value: "≈ 53 mg" },
      ],
      takeaway: "Half-life models predict exactly how slowly things fade, and caffeine fades slowly.",
    },
    careers: [
      { title: "Nuclear Medicine Technologist", sector: "Health Care", description: "Calculates how much of a radioactive tracer remains in a patient over hours and days to time imaging scans safely." },
      { title: "Archaeologist", sector: "Heritage", description: "Dates bones, wood and charcoal with carbon-14 half-life calculations." },
      { title: "Pharmacologist", sector: "Health Science", description: "Uses drug half-lives to set dosing schedules that keep medicine levels effective but safe." },
    ],
    mathInAction: {
      problem:
        "(a) Iodine-131, used in thyroid treatment, has a half-life of 8 days. How much of a 200 mg dose remains after 24 days?\n(b) A bone contains 25% of its original carbon-14 (half-life 5730 years). How old is it?\n(c) A bacteria culture of 500 doubles every 20 minutes. How many bacteria are there after 2 hours?",
      parts: ["Iodine-131", "Carbon dating", "Bacteria"],
      steps: [
        { text: "(a) 24 days is ⟦24 \\div 8 = 3⟧ half-lives.", latex: tex`A = 200\left(\tfrac{1}{2}\right)^{3} = 25 \text{ mg}` },
        { text: "(b) 25% = ⟦\\left(\\tfrac{1}{2}\\right)^2⟧, so two half-lives have passed.", latex: tex`t = 2 \times 5730 = 11\,460 \text{ years}` },
        { text: "(c) 2 hours = 120 minutes = ⟦120 \\div 20 = 6⟧ doublings.", latex: tex`A = 500(2)^{6} = 32\,000` },
      ],
      answer: "(a) **25 mg**. (b) About **11 460 years** old. (c) **32 000** bacteria.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "decay-lab",
      title: "Exponential Lab: Caffeine & Carbon-14",
      mission: "Track caffeine through your evening, then switch to carbon dating and find the age of ancient samples from how much C-14 remains.",
      challenges: [
        "With a 160 mg drink at 3 p.m. and a 5-hour half-life, how much is left at 11 p.m.?",
        "What's the latest time you could drink 160 mg and have under 40 mg (a quarter of the dose) left at 11 p.m.?",
        "In Carbon-14 dating, what percentage remains after 3 half-lives? How old is that sample?",
        "Find the C-14 percentage of a sample that's 30 000 years old.",
      ],
      config: { startTab: "caffeine" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-solving-exponential-equations",
    title: "Solving Exponential Equations with Common Bases",
    teaser: "How many hours until 100 bacteria become 6400?",
    level: "core",
    tags: ["exponential equations", "common bases", "equating exponents", "substitution", "quadratic form"],
    covers: [3],
    whyLearn: [
      {
        q: "How long until a culture reaches 6400 bacteria?",
        a: "If ⟦100 \\cdot 2^{t/3} = 6400⟧, then ⟦2^{t/3} = 64 = 2^6⟧. Matching the bases means the exponents must match: t/3 = 6, so t = 18 hours.",
      },
      {
        q: "Why does rewriting with the same base work?",
        a: "Exponential functions are one-to-one: each output comes from exactly one exponent. So if ⟦2^m = 2^n⟧, then m = n. That turns a hard equation into an easy linear one.",
      },
      {
        q: "What if the equation looks like a quadratic?",
        a: "Equations like ⟦3^{2x} - 10 \\cdot 3^x + 9 = 0⟧ are quadratics in disguise. Let ⟦u = 3^x⟧, factor, then solve each ⟦3^x = u⟧.",
      },
    ],
    coreMath: {
      summary:
        "To solve an **exponential equation** with common bases: rewrite both sides as powers of the same base, then **equate the exponents** (valid because ⟦b^m = b^n \\Rightarrow m = n⟧ for ⟦b > 0, b \\ne 1⟧). Solve the resulting equation. If the equation has the form ⟦b^{2x} + p\\,b^x + q = 0⟧, substitute ⟦u = b^x⟧ to get a quadratic, then reject any u ≤ 0, because ⟦b^x⟧ is always positive.",
      formulas: [
        { label: "Equating exponents", latex: tex`b^m = b^n \Rightarrow m = n \quad (b > 0,\ b \ne 1)` },
        { label: "Example", latex: tex`8^x = 32^{x - 1} \Rightarrow 2^{3x} = 2^{5x - 5} \Rightarrow x = \tfrac{5}{2}` },
        { label: "Quadratic form", latex: tex`3^{2x} - 10 \cdot 3^x + 9 = 0 \;\overset{u = 3^x}{\Longrightarrow}\; (u - 1)(u - 9) = 0` },
      ],
      keyIdeas: [
        "Common bases: 2 (4, 8, 16, 32, 64), 3 (9, 27, 81), 5 (25, 125).",
        "Fractions and roots become negative and fractional exponents: ⟦\\frac{1}{16} = 2^{-4}⟧, ⟦\\sqrt{8} = 2^{3/2}⟧.",
        "Isolate the power before rewriting: divide out any coefficient first.",
        "If no common base exists (like ⟦2^x = 20⟧), you'll need logarithms.",
      ],
    },
    civilian: {
      title: "Growing a lab culture",
      scenario:
        "A biology lab starts a culture of 100 bacteria that doubles every 3 hours: ⟦N(t) = 100 \\cdot 2^{t/3}⟧. The experiment needs 6400 bacteria. Solve ⟦100 \\cdot 2^{t/3} = 6400⟧: divide by 100 to get ⟦2^{t/3} = 64 = 2^6⟧, so ⟦t/3 = 6⟧ and t = 18 hours. Starting at 4 p.m., the culture is ready at 10 a.m. the next day.",
      figures: [
        { label: "Model", value: "100 · 2^(t/3)" },
        { label: "Target", value: "6400 = 100 · 2⁶" },
        { label: "Time", value: "18 hours" },
      ],
      takeaway: "Rewrite with a common base and the exponents tell you the answer directly.",
    },
    careers: [
      { title: "Lab Technician", sector: "Science", description: "Calculates incubation times for cultures from doubling rates so experiments are ready on schedule." },
      { title: "Network Engineer", sector: "Tech", description: "Solves power-of-2 equations to size addresses, storage and bandwidth in digital systems." },
      { title: "Actuary", sector: "Insurance", description: "Solves exponential equations to find when investments or liabilities reach target values." },
    ],
    mathInAction: {
      problem:
        "Solve.\n(a) ⟦8^x = 32^{x - 1}⟧\n(b) ⟦9^{x + 1} = 27^x⟧\n(c) ⟦\\left(\\tfrac{1}{2}\\right)^x = 16⟧\n(d) ⟦3^{2x} - 10 \\cdot 3^x + 9 = 0⟧",
      parts: ["Base 2", "Base 3", "Fraction base", "Quadratic form"],
      steps: [
        { text: "(a) Base 2.", latex: tex`2^{3x} = 2^{5(x - 1)} \Rightarrow 3x = 5x - 5 \Rightarrow x = \tfrac{5}{2}` },
        { text: "(b) Base 3.", latex: tex`3^{2(x + 1)} = 3^{3x} \Rightarrow 2x + 2 = 3x \Rightarrow x = 2` },
        { text: "(c) Write both as powers of 2.", latex: tex`2^{-x} = 2^{4} \Rightarrow x = -4` },
        { text: "(d) Let ⟦u = 3^x⟧.", latex: tex`u^2 - 10u + 9 = 0 \Rightarrow (u - 1)(u - 9) = 0` },
        { text: "Solve each.", latex: tex`3^x = 1 \Rightarrow x = 0 \qquad 3^x = 9 \Rightarrow x = 2` },
      ],
      answer: "(a) **x = 5/2**. (b) **x = 2**. (c) **x = −4**. (d) **x = 0 or x = 2**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Where Do the Curves Meet?",
      mission: "The solution of an exponential equation is where the two sides' graphs cross. Change the exponents' coefficients and check your algebra against the intersection.",
      challenges: [
        "With the defaults (8ˣ and 32ˣ⁻¹), find the intersection. Does x = 2.5 check out?",
        "Rewrite both sides as powers of 2 in your head. Keep m = 3 and change n and p so the equation becomes 2^(3x) = 2^(4x − 2), then predict and check the solution.",
        "Find values of m and n that make the curves never meet. Explain why with the exponents.",
        "What does the y-value at the intersection represent?",
      ],
      expressions: [
        { id: "m", latex: "m=3", slider: { min: 1, max: 6, step: 1 } },
        { id: "n", latex: "n=5", slider: { min: 1, max: 6, step: 1 } },
        { id: "p", latex: "p=-5", slider: { min: -10, max: 10, step: 1 } },
        { id: "L", latex: "y=2^{mx}", color: "blue", label: "left side", showLabel: true },
        { id: "R", latex: "y=2^{nx+p}", color: "orange", label: "right side", showLabel: true },
        { id: "sol", latex: "\\left(\\frac{p}{m-n},2^{\\frac{mp}{m-n}}\\right)", color: "red", label: "solution", showLabel: true },
      ],
      bounds: { left: -2, right: 5, bottom: -20, top: 300 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-transformations-exponential",
    title: "Transformations of Exponential Functions",
    teaser: "When will your hot chocolate finally be cool enough to drink?",
    level: "core",
    tags: ["transformations", "exponential functions", "asymptote", "Newton's law of cooling", "mapping rule", "vertical shift"],
    covers: [4],
    whyLearn: [
      {
        q: "Why doesn't your hot chocolate cool down to 0°C?",
        a: "It cools toward room temperature, not zero. The model ⟦T = 20 + 70(0.95)^t⟧ is an exponential shifted up 20: its asymptote is the room's 20°C. It's drinkable (60°C) after about 11 minutes.",
      },
      {
        q: "How can one function describe both cooling and warming?",
        a: "A reflection flips decay into approach-from-below. A cold drink warming in a 20°C room follows ⟦T = 20 - 16(0.9)^t⟧: it rises toward the same asymptote.",
      },
      {
        q: "What does shifting do to the asymptote?",
        a: "A vertical shift c moves the asymptote from y = 0 to y = c. That's the most important feature in real models: the value things settle toward.",
      },
    ],
    coreMath: {
      summary:
        "Transformations of ⟦y = b^x⟧ follow the same rules as every function: ⟦y = a\\,b^{k(x - d)} + c⟧. **a** stretches vertically and reflects in the x-axis if negative; **k** stretches horizontally; **d** shifts left or right; **c** shifts up or down and moves the **horizontal asymptote** to ⟦y = c⟧. Use the mapping rule ⟦(x, y) \\to (\\frac{x}{k} + d,\\ ay + c)⟧ on key points (0, 1) and (1, b). The asymptote decides the range.",
      formulas: [
        { label: "Transformed exponential", latex: tex`y = a\,b^{k(x - d)} + c` },
        { label: "Asymptote and range", latex: tex`y = c;\quad a > 0: y > c \qquad a < 0: y < c` },
        { label: "Newton's law of cooling", latex: tex`T(t) = T_{\text{room}} + (T_0 - T_{\text{room}})\,b^{t}` },
      ],
      keyIdeas: [
        "Only the vertical shift c moves the asymptote.",
        "Find the y-intercept by substituting x = 0 into the transformed equation.",
        "Map key points (0, 1) and (1, b) of the parent, plus the asymptote, then sketch.",
        "In cooling models, ⟦T_0 - T_{\\text{room}}⟧ is the stretch factor a.",
      ],
    },
    civilian: {
      title: "Waiting for hot chocolate to cool",
      scenario:
        "Hot chocolate at 90°C sits in a 20°C kitchen. It cools by 5% of the difference each minute: ⟦T(t) = 20 + 70(0.95)^t⟧. The asymptote is y = 20, the room temperature. It's comfortable to drink at 60°C: ⟦70(0.95)^t = 40⟧, so ⟦0.95^t \\approx 0.571⟧ and t ≈ 11 minutes. Leave it for an hour and it's ⟦20 + 70(0.95)^{60} \\approx 23⟧°C, nearly at room temperature but never below it.",
      figures: [
        { label: "Model", value: "T = 20 + 70(0.95)ᵗ" },
        { label: "Asymptote", value: "20°C (room)" },
        { label: "Drinkable", value: "≈ 11 min" },
      ],
      takeaway: "The vertical shift is the temperature everything settles toward.",
    },
    careers: [
      { title: "Food Safety Inspector", sector: "Public Health", description: "Uses cooling models to check that restaurants chill cooked food through the danger zone fast enough." },
      { title: "Forensic Investigator", sector: "Law Enforcement", description: "Uses Newton's law of cooling to estimate time of death from body temperature and room temperature." },
      { title: "HVAC Engineer", sector: "Engineering", description: "Models how rooms warm or cool toward outdoor temperature to size heating and cooling systems." },
    ],
    mathInAction: {
      problem:
        "Consider ⟦y = -2(3)^{x - 1} + 5⟧.\n(a) Describe the transformations from ⟦y = 3^x⟧.\n(b) Find the images of the parent points (0, 1) and (1, 3).\n(c) State the asymptote, domain, range and y-intercept.",
      parts: ["Transformations", "Mapping key points", "Features"],
      steps: [
        { text: "(a) a = −2, d = 1, c = 5: vertical stretch by 2, reflection in the x-axis, 1 right, 5 up." },
        { text: "(b) Mapping rule.", latex: tex`(x, y) \to (x + 1,\ -2y + 5)` },
        { text: "Apply it.", latex: tex`(0, 1) \to (1, 3) \qquad (1, 3) \to (2, -1)` },
        { text: "(c) The asymptote moves up to y = 5. Since a < 0, the graph lies below it.", latex: tex`y = 5,\quad D = \mathbb{R},\quad R = \{y < 5\}` },
        { text: "y-intercept: substitute x = 0.", latex: tex`y = -2(3)^{-1} + 5 = -\tfrac{2}{3} + 5 = \tfrac{13}{3}` },
      ],
      answer: "(a) Stretch by 2, reflect in the x-axis, right 1, up 5. (b) **(1, 3)** and **(2, −1)**. (c) Asymptote **y = 5**, domain **ℝ**, range **y < 5**, y-intercept **13/3**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Hot Chocolate Cooling Lab",
      mission: "The blue curve is T(t) = R + (T₀ − R)·bᵗ. Change the room temperature R, the starting temperature T₀ and the cooling factor b. Watch the asymptote move.",
      challenges: [
        "With the defaults, find when the drink reaches 60°C (the green line).",
        "Move the room temperature R. What happens to the asymptote and to the time to reach 60°C?",
        "Make T₀ smaller than R. What real situation does the curve now describe?",
        "Change b to 0.9. Is the cooling faster or slower? Explain using the base.",
      ],
      expressions: [
        { id: "R", latex: "R=20", slider: { min: -10, max: 40, step: 1 } },
        { id: "T0", latex: "T_{0}=90", slider: { min: 0, max: 100, step: 1 } },
        { id: "b", latex: "b=0.95", slider: { min: 0.7, max: 0.99, step: 0.01 } },
        { id: "T", latex: "y=R+\\left(T_{0}-R\\right)b^{x}\\left\\{x\\ge0\\right\\}", color: "blue" },
        { id: "asym", latex: "y=R", color: "red", lineStyle: "DOTTED" },
        { id: "drink", latex: "y=60", color: "green", lineStyle: "DASHED" },
      ],
      bounds: { left: -2, right: 60, bottom: -15, top: 105 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-intro-logarithms",
    title: "Introduction to Logarithms",
    teaser: "How many times would you have to fold a piece of paper to reach the Moon?",
    level: "core",
    tags: ["logarithms", "inverse of exponential", "log base 2", "common logarithm", "binary search", "doubling"],
    covers: [5],
    whyLearn: [
      {
        q: "How many folds to reach the Moon?",
        a: "Paper about 0.1 mm thick doubles with each fold. The Moon is about 384 400 km away, and ⟦\\log_2\\left(\\frac{384\\,400 \\text{ km}}{0.1 \\text{ mm}}\\right) \\approx 41.8⟧. So 42 folds would do it, in theory. A logarithm counts the doublings.",
      },
      {
        q: "How does a computer search a million names so fast?",
        a: "Binary search halves the list each step, so it needs at most ⟦\\log_2(1\\,000\\,000) \\approx 20⟧ comparisons. That's why search feels instant even in huge databases.",
      },
      {
        q: "What does a logarithm actually ask?",
        a: "“What exponent do I need?” ⟦\\log_2 32 = 5⟧ because ⟦2^5 = 32⟧. It's the inverse of the exponential function: it undoes ⟦b^x⟧.",
      },
    ],
    coreMath: {
      summary:
        "The **logarithm** ⟦\\log_b x⟧ is the exponent you put on b to get x: ⟦\\log_b x = y \\iff b^y = x⟧. It is the **inverse** of the exponential function ⟦y = b^x⟧, so its graph is the reflection of ⟦b^x⟧ in y = x, with a vertical asymptote at x = 0 and domain x > 0. ⟦\\log x⟧ with no base means base 10 (the **common logarithm**). To solve ⟦b^x = c⟧ when there's no common base, use ⟦x = \\frac{\\log c}{\\log b}⟧.",
      formulas: [
        { label: "Definition", latex: tex`\log_b x = y \iff b^y = x \quad (b > 0,\ b \ne 1,\ x > 0)` },
        { label: "Special values", latex: tex`\log_b 1 = 0 \qquad \log_b b = 1 \qquad \log_b b^n = n` },
        { label: "Solving exponential equations", latex: tex`b^x = c \;\Rightarrow\; x = \log_b c = \frac{\log c}{\log b}` },
      ],
      keyIdeas: [
        "Read ⟦\\log_2 8⟧ as “2 to what power is 8?”",
        "You can't take the log of 0 or a negative number.",
        "Each increase of 1 in ⟦\\log_{10} x⟧ means x got 10 times bigger.",
        "⟦\\log_2 n⟧ counts how many times you can halve n before reaching 1.",
      ],
    },
    civilian: {
      title: "Folding paper to the Moon",
      scenario:
        "Paper is about 0.1 mm = ⟦10^{-4}⟧ m thick. After n folds it's ⟦10^{-4} \\cdot 2^n⟧ m thick. To reach the Moon, 384 400 km = ⟦3.844 \\times 10^{8}⟧ m: ⟦2^n = 3.844 \\times 10^{12}⟧, so ⟦n = \\log_2(3.844 \\times 10^{12}) \\approx 41.8⟧. After 42 folds the stack would be about 440 000 km thick, past the Moon. (In reality nobody can fold paper more than about a dozen times.)",
      figures: [
        { label: "Thickness", value: "0.1 mm × 2ⁿ" },
        { label: "Distance to Moon", value: "≈ 384 400 km" },
        { label: "Folds needed", value: "log₂(…) ≈ 42" },
      ],
      takeaway: "A logarithm answers “how many doublings?”, and the answer is often surprisingly small.",
    },
    careers: [
      { title: "Software Engineer", sector: "Tech", description: "Designs search and sorting algorithms whose speed is measured in log₂ n steps, the reason apps stay fast as data grows." },
      { title: "Seismologist", sector: "Earth Science", description: "Uses the logarithmic magnitude scale, where each whole number means about 10 times more ground shaking." },
      { title: "Audio Engineer", sector: "Music & Media", description: "Measures loudness in decibels, a logarithmic scale where +10 dB means 10 times the sound intensity." },
    ],
    mathInAction: {
      problem:
        "(a) Evaluate ⟦\\log_2 32⟧, ⟦\\log_3 \\tfrac{1}{9}⟧, ⟦\\log 1000⟧ and ⟦\\log_5 \\sqrt{5}⟧.\n(b) Write ⟦2^x = 20⟧ in logarithmic form and solve to two decimal places.\n(c) How many years does it take money to double at 6% per year compounded annually?",
      parts: ["Evaluate logs", "Solve 2ˣ = 20", "Doubling time"],
      steps: [
        { text: "(a) Ask “what exponent?” for each.", latex: tex`2^5 = 32,\quad 3^{-2} = \tfrac{1}{9},\quad 10^3 = 1000,\quad 5^{1/2} = \sqrt{5}` },
        { text: "So the values are 5, −2, 3 and ½." },
        { text: "(b) Logarithmic form, then change of base.", latex: tex`x = \log_2 20 = \frac{\log 20}{\log 2} \approx 4.32` },
        { text: "(c) Solve ⟦1.06^t = 2⟧.", latex: tex`t = \frac{\log 2}{\log 1.06} \approx 11.9 \text{ years}` },
      ],
      answer: "(a) **5, −2, 3, ½**. (b) **x = log₂ 20 ≈ 4.32**. (c) About **11.9 years** (the rule of 72 estimates 12).",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "log-guess",
      title: "Logarithm Guessing Game",
      mission: "Find a secret number using only “higher” or “lower” clues. Always guessing the middle guarantees a win in at most log₂(range) guesses.",
      challenges: [
        "Find the number between 1 and 1024 in 10 guesses or fewer.",
        "Switch to 1 to 1 000 000. How many guesses does log₂ predict? Did you beat it?",
        "Explain why doubling the range only adds one more guess.",
        "Use a calculator: log₂(100) = log 100 ÷ log 2. Does it match the game's guarantee for 1–100?",
      ],
      config: { max: 1024 },
    },
  },
]
