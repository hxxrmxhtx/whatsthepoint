import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mth1wUnit3Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-sampling-bias-surveys",
    title: "Sampling, Bias & Surveys",
    teaser: "How can a poll of just 1000 people predict how 29 million Canadians will vote?",
    level: "core",
    tags: ["sampling", "bias", "survey", "population", "random sample", "stratified", "primary data", "secondary data", "polls"],
    covers: [0],
    whyLearn: [
      {
        q: "How can 1000 people speak for 29 million voters?",
        a: "If the 1000 are chosen at random, the result is usually within about 3 percentage points of the truth, 19 times out of 20. That's why news polls say “accurate to ±3.1%”. The key is how the sample is chosen, not how big it is.",
      },
      {
        q: "How did a poll of 2.4 million people get a US election completely wrong?",
        a: "In 1936 the Literary Digest mailed ballots to names from phone books, car registrations and its own subscribers: mostly wealthier people. It predicted Alf Landon would win. Franklin Roosevelt won 46 of 48 states. A huge biased sample is still biased.",
      },
      {
        q: "Why are Instagram story polls useless for real decisions?",
        a: "Only people who care strongly bother to tap. That's voluntary-response bias: the loudest group gets over-counted, so the result tells you about your most motivated followers, not everyone.",
      },
      {
        q: "Can the wording of a question change the answer?",
        a: "Yes. “Don't you agree the school needs a safer, modern scoreboard?” pushes people toward yes. Neutral wording (“Should the school spend $50 000 on a new scoreboard?”) gives much more honest data.",
      },
    ],
    coreMath: {
      summary:
        "A **population** is the whole group you want to know about; a **sample** is the part you actually ask. A sample is useful only if it represents the population. **Random** methods (simple random, systematic, stratified, cluster) give every member a fair chance of being chosen. **Bias** is anything that pushes results consistently one way: asking only one group (sampling bias), letting people opt in (voluntary-response bias), loaded wording (response bias) or people not answering (non-response bias). **Primary data** is collected by you; **secondary data** comes from someone else, like Statistics Canada.",
      formulas: [
        { label: "Sample proportion", latex: tex`\hat{p} = \frac{\text{number in sample with the trait}}{n}` },
        { label: "Estimate for the whole population", latex: tex`\text{estimate} = \hat{p} \times N` },
        { label: "Rough margin of error (random samples)", latex: tex`\text{MoE} \approx \frac{1}{\sqrt{n}}`, note: "A quick rule of thumb for about 95% confidence." },
        { label: "Systematic sampling interval", latex: tex`k = \frac{N}{n} \quad \text{(pick every } k\text{th person)}` },
      ],
      keyIdeas: [
        "A bigger sample shrinks random error, but it **never** fixes bias. Fix the method first.",
        "Stratified sampling takes the same fraction from each subgroup (each grade, each region), so every group is fairly represented.",
        "Quadrupling the sample size only halves the margin of error, because of the ⟦\\sqrt{n}⟧.",
        "Always ask: who was asked, how were they chosen, and how was the question worded?",
      ],
    },
    civilian: {
      title: "Should school start later?",
      scenario:
        "Your student council wants to know whether the school's 1200 students want a 9:30 start. One member surveys 40 students at 7:30 a.m. band practice: only 10% want a later start (early risers, of course). Another picks 120 names at random from the student list: 68% say yes. The random sample estimates ⟦0.68 \\times 1200 = 816⟧ students want the change, with a margin of error of about ⟦1/\\sqrt{120} \\approx 0.09⟧, so somewhere between 59% and 77%.",
      figures: [
        { label: "Band-practice survey", value: "10% yes (biased)" },
        { label: "Random sample of 120", value: "68% yes" },
        { label: "Estimated students", value: "≈ 816 of 1200" },
      ],
      takeaway: "The method decided the answer. The band survey only heard from early risers; the random sample heard from everyone.",
    },
    careers: [
      { title: "Survey Methodologist", sector: "Government · Statistics Canada", description: "Designs the sampling plans for national surveys like the Labour Force Survey so that about 100 000 people can accurately represent the whole country every month." },
      { title: "Pollster / Public Opinion Researcher", sector: "Media & Politics", description: "Builds random samples by region, age and language, weights the results, and reports the margin of error that comes with every election poll." },
      { title: "UX Researcher", sector: "Tech", description: "Chooses which app users to interview or test so feedback isn't just from power users, and writes neutral questions that don't lead people to an answer." },
      { title: "Epidemiologist", sector: "Public Health", description: "Samples patients and communities to estimate how common a disease is, watching for bias such as only testing people who already feel sick." },
    ],
    mathInAction: {
      problem:
        "An Ontario high school has 1500 students: 380 in Grade 9, 370 in Grade 10, 390 in Grade 11 and 360 in Grade 12. The principal wants to survey 150 students about a phone-free lunch policy.\n(a) How many students should be chosen from each grade in a stratified sample?\n(b) In the sample, 87 students support the policy. Estimate how many students in the whole school support it.\n(c) Estimate the margin of error.\n(d) A teacher suggests surveying students in the library at lunch instead. Identify the bias.",
      parts: ["Stratified sample sizes", "Estimate for the school", "Margin of error", "Bias in the alternative"],
      steps: [
        { text: "The sample is ⟦150 \\div 1500 = 10\\%⟧ of the school, so take 10% of each grade.", latex: tex`380(0.1) = 38,\quad 370(0.1) = 37,\quad 390(0.1) = 39,\quad 360(0.1) = 36` },
        { text: "Check the total: ⟦38 + 37 + 39 + 36 = 150⟧. ✓ Each grade is represented in proportion." },
        { text: "Find the sample proportion, then scale up to the population.", latex: tex`\hat{p} = \frac{87}{150} = 0.58 \qquad 0.58 \times 1500 = 870` },
        { text: "Rough margin of error for a random sample of 150.", latex: tex`\frac{1}{\sqrt{150}} \approx 0.082 \;\Rightarrow\; 58\% \pm 8\%` },
        { text: "Library students at lunch are a convenience sample. They are probably quieter students who already avoid phones at lunch, so support would likely be overestimated (sampling bias)." },
      ],
      answer:
        "(a) **38, 37, 39 and 36** students from Grades 9–12. (b) About **870 students** (58%). (c) About **±8 percentage points**, so roughly 50% to 66%. (d) **Sampling (convenience) bias**: library students aren't representative of the whole school.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "poll-rigging-lab",
      title: "Poll-Rigging Lab",
      mission: "Survey 400 students about a $50 000 hockey scoreboard. Try to rig the poll with biased methods, then see how close a random sample gets to the truth.",
      challenges: [
        "Take 3 samples standing outside the arena. How far off is each one from the true support?",
        "Switch to a simple random sample of 40. Take 5 samples. Are the green dots clustered around the truth line?",
        "Increase the arena sample to 100 students. Does a bigger sample fix the bias? Explain why or why not.",
        "Find the method and the smallest sample size that lands within 5 points of the truth at least 4 times out of 5.",
      ],
      config: { sampleSize: 40 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-representing-data",
    title: "Representing Data: Choosing the Right Graph",
    teaser: "How can the exact same numbers make Brand B look three times better than Brand A?",
    level: "core",
    tags: ["graphs", "bar graph", "circle graph", "histogram", "line graph", "scatter plot", "misleading graphs", "data literacy"],
    covers: [1],
    whyLearn: [
      {
        q: "Why do ads start the y-axis at 90% instead of 0?",
        a: "Because a 92% vs 95% difference then looks enormous. Bars cut off at 90% make Brand B's bar 2.5× taller even though 95 is only about 3% bigger than 92. Spotting a truncated axis is a real consumer superpower.",
      },
      {
        q: "Why is unemployment shown as a line, but election results as bars or a circle?",
        a: "Unemployment is measured over time, so a line shows the trend. Election results are separate categories (parties) that make up one whole, so bars compare them and a circle graph shows each party's share.",
      },
      {
        q: "What's the difference between a bar graph and a histogram?",
        a: "A bar graph compares categories (pizza, sushi, burgers) and has gaps between bars. A histogram groups numerical data into intervals (heights 150–155 cm, 155–160 cm) and the bars touch, because the intervals are continuous.",
      },
      {
        q: "How does your phone turn screen time into a circle graph?",
        a: "It divides each app category's hours by your total and multiplies by 360°. Nine and a half hours of social media out of 26 hours becomes a 131.5° slice.",
      },
    ],
    coreMath: {
      summary:
        "Data can be **categorical** (types, like transport method) or **numerical**. Numerical data is **discrete** (counts, like number of siblings) or **continuous** (measurements, like height). The graph should match the data: **bar graphs** compare categories, **circle graphs** show parts of one whole, **line graphs** show change over time, **histograms** show how continuous data is distributed in intervals, and **scatter plots** show the relationship between two numerical variables. An honest graph has a labelled scale that starts at zero (for bars), equal intervals and a clear title.",
      formulas: [
        { label: "Circle graph sector angle", latex: tex`\text{angle} = \frac{\text{category count}}{\text{total}} \times 360^\circ` },
        { label: "Relative frequency (percent)", latex: tex`\text{percent} = \frac{f}{n} \times 100\%` },
        { label: "Histogram interval width", latex: tex`\text{width} \approx \frac{\text{max} - \text{min}}{\text{number of intervals}}` },
        { label: "How much bigger a cut-off bar looks", latex: tex`\text{apparent ratio} = \frac{b - \text{axis start}}{a - \text{axis start}}` },
      ],
      keyIdeas: [
        "Bar heights are only proportional to the values when the axis starts at 0.",
        "Circle graph angles must add to 360° and the percentages to 100%. If they don't, the data isn't one whole.",
        "Histograms have no gaps between bars; bar graphs do.",
        "Before trusting any chart, check the axis start, the interval sizes and who made it.",
      ],
    },
    civilian: {
      title: "Your weekly screen-time report",
      scenario:
        "Your phone says you spent 26 hours on it this week: Social 9.5 h, Video 7 h, Games 6 h and School/Productivity 3.5 h. As a circle graph, Social gets ⟦\\frac{9.5}{26} \\times 360^\\circ \\approx 131.5^\\circ⟧, Video ⟦96.9^\\circ⟧, Games ⟦83.1^\\circ⟧ and School only ⟦48.5^\\circ⟧. A bar graph of the same numbers makes it easier to compare Video and Games, while a line graph of each day's total would show whether weekends spike.",
      figures: [
        { label: "Social slice", value: "131.5°" },
        { label: "School slice", value: "48.5°" },
        { label: "Total", value: "26 h = 360°" },
      ],
      takeaway: "Same data, different graph, different story. Pick the graph that answers your question.",
    },
    careers: [
      { title: "Data Journalist", sector: "Media", description: "Turns government datasets into charts for news stories and checks every axis and interval so readers aren't misled." },
      { title: "Data Visualization Designer", sector: "Tech & Design", description: "Chooses chart types, colours and scales for dashboards used by companies and hospitals, testing that people read them correctly." },
      { title: "Sports Analyst", sector: "Sports", description: "Uses scatter plots of shots and histograms of shot distances to show coaches where a team scores and where it struggles." },
    ],
    mathInAction: {
      problem:
        "A cafeteria surveyed 40 students about their favourite lunch: Pizza 14, Burgers 10, Sushi 6, Other 6, Salad 4.\n(a) Find the sector angle for each food in a circle graph.\n(b) A poster shows Pizza and Burgers as bars with the y-axis starting at 8. How many times taller does the Pizza bar look, and what is the real ratio?\n(c) The cafeteria also records each student's height. Which graph should it use for that data, and why?",
      parts: ["Circle graph angles", "Misleading bar ratio", "Best graph for heights"],
      steps: [
        { text: "Each student is ⟦360^\\circ \\div 40 = 9^\\circ⟧ of the circle. Multiply each count by 9°.", latex: tex`14(9) = 126^\circ,\ 10(9) = 90^\circ,\ 6(9) = 54^\circ,\ 6(9) = 54^\circ,\ 4(9) = 36^\circ` },
        { text: "Check: the angles add to the full circle.", latex: tex`126 + 90 + 54 + 54 + 36 = 360^\circ \ \checkmark` },
        { text: "With the axis starting at 8, the visible bar heights are ⟦14 - 8 = 6⟧ and ⟦10 - 8 = 2⟧.", latex: tex`\text{apparent ratio} = \frac{6}{2} = 3 \qquad \text{real ratio} = \frac{14}{10} = 1.4` },
        { text: "Heights are continuous numerical data with one variable per student, so group them into equal intervals and use a histogram." },
      ],
      answer:
        "(a) Pizza **126°**, Burgers **90°**, Sushi **54°**, Other **54°**, Salad **36°**. (b) Pizza's bar looks **3× taller**, but pizza is really only **1.4×** as popular. (c) A **histogram**, because height is continuous data grouped into intervals.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "chart-truth-lab",
      title: "Chart Truth Lab",
      mission: "First, use a truncated y-axis to make a 3-point difference look huge. Then pick the right type of graph for four real datasets.",
      challenges: [
        "Find the axis start that makes Brand B's bar look exactly twice as tall as Brand A's.",
        "Move the axis back to 0. Write one sentence an honest ad could say about these two brands.",
        "In Pick the Right Chart, get all four datasets right on your first try.",
        "For the Toronto temperatures, explain why a circle graph makes no sense.",
      ],
      config: { startTab: "axis" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-central-tendency-outliers",
    title: "Mean, Median, Mode & Outliers",
    teaser: "If a billionaire walks into a café, does everyone in the room suddenly become rich “on average”?",
    level: "core",
    tags: ["mean", "median", "mode", "range", "outliers", "average", "measures of central tendency", "statistics"],
    covers: [2],
    whyLearn: [
      {
        q: "Why do real-estate reports quote the median home price, not the mean?",
        a: "A few multi-million-dollar mansions drag the mean far above what a typical home costs. The median (the middle sale) ignores how extreme the top prices are, so it describes a typical buyer's reality.",
      },
      {
        q: "How much does one zero hurt your average?",
        a: "Marks of 82, 78, 91, 85 and 74 average 82%. Add one missed quiz (0) and the mean crashes to 68.3%. You'd need seven more quizzes at 95% just to climb back above 82%.",
      },
      {
        q: "Why does a shoe store care about the mode?",
        a: "The mode is the most common value. If size 9 is the mode, that's the size the store should stock the most of. The mean shoe size (say 8.7) isn't even a size you can buy.",
      },
      {
        q: "Can an “average salary” in a job ad be misleading?",
        a: "Yes. If nine workers earn about $50 000 and the owner earns $420 000, the mean is $88 400, yet nobody except the owner earns anywhere near that. The median of $52 000 tells the real story.",
      },
    ],
    coreMath: {
      summary:
        "Measures of **central tendency** describe a typical value. The **mean** adds all values and divides by how many there are. The **median** is the middle value once the data is sorted (the average of the two middle values if there's an even count). The **mode** is the most frequent value. The **range** (max − min) measures spread. An **outlier** is a value far from the rest; it pulls the mean toward it but barely moves the median. That's why the median is better for skewed data like incomes and house prices.",
      formulas: [
        { label: "Mean", latex: tex`\bar{x} = \frac{\sum x}{n} = \frac{x_1 + x_2 + \dots + x_n}{n}` },
        { label: "Position of the median", latex: tex`\text{median position} = \frac{n + 1}{2} \text{ (in sorted data)}` },
        { label: "Range", latex: tex`\text{range} = \text{max} - \text{min}` },
        { label: "Mark needed to reach a target mean", latex: tex`x_{\text{new}} = \bar{x}_{\text{target}}(n + 1) - \sum x` },
      ],
      keyIdeas: [
        "Use the **median** when there are outliers or the data is skewed (incomes, house prices).",
        "Use the **mean** when values are fairly balanced and you want every value to count (class averages).",
        "Use the **mode** for categories or “most popular” questions (sizes, flavours).",
        "Always report how spread out the data is too. Two classes can share a mean but have very different ranges.",
      ],
    },
    civilian: {
      title: "What does the “average” part-time job pay?",
      scenario:
        "Eight friends compare hourly pay: $17.50, $17.50, $18.00, $18.25, $19.00, $20.00, $21.50, and one friend who tutors calculus earns $48.00. The mean is ⟦179.75 \\div 8 \\approx \\$22.47⟧, which is higher than seven of the eight wages! The median is ⟦(18.25 + 19.00) \\div 2 \\approx \\$18.63⟧ and the mode is $17.50. Without the tutor, the mean drops to $18.82, close to the median.",
      figures: [
        { label: "Mean", value: "$22.47" },
        { label: "Median", value: "$18.63" },
        { label: "Mode", value: "$17.50" },
      ],
      takeaway: "When one value is extreme, the median describes the typical person far better than the mean.",
    },
    careers: [
      { title: "Real Estate Analyst", sector: "Housing", description: "Reports median sale prices by neighbourhood and month so buyers and governments see typical prices without luxury sales skewing the picture." },
      { title: "Compensation Analyst", sector: "Human Resources", description: "Compares the median and mean salary for each job title to set fair pay bands and to spot pay gaps that outliers can hide." },
      { title: "Quality Control Technician", sector: "Manufacturing", description: "Tracks the mean and range of measurements, such as cereal box weights, and flags outliers that mean a machine needs adjusting." },
    ],
    mathInAction: {
      problem:
        "A small company has 10 employees. Nine earn $42 000, $45 000, $45 000, $48 000, $51 000, $53 000, $56 000, $60 000 and $64 000. The owner pays herself $420 000.\n(a) Find the mean, median and mode of all 10 salaries.\n(b) A job ad says “Average salary: $88 400.” Is this honest? Explain.\n(c) Find the mean salary without the owner.",
      parts: ["Mean, median, mode", "Is the ad honest?", "Mean without the owner"],
      steps: [
        { text: "Add all 10 salaries (in thousands) and divide by 10.", latex: tex`\bar{x} = \frac{42 + 45 + 45 + 48 + 51 + 53 + 56 + 60 + 64 + 420}{10} = \frac{884}{10} = 88.4` },
        { text: "Sort the data. With 10 values, the median is the average of the 5th and 6th.", latex: tex`\text{median} = \frac{51 + 53}{2} = 52` },
        { text: "The mode is the value that appears most often: $45 000 appears twice." },
        { text: "Remove the owner's $420 000 and recompute the mean of the other nine.", latex: tex`\bar{x} = \frac{464}{9} \approx 51.56` },
        { text: "The ad's $88 400 is technically the mean, but 9 of 10 employees earn $64 000 or less. The outlier makes the mean misleading; the median of $52 000 is a fairer “typical” salary." },
      ],
      answer:
        "(a) Mean **$88 400**, median **$52 000**, mode **$45 000**. (b) **Misleading**: the owner's salary is an outlier that inflates the mean. (c) About **$51 556**, very close to the median.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "mean-median-lab",
      title: "Mean vs Median Lab",
      mission: "Drop a billionaire into a café of ten ordinary salaries and watch which measure of centre panics. Then work out how many good quizzes it takes to undo one zero.",
      challenges: [
        "Before clicking, predict the new mean when the billionaire walks in. Then check.",
        "Without the billionaire, add one more customer. What salary makes the mean and median as close as possible? (Hint: solve (502 000 + x) ÷ 11 = x.)",
        "In Grade Saver, find the smallest number of 95% quizzes that brings the mean back to at least 82%.",
        "Explain why the median of Jordan's marks barely changed when the 0 was added.",
      ],
      config: { startTab: "salaries" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-lines-of-best-fit",
    title: "Scatter Plots & Lines of Best Fit",
    teaser: "How does your phone predict “fully charged in 52 minutes” before it's even half full?",
    level: "core",
    tags: ["scatter plot", "line of best fit", "correlation", "trend", "interpolation", "extrapolation", "prediction"],
    covers: [3],
    whyLearn: [
      {
        q: "How does your phone predict when it'll be fully charged?",
        a: "It tracks battery percentage against time and fits a line to recent readings. If you went from 28% to 70% in 30 minutes, that's 1.4% per minute. The line predicts the finish time.",
      },
      {
        q: "Can you predict someone's height from their arm span?",
        a: "Pretty well! Plot arm span against height for your class and the points hug a line with slope close to 1. Your arm span is usually within a few centimetres of your height.",
      },
      {
        q: "How do scientists show the climate is warming when every year is different?",
        a: "Yearly temperatures bounce up and down, but a line of best fit through decades of data shows the overall upward trend that single years hide.",
      },
      {
        q: "When does a line of best fit give a ridiculous answer?",
        a: "When you extrapolate too far. A line fit to ice cream sales between 15 °C and 30 °C predicts negative sales at 5 °C. Models only work near the data they were built from.",
      },
    ],
    coreMath: {
      summary:
        "A **scatter plot** shows pairs of numerical data. If the points rise to the right, the **correlation** is positive; if they fall, it's negative; if there's no pattern, there's no correlation. A **line of best fit** passes through the middle of the points with roughly equal numbers above and below. Pick two points on your line (not necessarily data points) to find its slope and equation. Using the line inside the data range is **interpolation** (usually reliable); going beyond it is **extrapolation** (risky). Correlation does not prove that one variable causes the other.",
      formulas: [
        { label: "Slope from two points on the line", latex: tex`m = \frac{y_2 - y_1}{x_2 - x_1}` },
        { label: "Equation of the line", latex: tex`y = mx + b` },
        { label: "Find b from a point on the line", latex: tex`b = y_1 - m x_1` },
        { label: "Residual (how far a point is from the line)", latex: tex`\text{residual} = y_{\text{actual}} - y_{\text{predicted}}` },
      ],
      keyIdeas: [
        "A good line has about the same number of points above and below it, spread along its whole length.",
        "The slope is a rate: “each extra hour of study is worth about 7 marks”.",
        "The closer the points are to the line, the stronger the correlation and the more you can trust predictions.",
        "Strong correlation ≠ causation. Ice cream sales and sunburns rise together because of a third variable: hot, sunny weather.",
      ],
    },
    civilian: {
      title: "Will your phone be charged before you leave?",
      scenario:
        "You plug in your phone at 7:00. At 7:10 it's at 28% and at 7:40 it's at 70%. The rate is ⟦\\frac{70 - 28}{40 - 10} = 1.4⟧% per minute, so the line is ⟦y = 1.4x + 14⟧. Setting ⟦y = 100⟧ gives ⟦x \\approx 61⟧ minutes, so about 8:01. But phones slow down charging above about 80% to protect the battery, so the real finish is later. That's extrapolation beyond the data catching you out.",
      figures: [
        { label: "Charging rate", value: "1.4% per min" },
        { label: "Line of best fit", value: "y = 1.4x + 14" },
        { label: "Predicted 100%", value: "≈ 61 min" },
      ],
      takeaway: "A trend line is a great short-range predictor. The further past your data you go, the less you should trust it.",
    },
    careers: [
      { title: "Climate Scientist", sector: "Environment", description: "Fits trend lines to decades of temperature and sea-ice data to measure how fast change is happening, separating the trend from yearly noise." },
      { title: "Marketing Analyst", sector: "Business", description: "Plots ad spending against sales to estimate how many extra sales each $1000 of advertising brings in, then sets next year's budget." },
      { title: "Agronomist", sector: "Agriculture", description: "Uses scatter plots of fertilizer amount against crop yield to find the rate of improvement and spot where extra fertilizer stops helping." },
      { title: "Sports Scientist", sector: "Athletics", description: "Relates training load to sprint times or jump height to predict performance and to catch athletes who are overtraining." },
    ],
    mathInAction: {
      problem:
        "A student tracks daily temperature (°C) and ice cream cones sold at a beach stand. Her line of best fit passes through (20, 140) and (30, 260).\n(a) Find the equation of the line of best fit.\n(b) Predict the number of cones sold on a 26 °C day.\n(c) Use the line to predict sales on a 5 °C day. Is this prediction reasonable?",
      parts: ["Equation of the line", "Prediction at 26 °C", "Prediction at 5 °C"],
      steps: [
        { text: "Find the slope using the two points on the line.", latex: tex`m = \frac{260 - 140}{30 - 20} = \frac{120}{10} = 12` },
        { text: "Find b by substituting (20, 140).", latex: tex`140 = 12(20) + b \Rightarrow b = 140 - 240 = -100` },
        { text: "The equation is ⟦y = 12x - 100⟧, where x is temperature and y is cones sold. Each extra degree means about 12 more cones." },
        { text: "Interpolate at 26 °C (inside the data range).", latex: tex`y = 12(26) - 100 = 212` },
        { text: "Extrapolate at 5 °C (far outside the data).", latex: tex`y = 12(5) - 100 = -40` },
        { text: "Negative sales are impossible. The line only describes warm days; on cold days other factors (the stand might be closed) take over." },
      ],
      answer: "(a) **y = 12x − 100**. (b) About **212 cones**. (c) The line predicts **−40 cones**, which is impossible: extrapolating far beyond the data gives an unreasonable answer.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Study Time vs Test Mark: Fit the Line",
      mission: "Ten students recorded how many hours they studied and their test mark. Use the m and b sliders to fit the best line you can, keeping the error score E as small as possible.",
      challenges: [
        "Adjust m and b until about half the points are above your line and half below. Write your equation.",
        "Make E (the total squared error) smaller than 20. What are your m and b now?",
        "Use your line to predict the mark for 2.75 hours of study. Is that interpolation or extrapolation?",
        "Predict the mark for 10 hours of study. Why can't the line be right there?",
      ],
      expressions: [
        { id: "X", latex: "X=\\left[0.5,1,1.5,2,2.5,3,3.5,4,4.5,5\\right]", hidden: true },
        { id: "Y", latex: "Y=\\left[52,55,61,60,66,70,71,77,79,84\\right]", hidden: true },
        { id: "pts", latex: "(X,Y)", color: "red" },
        { id: "m", latex: "m=5", slider: { min: 0, max: 12, step: 0.1 } },
        { id: "b", latex: "b=45", slider: { min: 30, max: 70, step: 0.5 } },
        { id: "line", latex: "y=mx+b", color: "blue" },
        { id: "E", latex: "E=\\operatorname{total}\\left(\\left(Y-\\left(mX+b\\right)\\right)^{2}\\right)" },
      ],
      bounds: { left: -0.5, right: 6.5, bottom: 40, top: 100 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-theoretical-experimental-probability",
    title: "Theoretical vs Experimental Probability",
    teaser: "Why do casinos always win in the long run, even when players have lucky nights?",
    level: "core",
    tags: ["probability", "theoretical probability", "experimental probability", "dice", "law of large numbers", "simulation", "games"],
    covers: [4],
    whyLearn: [
      {
        q: "Why does the casino always win eventually?",
        a: "On an American roulette wheel, 2 of the 38 pockets (0 and 00) favour the house, so it keeps about 5.3% of every bet in the long run. One player can win tonight, but over millions of spins experimental results lock onto the theoretical edge.",
      },
      {
        q: "Why is 7 the most common roll in board games like Catan?",
        a: "With two dice there are 36 equally likely outcomes, and 6 of them add to 7. Only 1 adds to 2 and 1 to 12. Smart players build next to 6s and 8s (10 of 36 outcomes) instead of 2s and 12s.",
      },
      {
        q: "How could you prove a die is loaded?",
        a: "Roll it many times. In 10 rolls a fair die can easily show three 6s. In 1000 rolls, a fair die gives about 167 sixes; a die that gives 250 is almost certainly loaded.",
      },
      {
        q: "Is a “30% chance of rain” theoretical or experimental?",
        a: "Experimental. Forecasters look at how often it rained in the past under similar conditions. Nobody can list equally likely outcomes for weather the way you can for dice.",
      },
    ],
    coreMath: {
      summary:
        "**Theoretical probability** comes from reasoning about equally likely outcomes: favourable outcomes divided by total outcomes. **Experimental probability** comes from doing trials: how many times the event happened divided by the number of trials. With few trials, experimental results jump around; with many trials, they settle close to the theoretical value (the **law of large numbers**). Probabilities range from 0 (impossible) to 1 (certain), and an event and its **complement** add to 1.",
      formulas: [
        { label: "Theoretical probability", latex: tex`P(A) = \frac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}` },
        { label: "Experimental probability", latex: tex`P_{\text{exp}}(A) = \frac{\text{number of times } A \text{ happened}}{\text{number of trials}}` },
        { label: "Complement", latex: tex`P(\text{not } A) = 1 - P(A)` },
        { label: "Expected number of times", latex: tex`\text{expected count} = P(A) \times \text{number of trials}` },
      ],
      keyIdeas: [
        "A small experiment can be far from the theory. That doesn't mean the theory is wrong.",
        "More trials → experimental probability gets closer to theoretical probability.",
        "Use a table or tree to list outcomes for two dice; there are 6 × 6 = 36.",
        "Expected counts are averages, not guarantees: in 60 rolls you “expect” 10 sixes but might get 7 or 14.",
      ],
    },
    civilian: {
      title: "Where to build in Settlers of Catan",
      scenario:
        "In Catan, each turn two dice are rolled and tiles with that number produce resources. A tile numbered 6 or 8 pays out when the sum is 6 or 8: ⟦\\frac{5 + 5}{36} = \\frac{10}{36} \\approx 27.8\\%⟧ of turns. A 2 or 12 tile pays only ⟦\\frac{2}{36} \\approx 5.6\\%⟧ of the time. Over a 60-turn game you'd expect about 16.7 payouts from the 6/8 tiles but only about 3.3 from the 2/12 tiles. That's five times more resources from the same number of settlements.",
      figures: [
        { label: "P(6 or 8)", value: "10/36 ≈ 27.8%" },
        { label: "P(2 or 12)", value: "2/36 ≈ 5.6%" },
        { label: "Expected in 60 turns", value: "16.7 vs 3.3" },
      ],
      takeaway: "Good board-game strategy is applied probability: count the outcomes, then play the odds.",
    },
    careers: [
      { title: "Actuary", sector: "Insurance", description: "Uses theoretical models and years of experimental claims data to work out the probability of accidents, then sets insurance prices that cover them." },
      { title: "Game Designer", sector: "Entertainment", description: "Tunes drop rates, dice mechanics and loot tables so rare items feel rare but fair, then runs millions of simulated games to check the experimental results." },
      { title: "Meteorologist", sector: "Environment Canada", description: "Turns historical weather patterns and computer simulations into the “40% chance of flurries” you see in your forecast." },
    ],
    mathInAction: {
      problem:
        "At a school fundraiser, a game costs $1 to play. You roll two dice, and if the sum is 7 you win a $5 prize.\n(a) What is the theoretical probability of winning?\n(b) If the game is played 120 times, how many wins should the organizers expect, and how much profit?\n(c) After 120 actual plays, there were 26 winners. Find the experimental probability and the actual profit.\n(d) Explain the difference.",
      parts: ["Theoretical P(win)", "Expected wins and profit", "Experimental P and actual profit", "Why they differ"],
      steps: [
        { text: "List the ways to roll a sum of 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). That's 6 of 36 outcomes.", latex: tex`P(7) = \frac{6}{36} = \frac{1}{6} \approx 16.7\%` },
        { text: "Expected wins in 120 plays, and the expected profit.", latex: tex`\frac{1}{6} \times 120 = 20 \text{ wins} \qquad 120(\$1) - 20(\$5) = \$20` },
        { text: "Experimental probability from the real results.", latex: tex`P_{\text{exp}} = \frac{26}{120} \approx 21.7\%` },
        { text: "Actual profit with 26 winners.", latex: tex`120(\$1) - 26(\$5) = \$120 - \$130 = -\$10` },
        { text: "120 trials is a fairly small experiment, so random variation of a few wins is normal. Over thousands of plays, the win rate would settle near 16.7% and the game would make money." },
      ],
      answer:
        "(a) **1/6 ≈ 16.7%**. (b) **20 wins**, for an expected **$20 profit**. (c) **26/120 ≈ 21.7%**, so the fundraiser actually **lost $10**. (d) Experimental results vary in small samples; they approach the theoretical value over many more trials.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "dice-experiment-lab",
      title: "Loaded-Die Inspector",
      mission: "A mystery die might be fair or loaded. Roll it, watch the experimental probabilities, and make your call. Then test the two-dice sum theory.",
      challenges: [
        "Roll the mystery die only 10 times and guess. Then roll 1000 more. Did your opinion change?",
        "Play 5 mystery dice. How many rolls do you need before you're confident each time?",
        "In Two-dice sums, roll 1000 times. Is 7 the most common sum? How close is it to 16.7%?",
        "Explain why the bars match the orange dashes better after 1000 rolls than after 10.",
      ],
      config: { startTab: "mystery" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-modelling-with-data",
    title: "Mathematical Modelling with Data",
    teaser: "How many hot dogs should the student council buy for the BBQ so nobody goes hungry and nothing gets wasted?",
    level: "core",
    tags: ["mathematical modelling", "data", "linear model", "first differences", "prediction", "percent error", "CODAP"],
    covers: [5, 3],
    whyLearn: [
      {
        q: "How does Ontario's power grid know how much electricity to make on a hot day?",
        a: "Operators model demand from years of data: temperature, time of day, day of the week. A model built from that data predicts tomorrow's peak so enough power plants are running before everyone turns on their air conditioning.",
      },
      {
        q: "Why does Google Maps keep changing your arrival time?",
        a: "Its model is updated with live data from phones on the road. When traffic slows, new data replaces old assumptions and the prediction is refined. That's the modelling cycle running every few seconds.",
      },
      {
        q: "How does a coffee shop decide how many muffins to bake?",
        a: "It models sales against day, weather and events using past data. Bake too few and you lose sales; too many and you throw food away. A good model saves real money every day.",
      },
    ],
    coreMath: {
      summary:
        "**Mathematical modelling** uses math to answer a real question. The cycle: (1) define the question, (2) make assumptions, (3) collect data, (4) choose a model (a table, graph or equation), (5) test the model against new data, and (6) **refine** it if it doesn't fit. For Grade 9, models are often linear: if the **first differences** are constant for equal steps in x, a line ⟦y = mx + b⟧ fits. Percent error measures how far a prediction is from what actually happened.",
      formulas: [
        { label: "Linear model", latex: tex`y = mx + b` },
        { label: "Constant first differences → linear", latex: tex`\Delta y = y_{k+1} - y_k = \text{constant}` },
        { label: "Rate of change from data", latex: tex`m = \frac{\Delta y}{\Delta x}` },
        { label: "Percent error", latex: tex`\text{percent error} = \frac{|\text{predicted} - \text{actual}|}{\text{actual}} \times 100\%` },
      ],
      keyIdeas: [
        "State your assumptions: “every student eats about the same amount” is an assumption, not a fact.",
        "Test a model on data you didn't use to build it.",
        "Every model has limits. Real growth often slows down, so linear models drift away over time.",
        "A model that's wrong by 5% can still be very useful; one that's wrong by 50% needs refining.",
      ],
    },
    civilian: {
      title: "Planning the school BBQ",
      scenario:
        "The last three BBQs: 180 students ate 230 hot dogs, 240 students ate 305, and 300 students ate 380. For every 60 more students, 75 more hot dogs were eaten: a constant rate of ⟦75 \\div 60 = 1.25⟧ hot dogs per student, so the model is ⟦H = 1.25s + 5⟧. This year 350 students are coming: ⟦H = 1.25(350) + 5 = 442.5⟧. Hot dogs come in packs of 12, so ⟦442.5 \\div 12 \\approx 36.9⟧ → buy 37 packs (444 hot dogs).",
      figures: [
        { label: "Rate", value: "1.25 per student" },
        { label: "Model", value: "H = 1.25s + 5" },
        { label: "Order", value: "37 packs" },
      ],
      takeaway: "Three past events turned a guess into a plan. Next year, add this year's data and refine the model.",
    },
    careers: [
      { title: "Energy Demand Forecaster", sector: "Utilities", description: "Builds models of electricity use from weather and calendar data so the grid has enough supply on the hottest afternoon of summer." },
      { title: "Supply Chain Planner", sector: "Retail", description: "Models how sales change with seasons and promotions to decide how much stock to order, so shelves stay full without overstocking." },
      { title: "Operations Research Analyst", sector: "Transportation", description: "Models passenger counts against time of day to schedule buses and trains, then refines the model as new ridership data comes in." },
    ],
    mathInAction: {
      problem:
        "A student measures a bean plant every week:\nWeek 0: 4.0 cm, Week 1: 6.5 cm, Week 2: 9.0 cm, Week 3: 11.5 cm, Week 4: 14.0 cm, Week 5: 16.5 cm.\n(a) Show that the data is linear.\n(b) Write a model for the height h after w weeks.\n(c) Predict the height at week 8.\n(d) At week 8 the plant actually measures 22.1 cm. Find the percent error and suggest why the model was off.",
      parts: ["Show linear", "Write the model", "Predict week 8", "Percent error and refinement"],
      steps: [
        { text: "Find the first differences: each week the height increases by the same amount.", latex: tex`6.5 - 4.0 = 2.5,\ 9.0 - 6.5 = 2.5,\ \dots,\ 16.5 - 14.0 = 2.5` },
        { text: "Constant first differences mean the data is linear with rate ⟦m = 2.5⟧ cm per week. The initial value at week 0 is ⟦b = 4.0⟧.", latex: tex`h = 2.5w + 4` },
        { text: "Substitute ⟦w = 8⟧.", latex: tex`h = 2.5(8) + 4 = 24 \text{ cm}` },
        { text: "Compare with the actual height of 22.1 cm.", latex: tex`\frac{|24 - 22.1|}{22.1} \times 100\% \approx 8.6\%` },
        { text: "The prediction is too high. Real plants often slow down as they mature, so a linear model overestimates later growth. Refine it by collecting more weeks of data and checking whether the differences shrink." },
      ],
      answer: "(a) First differences are all **2.5**, so it's linear. (b) **h = 2.5w + 4**. (c) **24 cm**. (d) Percent error ≈ **8.6%**; growth is slowing, so the model should be refined with more data.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "CODAP",
      title: "CODAP: Build and Test a Data Model",
      url: "https://codap.concord.org/",
      mission: "Use CODAP, a free online data tool, to enter the BBQ or plant data, graph it, add a movable line, and test your model against a new data point.",
      challenges: [
        "Create a new document and a table with two columns: students and hot dogs. Enter the three BBQ data points.",
        "Drag the columns onto a graph's axes, then add a Movable Line and match it to H = 1.25s + 5.",
        "Add a fourth point: 350 students ate 410 hot dogs. Is the model's prediction of 442.5 too high or too low? Find the percent error.",
        "Measure something yourself (for example, how many seconds it takes to stack 5, 10, 15 and 20 cups), enter it, and fit your own model.",
      ],
      timeEstimate: "15–20 min",
    },
  },
]
