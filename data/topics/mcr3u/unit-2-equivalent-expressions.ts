import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcr3uUnit2Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-simplifying-polynomial-radical",
    title: "Simplifying Polynomial & Radical Expressions",
    teaser: "How can you prove two different-looking formulas give the same answer for every input?",
    level: "core",
    tags: ["equivalent expressions", "simplifying", "polynomials", "radicals", "like radicals", "expanding", "identity"],
    covers: [0],
    whyLearn: [
      {
        q: "How do engineers know a simplified formula is safe to use?",
        a: "Two expressions are equivalent if they give the same output for every input. Engineers simplify a formula, then test a few values in both versions. One mismatch proves the simplification was wrong.",
      },
      {
        q: "Why is ⟦\\sqrt{8}⟧ the same as ⟦2\\sqrt{2}⟧?",
        a: "⟦\\sqrt{8} = \\sqrt{4 \\times 2} = \\sqrt{4}\\sqrt{2} = 2\\sqrt{2}⟧. Simplified radicals are easy to combine: ⟦\\sqrt{18} + \\sqrt{8} = 3\\sqrt{2} + 2\\sqrt{2} = 5\\sqrt{2}⟧.",
      },
      {
        q: "Does it matter which form you use if they're equal?",
        a: "Yes, for speed and accuracy. A simplified formula has fewer operations, so it runs faster in code and is less likely to cause rounding errors or typos.",
      },
    ],
    coreMath: {
      summary:
        "**Equivalent expressions** have the same value for every allowed input. To simplify a **polynomial**, expand products (distributive property), then collect like terms. To simplify a **radical**, factor out perfect squares: ⟦\\sqrt{ab} = \\sqrt{a}\\sqrt{b}⟧. **Like radicals** (same radicand) add and subtract like like terms. Multiply radical binomials just like polynomial binomials, using ⟦\\sqrt{a}\\cdot\\sqrt{a} = a⟧. To show two expressions are *not* equivalent, one counterexample is enough; to show they *are*, simplify one into the other.",
      formulas: [
        { label: "Product rule for radicals", latex: tex`\sqrt{ab} = \sqrt{a}\,\sqrt{b} \qquad \sqrt{75} = 5\sqrt{3}` },
        { label: "Like radicals", latex: tex`m\sqrt{a} + n\sqrt{a} = (m + n)\sqrt{a}` },
        { label: "Multiplying radical binomials", latex: tex`(a + \sqrt{b})(a - \sqrt{b}) = a^2 - b` },
        { label: "Equivalence test", latex: tex`f(x) \equiv g(x) \iff f(x) = g(x) \text{ for all } x` },
      ],
      keyIdeas: [
        "⟦\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}⟧: try a = 9, b = 16.",
        "Subtract a whole bracket carefully: ⟦-(x - 2)^2 = -x^2 + 4x - 4⟧.",
        "Simplify each radical fully before deciding whether they're like radicals.",
        "Graphing both expressions is a quick check: equivalent expressions give identical graphs.",
      ],
    },
    civilian: {
      title: "Cutting trim for diagonal paths",
      scenario:
        "A garden has two square plots, 3 m and 2 m on a side, with a diagonal stone path across each. The diagonals are ⟦\\sqrt{18}⟧ m and ⟦\\sqrt{8}⟧ m long. Simplified: ⟦3\\sqrt{2} + 2\\sqrt{2} = 5\\sqrt{2} \\approx 7.07⟧ m of edging in total. Writing it as ⟦5\\sqrt{2}⟧ instead of adding two rounded decimals avoids rounding twice. On a big job with dozens of diagonals, those rounding errors add up to real wasted material.",
      figures: [
        { label: "Path 1", value: "√18 = 3√2 m" },
        { label: "Path 2", value: "√8 = 2√2 m" },
        { label: "Total edging", value: "5√2 ≈ 7.07 m" },
      ],
      takeaway: "Simplify exactly, combine, and round only once at the end.",
    },
    careers: [
      { title: "Software Engineer", sector: "Tech", description: "Simplifies formulas before coding them so programs run faster and are easier to test for correctness." },
      { title: "Structural Engineer", sector: "Engineering", description: "Keeps diagonal and bracing lengths in exact radical form through long calculations, rounding only for the final cut list." },
      { title: "Computer Algebra Developer", sector: "Tech", description: "Writes the software inside calculators and apps like Desmos that automatically simplify and test expressions for equivalence." },
    ],
    mathInAction: {
      problem:
        "Simplify fully.\n(a) ⟦(2x - 3)(x + 4) - (x - 2)^2⟧\n(b) ⟦3\\sqrt{12} - \\sqrt{27} + 2\\sqrt{75}⟧\n(c) ⟦(2\\sqrt{3} + \\sqrt{5})(\\sqrt{3} - 2\\sqrt{5})⟧\n(d) Verify (a) by substituting x = 2 into both the original and the simplified expression.",
      parts: ["Polynomial", "Radicals", "Radical binomials", "Check"],
      steps: [
        { text: "(a) Expand both products, then subtract the whole second bracket.", latex: tex`(2x^2 + 5x - 12) - (x^2 - 4x + 4) = x^2 + 9x - 16` },
        { text: "(b) Simplify each radical first.", latex: tex`3(2\sqrt{3}) - 3\sqrt{3} + 2(5\sqrt{3}) = 6\sqrt{3} - 3\sqrt{3} + 10\sqrt{3} = 13\sqrt{3}` },
        { text: "(c) Multiply every term by every term, using ⟦\\sqrt{3}\\sqrt{3} = 3⟧ and ⟦\\sqrt{5}\\sqrt{5} = 5⟧.", latex: tex`2(3) - 4\sqrt{15} + \sqrt{15} - 2(5) = -4 - 3\sqrt{15}` },
        { text: "(d) Original at x = 2.", latex: tex`(1)(6) - (0)^2 = 6` },
        { text: "Simplified at x = 2.", latex: tex`4 + 18 - 16 = 6 \ \checkmark` },
      ],
      answer: "(a) **x² + 9x − 16**. (b) **13√3**. (c) **−4 − 3√15**. (d) Both give **6** at x = 2.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Equivalence Lie Detector",
      mission: "The blue curve is the original expression; the dashed orange curve is a simplified version. If they're equivalent, the curves overlap perfectly. Edit g(x) to test your own simplifications.",
      challenges: [
        "Do f and g overlap? Use the graph to confirm the worked solution for (a).",
        "Turn on h(x), a common wrong answer. Where do f and h disagree?",
        "Change g(x) to a wrong simplification of your own. How quickly does the graph catch it?",
        "Explain why two graphs crossing at one point does not prove two expressions are equivalent.",
      ],
      expressions: [
        { id: "f", latex: "f\\left(x\\right)=\\left(2x-3\\right)\\left(x+4\\right)-\\left(x-2\\right)^{2}", color: "blue" },
        { id: "g", latex: "g\\left(x\\right)=x^{2}+9x-16", color: "orange", lineStyle: "DASHED" },
        { id: "h", latex: "h\\left(x\\right)=x^{2}+9x-8", color: "red", hidden: true },
      ],
      bounds: { left: -12, right: 4, bottom: -40, top: 20 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-rational-negative-exponents",
    title: "Rational & Negative Exponents",
    teaser: "Why is every note on a piano exactly 2^(1/12) times higher than the one before it?",
    level: "core",
    tags: ["rational exponents", "negative exponents", "exponent laws", "radicals", "music", "frequency"],
    covers: [1],
    whyLearn: [
      {
        q: "How is a piano tuned?",
        a: "Each octave doubles the frequency, and an octave has 12 semitones, so each semitone multiplies by ⟦2^{1/12} \\approx 1.0595⟧. From A at 440 Hz, the C three semitones up is ⟦440 \\cdot 2^{3/12} \\approx 523.25⟧ Hz.",
      },
      {
        q: "What does a negative exponent mean?",
        a: "Divide instead of multiply. ⟦2^{-3} = \\frac{1}{8}⟧. Scientists use negative exponents for tiny things: a virus is about ⟦10^{-7}⟧ m across.",
      },
      {
        q: "What's ⟦27^{2/3}⟧ in plain words?",
        a: "Take the cube root (the 3), then square it (the 2): ⟦\\sqrt[3]{27} = 3⟧ and ⟦3^2 = 9⟧. Rational exponents combine roots and powers in one compact symbol.",
      },
    ],
    coreMath: {
      summary:
        "Exponent laws extend to negative and fractional exponents. A **negative exponent** means reciprocal: ⟦a^{-n} = \\frac{1}{a^n}⟧. A **unit fraction exponent** means a root: ⟦a^{1/n} = \\sqrt[n]{a}⟧. A **rational exponent** ⟦a^{m/n}⟧ means the n-th root raised to the m-th power. The product, quotient and power laws work the same as for whole-number exponents, so you can simplify expressions with any mix of exponents. Evaluate the root first to keep numbers small.",
      formulas: [
        { label: "Negative and zero exponents", latex: tex`a^{-n} = \frac{1}{a^n} \qquad a^0 = 1\ (a \ne 0)` },
        { label: "Rational exponents", latex: tex`a^{m/n} = \left(\sqrt[n]{a}\right)^m = \sqrt[n]{a^m}` },
        { label: "Exponent laws", latex: tex`a^m a^n = a^{m+n} \qquad \frac{a^m}{a^n} = a^{m-n} \qquad (a^m)^n = a^{mn}` },
        { label: "Fraction to a negative power", latex: tex`\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}` },
      ],
      keyIdeas: [
        "A negative exponent doesn't make the answer negative: ⟦2^{-3} = 0.125⟧.",
        "Root first, then power: ⟦16^{3/4} = (\\sqrt[4]{16})^3 = 2^3 = 8⟧.",
        "Write final answers with positive exponents unless told otherwise.",
        "⟦(-8)^{1/3} = -2⟧, but ⟦(-16)^{1/2}⟧ is not a real number.",
      ],
    },
    civilian: {
      title: "Tuning a guitar app",
      scenario:
        "Guitar-tuner apps use ⟦f(n) = 440 \\cdot 2^{n/12}⟧, where n is the number of semitones above the A at 440 Hz. Three semitones up is C: ⟦440 \\cdot 2^{3/12} = 440 \\cdot 2^{1/4} \\approx 523.25⟧ Hz. Twelve up is ⟦440 \\cdot 2^{1} = 880⟧ Hz, exactly one octave. Twelve down is ⟦440 \\cdot 2^{-1} = 220⟧ Hz. Every fret on a guitar is a rational exponent of 2.",
      figures: [
        { label: "A4", value: "440 Hz" },
        { label: "C5 (n = 3)", value: "≈ 523.25 Hz" },
        { label: "A3 (n = −12)", value: "220 Hz" },
      ],
      takeaway: "Rational exponents fill in the in-between steps of doubling, like semitones within an octave.",
    },
    careers: [
      { title: "Audio Engineer", sector: "Music & Media", description: "Uses 2^(n/12) to shift the pitch of recordings by exact semitones and to design synthesizers." },
      { title: "Pharmacologist", sector: "Health Science", description: "Models how drug levels fall with fractional and negative exponents to set safe dosing intervals." },
      { title: "Materials Scientist", sector: "Science", description: "Writes particle sizes and reaction rates with negative powers of ten, then uses exponent laws to compare them." },
    ],
    mathInAction: {
      problem:
        "Evaluate without a calculator.\n(a) ⟦27^{2/3}⟧\n(b) ⟦16^{-3/4}⟧\n(c) ⟦\\left(\\frac{8}{125}\\right)^{-1/3}⟧\n(d) Simplify ⟦\\dfrac{\\left(x^{1/2}y^{-2}\\right)^4}{x^3y^{-5}}⟧ and write it with positive exponents.",
      parts: ["Positive rational exponent", "Negative rational exponent", "Fraction base", "Simplify"],
      steps: [
        { text: "(a) Cube root, then square.", latex: tex`27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9` },
        { text: "(b) The negative means reciprocal; then fourth root and cube.", latex: tex`16^{-3/4} = \frac{1}{\left(\sqrt[4]{16}\right)^3} = \frac{1}{2^3} = \frac{1}{8}` },
        { text: "(c) Flip the fraction to remove the negative, then take cube roots.", latex: tex`\left(\frac{125}{8}\right)^{1/3} = \frac{5}{2}` },
        { text: "(d) Power law on the numerator.", latex: tex`\frac{x^{2}y^{-8}}{x^{3}y^{-5}}` },
        { text: "Quotient law, then make the exponents positive.", latex: tex`x^{2-3}y^{-8-(-5)} = x^{-1}y^{-3} = \frac{1}{xy^3}` },
      ],
      answer: "(a) **9**. (b) **1/8**. (c) **5/2**. (d) **1/(xy³)**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Piano Frequency Explorer",
      mission: "The curve is f(n) = 440 · 2^(n/12): the frequency of the note n semitones from A4. Slide n and read the frequency, then check the exponent laws with real notes.",
      challenges: [
        "Find the frequency 12 semitones up and 12 down. Explain both with exponent laws.",
        "What value of n gives about 523 Hz (the note C5)? Write its exponent as a simplified fraction.",
        "Show that moving up 7 semitones then 5 more is the same as moving up 12: 2^(7/12) · 2^(5/12) = ?",
        "Find n for a frequency of 110 Hz. What does the negative exponent mean here?",
      ],
      expressions: [
        { id: "curve", latex: "f\\left(x\\right)=440\\cdot2^{\\frac{x}{12}}", color: "blue" },
        { id: "n", latex: "n=3", slider: { min: -24, max: 12, step: 1 } },
        { id: "F", latex: "F=f\\left(n\\right)" },
        { id: "pt", latex: "\\left(n,F\\right)", color: "red", label: "note", showLabel: true },
        { id: "keys", latex: "\\left(\\left[-24...12\\right],f\\left(\\left[-24...12\\right]\\right)\\right)", color: "black" },
      ],
      bounds: { left: -26, right: 14, bottom: -50, top: 950 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-factoring-factor-theorem",
    title: "Advanced Factoring & the Factor Theorem",
    teaser: "If a box's volume is x³ + 6x² + 11x + 6, can you work out its length, width and height?",
    level: "core",
    tags: ["factoring", "grouping", "factor theorem", "cubic polynomials", "sum and difference of cubes", "polynomial division"],
    covers: [2],
    whyLearn: [
      {
        q: "How can a volume formula reveal a box's dimensions?",
        a: "Factor it. ⟦x^3 + 6x^2 + 11x + 6 = (x + 1)(x + 2)(x + 3)⟧, so the box is three consecutive lengths. With x = 10 cm it's 11 × 12 × 13 cm, exactly 1716 cm³.",
      },
      {
        q: "How do you find a factor of a cubic without guessing forever?",
        a: "The factor theorem: if ⟦P(c) = 0⟧, then ⟦(x - c)⟧ is a factor. Test the divisors of the constant term (±1, ±2, ±3, …). The first zero you find cracks the polynomial open.",
      },
      {
        q: "Why does factoring by grouping work?",
        a: "It's the distributive property backwards, twice. Pair terms that share a factor, pull it out, and a common bracket appears: ⟦x^2(x - 2) - 9(x - 2) = (x - 2)(x^2 - 9)⟧.",
      },
    ],
    coreMath: {
      summary:
        "**Factoring by grouping** splits a four-term polynomial into two pairs, factors each pair, then factors out the common binomial. The **factor theorem** says ⟦(x - c)⟧ is a factor of ⟦P(x)⟧ exactly when ⟦P(c) = 0⟧. To factor a cubic, test integer divisors of the constant term until one gives zero, divide by that factor (long or synthetic division), then factor the remaining quadratic. Sums and differences of cubes have their own patterns.",
      formulas: [
        { label: "Factor theorem", latex: tex`P(c) = 0 \iff (x - c) \text{ is a factor of } P(x)` },
        { label: "Grouping", latex: tex`x^3 - 2x^2 - 9x + 18 = x^2(x - 2) - 9(x - 2) = (x - 2)(x - 3)(x + 3)` },
        { label: "Sum and difference of cubes", latex: tex`a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)` },
      ],
      keyIdeas: [
        "Possible integer zeros are divisors of the constant term.",
        "After finding one factor, divide to get a quadratic, then factor that.",
        "In grouping, if the brackets don't match, try factoring out a negative or regrouping.",
        "The quadratic factor in a sum or difference of cubes never factors further over the reals.",
      ],
    },
    civilian: {
      title: "Reverse-engineering a shipping box",
      scenario:
        "A packaging spec says a box's volume is ⟦V(x) = x^3 + 6x^2 + 11x + 6⟧ cm³. Test ⟦x = -1⟧: ⟦-1 + 6 - 11 + 6 = 0⟧, so ⟦(x + 1)⟧ is a factor. Dividing leaves ⟦x^2 + 5x + 6 = (x + 2)(x + 3)⟧. So the box is ⟦(x + 1)⟧ by ⟦(x + 2)⟧ by ⟦(x + 3)⟧ cm. For x = 10: 11 × 12 × 13 = 1716 cm³, which matches ⟦1000 + 600 + 110 + 6⟧. ✓",
      figures: [
        { label: "Volume", value: "x³ + 6x² + 11x + 6" },
        { label: "Factored", value: "(x + 1)(x + 2)(x + 3)" },
        { label: "x = 10 cm", value: "11 × 12 × 13 cm" },
      ],
      takeaway: "Factored form turns a single number formula into the actual dimensions.",
    },
    careers: [
      { title: "Packaging Engineer", sector: "Manufacturing", description: "Factors volume polynomials to find box dimensions that meet a capacity requirement with standard material sizes." },
      { title: "Control Systems Engineer", sector: "Robotics", description: "Factors characteristic polynomials to find their roots, which decide whether a robot arm or drone stays stable." },
      { title: "Cryptographer", sector: "Cybersecurity", description: "Works with polynomial factoring over special number systems, which underlies error-correcting codes and some encryption." },
    ],
    mathInAction: {
      problem:
        "Factor fully.\n(a) ⟦x^3 - 2x^2 - 9x + 18⟧ by grouping.\n(b) ⟦P(x) = x^3 - 7x + 6⟧ using the factor theorem.\n(c) ⟦8x^3 - 27⟧.",
      parts: ["Grouping", "Factor theorem", "Difference of cubes"],
      steps: [
        { text: "(a) Group in pairs and factor each.", latex: tex`x^2(x - 2) - 9(x - 2) = (x - 2)(x^2 - 9) = (x - 2)(x - 3)(x + 3)` },
        { text: "(b) Test divisors of 6: ±1, ±2, ±3, ±6.", latex: tex`P(1) = 1 - 7 + 6 = 0 \Rightarrow (x - 1) \text{ is a factor}` },
        { text: "Divide ⟦P(x)⟧ by ⟦(x - 1)⟧ (synthetic division with coefficients 1, 0, −7, 6).", latex: tex`x^3 - 7x + 6 = (x - 1)(x^2 + x - 6)` },
        { text: "Factor the quadratic.", latex: tex`(x - 1)(x + 3)(x - 2)` },
        { text: "(c) ⟦8x^3 = (2x)^3⟧ and ⟦27 = 3^3⟧, so use the difference of cubes.", latex: tex`(2x - 3)(4x^2 + 6x + 9)` },
      ],
      answer: "(a) **(x − 2)(x − 3)(x + 3)**. (b) **(x − 1)(x + 3)(x − 2)**. (c) **(2x − 3)(4x² + 6x + 9)**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Polynomial Lock-Cracker",
      mission: "Slide the test value c. When P(c) = 0 the red point lands on the x-axis, and (x − c) is a factor. Find all the factors of P(x) = x³ − 7x + 6.",
      challenges: [
        "Find all three values of c where P(c) = 0. Write P(x) in factored form.",
        "Edit P(x) to x³ − 2x² − 9x + 18. Find its zeros and check against the worked solution.",
        "Edit P(x) to x³ + 6x² + 11x + 6. Which test values are worth trying first, and why?",
        "Find a cubic with no integer zeros. How can you tell from the graph?",
      ],
      expressions: [
        { id: "P", latex: "P\\left(x\\right)=x^{3}-7x+6", color: "blue" },
        { id: "c", latex: "c=0", slider: { min: -6, max: 6, step: 1 } },
        { id: "Pc", latex: "P_{c}=P\\left(c\\right)" },
        { id: "pt", latex: "\\left(c,P\\left(c\\right)\\right)", color: "red", label: "test", showLabel: true },
      ],
      bounds: { left: -6, right: 6, bottom: -20, top: 25 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-operations-rational-expressions",
    title: "Operations on Rational Expressions",
    teaser: "If one painter takes 4 hours and another takes 6, how long do they take together?",
    level: "core",
    tags: ["rational expressions", "adding fractions", "lowest common denominator", "restrictions", "work problems", "parallel resistors"],
    covers: [3],
    whyLearn: [
      {
        q: "How long do two painters take together?",
        a: "Add their rates: ⟦\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}⟧ of a room per hour, so ⟦\\frac{12}{5} = 2.4⟧ hours. With variables, ⟦\\frac{1}{t} + \\frac{1}{t + 2}⟧ is a rational expression you add just like fractions.",
      },
      {
        q: "How do electricians combine resistors?",
        a: "Resistors side by side (in parallel) combine as ⟦\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}⟧. Two 20 Ω and 30 Ω resistors act like a single 12 Ω resistor: less resistance than either one alone.",
      },
      {
        q: "Why do the restrictions matter so much?",
        a: "Every value that makes an original denominator zero stays forbidden, even after cancelling. Skipping restrictions is how “solutions” appear that break the original problem.",
      },
    ],
    coreMath: {
      summary:
        "Rational expressions follow the same rules as fractions. To **multiply**, factor everything, cancel common factors and multiply. To **divide**, multiply by the reciprocal. To **add or subtract**, factor the denominators, find the **lowest common denominator** (LCD), rewrite each expression with it, then combine the numerators. Always state **restrictions** from every denominator in the original problem (and, for division, the numerator of the divisor too).",
      formulas: [
        { label: "Multiply and divide", latex: tex`\frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd} \qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}` },
        { label: "Add with an LCD", latex: tex`\frac{3}{x - 2} - \frac{2}{x + 1} = \frac{3(x + 1) - 2(x - 2)}{(x - 2)(x + 1)} = \frac{x + 7}{(x - 2)(x + 1)}` },
        { label: "Parallel resistors", latex: tex`R = \frac{R_1R_2}{R_1 + R_2}` },
      ],
      keyIdeas: [
        "Factor first. It reveals both what cancels and the LCD.",
        "Subtracting a numerator: put it in brackets so the negative reaches every term.",
        "State restrictions before you cancel anything.",
        "For division, the divisor's numerator becomes a denominator, so it adds restrictions.",
      ],
    },
    civilian: {
      title: "Splitting a painting job",
      scenario:
        "Ana can paint a room in 4 hours; Ben takes 6. Together they paint ⟦\\frac{1}{4} + \\frac{1}{6} = \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}⟧ of the room per hour, so the job takes ⟦\\frac{12}{5} = 2.4⟧ hours (2 h 24 min). If Ben's time is always 2 hours more than Ana's (t and t + 2), their combined rate is ⟦\\frac{1}{t} + \\frac{1}{t + 2} = \\frac{2t + 2}{t(t + 2)}⟧, a formula for any pair of painters.",
      figures: [
        { label: "Ana's rate", value: "1/4 room/h" },
        { label: "Ben's rate", value: "1/6 room/h" },
        { label: "Together", value: "2.4 h" },
      ],
      takeaway: "Add rates, not times. Rational expressions turn that rule into a general formula.",
    },
    careers: [
      { title: "Electrician", sector: "Skilled Trades", description: "Combines resistances in parallel with rational expressions to size circuits and avoid overloading breakers." },
      { title: "Project Manager", sector: "Construction", description: "Adds crews' work rates as fractions to estimate how long a job takes with different team combinations." },
      { title: "Optometrist / Lens Designer", sector: "Health & Optics", description: "Uses the lens equation ⟦\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}⟧ to design glasses and camera lenses." },
    ],
    mathInAction: {
      problem:
        "(a) Simplify ⟦\\dfrac{x^2 - 4}{x^2 + 5x + 6} \\cdot \\dfrac{x + 3}{x - 2}⟧ and state the restrictions.\n(b) Simplify ⟦\\dfrac{3}{x - 2} - \\dfrac{2}{x + 1}⟧ and state the restrictions.\n(c) Two resistors of R and R + 10 ohms are connected in parallel. Write a simplified expression for their combined resistance and evaluate it for R = 20 Ω.",
      parts: ["Multiply", "Subtract", "Parallel resistors"],
      steps: [
        { text: "(a) Factor everything, then state restrictions from every denominator.", latex: tex`\frac{(x - 2)(x + 2)}{(x + 2)(x + 3)} \cdot \frac{x + 3}{x - 2},\quad x \ne -2, -3, 2` },
        { text: "Every factor cancels.", latex: tex`= 1,\quad x \ne -2, -3, 2` },
        { text: "(b) The LCD is ⟦(x - 2)(x + 1)⟧. Rewrite and subtract, bracketing the second numerator.", latex: tex`\frac{3(x + 1) - 2(x - 2)}{(x - 2)(x + 1)} = \frac{x + 7}{(x - 2)(x + 1)},\quad x \ne 2, -1` },
        { text: "(c) Add the reciprocals, then flip.", latex: tex`\frac{1}{R} + \frac{1}{R + 10} = \frac{2R + 10}{R(R + 10)} \Rightarrow R_{\text{total}} = \frac{R(R + 10)}{2R + 10}` },
        { text: "Evaluate at R = 20.", latex: tex`\frac{20(30)}{50} = 12\ \Omega` },
      ],
      answer: "(a) **1**, with x ≠ −2, −3, 2. (b) **(x + 7)/((x − 2)(x + 1))**, x ≠ 2, −1. (c) **R(R + 10)/(2R + 10)**, which is **12 Ω** when R = 20.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "PhET",
      title: "Circuit Construction Kit: DC",
      url: "https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc",
      embedUrl: "https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_all.html",
      mission: "Build real circuits with resistors in parallel and check the rational-expression formula R₁R₂ ÷ (R₁ + R₂) with the simulated ammeter.",
      challenges: [
        "Build a circuit with a battery and one 20 Ω resistor. Measure the current.",
        "Add a 30 Ω resistor in parallel. Predict the new total resistance (12 Ω), then check with the current reading and V = IR.",
        "Add a third resistor in parallel. Write the combined formula and test it.",
        "Explain why adding a resistor in parallel always lowers the total resistance.",
      ],
      timeEstimate: "15–20 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-rational-equations",
    title: "Solving Rational Equations",
    teaser: "How fast is the river flowing if your kayak trip took exactly 4 hours?",
    level: "core",
    tags: ["rational equations", "extraneous roots", "restrictions", "LCD", "work problems", "rate problems"],
    covers: [4],
    migratedFrom: "Solving Rational Equations",
    whyLearn: [
      {
        q: "How can a kayak trip tell you the river's speed?",
        a: "Upstream you're slowed by the current, downstream you're helped. Time = distance ÷ speed for each leg gives a rational equation. Solving it reveals the current, which nobody measured directly.",
      },
      {
        q: "Why do some answers have to be thrown out?",
        a: "Multiplying by the LCD can create “solutions” that make an original denominator zero. These **extraneous roots** aren't real solutions. Checking restrictions catches them every time.",
      },
      {
        q: "How do contractors estimate team jobs?",
        a: "If one crew takes t hours and another t + 2, and together they finish in 2.4 hours, then ⟦\\frac{1}{t} + \\frac{1}{t + 2} = \\frac{5}{12}⟧. Solving gives t = 4: one crew takes 4 hours and the other 6.",
      },
    ],
    coreMath: {
      summary:
        "To solve a **rational equation**: (1) factor the denominators and state the **restrictions**; (2) multiply every term by the LCD to clear the fractions; (3) solve the resulting polynomial equation; (4) **reject** any solution that equals a restriction (an extraneous root), and any that doesn't fit the context. Typical applications are work problems (add rates) and motion problems (time = distance ÷ speed).",
      formulas: [
        { label: "Clear fractions", latex: tex`\frac{a}{b} + \frac{c}{d} = e \;\Rightarrow\; ad + cb = e\,bd \quad (b, d \ne 0)` },
        { label: "Work problems", latex: tex`\frac{1}{t_1} + \frac{1}{t_2} = \frac{1}{t_{\text{together}}}` },
        { label: "Motion problems", latex: tex`t = \frac{d}{v} \qquad v_{\text{up}} = v - c,\ v_{\text{down}} = v + c` },
      ],
      keyIdeas: [
        "Restrictions first, always, before multiplying.",
        "Multiply every term, including terms without denominators, by the LCD.",
        "Check each solution in the original equation, not the cleared one.",
        "It's possible for a rational equation to have no solution at all.",
      ],
    },
    civilian: {
      title: "Kayaking up and down the river",
      scenario:
        "You paddle at 6 km/h in still water. You go 9 km upstream and 9 km back, and the trip takes 4 hours. With current c: ⟦\\frac{9}{6 - c} + \\frac{9}{6 + c} = 4⟧. Multiply by ⟦(6 - c)(6 + c)⟧: ⟦9(6 + c) + 9(6 - c) = 4(36 - c^2)⟧, so ⟦108 = 144 - 4c^2⟧, ⟦c^2 = 9⟧ and c = 3 km/h (reject −3). Check: ⟦9 \\div 3 + 9 \\div 9 = 3 + 1 = 4⟧ h. ✓",
      figures: [
        { label: "Paddling speed", value: "6 km/h" },
        { label: "Trip", value: "9 km each way, 4 h" },
        { label: "Current", value: "3 km/h" },
      ],
      takeaway: "A rational equation turns total time into the hidden speed of the river.",
    },
    careers: [
      { title: "Hydrologist", sector: "Environment", description: "Uses travel-time equations with current speeds to model river flow and predict how fast pollutants or floodwater move." },
      { title: "Logistics Planner", sector: "Transportation", description: "Solves rate equations to schedule delivery routes when trucks travel at different speeds on different legs." },
      { title: "Construction Estimator", sector: "Construction", description: "Solves work-rate equations to find how long each crew would take alone, based on how long they take together." },
    ],
    mathInAction: {
      problem:
        "(a) Solve ⟦\\dfrac{x}{x - 3} + 2 = \\dfrac{3}{x - 3}⟧.\n(b) Two pipes fill a pool together in 2.4 hours. Alone, the larger pipe takes t hours and the smaller pipe takes 2 hours longer. Solve ⟦\\frac{1}{t} + \\frac{1}{t + 2} = \\frac{5}{12}⟧ to find how long each pipe takes alone.",
      parts: ["Solve and check (a)", "Pipe problem (b)"],
      steps: [
        { text: "(a) Restriction: x ≠ 3. Multiply every term by ⟦(x - 3)⟧.", latex: tex`x + 2(x - 3) = 3 \Rightarrow 3x - 6 = 3 \Rightarrow x = 3` },
        { text: "But x = 3 is the restriction. It's extraneous, so the equation has no solution." },
        { text: "(b) Restrictions: t ≠ 0, −2. Multiply by the LCD ⟦12t(t + 2)⟧.", latex: tex`12(t + 2) + 12t = 5t(t + 2) \Rightarrow 24t + 24 = 5t^2 + 10t` },
        { text: "Rearrange and factor.", latex: tex`5t^2 - 14t - 24 = 0 \Rightarrow (5t + 6)(t - 4) = 0 \Rightarrow t = 4 \text{ or } t = -\tfrac{6}{5}` },
        { text: "Time can't be negative, so t = 4. Check: ⟦\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}⟧ ✓." },
      ],
      answer: "(a) **No solution**: x = 3 is extraneous. (b) The larger pipe takes **4 hours** and the smaller pipe **6 hours**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "River Current Finder",
      mission: "The blue curve is the round-trip time T(c) for a kayaker paddling at v km/h over a distance D each way. The orange line is the actual trip time. Their intersection is the solution of the rational equation.",
      challenges: [
        "With the defaults (v = 6, D = 9, trip 4 h), find the current. Does it match Everyday Life?",
        "What happens to T(c) as c gets close to v? Explain using the equation.",
        "Change the trip time to 2.5 h. Why is there no intersection now? What does that mean in real life?",
        "Find the current if a 5 km/h paddler takes 5 hours for 10 km each way.",
      ],
      expressions: [
        { id: "v", latex: "v=6", slider: { min: 2, max: 12, step: 0.5 } },
        { id: "D", latex: "D=9", slider: { min: 2, max: 20, step: 1 } },
        { id: "T", latex: "T=4", slider: { min: 1, max: 12, step: 0.5 } },
        { id: "curve", latex: "y=\\frac{D}{v-x}+\\frac{D}{v+x}\\left\\{0\\le x<v\\right\\}", color: "blue" },
        { id: "trip", latex: "y=T\\left\\{x\\ge0\\right\\}", color: "orange", lineStyle: "DASHED" },
        { id: "asym", latex: "x=v", color: "red", lineStyle: "DOTTED" },
      ],
      bounds: { left: -0.5, right: 8, bottom: -1, top: 14 },
    },
  },
]
