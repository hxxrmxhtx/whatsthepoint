import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mdm4uUnit2Topics: Topic[] = [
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
]
