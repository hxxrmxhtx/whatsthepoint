import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mth1wUnit1Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-rational-numbers-order-of-operations",
    title: "Rational Numbers & Order of Operations",
    teaser: "Why does the same calculator problem give two different answers on two different phones?",
    level: "core",
    tags: ["integers", "fractions", "decimals", "BEDMAS", "order of operations", "negative numbers"],
    covers: [0],
    whyLearn: [
      {
        q: "Why did 6 ÷ 2(1 + 2) start a million-comment fight online?",
        a: "Some phones read it as 6 ÷ 2 × 3 = 9, others as 6 ÷ (2 × 3) = 1. Order-of-operations rules are a shared language. Without them, spreadsheets, code and calculators disagree.",
      },
      {
        q: "How does your bank decide whether a −$45 overdraft fee plus a $60 deposit leaves you in the red?",
        a: "Every account balance is a running sum of positive and negative rational numbers: −12.50 + 60 − 45 = +2.50. Get one sign wrong and the bank's number won't match yours.",
      },
      {
        q: "Why do recipes break when you triple them in your head?",
        a: "⟦\\tfrac{3}{4}⟧ cup × 3 is ⟦\\tfrac{9}{4} = 2\\tfrac{1}{4}⟧ cups, not 3¾. Multiplying fractions correctly is the difference between cookies and a brick.",
      },
      {
        q: "How do weather apps report −7 °C “feels like” −15 °C?",
        a: "Wind-chill formulas combine negative temperatures, decimals and exponents in a strict order. Integers below zero have to be handled exactly right or the warning comes out wrong.",
      },
    ],
    coreMath: {
      summary:
        "A **rational number** is any number you can write as a fraction ⟦\\tfrac{a}{b}⟧ with integers ⟦a, b⟧ and ⟦b \\neq 0⟧. That includes integers, terminating decimals and repeating decimals. When an expression mixes operations, everyone must evaluate in the same order: **B**rackets, **E**xponents, **D**ivision and **M**ultiplication left to right, then **A**ddition and **S**ubtraction left to right.",
      formulas: [
        { label: "BEDMAS priority", latex: tex`\text{Brackets} \to \text{Exponents} \to \overset{\text{left}\to\text{right}}{\div,\ \times} \to \overset{\text{left}\to\text{right}}{+,\ -}` },
        { label: "Integer sign rules", latex: tex`(-a)(-b) = +ab \qquad (-a)(+b) = -ab \qquad a - (-b) = a + b` },
        { label: "Fraction operations", latex: tex`\frac{a}{b}\pm\frac{c}{d}=\frac{ad\pm bc}{bd} \qquad \frac{a}{b}\times\frac{c}{d}=\frac{ac}{bd} \qquad \frac{a}{b}\div\frac{c}{d}=\frac{a}{b}\times\frac{d}{c}` },
      ],
      keyIdeas: [
        "Division and multiplication have **equal** priority: work left to right. The same goes for addition and subtraction.",
        "Subtracting a negative is adding: ⟦8 - (-3) = 11⟧.",
        "A fraction bar acts as brackets: ⟦\\frac{4+8}{3} = 4⟧, not ⟦4 + \\tfrac{8}{3}⟧.",
        "Every terminating or repeating decimal is rational: ⟦0.\\overline{3} = \\tfrac{1}{3}⟧.",
      ],
    },
    civilian: {
      title: "Splitting a group dinner bill",
      scenario:
        "Five friends split a $118.40 bill. Two people had $14.50 appetizers that the rest didn't touch, and the group adds a 15% tip on the pre-tax $104.78 subtotal. Each person pays ⟦\\tfrac{118.40 + 0.15(104.78)}{5}⟧ before the appetizer people add their extras. If you type 118.40 + 0.15 × 104.78 ÷ 5 into a phone without brackets, it divides only the tip by 5 and shows $121.54, which is nowhere near the correct share of $26.82.",
      figures: [
        { label: "Bill", value: "$118.40" },
        { label: "Tip (15% of subtotal)", value: "$15.72" },
        { label: "Fair base share", value: "$26.82 each" },
        { label: "Wrong (no brackets)", value: "$121.54 each?!" },
      ],
      takeaway: "Brackets tell the calculator what “split evenly” means. Order of operations is how you get your money right.",
    },
    careers: [
      { title: "Accountant", sector: "Finance", description: "Builds spreadsheet formulas where a misplaced bracket can misstate a company's profit by millions. Auditors check formula order line by line." },
      { title: "Software Developer", sector: "Tech", description: "Programming languages enforce operator precedence exactly like BEDMAS. Writing `total = price + price * tax` vs `(price + price) * tax` is a real bug that ships to customers." },
      { title: "Pharmacist", sector: "Health", description: "Converts doses like ⟦\\tfrac{3}{4}⟧ of a 250 mg tablet twice daily into milligrams per day. Fraction arithmetic is double-checked because errors are dangerous." },
      { title: "Meteorologist", sector: "Science", description: "Works with negative temperatures and decimal pressure changes, combining them in wind-chill and humidex formulas that must be evaluated in the right order." },
    ],
    mathInAction: {
      problem:
        "A ski resort's snow-making log records the overnight temperature changes in °C as: start at −4, then a change of −2.5 per hour for 3 hours, then the temperature is multiplied by ⟦\\tfrac{1}{2}⟧ in the morning sun (it halves its distance from zero). Evaluate ⟦\\tfrac{1}{2}\\left[-4 + 3(-2.5)\\right] - (-1.25)⟧, which also includes a +1.25 °C sensor correction. What temperature should the log show?",
      steps: [
        { text: "Start inside the brackets with the multiplication: ⟦3(-2.5)⟧.", latex: tex`3(-2.5) = -7.5` },
        { text: "Finish the bracket: add the start temperature.", latex: tex`-4 + (-7.5) = -11.5` },
        { text: "Multiply by one half.", latex: tex`\tfrac{1}{2}(-11.5) = -5.75` },
        { text: "Subtracting a negative means adding.", latex: tex`-5.75 - (-1.25) = -5.75 + 1.25 = -4.5` },
      ],
      answer: "The log should show **−4.5 °C**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "PhET",
      title: "Number Line: Operations",
      url: "https://phet.colorado.edu/en/simulations/number-line-operations",
      embedUrl: "https://phet.colorado.edu/sims/html/number-line-operations/latest/number-line-operations_all.html",
      mission: "Use the Net Worth screen to model a bank account: add and remove assets and debts and predict the balance before PhET shows it.",
      challenges: [
        "Start at $0. Add a $300 asset and a −$500 debt. Predict the net worth, then check.",
        "Remove the −$500 debt. Explain why removing a negative makes the total go up: a − (−b) = a + b.",
        "Build a situation whose net worth is exactly −$150 using at least three items.",
        "On the Operations screen, show why −3 − 4 and −3 + (−4) land on the same point.",
      ],
      timeEstimate: "10–15 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-exponent-laws",
    title: "Exponents & Exponent Laws",
    teaser: "If you fold a piece of paper 42 times, why would it reach the Moon?",
    level: "core",
    tags: ["exponents", "powers", "exponent laws", "negative exponents", "zero exponent"],
    covers: [1],
    whyLearn: [
      {
        q: "Why would folding paper 42 times reach the Moon?",
        a: "Each fold doubles the thickness: 0.1 mm × 2⁴² ≈ 440 000 km, farther than the Moon (384 400 km). Exponents describe repeated doubling, and they grow shockingly fast.",
      },
      {
        q: "Why is 1 TB of storage 2⁴⁰ bytes, not 1 000 000 000 000?",
        a: "Computers count in powers of 2. 2¹⁰ = 1024 ≈ 1 thousand, so 2⁴⁰ = (2¹⁰)⁴ ≈ 1 trillion. That's the power-of-a-power law hiding inside your phone settings.",
      },
      {
        q: "What does a negative exponent mean in a lab report: 10⁻⁶ m?",
        a: "Negative exponents mean “divide”: 10⁻⁶ = 1/1 000 000, a micrometre, about the width of a bacterium. Doctors, chemists and engineers use them daily for tiny quantities.",
      },
    ],
    coreMath: {
      summary:
        "A power ⟦b^n⟧ means multiply the base ⟦b⟧ by itself ⟦n⟧ times. The exponent laws are shortcuts that follow from counting factors. A **negative exponent** flips the power to the denominator, and any non-zero base to the exponent 0 equals 1.",
      formulas: [
        { label: "Product law", latex: tex`b^m \cdot b^n = b^{m+n}` },
        { label: "Quotient law", latex: tex`\frac{b^m}{b^n} = b^{m-n}, \quad b \neq 0` },
        { label: "Power of a power", latex: tex`\left(b^m\right)^n = b^{mn}` },
        { label: "Zero and negative exponents", latex: tex`b^0 = 1 \qquad b^{-n} = \frac{1}{b^n} \quad (b \neq 0)` },
        { label: "Power of a product / quotient", latex: tex`(ab)^n = a^n b^n \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}` },
      ],
      keyIdeas: [
        "Exponent laws only combine powers with the **same base**: ⟦2^3 \\cdot 3^2⟧ can't be simplified to one power.",
        "⟦-3^2 = -9⟧ but ⟦(-3)^2 = 9⟧. The exponent applies only to what it touches.",
        "⟦b^0 = 1⟧ comes from the quotient law: ⟦\\tfrac{b^4}{b^4} = b^{0} = 1⟧.",
        "Each step down in exponent divides by the base: ⟦2^2=4,\\ 2^1=2,\\ 2^0=1,\\ 2^{-1}=\\tfrac12⟧.",
      ],
    },
    civilian: {
      title: "How fast does a group chat rumour spread?",
      scenario:
        "You tell 3 friends a secret at 8:00 p.m. Every 10 minutes, each person who just heard it tells 3 new people. After ⟦n⟧ rounds, ⟦3^n⟧ new people hear it. By 9:00 p.m. that's six rounds: ⟦3^6 = 729⟧ new people in that round alone, and ⟦3 + 3^2 + \\dots + 3^6 = 1092⟧ people total. By 10:00 p.m. (12 rounds) the round alone would reach ⟦3^{12} = 531\\,441⟧, more than everyone at a typical Ontario school board.",
      figures: [
        { label: "Round 1", value: "3 people" },
        { label: "Round 6 (9 p.m.)", value: "729 people" },
        { label: "Round 12 (10 p.m.)", value: "531 441 people" },
      ],
      takeaway: "Anything that multiplies by the same factor each step (rumours, viruses, followers) is an exponent problem.",
    },
    careers: [
      { title: "Epidemiologist", sector: "Public Health", description: "Models outbreaks as ⟦R_0^n⟧ (cases multiply by the reproduction number each generation) to decide when public-health measures are needed." },
      { title: "Computer Engineer", sector: "Tech", description: "Sizes memory and network capacity in powers of two, and simplifies expressions like ⟦2^{32} \\cdot 2^{8} = 2^{40}⟧ when designing hardware." },
      { title: "Nanotechnologist", sector: "Materials Science", description: "Works at scales of ⟦10^{-9}⟧ m. Negative-exponent arithmetic is how they convert between nanometres, micrometres and metres." },
    ],
    mathInAction: {
      problem:
        "A bacteria culture in a Guelph food-safety lab doubles every 20 minutes. A sample starts with ⟦2^{5}⟧ cells. (a) Write the number of cells after 4 hours as a single power of 2. (b) A disinfectant then reduces the population by a factor of ⟦2^{10}⟧. Simplify. (c) Express the final count as a whole number.",
      parts: ["Single power after 4 hours", "After disinfectant", "As a whole number"],
      steps: [
        { text: "4 hours = 240 minutes = 12 doubling periods, so multiply by ⟦2^{12}⟧.", latex: tex`2^{5}\cdot 2^{12} = 2^{5+12} = 2^{17}` },
        { text: "Reducing by a factor of ⟦2^{10}⟧ means dividing: use the quotient law.", latex: tex`\frac{2^{17}}{2^{10}} = 2^{17-10} = 2^{7}` },
        { text: "Evaluate the power.", latex: tex`2^7 = 128` },
      ],
      answer: "(a) ⟦2^{17}⟧ cells (131 072); (b) ⟦2^{7}⟧ cells; (c) **128 cells** remain.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Powers, Halving & Negative Exponents",
      mission: "Drag the base b and the exponent n. Watch what happens to bⁿ as n crosses zero and goes negative, and why it never reaches 0.",
      challenges: [
        "Set b = 2. Record bⁿ for n = 3, 2, 1, 0, −1, −2. What do you multiply by each time n goes down by 1?",
        "Try three different bases. Why does every curve pass through the same point (0, 1)?",
        "Set b = 0.5. Explain why the curve now falls as n increases: what is 0.5³ as a fraction?",
        "Use the graph to estimate 2⁻³ and confirm it equals 1/2³ = 0.125.",
      ],
      expressions: [
        { id: "b", latex: "b=2", slider: { min: 0.25, max: 4, step: 0.25 } },
        { id: "n", latex: "n=3", slider: { min: -4, max: 5, step: 1 } },
        { id: "f", latex: "f(x)=b^{x}", color: "blue" },
        { id: "p", latex: "(n,f(n))", color: "red", label: "b^n", showLabel: true },
        { id: "asym", latex: "y=0", color: "black", lineStyle: "DASHED" },
      ],
      bounds: { left: -5, right: 6, bottom: -2, top: 20 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-percent-ratio-rate",
    title: "Percentages, Ratios & Unit Rates",
    teaser: "Is the 1.89 L jug of juice for $3.49 actually cheaper than four 473 mL bottles for $2.99?",
    level: "core",
    tags: ["percent", "ratio", "rate", "unit rate", "proportion", "proportional reasoning", "unit price"],
    covers: [2],
    whyLearn: [
      {
        q: "Is the “BIG VALUE” size at the grocery store really a better deal?",
        a: "Not always. Unit price (dollars ÷ millilitres) decides it, and stores sometimes price the large size higher per mL, hoping you won't divide.",
      },
      {
        q: "How do mapping apps estimate “arriving at 4:52”?",
        a: "They use rates: distance ÷ current speed for each road segment, scaled to traffic. If 12 km takes 15 min, the next 20 km at the same rate takes 25 min.",
      },
      {
        q: "Why does a 50% drop followed by a 50% rise NOT get you back to even?",
        a: "Percent is always of the current amount: $100 → $50 → $75. Investors and shoppers who forget this get burned.",
      },
      {
        q: "How do nurses mix medicine for a child's dose?",
        a: "Using ratios: a 5 mg : 1 mL concentration means a 12 mg dose needs 2.4 mL. Proportional reasoning keeps patients safe.",
      },
    ],
    coreMath: {
      summary:
        "A **ratio** compares quantities of the same kind (3 : 2); a **rate** compares different units ($ per L, km per h). A **unit rate** has a denominator of 1, which makes comparison instant. A **percent** is a ratio out of 100. **Proportions** set two equal ratios side by side, so you can solve for an unknown by cross-multiplying.",
      formulas: [
        { label: "Unit rate", latex: tex`\text{unit rate} = \frac{\text{quantity A}}{\text{quantity B}} \quad \text{e.g. } \frac{\$3.49}{1890\text{ mL}} = \$0.00185/\text{mL}` },
        { label: "Proportion (cross-multiply)", latex: tex`\frac{a}{b} = \frac{c}{d} \;\Longrightarrow\; ad = bc` },
        { label: "Percent of a number", latex: tex`p\% \text{ of } N = \frac{p}{100}\times N` },
        { label: "Percent change", latex: tex`\%\,\text{change} = \frac{\text{new} - \text{old}}{\text{old}} \times 100\%` },
      ],
      keyIdeas: [
        "Compare deals by converting to the **same unit** first (mL vs L, g vs kg).",
        "Percent change always uses the **original** amount as the denominator.",
        "Two successive changes multiply: +20% then −20% is ⟦1.2 \\times 0.8 = 0.96⟧, a net 4% loss.",
        "Ratios can be scaled up or down like equivalent fractions: 2 : 3 = 10 : 15.",
      ],
    },
    civilian: {
      title: "The juice aisle showdown",
      scenario:
        "Option A: one 1.89 L jug for $3.49. Option B: a pack of four 473 mL bottles for $2.99. Converting to unit prices: A = 349¢ ÷ 1890 mL ≈ 0.185¢/mL. B = 299¢ ÷ 1892 mL ≈ 0.158¢/mL. The pack of small bottles is about **15% cheaper per mL**, even though the jug *looks* like the bulk deal.",
      figures: [
        { label: "Jug unit price", value: "0.185¢/mL" },
        { label: "4-pack unit price", value: "0.158¢/mL" },
        { label: "Savings on 4-pack", value: "≈ 15%" },
      ],
      takeaway: "Divide before you decide. The unit rate tells you the truth about a deal.",
    },
    careers: [
      { title: "Registered Nurse", sector: "Health", description: "Calculates IV drip rates (mL/h) and dose volumes from concentration ratios every shift. Proportions are checked twice before any medication is given." },
      { title: "Retail Buyer", sector: "Business", description: "Sets markups as percentages of cost and compares supplier quotes by unit cost to protect store margins." },
      { title: "Chef / Food Service Manager", sector: "Hospitality", description: "Scales recipes by ratio from 4 servings to 120 and tracks food cost as a percent of menu price (often a target of 28–32%)." },
      { title: "Civil Engineer", sector: "Engineering", description: "Mixes concrete by ratio (e.g., 1 : 2 : 3 cement : sand : gravel) and reads road grades as percent slope." },
    ],
    mathInAction: {
      problem:
        "A hockey team's fundraiser sells chocolate-bar boxes. The supplier charges $48 for a box of 40 bars. The team sells each bar for $2.50. (a) What is the cost per bar? (b) What is the percent markup on each bar? (c) To raise $1500 in profit, how many boxes must they sell?",
      parts: ["Cost per bar", "Percent markup", "Boxes needed for $1500 profit"],
      steps: [
        { text: "Unit cost: divide total cost by number of bars.", latex: tex`\frac{\$48}{40\text{ bars}} = \$1.20/\text{bar}` },
        { text: "Markup = selling price − cost = $1.30. Express it as a percent of cost.", latex: tex`\frac{2.50 - 1.20}{1.20}\times 100\% = \frac{1.30}{1.20}\times100\% \approx 108.3\%` },
        { text: "Profit per box = 40 bars × $1.30.", latex: tex`40 \times 1.30 = \$52 \text{ per box}` },
        { text: "Set up a proportion or divide: boxes = $1500 ÷ $52.", latex: tex`\frac{1500}{52} \approx 28.8` },
        { text: "You can't sell part of a box, and 28 boxes only makes $1456, so round **up**.", latex: tex`29 \times 52 = \$1508 \ge \$1500` },
      ],
      answer: "(a) **$1.20 per bar**; (b) markup **≈ 108%**; (c) they must sell **29 boxes**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "PhET",
      title: "Unit Rates",
      url: "https://phet.colorado.edu/en/simulations/unit-rates",
      embedUrl: "https://phet.colorado.edu/sims/html/unit-rates/latest/unit-rates_all.html",
      mission: "Go shopping on the Shopping and Shopping Lab screens. Predict each unit rate on the double number line before the sim reveals it.",
      challenges: [
        "Find the unit price of apples, then predict the cost of 7 apples without using the sim's cost display.",
        "In Shopping Lab, create an item with a unit rate of $0.75. Show it on the double number line.",
        "On the Racing Lab screen, set two cars with different rates and predict which wins a 200 km race.",
        "Explain in one sentence why unit rate is the fairest way to compare two package sizes.",
      ],
      timeEstimate: "12–15 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-scientific-notation-square-roots",
    title: "Scientific Notation, Estimation & Square Roots",
    teaser: "How many different 8-character passwords exist, and how would you even write that number down?",
    level: "core",
    tags: ["scientific notation", "estimation", "square roots", "perfect squares", "large numbers", "small numbers"],
    covers: [3],
    whyLearn: [
      {
        q: "How many 8-character passwords can be made from letters and digits?",
        a: "62⁸ ≈ 2.18 × 10¹⁴, about 218 trillion. Scientific notation lets security experts compare numbers like that at a glance.",
      },
      {
        q: "How do astronomers write that light from the Sun takes 4.99 × 10² seconds to reach Earth?",
        a: "Scientific notation keeps 3 significant figures and the size (10²) separate. That makes multiplying distances by speeds far less error-prone.",
      },
      {
        q: "How do builders check a deck corner is square without a giant protractor?",
        a: "They measure 3 ft, 4 ft and check the diagonal is √(3² + 4²) = √25 = 5 ft. Perfect squares and square roots make layout checks quick.",
      },
    ],
    coreMath: {
      summary:
        "**Scientific notation** writes any number as ⟦a \\times 10^n⟧ where ⟦1 \\le |a| < 10⟧ and ⟦n⟧ is an integer. Positive ⟦n⟧ means big, negative ⟦n⟧ means small. To multiply or divide, handle the decimals and the powers of ten separately. A **square root** undoes squaring: ⟦\\sqrt{x}⟧ is the non-negative number whose square is ⟦x⟧. Perfect squares (1, 4, 9, 16, …) have whole-number roots. Others can be **estimated** between neighbouring perfect squares.",
      formulas: [
        { label: "Scientific notation", latex: tex`N = a \times 10^{n}, \quad 1 \le |a| < 10,\ n \in \mathbb{Z}` },
        { label: "Multiplying", latex: tex`(a\times10^m)(b\times10^n) = (ab)\times10^{m+n}` },
        { label: "Square root", latex: tex`\sqrt{x}\ \text{is the value } r \ge 0 \text{ with } r^2 = x` },
        { label: "Estimating a root", latex: tex`\sqrt{40}: \ \sqrt{36}=6 < \sqrt{40} < \sqrt{49}=7 \ \Rightarrow\ \sqrt{40}\approx 6.3` },
      ],
      keyIdeas: [
        "Move the decimal left → exponent goes up; move right → exponent goes down.",
        "After multiplying, re-normalize: ⟦12 \\times 10^{5} = 1.2 \\times 10^{6}⟧.",
        "Estimation is a reasonableness check: ⟦3.9 \\times 10^{4} \\times 2.1 \\times 10^{3} \\approx 8 \\times 10^{7}⟧.",
        "⟦\\sqrt{a^2} = a⟧ for ⟦a \\ge 0⟧; ⟦\\sqrt{2} \\approx 1.414⟧ never terminates or repeats.",
      ],
    },
    civilian: {
      title: "Your phone's storage, in real numbers",
      scenario:
        "A 256 GB phone holds about 2.56 × 10¹¹ bytes. One photo is about 3.5 × 10⁶ bytes (3.5 MB). Photos that fit: ⟦\\tfrac{2.56\\times10^{11}}{3.5\\times10^{6}} \\approx 0.73 \\times 10^{5} = 7.3\\times10^{4}⟧, roughly **73 000 photos**. A 4K video minute is about 4 × 10⁸ bytes, so the same phone fits only about 640 minutes of 4K video.",
      figures: [
        { label: "Phone capacity", value: "2.56 × 10¹¹ B" },
        { label: "One photo", value: "3.5 × 10⁶ B" },
        { label: "Photos that fit", value: "≈ 73 000" },
      ],
      takeaway: "Dividing powers of ten turns “how many will fit?” into a 10-second estimate.",
    },
    careers: [
      { title: "Cybersecurity Analyst", sector: "Tech", description: "Estimates password search spaces like 9.5 × 10¹⁵ and compares them with attacker speeds of 10¹¹ guesses/s to set password policies." },
      { title: "Astronomer", sector: "Science", description: "Measures distances such as 9.46 × 10¹⁵ m (one light-year) and multiplies them in scientific notation to model galaxies." },
      { title: "Carpenter / Contractor", sector: "Skilled Trades", description: "Uses perfect squares and square roots for the 3-4-5 rule and to size square rooms from area (a 225 ft² room is 15 ft × 15 ft)." },
    ],
    mathInAction: {
      problem:
        "Canada's population is about 4.1 × 10⁷ people. Each person produces about 2.7 × 10⁻³ tonnes of household garbage per day. (a) Estimate Canada's daily household garbage in tonnes, in scientific notation. (b) A square landfill cell is filled 4 m deep, and 1 tonne of garbage takes about 1.25 m³. Estimate the side length of a square cell that holds one day of Canada's garbage, to the nearest metre.",
      parts: ["Daily garbage (tonnes)", "Side length of a square landfill cell"],
      steps: [
        { text: "Multiply the decimals and add the exponents.", latex: tex`(4.1\times10^{7})(2.7\times10^{-3}) = 11.07\times10^{4}` },
        { text: "Re-normalize so the first factor is between 1 and 10.", latex: tex`11.07\times10^{4} = 1.107\times10^{5}\ \text{tonnes}` },
        { text: "Convert tonnes to volume.", latex: tex`1.107\times10^{5}\times1.25 \approx 1.38\times10^{5}\ \text{m}^3` },
        { text: "Divide by depth to get the area of the square base.", latex: tex`A = \frac{1.38\times10^{5}}{4} \approx 3.46\times10^{4}\ \text{m}^2` },
        { text: "Side = √area. Estimate: 180² = 32 400 and 190² = 36 100, so the side is between them.", latex: tex`s=\sqrt{34\,600}\approx 186\ \text{m}` },
      ],
      answer: "(a) About **1.1 × 10⁵ tonnes per day**; (b) a cell about **186 m × 186 m**, 4 m deep, nearly two football fields long on each side, filled every single day.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "probability-lab",
      title: "Password Cracker: Numbers Too Big to Write",
      mission: "Build passwords and read the number of possibilities in scientific notation. Then estimate how long a hacker needs before you check.",
      challenges: [
        "With only a–z and length 6, write the total in scientific notation. Check it equals 26⁶.",
        "Before moving the slider, estimate: how many times bigger is length 9 than length 8 (letters + digits)?",
        "Find the shortest password that takes a GPU rig more than 1 000 years. Record it as a × 10ⁿ guesses.",
        "Explain why adding 1 character beats adding symbols. Compare the exponents.",
      ],
      config: { startTab: "password" },
    },
  },
]
