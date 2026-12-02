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
        "Credit Card Trap: with a $2500 balance at 19.99%, find the monthly payment that clears the card in under 2 years.",
        "Back on Simple vs Compound, use the Rule of 72 at 8% and check the graph actually doubles in about 9 years.",
      ],
      config: { principal: 2500, ratePercent: 4.5, years: 10, monthlyContribution: 0, startTab: "growth" },
    },
  },
]
