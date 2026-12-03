import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const generalNumberTopics: Topic[] = [
  {
    id: "gen-order-of-operations",
    title: "Why Do We Need Order of Operations?",
    teaser: "6 ÷ 2(1 + 2) broke the internet. Which answer is right, and why does a rule even exist?",
    level: "core",
    tags: ["order of operations", "BEDMAS", "PEMDAS", "spreadsheets", "calculators", "brackets", "MTH1W", "all courses"],
    covers: [0],
    whyLearn: [
      {
        q: "Why do viral math puzzles get millions of different answers?",
        a: "People apply operations in different orders. Without one shared convention, the same line of symbols means different numbers to different readers.",
      },
      {
        q: "How can a missing bracket cost you money?",
        a: "In a spreadsheet, =3*14.50+2*8.25*1.13 only taxes the popcorn. Adding brackets, =(3*14.50+2*8.25)*1.13, taxes the whole order. Same numbers, $5.65 difference.",
      },
      {
        q: "Do calculators and code follow BEDMAS too?",
        a: "Yes. Python, Excel, Google Sheets and scientific calculators all use the same precedence rules, which is exactly why you have to learn them to use those tools correctly.",
      },
    ],
    coreMath: {
      summary:
        "**Order of operations** is an agreement about how to read an expression so that everyone gets the same value. In Ontario it's taught as **BEDMAS**: **B**rackets first, then **E**xponents, then **D**ivision and **M**ultiplication together from left to right, then **A**ddition and **S**ubtraction together from left to right. D/M and A/S are pairs of *equal* rank; the letter order doesn't mean division before multiplication. A negative sign in front of a power, like ⟦-3^2⟧, applies after the exponent. When in doubt, **add brackets**: clear writing beats clever writing.",
      formulas: [
        { label: "Priority", latex: tex`(\,)\;\to\; x^n \;\to\; \times,\div \text{ (left to right)} \;\to\; +,- \text{ (left to right)}` },
        { label: "Equal rank, left to right", latex: tex`8 - 3 + 2 = 7, \qquad 12 \div 4 \times 2 = 6` },
        { label: "Negative of a square", latex: tex`-3^2 = -9, \qquad (-3)^2 = 9` },
        { label: "Fraction bar acts as brackets", latex: tex`\frac{4 + 8}{2 + 1} = (4+8) \div (2+1) = 4` },
      ],
      keyIdeas: [
        "Multiplication does not automatically come before division; go left to right.",
        "A fraction bar groups everything above it and everything below it.",
        "Exponents apply only to what they touch: ⟦2x^2⟧ squares only the ⟦x⟧.",
        "If a reader could misread it, add brackets.",
      ],
    },
    civilian: {
      title: "The movie-night spreadsheet",
      scenario:
        "You're splitting the cost of 3 movie tickets at $14.50 and 2 large popcorns at $8.25, plus 13% HST. In a spreadsheet you type =3*14.50+2*8.25*1.13 and get $62.15. That's wrong: multiplication happens before addition, so only the popcorn was taxed. The correct formula is =(3*14.50+2*8.25)*1.13 = 60 × 1.13 = $67.80. The brackets add $5.65, and without them you'd be short when the bill came.",
      figures: [
        { label: "Without brackets", value: "$62.15" },
        { label: "With brackets", value: "$67.80" },
        { label: "Difference", value: "$5.65" },
      ],
      takeaway: "Brackets tell the reader (and the computer) exactly what you meant.",
    },
    careers: [
      { title: "Software Developer", sector: "Tech", description: "Writes code where operator precedence decides the result; a misplaced bracket in a pricing or physics formula is a classic, expensive bug." },
      { title: "Accountant", sector: "Finance", description: "Builds spreadsheet models with nested formulas for tax, discounts and totals, and audits them for bracket errors that silently change the numbers." },
      { title: "Pharmacist", sector: "Health Care", description: "Calculates doses with multi-step formulas where the order of operations must be exactly right, because a misread expression can be dangerous." },
    ],
    mathInAction: {
      problem:
        "(a) Evaluate ⟦2 - 3^2 + 12 \\div 4 \\times 2⟧. (b) A student enters =3*14.50+2*8.25*1.13 to find the after-tax cost of 3 tickets at $14.50 and 2 popcorns at $8.25 with 13% HST. Find the value the spreadsheet returns and the correct total. (c) Write the correct spreadsheet formula.",
      parts: ["Evaluate the expression", "Spreadsheet result vs correct total", "Fix the formula"],
      steps: [
        { text: "(a) Exponent first, then ÷ and × from left to right.", latex: tex`2 - 9 + 12 \div 4 \times 2 = 2 - 9 + 3 \times 2 = 2 - 9 + 6` },
        { text: "Then + and − from left to right.", latex: tex`2 - 9 + 6 = -1` },
        { text: "(b) The spreadsheet multiplies before adding, so only the popcorn is taxed.", latex: tex`3(14.50) + 2(8.25)(1.13) = 43.50 + 18.645 \approx 62.15` },
        { text: "Correct total: add first, then apply tax to the whole subtotal.", latex: tex`(43.50 + 16.50)(1.13) = 60(1.13) = 67.80` },
        { text: "(c) Put the subtotal in brackets: =(3*14.50+2*8.25)*1.13." },
      ],
      answer: "(a) **−1**; (b) the spreadsheet returns **$62.15**, but the correct total is **$67.80**; (c) =(3*14.50+2*8.25)*1.13.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "number-sense-lab",
      title: "Viral Order-of-Operations Puzzles",
      mission: "Pick a viral puzzle, commit to an answer, then see both interpretations worked step by step. Find out which follows the standard convention and why the expression was written badly in the first place.",
      challenges: [
        "Answer all four puzzles before revealing. How many did you get right?",
        "For 6 ÷ 2(1 + 2), rewrite the expression with brackets so that it clearly equals 1, and again so that it clearly equals 9.",
        "Type 2+3*4^2 and -3^2 into a spreadsheet or calculator. Do they agree with the puzzle answers?",
        "Write your own expression that people would likely evaluate in two different ways.",
      ],
      config: { startTab: "bedmas" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-estimation-reasonableness",
    title: "Estimation, Significant Figures & Is This Answer Reasonable?",
    teaser: "A calculator will happily tell you a case of pop holds 94 kg of sugar. Can you catch it in 5 seconds?",
    level: "core",
    tags: ["estimation", "reasonableness", "significant figures", "rounding", "Fermi problems", "mental math", "error checking"],
    covers: [3],
    whyLearn: [
      {
        q: "Why estimate when calculators exist?",
        a: "Calculators never question what you typed. A quick estimate catches a misplaced decimal or a wrong unit before it turns into a wrong dose, a wrong bill or a wrong grade.",
      },
      {
        q: "How do engineers check huge calculations?",
        a: "They first estimate the order of magnitude (is it about 10, 1000 or a million?). If the computer's answer is 100× off, something in the model is wrong.",
      },
      {
        q: "Why does a lab report say 7.6 m² and not 7.56 m²?",
        a: "Measurements of 2.4 m and 3.15 m only support 2 significant figures. Extra digits would pretend to a precision the tape measure never had.",
      },
    ],
    coreMath: {
      summary:
        "**Estimation** replaces exact numbers with friendly ones to get a quick, approximate answer. **Front-end rounding** keeps the leading digit; **compatible numbers** pair values that are easy to combine. A **Fermi estimate** breaks a big unknown into smaller pieces you can guess. **Reasonableness** asks whether an answer has the right size, sign and units. **Significant figures** record how precise a measurement is: when multiplying or dividing, round the result to the fewest significant figures of the inputs; when adding or subtracting, round to the fewest decimal places.",
      formulas: [
        { label: "Order of magnitude", latex: tex`37\,000 \approx 4 \times 10^4` },
        { label: "Relative error", latex: tex`\text{relative error} = \frac{|\text{estimate} - \text{actual}|}{|\text{actual}|}` },
        { label: "Significant figures (× and ÷)", latex: tex`2.4 \times 3.15 = 7.56 \to 7.6 \text{ (2 s.f.)}` },
        { label: "Fermi estimate", latex: tex`\text{total} \approx (\text{piece}_1)(\text{piece}_2)\cdots` },
      ],
      keyIdeas: [
        "Estimate first, calculate second, compare third.",
        "An answer off by a factor of 10, 100 or 1000 usually means a decimal or unit slip.",
        "Leading zeros (0.0045) are not significant; trailing zeros after a decimal (2.50) are.",
        "A good estimate within 10–20% is usually enough to make a decision.",
      ],
    },
    civilian: {
      title: "Checking the grocery bill",
      scenario:
        "Your 8 grocery items are priced $3.49, $5.99, $2.19, $7.89, $4.50, $1.29, $6.79 and $3.99. Rounding each to the nearest dollar gives 3 + 6 + 2 + 8 + 5 + 1 + 7 + 4 = $36, and the exact total is $36.13. If the screen shows $63.13, your estimate catches the error instantly: an item was likely scanned twice or keyed wrong. Rounding errors largely cancel out, so a whole-dollar estimate is usually within a dollar or two.",
      figures: [
        { label: "Estimate", value: "$36" },
        { label: "Actual", value: "$36.13" },
        { label: "Suspicious total", value: "$63.13" },
      ],
      takeaway: "A 10-second estimate is the cheapest error check there is.",
    },
    careers: [
      { title: "Construction Estimator", sector: "Construction", description: "Estimates concrete, lumber and labour for a project from drawings before any detailed quote, and flags bids that are far off the estimate." },
      { title: "Nurse", sector: "Health Care", description: "Sanity-checks every medication calculation against a mental estimate, because a decimal slip can mean a tenfold overdose." },
      { title: "Data Scientist", sector: "Tech", description: "Does back-of-the-envelope estimates before running large analyses, so impossible results from buggy code are caught early." },
    ],
    mathInAction: {
      problem:
        "(a) Estimate how many basketballs would fit in a classroom that is 10 m long, 8 m wide and 3 m high, treating each ball (diameter 0.24 m) as a cube. (b) A floor measures 2.4 m by 3.15 m. Find its area to the correct number of significant figures. (c) A classmate claims the classroom holds about 1700 basketballs. Is that reasonable?",
      parts: ["Fermi estimate", "Significant figures", "Reasonableness check"],
      steps: [
        { text: "(a) Volume of the room.", latex: tex`10 \times 8 \times 3 = 240 \text{ m}^3` },
        { text: "Volume of the cube around one ball.", latex: tex`0.24^3 \approx 0.0138 \text{ m}^3` },
        { text: "Divide and round to a sensible estimate.", latex: tex`240 \div 0.0138 \approx 17\,400 \approx 2 \times 10^4` },
        { text: "(b) Multiply, then round to 2 significant figures (2.4 has only 2).", latex: tex`2.4 \times 3.15 = 7.56 \to 7.6 \text{ m}^2` },
        { text: "(c) 1700 is about 10× too small: it would fill only about 10% of the room. Likely a dropped zero." },
      ],
      answer: "(a) About **17 000** basketballs (order of magnitude 10⁴); (b) **7.6 m²**; (c) no: 1700 is off by a factor of 10.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "number-sense-lab",
      title: "Estimation Buzzer",
      mission: "Each claim contains a calculated answer. Without a calculator, round the numbers and decide whether the answer is plausible or off by a factor of 10 or more. Aim for 100% accuracy across all 13 claims.",
      challenges: [
        "Go through all 13 claims. What was your accuracy?",
        "For every claim that was way off, name the likely cause: a decimal slip, a unit mix-up or a missing step.",
        "Pick one plausible claim and find its exact answer. How close was the rounded estimate?",
        "Write your own claim that is off by exactly 1000× because of a unit error, and test it on a classmate.",
      ],
      config: { startTab: "buzzer" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-unit-conversions",
    title: "Unit Conversions & Dimensional Analysis",
    teaser: "In 1983 an Air Canada jet ran out of fuel mid-flight because of a units mix-up. Here's the math that prevents it.",
    level: "core",
    tags: ["unit conversions", "dimensional analysis", "rates", "metric", "imperial", "factor-label method", "science"],
    covers: [1],
    whyLearn: [
      {
        q: "How can a unit mistake bring down a plane or a spacecraft?",
        a: "Air Canada's “Gimli Glider” (1983) was fuelled using pounds instead of kilograms and ran dry in flight. NASA's Mars Climate Orbiter (1999) was lost when one team used imperial units and another used metric.",
      },
      {
        q: "How far does a car travel while you glance at your phone?",
        a: "At 100 km/h, a car covers about 27.8 metres every second, so a 2-second glance is more than half a hockey rink with no one watching the road.",
      },
      {
        q: "Is gas cheaper across the border?",
        a: "Only after converting US dollars per gallon to Canadian dollars per litre. Comparing the raw numbers is meaningless.",
      },
    ],
    coreMath: {
      summary:
        "**Dimensional analysis** (the factor-label method) converts units by multiplying by **conversion factors**: fractions equal to 1, like ⟦\\frac{1000\\text{ m}}{1\\text{ km}}⟧. Choose each factor so the unit you want to remove appears on the opposite side (top vs bottom) and cancels. Chain as many factors as needed. Because units cancel just like numbers, checking that the final units are correct is a built-in error check. Area and volume conversions use the factor squared or cubed: ⟦1\\text{ m}^2 = 10\\,000\\text{ cm}^2⟧.",
      formulas: [
        { label: "Conversion factor", latex: tex`\frac{1000\text{ m}}{1\text{ km}} = 1` },
        { label: "km/h to m/s", latex: tex`100\,\tfrac{\text{km}}{\text{h}} \times \tfrac{1000\text{ m}}{1\text{ km}} \times \tfrac{1\text{ h}}{3600\text{ s}} \approx 27.8\,\tfrac{\text{m}}{\text{s}}` },
        { label: "Squared and cubed units", latex: tex`1\text{ m}^3 = (100\text{ cm})^3 = 1\,000\,000\text{ cm}^3 = 1000\text{ L}` },
        { label: "Rate × time", latex: tex`\text{amount} = \text{rate} \times \text{time}` },
      ],
      keyIdeas: [
        "Write units on every number, all the way through.",
        "If the units don't cancel to what you want, the setup is wrong.",
        "Divide by 3.6 to go from km/h to m/s.",
        "Exchange rates are conversion factors too.",
      ],
    },
    civilian: {
      title: "Cross-border gas prices",
      scenario:
        "A station in Buffalo charges US$3.20 per gallon; one in Fort Erie charges C$1.55 per litre. Suppose the exchange rate is C$1.38 per US$1 and 1 US gallon is 3.785 L. Converting: 3.20 US$/gal × 1.38 C$/US$ ÷ 3.785 L/gal ≈ C$1.17 per litre. That's 38¢ less per litre, so a 50 L fill saves about $19, before considering the drive, the border wait and duty rules.",
      figures: [
        { label: "US price", value: "US$3.20/gal" },
        { label: "Converted", value: "≈ C$1.17/L" },
        { label: "Saving on 50 L", value: "≈ $19" },
      ],
      takeaway: "Convert everything into the same units before you compare.",
    },
    careers: [
      { title: "Aircraft Maintenance Engineer", sector: "Aviation", description: "Converts fuel volumes, masses and densities between unit systems; Canadian aviation tightened procedures after the 1983 Gimli Glider incident." },
      { title: "Chemist", sector: "Science", description: "Uses dimensional analysis daily to convert between grams, moles, litres and concentrations when preparing solutions." },
      { title: "Import/Export Coordinator", sector: "Trade", description: "Converts prices, weights and volumes between US and Canadian units and currencies to quote landed costs to customers." },
    ],
    mathInAction: {
      problem:
        "(a) Convert 100 km/h to metres per second. (b) How far does a car at 100 km/h travel during a 2-second glance at a phone? (c) A car uses 7.5 L/100 km. How much will fuel cost for a 450 km trip from Toronto to Ottawa at $1.55 per litre?",
      parts: ["Convert the speed", "Distance in 2 seconds", "Trip fuel cost"],
      steps: [
        { text: "(a) Multiply by factors that cancel km and h.", latex: tex`100\,\tfrac{\text{km}}{\text{h}} \times \tfrac{1000\text{ m}}{1\text{ km}} \times \tfrac{1\text{ h}}{3600\text{ s}} = \tfrac{100\,000}{3600} \approx 27.8\,\tfrac{\text{m}}{\text{s}}` },
        { text: "(b) Distance = rate × time.", latex: tex`27.8\,\tfrac{\text{m}}{\text{s}} \times 2\text{ s} \approx 55.6\text{ m}` },
        { text: "(c) Fuel needed: the consumption rate is per 100 km.", latex: tex`450\text{ km} \times \tfrac{7.5\text{ L}}{100\text{ km}} = 33.75\text{ L}` },
        { text: "Cost of the fuel.", latex: tex`33.75\text{ L} \times \tfrac{\$1.55}{1\text{ L}} \approx \$52.31` },
      ],
      answer: "(a) ≈ **27.8 m/s**; (b) ≈ **55.6 m**, more than half a hockey rink; (c) **33.75 L**, about **$52.31**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "number-sense-lab",
      title: "Unit-Conversion Chains",
      mission: "Each conversion is built as a chain of fractions equal to 1. Pick a conversion, slide the starting value and watch the units cancel and the answer update.",
      challenges: [
        "Find the speed in m/s for 50 km/h (a city street) and 120 km/h. What is the quick rule linking km/h and m/s?",
        "How many seconds old are you? Use the years to seconds chain.",
        "Convert your own height from inches to centimetres and check it against a tape measure.",
        "Using the fuel chain, how much fuel would a car using 12 L/100 km need for the same 450 km trip?",
      ],
      config: { startTab: "units" },
    },
  },
]

export const generalAlgebraTopics: Topic[] = [
  {
    id: "gen-rearranging-formulas",
    title: "Rearranging Formulas: Make Any Variable the Subject",
    teaser: "One skill, used in every course and every science: solve the formula for the thing you actually need.",
    level: "core",
    tags: ["rearranging formulas", "isolating variables", "inverse operations", "literal equations", "physics", "finance", "all courses"],
    covers: [3],
    whyLearn: [
      {
        q: "Why memorize one formula instead of four?",
        a: "I = Prt contains four formulas in one. Once you can rearrange, you can solve for P, r or t without looking anything up.",
      },
      {
        q: "How do ride-share apps quote a maximum distance for your budget?",
        a: "They take the fare formula F = base + rate × distance and solve it for distance. That's rearranging.",
      },
      {
        q: "Is this used after high school?",
        a: "Constantly: physics (solve d = vt + ½at² for a), chemistry (PV = nRT for T), finance (A = P(1 + i)ⁿ for n) and spreadsheets all depend on it.",
      },
    ],
    coreMath: {
      summary:
        "A formula is an equation with several variables. To make one variable the **subject**, undo the operations around it in **reverse order** using **inverse operations**, doing the same thing to both sides: subtraction undoes addition, division undoes multiplication, square roots undo squares, logarithms undo exponents. Work outward from the target like peeling layers. If the target appears in more than one term, collect those terms and factor it out. Check the result by substituting numbers.",
      formulas: [
        { label: "Linear formula", latex: tex`F = 1.8C + 32 \;\Rightarrow\; C = \frac{F - 32}{1.8}` },
        { label: "Product formula", latex: tex`I = Prt \;\Rightarrow\; r = \frac{I}{Pt}` },
        { label: "Squared variable", latex: tex`V = \pi r^2 h \;\Rightarrow\; r = \sqrt{\frac{V}{\pi h}}` },
        { label: "Exponent variable", latex: tex`A = P(1+i)^n \;\Rightarrow\; n = \frac{\log(A/P)}{\log(1+i)}` },
      ],
      keyIdeas: [
        "Undo addition/subtraction before multiplication/division (reverse BEDMAS).",
        "Whatever you do to one side, do to the whole other side.",
        "Watch restrictions: you can't divide by a variable that might be 0.",
        "Always test with numbers that you know satisfy the original formula.",
      ],
    },
    civilian: {
      title: "How far can $20 take you?",
      scenario:
        "A ride-share fare in your city is modelled as F = 2.50 + 1.20d, where d is the distance in kilometres. You have $20. Subtract the $2.50 base fare to get 17.50 = 1.20d, then divide by 1.20: d = 17.50 ÷ 1.20 ≈ 14.6 km. The rearranged formula d = (F − 2.50) ÷ 1.20 now answers the question for any budget: $10 gets you about 6.3 km and $35 about 27.1 km.",
      figures: [
        { label: "Fare formula", value: "F = 2.50 + 1.20d" },
        { label: "Rearranged", value: "d = (F − 2.50) ÷ 1.20" },
        { label: "Distance for $20", value: "≈ 14.6 km" },
      ],
      takeaway: "Rearrange once, then answer every version of the question.",
    },
    careers: [
      { title: "Mechanical Engineer", sector: "Engineering", description: "Rearranges stress, energy and fluid-flow formulas to solve for whichever dimension or material property a design needs." },
      { title: "Pharmacist", sector: "Health Care", description: "Rearranges concentration formulas (C = m ÷ V) to find the volume of a solution that delivers a prescribed dose." },
      { title: "Financial Planner", sector: "Finance", description: "Solves the compound-interest formula for the rate or the time needed to reach a client's savings goal." },
    ],
    mathInAction: {
      problem:
        "(a) Rearrange ⟦F = 1.8C + 32⟧ to make ⟦C⟧ the subject, and convert 77 °F. (b) Rearrange ⟦d = vt + \\tfrac12at^2⟧ for ⟦a⟧, then find ⟦a⟧ when ⟦d = 100⟧ m, ⟦v = 10⟧ m/s and ⟦t = 5⟧ s. (c) How much must be invested now at 4% per year compounded annually to have $10 000 in 5 years?",
      parts: ["Temperature", "Acceleration", "Present value"],
      steps: [
        { text: "(a) Subtract 32, then divide by 1.8.", latex: tex`C = \frac{F - 32}{1.8} = \frac{77 - 32}{1.8} = 25\,^\circ\text{C}` },
        { text: "(b) Subtract ⟦vt⟧, multiply by 2, divide by ⟦t^2⟧.", latex: tex`a = \frac{2(d - vt)}{t^2}` },
        { text: "Substitute.", latex: tex`a = \frac{2(100 - 50)}{25} = 4\text{ m/s}^2` },
        { text: "(c) Divide ⟦A = P(1+i)^n⟧ by ⟦(1+i)^n⟧.", latex: tex`P = \frac{A}{(1+i)^n} = \frac{10\,000}{1.04^5} \approx \$8219.27` },
      ],
      answer: "(a) ⟦C = \\frac{F-32}{1.8}⟧, so 77 °F = **25 °C**; (b) ⟦a = \\frac{2(d - vt)}{t^2}⟧ = **4 m/s²**; (c) invest about **$8219.27**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "algebra-lab",
      title: "Formula Rearranger",
      mission: "Pick a real formula from science or finance, choose the variable to isolate, and reveal the inverse operations one step at a time. Then check the rearranged formula with real numbers.",
      challenges: [
        "Before revealing, write your own steps to isolate C in F = 1.8C + 32. Did you match?",
        "In the compound-interest formula, isolate n. Which inverse operation undoes an exponent?",
        "In V = πr²h, why does isolating r need a square root, and why do we keep only the positive root?",
        "Pick any formula from your science class and rearrange it for a different variable.",
      ],
      config: { startTab: "rearrange" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-algebra-mistakes",
    title: "The Most Common Algebra Mistakes (and How to Catch Them)",
    teaser: "Is (a + b)² = a² + b²? Plug in 3 and 4 and you'll never write it again.",
    level: "core",
    tags: ["common errors", "expanding", "distributive property", "exponent laws", "counterexamples", "checking", "algebra"],
    covers: [0, 1],
    whyLearn: [
      {
        q: "Why do the same algebra mistakes appear in every grade?",
        a: "They come from over-generalizing patterns that work in some cases, like distributing a square or cancelling terms. Knowing the top mistakes is the fastest way to stop making them.",
      },
      {
        q: "How can you check algebra without an answer key?",
        a: "Substitute a simple number. If both sides of your step disagree for x = 2, the step is wrong. It takes 10 seconds.",
      },
      {
        q: "Do these mistakes matter outside math class?",
        a: "Yes. A 20% discount followed by a 10% discount is 28% off, not 30%. The same “just add them” instinct costs money and marks.",
      },
    ],
    coreMath: {
      summary:
        "Most algebra errors come from applying a rule where it doesn't hold. Exponents and roots distribute over **multiplication** but not **addition**: ⟦(ab)^2 = a^2b^2⟧, but ⟦(a+b)^2 = a^2 + 2ab + b^2⟧. You may cancel common **factors**, never **terms**. A negative sign or coefficient in front of a bracket multiplies **every** term inside. Logarithms turn products into sums, not sums into sums. Dividing both sides by a variable can lose a solution. The universal check is **substitution**: one counterexample proves a rule false.",
      formulas: [
        { label: "Square of a sum", latex: tex`(a+b)^2 = a^2 + 2ab + b^2 \neq a^2 + b^2` },
        { label: "Cancel factors, not terms", latex: tex`\frac{2x + 6}{2} = x + 3 \neq x + 6` },
        { label: "Distribute the negative", latex: tex`-(a - b) = -a + b` },
        { label: "Product law for logs", latex: tex`\log a + \log b = \log(ab) \neq \log(a+b)` },
      ],
      keyIdeas: [
        "Test every new rule with small numbers like 2 and 3.",
        "Factor first, then cancel.",
        "Move terms by subtracting from both sides, not by “switching sides and signs” without thinking.",
        "Percent changes multiply; they don't add.",
      ],
    },
    civilian: {
      title: "Stacked discounts",
      scenario:
        "A store advertises 20% off a $100 jacket, plus an extra 10% off at the register. Many shoppers assume that's 30% off ($70). In reality the second discount applies to the reduced price: $100 × 0.80 = $80, then $80 × 0.90 = $72. The combined multiplier is 0.80 × 0.90 = 0.72, which is 28% off. It's the same error as writing (a + b)² = a² + b²: treating a multiplication pattern as if it were addition.",
      figures: [
        { label: "Assumed price", value: "$70" },
        { label: "Actual price", value: "$72" },
        { label: "Real discount", value: "28%" },
      ],
      takeaway: "When in doubt, plug in numbers and check.",
    },
    careers: [
      { title: "Math Teacher", sector: "Education", description: "Diagnoses the misconception behind each error so a student fixes the idea, not just the answer." },
      { title: "Quality Assurance Tester", sector: "Tech", description: "Tests software with carefully chosen inputs to find the one case where a formula or rule breaks, the same idea as a counterexample." },
      { title: "Retail Pricing Analyst", sector: "Retail", description: "Computes the true effect of stacked discounts, coupons and taxes so promotions don't accidentally sell items below cost." },
    ],
    mathInAction: {
      problem:
        "A student claims: (i) ⟦(x+3)^2 = x^2 + 9⟧, (ii) ⟦\\frac{2x+6}{2} = x + 6⟧, (iii) ⟦\\sqrt{16+9} = 4 + 3⟧. (a) Disprove each claim with a counterexample or a calculation. (b) Write the correct version of (i) and (ii).",
      parts: ["Test each claim", "Correct the rules"],
      steps: [
        { text: "(i) Let ⟦x = 2⟧.", latex: tex`(2+3)^2 = 25 \quad\text{but}\quad 2^2 + 9 = 13` },
        { text: "(ii) Let ⟦x = 1⟧.", latex: tex`\frac{2(1)+6}{2} = 4 \quad\text{but}\quad 1 + 6 = 7` },
        { text: "(iii) Evaluate both sides.", latex: tex`\sqrt{25} = 5 \quad\text{but}\quad 4 + 3 = 7` },
        { text: "(b) Expand properly and factor before cancelling.", latex: tex`(x+3)^2 = x^2 + 6x + 9, \qquad \frac{2x+6}{2} = \frac{2(x+3)}{2} = x + 3` },
        { text: "Check the corrections with ⟦x = 2⟧: ⟦4 + 12 + 9 = 25⟧ ✓ and ⟦(4+6) \\div 2 = 5 = 2 + 3⟧ ✓." },
      ],
      answer: "(a) Each claim fails a numerical test (25 ≠ 13, 4 ≠ 7, 5 ≠ 7); (b) ⟦(x+3)^2 = x^2 + 6x + 9⟧ and ⟦\\frac{2x+6}{2} = x + 3⟧.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "algebra-lab",
      title: "Algebra Myth Buster",
      mission: "Eight rules students often write: some are true, most are myths. Change a and b to test each one numerically, then mark it as always true or a myth and read the correct version.",
      challenges: [
        "Judge all eight rules. How many did you get right on the first try?",
        "Try every slider setting you like: can (a + b)² ever equal a² + b² when a and b are positive? Use the 2ab term to explain.",
        "Explain why one agreeing example can't prove a rule, but one disagreeing example can disprove it.",
        "Write a ninth myth you've seen in your own work, and a numerical test that busts it.",
      ],
      config: { startTab: "myths" },
    },
  },
]
