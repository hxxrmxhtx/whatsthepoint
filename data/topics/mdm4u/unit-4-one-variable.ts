import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mdm4uUnit4Topics: Topic[] = [
  {
    id: "mdm4u-central-tendency-weighted-mean",
    title: "Measures of Central Tendency & the Weighted Mean",
    teaser: "Your term mark is 78% and the exam is worth 30%. What do you need on the exam to finish with 80%?",
    level: "core",
    tags: ["mean", "median", "mode", "weighted mean", "grouped data", "outliers", "report cards"],
    covers: [0],
    whyLearn: [
      {
        q: "What exam mark do you need to raise your final grade?",
        a: "Final = 0.7 × term + 0.3 × exam. With a 78% term mark, reaching 80% overall needs about 85% on the exam. The weighted mean answers it in one line.",
      },
      {
        q: "Why do real-estate reports use the median house price?",
        a: "A few mansions drag the mean up. The median, the middle sale, describes a typical home far better.",
      },
      {
        q: "When is the mode the only sensible “average”?",
        a: "For categorical data, like the most popular shoe size to stock or the most common bus route. You can't take a mean of categories.",
      },
    ],
    coreMath: {
      summary:
        "The **mean** adds all values and divides by how many there are; it uses every value, so outliers pull it. The **median** is the middle value of the ordered data (the average of the two middle values if ⟦n⟧ is even); it resists outliers. The **mode** is the most frequent value and works for categorical data. A **weighted mean** gives some values more influence, as in course marks where categories are worth different percentages. For **grouped data** in a frequency table, use each interval's midpoint as its representative value.",
      formulas: [
        { label: "Mean", latex: tex`\bar{x} = \frac{\sum x}{n} \qquad \mu = \frac{\sum x}{N}` },
        { label: "Weighted mean", latex: tex`\bar{x}_w = \frac{\sum w_i x_i}{\sum w_i}` },
        { label: "Grouped data mean", latex: tex`\bar{x} \approx \frac{\sum f_i m_i}{\sum f_i}` },
        { label: "Median position", latex: tex`\text{position} = \frac{n+1}{2}` },
      ],
      keyIdeas: [
        "Skewed data or outliers → report the median.",
        "Symmetric data → mean and median are close; the mean uses more information.",
        "Weights don't have to add to 1; divide by their sum.",
        "⟦\\bar{x}⟧ is for a sample, ⟦\\mu⟧ for a population.",
      ],
    },
    civilian: {
      title: "The final-exam calculation",
      scenario:
        "In most Ontario secondary courses, 70% of the final mark comes from term work and 30% from final evaluations. Suppose your term mark is 78% and you score 64% on the exam: your final mark is 0.7(78) + 0.3(64) = 54.6 + 19.2 = 73.8%. To finish with 80% instead, you'd need 0.7(78) + 0.3x = 80, so x = (80 − 54.6) ÷ 0.3 ≈ 84.7%, about 85% on the exam. Knowing this before exam season tells you exactly what you're aiming for.",
      figures: [
        { label: "Term mark (70%)", value: "78%" },
        { label: "Final with 64% exam", value: "73.8%" },
        { label: "Exam needed for 80%", value: "≈ 85%" },
      ],
      takeaway: "Weight each part by how much it counts, then solve for the unknown.",
    },
    careers: [
      { title: "Real Estate Analyst", sector: "Property", description: "Reports median sale prices by neighbourhood, because a few luxury sales would distort the mean and mislead buyers." },
      { title: "Portfolio Manager", sector: "Finance", description: "Calculates a portfolio's return as a weighted mean of each investment's return, weighted by how much money is in each." },
      { title: "Retail Buyer", sector: "Retail", description: "Uses the mode of past sales (the most common size) to decide how many of each size of shoe or shirt to order." },
    ],
    mathInAction: {
      problem:
        "A student's term work (worth 70%) averages 78%. (a) Find the final mark if the student scores 64% on final evaluations (worth 30%). (b) What final-evaluation score is needed for an 80% final mark? (c) The marks of 7 classmates are 52, 68, 71, 74, 77, 81 and 99. Find the mean and median, and say which better describes a typical student.",
      parts: ["Final mark", "Score needed for 80%", "Mean vs median"],
      steps: [
        { text: "(a) Weighted mean with weights 0.7 and 0.3.", latex: tex`0.7(78) + 0.3(64) = 54.6 + 19.2 = 73.8` },
        { text: "(b) Set the weighted mean equal to 80 and solve for the exam score ⟦x⟧.", latex: tex`54.6 + 0.3x = 80 \;\Rightarrow\; x = \frac{25.4}{0.3} \approx 84.7` },
        { text: "(c) Mean of the 7 marks.", latex: tex`\bar{x} = \frac{52 + 68 + 71 + 74 + 77 + 81 + 99}{7} = \frac{522}{7} \approx 74.6` },
        { text: "The data are already ordered, so the median is the 4th value.", latex: tex`\text{median} = 74` },
        { text: "Mean and median are close, so the data are fairly symmetric and either describes a typical student. The low 52 and high 99 roughly balance each other." },
      ],
      answer: "(a) **73.8%**; (b) about **85%**; (c) mean ≈ 74.6, median 74: both are reasonable because the data are roughly symmetric.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "mean-median-lab",
      title: "Mean vs Median Lab",
      mission: "Ten people sit in a café with ordinary salaries. Change the salary of the person who walks in and watch how far the mean moves compared with the median. Then try the grade-saver tab to see how hard it is to pull a mean back up.",
      challenges: [
        "Set the newcomer's salary near the others'. How much do the mean and median change?",
        "Make the newcomer a billionaire. Which measure still describes a typical person in the café?",
        "In the grade-saver tab, how many 95% quizzes does it take to undo one very low mark?",
        "Explain why news reports about incomes and house prices usually use the median.",
      ],
      config: { startTab: "salaries" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-standard-deviation-variance",
    title: "Standard Deviation & Variance",
    teaser: "Two buses both average 26 minutes. Only one gets you to class on time every day.",
    level: "core",
    tags: ["standard deviation", "variance", "spread", "range", "consistency", "population vs sample", "risk"],
    covers: [1],
    migratedFrom: "Standard Deviation & Variance",
    whyLearn: [
      {
        q: "If two buses have the same average trip, does it matter which one you take?",
        a: "Yes. One varies by about 1.5 minutes, the other by about 7.6 minutes. Standard deviation tells you how much buffer time to leave.",
      },
      {
        q: "Why do investors talk about volatility?",
        a: "Volatility is the standard deviation of returns. Two funds with the same average return can have very different chances of a bad year.",
      },
      {
        q: "How do factories decide if a machine is drifting?",
        a: "They track the standard deviation of part sizes. When it grows, parts start falling outside tolerance, even if the average is still right on target.",
      },
    ],
    coreMath: {
      summary:
        "Measures of spread describe how much data vary. The **range** (max − min) uses only two values. The **variance** is the mean of the squared deviations from the mean, and the **standard deviation** is its square root, which puts spread back into the original units. Squaring makes every deviation positive and weights large deviations heavily. For a whole **population**, divide by ⟦N⟧ (⟦\\sigma⟧). For a **sample**, divide by ⟦n - 1⟧ (⟦s⟧), which corrects for a sample's tendency to underestimate the population's spread. A small standard deviation means values cluster tightly around the mean.",
      formulas: [
        { label: "Population variance", latex: tex`\sigma^2 = \frac{\sum (x - \mu)^2}{N}` },
        { label: "Population standard deviation", latex: tex`\sigma = \sqrt{\frac{\sum (x - \mu)^2}{N}}` },
        { label: "Sample standard deviation", latex: tex`s = \sqrt{\frac{\sum (x - \bar{x})^2}{n-1}}` },
        { label: "Shortcut form", latex: tex`\sigma^2 = \frac{\sum x^2}{N} - \mu^2` },
      ],
      keyIdeas: [
        "Deviations from the mean always add to 0; that's why we square them.",
        "Standard deviation is in the same units as the data; variance is in squared units.",
        "σ = 0 only when every value is identical.",
        "One outlier can inflate the standard deviation a lot.",
      ],
    },
    civilian: {
      title: "Choosing your bus route",
      scenario:
        "You timed two routes to school for seven days. Route 52: 24, 25, 25, 26, 26, 27 and 29 minutes. Route 7: 15, 18, 22, 26, 30, 34 and 37 minutes. Both average exactly 26 minutes. The squared deviations add to 16 for Route 52 but 402 for Route 7, so σ ≈ 1.5 min versus σ ≈ 7.6 min. On Route 52, leaving 29 minutes before the bell almost always works. On Route 7, you'd need a buffer of about 41 minutes (26 + 2σ) to be safe on most days.",
      figures: [
        { label: "Both means", value: "26 min" },
        { label: "Route 52 σ", value: "≈ 1.5 min" },
        { label: "Route 7 σ", value: "≈ 7.6 min" },
      ],
      takeaway: "The mean tells you what to expect; the standard deviation tells you how much to trust it.",
    },
    careers: [
      { title: "Quality Engineer", sector: "Manufacturing", description: "Monitors the standard deviation of part dimensions at plants like Ontario's auto factories, and adjusts machines before parts drift out of tolerance." },
      { title: "Financial Risk Analyst", sector: "Banking", description: "Measures investment risk as the standard deviation of returns, and recommends mixes of assets that keep volatility within a client's comfort level." },
      { title: "Transit Planner", sector: "Public Transit", description: "Tracks the standard deviation of trip times to measure reliability, which riders value as much as average speed." },
    ],
    mathInAction: {
      problem:
        "Commute times (minutes) on two routes for seven days are: Route 52: 24, 25, 25, 26, 26, 27, 29. Route 7: 15, 18, 22, 26, 30, 34, 37. (a) Find the mean of each route. (b) Find the population standard deviation of each. (c) Which route is more reliable? Justify with your results.",
      parts: ["Means", "Standard deviations", "Which is more reliable"],
      steps: [
        { text: "(a) Both totals are 182, so both means are the same.", latex: tex`\mu = \frac{182}{7} = 26 \text{ min}` },
        { text: "(b) Route 52 deviations: −2, −1, −1, 0, 0, 1, 3. Square and add.", latex: tex`4 + 1 + 1 + 0 + 0 + 1 + 9 = 16` },
        { text: "Route 52 standard deviation.", latex: tex`\sigma = \sqrt{\tfrac{16}{7}} \approx 1.51 \text{ min}` },
        { text: "Route 7 deviations: −11, −8, −4, 0, 4, 8, 11. Square and add.", latex: tex`121 + 64 + 16 + 0 + 16 + 64 + 121 = 402` },
        { text: "Route 7 standard deviation.", latex: tex`\sigma = \sqrt{\tfrac{402}{7}} \approx 7.58 \text{ min}` },
        { text: "(c) Route 52's standard deviation is about one-fifth of Route 7's, so its trips stay much closer to 26 minutes." },
      ],
      answer: "(a) Both means are 26 min; (b) σ ≈ 1.51 min (Route 52) and σ ≈ 7.58 min (Route 7); (c) **Route 52** is far more reliable.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "spread-lab",
      title: "Standard Deviation Explorer",
      mission: "Each dot is one day's commute. Coloured lines show each day's deviation from the mean, and the bars below show the squared deviations. Move dots and watch the standard deviation and the ±1σ band respond.",
      challenges: [
        "Load both bus routes. Confirm that the means match but the standard deviations are 1.51 and 7.58.",
        "Make the standard deviation exactly 0. What did you have to do?",
        "Starting from Route 52, move one day to 50 minutes. How much does σ change compared with the mean?",
        "Keep the mean at 26 and make σ as large as possible. What does the data set look like?",
      ],
      config: { startTab: "deviation" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-histograms-box-plots-percentiles",
    title: "Histograms, Box Plots, Quartiles & Percentiles",
    teaser: "“Your baby is in the 90th percentile” — what does that actually mean?",
    level: "core",
    tags: ["histogram", "box plot", "quartiles", "IQR", "five-number summary", "percentiles", "frequency tables", "outliers"],
    covers: [2],
    whyLearn: [
      {
        q: "What does the 90th percentile mean?",
        a: "90% of the comparison group is at or below that value. It's a position, not a percentage score: 90th percentile on a test doesn't mean you got 90%.",
      },
      {
        q: "Why does the same data look different in different histograms?",
        a: "Bin width changes the picture. Too narrow and it looks spiky; too wide and important features like two peaks disappear.",
      },
      {
        q: "How can you spot an outlier objectively?",
        a: "Values more than 1.5 × IQR beyond the quartiles are flagged. It's a standard rule, so different analysts reach the same decision.",
      },
    ],
    coreMath: {
      summary:
        "A **frequency table** groups data into intervals, and a **histogram** draws those frequencies as touching bars for continuous data. **Quartiles** split ordered data into four equal parts: ⟦Q_1⟧ is the median of the lower half, ⟦Q_2⟧ is the median, and ⟦Q_3⟧ is the median of the upper half. The **five-number summary** (min, ⟦Q_1⟧, median, ⟦Q_3⟧, max) is drawn as a **box plot**. The **interquartile range** ⟦IQR = Q_3 - Q_1⟧ is the spread of the middle 50%. A value's **percentile rank** is the percentage of data below it (counting half of any ties).",
      formulas: [
        { label: "Interquartile range", latex: tex`IQR = Q_3 - Q_1` },
        { label: "Outlier fences", latex: tex`Q_1 - 1.5\,IQR \quad \text{and} \quad Q_3 + 1.5\,IQR` },
        { label: "Percentile rank", latex: tex`PR = \frac{B + 0.5E}{n} \times 100` },
        { label: "Position of the kth percentile", latex: tex`\text{position} \approx \frac{k}{100}\,n` },
      ],
      keyIdeas: [
        "Order the data before finding any quartile.",
        "Whiskers end at the most extreme values that are NOT outliers.",
        "Box plots are best for comparing groups side by side; histograms show shape.",
        "Percentile ≠ percent correct.",
      ],
    },
    civilian: {
      title: "Screen-time survey",
      scenario:
        "A Grade 12 class of 30 recorded daily screen time. The five-number summary is min 1.5 h, Q1 3.5 h, median 5 h, Q3 7 h and max 11.5 h, so the IQR is 3.5 h and the middle half of the class uses 3.5 to 7 hours a day. The upper fence is 7 + 1.5(3.5) = 12.25 h, so nobody is an outlier. When one more student reports 18 hours, that value is flagged; the median stays at 5 h, but the mean jumps from about 5.27 h to 5.68 h.",
      figures: [
        { label: "Median", value: "5 h" },
        { label: "IQR", value: "3.5 h" },
        { label: "Upper fence", value: "12.25 h" },
      ],
      takeaway: "Box plots summarize; histograms show shape; percentiles show position.",
    },
    careers: [
      { title: "Pediatric Nurse", sector: "Health Care", description: "Plots children's height and weight on growth charts and reads their percentiles to spot growth problems early." },
      { title: "Admissions Analyst", sector: "Education", description: "Compares applicants' marks with percentile cut-offs from previous years and presents distributions as box plots for each program." },
      { title: "Site Reliability Engineer", sector: "Tech", description: "Tracks the 95th and 99th percentile of website response times, because a slow tail ruins users' experience even when the median is fast." },
    ],
    mathInAction: {
      problem:
        "Fifteen students reported weekly hours of part-time work: 0, 2, 4, 5, 6, 6, 8, 10, 10, 12, 12, 14, 15, 18, 32. (a) Find the five-number summary. (b) Find the IQR and determine whether any values are outliers. (c) Find the percentile rank of a student who works 12 hours.",
      parts: ["Five-number summary", "IQR and outliers", "Percentile rank of 12 h"],
      steps: [
        { text: "(a) The data are ordered and ⟦n = 15⟧, so the median is the 8th value: 10. The lower half is the first 7 values; its median (the 4th value) is 5. The upper half is the last 7 values; its median (the 12th value) is 14.", latex: tex`\min = 0,\; Q_1 = 5,\; \text{median} = 10,\; Q_3 = 14,\; \max = 32` },
        { text: "(b) Find the IQR.", latex: tex`IQR = 14 - 5 = 9` },
        { text: "Find the fences.", latex: tex`5 - 1.5(9) = -8.5, \qquad 14 + 1.5(9) = 27.5` },
        { text: "32 is above the upper fence, so it is an outlier. No value is below −8.5." },
        { text: "(c) 9 values are below 12 and 2 values equal 12.", latex: tex`PR = \frac{9 + 0.5(2)}{15}\times 100 \approx 67` },
      ],
      answer: "(a) 0, 5, 10, 14, 32; (b) IQR = 9 and **32 h is an outlier** (above 27.5); (c) 12 h is at about the **67th percentile**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "spread-lab",
      title: "Histogram & Box-Plot Builder",
      mission: "The histogram and the box plot show the same screen-time data on one axis. Change the bin width, use the percentile finder, and add an extreme value to see which statistics move and which hold steady.",
      challenges: [
        "Read the five-number summary. Check that Q1 and Q3 match the screen-time scenario.",
        "Find the bin width that best shows the shape. What happens at 0.5 h and at 4 h?",
        "Use the percentile finder to find the value at about the 50th percentile. Is it the median?",
        "Add the 18-hour student. Which statistics changed and which didn't?",
      ],
      config: { startTab: "boxplot" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-z-scores-outliers",
    title: "z-Scores: Comparing Apples & Oranges",
    teaser: "82% in Chemistry or 88% in English: which mark is actually more impressive?",
    level: "core",
    tags: ["z-score", "standardization", "percentiles", "outliers", "comparing distributions", "standard deviation"],
    covers: [3],
    whyLearn: [
      {
        q: "How do you compare marks from two different classes?",
        a: "Convert each to a z-score: how many standard deviations above the class mean. 82% where the mean is 74 and σ = 5 is z = 1.6, more impressive than 88% where the mean is 80 and σ = 10 (z = 0.8).",
      },
      {
        q: "How do doctors decide if a newborn is unusually large?",
        a: "They compute a z-score against growth data. A 4.3 kg baby, with mean 3.4 kg and σ = 0.5 kg, has z = 1.8: big, but not alarming.",
      },
      {
        q: "How do scouts compare athletes from different leagues?",
        a: "Standardizing each stat against its own league removes differences in scoring levels, so a top player in a low-scoring league isn't undervalued.",
      },
    ],
    coreMath: {
      summary:
        "A **z-score** measures how many standard deviations a value lies above (+) or below (−) its mean. Standardizing puts values from different distributions on a common scale, so they can be compared fairly. In roughly bell-shaped data, about 68% of values have ⟦|z| < 1⟧, 95% have ⟦|z| < 2⟧ and 99.7% have ⟦|z| < 3⟧, so values with ⟦|z| > 2⟧ are unusual and ⟦|z| > 3⟧ are very unusual (often treated as outliers). A z-score can be converted back to a value with ⟦x = \\mu + z\\sigma⟧.",
      formulas: [
        { label: "z-score", latex: tex`z = \frac{x - \mu}{\sigma} \qquad \text{or} \qquad z = \frac{x - \bar{x}}{s}` },
        { label: "Back to a value", latex: tex`x = \mu + z\sigma` },
        { label: "Unusual value", latex: tex`|z| > 2` },
      ],
      keyIdeas: [
        "z has no units, which is exactly why it allows comparison.",
        "z = 0 means the value equals the mean.",
        "A higher raw score can have a lower z-score.",
        "For approximately normal data, a z-table converts z into a percentile.",
      ],
    },
    civilian: {
      title: "Reading a newborn's growth chart",
      scenario:
        "Suppose full-term newborn weights in a hospital have mean 3.4 kg and standard deviation 0.5 kg. A baby born at 4.3 kg has z = (4.3 − 3.4) ÷ 0.5 = 1.8. If the weights are roughly normal, that's about the 96th percentile: heavier than about 96% of newborns. A baby at 2.3 kg has z = −2.2, which is unusual enough (|z| > 2) that the care team will monitor feeding and growth closely.",
      figures: [
        { label: "Mean, σ", value: "3.4 kg, 0.5 kg" },
        { label: "4.3 kg baby", value: "z = 1.8" },
        { label: "Percentile", value: "≈ 96th" },
      ],
      takeaway: "z-scores tell you where a value stands relative to everyone else.",
    },
    careers: [
      { title: "Pediatrician", sector: "Health Care", description: "Interprets weight-for-age and height-for-age z-scores to decide whether a child's growth needs investigation." },
      { title: "Sports Scout", sector: "Pro Sports", description: "Standardizes player statistics within each league to compare prospects from junior, college and European leagues on one scale." },
      { title: "Fraud Detection Analyst", sector: "Banking", description: "Flags card transactions whose amount has a z-score above 3 compared with the customer's usual spending." },
    ],
    mathInAction: {
      problem:
        "Maya scored 82% in Chemistry (class mean 74%, σ = 5%) and 88% in English (class mean 80%, σ = 10%). (a) Find each z-score. (b) Which mark is better relative to the class? (c) A student in the Chemistry class has a z-score of −2.4. Find that student's mark and decide whether it's unusual.",
      parts: ["z-scores", "Compare the marks", "Back to a mark"],
      steps: [
        { text: "(a) Chemistry.", latex: tex`z = \frac{82 - 74}{5} = 1.6` },
        { text: "English.", latex: tex`z = \frac{88 - 80}{10} = 0.8` },
        { text: "(b) The Chemistry mark is 1.6 standard deviations above its class mean, twice as far as the English mark, so it is the stronger result even though the raw mark is lower." },
        { text: "(c) Convert back with ⟦x = \\mu + z\\sigma⟧.", latex: tex`x = 74 + (-2.4)(5) = 62` },
        { text: "Since ⟦|z| = 2.4 > 2⟧, a 62% is unusual for this class." },
      ],
      answer: "(a) ⟦z = 1.6⟧ (Chemistry) and ⟦z = 0.8⟧ (English); (b) the **Chemistry** mark is more impressive; (c) the mark is **62%**, an unusual result (|z| > 2).",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "normal-lab",
      title: "z-Score Comparison Lab",
      mission: "Set Maya's marks and each class's mean and standard deviation. Both marks are placed on one standard normal curve by z-score, so you can see which result really stands out.",
      challenges: [
        "Recreate the worked example. Do you get z = 1.6 and z = 0.8?",
        "Make the English mark more impressive without changing either of Maya's raw marks.",
        "Find settings where the lower raw mark has a z-score above 2.",
        "Which percentile corresponds to z = 1? What about z = 2?",
      ],
      config: { startTab: "compare" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-distribution-shape-skewness",
    title: "Shape of a Distribution & Skewness",
    teaser: "Why is the “average” Canadian income higher than what most Canadians earn?",
    level: "core",
    tags: ["skewness", "symmetric", "right-skewed", "left-skewed", "bimodal", "uniform", "mean vs median", "income"],
    covers: [4],
    whyLearn: [
      {
        q: "Why is mean income higher than median income?",
        a: "Income is right-skewed: a long tail of high earners pulls the mean up, while the median stays with the typical earner.",
      },
      {
        q: "Why are easy tests left-skewed?",
        a: "Most students score high and a few score low, so the tail stretches left and the mean drops below the median.",
      },
      {
        q: "What does a two-humped histogram tell you?",
        a: "A bimodal shape often means two groups are mixed together, like heights of a co-ed class or lunch-rush and evening wait times.",
      },
    ],
    coreMath: {
      summary:
        "The **shape** of a distribution is part of describing it. A **symmetric** distribution has matching halves, and mean ≈ median ≈ mode (bell-shaped data are the classic case). A **right-skewed (positively skewed)** distribution has a long tail to the right; the mean is pulled above the median. A **left-skewed (negatively skewed)** distribution has a long tail to the left; the mean is below the median. **Uniform** distributions are flat, and **bimodal** distributions have two peaks. **Pearson's skewness coefficient** gives a quick numerical measure using the mean, median and standard deviation.",
      formulas: [
        { label: "Pearson's skewness coefficient", latex: tex`Sk = \frac{3(\bar{x} - \text{median})}{s}` },
        { label: "Right skew", latex: tex`\text{mode} < \text{median} < \text{mean}` },
        { label: "Left skew", latex: tex`\text{mean} < \text{median} < \text{mode}` },
      ],
      keyIdeas: [
        "The tail names the skew: tail on the right → right-skewed.",
        "Skewed data → report the median and IQR; symmetric data → mean and σ.",
        "Values that can't go below 0 but can be very large (incomes, wait times) are usually right-skewed.",
        "|Sk| above about 1 indicates strong skew.",
      ],
    },
    civilian: {
      title: "Reading an income report",
      scenario:
        "A town's household income survey reports a mean of $62 000, a median of $50 000 and a standard deviation of $30 000. Mean > median signals right skew: a small number of high-income households stretch the tail. Pearson's coefficient is 3(62 000 − 50 000) ÷ 30 000 = 1.2, strong skew. So “the average household earns $62 000” overstates what a typical family brings in; half of households earn $50 000 or less. Policies based on the median reach the typical family better.",
      figures: [
        { label: "Mean income", value: "$62 000" },
        { label: "Median income", value: "$50 000" },
        { label: "Skewness", value: "1.2 (right)" },
      ],
      takeaway: "When mean and median disagree, the shape is skewed, so trust the median for “typical”.",
    },
    careers: [
      { title: "Economist", sector: "Government", description: "Reports median household incomes and studies the skewed income tail to measure inequality and design tax and benefit policies." },
      { title: "Operations Analyst", sector: "Logistics", description: "Models right-skewed delivery and wait times, planning for the long tail rather than the average so customers aren't left waiting." },
      { title: "Insurance Claims Analyst", sector: "Insurance", description: "Works with heavily right-skewed claim sizes, where a few huge claims dominate the total cost, to set reserves." },
    ],
    mathInAction: {
      problem:
        "Wait times (minutes) at a clinic have mean 34, median 25 and standard deviation 18. (a) Describe the shape and explain your reasoning. (b) Calculate Pearson's skewness coefficient. (c) Which measure of centre should the clinic advertise as a “typical wait”, and why?",
      parts: ["Describe the shape", "Skewness coefficient", "Best measure of centre"],
      steps: [
        { text: "(a) The mean (34) is well above the median (25), so a long tail of long waits pulls the mean up: the distribution is **right-skewed**." },
        { text: "(b) Use Pearson's coefficient.", latex: tex`Sk = \frac{3(34 - 25)}{18} = \frac{27}{18} = 1.5` },
        { text: "Since ⟦Sk = 1.5 > 1⟧, the skew is strong." },
        { text: "(c) The median, 25 minutes: half of patients wait less and half wait more. The mean is distorted by the few very long waits." },
      ],
      answer: "(a) **Right-skewed** (mean > median); (b) ⟦Sk = 1.5⟧, strong positive skew; (c) advertise the **median, 25 min**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Skew Stretcher",
      mission: "The curve models a right-skewed quantity such as income or wait time. The orange, green and red lines mark the mode, median and mean. Increase the skew slider and watch the three measures of centre pull apart.",
      challenges: [
        "Set the skew s close to 0.1. Are the mode, median and mean nearly equal?",
        "Increase s. In what order do the three lines always appear from left to right?",
        "Find the value of s where the mean is 50% larger than the median.",
        "Reflect the picture in your mind: where would the lines be for a left-skewed test-score distribution?",
      ],
      expressions: [
        { id: "s", latex: "s=0.5", slider: { min: 0.1, max: 1, step: 0.01 } },
        { id: "m", latex: "m=3.9" },
        { id: "f", latex: "f\\left(x\\right)=\\frac{100}{x\\sqrt{2\\pi}}e^{-\\frac{\\left(\\ln\\left(x\\right)-m\\right)^{2}}{2s^{2}}}\\left\\{x>0\\right\\}", color: "blue" },
        { id: "mode", latex: "x=e^{m-s^{2}}\\left\\{0\\le y\\le f\\left(e^{m-s^{2}}\\right)\\right\\}", color: "orange" },
        { id: "med", latex: "x=e^{m}\\left\\{0\\le y\\le f\\left(e^{m}\\right)\\right\\}", color: "green" },
        { id: "mean", latex: "x=e^{m+\\frac{s^{2}}{2}}\\left\\{0\\le y\\le f\\left(e^{m+\\frac{s^{2}}{2}}\\right)\\right\\}", color: "red" },
        { id: "xmo", latex: "x_{mode}=e^{m-s^{2}}" },
        { id: "xme", latex: "x_{median}=e^{m}" },
        { id: "xmn", latex: "x_{mean}=e^{m+\\frac{s^{2}}{2}}" },
      ],
      bounds: { left: 0, right: 160, bottom: -0.05, top: 1.6 },
    },
  },
]
