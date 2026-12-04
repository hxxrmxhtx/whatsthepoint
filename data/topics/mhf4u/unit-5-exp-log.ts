import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mhf4uUnit5Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-number-e",
    title: "The Number e & Continuous Growth",
    teaser: "What happens if a bank compounds your interest every second?",
    level: "core",
    tags: ["number e", "natural logarithm", "continuous compounding", "exponential growth", "ln", "Pert"],
    covers: [0],
    migratedFrom: "Natural Log & e",
    whyLearn: [
      {
        q: "Does compounding more often make you rich?",
        a: "Only a little. $1000 at 5% for 10 years grows to $1628.89 compounded yearly, $1647.01 monthly and $1648.72 continuously. There's a ceiling, and it involves the number e.",
      },
      {
        q: "What exactly is the number e?",
        a: "The limit of ⟦\\left(1 + \\frac{1}{n}\\right)^n⟧ as n grows without bound: about 2.71828. It's the growth factor you get from 100% growth compounded continuously.",
      },
      {
        q: "Where does e show up outside finance?",
        a: "Population growth, radioactive decay, cooling, drug elimination and the bell curve all use e, because it describes change that's proportional to the current amount.",
      },
    ],
    coreMath: {
      summary:
        "The number ⟦e = \\lim_{n \\to \\infty}\\left(1 + \\frac{1}{n}\\right)^n \\approx 2.71828⟧ is irrational, like π. Compounding at annual rate r, n times a year, gives ⟦A = P\\left(1 + \\frac{r}{n}\\right)^{nt}⟧; as n → ∞ this becomes **continuous compounding** ⟦A = Pe^{rt}⟧. The **natural logarithm** ⟦\\ln x = \\log_e x⟧ is the inverse of ⟦e^x⟧ and solves continuous-growth equations: ⟦e^{rt} = 2 \\Rightarrow t = \\frac{\\ln 2}{r}⟧.",
      formulas: [
        { label: "Definition of e", latex: tex`e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n \approx 2.718\,28` },
        { label: "Continuous growth", latex: tex`A = Pe^{rt}` },
        { label: "Natural log", latex: tex`\ln x = \log_e x,\quad \ln e^x = x,\quad e^{\ln x} = x` },
      ],
      keyIdeas: [
        "For growth rate r (as a decimal), use ⟦e^{rt}⟧; for decay, ⟦e^{-rt}⟧.",
        "Doubling time with continuous growth: ⟦t = \\frac{\\ln 2}{r} \\approx \\frac{0.693}{r}⟧.",
        "ln 1 = 0 and ln e = 1.",
        "More frequent compounding helps, but with rapidly diminishing returns.",
      ],
    },
    civilian: {
      title: "How often should interest compound?",
      scenario:
        "Invest $1000 at 5% a year for 10 years. Compounded annually: ⟦1000(1.05)^{10} \\approx \\$1628.89⟧. Monthly: ⟦1000\\left(1 + \\frac{0.05}{12}\\right)^{120} \\approx \\$1647.01⟧. Continuously: ⟦1000e^{0.5} \\approx \\$1648.72⟧. Going from monthly to every instant adds only $1.71. With continuous growth, the money doubles in ⟦\\frac{\\ln 2}{0.05} \\approx 13.9⟧ years.",
      figures: [
        { label: "Annual", value: "$1628.89" },
        { label: "Monthly", value: "$1647.01" },
        { label: "Continuous", value: "$1648.72" },
      ],
      takeaway: "e sets the upper limit on how much compounding frequency can help.",
    },
    careers: [
      { title: "Quantitative Analyst", sector: "Finance", description: "Uses continuous compounding and e in models for pricing bonds, options and other investments." },
      { title: "Epidemiologist", sector: "Public Health", description: "Models disease spread with continuous exponential growth and estimates doubling times using ln." },
      { title: "Nuclear Physicist", sector: "Science", description: "Describes radioactive decay with N = N₀e^(−λt) to date samples and design reactors." },
    ],
    mathInAction: {
      problem:
        "$1000 is invested at 5% per year for 10 years.\n(a) Find the amount if interest is compounded annually, monthly and continuously.\n(b) With continuous compounding, how long does it take to double?\n(c) Show numerically that ⟦\\left(1 + \\frac{1}{n}\\right)^n⟧ approaches e.",
      parts: ["Compare compounding", "Doubling time", "Approaching e"],
      steps: [
        { text: "(a) Annual and monthly.", latex: tex`1000(1.05)^{10} \approx 1628.89 \qquad 1000\left(1 + \tfrac{0.05}{12}\right)^{120} \approx 1647.01` },
        { text: "Continuous.", latex: tex`1000e^{0.05(10)} = 1000e^{0.5} \approx 1648.72` },
        { text: "(b) Solve ⟦e^{0.05t} = 2⟧ with ln.", latex: tex`0.05t = \ln 2 \Rightarrow t = \frac{\ln 2}{0.05} \approx 13.9 \text{ years}` },
        { text: "(c) n = 1: 2; n = 10: 2.5937; n = 1000: 2.7169; n = 1 000 000: 2.71828. The values level off at e ≈ 2.71828." },
      ],
      answer: "(a) **$1628.89**, **$1647.01**, **$1648.72**. (b) About **13.9 years**. (c) The values approach **e ≈ 2.71828**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Chasing e",
      mission: "The dots show (1 + 1/n)ⁿ for n = 1 to 50, and the dashed line is y = e. Then compare compounding frequencies for your own investment (the investment curves are plotted in thousands of dollars).",
      challenges: [
        "How large does n need to be before the dots are within 0.03 of e?",
        "Turn on the investment curves. With P = 1000 and R = 0.05, compare annual (blue) and continuous (orange) growth at t = 10.",
        "Raise R to 0.2. Does the gap between annual and continuous compounding grow or shrink?",
        "Find the doubling time for continuous growth at R = 0.07 using ln 2 ÷ R.",
      ],
      expressions: [
        { id: "N", latex: "N=\\left[1,...,50\\right]" },
        { id: "dots", latex: "\\left(N,\\left(1+\\frac{1}{N}\\right)^{N}\\right)", color: "blue" },
        { id: "e", latex: "y=e", color: "orange", lineStyle: "DASHED" },
        { id: "P", latex: "P=1000", slider: { min: 100, max: 5000, step: 100 } },
        { id: "R", latex: "R=0.05", slider: { min: 0.01, max: 0.3, step: 0.01 } },
        { id: "ann", latex: "y=\\frac{P\\left(1+R\\right)^{x}}{1000}\\left\\{x\\ge0\\right\\}", color: "blue", hidden: true },
        { id: "cont", latex: "y=\\frac{Pe^{rx}}{1000}\\left\\{x\\ge0\\right\\}", color: "orange", hidden: true },
      ],
      bounds: { left: -2, right: 52, bottom: 0, top: 4 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-logarithmic-functions-graphs",
    title: "Logarithmic Functions & Their Graphs",
    teaser: "Why does adding a second speaker make a party only 3 dB louder?",
    level: "core",
    tags: ["logarithmic functions", "inverse of exponential", "vertical asymptote", "transformations", "log graphs", "decibels"],
    covers: [1],
    whyLearn: [
      {
        q: "Why doesn't doubling the speakers double the loudness?",
        a: "Sound level is logarithmic: ⟦L(n) = 70 + 10\\log n⟧ for n identical speakers. Two speakers give 73 dB, ten give 80 dB, and a hundred give only 90 dB.",
      },
      {
        q: "What does a log graph look like?",
        a: "It's the exponential graph reflected in y = x: it rises quickly at first, then ever more slowly, with a vertical asymptote at x = 0.",
      },
      {
        q: "Why are log graphs useful for data?",
        a: "They compress huge ranges. Scientists plot earthquake energy, star brightness and virus counts on log scales so tiny and enormous values fit on one chart.",
      },
    ],
    coreMath: {
      summary:
        "The **logarithmic function** ⟦y = \\log_b x⟧ is the inverse of ⟦y = b^x⟧ (b > 0, b ≠ 1): it answers “what exponent gives x?”. Its graph passes through (1, 0) and (b, 1), has a **vertical asymptote** x = 0, domain x > 0 and range ℝ. Transformations follow the usual pattern: ⟦y = a\\log_b(k(x - d)) + c⟧ moves the asymptote to x = d, and the domain becomes ⟦k(x - d) > 0⟧.",
      formulas: [
        { label: "Definition", latex: tex`y = \log_b x \iff b^y = x` },
        { label: "Key features", latex: tex`(1, 0),\ (b, 1),\quad \text{VA } x = 0,\quad D = (0, \infty),\ R = \mathbb{R}` },
        { label: "Transformed", latex: tex`y = a\log_b\big(k(x - d)\big) + c,\quad \text{VA } x = d` },
      ],
      keyIdeas: [
        "You can't take the log of 0 or a negative number.",
        "log x with no base means base 10; ln x means base e.",
        "Equal steps in log x mean multiplying x by the same factor.",
        "Find x-intercepts by setting y = 0 and rewriting in exponential form.",
      ],
    },
    civilian: {
      title: "Adding speakers to a party",
      scenario:
        "One speaker produces 70 dB at the dance floor. With n identical speakers the level is ⟦L(n) = 70 + 10\\log n⟧. Two speakers: ⟦70 + 10\\log 2 \\approx 73⟧ dB. Ten: 80 dB. A hundred: 90 dB. Each tenfold increase in speakers adds just 10 dB. The graph of L rises steeply at first and then flattens, the classic logarithmic shape.",
      figures: [
        { label: "1 speaker", value: "70 dB" },
        { label: "2 speakers", value: "≈ 73 dB" },
        { label: "100 speakers", value: "90 dB" },
      ],
      takeaway: "Logarithmic functions grow by adding a fixed amount each time the input multiplies.",
    },
    careers: [
      { title: "Acoustic Consultant", sector: "Engineering", description: "Predicts sound levels from multiple sources using logarithmic decibel models." },
      { title: "Astronomer", sector: "Science", description: "Uses the logarithmic magnitude scale to compare stars whose brightness differs by billions of times." },
      { title: "Data Visualization Specialist", sector: "Tech", description: "Chooses log scales to display data spanning many orders of magnitude clearly." },
    ],
    mathInAction: {
      problem:
        "For ⟦y = -2\\log(x + 3) + 1⟧:\n(a) Describe the transformations from y = log x.\n(b) State the vertical asymptote, domain and range.\n(c) Find the x- and y-intercepts.",
      parts: ["Transformations", "Asymptote and domain", "Intercepts"],
      steps: [
        { text: "(a) Vertical stretch by 2, reflection in the x-axis, shift 3 left and 1 up." },
        { text: "(b) The asymptote shifts with d = −3.", latex: tex`\text{VA } x = -3,\quad D = (-3, \infty),\quad R = \mathbb{R}` },
        { text: "(c) x-intercept: set y = 0.", latex: tex`\log(x + 3) = \tfrac{1}{2} \Rightarrow x + 3 = 10^{1/2} \Rightarrow x = \sqrt{10} - 3 \approx 0.16` },
        { text: "y-intercept: set x = 0.", latex: tex`y = -2\log 3 + 1 \approx 0.05` },
      ],
      answer: "(a) Stretch by 2, reflect in the x-axis, **3 left**, **1 up**. (b) **VA x = −3**, domain **x > −3**, range **ℝ**. (c) x-int **√10 − 3 ≈ 0.16**, y-int **1 − 2 log 3 ≈ 0.05**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Log Graph Transformer",
      mission: "The blue curve is y = a·log_b(x − d) + c and the dashed curve is its exponential partner. Change the base and the transformations and watch the asymptote move.",
      challenges: [
        "Set a = −2, d = −3, c = 1, b = 10. Do the intercepts match the worked solution?",
        "Change b from 10 to 2. Which point stays fixed when a = 1, d = 0, c = 0?",
        "Move d. What happens to the vertical asymptote and the domain?",
        "Turn on the exponential partner y = bˣ. Where do the two graphs meet the line y = x?",
      ],
      expressions: [
        { id: "b", latex: "b=10", slider: { min: 1.5, max: 10, step: 0.5 } },
        { id: "a", latex: "a=1", slider: { min: -3, max: 3, step: 0.5 } },
        { id: "d", latex: "d=0", slider: { min: -5, max: 5, step: 1 } },
        { id: "c", latex: "c=0", slider: { min: -4, max: 4, step: 0.5 } },
        { id: "g", latex: "y=a\\log_{b}\\left(x-d\\right)+c", color: "blue" },
        { id: "va", latex: "x=d", color: "red", lineStyle: "DASHED" },
        { id: "exp", latex: "y=b^{x}", color: "orange", lineStyle: "DASHED", hidden: true },
        { id: "yx", latex: "y=x", color: "black", lineStyle: "DOTTED", hidden: true },
      ],
      bounds: { left: -6, right: 12, bottom: -6, top: 6 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-laws-of-logarithms",
    title: "Laws of Logarithms & Change of Base",
    teaser: "Two 85 dB speakers aren't 170 dB. So how loud are they?",
    level: "core",
    tags: ["laws of logarithms", "product law", "quotient law", "power law", "change of base", "decibels"],
    covers: [2],
    whyLearn: [
      {
        q: "How loud are two 85 dB speakers together?",
        a: "Intensities add, then the log turns the sum back into decibels: ⟦10\\log(2 \\times 10^{8.5}) = 10\\log 2 + 85 \\approx 88⟧ dB. The product law of logs does the work.",
      },
      {
        q: "Why were logarithms invented?",
        a: "In the 1600s, astronomers used them to turn multiplication into addition. Multiplying huge numbers became adding their logs and looking up the answer in a table.",
      },
      {
        q: "How do you calculate ⟦\\log_3 20⟧ on a calculator with only log and ln?",
        a: "Use change of base: ⟦\\log_3 20 = \\frac{\\log 20}{\\log 3} \\approx 2.727⟧.",
      },
    ],
    coreMath: {
      summary:
        "Because logarithms are exponents, the exponent laws become **log laws**: the **product law** ⟦\\log_b(MN) = \\log_b M + \\log_b N⟧, the **quotient law** ⟦\\log_b\\frac{M}{N} = \\log_b M - \\log_b N⟧ and the **power law** ⟦\\log_b M^p = p\\log_b M⟧. The **change of base** formula ⟦\\log_b x = \\frac{\\log x}{\\log b}⟧ lets you evaluate any base. Use the laws to simplify, expand, and combine logs into a single log before solving.",
      formulas: [
        { label: "Product and quotient", latex: tex`\log_b(MN) = \log_b M + \log_b N \qquad \log_b\frac{M}{N} = \log_b M - \log_b N` },
        { label: "Power", latex: tex`\log_b M^p = p\log_b M` },
        { label: "Change of base", latex: tex`\log_b x = \frac{\log x}{\log b} = \frac{\ln x}{\ln b}` },
      ],
      keyIdeas: [
        "⟦\\log(M + N) \\ne \\log M + \\log N⟧.",
        "⟦\\frac{\\log M}{\\log N} \\ne \\log\\frac{M}{N}⟧.",
        "Combine logs into one before converting to exponential form.",
        "⟦\\log_b b^x = x⟧ and ⟦b^{\\log_b x} = x⟧.",
      ],
    },
    civilian: {
      title: "Stacking speakers",
      scenario:
        "A speaker at a concert produces 85 dB at the mixing desk, which means an intensity of ⟦10^{8.5}I_0⟧. A second identical speaker doubles the intensity to ⟦2 \\times 10^{8.5}I_0⟧. Level: ⟦10\\log(2 \\times 10^{8.5}) = 10(\\log 2 + 8.5) \\approx 3 + 85 = 88⟧ dB. Doubling the intensity always adds about 3 dB, which is why hearing-safety rules halve the allowed exposure time for every extra 3 dB.",
      figures: [
        { label: "One speaker", value: "85 dB" },
        { label: "Two speakers", value: "≈ 88 dB" },
        { label: "10 log 2", value: "≈ 3 dB" },
      ],
      takeaway: "The product law turns multiplying intensities into adding decibels.",
    },
    careers: [
      { title: "Occupational Hygienist", sector: "Health & Safety", description: "Combines noise sources with log laws to check whether workplaces meet hearing-protection rules." },
      { title: "Chemist", sector: "Science", description: "Uses log laws with pH and equilibrium constants, which span many powers of ten." },
      { title: "Computer Scientist", sector: "Tech", description: "Simplifies algorithm running times like log(n²) = 2 log n when comparing efficiency." },
    ],
    mathInAction: {
      problem:
        "(a) Evaluate ⟦\\log 25 + \\log 4⟧.\n(b) Evaluate ⟦\\log_2 48 - \\log_2 3⟧.\n(c) Write ⟦3\\log_5 10 - \\log_5 8⟧ as a single log and evaluate.\n(d) Evaluate ⟦\\log_3 20⟧ to three decimal places.\n(e) Expand ⟦\\log\\dfrac{x^3\\sqrt{y}}{z}⟧.",
      parts: ["Product law", "Quotient law", "Power and quotient", "Change of base", "Expand"],
      steps: [
        { text: "(a)", latex: tex`\log(25 \cdot 4) = \log 100 = 2` },
        { text: "(b)", latex: tex`\log_2\tfrac{48}{3} = \log_2 16 = 4` },
        { text: "(c)", latex: tex`\log_5 10^3 - \log_5 8 = \log_5\tfrac{1000}{8} = \log_5 125 = 3` },
        { text: "(d)", latex: tex`\log_3 20 = \frac{\log 20}{\log 3} \approx 2.727` },
        { text: "(e)", latex: tex`3\log x + \tfrac{1}{2}\log y - \log z` },
      ],
      answer: "(a) **2**. (b) **4**. (c) **log₅ 125 = 3**. (d) **≈ 2.727**. (e) **3 log x + ½ log y − log z**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "log-scale-lab",
      title: "Log Scale Lab: Decibels",
      mission: "Set two sound sources and see their intensity ratio and their combined level. The combined level uses the product law, not simple addition.",
      challenges: [
        "Set both sounds to 85 dB. Is the combined level about 88 dB?",
        "Set A to 60 dB and B to 90 dB. Why is the combined level almost exactly 90 dB?",
        "How many decibels louder is a sound with 1000 times the intensity?",
        "Find the level where the safe daily exposure is 15 minutes.",
      ],
      config: { startTab: "decibel" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-solving-exp-log-equations",
    title: "Solving Exponential & Logarithmic Equations",
    teaser: "How many years until $5000 in a savings account becomes $8000?",
    level: "core",
    tags: ["exponential equations", "logarithmic equations", "taking logs", "extraneous roots", "savings", "different bases"],
    covers: [3],
    whyLearn: [
      {
        q: "How long until savings hit a goal?",
        a: "Solve ⟦5000(1.04)^t = 8000⟧. Taking logs brings t down from the exponent: ⟦t = \\frac{\\log 1.6}{\\log 1.04} \\approx 12⟧ years.",
      },
      {
        q: "What if the bases can't be matched?",
        a: "Take the log of both sides. The power law turns ⟦3^{x+1} = 5^x⟧ into the linear equation ⟦(x + 1)\\log 3 = x\\log 5⟧.",
      },
      {
        q: "Why do log equations sometimes have fake solutions?",
        a: "The algebra can produce values that make an argument negative. ⟦\\log(x + 3) + \\log x = 1⟧ gives x = 2 or x = −5, but log(−5) doesn't exist, so −5 is rejected.",
      },
    ],
    coreMath: {
      summary:
        "**Exponential equations**: isolate the power, then take log (or ln) of both sides and use the power law to bring down the exponent. If both sides have different bases, take logs, expand, collect the x-terms and factor. **Logarithmic equations**: use the log laws to combine into a single log on each side, then either equate arguments (⟦\\log_b M = \\log_b N \\Rightarrow M = N⟧) or rewrite in exponential form. Always check that every log's argument is positive.",
      formulas: [
        { label: "Isolate and take logs", latex: tex`5000(1.04)^t = 8000 \Rightarrow t = \frac{\log 1.6}{\log 1.04} \approx 11.98` },
        { label: "Different bases", latex: tex`3^{x+1} = 5^x \Rightarrow x = \frac{\log 3}{\log 5 - \log 3} \approx 2.151` },
        { label: "Log equation", latex: tex`\log_b M = c \iff M = b^c` },
      ],
      keyIdeas: [
        "Divide out coefficients before taking logs.",
        "You can take logs of both sides only if both sides are positive.",
        "Check log solutions in the original equation.",
        "Give exact answers (with logs) before decimal approximations.",
      ],
    },
    civilian: {
      title: "Saving for a car",
      scenario:
        "You've saved $5000 and put it in a GIC earning 4% a year, compounded annually. When will it reach $8000 for a used car? ⟦5000(1.04)^t = 8000⟧, so ⟦1.04^t = 1.6⟧. Taking logs, ⟦t\\log 1.04 = \\log 1.6⟧ and ⟦t \\approx 11.98⟧, so 12 years. At 6% it would take ⟦\\frac{\\log 1.6}{\\log 1.06} \\approx 8.07⟧ years. Adding regular deposits would get you there much sooner.",
      figures: [
        { label: "Equation", value: "5000(1.04)ᵗ = 8000" },
        { label: "At 4%", value: "≈ 12 years" },
        { label: "At 6%", value: "≈ 8.1 years" },
      ],
      takeaway: "Logarithms bring unknown exponents down to where you can solve for them.",
    },
    careers: [
      { title: "Financial Planner", sector: "Finance", description: "Solves for the time or rate needed to reach clients' savings and retirement goals." },
      { title: "Forensic Scientist", sector: "Law Enforcement", description: "Solves exponential cooling and decay equations to estimate time since an event." },
      { title: "Pharmacist", sector: "Health Care", description: "Solves decay equations to find when a drug level drops below a target." },
    ],
    mathInAction: {
      problem:
        "Solve.\n(a) ⟦5000(1.04)^t = 8000⟧\n(b) ⟦3^{x+1} = 5^x⟧\n(c) ⟦\\log(x + 3) + \\log x = 1⟧\n(d) ⟦\\log_2(x + 1) - \\log_2(x - 1) = 3⟧",
      parts: ["Savings goal", "Different bases", "Product law", "Quotient law"],
      steps: [
        { text: "(a)", latex: tex`1.04^t = 1.6 \Rightarrow t = \frac{\log 1.6}{\log 1.04} \approx 11.98` },
        { text: "(b) Take logs and collect x-terms.", latex: tex`(x + 1)\log 3 = x\log 5 \Rightarrow x(\log 5 - \log 3) = \log 3 \Rightarrow x \approx 2.151` },
        { text: "(c) Combine, then convert.", latex: tex`\log\big(x(x + 3)\big) = 1 \Rightarrow x^2 + 3x - 10 = 0 \Rightarrow x = 2 \text{ or } -5` },
        { text: "Reject x = −5 (log of a negative). So x = 2." },
        { text: "(d)", latex: tex`\log_2\frac{x + 1}{x - 1} = 3 \Rightarrow \frac{x + 1}{x - 1} = 8 \Rightarrow x + 1 = 8x - 8 \Rightarrow x = \tfrac{9}{7}` },
      ],
      answer: "(a) **t ≈ 11.98** years. (b) **x ≈ 2.151**. (c) **x = 2** (−5 is extraneous). (d) **x = 9/7**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Savings Goal Solver",
      mission: "The blue curve is your balance P(1 + R)ᵗ and the green line is your goal G. The intersection is the solution of the exponential equation. Compare it with the log formula.",
      challenges: [
        "With P = 5000, R = 0.04 and G = 8000, read t at the intersection. Does it match log 1.6 ÷ log 1.04?",
        "Find the interest rate that reaches $8000 in exactly 8 years.",
        "Double the goal. Does the time double? Explain with logs.",
        "Turn on the log equation in part (c). Where does it cross y = 1?",
      ],
      expressions: [
        { id: "P", latex: "P=5000", slider: { min: 1000, max: 10000, step: 500 } },
        { id: "R", latex: "R=0.04", slider: { min: 0.01, max: 0.12, step: 0.005 } },
        { id: "G", latex: "G=8000", slider: { min: 2000, max: 30000, step: 500 } },
        { id: "bal", latex: "y=P\\left(1+R\\right)^{x}\\left\\{x\\ge0\\right\\}", color: "blue" },
        { id: "goal", latex: "y=G", color: "green", lineStyle: "DASHED" },
        { id: "sol", latex: "\\left(\\frac{\\log\\left(\\frac{G}{P}\\right)}{\\log\\left(1+R\\right)},G\\right)", color: "red", label: "goal reached", showLabel: true },
      ],
      bounds: { left: -2, right: 40, bottom: 0, top: 20000 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-log-scales-applications",
    title: "Logarithmic Scales: Earthquakes, Sound & pH",
    teaser: "Is a magnitude 7 earthquake “a bit worse” than a magnitude 5, or a hundred times worse?",
    level: "core",
    tags: ["Richter scale", "decibels", "pH", "logarithmic scales", "orders of magnitude", "applications"],
    covers: [4],
    migratedFrom: "Logarithmic Scales",
    whyLearn: [
      {
        q: "How much stronger is a magnitude 7 earthquake than a magnitude 5?",
        a: "Each step is 10 times the shaking amplitude, so 2 steps is ⟦10^2 = 100⟧ times the shaking and about 1000 times the energy. The 2010 Haiti quake (M7.0) dwarfed the 2010 Val-des-Bois quake near Ottawa (M5.0).",
      },
      {
        q: "Why is lemon juice so much more acidic than coffee?",
        a: "pH is a log scale. Lemon juice (pH ≈ 2) has about 1000 times the hydrogen-ion concentration of black coffee (pH ≈ 5).",
      },
      {
        q: "Why use log scales at all?",
        a: "Nature spans enormous ranges. Sound intensities from a whisper to a jet differ by a factor of about a trillion; a log scale turns that into numbers from 0 to about 120.",
      },
    ],
    coreMath: {
      summary:
        "**Logarithmic scales** measure quantities by the exponent of 10. **Earthquake magnitude** ⟦M = \\log\\frac{A}{A_0}⟧: a difference of ΔM means ⟦10^{\\Delta M}⟧ times the amplitude. **Sound level** ⟦L = 10\\log\\frac{I}{I_0}⟧ dB: a difference of ΔL means ⟦10^{\\Delta L/10}⟧ times the intensity. **pH** ⟦= -\\log[H^+]⟧: a difference of ΔpH means ⟦10^{\\Delta\\text{pH}}⟧ times the hydrogen-ion concentration. Compare two readings by subtracting, then raising 10 to that power.",
      formulas: [
        { label: "Earthquakes", latex: tex`M = \log\frac{A}{A_0} \qquad \frac{A_2}{A_1} = 10^{M_2 - M_1}` },
        { label: "Sound", latex: tex`L = 10\log\frac{I}{I_0} \qquad \frac{I_2}{I_1} = 10^{(L_2 - L_1)/10}` },
        { label: "Acidity", latex: tex`\text{pH} = -\log[H^+] \qquad [H^+] = 10^{-\text{pH}}` },
      ],
      keyIdeas: [
        "Subtract the log-scale readings, then use the difference as a power of 10.",
        "On the decibel scale, divide the difference by 10 first.",
        "A lower pH means more acidic.",
        "Earthquake energy grows about 32 times per magnitude step (⟦10^{1.5}⟧).",
      ],
    },
    civilian: {
      title: "Comparing two 2010 earthquakes",
      scenario:
        "In June 2010, a magnitude 5.0 earthquake centred near Val-des-Bois, Quebec, shook Ottawa. Earlier that year, a magnitude 7.0 earthquake devastated Haiti. The difference is 2 magnitude units: ⟦10^2 = 100⟧ times the ground-shaking amplitude and about ⟦10^{1.5 \\times 2} = 1000⟧ times the energy. Numbers that look close on the scale describe vastly different events.",
      figures: [
        { label: "Val-des-Bois", value: "M 5.0" },
        { label: "Haiti", value: "M 7.0" },
        { label: "Shaking ratio", value: "×100" },
      ],
      takeaway: "On a log scale, small differences in the reading mean huge differences in reality.",
    },
    careers: [
      { title: "Seismologist", sector: "Earth Science", description: "Measures earthquake magnitudes and compares their energy using logarithmic scales." },
      { title: "Environmental Technician", sector: "Environment", description: "Tests the pH of lakes and soil, and tracks acid rain using log calculations." },
      { title: "Audiologist", sector: "Health Care", description: "Measures hearing thresholds in decibels and assesses noise-induced hearing loss." },
    ],
    mathInAction: {
      problem:
        "(a) Lemon juice has ⟦[H^+] = 0.01⟧ mol/L. Find its pH.\n(b) How many times more acidic is a solution with pH 3 than one with pH 6?\n(c) How many times greater is the amplitude of an M7.0 quake than an M5.0 quake?\n(d) How many times more intense is a 90 dB sound than a 60 dB sound?",
      parts: ["pH", "Acidity ratio", "Earthquakes", "Decibels"],
      steps: [
        { text: "(a)", latex: tex`\text{pH} = -\log(0.01) = -(-2) = 2` },
        { text: "(b)", latex: tex`10^{6 - 3} = 10^3 = 1000 \text{ times}` },
        { text: "(c)", latex: tex`10^{7.0 - 5.0} = 10^2 = 100 \text{ times}` },
        { text: "(d)", latex: tex`10^{(90 - 60)/10} = 10^3 = 1000 \text{ times}` },
      ],
      answer: "(a) **pH 2**. (b) **1000** times. (c) **100** times. (d) **1000** times.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "log-scale-lab",
      title: "Log Scale Lab: Earthquakes, Sound & pH",
      mission: "Compare two earthquakes on the magnitude scale, then explore the decibel and pH tabs. Each step on a log scale multiplies by 10.",
      challenges: [
        "Compare M5.0 and M7.0. Check the ×100 shaking and ≈×1000 energy.",
        "What magnitude difference gives exactly 10 times the energy? (Hint: 10^(1.5d) = 10.)",
        "In the pH tab, how many times more acidic is lemon juice than pure water?",
        "In the decibel tab, how many decibels louder is a sound with 100 times the intensity?",
      ],
      config: { startTab: "richter" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-rates-exp-log",
    title: "Rates of Change in Exponential & Log Models",
    teaser: "Why does your investment earn more dollars every year, even at the same interest rate?",
    level: "core",
    tags: ["rates of change", "exponential growth", "logarithmic growth", "instantaneous rate", "investment", "proportional growth"],
    covers: [5],
    whyLearn: [
      {
        q: "Why does growth speed up in an exponential model?",
        a: "The instantaneous rate of change of an exponential is proportional to its current value. $1000 at 7% grows about $68 a year at the start, and about $133 a year after 10 years.",
      },
      {
        q: "What about logarithmic models?",
        a: "Their rate of change shrinks as x grows. That's why each extra year of practice or each extra speaker adds less than the last.",
      },
      {
        q: "Why does this matter for decisions?",
        a: "Comparing rates, not just values, shows when growth is accelerating or levelling off, which is key in finance, epidemiology and technology adoption.",
      },
    ],
    coreMath: {
      summary:
        "For an exponential model ⟦f(t) = ab^t⟧, the **instantaneous rate of change** at any time is proportional to the current value: it equals ⟦f(t) \\cdot \\ln b⟧ (you'll prove this in calculus; for now estimate it with difference quotients). So exponentials grow faster as they grow larger. For a logarithmic model, the rate decreases as x increases. Use **average rates** (secant slopes) over intervals and **difference quotients** with small h to estimate instantaneous rates.",
      formulas: [
        { label: "Average rate", latex: tex`\frac{A(10) - A(0)}{10} = \frac{1967.15 - 1000}{10} \approx 96.7 \ \$/\text{yr}` },
        { label: "Instantaneous estimate", latex: tex`\frac{A(10.001) - A(10)}{0.001} \approx 133.1 \ \$/\text{yr}` },
        { label: "Proportional rate", latex: tex`\text{rate} \approx A(t)\cdot\ln b \quad (\text{for } A = ab^t)` },
      ],
      keyIdeas: [
        "The ratio (rate ÷ value) is constant for an exponential: ln b.",
        "Exponential rates increase without bound; log rates shrink toward 0.",
        "Average rate over an interval lies between the instantaneous rates at its ends (for these smooth, always-increasing curves).",
        "Use a small h like 0.001 for a good estimate.",
      ],
    },
    civilian: {
      title: "Watching an investment grow",
      scenario:
        "$1000 invested at 7% compounded annually grows to ⟦A(t) = 1000(1.07)^t⟧. Over the first 10 years it gains $967.15, an average of about $96.72 per year. But at t = 0 it was growing at about $67.66 per year, and at t = 10 it's growing at about $133.09 per year. Rate ÷ value is the same, ⟦\\ln 1.07 \\approx 0.0677⟧, at every moment. Bigger balances earn more dollars at the same percentage.",
      figures: [
        { label: "Average, 0–10 yr", value: "≈ $96.72/yr" },
        { label: "At t = 0", value: "≈ $67.66/yr" },
        { label: "At t = 10", value: "≈ $133.09/yr" },
      ],
      takeaway: "Exponential growth speeds up because the rate is proportional to the amount.",
    },
    careers: [
      { title: "Investment Advisor", sector: "Finance", description: "Shows clients how the dollar growth rate of savings accelerates over time." },
      { title: "Epidemiologist", sector: "Public Health", description: "Compares infection growth rates to decide when outbreaks are speeding up or slowing down." },
      { title: "Technology Analyst", sector: "Tech", description: "Tracks how quickly users adopt new products and when growth starts to level off." },
    ],
    mathInAction: {
      problem:
        "For ⟦A(t) = 1000(1.07)^t⟧:\n(a) Find the average rate of change from t = 0 to t = 10.\n(b) Estimate the instantaneous rate at t = 10 with h = 0.1 and h = 0.001.\n(c) Estimate the instantaneous rate at t = 0, then compare (rate ÷ value) at t = 0 and t = 10.",
      parts: ["Average rate", "Instantaneous at t = 10", "Compare ratios"],
      steps: [
        { text: "(a) A(10) ≈ 1967.15.", latex: tex`\frac{1967.15 - 1000}{10} \approx 96.72 \ \$/\text{yr}` },
        { text: "(b) Difference quotients.", latex: tex`h = 0.1:\ \approx 133.55 \qquad h = 0.001:\ \approx 133.10 \ \$/\text{yr}` },
        { text: "(c) At t = 0, with h = 0.001: about 67.66 $/yr." },
        { text: "Ratios.", latex: tex`\frac{67.66}{1000} \approx 0.0677 \qquad \frac{133.10}{1967.15} \approx 0.0677 = \ln 1.07` },
      ],
      answer: "(a) **≈ $96.72/yr**. (b) **≈ $133.10/yr**. (c) **≈ $67.66/yr**; both ratios are **≈ 0.0677 = ln 1.07**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "rate-lab",
      title: "Rate of Change Lab: Investment",
      mission: "Choose a year and shrink h to estimate how many dollars per year the investment is gaining at that moment. Compare early and late years.",
      challenges: [
        "At t = 10, shrink h to 0.001. Do you get about $133 per year?",
        "Find the instantaneous rate at t = 20. Divide it by A(20). What do you notice?",
        "Find the first year when the investment grows faster than $200 per year.",
        "Switch to the Medicine model. Is its rate ever proportional to its value?",
      ],
      config: { fn: "money", a: 10 },
    },
  },
]
