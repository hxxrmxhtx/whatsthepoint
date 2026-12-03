import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mdm4uUnit7Topics: Topic[] = [
  {
    id: "mdm4u-planning-statistical-investigation",
    title: "Planning a Statistical Investigation",
    teaser: "Turn “Do students who sleep more get better marks?” into a project you can actually defend.",
    level: "core",
    tags: ["culminating investigation", "research question", "data collection plan", "sample size", "variables", "conclusions", "PPDAC"],
    covers: [0, 2],
    whyLearn: [
      {
        q: "What makes a research question “good”?",
        a: "It names a population and measurable variables, and it can be answered with data you can actually get. “Do students sleep enough?” is vague; “Is sleep time related to term average for students at our school?” is testable.",
      },
      {
        q: "How many people do you need to survey?",
        a: "For a proportion within ±5 points at 95% confidence, about 385. The formula tells you before you start, so you don't run out of time.",
      },
      {
        q: "Why do teachers care so much about the limitations section?",
        a: "Every real study has bias, sample-size and causation limits. Naming them shows you understand what your data can and can't prove.",
      },
    ],
    coreMath: {
      summary:
        "A statistical investigation follows a cycle often called **PPDAC**: **Problem** (a clear question about a population), **Plan** (variables, how they'll be measured, sampling method, sample size, ethics), **Data** (collect and clean: remove duplicates, fix entry errors, record missing values), **Analysis** (graphs first, then summary statistics, correlation/regression or inference as appropriate), and **Conclusion** (answer the question, state limitations and suggest next steps). Plan the sample size from the margin of error you need, and choose analysis tools that match the variable types.",
      formulas: [
        { label: "Sample size for a proportion", latex: tex`n = \left(\frac{z^*}{ME}\right)^2 \hat{p}(1-\hat{p})` },
        { label: "Proportional strata", latex: tex`n_i = n \times \frac{N_i}{N}` },
        { label: "Quick strength check", latex: tex`|r| \ge 0.8 \text{ strong}, \quad 0.5 \le |r| < 0.8 \text{ moderate}` },
      ],
      keyIdeas: [
        "Write the question so that it names the population and the variables.",
        "Choose graphs and statistics that match the variable types.",
        "Observational data → talk about association, not cause.",
        "A clear limitation earns more credit than an overconfident claim.",
      ],
    },
    civilian: {
      title: "A student's sleep-and-marks project",
      scenario:
        "Priya wants to know whether sleep is related to marks for students at her school of 1200. Her variables are average nightly sleep (hours, continuous) and term average (%, continuous). For ±5 points at 95% confidence she'd need 1.96² × 0.25 ÷ 0.05² ≈ 385 responses, but she has only two weeks, so she takes a stratified random sample of 120 (30 per grade) and accepts a wider margin of error. Her analysis plan: scatter plot, r and a regression line, then residuals. Her conclusion will say “associated with”, not “causes”, because she can't randomly assign sleep.",
      figures: [
        { label: "Variables", value: "2 continuous" },
        { label: "n for ±5%", value: "385" },
        { label: "Claim type", value: "association" },
      ],
      takeaway: "Plan the question, the variables and the sample before collecting a single response.",
    },
    careers: [
      { title: "Research Analyst", sector: "Consulting", description: "Turns a client's vague question into a precise research plan with variables, sample size, method and timeline before any data are collected." },
      { title: "Program Evaluator", sector: "Non-Profit", description: "Designs studies to judge whether a community program worked, choosing comparison groups and measurements in advance." },
      { title: "Graduate Researcher", sector: "University", description: "Writes research proposals that justify the question, the sample size and the analysis plan to an ethics board and a supervisor." },
    ],
    mathInAction: {
      problem:
        "A student plans to estimate the percentage of students at a 1200-student school who have a part-time job. (a) Write a clear research question. (b) Find the sample size needed for a margin of error of 5 percentage points at 95% confidence. (c) The school has 330, 310, 290 and 270 students in Grades 9 to 12. Find a proportional stratified sample of that size. (d) Name two limitations to report.",
      parts: ["Research question", "Sample size", "Stratified allocation", "Limitations"],
      steps: [
        { text: "(a) “What percentage of students at our school currently have a paid part-time job?” It names the population and one categorical variable." },
        { text: "(b) Use ⟦\\hat{p} = 0.5⟧ for the safest plan and round up.", latex: tex`n = \left(\frac{1.96}{0.05}\right)^2(0.25) = 384.16 \;\Rightarrow\; 385` },
        { text: "(c) Take ⟦\\tfrac{385}{1200}⟧ of each grade and round.", latex: tex`385\cdot\tfrac{330}{1200} \approx 106,\quad 385\cdot\tfrac{310}{1200} \approx 99,\quad 385\cdot\tfrac{290}{1200} \approx 93,\quad 385\cdot\tfrac{270}{1200} \approx 87` },
        { text: "Check the total: ⟦106 + 99 + 93 + 87 = 385⟧. ✓" },
        { text: "(d) Possible limitations: non-response (students who skip the survey may differ), response bias (some may hide jobs they're not supposed to have), and results apply only to this school at this time of year." },
      ],
      answer: "(a) A specific, measurable question about one school; (b) **385** students; (c) **106, 99, 93 and 87** students from Grades 9 to 12; (d) e.g. non-response bias and limited generalizability.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Our World in Data",
      title: "Our World in Data: Find Your Question",
      url: "https://ourworldindata.org/",
      mission: "Browse Our World in Data's free charts on health, education, energy, the environment and more. Pick a topic you care about, explore two related charts, and draft a research question your culminating investigation could answer with real data.",
      challenges: [
        "Find a chart that compares countries on one measure. Write one research question it could help answer.",
        "Open the chart's data tab. Identify the population, the variables and their types.",
        "Find a scatter-plot chart. Describe the relationship and suggest one lurking variable.",
        "Write a one-paragraph plan: your question, your data source, your graphs and one limitation.",
      ],
      timeEstimate: "20–30 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-data-tools-spreadsheets",
    title: "Data Tools: Spreadsheets, CODAP & Communicating Results",
    teaser: "Six spreadsheet formulas do most of the statistics in a Grade 12 culminating project.",
    level: "core",
    tags: ["spreadsheets", "CODAP", "technology", "AVERAGE", "STDEV", "CORREL", "communicating results", "data cleaning"],
    covers: [1, 2],
    whyLearn: [
      {
        q: "Do statisticians really calculate everything by hand?",
        a: "No. They understand the formulas, then use spreadsheets, CODAP, Python or R to do the arithmetic quickly and without errors.",
      },
      {
        q: "Which spreadsheet functions do you actually need?",
        a: "AVERAGE, MEDIAN, STDEV.S, CORREL, SLOPE and INTERCEPT cover most of an MDM4U investigation. FORECAST makes predictions from the line.",
      },
      {
        q: "What makes a findings report convincing?",
        a: "A clear graph with labelled axes, the key statistic in plain words, and an honest sentence about what the data can't show.",
      },
    ],
    coreMath: {
      summary:
        "Technology does the arithmetic so you can focus on choices and interpretation. Store data as **one row per individual, one column per variable**, and clean it first (consistent units, no duplicate rows, blanks for missing values). Spreadsheet functions match the formulas you know: ⟦\\bar{x}⟧ is AVERAGE, ⟦s⟧ is STDEV.S (sample) and ⟦\\sigma⟧ is STDEV.P (population), ⟦r⟧ is CORREL, the regression line uses SLOPE and INTERCEPT. Tools like **CODAP** let you drag variables onto graphs to explore. When **communicating**, lead with the answer, show the best graph, report the statistic with units and context, and state limitations.",
      formulas: [
        { label: "Mean and spread", latex: tex`\texttt{=AVERAGE(B2:B31)} \quad \texttt{=STDEV.S(B2:B31)}` },
        { label: "Correlation", latex: tex`\texttt{=CORREL(A2:A31, B2:B31)} = r` },
        { label: "Regression line", latex: tex`m = \texttt{SLOPE(y, x)}, \quad b = \texttt{INTERCEPT(y, x)}` },
        { label: "Prediction", latex: tex`\texttt{=FORECAST(x, y, x)} = mx + b` },
      ],
      keyIdeas: [
        "STDEV.S for a sample, STDEV.P for an entire population.",
        "In SLOPE and INTERCEPT, the y-range comes first.",
        "Always graph before trusting a formula's output.",
        "Round only in the final report, not in intermediate steps.",
      ],
    },
    civilian: {
      title: "From spreadsheet to slide",
      scenario:
        "A basketball coach enters five players' practice hours in A2:A6 (4 to 8) and free throws made out of 20 in B2:B6 (10, 13, 13, 16, 18). =AVERAGE(B2:B6) returns 14, =STDEV.S(B2:B6) returns about 3.08, =CORREL(A2:A6,B2:B6) returns about 0.975, and =SLOPE and =INTERCEPT give ŷ = 1.9x + 2.6. The coach's one-slide summary: a labelled scatter plot with the line, plus the sentence “Each extra practice hour was associated with about 2 more free throws out of 20 (r = 0.97, 5 players).”",
      figures: [
        { label: "CORREL", value: "0.975" },
        { label: "Line", value: "ŷ = 1.9x + 2.6" },
        { label: "Slide sentence", value: "1" },
      ],
      takeaway: "Let technology compute, and spend your effort on choosing, checking and explaining.",
    },
    careers: [
      { title: "Business Intelligence Analyst", sector: "Business", description: "Builds spreadsheet and dashboard reports that turn raw sales data into a few clear charts and statistics for managers." },
      { title: "Data Analyst", sector: "Tech", description: "Cleans messy data, computes summaries in spreadsheets, SQL or Python, and presents findings with the right graph for each question." },
      { title: "Science Communicator", sector: "Media & Education", description: "Translates statistical results into plain language and honest visuals for public audiences, including what the numbers can't show." },
    ],
    mathInAction: {
      problem:
        "Practice hours (A2:A6) are 4, 5, 6, 7, 8 and free throws made (B2:B6) are 10, 13, 13, 16, 18. Find the value each formula returns and interpret it: (a) =AVERAGE(B2:B6), (b) =STDEV.S(B2:B6), (c) =CORREL(A2:A6,B2:B6), (d) =SLOPE(B2:B6,A2:A6) and =INTERCEPT(B2:B6,A2:A6), (e) =FORECAST(9,B2:B6,A2:A6).",
      parts: ["AVERAGE", "STDEV.S", "CORREL", "SLOPE and INTERCEPT", "FORECAST"],
      steps: [
        { text: "(a) Mean free throws.", latex: tex`\bar{y} = \frac{70}{5} = 14` },
        { text: "(b) Sample standard deviation, with ⟦S_{yy} = 38⟧.", latex: tex`s = \sqrt{\frac{38}{5 - 1}} \approx 3.08` },
        { text: "(c) Correlation, with ⟦S_{xy} = 19⟧ and ⟦S_{xx} = 10⟧.", latex: tex`r = \frac{19}{\sqrt{10 \times 38}} \approx 0.975` },
        { text: "(d) Regression slope and intercept.", latex: tex`m = \frac{19}{10} = 1.9, \qquad b = 14 - 1.9(6) = 2.6` },
        { text: "(e) Prediction for 9 hours.", latex: tex`\hat{y} = 1.9(9) + 2.6 = 19.7` },
        { text: "Interpretation of (e): about 19.7 of 20, but 9 hours is outside the data (4 to 8), so it's a mild extrapolation, and the score can't exceed 20." },
      ],
      answer: "(a) 14; (b) ≈ 3.08; (c) ≈ 0.975; (d) ⟦\\hat{y} = 1.9x + 2.6⟧; (e) ≈ 19.7, a slight extrapolation that is capped at 20 in reality.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "CODAP",
      title: "CODAP: Analyze and Present",
      url: "https://codap.concord.org/",
      mission: "Open CODAP with a sample dataset (or paste in your own class data). Build a scatter plot, add a least-squares line, show summary statistics, and arrange a clean display you could screenshot for a culminating-project report.",
      challenges: [
        "Drag two quantitative attributes to a graph. Add a least-squares line and record its equation and r².",
        "Add a box plot of one attribute split by a categorical attribute. Describe one difference between the groups.",
        "Use CODAP's ruler or measure menu to show the mean and median on a dot plot. Which better describes the data?",
        "Write the one-sentence finding and the one-sentence limitation you'd put under your graph.",
      ],
      timeEstimate: "20–30 min",
    },
  },
]
