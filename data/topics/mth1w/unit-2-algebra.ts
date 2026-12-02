import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mth1wUnit2Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-algebraic-expressions",
    title: "Algebraic Expressions & Like Terms",
    teaser: "How does a phone company write ONE formula that prices every customer's bill?",
    level: "core",
    tags: ["variables", "expressions", "terms", "like terms", "coefficients", "simplifying", "substitution"],
    covers: [0],
    whyLearn: [
      {
        q: "How does Spotify price a family plan for any number of members?",
        a: "With an expression, not a lookup table: cost = 10.99 + 3.00m (base plus a per-member charge, m members). One expression prices every possible family.",
      },
      {
        q: "Why do spreadsheet formulas look like =B2*12 + C2?",
        a: "Each cell reference is a variable. Spreadsheets are algebraic expressions that get re-evaluated every time the numbers change.",
      },
      {
        q: "How do video games compute your score from many actions at once?",
        a: "Score = 100c + 250e − 50h (coins, enemies, hits taken). Collecting like terms is how the game tallies 7 coins from three different levels into 700 points.",
      },
    ],
    coreMath: {
      summary:
        "A **variable** is a letter that stands for a number that can change. An **expression** combines numbers and variables with operations, e.g. ⟦4x + 3y - 7⟧. Each piece separated by + or − is a **term**. The number multiplying a variable is its **coefficient**. **Like terms** have exactly the same variables raised to the same exponents, and only like terms can be combined. **Substitution** replaces a variable with a value so you can evaluate the expression.",
      formulas: [
        { label: "Anatomy of a term", latex: tex`\underbrace{-5}_{\text{coefficient}}\ \underbrace{x^{2}}_{\text{variable part}}` },
        { label: "Combining like terms", latex: tex`3x + 5y - x + 2y = (3-1)x + (5+2)y = 2x + 7y` },
        { label: "Unlike terms stay separate", latex: tex`4x^2 + 4x \neq 8x^3` },
        { label: "Substitution", latex: tex`\text{If } x = 3:\ \ 2x^2 - 5x + 1 = 2(9) - 15 + 1 = 4` },
      ],
      keyIdeas: [
        "Like terms: ⟦3ab⟧ and ⟦-7ab⟧ ✔. ⟦x^2⟧ and ⟦x⟧ ✘ (different exponents).",
        "A term with no visible coefficient has coefficient 1: ⟦x = 1x⟧.",
        "The sign in front of a term belongs to it: in ⟦5 - 2x⟧, the coefficient is ⟦-2⟧.",
        "When substituting a negative, use brackets: ⟦x=-2 \\Rightarrow x^2 = (-2)^2 = 4⟧.",
      ],
    },
    civilian: {
      title: "Planning a birthday party budget",
      scenario:
        "Pizza costs $18 per pizza, pop is $1.25 per can and the bowling alley charges $9 per guest plus a $40 lane fee. With ⟦p⟧ pizzas, ⟦c⟧ cans and ⟦g⟧ guests, the cost is ⟦18p + 1.25c + 9g + 40⟧. If you plan one pizza per 3 guests and 2 cans per guest, substitute ⟦p = g/3⟧ and ⟦c = 2g⟧: ⟦6g + 2.5g + 9g + 40 = 17.5g + 40⟧. For 12 guests: ⟦17.5(12) + 40 = \\$250⟧.",
      figures: [
        { label: "Cost per guest", value: "$17.50" },
        { label: "Fixed lane fee", value: "$40" },
        { label: "12 guests", value: "$250" },
      ],
      takeaway: "Collecting like terms turned a messy shopping list into one per-guest price you can quote instantly.",
    },
    careers: [
      { title: "Data Analyst", sector: "Business", description: "Writes spreadsheet and SQL formulas (expressions with variables) that recalculate revenue, costs and KPIs for thousands of rows at once." },
      { title: "Game Designer", sector: "Entertainment", description: "Balances scoring and damage formulas like 12s + 3l − d so that upgrades feel fair. Tuning coefficients changes the whole game." },
      { title: "Insurance Underwriter", sector: "Finance", description: "Prices policies with expressions that weight age, driving record and vehicle value. Each coefficient reflects measured risk." },
    ],
    mathInAction: {
      problem:
        "A rectangular community garden has length ⟦(3x + 4)⟧ m and width ⟦(x - 1)⟧ m. A fence goes around the whole perimeter, plus one extra divider of length ⟦(x - 1)⟧ across the middle. (a) Write and simplify an expression for the total fencing needed. (b) If ⟦x = 6⟧, how much fencing must be bought? (c) Fencing costs $14.50/m. What is the cost?",
      parts: ["Simplified expression", "Fencing when x = 6", "Cost"],
      steps: [
        { text: "Perimeter = 2(length) + 2(width), plus one extra width for the divider.", latex: tex`2(3x+4) + 2(x-1) + (x-1)` },
        { text: "Distribute the 2s.", latex: tex`6x + 8 + 2x - 2 + x - 1` },
        { text: "Collect like terms: x-terms together, constants together.", latex: tex`(6x + 2x + x) + (8 - 2 - 1) = 9x + 5` },
        { text: "Substitute ⟦x = 6⟧.", latex: tex`9(6) + 5 = 59\ \text{m}` },
        { text: "Multiply by the unit price.", latex: tex`59 \times 14.50 = \$855.50` },
      ],
      answer: "(a) ⟦9x + 5⟧ m; (b) **59 m**; (c) **$855.50**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "PhET",
      title: "Expression Exchange",
      url: "https://phet.colorado.edu/en/simulations/expression-exchange",
      embedUrl: "https://phet.colorado.edu/sims/html/expression-exchange/latest/expression-exchange_all.html",
      mission: "Use coins and variables to see why only like terms combine, then simplify expressions faster than the sim.",
      challenges: [
        "On the Explore screen, drag 3 x-coins and 2 y-coins together. Why won't they merge into one term?",
        "Build 4x + 2 and 3x − 5, then combine them. Predict the result first.",
        "On the Game screen, clear Level 1 and Level 2 without a hint.",
        "Make two different-looking expressions that simplify to 5x − 3.",
      ],
      timeEstimate: "12–15 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-polynomial-operations",
    title: "Polynomial Operations & the Distributive Property",
    teaser: "If you add 3 m to both sides of a square patio, why does the area grow by WAY more than 3 m²?",
    level: "core",
    tags: ["polynomials", "distributive property", "expanding", "binomial", "area model", "monomial"],
    covers: [1],
    whyLearn: [
      {
        q: "Why does making a pizza just 2 inches wider add so much more pizza?",
        a: "Area depends on a product, so a small change on each side multiplies. Expanding ⟦(x+2)^2 = x^2 + 4x + 4⟧ shows the extra ⟦4x + 4⟧.",
      },
      {
        q: "How do stores calculate the price after a discount AND tax in one step?",
        a: "Distributive property: 1.13(0.75p) = 0.8475p. Multiplying the factors together gives one multiplier for every item.",
      },
      {
        q: "How do architects estimate the extra flooring for a room extension?",
        a: "Model the new room as ⟦(L + a)(W + b)⟧ and expand: ⟦LW + bL + aW + ab⟧. The three new terms are exactly the added strips plus the corner.",
      },
    ],
    coreMath: {
      summary:
        "A **polynomial** is a sum of terms with whole-number exponents (monomial = 1 term, binomial = 2, trinomial = 3). To add or subtract polynomials, collect like terms (for subtraction, first distribute the negative). To multiply, use the **distributive property**: every term in the first factor multiplies every term in the second. The **area model** makes this visual: each rectangle in the grid is one product.",
      formulas: [
        { label: "Distributive property", latex: tex`a(b + c) = ab + ac` },
        { label: "Subtracting a polynomial", latex: tex`(5x^2 + 3x) - (2x^2 - 4x) = 5x^2 + 3x - 2x^2 + 4x = 3x^2 + 7x` },
        { label: "Binomial × binomial (area model)", latex: tex`(x+a)(x+b) = x^2 + bx + ax + ab = x^2 + (a+b)x + ab` },
        { label: "Monomial × monomial", latex: tex`(3x^2)(-4x^3) = -12x^{5}` },
      ],
      keyIdeas: [
        "Multiply coefficients, add exponents of the same base: ⟦(2x)(5x) = 10x^2⟧.",
        "A minus sign in front of brackets flips **every** sign inside.",
        "The area model has one rectangle per pair of terms: a 2-term × 2-term product gives 4 rectangles.",
        "⟦(x + 3)^2 \\neq x^2 + 9⟧. Don't forget the two middle rectangles ⟦3x + 3x⟧.",
      ],
    },
    civilian: {
      title: "Upgrading a backyard patio",
      scenario:
        "Your square patio is ⟦x⟧ metres on each side. You extend it 3 m in one direction and 2 m in the other. New area: ⟦(x + 3)(x + 2) = x^2 + 5x + 6⟧. For a 4 m patio, the old area was 16 m² and the new area is 42 m². You **added 26 m²**, not the 5 m² you might guess from “3 + 2”. Interlocking stone at $65/m² makes that a $1690 difference in your quote.",
      figures: [
        { label: "Old area (x = 4)", value: "16 m²" },
        { label: "New area", value: "42 m²" },
        { label: "Extra stone cost", value: "$1690" },
      ],
      takeaway: "Expanding shows exactly where the extra area comes from (two strips and a corner), so you're never surprised by the bill.",
    },
    careers: [
      { title: "Landscape Architect", sector: "Design", description: "Expands area and perimeter polynomials to price materials for patios, pools and gardens before anything is built." },
      { title: "Actuary", sector: "Insurance", description: "Multiplies and simplifies polynomial expressions for premiums and payouts that depend on several variables at once." },
      { title: "Graphics Programmer", sector: "Tech", description: "Expands polynomial expressions for curves (Bézier curves are polynomials) so fonts and animations render smoothly." },
    ],
    mathInAction: {
      problem:
        "A poster is ⟦(2x + 3)⟧ cm wide and ⟦(x + 5)⟧ cm tall. A printer adds a uniform 2 cm border on all sides. (a) Write a simplified polynomial for the area of the poster **with** the border. (b) Write a simplified polynomial for the area of the border only. (c) Find the border area if ⟦x = 10⟧.",
      parts: ["Total area with border", "Border area only", "Border area when x = 10"],
      steps: [
        { text: "Adding 2 cm on each side adds 4 cm to each dimension.", latex: tex`(2x + 7)(x + 9)` },
        { text: "Expand with the area model (4 products).", latex: tex`2x^2 + 18x + 7x + 63 = 2x^2 + 25x + 63` },
        { text: "Expand the original poster area.", latex: tex`(2x+3)(x+5) = 2x^2 + 10x + 3x + 15 = 2x^2 + 13x + 15` },
        { text: "Border = total − poster. Distribute the negative.", latex: tex`(2x^2 + 25x + 63) - (2x^2 + 13x + 15) = 12x + 48` },
        { text: "Substitute ⟦x = 10⟧.", latex: tex`12(10) + 48 = 168\ \text{cm}^2` },
      ],
      answer: "(a) ⟦2x^2 + 25x + 63⟧ cm²; (b) ⟦12x + 48⟧ cm²; (c) **168 cm²** of border.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "PhET",
      title: "Area Model Algebra",
      url: "https://phet.colorado.edu/en/simulations/area-model-algebra",
      embedUrl: "https://phet.colorado.edu/sims/html/area-model-algebra/latest/area-model-algebra_all.html",
      mission: "Build rectangles with variable side lengths and watch each partial product appear. Then expand binomials without the sim.",
      challenges: [
        "On the Explore screen, build (x + 2)(x + 3). Name the four rectangles before turning on the products.",
        "Build (x + 4)². Why are there two identical 4x rectangles?",
        "Try a negative side: (x + 3)(x − 1). Predict the expanded form first.",
        "On the Game screen, beat Level 3 with no more than one wrong answer.",
      ],
      timeEstimate: "12–15 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-solving-linear-equations",
    title: "Solving Multi-Step Linear Equations",
    teaser: "How does a shipping company guarantee a package arrives at exactly 10:00 AM?",
    level: "core",
    tags: ["linear equations", "multi-step", "balance", "inverse operations", "fractions", "solving"],
    covers: [2],
    migratedFrom: "Solving Multi-Step Linear Equations",
    whyLearn: [
      {
        q: "How does a shipping company guarantee 10:00 AM delivery?",
        a: "It works backwards: departure time + loading + (distance ÷ speed) = 10:00, and solves for the latest possible departure. That's a linear equation.",
      },
      {
        q: "How much do you need to score on the final to finish with 80%?",
        a: "If term work (70%) is 76, solve 0.7(76) + 0.3x = 80 → x ≈ 89.3. Equations turn “what do I need?” into an exact number.",
      },
      {
        q: "How do you know how many hours of shifts pay for concert tickets?",
        a: "At $17.20/h minus $12 for transit: 17.2h − 12 = 285 → h ≈ 17.3. You need 18 hours, not a guess.",
      },
    ],
    coreMath: {
      summary:
        "An **equation** is a balance: both sides have equal value. To solve for the unknown, undo operations in **reverse** BEDMAS order using **inverse operations**, always doing the same thing to both sides. With fractions, multiply every term by the lowest common denominator first to clear them. Always **verify** by substituting your answer back in.",
      formulas: [
        { label: "Balance principle", latex: tex`a = b \;\Rightarrow\; a + c = b + c,\quad ac = bc,\quad \tfrac{a}{c} = \tfrac{b}{c}\ (c\neq0)` },
        { label: "Variables on both sides", latex: tex`5x - 7 = 2x + 11 \;\Rightarrow\; 3x = 18 \;\Rightarrow\; x = 6` },
        { label: "Clearing fractions (multiply by LCD)", latex: tex`\frac{x}{3} + \frac{x-1}{4} = 5 \;\xrightarrow{\times 12}\; 4x + 3(x-1) = 60` },
      ],
      keyIdeas: [
        "Step order: expand brackets → clear fractions → collect variables on one side → isolate.",
        "Whatever you do to one side, do to **every** term on the other side.",
        "Verify: left side and right side must give the same number.",
        "A “solution” in context needs units and sensible rounding (you can't buy 17.3 hours of shifts).",
      ],
    },
    civilian: {
      title: "What do I need on the exam?",
      scenario:
        "Your course mark is 70% term work and 30% final exam. Your term mark is 76%. You want an 80% final grade for a program application. Solve ⟦0.70(76) + 0.30x = 80⟧: ⟦53.2 + 0.3x = 80 \\Rightarrow 0.3x = 26.8 \\Rightarrow x \\approx 89.3⟧. You need about **89.3%** on the exam. If your target is 75%, you'd only need ⟦x \\approx 72.7\\%⟧.",
      figures: [
        { label: "Term weight", value: "70% @ 76" },
        { label: "Exam weight", value: "30%" },
        { label: "Exam needed for 80", value: "89.3%" },
      ],
      takeaway: "A linear equation turns stress into a precise target you can plan your studying around.",
    },
    careers: [
      { title: "Logistics Coordinator", sector: "Supply Chain", description: "Solves for departure times, load weights and fuel needs so trucks meet delivery windows, working backwards from a fixed target." },
      { title: "Electrician", sector: "Skilled Trades", description: "Rearranges Ohm's law (V = IR) and multi-step circuit equations to find unknown current or resistance before wiring a panel." },
      { title: "Financial Planner", sector: "Finance", description: "Solves for the monthly savings needed to hit a goal, e.g. 450 + 12m = 6000 for a year's tuition fund." },
    ],
    mathInAction: {
      problem:
        "A courier van leaves the Mississauga depot and must arrive in Ottawa (450 km away) by 10:00 AM. Loading takes 35 minutes before departure, and the driver takes one 20-minute break. The van averages 90 km/h on the highway. Let ⟦t⟧ be the time in hours after 12:00 AM (midnight) when loading must start. Write and solve an equation to find the latest loading start time.",
      steps: [
        { text: "Driving time = distance ÷ speed.", latex: tex`\frac{450}{90} = 5\ \text{h}` },
        { text: "Convert loading and the break to hours: 35 min ≈ 0.583 h, 20 min ≈ 0.333 h.", latex: tex`\tfrac{35}{60} + \tfrac{20}{60} = \tfrac{55}{60} \approx 0.917\ \text{h}` },
        { text: "Start time + all durations = arrival time (10:00 AM = 10 h).", latex: tex`t + \tfrac{55}{60} + 5 = 10` },
        { text: "Subtract the known durations from both sides.", latex: tex`t = 10 - 5 - \tfrac{55}{60} = 5 - \tfrac{55}{60} = 4\tfrac{5}{60}\ \text{h}` },
        { text: "Convert back to clock time: 4 h 5 min after midnight. Verify: 4:05 + 0:35 = 4:40 depart; + 5 h driving + 0:20 break = 10:00 ✔." },
      ],
      answer: "Loading must start by **4:05 AM**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "PhET",
      title: "Equality Explorer",
      url: "https://phet.colorado.edu/en/simulations/equality-explorer",
      embedUrl: "https://phet.colorado.edu/sims/html/equality-explorer/latest/equality-explorer_all.html",
      mission: "Use the balance scale to solve equations visually. Every move you make on the scale is one algebra step.",
      challenges: [
        "On the Variables screen, build 3x + 2 = 11 and solve it using only balance moves. Write each move as an algebra step.",
        "On the Operations screen, solve 2x − 5 = x + 4. Why do you remove an x from BOTH sides?",
        "Build an equation whose solution is x = −3 and swap with a partner to solve.",
        "On the Solve It! screen, clear Level 3 without using the hint.",
      ],
      timeEstimate: "15 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-linear-inequalities",
    title: "Linear Inequalities & the Number Line",
    teaser: "How many tickets must the student council sell before the school dance stops losing money?",
    level: "core",
    tags: ["inequalities", "number line", "at least", "at most", "solving inequalities", "budget"],
    covers: [3],
    whyLearn: [
      {
        q: "How many tickets must a school dance sell to not lose money?",
        a: "Profit = 15x − 4x − 1800 ≥ 0 gives x ≥ 163.6, so they need at least 164 tickets. Real goals are usually “at least” or “at most”, which makes them inequalities.",
      },
      {
        q: "Why do elevators show “Max 1000 kg”?",
        a: "Total weight 75p + 40 ≤ 1000 (riders plus cart) caps the riders at p ≤ 12.8. That's 12 people, a safety limit written as an inequality.",
      },
      {
        q: "How do you know which phone plans fit your budget?",
        a: "Any plan with 35 + 5g ≤ 60 works, so g ≤ 5 GB of add-ons. Inequalities give a whole range of acceptable answers, not just one.",
      },
    ],
    coreMath: {
      summary:
        "An **inequality** uses ⟦<, \\le, >, \\ge⟧ to describe a *range* of values. Solve it exactly like an equation, with one critical exception: **multiplying or dividing both sides by a negative number reverses the inequality sign**. Show the solution on a number line: an **open circle** for ⟦<⟧ or ⟦>⟧ (endpoint not included) and a **closed circle** for ⟦\\le⟧ or ⟦\\ge⟧ (endpoint included).",
      formulas: [
        { label: "Solving like an equation", latex: tex`3x - 4 \le 11 \;\Rightarrow\; 3x \le 15 \;\Rightarrow\; x \le 5` },
        { label: "Dividing by a negative flips the sign", latex: tex`-2x > 8 \;\Rightarrow\; x < -4` },
        { label: "Word cues", latex: tex`\text{at least} \to \ge \qquad \text{at most / no more than} \to \le \qquad \text{more than} \to >` },
      ],
      keyIdeas: [
        "Check the flip rule with numbers: ⟦2 < 5⟧, but ⟦-2 > -5⟧.",
        "In context, round in the safe direction: “at least 163.6 tickets” means **164**.",
        "Test a value from your shaded region in the original inequality to verify.",
        "Open circle ○ = excluded endpoint, closed circle ● = included endpoint.",
      ],
    },
    civilian: {
      title: "Staying under a data cap",
      scenario:
        "Your plan includes 10 GB. You've already used 3.2 GB, and streaming one hour of HD video uses about 1.5 GB. To avoid the $15 overage, the hours left this month must satisfy ⟦3.2 + 1.5h \\le 10⟧, so ⟦1.5h \\le 6.8⟧ and ⟦h \\le 4.53⟧. You can stream **at most 4 full hours** of HD. Switch to SD at 0.7 GB/h and the limit becomes ⟦h \\le 9.7⟧, more than double.",
      figures: [
        { label: "Data left", value: "6.8 GB" },
        { label: "HD hours allowed", value: "≤ 4.5 h" },
        { label: "SD hours allowed", value: "≤ 9.7 h" },
      ],
      takeaway: "An inequality gives you a safe zone, not just one number, so you can plan around a limit.",
    },
    careers: [
      { title: "Event Planner", sector: "Hospitality", description: "Sets minimum attendance and maximum budgets as inequalities to decide whether an event is viable before booking a venue." },
      { title: "Structural Engineer", sector: "Engineering", description: "Ensures loads stay below capacity: total stress ≤ allowable stress × safety factor, for bridges, elevators and decks." },
      { title: "Pharmacologist", sector: "Health", description: "Keeps drug concentrations inside a therapeutic window, above the minimum effective level and below the toxic level." },
    ],
    mathInAction: {
      problem:
        "The student council is planning a semi-formal. The DJ and hall cost $1800 total. Each ticket sells for $15, and each guest costs $4 for food. (a) Write an inequality for the number of tickets ⟦x⟧ needed so that the council does **not** lose money. (b) Solve it and show the solution on a number line. (c) The gym holds at most 300 people. Write the full range of ticket sales that is both profitable and legal.",
      parts: ["Write the inequality", "Solve and graph", "Combine with the capacity limit"],
      steps: [
        { text: "Profit = revenue − costs. “Not lose money” means profit ≥ 0.", latex: tex`15x - (1800 + 4x) \ge 0` },
        { text: "Simplify by collecting like terms.", latex: tex`11x - 1800 \ge 0` },
        { text: "Add 1800 to both sides, then divide by 11 (positive, so no flip).", latex: tex`11x \ge 1800 \;\Rightarrow\; x \ge 163.\overline{63}` },
        { text: "Tickets are whole numbers, so round **up**. On a number line, put a closed circle at 164 and shade right.", latex: tex`x \ge 164` },
        { text: "Combine with capacity ⟦x \\le 300⟧.", latex: tex`164 \le x \le 300,\ x \in \mathbb{W}` },
      ],
      answer: "(a) ⟦15x - (1800 + 4x) \\ge 0⟧; (b) ⟦x \\ge 164⟧ tickets; (c) **between 164 and 300 tickets** inclusive.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "break-even-simulator",
      title: "Semi-Formal Profit Planner",
      mission: "The shaded red zone is where profit < 0 and the green zone is where profit ≥ 0. Find the inequality's boundary, then test what changes it.",
      challenges: [
        "Using the School dance scenario, find the smallest ticket count in the green zone. Does it match x ≥ 164?",
        "Raise the ticket price to $20. Write and solve the new inequality, then check it on the chart.",
        "The council wants at least $500 profit. Write 11x − 1800 ≥ 500, solve it, then confirm with the sliders.",
        "Find a variable cost that makes the dance impossible to profit from. Which inequality has no solution?",
      ],
      config: { scenario: "Semi-formal: $1800 DJ + hall, $15 tickets, $4 food per guest", fixedCost: 1800, pricePerUnit: 15, costPerUnit: 4, unitLabel: "tickets" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-linear-vs-nonlinear",
    title: "Linear vs Non-Linear Relations",
    teaser: "Why does $1000 in a savings account grow in a straight line in one bank and a curve in another?",
    level: "core",
    tags: ["linear relations", "non-linear", "first differences", "tables of values", "graphs", "patterns"],
    covers: [4],
    whyLearn: [
      {
        q: "Why does simple interest grow in a line but compound interest curves up?",
        a: "Simple interest adds the same dollars each year (constant first differences = linear). Compound interest adds a percent of a growing balance, so the differences keep growing.",
      },
      {
        q: "How can you tell from a table if a taxi meter is “fair”?",
        a: "If every extra km adds the same charge, the first differences are constant and the relation is linear. Surge pricing breaks the pattern.",
      },
      {
        q: "Why does doubling your speed more than double your braking distance?",
        a: "Braking distance is proportional to speed² (non-linear). At 100 km/h you need about 4× the distance you need at 50 km/h. That's why speed limits matter.",
      },
    ],
    coreMath: {
      summary:
        "A relation is **linear** if its graph is a straight line, which happens when ⟦y⟧ changes by the **same amount** for each equal step in ⟦x⟧. In a table with equal ⟦x⟧-steps, the **first differences** (consecutive changes in ⟦y⟧) are constant. If the first differences are not constant, the relation is **non-linear**: quadratic patterns have constant *second* differences, and exponential patterns have a constant *ratio*.",
      formulas: [
        { label: "First differences", latex: tex`\Delta y = y_{n+1} - y_{n}\ \ \text{(constant} \Rightarrow \text{linear)}` },
        { label: "Linear model", latex: tex`y = mx + b,\quad m = \text{constant first difference per unit of } x` },
        { label: "Non-linear examples", latex: tex`y = x^2\ \text{(2nd differences constant)} \qquad y = 2^x\ \text{(constant ratio)}` },
      ],
      keyIdeas: [
        "Check that the x-values go up by equal steps **before** comparing differences.",
        "Linear = constant **rate** of change. Non-linear = the rate itself changes.",
        "Real data is messy: “roughly constant” differences suggest a linear model is reasonable.",
        "Graph, table and equation are three views of the same relation; learn to switch between them.",
      ],
    },
    civilian: {
      title: "Two summer-job savings plans",
      scenario:
        "Plan A: your parent adds a flat $50 bonus each month to your $500 savings (500, 550, 600, 650: differences are always +50, linear). Plan B: a high-interest account pays 3% per month, an exaggerated promo (500, 515, 530.45, 546.36: differences 15, 15.45, 15.91 keep growing, non-linear). After 12 months Plan A has $1100 and Plan B has $712.88, so linear wins short-term. But at 3%/month for 5 years, Plan B passes $2900 while Plan A reaches $3500, and Plan B's curve is still accelerating.",
      figures: [
        { label: "Plan A differences", value: "+50, +50, +50" },
        { label: "Plan B differences", value: "+15, +15.45, +15.91" },
        { label: "Crossover", value: "≈ month 71" },
      ],
      takeaway: "First differences tell you the shape of the future: a constant pace or an accelerating one.",
    },
    careers: [
      { title: "Economist", sector: "Government / Finance", description: "Decides whether costs, prices or GDP follow linear or exponential trends before forecasting budgets and interest rates." },
      { title: "Traffic Safety Engineer", sector: "Engineering", description: "Uses the non-linear speed-to-braking-distance relation to set speed limits and design road curves and stopping sight lines." },
      { title: "Sports Scientist", sector: "Health & Sport", description: "Analyses tables of training load vs performance to spot where improvement stops being linear and plateaus, which helps prevent overtraining." },
    ],
    mathInAction: {
      problem:
        "A plumber charges as shown: 1 h → $135, 2 h → $205, 3 h → $275, 4 h → $345. A second plumber charges: 1 h → $90, 2 h → $160, 3 h → $260, 4 h → $390. (a) Use first differences to classify each relation. (b) Write an equation for the linear one. (c) Predict the cost of a 6-hour job from the linear plumber.",
      parts: ["Classify each relation", "Equation of the linear relation", "Cost of a 6-hour job"],
      steps: [
        { text: "Plumber 1 first differences: 205 − 135, 275 − 205, 345 − 275.", latex: tex`70,\ 70,\ 70 \Rightarrow \text{constant} \Rightarrow \text{linear}` },
        { text: "Plumber 2 first differences: 160 − 90, 260 − 160, 390 − 260.", latex: tex`70,\ 100,\ 130 \Rightarrow \text{not constant} \Rightarrow \text{non-linear}` },
        { text: "(Plumber 2's second differences are 30, 30, so the pattern is quadratic.)" },
        { text: "Linear: rate m = 70 per hour. Work back one hour from (1, 135) to find the initial value b.", latex: tex`b = 135 - 70 = 65 \;\Rightarrow\; C = 70h + 65` },
        { text: "Substitute ⟦h = 6⟧.", latex: tex`C = 70(6) + 65 = \$485` },
      ],
      answer: "(a) Plumber 1 is **linear**, Plumber 2 is **non-linear** (quadratic); (b) ⟦C = 70h + 65⟧; (c) **$485**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "compound-interest-lab",
      title: "Straight Line vs Curve: Interest Showdown",
      mission: "Simple interest (orange) is linear and compound interest (green) is non-linear. Find exactly when and why they separate.",
      challenges: [
        "Set P = $1000, 6%, 10 years, $0/month. Read the orange line's value each year: what is its constant first difference?",
        "For the green curve, estimate the change from year 1→2 and year 9→10. Why are they different?",
        "Set the rate to 0%. What happens to both relations, and why?",
        "Set 30 years at 8%. Roughly how many times larger is compound than simple? Explain with the shape of each graph.",
      ],
      config: { principal: 1000, ratePercent: 6, years: 10, monthlyContribution: 0, startTab: "growth" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-slope-and-y-intercept",
    title: "Slope, Rate of Change & y = mx + b",
    teaser: "Why do ride-share apps charge $5 just to get in the car, plus $1.50 per kilometre?",
    level: "core",
    tags: ["slope", "rate of change", "y-intercept", "initial value", "y = mx + b", "linear relations", "partial variation"],
    covers: [5],
    migratedFrom: "Linear Relations & Constant Rates",
    whyLearn: [
      {
        q: "Why does a ride-share charge $5 plus $1.50/km?",
        a: "The $5 is the **initial value** b (you pay it even for 0 km) and $1.50/km is the **rate of change** m. Together: C = 1.5d + 5. Every pricing page with a base fee plus a per-unit charge works this way.",
      },
      {
        q: "How do wheelchair ramp codes protect people?",
        a: "Ontario's building code caps barrier-free ramps at a slope of 1 : 12 (rise : run), and public outdoor ramps under the AODA must be even gentler at 1 : 15. Slope is a safety rule, not just a math word.",
      },
      {
        q: "How do you know who's catching up in a race from a graph?",
        a: "A steeper distance-time line means a greater speed. Comparing slopes tells you who's faster at a glance.",
      },
      {
        q: "How do companies compare two subscription plans?",
        a: "Plot both as lines. The intercepts are the signup fees, the slopes are the monthly costs, and where they cross is when one plan becomes cheaper.",
      },
    ],
    coreMath: {
      summary:
        "**Slope** ⟦m⟧ measures steepness: the change in ⟦y⟧ for every 1-unit change in ⟦x⟧ (rise over run). In context, it's the **rate of change**, with units like $/km or m/s. The **y-intercept** ⟦b⟧ is the value of ⟦y⟧ when ⟦x = 0⟧, often called the **initial value** or fixed cost. Every non-vertical line can be written ⟦y = mx + b⟧. If ⟦b = 0⟧ it's a **direct variation** (through the origin); otherwise it's a **partial variation**.",
      formulas: [
        { label: "Slope from two points", latex: tex`m = \frac{\text{rise}}{\text{run}} = \frac{y_2 - y_1}{x_2 - x_1}` },
        { label: "Slope-intercept form", latex: tex`y = mx + b` },
        { label: "Partial variation in context", latex: tex`C = 1.50d + 5 \quad (\$1.50/\text{km},\ \$5 \text{ base fare})` },
      ],
      keyIdeas: [
        "Positive slope rises left → right; negative slope falls; zero slope is horizontal.",
        "Units of slope = (units of y) ÷ (units of x).",
        "Larger |m| = steeper line = faster rate of change.",
        "Read b straight off the graph where the line crosses the y-axis.",
      ],
    },
    civilian: {
      title: "Ride-share vs taxi vs bike share",
      scenario:
        "Ride-share: ⟦C = 1.50d + 5⟧. Taxi: ⟦C = 1.85d + 4.25⟧. Bike share (with an e-bike fee): ⟦C = 0.30d + 3.25⟧ (time-based in reality, but roughly per km in downtown traffic). For a 4 km trip: ride-share $11.00, taxi $11.65, bike $4.45. For a 12 km trip: ride-share $23.00, taxi $26.45. The taxi's steeper slope makes it fall further behind with every kilometre. The ride-share and taxi lines cross at ⟦d \\approx 2.1⟧ km: for very short hops the taxi's lower base fare wins, and beyond that the ride-share is always cheaper.",
      figures: [
        { label: "Ride-share slope", value: "$1.50/km" },
        { label: "Taxi slope", value: "$1.85/km" },
        { label: "12 km savings", value: "$3.45" },
      ],
      takeaway: "Slope tells you the price of each additional unit, which matters most on long trips.",
    },
    careers: [
      { title: "Transportation Planner", sector: "Government", description: "Models fares and travel times as linear relations to set transit pricing and compare routes for cities like Toronto and Ottawa." },
      { title: "Accessibility Consultant", sector: "Construction", description: "Measures rise and run to certify ramps meet Ontario Building Code and AODA slope limits (1 : 12 or gentler) so wheelchair users can travel safely." },
      { title: "Sales Manager", sector: "Business", description: "Builds commission pay as base salary + rate × sales, then reads slopes to compare compensation offers." },
    ],
    mathInAction: {
      problem:
        "A ride-share trip of 6 km costs $14.00 and a 14 km trip costs $26.00. (a) Find the rate per kilometre. (b) Find the base fare. (c) Write the equation ⟦C = md + b⟧. (d) Your budget is $40. What is the longest trip you can afford?",
      parts: ["Rate per km", "Base fare", "Equation", "Longest trip on $40"],
      steps: [
        { text: "Use the two points (6, 14) and (14, 26) in the slope formula.", latex: tex`m = \frac{26 - 14}{14 - 6} = \frac{12}{8} = 1.50\ \$/\text{km}` },
        { text: "Substitute one point into ⟦C = 1.5d + b⟧ to find ⟦b⟧.", latex: tex`14 = 1.5(6) + b \;\Rightarrow\; b = 5` },
        { text: "Write the equation.", latex: tex`C = 1.50d + 5` },
        { text: "Set ⟦C = 40⟧ and solve.", latex: tex`40 = 1.5d + 5 \;\Rightarrow\; 1.5d = 35 \;\Rightarrow\; d \approx 23.3` },
      ],
      answer: "(a) **$1.50/km**; (b) **$5 base fare**; (c) ⟦C = 1.50d + 5⟧; (d) about **23.3 km**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Ride-Share Fare Designer",
      mission: "You run a ride-share startup. Use the m (per km) and b (base fare) sliders to design a price line, then compare it against the competitor's fare (orange).",
      challenges: [
        "Make your line match the real fares shown as red points. What are m and b?",
        "Set b = 0. What does the graph look like, and what kind of variation is it?",
        "Choose m and b so you're cheaper than the competitor for trips under 10 km but more expensive after.",
        "A rider has $25. Use the graph to estimate how far they can go with your pricing.",
      ],
      expressions: [
        { id: "m", latex: "m=1.5", slider: { min: 0, max: 4, step: 0.05 } },
        { id: "b", latex: "b=5", slider: { min: 0, max: 15, step: 0.25 } },
        { id: "you", latex: "C(d)=md+b\\left\\{d\\ge0\\right\\}", color: "blue" },
        { id: "comp", latex: "y=1.85x+4.25\\left\\{x\\ge0\\right\\}", color: "orange", lineStyle: "DASHED" },
        { id: "data", latex: "\\left[(2,8),(6,14),(10,20),(14,26),(20,35)\\right]", color: "red", label: "real fares", showLabel: false },
        { id: "bpt", latex: "(0,b)", color: "blue", label: "base fare", showLabel: true },
      ],
      bounds: { left: -1, right: 25, bottom: -2, top: 50 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-coding-algorithms",
    title: "Coding, Algorithms & Flowcharts",
    teaser: "How does a robot vacuum find its way around your couch without a map?",
    level: "core",
    tags: ["coding", "algorithms", "loops", "conditionals", "variables", "flowcharts", "computational thinking"],
    covers: [6],
    whyLearn: [
      {
        q: "How does a robot vacuum navigate a room it has never seen?",
        a: "A loop: “repeat: move forward; IF bumper pressed THEN turn 90° and try again”. Simple loops and conditionals produce surprisingly smart behaviour.",
      },
      {
        q: "How does a self-checkout know when to charge for a bag?",
        a: "A conditional: IF bag_count > 0 THEN total = total + 0.25 × bag_count. Every app decision you see is an IF statement.",
      },
      {
        q: "How does a playlist shuffle without repeating songs?",
        a: "An algorithm loops through the list and swaps each song with a random earlier position (the Fisher–Yates shuffle). It's a precise recipe a computer can follow.",
      },
    ],
    coreMath: {
      summary:
        "An **algorithm** is a precise, step-by-step procedure. In code, **variables** store values that can change, **conditionals** (IF … THEN … ELSE) choose a path, and **loops** (REPEAT / WHILE / FOR) repeat steps. A **flowchart** draws the same logic with shapes: ovals for start/end, rectangles for actions, diamonds for decisions. **Tracing** an algorithm (recording each variable after each step) is how you predict and debug it.",
      formulas: [
        { label: "A loop that models savings", latex: tex`\begin{aligned}&\texttt{balance} \leftarrow 0\\ &\texttt{for week in 1..10:}\\ &\quad \texttt{balance} \leftarrow \texttt{balance} + 25\end{aligned}` },
        { label: "Loop ↔ expression", latex: tex`\text{after } n \text{ weeks: } \texttt{balance} = 25n` },
        { label: "Conditional", latex: tex`\texttt{if } x \ge 50: \texttt{ "pass" } \texttt{ else: "retry"}` },
      ],
      keyIdeas: [
        "The arrow ⟦\\leftarrow⟧ means “store into”: ⟦x \\leftarrow x + 1⟧ is not an equation, it's an update.",
        "Every loop needs a stopping condition, or it runs forever.",
        "A trace table (one column per variable, one row per loop pass) is the best debugging tool.",
        "Loops that add a constant create linear patterns; loops that multiply create exponential ones.",
      ],
    },
    civilian: {
      title: "Automating a part-time job's tip pool",
      scenario:
        "A café splits tips each night: each server gets 1 share per hour worked, and the dishwasher gets 0.5 shares per hour. Your algorithm: (1) total_shares ← 0; (2) for each worker: if role = server, add hours, else add 0.5 × hours; (3) share_value ← tips ÷ total_shares; (4) each worker gets shares × share_value. With $312 in tips, two servers at 6 h each and a dishwasher at 6 h: total shares = 6 + 6 + 3 = 15, so each share is worth $20.80. Servers get $124.80 each and the dishwasher gets $62.40.",
      figures: [
        { label: "Total shares", value: "15" },
        { label: "Value per share", value: "$20.80" },
        { label: "Server payout", value: "$124.80" },
      ],
      takeaway: "Writing the rule as an algorithm makes it fair, repeatable and easy to put in a spreadsheet or app.",
    },
    careers: [
      { title: "Software Engineer", sector: "Tech", description: "Designs and debugs algorithms with loops and conditionals, from banking apps to the systems at Shopify, OpenText and other Ontario tech firms." },
      { title: "Robotics Technician", sector: "Manufacturing", description: "Programs assembly-line robots in Ontario auto plants with sensor-driven IF/THEN logic and repeat loops for each part." },
      { title: "Bioinformatician", sector: "Health Research", description: "Writes loops that scan millions of DNA letters for patterns, turning lab data into medical discoveries." },
    ],
    mathInAction: {
      problem:
        "Trace this algorithm and determine the output. Then write an expression for the value of ⟦\\texttt{fee}⟧ after the loop runs ⟦n⟧ times (assume the IF never triggers).\n\nfee ← 4.00; for day = 1 to 6: fee ← fee + 1.50; if fee > 10 then fee ← 10; output fee.",
      steps: [
        { text: "Start: fee = 4.00." },
        { text: "Days 1–4: add 1.50 each time.", latex: tex`4.00 \to 5.50 \to 7.00 \to 8.50 \to 10.00` },
        { text: "Day 4 gives exactly 10.00. The condition fee > 10 is false, so nothing is capped yet." },
        { text: "Day 5: 10.00 + 1.50 = 11.50 > 10, so the IF triggers and fee ← 10.", latex: tex`11.50 \to 10.00` },
        { text: "Day 6: 10.00 + 1.50 = 11.50 → capped again to 10.00. Output: 10.00." },
        { text: "Without the cap, each pass adds 1.50 to a start of 4.00: a linear pattern.", latex: tex`\texttt{fee} = 1.50n + 4.00` },
      ],
      answer: "The output is **10.00** (a daily-fee cap, like a parking garage maximum). Uncapped, the pattern is ⟦1.50n + 4.00⟧.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Blockly Games",
      title: "Blockly Games: Maze",
      url: "https://blockly.games/maze",
      mission: "Program a character through 10 mazes using move, turn, repeat and if blocks. The fewer blocks you use, the better the algorithm.",
      challenges: [
        "Solve Levels 1–3 and count your blocks. Can you shorten Level 3 using a repeat loop?",
        "On Levels 4–6, add an if-path block. Explain in one sentence what decision it makes.",
        "Reach Level 9 or 10 using a single repeat-until loop with if/else inside.",
        "Draw a flowchart (start, decision diamond, actions, loop arrow) for your Level 6 solution.",
      ],
      timeEstimate: "15–25 min",
    },
  },
]
