import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mdm4uEnrichedTopics: Topic[] = [
  {
    id: "mdm4u-monte-carlo-simulation",
    title: "Monte Carlo Simulation",
    teaser: "How did scientists building the first computers estimate answers they couldn't calculate, by rolling (virtual) dice?",
    level: "enriched",
    tags: ["Monte Carlo", "simulation", "law of large numbers", "random sampling", "estimation", "standard error", "enriched"],
    covers: [4],
    whyLearn: [
      {
        q: "How do weather forecasters say “70% chance of rain”?",
        a: "They run the forecast model dozens of times with slightly different starting conditions (an ensemble). If 35 of 50 runs produce rain, the forecast is 70%. That's Monte Carlo.",
      },
      {
        q: "How can you estimate π by throwing darts at random?",
        a: "Throw random points into a square containing a quarter-circle. The fraction landing inside ≈ π/4. Multiply by 4, and with a million darts you get π to about 3 decimal places.",
      },
      {
        q: "How do retirement planners give you a “success probability”?",
        a: "They simulate 10 000 possible futures of random market returns and count how many never run out of money. Your plan's 87% means 8700 of those futures worked.",
      },
    ],
    coreMath: {
      summary:
        "A **Monte Carlo simulation** estimates a probability or average by running a random experiment many times and counting outcomes. By the **law of large numbers**, the experimental proportion ⟦\\hat{p}⟧ converges to the true probability ⟦p⟧ as trials grow. The typical error shrinks like ⟦1/\\sqrt{N}⟧: to cut the error in half you need **four times** as many trials.",
      formulas: [
        { label: "Estimate", latex: tex`\hat{p} = \frac{\text{number of successes}}{N}` },
        { label: "Standard error of the estimate", latex: tex`SE(\hat{p}) = \sqrt{\frac{\hat{p}(1 - \hat{p})}{N}}` },
        { label: "Estimating π", latex: tex`\pi \approx 4 \cdot \frac{\#\{x^2 + y^2 \le 1\}}{N}, \quad x, y \sim U(0, 1)` },
      ],
      keyIdeas: [
        "Simulation is powerful when exact calculation is hard or impossible.",
        "More trials → more accuracy, with diminishing returns (⟦\\sqrt{N}⟧).",
        "A good simulation needs a correct model of the randomness. Garbage in, garbage out.",
        "Use a 95% interval ⟦\\hat{p} \\pm 2\\,SE⟧ to report how precise the estimate is.",
      ],
    },
    civilian: {
      title: "Will your road trip arrive on time?",
      scenario:
        "A Toronto → Ottawa drive has 4 segments with random delays. Instead of complicated formulas, a spreadsheet simulates 5000 trips: each segment draws a random time from its historical range. 4120 simulated trips finish under 5 hours, so ⟦\\hat{p} = 0.824⟧ with ⟦SE = \\sqrt{0.824(0.176)/5000} \\approx 0.0054⟧. You can say “about 82% ± 1%” chance to arrive in under 5 hours, and leave 30 minutes earlier for a big event.",
      figures: [
        { label: "Simulated trips", value: "5000" },
        { label: "Under 5 h", value: "4120 (82.4%)" },
        { label: "95% margin", value: "± 1.1%" },
      ],
      takeaway: "When the math gets messy, simulate it many times and count.",
    },
    careers: [
      { title: "Quantitative Analyst (Quant)", sector: "Finance", description: "Prices complex financial products and measures portfolio risk by simulating millions of possible market paths." },
      { title: "Climate Scientist", sector: "Environmental Science", description: "Runs ensemble simulations of climate models to give probability ranges for future temperature and rainfall in Ontario." },
      { title: "Nuclear / Medical Physicist", sector: "Health & Energy", description: "Simulates the random paths of radiation particles to plan cancer radiotherapy doses safely." },
    ],
    mathInAction: {
      problem:
        "A student estimates π by generating ⟦N⟧ random points in the unit square and counting how many fall inside the quarter-circle ⟦x^2 + y^2 \\le 1⟧. With ⟦N = 2000⟧, 1561 points land inside. (a) Estimate π. (b) Find the standard error of ⟦\\hat{p}⟧ and a 95% interval for π. (c) How many points are needed to make the 95% margin for π about 0.01?",
      parts: ["Estimate π", "Standard error and 95% interval", "Points needed for ±0.01"],
      steps: [
        { text: "The proportion inside estimates ⟦\\pi/4⟧.", latex: tex`\hat{p} = \frac{1561}{2000} = 0.7805 \Rightarrow \pi \approx 4(0.7805) = 3.122` },
        { text: "Standard error of ⟦\\hat{p}⟧.", latex: tex`SE = \sqrt{\frac{0.7805(0.2195)}{2000}} \approx 0.00926` },
        { text: "Scale by 4 for π, and use ±2 SE for a 95% interval.", latex: tex`3.122 \pm 2(4)(0.00926) = 3.122 \pm 0.074 \Rightarrow (3.048,\ 3.196)` },
        { text: "We need ⟦2 \\cdot 4 \\cdot SE = 0.01⟧, so ⟦SE = 0.00125⟧. Solve for ⟦N⟧ (with ⟦p \\approx \\pi/4⟧).", latex: tex`N = \frac{0.785(0.215)}{0.00125^2} \approx 108\,000` },
      ],
      answer: "(a) π ≈ **3.122**; (b) SE ≈ 0.0093, 95% interval ≈ **(3.05, 3.20)**, which contains the true π; (c) about **108 000 points**, roughly 54 times as many, because error shrinks like ⟦1/\\sqrt{N}⟧.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Seeing Theory",
      title: "Seeing Theory: Chance Events",
      url: "https://seeing-theory.brown.edu/basic-probability/index.html",
      mission: "Use Brown University's Seeing Theory to flip coins and roll dice thousands of times, and watch the law of large numbers drive your experimental probability to the true value.",
      challenges: [
        "In Chance Events, flip a fair coin 10 times and record the proportion of heads. Then flip 100 and 1000 times.",
        "Set the coin to be biased (e.g. P(heads) = 0.3). How many flips until your estimate is within 0.02 of the truth?",
        "In Expectation, roll a die repeatedly. Does the running average approach 3.5? About how fast?",
        "Connect it: explain why quadrupling your number of flips only halves your typical error.",
      ],
      timeEstimate: "15–20 min",
    },
  },
]
