import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mpm2dUnit1Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-equations-of-lines",
    title: "Equations of Lines: Slope-Intercept, Standard & Point-Slope",
    teaser: "How does a GPS draw your exact route line from just two location pings?",
    level: "core",
    tags: ["equation of a line", "slope-intercept", "standard form", "point-slope", "slope", "linear relations review"],
    covers: [0],
    whyLearn: [
      {
        q: "How can a phone draw your path from just two GPS pings?",
        a: "Two points determine exactly one line. The app computes the slope between pings and writes the line's equation to predict where you'll be next.",
      },
      {
        q: "Why do engineers prefer Ax + By = C for budget limits?",
        a: "Standard form handles two quantities naturally: 12x + 8y = 480 means “x adult tickets and y child tickets spend exactly $480”, and the intercepts are instant.",
      },
      {
        q: "How do forensic analysts reconstruct a bullet's path?",
        a: "They know one point (the entry hole) and the angle (slope), and use point-slope form to project the line back to its source.",
      },
    ],
    coreMath: {
      summary:
        "A line can be written three ways, and each is best for a different job. **Slope-intercept** ⟦y = mx + b⟧ is quickest to graph. **Standard form** ⟦Ax + By + C = 0⟧ (with integer ⟦A, B, C⟧) is best when two quantities share a total, and gives intercepts fast. **Point-slope** ⟦y - y_1 = m(x - x_1)⟧ is the fastest way to write a line when you know one point and the slope (or two points).",
      formulas: [
        { label: "Slope", latex: tex`m = \frac{y_2 - y_1}{x_2 - x_1}` },
        { label: "Slope-intercept form", latex: tex`y = mx + b` },
        { label: "Point-slope form", latex: tex`y - y_1 = m(x - x_1)` },
        { label: "Standard form", latex: tex`Ax + By + C = 0 \quad \Rightarrow \quad m = -\frac{A}{B}` },
        { label: "Intercepts from standard form", latex: tex`x\text{-int} = -\tfrac{C}{A}\ (y = 0), \qquad y\text{-int} = -\tfrac{C}{B}\ (x = 0)` },
      ],
      keyIdeas: [
        "Two points → find m first → then use point-slope with either point.",
        "To convert to standard form, clear fractions and move everything to one side with ⟦A > 0⟧.",
        "Vertical lines ⟦x = k⟧ have undefined slope; horizontal lines ⟦y = k⟧ have ⟦m = 0⟧.",
        "All three forms describe the same set of points; graph them and they overlap perfectly.",
      ],
    },
    civilian: {
      title: "Concert ticket budget",
      scenario:
        "Your class has $480 for a field trip to a matinee. Adult (chaperone) tickets cost $12 and student tickets cost $8. Standard form: ⟦12a + 8s = 480⟧. Intercepts: ⟦a = 40⟧ (all adults, which makes no sense) or ⟦s = 60⟧ (all students). With the 1 : 10 chaperone ratio the board requires, substitute ⟦s = 10a⟧: ⟦12a + 80a = 480⟧, so ⟦a \\approx 5.2⟧. Round down to 5 chaperones, which allows 50 students: ⟦12(5) + 8(50) = \\$460⟧, leaving $20 for snacks.",
      figures: [
        { label: "Budget line", value: "12a + 8s = 480" },
        { label: "Max students (0 adults)", value: "60" },
        { label: "With 1:10 ratio", value: "5 adults, 50 students" },
      ],
      takeaway: "Standard form is a budget written as an equation. Every point on the line spends exactly the full budget.",
    },
    careers: [
      { title: "GIS Technician", sector: "Geomatics", description: "Writes line equations between survey coordinates to map property boundaries, pipelines and roads for Ontario municipalities." },
      { title: "Forensic Investigator", sector: "Law Enforcement", description: "Uses point-slope reasoning to reconstruct trajectories from impact points and angles at a scene." },
      { title: "Operations Analyst", sector: "Business", description: "Models resource constraints (labour hours, budget) in standard form to find feasible production plans." },
    ],
    mathInAction: {
      problem:
        "A drone flies in a straight line. At ⟦t = 2⟧ s it's at an altitude of 38 m and at ⟦t = 7⟧ s it's at 18 m. (a) Find the rate of change of altitude. (b) Write the equation in point-slope form, then slope-intercept form. (c) Write it in standard form. (d) When will the drone land?",
      parts: ["Rate of change", "Point-slope → slope-intercept", "Standard form", "Landing time"],
      steps: [
        { text: "Slope from (2, 38) and (7, 18).", latex: tex`m = \frac{18 - 38}{7 - 2} = \frac{-20}{5} = -4\ \text{m/s}` },
        { text: "Point-slope using (2, 38).", latex: tex`h - 38 = -4(t - 2)` },
        { text: "Distribute and isolate ⟦h⟧.", latex: tex`h = -4t + 8 + 38 = -4t + 46` },
        { text: "Standard form: move all terms to one side, with a positive ⟦t⟧ coefficient.", latex: tex`4t + h - 46 = 0` },
        { text: "Landing means ⟦h = 0⟧.", latex: tex`0 = -4t + 46 \Rightarrow t = 11.5\ \text{s}` },
      ],
      answer: "(a) **−4 m/s** (descending); (b) ⟦h - 38 = -4(t-2)⟧, ⟦h = -4t + 46⟧; (c) ⟦4t + h - 46 = 0⟧; (d) lands at **t = 11.5 s**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Two Points, One Line",
      mission: "Drag points A and B anywhere. Desmos draws the unique line through them using point-slope form and shows the slope m live.",
      challenges: [
        "Place A and B so the slope is exactly −2/3. Write the line in all three forms.",
        "Make the line horizontal. What is m? Now make it nearly vertical: what happens to m?",
        "Put A at (0, 4). Why does the y-intercept now match A?",
        "Find A and B so the line has x-intercept 6 and y-intercept −3. Check with 3x − 6y = 18.",
      ],
      expressions: [
        { id: "A", latex: "A=(-4,-1)", color: "red", label: "A", showLabel: true },
        { id: "B", latex: "B=(5,5)", color: "red", label: "B", showLabel: true },
        { id: "m", latex: "m=\\frac{B.y-A.y}{B.x-A.x}" },
        { id: "line", latex: "y-A.y=m(x-A.x)", color: "blue" },
        { id: "b", latex: "b=A.y-mA.x" },
        { id: "yint", latex: "(0,b)", color: "purple", label: "y-intercept", showLabel: true },
      ],
      bounds: { left: -10, right: 10, bottom: -8, top: 10 },
      squareAxes: true,
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-solving-linear-systems",
    title: "Solving Linear Systems: Graphing, Substitution & Elimination",
    teaser: "Two gyms, two prices: at exactly what month does the 'expensive' membership become the cheaper one?",
    level: "core",
    tags: ["linear systems", "substitution", "elimination", "graphing", "point of intersection", "solving systems"],
    covers: [1],
    migratedFrom: "Solving Systems Algebraically",
    whyLearn: [
      {
        q: "When does a gym with a big signup fee become the better deal?",
        a: "Plan A: $40 + $15/month. Plan B: $100 + $9/month. Solving the system shows they cost the same after 10 months ($190); after that Plan B wins.",
      },
      {
        q: "How do streaming services choose a video quality without buffering?",
        a: "They balance two constraints at once (bandwidth used and buffer filled). The best setting sits where two linear limits intersect, a system solved many times per second.",
      },
      {
        q: "How do chemists mix a 30% acid from 10% and 50% stock?",
        a: "Two unknown volumes, two facts (total volume and total acid). Elimination gives the exact recipe without trial and error.",
      },
    ],
    coreMath: {
      summary:
        "A **linear system** is two (or more) linear equations with the same variables. Its **solution** is the ordered pair that makes both true, which is the **point of intersection** of the lines. **Graphing** shows it visually but can be imprecise. **Substitution** is best when one variable is already isolated. **Elimination** adds or subtracts multiples of the equations to cancel a variable, which is best when equations are in standard form.",
      formulas: [
        { label: "Substitution", latex: tex`\begin{cases} y = 15x + 40 \\ y = 9x + 100 \end{cases} \Rightarrow 15x + 40 = 9x + 100 \Rightarrow x = 10` },
        { label: "Elimination", latex: tex`\begin{cases} 3x + 2y = 16 \\ 5x - 2y = 0 \end{cases} \xrightarrow{\ \text{add}\ } 8x = 16 \Rightarrow x = 2,\ y = 5` },
        { label: "Check", latex: tex`\text{Substitute }(x, y)\text{ into BOTH original equations}` },
      ],
      keyIdeas: [
        "Always define your variables with units before writing equations.",
        "For elimination, multiply one or both equations so a variable has opposite (or equal) coefficients.",
        "Substitute back to find the second variable, then verify in both equations.",
        "In context, interpret the intersection: “after 10 months, both plans cost $190.”",
      ],
    },
    civilian: {
      title: "Choosing a gym membership",
      scenario:
        "FitHub: $40 signup + $15/month, ⟦C = 15m + 40⟧. PowerHouse: $100 signup + $9/month, ⟦C = 9m + 100⟧. Setting them equal: ⟦15m + 40 = 9m + 100 \\Rightarrow m = 10⟧, ⟦C = \\$190⟧. If you'll only go for a 4-month winter commitment, FitHub costs $100 vs $136. For a full year, PowerHouse costs $208 vs $220. The intersection is the decision point.",
      figures: [
        { label: "Break-even month", value: "10" },
        { label: "Cost at break-even", value: "$190" },
        { label: "12-month savings", value: "$12 with PowerHouse" },
      ],
      takeaway: "The point of intersection answers “when does my choice flip?”, which is the key question in any comparison.",
    },
    careers: [
      { title: "Chemical Technologist", sector: "Science / Manufacturing", description: "Solves mixture systems to blend solutions to exact concentrations for pharmaceuticals and food products." },
      { title: "Network Engineer", sector: "Tech", description: "Balances bandwidth and latency constraints, finding operating points where linear capacity limits intersect." },
      { title: "Agricultural Planner", sector: "Agri-food", description: "Solves systems to decide how many hectares of two crops meet both labour and fertilizer budgets on Ontario farms." },
    ],
    mathInAction: {
      problem:
        "A school canteen sells veggie wraps for $6.50 and smoothies for $4.75. On Monday it sold 45 items and took in $259.25. How many of each were sold? Solve using elimination, and verify.",
      steps: [
        { text: "Let ⟦w⟧ = wraps and ⟦s⟧ = smoothies. Write a quantity equation and a money equation.", latex: tex`\begin{cases} w + s = 45 \\ 6.5w + 4.75s = 259.25 \end{cases}` },
        { text: "Multiply the quantity equation by 4.75 so the ⟦s⟧ terms match.", latex: tex`4.75w + 4.75s = 213.75` },
        { text: "Subtract it from the money equation to eliminate ⟦s⟧.", latex: tex`(6.5 - 4.75)w = 259.25 - 213.75 \Rightarrow 1.75w = 45.5` },
        { text: "Solve for ⟦w⟧, then substitute back to find ⟦s⟧.", latex: tex`w = 26, \qquad s = 45 - 26 = 19` },
        { text: "Verify in BOTH original equations. (A non-integer answer here would be a red flag that the till record is wrong.)", latex: tex`26 + 19 = 45 \ \checkmark \qquad 6.5(26) + 4.75(19) = 169 + 90.25 = 259.25 \ \checkmark` },
      ],
      answer: "The canteen sold **26 wraps and 19 smoothies**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Gym Membership Showdown",
      mission: "Tune each gym's signup fee and monthly price with the sliders. Desmos marks the intersection, which is the month when the plans cost the same.",
      challenges: [
        "With the default plans, read the intersection. Does it match m = 10, C = $190?",
        "Raise PowerHouse's signup to $160. Predict the new break-even month by substitution first, then check.",
        "Make the two monthly rates equal. What happens to the intersection, and why?",
        "Design two plans that cost the same at exactly 6 months and $150.",
      ],
      expressions: [
        { id: "a1", latex: "f_A=40", slider: { min: 0, max: 200, step: 5 } },
        { id: "r1", latex: "r_A=15", slider: { min: 0, max: 40, step: 0.5 } },
        { id: "a2", latex: "f_B=100", slider: { min: 0, max: 200, step: 5 } },
        { id: "r2", latex: "r_B=9", slider: { min: 0, max: 40, step: 0.5 } },
        { id: "A", latex: "y=r_Ax+f_A\\left\\{x\\ge0\\right\\}", color: "blue" },
        { id: "B", latex: "y=r_Bx+f_B\\left\\{x\\ge0\\right\\}", color: "orange" },
        { id: "xi", latex: "x_i=\\frac{f_B-f_A}{r_A-r_B}" },
        { id: "P", latex: "(x_i,r_Ax_i+f_A)", color: "red", label: "same cost", showLabel: true },
      ],
      bounds: { left: -1, right: 24, bottom: -20, top: 420 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-special-cases-systems",
    title: "Special Cases: Parallel & Coincident Lines",
    teaser: "Why can two phone plans NEVER cost the same, no matter how many months you wait?",
    level: "core",
    tags: ["parallel lines", "coincident lines", "no solution", "infinitely many solutions", "number of solutions"],
    covers: [2],
    whyLearn: [
      {
        q: "Why will two plans with the same monthly rate never cost the same?",
        a: "Equal slopes and different intercepts make parallel lines: the gap (the signup-fee difference) stays the same forever. No solution means no break-even point, ever.",
      },
      {
        q: "How do you spot that two “different” deals are actually identical?",
        a: "If 2x + 4y = 20 and x + 2y = 10 describe them, one is just double the other: coincident lines with infinitely many solutions. It's the same deal written two ways.",
      },
      {
        q: "Why do train tracks never meet?",
        a: "Parallel rails keep the same slope and different offsets. Engineers rely on “no solution” to guarantee the gauge stays constant for kilometres.",
      },
    ],
    coreMath: {
      summary:
        "Two lines in a plane meet in **exactly one point**, **no points**, or **infinitely many points**. Compare slopes and intercepts to know which before solving. When you solve a no-solution system algebraically, the variables vanish and leave a **false** statement (like ⟦0 = 6⟧). When you solve a coincident system, they vanish and leave a **true** statement (like ⟦0 = 0⟧).",
      formulas: [
        { label: "One solution", latex: tex`m_1 \neq m_2` },
        { label: "No solution (parallel, distinct)", latex: tex`m_1 = m_2,\ \ b_1 \neq b_2 \ \Rightarrow\ \text{e.g. } 0 = 6\ \text{(false)}` },
        { label: "Infinitely many (coincident)", latex: tex`m_1 = m_2,\ \ b_1 = b_2 \ \Rightarrow\ 0 = 0\ \text{(true)}` },
        { label: "Standard-form ratio test", latex: tex`\frac{A_1}{A_2} = \frac{B_1}{B_2} \neq \frac{C_1}{C_2} \Rightarrow \text{none}; \quad \frac{A_1}{A_2} = \frac{B_1}{B_2} = \frac{C_1}{C_2} \Rightarrow \infty` },
      ],
      keyIdeas: [
        "Rewrite both equations in ⟦y = mx + b⟧ form to compare instantly.",
        "Parallel = same steepness, never touch. Coincident = same line, written two ways.",
        "In context, “no solution” means a goal is impossible, not that you did the math wrong.",
        "Infinitely many solutions still means only points ON the line, not every point in the plane.",
      ],
    },
    civilian: {
      title: "Two carpool apps",
      scenario:
        "App A charges $2.25 + $0.80/km. App B charges $3.75 + $0.80/km. Setting them equal: ⟦0.8d + 2.25 = 0.8d + 3.75 \\Rightarrow 0 = 1.5⟧, which is false. There's no distance where they match, and App A is always exactly $1.50 cheaper. Meanwhile App C advertises “$4.50 + $1.60 per 2 km”, which is ⟦0.8d + 4.50⟧ in disguise. Its line is parallel to App A's and $2.25 higher. Recognizing the disguise saves you from a fake “deal”.",
      figures: [
        { label: "Slopes", value: "all $0.80/km" },
        { label: "A vs B gap", value: "always $1.50" },
        { label: "Break-even", value: "none (0 = 1.5)" },
      ],
      takeaway: "Same slope means same rate: only the starting fee differs, so the cheaper plan stays cheaper forever.",
    },
    careers: [
      { title: "Rail Systems Engineer", sector: "Transportation", description: "Designs parallel track geometry and verifies that alignments never intersect except at engineered switches, as on Metrolinx and VIA lines." },
      { title: "Pricing Analyst", sector: "Business", description: "Spots competitor offers that are scaled versions of the same pricing line (coincident) versus genuinely different deals." },
      { title: "CAD Drafter", sector: "Design", description: "Uses parallel and coincident line constraints in CAD software to keep walls, pipes and edges aligned in technical drawings." },
    ],
    mathInAction: {
      problem:
        "Classify each system as one solution, no solution, or infinitely many solutions, and explain. (a) ⟦2x - 3y = 12⟧ and ⟦4x - 6y = 24⟧. (b) ⟦y = \\tfrac{2}{3}x + 1⟧ and ⟦2x - 3y = 6⟧. (c) ⟦x + 2y = 7⟧ and ⟦3x - y = 7⟧.",
      parts: ["System (a)", "System (b)", "System (c)"],
      steps: [
        { text: "(a) The second equation is exactly 2 × the first: same slope and same intercept.", latex: tex`2(2x - 3y = 12) \to 4x - 6y = 24 \Rightarrow \text{coincident}` },
        { text: "(b) Rewrite the second in slope-intercept form.", latex: tex`2x - 3y = 6 \Rightarrow y = \tfrac{2}{3}x - 2` },
        { text: "(b) Same slope ⟦\\tfrac{2}{3}⟧ but intercepts 1 and −2 differ: parallel and distinct. Substitution gives a contradiction.", latex: tex`\tfrac{2}{3}x + 1 = \tfrac{2}{3}x - 2 \Rightarrow 1 = -2\ \text{(false)}` },
        { text: "(c) Slopes: ⟦-\\tfrac{1}{2}⟧ and ⟦3⟧ are different, so exactly one solution. Solve with elimination (multiply the second equation by 2 and add).", latex: tex`x + 2y = 7,\ 6x - 2y = 14 \Rightarrow 7x = 21 \Rightarrow x = 3,\ y = 2` },
      ],
      answer: "(a) **Infinitely many** (coincident); (b) **No solution** (parallel); (c) **One solution**, ⟦(3, 2)⟧.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Make Them Meet (or Never Meet)",
      mission: "Control two lines with slope and intercept sliders. Make them intersect once, never, or everywhere, and predict the algebra each time.",
      challenges: [
        "Set m₁ = m₂ but b₁ ≠ b₂. Describe the graph and the number of solutions.",
        "Now make b₁ = b₂ too. How many solutions are there? Why does only one line seem visible?",
        "Change m₂ by just 0.1. Where is the intersection now? (It may be far away; zoom out.)",
        "Write a pair of standard-form equations that would produce your 'never meet' setup.",
      ],
      expressions: [
        { id: "m1", latex: "m_1=0.5", slider: { min: -4, max: 4, step: 0.1 } },
        { id: "b1", latex: "b_1=2", slider: { min: -8, max: 8, step: 0.5 } },
        { id: "m2", latex: "m_2=-1", slider: { min: -4, max: 4, step: 0.1 } },
        { id: "b2", latex: "b_2=-3", slider: { min: -8, max: 8, step: 0.5 } },
        { id: "L1", latex: "y=m_1x+b_1", color: "blue" },
        { id: "L2", latex: "y=m_2x+b_2", color: "orange", lineStyle: "DASHED" },
        { id: "xi", latex: "x_i=\\frac{b_2-b_1}{m_1-m_2}" },
        { id: "P", latex: "(x_i,m_1x_i+b_1)", color: "red", label: "intersection", showLabel: true },
      ],
      bounds: { left: -10, right: 10, bottom: -10, top: 10 },
      squareAxes: true,
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-break-even-word-problems",
    title: "Systems in Context: Break-Even, Mixtures & Motion",
    teaser: "How many phone cases must your startup sell before it stops losing money?",
    level: "core",
    tags: ["break-even", "cost and revenue", "mixture problems", "motion problems", "word problems", "linear systems"],
    covers: [3],
    whyLearn: [
      {
        q: "How many phone cases must a startup sell to break even?",
        a: "Cost C = 1200 + 4.5x and revenue R = 12x meet at x = 160. Every case after the 160th is profit. Investors ask for this number first.",
      },
      {
        q: "How does a coffee shop price a house blend?",
        a: "Mixing $18/kg and $30/kg beans to sell at $24/kg means solving x + y = 10 and 18x + 30y = 240: 5 kg of each. That's a mixture system.",
      },
      {
        q: "How long until a faster friend catches you on a bike trail?",
        a: "Distance = speed × time for both riders. Set the distances equal (one rider started earlier) and solve for the catch-up time.",
      },
    ],
    coreMath: {
      summary:
        "Most system word problems follow three templates. **Break-even:** cost ⟦C = F + vx⟧ (fixed + variable) vs revenue ⟦R = px⟧. The intersection is where profit is 0. **Mixture:** one equation for total *quantity*, one for total *value* (or amount of the ingredient). **Motion:** ⟦d = rt⟧ for each object, linked by a shared distance or time. Define variables, build two equations, solve, and interpret with units.",
      formulas: [
        { label: "Break-even", latex: tex`F + vx = px \;\Rightarrow\; x = \frac{F}{p - v}` },
        { label: "Mixture template", latex: tex`\begin{cases} x + y = \text{total amount} \\ c_1 x + c_2 y = c_{\text{mix}} \cdot \text{total} \end{cases}` },
        { label: "Motion template", latex: tex`d = rt \quad (\text{same direction: } r_1 t_1 = r_2 t_2)` },
        { label: "Profit", latex: tex`P(x) = R(x) - C(x) = (p - v)x - F` },
      ],
      keyIdeas: [
        "⟦p - v⟧ is the **contribution margin**: the profit each unit adds toward covering fixed costs.",
        "If ⟦p \\le v⟧, the lines never cross and there's no break-even point.",
        "In mixture problems, multiply percents by amounts: 20% of x litres is 0.2x litres.",
        "A sketch or table before writing equations prevents most setup errors.",
      ],
    },
    civilian: {
      title: "Your summer phone-case business",
      scenario:
        "You buy a 3D printer and design software for $1200 (fixed). Each case costs $4.50 in filament and packaging and sells for $12. Break-even: ⟦12x = 1200 + 4.5x \\Rightarrow 7.5x = 1200 \\Rightarrow x = 160⟧. At 250 cases you make ⟦7.5(250) - 1200 = \\$675⟧. If you drop the price to $10 to sell faster, break-even jumps to ⟦1200 \\div 5.5 \\approx 219⟧ cases, so you'd need 59 more sales just to cover costs.",
      figures: [
        { label: "Margin per case", value: "$7.50" },
        { label: "Break-even", value: "160 cases" },
        { label: "Profit at 250", value: "$675" },
      ],
      takeaway: "The break-even point tells you how big your goal really is before you spend your summer on it.",
    },
    careers: [
      { title: "Entrepreneur / Small Business Owner", sector: "Business", description: "Calculates break-even before launching a product, signing a lease or pitching to investors on shows like Dragons' Den." },
      { title: "Barista Trainer / Coffee Roaster", sector: "Food & Beverage", description: "Solves mixture systems to create blends that hit a target cost and flavour profile per kilogram." },
      { title: "Air Traffic Controller", sector: "Aviation", description: "Uses rate-time-distance relations to predict when aircraft on converging paths will reach the same point, and keeps them separated." },
    ],
    mathInAction: {
      problem:
        "A food-truck owner pays $650 per day for the truck, permit and staff. Each taco costs $2.25 to make and sells for $6. (a) Write cost and revenue equations. (b) Find the break-even point. (c) How many tacos must be sold for a $500 daily profit? (d) On a slow day only 150 tacos sell. What is the profit or loss?",
      parts: ["Cost and revenue equations", "Break-even", "Tacos for $500 profit", "Result at 150 tacos"],
      steps: [
        { text: "Fixed cost $650, variable cost $2.25 per taco, price $6.", latex: tex`C = 650 + 2.25x, \qquad R = 6x` },
        { text: "Set ⟦R = C⟧ and solve.", latex: tex`6x = 650 + 2.25x \Rightarrow 3.75x = 650 \Rightarrow x \approx 173.3` },
        { text: "Round up: 174 tacos. Revenue at the exact break-even ≈ ⟦6(173.3) \\approx \\$1040⟧." },
        { text: "Profit target: ⟦R - C = 500⟧.", latex: tex`3.75x - 650 = 500 \Rightarrow x \approx 306.7 \Rightarrow 307\ \text{tacos}` },
        { text: "At 150 tacos:", latex: tex`P = 3.75(150) - 650 = 562.50 - 650 = -\$87.50` },
      ],
      answer: "(a) ⟦C = 650 + 2.25x⟧, ⟦R = 6x⟧; (b) break-even at **174 tacos** (≈ $1040 revenue); (c) **307 tacos**; (d) a **loss of $87.50**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "break-even-simulator",
      title: "Break-Even Event Planner",
      mission: "Run a business. Tune fixed costs, price and per-unit cost, and watch the cost and revenue lines move. Their intersection is the solution of the system.",
      challenges: [
        "Choose 'This problem' (phone cases). Confirm break-even is 160 and profit at 250 cases is $675.",
        "Switch to Food truck. Confirm the worked solution: break-even ≈ 174 tacos.",
        "In the Hoodie fundraiser, find the lowest price that still breaks even at 30 hoodies.",
        "Make price = variable cost. Describe the lines and explain why the system has no solution.",
      ],
      config: { scenario: "Phone-case startup: $1200 printer + software, $4.50 per case, sells for $12", fixedCost: 1200, pricePerUnit: 12, costPerUnit: 4.5, unitLabel: "cases" },
    },
  },
]
