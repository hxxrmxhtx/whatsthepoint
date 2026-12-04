import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mth1wUnit5Topics: Topic[] = [
  {
    id: "mth1w-simple-compound-interest",
    title: "Simple vs Compound Interest",
    teaser: "Why does a credit card balance of $2500 take 16 years to pay off at the minimum payment?",
    level: "core",
    tags: ["simple interest", "compound interest", "credit", "borrowing", "saving", "interest rates", "TFSA"],
    covers: [1],
    whyLearn: [
      {
        q: "Why can a $2500 credit card balance take 16 years to clear?",
        a: "At 19.99% APR, about $41 of interest is added every month. Minimum payments (around 3%) barely outrun it, so it takes about 194 months and roughly $2765 in interest, more than the original balance.",
      },
      {
        q: "Why do adults keep saying “start saving early”?",
        a: "Compound interest earns interest on your interest. $100/month from age 16–25 at 7% can beat $100/month from 26–65, even though the late saver puts in 4× more money.",
      },
      {
        q: "What does “buy now, pay later” really cost?",
        a: "A $1200 laptop on a 29.99% store card for 2 years costs about $1600 in total. The interest formula exposes the true price before you sign.",
      },
      {
        q: "How do banks advertise 5% when you actually earn 5.12%?",
        a: "Monthly compounding: (1 + 0.05/12)¹² − 1 ≈ 5.12%. The compounding frequency changes the real (effective) rate.",
      },
    ],
    coreMath: {
      summary:
        "**Simple interest** is paid only on the original principal, so the balance grows by the same dollar amount each period (linear). **Compound interest** is paid on the principal *plus* all interest earned so far, so the balance grows by the same *percentage* each period (exponential). The rate per period ⟦i⟧ and number of periods ⟦n⟧ must match the compounding frequency.",
      formulas: [
        { label: "Simple interest", latex: tex`I = Prt \qquad A = P(1 + rt)` },
        { label: "Compound interest", latex: tex`A = P(1 + i)^{n}, \quad i = \frac{r}{\text{periods per year}},\ \ n = \text{periods per year} \times t` },
        { label: "Interest earned", latex: tex`I = A - P` },
        { label: "Rule of 72 (doubling estimate)", latex: tex`\text{years to double} \approx \frac{72}{\text{annual rate in \%}}` },
      ],
      keyIdeas: [
        "Same rate, same time: compound always beats simple (for ⟦t > 1⟧ year), and the gap widens every year.",
        "More frequent compounding (monthly vs annually) gives a slightly higher effective rate.",
        "For borrowing, compounding works **against** you, which is why credit card debt snowballs.",
        "Time is the most powerful variable: the exponent ⟦n⟧ matters more than a small change in ⟦i⟧.",
      ],
    },
    civilian: {
      title: "Your first TFSA vs your first credit card",
      scenario:
        "At 18 you open a TFSA with $1000 earning 6% compounded monthly: ⟦A = 1000(1.005)^{12t}⟧. By age 28 it's $1819, and by 65 it's about $16 600, without adding another cent. Meanwhile a $1000 credit-card balance at 19.99% compounded monthly, if ignored, grows to ⟦1000(1.01666)^{48}⟧ ≈ $2210 after 4 years. The same exponent that builds wealth also builds debt.",
      figures: [
        { label: "TFSA at 28", value: "$1819" },
        { label: "TFSA at 65", value: "≈ $16 600" },
        { label: "Ignored card debt (4 yrs)", value: "≈ $2210" },
      ],
      takeaway: "Compound interest is the same math on both sides of your wallet. Decide which side you want to be on.",
    },
    careers: [
      { title: "Financial Advisor", sector: "Finance", description: "Projects RRSP/TFSA growth with compound-interest formulas to show clients how contribution timing and fees change retirement outcomes." },
      { title: "Credit Counsellor", sector: "Non-profit / Finance", description: "Calculates payoff timelines and total interest on debts to build realistic repayment plans for families in trouble." },
      { title: "Bank Loans Officer", sector: "Banking", description: "Uses compound interest and effective rates to price car loans and lines of credit, and explains true borrowing costs to customers." },
    ],
    mathInAction: {
      problem:
        "Amara deposits $2500 at age 15. Option A: a GIC paying 4.5% simple interest per year. Option B: an account paying 4.5% per year compounded monthly. (a) Find the value of each after 10 years. (b) How much more does Option B earn? (c) Use the Rule of 72 to estimate how long Option B takes to double.",
      parts: ["Value of each after 10 years", "Difference", "Doubling time estimate"],
      steps: [
        { text: "Simple: ⟦A = P(1 + rt)⟧ with ⟦r = 0.045⟧, ⟦t = 10⟧.", latex: tex`A = 2500(1 + 0.045 \times 10) = 2500(1.45) = \$3625.00` },
        { text: "Compound monthly: ⟦i = 0.045/12 = 0.00375⟧, ⟦n = 12 \\times 10 = 120⟧.", latex: tex`A = 2500(1.00375)^{120}` },
        { text: "Evaluate the power, then multiply.", latex: tex`(1.00375)^{120} \approx 1.56699 \Rightarrow A \approx \$3917.48` },
        { text: "Difference between the options.", latex: tex`3917.48 - 3625.00 = \$292.48` },
        { text: "Rule of 72 for doubling.", latex: tex`\frac{72}{4.5} = 16\ \text{years}` },
      ],
      answer: "(a) A = **$3625.00**, B ≈ **$3917.48**; (b) compound earns **$292.48 more**; (c) about **16 years** to double (age 31).",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "compound-interest-lab",
      title: "Compound Interest Lab",
      mission: "Explore three money stories: simple vs compound growth, starting early vs late, and the credit card minimum-payment trap.",
      challenges: [
        "Simple vs Compound: set $2500, 4.5%, 10 years, monthly compounding. Do the totals match the worked solution?",
        "Start Early vs Late: find the lowest annual return at which Priya (10 years of saving) still beats Marcus (39 years).",
        "Credit Card Trap: with a $2500 balance at about 20% APR, find the monthly payment that clears the card in under 2 years.",
        "Back on Simple vs Compound, use the Rule of 72 at 8% and check the graph actually doubles in about 9 years.",
      ],
      config: { principal: 2500, ratePercent: 4.5, years: 10, monthlyContribution: 0, startTab: "growth" },
    },
  },
  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-budgeting-income-saving",
    title: "Budgeting, Income & Saving Goals",
    teaser: "Where does a part-time paycheque actually go, and how long until you can afford that laptop?",
    level: "core",
    tags: ["budget", "income", "expenses", "saving goals", "net pay", "50/30/20", "needs vs wants", "paycheque"],
    covers: [0],
    whyLearn: [
      {
        q: "Why is your first paycheque smaller than hours × wage?",
        a: "Gross pay is hours × wage. Before it reaches you, CPP and EI contributions (and income tax once you earn enough) come off. At 12 hours a week for $18/hour, $216 gross becomes about $200 net. Budget with the net number.",
      },
      {
        q: "How much does a daily $6 coffee really cost?",
        a: "⟦\\$6 \\times 5 \\text{ days} \\times 52 \\text{ weeks} = \\$1560⟧ a year. That's a laptop, a trip, or the start of an emergency fund. Small, repeated expenses are the easiest to miss.",
      },
      {
        q: "What's the 50/30/20 rule?",
        a: "A simple starting budget: about 50% of take-home pay for needs (rent, food, transit), 30% for wants (fun, eating out) and 20% for savings and paying off debt. It's a guide, not a law, but it shows quickly when needs are crowding out saving.",
      },
      {
        q: "Why do people say to have an emergency fund?",
        a: "Phones break, hours get cut, and cars need repairs. Three to six months of essential expenses in savings means a surprise bill doesn't turn into credit card debt at 20% interest.",
      },
    ],
    coreMath: {
      summary:
        "A **budget** compares money coming in (**income**) with money going out (**expenses**). **Gross pay** is what you earn before deductions; **net pay** is what you actually receive. **Fixed expenses** stay the same each month (phone plan, rent); **variable expenses** change (food, entertainment). If income is bigger than expenses you have a **surplus**; if not, a **deficit**. A saving goal becomes a timeline when you divide the goal by the amount saved per month. To compare weekly and monthly amounts, use 52 weeks ÷ 12 months ≈ 4.33 weeks per month.",
      formulas: [
        { label: "Net pay", latex: tex`\text{net} = \text{gross} - \text{deductions}` },
        { label: "Weekly to monthly", latex: tex`\text{monthly} = \text{weekly} \times \frac{52}{12}` },
        { label: "Surplus or deficit", latex: tex`\text{surplus} = \text{income} - \text{expenses}` },
        { label: "Time to reach a saving goal", latex: tex`\text{months} = \frac{\text{goal}}{\text{amount saved per month}}` },
      ],
      keyIdeas: [
        "Always budget with net pay, not gross pay.",
        "Pay yourself first: move savings out on payday, then spend what's left.",
        "Round months up. If the answer is 3.2 months, you reach the goal in month 4.",
        "Track for a month before setting a budget. Most people underestimate variable spending.",
      ],
    },
    civilian: {
      title: "Maya's first part-time job",
      scenario:
        "Maya, 16, works 12 hours a week at $18/hour: $216 gross. After about 7.5% in CPP and EI deductions, she takes home about $199.80 a week, or ⟦199.80 \\times \\frac{52}{12} \\approx \\$865.80⟧ a month. Her monthly spending: phone $45, transit $60, food out $120, clothes $80 and streaming $25, a total of $330. That leaves $535.80. If she saves $300 a month toward a $1200 laptop, she'll have it in ⟦1200 \\div 300 = 4⟧ months, with $235.80 a month left for anything unexpected.",
      figures: [
        { label: "Net monthly pay", value: "≈ $865.80" },
        { label: "Expenses", value: "$330" },
        { label: "Laptop goal", value: "4 months" },
      ],
      takeaway: "A budget turns “I can't afford it” into “I can afford it in four months”.",
    },
    careers: [
      { title: "Financial Planner", sector: "Finance", description: "Builds monthly budgets with clients, separating needs from wants and setting saving goals with realistic timelines." },
      { title: "Payroll Administrator", sector: "Business", description: "Calculates gross pay, CPP, EI and tax deductions for every employee each pay period, so net pay is correct to the cent." },
      { title: "Small Business Owner", sector: "Entrepreneurship", description: "Budgets monthly fixed costs like rent and insurance against variable sales, and plans a cash reserve for slow months." },
    ],
    mathInAction: {
      problem:
        "Sam moves into a first apartment with a net income of $2800 per month. Monthly expenses: rent $1450, utilities $110, groceries $380, phone $55, transit pass $156, tenant insurance $35 and entertainment $200.\n(a) Find Sam's monthly surplus or deficit.\n(b) Compare Sam's spending with the 50/30/20 guideline.\n(c) If Sam saves the entire surplus, how many months until a $3000 emergency fund is complete?",
      parts: ["Surplus or deficit", "50/30/20 check", "Months to $3000"],
      steps: [
        { text: "Add all the expenses.", latex: tex`1450 + 110 + 380 + 55 + 156 + 35 + 200 = \$2386` },
        { text: "Subtract from income.", latex: tex`2800 - 2386 = \$414 \text{ surplus}` },
        { text: "Needs are everything except entertainment: ⟦2386 - 200 = 2186⟧.", latex: tex`\frac{2186}{2800} \approx 78\% \text{ needs},\quad \frac{200}{2800} \approx 7\% \text{ wants},\quad \frac{414}{2800} \approx 15\% \text{ savings}` },
        { text: "Needs are far above 50%, mostly because rent alone is 52% of income. Savings is below the 20% target." },
        { text: "Divide the goal by the monthly saving and round up.", latex: tex`\frac{3000}{414} \approx 7.2 \Rightarrow 8 \text{ months}` },
      ],
      answer: "(a) A **$414 surplus**. (b) About **78% needs, 7% wants, 15% savings**: rent pushes needs well past 50%. (c) **8 months** to reach $3000.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "FCAC (Canada.ca)",
      title: "Government of Canada Budget Planner",
      url: "https://itools-ioutils.fcac-acfc.gc.ca/BP-PB/budget-planner",
      mission: "Use the Financial Consumer Agency of Canada's free budget planner to build a realistic monthly budget for a first job or first apartment.",
      challenges: [
        "Enter Maya's numbers from Everyday Life. Does the planner show the same surplus?",
        "Enter Sam's apartment budget. What share of Sam's income goes to housing (rent, utilities and tenant insurance)?",
        "Change one want and one need so that Sam saves at least 20% of income.",
        "Build your own budget for a summer job and set a saving goal with a timeline.",
      ],
      timeEstimate: "15–20 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-appreciation-depreciation",
    title: "Appreciation & Depreciation",
    teaser: "Why is a brand-new $35 000 car worth less than half that five years later?",
    level: "core",
    tags: ["depreciation", "appreciation", "exponential decay", "growth rate", "car value", "resale", "collectibles"],
    covers: [2],
    whyLearn: [
      {
        q: "How much value does a new car lose?",
        a: "A lot, and fastest at the start. At 15% per year, a $35 000 car is worth ⟦35\\,000(0.85)^5 \\approx \\$15\\,530⟧ after five years. The buyer has “spent” almost $19 500 just by owning it.",
      },
      {
        q: "Why is your old phone's trade-in value so low?",
        a: "Phones can lose around 30% of their value a year. A $1200 phone is worth about ⟦1200(0.7)^2 = \\$588⟧ after two years, and less if the screen is scratched.",
      },
      {
        q: "Can anything you buy go up in value?",
        a: "Some things appreciate: homes in growing cities, rare sneakers, vintage guitars and collectible cards. A $3000 guitar gaining 6% a year is worth about $3787 four years later. But appreciation is never guaranteed.",
      },
    ],
    coreMath: {
      summary:
        "**Depreciation** is a loss of value over time; **appreciation** is a gain. When the value changes by the same **percentage** each year, multiply by the same factor every year: ⟦(1 - r)⟧ for depreciation or ⟦(1 + r)⟧ for appreciation. That's exponential change, just like compound interest. Some businesses use **straight-line depreciation** instead, where the value drops by the same **dollar** amount each year (a linear model). Exponential depreciation drops fast at first, then slows down; it never reaches zero.",
      formulas: [
        { label: "Depreciation (same % each year)", latex: tex`V = P(1 - r)^t` },
        { label: "Appreciation (same % each year)", latex: tex`V = P(1 + r)^t` },
        { label: "Straight-line depreciation (same $ each year)", latex: tex`V = P - dt` },
        { label: "Total value lost", latex: tex`\text{loss} = P - V` },
      ],
      keyIdeas: [
        "15% depreciation means multiply by 0.85 each year, not subtract 15% of the original price each year.",
        "Exponential depreciation loses the most dollars in the first year.",
        "Buying a lightly used car lets the first owner absorb the steepest drop.",
        "Compare models: straight-line is simpler; percentage-based is usually closer to real resale prices.",
      ],
    },
    civilian: {
      title: "The real cost of a new phone",
      scenario:
        "You buy a $1200 phone. If it loses 30% of its value each year, after one year it's worth ⟦1200 \\times 0.7 = \\$840⟧ and after two years ⟦840 \\times 0.7 = \\$588⟧. So owning it for two years costs ⟦1200 - 588 = \\$612⟧ in lost value, about $25.50 a month, before any phone plan. Trade it in after one year and you lose $360; keep it four years and it's worth about ⟦1200(0.7)^4 \\approx \\$288⟧.",
      figures: [
        { label: "After 1 year", value: "$840" },
        { label: "After 2 years", value: "$588" },
        { label: "After 4 years", value: "≈ $288" },
      ],
      takeaway: "Depreciation is a hidden monthly cost. Keeping things longer spreads it out.",
    },
    careers: [
      { title: "Insurance Adjuster", sector: "Insurance", description: "Calculates the depreciated value of cars, electronics and furniture after an accident or theft to decide how much a claim pays out." },
      { title: "Real Estate Appraiser", sector: "Housing", description: "Estimates how much a home has appreciated using recent sales and growth rates, which sets mortgage amounts and property taxes." },
      { title: "Accountant", sector: "Business", description: "Records the depreciation of company equipment each year, which lowers the company's taxable income." },
    ],
    mathInAction: {
      problem:
        "Jordan buys a new car for $32 000. Its value depreciates by 18% per year.\n(a) Find the car's value after 4 years.\n(b) A dealer uses straight-line depreciation of $4000 per year instead. What value does that model give after 4 years?\n(c) Jordan's aunt bought a vintage guitar for $3000 that appreciates 6% per year. What is it worth after 4 years?",
      parts: ["Car value (18% per year)", "Straight-line model", "Guitar value"],
      steps: [
        { text: "Depreciation by 18% each year means multiplying by ⟦1 - 0.18 = 0.82⟧ each year.", latex: tex`V = 32\,000(0.82)^4` },
        { text: "Evaluate.", latex: tex`(0.82)^4 \approx 0.4521 \Rightarrow V \approx \$14\,468` },
        { text: "Straight-line: subtract $4000 per year for 4 years.", latex: tex`V = 32\,000 - 4000(4) = \$16\,000` },
        { text: "Appreciation by 6% means multiplying by 1.06 each year.", latex: tex`V = 3000(1.06)^4 \approx \$3787.43` },
        { text: "Compare: the car lost about $17 500 (55%) while the guitar gained about $787 (26%)." },
      ],
      answer: "(a) About **$14 468**. (b) **$16 000** with straight-line depreciation. (c) About **$3787.43**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Depreciating Car vs Appreciating Collectible",
      mission: "The blue curve is a $35 000 car losing value; the orange curve is a $5000 collectible gaining value. Use the sliders to explore how the rates change the race.",
      challenges: [
        "With R = 0.15 and g = 0.06, estimate the year when the collectible becomes worth more than the car.",
        "How long does it take the car to lose half its value at 15% per year?",
        "Change R so the car still has $20 000 of value after 5 years. What rate is that?",
        "Set R = 0. Describe the car's graph. What does it mean in real life?",
      ],
      expressions: [
        { id: "P", latex: "P=35000", slider: { min: 10000, max: 60000, step: 1000 } },
        { id: "R", latex: "R=0.15", slider: { min: 0, max: 0.4, step: 0.01 } },
        { id: "car", latex: "y=P\\left(1-R\\right)^{x}\\left\\{x\\ge0\\right\\}", color: "blue", label: "car", showLabel: true },
        { id: "Q", latex: "Q=5000", slider: { min: 1000, max: 20000, step: 500 } },
        { id: "g", latex: "g=0.06", slider: { min: 0, max: 0.15, step: 0.005 } },
        { id: "col", latex: "y=Q\\left(1+g\\right)^{x}\\left\\{x\\ge0\\right\\}", color: "orange", label: "collectible", showLabel: true },
      ],
      bounds: { left: -0.5, right: 15, bottom: -1000, top: 40000 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-comparing-financial-options",
    title: "Comparing Financial Options",
    teaser: "Is “$0 down and $85 a month” really cheaper than buying the phone outright?",
    level: "core",
    tags: ["comparing options", "total cost", "linear models", "break-even", "phone plans", "subscriptions", "decision-making"],
    covers: [3],
    whyLearn: [
      {
        q: "Is “$0 down” ever actually free?",
        a: "No. “$0 down, $85/month for 24 months” costs ⟦85 \\times 24 = \\$2040⟧. Buying the same phone for $1080 plus a $40/month plan also costs $2040 over 24 months. A refurbished $650 phone with the same plan costs $1610, saving $430.",
      },
      {
        q: "When does a gym membership beat paying per visit?",
        a: "At $45/month vs $12 per drop-in, the break-even is ⟦45 \\div 12 = 3.75⟧ visits. Go 4 or more times a month and the membership wins; go less and you're paying for a card in your wallet.",
      },
      {
        q: "Why do streaming services push annual plans?",
        a: "An annual plan locks in 12 months of revenue. It's cheaper per month for you only if you'd really keep the service all year. Cancelling after 3 months of a monthly plan usually costs less.",
      },
    ],
    coreMath: {
      summary:
        "To compare options fairly, find the **total cost over the same period**. Many options follow a linear model: ⟦C = \\text{upfront} + \\text{monthly} \\times t⟧. Two options **break even** when their costs are equal; before that point one is cheaper and after it the other is. Solve the equation or find where the graphs intersect. Then think about what the math leaves out: what you own at the end, flexibility to cancel, risk and the **opportunity cost** (what else that money could have done).",
      formulas: [
        { label: "Total cost (linear model)", latex: tex`C(t) = U + mt` },
        { label: "Break-even between two options", latex: tex`U_1 + m_1 t = U_2 + m_2 t \;\Rightarrow\; t = \frac{U_2 - U_1}{m_1 - m_2}` },
        { label: "Cost per use", latex: tex`\text{cost per use} = \frac{\text{total cost}}{\text{number of uses}}` },
      ],
      keyIdeas: [
        "Compare over the same time period, using the same units (per month or per year).",
        "The option with the lower upfront cost is often more expensive in the long run.",
        "At the break-even point, both options cost the same; your expected usage decides which side you're on.",
        "Write down non-money factors too: ownership, contract length, cancellation fees and convenience.",
      ],
    },
    civilian: {
      title: "Gym membership or drop-in?",
      scenario:
        "A gym charges $45/month for unlimited visits or $12 per drop-in. Costs: membership ⟦C = 45⟧, drop-in ⟦C = 12v⟧, where v is visits per month. They're equal when ⟦12v = 45⟧, so ⟦v = 3.75⟧. If you go twice a month, drop-ins cost $24 and you save $21. If you go 8 times, drop-ins cost $96 and the membership saves you $51. Be honest about how often you'll actually go: most new memberships are used far less than planned.",
      figures: [
        { label: "Membership", value: "$45/month" },
        { label: "Drop-in", value: "$12/visit" },
        { label: "Break-even", value: "3.75 visits" },
      ],
      takeaway: "The best deal depends on your usage. Find the break-even point, then compare it with your real habits.",
    },
    careers: [
      { title: "Procurement Officer", sector: "Government & Business", description: "Compares supplier quotes by total cost over the contract's life, not just the upfront price, before awarding contracts." },
      { title: "Fleet Manager", sector: "Transportation", description: "Decides whether to lease or buy company vehicles by modelling payments, depreciation, maintenance and resale over several years." },
      { title: "Consumer Journalist", sector: "Media", description: "Breaks down phone, internet and subscription deals into total cost so readers can see which offers really save money." },
    ],
    mathInAction: {
      problem:
        "Leah needs a new phone. Option 1: $0 down, $85/month for 24 months (phone and plan). Option 2: buy the phone for $1080 and pay $40/month for a plan. Option 3: buy a refurbished phone for $650 and pay $40/month for the same plan.\n(a) Find the total cost of each option over 24 months.\n(b) When do Options 1 and 2 cost the same?\n(c) Which option should Leah choose, and what non-money factor might change her mind?",
      parts: ["Total cost over 24 months", "Break-even for Options 1 and 2", "Recommendation"],
      steps: [
        { text: "Option 1: no upfront cost.", latex: tex`C_1 = 85(24) = \$2040` },
        { text: "Options 2 and 3: upfront cost plus 24 months of plan.", latex: tex`C_2 = 1080 + 40(24) = \$2040 \qquad C_3 = 650 + 40(24) = \$1610` },
        { text: "Set Options 1 and 2 equal and solve for t.", latex: tex`85t = 1080 + 40t \Rightarrow 45t = 1080 \Rightarrow t = 24 \text{ months}` },
        { text: "So Options 1 and 2 cost exactly the same over a 24-month contract. Option 3 is $430 cheaper." },
        { text: "Non-money factors: Option 1 needs no big payment now; a refurbished phone may have a shorter warranty or older battery." },
      ],
      answer: "(a) **$2040, $2040 and $1610**. (b) They're equal at **24 months**. (c) **Option 3** saves **$430**, if Leah can pay $650 upfront and is comfortable with a refurbished phone.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Phone Deal Showdown",
      mission: "Each line is the total cost of a phone option over time. Change the upfront costs and monthly prices to see when each deal wins.",
      challenges: [
        "Find the month where the blue and red lines cross. Does it match the worked solution?",
        "A store offers Option 1 at $75/month instead. Change m1. When does it now break even with Option 2?",
        "Find a refurbished price U3 that makes Option 3 exactly $600 cheaper than Option 1 at 24 months.",
        "Leah keeps her phone 36 months. Which option is cheapest then? (Assume she keeps paying each plan.)",
      ],
      expressions: [
        { id: "U1", latex: "U_{1}=0", slider: { min: 0, max: 500, step: 25 } },
        { id: "m1", latex: "m_{1}=85", slider: { min: 30, max: 120, step: 1 } },
        { id: "o1", latex: "y=U_{1}+m_{1}x\\left\\{x\\ge0\\right\\}", color: "blue", label: "Option 1: tab", showLabel: true },
        { id: "U2", latex: "U_{2}=1080", slider: { min: 0, max: 1600, step: 10 } },
        { id: "m2", latex: "m_{2}=40", slider: { min: 15, max: 80, step: 1 } },
        { id: "o2", latex: "y=U_{2}+m_{2}x\\left\\{x\\ge0\\right\\}", color: "red", label: "Option 2: buy new", showLabel: true },
        { id: "U3", latex: "U_{3}=650", slider: { min: 0, max: 1200, step: 10 } },
        { id: "o3", latex: "y=U_{3}+m_{2}x\\left\\{x\\ge0\\right\\}", color: "green", label: "Option 3: refurbished", showLabel: true },
      ],
      bounds: { left: -1, right: 36, bottom: -100, top: 3500 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-tax-discounts-currency",
    title: "Sales Tax, Discounts, Markups & Currency Exchange",
    teaser: "Can a store raise its prices 40%, then offer “30% off” and still call it a sale?",
    level: "core",
    tags: ["HST", "sales tax", "discount", "markup", "percent", "currency exchange", "exchange rate", "shopping"],
    covers: [4],
    whyLearn: [
      {
        q: "Does it matter whether the discount or the HST is applied first?",
        a: "No! ⟦0.75 \\times 1.13 = 1.13 \\times 0.75 = 0.8475⟧. Multiplication works in any order, so 25% off then 13% HST gives the same total as HST then 25% off.",
      },
      {
        q: "Can a “30% off” sale be fake?",
        a: "Yes. Mark a $100 item up 40% to $140, then take 30% off: ⟦140 \\times 0.7 = \\$98⟧. The “sale” is only 2% below the original price.",
      },
      {
        q: "Is 20% off plus an extra 10% off the same as 30% off?",
        a: "No. ⟦0.8 \\times 0.9 = 0.72⟧, so it's 28% off. The second discount is taken from the already-reduced price.",
      },
      {
        q: "Why do you lose money exchanging currency twice?",
        a: "Banks sell US dollars at a higher rate than they buy them back. Exchange $500 CAD to USD and straight back and you can lose $10 or more without spending anything.",
      },
    ],
    coreMath: {
      summary:
        "A percent change becomes a **multiplier**: increasing by ⟦r⟧ means multiplying by ⟦(1 + r)⟧; decreasing by ⟦r⟧ means multiplying by ⟦(1 - r)⟧. Ontario's **HST** is 13%, so multiply a pre-tax price by 1.13. A **markup** raises a cost price to a selling price; a **discount** lowers a price. Successive percents multiply; they don't add. **Exchange rates** convert between currencies: multiply by the rate when it's given as “target per original”, and divide when it's “original per target”. Banks use a **spread** (different buy and sell rates) to earn money on every exchange.",
      formulas: [
        { label: "Percent change as a multiplier", latex: tex`\text{new} = \text{original} \times (1 \pm r)` },
        { label: "Discount then HST (Ontario)", latex: tex`\text{total} = \text{price} \times (1 - d) \times 1.13` },
        { label: "Successive changes", latex: tex`\text{overall factor} = (1 + r_1)(1 + r_2)\cdots` },
        { label: "Currency exchange", latex: tex`\text{USD} = \frac{\text{CAD}}{\text{CAD per USD}} \qquad \text{CAD} = \text{USD} \times \text{CAD per USD}` },
      ],
      keyIdeas: [
        "Percent off is taken from the current price, so stacked discounts are less than their sum.",
        "Order doesn't matter for multiplying discounts and tax.",
        "A markup and an equal-percent discount don't cancel: ×1.25 then ×0.75 = ×0.9375.",
        "Check exchange rates: banks' posted rates include a spread, so they're worse than the official rate.",
      ],
    },
    civilian: {
      title: "Black Friday at the mall",
      scenario:
        "A $60 hoodie is 25% off, plus 13% HST: ⟦60 \\times 0.75 \\times 1.13 = \\$50.85⟧. Across the hall, a jacket's tag says “was $140, now 30% off: $98”. But you photographed that jacket last month at $100. The store marked it up 40% before the sale: ⟦100 \\times 1.4 \\times 0.7 = 98⟧, so the real discount is only 2%. With HST, you pay ⟦98 \\times 1.13 = \\$110.74⟧, not much less than the old $113.",
      figures: [
        { label: "Hoodie total", value: "$50.85" },
        { label: "Jacket “sale”", value: "only 2% off" },
        { label: "Jacket total", value: "$110.74" },
      ],
      takeaway: "Turn every percent into a multiplier and you'll see through fake sales in seconds.",
    },
    careers: [
      { title: "Retail Buyer", sector: "Retail", description: "Sets markups on wholesale costs and plans discount levels so sale prices still make a profit." },
      { title: "Customs Broker", sector: "Trade", description: "Converts foreign invoices into Canadian dollars and calculates duties and taxes owed on goods crossing the border." },
      { title: "Foreign Exchange Trader", sector: "Banking", description: "Buys and sells currencies, earning money on the spread between buy and sell rates and on small changes in exchange rates." },
    ],
    mathInAction: {
      problem:
        "Before a day trip to Buffalo, you exchange $500 CAD at a bank that sells US dollars at 1.42 CAD per USD. You spend US$290 in the US. Back home, the bank buys your leftover US dollars at 1.34 CAD per USD.\n(a) How many US dollars do you get?\n(b) How many US dollars are left, and how many Canadian dollars do you get back for them?\n(c) How much did exchanging the leftover money both ways cost you?",
      parts: ["USD received", "Leftover and converted back", "Cost of the round trip"],
      steps: [
        { text: "The rate is CAD per USD, so divide to get USD.", latex: tex`500 \div 1.42 \approx \text{US}\$352.11` },
        { text: "Subtract what you spent.", latex: tex`352.11 - 290 = \text{US}\$62.11` },
        { text: "Convert back at the bank's buying rate (multiply, because the rate is CAD per USD).", latex: tex`62.11 \times 1.34 \approx \$83.23 \text{ CAD}` },
        { text: "Those US$62.11 originally cost you:", latex: tex`62.11 \times 1.42 \approx \$88.20 \text{ CAD}` },
        { text: "The difference is the cost of the bank's spread.", latex: tex`88.20 - 83.23 = \$4.97` },
      ],
      answer: "(a) About **US$352.11**. (b) **US$62.11** left, which converts back to about **$83.23 CAD**. (c) The round trip cost about **$4.97**, because of the gap between buy and sell rates.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Bank of Canada",
      title: "Bank of Canada Currency Converter",
      url: "https://www.bankofcanada.ca/rates/exchange/currency-converter/",
      mission: "Use the Bank of Canada's official exchange rates to convert real prices, then compare them with what a bank or store would charge you.",
      challenges: [
        "Look up today's USD rate. Convert a US$80 pair of sneakers into Canadian dollars.",
        "Find the USD rate from exactly one year ago. Would the same sneakers have cost more or less in CAD?",
        "A bank sells USD at 3% above the official rate. How much would you pay in CAD for US$300?",
        "Convert $100 CAD to euros and to Japanese yen. Explain why the yen number is so much bigger.",
      ],
      timeEstimate: "10–15 min",
    },
  },
]
