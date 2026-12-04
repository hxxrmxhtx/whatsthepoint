import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcv4uEnrichedTopics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-riemann-ftc",
    title: "Riemann Sums, Integrals & the Fundamental Theorem",
    teaser: "If your speedometer is all you have, how far did you drive?",
    level: "enriched",
    tags: ["integration", "Riemann sums", "area under a curve", "definite integral", "Fundamental Theorem of Calculus", "antiderivative"],
    covers: [0],
    migratedFrom: "Integration & Area Under a Curve",
    whyLearn: [
      {
        q: "How can you find distance from a speed graph?",
        a: "Distance is the area under the velocity curve. A car with ⟦v = 3t^2⟧ m/s for 4 seconds covers ⟦\\int_0^4 3t^2\\,dt = 64⟧ m.",
      },
      {
        q: "How do you find the area under a curve?",
        a: "Slice it into thin rectangles and add their areas (a Riemann sum). As the rectangles get thinner, the sum approaches the exact area: the definite integral.",
      },
      {
        q: "What does the Fundamental Theorem of Calculus say?",
        a: "Integration and differentiation undo each other. To find an exact area, find an antiderivative F and compute F(b) − F(a): no rectangles needed.",
      },
    ],
    coreMath: {
      summary:
        "A **Riemann sum** approximates the area under ⟦y = f(x)⟧ on [a, b] with n rectangles of width ⟦\\Delta x = \\frac{b - a}{n}⟧: ⟦\\sum f(x_i^*)\\Delta x⟧, using left, right or midpoint heights. The **definite integral** is the limit as n → ∞: ⟦\\int_a^b f(x)\\,dx⟧. The **Fundamental Theorem of Calculus** (FTC): if ⟦F' = f⟧, then ⟦\\int_a^b f(x)\\,dx = F(b) - F(a)⟧. Antiderivatives reverse the power rule: ⟦\\int x^n\\,dx = \\frac{x^{n+1}}{n + 1} + C⟧ (n ≠ −1).",
      formulas: [
        { label: "Riemann sum", latex: tex`\sum_{i=1}^{n} f(x_i^*)\,\Delta x,\quad \Delta x = \frac{b - a}{n}` },
        { label: "FTC", latex: tex`\int_a^b f(x)\,dx = F(b) - F(a),\quad F' = f` },
        { label: "Power rule for integrals", latex: tex`\int x^n\,dx = \frac{x^{n+1}}{n + 1} + C \quad (n \ne -1)` },
      ],
      keyIdeas: [
        "For an increasing function, left sums underestimate and right sums overestimate.",
        "Area below the x-axis counts as negative in a definite integral.",
        "Integrating a rate gives the total change.",
        "Midpoint sums are usually more accurate than left or right sums.",
      ],
    },
    civilian: {
      title: "Distance from a speedometer",
      scenario:
        "A car accelerates from a stop with velocity ⟦v(t) = 3t^2⟧ m/s for 4 seconds. The distance travelled is the area under the velocity graph: ⟦\\int_0^4 3t^2\\,dt = [t^3]_0^4 = 64⟧ m. A rough estimate with four 1-second rectangles using left endpoints gives ⟦3(0 + 1 + 4 + 9) = 42⟧ m (too low); right endpoints give ⟦3(1 + 4 + 9 + 16) = 90⟧ m (too high). The exact answer sits between.",
      figures: [
        { label: "Left sum (n = 4)", value: "42 m" },
        { label: "Right sum (n = 4)", value: "90 m" },
        { label: "Exact (FTC)", value: "64 m" },
      ],
      takeaway: "Integrating a rate adds up all the small changes into a total.",
    },
    careers: [
      { title: "Civil Engineer", sector: "Infrastructure", description: "Integrates flow rates to find total water volumes in reservoirs and storm drains." },
      { title: "Pharmacologist", sector: "Health Science", description: "Integrates drug concentration over time to measure total exposure (the area under the curve)." },
      { title: "Energy Analyst", sector: "Utilities", description: "Integrates power use over time to calculate total energy consumed in kilowatt-hours." },
    ],
    mathInAction: {
      problem:
        "(a) Estimate ⟦\\int_0^2 x^2\\,dx⟧ with n = 4 rectangles using left, right and midpoint sums.\n(b) Find the exact value with the FTC.\n(c) Evaluate ⟦\\int_1^3 (2x + 1)\\,dx⟧.",
      parts: ["Riemann sums", "Exact value", "Another integral"],
      steps: [
        { text: "(a) Δx = 0.5. Left: heights at 0, 0.5, 1, 1.5. Right: 0.5, 1, 1.5, 2. Midpoint: 0.25, 0.75, 1.25, 1.75.", latex: tex`L_4 = 1.75,\quad R_4 = 3.75,\quad M_4 = 2.625` },
        { text: "(b) Antiderivative ⟦\\frac{x^3}{3}⟧.", latex: tex`\int_0^2 x^2\,dx = \frac{8}{3} - 0 \approx 2.667` },
        { text: "(c) Antiderivative ⟦x^2 + x⟧.", latex: tex`[x^2 + x]_1^3 = (9 + 3) - (1 + 1) = 10` },
      ],
      answer: "(a) **1.75, 3.75, 2.625**. (b) **8/3 ≈ 2.667** (the midpoint sum is closest). (c) **10**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Riemann Rectangle Builder",
      mission: "The blue curve is f(x) and the orange rectangles approximate the area from a to b. Change the number of rectangles n and where each height is measured (0 = left, 0.5 = midpoint, 1 = right).",
      challenges: [
        "With f(x) = x², a = 0, b = 2, n = 4, compare the left, midpoint and right sums with 8/3.",
        "Increase n to 50. How close is the right sum to 8/3?",
        "Change f to 3x² and b to 4. Does the sum approach 64?",
        "Find a function where the left sum is larger than the right sum. What property does it have?",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=x^{2}", color: "blue" },
        { id: "a", latex: "a=0", slider: { min: -2, max: 2, step: 0.5 } },
        { id: "b", latex: "b=2", slider: { min: 0.5, max: 4, step: 0.5 } },
        { id: "n", latex: "n=4", slider: { min: 1, max: 50, step: 1 } },
        { id: "k", latex: "k=0", slider: { min: 0, max: 1, step: 0.5 } },
        { id: "w", latex: "w=\\frac{b-a}{n}" },
        { id: "X", latex: "X=a+w\\cdot\\left[0,...,n-1\\right]" },
        { id: "rects", latex: "\\operatorname{polygon}\\left(\\left(X,0\\right),\\left(X,f\\left(X+kw\\right)\\right),\\left(X+w,f\\left(X+kw\\right)\\right),\\left(X+w,0\\right)\\right)", color: "orange" },
        { id: "S", latex: "S=w\\cdot\\operatorname{total}\\left(f\\left(X+kw\\right)\\right)" },
        { id: "I", latex: "I=\\int_{a}^{b}f\\left(x\\right)dx" },
      ],
      bounds: { left: -1, right: 4.5, bottom: -1, top: 6 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-differential-equations",
    title: "Differential Equations & Slope Fields",
    teaser: "How long until a hot coffee is cool enough to drink, from a rule about its rate alone?",
    level: "enriched",
    tags: ["differential equations", "separable", "slope fields", "Newton's law of cooling", "exponential growth", "initial value problem"],
    covers: [3],
    whyLearn: [
      {
        q: "Can you predict a whole curve from a rule about its slope?",
        a: "Yes. “Coffee cools at a rate proportional to how much hotter it is than the room” is a differential equation. Solving it gives ⟦T = 20 + 70e^{-0.05t}⟧, which is drinkable (60°C) after about 11 minutes.",
      },
      {
        q: "What's a slope field?",
        a: "Tiny line segments showing the slope a solution would have at each point. Follow the arrows from any starting point and you trace a solution curve.",
      },
      {
        q: "Where are differential equations used?",
        a: "Everywhere things change: populations, epidemics, circuits, chemical reactions, climate, finance and spacecraft trajectories.",
      },
    ],
    coreMath: {
      summary:
        "A **differential equation** relates a function to its derivatives, e.g. ⟦\\frac{dy}{dt} = ky⟧. **Separable** equations can be rearranged as ⟦g(y)\\,dy = h(t)\\,dt⟧ and integrated on both sides. ⟦\\frac{dy}{dt} = ky⟧ gives exponential growth or decay ⟦y = y_0e^{kt}⟧. **Newton's law of cooling** ⟦\\frac{dT}{dt} = -k(T - T_s)⟧ gives ⟦T = T_s + (T_0 - T_s)e^{-kt}⟧. A **slope field** shows the slope at each point; solution curves follow it, and an **initial condition** picks one curve.",
      formulas: [
        { label: "Exponential model", latex: tex`\frac{dy}{dt} = ky \Rightarrow y = y_0e^{kt}` },
        { label: "Newton's law of cooling", latex: tex`\frac{dT}{dt} = -k(T - T_s) \Rightarrow T = T_s + (T_0 - T_s)e^{-kt}` },
        { label: "Separation", latex: tex`\int\frac{dy}{y} = \int k\,dt \Rightarrow \ln|y| = kt + C` },
      ],
      keyIdeas: [
        "A differential equation has a family of solutions; the initial condition picks one.",
        "Check a solution by substituting it back into the equation.",
        "Equilibrium solutions are where the derivative is 0 (e.g. T = room temperature).",
        "Slope fields show long-term behaviour without solving.",
      ],
    },
    civilian: {
      title: "Waiting for coffee to cool",
      scenario:
        "Coffee at 90°C sits in a 20°C room. It cools at a rate proportional to the temperature difference: ⟦\\frac{dT}{dt} = -0.05(T - 20)⟧ per minute. Separating and integrating gives ⟦T(t) = 20 + 70e^{-0.05t}⟧. After 10 minutes it's about 62.5°C. It reaches a comfortable 60°C when ⟦70e^{-0.05t} = 40⟧: ⟦t = \\frac{\\ln(7/4)}{0.05} \\approx 11.2⟧ minutes. The equilibrium T = 20 is the horizontal line all solutions approach.",
      figures: [
        { label: "Rule", value: "dT/dt = −0.05(T − 20)" },
        { label: "At 10 min", value: "≈ 62.5°C" },
        { label: "60°C at", value: "≈ 11.2 min" },
      ],
      takeaway: "A rule about the rate of change determines the whole future, once you know where you start.",
    },
    careers: [
      { title: "Epidemiologist", sector: "Public Health", description: "Builds differential-equation models (like SIR models) to forecast how diseases spread." },
      { title: "Climate Modeller", sector: "Environment", description: "Solves huge systems of differential equations to project temperature and ocean changes." },
      { title: "Aerospace Engineer", sector: "Aerospace", description: "Integrates equations of motion to plan spacecraft trajectories." },
    ],
    mathInAction: {
      problem:
        "(a) Solve ⟦\\frac{dy}{dt} = 0.03y⟧ with y(0) = 500.\n(b) Solve ⟦\\frac{dT}{dt} = -0.05(T - 20)⟧ with T(0) = 90.\n(c) When does the coffee in (b) reach 60°C?",
      parts: ["Exponential growth", "Cooling", "Solve for time"],
      steps: [
        { text: "(a) Separate: ⟦\\frac{dy}{y} = 0.03\\,dt⟧. Integrate: ln y = 0.03t + C.", latex: tex`y = 500e^{0.03t}` },
        { text: "(b) Let u = T − 20: ⟦\\frac{du}{dt} = -0.05u⟧, so ⟦u = u_0e^{-0.05t}⟧ with u₀ = 70.", latex: tex`T(t) = 20 + 70e^{-0.05t}` },
        { text: "(c)", latex: tex`70e^{-0.05t} = 40 \Rightarrow t = \frac{\ln(70/40)}{0.05} \approx 11.2 \text{ min}` },
      ],
      answer: "(a) **y = 500e^(0.03t)**. (b) **T = 20 + 70e^(−0.05t)**. (c) **≈ 11.2 minutes**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Cooling Slope Field",
      mission: "Each short segment shows the cooling rate at that time and temperature. Move the starting temperature T₀ and watch the solution curve follow the field toward the room temperature.",
      challenges: [
        "With T₀ = 90, where does the solution cross 60°C? Does it match 11.2 minutes?",
        "Set T₀ = 5 (a cold drink). Does the field still guide it to 20°C?",
        "Set T₀ = 20. Why is the solution a flat line?",
        "Increase k. How do the slope segments change?",
      ],
      expressions: [
        { id: "k", latex: "k=0.05", slider: { min: 0.01, max: 0.2, step: 0.01 } },
        { id: "Ts", latex: "T_{s}=20", slider: { min: 0, max: 40, step: 1 } },
        { id: "T0", latex: "T_{0}=90", slider: { min: 0, max: 100, step: 1 } },
        { id: "G", latex: "G=\\left[\\left(i,j\\right)\\operatorname{for}i=\\left[0,5,...,60\\right],j=\\left[0,10,...,100\\right]\\right]", hidden: true },
        { id: "M", latex: "M=-k\\left(G.y-T_{s}\\right)" },
        { id: "field", latex: "\\left(G.x+\\frac{1.5\\left(2t-1\\right)}{\\sqrt{1+M^{2}}},G.y+\\frac{1.5\\left(2t-1\\right)M}{\\sqrt{1+M^{2}}}\\right)", color: "black" },
        { id: "sol", latex: "y=T_{s}+\\left(T_{0}-T_{s}\\right)e^{-kx}\\left\\{x\\ge0\\right\\}", color: "blue" },
        { id: "drink", latex: "y=60", color: "green", lineStyle: "DASHED" },
      ],
      bounds: { left: -3, right: 63, bottom: -5, top: 105 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-linearization-lhopital",
    title: "Linearization, L'Hôpital's Rule & the Mean Value Theorem",
    teaser: "Why can a pendulum clock assume sin θ ≈ θ and still keep good time?",
    level: "enriched",
    tags: ["linearization", "tangent line approximation", "L'Hôpital's rule", "Mean Value Theorem", "small-angle approximation", "limits"],
    covers: [4],
    whyLearn: [
      {
        q: "Why do physicists replace sin θ with θ?",
        a: "Near 0, the tangent line to sin θ is y = θ. For small swings (sin 0.1 = 0.0998), the error is tiny, and the simpler equation is easy to solve. This is linearization.",
      },
      {
        q: "How do you find limits like ⟦\\frac{e^x - 1}{x}⟧ at 0?",
        a: "L'Hôpital's rule: for 0/0 forms, take the derivatives of the top and bottom separately: ⟦\\frac{e^x}{1} \\to 1⟧.",
      },
      {
        q: "What does the Mean Value Theorem guarantee?",
        a: "If you average 100 km/h on a trip, at some instant your speedometer read exactly 100 km/h. Some speed-enforcement systems rely on this idea with timed checkpoints.",
      },
    ],
    coreMath: {
      summary:
        "**Linearization**: near x = a, ⟦f(x) \\approx L(x) = f(a) + f'(a)(x - a)⟧, the tangent line. It gives quick, accurate estimates for x close to a. **L'Hôpital's rule**: if ⟦\\lim\\frac{f}{g}⟧ is of the form 0/0 or ∞/∞, then ⟦\\lim\\frac{f(x)}{g(x)} = \\lim\\frac{f'(x)}{g'(x)}⟧ (if the latter exists). **Mean Value Theorem** (MVT): if f is continuous on [a, b] and differentiable on (a, b), some c in (a, b) has ⟦f'(c) = \\frac{f(b) - f(a)}{b - a}⟧.",
      formulas: [
        { label: "Linearization", latex: tex`L(x) = f(a) + f'(a)(x - a)` },
        { label: "L'Hôpital's rule", latex: tex`\lim_{x \to a}\frac{f(x)}{g(x)} = \lim_{x \to a}\frac{f'(x)}{g'(x)} \quad \left(\tfrac{0}{0} \text{ or } \tfrac{\infty}{\infty}\right)` },
        { label: "Mean Value Theorem", latex: tex`f'(c) = \frac{f(b) - f(a)}{b - a} \text{ for some } c \in (a, b)` },
      ],
      keyIdeas: [
        "Linear approximations are best close to a and get worse farther away.",
        "Only use L'Hôpital on indeterminate forms; check first.",
        "L'Hôpital differentiates top and bottom separately, not as a quotient.",
        "The MVT guarantees existence of c, not how to find it (though you often can).",
      ],
    },
    civilian: {
      title: "The pendulum clock",
      scenario:
        "A pendulum's equation of motion involves sin θ, which makes it hard to solve exactly. Linearizing at θ = 0: ⟦L(\\theta) = \\sin 0 + \\cos 0\\,(\\theta - 0) = \\theta⟧. For a 0.1 rad swing (about 5.7°), sin 0.1 = 0.09983 versus 0.1: an error of only 0.17%. With this approximation, the period becomes ⟦T = 2\\pi\\sqrt{L/g}⟧: a 0.993 m pendulum has a period of 2 seconds (one tick per swing, once a second), which is why grandfather clocks have pendulums about 1 m long.",
      figures: [
        { label: "Linearization", value: "sin θ ≈ θ" },
        { label: "At 0.1 rad", value: "0.09983 vs 0.1" },
        { label: "2 s pendulum", value: "≈ 0.993 m" },
      ],
      takeaway: "Near a point, a curve looks like its tangent line, and that makes hard problems solvable.",
    },
    careers: [
      { title: "Physicist", sector: "Science", description: "Linearizes complex equations around equilibrium points to analyse small oscillations and stability." },
      { title: "Control Engineer", sector: "Engineering", description: "Linearizes models of aircraft, robots and power grids to design stable controllers." },
      { title: "Clockmaker / Horologist", sector: "Skilled Trades", description: "Uses pendulum and balance-wheel approximations to regulate timekeeping." },
    ],
    mathInAction: {
      problem:
        "(a) Use linearization of ⟦f(x) = \\sqrt{x}⟧ at x = 4 to estimate ⟦\\sqrt{4.1}⟧.\n(b) Evaluate ⟦\\lim_{x \\to 0}\\dfrac{e^x - 1}{x}⟧ and ⟦\\lim_{x \\to 0}\\dfrac{\\sin 3x}{x}⟧.\n(c) For ⟦f(x) = x^2⟧ on [1, 3], find the c guaranteed by the MVT.",
      parts: ["Linearization", "L'Hôpital's rule", "Mean Value Theorem"],
      steps: [
        { text: "(a) f(4) = 2, f′(x) = 1/(2√x), f′(4) = 1/4.", latex: tex`L(4.1) = 2 + \tfrac{1}{4}(0.1) = 2.025 \quad (\text{actual } 2.0248)` },
        { text: "(b) Both are 0/0. Differentiate top and bottom.", latex: tex`\lim_{x \to 0}\frac{e^x}{1} = 1 \qquad \lim_{x \to 0}\frac{3\cos 3x}{1} = 3` },
        { text: "(c) Average slope: (9 − 1)/(3 − 1) = 4. Solve f′(c) = 2c = 4.", latex: tex`c = 2 \in (1, 3)` },
      ],
      answer: "(a) **≈ 2.025**. (b) **1** and **3**. (c) **c = 2**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Tangent Line Approximation",
      mission: "The orange line is the linearization of f at x = a. Move x near a and compare the true value with the linear estimate. The error readout shows how fast the approximation breaks down.",
      challenges: [
        "With f(x) = √x, a = 4 and x = 4.1, compare f(x) with L(x).",
        "Move x to 9. How big is the error now?",
        "Change f to sin x and a to 0. For what range of x is the error under 0.01?",
        "Change f to eˣ and a to 0. Is the linearization an over- or underestimate? Why?",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=\\sqrt{x}", color: "blue" },
        { id: "a", latex: "a=4", slider: { min: 0.5, max: 9, step: 0.5 } },
        { id: "L", latex: "L\\left(x\\right)=f\\left(a\\right)+f'\\left(a\\right)\\left(x-a\\right)", color: "orange" },
        { id: "x0", latex: "x_{0}=4.1", slider: { min: 0, max: 10, step: 0.05 } },
        { id: "P", latex: "\\left(x_{0},f\\left(x_{0}\\right)\\right)", color: "blue" },
        { id: "Q", latex: "\\left(x_{0},L\\left(x_{0}\\right)\\right)", color: "orange" },
        { id: "err", latex: "E=\\left|f\\left(x_{0}\\right)-L\\left(x_{0}\\right)\\right|" },
      ],
      bounds: { left: -1, right: 11, bottom: -1, top: 4.5 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-taylor-series",
    title: "Taylor & Maclaurin Series",
    teaser: "How does a calculator compute sin(0.5) when it can only add and multiply?",
    level: "enriched",
    tags: ["Taylor series", "Maclaurin series", "polynomial approximation", "infinite series", "e^x", "sin x"],
    covers: [5],
    whyLearn: [
      {
        q: "How does a calculator find sin(0.5)?",
        a: "It uses a polynomial that mimics sine: ⟦\\sin x \\approx x - \\frac{x^3}{6} + \\frac{x^5}{120}⟧. Three terms give 0.479427, matching sin(0.5) = 0.4794255 to five decimal places.",
      },
      {
        q: "What's a Taylor series?",
        a: "An “infinite polynomial” built so that its value and all its derivatives match a function at one point. Adding more terms makes it match over a wider range.",
      },
      {
        q: "Where are series used?",
        a: "Calculators, physics simulations, GPS relativity corrections and finance models all approximate complicated functions with a few terms of a series.",
      },
    ],
    coreMath: {
      summary:
        "The **Taylor series** of f about x = a is ⟦\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(a)}{n!}(x - a)^n⟧; about a = 0 it's called a **Maclaurin series**. Truncating after n terms gives a **Taylor polynomial**, a polynomial approximation that's best near a. Key series: ⟦e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots⟧ and ⟦\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots⟧ (both valid for all x).",
      formulas: [
        { label: "Taylor series", latex: tex`f(x) = \sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x - a)^n` },
        { label: "eˣ", latex: tex`e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots` },
        { label: "sin x", latex: tex`\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots` },
      ],
      keyIdeas: [
        "The first-degree Taylor polynomial is the linearization.",
        "Odd functions like sin x have only odd powers.",
        "More terms means a better approximation over a wider interval.",
        "Factorials in the denominators make later terms shrink quickly.",
      ],
    },
    civilian: {
      title: "Inside your calculator",
      scenario:
        "Computer chips can only add, subtract, multiply and divide, so they compute functions like eˣ and sin x with polynomials. To find ⟦e^{0.5}⟧: ⟦1 + 0.5 + \\frac{0.25}{2} + \\frac{0.125}{6} \\approx 1.6458⟧ (true value 1.6487). For ⟦\\sin 0.5⟧: ⟦0.5 - \\frac{0.125}{6} + \\frac{0.03125}{120} \\approx 0.479427⟧ (true 0.4794255). Real chips use clever variations, but the idea is the same.",
      figures: [
        { label: "e^0.5 (4 terms)", value: "1.6458 vs 1.6487" },
        { label: "sin 0.5 (3 terms)", value: "0.479427" },
        { label: "True sin 0.5", value: "0.4794255" },
      ],
      takeaway: "Polynomials can imitate almost any smooth function near a point.",
    },
    careers: [
      { title: "Numerical Analyst", sector: "Software", description: "Designs the polynomial approximations calculators and computers use for sin, ln and eˣ." },
      { title: "Physicist", sector: "Science", description: "Expands complicated formulas in series and keeps the first few terms for accurate approximations." },
      { title: "Quantitative Developer", sector: "Finance", description: "Uses series expansions to approximate option prices and risk measures quickly." },
    ],
    mathInAction: {
      problem:
        "(a) Use the first four terms of the Maclaurin series for eˣ to estimate ⟦e^{0.5}⟧.\n(b) Use the first three nonzero terms of the series for sin x to estimate sin 0.5.\n(c) Find the Maclaurin series for ⟦e^{2x}⟧ up to the x³ term.",
      parts: ["eˣ", "sin x", "Substitution"],
      steps: [
        { text: "(a)", latex: tex`1 + 0.5 + \frac{0.5^2}{2} + \frac{0.5^3}{6} = 1 + 0.5 + 0.125 + 0.0208 \approx 1.6458` },
        { text: "(b)", latex: tex`0.5 - \frac{0.5^3}{6} + \frac{0.5^5}{120} \approx 0.5 - 0.020833 + 0.000260 = 0.479427` },
        { text: "(c) Substitute 2x for x in the eˣ series.", latex: tex`e^{2x} = 1 + 2x + \frac{(2x)^2}{2} + \frac{(2x)^3}{6} + \cdots = 1 + 2x + 2x^2 + \tfrac{4}{3}x^3 + \cdots` },
      ],
      answer: "(a) **≈ 1.6458** (true 1.6487). (b) **≈ 0.479427** (true 0.4794255). (c) **1 + 2x + 2x² + (4/3)x³ + ⋯**",
    },
    tryItOut: {
      mode: "desmos",
      title: "Taylor Polynomial Builder",
      mission: "The blue curve is sin x and the orange curve is its Taylor polynomial with N terms. Add terms and watch the polynomial hug the curve over a wider and wider range.",
      challenges: [
        "With N = 1 (just x), over what interval is the approximation good?",
        "Increase N to 3. Evaluate both at x = 0.5 by moving the point. Do they agree to 5 decimal places?",
        "How many terms are needed for a good fit out to x = 2π?",
        "Turn on the eˣ version (green) and its polynomial (purple). Which converges faster near x = 3?",
      ],
      expressions: [
        { id: "N", latex: "N=1", slider: { min: 1, max: 10, step: 1 } },
        { id: "s", latex: "y=\\sin x", color: "blue" },
        { id: "T", latex: "y=\\sum_{n=0}^{N-1}\\frac{\\left(-1\\right)^{n}x^{2n+1}}{\\left(2n+1\\right)!}", color: "orange" },
        { id: "x0", latex: "x_{0}=0.5", slider: { min: -7, max: 7, step: 0.1 } },
        { id: "P", latex: "\\left(x_{0},\\sin x_{0}\\right)", color: "blue" },
        { id: "e", latex: "y=e^{x}", color: "green", hidden: true },
        { id: "Te", latex: "y=\\sum_{n=0}^{N}\\frac{x^{n}}{n!}", color: "purple", hidden: true },
      ],
      bounds: { left: -8, right: 8, bottom: -3, top: 3 },
    },
  },
]
