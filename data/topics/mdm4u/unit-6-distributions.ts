import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mdm4uUnit6Topics: Topic[] = [
  {
    id: "mdm4u-binomial-to-normal",
    title: "Binomial Distribution & the Normal Approximation",
    teaser: "Why does dropping 1 000 marbles through random pegs ALWAYS build the same bell-shaped pile?",
    level: "core",
    tags: ["binomial distribution", "normal distribution", "Galton board", "Plinko", "expected value", "standard deviation", "normal approximation", "68-95-99.7"],
    covers: [1, 2, 3, 4],
    whyLearn: [
      {
        q: "Why does a Plinko board always pile into a bell shape?",
        a: "Each peg is a 50/50 bounce. Landing in bin k means exactly k “rights” out of n: a binomial count. With enough rows it becomes the normal curve.",
      },
      {
        q: "How do airlines decide how many seats to overbook?",
        a: "If each ticket holder shows up with probability 0.92, the number who show is binomial. Airlines choose the overbooking level that keeps P(more than 180 show) tiny.",
      },
      {
        q: "How do factories know a defect rate has secretly gone up?",
        a: "Defects in a sample of 500 follow a binomial distribution. A count far outside μ ± 3σ is a signal that something on the line broke.",
      },
    ],
    coreMath: {
      summary:
        "A **binomial experiment** has ⟦n⟧ independent trials, each with two outcomes (success with probability ⟦p⟧, failure with ⟦q = 1 - p⟧). The number of successes ⟦X⟧ has a **binomial distribution**. When ⟦np > 5⟧ and ⟦nq > 5⟧, its shape is close to a **normal distribution** with the same mean and standard deviation. That lets us use z-scores and the 68-95-99.7 rule for quick estimates.",
      formulas: [
        { label: "Binomial probability", latex: tex`P(X = k) = \binom{n}{k} p^{k} q^{\,n-k}` },
        { label: "Mean and standard deviation", latex: tex`\mu = np, \qquad \sigma = \sqrt{npq}` },
        { label: "Normal approximation (continuity correction)", latex: tex`P(X \ge k) \approx P\!\left(Z \ge \frac{(k - 0.5) - \mu}{\sigma}\right)` },
        { label: "68-95-99.7 rule", latex: tex`P(\mu - \sigma < X < \mu + \sigma) \approx 68\%,\ \ \pm2\sigma \approx 95\%,\ \ \pm3\sigma \approx 99.7\%` },
      ],
      keyIdeas: [
        "The binomial coefficient ⟦\\binom{n}{k}⟧ counts the paths to a bin, which are the entries of Pascal's triangle.",
        "Middle bins have the most paths, which is why the centre fills up fastest.",
        "Check ⟦np > 5⟧ and ⟦nq > 5⟧ before approximating with the normal curve.",
        "Use the continuity correction (±0.5): a discrete count becomes an interval on a continuous scale.",
      ],
    },
    civilian: {
      title: "Will everyone show up to your party?",
      scenario:
        "You invite 40 people and past experience says each RSVP-yes shows up with probability 0.75. Attendance ⟦X \\sim B(40, 0.75)⟧ has ⟦\\mu = 30⟧ and ⟦\\sigma = \\sqrt{40(0.75)(0.25)} \\approx 2.74⟧. By the 95% rule, attendance will almost always land between ⟦30 \\pm 2(2.74)⟧, about **25 to 35 people**. Ordering food for 35 covers you in roughly 97.5% of cases without wasting food for 40.",
      figures: [
        { label: "Expected guests", value: "μ = 30" },
        { label: "Std. deviation", value: "σ ≈ 2.74" },
        { label: "95% range", value: "≈ 25 to 35" },
      ],
      takeaway: "The binomial mean tells you what to expect, and σ tells you how much wiggle room to plan for.",
    },
    careers: [
      { title: "Airline Revenue Analyst", sector: "Aviation", description: "Models no-shows as binomial and uses the normal approximation to set overbooking levels that maximize revenue while keeping bumped passengers rare." },
      { title: "Quality Assurance Engineer", sector: "Manufacturing", description: "Builds control charts from binomial defect counts, investigating when samples fall outside μ ± 3σ." },
      { title: "Clinical Trial Statistician", sector: "Pharma", description: "Uses binomial models for patient response rates to decide whether a new drug works better than chance." },
    ],
    mathInAction: {
      problem:
        "A flight has 180 seats. The airline sells 190 tickets, and each passenger independently shows up with probability 0.92. (a) Find the mean and standard deviation of the number who show up. (b) Check that the normal approximation is appropriate. (c) Estimate the probability that more than 180 passengers show up (someone gets bumped).",
      parts: ["Mean and standard deviation", "Check the conditions", "P(more than 180 show up)"],
      steps: [
        { text: "Binomial with ⟦n = 190⟧, ⟦p = 0.92⟧, ⟦q = 0.08⟧.", latex: tex`\mu = 190(0.92) = 174.8, \qquad \sigma = \sqrt{190(0.92)(0.08)} \approx 3.74` },
        { text: "Conditions: both expected counts exceed 5.", latex: tex`np = 174.8 > 5, \qquad nq = 15.2 > 5 \ \checkmark` },
        { text: "“More than 180” means ⟦X \\ge 181⟧. Apply the continuity correction: use 180.5.", latex: tex`z = \frac{180.5 - 174.8}{3.74} \approx 1.52` },
        { text: "Look up the upper tail of the standard normal.", latex: tex`P(Z > 1.52) \approx 1 - 0.9357 = 0.0643` },
      ],
      answer: "(a) ⟦\\mu = 174.8⟧, ⟦\\sigma \\approx 3.74⟧; (b) conditions met; (c) about a **6.4%** chance that at least one passenger is bumped.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "probability-lab",
      title: "Galton Board: Watch Binomial Become Normal",
      mission: "Drop balls through rows of 50/50 pegs. Compare the experimental histogram with the exact binomial probabilities (red ticks) and the normal curve (green).",
      challenges: [
        "With 10 rows, drop 1 ball at a time 10 times. Why is the histogram so jagged?",
        "Drop 1 000 balls. Which bin fills most? Check that its theoretical probability is C(10, 5)/2¹⁰ ≈ 24.6%.",
        "Change to 4 rows, then 16 rows. When does the normal curve fit the bars best, and how does that relate to np > 5?",
        "Estimate what percent of balls land within μ ± σ for 16 rows. Is it close to 68%?",
      ],
      config: { startTab: "galton" },
    },
  },
]
