import type { Topic } from "../../../types/curriculum"

const tex = String.raw

const unit2: Topic[] = [
  {
    id: "mdm4u-conditional-probability-monty-hall",
    title: "Conditional Probability & the Monty Hall Problem",
    teaser: "On a game show, should you switch doors? Even famous mathematicians got this wrong.",
    level: "core",
    tags: ["conditional probability", "Monty Hall", "theoretical probability", "experimental probability", "simulation", "tree diagrams", "Bayes"],
    covers: [0, 1, 3],
    whyLearn: [
      {
        q: "Should you switch doors in the Monty Hall game?",
        a: "Yes. Switching wins 2/3 of the time. The host's choice isn't random (he never reveals the car), and that new information changes the probabilities.",
      },
      {
        q: "If a medical test is 99% accurate and you test positive, are you 99% likely to be sick?",
        a: "Often not even close. For a rare disease (1 in 1000), a positive result means only about a 9% chance you're sick. Conditional probability is why doctors order a second test.",
      },
      {
        q: "How does your email decide something is spam?",
        a: "Spam filters compute P(spam | words in the email) using Bayes' theorem, updating the probability with every suspicious word.",
      },
    ],
    coreMath: {
      summary:
        "**Theoretical probability** comes from analysing equally likely outcomes. **Experimental probability** comes from trials, and by the **law of large numbers** it approaches the theoretical value as the number of trials grows. **Conditional probability** ⟦P(B \\mid A)⟧ is the probability of ⟦B⟧ *given that* ⟦A⟧ has happened: you restrict the sample space to outcomes where ⟦A⟧ occurred. Tree diagrams multiply along branches and add across branches.",
      formulas: [
        { label: "Theoretical probability", latex: tex`P(A) = \frac{n(A)}{n(S)}` },
        { label: "Conditional probability", latex: tex`P(B \mid A) = \frac{P(A \cap B)}{P(A)}` },
        { label: "Multiplication rule", latex: tex`P(A \cap B) = P(A)\, P(B \mid A)` },
        { label: "Bayes' theorem", latex: tex`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}` },
        { label: "Monty Hall", latex: tex`P(\text{win} \mid \text{stay}) = \tfrac{1}{3}, \qquad P(\text{win} \mid \text{switch}) = \tfrac{2}{3}` },
      ],
      keyIdeas: [
        "Independent events: ⟦P(B \\mid A) = P(B)⟧. Knowing A doesn't change B.",
        "New information that is **not random** (like Monty's informed choice) can change probabilities.",
        "Small samples are noisy: 10 trials can easily show 60% when the truth is 33%.",
        "Draw the tree. Most probability traps disappear on paper.",
      ],
    },
    civilian: {
      title: "The 99%-accurate test",
      scenario:
        "A screening test catches 99% of people who have a condition and gives a false positive 1% of the time. The condition affects 1 in 1000 people. Out of 100 000 people, 100 have it (99 test positive) and 99 900 don't (999 still test positive). So among 1098 positive results, only 99 are truly sick: ⟦P(\\text{sick} \\mid +) = \\tfrac{99}{1098} \\approx 9\\%⟧. A second independent test raises that to about 91%. That's why “confirmatory testing” exists.",
      figures: [
        { label: "Test accuracy", value: "99%" },
        { label: "P(sick | 1 positive)", value: "≈ 9%" },
        { label: "P(sick | 2 positives)", value: "≈ 91%" },
      ],
      takeaway: "“Given that” changes everything. Always ask: out of WHICH group?",
    },
    careers: [
      { title: "Epidemiologist / Biostatistician", sector: "Public Health", description: "Calculates positive predictive values with conditional probability to decide how screening programs (like Ontario's cancer screening) are run." },
      { title: "Machine Learning Engineer", sector: "Tech", description: "Builds spam filters and recommendation systems that update P(outcome | evidence) with Bayes' theorem millions of times a day." },
      { title: "Insurance Actuary", sector: "Insurance", description: "Prices policies using conditional probabilities such as P(claim | driver age, history) drawn from huge datasets." },
    ],
    mathInAction: {
      problem:
        "In the Monty Hall game, you pick Door 1. The host, who knows where the car is, opens a door with a goat (choosing randomly if both remaining doors hide goats). (a) Use a tree diagram to find P(win) if you always stay. (b) Find P(win) if you always switch. (c) A class runs 300 trials of always-switch and wins 188 times. Compare the experimental and theoretical probabilities.",
      parts: ["P(win | stay)", "P(win | switch)", "Experimental vs theoretical"],
      steps: [
        { text: "First branch: where is the car? Each door has probability ⟦\\tfrac13⟧.", latex: tex`P(C_1) = P(C_2) = P(C_3) = \tfrac{1}{3}` },
        { text: "(a) Staying with Door 1 wins only if the car was behind Door 1 all along.", latex: tex`P(\text{win} \mid \text{stay}) = P(C_1) = \tfrac{1}{3}` },
        { text: "(b) If the car is behind Door 2, the host must open Door 3, so switching goes to Door 2 and wins. Likewise for Door 3. Switching wins whenever your first pick was wrong.", latex: tex`P(\text{win} \mid \text{switch}) = P(C_2) + P(C_3) = \tfrac{2}{3}` },
        { text: "(c) Experimental probability from the class data.", latex: tex`\frac{188}{300} \approx 0.627 \quad \text{vs} \quad \tfrac{2}{3} \approx 0.667` },
        { text: "The difference (about 4 percentage points) is normal sampling variation. More trials should bring it closer to ⟦\\tfrac23⟧ (law of large numbers)." },
      ],
      answer: "(a) ⟦\\tfrac13⟧; (b) ⟦\\tfrac23⟧, so **always switch**; (c) 62.7% experimental vs 66.7% theoretical, a reasonable match for 300 trials.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "probability-lab",
      title: "Monty Hall Simulator",
      mission: "Play the game a few times by hand, then run 1 000 and 10 000 simulated games to watch the experimental win rates converge on ⅓ and ⅔.",
      challenges: [
        "Play 10 rounds by hand, always switching. Record your win rate. Is it close to ⅔?",
        "Simulate 100 games. Then simulate 10 000. Which result is closer to theory, and why?",
        "Explain the result to someone using a 100-door version: you pick 1 door and the host opens 98 goat doors.",
        "Use the graph to describe the law of large numbers in your own words.",
      ],
      config: { startTab: "monty" },
    },
  },
  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-theoretical-experimental-odds",
    title: "Theoretical vs Experimental Probability, Odds & the Law of Large Numbers",
    teaser: "A contest says 1 in 6 cups wins. Can you really buy 12 coffees and win nothing?",
    level: "core",
    tags: ["theoretical probability", "experimental probability", "odds", "law of large numbers", "simulation", "complement", "dice"],
    covers: [0, 5],
    whyLearn: [
      {
        q: "If 1 in 6 contest cups wins, can you buy 12 and still lose every time?",
        a: "Yes. The chance of 12 losers in a row is (5/6)¹² ≈ 11%. About 1 in 9 people who buy a dozen cups win nothing at all.",
      },
      {
        q: "What does “odds of 5 to 1 against” actually mean?",
        a: "For every 1 way to win there are 5 ways to lose, so P(win) = 1/6. Odds compare wins to losses; probability compares wins to everything.",
      },
      {
        q: "Why can a casino promise a profit when every single bet is random?",
        a: "The law of large numbers. One spin is unpredictable, but over millions of spins the average result settles extremely close to the theoretical edge built into the game.",
      },
    ],
    coreMath: {
      summary:
        "**Theoretical probability** comes from reasoning about equally likely outcomes: ⟦P(A) = \\frac{n(A)}{n(S)}⟧. **Experimental probability** is the fraction of trials in which the event actually happened. The **law of large numbers** says experimental probability gets closer to theoretical probability as the number of trials grows, though any short run can stray. The **complement** ⟦A'⟧ (not ⟦A⟧) has ⟦P(A') = 1 - P(A)⟧. **Odds** compare favourable to unfavourable outcomes rather than favourable to total.",
      formulas: [
        { label: "Theoretical probability", latex: tex`P(A) = \frac{n(A)}{n(S)}` },
        { label: "Experimental probability", latex: tex`P(A) \approx \frac{\text{times } A \text{ occurred}}{\text{number of trials}}` },
        { label: "Complement", latex: tex`P(A') = 1 - P(A)` },
        { label: "Odds in favour", latex: tex`\text{odds}(A) = P(A) : P(A') \;\Rightarrow\; \text{odds } a:b \text{ gives } P(A) = \frac{a}{a+b}` },
      ],
      keyIdeas: [
        "Probabilities live between 0 (impossible) and 1 (certain).",
        "Odds of ⟦a:b⟧ in favour are ⟦b:a⟧ against.",
        "Small samples are noisy. Don't decide a die is loaded after 20 rolls.",
        "“At least one” = 1 − P(none).",
      ],
    },
    civilian: {
      title: "The cup contest",
      scenario:
        "A coffee chain's contest prints “1 in 6 cups wins!” That's P(win) = 1/6, or odds of 5 to 1 against. If you buy 12 coffees, you expect 12 × 1/6 = 2 prizes on average, but the chance of winning nothing is (5/6)¹² ≈ 0.112, so about 11% of 12-cup customers get zero prizes and feel cheated. Across the millions of cups sold nationwide, though, the share of winners will be extremely close to 16.7%, which is why the company can budget for prizes.",
      figures: [
        { label: "P(win per cup)", value: "1/6 ≈ 16.7%" },
        { label: "Odds against", value: "5 : 1" },
        { label: "P(0 wins in 12)", value: "≈ 11%" },
      ],
      takeaway: "Long-run averages are predictable; your own short run isn't.",
    },
    careers: [
      { title: "Game Designer", sector: "Video Games", description: "Sets loot-drop rates (like a 2% rare item) and runs simulations to check that players' experimental drop rates feel fair over hundreds of attempts." },
      { title: "Meteorologist", sector: "Environment Canada", description: "Checks that a “30% chance of rain” forecast is calibrated: on all the days it was issued, it should have rained about 30% of the time." },
      { title: "Casino & Lottery Auditor", sector: "Regulation", description: "Compares the experimental payout of slot machines with their theoretical payout to detect tampering or malfunctions." },
    ],
    mathInAction: {
      problem:
        "Two fair dice are rolled. (a) Find the theoretical probability that the sum is at least 10. (b) State the odds against rolling doubles. (c) A class rolls the dice 600 times and gets a sum of 7 on 112 rolls. Compare the experimental and theoretical probability of a sum of 7.",
      parts: ["P(sum ≥ 10)", "Odds against doubles", "Experimental vs theoretical"],
      steps: [
        { text: "The sample space has ⟦6 \\times 6 = 36⟧ equally likely outcomes." },
        { text: "(a) Sums of at least 10: (4,6), (5,5), (6,4), (5,6), (6,5), (6,6) is 6 outcomes.", latex: tex`P(\text{sum} \ge 10) = \frac{6}{36} = \frac{1}{6}` },
        { text: "(b) There are 6 doubles and 30 non-doubles.", latex: tex`\text{odds against} = 30 : 6 = 5 : 1` },
        { text: "(c) A sum of 7 has 6 outcomes: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).", latex: tex`P_{\text{theo}} = \frac{6}{36} \approx 0.167, \qquad P_{\text{exp}} = \frac{112}{600} \approx 0.187` },
        { text: "Theory predicts ⟦600 \\times \\tfrac16 = 100⟧ sevens. Getting 112 is a little high but well within normal variation for 600 rolls." },
      ],
      answer: "(a) ⟦\\tfrac{1}{6}⟧; (b) odds of **5 : 1 against** doubles; (c) experimental 0.187 vs theoretical 0.167, a reasonable match that should tighten with more rolls.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "dice-experiment-lab",
      title: "Two-Dice Sums Lab",
      mission: "Roll two dice a few times, then thousands of times. Compare the experimental bar for each sum with the theoretical probability and watch the law of large numbers close the gap.",
      challenges: [
        "Predict which sum will be most common before you roll. Why?",
        "Roll 36 times and record how often you get 7. Then roll 3600 times. Which is closer to 1/6?",
        "Find the theoretical odds against a sum of 2. Does your experimental result agree?",
        "Explain why the bars for 2 and 12 take the longest to settle down.",
      ],
      config: { startTab: "sums" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-venn-addition-rule",
    title: "Venn Diagrams, Mutually Exclusive Events & the Addition Rule",
    teaser: "Why can't you add the chance of drawing a king to the chance of drawing a heart?",
    level: "core",
    tags: ["Venn diagrams", "addition rule", "mutually exclusive", "union", "intersection", "complement", "two-way tables"],
    covers: [1, 2],
    whyLearn: [
      {
        q: "Why isn't P(king or heart) just 4/52 + 13/52?",
        a: "The king of hearts is in both groups and would be counted twice. Subtract it once: 16/52 ≈ 31%.",
      },
      {
        q: "When CAN you just add probabilities?",
        a: "Only when the events are mutually exclusive: they can't happen together, like rolling a 2 and rolling a 5 on one die.",
      },
      {
        q: "How do pollsters report “students who work or play a sport”?",
        a: "They build a Venn diagram or two-way table from the survey, then use the addition rule so students who do both aren't counted twice.",
      },
    ],
    coreMath: {
      summary:
        "A **Venn diagram** shows events as regions inside the sample space. The **union** ⟦A \\cup B⟧ (A or B or both) and **intersection** ⟦A \\cap B⟧ (A and B) can be read straight off the diagram. The **addition rule** adds the two probabilities and subtracts the overlap so it is counted once. Events that can't occur together are **mutually exclusive**: their overlap is empty, so ⟦P(A \\cap B) = 0⟧ and the probabilities simply add. A **two-way table** holds the same information as a two-circle Venn diagram.",
      formulas: [
        { label: "Addition rule", latex: tex`P(A \cup B) = P(A) + P(B) - P(A \cap B)` },
        { label: "Mutually exclusive", latex: tex`P(A \cap B) = 0 \;\Rightarrow\; P(A \cup B) = P(A) + P(B)` },
        { label: "Complement", latex: tex`P(A') = 1 - P(A)` },
        { label: "Neither A nor B", latex: tex`P\big((A \cup B)'\big) = 1 - P(A \cup B)` },
      ],
      keyIdeas: [
        "“Or” in probability means A, B or both.",
        "Fill the overlap of a Venn diagram first, then the outer pieces.",
        "Mutually exclusive is NOT the same as independent; mutually exclusive events actually depend on each other.",
        "All regions in a Venn diagram add to 1 (or to the total count).",
      ],
    },
    civilian: {
      title: "Jobs and sports in your class",
      scenario:
        "In a Grade 12 class of 30 students, 18 play on a school team, 12 have a part-time job and 7 do both. Students who play a sport or work: 18 + 12 − 7 = 23, so P(sport or job) = 23/30 ≈ 77%. Students who do neither: 30 − 23 = 7, so P(neither) = 7/30 ≈ 23%. Adding 18 + 12 = 30 would wrongly suggest every student is busy, because the 7 who do both were counted twice.",
      figures: [
        { label: "Sport or job", value: "23 of 30" },
        { label: "Both", value: "7" },
        { label: "Neither", value: "7" },
      ],
      takeaway: "Add, then subtract the overlap. Otherwise “both” gets counted twice.",
    },
    careers: [
      { title: "Market Research Analyst", sector: "Marketing", description: "Uses Venn diagrams of overlapping customer groups (Instagram users who also shop online) to size a target audience without double counting." },
      { title: "Public Health Analyst", sector: "Health", description: "Combines risk factors with the addition rule, for example the share of Ontarians who smoke or have high blood pressure, to plan prevention programs." },
      { title: "Software Tester", sector: "Tech", description: "Estimates the chance that a release fails test A or test B, subtracting failures caught by both so the bug count isn't inflated." },
    ],
    mathInAction: {
      problem:
        "One card is drawn from a standard 52-card deck. Find (a) P(king or heart), (b) P(king or queen), (c) P(not a face card). State which events in (a) and (b) are mutually exclusive.",
      parts: ["P(king or heart)", "P(king or queen)", "P(not a face card)"],
      steps: [
        { text: "(a) There are 4 kings and 13 hearts, and one card (the king of hearts) is both. The events are not mutually exclusive.", latex: tex`P(K \cup H) = \frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}` },
        { text: "(b) No card is both a king and a queen, so the events are mutually exclusive and the probabilities add.", latex: tex`P(K \cup Q) = \frac{4}{52} + \frac{4}{52} = \frac{8}{52} = \frac{2}{13}` },
        { text: "(c) Face cards are jacks, queens and kings: 3 per suit, so 12 in total. Use the complement.", latex: tex`P(\text{not face}) = 1 - \frac{12}{52} = \frac{40}{52} = \frac{10}{13}` },
        { text: "Decimal check: ⟦\\tfrac{4}{13} \\approx 0.308⟧, ⟦\\tfrac{2}{13} \\approx 0.154⟧, ⟦\\tfrac{10}{13} \\approx 0.769⟧." },
      ],
      answer: "(a) ⟦\\tfrac{4}{13}⟧ (not mutually exclusive); (b) ⟦\\tfrac{2}{13}⟧ (mutually exclusive); (c) ⟦\\tfrac{10}{13}⟧.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Overlap Bars: The Addition Rule",
      mission: "The sample space is the strip from 0 to 1. Blue is event A, red is event B, purple is their overlap and the green bar is A ∪ B. Slide the probabilities and the overlap and watch how the union is P(A) + P(B) − overlap.",
      challenges: [
        "Set a = 0.5, b = 0.4 and c = 0.15. Check that the green union bar has length 0.75.",
        "Set the overlap c to 0. What kind of events are A and B now, and what is the union?",
        "Set a = 0.7 and b = 0.6. Why won't the overlap go below 0.3 no matter how you move c?",
        "Make B sit completely inside A. What is P(A ∪ B) then?",
      ],
      expressions: [
        { id: "a", latex: "a=0.5", slider: { min: 0, max: 1, step: 0.01 } },
        { id: "b", latex: "b=0.4", slider: { min: 0, max: 1, step: 0.01 } },
        { id: "c", latex: "c=0.15", slider: { min: 0, max: 1, step: 0.01 } },
        { id: "C", latex: "C=\\max\\left(a+b-1,\\min\\left(c,a,b\\right)\\right)" },
        { id: "U", latex: "U=a+b-C" },
        { id: "A", latex: "\\operatorname{polygon}\\left(\\left(0,0.6\\right),\\left(a,0.6\\right),\\left(a,0.9\\right),\\left(0,0.9\\right)\\right)", color: "blue" },
        { id: "B", latex: "\\operatorname{polygon}\\left(\\left(a-C,0.15\\right),\\left(a-C+b,0.15\\right),\\left(a-C+b,0.45\\right),\\left(a-C,0.45\\right)\\right)", color: "red" },
        { id: "O", latex: "\\operatorname{polygon}\\left(\\left(a-C,0.1\\right),\\left(a,0.1\\right),\\left(a,0.95\\right),\\left(a-C,0.95\\right)\\right)", color: "purple" },
        { id: "Un", latex: "\\operatorname{polygon}\\left(\\left(0,-0.35\\right),\\left(U,-0.35\\right),\\left(U,-0.1\\right),\\left(0,-0.1\\right)\\right)", color: "green" },
        { id: "S0", latex: "x=0\\left\\{-0.4\\le y\\le1\\right\\}", color: "black" },
        { id: "S1", latex: "x=1\\left\\{-0.4\\le y\\le1\\right\\}", color: "black", lineStyle: "DASHED" },
      ],
      bounds: { left: -0.1, right: 1.15, bottom: -0.5, top: 1.1 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-independent-dependent-events",
    title: "Independent & Dependent Events",
    teaser: "One smoke alarm is 90% reliable. Why do fire codes want two?",
    level: "core",
    tags: ["independent events", "dependent events", "multiplication rule", "tree diagrams", "with replacement", "without replacement", "reliability"],
    covers: [1, 2],
    whyLearn: [
      {
        q: "Why install two smoke alarms instead of one?",
        a: "If each fails 10% of the time independently, both fail only 0.1 × 0.1 = 1% of the time. A backup turns 90% reliability into 99%.",
      },
      {
        q: "Does a coin “remember” five heads in a row?",
        a: "No. Coin flips are independent, so the next flip is still 50/50. Believing otherwise is the gambler's fallacy.",
      },
      {
        q: "Why does drawing without replacement change the odds?",
        a: "Every card you take out changes what's left. The second draw depends on the first, so you multiply by a conditional probability.",
      },
    ],
    coreMath: {
      summary:
        "Events are **independent** if one happening doesn't change the probability of the other: ⟦P(B \\mid A) = P(B)⟧. Then the **multiplication rule** is simply ⟦P(A \\cap B) = P(A)\\,P(B)⟧. Events are **dependent** when the first outcome changes the second, as in drawing **without replacement**; then multiply by the conditional probability ⟦P(B \\mid A)⟧. **Tree diagrams** organize multi-stage events: multiply along a branch for “and”, add separate branches for “or”.",
      formulas: [
        { label: "Independent events", latex: tex`P(A \cap B) = P(A)\,P(B)` },
        { label: "Dependent events", latex: tex`P(A \cap B) = P(A)\,P(B \mid A)` },
        { label: "Test for independence", latex: tex`P(B \mid A) = P(B) \iff A, B \text{ independent}` },
        { label: "Backup systems", latex: tex`P(\text{at least one works}) = 1 - \prod P(\text{each fails})` },
      ],
      keyIdeas: [
        "With replacement → independent. Without replacement → dependent.",
        "Multiply along branches; add across branches.",
        "Independence must be checked or justified; it can't be assumed from wording alone.",
        "For large populations, drawing without replacement is almost independent.",
      ],
    },
    civilian: {
      title: "Smoke alarms and backups",
      scenario:
        "Suppose a battery smoke alarm sounds during a fire 90% of the time. With one alarm, the chance it fails is 10%. With two alarms that fail independently (separate batteries, different rooms), both fail with probability 0.1 × 0.1 = 0.01, so at least one sounds 99% of the time. A third independent alarm pushes that to 99.9%. If both alarms share one dead power supply, though, their failures are dependent and the backup is worth much less.",
      figures: [
        { label: "One alarm", value: "90%" },
        { label: "Two independent", value: "99%" },
        { label: "Three independent", value: "99.9%" },
      ],
      takeaway: "Independent backups multiply failure chances down to almost nothing.",
    },
    careers: [
      { title: "Reliability Engineer", sector: "Aerospace", description: "Designs aircraft systems with independent backups so that the chance of every system failing at once is around one in a billion flight hours." },
      { title: "Quality Control Inspector", sector: "Manufacturing", description: "Draws samples without replacement from a batch and uses dependent probabilities to decide whether to accept or reject the whole shipment." },
      { title: "Fraud Analyst", sector: "Banking", description: "Tests whether unusual events are independent or linked, because two suspicious transactions that depend on each other are a stronger fraud signal." },
    ],
    mathInAction: {
      problem:
        "A bag holds 5 red and 3 blue marbles. Two marbles are drawn. (a) Find P(both red) if the first marble is replaced. (b) Find P(both red) without replacement. (c) Find P(one of each colour) without replacement.",
      parts: ["Both red, with replacement", "Both red, without replacement", "One of each, without replacement"],
      steps: [
        { text: "(a) With replacement the draws are independent: the bag is the same both times.", latex: tex`P(RR) = \frac{5}{8}\times\frac{5}{8} = \frac{25}{64} \approx 0.391` },
        { text: "(b) Without replacement, after a red is drawn there are 4 red left among 7 marbles.", latex: tex`P(RR) = \frac{5}{8}\times\frac{4}{7} = \frac{20}{56} = \frac{5}{14} \approx 0.357` },
        { text: "(c) Two branches of the tree give one of each: red then blue, or blue then red.", latex: tex`P(RB) + P(BR) = \frac{5}{8}\cdot\frac{3}{7} + \frac{3}{8}\cdot\frac{5}{7} = \frac{30}{56} = \frac{15}{28} \approx 0.536` },
        { text: "Check with combinations: ⟦\\frac{\\binom{5}{1}\\binom{3}{1}}{\\binom{8}{2}} = \\frac{15}{28}⟧. ✓" },
      ],
      answer: "(a) ⟦\\tfrac{25}{64} \\approx 0.391⟧; (b) ⟦\\tfrac{5}{14} \\approx 0.357⟧; (c) ⟦\\tfrac{15}{28} \\approx 0.536⟧.",
    },
    tryItOut: {
      mode: "desmos",
      title: "With vs Without Replacement",
      mission: "A bag holds N marbles, and a fraction p of them are red. Red dots show P(two reds) with replacement; blue dots show it without replacement. Change p and compare the two as the bag gets bigger.",
      challenges: [
        "Set p = 0.625 and look at N = 8 (5 red out of 8). Do the dots match the worked solution, 0.391 and 0.357?",
        "For which bag sizes is the gap between the two dots biggest? Why?",
        "How large must N be before the two answers differ by less than 0.01?",
        "Explain why pollsters can treat a sample from 14 million Ontarians as independent draws.",
      ],
      expressions: [
        { id: "p", latex: "p=0.625", slider: { min: 0.1, max: 0.9, step: 0.005 } },
        { id: "N", latex: "N=\\left[2,...,60\\right]" },
        { id: "R", latex: "R=\\operatorname{round}\\left(pN\\right)" },
        { id: "with", latex: "\\left(N,\\left(\\frac{R}{N}\\right)^{2}\\right)", color: "red" },
        { id: "without", latex: "\\left(N,\\frac{R\\left(R-1\\right)}{N\\left(N-1\\right)}\\right)", color: "blue" },
        { id: "lim", latex: "y=p^{2}", color: "black", lineStyle: "DASHED" },
      ],
      bounds: { left: 0, right: 62, bottom: 0, top: 1 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-probability-using-counting",
    title: "Probability Using Counting: Cards, Lotteries & Birthdays",
    teaser: "In a class of 23, it's more likely than not that two people share a birthday.",
    level: "core",
    tags: ["probability", "combinations", "permutations", "birthday problem", "poker hands", "complement", "lottery"],
    covers: [0],
    whyLearn: [
      {
        q: "How can 23 people be enough for a shared birthday to be likely?",
        a: "With 23 people there are 253 pairs, and each pair is a chance for a match. P(no match) drops to about 49%, so P(match) ≈ 51%.",
      },
      {
        q: "How rare is a flush in poker?",
        a: "There are C(52, 5) = 2 598 960 hands and only 5148 flushes, so about 1 hand in 505. Counting makes “rare” precise.",
      },
      {
        q: "What are the odds of winning the smallest Lotto 6/49 prize?",
        a: "Matching exactly 3 numbers: C(6, 3) × C(43, 3) ÷ C(49, 6) ≈ 1 in 57. Combinations explain every line on the back of the ticket.",
      },
    ],
    coreMath: {
      summary:
        "When all outcomes are equally likely, ⟦P(A) = \\frac{n(A)}{n(S)}⟧, and counting techniques find both numbers. Use **combinations** when order doesn't matter (hands of cards, lottery tickets, committees) and **permutations** when it does (arrangements, seating). For “exactly ⟦k⟧ of a type” selections, multiply the ways to choose ⟦k⟧ from the desired group by the ways to fill the rest from the other group. The complement handles “at least one”. The birthday problem is a classic: ⟦P(\\text{no shared birthday})⟧ is a permutation divided by ⟦365^n⟧.",
      formulas: [
        { label: "Equally likely outcomes", latex: tex`P(A) = \frac{n(A)}{n(S)}` },
        { label: "Exactly k of a type", latex: tex`P = \frac{\binom{a}{k}\binom{b}{r-k}}{\binom{a+b}{r}}` },
        { label: "Birthday problem", latex: tex`P(\text{shared}) = 1 - \frac{{}_{365}P_n}{365^n}` },
        { label: "At least one", latex: tex`P(\text{at least one}) = 1 - P(\text{none})` },
      ],
      keyIdeas: [
        "Numerator and denominator must use the same kind of counting.",
        "Split the deck into “what I want” and “everything else”.",
        "Coincidences are more likely than intuition suggests, because there are so many pairs.",
        "Write the counting expression before reaching for a calculator.",
      ],
    },
    civilian: {
      title: "Matching 3 numbers on Lotto 6/49",
      scenario:
        "Your ticket has 6 numbers out of 49. To match exactly 3, the draw must use 3 of your 6 numbers and 3 of the 43 you didn't pick: C(6, 3) × C(43, 3) = 20 × 12 341 = 246 820 ways out of 13 983 816 possible draws. That's about 1 in 57, so if your family buys a ticket every week, you'd expect a 3-number match roughly once a year. The jackpot needs all 6, which is 1 way in 13 983 816.",
      figures: [
        { label: "P(match exactly 3)", value: "≈ 1 in 57" },
        { label: "Ways to match 3", value: "246 820" },
        { label: "P(jackpot)", value: "1 in 13 983 816" },
      ],
      takeaway: "Split into “numbers you picked” and “numbers you didn't”, then multiply.",
    },
    careers: [
      { title: "Casino Games Mathematician", sector: "Gaming", description: "Counts card hands and dice outcomes to set the payout table of every table game, so the house keeps a precise, legal edge." },
      { title: "Cryptographer", sector: "Cybersecurity", description: "Uses birthday-problem counting to choose hash lengths long enough that two different files are practically never given the same fingerprint." },
      { title: "Forensic Statistician", sector: "Justice", description: "Counts how many people could share a DNA profile or a set of features, so courts understand how strong a match really is." },
    ],
    mathInAction: {
      problem:
        "A 5-card hand is dealt from a standard deck. Find the probability that it contains (a) five cards of the same suit (a flush, including straight flushes), (b) exactly two aces, (c) at least one ace. Round to four decimal places.",
      parts: ["Flush", "Exactly two aces", "At least one ace"],
      steps: [
        { text: "Total hands: order doesn't matter.", latex: tex`n(S) = \binom{52}{5} = 2\,598\,960` },
        { text: "(a) Choose the suit, then 5 of its 13 cards.", latex: tex`P = \frac{4\binom{13}{5}}{\binom{52}{5}} = \frac{5148}{2\,598\,960} \approx 0.0020` },
        { text: "(b) Choose 2 of the 4 aces and 3 of the 48 non-aces.", latex: tex`P = \frac{\binom{4}{2}\binom{48}{3}}{\binom{52}{5}} = \frac{6 \times 17\,296}{2\,598\,960} = \frac{103\,776}{2\,598\,960} \approx 0.0399` },
        { text: "(c) Use the complement: no aces means all 5 cards come from the 48 non-aces.", latex: tex`P = 1 - \frac{\binom{48}{5}}{\binom{52}{5}} = 1 - \frac{1\,712\,304}{2\,598\,960} \approx 0.3412` },
      ],
      answer: "(a) ≈ 0.0020 (about 1 in 505); (b) ≈ 0.0399; (c) ≈ 0.3412.",
    },
    tryItOut: {
      mode: "desmos",
      title: "The Birthday Problem",
      mission: "Each dot shows the chance that at least two people in a group of n share a birthday. Slide m to pick a group size and read off the probability. Find where the curve crosses 50%.",
      challenges: [
        "Find the smallest group where a shared birthday is more likely than not.",
        "How many people make a shared birthday 99% likely?",
        "Your class has 30 students. What's the chance two share a birthday? Survey the class to test it.",
        "Why does the curve rise so much faster than n ÷ 365?",
      ],
      expressions: [
        { id: "L", latex: "L=\\left[\\left(n,1-\\prod_{k=0}^{n-1}\\frac{365-k}{365}\\right)\\operatorname{for}n=\\left[1,...,80\\right]\\right]", color: "blue" },
        { id: "half", latex: "y=0.5\\left\\{0\\le x\\le82\\right\\}", color: "black", lineStyle: "DASHED" },
        { id: "m", latex: "m=23", slider: { min: 1, max: 80, step: 1 } },
        { id: "P", latex: "\\left(m,1-\\prod_{k=0}^{m-1}\\frac{365-k}{365}\\right)", color: "red", label: "group of ${m}", showLabel: true },
        { id: "naive", latex: "y=\\frac{x}{365}\\left\\{0\\le x\\le80\\right\\}", color: "orange", lineStyle: "DOTTED", hidden: true },
      ],
      bounds: { left: 0, right: 82, bottom: -0.05, top: 1.08 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-expected-value-fair-games",
    title: "Expected Value & Fair Games",
    teaser: "Is the $60 extended warranty on your new headphones worth it?",
    level: "core",
    tags: ["expected value", "fair game", "house edge", "insurance", "warranties", "decision-making", "odds"],
    covers: [4, 5],
    whyLearn: [
      {
        q: "Should you buy the extended warranty on $400 headphones?",
        a: "If there's an 8% chance of a $250 repair, the expected repair cost is $20. Paying $60 to avoid an expected $20 loses $40 on average.",
      },
      {
        q: "How does a school fun fair guarantee it raises money?",
        a: "It designs games with a negative expected value for players, say −$0.33 per play. Over hundreds of plays, the profit is predictable even though some players win.",
      },
      {
        q: "What makes a game “fair”?",
        a: "Its expected value is $0: in the long run, players neither gain nor lose. Almost no commercial game is fair, and expected value shows by how much.",
      },
    ],
    coreMath: {
      summary:
        "The **expected value** ⟦E(X)⟧ of a random quantity is its long-run average: multiply each outcome by its probability and add. For a game, use the **net** winnings (prize minus the cost to play). A game is **fair** if ⟦E(X) = 0⟧. A negative expected value is the player's average loss per play, which is the operator's **house edge**. Expected value doesn't predict a single result; it predicts the average over many repetitions (law of large numbers).",
      formulas: [
        { label: "Expected value", latex: tex`E(X) = \sum x_i\,P(x_i)` },
        { label: "Net winnings", latex: tex`E(\text{net}) = E(\text{prize}) - \text{cost to play}` },
        { label: "Fair game", latex: tex`E(\text{net}) = 0` },
        { label: "Total over n plays", latex: tex`E(\text{total}) = n\,E(X)` },
      ],
      keyIdeas: [
        "Probabilities in the sum must add to 1.",
        "Subtract the cost once, not inside every outcome (unless you're careful).",
        "E(X) may be a value that can never actually happen, like $−0.33.",
        "Insurance has a negative expected value for buyers; you're paying to avoid a big loss you couldn't afford.",
      ],
    },
    civilian: {
      title: "The extended-warranty pitch",
      scenario:
        "You buy $400 headphones and the cashier offers a 2-year protection plan for $60. Suppose about 8% of these headphones need a $250 repair within 2 years. Without the plan, your expected repair cost is 0.08 × $250 = $20. With the plan, you pay $60 for sure. On average, skipping the plan saves $40. The plan only makes sense if a $250 surprise bill would be a real hardship, or if you're much rougher on headphones than the average buyer: the break-even failure rate is 60 ÷ 250 = 24%.",
      figures: [
        { label: "Expected repair cost", value: "$20" },
        { label: "Plan cost", value: "$60" },
        { label: "Break-even failure rate", value: "24%" },
      ],
      takeaway: "Compare the price of protection with the expected cost of the risk.",
    },
    careers: [
      { title: "Actuary", sector: "Insurance", description: "Prices insurance and warranties so the premium covers the expected claim cost plus expenses, which is why most plans have a negative expected value for customers." },
      { title: "Sports Analytics Analyst", sector: "Pro Sports", description: "Compares the expected points of going for it on 4th down against punting, using probabilities from thousands of past plays." },
      { title: "Investment Analyst", sector: "Finance", description: "Weighs possible returns by their probabilities to compare investments, then considers risk (spread) as well as expected value." },
    ],
    mathInAction: {
      problem:
        "At a fun fair, you pay $2 to roll one die. A 6 wins $8, a 5 wins $2, and anything else wins nothing. (a) Find the expected net winnings per play. (b) What prize for rolling a 6 would make the game fair? (c) If the game is played 300 times, how much should the organizers expect to raise?",
      parts: ["Expected net winnings", "Prize for a fair game", "Expected profit over 300 plays"],
      steps: [
        { text: "(a) Expected prize: each face has probability ⟦\\tfrac16⟧.", latex: tex`E(\text{prize}) = 8\cdot\tfrac16 + 2\cdot\tfrac16 + 0\cdot\tfrac46 = \tfrac{10}{6} \approx \$1.67` },
        { text: "Subtract the $2 cost to play.", latex: tex`E(\text{net}) = \tfrac{10}{6} - 2 = -\tfrac{1}{3} \approx -\$0.33` },
        { text: "(b) Let the prize for a 6 be ⟦x⟧. For a fair game the expected prize must equal the $2 cost.", latex: tex`\tfrac{x}{6} + \tfrac{2}{6} = 2 \;\Rightarrow\; x + 2 = 12 \;\Rightarrow\; x = 10` },
        { text: "(c) The organizers gain what players lose on average.", latex: tex`300 \times \tfrac{1}{3} = \$100` },
      ],
      answer: "(a) The player loses about **$0.33** per play on average; (b) a **$10** prize for a 6 makes it fair; (c) organizers expect to raise about **$100** from 300 plays.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "fair-game-lab",
      title: "Fun-Fair Wheel Designer",
      mission: "Design a 12-sector prize wheel and set the ticket price. Predict the player's expected net winnings, then spin hundreds of times and watch the running average settle onto the expected value.",
      challenges: [
        "Design a fair game: adjust the prizes until the expected value is exactly $0.00.",
        "Design a wheel that raises about $0.50 per spin but still has a jackpot of at least $30.",
        "Spin only 10 times, then 1000 times. Why is the short run so far from the expected value?",
        "Switch to the phone insurance tab. Find the breakage chance where the plan becomes worth it.",
      ],
      config: { startTab: "carnival" },
    },
  },
]


const UNIT2_ORDER = [
  "mdm4u-theoretical-experimental-odds",
  "mdm4u-venn-addition-rule",
  "mdm4u-independent-dependent-events",
  "mdm4u-conditional-probability-monty-hall",
  "mdm4u-probability-using-counting",
  "mdm4u-expected-value-fair-games",
]

export const mdm4uUnit2Topics: Topic[] = [...unit2].sort((a, b) => UNIT2_ORDER.indexOf(a.id) - UNIT2_ORDER.indexOf(b.id))
