import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mth1wEnrichedTopics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-primes-gcf-lcm",
    title: "Primes, Divisibility, GCF & LCM",
    teaser: "How do two huge prime numbers keep your bank password safe from hackers?",
    level: "enriched",
    tags: ["primes", "prime factorization", "divisibility rules", "GCF", "LCM", "contest math", "Gauss", "counterexample", "cryptography"],
    covers: [0, 2],
    whyLearn: [
      {
        q: "How do primes protect your online banking?",
        a: "RSA encryption multiplies two enormous primes (hundreds of digits each). Multiplying is instant, but working backwards to find the two primes from their product would take ordinary computers longer than the age of the universe.",
      },
      {
        q: "Why do some cicadas appear only every 13 or 17 years?",
        a: "Biologists think prime life cycles help them avoid predators with shorter cycles. A 17-year cycle lines up with a 2-, 3-, 4- or 6-year predator cycle only every 34, 51, 68 or 102 years: that's the LCM at work.",
      },
      {
        q: "Hot dogs come in 8s and buns in 12s. How do you buy equal numbers?",
        a: "Find the LCM: 24. Buy 3 packs of hot dogs and 2 packs of buns and nothing is left over. This is the classic contest question, and every BBQ host's real problem.",
      },
      {
        q: "Can a pattern that works 40 times in a row still be false?",
        a: "Yes. ⟦n^2 + n + 41⟧ gives a prime for n = 0, 1, 2, …, 39. At n = 40 it gives ⟦1681 = 41^2⟧. One counterexample is enough to disprove a claim, no matter how many examples worked.",
      },
    ],
    coreMath: {
      summary:
        "A **prime** has exactly two factors: 1 and itself (2, 3, 5, 7, 11, …). Every whole number greater than 1 has exactly one **prime factorization** (like ⟦84 = 2^2 \\times 3 \\times 7⟧). The **GCF** (greatest common factor) multiplies the primes both numbers share, using the smaller power. The **LCM** (lowest common multiple) multiplies every prime that appears, using the larger power. **Divisibility rules** let you test factors quickly. In contests, a single **counterexample** disproves a general claim.",
      formulas: [
        { label: "GCF and LCM from prime factorizations", latex: tex`84 = 2^2 \cdot 3 \cdot 7,\ 120 = 2^3 \cdot 3 \cdot 5 \;\Rightarrow\; \text{GCF} = 2^2 \cdot 3 = 12,\ \text{LCM} = 2^3 \cdot 3 \cdot 5 \cdot 7 = 840` },
        { label: "GCF × LCM", latex: tex`\text{GCF}(a, b) \times \text{LCM}(a, b) = a \times b` },
        { label: "Testing for primes", latex: tex`n \text{ is prime if no prime } p \le \sqrt{n} \text{ divides it}` },
        { label: "Divisibility shortcuts", latex: tex`3 \mid n \iff 3 \mid \text{digit sum} \qquad 4 \mid n \iff 4 \mid \text{last two digits}` },
      ],
      keyIdeas: [
        "1 is neither prime nor composite. 2 is the only even prime.",
        "To test whether 221 is prime, you only need to try primes up to √221 ≈ 14.9 (it's 13 × 17).",
        "GCF problems sound like “largest equal groups or tiles”; LCM problems sound like “when do they line up again”.",
        "Examples can support a conjecture, but only a proof can confirm it. One counterexample kills it.",
      ],
    },
    civilian: {
      title: "Tiling the bathroom wall",
      scenario:
        "You're tiling a wall section 84 cm wide and 120 cm tall with identical square tiles and no cutting. The tile side must divide both 84 and 120, so the biggest possible tile is the GCF: ⟦84 = 2^2 \\cdot 3 \\cdot 7⟧ and ⟦120 = 2^3 \\cdot 3 \\cdot 5⟧ share ⟦2^2 \\cdot 3 = 12⟧. Use 12 cm tiles: ⟦7 \\times 10 = 70⟧ tiles. Smaller 6 cm tiles would also fit but need 280 tiles, and four times as much grout work.",
      figures: [
        { label: "Wall", value: "84 × 120 cm" },
        { label: "Largest tile (GCF)", value: "12 cm" },
        { label: "Tiles needed", value: "70" },
      ],
      takeaway: "The GCF gives the biggest piece that fits evenly; the LCM gives the first time things line up.",
    },
    careers: [
      { title: "Cryptographer", sector: "Cybersecurity", description: "Designs encryption based on prime numbers and factoring, keeping banking, messaging and government data secure." },
      { title: "Transit Scheduler", sector: "Transportation", description: "Uses LCMs of route frequencies to plan when buses and trains meet at transfer stations so riders don't wait long." },
      { title: "Software Engineer", sector: "Tech", description: "Uses GCF and prime algorithms in hashing, random number generators and simplifying ratios for screen resolutions." },
    ],
    mathInAction: {
      problem:
        "(Gauss-style) Two lighthouses flash together at exactly midnight. The first flashes every 15 seconds and the second every 21 seconds.\n(a) After how many seconds do they next flash together?\n(b) How many more times do they flash together in the first hour after midnight?\n(c) What is the smallest positive whole number divisible by each of 2, 3, 4, 5 and 6?",
      parts: ["Next time together", "Times together in one hour", "Smallest number divisible by 2–6"],
      steps: [
        { text: "Prime factorize the two periods.", latex: tex`15 = 3 \cdot 5 \qquad 21 = 3 \cdot 7` },
        { text: "The LCM uses every prime with its highest power.", latex: tex`\text{LCM} = 3 \cdot 5 \cdot 7 = 105 \text{ s}` },
        { text: "One hour is 3600 s. Count multiples of 105 up to 3600.", latex: tex`\frac{3600}{105} \approx 34.3 \Rightarrow 34 \text{ times}` },
        { text: "For 2, 3, 4, 5, 6: the highest powers needed are ⟦2^2⟧ (from 4), 3 and 5. 6 = 2 × 3 is already covered.", latex: tex`\text{LCM} = 2^2 \cdot 3 \cdot 5 = 60` },
      ],
      answer: "(a) **105 seconds** (1 min 45 s). (b) **34 more times** in the first hour. (c) **60**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "prime-sieve",
      title: "Prime Sieve & Factor Lab",
      mission: "Use the Sieve of Eratosthenes to find every prime up to 120, test Goldbach's famous unsolved conjecture, and find GCFs and LCMs from prime factorizations.",
      challenges: [
        "Complete the sieve. Which is the last prime whose multiples you need to cross out, and why?",
        "Try to break Goldbach's conjecture with even numbers up to 1000. Compare a multiple of 30 (like 210) with a power of 2 (like 256). Which has more prime pairs?",
        "In GCF & LCM, find two different numbers whose GCF is 12 and whose LCM is 840.",
        "Find two numbers less than 100 whose LCM is exactly their product. What do they have in common?",
      ],
      config: { startTab: "sieve" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-patterns-diophantine",
    title: "Patterns & Diophantine Puzzles",
    teaser: "With only 3-token and 5-token prizes, which totals are impossible to spend exactly?",
    level: "enriched",
    tags: ["patterns", "sequences", "general term", "Diophantine equations", "integer solutions", "Frobenius", "contest math"],
    covers: [1],
    whyLearn: [
      {
        q: "Why can't you buy exactly 7 tokens' worth with 3- and 5-token prizes?",
        a: "You can make 3, 5, 6, 8, 9, 10 and every number after that, but never 1, 2, 4 or 7. For two coprime coin sizes a and b, the largest impossible total is ⟦ab - a - b⟧: here ⟦15 - 3 - 5 = 7⟧.",
      },
      {
        q: "What's the largest number of McNuggets you can't order?",
        a: "With boxes of 6, 9 and 20, every order above 43 is possible but 43 itself isn't. Mathematicians call it the Frobenius number, and this one is famous enough to have its own name: the McNugget number.",
      },
      {
        q: "How many toothpicks does step 100 of a pattern need?",
        a: "If a row of triangles uses 3, 5, 7, 9 toothpicks, the pattern grows by 2 each step: ⟦t_n = 2n + 1⟧. Step 100 needs 201, with no need to build the first 99.",
      },
    ],
    coreMath: {
      summary:
        "A **linear pattern** grows by the same amount each step, so its general term is ⟦t_n = t_1 + (n - 1)d⟧. A **Diophantine equation** is one where only whole-number (integer) solutions count, like ⟦3x + 5y = 37⟧. It has integer solutions only if the GCF of the coefficients divides the constant. Once you find one solution, you can find all the others by adding to one variable and subtracting from the other in steps that keep the total the same (for ⟦3x + 5y⟧: ⟦x + 5⟧, ⟦y - 3⟧).",
      formulas: [
        { label: "General term of a linear pattern", latex: tex`t_n = t_1 + (n - 1)d` },
        { label: "When ax + by = c has integer solutions", latex: tex`\gcd(a, b) \mid c` },
        { label: "All solutions from one solution (x₀, y₀)", latex: tex`x = x_0 + \frac{b}{g}k,\quad y = y_0 - \frac{a}{g}k,\quad g = \gcd(a, b)` },
        { label: "Largest impossible total (Frobenius, two coprime values)", latex: tex`ab - a - b` },
      ],
      keyIdeas: [
        "Check divisibility first: ⟦4x + 6y = 15⟧ has no integer solutions, since 2 divides the left side but not 15.",
        "List systematically: try y = 0, 1, 2, … and check whether the remainder divides evenly.",
        "Real-world constraints (no negative tickets) usually limit you to a few solutions.",
        "Once you can make a run of a consecutive totals (as many as the smallest coin), you can make every total after it.",
      ],
    },
    civilian: {
      title: "The concert ticket puzzle",
      scenario:
        "A school concert charges $15 for students and $25 for adults. One group of 27 people paid $415 in total. Let s be students and a adults: ⟦15s + 25a = 415⟧, which simplifies to ⟦3s + 5a = 83⟧. On its own this has six whole-number solutions (from 1 adult up to 16). But the group had 27 people: ⟦s + a = 27⟧. Substituting ⟦s = 27 - a⟧ gives ⟦81 + 2a = 83⟧, so ⟦a = 1⟧ and ⟦s = 26⟧. One adult chaperone and 26 students.",
      figures: [
        { label: "Equation", value: "3s + 5a = 83" },
        { label: "Possible answers alone", value: "6" },
        { label: "With 27 people", value: "26 students, 1 adult" },
      ],
      takeaway: "Integer equations often have several answers. One more real-world fact pins down the right one.",
    },
    careers: [
      { title: "Logistics Planner", sector: "Shipping", description: "Finds whole-number combinations of box sizes and truck loads that fill an order exactly without partial shipments." },
      { title: "Computer Programmer", sector: "Tech", description: "Writes algorithms that search for integer solutions, from making change in vending machines to scheduling tasks in whole time slots." },
      { title: "Cryptographer", sector: "Cybersecurity", description: "Uses Diophantine equations and the extended Euclidean algorithm to build the keys behind encryption systems." },
    ],
    mathInAction: {
      problem:
        "An arcade sells prizes for 3 tokens or 5 tokens each. You must spend exactly all your tokens.\n(a) Find every way to spend exactly 37 tokens.\n(b) Which totals less than 20 are impossible?\n(c) Explain why every total of 8 or more is possible.",
      parts: ["All ways to make 37", "Impossible totals under 20", "Why every total ≥ 8 works"],
      steps: [
        { text: "Let x = 3-token prizes and y = 5-token prizes. Try each y and check whether the rest is a multiple of 3.", latex: tex`3x + 5y = 37` },
        { text: "y = 2 leaves 27 = 3 × 9 ✓; y = 5 leaves 12 = 3 × 4 ✓. (y = 0, 1, 3, 4, 6, 7 leave 37, 32, 22, 17, 7, 2: not multiples of 3.)", latex: tex`(x, y) = (9, 2) \text{ or } (4, 5)` },
        { text: "Moving between solutions, x drops by 5 while y rises by 3 (because ⟦3 \\times 5 = 5 \\times 3⟧). From (9, 2) that gives (4, 5); one more step would make x negative." },
        { text: "Test small totals: 3, 5, 6, 8, 9, 10, 11, 12… all work, but 1, 2, 4 and 7 can't be made.", latex: tex`\text{impossible: } 1, 2, 4, 7 \qquad 3 \cdot 5 - 3 - 5 = 7` },
        { text: "8 = 3 + 5, 9 = 3 + 3 + 3 and 10 = 5 + 5 are three totals in a row. Adding a 3-token prize to each gives 11, 12, 13, then 14, 15, 16, and so on forever." },
      ],
      answer: "(a) **9 three-token + 2 five-token** prizes, or **4 three-token + 5 five-token**. (b) **1, 2, 4 and 7**. (c) 8, 9 and 10 are possible, and adding 3s covers every number after them.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Lattice-Point Hunter",
      mission: "The line shows every (x, y) with 3x + 5y = c. Whole-number solutions are where the line passes exactly through a grid dot. Change c and hunt for them.",
      challenges: [
        "Set c = 37. Which grid dots does the line pass through? Match them to the worked solution.",
        "Set c = 7. Explain from the graph why there's no solution with x and y both 0 or more.",
        "Find a value of c between 30 and 60 with exactly three whole-number solutions.",
        "Describe the pattern: when you move from one solution to the next along the line, how do x and y change?",
      ],
      expressions: [
        { id: "c", latex: "c=37", slider: { min: 1, max: 60, step: 1 } },
        { id: "grid", latex: "\\left[\\left(i,j\\right)\\operatorname{for}i=\\left[0...20\\right],j=\\left[0...12\\right]\\right]", color: "black", pointStyle: "POINT" },
        { id: "line", latex: "3x+5y=c\\left\\{x\\ge0\\right\\}\\left\\{y\\ge0\\right\\}", color: "blue" },
        { id: "I", latex: "I=\\left[0...20\\right]", hidden: true },
        { id: "J", latex: "J=I\\left[\\operatorname{mod}\\left(c-3I,5\\right)=0\\right]", hidden: true },
        { id: "K", latex: "K=J\\left[c-3J\\ge0\\right]", hidden: true },
        { id: "sol", latex: "\\left(K,\\frac{c-3K}{5}\\right)", color: "red", label: "whole-number solution" },
      ],
      bounds: { left: -1, right: 21, bottom: -1, top: 13 },
      squareAxes: true,
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-irrational-numbers-surds",
    title: "Irrational Numbers, π, √2 & Simple Surds",
    teaser: "Why is a sheet of printer paper exactly √2 times as tall as it is wide?",
    level: "enriched",
    tags: ["irrational numbers", "rational numbers", "square roots", "surds", "pi", "radicals", "A4 paper", "number systems"],
    covers: [4],
    whyLearn: [
      {
        q: "Why is A4 paper shaped the way it is?",
        a: "A4 is 210 mm × 297 mm, a ratio of about 1.414 = √2. Fold it in half and you get A5 with exactly the same shape. Only the ratio √2 does that, which is why photocopiers can shrink A3 to A4 without cropping.",
      },
      {
        q: "Why can't your calculator show all of π?",
        a: "π is irrational: its decimals never end and never repeat. Computers have calculated more than 100 trillion digits, and there's still no pattern. NASA needs only about 15 digits to navigate spacecraft.",
      },
      {
        q: "How long is the diagonal of a 1 m square tile?",
        a: "Exactly ⟦\\sqrt{2}⟧ m ≈ 1.41421356… m. No ruler can measure it exactly, but ⟦\\sqrt{2}⟧ is a perfectly precise number, which is why exact surds are used in design and engineering.",
      },
    ],
    coreMath: {
      summary:
        "A **rational** number can be written as a fraction ⟦\\frac{a}{b}⟧ of integers; its decimal either ends (0.25) or repeats (0.333…). An **irrational** number can't; its decimal goes on forever without repeating. ⟦\\sqrt{n}⟧ is irrational unless n is a perfect square, and π is irrational. A **surd** is an exact square-root expression like ⟦5\\sqrt{2}⟧. Simplify a surd by pulling out perfect-square factors: ⟦\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}⟧. Like surds combine just like like terms.",
      formulas: [
        { label: "Product rule for square roots", latex: tex`\sqrt{ab} = \sqrt{a}\,\sqrt{b} \qquad \sqrt{72} = \sqrt{36}\,\sqrt{2} = 6\sqrt{2}` },
        { label: "Squaring a root", latex: tex`\left(\sqrt{a}\right)^2 = a \qquad \sqrt{2} \cdot \sqrt{2} = 2` },
        { label: "Adding like surds", latex: tex`a\sqrt{c} + b\sqrt{c} = (a + b)\sqrt{c}` },
        { label: "Real numbers", latex: tex`\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}, \qquad \mathbb{R} = \mathbb{Q} \cup \text{irrationals}` },
      ],
      keyIdeas: [
        "Perfect squares (1, 4, 9, 16, 25, …) have rational roots; every other whole number's square root is irrational.",
        "⟦\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}⟧: try a = 9, b = 16.",
        "Keep answers as exact surds until the last step, then round once.",
        "Estimate first: ⟦\\sqrt{50}⟧ is a bit more than ⟦\\sqrt{49} = 7⟧.",
      ],
    },
    civilian: {
      title: "The magic shape of A4 paper",
      scenario:
        "In Canada most printer paper is 8.5″ × 11″, but most of the world uses A4: 210 mm × 297 mm. Its ratio is ⟦297 \\div 210 \\approx 1.414⟧. Fold A4 in half and you get A5 (148.5 mm × 210 mm), with ratio ⟦210 \\div 148.5 \\approx 1.414⟧: the same shape! If a sheet has ratio x and halving keeps it, then ⟦x = \\frac{1}{x/2}⟧, so ⟦x^2 = 2⟧ and ⟦x = \\sqrt{2}⟧. Letter paper's ratio is ⟦11 \\div 8.5 \\approx 1.294⟧, so it changes shape when folded.",
      figures: [
        { label: "A4 ratio", value: "297 ÷ 210 ≈ 1.414" },
        { label: "A5 ratio", value: "210 ÷ 148.5 ≈ 1.414" },
        { label: "Letter ratio", value: "≈ 1.294" },
      ],
      takeaway: "An irrational number was chosen on purpose, so that paper keeps its shape when folded or scaled.",
    },
    careers: [
      { title: "Print & Graphic Designer", sector: "Design", description: "Scales layouts between paper sizes using the √2 ratio, so posters and handouts resize without cropping or white bands." },
      { title: "Structural Engineer", sector: "Engineering", description: "Uses exact values like ⟦\\sqrt{2}⟧ and ⟦\\sqrt{3}⟧ for diagonal braces and triangular trusses, rounding only at the final measurement." },
      { title: "Piano Technician", sector: "Music", description: "Tunes each semitone to a frequency ratio of the 12th root of 2, an irrational number, so every key sounds in tune with the others." },
    ],
    mathInAction: {
      problem:
        "A square garden has an area of 50 m².\n(a) Find the exact side length as a simplified surd.\n(b) Find the exact length of a diagonal path across the garden.\n(c) Fencing costs $12 per metre. Find the exact perimeter, then the cost to the nearest cent.",
      parts: ["Exact side length", "Exact diagonal", "Perimeter and fence cost"],
      steps: [
        { text: "Side length is the square root of the area. Pull out the perfect square 25.", latex: tex`s = \sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2} \text{ m}` },
        { text: "The diagonal of a square is ⟦s\\sqrt{2}⟧ (Pythagorean theorem with two equal legs).", latex: tex`d = 5\sqrt{2} \cdot \sqrt{2} = 5 \times 2 = 10 \text{ m}` },
        { text: "The diagonal is a whole number even though the side is irrational!" },
        { text: "Perimeter: four sides, kept exact.", latex: tex`P = 4(5\sqrt{2}) = 20\sqrt{2} \approx 28.284 \text{ m}` },
        { text: "Round only at the end for the cost.", latex: tex`20\sqrt{2} \times \$12 \approx \$339.41` },
      ],
      answer: "(a) **5√2 m** (≈ 7.07 m). (b) Exactly **10 m**. (c) **20√2 m** ≈ 28.28 m, costing about **$339.41**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Square Roots on the Parabola",
      mission: "The positive square root of n is where the line y = n meets the parabola y = x². Slide n and see which square roots land on a whole number and which don't.",
      challenges: [
        "Find all whole values of n from 1 to 50 where the red point lands exactly on a vertical grid line. What are these numbers called?",
        "Set n = 50. Between which two whole numbers is √50? Check that 5√2 gives the same value.",
        "Set n = 2 and zoom in near the red point. Does the decimal ever settle into a pattern?",
        "Find n so that √n is about 6.5. Is your n a whole number?",
      ],
      expressions: [
        { id: "n", latex: "n=2", slider: { min: 0, max: 50, step: 1 } },
        { id: "par", latex: "y=x^{2}\\left\\{x\\ge0\\right\\}", color: "blue" },
        { id: "hl", latex: "y=n", color: "orange", lineStyle: "DASHED" },
        { id: "pt", latex: "\\left(\\sqrt{n},n\\right)", color: "red", label: "(√n, n)", showLabel: true },
        { id: "foot", latex: "x=\\sqrt{n}\\left\\{0\\le y\\le n\\right\\}", color: "red", lineStyle: "DOTTED" },
      ],
      bounds: { left: -0.5, right: 8, bottom: -2, top: 55 },
    },
  },
]
