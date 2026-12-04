import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcv4uUnit2Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-power-rule",
    title: "Power, Sum & Constant Multiple Rules (Marginal Cost)",
    teaser: "How much does it cost a bakery to make one more cake?",
    level: "core",
    tags: ["power rule", "sum rule", "constant multiple rule", "marginal cost", "tangent lines", "derivatives"],
    covers: [0],
    migratedFrom: "Derivatives & Marginal Rates",
    whyLearn: [
      {
        q: "How do businesses know the cost of one more item?",
        a: "The derivative of the cost function, called marginal cost, estimates it. If ⟦C(x) = 500 + 20x - 0.05x^2 + 0.0005x^3⟧, then C′(40) = $18.40, almost exactly the true extra cost of the 41st item ($18.41).",
      },
      {
        q: "Do I have to use limits every time?",
        a: "No. The power rule, ⟦\\frac{d}{dx}x^n = nx^{n-1}⟧, gives derivatives of polynomials, roots and reciprocals in one step.",
      },
      {
        q: "Does the power rule work for roots and fractions?",
        a: "Yes, for any real exponent. Rewrite ⟦\\sqrt{x} = x^{1/2}⟧ and ⟦\\frac{1}{x^3} = x^{-3}⟧ first.",
      },
    ],
    coreMath: {
      summary:
        "The **power rule**: ⟦\\frac{d}{dx}x^n = nx^{n-1}⟧ for any real n. The **constant rule**: the derivative of a constant is 0. The **constant multiple rule**: ⟦\\frac{d}{dx}[cf(x)] = cf'(x)⟧. The **sum and difference rules**: differentiate term by term. Together they differentiate any polynomial instantly. In economics, the derivative of cost is **marginal cost**, the approximate cost of producing one more unit.",
      formulas: [
        { label: "Power rule", latex: tex`\frac{d}{dx}x^n = nx^{n-1}` },
        { label: "Linearity", latex: tex`\frac{d}{dx}[af(x) \pm bg(x)] = af'(x) \pm bg'(x)` },
        { label: "Rewrite first", latex: tex`6\sqrt{x} - \frac{2}{x^3} = 6x^{1/2} - 2x^{-3} \Rightarrow 3x^{-1/2} + 6x^{-4}` },
      ],
      keyIdeas: [
        "Rewrite roots and reciprocals as powers before differentiating.",
        "The derivative of a linear term ax is a; of a constant is 0.",
        "Marginal cost C′(x) ≈ C(x + 1) − C(x).",
        "Use f′(a) as the slope when writing a tangent line at x = a.",
      ],
    },
    civilian: {
      title: "The cost of one more cake",
      scenario:
        "A bakery's daily cost of making x cakes is ⟦C(x) = 500 + 20x - 0.05x^2 + 0.0005x^3⟧ dollars. By the power rule, ⟦C'(x) = 20 - 0.1x + 0.0015x^2⟧. At 40 cakes, ⟦C'(40) = 20 - 4 + 2.4 = \\$18.40⟧: the 41st cake costs about $18.40 to make. The exact difference, ⟦C(41) - C(40)⟧, is $18.41. If cakes sell for $25, making more still adds profit.",
      figures: [
        { label: "Marginal cost", value: "C′(x) = 20 − 0.1x + 0.0015x²" },
        { label: "C′(40)", value: "$18.40" },
        { label: "Exact 41st cake", value: "$18.41" },
      ],
      takeaway: "The derivative is a fast, accurate estimate of the cost of one more.",
    },
    careers: [
      { title: "Managerial Economist", sector: "Business", description: "Compares marginal cost with marginal revenue to decide how much to produce." },
      { title: "Operations Manager", sector: "Manufacturing", description: "Uses marginal cost curves to schedule production runs efficiently." },
      { title: "Energy Analyst", sector: "Utilities", description: "Uses marginal costs of generation to decide which power plants to run at each hour." },
    ],
    mathInAction: {
      problem:
        "(a) Differentiate ⟦y = 4x^5 - 3x^2 + 7⟧.\n(b) Differentiate ⟦y = 6\\sqrt{x} - \\dfrac{2}{x^3} + 5x⟧.\n(c) Find the equation of the tangent to ⟦y = x^3 - 4x⟧ at x = 2.",
      parts: ["Polynomial", "Roots and reciprocals", "Tangent line"],
      steps: [
        { text: "(a) Power rule term by term.", latex: tex`y' = 20x^4 - 6x` },
        { text: "(b) Rewrite as powers, then differentiate.", latex: tex`y = 6x^{1/2} - 2x^{-3} + 5x \Rightarrow y' = 3x^{-1/2} + 6x^{-4} + 5 = \frac{3}{\sqrt{x}} + \frac{6}{x^4} + 5` },
        { text: "(c) y′ = 3x² − 4, so the slope at x = 2 is 8. The point is (2, 0).", latex: tex`y - 0 = 8(x - 2) \Rightarrow y = 8x - 16` },
      ],
      answer: "(a) **y′ = 20x⁴ − 6x**. (b) **y′ = 3/√x + 6/x⁴ + 5**. (c) **y = 8x − 16**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "slope-tracer",
      title: "Slope Tracer: Power Rule",
      mission: "Drag along x² and x³ − 3x and watch the tangent slopes trace out the derivative. Check that the traced curve matches the power rule.",
      challenges: [
        "Trace f(x) = x². Is the traced slope always 2x? Check at x = 1.5.",
        "Switch to x³ − 3x. Where is the traced slope 0? Confirm with 3x² − 3 = 0.",
        "Where is x³ − 3x decreasing? How does the traced curve show it?",
        "Try the Guess the derivative mode and score 4 out of 5.",
      ],
      config: { startTab: "trace", fn: "square" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-product-quotient-rules",
    title: "The Product & Quotient Rules",
    teaser: "If prices rise but sales fall, is revenue going up or down?",
    level: "core",
    tags: ["product rule", "quotient rule", "revenue", "rates of change", "derivatives", "rational functions"],
    covers: [1],
    migratedFrom: "Product & Quotient",
    whyLearn: [
      {
        q: "Prices rise $0.50 a month but sales drop 30 a month. Is revenue growing?",
        a: "Revenue = price × quantity, so use the product rule: ⟦R' = p'q + pq' = 0.5(1000) + 20(-30) = -100⟧. Revenue is falling $100 a month.",
      },
      {
        q: "Why isn't the derivative of a product just the product of derivatives?",
        a: "Both factors change at once. The product rule adds the change from each: one factor's rate times the other factor's value, and vice versa.",
      },
      {
        q: "When do you need the quotient rule?",
        a: "Whenever one changing quantity is divided by another: average cost, concentration, efficiency and many rational models.",
      },
    ],
    coreMath: {
      summary:
        "The **product rule**: ⟦(fg)' = f'g + fg'⟧. The **quotient rule**: ⟦\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}⟧ (“low d-high minus high d-low, over low squared”). Simplify by factoring common terms. The rules let you differentiate products and quotients without expanding, and they reveal how two changing quantities combine.",
      formulas: [
        { label: "Product rule", latex: tex`\frac{d}{dx}[f(x)g(x)] = f'(x)g(x) + f(x)g'(x)` },
        { label: "Quotient rule", latex: tex`\frac{d}{dx}\left[\frac{f(x)}{g(x)}\right] = \frac{f'(x)g(x) - f(x)g'(x)}{[g(x)]^2}` },
        { label: "Revenue", latex: tex`R = pq \Rightarrow R' = p'q + pq'` },
      ],
      keyIdeas: [
        "Order matters in the quotient rule's numerator; it doesn't in the product rule.",
        "Don't expand (g(x))² in the quotient rule's denominator.",
        "Factor the numerator to find where the derivative is 0.",
        "Sometimes simplifying first (e.g. dividing out) avoids the quotient rule.",
      ],
    },
    civilian: {
      title: "A café's changing revenue",
      scenario:
        "A café sells 1000 specialty drinks a month at $20 each. It raises the price by $0.50 per month, and sales fall by 30 drinks per month. Revenue ⟦R = pq⟧ changes at ⟦R' = p'q + pq' = (0.5)(1000) + (20)(-30) = 500 - 600 = -100⟧ dollars per month. Even though each drink earns more, revenue is falling, because lost sales outweigh the price increase.",
      figures: [
        { label: "p′q", value: "+$500/month" },
        { label: "pq′", value: "−$600/month" },
        { label: "R′", value: "−$100/month" },
      ],
      takeaway: "The product rule weighs two changes against each other.",
    },
    careers: [
      { title: "Revenue Manager", sector: "Hospitality", description: "Analyses how price changes and demand changes combine to affect total revenue." },
      { title: "Pharmacologist", sector: "Health Science", description: "Uses the quotient rule on concentration models to find when drug levels peak." },
      { title: "Physicist", sector: "Science", description: "Applies product and quotient rules to quantities like momentum and power that are products of changing variables." },
    ],
    mathInAction: {
      problem:
        "(a) Differentiate ⟦y = (x^2 + 1)(3x - 2)⟧ using the product rule.\n(b) Differentiate ⟦y = \\dfrac{2x + 1}{x^2 + 3}⟧ and find the slope at x = 1.\n(c) Price p = 20 + 0.5t and quantity q = 1000 − 30t. Find R′(0).",
      parts: ["Product rule", "Quotient rule", "Revenue"],
      steps: [
        { text: "(a)", latex: tex`y' = 2x(3x - 2) + 3(x^2 + 1) = 9x^2 - 4x + 3` },
        { text: "(b)", latex: tex`y' = \frac{2(x^2 + 3) - (2x + 1)(2x)}{(x^2 + 3)^2} = \frac{-2x^2 - 2x + 6}{(x^2 + 3)^2}` },
        { text: "At x = 1.", latex: tex`y'(1) = \frac{-2 - 2 + 6}{16} = \tfrac{1}{8}` },
        { text: "(c) p′ = 0.5, q′ = −30. At t = 0, p = 20, q = 1000.", latex: tex`R'(0) = 0.5(1000) + 20(-30) = -100` },
      ],
      answer: "(a) **y′ = 9x² − 4x + 3**. (b) **y′ = (−2x² − 2x + 6)/(x² + 3)²**, slope **1/8** at x = 1. (c) **R′(0) = −$100 per month**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Product Rule Checker",
      mission: "u(x) and v(x) are the dashed curves; their product is blue. The orange curve is u′v + uv′. Use the slider to compare the tangent slope of the product with the orange value.",
      challenges: [
        "At x = 1, is the slope of the blue tangent equal to the orange curve's height?",
        "Turn on the wrong rule, u′v′ (red). Does it ever match?",
        "Edit u and v to 20 + 0.5x and 1000 − 30x (price and drinks sold after x months). Read the orange curve at x = 0: is revenue rising or falling, and does it ever start rising again?",
        "Edit the product to a quotient u/v and the orange curve to the quotient rule. Do they still match?",
      ],
      expressions: [
        { id: "u", latex: "u\\left(x\\right)=x^{2}+1", color: "green", lineStyle: "DASHED" },
        { id: "v", latex: "v\\left(x\\right)=3x-2", color: "purple", lineStyle: "DASHED" },
        { id: "p", latex: "y=u\\left(x\\right)v\\left(x\\right)", color: "blue" },
        { id: "pr", latex: "y=u'\\left(x\\right)v\\left(x\\right)+u\\left(x\\right)v'\\left(x\\right)", color: "orange" },
        { id: "wrong", latex: "y=u'\\left(x\\right)v'\\left(x\\right)", color: "red", hidden: true },
        { id: "a", latex: "a=1", slider: { min: -2, max: 3, step: 0.1 } },
        { id: "tan", latex: "y=u\\left(a\\right)v\\left(a\\right)+\\left(u'\\left(a\\right)v\\left(a\\right)+u\\left(a\\right)v'\\left(a\\right)\\right)\\left(x-a\\right)", color: "black", lineStyle: "DASHED" },
      ],
      bounds: { left: -3, right: 4, bottom: -15, top: 40 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-chain-rule",
    title: "The Chain Rule",
    teaser: "How fast does the temperature drop as you hike up a mountain?",
    level: "core",
    tags: ["chain rule", "composite functions", "related changes", "derivatives", "lapse rate"],
    covers: [1],
    migratedFrom: "Chain Rule",
    whyLearn: [
      {
        q: "How fast does it get colder as you climb?",
        a: "Temperature drops about 6.5°C per km of altitude, and you climb 0.4 km per hour. The chain rule multiplies the rates: ⟦-6.5 \\times 0.4 = -2.6⟧°C per hour.",
      },
      {
        q: "What is the chain rule for?",
        a: "Differentiating functions inside functions, like ⟦(3x^2 - 5)^4⟧ or ⟦\\sqrt{1 + x^2}⟧, without expanding them.",
      },
      {
        q: "Why is it called a chain?",
        a: "Each link is a rate. If y depends on u and u depends on x, the rates chain together: ⟦\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}⟧.",
      },
    ],
    coreMath: {
      summary:
        "For a composite function ⟦y = f(g(x))⟧, the **chain rule** gives ⟦\\frac{dy}{dx} = f'(g(x))\\cdot g'(x)⟧: the derivative of the outside (keeping the inside unchanged) times the derivative of the inside. In Leibniz notation, ⟦\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}⟧. A common special case is the **power of a function** rule: ⟦\\frac{d}{dx}[g(x)]^n = n[g(x)]^{n-1}g'(x)⟧.",
      formulas: [
        { label: "Chain rule", latex: tex`\frac{d}{dx}f(g(x)) = f'(g(x))\,g'(x)` },
        { label: "Leibniz form", latex: tex`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}` },
        { label: "Power of a function", latex: tex`\frac{d}{dx}(3x^2 - 5)^4 = 4(3x^2 - 5)^3(6x) = 24x(3x^2 - 5)^3` },
      ],
      keyIdeas: [
        "Identify the inside function first.",
        "Don't forget to multiply by the inside's derivative.",
        "Chains can have more than two links: multiply every rate.",
        "Combine with the product and quotient rules when needed.",
      ],
    },
    civilian: {
      title: "Hiking into the cold",
      scenario:
        "On a mountain hike, air temperature T falls by about 6.5°C for every km of altitude gained (⟦\\frac{dT}{dh} = -6.5⟧ °C/km). You're climbing at 0.4 km per hour (⟦\\frac{dh}{dt} = 0.4⟧). By the chain rule, ⟦\\frac{dT}{dt} = \\frac{dT}{dh}\\cdot\\frac{dh}{dt} = (-6.5)(0.4) = -2.6⟧ °C per hour. Starting at 18°C, a 3-hour climb takes you to about 10°C: pack a jacket.",
      figures: [
        { label: "dT/dh", value: "−6.5 °C/km" },
        { label: "dh/dt", value: "0.4 km/h" },
        { label: "dT/dt", value: "−2.6 °C/h" },
      ],
      takeaway: "The chain rule links rates: multiply them along the chain.",
    },
    careers: [
      { title: "Meteorologist", sector: "Environment", description: "Chains rates of change in temperature, pressure and altitude to forecast weather in mountains and aloft." },
      { title: "Machine Learning Engineer", sector: "Tech", description: "Trains neural networks with backpropagation, which is the chain rule applied through many layers." },
      { title: "Chemical Engineer", sector: "Engineering", description: "Links reaction rates to temperature and temperature to time with the chain rule." },
    ],
    mathInAction: {
      problem:
        "Differentiate.\n(a) ⟦y = (3x^2 - 5)^4⟧\n(b) ⟦y = \\sqrt{1 + x^2}⟧\n(c) ⟦y = \\dfrac{1}{(2x + 1)^3}⟧\n(d) Find the slope of (b) at x = 3.",
      parts: ["Power of a function", "Root", "Reciprocal power", "Evaluate"],
      steps: [
        { text: "(a) Outside: u⁴. Inside: 3x² − 5, derivative 6x.", latex: tex`y' = 4(3x^2 - 5)^3(6x) = 24x(3x^2 - 5)^3` },
        { text: "(b) Write as ⟦(1 + x^2)^{1/2}⟧.", latex: tex`y' = \tfrac{1}{2}(1 + x^2)^{-1/2}(2x) = \frac{x}{\sqrt{1 + x^2}}` },
        { text: "(c) Write as ⟦(2x + 1)^{-3}⟧.", latex: tex`y' = -3(2x + 1)^{-4}(2) = -\frac{6}{(2x + 1)^4}` },
        { text: "(d)", latex: tex`y'(3) = \frac{3}{\sqrt{10}} \approx 0.949` },
      ],
      answer: "(a) **24x(3x² − 5)³**. (b) **x/√(1 + x²)**. (c) **−6/(2x + 1)⁴**. (d) **3/√10 ≈ 0.949**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Chain Rule Detective",
      mission: "The blue curve is f(g(x)) and the orange curve is the chain rule's prediction f′(g(x))·g′(x). The red curve is the common mistake f′(g(x)) without the inside derivative.",
      challenges: [
        "Compare blue's slope with orange at x = 1 using the black tangent line. Do they match?",
        "Turn on the mistake (red). How far off is it at x = 1?",
        "Change g to 2x + 1. Why does the mistake now differ from the correct answer by a factor of 2?",
        "Change f to sin(x) and g to x². Does the orange curve still track the slope?",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=x^{4}", hidden: true },
        { id: "g", latex: "g\\left(x\\right)=x^{2}-1", hidden: true },
        { id: "fg", latex: "y=f\\left(g\\left(x\\right)\\right)", color: "blue" },
        { id: "cr", latex: "y=f'\\left(g\\left(x\\right)\\right)g'\\left(x\\right)", color: "orange" },
        { id: "bad", latex: "y=f'\\left(g\\left(x\\right)\\right)", color: "red", lineStyle: "DASHED", hidden: true },
        { id: "a", latex: "a=1", slider: { min: -1.5, max: 1.5, step: 0.05 } },
        { id: "tan", latex: "y=f\\left(g\\left(a\\right)\\right)+f'\\left(g\\left(a\\right)\\right)g'\\left(a\\right)\\left(x-a\\right)", color: "black", lineStyle: "DASHED" },
      ],
      bounds: { left: -2, right: 2, bottom: -5, top: 10 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-exp-trig-derivatives",
    title: "Derivatives of Exponential & Sinusoidal Functions",
    teaser: "Why is eˣ the only function that's its own derivative, and why do banks care?",
    level: "core",
    tags: ["exponential derivatives", "trig derivatives", "e^x", "sin x", "cos x", "a^x"],
    covers: [2],
    whyLearn: [
      {
        q: "Why is e so special in calculus?",
        a: "⟦\\frac{d}{dx}e^x = e^x⟧: the growth rate equals the current amount. That's exactly how continuously compounded money and unrestricted populations behave.",
      },
      {
        q: "How fast is a continuous investment growing?",
        a: "For ⟦A = 1000e^{0.05t}⟧, the rate is ⟦A' = 50e^{0.05t}⟧. After 10 years it's growing at about $82.44 a year.",
      },
      {
        q: "Why is the derivative of sin x equal to cos x?",
        a: "The slope of a sine wave is greatest at its midline crossings and zero at its peaks: exactly the shape of cosine. This works only with x in radians.",
      },
    ],
    coreMath: {
      summary:
        "Key derivatives: ⟦\\frac{d}{dx}e^x = e^x⟧; ⟦\\frac{d}{dx}a^x = a^x\\ln a⟧; ⟦\\frac{d}{dx}\\sin x = \\cos x⟧; ⟦\\frac{d}{dx}\\cos x = -\\sin x⟧; ⟦\\frac{d}{dx}\\tan x = \\sec^2 x⟧ (x in radians). Combine them with the chain, product and quotient rules: ⟦\\frac{d}{dx}e^{kx} = ke^{kx}⟧ and ⟦\\frac{d}{dx}\\sin(kx) = k\\cos(kx)⟧.",
      formulas: [
        { label: "Exponentials", latex: tex`\frac{d}{dx}e^x = e^x \qquad \frac{d}{dx}a^x = a^x\ln a \qquad \frac{d}{dx}e^{g(x)} = e^{g(x)}g'(x)` },
        { label: "Sinusoids", latex: tex`\frac{d}{dx}\sin x = \cos x \qquad \frac{d}{dx}\cos x = -\sin x \qquad \frac{d}{dx}\tan x = \sec^2 x` },
        { label: "Example", latex: tex`\frac{d}{dx}\cos^2 x = 2\cos x(-\sin x) = -\sin 2x` },
      ],
      keyIdeas: [
        "Always use radians for trig derivatives.",
        "The derivative of eˣ is eˣ, but the derivative of xᵉ is e·xᵉ⁻¹ (power rule).",
        "The four derivatives of sin x cycle: cos x, −sin x, −cos x, sin x.",
        "a^x grows at a rate proportional to itself, with constant ln a.",
      ],
    },
    civilian: {
      title: "A continuously growing investment",
      scenario:
        "$1000 is invested at 5% compounded continuously: ⟦A(t) = 1000e^{0.05t}⟧. By the chain rule, ⟦A'(t) = 1000(0.05)e^{0.05t} = 50e^{0.05t}⟧. At t = 0 the balance grows at $50 per year; at t = 10, ⟦50e^{0.5} \\approx \\$82.44⟧ per year. The rate is always 5% of the current balance: ⟦A' = 0.05A⟧, the signature of exponential growth.",
      figures: [
        { label: "A(t)", value: "1000e^(0.05t)" },
        { label: "A′(0)", value: "$50/yr" },
        { label: "A′(10)", value: "≈ $82.44/yr" },
      ],
      takeaway: "Exponential functions grow at a rate proportional to their size.",
    },
    careers: [
      { title: "Actuary", sector: "Insurance", description: "Uses exponential derivatives to model the growth of reserves and the decay of risks over time." },
      { title: "Electrical Engineer", sector: "Electronics", description: "Differentiates sinusoidal voltages and currents to analyse circuits with capacitors and inductors." },
      { title: "Population Ecologist", sector: "Environment", description: "Models growth rates of animal and plant populations with exponential derivatives." },
    ],
    mathInAction: {
      problem:
        "Differentiate.\n(a) ⟦y = e^{3x}⟧\n(b) ⟦y = 2^x⟧\n(c) ⟦y = x\\sin x⟧\n(d) ⟦y = \\cos^2 x⟧\n(e) For ⟦d(t) = 3\\sin\\left(\\frac{\\pi t}{6}\\right) + 5⟧, find d′(0).",
      parts: ["eᵏˣ", "aˣ", "Product with sine", "Chain with cosine", "Tide rate"],
      steps: [
        { text: "(a)", latex: tex`y' = 3e^{3x}` },
        { text: "(b)", latex: tex`y' = 2^x\ln 2` },
        { text: "(c) Product rule.", latex: tex`y' = \sin x + x\cos x` },
        { text: "(d) Chain rule.", latex: tex`y' = 2\cos x(-\sin x) = -2\sin x\cos x = -\sin 2x` },
        { text: "(e)", latex: tex`d'(t) = 3\cdot\tfrac{\pi}{6}\cos\left(\tfrac{\pi t}{6}\right) \Rightarrow d'(0) = \tfrac{\pi}{2} \approx 1.571 \text{ m/h}` },
      ],
      answer: "(a) **3e³ˣ**. (b) **2ˣ ln 2**. (c) **sin x + x cos x**. (d) **−sin 2x**. (e) **π/2 ≈ 1.571 m/h**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "slope-tracer",
      title: "Slope Tracer: eˣ and sin x",
      mission: "Trace the derivative of sin x and of eˣ. Which familiar curves appear?",
      challenges: [
        "Trace sin x from left to right. Which function does the traced slope follow?",
        "Where is the slope of sin x equal to 0? Where is it greatest?",
        "Trace eˣ. Why do the curve and its traced slope look identical?",
        "Trace ln x. What curve appears, and why does it shoot up near 0?",
      ],
      config: { startTab: "trace", fn: "sin" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-ln-implicit",
    title: "Logarithmic & Implicit Differentiation",
    teaser: "How do you find the slope of a curve that isn't written as y = …?",
    level: "core",
    tags: ["implicit differentiation", "natural logarithm", "ln x", "dy/dx", "circles", "tangent lines"],
    covers: [3],
    migratedFrom: "Implicit Differentiation",
    whyLearn: [
      {
        q: "How does a ship know its heading on a circular route?",
        a: "Sailing around a lighthouse on ⟦x^2 + y^2 = 25⟧ (km), implicit differentiation gives ⟦\\frac{dy}{dx} = -\\frac{x}{y}⟧. At (3, 4), the heading's slope is −3/4: perpendicular to the radius.",
      },
      {
        q: "What's the derivative of ln x?",
        a: "⟦\\frac{1}{x}⟧. The bigger x gets, the slower ln x grows, which is why log scales compress huge numbers.",
      },
      {
        q: "When do you need implicit differentiation?",
        a: "When x and y are tangled together (circles, ellipses, ⟦x^2 + xy + y^2 = 7⟧) and solving for y is awkward or impossible.",
      },
    ],
    coreMath: {
      summary:
        "⟦\\frac{d}{dx}\\ln x = \\frac{1}{x}⟧ (x > 0), and by the chain rule ⟦\\frac{d}{dx}\\ln g(x) = \\frac{g'(x)}{g(x)}⟧. For a relation not solved for y, use **implicit differentiation**: differentiate both sides with respect to x, treating y as a function of x (so ⟦\\frac{d}{dx}y^2 = 2y\\frac{dy}{dx}⟧ and ⟦\\frac{d}{dx}(xy) = y + x\\frac{dy}{dx}⟧), then collect the ⟦\\frac{dy}{dx}⟧ terms and solve.",
      formulas: [
        { label: "Natural log", latex: tex`\frac{d}{dx}\ln x = \frac{1}{x} \qquad \frac{d}{dx}\ln g(x) = \frac{g'(x)}{g(x)}` },
        { label: "Circle", latex: tex`x^2 + y^2 = 25 \Rightarrow 2x + 2y\frac{dy}{dx} = 0 \Rightarrow \frac{dy}{dx} = -\frac{x}{y}` },
        { label: "Mixed terms", latex: tex`x^2 + xy + y^2 = 7 \Rightarrow \frac{dy}{dx} = -\frac{2x + y}{x + 2y}` },
      ],
      keyIdeas: [
        "Every y term picks up a factor dy/dx when differentiated.",
        "Use the product rule on terms like xy.",
        "The slope formula usually contains both x and y; substitute the point.",
        "ln laws can simplify before differentiating: ln(x²) = 2 ln x.",
      ],
    },
    civilian: {
      title: "Sailing around a lighthouse",
      scenario:
        "A tour boat circles a lighthouse at a distance of 5 km: ⟦x^2 + y^2 = 25⟧ in km. Differentiating implicitly, ⟦2x + 2y\\,y' = 0⟧, so ⟦y' = -\\frac{x}{y}⟧. At (3, 4) the boat's heading has slope ⟦-\\frac{3}{4}⟧. The radius to that point has slope 4/3, and ⟦-\\frac{3}{4} \\times \\frac{4}{3} = -1⟧: the heading is always perpendicular to the line to the lighthouse, keeping the distance constant.",
      figures: [
        { label: "Route", value: "x² + y² = 25" },
        { label: "Slope at (3, 4)", value: "−3/4" },
        { label: "Radius slope", value: "4/3 (perpendicular)" },
      ],
      takeaway: "Implicit differentiation finds slopes on curves you can't easily write as y = f(x).",
    },
    careers: [
      { title: "Navigator", sector: "Marine & Aviation", description: "Computes headings along curved routes, where the direction of travel is the tangent to the path." },
      { title: "Economist", sector: "Finance", description: "Uses implicit differentiation on indifference curves to find trade-off rates between goods." },
      { title: "Acoustical Engineer", sector: "Engineering", description: "Differentiates logarithmic decibel formulas to see how loudness changes with intensity." },
    ],
    mathInAction: {
      problem:
        "(a) Differentiate ⟦y = \\ln(x^2 + 1)⟧ and ⟦y = x\\ln x⟧.\n(b) Find ⟦\\frac{dy}{dx}⟧ for ⟦x^2 + y^2 = 25⟧ and the slope at (3, 4).\n(c) Find the slope of ⟦x^2 + xy + y^2 = 7⟧ at (1, 2).",
      parts: ["ln derivatives", "Circle", "Mixed implicit"],
      steps: [
        { text: "(a) Chain rule; product rule.", latex: tex`\frac{2x}{x^2 + 1} \qquad \ln x + x\cdot\frac{1}{x} = \ln x + 1` },
        { text: "(b)", latex: tex`2x + 2yy' = 0 \Rightarrow y' = -\frac{x}{y} \Rightarrow y'(3, 4) = -\tfrac{3}{4}` },
        { text: "(c) Differentiate each term; xy needs the product rule.", latex: tex`2x + (y + xy') + 2yy' = 0 \Rightarrow y'(x + 2y) = -(2x + y)` },
        { text: "Substitute (1, 2).", latex: tex`y' = -\frac{2 + 2}{1 + 4} = -\tfrac{4}{5}` },
      ],
      answer: "(a) **2x/(x² + 1)** and **ln x + 1**. (b) **y′ = −x/y**, slope **−3/4**. (c) **−4/5**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Implicit Tangent Explorer",
      mission: "The blue curve is x² + xy + y² = 7. Move the point along the curve with the slider and see the tangent from the implicit formula dy/dx = −(2x + y)/(x + 2y).",
      challenges: [
        "Move to (1, 2). Is the tangent slope −4/5?",
        "Find a point where the tangent is horizontal. What's true about 2x + y there?",
        "Find where the tangent is vertical. What's true about x + 2y there?",
        "Edit the curve to x² + y² = 25 and the slope to −x/y. Check the slope at (3, 4).",
      ],
      expressions: [
        { id: "C", latex: "x^{2}+xy+y^{2}=7", color: "blue" },
        { id: "u", latex: "u=1.57", slider: { min: 0, max: 6.28, step: 0.01 } },
        { id: "X", latex: "X=\\sqrt{\\frac{7}{3}}\\cos u+\\sqrt{7}\\sin u" },
        { id: "Y", latex: "Y=\\sqrt{\\frac{7}{3}}\\cos u-\\sqrt{7}\\sin u" },
        { id: "P", latex: "\\left(X,Y\\right)", color: "red", label: "P", showLabel: true },
        { id: "m", latex: "m=-\\frac{2X+Y}{X+2Y}" },
        { id: "T", latex: "y=Y+m\\left(x-X\\right)", color: "orange", lineStyle: "DASHED" },
      ],
      bounds: { left: -5, right: 5, bottom: -4, top: 4 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-higher-order-derivatives",
    title: "Higher-Order Derivatives: Velocity, Acceleration & Jerk",
    teaser: "What's the difference between going fast and speeding up?",
    level: "core",
    tags: ["second derivative", "higher-order derivatives", "acceleration", "jerk", "velocity", "motion"],
    covers: [4],
    whyLearn: [
      {
        q: "What's the difference between speed and acceleration?",
        a: "Velocity is the first derivative of position: how fast you're moving. Acceleration is the second derivative: how fast your velocity is changing. A car cruising at 100 km/h has zero acceleration.",
      },
      {
        q: "What's “jerk” in physics?",
        a: "The third derivative of position: how quickly acceleration changes. Elevator and train designers limit jerk so passengers don't get jolted.",
      },
      {
        q: "Do second derivatives show up outside physics?",
        a: "Yes. Economists watch whether growth is speeding up or slowing down, which is the second derivative of output.",
      },
    ],
    coreMath: {
      summary:
        "Differentiating repeatedly gives **higher-order derivatives**: ⟦f''(x)⟧, ⟦f'''(x)⟧, …, also written ⟦\\frac{d^2y}{dx^2}⟧. For motion along a line: **position** s(t), **velocity** ⟦v(t) = s'(t)⟧, **acceleration** ⟦a(t) = v'(t) = s''(t)⟧, and **jerk** ⟦j(t) = s'''(t)⟧. Speed is |v|. An object **speeds up** when v and a have the same sign and **slows down** when they have opposite signs.",
      formulas: [
        { label: "Notation", latex: tex`f''(x) = \frac{d^2y}{dx^2} \qquad f'''(x) = \frac{d^3y}{dx^3}` },
        { label: "Motion", latex: tex`v(t) = s'(t) \qquad a(t) = s''(t) \qquad j(t) = s'''(t)` },
        { label: "Example", latex: tex`f(x) = x^4 - 2x^3 + 5:\ f' = 4x^3 - 6x^2,\ f'' = 12x^2 - 12x,\ f''' = 24x - 12` },
      ],
      keyIdeas: [
        "Each derivative of a polynomial lowers its degree by 1.",
        "For a ball in free fall, a = −9.8 m/s² is constant.",
        "Speeding up ⇔ v·a > 0; slowing down ⇔ v·a < 0.",
        "Higher derivatives of sin x cycle every four steps.",
      ],
    },
    civilian: {
      title: "A smooth elevator ride",
      scenario:
        "An elevator's height during the first seconds of a ride is ⟦s(t) = 0.5t^3⟧ m (0 ≤ t ≤ 2). Velocity ⟦v = 1.5t^2⟧, acceleration ⟦a = 3t⟧ and jerk ⟦j = 3⟧ m/s³. At t = 2, it's moving at 6 m/s and accelerating at 6 m/s² (more than half of g). Designers cap jerk around 1 to 2 m/s³ for comfort, so a real elevator would ramp up its acceleration more gently than this.",
      figures: [
        { label: "v(2)", value: "6 m/s" },
        { label: "a(2)", value: "6 m/s²" },
        { label: "Jerk", value: "3 m/s³" },
      ],
      takeaway: "Each derivative describes a different layer of motion, and passengers feel them all.",
    },
    careers: [
      { title: "Elevator Engineer", sector: "Construction", description: "Limits acceleration and jerk so rides are fast but comfortable." },
      { title: "Automotive Safety Engineer", sector: "Manufacturing", description: "Analyses deceleration and jerk in crash tests to design airbags and seatbelts." },
      { title: "Macroeconomist", sector: "Government & Finance", description: "Tracks whether economic growth is accelerating or slowing using second derivatives of output." },
    ],
    mathInAction: {
      problem:
        "(a) Find f′, f″ and f‴ for ⟦f(x) = x^4 - 2x^3 + 5⟧.\n(b) A particle moves with ⟦s(t) = t^3 - 6t^2 + 9t⟧ (m). Find v(t) and a(t).\n(c) Find v(1) and a(1). Is the particle speeding up or slowing down at t = 0.5?",
      parts: ["Repeated derivatives", "Motion", "Interpret"],
      steps: [
        { text: "(a)", latex: tex`f' = 4x^3 - 6x^2,\quad f'' = 12x^2 - 12x,\quad f''' = 24x - 12` },
        { text: "(b)", latex: tex`v(t) = 3t^2 - 12t + 9 \qquad a(t) = 6t - 12` },
        { text: "(c) v(1) = 3 − 12 + 9 = 0 (momentarily at rest); a(1) = −6 m/s²." },
        { text: "At t = 0.5: v = 0.75 − 6 + 9 = 3.75 > 0 and a = 3 − 12 = −9 < 0. Opposite signs: slowing down." },
      ],
      answer: "(a) **4x³ − 6x², 12x² − 12x, 24x − 12**. (b) **v = 3t² − 12t + 9**, **a = 6t − 12**. (c) **v(1) = 0**, **a(1) = −6 m/s²**; at t = 0.5 it is **slowing down**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "motion-lab",
      title: "Motion Lab: Ball Thrown Up",
      mission: "Play the motion and watch position, velocity and acceleration together. The arrows show the direction of velocity and acceleration at each moment.",
      challenges: [
        "Why is the acceleration graph flat for the thrown ball?",
        "Find the moment when the velocity is 0. Where is the ball?",
        "When is the ball speeding up? Check the signs of v and a.",
        "Switch to Mass on a spring. Where is the acceleration largest?",
      ],
      config: { preset: "ball" },
    },
  },
]
