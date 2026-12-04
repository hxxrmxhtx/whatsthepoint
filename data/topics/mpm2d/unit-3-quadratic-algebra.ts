import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mpm2dUnit3Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-expanding-special-products",
    title: "Expanding Binomials & Special Products",
    teaser: "How can you work out 49 × 51 in your head in two seconds?",
    level: "core",
    tags: ["expanding", "binomials", "FOIL", "distributive property", "difference of squares", "perfect square", "area model", "mental math"],
    covers: [0],
    whyLearn: [
      {
        q: "How do mental-math champions do 49 × 51 instantly?",
        a: "They see ⟦(50 - 1)(50 + 1) = 50^2 - 1^2 = 2499⟧. The difference of squares turns a hard product into one square and a subtraction. The same trick gives ⟦47 \\times 53 = 2500 - 9 = 2491⟧.",
      },
      {
        q: "Is ⟦(a + b)^2⟧ the same as ⟦a^2 + b^2⟧?",
        a: "No, and it's one of the most common algebra mistakes. Try a = 3, b = 4: ⟦(3 + 4)^2 = 49⟧, but ⟦3^2 + 4^2 = 25⟧. The missing 24 is the ⟦2ab⟧ middle term: two rectangles in the area model.",
      },
      {
        q: "How much bigger does a photo get with a 1.5-inch frame?",
        a: "An 8″ × 10″ photo with a frame of width x has total area ⟦(8 + 2x)(10 + 2x) = 4x^2 + 36x + 80⟧. With x = 1.5, the frame alone covers ⟦4(1.5)^2 + 36(1.5) = 63⟧ in² of wood.",
      },
    ],
    coreMath: {
      summary:
        "To **expand**, multiply every term in the first bracket by every term in the second (the distributive property), then collect like terms. An **area model** shows why: a rectangle of size ⟦(x + p)⟧ by ⟦(x + q)⟧ splits into four pieces: ⟦x^2⟧, ⟦px⟧, ⟦qx⟧ and ⟦pq⟧. Three **special products** come up so often they're worth recognizing on sight: the square of a sum, the square of a difference, and the product of a sum and difference (**difference of squares**), where the middle terms cancel.",
      formulas: [
        { label: "Binomial × binomial", latex: tex`(x + p)(x + q) = x^2 + (p + q)x + pq` },
        { label: "Perfect squares", latex: tex`(a + b)^2 = a^2 + 2ab + b^2 \qquad (a - b)^2 = a^2 - 2ab + b^2` },
        { label: "Difference of squares", latex: tex`(a + b)(a - b) = a^2 - b^2` },
        { label: "Binomial × trinomial", latex: tex`(x + 2)(x^2 - 3x + 4) = x^3 - x^2 - 2x + 8` },
      ],
      keyIdeas: [
        "Count the products: 2 terms × 2 terms gives 4 products before you collect like terms.",
        "In a perfect square the middle term is always doubled: ⟦(x + 5)^2 = x^2 + 10x + 25⟧.",
        "Check any expansion by substituting a number, like x = 2, into both sides.",
        "Watch negatives: ⟦(x - 3)^2⟧ ends in +9, not −9.",
      ],
    },
    civilian: {
      title: "Framing a photo",
      scenario:
        "You're framing an 8″ × 10″ photo with a border of width x on every side. The outside measures ⟦(8 + 2x)⟧ by ⟦(10 + 2x)⟧, so the total area is ⟦(8 + 2x)(10 + 2x) = 80 + 16x + 20x + 4x^2 = 4x^2 + 36x + 80⟧. Subtracting the 80 in² photo leaves the frame's area: ⟦4x^2 + 36x⟧. For a 1.5″ frame that's 63 in². Check: ⟦11 \\times 13 = 143⟧ and ⟦143 - 80 = 63⟧. ✓",
      figures: [
        { label: "Photo", value: "8″ × 10″" },
        { label: "Frame area", value: "4x² + 36x" },
        { label: "At x = 1.5″", value: "63 in²" },
      ],
      takeaway: "One expansion gives a formula for every frame width, instead of recalculating each time.",
    },
    careers: [
      { title: "Architect", sector: "Design", description: "Expands expressions like (x + 2)(x + 3) to get floor areas as formulas, so a room's size can be adjusted without redoing every calculation." },
      { title: "Software Developer", sector: "Tech", description: "Simplifies expanded formulas in code so programs run faster; computing a² − b² is cheaper than multiplying (a + b)(a − b) millions of times." },
      { title: "Actuary", sector: "Insurance", description: "Expands and simplifies polynomial models of risk and growth before plugging in numbers for thousands of policies." },
    ],
    mathInAction: {
      problem:
        "A square patio has side length x metres. A redesign makes it 3 m longer in one direction and 3 m shorter in the other.\n(a) Write and expand an expression for the new area.\n(b) How does the new area compare with the original?\n(c) Check your answer when x = 8.\n(d) Use the same idea to calculate 47 × 53 without a calculator.",
      parts: ["Expand the new area", "Compare with the original", "Check with x = 8", "Mental math 47 × 53"],
      steps: [
        { text: "The new dimensions are ⟦x + 3⟧ and ⟦x - 3⟧. Multiply every term by every term.", latex: tex`(x + 3)(x - 3) = x^2 - 3x + 3x - 9` },
        { text: "The middle terms cancel: this is a difference of squares.", latex: tex`(x + 3)(x - 3) = x^2 - 9` },
        { text: "The original area was ⟦x^2⟧, so the new patio is always 9 m² smaller, no matter what x is." },
        { text: "Check with x = 8.", latex: tex`(11)(5) = 55 \qquad 8^2 - 9 = 64 - 9 = 55 \ \checkmark` },
        { text: "47 and 53 are 3 below and 3 above 50.", latex: tex`47 \times 53 = (50 - 3)(50 + 3) = 2500 - 9 = 2491` },
      ],
      answer: "(a) **x² − 9**. (b) It's always **9 m² smaller**. (c) 11 × 5 = 55 and 64 − 9 = 55 ✓. (d) **2491**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "factor-lab",
      title: "Factor Lab: Area-Model Expander",
      mission: "Build a room of size (x + p) by (x + q). Watch the four area pieces become the four terms of the expansion, then check it with a real number.",
      challenges: [
        "Set p = 3 and q = 5. Predict the expansion before looking. Which two pieces combine into the middle term?",
        "Make p and q opposites (like 4 and −4). What happens to the middle term, and why?",
        "Set p = q. What special product do you get? Write the general rule.",
        "Find p and q so the expansion is x² + 2x − 15.",
      ],
      config: { startTab: "expand" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-factoring-quadratics",
    title: "Factoring Quadratic Expressions",
    teaser: "If you know a rectangle's area formula, can you work backwards to find its length and width?",
    level: "core",
    tags: ["factoring", "trinomials", "common factor", "difference of squares", "perfect square trinomial", "decomposition", "grouping"],
    covers: [1],
    whyLearn: [
      {
        q: "Why learn to undo expanding?",
        a: "Factoring turns ⟦x^2 + 7x + 12⟧ into ⟦(x + 3)(x + 4)⟧. Products are easier to work with: you can read off dimensions, find where a graph hits zero, and simplify fractions. Factoring is the key that unlocks solving quadratic equations.",
      },
      {
        q: "What's the trick to factoring ⟦x^2 + bx + c⟧?",
        a: "Find two numbers that multiply to c and add to b. For ⟦x^2 - x - 20⟧: −5 × 4 = −20 and −5 + 4 = −1, so it's ⟦(x - 5)(x + 4)⟧. It's a two-dial lock: product and sum.",
      },
      {
        q: "How do engineers simplify messy formulas?",
        a: "They factor out what's common. ⟦3x^2 - 12x - 63⟧ looks complicated, but ⟦3(x - 7)(x + 3)⟧ shows instantly that it's zero at x = 7 and x = −3.",
      },
    ],
    coreMath: {
      summary:
        "**Factoring** rewrites an expression as a product. Always start by taking out the **greatest common factor**. Then look at what's left: for a **simple trinomial** ⟦x^2 + bx + c⟧, find two numbers with product c and sum b. For a **complex trinomial** ⟦ax^2 + bx + c⟧, find two numbers with product ⟦ac⟧ and sum b, split the middle term, and factor by **grouping** (decomposition). Watch for special patterns: **difference of squares** and **perfect square trinomials**. Check by expanding.",
      formulas: [
        { label: "Simple trinomial", latex: tex`x^2 + bx + c = (x + m)(x + n) \quad \text{where } mn = c,\ m + n = b` },
        { label: "Complex trinomial (decomposition)", latex: tex`6x^2 + 11x - 10 = 6x^2 + 15x - 4x - 10 = (2x + 5)(3x - 2)` },
        { label: "Difference of squares", latex: tex`a^2 - b^2 = (a + b)(a - b)` },
        { label: "Perfect square trinomial", latex: tex`a^2 \pm 2ab + b^2 = (a \pm b)^2` },
      ],
      keyIdeas: [
        "Common factor first, always. ⟦2x^2 + 10x + 12 = 2(x + 2)(x + 3)⟧.",
        "Signs: if c is positive, both numbers have the same sign as b; if c is negative, the signs differ.",
        "⟦x^2 + 9⟧ does not factor over the real numbers. Only a difference of squares does.",
        "“Factor fully” means keep going until no bracket can be factored further.",
      ],
    },
    civilian: {
      title: "Designing a garden bed",
      scenario:
        "A landscaping app tells you a rectangular garden bed can have an area of ⟦x^2 + 7x + 12⟧ m², where x depends on how much space you give it. Factoring: 3 × 4 = 12 and 3 + 4 = 7, so the area is ⟦(x + 3)(x + 4)⟧: the bed is 3 m longer than x on one side and 4 m on the other. If x = 5 m, the bed is 8 m by 9 m = 72 m². Check: ⟦25 + 35 + 12 = 72⟧. ✓",
      figures: [
        { label: "Area", value: "x² + 7x + 12" },
        { label: "Factored", value: "(x + 3)(x + 4)" },
        { label: "When x = 5", value: "8 m × 9 m" },
      ],
      takeaway: "The factored form tells you the dimensions; the expanded form only tells you the area.",
    },
    careers: [
      { title: "Cryptographer", sector: "Cybersecurity", description: "Works with the fact that multiplying is easy but factoring is hard; modern encryption depends on how difficult it is to factor huge numbers." },
      { title: "Mechanical Engineer", sector: "Engineering", description: "Factors polynomial equations in stress and vibration models to find the critical values where a part could fail." },
      { title: "Video Game Programmer", sector: "Tech", description: "Factors collision equations to find exactly when two moving objects touch, instead of checking every frame." },
    ],
    mathInAction: {
      problem:
        "(a) Factor fully: ⟦3x^2 - 12x - 63⟧.\n(b) The area of a rectangular poster is ⟦6x^2 + 11x - 10⟧ cm². Factor to find expressions for its dimensions, then find the dimensions when x = 4.\n(c) Factor ⟦49x^2 - 25⟧ and ⟦4x^2 - 12x + 9⟧.",
      parts: ["Factor fully", "Poster dimensions", "Special patterns"],
      steps: [
        { text: "(a) Take out the common factor 3 first.", latex: tex`3x^2 - 12x - 63 = 3(x^2 - 4x - 21)` },
        { text: "Find two numbers with product −21 and sum −4: −7 and 3.", latex: tex`= 3(x - 7)(x + 3)` },
        { text: "(b) ⟦a = 6, c = -10⟧, so ⟦ac = -60⟧. Two numbers with product −60 and sum 11: 15 and −4. Split the middle term.", latex: tex`6x^2 + 15x - 4x - 10` },
        { text: "Group and factor each pair.", latex: tex`3x(2x + 5) - 2(2x + 5) = (2x + 5)(3x - 2)` },
        { text: "Substitute x = 4.", latex: tex`2(4) + 5 = 13 \text{ cm},\quad 3(4) - 2 = 10 \text{ cm},\quad 13 \times 10 = 130 = 6(16) + 44 - 10 \ \checkmark` },
        { text: "(c) Both are special patterns.", latex: tex`49x^2 - 25 = (7x - 5)(7x + 5) \qquad 4x^2 - 12x + 9 = (2x - 3)^2` },
      ],
      answer: "(a) **3(x − 7)(x + 3)**. (b) **(2x + 5)(3x − 2)**; when x = 4 the poster is **13 cm by 10 cm**. (c) **(7x − 5)(7x + 5)** and **(2x − 3)²**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "factor-lab",
      title: "Factor Lab: Factor-Pair Lockpick",
      mission: "Each vault is locked by a trinomial. Enter the two numbers that match both the product dial and the sum dial to crack it.",
      challenges: [
        "Crack 3 vaults in a row on Level 1.",
        "On Level 2, explain how you decide the signs before searching for the numbers.",
        "On Level 3 (a ≠ 1), crack a vault, then write out the full factored form using grouping.",
        "Invent a trinomial that can't be cracked (no integer pair works). How did you know?",
      ],
      config: { startTab: "lockpick" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-rational-expressions-intro",
    title: "Introduction to Rational Expressions",
    teaser: "Why can't you cancel the x's in (x + 2) ÷ x, and why do apps crash when they divide by zero?",
    level: "core",
    tags: ["rational expressions", "simplifying", "restrictions", "division by zero", "factoring", "average cost", "holes"],
    covers: [2],
    whyLearn: [
      {
        q: "Why does the cost per person of a trip go down as more people join?",
        a: "A $600 bus split among n students plus a $25 ticket each costs ⟦\\frac{600 + 25n}{n}⟧ per student: $45 for 30 students, $40 for 40, $31 for 100. That fraction with a variable in it is a rational expression.",
      },
      {
        q: "Why can't you cancel the x in ⟦\\frac{x + 2}{x}⟧?",
        a: "You can only cancel common factors, not terms. Try x = 4: ⟦\\frac{4 + 2}{4} = 1.5⟧, but “cancelling” the x's would give 2. One counterexample proves the cancel is illegal: the x on top is added to 2, not multiplied.",
      },
      {
        q: "Why do calculators and apps crash on division by zero?",
        a: "Division by zero has no answer. That's why every rational expression comes with restrictions, the values that would make the denominator zero. Programmers check for them so the app doesn't crash.",
      },
    ],
    coreMath: {
      summary:
        "A **rational expression** is a fraction whose numerator and denominator are polynomials, like ⟦\\frac{x^2 - 9}{x^2 + 5x + 6}⟧. Its **restrictions** are the values of the variable that make the denominator zero; they must be stated, because the expression is undefined there. To **simplify**: factor the numerator and denominator fully, state the restrictions using the original denominator, then divide out (cancel) common **factors**. A cancelled factor still leaves a restriction, and on a graph it shows up as a **hole**.",
      formulas: [
        { label: "Simplifying by factoring", latex: tex`\frac{x^2 - 9}{x^2 + 5x + 6} = \frac{(x - 3)(x + 3)}{(x + 2)(x + 3)} = \frac{x - 3}{x + 2}, \quad x \neq -2, -3` },
        { label: "Restrictions", latex: tex`\frac{P(x)}{Q(x)} \text{ is undefined when } Q(x) = 0` },
        { label: "Average cost", latex: tex`\text{cost per item} = \frac{\text{fixed cost} + (\text{cost per item})n}{n}` },
      ],
      keyIdeas: [
        "Find restrictions from the original denominator, before cancelling anything.",
        "Cancel factors (things multiplied), never terms (things added).",
        "⟦\\frac{x - 3}{3 - x} = -1⟧ because ⟦3 - x = -(x - 3)⟧.",
        "Test your simplification by substituting a value that isn't a restriction into both versions.",
      ],
    },
    civilian: {
      title: "Splitting the cost of a class trip",
      scenario:
        "A class trip to Canada's Wonderland costs $600 for the bus plus a $25 group ticket per student. The cost per student is ⟦C(n) = \\frac{600 + 25n}{n}⟧, with the restriction ⟦n \\neq 0⟧. For 30 students: ⟦\\frac{600 + 750}{30} = \\$45⟧. For 40 students: $40. For 100 students: $31. As n grows, the bus cost gets spread so thinly that C gets closer and closer to $25 but never reaches it.",
      figures: [
        { label: "30 students", value: "$45 each" },
        { label: "40 students", value: "$40 each" },
        { label: "100 students", value: "$31 each" },
      ],
      takeaway: "Rational expressions model “per person” and “per item” costs, and they explain why bigger groups get cheaper.",
    },
    careers: [
      { title: "Business Analyst", sector: "Business", description: "Models average cost per unit as (fixed + variable) ÷ quantity to find how many units must be made before prices can drop." },
      { title: "Electrical Engineer", sector: "Engineering", description: "Simplifies rational expressions for combined resistance and circuit gain, where a zero denominator signals a short circuit or resonance." },
      { title: "Software Developer", sector: "Tech", description: "Guards against division by zero in every formula a program evaluates, the coding version of stating restrictions." },
    ],
    mathInAction: {
      problem:
        "Simplify ⟦\\frac{x^2 - 9}{x^2 + 5x + 6}⟧.\n(a) Factor the numerator and denominator.\n(b) State the restrictions.\n(c) Simplify.\n(d) Check your answer by substituting x = 4 into the original and simplified expressions.\n(e) Explain why x = −3 is still a restriction even though (x + 3) cancelled.",
      parts: ["Factor", "Restrictions", "Simplify", "Check with x = 4", "Why −3 stays restricted"],
      steps: [
        { text: "Factor: the numerator is a difference of squares; the denominator is a simple trinomial (2 × 3 = 6, 2 + 3 = 5).", latex: tex`\frac{(x - 3)(x + 3)}{(x + 2)(x + 3)}` },
        { text: "The denominator is zero when ⟦x + 2 = 0⟧ or ⟦x + 3 = 0⟧.", latex: tex`x \neq -2,\ x \neq -3` },
        { text: "Cancel the common factor ⟦(x + 3)⟧.", latex: tex`\frac{x - 3}{x + 2}` },
        { text: "Check with x = 4.", latex: tex`\frac{16 - 9}{16 + 20 + 6} = \frac{7}{42} = \frac{1}{6} \qquad \frac{4 - 3}{4 + 2} = \frac{1}{6} \ \checkmark` },
        { text: "At x = −3 the original expression is ⟦\\frac{0}{0}⟧, which is undefined. Simplifying doesn't change where the original expression exists, so −3 stays restricted (it becomes a hole in the graph)." },
      ],
      answer: "(a) **(x − 3)(x + 3) / ((x + 2)(x + 3))**. (b) **x ≠ −2, −3**. (c) **(x − 3)/(x + 2)**. (d) Both give **1/6**. (e) The original is 0/0 at x = −3, so it's still undefined there.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Find the Hole",
      mission: "The blue curve is (x² − a²)/(x − a). It looks exactly like the line y = x + a, except for one missing point. Slide a and track the hole.",
      challenges: [
        "With a = 3, where is the hole? Explain why the graph is undefined there even though it looks like a line.",
        "Simplify (x² − a²)/(x − a) by factoring. Why does the simplified version match the dashed line everywhere except one point?",
        "Change a. Write a rule for the coordinates of the hole in terms of a.",
        "Turn on the orange curve (x + 2)/x. Why can't it be simplified to a line?",
      ],
      expressions: [
        { id: "a", latex: "a=3", slider: { min: -5, max: 5, step: 1 } },
        { id: "f", latex: "y=\\frac{x^{2}-a^{2}}{x-a}", color: "blue" },
        { id: "line", latex: "y=x+a", color: "black", lineStyle: "DOTTED" },
        { id: "hole", latex: "\\left(a,2a\\right)", color: "blue", pointStyle: "OPEN", label: "hole", showLabel: true },
        { id: "g", latex: "y=\\frac{x+2}{x}", color: "orange", hidden: true },
      ],
      bounds: { left: -8, right: 8, bottom: -6, top: 12 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-solving-quadratics-factoring",
    title: "Solving Quadratic Equations by Factoring",
    teaser: "How wide can a pool deck be if you've only ordered enough concrete for 80 m²?",
    level: "core",
    tags: ["quadratic equations", "zero product property", "factoring", "roots", "solving", "area problems", "projectiles"],
    covers: [3],
    whyLearn: [
      {
        q: "When does a kicked ball hit the ground?",
        a: "If its height is ⟦h = -5t^2 + 15t⟧, set h = 0 and factor: ⟦-5t(t - 3) = 0⟧. So t = 0 (the kick) or t = 3 s (the landing). Factoring finds both moments at once.",
      },
      {
        q: "Why does factoring work for solving?",
        a: "The zero product property: if two numbers multiply to zero, at least one of them must be zero. So ⟦(x - 3)(x + 5) = 0⟧ means x = 3 or x = −5. It only works when one side is exactly zero.",
      },
      {
        q: "Why do word problems sometimes give one answer that you throw away?",
        a: "A quadratic usually has two solutions, but reality has rules. A deck can't be −10 m wide and a ball can't land before it's kicked. Always check each answer against the situation.",
      },
    ],
    coreMath: {
      summary:
        "To solve a quadratic equation by factoring: (1) rearrange so one side is **0**, (2) factor the other side completely, (3) apply the **zero product property**: set each factor equal to zero, (4) solve each simple equation, and (5) check the answers, rejecting any that don't make sense in context. The solutions are called **roots**; on a graph they are the **zeros** (x-intercepts) of the parabola.",
      formulas: [
        { label: "Zero product property", latex: tex`ab = 0 \;\Rightarrow\; a = 0 \text{ or } b = 0` },
        { label: "Solving in factored form", latex: tex`(x - r)(x - s) = 0 \;\Rightarrow\; x = r \text{ or } x = s` },
        { label: "Example", latex: tex`x^2 + 8x - 20 = 0 \Rightarrow (x + 10)(x - 2) = 0 \Rightarrow x = -10 \text{ or } x = 2` },
      ],
      keyIdeas: [
        "Never divide both sides by x: you'd lose the solution x = 0.",
        "⟦(x - 2)(x + 3) = 6⟧ can't be solved by setting each factor to 6. Expand and get 0 on one side first.",
        "Divide out any common numerical factor first to make factoring easier.",
        "A perfect square trinomial gives one repeated root, like ⟦(x - 4)^2 = 0 \\Rightarrow x = 4⟧.",
      ],
    },
    civilian: {
      title: "Adding a path around a garden",
      scenario:
        "Your 6 m × 4 m vegetable garden (24 m²) needs a gravel path of uniform width x around it, and you want the garden plus path to cover 48 m², double the garden. So ⟦(6 + 2x)(4 + 2x) = 48⟧. Expanding: ⟦4x^2 + 20x + 24 = 48⟧, so ⟦4x^2 + 20x - 24 = 0⟧. Divide by 4: ⟦x^2 + 5x - 6 = 0⟧, which factors to ⟦(x + 6)(x - 1) = 0⟧. A width of −6 m is impossible, so the path is 1 m wide. Check: 8 m × 6 m = 48 m². ✓",
      figures: [
        { label: "Garden", value: "6 m × 4 m" },
        { label: "Equation", value: "x² + 5x − 6 = 0" },
        { label: "Path width", value: "1 m" },
      ],
      takeaway: "Set up, get zero on one side, factor, then let the real situation pick the answer that makes sense.",
    },
    careers: [
      { title: "Landscape Contractor", sector: "Construction", description: "Solves area equations to find walkway and border widths that use exactly the material ordered, avoiding costly extra deliveries." },
      { title: "Ballistics / Sports Engineer", sector: "Engineering", description: "Solves height equations to find when a ball, puck or projectile reaches the ground or a target height." },
      { title: "Packaging Designer", sector: "Manufacturing", description: "Solves for cut sizes that give a box a required area or volume, then rejects solutions that are physically impossible." },
    ],
    mathInAction: {
      problem:
        "A rectangular pool is 10 m by 6 m. A concrete deck of uniform width x will surround it. There's enough concrete for exactly 80 m² of deck.\n(a) Write an equation for the area of the deck.\n(b) Solve by factoring.\n(c) State the width of the deck and check your answer.",
      parts: ["Write the equation", "Solve by factoring", "Width and check"],
      steps: [
        { text: "Deck area = (pool plus deck) − pool.", latex: tex`(10 + 2x)(6 + 2x) - 60 = 80` },
        { text: "Expand and simplify.", latex: tex`60 + 20x + 12x + 4x^2 - 60 = 80 \Rightarrow 4x^2 + 32x - 80 = 0` },
        { text: "Divide by 4, then factor (10 × −2 = −20, 10 + (−2) = 8).", latex: tex`x^2 + 8x - 20 = 0 \Rightarrow (x + 10)(x - 2) = 0` },
        { text: "Zero product property.", latex: tex`x = -10 \quad \text{or} \quad x = 2` },
        { text: "A width can't be negative, so x = 2 m. Check: the outside is 14 m × 10 m = 140 m², and 140 − 60 = 80 m². ✓" },
      ],
      answer: "(a) **(10 + 2x)(6 + 2x) − 60 = 80**. (b) **x = 2 or x = −10**. (c) The deck is **2 m wide** (reject −10).",
    },
    tryItOut: {
      mode: "desmos",
      title: "Zero Product Explorer",
      mission: "The parabola y = a(x − R)(x − s) is zero exactly where one of its factors is zero. Move R and s and watch the zeros follow them.",
      challenges: [
        "Set R = 2 and s = −10. Expand a(x − R)(x − s) with a = 1. Does it match x² + 8x − 20?",
        "Make R = s. How many zeros are there now, and what does the parabola do at that point?",
        "Change a to −1 and then 3. Do the zeros move? Explain using the zero product property.",
        "Find R and s for the garden path equation x² + 5x − 6 = 0. Which zero is the real answer?",
      ],
      expressions: [
        { id: "a", latex: "a=1", slider: { min: -3, max: 3, step: 0.5 } },
        { id: "R", latex: "R=2", slider: { min: -12, max: 6, step: 1 } },
        { id: "s", latex: "s=-10", slider: { min: -12, max: 6, step: 1 } },
        { id: "par", latex: "y=a\\left(x-R\\right)\\left(x-s\\right)", color: "blue" },
        { id: "zr", latex: "\\left(R,0\\right)", color: "red", label: "x = R", showLabel: true },
        { id: "zs", latex: "\\left(s,0\\right)", color: "red", label: "x = s", showLabel: true },
      ],
      bounds: { left: -14, right: 8, bottom: -45, top: 25 },
    },
  },
]
