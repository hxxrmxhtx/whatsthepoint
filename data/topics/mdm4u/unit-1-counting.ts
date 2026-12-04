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
  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-permutations-identical-restrictions",
    title: "Permutations with Identical Items & Restrictions",
    teaser: "Why does BANANA have only 60 different arrangements when 6! is 720?",
    level: "core",
    tags: ["permutations", "identical objects", "restrictions", "factorial", "arrangements", "anagrams", "blocks"],
    covers: [1],
    whyLearn: [
      {
        q: "Why can't you just use 6! to count the arrangements of BANANA?",
        a: "Swapping two of the three A's gives the exact same word. 6! counts every word 3! × 2! = 12 times, so the real answer is 720 ÷ 12 = 60.",
      },
      {
        q: "How do DNA labs count possible gene sequences?",
        a: "A strand with 10 A's, 10 C's, 10 G's and 10 T's can be ordered 40! ÷ (10!)⁴ ≈ 4.7 × 10²¹ ways. Repeated letters are exactly the identical-items formula.",
      },
      {
        q: "If two best friends must sit together, how many seating plans are there?",
        a: "Glue them into one block and arrange the blocks, then multiply by 2 for the order inside the block. Restrictions get handled first, never last.",
      },
      {
        q: "Why does a planner care how many orders exist for a playlist with repeated songs?",
        a: "A 12-song playlist with one song played 3 times has 12! ÷ 3! ≈ 80 million orders, not 479 million. Counting duplicates correctly keeps a shuffle-feature estimate honest.",
      },
    ],
    coreMath: {
      summary:
        "When some of the ⟦n⟧ items are **identical**, swapping identical items doesn't create a new arrangement, so divide out the repeats: ⟦\\frac{n!}{a!\\,b!\\,c!\\cdots}⟧ where ⟦a, b, c, \\ldots⟧ are the sizes of each group of identical items. **Restrictions** are handled first: place the restricted items (a fixed first letter, a required end seat), then arrange the rest. Items that must stay **together** are treated as one block, then multiplied by the number of ways to arrange the inside of the block. Items that must be **apart** are easiest by the indirect method: total − together.",
      formulas: [
        { label: "Identical items", latex: tex`\frac{n!}{a!\,b!\,c!\cdots}` },
        { label: "Items together (block of k)", latex: tex`(n-k+1)!\times k!` },
        { label: "Items apart (indirect)", latex: tex`\text{apart} = \text{total} - \text{together}` },
        { label: "Circular arrangements", latex: tex`(n-1)!` },
      ],
      keyIdeas: [
        "Count the letters in each identical group before you touch the formula.",
        "Restricted positions go first; everything else fills in after.",
        "A block of ⟦k⟧ items counts as **one** item outside and ⟦k!⟧ orders inside.",
        "If identical items must be together, the block has only one internal order.",
      ],
    },
    civilian: {
      title: "Spirit-week balloon arch",
      scenario:
        "Your council is stringing 7 balloons in a row over the gym door: 3 red, 2 white and 2 blue. If every balloon were different there would be 7! = 5040 arrangements, but balloons of the same colour are interchangeable. The number of different-looking arches is 7! ÷ (3! 2! 2!) = 5040 ÷ 24 = 210. If the council insists red goes on both ends, place those 2 reds first, then arrange the remaining 1 red, 2 white and 2 blue: 5! ÷ (1! 2! 2!) = 30 designs.",
      figures: [
        { label: "If all different", value: "5040" },
        { label: "Real designs", value: "210" },
        { label: "Red on both ends", value: "30" },
      ],
      takeaway: "Divide by the ways to shuffle identical items, and lock restricted spots in place first.",
    },
    careers: [
      { title: "Bioinformatician", sector: "Biotech", description: "Counts DNA and protein sequences with repeated bases to estimate how likely a match is to occur by chance in a genome database." },
      { title: "Event Planner", sector: "Hospitality", description: "Works out seating plans where couples sit together and rival guests sit apart, using block and indirect counting to see how much flexibility remains." },
      { title: "Cryptographer", sector: "Cybersecurity", description: "Counts the possible rearrangements of a message's letters to judge how hard a transposition cipher is to break by brute force." },
    ],
    mathInAction: {
      problem:
        "Consider the letters of TORONTO. (a) How many distinct arrangements of all seven letters are there? (b) How many of those arrangements begin with T? (c) In how many arrangements are all three O's together?",
      parts: ["All arrangements", "Begin with T", "O's together"],
      steps: [
        { text: "Count the groups: T appears 2 times, O appears 3 times, R and N once each, for 7 letters in total.", latex: tex`T{:}\,2,\quad O{:}\,3,\quad R{:}\,1,\quad N{:}\,1` },
        { text: "(a) Divide 7! by the arrangements of the identical T's and O's.", latex: tex`\frac{7!}{2!\,3!} = \frac{5040}{12} = 420` },
        { text: "(b) Fix a T in the first position. The remaining letters are O, O, O, R, N, T: six letters with three identical O's.", latex: tex`\frac{6!}{3!} = \frac{720}{6} = 120` },
        { text: "(c) Glue OOO into one block. Now arrange the block with T, T, R, N: five items with two identical T's. The three O's inside the block are identical, so there is only 1 internal order.", latex: tex`\frac{5!}{2!}\times 1 = \frac{120}{2} = 60` },
      ],
      answer: "(a) 420 arrangements; (b) 120 begin with T; (c) 60 have all three O's together.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "counting-lab",
      title: "Anagram Machine",
      mission: "Pick a word, predict how many distinct arrangements it has with the identical-items formula, then shuffle hundreds of times and watch the number of distinct words you find level off at exactly that total.",
      challenges: [
        "Predict the count for LEVEL before you shuffle. Shuffle until you have found them all. Did you need more or fewer shuffles than you expected?",
        "For BANANA, compare 6! with the distinct total. Explain the ratio using the repeated letters.",
        "Why does random shuffling struggle to find every arrangement of MISSISSIPPI?",
        "Pick TORONTO and count by hand how many arrangements start and end with T. Check: 5! ÷ 3! = 20.",
      ],
      config: { startTab: "anagram" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-combinations",
    title: "Combinations: When Order Doesn't Matter",
    teaser: "There are about 14 million Lotto 6/49 tickets. A stack of them would be over twice as tall as the CN Tower.",
    level: "core",
    tags: ["combinations", "nCr", "lottery", "selections", "subsets", "power set", "order doesn't matter"],
    covers: [2],
    whyLearn: [
      {
        q: "What are your real odds of winning Lotto 6/49?",
        a: "1 in C(49, 6) = 13 983 816. Buying one ticket every week, you'd expect to wait about 269 000 years for a jackpot.",
      },
      {
        q: "How many different pizzas can a shop advertise with 12 toppings?",
        a: "Each topping is in or out, so 2¹² = 4096 different pizzas. A shop bragging about “over 4000 combinations” is just using combinations.",
      },
      {
        q: "Why is choosing a committee different from electing a president and VP?",
        a: "A committee {Ana, Ben} is the same as {Ben, Ana}, so you divide out the r! orderings. Titles make order matter, so those are permutations.",
      },
    ],
    coreMath: {
      summary:
        "A **combination** is a selection where **order doesn't matter**. Each group of ⟦r⟧ items can be ordered in ⟦r!⟧ ways, so the number of combinations is the number of permutations divided by ⟦r!⟧. Key facts: choosing ⟦r⟧ to include is the same as choosing ⟦n-r⟧ to leave out, so ⟦\\binom{n}{r} = \\binom{n}{n-r}⟧. The number of subsets of any size from ⟦n⟧ items is ⟦2^n⟧ (each item is in or out), or ⟦2^n - 1⟧ if the empty selection isn't allowed.",
      formulas: [
        { label: "Combinations", latex: tex`{}_nC_r = \binom{n}{r} = \frac{n!}{r!\,(n-r)!}` },
        { label: "Link to permutations", latex: tex`\binom{n}{r} = \frac{{}_nP_r}{r!}` },
        { label: "Symmetry", latex: tex`\binom{n}{r} = \binom{n}{n-r}` },
        { label: "All subsets", latex: tex`\binom{n}{0} + \binom{n}{1} + \cdots + \binom{n}{n} = 2^n` },
      ],
      keyIdeas: [
        "Test: if you swap two chosen items, is it a different outcome? If no, use combinations.",
        "Lotteries, committees, hands of cards and pizza toppings are all combinations.",
        "Selecting from separate groups? Multiply the combinations for each group.",
        "“At least one” from ⟦n⟧ items: ⟦2^n - 1⟧.",
      ],
    },
    civilian: {
      title: "The real odds of Lotto 6/49",
      scenario:
        "Lotto 6/49 draws 6 different numbers from 1 to 49, and the order of the draw doesn't matter. The number of possible tickets is C(49, 6) = 13 983 816. If you bought one ticket a week, you'd expect to wait 13 983 816 ÷ 52 ≈ 268 920 years for a jackpot. Stack one paper ticket (0.1 mm thick) for every combination and the pile would reach about 1398 m, more than 2.5 times the height of the 553 m CN Tower. Lotto Max (7 numbers from 50) has C(50, 7) = 99 884 400 combinations.",
      figures: [
        { label: "6/49 combinations", value: "13 983 816" },
        { label: "Weekly-ticket wait", value: "≈ 269 000 yrs" },
        { label: "Ticket stack", value: "≈ 1.4 km" },
      ],
      takeaway: "Combinations turn “it could be me” into an honest number.",
    },
    careers: [
      { title: "Lottery & Gaming Regulator", sector: "Government", description: "Checks that published odds, such as 1 in 13 983 816 for a jackpot, match the combinations of the game's rules before a game can be sold." },
      { title: "Clinical Trial Designer", sector: "Pharma", description: "Counts the ways to choose treatment groups from a pool of patients so that random assignment can be audited and reproduced." },
      { title: "Menu & Product Strategist", sector: "Food Service", description: "Uses combinations of toppings, sizes and add-ons to estimate how many distinct products a menu really offers and which bundles to promote." },
    ],
    mathInAction: {
      problem:
        "A pizzeria offers 12 different toppings. (a) How many different 3-topping pizzas are possible? (b) How many different pizzas are possible if a customer can choose any number of toppings, including none? (c) How many 3-topping pizzas include pepperoni?",
      parts: ["3-topping pizzas", "Any number of toppings", "3 toppings with pepperoni"],
      steps: [
        { text: "(a) Order of toppings doesn't matter, so this is a combination of 3 from 12.", latex: tex`\binom{12}{3} = \frac{12 \times 11 \times 10}{3!} = \frac{1320}{6} = 220` },
        { text: "(b) Each topping is either on or off the pizza: 2 choices for each of the 12 toppings.", latex: tex`2^{12} = 4096` },
        { text: "(c) Pepperoni is fixed on the pizza, so choose the other 2 toppings from the remaining 11.", latex: tex`\binom{11}{2} = \frac{11 \times 10}{2} = 55` },
        { text: "Check (c): each topping appears on the same share of 3-topping pizzas, 3 out of 12, so ⟦220 \\times \\tfrac{3}{12} = 55⟧. ✓" },
      ],
      answer: "(a) 220 three-topping pizzas; (b) 4096 possible pizzas; (c) 55 include pepperoni.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "counting-lab",
      title: "Lottery Odds Explorer",
      mission: "Switch between real lottery formats, see how many tickets are possible, and compare a combination with the matching permutation. Then use the match table to see the odds of the smaller prizes.",
      challenges: [
        "Compare Lotto 6/49 with Lotto Max. How many times harder is the Lotto Max jackpot?",
        "Switch to “order matters”. Explain why P(49, 6) ÷ C(49, 6) is exactly 720.",
        "Set n = 10 and compare r = 3 with r = 7. Why do you get the same number of combinations? (Choosing 3 to keep is the same as choosing 7 to leave out.)",
        "Design a lottery with odds close to 1 in a million. What n and r did you use?",
      ],
      config: { startTab: "lottery" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-pascal-binomial-theorem",
    title: "Pascal's Triangle & the Binomial Theorem",
    teaser: "Guess on 10 true-or-false questions. What are your chances of getting 7 or more right?",
    level: "core",
    tags: ["Pascal's triangle", "binomial theorem", "combinations", "binomial expansion", "Pascal's identity", "coin flips"],
    covers: [2],
    whyLearn: [
      {
        q: "What does Pascal's triangle have to do with flipping coins?",
        a: "Row 10 lists how many of the 1024 ways to flip 10 coins give 0, 1, 2, … heads. The middle entry, 252, means exactly 5 heads happens only about 25% of the time.",
      },
      {
        q: "How can you expand (2x − 3)⁸ without multiplying 8 brackets?",
        a: "The binomial theorem gives every term directly from C(8, k). It turns a page of algebra into one line per term.",
      },
      {
        q: "Why does a 1% interest rate over 3 years grow slightly more than 3%?",
        a: "(1 + 0.01)³ = 1 + 3(0.01) + 3(0.01)² + (0.01)³. The binomial theorem shows the small extra terms that compound interest adds.",
      },
    ],
    coreMath: {
      summary:
        "Each entry of **Pascal's triangle** is the sum of the two entries above it, and the entry in row ⟦n⟧, position ⟦r⟧ (both counted from 0) equals ⟦\\binom{n}{r}⟧. This is **Pascal's identity**. The **binomial theorem** uses those numbers as coefficients: expanding ⟦(a+b)^n⟧ means choosing ⟦b⟧ from ⟦k⟧ of the ⟦n⟧ brackets and ⟦a⟧ from the rest, which can happen in ⟦\\binom{n}{k}⟧ ways. Row ⟦n⟧ adds to ⟦2^n⟧, the total number of subsets, or the number of outcomes of ⟦n⟧ coin flips.",
      formulas: [
        { label: "Pascal's identity", latex: tex`\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}` },
        { label: "Binomial theorem", latex: tex`(a+b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{\,n-k} b^{\,k}` },
        { label: "General term", latex: tex`t_{k+1} = \binom{n}{k} a^{\,n-k} b^{\,k}` },
        { label: "Row sum", latex: tex`\sum_{k=0}^{n}\binom{n}{k} = 2^n` },
      ],
      keyIdeas: [
        "Rows start at row 0 and positions start at 0: row 4 is 1, 4, 6, 4, 1.",
        "Signs alternate when ⟦b⟧ is negative: put the sign inside the power, ⟦(-3)^k⟧.",
        "The exponents in each term always add to ⟦n⟧.",
        "To find one specific term, use the general term instead of expanding everything.",
      ],
    },
    civilian: {
      title: "Guessing on a true-or-false quiz",
      scenario:
        "You haven't studied and guess all 10 questions on a true-or-false quiz. There are 2¹⁰ = 1024 equally likely answer patterns. The number with exactly k right is the entry C(10, k) in row 10 of Pascal's triangle: 1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1. Getting 7 or more right covers 120 + 45 + 10 + 1 = 176 patterns, so the chance is 176 ÷ 1024 ≈ 17%. Exactly 5 right, the most likely score, happens only 252 ÷ 1024 ≈ 25% of the time.",
      figures: [
        { label: "Answer patterns", value: "1024" },
        { label: "P(7 or more right)", value: "≈ 17%" },
        { label: "P(exactly 5)", value: "≈ 25%" },
      ],
      takeaway: "Pascal's triangle is a ready-made probability table for yes/no outcomes.",
    },
    careers: [
      { title: "Computer Scientist", sector: "Tech", description: "Uses binomial coefficients to count how many bit strings have a given number of 1s, which sets the strength of error-correcting codes in Wi-Fi and storage." },
      { title: "Actuary", sector: "Insurance", description: "Expands binomial probabilities to price group policies, such as the chance that k of n insured people make a claim in a year." },
      { title: "Plant Geneticist", sector: "Agriculture", description: "Predicts the ratios of traits in offspring, which follow binomial coefficients when several independent genes are inherited." },
    ],
    mathInAction: {
      problem:
        "(a) Use the binomial theorem to expand ⟦(2x - 3)^4⟧. (b) Find the coefficient of ⟦x^5⟧ in the expansion of ⟦(x + 2)^8⟧. (c) Use row 4 of Pascal's triangle to check the sum of the coefficients in part (a).",
      parts: ["Expand (2x − 3)⁴", "Coefficient of x⁵", "Check with the coefficient sum"],
      steps: [
        { text: "Row 4 of Pascal's triangle gives the coefficients 1, 4, 6, 4, 1. Use ⟦a = 2x⟧ and ⟦b = -3⟧.", latex: tex`(2x-3)^4 = \sum_{k=0}^{4}\binom{4}{k}(2x)^{4-k}(-3)^k` },
        { text: "(a) Work out each term.", latex: tex`1(16x^4) + 4(8x^3)(-3) + 6(4x^2)(9) + 4(2x)(-27) + 1(81)` },
        { text: "Simplify.", latex: tex`16x^4 - 96x^3 + 216x^2 - 216x + 81` },
        { text: "(b) In ⟦(x+2)^8⟧ the general term is ⟦\\binom{8}{k}x^{8-k}2^k⟧. For ⟦x^5⟧ we need ⟦8-k = 5⟧, so ⟦k = 3⟧.", latex: tex`\binom{8}{3}\,2^3 = 56 \times 8 = 448` },
        { text: "(c) Setting ⟦x = 1⟧ gives the sum of the coefficients: ⟦(2-3)^4 = 1⟧. Check: 16 − 96 + 216 − 216 + 81 = 1. ✓" },
      ],
      answer: "(a) ⟦16x^4 - 96x^3 + 216x^2 - 216x + 81⟧; (b) the coefficient of ⟦x^5⟧ is **448**; (c) the coefficients add to 1, matching ⟦(2-3)^4⟧.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Pascal Row Explorer",
      mission: "The bars show row n of Pascal's triangle divided by 2ⁿ: the probability of getting exactly k heads when you flip n fair coins. Slide n and watch the rows grow and take shape.",
      challenges: [
        "Set n = 4. Multiply each bar height by 16. Do you get 1, 4, 6, 4, 1?",
        "Set n = 10. Read off the probability of exactly 5 heads. Does it match 252 ÷ 1024?",
        "Why is every row symmetric? Explain using C(n, k) = C(n, n − k).",
        "As n grows, the tallest bar gets shorter. Why does any single outcome become less likely?",
      ],
      expressions: [
        { id: "n", latex: "n=4", slider: { min: 1, max: 20, step: 1 } },
        { id: "K", latex: "K=\\left[0,...,n\\right]" },
        { id: "bars", latex: "\\operatorname{polygon}\\left(\\left(K-0.4,0\\right),\\left(K-0.4,\\frac{\\operatorname{nCr}\\left(n,K\\right)}{2^{n}}\\right),\\left(K+0.4,\\frac{\\operatorname{nCr}\\left(n,K\\right)}{2^{n}}\\right),\\left(K+0.4,0\\right)\\right)", color: "blue" },
        { id: "sum", latex: "S=\\operatorname{total}\\left(\\operatorname{nCr}\\left(n,K\\right)\\right)", color: "purple" },
      ],
      bounds: { left: -1, right: 21, bottom: -0.03, top: 0.55 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-counting-constraints",
    title: "Counting with Constraints: Committees, Cases & Grid Paths",
    teaser: "One road closure can wipe out half of all your shortest routes to school.",
    level: "core",
    tags: ["combinations", "at least", "indirect counting", "cases", "grid paths", "committees", "Pascal's rule"],
    covers: [3],
    whyLearn: [
      {
        q: "How many shortest routes are there from home to school on a city grid?",
        a: "Every route is a string of E's and N's. For 6 blocks east and 4 north, choose which 4 of the 10 moves are north: C(10, 4) = 210 routes.",
      },
      {
        q: "What's the trick for “at least two girls on the committee”?",
        a: "Count everything, then subtract the committees with 0 girls and with 1 girl. The indirect method replaces four calculations with two.",
      },
      {
        q: "How do GPS apps reason about road closures?",
        a: "Routes through a blocked corner are (routes to it) × (routes from it). Subtract those and you know exactly how many detours remain.",
      },
    ],
    coreMath: {
      summary:
        "Real counting problems have conditions. Three strategies handle almost all of them. **Direct cases**: split the problem into non-overlapping cases (exactly 2 girls, exactly 3 girls, …), count each with combinations, and add. **Indirect counting**: count everything and subtract what you don't want, best for “at least one” and “not together”. **Grid paths**: a shortest path with ⟦a⟧ moves east and ⟦b⟧ moves north is an arrangement of ⟦a⟧ E's and ⟦b⟧ N's, so there are ⟦\\binom{a+b}{b}⟧ paths. Paths that must pass through a point multiply the two legs.",
      formulas: [
        { label: "Selecting from groups", latex: tex`\binom{n_1}{r_1}\binom{n_2}{r_2}` },
        { label: "At least one (indirect)", latex: tex`N(\text{at least one}) = N(\text{total}) - N(\text{none})` },
        { label: "Grid paths", latex: tex`\binom{a+b}{a} = \frac{(a+b)!}{a!\,b!}` },
        { label: "Through point P", latex: tex`N(\text{A}\to\text{P})\times N(\text{P}\to\text{B})` },
      ],
      keyIdeas: [
        "Cases must not overlap, or you'll double count.",
        "“At least” and “at most” are usually faster indirectly.",
        "Label the grid corners with Pascal's rule (left + below) when blocks or closures break the formula.",
        "Write the case names down before calculating anything.",
      ],
    },
    civilian: {
      title: "Picking the student council executive",
      scenario:
        "Your school's 15 nominees for a 5-person executive are 8 boys and 7 girls. The council's rule says at least 2 girls must serve. Total committees: C(15, 5) = 3003. Committees with no girls: C(8, 5) = 56. Committees with exactly 1 girl: C(7, 1) × C(8, 4) = 7 × 70 = 490. So 3003 − 56 − 490 = 2457 committees meet the rule: about 82% of all possible committees.",
      figures: [
        { label: "All committees", value: "3003" },
        { label: "Fewer than 2 girls", value: "546" },
        { label: "Meet the rule", value: "2457" },
      ],
      takeaway: "Count what you don't want, then subtract.",
    },
    careers: [
      { title: "Transportation Planner", sector: "Urban Planning", description: "Counts alternative routes through a street grid to see how a road closure or a new bike lane changes traffic options for a neighbourhood." },
      { title: "HR & Staffing Analyst", sector: "Business", description: "Counts shift schedules and team compositions that meet rules such as at least one certified first-aider on every shift." },
      { title: "Network Engineer", sector: "Telecom", description: "Counts independent paths between servers so that the network stays connected even when one router or cable fails." },
    ],
    mathInAction: {
      problem:
        "A student lives 6 blocks east and 4 blocks north of school on a rectangular street grid and always walks a shortest route. (a) How many shortest routes are there? (b) How many pass through the corner 2 blocks east and 1 block north of home? (c) That corner is closed for construction. How many shortest routes remain?",
      parts: ["All shortest routes", "Routes through the corner", "Routes avoiding it"],
      steps: [
        { text: "(a) Every shortest route uses 6 E moves and 4 N moves in some order. Choose which 4 of the 10 moves are N.", latex: tex`\binom{10}{4} = 210` },
        { text: "(b) Leg 1, home to (2, 1): 2 E and 1 N.", latex: tex`\binom{3}{1} = 3` },
        { text: "Leg 2, (2, 1) to school at (6, 4): 4 E and 3 N.", latex: tex`\binom{7}{3} = 35` },
        { text: "Multiply the legs.", latex: tex`3 \times 35 = 105` },
        { text: "(c) Indirect method: total minus the routes through the closed corner.", latex: tex`210 - 105 = 105` },
      ],
      answer: "(a) 210 routes; (b) 105 pass through the corner; (c) 105 routes remain, so the closure removes half of all shortest routes.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "counting-lab",
      title: "City-Grid Route Counter",
      mission: "Each corner shows how many shortest routes reach it. Close corners by clicking them and watch the counts update using Pascal's rule. Find the closures that hurt the most.",
      challenges: [
        "Set the grid to 6 East and 4 North. Close the corner 2 East, 1 North. Do you get 105 routes, as in the worked solution?",
        "Find one single corner whose closure leaves the fewest routes. Why is it near the start or the end?",
        "Close two corners. Check the result with the indirect method: total − through A − through B + through both.",
        "Click “Show a random route” several times and describe each route as a string of E's and N's.",
      ],
      config: { startTab: "grid" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-inclusion-exclusion-pigeonhole",
    title: "Inclusion–Exclusion & the Pigeonhole Principle",
    teaser: "Two people in Toronto have exactly the same number of hairs on their head. Math can prove it without counting anyone.",
    level: "enriched",
    tags: ["inclusion-exclusion", "Venn diagrams", "pigeonhole principle", "sets", "union", "intersection", "contest math"],
    covers: [4],
    whyLearn: [
      {
        q: "How can you prove two Torontonians have the same number of hairs?",
        a: "Nobody has more than about 150 000 hairs, but Toronto has millions of people. With more people than possible hair counts, two must share a count: the pigeonhole principle.",
      },
      {
        q: "If 95 students take Data and 70 take Calculus, why isn't it 165 students?",
        a: "Students taking both were counted twice. Inclusion–exclusion subtracts the overlap once to get the true total.",
      },
      {
        q: "Why do contest problems love these ideas?",
        a: "CEMC contests (Euclid, Pascal, Cayley, Fermat) regularly ask “how many numbers are divisible by 3, 5 or 7?” and “prove two must share…”. Both have short, clever solutions.",
      },
    ],
    coreMath: {
      summary:
        "**Inclusion–exclusion** counts a union without double counting: add the sizes of the sets, subtract every pairwise overlap, add back every triple overlap, and so on, alternating signs. A Venn diagram shows why. The **pigeonhole principle** says that if ⟦n⟧ items go into ⟦k⟧ boxes and ⟦n > k⟧, some box gets at least 2 items. The general version: some box holds at least ⟦\\lceil n/k \\rceil⟧ items. To *guarantee* that some box gets ⟦m⟧ items, you need ⟦k(m-1)+1⟧ items.",
      formulas: [
        { label: "Two sets", latex: tex`n(A \cup B) = n(A) + n(B) - n(A \cap B)` },
        { label: "Three sets", latex: tex`n(A\cup B\cup C) = \sum n(A) - \sum n(A\cap B) + n(A\cap B\cap C)` },
        { label: "Pigeonhole (general)", latex: tex`\text{some box holds at least } \left\lceil \tfrac{n}{k} \right\rceil` },
        { label: "To guarantee m in a box", latex: tex`k(m-1) + 1 \text{ items}` },
      ],
      keyIdeas: [
        "Fill a Venn diagram from the **centre outward**.",
        "“Neither” = total − union.",
        "For divisibility, the count of multiples of ⟦d⟧ up to ⟦N⟧ is ⟦\\lfloor N/d \\rfloor⟧.",
        "Pigeonhole proofs only show something **must** exist; they don't say which one.",
      ],
    },
    civilian: {
      title: "Planning Grade 12 timetables",
      scenario:
        "A guidance office has 180 Grade 12 students: 95 take Data Management, 70 take Calculus, and 30 take both. Students in at least one of the two courses: 95 + 70 − 30 = 135, so 180 − 135 = 45 take neither. For exams, the pigeonhole principle helps too: with 135 students and only 4 exam rooms, some room must hold at least ⌈135 ÷ 4⌉ = 34 students, so every room must seat at least 34, or the plan fails.",
      figures: [
        { label: "At least one course", value: "135" },
        { label: "Neither course", value: "45" },
        { label: "Minimum room size", value: "34 seats" },
      ],
      takeaway: "Subtract the overlap once, and when items outnumber boxes, something has to double up.",
    },
    careers: [
      { title: "Database Engineer", sector: "Tech", description: "Estimates the size of combined search results (users who match filter A or B) with inclusion–exclusion to plan query performance." },
      { title: "Epidemiologist", sector: "Public Health", description: "Combines overlapping case reports from hospitals and labs with inclusion–exclusion so that patients counted in both aren't double counted." },
      { title: "Security Engineer", sector: "Cybersecurity", description: "Uses the pigeonhole principle to show that hash collisions must exist and to design systems that stay safe when they happen." },
    ],
    mathInAction: {
      problem:
        "(a) How many integers from 1 to 1000 are divisible by 3, 5 or 7? (b) How many students must be in a room to guarantee that at least 5 of them were born in the same month?",
      parts: ["Divisible by 3, 5 or 7", "Five students sharing a birth month"],
      steps: [
        { text: "(a) Count multiples using ⟦\\lfloor 1000/d \\rfloor⟧.", latex: tex`n(3) = 333,\quad n(5) = 200,\quad n(7) = 142` },
        { text: "Pairwise overlaps are multiples of the products 15, 21 and 35.", latex: tex`n(15) = 66,\quad n(21) = 47,\quad n(35) = 28` },
        { text: "The triple overlap is multiples of 105.", latex: tex`n(105) = 9` },
        { text: "Apply inclusion–exclusion.", latex: tex`333 + 200 + 142 - 66 - 47 - 28 + 9 = 543` },
        { text: "(b) There are 12 months (boxes). The worst case puts 4 students in every month: 48 students with no month holding 5. One more student forces a fifth into some month.", latex: tex`12(5-1) + 1 = 49` },
      ],
      answer: "(a) **543** integers from 1 to 1000 are divisible by 3, 5 or 7; (b) **49** students guarantee 5 share a birth month.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Seeing Theory",
      title: "Seeing Theory: Set Theory & Counting",
      url: "https://seeing-theory.brown.edu/compound-probability/index.html",
      mission: "In the Set Theory section, build sets with the constructor and watch them appear as overlapping circles. Use the diagrams to see exactly which region inclusion–exclusion double counts, then try the Counting section.",
      challenges: [
        "Build two sets that share some elements. Count the union by listing, then check it with n(A) + n(B) − n(A ∩ B).",
        "Make two sets with no shared elements. What happens to the overlap term in the formula?",
        "Add a third set. Which regions are counted three times by n(A) + n(B) + n(C)?",
        "In the Counting section, compare permutations and combinations of the same marbles and explain the difference.",
      ],
      timeEstimate: "15–20 min",
    },
  },
]
