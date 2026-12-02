import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mdm4uUnit1Topics: Topic[] = [
  {
    id: "mdm4u-fundamental-counting-permutations",
    title: "Fundamental Counting Principle & Permutations",
    teaser: "Why is it practically impossible to shuffle a deck of cards the same way twice?",
    level: "core",
    tags: ["counting principle", "factorial", "permutations", "nPr", "passwords", "arrangements", "repetition"],
    covers: [0, 1],
    migratedFrom: "Permutations & Combinations",
    whyLearn: [
      {
        q: "Why is every shuffled deck almost certainly a never-before-seen order?",
        a: "52! ≈ 8.07 × 10⁶⁷ orders. Even if every human shuffled once per second since the Big Bang, we'd have seen a vanishingly tiny fraction of them.",
      },
      {
        q: "Why do security experts say length beats complexity for passwords?",
        a: "Possibilities = nʳ. Adding one character multiplies the total by n, while adding a symbol set only adds to n. Exponents beat addition.",
      },
      {
        q: "How many licence plates can Ontario issue in the ABCD 123 format?",
        a: "26⁴ × 10³ = 456 976 000, about 457 million. The counting principle tells the MTO when a plate format will run out.",
      },
      {
        q: "How many ways can a coach set a batting order for 9 players?",
        a: "9! = 362 880 different lineups. Order matters, so it's a permutation, and that's why analytics teams simulate instead of trying them all.",
      },
    ],
    coreMath: {
      summary:
        "The **Fundamental Counting Principle**: if one choice can be made in ⟦m⟧ ways and an independent second choice in ⟦n⟧ ways, together they can be made in ⟦m \\times n⟧ ways (the **multiplication** rule). If the choices are mutually exclusive alternatives, *add* instead. A **permutation** is an arrangement where **order matters**. Arranging all ⟦n⟧ distinct items gives ⟦n!⟧ ways, and arranging ⟦r⟧ of them gives ⟦{}_nP_r⟧. With **repetition allowed**, each of the ⟦r⟧ positions has ⟦n⟧ options, giving ⟦n^r⟧.",
      formulas: [
        { label: "Multiplication principle", latex: tex`\text{total} = n_1 \times n_2 \times \cdots \times n_k` },
        { label: "Factorial", latex: tex`n! = n(n-1)(n-2)\cdots(2)(1), \qquad 0! = 1` },
        { label: "Permutations (no repetition)", latex: tex`{}_nP_r = \frac{n!}{(n - r)!}` },
        { label: "With repetition", latex: tex`n^r` },
        { label: "Identical items", latex: tex`\frac{n!}{a!\,b!\,c!\cdots}` },
      ],
      keyIdeas: [
        "Ask first: does **order** matter? Can items **repeat**?",
        "Fill restricted positions **first** (e.g., the first digit can't be 0).",
        "“At least one” problems are often easier as total − none.",
        "Factorials explode: ⟦10! = 3\\,628\\,800⟧ and ⟦20! \\approx 2.4 \\times 10^{18}⟧.",
      ],
    },
    civilian: {
      title: "How strong is your phone PIN, really?",
      scenario:
        "A 4-digit PIN has ⟦10^4 = 10\\,000⟧ options. A thief guessing 5 times per minute (with lockout delays) would need up to 33 hours. A 6-digit PIN jumps to ⟦10^6 = 1\\,000\\,000⟧, about 139 days. But if you insist on “no repeated digits”, the 4-digit count drops to ⟦{}_{10}P_4 = 5040⟧. The rule meant to feel more secure actually **halves** the possibilities.",
      figures: [
        { label: "4-digit PIN", value: "10 000" },
        { label: "4-digit, no repeats", value: "5040" },
        { label: "6-digit PIN", value: "1 000 000" },
      ],
      takeaway: "Counting tells you whether a security rule actually helps or just feels like it does.",
    },
    careers: [
      { title: "Cybersecurity Analyst", sector: "Tech", description: "Calculates password and key search spaces to set policies that make brute-force attacks infeasible." },
      { title: "Logistics Route Planner", sector: "Supply Chain", description: "Counts possible delivery orders (n! grows fast) to understand why routing software needs clever algorithms instead of brute force." },
      { title: "Geneticist", sector: "Biotech", description: "Counts DNA sequence arrangements: 4ⁿ possible n-letter sequences, to estimate how unique a genetic marker is." },
    ],
    mathInAction: {
      problem:
        "A school club is creating 6-character Wi-Fi passwords from lowercase letters (26) and digits (10). (a) How many passwords are possible if characters may repeat? (b) How many if no character may repeat? (c) How many (repetition allowed) must start with a letter and end with a digit? (d) At 1 billion guesses per second, how long would an attacker need to try every password in (a)?",
      parts: ["With repetition", "No repetition", "Letter first, digit last", "Time to brute-force (a)"],
      steps: [
        { text: "(a) 36 options for each of 6 positions.", latex: tex`36^6 = 2\,176\,782\,336 \approx 2.18 \times 10^{9}` },
        { text: "(b) Order matters, no repetition: ⟦{}_{36}P_6⟧.", latex: tex`{}_{36}P_6 = 36 \times 35 \times 34 \times 33 \times 32 \times 31 = 1\,402\,410\,240` },
        { text: "(c) Fill the restricted positions first: 26 letters first, 10 digits last, 36 each for the middle 4.", latex: tex`26 \times 36^4 \times 10 = 26 \times 1\,679\,616 \times 10 = 436\,700\,160` },
        { text: "(d) Divide the search space by the guessing rate.", latex: tex`\frac{2.18 \times 10^{9}}{10^{9}} \approx 2.2\ \text{seconds}` },
      ],
      answer: "(a) **2 176 782 336**; (b) **1 402 410 240**; (c) **436 700 160**; (d) about **2 seconds**, so 6 characters is far too short for a Wi-Fi password.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "probability-lab",
      title: "Password Cracker Lab",
      mission: "Design passwords and watch the counting principle in action. Compare nʳ (repetition) with ₙPᵣ (no repetition), and see how long attackers would need.",
      challenges: [
        "Reproduce part (a): a–z + 0–9, length 6. Does the count match 36⁶? How long does a GPU rig need?",
        "Turn on 'No repeated characters'. Explain why the count goes down, not up.",
        "Which adds more security: going from 8 to 10 characters, or adding uppercase + symbols at length 8? Justify with exponents.",
        "Find a password policy that survives a GPU rig for over 100 years with the shortest possible length.",
      ],
      config: { startTab: "password" },
    },
  },
]
