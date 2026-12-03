import type { Topic } from "../../../types/curriculum"

const tex = String.raw

const unit6: Topic[] = [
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
  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-discrete-probability-distributions",
    title: "Discrete Random Variables & Probability Distributions",
    teaser: "How many goals will your team score tonight? A probability distribution answers with every possibility at once.",
    level: "core",
    tags: ["random variable", "probability distribution", "expected value", "variance", "standard deviation", "uniform distribution", "probability histogram"],
    covers: [0, 2],
    whyLearn: [
      {
        q: "How do sportsbooks and analysts predict a hockey score?",
        a: "They model goals as a probability distribution: P(0), P(1), P(2), … Every prediction, from the expected score to the chance of a shutout, comes from that table.",
      },
      {
        q: "How much pizza dough should a shop prepare?",
        a: "With a distribution of daily orders, the owner knows both the average demand and how much it swings, so they can prepare enough without huge waste.",
      },
      {
        q: "Why isn't the expected value enough on its own?",
        a: "Two distributions can share a mean of 2 goals but have very different spreads. The standard deviation says how surprising a 0 or a 5 would be.",
      },
    ],
    coreMath: {
      summary:
        "A **random variable** ⟦X⟧ assigns a number to each outcome of a random process. It's **discrete** if it takes separate values (counts). Its **probability distribution** lists each value with its probability; the probabilities are between 0 and 1 and add to 1. It is drawn as a **probability histogram**. The **expected value** ⟦E(X) = \\mu⟧ is the long-run mean. The **variance** measures spread around it, and the **standard deviation** is the square root of the variance. A **uniform** distribution gives every value the same probability, like one roll of a fair die.",
      formulas: [
        { label: "Valid distribution", latex: tex`0 \le P(x) \le 1, \qquad \sum P(x) = 1` },
        { label: "Expected value", latex: tex`E(X) = \mu = \sum x\,P(x)` },
        { label: "Variance", latex: tex`\operatorname{Var}(X) = \sum (x - \mu)^2 P(x) = \sum x^2 P(x) - \mu^2` },
        { label: "Uniform on 1 to n", latex: tex`P(x) = \frac{1}{n}, \qquad E(X) = \frac{n+1}{2}` },
      ],
      keyIdeas: [
        "Check that the probabilities add to 1 before anything else.",
        "E(X) is a weighted mean: values weighted by their probabilities.",
        "E(X) may not be a possible value (2.15 goals).",
        "The shortcut ⟦\\sum x^2P(x) - \\mu^2⟧ saves time on a calculator.",
      ],
    },
    civilian: {
      title: "The food truck's daily batches",
      scenario:
        "A food truck owner tracked how many batches of dough she sells out of on a weekday: 0 batches on 10% of days, 1 on 20%, 2 on 30%, 3 on 25% and 4 on 15%. The expected number is 0(0.10) + 1(0.20) + 2(0.30) + 3(0.25) + 4(0.15) = 2.15 batches, with standard deviation about 1.2. Preparing 3 batches covers 85% of days (0 + 1 + 2 + 3), and preparing 4 covers every day in her records. She chooses 3 batches on regular days and 4 when there's an event nearby.",
      figures: [
        { label: "E(X)", value: "2.15 batches" },
        { label: "σ", value: "≈ 1.2" },
        { label: "Days covered by 3", value: "85%" },
      ],
      takeaway: "A full distribution supports better decisions than the average alone.",
    },
    careers: [
      { title: "Inventory Planner", sector: "Retail", description: "Uses distributions of daily demand to set stock levels that cover most days without leaving shelves overflowing." },
      { title: "Hockey Analytics Analyst", sector: "Pro Sports", description: "Models goals per game as a probability distribution to estimate win probabilities and the value of a power play." },
      { title: "Call Centre Workforce Planner", sector: "Business", description: "Uses the distribution of calls per hour to schedule enough agents that wait times stay short on busy hours." },
    ],
    mathInAction: {
      problem:
        "The number of goals ⟦X⟧ a hockey team scores in a game has this distribution: P(0) = 0.10, P(1) = 0.20, P(2) = 0.30, P(3) = 0.25, P(4) = 0.15. (a) Verify it is a valid distribution. (b) Find E(X). (c) Find the standard deviation. (d) Find P(X ≥ 3).",
      parts: ["Valid?", "Expected value", "Standard deviation", "P(X ≥ 3)"],
      steps: [
        { text: "(a) Every probability is between 0 and 1, and they add to 1.", latex: tex`0.10 + 0.20 + 0.30 + 0.25 + 0.15 = 1` },
        { text: "(b) Multiply each value by its probability and add.", latex: tex`E(X) = 0 + 0.20 + 0.60 + 0.75 + 0.60 = 2.15` },
        { text: "(c) Find ⟦\\sum x^2 P(x)⟧.", latex: tex`0 + 1(0.20) + 4(0.30) + 9(0.25) + 16(0.15) = 6.05` },
        { text: "Subtract ⟦\\mu^2⟧ and take the square root.", latex: tex`\sigma^2 = 6.05 - 2.15^2 = 1.4275, \qquad \sigma \approx 1.19` },
        { text: "(d) Add the probabilities of 3 and 4 goals.", latex: tex`P(X \ge 3) = 0.25 + 0.15 = 0.40` },
      ],
      answer: "(a) Valid; (b) ⟦E(X) = 2.15⟧ goals; (c) ⟦\\sigma \\approx 1.19⟧ goals; (d) ⟦P(X \\ge 3) = 0.40⟧.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Build-a-Distribution",
      mission: "Each slider w₀ to w₄ sets how common 0 to 4 goals are. Desmos divides by the total so the bars always add to 1. The red line marks E(X) and the green band shows μ ± σ. Shape the distribution and watch the mean and spread respond.",
      challenges: [
        "Recreate the worked example: set the weights to 10, 20, 30, 25 and 15. Check that E = 2.15 and σ ≈ 1.19.",
        "Make a uniform distribution. What are E(X) and σ?",
        "Build a distribution with E(X) = 2 but the largest possible σ.",
        "Build one with E(X) = 2 and σ below 0.5. What does it look like?",
      ],
      expressions: [
        { id: "w0", latex: "w_{0}=10", slider: { min: 0, max: 50, step: 1 } },
        { id: "w1", latex: "w_{1}=20", slider: { min: 0, max: 50, step: 1 } },
        { id: "w2", latex: "w_{2}=30", slider: { min: 0, max: 50, step: 1 } },
        { id: "w3", latex: "w_{3}=25", slider: { min: 0, max: 50, step: 1 } },
        { id: "w4", latex: "w_{4}=15", slider: { min: 0, max: 50, step: 1 } },
        { id: "X", latex: "X=\\left[0,1,2,3,4\\right]" },
        { id: "P", latex: "P=\\frac{\\left[w_{0},w_{1},w_{2},w_{3},w_{4}\\right]}{w_{0}+w_{1}+w_{2}+w_{3}+w_{4}}" },
        { id: "E", latex: "E=\\operatorname{total}\\left(XP\\right)" },
        { id: "S", latex: "S=\\sqrt{\\operatorname{total}\\left(X^{2}P\\right)-E^{2}}" },
        { id: "bars", latex: "\\operatorname{polygon}\\left(\\left(X-0.4,0\\right),\\left(X-0.4,P\\right),\\left(X+0.4,P\\right),\\left(X+0.4,0\\right)\\right)", color: "blue" },
        { id: "band", latex: "E-S\\le x\\le E+S\\left\\{0\\le y\\le1\\right\\}", color: "green" },
        { id: "mean", latex: "x=E\\left\\{0\\le y\\le1\\right\\}", color: "red" },
      ],
      bounds: { left: -1, right: 5, bottom: -0.05, top: 1 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-hypergeometric-geometric",
    title: "Hypergeometric & Geometric Distributions",
    teaser: "A rare card appears in 1 of every 12 packs. How many packs until you find one?",
    level: "core",
    tags: ["hypergeometric distribution", "geometric distribution", "waiting time", "without replacement", "quality control", "expected value"],
    covers: [1, 2],
    whyLearn: [
      {
        q: "How many packs do you need to open to get a rare card?",
        a: "With a 1-in-12 chance per pack, you'll need 12 packs on average, but about 18% of collectors still won't have it after 20 packs. That's the geometric distribution.",
      },
      {
        q: "How do factories test a shipment without checking every item?",
        a: "They draw a sample without replacement and use the hypergeometric distribution to find the chance of spotting defects if the batch is bad.",
      },
      {
        q: "Why doesn't the binomial work for drawing cards?",
        a: "Without replacement, each draw changes what's left, so trials aren't independent. The hypergeometric distribution handles that exactly.",
      },
    ],
    coreMath: {
      summary:
        "The **hypergeometric distribution** counts successes ⟦X⟧ in ⟦n⟧ draws **without replacement** from a population of ⟦N⟧ items that contains ⟦a⟧ successes. The trials are dependent, so we count with combinations. The **geometric distribution** counts the number of the trial ⟦X⟧ on which the **first** success occurs, when independent trials each succeed with probability ⟦p⟧. It describes waiting times: rolls until a 6, packs until a rare card. Both have simple formulas for the expected value.",
      formulas: [
        { label: "Hypergeometric", latex: tex`P(X = x) = \frac{\binom{a}{x}\binom{N-a}{n-x}}{\binom{N}{n}}, \qquad E(X) = \frac{na}{N}` },
        { label: "Geometric (first success on trial x)", latex: tex`P(X = x) = (1-p)^{x-1}p, \qquad E(X) = \frac{1}{p}` },
        { label: "Waiting longer than k trials", latex: tex`P(X > k) = (1-p)^k` },
      ],
      keyIdeas: [
        "Without replacement from a small group → hypergeometric.",
        "Independent trials, count of successes → binomial; trial number of first success → geometric.",
        "The geometric distribution is always strongly right-skewed.",
        "If the population is huge compared with the sample, hypergeometric ≈ binomial.",
      ],
    },
    civilian: {
      title: "Chasing a rare trading card",
      scenario:
        "A trading-card company says 1 in 12 packs contains the rare holographic card, so p = 1/12. The number of packs until your first rare card is geometric with mean 1/p = 12 packs. But it's skewed: the chance you still don't have it after 10 packs is (11/12)¹⁰ ≈ 42%, and after 20 packs it's (11/12)²⁰ ≈ 18%. At $5 a pack, about 1 collector in 6 will spend more than $100 without finding it, even though the “average” cost is $60.",
      figures: [
        { label: "Expected packs", value: "12" },
        { label: "Still none after 20", value: "≈ 18%" },
        { label: "Average cost", value: "$60" },
      ],
      takeaway: "The average wait can hide a long, expensive tail.",
    },
    careers: [
      { title: "Quality Assurance Manager", sector: "Manufacturing", description: "Designs acceptance sampling plans with the hypergeometric distribution: how many items to test so a bad batch is very likely to be caught." },
      { title: "Game Economy Designer", sector: "Video Games", description: "Sets drop rates and “pity timers” using the geometric distribution so that unlucky players don't wait unreasonably long for rare items." },
      { title: "Wildlife Ecologist", sector: "Environment", description: "Uses capture–recapture counts, which follow a hypergeometric distribution, to estimate how many animals live in a lake or forest." },
    ],
    mathInAction: {
      problem:
        "(a) A box of 20 light bulbs contains 4 defective bulbs. An inspector tests 5 bulbs, chosen without replacement. Find the probability that exactly 1 is defective, and the expected number of defective bulbs in the sample. (b) A basketball player makes 30% of her three-point attempts, independently. Find the probability her first make is on her third attempt, and the expected number of attempts until her first make.",
      parts: ["Hypergeometric: exactly 1 defective", "Geometric: first make on attempt 3"],
      steps: [
        { text: "(a) Choose 1 of the 4 defective and 4 of the 16 good bulbs, out of all ways to choose 5 from 20.", latex: tex`P(X=1) = \frac{\binom{4}{1}\binom{16}{4}}{\binom{20}{5}} = \frac{4 \times 1820}{15\,504} \approx 0.470` },
        { text: "Expected number of defective bulbs in the sample.", latex: tex`E(X) = \frac{na}{N} = \frac{5 \times 4}{20} = 1` },
        { text: "(b) Miss, miss, then make.", latex: tex`P(X=3) = (0.7)^2(0.3) = 0.147` },
        { text: "Expected number of attempts until the first make.", latex: tex`E(X) = \frac{1}{0.3} \approx 3.33` },
      ],
      answer: "(a) ⟦P(X=1) \\approx 0.470⟧ and ⟦E(X) = 1⟧ defective bulb; (b) ⟦P(X=3) = 0.147⟧ and about **3.33** attempts on average.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Waiting-Time Lab (Geometric Distribution)",
      mission: "The blue bars show the probability that the first success happens on trial k, and the orange dots show the chance it has happened by trial k. The red line marks the expected wait, 1/p. Change p and see how the wait and its long tail change.",
      challenges: [
        "Set p = 1/12 (about 0.083). Read the chance the first rare card is in pack 1, and the chance you have one within 12 packs.",
        "Set p = 0.3. Does the bar at k = 3 match 0.147 from the worked solution?",
        "Why is the tallest bar always at k = 1, even when p is small?",
        "Find p so that a success within 5 trials is 90% likely.",
      ],
      expressions: [
        { id: "p", latex: "p=0.3", slider: { min: 0.02, max: 0.9, step: 0.001 } },
        { id: "K", latex: "K=\\left[1,...,30\\right]" },
        { id: "bars", latex: "\\operatorname{polygon}\\left(\\left(K-0.4,0\\right),\\left(K-0.4,\\left(1-p\\right)^{K-1}p\\right),\\left(K+0.4,\\left(1-p\\right)^{K-1}p\\right),\\left(K+0.4,0\\right)\\right)", color: "blue" },
        { id: "cum", latex: "\\left(K,1-\\left(1-p\\right)^{K}\\right)", color: "orange" },
        { id: "mean", latex: "x=\\frac{1}{p}\\left\\{0\\le y\\le1\\right\\}", color: "red" },
      ],
      bounds: { left: 0, right: 31, bottom: -0.03, top: 1.05 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-normal-distribution",
    title: "The Normal Distribution & the 68–95–99.7 Rule",
    teaser: "How tall should a doorway be so only 1 person in 100 has to duck?",
    level: "core",
    tags: ["normal distribution", "bell curve", "68-95-99.7 rule", "z-score", "standard normal", "area under the curve", "percentiles"],
    covers: [3],
    whyLearn: [
      {
        q: "How do architects choose doorway and desk heights?",
        a: "Body measurements are roughly normal. If heights have mean 170 cm and σ = 9 cm, a doorway that clears the 99th percentile must be about 191 cm plus head clearance.",
      },
      {
        q: "Why do so many things follow a bell curve?",
        a: "When many small, independent effects add up (genes, nutrition, measurement error), the total tends to be normally distributed.",
      },
      {
        q: "How do companies promise battery life?",
        a: "If battery life is normal with mean 14 h and σ = 2 h, they can say about 97.5% of phones last at least 10 hours, two standard deviations below the mean.",
      },
    ],
    coreMath: {
      summary:
        "A **normal distribution** ⟦N(\\mu, \\sigma^2)⟧ is a symmetric, bell-shaped continuous distribution centred at the mean ⟦\\mu⟧, with spread set by ⟦\\sigma⟧. Probabilities are **areas under the curve**, and the total area is 1. The **68–95–99.7 rule**: about 68% of values fall within 1σ of the mean, 95% within 2σ and 99.7% within 3σ. Any normal value converts to the **standard normal** ⟦Z \\sim N(0, 1)⟧ with ⟦z = (x - \\mu)/\\sigma⟧, and a z-table (or technology) gives the area to the left of ⟦z⟧.",
      formulas: [
        { label: "Standardize", latex: tex`z = \frac{x - \mu}{\sigma}` },
        { label: "Area between two values", latex: tex`P(a < X < b) = P(z_a < Z < z_b) = \Phi(z_b) - \Phi(z_a)` },
        { label: "68–95–99.7 rule", latex: tex`P(|Z| < 1) \approx 0.68,\quad P(|Z| < 2) \approx 0.95,\quad P(|Z| < 3) \approx 0.997` },
        { label: "Value at a percentile", latex: tex`x = \mu + z\sigma` },
      ],
      keyIdeas: [
        "For a continuous distribution, P(X = a) = 0, so < and ≤ give the same answer.",
        "Use symmetry: P(Z > 1.5) = P(Z < −1.5).",
        "Sketch the curve and shade the area before calculating.",
        "Check normality with a histogram before using normal calculations.",
      ],
    },
    civilian: {
      title: "Designing a doorway",
      scenario:
        "Suppose adult heights in a population are approximately normal with mean 170 cm and standard deviation 9 cm. About 68% of adults are between 161 and 179 cm, and about 95% are between 152 and 188 cm. Only about 2.3% are taller than 188 cm (z = 2). To fit 99% of people without ducking, a designer finds the 99th percentile: z ≈ 2.326, so x = 170 + 2.326(9) ≈ 191 cm. Ontario's building code requires doorways well above that, which is why almost nobody has to duck.",
      figures: [
        { label: "Within ±1σ", value: "161–179 cm" },
        { label: "Taller than 188 cm", value: "≈ 2.3%" },
        { label: "99th percentile", value: "≈ 191 cm" },
      ],
      takeaway: "The normal curve turns a mean and a standard deviation into percentages of people.",
    },
    careers: [
      { title: "Ergonomic Designer", sector: "Design", description: "Uses normal distributions of body measurements to size seats, desks and cockpits so that 5th- to 95th-percentile users all fit." },
      { title: "Process Engineer", sector: "Manufacturing", description: "Assumes part dimensions are normal and sets limits at μ ± 3σ, so only about 3 parts in 1000 fall outside them by chance." },
      { title: "Psychometrician", sector: "Education", description: "Scales standardized test scores to a normal distribution so that scores and percentiles mean the same thing every year." },
    ],
    mathInAction: {
      problem:
        "Heights of adults are normally distributed with mean 170 cm and standard deviation 9 cm. (a) Use the 68–95–99.7 rule to find the percentage between 161 cm and 179 cm. (b) Find the percentage taller than 188 cm. (c) Find the percentage between 165 cm and 185 cm. (d) What height is the 99th percentile?",
      parts: ["Between 161 and 179", "Taller than 188", "Between 165 and 185", "99th percentile"],
      steps: [
        { text: "(a) 161 and 179 are ⟦170 \\pm 9⟧, one standard deviation either side: about **68%**." },
        { text: "(b) Standardize 188.", latex: tex`z = \frac{188 - 170}{9} = 2 \;\Rightarrow\; P(Z > 2) \approx 0.0228` },
        { text: "(c) Standardize both values.", latex: tex`z_1 = \frac{165 - 170}{9} \approx -0.56, \qquad z_2 = \frac{185 - 170}{9} \approx 1.67` },
        { text: "Subtract the areas to the left.", latex: tex`P = \Phi(1.67) - \Phi(-0.56) \approx 0.9525 - 0.2877 \approx 0.665` },
        { text: "(d) The 99th percentile has ⟦z \\approx 2.326⟧.", latex: tex`x = 170 + 2.326(9) \approx 190.9 \text{ cm}` },
      ],
      answer: "(a) about **68%**; (b) about **2.3%**; (c) about **66.5%**; (d) about **191 cm**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "normal-lab",
      title: "Area-Under-the-Curve Lab",
      mission: "Choose a context, set the mean and standard deviation, then drag the bounds to shade an area. The lab converts each bound to a z-score and reports the probability. Turn on the 68–95–99.7 bands to check your estimates.",
      challenges: [
        "In the heights context, shade 161 to 179 cm. Is the area close to 68%?",
        "Find the percentage of heights above 188 cm. Compare the exact area with the rule's estimate of 2.5%.",
        "Switch to battery life. What percentage of phones last less than 10 hours?",
        "Change σ while keeping the bounds fixed. Why does the shaded percentage change?",
      ],
      config: { startTab: "area" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-confidence-intervals-margin-of-error",
    title: "Confidence Intervals & Margin of Error",
    teaser: "“Accurate within 3.1 percentage points, 19 times out of 20.” Here's what that sentence really means.",
    level: "core",
    tags: ["confidence interval", "margin of error", "sample proportion", "polls", "sample size", "19 times out of 20", "inference"],
    covers: [5],
    migratedFrom: "Confidence Intervals",
    whyLearn: [
      {
        q: "What does “accurate within 3.1 points, 19 times out of 20” mean?",
        a: "If the pollster repeated the survey many times, about 95% of the intervals built this way would contain the true percentage. It's a promise about the method, not this one poll.",
      },
      {
        q: "Why do most national polls survey about 1000 people?",
        a: "A random sample of 1000 gives a margin of error of about ±3.1 points. Halving that error would need about 4000 people: four times the cost.",
      },
      {
        q: "If a poll says 42% vs 45%, is the race really close?",
        a: "With a ±3-point margin, the intervals overlap. The poll can't tell who's ahead, so “statistical tie” is the honest headline.",
      },
    ],
    coreMath: {
      summary:
        "A **sample proportion** ⟦\\hat{p}⟧ estimates an unknown population proportion ⟦p⟧. Because samples vary, we report a **confidence interval**: ⟦\\hat{p} \\pm ME⟧, where the **margin of error** depends on the confidence level (through ⟦z^*⟧) and the sample size. A **95% confidence interval** comes from a method that captures the true value in about 95% of samples (“19 times out of 20”). Larger samples give smaller margins, but only in proportion to ⟦1/\\sqrt{n}⟧. Higher confidence requires a wider interval. The formula assumes a random sample and ⟦n\\hat{p}⟧ and ⟦n(1-\\hat{p})⟧ both at least 10.",
      formulas: [
        { label: "Margin of error (proportion)", latex: tex`ME = z^*\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}` },
        { label: "Confidence interval", latex: tex`\hat{p} - ME < p < \hat{p} + ME` },
        { label: "Critical values", latex: tex`90\%: 1.645,\quad 95\%: 1.96,\quad 99\%: 2.576` },
        { label: "Sample size for a target ME", latex: tex`n = \left(\frac{z^*}{ME}\right)^2 \hat{p}(1-\hat{p}) \le \left(\frac{z^*}{ME}\right)^2 (0.25)` },
      ],
      keyIdeas: [
        "Quadrupling ⟦n⟧ halves the margin of error.",
        "Use ⟦\\hat{p} = 0.5⟧ when planning a sample: it gives the largest (safest) ⟦n⟧.",
        "The margin of error covers random sampling error only, not bias.",
        "A specific interval either contains ⟦p⟧ or it doesn't; the 95% refers to the method.",
      ],
    },
    civilian: {
      title: "Reading an election poll",
      scenario:
        "A polling firm surveys 1000 randomly selected Ontario voters and finds 42% support Party A. The 95% margin of error is 1.96 × √(0.42 × 0.58 ÷ 1000) ≈ 0.031, or ±3.1 points, giving the interval 38.9% to 45.1%. If Party B polls at 45% in the same survey, the two intervals overlap substantially, so the poll can't say who's actually ahead. To get a ±2-point margin, the firm would need about 1.96² × 0.25 ÷ 0.02² ≈ 2401 voters.",
      figures: [
        { label: "Sample", value: "1000 voters" },
        { label: "95% interval", value: "38.9%–45.1%" },
        { label: "n for ±2 points", value: "≈ 2401" },
      ],
      takeaway: "Every poll result is a range, not a single number.",
    },
    careers: [
      { title: "Pollster", sector: "Media & Politics", description: "Chooses sample sizes to hit a target margin of error, and reports results as intervals so leads within the margin aren't overstated." },
      { title: "Clinical Statistician", sector: "Pharma", description: "Reports drug effects with confidence intervals, so regulators see both the estimated benefit and how precise it is." },
      { title: "Market Researcher", sector: "Business", description: "Estimates the share of customers who'd buy a new product, with a margin of error that tells the company how much risk is left." },
    ],
    mathInAction: {
      problem:
        "In a random sample of 1000 Ontario voters, 420 support a proposal. (a) Find the sample proportion. (b) Construct a 95% confidence interval for the true proportion. (c) Interpret the interval. (d) How large a sample is needed for a margin of error of 2 percentage points at 95% confidence?",
      parts: ["Sample proportion", "95% confidence interval", "Interpretation", "Sample size"],
      steps: [
        { text: "(a) Divide by the sample size.", latex: tex`\hat{p} = \frac{420}{1000} = 0.42` },
        { text: "(b) Margin of error with ⟦z^* = 1.96⟧.", latex: tex`ME = 1.96\sqrt{\frac{0.42(0.58)}{1000}} \approx 1.96(0.01561) \approx 0.0306` },
        { text: "Build the interval.", latex: tex`0.42 \pm 0.0306 \;\Rightarrow\; 0.389 < p < 0.451` },
        { text: "(c) We are 95% confident that between about 38.9% and 45.1% of all Ontario voters support the proposal: the method used captures the true proportion in 95% of samples." },
        { text: "(d) Plan with ⟦\\hat{p} = 0.5⟧, the worst case.", latex: tex`n = \left(\frac{1.96}{0.02}\right)^2(0.25) = 2401` },
      ],
      answer: "(a) ⟦\\hat{p} = 0.42⟧; (b) **38.9% to 45.1%**; (c) 95% confidence that the true support is in this range; (d) **2401** voters.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "normal-lab",
      title: "Confidence-Interval Machine",
      mission: "The true answer is secretly 62%. Take many random samples, and each one draws its own confidence interval. Count how many intervals catch the truth, then change the sample size and confidence level to see what each one controls.",
      challenges: [
        "Take 100 samples at 95% confidence. About how many intervals miss the green line? Is that what you expected?",
        "Switch to 99%. What happens to the width of the intervals and to the capture rate?",
        "Change n from 400 to 1600. By what factor does the margin of error shrink?",
        "Explain why “there is a 95% chance the true value is in this interval” is not quite right for one specific interval.",
      ],
      config: { startTab: "ci" },
    },
  },
]


const UNIT6_ORDER = [
  "mdm4u-discrete-probability-distributions",
  "mdm4u-binomial-to-normal",
  "mdm4u-hypergeometric-geometric",
  "mdm4u-normal-distribution",
  "mdm4u-confidence-intervals-margin-of-error",
]

export const mdm4uUnit6Topics: Topic[] = [...unit6].sort((a, b) => UNIT6_ORDER.indexOf(a.id) - UNIT6_ORDER.indexOf(b.id))
