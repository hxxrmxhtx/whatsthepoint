import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const generalFunctionsTopics: Topic[] = [
  {
    id: "gen-four-representations",
    title: "Four Ways to See a Function: Words, Tables, Graphs & Equations",
    teaser: "A phone plan, a thrown ball and a savings account. Each tells the same story four different ways.",
    level: "core",
    tags: ["representations", "tables", "graphs", "equations", "linear", "quadratic", "exponential", "finite differences", "all courses"],
    covers: [0, 1],
    whyLearn: [
      {
        q: "Why learn four ways to show the same relationship?",
        a: "Each answers different questions fastest. A graph shows trends at a glance, a table gives exact values, an equation predicts anything, and words explain what it means.",
      },
      {
        q: "How can you tell linear from exponential just from a table?",
        a: "Equal steps in x: linear data add the same amount each step; exponential data multiply by the same factor; quadratic data have constant second differences.",
      },
      {
        q: "Which plan is cheaper, $25 + $5/GB or $40 + $2.50/GB?",
        a: "Set the equations equal: they cost the same at 6 GB. Below that, the first plan wins; above it, the second does. Graphs show it, equations prove it.",
      },
    ],
    coreMath: {
      summary:
        "A **function** pairs each input with exactly one output, and it can be represented in four connected ways. **Words** describe the situation. A **table** lists input–output pairs. A **graph** shows the shape and trend. An **equation** gives a rule for any input. Moving between them is the core skill of every math course. In a table with equal x-steps, **constant first differences** mean linear (⟦y = mx + b⟧), **constant second differences** mean quadratic (⟦y = ax^2 + bx + c⟧), and a **constant ratio** means exponential (⟦y = ab^x⟧).",
      formulas: [
        { label: "Linear", latex: tex`y = mx + b \quad (\Delta y \text{ constant})` },
        { label: "Quadratic", latex: tex`y = ax^2 + bx + c \quad (\Delta^2 y \text{ constant} = 2a(\Delta x)^2)` },
        { label: "Exponential", latex: tex`y = ab^x \quad (\tfrac{y_{n+1}}{y_n} \text{ constant} = b^{\Delta x})` },
        { label: "Slope from a table", latex: tex`m = \frac{\Delta y}{\Delta x}` },
      ],
      keyIdeas: [
        "The y-intercept is the starting value: the table entry at x = 0.",
        "Slope is a rate with units, like dollars per GB.",
        "Check that x-steps are equal before using differences or ratios.",
        "Where two graphs cross, two equations are equal.",
      ],
    },
    civilian: {
      title: "Choosing a phone plan",
      scenario:
        "Plan A costs $25 a month plus $5 per GB; Plan B costs $40 plus $2.50 per GB. In a table, Plan A goes 25, 35, 45, 55 for 0, 2, 4, 6 GB: up $10 every 2 GB, so linear with slope $5/GB. Setting 25 + 5g = 40 + 2.5g gives 2.5g = 15, so g = 6 GB. If you use 4 GB a month, Plan A costs $45 vs $50 for Plan B; at 10 GB, Plan A costs $75 vs $65. The graph shows the crossing point at a glance.",
      figures: [
        { label: "Break-even", value: "6 GB" },
        { label: "At 4 GB", value: "A wins ($45)" },
        { label: "At 10 GB", value: "B wins ($65)" },
      ],
      takeaway: "Pick the representation that answers your question fastest.",
    },
    careers: [
      { title: "Data Analyst", sector: "Business", description: "Turns raw tables of sales or traffic into graphs and equations, and explains the pattern in plain words for managers." },
      { title: "Science Teacher", sector: "Education", description: "Helps students move between lab data tables, graphs and the equations that model them, the core of every experiment write-up." },
      { title: "Product Manager", sector: "Tech", description: "Compares pricing plans and usage models with tables and graphs to decide which plan structure suits most customers." },
    ],
    mathInAction: {
      problem:
        "A phone plan's monthly cost C ($) for g GB of data is shown: (0, 25), (2, 35), (4, 45), (6, 55). (a) Show the relation is linear and find its equation. (b) How much data can you use on a $60 budget? (c) Plan B costs ⟦C = 40 + 2.5g⟧. For what data use do the plans cost the same?",
      parts: ["Equation from the table", "Data for $60", "Break-even with Plan B"],
      steps: [
        { text: "(a) First differences: 35 − 25 = 10, 45 − 35 = 10, 55 − 45 = 10. Constant, so the relation is linear.", latex: tex`m = \frac{10}{2} = 5, \qquad b = 25 \;\Rightarrow\; C = 5g + 25` },
        { text: "(b) Set C = 60 and solve.", latex: tex`60 = 5g + 25 \;\Rightarrow\; g = 7` },
        { text: "(c) Set the two equations equal.", latex: tex`5g + 25 = 2.5g + 40 \;\Rightarrow\; 2.5g = 15 \;\Rightarrow\; g = 6` },
        { text: "Check: Plan A at 6 GB = 55 and Plan B at 6 GB = 40 + 15 = 55 ✓." },
      ],
      answer: "(a) ⟦C = 5g + 25⟧; (b) **7 GB**; (c) both plans cost **$55 at 6 GB**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "representation-lab",
      title: "Function Rosetta Stone",
      mission: "Choose a story and change its parameters. Watch the words, the equation, the table and the graph update together, and use the difference or ratio column to identify the type of function.",
      challenges: [
        "In the phone plan, set the cost per GB to $0. What happens to the table, the equation and the graph?",
        "In the ball toss, find the second difference. How does it relate to the −4.9 in the equation?",
        "In the savings story, compare the ratio column with the interest rate. What's the connection?",
        "Explain to a partner how you could tell the coffee story is exponential from the table alone.",
      ],
      config: { story: "plan" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-choosing-a-model",
    title: "Choosing a Model: Linear, Quadratic or Exponential?",
    teaser: "Fit the wrong model and your forecast falls apart. Here's how to choose the right one.",
    level: "core",
    tags: ["mathematical modelling", "regression", "finite differences", "linear", "quadratic", "exponential", "prediction"],
    covers: [1, 5],
    whyLearn: [
      {
        q: "Why do some forecasts fail so badly?",
        a: "Using a straight line for something that grows exponentially, like early viral spread or followers, underestimates the future massively. The model's shape matters more than its decimals.",
      },
      {
        q: "How do analysts pick between models?",
        a: "They look at the scatter plot, check differences or ratios, compare R², and ask whether the model makes sense outside the data.",
      },
      {
        q: "Where do you see each model in real life?",
        a: "Taxi fares are linear, ticket revenue vs price is quadratic, and savings, bacteria and depreciation are exponential.",
      },
    ],
    coreMath: {
      summary:
        "**Modelling** means choosing a function that matches the pattern in data, fitting it, and using it to predict. Three families cover most situations. **Linear** ⟦y = mx + b⟧: a constant *amount* of change per step. **Quadratic** ⟦y = ax^2 + bx + c⟧: the change itself changes at a steady rate, giving a rise-and-fall (or fall-and-rise) shape. **Exponential** ⟦y = ab^x⟧: a constant *percentage* change per step. Use the context, the shape of the scatter plot, finite differences or ratios, and ⟦R^2⟧ together to choose, and be cautious about predicting far outside the data.",
      formulas: [
        { label: "Linear test", latex: tex`y_{n+1} - y_n = \text{constant}` },
        { label: "Quadratic test", latex: tex`(y_{n+2} - y_{n+1}) - (y_{n+1} - y_n) = \text{constant}` },
        { label: "Exponential test", latex: tex`\frac{y_{n+1}}{y_n} = \text{constant}` },
        { label: "Goodness of fit", latex: tex`R^2 = 1 - \frac{\sum (y - \hat{y})^2}{\sum (y - \bar{y})^2}` },
      ],
      keyIdeas: [
        "Context first: does it grow by a fixed amount or a fixed percentage?",
        "Real data are noisy; look for roughly constant differences or ratios.",
        "A higher R² doesn't fix a model with the wrong shape.",
        "Interpolation is safer than extrapolation.",
      ],
    },
    civilian: {
      title: "A small business's online orders",
      scenario:
        "A student's craft shop got 3, 4.5, 6.8, 10, 15, 23, 34 and 51 orders in its first 8 weeks. Each week is about 1.5 times the week before, so the pattern is exponential, not linear. A straight-line fit would predict about 47 orders in week 9; the exponential model predicts about 77. If the student orders supplies using the linear forecast, they'll run out halfway through the week.",
      figures: [
        { label: "Weekly ratio", value: "≈ 1.5" },
        { label: "Linear forecast, week 9", value: "≈ 47" },
        { label: "Exponential forecast", value: "≈ 77" },
      ],
      takeaway: "Match the model to how the quantity changes: by amounts or by percentages.",
    },
    careers: [
      { title: "Demand Forecaster", sector: "Retail", description: "Chooses between linear, seasonal and exponential models to predict sales and decide how much stock to order." },
      { title: "Epidemiologist", sector: "Public Health", description: "Fits exponential models to early outbreak data to estimate doubling times, then switches to other models as growth slows." },
      { title: "Civil Engineer", sector: "Engineering", description: "Models traffic growth on roads and bridges to decide when a new lane or interchange will be needed." },
    ],
    mathInAction: {
      problem:
        "Identify the type of each relation from its table, find its equation, and predict the next value. (a) x = 0 to 4: y = 3, 6, 12, 24, 48. (b) x = 1 to 5: y = 2, 5, 10, 17, 26. (c) x = 1 to 4: y = 7, 10, 13, 16.",
      parts: ["Table (a)", "Table (b)", "Table (c)"],
      steps: [
        { text: "(a) Ratios: 6/3 = 12/6 = 24/12 = 48/24 = 2. Constant ratio, so exponential with ⟦a = 3⟧ (the value at ⟦x = 0⟧) and ⟦b = 2⟧.", latex: tex`y = 3(2)^x, \qquad y(5) = 96` },
        { text: "(b) First differences: 3, 5, 7, 9. Second differences: 2, 2, 2. Constant second differences, so quadratic. Testing ⟦y = x^2 + 1⟧: 2, 5, 10, 17, 26 ✓.", latex: tex`y = x^2 + 1, \qquad y(6) = 37` },
        { text: "(c) First differences: 3, 3, 3. Constant, so linear with slope 3; at ⟦x = 1⟧, ⟦y = 7⟧ gives ⟦b = 4⟧.", latex: tex`y = 3x + 4, \qquad y(5) = 19` },
      ],
      answer: "(a) exponential, ⟦y = 3(2)^x⟧, next 96; (b) quadratic, ⟦y = x^2 + 1⟧, next 37; (c) linear, ⟦y = 3x + 4⟧, next 19.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Model Matchmaker",
      mission: "Slide D to switch between three real datasets: taxi fares (D = 1), ticket revenue vs price (D = 2) and online orders (D = 3). Desmos fits a linear (blue), quadratic (green) and exponential (red) model to each. Decide which model really fits.",
      challenges: [
        "For each dataset, click the three regression lines in the list and compare their R² values.",
        "For dataset 2, which model captures the rise and fall? What does the linear model miss?",
        "For dataset 3, set t = 8 (week 9) and compare the linear and exponential predictions. Do they match Everyday Life?",
        "Find a dataset where two models have similar R² but very different predictions outside the data.",
      ],
      expressions: [
        { id: "D", latex: "D=1", slider: { min: 1, max: 3, step: 1 } },
        { id: "X", latex: "X=\\left[0,1,2,3,4,5,6,7\\right]" },
        { id: "Y1", latex: "Y_{1}=\\left[6,10,14,17,21,24,28,31\\right]" },
        { id: "Y2", latex: "Y_{2}=\\left[30,40,46,48,46,40,30,16\\right]" },
        { id: "Y3", latex: "Y_{3}=\\left[3,4.5,6.8,10,15,23,34,51\\right]" },
        { id: "Y", latex: "Y=\\left\\{D=1:Y_{1},D=2:Y_{2},Y_{3}\\right\\}" },
        { id: "pts", latex: "\\left(X,Y\\right)", color: "black" },
        { id: "lin", latex: "Y\\sim m_{1}X+b_{1}", color: "blue" },
        { id: "quad", latex: "Y\\sim a_{2}X^{2}+b_{2}X+c_{2}", color: "green" },
        { id: "exp", latex: "Y\\sim a_{3}b_{3}^{X}", color: "red" },
        { id: "t", latex: "t=9", slider: { min: 0, max: 10, step: 0.5 } },
        { id: "pl", latex: "\\left(t,m_{1}t+b_{1}\\right)", color: "blue" },
        { id: "pe", latex: "\\left(t,a_{3}b_{3}^{t}\\right)", color: "red" },
      ],
      bounds: { left: -0.5, right: 10.5, bottom: -5, top: 90 },
    },
  },
]

export const generalGeometryTopics: Topic[] = [
  {
    id: "gen-scale-factors",
    title: "Scale Factors: Why Giants Can't Exist",
    teaser: "Double a statue's height and you need 4× the paint but 8× the bronze. That's why King Kong would collapse.",
    level: "core",
    tags: ["scale factor", "similar figures", "area", "volume", "square-cube law", "models", "measurement"],
    covers: [1, 2],
    whyLearn: [
      {
        q: "Why can't a giant be built like a scaled-up human?",
        a: "Weight grows with volume (k³) but bone strength grows with cross-sectional area (k²). A 10× giant's legs would carry 10× the pressure and snap. This is the square–cube law.",
      },
      {
        q: "Is a 40 cm pizza really a better deal than a 25 cm one?",
        a: "It's 1.6× as wide but 2.56× the area. If it costs twice as much, you're getting more pizza per dollar.",
      },
      {
        q: "How do architects use 1:50 models?",
        a: "Lengths scale by 50, areas by 2500 and volumes by 125 000, so a model's measurements convert directly into real materials.",
      },
    ],
    coreMath: {
      summary:
        "Two figures are **similar** if one is a scaled copy of the other with **scale factor** ⟦k⟧. Every length (height, perimeter, radius) is multiplied by ⟦k⟧. Every area (surface area, paint, floor space) is multiplied by ⟦k^2⟧, because area has two length dimensions. Every volume (capacity, mass of solid material) is multiplied by ⟦k^3⟧. This **square–cube law** explains why big animals have thick legs, why small animals lose heat quickly, and why large pizzas are usually better value.",
      formulas: [
        { label: "Lengths", latex: tex`L_{\text{new}} = k\,L` },
        { label: "Areas", latex: tex`A_{\text{new}} = k^2 A` },
        { label: "Volumes", latex: tex`V_{\text{new}} = k^3 V` },
        { label: "Pressure on supports", latex: tex`\frac{\text{weight}}{\text{area}} \propto \frac{k^3}{k^2} = k` },
      ],
      keyIdeas: [
        "Find k from matching lengths: k = new length ÷ old length.",
        "A scale of 1:50 means k = 50 going from model to real.",
        "Doubling (k = 2) gives 4× area and 8× volume.",
        "Pizza area depends on diameter squared.",
      ],
    },
    civilian: {
      title: "The pizza deal",
      scenario:
        "A small 25 cm pizza costs $12 and a large 40 cm pizza costs $24. The scale factor is 40 ÷ 25 = 1.6, so the large has 1.6² = 2.56 times the area: about 1257 cm² vs 491 cm². The small costs about $2.44 per 100 cm² and the large about $1.91. Paying double gets you more than two and a half times as much pizza, so the large is about 22% cheaper per bite.",
      figures: [
        { label: "Scale factor", value: "1.6" },
        { label: "Area ratio", value: "2.56" },
        { label: "Price per 100 cm²", value: "$2.44 vs $1.91" },
      ],
      takeaway: "Lengths scale by k, areas by k², volumes by k³.",
    },
    careers: [
      { title: "Architect", sector: "Design", description: "Builds scale models and converts their measurements to real floor areas and volumes to estimate materials and heating needs." },
      { title: "Structural Engineer", sector: "Engineering", description: "Uses the square–cube law to know why a design that works as a small model may fail at full size, and adds support accordingly." },
      { title: "Biologist", sector: "Science", description: "Explains why elephants have thick legs and mice lose heat fast using how area and volume scale with body size." },
    ],
    mathInAction: {
      problem:
        "An architect builds a 1:50 scale model of a building. (a) The model is 40 cm tall. How tall is the real building? (b) The model's outside surface area is 0.6 m². How much real surface needs cladding? (c) The model's volume is 0.02 m³. What is the real building's volume?",
      parts: ["Height", "Surface area", "Volume"],
      steps: [
        { text: "The scale factor from model to real is ⟦k = 50⟧." },
        { text: "(a) Lengths scale by ⟦k⟧.", latex: tex`40\text{ cm} \times 50 = 2000\text{ cm} = 20\text{ m}` },
        { text: "(b) Areas scale by ⟦k^2 = 2500⟧.", latex: tex`0.6\text{ m}^2 \times 2500 = 1500\text{ m}^2` },
        { text: "(c) Volumes scale by ⟦k^3 = 125\\,000⟧.", latex: tex`0.02\text{ m}^3 \times 125\,000 = 2500\text{ m}^3` },
      ],
      answer: "(a) **20 m** tall; (b) **1500 m²** of cladding; (c) **2500 m³**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "scale-factor-lab",
      title: "Scale Factor Shock Lab",
      mission: "Scale a sculptor's statue by a factor of k and compare how its height, paint and bronze grow. Then switch to the pizza tab and use the square of the scale factor to find the better deal.",
      challenges: [
        "Set k = 2, then k = 3. Predict the paint and bronze factors before reading them.",
        "At k = 10, how much more pressure is on the statue's legs? Explain why giants can't exist.",
        "In the pizza tab, find a large-pizza price at which both sizes are equally good value.",
        "A 1:50 model needs 0.6 m² of paint. Use the lab's idea to find the real building's paint area.",
      ],
      config: { startTab: "statue" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen-triangle-thread",
    title: "The Triangle Thread: From Pythagoras to Trig to Vectors",
    teaser: "One idea links Grade 9 to Grade 12: every distance problem is secretly a triangle.",
    level: "core",
    tags: ["Pythagorean theorem", "trigonometry", "cosine law", "vectors", "right triangles", "accessibility ramps", "all courses"],
    covers: [1, 4, 5],
    whyLearn: [
      {
        q: "Why does the Pythagorean theorem keep showing up?",
        a: "It's the distance formula (Grade 10), the identity sin²θ + cos²θ = 1 (Grade 11) and the magnitude of a vector (Grade 12). Same triangle, new outfits.",
      },
      {
        q: "How steep can a wheelchair ramp be?",
        a: "Accessibility guidelines commonly cap ramps at a 1:12 slope, about 4.8°. A 60 cm rise needs at least 7.2 m of run, and trig turns that into an angle you can measure.",
      },
      {
        q: "What if the triangle isn't right-angled?",
        a: "The cosine law, c² = a² + b² − 2ab cos C, is Pythagoras with a correction term. When C = 90°, the correction vanishes.",
      },
    ],
    coreMath: {
      summary:
        "Right triangles connect many courses. The **Pythagorean theorem** ⟦a^2 + b^2 = c^2⟧ gives an unknown side. The **primary trig ratios** (SOH CAH TOA) connect sides with angles. For any triangle, the **cosine law** extends Pythagoras with the term ⟦-2ab\\cos C⟧, which is 0 when ⟦C = 90^\\circ⟧; the **sine law** relates sides to opposite angles. In Grade 12, a **vector's magnitude** ⟦|\\vec v| = \\sqrt{x^2 + y^2}⟧ is Pythagoras again, and its direction is ⟦\\tan^{-1}(y/x)⟧. The distance formula between two points is the same idea on a grid.",
      formulas: [
        { label: "Pythagorean theorem", latex: tex`a^2 + b^2 = c^2` },
        { label: "Primary trig ratios", latex: tex`\sin\theta = \tfrac{\text{opp}}{\text{hyp}},\quad \cos\theta = \tfrac{\text{adj}}{\text{hyp}},\quad \tan\theta = \tfrac{\text{opp}}{\text{adj}}` },
        { label: "Cosine law", latex: tex`c^2 = a^2 + b^2 - 2ab\cos C` },
        { label: "Distance / vector magnitude", latex: tex`d = \sqrt{(\Delta x)^2 + (\Delta y)^2}` },
      ],
      keyIdeas: [
        "Sketch the triangle and label what you know first.",
        "Two sides of a right triangle → Pythagoras; a side and an angle → trig.",
        "Two sides and the angle between them → cosine law.",
        "Check: the hypotenuse is always the longest side.",
      ],
    },
    civilian: {
      title: "Building an accessible ramp",
      scenario:
        "A community centre's entrance is 0.6 m above the sidewalk. With a maximum slope of 1:12, the ramp needs a horizontal run of at least 0.6 × 12 = 7.2 m. By Pythagoras, the sloped surface is √(7.2² + 0.6²) ≈ 7.23 m long, and the angle with the ground is tan⁻¹(1/12) ≈ 4.8°. A ramp half as long would be twice as steep, about 9.5°, and much harder to climb in a wheelchair.",
      figures: [
        { label: "Rise", value: "0.6 m" },
        { label: "Minimum run", value: "7.2 m" },
        { label: "Angle", value: "≈ 4.8°" },
      ],
      takeaway: "Right-triangle math decides whether a building is accessible.",
    },
    careers: [
      { title: "Accessibility Consultant", sector: "Construction", description: "Checks ramp slopes, landing sizes and door clearances against accessibility standards using right-triangle calculations." },
      { title: "Land Surveyor", sector: "Geomatics", description: "Measures angles and distances in the field and uses the cosine and sine laws to compute property boundaries." },
      { title: "Game Developer", sector: "Tech", description: "Uses vector magnitudes and angles (Pythagoras and trig) to move characters, aim projectiles and detect collisions." },
    ],
    mathInAction: {
      problem:
        "(a) A 5 m ladder leans against a wall with its foot 1.4 m from the wall. How high up the wall does it reach? (b) What angle does it make with the ground? Safety guidelines suggest about 75°. (c) A sailboat sails 8 km, turns, and sails 5 km; the angle between the two legs at the turn is 120°. How far is it straight back to the start?",
      parts: ["Ladder height", "Ladder angle", "Distance back"],
      steps: [
        { text: "(a) Pythagoras with hypotenuse 5.", latex: tex`h = \sqrt{5^2 - 1.4^2} = \sqrt{23.04} = 4.8\text{ m}` },
        { text: "(b) The adjacent side is 1.4 m.", latex: tex`\theta = \cos^{-1}\!\left(\frac{1.4}{5}\right) \approx 73.7^\circ` },
        { text: "That's slightly less than 75°, so the foot could move a little closer to the wall." },
        { text: "(c) Two sides and the included angle: cosine law.", latex: tex`d^2 = 8^2 + 5^2 - 2(8)(5)\cos 120^\circ = 89 + 40 = 129` },
        { text: "Take the square root.", latex: tex`d = \sqrt{129} \approx 11.36\text{ km}` },
      ],
      answer: "(a) **4.8 m**; (b) about **73.7°**, a little shallow; (c) about **11.36 km**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "triangle-lab",
      title: "Cosine Law Sailing",
      mission: "A sailboat sails two legs with a turn between them. Change the leg lengths and the turn angle, and watch the cosine law compute the distance back to the harbour. Set the angle to 90° to see it become Pythagoras.",
      challenges: [
        "Set the legs to 8 km and 5 km with a 120° turn. Do you get about 11.36 km?",
        "Set the turn angle to exactly 90°. Check the distance with the Pythagorean theorem.",
        "Push the angle between the legs to its maximum, 160°. How close is the distance back to the sum of the two legs, and what would happen at 180°?",
        "Switch to the shadow tab and explain how similar triangles and tan θ solve the same kind of problem.",
      ],
      config: { startTab: "cosine" },
    },
  },
]
