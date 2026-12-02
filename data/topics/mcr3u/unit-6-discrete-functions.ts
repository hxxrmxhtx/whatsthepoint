import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcr3uUnit6Topics: Topic[] = [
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
        "Priya puts $100/month into a TFSA from 16 to 25 (120 payments) at 7%/yr compounded monthly, then stops: ⟦FV = 100\\left[\\tfrac{(1.005833)^{120} - 1}{0.005833}\\right] \\approx \\$17\\,308⟧. That lump sum compounds for 40 more years to ⟦\\approx \\$282\\,000⟧ by 65. Marcus starts at 26 and invests $100/month for 39 years (468 payments): ⟦FV \\approx \\$243\\,600⟧. Priya put in $12 000, Marcus $46 800, yet Priya ends up ahead.",
      figures: [
        { label: "Priya invests", value: "$12 000" },
        { label: "Marcus invests", value: "$46 800" },
        { label: "At 65 (7%)", value: "Priya ≈ $282k · Marcus ≈ $244k" },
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
        "Switch to Simple vs Compound. Set $0 start, $375/month, 4.2%, 5 years, monthly compounding. Does it reach about $25 000 (the worked problem)?",
        "Explain why the curves are geometric series, using the words 'common ratio'.",
      ],
      config: { startTab: "early-vs-late" },
    },
  },
]
