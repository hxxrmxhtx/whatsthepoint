import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mhf4uUnit6Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-sums-products-functions",
    title: "Sums, Differences, Products & Quotients of Functions",
    teaser: "What ticket price earns a concert the most money?",
    level: "core",
    tags: ["combining functions", "sum of functions", "product of functions", "revenue", "profit", "domain"],
    covers: [0],
    whyLearn: [
      {
        q: "How do concert promoters pick a ticket price?",
        a: "Revenue is a product of two functions: price × attendance. Raising the price earns more per ticket but sells fewer. Multiplying the two functions shows the best balance.",
      },
      {
        q: "How is profit a combination of functions?",
        a: "Profit = revenue − cost: one function minus another. Graphing the difference shows exactly where you make money.",
      },
      {
        q: "Why does the domain sometimes shrink?",
        a: "A combined function only exists where both parts exist. And a quotient also can't divide by zero, so its domain can be smaller than either part's.",
      },
    ],
    coreMath: {
      summary:
        "Functions combine like numbers: ⟦(f + g)(x) = f(x) + g(x)⟧, ⟦(f - g)(x) = f(x) - g(x)⟧, ⟦(fg)(x) = f(x)g(x)⟧ and ⟦\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}⟧. The **domain** of a combination is the intersection of the domains of f and g; for a quotient, also exclude where ⟦g(x) = 0⟧. Graphically, add or multiply the y-values at each x. Real models are often combinations: **profit = revenue − cost**, **revenue = price × quantity**.",
      formulas: [
        { label: "Operations", latex: tex`(f \pm g)(x) = f(x) \pm g(x) \qquad (fg)(x) = f(x)g(x) \qquad \left(\tfrac{f}{g}\right)(x) = \tfrac{f(x)}{g(x)}` },
        { label: "Domain", latex: tex`D_{f+g} = D_{fg} = D_f \cap D_g \qquad D_{f/g} = D_f \cap D_g \setminus \{x : g(x) = 0\}` },
        { label: "Revenue", latex: tex`R(x) = (40 + 2x)(500 - 10x) = -20x^2 + 600x + 20\,000` },
      ],
      keyIdeas: [
        "Add graphs point by point: where one function is 0, the sum equals the other.",
        "A product is 0 wherever either factor is 0.",
        "Find the domain before simplifying a quotient.",
        "Combining functions is how most real-world models are built.",
      ],
    },
    civilian: {
      title: "Pricing concert tickets",
      scenario:
        "A local concert charges $40 and expects 500 fans. Each $2 increase loses 10 fans. After x increases, price is ⟦p(x) = 40 + 2x⟧ and attendance is ⟦q(x) = 500 - 10x⟧. Revenue is the product: ⟦R(x) = (40 + 2x)(500 - 10x) = -20x^2 + 600x + 20\\,000⟧. The vertex is at x = 15: a $70 ticket, 350 fans, and ⟦R = 70 \\times 350 = \\$24\\,500⟧, compared with $20 000 at the original price.",
      figures: [
        { label: "Price", value: "40 + 2x" },
        { label: "Attendance", value: "500 − 10x" },
        { label: "Best", value: "$70 × 350 = $24 500" },
      ],
      takeaway: "Multiplying two simple functions can model a complex trade-off.",
    },
    careers: [
      { title: "Pricing Analyst", sector: "Business", description: "Combines demand and price functions into revenue and profit models to set prices." },
      { title: "Event Promoter", sector: "Entertainment", description: "Balances ticket price against expected attendance to maximize revenue." },
      { title: "Environmental Scientist", sector: "Environment", description: "Adds pollution contributions from several sources to model total levels." },
    ],
    mathInAction: {
      problem:
        "Let ⟦f(x) = x^2 - 1⟧ and ⟦g(x) = \\sqrt{x + 2}⟧.\n(a) Find (f + g)(2) and (fg)(2).\n(b) State the domain of f + g and of f/g.\n(c) Where is (fg)(x) = 0?",
      parts: ["Evaluate", "Domains", "Zeros of the product"],
      steps: [
        { text: "(a) f(2) = 3 and g(2) = √4 = 2.", latex: tex`(f + g)(2) = 3 + 2 = 5 \qquad (fg)(2) = 3 \cdot 2 = 6` },
        { text: "(b) f is defined for all x; g needs x + 2 ≥ 0.", latex: tex`D_{f+g} = [-2, \infty)` },
        { text: "For f/g, also exclude g(x) = 0, which happens at x = −2.", latex: tex`D_{f/g} = (-2, \infty)` },
        { text: "(c) The product is 0 where f(x) = 0 or g(x) = 0 (within the domain).", latex: tex`x = -2,\ x = -1,\ x = 1` },
      ],
      answer: "(a) **5** and **6**. (b) f + g: **[−2, ∞)**; f/g: **(−2, ∞)**. (c) **x = −2, −1, 1**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Function Combiner",
      mission: "The dashed curves are f(x) = x² − 1 and g(x) = √(x + 2). Turn on their sum, difference, product and quotient, and check that each is defined only where it should be.",
      challenges: [
        "Turn on f + g. Check its value at x = 2.",
        "Turn on f·g. Where does it cross the x-axis? Why there?",
        "Turn on f/g. What happens near x = −2?",
        "Edit f to 40 + 2x and g to 500 − 10x and turn on f·g to see the concert revenue (zoom out).",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=x^{2}-1", color: "blue", lineStyle: "DASHED" },
        { id: "g", latex: "g\\left(x\\right)=\\sqrt{x+2}", color: "orange", lineStyle: "DASHED" },
        { id: "sum", latex: "y=f\\left(x\\right)+g\\left(x\\right)", color: "green", hidden: true },
        { id: "diff", latex: "y=f\\left(x\\right)-g\\left(x\\right)", color: "purple", hidden: true },
        { id: "prod", latex: "y=f\\left(x\\right)g\\left(x\\right)", color: "red", hidden: true },
        { id: "quot", latex: "y=\\frac{f\\left(x\\right)}{g\\left(x\\right)}", color: "black", hidden: true },
      ],
      bounds: { left: -3, right: 4, bottom: -3, top: 10 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-composition-functions",
    title: "Composition of Functions",
    teaser: "Does it matter whether a coupon is applied before or after tax?",
    level: "core",
    tags: ["composition", "f(g(x))", "order of operations", "domain of composite", "HST", "discounts"],
    covers: [0],
    whyLearn: [
      {
        q: "Should a $10 coupon be applied before or after HST?",
        a: "In Ontario, HST is 13%. On a $100 item, coupon then tax costs $101.70; tax then coupon costs $103.00. Composition order changes the answer.",
      },
      {
        q: "What does f(g(x)) mean?",
        a: "Feed x into g, then feed the result into f. It's a chain: the output of one machine becomes the input of the next.",
      },
      {
        q: "Where do chains of functions appear?",
        a: "Currency conversion then fees, temperature sensors then calibration, image filters stacked in an app: almost every real process is a composition.",
      },
    ],
    coreMath: {
      summary:
        "The **composition** ⟦(f \\circ g)(x) = f(g(x))⟧ applies g first, then f. In general ⟦f(g(x)) \\ne g(f(x))⟧: order matters. To find the equation, substitute the whole expression g(x) for x in f. The **domain** of ⟦f \\circ g⟧ is every x in the domain of g for which g(x) is in the domain of f. A function composed with its inverse gives x back: ⟦f(f^{-1}(x)) = x⟧.",
      formulas: [
        { label: "Definition", latex: tex`(f \circ g)(x) = f\big(g(x)\big)` },
        { label: "Example", latex: tex`f(x) = 2x + 3,\ g(x) = x^2 - 1:\quad f(g(x)) = 2x^2 + 1,\quad g(f(x)) = 4x^2 + 12x + 8` },
        { label: "Domain example", latex: tex`f(x) = \frac{1}{x - 3},\ g(x) = \sqrt{x - 1}:\quad f(g(x)) = \frac{1}{\sqrt{x - 1} - 3},\ x \ge 1,\ x \ne 10` },
      ],
      keyIdeas: [
        "Work from the inside out.",
        "Use brackets when substituting an expression.",
        "Check the inner function's domain first, then the outer function's restrictions.",
        "Decomposing a function (finding f and g) is a key calculus skill.",
      ],
    },
    civilian: {
      title: "Coupons and HST",
      scenario:
        "Ontario's HST is 13%, so tax is ⟦T(p) = 1.13p⟧. A $10 coupon is ⟦C(p) = p - 10⟧. On a $100 jacket: coupon first, then tax: ⟦T(C(100)) = 1.13(90) = \\$101.70⟧. Tax first, then coupon: ⟦C(T(100)) = 113 - 10 = \\$103.00⟧. A 20% discount ⟦D(p) = 0.8p⟧ is different: ⟦T(D(100)) = D(T(100)) = \\$90.40⟧, because multiplying by constants can be done in either order.",
      figures: [
        { label: "Coupon, then tax", value: "$101.70" },
        { label: "Tax, then coupon", value: "$103.00" },
        { label: "20% off with tax", value: "$90.40 either way" },
      ],
      takeaway: "In a composition, the order of the steps can change the result.",
    },
    careers: [
      { title: "Retail Systems Developer", sector: "Software", description: "Programs checkout systems that apply discounts, coupons and taxes in the legally required order." },
      { title: "Accountant", sector: "Finance", description: "Chains calculations like currency conversion, fees and taxes, where order affects the total." },
      { title: "Machine Learning Engineer", sector: "Tech", description: "Builds neural networks, which are long compositions of simple functions." },
    ],
    mathInAction: {
      problem:
        "Let ⟦f(x) = 2x + 3⟧ and ⟦g(x) = x^2 - 1⟧.\n(a) Find f(g(2)) and g(f(2)).\n(b) Find f(g(x)) and g(f(x)).\n(c) For ⟦h(x) = \\dfrac{1}{x - 3}⟧ and ⟦k(x) = \\sqrt{x - 1}⟧, find h(k(x)) and its domain.",
      parts: ["Evaluate", "Equations", "Domain"],
      steps: [
        { text: "(a) Inside first.", latex: tex`f(g(2)) = f(3) = 9 \qquad g(f(2)) = g(7) = 48` },
        { text: "(b) Substitute the whole inner function.", latex: tex`f(g(x)) = 2(x^2 - 1) + 3 = 2x^2 + 1` },
        { text: "Reverse the order.", latex: tex`g(f(x)) = (2x + 3)^2 - 1 = 4x^2 + 12x + 8` },
        { text: "(c) Compose, then find restrictions: k needs x ≥ 1; h needs k(x) ≠ 3, so √(x − 1) ≠ 3, x ≠ 10.", latex: tex`h(k(x)) = \frac{1}{\sqrt{x - 1} - 3},\quad \{x \ge 1,\ x \ne 10\}` },
      ],
      answer: "(a) **9** and **48**. (b) **f(g(x)) = 2x² + 1**, **g(f(x)) = 4x² + 12x + 8**. (c) **1/(√(x − 1) − 3)**, domain **x ≥ 1, x ≠ 10**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Composition Order Tester",
      mission: "Blue is f(g(x)) and orange is g(f(x)). Edit f and g and see when the two orders agree and when they don't.",
      challenges: [
        "With f(x) = 2x + 3 and g(x) = x² − 1, read f(g(2)) and g(f(2)) from the graphs.",
        "Change to f(x) = 1.13x (tax) and g(x) = x − 10 (coupon). Which curve is higher, and by how much?",
        "Change g to 0.8x (discount). Why do the curves now coincide?",
        "Find two functions (not inverses) whose compositions are equal in both orders.",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=2x+3", hidden: true },
        { id: "g", latex: "g\\left(x\\right)=x^{2}-1", hidden: true },
        { id: "fg", latex: "y=f\\left(g\\left(x\\right)\\right)", color: "blue" },
        { id: "gf", latex: "y=g\\left(f\\left(x\\right)\\right)", color: "orange", lineStyle: "DASHED" },
        { id: "a", latex: "a=2", slider: { min: -4, max: 4, step: 0.5 } },
        { id: "P1", latex: "\\left(a,f\\left(g\\left(a\\right)\\right)\\right)", color: "blue", label: "f(g(a))", showLabel: true },
        { id: "P2", latex: "\\left(a,g\\left(f\\left(a\\right)\\right)\\right)", color: "orange", label: "g(f(a))", showLabel: true },
      ],
      bounds: { left: -5, right: 5, bottom: -5, top: 60 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-combined-function-behaviour",
    title: "Behaviour of Combined Functions",
    teaser: "How does a car's suspension settle after hitting a pothole?",
    level: "core",
    tags: ["combined functions", "damped oscillation", "sum of sinusoids", "envelope", "beats", "product of functions"],
    covers: [1],
    whyLearn: [
      {
        q: "What shape does a car bounce in after a pothole?",
        a: "A damped oscillation: a cosine wave multiplied by a shrinking exponential, like ⟦8e^{-0.8t}\\cos(4\\pi t)⟧. The bounce is 8 cm at first, about 3.6 cm after 1 s and under 1 cm after 3 s.",
      },
      {
        q: "Why do two nearly identical notes sound like they pulse?",
        a: "Adding two sinusoids with close frequencies gives a wave inside a slowly changing envelope. Musicians hear the pulses as beats and use them to tune.",
      },
      {
        q: "How can you predict the shape of a combination?",
        a: "In a product, one factor often acts as an envelope that the other wiggles inside. In a sum, one function often acts as a midline the other oscillates around.",
      },
    ],
    coreMath: {
      summary:
        "Combinations of different function types have recognisable shapes. A **sum** like ⟦y = x + \\sin x⟧ oscillates around the line y = x. A **product** like ⟦y = x\\sin x⟧ oscillates between the **envelope** curves ⟦y = \\pm x⟧. A **damped oscillation** ⟦y = Ae^{-kt}\\cos(\\omega t)⟧ wiggles inside ⟦\\pm Ae^{-kt}⟧, which shrinks toward 0. Two sinusoids with nearby frequencies sum to **beats**: ⟦\\sin a + \\sin b = 2\\sin\\frac{a + b}{2}\\cos\\frac{a - b}{2}⟧.",
      formulas: [
        { label: "Sum around a midline", latex: tex`y = x + \sin x` },
        { label: "Damped oscillation", latex: tex`y = Ae^{-kt}\cos(\omega t),\quad -Ae^{-kt} \le y \le Ae^{-kt}` },
        { label: "Beats", latex: tex`\sin a + \sin b = 2\sin\frac{a + b}{2}\cos\frac{a - b}{2}` },
      ],
      keyIdeas: [
        "Identify which part sets the trend and which part oscillates.",
        "Envelope curves touch the graph where the oscillating factor equals ±1.",
        "The zeros of a product include the zeros of each factor.",
        "Domain restrictions carry over from every part.",
      ],
    },
    civilian: {
      title: "Hitting a pothole",
      scenario:
        "After a car hits a pothole, its body bounces with displacement ⟦y = 8e^{-0.8t}\\cos(4\\pi t)⟧ cm, t in seconds. The cosine part makes it bounce twice a second; the exponential envelope ⟦\\pm 8e^{-0.8t}⟧ shrinks the bounces. After 1 s the maximum bounce is ⟦8e^{-0.8} \\approx 3.6⟧ cm; after 3 s it's ⟦8e^{-2.4} \\approx 0.73⟧ cm. Worn shock absorbers lower the damping constant 0.8, so the bouncing lasts longer.",
      figures: [
        { label: "Model", value: "8e^(−0.8t) cos(4πt)" },
        { label: "Bounce at 1 s", value: "≈ 3.6 cm" },
        { label: "Bounce at 3 s", value: "≈ 0.73 cm" },
      ],
      takeaway: "Multiplying a wave by a decaying function models anything that vibrates and settles.",
    },
    careers: [
      { title: "Automotive Engineer", sector: "Manufacturing", description: "Tunes suspension damping so bounces die out quickly without making the ride harsh." },
      { title: "Musical Instrument Technician", sector: "Music", description: "Uses beats between two tones to tune pianos and guitars precisely." },
      { title: "Seismic Engineer", sector: "Construction", description: "Designs buildings with dampers so earthquake vibrations decay quickly." },
    ],
    mathInAction: {
      problem:
        "(a) For ⟦y = 8e^{-0.8t}\\cos(4\\pi t)⟧, state the envelope curves and find the envelope height at t = 1 and t = 3.\n(b) Describe the graph of ⟦y = x\\sin x⟧ and state where it touches its envelopes for 0 ≤ x ≤ 2π.\n(c) Describe ⟦y = x + \\sin x⟧ for large x.",
      parts: ["Damped oscillation", "Product envelope", "Sum around a line"],
      steps: [
        { text: "(a) The cosine factor is between −1 and 1.", latex: tex`y = \pm 8e^{-0.8t}:\quad 8e^{-0.8} \approx 3.59,\quad 8e^{-2.4} \approx 0.73 \text{ cm}` },
        { text: "(b) x sin x oscillates between y = x and y = −x with growing amplitude. It touches y = x where sin x = 1 and y = −x where sin x = −1.", latex: tex`x = \tfrac{\pi}{2} \text{ (on } y = x\text{)},\quad x = \tfrac{3\pi}{2} \text{ (on } y = -x\text{)}` },
        { text: "(c) The sine part stays between −1 and 1, so the graph wiggles within 1 unit of the line y = x and follows its upward trend." },
      ],
      answer: "(a) **y = ±8e^(−0.8t)**; about **3.59 cm** and **0.73 cm**. (b) Oscillates between **y = ±x**, touching at **π/2** and **3π/2**. (c) Wiggles around **y = x**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "wave-mixer",
      title: "Wave Mixer: Beats",
      mission: "Two notes with close frequencies add to a wave with a pulsing envelope. Tune the second string until the beats disappear.",
      challenges: [
        "With frequencies 20 and 18, count the beats per second. Does it match |20 − 18|?",
        "Tune the second string to 19.5. What happens to the beats?",
        "Make the frequencies equal. Explain the result using the sum-to-product identity.",
        "Switch to Noise cancelling and find the phase shift that gives complete silence.",
      ],
      config: { startTab: "beats" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-rates-of-change-context",
    title: "Rates of Change in Context",
    teaser: "When is a medicine entering your bloodstream fastest, and when is it leaving?",
    level: "core",
    tags: ["rates of change", "average rate", "instantaneous rate", "concentration", "peak", "interpretation"],
    covers: [2],
    whyLearn: [
      {
        q: "How do doctors know when a drug is doing the most?",
        a: "They look at the concentration and its rate of change. For ⟦C(t) = -0.1t^3 + 1.2t^2⟧, the level rises at about 4.8 mg/L per hour at t = 4, peaks at t = 8, and falls at about 6 mg/L per hour at t = 10.",
      },
      {
        q: "What does a negative rate mean?",
        a: "The quantity is decreasing. In a drug model, it means the body is clearing the medicine faster than it's being absorbed.",
      },
      {
        q: "What does a rate of zero tell you?",
        a: "That the quantity is momentarily not changing: usually a peak or a valley. The drug's maximum concentration happens exactly when its rate of change is 0.",
      },
    ],
    coreMath: {
      summary:
        "Interpreting rates of change in context means attaching **units** (output per input) and **meaning** (increasing, decreasing, peaking). The **average rate** over [a, b] summarises the change across an interval; the **instantaneous rate** describes one moment. A positive rate means increasing, a negative rate decreasing, and a zero rate a possible max or min. Compare rates at several times to see whether change is speeding up or slowing down.",
      formulas: [
        { label: "Average rate", latex: tex`\frac{C(4) - C(0)}{4 - 0} = \frac{12.8}{4} = 3.2 \text{ mg/L per h}` },
        { label: "Instantaneous estimate", latex: tex`\frac{C(4.001) - C(4)}{0.001} \approx 4.8 \text{ mg/L per h}` },
        { label: "Peak", latex: tex`\text{rate} = 0 \text{ at } t = 8,\quad C(8) = 25.6 \text{ mg/L}` },
      ],
      keyIdeas: [
        "Always state units with a rate.",
        "Use h on both sides (or a tiny h) for accurate estimates.",
        "The largest rate isn't at the largest value.",
        "Describe what the rate means for the situation, not just its number.",
      ],
    },
    civilian: {
      title: "A medicine's journey",
      scenario:
        "After a dose, the medicine concentration in a patient's blood is ⟦C(t) = -0.1t^3 + 1.2t^2⟧ mg/L, t hours later (valid for 0 ≤ t ≤ 12). Over the first 4 hours it rises an average of 3.2 mg/L per hour, but at t = 4 it's rising at about 4.8 mg/L per hour. It peaks at 25.6 mg/L at t = 8, when the rate is 0. At t = 10 the level is 20 mg/L and falling at about 6 mg/L per hour as the body clears it.",
      figures: [
        { label: "At t = 4", value: "rising ≈ 4.8 mg/L/h" },
        { label: "At t = 8", value: "peak 25.6 mg/L" },
        { label: "At t = 10", value: "falling ≈ 6 mg/L/h" },
      ],
      takeaway: "The sign and size of a rate tell the story of what's happening at each moment.",
    },
    careers: [
      { title: "Clinical Pharmacologist", sector: "Health Care", description: "Studies how fast drug levels rise and fall to set dose timing and avoid dangerous peaks." },
      { title: "Hydrologist", sector: "Environment", description: "Tracks how quickly river levels rise during storms to issue flood warnings." },
      { title: "Supply Chain Analyst", sector: "Business", description: "Monitors how fast inventory is used and restocked to prevent shortages." },
    ],
    mathInAction: {
      problem:
        "For ⟦C(t) = -0.1t^3 + 1.2t^2⟧ (mg/L, t in hours):\n(a) Find the average rate of change from t = 0 to t = 4.\n(b) Estimate the instantaneous rates at t = 4 and t = 10.\n(c) The concentration peaks when the rate is 0. Verify that this happens at t = 8.\n(d) Interpret the rate at t = 10.",
      parts: ["Average rate", "Instantaneous rates", "Peak", "Interpret"],
      steps: [
        { text: "(a) C(0) = 0 and C(4) = −6.4 + 19.2 = 12.8.", latex: tex`\frac{12.8 - 0}{4} = 3.2 \text{ mg/L per h}` },
        { text: "(b) Difference quotients with h = 0.001.", latex: tex`t = 4:\ \approx 4.8 \qquad t = 10:\ \approx -6.0 \text{ mg/L per h}` },
        { text: "(c) Estimate the rate at t = 8 with h = ±0.001: both are about 0. C(8) = −51.2 + 76.8 = 25.6 mg/L, the peak." },
        { text: "(d) At 10 h the concentration is 20 mg/L and falling by about 6 mg/L each hour: the body is clearing the drug." },
      ],
      answer: "(a) **3.2 mg/L per h**. (b) **≈ 4.8** and **≈ −6.0 mg/L per h**. (c) Rate ≈ 0 at **t = 8**, peak **25.6 mg/L**. (d) Falling **about 6 mg/L each hour**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "rate-lab",
      title: "Rate of Change Lab: Medicine",
      mission: "Explore the medicine model. Find where the concentration rises fastest, where it peaks and how quickly it's cleared.",
      challenges: [
        "At t = 4, shrink h to 0.001. Is the rate about 4.8 mg/L per hour?",
        "Find the time when the rate is 0. What is the concentration then?",
        "Find the time when the concentration rises fastest (the steepest secant).",
        "At t = 10, is the rate positive or negative? What does that mean for the patient?",
      ],
      config: { fn: "medicine", a: 4 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-derivative-preview",
    title: "From Difference Quotients to the Derivative",
    teaser: "How does your car's speedometer know your speed from the odometer?",
    level: "core",
    tags: ["derivative", "difference quotient", "limit", "slope function", "calculus preview", "instantaneous rate"],
    covers: [3],
    whyLearn: [
      {
        q: "How does a speedometer relate to an odometer?",
        a: "The odometer tracks distance; the speedometer shows its instantaneous rate of change. Speed is the derivative of distance with respect to time.",
      },
      {
        q: "What happens if you compute the slope at every point?",
        a: "You get a new function, the slope function, or derivative. For ⟦f(x) = x^2⟧ it turns out to be ⟦2x⟧: the slope at x = 3 is 6.",
      },
      {
        q: "Why is this such a big deal?",
        a: "Derivatives power physics, engineering, economics and AI training. MCV4U is built on this one idea.",
      },
    ],
    coreMath: {
      summary:
        "The **difference quotient** ⟦\\frac{f(a + h) - f(a)}{h}⟧ gives the slope of a secant. Simplifying it algebraically before letting h → 0 gives the exact **instantaneous rate**: for ⟦f(x) = x^2⟧, ⟦\\frac{(a + h)^2 - a^2}{h} = 2a + h \\to 2a⟧. Doing this for every a produces the **derivative** ⟦f'(x)⟧, a function that gives the slope of the tangent at each point.",
      formulas: [
        { label: "Difference quotient", latex: tex`\frac{f(a + h) - f(a)}{h}` },
        { label: "For x²", latex: tex`\frac{(a + h)^2 - a^2}{h} = \frac{2ah + h^2}{h} = 2a + h \to 2a` },
        { label: "For x³", latex: tex`\frac{(a + h)^3 - a^3}{h} = 3a^2 + 3ah + h^2 \to 3a^2` },
      ],
      keyIdeas: [
        "Simplify the quotient first; you can't just substitute h = 0 at the start.",
        "The derivative of a quadratic is linear; of a cubic, quadratic.",
        "Where the derivative is 0, the original has a horizontal tangent.",
        "Positive derivative: increasing. Negative: decreasing.",
      ],
    },
    civilian: {
      title: "Speedometer from odometer",
      scenario:
        "A car accelerating from rest on an on-ramp covers ⟦s(t) = 2t^2⟧ metres in t seconds. Its difference quotient is ⟦\\frac{2(t + h)^2 - 2t^2}{h} = 4t + 2h⟧, which approaches ⟦4t⟧. So the speed at time t is ⟦4t⟧ m/s. At t = 5 s it has gone 50 m and is moving at 20 m/s, or 72 km/h: exactly what the speedometer shows.",
      figures: [
        { label: "Distance", value: "s(t) = 2t² m" },
        { label: "Speed", value: "4t m/s" },
        { label: "At t = 5 s", value: "20 m/s = 72 km/h" },
      ],
      takeaway: "Shrinking the difference quotient turns a distance formula into a speed formula.",
    },
    careers: [
      { title: "Aerospace Engineer", sector: "Aerospace", description: "Uses derivatives to relate a rocket's position, velocity and acceleration for guidance." },
      { title: "Machine Learning Engineer", sector: "Tech", description: "Trains AI models by following derivatives (gradients) downhill to reduce error." },
      { title: "Economist", sector: "Finance", description: "Uses marginal cost and marginal revenue, which are derivatives, to make production decisions." },
    ],
    mathInAction: {
      problem:
        "(a) Simplify the difference quotient for ⟦f(x) = x^2⟧ at x = a and find the slope at a = 3.\n(b) Do the same for ⟦g(x) = x^3⟧ at a = 2.\n(c) For ⟦s(t) = 2t^2⟧, find the speed at t = 5 s in km/h.",
      parts: ["x²", "x³", "Speed"],
      steps: [
        { text: "(a) Expand and simplify.", latex: tex`\frac{a^2 + 2ah + h^2 - a^2}{h} = 2a + h \to 2a \quad\Rightarrow\quad \text{slope at } 3 = 6` },
        { text: "(b)", latex: tex`\frac{a^3 + 3a^2h + 3ah^2 + h^3 - a^3}{h} = 3a^2 + 3ah + h^2 \to 3a^2 = 12` },
        { text: "(c) Difference quotient → 4t.", latex: tex`s'(5) = 4(5) = 20 \text{ m/s} = 20 \times 3.6 = 72 \text{ km/h}` },
      ],
      answer: "(a) **2a + h → 2a**; slope **6**. (b) **3a² + 3ah + h² → 3a²**; slope **12**. (c) **72 km/h**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Building the Slope Function",
      mission: "The blue curve is f(x). The orange dots plot the secant slope (f(x + h) − f(x))/h at many x-values. Shrink h and watch the dots line up into the derivative.",
      challenges: [
        "With f(x) = x², shrink h toward 0. What line do the orange dots form?",
        "Change f to x³. What curve do the dots form now?",
        "Where are the orange dots on the x-axis? What does f look like there?",
        "Change f to sin x. Which familiar function do the dots trace?",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=x^{2}", color: "blue" },
        { id: "h", latex: "h=1", slider: { min: 0.01, max: 2, step: 0.01 } },
        { id: "A", latex: "A=\\left[-4,-3.75,...,4\\right]" },
        { id: "dots", latex: "\\left(A,\\frac{f\\left(A+h\\right)-f\\left(A\\right)}{h}\\right)", color: "orange" },
        { id: "a", latex: "a=1", slider: { min: -4, max: 4, step: 0.25 } },
        { id: "sec", latex: "y=f\\left(a\\right)+\\frac{f\\left(a+h\\right)-f\\left(a\\right)}{h}\\left(x-a\\right)", color: "red", lineStyle: "DASHED" },
      ],
      bounds: { left: -5, right: 5, bottom: -8, top: 12 },
    },
  },
]
