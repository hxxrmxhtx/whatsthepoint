import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const generalCalculusTopics: Topic[] = [
  {
    id: "gen-rate-and-accumulation",
    title: "Rate vs Accumulation: The Two Big Ideas of Calculus",
    teaser: "Your speedometer shows a rate; your odometer adds it up. That pair is all of calculus in one dashboard.",
    level: "core",
    tags: ["rate of change", "accumulation", "slope", "area under a curve", "derivative", "integral", "MCV4U preview"],
    covers: [0, 2],
    whyLearn: [
      {
        q: "What do a speedometer and an odometer have to do with calculus?",
        a: "Speed is the rate of change of distance (a derivative). Distance is the accumulated speed over time (an integral). Your car does calculus every second.",
      },
      {
        q: "Why does area under a graph mean anything?",
        a: "Rate × time = amount. On a rate graph, each thin rectangle's area is rate × time, so the total area is the total amount accumulated.",
      },
      {
        q: "Have I already seen this before Grade 12?",
        a: "Yes: slope as a rate in Grade 9, average rate of change in Grades 11 and 12, distance = speed × time in science. Calculus just makes it work when the rate keeps changing.",
      },
    ],
    coreMath: {
      summary:
        "Calculus rests on two linked ideas. **Rate of change** asks how fast something is changing: on a graph of the amount, it's the **slope**; in calculus, it's the **derivative**. **Accumulation** asks how much has built up: on a graph of the rate, it's the **area under the curve**; in calculus, it's the **integral**. When the rate is constant, amount = rate × time. When the rate changes, add up rate × time over many short intervals. The two ideas undo each other (the **Fundamental Theorem of Calculus**): the slope of the accumulated amount is the rate.",
      formulas: [
        { label: "Constant rate", latex: tex`\Delta\text{amount} = \text{rate} \times \Delta t` },
        { label: "Average rate of change", latex: tex`\frac{\Delta y}{\Delta x} = \frac{f(b) - f(a)}{b - a}` },
        { label: "Accumulation as a sum", latex: tex`\Delta\text{amount} \approx \sum r_i\,\Delta t_i` },
        { label: "Fundamental Theorem (preview)", latex: tex`\frac{d}{dt}\int_0^t r(s)\,ds = r(t)` },
      ],
      keyIdeas: [
        "Positive rate → the amount rises; negative rate → it falls; zero rate → it's flat.",
        "Area below the time axis counts as negative accumulation.",
        "The steepest part of the amount graph is where the rate is largest.",
        "Units check: (L/min) × min = L.",
      ],
    },
    civilian: {
      title: "A road trip on the dashboard",
      scenario:
        "You drive 1.5 hours on the highway at 100 km/h, then 0.5 hours through town at 50 km/h. The speedometer graph is two flat steps. The odometer adds 100 × 1.5 = 150 km and then 50 × 0.5 = 25 km, for 175 km total: exactly the area under the speed graph. On a distance-time graph the highway part is steeper (slope 100) than the town part (slope 50). Speed is the slope of distance; distance is the area under speed.",
      figures: [
        { label: "Highway", value: "100 km/h × 1.5 h" },
        { label: "Town", value: "50 km/h × 0.5 h" },
        { label: "Total distance", value: "175 km" },
      ],
      takeaway: "Rate is slope; accumulation is area.",
    },
    careers: [
      { title: "Hydrologist", sector: "Environment", description: "Integrates river flow rates over time to find the total volume of water entering a reservoir after a storm." },
      { title: "Energy Analyst", sector: "Utilities", description: "Adds up power use (rate, in kW) over the day to get energy used (kWh), which is what appears on every hydro bill." },
      { title: "Pharmacologist", sector: "Health Research", description: "Studies the rate a drug enters and leaves the blood, and the total exposure measured as the area under the concentration curve." },
    ],
    mathInAction: {
      problem:
        "A 200 L tank starts with 40 L. For the first 4 minutes water flows in at 15 L/min, for the next 4 minutes the tap is off, and for the last 4 minutes water drains at 10 L/min. (a) Find the amount at 4, 8 and 12 minutes. (b) Find the net change over 12 minutes as a total area. (c) Describe the slope of the amount graph in each interval.",
      parts: ["Amounts", "Net change", "Slopes"],
      steps: [
        { text: "(a) First interval: add rate × time.", latex: tex`40 + 15(4) = 100\text{ L at } t = 4` },
        { text: "Second interval: rate 0, so no change.", latex: tex`100\text{ L at } t = 8` },
        { text: "Third interval: draining.", latex: tex`100 - 10(4) = 60\text{ L at } t = 12` },
        { text: "(b) Signed areas under the rate graph.", latex: tex`15(4) + 0(4) + (-10)(4) = 60 + 0 - 40 = 20\text{ L}` },
        { text: "(c) The amount graph has slope 15, then 0 (flat), then −10: always equal to the rate." },
      ],
      answer: "(a) **100 L**, **100 L** and **60 L**; (b) net change **+20 L** (60 − 40 = 20 ✓); (c) slopes 15, 0 and −10 L/min, matching the rate.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "accumulation-tank",
      title: "Rate vs Accumulation Tank",
      mission: "Set the tap's flow rate for six 2-minute blocks. The top graph is the rate and the bottom graph is the water in the tank. Scrub through time and connect the height of the top graph to the slope of the bottom one.",
      challenges: [
        "Load “Fill, pause, drain” and start with 40 L. Check the amounts at 4, 8 and 12 minutes against the worked solution.",
        "Design rates that end with exactly the same amount you started with. What must the total area be?",
        "Make the tank overflow, then fix it by changing only one block.",
        "Load “Leaky bathtub”. Where is the amount highest? What is the rate doing at that moment?",
      ],
      config: { start: 40 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-infinity-and-limits",
    title: "Infinity, Limits & Zeno's Paradox",
    teaser: "Is 0.999… really equal to 1? An ancient paradox and a bouncing ball say yes.",
    level: "core",
    tags: ["limits", "infinite series", "geometric series", "Zeno's paradox", "repeating decimals", "convergence", "MCR3U", "MCV4U"],
    covers: [0, 2],
    whyLearn: [
      {
        q: "How can infinitely many steps add up to a finite distance?",
        a: "Walk half the way, then half the rest, and so on: 1/2 + 1/4 + 1/8 + … gets closer and closer to 1 and never passes it. The limit of the sum is exactly 1.",
      },
      {
        q: "Is 0.999… really the same number as 1?",
        a: "Yes. 0.999… = 9/10 + 9/100 + … is a geometric series with sum 1. There is no number between them.",
      },
      {
        q: "How far does a bouncing ball travel before it stops?",
        a: "Infinitely many bounces, but a finite distance. Dropped from 2 m and rebounding to 60% each time, it travels exactly 8 m in total.",
      },
    ],
    coreMath: {
      summary:
        "A **limit** describes what a quantity approaches as something grows without bound or gets closer to a value. An **infinite geometric series** ⟦a + ar + ar^2 + \\cdots⟧ adds terms that shrink by a common ratio ⟦r⟧. Its **partial sums** ⟦S_n⟧ approach a finite limit when ⟦|r| < 1⟧ (the series **converges**); otherwise they grow without bound (**diverge**). The idea connects MCR3U sequences and series, MHF4U asymptotes and MCV4U limits, and it resolves Zeno's 2400-year-old paradox about motion.",
      formulas: [
        { label: "Partial sum", latex: tex`S_n = \frac{a(1 - r^n)}{1 - r}` },
        { label: "Infinite sum (|r| < 1)", latex: tex`S_\infty = \lim_{n\to\infty} S_n = \frac{a}{1 - r}` },
        { label: "Zeno's walk", latex: tex`\tfrac12 + \tfrac14 + \tfrac18 + \cdots = \frac{1/2}{1 - 1/2} = 1` },
        { label: "Repeating decimal", latex: tex`0.\overline{9} = \frac{0.9}{1 - 0.1} = 1` },
      ],
      keyIdeas: [
        "Infinitely many terms can have a finite sum, but only if they shrink fast enough.",
        "If |r| ≥ 1, the partial sums don't settle down.",
        "A limit is a value approached, whether or not it's ever reached.",
        "Every repeating decimal is a geometric series, so every repeating decimal is a fraction.",
      ],
    },
    civilian: {
      title: "The bouncing basketball",
      scenario:
        "Drop a ball from 2 m. Each bounce reaches 60% of the previous height: 1.2 m, 0.72 m, 0.432 m and so on. The ball falls 2 m, then travels up and down for every bounce: 2 + 2(1.2 + 0.72 + 0.432 + …). The bracket is a geometric series with sum 1.2 ÷ (1 − 0.6) = 3, so the total distance is 2 + 2(3) = 8 m. In reality the ball stops after a dozen or so visible bounces, but the math explains why the total stays near 8 m no matter how many tiny bounces you count.",
      figures: [
        { label: "Drop height", value: "2 m" },
        { label: "Bounce ratio", value: "0.6" },
        { label: "Total distance", value: "8 m" },
      ],
      takeaway: "Infinitely many shrinking pieces can add to a finite total.",
    },
    careers: [
      { title: "Actuary", sector: "Insurance", description: "Values payments that continue indefinitely, like perpetual pensions, using the sum of an infinite geometric series." },
      { title: "Audio Engineer", sector: "Media", description: "Models echoes and reverb as geometric series of shrinking reflections to predict how long a sound lingers in a room." },
      { title: "Economist", sector: "Government", description: "Uses the spending multiplier, an infinite geometric series, to estimate the total effect of new government spending on the economy." },
    ],
    mathInAction: {
      problem:
        "(a) Zeno walks half the distance to a wall 1 m away, then half the remaining distance, and so on. Find the total distance after 10 steps and in the limit. (b) Show that ⟦0.\\overline{9} = 1⟧. (c) A ball dropped from 2 m rebounds to 60% of its previous height each time. Find the total vertical distance travelled.",
      parts: ["Zeno's walk", "0.999… = 1", "Bouncing ball"],
      steps: [
        { text: "(a) Geometric series with ⟦a = \\tfrac12⟧, ⟦r = \\tfrac12⟧.", latex: tex`S_{10} = \frac{\frac12\left(1 - \left(\frac12\right)^{10}\right)}{1 - \frac12} = 1 - \frac{1}{1024} \approx 0.999` },
        { text: "In the limit, ⟦r^n \\to 0⟧.", latex: tex`S_\infty = \frac{1/2}{1 - 1/2} = 1\text{ m}` },
        { text: "(b) Write the decimal as a series with ⟦a = 0.9⟧ and ⟦r = 0.1⟧.", latex: tex`0.9 + 0.09 + 0.009 + \cdots = \frac{0.9}{1 - 0.1} = \frac{0.9}{0.9} = 1` },
        { text: "(c) The rebound heights form a series with ⟦a = 1.2⟧, ⟦r = 0.6⟧; each is travelled up and down.", latex: tex`2 + 2\cdot\frac{1.2}{1 - 0.6} = 2 + 2(3) = 8\text{ m}` },
      ],
      answer: "(a) ⟦1 - \\tfrac{1}{1024} \\approx 0.999⟧ m after 10 steps, and exactly **1 m** in the limit; (b) the series sums to 1; (c) **8 m**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Partial Sums Approaching a Limit",
      mission: "Each dot is a partial sum S_n of the geometric series a + ar + ar² + …, and the dashed line is the limit a ÷ (1 − R). Change a and R and watch whether the dots settle onto the line, and how fast.",
      challenges: [
        "Set a = 0.5 and R = 0.5 (Zeno's walk). After how many terms is S_n within 0.01 of the limit?",
        "Set a = 0.9 and R = 0.1. What number do the dots approach, and what does that say about 0.999…?",
        "Make R negative, like −0.6. Describe how the partial sums approach the limit now.",
        "Push R close to 1. Why does the limit get bigger and the convergence slower?",
      ],
      expressions: [
        { id: "a", latex: "a=0.5", slider: { min: 0.1, max: 1, step: 0.05 } },
        { id: "R", latex: "R=0.5", slider: { min: -0.8, max: 0.9, step: 0.05 } },
        { id: "N", latex: "N=\\left[1,...,30\\right]" },
        { id: "S", latex: "\\left(N,\\frac{a\\left(1-R^{N}\\right)}{1-R}\\right)", color: "blue" },
        { id: "L", latex: "y=\\frac{a}{1-R}", color: "red", lineStyle: "DASHED" },
      ],
      bounds: { left: 0, right: 31, bottom: -0.5, top: 10.5 },
    },
  },
]

export const generalDataTopics: Topic[] = [
  {
    id: "gen-misleading-statistics",
    title: "How to Spot Misleading Statistics in the Media",
    teaser: "Every number in the headline is true, and the headline is still misleading. Here's how it's done.",
    level: "core",
    tags: ["media literacy", "misleading graphs", "relative risk", "mean vs median", "sampling bias", "correlation", "critical thinking"],
    covers: [0, 2],
    whyLearn: [
      {
        q: "Can a statistic be true and still misleading?",
        a: "Easily. “Doubles your risk” can mean going from 1 in 100 000 to 2 in 100 000. The number is correct; the impression is not.",
      },
      {
        q: "Why do companies report the average salary instead of the median?",
        a: "One huge salary drags the mean up. A startup can truthfully advertise a $150 000 average while 9 of its 10 employees earn $50 000.",
      },
      {
        q: "What are the most common tricks?",
        a: "Truncated axes, biased samples, correlation sold as causation, cherry-picked time windows, missing control groups and relative risk without absolute numbers.",
      },
    ],
    coreMath: {
      summary:
        "Misleading statistics usually use real numbers presented badly. Check the **graph** (does the axis start at 0? are intervals equal?), the **sample** (who was asked, and who was left out?), the **comparison** (relative change vs absolute change, percent vs percentage points), the **summary statistic** (mean vs median when there are outliers), the **time window** (why does the chart start there?) and the **claim** (does the study design support cause and effect?). The **lie factor** compares the size of an effect in a graphic with its size in the data.",
      formulas: [
        { label: "Relative change", latex: tex`\frac{\text{new} - \text{old}}{\text{old}} \times 100\%` },
        { label: "Absolute change", latex: tex`\text{new} - \text{old}` },
        { label: "Lie factor", latex: tex`\text{lie factor} = \frac{\text{effect shown in graphic}}{\text{effect in data}}` },
        { label: "Mean vs median", latex: tex`\bar{x} = \frac{\sum x}{n}, \quad \text{median} = \text{middle value}` },
      ],
      keyIdeas: [
        "Ask “compared with what?” and “out of how many?”",
        "Percent and percentage points are different units.",
        "Look for who funded the study and who was in the sample.",
        "If a headline sounds amazing, check the base numbers.",
      ],
    },
    civilian: {
      title: "The snack-risk headline",
      scenario:
        "A headline says a popular snack “DOUBLES your risk” of a rare disease. The study found the risk went from 1 in 100 000 people to 2 in 100 000. The relative increase is 100%, which sounds terrifying. The absolute increase is 1 extra case per 100 000 people, or 0.001 percentage points. If 1 million Canadians ate the snack, you'd expect about 10 extra cases, which is worth knowing but far less alarming than “doubles”.",
      figures: [
        { label: "Relative change", value: "+100%" },
        { label: "Absolute change", value: "+1 per 100 000" },
        { label: "Per million people", value: "≈ 10 cases" },
      ],
      takeaway: "Always ask for the absolute numbers behind a relative claim.",
    },
    careers: [
      { title: "Fact-Checker", sector: "Journalism", description: "Traces viral statistics back to the original study to check the sample, the base numbers and whether the headline matches the data." },
      { title: "Health Communicator", sector: "Public Health", description: "Translates research results into absolute risks people can understand, so public advice isn't driven by scary relative numbers." },
      { title: "Competition Law Analyst", sector: "Regulation", description: "Reviews advertising claims and charts for misleading presentations, and requires companies to correct them." },
    ],
    mathInAction: {
      problem:
        "(a) A startup's 10 salaries are $1 050 000 (the CEO) and $50 000 for each of the other 9 employees. Find the mean and median and say which an honest job ad should report. (b) A risk rises from 1 in 100 000 to 2 in 100 000. Find the relative and absolute changes. (c) A bar chart shows gas at $1.52/L and $1.58/L with the axis starting at $1.50. Find the lie factor.",
      parts: ["Mean vs median", "Relative vs absolute", "Lie factor"],
      steps: [
        { text: "(a) Mean.", latex: tex`\bar{x} = \frac{1\,050\,000 + 9(50\,000)}{10} = \frac{1\,500\,000}{10} = \$150\,000` },
        { text: "The median is the average of the 5th and 6th salaries in order: both $50 000. An honest ad reports the median, $50 000, what a typical employee earns." },
        { text: "(b) Relative change: ⟦\\frac{2 - 1}{1} = 100\\%⟧. Absolute change: 1 extra case per 100 000 people, or 0.001 percentage points." },
        { text: "(c) Visible bars are 0.02 and 0.08 above the axis start, so the second looks 4 times as tall: a 300% visual difference. The real difference is ⟦\\frac{0.06}{1.52} \\approx 3.95\\%⟧.", latex: tex`\text{lie factor} = \frac{300\%}{3.95\%} \approx 76` },
      ],
      answer: "(a) mean **$150 000**, median **$50 000**: report the median; (b) **+100%** relative, **+1 per 100 000** absolute; (c) lie factor ≈ **76**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "media-literacy-lab",
      title: "Headline Flaw Detector",
      mission: "Eight headlines, each built on true numbers. Read the detail behind each one and click the flaw that makes it misleading. Aim to spot all eight.",
      challenges: [
        "Work through all eight headlines. Which flaw was hardest to spot?",
        "For the gas-price headline, sketch the honest version of the chart starting at $0.",
        "For the salary headline, which single statistic would make the ad honest?",
        "Find a real headline this week and decide which of the eight flaws, if any, it uses.",
      ],
      config: { startTab: "headlines" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-randomness-and-streaks",
    title: "Coincidence vs Skill: How Randomness Fools Us",
    teaser: "Out of 1000 people flipping coins, one will probably “predict” the market 10 years in a row.",
    level: "core",
    tags: ["randomness", "streaks", "probability", "survivorship bias", "hot hand", "law of large numbers", "coincidence"],
    covers: [3],
    whyLearn: [
      {
        q: "Why do some stock pickers have amazing track records?",
        a: "With thousands of them, a few will be right 10 years in a row by luck alone. You hear about the winners, not the thousands who failed: survivorship bias.",
      },
      {
        q: "Is a basketball player who's made 5 in a row “on fire”?",
        a: "A 50% shooter taking 20 shots has about a 25% chance of a run of 5 or more makes, purely by chance. Streaks are normal in random data.",
      },
      {
        q: "Why do coincidences feel so unlikely?",
        a: "We notice the one match and ignore the millions of chances for one. With enough opportunities, rare events become almost certain.",
      },
    ],
    coreMath: {
      summary:
        "Random processes produce **streaks and clusters** far more often than intuition expects. For independent events, multiply probabilities: ⟦n⟧ correct coin calls in a row has probability ⟦(\\tfrac12)^n⟧. But among ⟦N⟧ people, the chance that **at least one** does it is ⟦1 - (1 - p)^N⟧, which can be large. **Survivorship bias** is focusing on the winners while ignoring everyone who failed. **Regression to the mean** says extreme results are usually followed by more ordinary ones, because luck doesn't repeat on schedule.",
      formulas: [
        { label: "n independent successes", latex: tex`P = p^n` },
        { label: "At least one among N people", latex: tex`P(\text{at least one}) = 1 - (1 - p)^N` },
        { label: "Expected number of “perfect” records", latex: tex`E = N \cdot p^n` },
      ],
      keyIdeas: [
        "Ask how many people (or chances) were in the pool, not just how impressive the winner is.",
        "A long streak alone is not evidence of skill.",
        "Past random results don't change future probabilities.",
        "Real skill shows up as consistency in new, out-of-sample tests.",
      ],
    },
    civilian: {
      title: "The “hot hand” at the free-throw line",
      scenario:
        "A player who makes 50% of her shots takes 20 shots in a game. By pure chance, the probability she makes at least 5 in a row somewhere in those 20 shots is about 25%. So in a season of 40 games, she'd be expected to have about 10 games with a 5-shot streak, with no change in skill at all. Fans and commentators see a “hot hand”; the math sees a coin that's flipped a lot.",
      figures: [
        { label: "Shooting %", value: "50%" },
        { label: "P(5+ streak in 20)", value: "≈ 25%" },
        { label: "Streak games per 40", value: "≈ 10" },
      ],
      takeaway: "Random doesn't mean evenly spread: streaks are built in.",
    },
    careers: [
      { title: "Investment Analyst", sector: "Finance", description: "Tests whether a fund manager's record beats what luck alone would produce among thousands of funds before recommending them." },
      { title: "Sports Statistician", sector: "Pro Sports", description: "Separates real skill changes from random streaks so teams don't overpay for a lucky season." },
      { title: "Clinical Researcher", sector: "Health Research", description: "Controls for chance findings when many outcomes are tested, so a lucky result isn't reported as a medical breakthrough." },
    ],
    mathInAction: {
      problem:
        "1000 “gurus” each predict the stock market's direction for 10 years by flipping a fair coin. (a) Find the probability that one particular guru is right all 10 years. (b) Find the expected number of gurus with perfect records. (c) Find the probability that at least one guru has a perfect record.",
      parts: ["One guru", "Expected number", "At least one"],
      steps: [
        { text: "(a) Ten independent calls, each with probability ⟦\\tfrac12⟧.", latex: tex`P = \left(\tfrac12\right)^{10} = \frac{1}{1024} \approx 0.00098` },
        { text: "(b) Multiply by the number of gurus.", latex: tex`E = 1000 \times \frac{1}{1024} \approx 0.98` },
        { text: "(c) Use the complement: no guru is perfect.", latex: tex`P(\text{none}) = \left(\tfrac{1023}{1024}\right)^{1000} \approx 0.376` },
        { text: "Subtract from 1.", latex: tex`P(\text{at least one}) \approx 1 - 0.376 = 0.624` },
      ],
      answer: "(a) **1 in 1024**; (b) about **1 guru**; (c) about **62%**: a “perfect” record is more likely than not, with no skill at all.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "media-literacy-lab",
      title: "Coin-Flip Gurus",
      mission: "Give a crowd of “investment gurus” coins instead of skill and run their predictions over several years. Compare the number of perfect records with what pure luck predicts.",
      challenges: [
        "Run 1000 gurus for 10 years several times. How often does at least one get a perfect record?",
        "Set 15 years. With the maximum 10 000 gurus, how many perfect records does the lab expect? How many gurus would you need for one?",
        "Describe the shape of the histogram. Which number of correct years is most common?",
        "Explain survivorship bias using what you see: who would a newspaper interview?",
      ],
      config: { startTab: "gurus" },
    },
  },
]
