import type { Topic } from "../../../types/curriculum"

const tex = String.raw

const enriched: Topic[] = [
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
  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-sampling-distributions-clt",
    title: "Sampling Distributions & the Central Limit Theorem",
    teaser: "Single drive-thru waits are wildly unpredictable. Averages of 36 waits are almost perfectly bell-shaped.",
    level: "enriched",
    tags: ["sampling distribution", "Central Limit Theorem", "standard error", "sample mean", "AP Statistics", "skewed populations"],
    covers: [3],
    whyLearn: [
      {
        q: "Why can statisticians use the normal curve even when data are skewed?",
        a: "The Central Limit Theorem: averages of large enough samples are approximately normal, whatever the shape of the original data.",
      },
      {
        q: "Why are averages more predictable than single values?",
        a: "Highs and lows cancel out. The spread of sample means is σ ÷ √n, so a sample of 36 has means 6 times less variable than single values.",
      },
      {
        q: "How does a factory know its filling machine is drifting?",
        a: "It averages small samples every hour. Thanks to the CLT, those averages follow a predictable normal curve, so an unusual average is a clear warning sign.",
      },
    ],
    coreMath: {
      summary:
        "A **statistic** like ⟦\\bar{x}⟧ varies from sample to sample; its distribution over all possible samples is the **sampling distribution**. For random samples of size ⟦n⟧ from a population with mean ⟦\\mu⟧ and standard deviation ⟦\\sigma⟧, the sample means have mean ⟦\\mu⟧ and standard deviation ⟦\\sigma/\\sqrt{n}⟧, called the **standard error**. The **Central Limit Theorem (CLT)** says that for large enough ⟦n⟧ (a common guideline is ⟦n \\ge 30⟧), the sampling distribution of ⟦\\bar{x}⟧ is approximately normal, even when the population is skewed. That's why normal-based confidence intervals and tests work so widely.",
      formulas: [
        { label: "Centre of the sampling distribution", latex: tex`\mu_{\bar{x}} = \mu` },
        { label: "Standard error", latex: tex`\sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}` },
        { label: "CLT", latex: tex`\bar{x} \;\dot\sim\; N\!\left(\mu, \frac{\sigma^2}{n}\right) \text{ for large } n` },
        { label: "z for a sample mean", latex: tex`z = \frac{\bar{x} - \mu}{\sigma/\sqrt{n}}` },
      ],
      keyIdeas: [
        "Sample means are centred on the true mean: ⟦\\bar{x}⟧ is unbiased.",
        "Quadrupling ⟦n⟧ halves the standard error.",
        "The more skewed the population, the larger ⟦n⟧ needs to be.",
        "The CLT is about the distribution of averages, not of individual values.",
      ],
    },
    civilian: {
      title: "The drive-thru promise",
      scenario:
        "Suppose single drive-thru waits are right-skewed with mean 4 minutes and standard deviation 4 minutes. About 29% of individual cars wait more than 5 minutes, so a single car's wait is hard to predict. But the average wait of 36 cars has standard error 4 ÷ √36 ≈ 0.67 min and is approximately normal by the CLT. An average above 5 minutes would need z = (5 − 4) ÷ 0.67 = 1.5, which happens only about 6.7% of the time. That's why the manager tracks hourly averages, not single cars, to spot real slowdowns.",
      figures: [
        { label: "Single car > 5 min", value: "≈ 29%" },
        { label: "Standard error (n = 36)", value: "≈ 0.67 min" },
        { label: "Average of 36 > 5 min", value: "≈ 6.7%" },
      ],
      takeaway: "Individuals are unpredictable; averages of many are reliably normal.",
    },
    careers: [
      { title: "Quality Control Statistician", sector: "Manufacturing", description: "Builds X-bar control charts from sample means; the CLT sets their limits at μ ± 3σ/√n." },
      { title: "Operations Manager", sector: "Food Service", description: "Monitors average service times per hour, using the standard error to tell real slowdowns from normal variation." },
      { title: "Survey Statistician", sector: "Statistics Canada", description: "Relies on sampling distributions to attach margins of error to national estimates such as average household income." },
    ],
    mathInAction: {
      problem:
        "Drive-thru waits have mean 4 min and standard deviation 4 min, and are strongly right-skewed. (a) For random samples of 36 cars, find the mean and standard error of ⟦\\bar{x}⟧. (b) Find the probability that the mean wait of 36 cars exceeds 5 minutes. (c) Explain why part (b) can use the normal distribution even though the waits are skewed.",
      parts: ["Mean and standard error", "P(mean > 5)", "Why normal?"],
      steps: [
        { text: "(a) The sampling distribution is centred at the population mean.", latex: tex`\mu_{\bar{x}} = 4, \qquad \sigma_{\bar{x}} = \frac{4}{\sqrt{36}} = \frac{4}{6} \approx 0.667` },
        { text: "(b) Standardize 5 minutes.", latex: tex`z = \frac{5 - 4}{0.667} = 1.5` },
        { text: "Find the upper-tail area.", latex: tex`P(\bar{x} > 5) = P(Z > 1.5) \approx 1 - 0.9332 = 0.0668` },
        { text: "(c) With ⟦n = 36 \\ge 30⟧, the Central Limit Theorem says the sample mean is approximately normal even though individual waits are skewed." },
      ],
      answer: "(a) Mean 4 min, standard error ≈ 0.667 min; (b) ⟦P(\\bar{x} > 5) \\approx 0.067⟧; (c) the CLT makes ⟦\\bar{x}⟧ approximately normal for ⟦n = 36⟧.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "normal-lab",
      title: "Central Limit Theorem Machine",
      mission: "Draw thousands of samples of drive-thru waits and plot each sample's average. Start with n = 1, where the histogram is badly skewed, and increase n until the sample means form a bell curve centred on 4 minutes.",
      challenges: [
        "With n = 1, describe the shape of the histogram. Why does it look like that?",
        "At which sample size does the histogram first look roughly normal to you?",
        "For n = 30, compare the SD of the sample means with the theory σ ÷ √n.",
        "Predict the SD of the means for n = 60 before you draw. Were you right?",
      ],
      config: { startTab: "clt" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-hypothesis-testing-p-values",
    title: "Hypothesis Testing & p-Values",
    teaser: "Your friend says she can taste the difference between two colas. 16 correct out of 20: skill or luck?",
    level: "enriched",
    tags: ["hypothesis testing", "p-value", "null hypothesis", "significance level", "Type I error", "Type II error", "AP Statistics"],
    covers: [0],
    whyLearn: [
      {
        q: "How can you tell skill from luck?",
        a: "Assume it's luck (the null hypothesis) and ask how often luck alone would do this well. If guessing gets 16 of 20 right only 0.6% of the time, luck is a poor explanation.",
      },
      {
        q: "What does “statistically significant” mean in a news story?",
        a: "That the result would be unlikely (usually under 5%) if there were really no effect. It does NOT mean the effect is big or important.",
      },
      {
        q: "Why do medical trials worry about two kinds of mistakes?",
        a: "Approving a useless drug (Type I error) and rejecting a good one (Type II error) are both costly. The significance level controls the first; sample size reduces the second.",
      },
    ],
    coreMath: {
      summary:
        "A **hypothesis test** weighs evidence against a default claim. The **null hypothesis** ⟦H_0⟧ says “no effect” (she's guessing: ⟦p = 0.5⟧); the **alternative** ⟦H_a⟧ says what you suspect (⟦p > 0.5⟧). Assuming ⟦H_0⟧ is true, the **p-value** is the probability of a result at least as extreme as the one observed. If the p-value is below the **significance level** ⟦\\alpha⟧ (often 0.05), reject ⟦H_0⟧. Rejecting a true ⟦H_0⟧ is a **Type I error** (probability ⟦\\alpha⟧); failing to reject a false ⟦H_0⟧ is a **Type II error**.",
      formulas: [
        { label: "Hypotheses (one proportion)", latex: tex`H_0: p = p_0 \qquad H_a: p > p_0` },
        { label: "Exact p-value (binomial)", latex: tex`P(X \ge k) = \sum_{x=k}^{n} \binom{n}{x} p_0^{\,x}(1-p_0)^{n-x}` },
        { label: "Test statistic (large n)", latex: tex`z = \frac{\hat{p} - p_0}{\sqrt{p_0(1-p_0)/n}}` },
        { label: "Decision rule", latex: tex`\text{p-value} < \alpha \;\Rightarrow\; \text{reject } H_0` },
      ],
      keyIdeas: [
        "The p-value is NOT the probability that ⟦H_0⟧ is true.",
        "“Fail to reject” is not the same as “prove H₀”.",
        "Choose ⟦\\alpha⟧ before looking at the data.",
        "Very large samples can make tiny, unimportant effects significant.",
      ],
    },
    civilian: {
      title: "The cola taste test",
      scenario:
        "Your friend claims she can tell brand-name cola from store brand. In 20 blind trials she's right 16 times. If she were only guessing, the number right would be binomial with n = 20 and p = 0.5. The chance of 16 or more by luck is (4845 + 1140 + 190 + 20 + 1) ÷ 2²⁰ = 6196 ÷ 1 048 576 ≈ 0.006. Since 0.006 < 0.05, you reject “just guessing”: the evidence supports her claim. If she'd scored 13 of 20, the p-value would be about 0.13, not enough evidence.",
      figures: [
        { label: "Correct", value: "16 of 20" },
        { label: "p-value", value: "≈ 0.006" },
        { label: "Decision (α = 0.05)", value: "reject H₀" },
      ],
      takeaway: "A small p-value means “this would be surprising if it were only chance”.",
    },
    careers: [
      { title: "Biostatistician", sector: "Pharma", description: "Pre-registers hypotheses and significance levels for clinical trials and calculates the p-values that regulators use to judge new drugs." },
      { title: "A/B Testing Analyst", sector: "Tech", description: "Tests whether a new app design really increases sign-ups or the difference is just random noise, before the company rolls it out." },
      { title: "Forensic Accountant", sector: "Finance", description: "Tests whether patterns in financial records (like digit frequencies) differ significantly from what honest data would show." },
    ],
    mathInAction: {
      problem:
        "A student claims she can tell two colas apart. In 20 blind trials she is correct 16 times. (a) State the hypotheses. (b) Find the exact p-value. (c) Make a decision at α = 0.05 and state a conclusion in context. (d) Describe a Type I error in this situation.",
      parts: ["Hypotheses", "p-value", "Decision", "Type I error"],
      steps: [
        { text: "(a) Let ⟦p⟧ be her true probability of a correct identification.", latex: tex`H_0: p = 0.5 \;(\text{guessing}) \qquad H_a: p > 0.5` },
        { text: "(b) Under ⟦H_0⟧, ⟦X \\sim B(20, 0.5)⟧. Add the probabilities of 16 or more correct.", latex: tex`P(X \ge 16) = \frac{\binom{20}{16} + \binom{20}{17} + \binom{20}{18} + \binom{20}{19} + \binom{20}{20}}{2^{20}}` },
        { text: "Evaluate.", latex: tex`= \frac{4845 + 1140 + 190 + 20 + 1}{1\,048\,576} = \frac{6196}{1\,048\,576} \approx 0.0059` },
        { text: "(c) Since 0.0059 < 0.05, reject ⟦H_0⟧. There is strong evidence that she can tell the colas apart better than by guessing." },
        { text: "(d) A Type I error would be concluding she can taste the difference when she was really just guessing and got lucky." },
      ],
      answer: "(a) ⟦H_0: p = 0.5⟧, ⟦H_a: p > 0.5⟧; (b) p-value ≈ **0.0059**; (c) reject ⟦H_0⟧: strong evidence of real ability; (d) believing in a skill she doesn't have.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Rossman/Chance Applets",
      title: "One Proportion Inference Applet",
      url: "https://www.rossmanchance.com/applets/index2021.html",
      mission: "Open the Rossman/Chance applet collection and choose “One proportion inference”. Simulate thousands of 20-trial taste tests by pure guessing (probability 0.5), then count how often guessing does as well as 16 correct. That fraction is the simulated p-value.",
      challenges: [
        "Set the probability to 0.5 and the number of trials to 20. Simulate 1000 repetitions. Describe the shape of the results.",
        "Count how many repetitions had 16 or more successes. Is your simulated p-value close to 0.006?",
        "Repeat for an observed 13 out of 20. Would you reject “just guessing” now?",
        "How many correct out of 20 are needed for a p-value below 0.05?",
      ],
      timeEstimate: "15–20 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-chi-square-tests",
    title: "Chi-Square Tests: Is This Die Fair?",
    teaser: "A die lands on 6 thirty-two times in 120 rolls. Is it loaded, or is that just luck?",
    level: "enriched",
    tags: ["chi-square", "goodness of fit", "test of independence", "observed vs expected", "degrees of freedom", "AP Statistics", "categorical data"],
    covers: [1],
    whyLearn: [
      {
        q: "How do casino regulators test dice and roulette wheels?",
        a: "They compare observed counts with the counts a fair device should give. The chi-square statistic measures the total mismatch in one number.",
      },
      {
        q: "Can you test whether two categories are related?",
        a: "Yes. A chi-square test of independence checks, for example, whether preferred study method depends on grade, using a two-way table.",
      },
      {
        q: "Why not just eyeball the bar graph?",
        a: "Random counts always wobble. Chi-square tells you whether the wobble is bigger than chance usually produces.",
      },
    ],
    coreMath: {
      summary:
        "Chi-square (⟦\\chi^2⟧) tests compare **observed** counts ⟦O⟧ with **expected** counts ⟦E⟧ under a null hypothesis. A **goodness-of-fit** test checks one categorical variable against a claimed distribution (a fair die: each face expected ⟦n/6⟧ times), with ⟦k - 1⟧ **degrees of freedom** for ⟦k⟧ categories. A **test of independence** uses a two-way table, with expected counts ⟦\\frac{\\text{row total} \\times \\text{column total}}{\\text{grand total}}⟧ and ⟦(r-1)(c-1)⟧ degrees of freedom. Large ⟦\\chi^2⟧ values mean poor fit; compare with a critical value or find the p-value. Expected counts should be at least 5.",
      formulas: [
        { label: "Chi-square statistic", latex: tex`\chi^2 = \sum \frac{(O - E)^2}{E}` },
        { label: "Goodness of fit", latex: tex`df = k - 1` },
        { label: "Independence: expected count", latex: tex`E = \frac{(\text{row total})(\text{column total})}{\text{grand total}}, \quad df = (r-1)(c-1)` },
        { label: "Critical value example", latex: tex`\chi^2_{0.05,\,5} \approx 11.07` },
      ],
      keyIdeas: [
        "Use counts, never percentages, in the formula.",
        "Every expected count should be at least 5.",
        "⟦\\chi^2⟧ is always ≥ 0; only large values are evidence against ⟦H_0⟧.",
        "A significant result says something doesn't fit; look at the biggest ⟦(O-E)^2/E⟧ terms to see what.",
      ],
    },
    civilian: {
      title: "The board-game night dispute",
      scenario:
        "Your friend's “lucky” die seems to roll a lot of sixes. You roll it 120 times and get 12, 16, 20, 18, 22 and 32 for faces 1 to 6. A fair die would give 20 of each. The contributions (O − E)² ÷ E are 3.2, 0.8, 0, 0.2, 0.2 and 7.2, for χ² = 11.6 with 5 degrees of freedom. The 5% critical value is 11.07, and the p-value is about 0.04, so there's evidence (though not overwhelming) that the die is unfair. Most of the χ² comes from too many sixes and too few ones: exactly what a die weighted opposite the 6 would do.",
      figures: [
        { label: "χ²", value: "11.6" },
        { label: "Critical value (5%)", value: "11.07" },
        { label: "p-value", value: "≈ 0.04" },
      ],
      takeaway: "Chi-square turns “that looks suspicious” into a measured amount of evidence.",
    },
    careers: [
      { title: "Gaming Regulator", sector: "Government", description: "Runs goodness-of-fit tests on dice, cards and slot-machine outcomes to certify that casino games are fair." },
      { title: "Geneticist", sector: "Biotech", description: "Tests whether observed offspring counts fit the ratios Mendel's laws predict, such as 9:3:3:1." },
      { title: "Market Researcher", sector: "Business", description: "Uses chi-square tests of independence to see whether product preference differs by age group or region." },
    ],
    mathInAction: {
      problem:
        "A die is rolled 120 times with observed counts 12, 16, 20, 18, 22 and 32 for faces 1 to 6. Test at the 5% level whether the die is fair. (a) State the hypotheses and expected counts. (b) Calculate ⟦\\chi^2⟧. (c) Compare with the critical value and conclude.",
      parts: ["Hypotheses and expected counts", "Chi-square statistic", "Decision"],
      steps: [
        { text: "(a) ⟦H_0⟧: the die is fair (each face has probability ⟦\\tfrac16⟧). ⟦H_a⟧: at least one face has a different probability. Expected count per face:", latex: tex`E = 120 \times \tfrac{1}{6} = 20` },
        { text: "(b) Compute ⟦(O - E)^2 / E⟧ for each face.", latex: tex`\tfrac{64}{20} + \tfrac{16}{20} + \tfrac{0}{20} + \tfrac{4}{20} + \tfrac{4}{20} + \tfrac{144}{20}` },
        { text: "Add them.", latex: tex`\chi^2 = 3.2 + 0.8 + 0 + 0.2 + 0.2 + 7.2 = 11.6` },
        { text: "(c) There are 6 categories, so ⟦df = 5⟧ and the 5% critical value is 11.07.", latex: tex`11.6 > 11.07 \;\Rightarrow\; \text{reject } H_0 \quad (p \approx 0.041)` },
        { text: "Conclusion: there is evidence at the 5% level that the die is not fair. Face 6 (+12 above expected) and face 1 (−8) contribute most." },
      ],
      answer: "(a) ⟦H_0⟧: fair die, ⟦E = 20⟧ per face; (b) ⟦\\chi^2 = 11.6⟧; (c) 11.6 > 11.07, so **reject** ⟦H_0⟧: evidence the die is loaded toward 6 (p ≈ 0.04).",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "dice-experiment-lab",
      title: "Loaded-Die Inspector with Chi-Square",
      mission: "This mystery die may be fair or loaded. Roll it, watch the observed counts and the χ² statistic update, and decide using the 5% critical value 11.07. Then request a new mystery die and test again.",
      challenges: [
        "Roll 30 times and read χ². Can you make a confident decision yet? Why or why not?",
        "Roll 600 times. Make your verdict using χ² and 11.07, then check it with the verdict buttons.",
        "Test five different mystery dice with 300 rolls each. How often did χ² lead you to the right answer?",
        "With a fair die, about how often should χ² exceed 11.07 just by chance?",
      ],
      config: { startTab: "mystery" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-graph-theory-networks-matrices",
    title: "Networks, Graph Theory & Matrices",
    teaser: "Could you walk across all seven bridges of Königsberg exactly once? Euler proved it's impossible in 1736.",
    level: "enriched",
    tags: ["graph theory", "networks", "Euler paths", "adjacency matrix", "matrices", "vertex degree", "routes"],
    covers: [5],
    migratedFrom: "Matrices & Data Arrays",
    whyLearn: [
      {
        q: "How did a puzzle about bridges start a whole branch of math?",
        a: "Euler replaced land with dots and bridges with lines, then showed a walk crossing each bridge once needs at most 2 dots with an odd number of lines. Königsberg had 4.",
      },
      {
        q: "How do apps count routes between places?",
        a: "Store the network as an adjacency matrix A. The entries of A² count 2-step routes, A³ counts 3-step routes, and so on.",
      },
      {
        q: "Can a snowplow clear every street without repeating one?",
        a: "Only if the street network has 0 or 2 intersections with an odd number of streets. Cities use this to plan plow and garbage routes.",
      },
    ],
    coreMath: {
      summary:
        "A **graph (network)** is a set of **vertices** joined by **edges**. The **degree** of a vertex is the number of edges meeting it, and the degrees always add to twice the number of edges. An **Euler path** uses every edge exactly once; it exists in a connected graph only if 0 or 2 vertices have odd degree (with 2, it starts at one odd vertex and ends at the other). An **Euler circuit** returns to its start and needs every degree even. A graph with ⟦n⟧ vertices can be stored as an ⟦n \\times n⟧ **adjacency matrix** ⟦A⟧ whose entry ⟦a_{ij}⟧ is the number of edges from ⟦i⟧ to ⟦j⟧. Then ⟦(A^k)_{ij}⟧ counts the walks of length ⟦k⟧ from ⟦i⟧ to ⟦j⟧.",
      formulas: [
        { label: "Handshake lemma", latex: tex`\sum \deg(v) = 2 \times (\text{number of edges})` },
        { label: "Euler path condition", latex: tex`\#\{\text{odd-degree vertices}\} \in \{0, 2\}` },
        { label: "Matrix multiplication entry", latex: tex`(AB)_{ij} = \sum_{k} a_{ik}\,b_{kj}` },
        { label: "Walks of length k", latex: tex`(A^k)_{ij} = \text{number of } k\text{-step walks from } i \text{ to } j` },
      ],
      keyIdeas: [
        "The diagonal of ⟦A^2⟧ gives each vertex's degree (in a simple graph).",
        "Undirected graphs have symmetric adjacency matrices.",
        "Matrices also store data tables: rows are individuals, columns are variables.",
        "Euler is about edges; Hamilton paths (visit every vertex once) are much harder.",
      ],
    },
    civilian: {
      title: "Planning a snowplow route",
      scenario:
        "A small town has 4 neighbourhoods, A, B, C and D, joined by 5 roads: A–B, A–C, B–C, B–D and C–D. The degrees are A: 2, B: 3, C: 3, D: 2, and they add to 10, twice the 5 roads. Exactly two vertices (B and C) have odd degree, so a plow can clear every road exactly once, but only by starting at B and finishing at C (or the reverse), for example B → A → C → B → D → C. Adding one more road between B and C would make every degree even and allow a loop back to the garage.",
      figures: [
        { label: "Roads", value: "5" },
        { label: "Odd-degree vertices", value: "B and C" },
        { label: "Euler path", value: "B → … → C" },
      ],
      takeaway: "Count odd-degree vertices before driving a single kilometre.",
    },
    careers: [
      { title: "Logistics Route Optimizer", sector: "Supply Chain", description: "Models delivery networks as graphs to plan routes that cover every street or stop with as little repetition as possible." },
      { title: "Social Network Analyst", sector: "Tech", description: "Uses adjacency matrices and their powers to find influential users and count friend-of-friend connections." },
      { title: "Electrical Grid Engineer", sector: "Energy", description: "Represents the power grid as a network to find weak points where one failed line would disconnect a region." },
    ],
    mathInAction: {
      problem:
        "Four towns are joined by roads A–B, A–C, B–C, B–D and C–D. (a) Write the adjacency matrix ⟦A⟧ (rows and columns in the order A, B, C, D). (b) Compute ⟦A^2⟧ and interpret the entry in row B, column C. (c) Does an Euler path exist? If so, where must it start and end?",
      parts: ["Adjacency matrix", "A² and 2-step routes", "Euler path"],
      steps: [
        { text: "(a) Put 1 wherever two towns are joined by a road.", latex: tex`A = \begin{bmatrix} 0&1&1&0 \\ 1&0&1&1 \\ 1&1&0&1 \\ 0&1&1&0 \end{bmatrix}` },
        { text: "(b) Multiply ⟦A \\times A⟧ row by column.", latex: tex`A^2 = \begin{bmatrix} 2&1&1&2 \\ 1&3&2&1 \\ 1&2&3&1 \\ 2&1&1&2 \end{bmatrix}` },
        { text: "The entry in row B, column C is 2: there are two 2-step routes from B to C, namely B → A → C and B → D → C. The diagonal entries (2, 3, 3, 2) are the degrees." },
        { text: "(c) Degrees are A: 2, B: 3, C: 3, D: 2. Exactly two vertices are odd, so an Euler path exists. It must start at B and end at C (or vice versa), e.g. B → A → C → B → D → C." },
      ],
      answer: "(a) rows A: [0, 1, 1, 0], B: [1, 0, 1, 1], C: [1, 1, 0, 1], D: [0, 1, 1, 0]; (b) ⟦(A^2)_{BC} = 2⟧: two 2-step routes from B to C; (c) yes, an Euler path from **B to C** (e.g. B → A → C → B → D → C).",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Mathigon",
      title: "Mathigon: The Bridges of Königsberg",
      url: "https://mathigon.org/course/graph-theory/bridges",
      mission: "Work through Mathigon's interactive Bridges of Königsberg chapter. Try to draw routes across several cities' bridges, discover Euler's rule about odd-degree vertices, and test it on new maps.",
      challenges: [
        "Try to cross all seven Königsberg bridges exactly once. Record each land mass's degree when you give up.",
        "For each city map that does work, count the odd-degree vertices. What pattern do you see?",
        "Explain Euler's rule in your own words: why must every “middle” vertex of a path have even degree?",
        "Draw the snowplow network from the worked example and write its adjacency matrix.",
      ],
      timeEstimate: "20–25 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-markov-chains",
    title: "Markov Chains: Predicting What Comes Next",
    teaser: "If today is sunny, what's the chance it's sunny in two days? And in the long run?",
    level: "enriched",
    tags: ["Markov chains", "transition matrix", "steady state", "matrices", "probability vectors", "predictive text", "PageRank"],
    covers: [4, 5],
    whyLearn: [
      {
        q: "How does your phone's predictive text guess the next word?",
        a: "Simple models use Markov chains: the next word depends on the current one, with probabilities learned from huge amounts of text.",
      },
      {
        q: "How did Google first rank web pages?",
        a: "PageRank imagines a surfer clicking random links, a giant Markov chain. Pages the surfer visits most in the long run rank highest.",
      },
      {
        q: "Can you predict the weather far into the future this way?",
        a: "Not day by day, but the steady state says what fraction of days are sunny in the long run, no matter what today is like.",
      },
    ],
    coreMath: {
      summary:
        "A **Markov chain** moves between **states** at each step, and the probability of the next state depends only on the current state. A **transition matrix** ⟦P⟧ holds these probabilities, with ⟦p_{ij}⟧ the chance of moving from state ⟦i⟧ to state ⟦j⟧; each row adds to 1. If ⟦S_0⟧ is the starting probability vector (a row), then ⟦S_n = S_0 P^n⟧ gives the probabilities after ⟦n⟧ steps. Many chains settle into a **steady state** ⟦S⟧ with ⟦SP = S⟧: long-run proportions that don't depend on the start.",
      formulas: [
        { label: "Transition matrix (2 states)", latex: tex`P = \begin{bmatrix} p_{11} & p_{12} \\ p_{21} & p_{22} \end{bmatrix}, \quad \text{rows sum to } 1` },
        { label: "After n steps", latex: tex`S_n = S_0 P^n` },
        { label: "Steady state", latex: tex`SP = S, \quad \text{entries of } S \text{ sum to } 1` },
        { label: "Two-state steady state", latex: tex`S = \left[\frac{p_{21}}{p_{12} + p_{21}},\; \frac{p_{12}}{p_{12} + p_{21}}\right]` },
      ],
      keyIdeas: [
        "The chain has no memory beyond the current state.",
        "Multiply the row vector on the LEFT of the matrix.",
        "Powers of ⟦P⟧ approach a matrix whose rows all equal the steady state.",
        "Check: every probability vector's entries must add to 1.",
      ],
    },
    civilian: {
      title: "A simple weather model",
      scenario:
        "Suppose that in a town, a sunny day is followed by another sunny day 80% of the time and by rain 20% of the time, while a rainy day is followed by sun 40% of the time and rain 60%. If today is sunny, the chance of sun in two days is 0.8(0.8) + 0.2(0.4) = 0.72. In the long run, the steady state is 0.4 ÷ (0.2 + 0.4) = 2/3 sunny and 1/3 rainy, whatever today's weather. After about a week, today's weather barely matters any more.",
      figures: [
        { label: "Sunny → sunny", value: "80%" },
        { label: "Sunny in 2 days", value: "72%" },
        { label: "Long-run sunny days", value: "2/3" },
      ],
      takeaway: "A transition matrix predicts the next step and the long-run balance.",
    },
    careers: [
      { title: "Machine Learning Engineer", sector: "Tech", description: "Builds sequence models, from simple Markov chains to modern language models, that predict the next word, song or click." },
      { title: "Credit Risk Analyst", sector: "Banking", description: "Uses transition matrices of credit ratings to estimate how many loans will move from good standing to default over several years." },
      { title: "Health Economist", sector: "Health Care", description: "Models patients moving between health states (healthy, ill, recovered) to compare the long-run costs and benefits of treatments." },
    ],
    mathInAction: {
      problem:
        "Weather follows a Markov chain with states Sunny and Rainy and transition matrix ⟦P = \\begin{bmatrix} 0.8 & 0.2 \\\\ 0.4 & 0.6 \\end{bmatrix}⟧. Today is sunny. (a) Find the probability of sun tomorrow and in two days. (b) Find the steady state. (c) Interpret the steady state.",
      parts: ["One and two days ahead", "Steady state", "Interpretation"],
      steps: [
        { text: "(a) Start with ⟦S_0 = [1,\\ 0]⟧. One step:", latex: tex`S_1 = [1,\ 0]\,P = [0.8,\ 0.2]` },
        { text: "Two steps:", latex: tex`S_2 = [0.8,\ 0.2]\,P = [0.8(0.8) + 0.2(0.4),\; 0.8(0.2) + 0.2(0.6)] = [0.72,\ 0.28]` },
        { text: "(b) Let ⟦S = [s,\\ 1-s]⟧ and solve ⟦SP = S⟧ using the first entry.", latex: tex`0.8s + 0.4(1-s) = s \;\Rightarrow\; 0.4 = 0.6s \;\Rightarrow\; s = \tfrac{2}{3}` },
        { text: "So the steady state is:", latex: tex`S = \left[\tfrac{2}{3},\ \tfrac{1}{3}\right]` },
        { text: "(c) In the long run, about two-thirds of days are sunny and one-third rainy, regardless of today's weather." },
      ],
      answer: "(a) Sunny tomorrow: **0.8**; in two days: **0.72**; (b) ⟦S = [\\tfrac23, \\tfrac13]⟧; (c) about 2 out of 3 days are sunny in the long run.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Explained Visually",
      title: "Markov Chains, Explained Visually",
      url: "https://setosa.io/ev/markov-chains/",
      mission: "Watch Victor Powell's animated Markov chains hop between states. Then use the four sliders under the second diagram to change the transition probabilities, build the sunny–rainy model from the worked example (A = Sunny, B = Rainy), and compare the long-run share of time with the steady state.",
      challenges: [
        "Watch the first two-state chain, where every probability is 0.5. Estimate the fraction of time it spends in each state.",
        "Set the sliders to P(A|A) = 0.8, P(B|A) = 0.2, P(A|B) = 0.4 and P(B|B) = 0.6. Does the chain spend about two-thirds of its time in A?",
        "Push P(A|A) close to 1. What happens to the time spent in A? Check with the steady-state formula.",
        "Describe a real situation with three states and write its 3 × 3 transition matrix. Check that every row adds to 1.",
      ],
      timeEstimate: "15–20 min",
    },
  },
]


const ENRICHED_ORDER = [
  "mdm4u-sampling-distributions-clt",
  "mdm4u-hypothesis-testing-p-values",
  "mdm4u-chi-square-tests",
  "mdm4u-monte-carlo-simulation",
  "mdm4u-markov-chains",
  "mdm4u-graph-theory-networks-matrices",
]

export const mdm4uEnrichedTopics: Topic[] = [...enriched].sort((a, b) => ENRICHED_ORDER.indexOf(a.id) - ENRICHED_ORDER.indexOf(b.id))
