import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const generalFinanceTopics: Topic[] = [
  {
    id: "gen-credit-card-debt",
    title: "Credit Cards & the Minimum-Payment Trap",
    teaser: "A $1500 laptop on a credit card, paid off at $50 a month, really costs about $2145.",
    level: "core",
    tags: ["credit cards", "interest", "debt", "minimum payments", "APR", "amortization", "financial literacy"],
    covers: [1, 0],
    whyLearn: [
      {
        q: "Why do credit cards advertise low minimum payments?",
        a: "Because small payments keep you in debt longer and the card earns more interest. A $1500 balance at about 21% takes 43 months at $50/month and costs about $645 in interest.",
      },
      {
        q: "How much do you save by paying more each month?",
        a: "Paying $150 instead of $50 on that same balance clears it in 12 months and cuts the interest from about $645 to about $163.",
      },
      {
        q: "Is a credit card ever free?",
        a: "Yes: pay the full statement balance by the due date and most cards charge no interest on purchases. The trap is carrying a balance.",
      },
    ],
    coreMath: {
      summary:
        "Credit cards quote an **annual percentage rate (APR)**, but interest is charged on the remaining balance in each billing period, roughly ⟦\\text{APR} \\div 12⟧ per month. Each month: new balance = old balance + interest − payment. Early payments go mostly to interest; the amount that reduces the debt (the principal) grows over time. If the payment is not more than the monthly interest, the balance never falls. The same structure governs car loans, student loans and mortgages (amortization).",
      formulas: [
        { label: "Monthly rate", latex: tex`i = \frac{\text{APR}}{12}` },
        { label: "Balance recursion", latex: tex`B_{n+1} = B_n(1 + i) - M` },
        { label: "First month's interest", latex: tex`I_1 = B_0 \cdot i` },
        { label: "Payment that never pays off", latex: tex`M \le B_0\, i \;\Rightarrow\; \text{balance never decreases}` },
      ],
      keyIdeas: [
        "Pay the full statement balance whenever you can.",
        "Payments above the minimum go straight to principal and save the most interest.",
        "Cash advances usually start charging interest immediately.",
        "Total cost = price + all interest paid.",
      ],
    },
    civilian: {
      title: "The laptop on credit",
      scenario:
        "You buy a $1500 laptop on a card charging 20.99% APR. The first month's interest is 1500 × 0.2099 ÷ 12 ≈ $26.24, so a $50 payment only reduces the balance by about $24. Paying $50 a month takes 43 months and costs about $645 in interest, so the laptop really costs about $2145. Paying $150 a month instead clears it in 12 months for about $163 in interest. The extra $100 a month saves about $482.",
      figures: [
        { label: "At $50/month", value: "43 months, ≈ $645 interest" },
        { label: "At $150/month", value: "12 months, ≈ $163 interest" },
        { label: "Saved", value: "≈ $482" },
      ],
      takeaway: "The bigger the payment, the faster the debt dies and the less you pay.",
    },
    careers: [
      { title: "Credit Counsellor", sector: "Non-Profit", description: "Builds repayment plans for people in debt, showing how payment size changes the payoff time and total interest." },
      { title: "Bank Product Analyst", sector: "Banking", description: "Models how customers carry balances so the bank can price cards and set minimum payments and fees." },
      { title: "Financial Educator", sector: "Education", description: "Teaches young adults to compare credit options using total cost, not just the monthly payment." },
    ],
    mathInAction: {
      problem:
        "A $1500 balance is on a credit card with an APR of 20.99%, compounded monthly. (a) Find the first month's interest and how much of a $50 payment reduces the balance. (b) A spreadsheet shows a $50 monthly payment takes 43 months with $645.06 in total interest. Find the total paid. (c) At $150 a month, the payoff takes 12 months with $163.30 interest. How much interest is saved?",
      parts: ["First month", "Total paid at $50", "Savings at $150"],
      steps: [
        { text: "(a) Monthly rate and first month's interest.", latex: tex`i = \frac{0.2099}{12} \approx 0.01749, \qquad I_1 = 1500(0.01749) \approx \$26.24` },
        { text: "The rest of the payment reduces the balance.", latex: tex`50 - 26.24 = \$23.76` },
        { text: "(b) Total paid = original balance + interest.", latex: tex`1500 + 645.06 = \$2145.06` },
        { text: "(c) Compare the interest.", latex: tex`645.06 - 163.30 = \$481.76` },
      ],
      answer: "(a) **$26.24** interest, only **$23.76** goes to the balance; (b) **$2145.06** in total; (c) **$481.76** of interest saved.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "fee-detective",
      title: "Credit-Card Payoff Lab",
      mission: "Charge a purchase to a credit card and choose a monthly payment. Watch the balance fall (or not), and see the payoff time and total interest change as you adjust the payment and the rate.",
      challenges: [
        "Recreate the laptop example: $1500 at 20.99% paying $50 a month. Confirm 43 months and about $645 of interest.",
        "Find the smallest monthly payment that still pays the balance off. What happens just below it?",
        "Lower the APR to 12.99% (a typical line of credit). How much interest do you save at $50 a month?",
        "What payment clears the balance within one year?",
      ],
      config: { startTab: "card" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-hidden-fees-payday-bnpl",
    title: "Hidden Costs: Payday Loans, Late Fees & Rent-to-Own",
    teaser: "$14 to borrow $100 for two weeks sounds small. As a yearly rate, it's 365%.",
    level: "core",
    tags: ["payday loans", "buy now pay later", "fees", "APR", "effective annual rate", "consumer protection", "financial literacy"],
    covers: [1, 0],
    whyLearn: [
      {
        q: "Why are payday loans so expensive?",
        a: "Ontario lets payday lenders charge up to $14 per $100 for a typical two-week loan. Repeated over a year, that's about 365% APR, versus roughly 21% on a credit card.",
      },
      {
        q: "Is buy-now-pay-later really free?",
        a: "It can be, if every payment is on time. A $10 late fee on a $150 instalment that's two weeks late is equivalent to about 174% a year.",
      },
      {
        q: "How do you compare a fee with an interest rate?",
        a: "Turn the fee into a percentage of the amount, then scale it to a year. Once everything is an annual rate, the comparison is fair.",
      },
    ],
    coreMath: {
      summary:
        "Fees quoted in dollars over short periods hide how expensive borrowing really is. To compare, find the **periodic rate** (fee ÷ amount) and convert it to an annual rate. The **APR** (simple annual rate) multiplies by the number of periods in a year. The **effective annual rate (EAR)** compounds the periodic rate as if the borrowing were rolled over all year, which is what happens to people caught in repeat payday loans. Since 2025, Canada's Criminal Code limits most loans to 35% APR, with licensed payday loans capped separately at $14 per $100.",
      formulas: [
        { label: "Periodic rate", latex: tex`i_{\text{period}} = \frac{\text{fee}}{\text{amount}}` },
        { label: "Annual percentage rate", latex: tex`\text{APR} = i_{\text{period}} \times \frac{365}{\text{days}}` },
        { label: "Effective annual rate", latex: tex`\text{EAR} = (1 + i_{\text{period}})^{365/\text{days}} - 1` },
      ],
      keyIdeas: [
        "Short time periods make fees look smaller than they are.",
        "Always convert to an annual rate before comparing.",
        "Rolling over a payday loan compounds the cost.",
        "Lower-cost options (a line of credit, a credit union loan, a payment plan) are usually available.",
      ],
    },
    civilian: {
      title: "$300 until payday",
      scenario:
        "You need $300 for two weeks. A payday loan at $14 per $100 costs $42. Borrowing the same $300 for two weeks on a credit card at 23% costs about $2.65 in interest (plus any cash-advance fee). If you can't repay and roll the loan over 6 times, the fees reach $252, close to the amount you borrowed. As a yearly rate, $14 per $100 for 14 days is 14% × 365 ÷ 14 = 365%.",
      figures: [
        { label: "Payday fee", value: "$42" },
        { label: "Card cash advance", value: "≈ $6.15" },
        { label: "Six rollovers", value: "$252" },
      ],
      takeaway: "Convert every fee to an annual rate and compare before you borrow.",
    },
    careers: [
      { title: "Consumer Protection Officer", sector: "Government", description: "Investigates lenders who exceed legal fee limits and explains borrowers' rights under provincial payday loan laws." },
      { title: "Credit Union Loan Officer", sector: "Banking", description: "Offers small, low-cost loans as alternatives to payday lending and explains the cost difference in annual-rate terms." },
      { title: "Fintech Compliance Analyst", sector: "Tech", description: "Checks that buy-now-pay-later apps disclose late fees and effective rates clearly and stay within the rules." },
    ],
    mathInAction: {
      problem:
        "(a) A payday loan charges $14 per $100 for 14 days. Find the APR and the cost of borrowing $300. (b) A $10 late fee is charged on a $150 BNPL instalment that's 14 days late. Find the equivalent APR. (c) A $700 TV bought rent-to-own costs $1120 in payments over one year. Find the extra cost as an annual rate.",
      parts: ["Payday loan", "BNPL late fee", "Rent-to-own"],
      steps: [
        { text: "(a) Periodic rate = 14 ÷ 100 = 14% for 14 days.", latex: tex`\text{APR} = 0.14 \times \frac{365}{14} = 3.65 = 365\%` },
        { text: "Cost on $300.", latex: tex`300 \times 0.14 = \$42` },
        { text: "(b) Periodic rate = 10 ÷ 150 for 14 days.", latex: tex`\text{APR} = \frac{10}{150} \times \frac{365}{14} \approx 1.738 = 173.8\%` },
        { text: "(c) Extra cost = 1120 − 700 = $420 over one year.", latex: tex`\frac{420}{700} = 0.60 = 60\% \text{ per year}` },
      ],
      answer: "(a) **365% APR**, $42 to borrow $300; (b) about **174%**; (c) **60%** a year, nearly three times a typical credit card's rate.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "fee-detective",
      title: "Fee → Annual Rate Converter",
      mission: "Pick a borrowing situation (payday loan, BNPL late fee, rent-to-own, or a credit card for comparison) and convert its fee into an annual rate. Adjust the fee, amount and time to see what makes borrowing cheap or expensive.",
      challenges: [
        "Check the payday case: do you get 365% APR? Why is the compounded rate so much higher?",
        "In the BNPL case, how many days late does the payment need to be before the fee drops below 35% a year?",
        "In the rent-to-own case, what total price would make the annual rate equal to 20%?",
        "Compare all four cases. Rank them from cheapest to most expensive.",
      ],
      config: { startTab: "fees" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-starting-early-compounding",
    title: "Start Early: Compounding, TFSAs & Your Money Timeline",
    teaser: "Invest $100 a month from 16 to 25 and stop. You could end up with more than someone who invests from 26 to 65.",
    level: "core",
    tags: ["compound interest", "investing", "TFSA", "RRSP", "time value of money", "rule of 72", "exponential growth"],
    covers: [2],
    whyLearn: [
      {
        q: "Why does starting at 16 beat starting at 26?",
        a: "Money invested early has more years to compound. Ten years of $100 a month starting at 16 can outgrow thirty-nine years starting at 26, at a 7% average return.",
      },
      {
        q: "What's the “rule of 72”?",
        a: "Divide 72 by the annual growth rate to estimate the doubling time. At 7%, money doubles about every 10 years.",
      },
      {
        q: "Why do Canadians use TFSAs and RRSPs?",
        a: "Growth inside a TFSA isn't taxed, and RRSP contributions reduce your taxable income now. Both let more of your money compound for longer.",
      },
    ],
    coreMath: {
      summary:
        "**Compound interest** earns interest on interest, so money grows exponentially: ⟦A = P(1+i)^n⟧. With regular deposits, each deposit compounds for a different length of time, and the **future value of an annuity** adds them up. Because growth is exponential, **time** matters more than almost anything else: early deposits have the most periods to grow. The **rule of 72** estimates doubling time. Registered accounts like the **TFSA** (tax-free growth and withdrawals) and **RRSP** (tax deduction now, taxed on withdrawal) don't change the math of compounding; they let you keep more of the growth.",
      formulas: [
        { label: "Compound growth", latex: tex`A = P(1 + i)^n` },
        { label: "Future value of regular deposits", latex: tex`FV = R\,\frac{(1+i)^n - 1}{i}` },
        { label: "Rule of 72", latex: tex`\text{doubling time} \approx \frac{72}{\text{annual rate (\%)}}` },
      ],
      keyIdeas: [
        "Time in the market beats the amount deposited.",
        "Small differences in rate compound into large differences over decades.",
        "Fees reduce the effective rate every year, so they compound too.",
        "Returns from investments vary year to year; models use long-run averages.",
      ],
    },
    civilian: {
      title: "Priya vs Marcus",
      scenario:
        "Priya invests $100 a month from age 16 to 25 (10 years, $12 000 total) and then stops. Marcus invests $100 a month from 26 to 65 (39 years, $46 800 total). At a 7% average annual return compounded monthly, Priya has about $263 000 at 65 and Marcus about $244 000. Priya put in about a quarter as much money but ends up ahead, because her deposits had decades longer to compound.",
      figures: [
        { label: "Priya put in", value: "$12 000" },
        { label: "Marcus put in", value: "$46 800" },
        { label: "At 65", value: "$263k vs $244k" },
      ],
      takeaway: "The earliest dollars do the most work.",
    },
    careers: [
      { title: "Financial Planner", sector: "Finance", description: "Builds savings plans with clients, showing how starting dates, contribution amounts and account types change retirement outcomes." },
      { title: "Pension Actuary", sector: "Insurance", description: "Projects decades of contributions and investment growth to make sure pension plans can pay what they promise." },
      { title: "Personal Finance Journalist", sector: "Media", description: "Explains compounding, TFSAs and RRSPs to the public with clear examples and comparisons." },
    ],
    mathInAction: {
      problem:
        "(a) Use the rule of 72 to estimate how long money takes to double at 7% and at 4%. (b) Estimate the value at 65 of a single $1000 deposit made at 16, growing at 7% per year, using doubling. (c) Check (b) with the compound-interest formula.",
      parts: ["Rule of 72", "Estimate by doubling", "Exact calculation"],
      steps: [
        { text: "(a) Divide 72 by the rate.", latex: tex`\frac{72}{7} \approx 10.3\text{ years}, \qquad \frac{72}{4} = 18\text{ years}` },
        { text: "(b) From 16 to 65 is 49 years, about 4.75 doublings at 7%.", latex: tex`1000 \times 2^{4.75} \approx 1000 \times 26.9 \approx \$26\,900` },
        { text: "(c) Compound for 49 years.", latex: tex`A = 1000(1.07)^{49} \approx \$27\,530` },
        { text: "The rule-of-72 estimate is within about 2% of the exact value." },
      ],
      answer: "(a) about **10.3 years** at 7% and **18 years** at 4%; (b) about **$26 900**; (c) exactly about **$27 530**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "compound-interest-lab",
      title: "Early vs Late Investor",
      mission: "Priya invests from 16 to 25 and stops; Marcus invests from 26 to 65. Change the monthly amount and the return, and find out when starting early wins and by how much.",
      challenges: [
        "At $100 a month and 7%, who has more at 65? By how much?",
        "Lower the return to 4%. Does Priya still win? Explain why the rate matters.",
        "Find the return at which the two end up roughly equal.",
        "Switch to the growth tab: how long does it take $1000 to double at 7%? Does it match the rule of 72?",
      ],
      config: { startTab: "early-vs-late" },
    },
  },
]

export const generalThinkingTopics: Topic[] = [
  {
    id: "gen-problem-solving-strategies",
    title: "Problem-Solving Strategies: What to Do When You're Stuck",
    teaser: "25 people each shake hands once with everyone. How many handshakes? Try a smaller case first.",
    level: "core",
    tags: ["problem solving", "Pólya", "simpler case", "patterns", "working backwards", "guess and check", "contest math"],
    covers: [0, 5],
    whyLearn: [
      {
        q: "What do you do when you have no idea how to start?",
        a: "Use a strategy: solve a smaller version, draw a diagram, make a table, work backwards or guess and check. Strategies turn “I'm stuck” into a next step.",
      },
      {
        q: "Who uses Pólya's four steps?",
        a: "Everyone who solves unfamiliar problems: engineers debugging a system, doctors diagnosing, programmers tracking down bugs. Understand, plan, carry out, look back.",
      },
      {
        q: "How do math contests reward this?",
        a: "CEMC contests from Waterloo (Gauss, Pascal, Euclid) are full of problems with no memorized method. Strategies beat formulas there.",
      },
    ],
    coreMath: {
      summary:
        "George Pólya's four-step process frames all problem solving: **understand** the problem (what's given, what's asked, draw it), **devise a plan** (choose a strategy), **carry out** the plan carefully, and **look back** (check, generalize, find another method). Common strategies: solve a **simpler case** and look for a **pattern**; make a **table** or **diagram**; **work backwards** from the end; **guess and check** systematically; split into **cases**; and use **algebra** to name the unknown. Many problems need more than one.",
      formulas: [
        { label: "Handshakes / round-robin games", latex: tex`\binom{n}{2} = \frac{n(n-1)}{2}` },
        { label: "Working backwards", latex: tex`3(2x + 5) = 63 \;\Rightarrow\; x = \frac{63/3 - 5}{2} = 8` },
        { label: "Pattern from small cases", latex: tex`1, 3, 6, 10, \ldots \;\to\; \frac{n(n-1)}{2}` },
      ],
      keyIdeas: [
        "Rewrite the problem in your own words first.",
        "Try n = 2, 3, 4 before n = 25.",
        "When you finish, check the answer against the original conditions.",
        "A wrong attempt that teaches you something is progress.",
      ],
    },
    civilian: {
      title: "Scheduling a house league",
      scenario:
        "Your school's 8-team house league wants every team to play every other team once. Instead of listing games, try smaller leagues: 2 teams play 1 game, 3 teams play 3, 4 teams play 6. Each new team plays everyone already there, so the totals are 1, 3, 6, 10, … = n(n − 1) ÷ 2. For 8 teams that's 8 × 7 ÷ 2 = 28 games. With 2 games per lunch hour, the season needs 14 lunches, or about 3 weeks.",
      figures: [
        { label: "Teams", value: "8" },
        { label: "Games", value: "28" },
        { label: "Lunches needed", value: "14" },
      ],
      takeaway: "When a problem is big, solve a small version and find the pattern.",
    },
    careers: [
      { title: "Software Engineer", sector: "Tech", description: "Breaks large problems into smaller ones, tests simple cases first and generalizes, which is Pólya's method applied to code." },
      { title: "Operations Research Analyst", sector: "Logistics", description: "Schedules games, shifts and deliveries using counting, cases and optimization strategies." },
      { title: "Emergency Physician", sector: "Health Care", description: "Works through a structured diagnosis process: gather information, form a plan, act, then reassess." },
    ],
    mathInAction: {
      problem:
        "(a) At a party of 25 people, everyone shakes hands with everyone else exactly once. How many handshakes are there? Use a simpler case to find a pattern. (b) I think of a number, double it, add 5, then triple the result to get 63. What was my number? Work backwards.",
      parts: ["Handshakes", "Working backwards"],
      steps: [
        { text: "(a) Small cases: 2 people → 1, 3 people → 3, 4 people → 6, 5 people → 10." },
        { text: "Each person shakes hands with the ⟦n - 1⟧ others, but that counts each handshake twice.", latex: tex`H = \frac{n(n-1)}{2}` },
        { text: "Substitute ⟦n = 25⟧.", latex: tex`H = \frac{25 \times 24}{2} = 300` },
        { text: "(b) Undo each step in reverse order: divide by 3, subtract 5, divide by 2.", latex: tex`63 \div 3 = 21,\quad 21 - 5 = 16,\quad 16 \div 2 = 8` },
        { text: "Check: ⟦3(2 \\times 8 + 5) = 3(21) = 63⟧ ✓." },
      ],
      answer: "(a) **300** handshakes; (b) the number was **8**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "CEMC",
      title: "CEMC Problem of the Week",
      url: "https://cemc.uwaterloo.ca/resources/potw",
      mission: "The University of Waterloo's Centre for Education in Mathematics and Computing publishes a free problem every week at five grade levels. Pick a problem at your level and solve it using Pólya's four steps, naming the strategy you used.",
      challenges: [
        "Choose a problem at your grade level. Write down what is given and what is asked before you start.",
        "Name the strategy you used (simpler case, table, working backwards, guess and check, cases or algebra).",
        "Compare your solution with CEMC's official solution. Did they use a different strategy?",
        "Try one problem a level above yours. Which strategy helped most?",
      ],
      timeEstimate: "20–30 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-conjectures-and-proof",
    title: "Conjectures, Counterexamples & Proof",
    teaser: "n² + n + 41 is prime for n = 0, 1, 2, … 39. Is it always prime? Forty examples are not a proof.",
    level: "core",
    tags: ["proof", "conjecture", "counterexample", "deductive reasoning", "inductive reasoning", "logic", "number theory"],
    covers: [1],
    whyLearn: [
      {
        q: "If something works for 40 examples, isn't it true?",
        a: "No. n² + n + 41 gives primes for n = 0 to 39, then n = 40 gives 1681 = 41 × 41. Patterns suggest; proofs guarantee.",
      },
      {
        q: "Why do mathematicians care about proof so much?",
        a: "A proof shows something is true for every case, forever. Banking encryption, for example, relies on proven facts about prime numbers, not on lucky examples.",
      },
      {
        q: "Are there famous claims nobody has proved?",
        a: "Goldbach's conjecture (every even number above 2 is the sum of two primes) has been checked for enormous numbers but never proved, since 1742.",
      },
    ],
    coreMath: {
      summary:
        "**Inductive reasoning** looks at examples and spots a pattern, producing a **conjecture**. **Deductive reasoning** proves a statement from definitions and known facts, so it holds in every case. One **counterexample** is enough to show a conjecture is false; no number of examples can prove it true. Common proof tools: write an even number as ⟦2k⟧ and an odd number as ⟦2k + 1⟧, factor expressions, and argue by cases. In Grade 12 and beyond, **proof by induction** proves statements for all whole numbers.",
      formulas: [
        { label: "Even and odd", latex: tex`\text{even} = 2k, \qquad \text{odd} = 2k + 1, \quad k \in \mathbb{Z}` },
        { label: "Odd + odd is even", latex: tex`(2a+1) + (2b+1) = 2(a + b + 1)` },
        { label: "Product of consecutive numbers", latex: tex`n^2 - n = n(n-1) \text{ is always even}` },
        { label: "Counterexample", latex: tex`40^2 + 40 + 41 = 1681 = 41^2` },
      ],
      keyIdeas: [
        "Examples generate conjectures; proofs settle them.",
        "To disprove, find one case where it fails.",
        "To prove, use variables, not specific numbers.",
        "“Not yet disproved” is not the same as “proved”.",
      ],
    },
    civilian: {
      title: "The “numbers ending in 7” claim",
      scenario:
        "A friend notices that 7, 17, 37, 47, 67 and 97 are all prime and claims every number ending in 7 is prime. You check 27: it's 3 × 9. One counterexample destroys the claim, even though the friend found 6 examples that worked. In fact, of the 10 numbers below 100 that end in 7 (7, 17, …, 97), 4 are not prime: 27, 57 = 3 × 19, 77 = 7 × 11 and 87 = 3 × 29.",
      figures: [
        { label: "Examples that worked", value: "6" },
        { label: "Counterexample", value: "27 = 3 × 9" },
        { label: "Not prime below 100", value: "27, 57, 77, 87" },
      ],
      takeaway: "Examples can suggest a rule, but only proof can establish it.",
    },
    careers: [
      { title: "Cryptographer", sector: "Cybersecurity", description: "Relies on proven theorems about primes and modular arithmetic to design encryption that protects online banking." },
      { title: "Software Verification Engineer", sector: "Aerospace", description: "Proves that flight-control software behaves correctly in every possible case, because testing examples can miss rare failures." },
      { title: "Research Mathematician", sector: "Academia", description: "Formulates conjectures from patterns and then searches for proofs or counterexamples, sometimes for decades." },
    ],
    mathInAction: {
      problem:
        "(a) Prove that the sum of any two odd numbers is even. (b) Disprove: “n² + n + 41 is prime for every whole number n.” (c) Prove that n² − n is even for every integer n.",
      parts: ["Proof", "Counterexample", "Proof by factoring"],
      steps: [
        { text: "(a) Let the odd numbers be ⟦2a + 1⟧ and ⟦2b + 1⟧ for integers ⟦a, b⟧.", latex: tex`(2a+1) + (2b+1) = 2a + 2b + 2 = 2(a + b + 1)` },
        { text: "Since ⟦a + b + 1⟧ is an integer, the sum is 2 times an integer, so it is even." },
        { text: "(b) Try ⟦n = 40⟧.", latex: tex`40^2 + 40 + 41 = 1600 + 81 = 1681 = 41 \times 41` },
        { text: "(c) Factor: ⟦n^2 - n = n(n-1)⟧, a product of two consecutive integers. One of any two consecutive integers is even, so the product is even." },
      ],
      answer: "(a) The sum is ⟦2(a+b+1)⟧, always even; (b) **n = 40** gives 1681 = 41², not prime; (c) ⟦n(n-1)⟧ always contains an even factor.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "reasoning-lab",
      title: "Conjecture Tester",
      mission: "Five famous claims. Test each with individual values, then run a counterexample search. Decide which are false, which are proved, and which are still unsolved.",
      challenges: [
        "For n² + n + 41, how many values work before the first counterexample?",
        "The circle-regions pattern starts 1, 2, 4, 8, 16. What comes next, and what does that teach you?",
        "Why can't the computer search prove that the sum of odd numbers is always a perfect square? What does?",
        "Goldbach holds for every even number up to 1000. Why isn't that a proof?",
      ],
      config: { startTab: "conjecture" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-error-analysis",
    title: "Error Analysis: Be the Teacher",
    teaser: "One wrong line can ruin a perfect solution. Can you find it faster than the marker?",
    level: "core",
    tags: ["error analysis", "checking answers", "reasonableness", "communication", "common mistakes", "self-assessment"],
    covers: [7, 2],
    whyLearn: [
      {
        q: "Why practise finding other people's mistakes?",
        a: "Spotting an error in someone else's work trains you to spot it in your own. It's how editors, code reviewers and auditors work.",
      },
      {
        q: "What's the fastest way to check an answer?",
        a: "Substitute it back into the original problem, or estimate. If a 6-8 right triangle has a 50 m hypotenuse, something broke.",
      },
      {
        q: "Do marks really depend on communication?",
        a: "Yes. Ontario's achievement chart assesses communication separately; clear, line-by-line work makes errors easier to find and part marks easier to give.",
      },
    ],
    coreMath: {
      summary:
        "**Error analysis** means locating exactly where a solution goes wrong and why. Most errors fall into a few types: **procedural** (distributing incorrectly, sign errors), **conceptual** (adding percent changes, cancelling terms), **arithmetic** slips, **lost solutions** (dividing by a variable) and **reasonableness** failures (an answer with the wrong size or units). Good checks: substitute the answer back, estimate the size, check units, and test with a simple number. Clear communication, one step per line with reasons, makes all of this easier.",
      formulas: [
        { label: "Substitution check", latex: tex`\text{LS} = \text{RS} \text{ after substituting the answer}` },
        { label: "Distribute every term", latex: tex`a(b - c) = ab - ac` },
        { label: "Don't divide by a variable", latex: tex`x^2 = 9x \;\Rightarrow\; x(x - 9) = 0 \;\Rightarrow\; x = 0 \text{ or } 9` },
      ],
      keyIdeas: [
        "Find the FIRST line that's wrong; everything after is suspect.",
        "Ask whether the answer is the right size, sign and units.",
        "Write one step per line so errors are traceable.",
        "Check with a different method when you can.",
      ],
    },
    civilian: {
      title: "The apple receipt",
      scenario:
        "Apples are $3.49/kg and you buy 2.5 kg. On your phone you type 2.5 × 349 and get 872.5, so “$872.50”? A quick estimate catches it: about 2.5 × $3.50 ≈ $8.75. The slip was typing cents as dollars (349 instead of 3.49). The correct cost is 2.5 × 3.49 = $8.725, or $8.73. The same estimate-and-check habit catches a misplaced decimal in a medication dose or a construction measurement.",
      figures: [
        { label: "Calculator result", value: "872.5" },
        { label: "Estimate", value: "≈ $8.75" },
        { label: "Correct", value: "$8.73" },
      ],
      takeaway: "Estimate first, then compare with the calculated answer.",
    },
    careers: [
      { title: "Code Reviewer", sector: "Tech", description: "Reads teammates' code line by line to find the first statement that produces wrong behaviour before it reaches users." },
      { title: "Auditor", sector: "Finance", description: "Traces financial statements back through calculations to find errors or misstatements, and explains them clearly in a report." },
      { title: "Editor", sector: "Publishing", description: "Checks every number, unit and claim in an article or textbook so readers aren't misled by a single slip." },
    ],
    mathInAction: {
      problem:
        "A student solves ⟦2(x + 3) = 4x - 10⟧ as follows: Line 1: 2x + 3 = 4x − 10. Line 2: 13 = 2x. Line 3: x = 6.5. (a) Identify the first incorrect line and the type of error. (b) Solve correctly. (c) Verify your answer.",
      parts: ["Find the error", "Correct solution", "Verify"],
      steps: [
        { text: "(a) Line 1 is wrong: the 2 was only multiplied by x, not by 3. It's a procedural (distribution) error." },
        { text: "(b) Distribute correctly.", latex: tex`2x + 6 = 4x - 10` },
        { text: "Collect terms.", latex: tex`16 = 2x \;\Rightarrow\; x = 8` },
        { text: "(c) Substitute ⟦x = 8⟧ into both sides.", latex: tex`\text{LS} = 2(8 + 3) = 22, \qquad \text{RS} = 4(8) - 10 = 22 \;\checkmark` },
      ],
      answer: "(a) **Line 1**: the 2 wasn't distributed to the 3; (b) ⟦x = 8⟧; (c) both sides equal 22 ✓.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "reasoning-lab",
      title: "Be the Teacher: Find the Error",
      mission: "Five student solutions, each with exactly one line where it goes wrong. Click the first incorrect line, then read why it's wrong and how to fix it.",
      challenges: [
        "Mark all five solutions. How many errors did you find on the first try?",
        "For each error, name its type: procedural, conceptual, lost solution or reasonableness.",
        "Which errors could have been caught just by substituting the final answer back in?",
        "Write your own solution with one hidden error and swap with a classmate.",
      ],
      config: { startTab: "marker" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-algorithmic-thinking",
    title: "Algorithmic Thinking, Loops & Flowcharts",
    teaser: "The 2300-year-old algorithm Euclid wrote down still runs inside every secure website.",
    level: "core",
    tags: ["algorithms", "flowcharts", "loops", "conditionals", "coding", "Euclidean algorithm", "computational thinking"],
    covers: [6, 4],
    whyLearn: [
      {
        q: "What exactly is an algorithm?",
        a: "A precise, step-by-step procedure that always finishes with an answer. Long division, a recipe and a GPS route are all algorithms.",
      },
      {
        q: "Why is coding part of Ontario math now?",
        a: "Since 2021, the Grade 9 course includes coding. Loops and conditionals let you test thousands of cases, simulate probability and model real situations.",
      },
      {
        q: "Is a 2300-year-old algorithm still useful?",
        a: "Euclid's algorithm for the greatest common divisor is used in RSA encryption, which helps secure online banking and shopping.",
      },
    ],
    coreMath: {
      summary:
        "**Computational thinking** breaks problems into steps a computer (or a person) can follow exactly. Algorithms are built from **sequences** (do this, then that), **conditionals** (if … then … else) and **loops** (repeat until a condition is met). A **flowchart** draws these with boxes and arrows. Good algorithms are correct, always terminate and are efficient. Classic examples: the **Euclidean algorithm** for the GCD (replace the pair with the smaller number and the remainder until the remainder is 0) and the **greedy algorithm** for making change.",
      formulas: [
        { label: "Division step", latex: tex`a = qb + r, \quad 0 \le r < b` },
        { label: "Euclidean algorithm", latex: tex`\gcd(a, b) = \gcd(b, r) \text{ until } r = 0` },
        { label: "Loop sum", latex: tex`\sum_{k=1}^{100} k = 5050` },
      ],
      keyIdeas: [
        "Every loop needs a stopping condition.",
        "Trace an algorithm by hand with small inputs before trusting it.",
        "Conditionals let an algorithm handle different cases.",
        "Count the steps to compare algorithms' efficiency.",
      ],
    },
    civilian: {
      title: "Making change at the cash register",
      scenario:
        "A cashier owes you $3.65 in coins. The greedy algorithm says: repeatedly give the largest coin that doesn't exceed what's left. Toonie ($2) leaves $1.65; loonie ($1) leaves $0.65; quarter leaves $0.40; quarter leaves $0.15; dime leaves $0.05; nickel leaves $0. That's 6 coins, the fewest possible with Canadian coins. Canada stopped making pennies in 2013, so cash totals are rounded to the nearest 5¢ and the loop always ends at exactly $0.",
      figures: [
        { label: "Change owed", value: "$3.65" },
        { label: "Coins used", value: "6" },
        { label: "Loop steps", value: "6" },
      ],
      takeaway: "A clear rule plus a loop solves the problem every time.",
    },
    careers: [
      { title: "Software Developer", sector: "Tech", description: "Designs and tests algorithms with loops and conditionals that run millions of times a day in apps and websites." },
      { title: "Robotics Technician", sector: "Manufacturing", description: "Programs robot arms with step-by-step routines and sensor-based conditionals on assembly lines." },
      { title: "Cybersecurity Specialist", sector: "Security", description: "Relies on number-theory algorithms like Euclid's and modular arithmetic that make encryption work." },
    ],
    mathInAction: {
      problem:
        "Use the Euclidean algorithm to find gcd(252, 198). (a) Show each division step. (b) How many steps did the loop take? (c) Use the result to simplify ⟦\\frac{198}{252}⟧.",
      parts: ["Run the algorithm", "Count the steps", "Simplify the fraction"],
      steps: [
        { text: "(a) Divide 252 by 198.", latex: tex`252 = 1 \times 198 + 54` },
        { text: "Replace the pair (252, 198) with (198, 54).", latex: tex`198 = 3 \times 54 + 36` },
        { text: "Continue with (54, 36), then (36, 18).", latex: tex`54 = 1 \times 36 + 18, \qquad 36 = 2 \times 18 + 0` },
        { text: "(b) The remainder reached 0 after 4 steps, so the last non-zero remainder is the GCD: 18." },
        { text: "(c) Divide top and bottom by 18.", latex: tex`\frac{198}{252} = \frac{198 \div 18}{252 \div 18} = \frac{11}{14}` },
      ],
      answer: "(a) The remainders are 54, 36, 18, 0, so **gcd = 18**; (b) **4** steps; (c) ⟦\\frac{11}{14}⟧.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Blockly Games",
      title: "Blockly Games: Turtle",
      url: "https://blockly.games/turtle",
      mission: "Program a turtle with drag-and-drop blocks to draw each target picture. Use repeat loops instead of copying blocks, and find the fewest blocks that solve each level.",
      challenges: [
        "Draw the first square using a repeat loop. How many blocks did you save compared with no loop?",
        "What angle must the turtle turn to draw a regular pentagon? Explain using the exterior angles of a polygon.",
        "Use a loop inside a loop to draw a repeated pattern. Describe what each loop controls.",
        "Write the Euclidean algorithm as a flowchart with a loop and a stopping condition.",
      ],
      timeEstimate: "20–30 min",
    },
  },
]
