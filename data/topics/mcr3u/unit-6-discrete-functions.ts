import type { Topic } from "../../../types/curriculum"

const tex = String.raw

const unit6: Topic[] = [
  {
    id: "mcr3u-annuities-future-value",
    title: "Ordinary Simple Annuities & Future Value",
    teaser: "How can saving $100 a month from age 16 to 25 beat saving $100 a month from 26 to 65?",
    level: "core",
    tags: ["annuity", "future value", "present value", "geometric series", "compound interest", "RRSP", "TFSA", "retirement"],
    covers: [3, 4],
    migratedFrom: "Annuities & Present Value",
    whyLearn: [
      {
        q: "How can 10 years of saving beat 40 years of saving?",
        a: "Each deposit in an annuity compounds for a different length of time. Early deposits get decades of growth, which can outweigh four times as many late deposits.",
      },
      {
        q: "If you win a $100M lottery paid over 30 years, why is the lump sum only about $60M?",
        a: "Future payments are worth less today. The present value of an annuity discounts every payment back to now, and the lump sum is that present value.",
      },
      {
        q: "How do banks calculate a car-loan payment?",
        a: "A loan is an annuity in reverse: the present value of all your payments must equal the amount borrowed. Solve the annuity formula for R.",
      },
    ],
    coreMath: {
      summary:
        "An **ordinary simple annuity** is a series of equal payments made at the **end** of each period, where payments and compounding happen at the same frequency. Its **future value** is the sum of each payment's compound amount, which is a **geometric series** with common ratio ⟦(1 + i)⟧. The **present value** is what that stream of future payments is worth today.",
      formulas: [
        { label: "Future value as a geometric series", latex: tex`FV = R + R(1+i) + R(1+i)^2 + \cdots + R(1+i)^{n-1}` },
        { label: "Future value of an annuity", latex: tex`FV = R\left[\frac{(1 + i)^{n} - 1}{i}\right]` },
        { label: "Present value of an annuity", latex: tex`PV = R\left[\frac{1 - (1 + i)^{-n}}{i}\right]` },
        { label: "Rate and periods", latex: tex`i = \frac{\text{annual rate}}{\text{payments per year}}, \qquad n = \text{payments per year} \times \text{years}` },
      ],
      keyIdeas: [
        "The first payment compounds for ⟦n - 1⟧ periods and the last for 0: that's why the series starts at ⟦R⟧.",
        "Total interest = FV − (total of all payments).",
        "A lump sum left alone after the annuity ends keeps compounding with ⟦A = P(1+i)^n⟧.",
        "Solve for ⟦R⟧ by rearranging: ⟦R = \\dfrac{FV \\cdot i}{(1+i)^n - 1}⟧.",
      ],
    },
    civilian: {
      title: "Priya vs Marcus: the early-saver showdown",
      scenario:
        "Priya puts $100/month into a TFSA from 16 to 25 (120 payments) at 7%/yr compounded monthly, then stops: ⟦FV = 100\\left[\\tfrac{(1.005833)^{120} - 1}{0.005833}\\right] \\approx \\$17\\,308⟧. That lump sum compounds for 39 more years to ⟦\\approx \\$263\\,000⟧ by 65. Marcus starts at 26 and invests $100/month for 39 years (468 payments): ⟦FV \\approx \\$243\\,600⟧. Priya put in $12 000, Marcus $46 800, yet Priya ends up ahead.",
      figures: [
        { label: "Priya invests", value: "$12 000" },
        { label: "Marcus invests", value: "$46 800" },
        { label: "At 65 (7%)", value: "Priya ≈ $263k · Marcus ≈ $244k" },
      ],
      takeaway: "In an annuity, *when* you pay matters more than *how much* you pay. Early deposits buy the most compounding time.",
    },
    careers: [
      { title: "Certified Financial Planner", sector: "Finance", description: "Builds RRSP/TFSA/RESP projections with annuity formulas to show families exactly what monthly savings will fund retirement or tuition." },
      { title: "Pension Actuary", sector: "Insurance & Pensions", description: "Uses present-value annuity formulas to calculate how much a pension plan must hold today to pay retirees for decades." },
      { title: "Mortgage Specialist", sector: "Banking", description: "Solves the present-value annuity formula for the payment R on 25-year mortgages and shows how rate changes affect affordability." },
    ],
    mathInAction: {
      problem:
        "Jordan wants $25 000 for a university program in 5 years. A high-interest savings account pays 4.2%/yr compounded monthly. (a) What monthly deposit (made at the end of each month) is needed? (b) How much of the $25 000 is interest? (c) If Jordan already has $3000 to deposit today, what new monthly deposit is needed?",
      parts: ["Monthly deposit", "Interest earned", "Deposit with a $3000 head start"],
      steps: [
        { text: "Identify the values: ⟦FV = 25\\,000⟧, ⟦i = 0.042/12 = 0.0035⟧, ⟦n = 60⟧.", latex: tex`(1.0035)^{60} \approx 1.23323` },
        { text: "Rearrange the FV formula for ⟦R⟧.", latex: tex`R = \frac{25\,000(0.0035)}{1.23323 - 1} = \frac{87.5}{0.23323} \approx \$375.17` },
        { text: "Interest = FV − total deposits.", latex: tex`25\,000 - 60(375.17) = 25\,000 - 22\,510.20 = \$2489.80` },
        { text: "(c) The $3000 grows on its own for 60 months.", latex: tex`3000(1.0035)^{60} \approx \$3699.68` },
        { text: "The annuity now only needs to cover the rest.", latex: tex`R = \frac{(25\,000 - 3699.68)(0.0035)}{0.23323} \approx \$319.65` },
      ],
      answer: "(a) About **$375.17/month**; (b) about **$2489.80** is interest; (c) about **$319.65/month** with the $3000 head start.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "compound-interest-lab",
      title: "Annuity Race: Start Early vs Late",
      mission: "Both savers deposit the same amount every month, but at different stages of life. Find out how strongly the annuity formula rewards starting early.",
      challenges: [
        "At $100/month and 7%, record both totals at 65. Do they match the civilian scenario?",
        "Find the smallest annual return at which Priya still beats Marcus.",
        "Switch to Simple vs Compound. Set $0 start, $375/month, 4.25% (the closest setting to 4.2%), 5 years, monthly compounding. Does it reach about $25 000 (the worked problem)?",
        "Explain why the curves are geometric series, using the words 'common ratio'.",
      ],
      config: { startTab: "early-vs-late" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-recursive-explicit-sequences",
    title: "Sequences: Recursive vs Explicit Formulas",
    teaser: "How can a spreadsheet predict a bouncing ball, a savings plan and a rabbit population with one rule each?",
    level: "core",
    tags: ["sequences", "recursive formula", "explicit formula", "general term", "arithmetic sequence", "geometric sequence", "spreadsheets"],
    covers: [0],
    whyLearn: [
      {
        q: "Why do spreadsheets use “previous cell” formulas?",
        a: "A recursive formula like ⟦t_n = t_{n-1} + 25⟧ says “take the last value and add 25”. That's exactly what a spreadsheet does when cell B3 = B2 + 25, which is how budgets and savings trackers are built.",
      },
      {
        q: "When is an explicit formula better?",
        a: "To find the 500th term, a recursive rule needs all 499 before it. An explicit formula ⟦t_n = 100 + 25(n - 1)⟧ jumps straight there: ⟦t_{500} = 12\\,575⟧.",
      },
      {
        q: "How do you know which kind of pattern you have?",
        a: "Check differences and ratios. A constant difference means arithmetic (linear growth). A constant ratio means geometric (exponential growth). The type of pattern decides the formula.",
      },
    ],
    coreMath: {
      summary:
        "A **sequence** is an ordered list of terms ⟦t_1, t_2, t_3, \\dots⟧, which is a function with domain ⟦\\mathbb{N}⟧. An **explicit formula** gives ⟦t_n⟧ directly from n. A **recursive formula** gives the first term(s) and a rule linking each term to the ones before it. **Arithmetic** sequences have a common difference d: ⟦t_n = a + (n - 1)d⟧. **Geometric** sequences have a common ratio r: ⟦t_n = ar^{n-1}⟧. Some sequences, like Fibonacci, are easiest to describe recursively.",
      formulas: [
        { label: "Arithmetic", latex: tex`t_n = a + (n - 1)d \qquad t_1 = a,\ t_n = t_{n-1} + d` },
        { label: "Geometric", latex: tex`t_n = ar^{n-1} \qquad t_1 = a,\ t_n = r\,t_{n-1}` },
        { label: "Fibonacci (recursive)", latex: tex`t_1 = t_2 = 1,\quad t_n = t_{n-1} + t_{n-2}` },
      ],
      keyIdeas: [
        "Arithmetic sequences are discrete linear functions; geometric ones are discrete exponential functions.",
        "To find n for a given term, set the explicit formula equal to it and solve.",
        "A recursive formula always needs a starting value.",
        "Graph a sequence as separate dots, not a connected line.",
      ],
    },
    civilian: {
      title: "Two ways to track savings",
      scenario:
        "You have $100 saved and add $25 every week. Recursively: ⟦t_1 = 100⟧, ⟦t_n = t_{n-1} + 25⟧, which is how you'd fill a spreadsheet column. Explicitly: ⟦t_n = 100 + 25(n - 1)⟧. When do you reach $1000 for a used laptop? ⟦100 + 25(n - 1) = 1000⟧ gives n = 37, so in week 37. With the recursive rule you'd have to fill 37 rows; the explicit formula gets there in one line.",
      figures: [
        { label: "Recursive", value: "tₙ = tₙ₋₁ + 25" },
        { label: "Explicit", value: "tₙ = 100 + 25(n − 1)" },
        { label: "$1000 reached", value: "week 37" },
      ],
      takeaway: "Recursive rules describe the process; explicit rules let you jump to any term.",
    },
    careers: [
      { title: "Financial Analyst", sector: "Finance", description: "Builds spreadsheet models where each month's balance is defined recursively from the previous month." },
      { title: "Computer Programmer", sector: "Tech", description: "Writes loops and recursive functions, choosing between step-by-step rules and direct formulas for speed." },
      { title: "Wildlife Biologist", sector: "Environment", description: "Models animal populations year by year with recursive rules that include births, deaths and harvests." },
    ],
    mathInAction: {
      problem:
        "(a) For 7, 11, 15, 19, …, write a recursive and an explicit formula, then find ⟦t_{50}⟧.\n(b) For 3, 6, 12, 24, …, write both formulas. Which term is 3072?\n(c) Write the first six terms of ⟦t_1 = 2,\\ t_n = 3t_{n-1} - 1⟧.",
      parts: ["Arithmetic", "Geometric", "Recursive rule"],
      steps: [
        { text: "(a) d = 4, a = 7.", latex: tex`t_1 = 7,\ t_n = t_{n-1} + 4 \qquad t_n = 7 + 4(n - 1) = 4n + 3` },
        { text: "Find the 50th term.", latex: tex`t_{50} = 4(50) + 3 = 203` },
        { text: "(b) r = 2, a = 3.", latex: tex`t_1 = 3,\ t_n = 2t_{n-1} \qquad t_n = 3(2)^{n-1}` },
        { text: "Solve for n.", latex: tex`3(2)^{n-1} = 3072 \Rightarrow 2^{n-1} = 1024 = 2^{10} \Rightarrow n = 11` },
        { text: "(c) Apply the rule repeatedly.", latex: tex`2,\ 5,\ 14,\ 41,\ 122,\ 365` },
      ],
      answer: "(a) **tₙ = tₙ₋₁ + 4**, **tₙ = 4n + 3**, **t₅₀ = 203**. (b) **tₙ = 2tₙ₋₁**, **tₙ = 3(2)ⁿ⁻¹**; 3072 is **term 11**. (c) **2, 5, 14, 41, 122, 365**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Sequence Dot Plotter",
      mission: "The blue dots are an arithmetic sequence and the orange dots a geometric one. Change the first term, difference and ratio and watch straight-line dots versus curving dots.",
      challenges: [
        "Set a = 7 and d = 4. Read off the 10th blue dot. Does 4n + 3 agree?",
        "Set b = 3 and R = 2. Which dot reaches 3072?",
        "Make the geometric sequence shrink toward 0. What values of R do that?",
        "Find settings where the geometric dots start below the arithmetic dots but overtake them. At which n?",
      ],
      expressions: [
        { id: "a", latex: "a=7", slider: { min: -20, max: 50, step: 1 } },
        { id: "d", latex: "d=4", slider: { min: -10, max: 20, step: 1 } },
        { id: "b", latex: "b=3", slider: { min: 1, max: 20, step: 1 } },
        { id: "R", latex: "R=2", slider: { min: 0.2, max: 2.5, step: 0.1 } },
        { id: "N", latex: "N=\\left[1,2,...,15\\right]" },
        { id: "ar", latex: "\\left(N,a+\\left(N-1\\right)d\\right)", color: "blue", label: "arithmetic" },
        { id: "geo", latex: "\\left(N,b\\cdot R^{N-1}\\right)", color: "orange", label: "geometric" },
      ],
      bounds: { left: -1, right: 16, bottom: -20, top: 250 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-arithmetic-geometric-series",
    title: "Arithmetic & Geometric Series, Sigma Notation & Pascal's Triangle",
    teaser: "One job offer gives $2000 raises; another gives 7% raises. Which pays more over a career?",
    level: "core",
    tags: ["series", "arithmetic series", "geometric series", "sigma notation", "Pascal's triangle", "partial sums", "salary"],
    covers: [1, 2],
    migratedFrom: "Arithmetic Sequences & Series",
    whyLearn: [
      {
        q: "Which job offer is really worth more?",
        a: "Offer A: $50 000 plus $2000 a year. Offer B: $40 000 plus 7% a year. B's salary passes A's in year 8, but B's total earnings only pass A's in year 14. Adding up the whole series is what tells you the truth.",
      },
      {
        q: "How far does a bouncing ball travel in total?",
        a: "A ball dropped from 4 m that rebounds to 75% of its height travels about 26.2 m by its 10th bounce. The rebound heights form a geometric series.",
      },
      {
        q: "What's Pascal's triangle good for?",
        a: "Each row lists the coefficients for expanding ⟦(a + b)^n⟧ and counts paths and combinations. Row 5 (1, 5, 10, 10, 5, 1) gives ⟦(x + 1)^5⟧ instantly.",
      },
    ],
    coreMath: {
      summary:
        "A **series** is the sum of the terms of a sequence. For an **arithmetic series**, ⟦S_n = \\frac{n}{2}(2a + (n - 1)d)⟧ (Gauss's trick: pair the first and last terms). For a **geometric series**, ⟦S_n = \\frac{a(r^n - 1)}{r - 1}⟧, ⟦r \\ne 1⟧. **Sigma notation** ⟦\\sum_{k=1}^{n} t_k⟧ writes a series compactly. **Pascal's triangle** is built recursively: each entry is the sum of the two above it, and row n gives the coefficients of ⟦(a + b)^n⟧.",
      formulas: [
        { label: "Arithmetic series", latex: tex`S_n = \frac{n}{2}\big(2a + (n - 1)d\big) = \frac{n}{2}(t_1 + t_n)` },
        { label: "Geometric series", latex: tex`S_n = \frac{a(r^n - 1)}{r - 1},\quad r \ne 1` },
        { label: "Sigma notation", latex: tex`\sum_{k=1}^{20} (3k + 2) = 5 + 8 + \dots + 62 = 670` },
        { label: "Pascal's triangle", latex: tex`(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4` },
      ],
      keyIdeas: [
        "Find n first (the number of terms), then use the sum formula.",
        "A geometric series with |r| < 1 grows toward a limit; with r > 1 it grows without bound.",
        "In sigma notation, substitute k = 1 for the first term and the top value for the last.",
        "Entries in Pascal's triangle are symmetric and the row sums are powers of 2.",
      ],
    },
    civilian: {
      title: "Comparing two career offers",
      scenario:
        "Offer A pays $50 000 the first year with a $2000 raise each year (arithmetic). Offer B pays $40 000 with a 7% raise each year (geometric). Over 20 years: ⟦S_A = \\frac{20}{2}(100\\,000 + 19 \\times 2000) = \\$1\\,380\\,000⟧ and ⟦S_B = \\frac{40\\,000(1.07^{20} - 1)}{0.07} \\approx \\$1\\,639\\,820⟧. B's yearly salary passes A's in year 8, but B's running total doesn't pass A's until year 14. If you'd leave after 10 years, A is the better deal.",
      figures: [
        { label: "Offer A, 20 yrs", value: "$1 380 000" },
        { label: "Offer B, 20 yrs", value: "≈ $1 639 820" },
        { label: "B's total passes A's", value: "year 14" },
      ],
      takeaway: "Compare total earnings with series sums, not just next year's salary.",
    },
    careers: [
      { title: "Human Resources Compensation Analyst", sector: "Business", description: "Compares salary structures by summing raises over many years to design fair, competitive pay." },
      { title: "Pension Actuary", sector: "Insurance", description: "Sums geometric series of indexed pension payments to calculate how much a plan must hold today." },
      { title: "Software Engineer", sector: "Tech", description: "Uses series sums to analyse how many operations nested loops perform and how algorithms scale." },
    ],
    mathInAction: {
      problem:
        "(a) Evaluate ⟦\\sum_{k=1}^{20} (3k + 2)⟧.\n(b) Find the sum of the geometric series 2 + 4 + 8 + … + 128.\n(c) A ball is dropped from 4 m and rebounds to 75% of its previous height each time. Find the total vertical distance travelled when it hits the ground for the 10th time.\n(d) Use Pascal's triangle to expand ⟦(x + 2)^4⟧.",
      parts: ["Sigma notation", "Geometric series", "Bouncing ball", "Pascal's triangle"],
      steps: [
        { text: "(a) First term 5, last term 62, n = 20.", latex: tex`S_{20} = \frac{20}{2}(5 + 62) = 670` },
        { text: "(b) a = 2, r = 2. 128 = 2 · 2⁶, so n = 7.", latex: tex`S_7 = \frac{2(2^7 - 1)}{2 - 1} = 254` },
        { text: "(c) The first drop is 4 m. Before the 10th hit there are 9 rebounds, each travelled up and down.", latex: tex`D = 4 + 2\cdot\frac{3(1 - 0.75^9)}{1 - 0.75} \approx 4 + 22.2 = 26.2 \text{ m}` },
        { text: "(d) Row 4 of Pascal's triangle: 1, 4, 6, 4, 1.", latex: tex`x^4 + 4x^3(2) + 6x^2(4) + 4x(8) + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16` },
      ],
      answer: "(a) **670**. (b) **254**. (c) About **26.2 m**. (d) **x⁴ + 8x³ + 24x² + 32x + 16**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "amortization-xray",
      title: "Money X-Ray: Salary Showdown",
      mission: "Compare an arithmetic raise with a percentage raise. The chart shows total earnings (the series sums), and the stats show when each offer pulls ahead.",
      challenges: [
        "With the defaults, check that B's salary passes A's in year 8 but B's total only passes in year 14.",
        "Lower B's raise to 5%. Does B ever catch up within 40 years?",
        "Find the smallest percentage raise that lets B's total pass A's within 10 years.",
        "Set A's raise to $0. What kind of series is A's total now?",
      ],
      config: { startTab: "salary" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-loans-mortgages",
    title: "Loans, Mortgages & Amortization",
    teaser: "How much interest do you really pay on a $400 000 mortgage, and how can you cut it by $64 000?",
    level: "core",
    tags: ["mortgage", "amortization", "present value", "loans", "semi-annual compounding", "interest", "financial literacy"],
    covers: [4],
    migratedFrom: "Mortgages & Amortization",
    whyLearn: [
      {
        q: "Why does a $400 000 house cost so much more than $400 000?",
        a: "At 4.8% over 25 years, the monthly payment is about $2281, and total interest is about $284 000. You pay for the house about 1.7 times over.",
      },
      {
        q: "Why do early mortgage payments barely reduce what you owe?",
        a: "Interest is charged on the balance. In month 1, about $1584 of a $2281 payment is interest and only $697 goes to the loan. As the balance drops, the split slowly flips.",
      },
      {
        q: "What's the fastest way to save on a loan?",
        a: "Pay it off faster. Shortening the same mortgage from 25 to 20 years raises the payment by about $304 a month but saves about $64 000 in interest.",
      },
    ],
    coreMath: {
      summary:
        "A loan repaid with equal payments is an **ordinary annuity**: the amount borrowed is its **present value** ⟦PV = R\\cdot\\frac{1 - (1 + i)^{-n}}{i}⟧, so the payment is ⟦R = \\frac{PV \\cdot i}{1 - (1 + i)^{-n}}⟧. An **amortization table** splits each payment into interest (⟦i \\times⟧ balance) and principal (the rest). In Canada, fixed-rate mortgages are compounded **semi-annually** by law but paid monthly, so first find the equivalent monthly rate ⟦i = (1 + \\tfrac{r}{2})^{1/6} - 1⟧.",
      formulas: [
        { label: "Present value of a loan", latex: tex`PV = R\cdot\frac{1 - (1 + i)^{-n}}{i}` },
        { label: "Payment", latex: tex`R = \frac{PV\cdot i}{1 - (1 + i)^{-n}}` },
        { label: "Canadian mortgage monthly rate", latex: tex`i = \left(1 + \frac{r}{2}\right)^{1/6} - 1` },
        { label: "Interest in a period", latex: tex`\text{interest} = i \times \text{balance},\quad \text{principal} = R - \text{interest}` },
      ],
      keyIdeas: [
        "Total interest = (payment × number of payments) − amount borrowed.",
        "Payments and compounding periods must match, or you need an equivalent rate.",
        "Extra payments go straight to principal, so they save interest on every later month.",
        "A longer amortization lowers the payment but raises the total interest.",
      ],
    },
    civilian: {
      title: "A first home in Ontario",
      scenario:
        "A couple borrows $400 000 at 4.8% compounded semi-annually, amortized over 25 years. Monthly rate: ⟦i = 1.024^{1/6} - 1 \\approx 0.396\\%⟧. Payment: ⟦R = \\frac{400\\,000(0.00396)}{1 - 1.00396^{-300}} \\approx \\$2281.09⟧. Total paid ≈ $684 327, so interest ≈ $284 327. Over 20 years instead, the payment is about $2585.48 and interest about $220 516, saving roughly $63 811.",
      figures: [
        { label: "Payment (25 yrs)", value: "≈ $2281.09/month" },
        { label: "Total interest", value: "≈ $284 327" },
        { label: "Saved with 20 yrs", value: "≈ $63 811" },
      ],
      takeaway: "The amortization period is one of the biggest money decisions you'll ever make.",
    },
    careers: [
      { title: "Mortgage Specialist", sector: "Banking", description: "Calculates payments for different rates and amortization periods and shows clients how much interest each option costs." },
      { title: "Credit Counsellor", sector: "Non-Profit / Finance", description: "Builds repayment plans for car loans, credit cards and student debt using present-value formulas." },
      { title: "Real Estate Agent", sector: "Real Estate", description: "Estimates monthly costs for buyers so they can tell which homes they can actually afford." },
    ],
    mathInAction: {
      problem:
        "A $400 000 mortgage is at 4.8% compounded semi-annually, with monthly payments over 25 years.\n(a) Find the equivalent monthly interest rate.\n(b) Find the monthly payment.\n(c) Find the total interest paid.\n(d) How much of the first payment is interest, and how much reduces the principal?",
      parts: ["Monthly rate", "Payment", "Total interest", "First payment split"],
      steps: [
        { text: "(a) Two semi-annual periods a year at 2.4% each; 6 months per period.", latex: tex`i = (1.024)^{1/6} - 1 \approx 0.0039606` },
        { text: "(b) n = 25 × 12 = 300 payments.", latex: tex`R = \frac{400\,000(0.0039606)}{1 - (1.0039606)^{-300}} \approx \$2281.09` },
        { text: "(c) Total paid minus amount borrowed.", latex: tex`300(2281.09) - 400\,000 \approx \$284\,327` },
        { text: "(d) Interest on the starting balance.", latex: tex`400\,000 \times 0.0039606 \approx \$1584.23` },
        { text: "Principal is the rest of the payment.", latex: tex`2281.09 - 1584.23 = \$696.86` },
      ],
      answer: "(a) **≈ 0.396%** per month. (b) **≈ $2281.09**. (c) **≈ $284 327**. (d) **$1584.23 interest**, **$696.86 principal**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "amortization-xray",
      title: "Money X-Ray: Mortgage",
      mission: "Set up a mortgage and watch the balance fall, slowly at first, then faster. Add extra monthly payments and see how much interest you save.",
      challenges: [
        "Set $400 000 at 4.80% over 25 years. Does the payment match the worked solution?",
        "Change the amortization to 20 years. How much interest is saved?",
        "Go back to 25 years and add $200 a month extra. How many years sooner is it paid off?",
        "Raise the rate from 4.8% to 6.8%. How much more is the total interest?",
      ],
      config: { startTab: "mortgage" },
    },
  },
]

const UNIT6_ORDER = [
  "mcr3u-recursive-explicit-sequences",
  "mcr3u-arithmetic-geometric-series",
  "mcr3u-annuities-future-value",
  "mcr3u-loans-mortgages",
]

export const mcr3uUnit6Topics: Topic[] = [...unit6].sort(
  (a, b) => UNIT6_ORDER.indexOf(a.id) - UNIT6_ORDER.indexOf(b.id),
)
