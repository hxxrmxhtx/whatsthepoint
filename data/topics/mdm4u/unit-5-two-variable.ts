import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mdm4uUnit5Topics: Topic[] = [
  {
    id: "mdm4u-scatter-plots-correlation",
    title: "Scatter Plots & the Correlation Coefficient",
    teaser: "Can you guess r just by looking? Most people overestimate weak correlations.",
    level: "core",
    tags: ["scatter plot", "correlation coefficient", "r", "r squared", "direction", "strength", "form", "bivariate data"],
    covers: [0, 1],
    whyLearn: [
      {
        q: "How do coaches know practice is paying off?",
        a: "Plot practice hours against results for the team. A strong positive r says more practice goes with better results, and the scatter plot shows whether it levels off.",
      },
      {
        q: "What does r = 0.5 actually look like?",
        a: "Surprisingly messy. r² = 0.25, so the line explains only a quarter of the variation. Most people guess higher correlations than the data really have.",
      },
      {
        q: "Why look at the graph if r is a single number?",
        a: "Very different scatter plots can share the same r, including curves and data with one huge outlier. r only measures straight-line patterns.",
      },
    ],
    coreMath: {
      summary:
        "A **scatter plot** shows two quantitative variables for each individual: the **explanatory (independent)** variable on the x-axis and the **response (dependent)** variable on the y-axis. Describe it by **direction** (positive or negative), **form** (linear or curved) and **strength** (how tightly points follow the form), plus any outliers. **Pearson's correlation coefficient** ⟦r⟧ measures the strength and direction of a *linear* relationship, from −1 (perfect negative line) to +1 (perfect positive line). The **coefficient of determination** ⟦r^2⟧ is the fraction of the variation in ⟦y⟧ explained by the linear relationship with ⟦x⟧.",
      formulas: [
        { label: "Correlation coefficient", latex: tex`r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}` },
        { label: "Sums of squares", latex: tex`S_{xy} = \sum (x-\bar{x})(y-\bar{y}),\quad S_{xx} = \sum (x-\bar{x})^2,\quad S_{yy} = \sum (y-\bar{y})^2` },
        { label: "Equivalent form", latex: tex`r = \frac{n\sum xy - \sum x \sum y}{\sqrt{\left[n\sum x^2 - (\sum x)^2\right]\left[n\sum y^2 - (\sum y)^2\right]}}` },
        { label: "Coefficient of determination", latex: tex`r^2 = \text{fraction of variation in } y \text{ explained by } x` },
      ],
      keyIdeas: [
        "Rough guide: |r| ≥ 0.8 strong, 0.5–0.8 moderate, 0.2–0.5 weak, below 0.2 very weak or none.",
        "r has no units and doesn't change if you rescale x or y.",
        "r = 0 means no LINEAR pattern; a strong curve can still have r ≈ 0.",
        "Always plot first, then compute.",
      ],
    },
    civilian: {
      title: "Does free-throw practice pay off?",
      scenario:
        "A basketball coach logs five players' practice hours per week and how many of 20 free throws they make: (4, 10), (5, 13), (6, 13), (7, 16), (8, 18). The scatter plot rises steadily, and r ≈ 0.97, a very strong positive linear relationship. r² ≈ 0.95, so about 95% of the variation in free throws made is explained by practice time in this small group. The coach still can't claim practice is the only cause, and five players is a tiny sample, but the pattern is a strong reason to keep the practice schedule.",
      figures: [
        { label: "Players", value: "5" },
        { label: "r", value: "≈ 0.97" },
        { label: "r²", value: "≈ 0.95" },
      ],
      takeaway: "r measures how tightly points hug a line; r² says how much the line explains.",
    },
    careers: [
      { title: "Sports Performance Analyst", sector: "Pro Sports", description: "Correlates training loads with performance and injury data to tune practice plans for each athlete." },
      { title: "Environmental Scientist", sector: "Environment", description: "Plots pollutant levels against health outcomes or fish populations and uses r to judge how strongly they're related." },
      { title: "Marketing Analyst", sector: "Business", description: "Correlates ad spending with sales across regions to see which channels are associated with real growth." },
    ],
    mathInAction: {
      problem:
        "Five players' weekly practice hours ⟦x⟧ and free throws made out of 20 ⟦y⟧ are (4, 10), (5, 13), (6, 13), (7, 16), (8, 18). (a) Find ⟦\\bar{x}⟧ and ⟦\\bar{y}⟧. (b) Calculate ⟦r⟧. (c) Find ⟦r^2⟧ and interpret both values.",
      parts: ["Means", "Correlation coefficient", "Interpret r and r²"],
      steps: [
        { text: "(a) Find the means.", latex: tex`\bar{x} = \frac{30}{5} = 6, \qquad \bar{y} = \frac{70}{5} = 14` },
        { text: "(b) Deviations: ⟦x - \\bar{x}⟧ = −2, −1, 0, 1, 2 and ⟦y - \\bar{y}⟧ = −4, −1, −1, 2, 4. Multiply and add, and square and add.", latex: tex`S_{xy} = 8 + 1 + 0 + 2 + 8 = 19,\quad S_{xx} = 10,\quad S_{yy} = 16+1+1+4+16 = 38` },
        { text: "Substitute into the formula.", latex: tex`r = \frac{19}{\sqrt{10 \times 38}} = \frac{19}{\sqrt{380}} \approx 0.975` },
        { text: "(c) Square r.", latex: tex`r^2 \approx 0.950` },
        { text: "r ≈ 0.975 is a very strong positive linear correlation; about 95% of the variation in free throws made is explained by practice hours." },
      ],
      answer: "(a) ⟦\\bar{x} = 6⟧, ⟦\\bar{y} = 14⟧; (b) ⟦r \\approx 0.975⟧; (c) ⟦r^2 \\approx 0.95⟧: a very strong positive linear relationship, with practice explaining about 95% of the variation.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "regression-lab",
      title: "Guess the Correlation",
      mission: "Each round shows a new random scatter plot. Estimate r with the slider, lock in your guess, and see how close you were. Play at least ten rounds and watch your average error shrink.",
      challenges: [
        "Play ten rounds. What is your average error? Try to get it below 0.10.",
        "Which do you find harder to judge: strong or weak correlations? Why?",
        "When r is around 0.3, describe what the scatter plot looks like in words.",
        "For a plot with r = −0.8, what fraction of the variation in y does the line explain?",
      ],
      config: { startTab: "guess" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-least-squares-regression",
    title: "Linear Regression: The Line of Best Fit",
    teaser: "How many marks is one more hour of studying worth? The slope of a regression line answers it.",
    level: "core",
    tags: ["linear regression", "least squares", "line of best fit", "slope", "intercept", "prediction", "interpolation"],
    covers: [2],
    migratedFrom: "Linear Regression & Correlation (r)",
    whyLearn: [
      {
        q: "How do you turn a cloud of points into a prediction?",
        a: "The least-squares line is the one line that makes the squared prediction errors as small as possible. Plug in x and it gives the best linear prediction of y.",
      },
      {
        q: "What does the slope of a regression line mean?",
        a: "The predicted change in y for each 1-unit increase in x. In a study-time model with slope 4.4, each extra hour goes with about 4.4 more marks on average.",
      },
      {
        q: "Why “least squares” and not just “least errors”?",
        a: "Positive and negative errors would cancel out. Squaring makes them all count and punishes big misses most, and it gives a formula with one exact answer.",
      },
    ],
    coreMath: {
      summary:
        "The **least-squares regression line** ⟦\\hat{y} = mx + b⟧ is the line that minimizes the sum of the squared **residuals**, ⟦\\sum (y - \\hat{y})^2⟧. Its slope is ⟦m = S_{xy}/S_{xx}⟧ (equivalently ⟦r\\,\\tfrac{s_y}{s_x}⟧), and the line always passes through the point of means ⟦(\\bar{x}, \\bar{y})⟧. Use it to **interpolate** (predict within the range of the data). The **slope** is the predicted change in ⟦y⟧ per unit of ⟦x⟧; the **intercept** is the predicted ⟦y⟧ when ⟦x = 0⟧, which only makes sense if 0 is a realistic value of ⟦x⟧.",
      formulas: [
        { label: "Regression line", latex: tex`\hat{y} = mx + b` },
        { label: "Slope", latex: tex`m = \frac{S_{xy}}{S_{xx}} = r\,\frac{s_y}{s_x}` },
        { label: "Intercept", latex: tex`b = \bar{y} - m\bar{x}` },
        { label: "What is minimized", latex: tex`\sum (y - \hat{y})^2` },
      ],
      keyIdeas: [
        "Hat notation ⟦\\hat{y}⟧ means “predicted”, not observed.",
        "The line passes through ⟦(\\bar{x}, \\bar{y})⟧ every time.",
        "Interpolation is reasonable; extrapolation far beyond the data is risky.",
        "The regression of y on x is NOT the same line as the regression of x on y.",
      ],
    },
    civilian: {
      title: "How much is an extra hour of studying worth?",
      scenario:
        "A teacher collected 12 students' study hours and test marks. The least-squares line is ŷ = 4.44x + 48.6 with r ≈ 0.977. Each additional hour of studying goes with about 4.4 more marks on average. A student planning 5.5 hours of study can expect around 4.44(5.5) + 48.6 ≈ 73%. The intercept, 48.6%, predicts the mark with no studying, which is within reason here but shouldn't be trusted much, since nobody in the data studied less than 1 hour.",
      figures: [
        { label: "Slope", value: "≈ 4.4 marks/hour" },
        { label: "Prediction at 5.5 h", value: "≈ 73%" },
        { label: "r", value: "≈ 0.977" },
      ],
      takeaway: "The slope is the story: how much y changes, on average, per unit of x.",
    },
    careers: [
      { title: "Economist", sector: "Finance", description: "Fits regression lines to relate interest rates, unemployment and inflation, and uses the slopes to forecast the effect of policy changes." },
      { title: "Real Estate Appraiser", sector: "Property", description: "Regresses sale price on floor area to estimate how much each extra square metre adds to a home's value." },
      { title: "Agronomist", sector: "Agriculture", description: "Fits yield against fertilizer rate to find how many extra tonnes per hectare each kilogram of fertilizer buys." },
    ],
    mathInAction: {
      problem:
        "For 12 students, study hours ⟦x⟧ and test marks ⟦y⟧ give ⟦\\bar{x} = 4.75⟧, ⟦\\bar{y} \\approx 69.67⟧, ⟦S_{xy} = 312⟧ and ⟦S_{xx} = 70.25⟧. (a) Find the equation of the least-squares line. (b) Interpret the slope. (c) Predict the mark for 5.5 hours of study. (d) A student who studied 6 hours scored 79%. Find the residual.",
      parts: ["Regression equation", "Interpret the slope", "Prediction", "Residual"],
      steps: [
        { text: "(a) Slope.", latex: tex`m = \frac{312}{70.25} \approx 4.441` },
        { text: "Intercept, using the point of means.", latex: tex`b = 69.67 - 4.441(4.75) \approx 48.57` },
        { text: "Equation.", latex: tex`\hat{y} = 4.44x + 48.57` },
        { text: "(b) Each extra hour of study is associated with about 4.4 more marks, on average." },
        { text: "(c) Substitute ⟦x = 5.5⟧.", latex: tex`\hat{y} = 4.441(5.5) + 48.57 \approx 73.0` },
        { text: "(d) Residual = observed − predicted.", latex: tex`79 - \left(4.441(6) + 48.57\right) = 79 - 75.22 \approx 3.8` },
      ],
      answer: "(a) ⟦\\hat{y} = 4.44x + 48.57⟧; (b) about 4.4 marks per extra hour; (c) about **73%**; (d) residual ≈ **+3.8**: this student did about 3.8 marks better than predicted.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "regression-lab",
      title: "Fit the Line Yourself",
      mission: "Use the slope and intercept sliders to fit a line by eye. The orange segments are residuals, and the readout shows the sum of their squares. Get as close as you can to the least-squares minimum, then reveal the true line.",
      challenges: [
        "On the study-hours data, get your sum of squared residuals within 5% of the minimum before revealing the best line.",
        "Reveal the least-squares line. Does it pass through the point (4.75, 69.67)?",
        "Add the unusual point. How much do the slope and r change because of one student?",
        "Switch to the temperature data and fit it. Interpret the slope in cones per degree.",
      ],
      config: { startTab: "fit", dataset: "study" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-residuals-model-checking",
    title: "Residuals & Checking a Model",
    teaser: "A car-value line with r = −0.98 predicts a 15-year-old car is worth −$8400. What went wrong?",
    level: "core",
    tags: ["residuals", "residual plot", "model fit", "outliers", "influential points", "linear vs nonlinear", "interpretation"],
    covers: [3],
    whyLearn: [
      {
        q: "If r is −0.98, isn't the line a great model?",
        a: "Not necessarily. For used-car values, the residuals form a U-shape: the line is too low for new and old cars and too high in between. A curve fits better.",
      },
      {
        q: "What is a residual, in plain words?",
        a: "How far the real value is from the prediction. A residual of +3 means the data point is 3 units above the line.",
      },
      {
        q: "How do analysts catch bad models?",
        a: "They plot the residuals. Random scatter means the model is fine; a curve, fan or cluster means the model is missing something.",
      },
    ],
    coreMath: {
      summary:
        "A **residual** is the vertical distance between an observed value and the model's prediction: ⟦e = y - \\hat{y}⟧. For a least-squares line, the residuals always add to 0. A **residual plot** graphs residuals against ⟦x⟧. If the model is appropriate, the residuals look like random scatter around 0 with no pattern. A **curved pattern** means a non-linear model is needed. A **fan shape** means the spread of ⟦y⟧ changes with ⟦x⟧. An **outlier** has a large residual; an **influential point** (often far out in the x-direction) noticeably changes the slope when removed.",
      formulas: [
        { label: "Residual", latex: tex`e = y - \hat{y}` },
        { label: "Sum of residuals (least squares)", latex: tex`\sum e = 0` },
        { label: "Sum of squared residuals", latex: tex`SSE = \sum (y - \hat{y})^2` },
        { label: "r² from residuals", latex: tex`r^2 = 1 - \frac{SSE}{S_{yy}}` },
      ],
      keyIdeas: [
        "Positive residual → point above the line (model under-predicts).",
        "A high r does NOT prove a linear model is right; check the residual plot.",
        "Investigate outliers before removing them: is it an error or a real case?",
        "Models should be used only within the range of the data.",
      ],
    },
    civilian: {
      title: "What's your family car worth?",
      scenario:
        "Twelve used cars of the same model, aged 0 to 10 years, sold for $38 000 down to $9 000. A straight line fits with r ≈ −0.98: ŷ = −2.86x + 34.5 (in thousands). It seems excellent, but the residuals tell a different story: +3.5 at age 0, about −2 at ages 3 to 4, and +3.1 at age 10, a clear U-shape. Cars lose value fastest when new and then more slowly. The line also predicts a 15-year-old car is worth −$8400, which is impossible. An exponential model fits the pattern and never goes negative.",
      figures: [
        { label: "r (linear)", value: "≈ −0.98" },
        { label: "Residual pattern", value: "U-shaped" },
        { label: "Line at 15 years", value: "−$8 400" },
      ],
      takeaway: "Check the residual plot, not just r, before trusting a linear model.",
    },
    careers: [
      { title: "Data Scientist", sector: "Tech", description: "Inspects residual plots of prediction models to catch patterns the model misses before it goes into production." },
      { title: "Automotive Pricing Analyst", sector: "Automotive", description: "Models depreciation curves for used vehicles, using residuals to spot which trims or regions sell above or below the model." },
      { title: "Hydrologist", sector: "Environment", description: "Checks residuals of river-flow models against rainfall to see whether the model under-predicts floods in spring melt." },
    ],
    mathInAction: {
      problem:
        "For 12 used cars, the least-squares line relating age ⟦x⟧ (years) to value ⟦y⟧ (thousands of dollars) is ⟦\\hat{y} = -2.86x + 34.50⟧, with ⟦r \\approx -0.979⟧. (a) Find the residuals for a new car worth $38 000, a 4-year-old car worth $21 000 and a 10-year-old car worth $9 000. (b) Describe the pattern and what it suggests. (c) Use the line to predict the value of a 15-year-old car and comment.",
      parts: ["Three residuals", "Residual pattern", "Extrapolation"],
      steps: [
        { text: "(a) Age 0: ⟦\\hat{y} = 34.50⟧.", latex: tex`e = 38 - 34.50 = 3.50` },
        { text: "Age 4: ⟦\\hat{y} = -2.86(4) + 34.50 = 23.06⟧.", latex: tex`e = 21 - 23.06 = -2.06` },
        { text: "Age 10: ⟦\\hat{y} = -2.86(10) + 34.50 = 5.90⟧.", latex: tex`e = 9 - 5.90 = 3.10` },
        { text: "(b) Residuals are positive at both ends and negative in the middle: a U-shape. The relationship is curved (value drops quickly at first, then slowly), so an exponential model would fit better despite the high |r|." },
        { text: "(c) Extrapolate to 15 years.", latex: tex`\hat{y} = -2.86(15) + 34.50 = -8.40` },
        { text: "A negative value is impossible. The model is being used outside the range of the data (0 to 10 years) and is the wrong shape anyway." },
      ],
      answer: "(a) Residuals of **+3.50**, **−2.06** and **+3.10** (thousand dollars); (b) a U-shaped residual pattern, so a curved model is needed; (c) **−$8 400**, an impossible extrapolation.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "regression-lab",
      title: "Residual Detective",
      mission: "Start with the car-value data and its residual plot. Fit the best straight line you can, then study the residual plot for a pattern. Compare with the study-hours data, where a line is the right model.",
      challenges: [
        "On the car data, describe the shape of the residual plot. What does it tell you about the model?",
        "Switch to the study-hours data and show the residual plot. How is it different?",
        "Add the unusual point to each dataset. Which one changes the slope the most, and why?",
        "Explain to a classmate why a high |r| doesn't prove that a linear model is appropriate.",
      ],
      config: { startTab: "fit", dataset: "car" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-correlation-causation",
    title: "Correlation vs Causation, Lurking Variables & Extrapolation",
    teaser: "Ice-cream sales and drownings rise together. Should beaches ban ice cream?",
    level: "core",
    tags: ["causation", "correlation", "lurking variable", "confounding", "reverse causation", "coincidence", "extrapolation"],
    covers: [4],
    whyLearn: [
      {
        q: "Does ice cream cause drowning?",
        a: "No. Hot weather drives both: more people buy ice cream and more people swim. Temperature is a lurking variable behind the correlation.",
      },
      {
        q: "Countries with more TVs per person have longer life expectancy. Should we buy TVs?",
        a: "Wealth is the lurking variable: richer countries have both more TVs and better health care. Correlation alone can't say which way, or whether, cause runs.",
      },
      {
        q: "Why can't you use a child's growth line to predict adult height?",
        a: "A line fitted to ages 2 to 10 predicts a 40-year-old would be over 3 m tall. Extrapolating beyond the data assumes the pattern continues forever.",
      },
    ],
    coreMath: {
      summary:
        "Correlation shows that two variables move together, but there are several possible reasons. **Cause and effect**: ⟦x⟧ really changes ⟦y⟧. **Common cause (lurking variable)**: a third variable drives both. **Reverse cause**: ⟦y⟧ actually changes ⟦x⟧. **Accidental (coincidental)** relationships appear by chance, especially when many variables are compared. **Presumed** relationships seem logical but have no causal link. Only a randomized experiment can establish cause directly. **Extrapolation**, predicting beyond the range of the data, is risky because the relationship may change outside that range.",
      formulas: [
        { label: "Partial picture", latex: tex`x \leftarrow z \rightarrow y \quad (z \text{ is a lurking variable})` },
        { label: "Extrapolation check", latex: tex`x_{\min} \le x_{\text{new}} \le x_{\max}` },
        { label: "Spurious correlation chance", latex: tex`\text{pairs to test} = \binom{k}{2}` },
      ],
      keyIdeas: [
        "Ask: is there a third variable that could drive both?",
        "Ask: could the cause run the other way?",
        "Testing many variable pairs guarantees a few strong correlations by coincidence.",
        "Stay inside the data range when predicting.",
      ],
    },
    civilian: {
      title: "Beach town headlines",
      scenario:
        "A beach town's monthly data show r = 0.85 between ice-cream sales and swimming emergencies. A careless headline says ice cream is dangerous. The real driver is temperature: in July both are high; in January both are near zero. When analysts compare only days with similar temperatures, the correlation nearly disappears. The town's useful action is more lifeguards on hot days, not banning ice cream.",
      figures: [
        { label: "Correlation", value: "r = 0.85" },
        { label: "Lurking variable", value: "temperature" },
        { label: "Right action", value: "more lifeguards" },
      ],
      takeaway: "Before claiming cause, hunt for the third variable.",
    },
    careers: [
      { title: "Epidemiologist", sector: "Public Health", description: "Separates real risk factors from lurking variables such as age or income before recommending public-health actions." },
      { title: "Policy Analyst", sector: "Government", description: "Tests whether programs truly caused improvements, using comparison groups so that coincidental trends aren't credited to the policy." },
      { title: "Science Journalist", sector: "Media", description: "Reads studies critically, explaining to readers when a reported link is only a correlation and what else might explain it." },
    ],
    mathInAction: {
      problem:
        "For children aged 2 to 10, height ⟦h⟧ (cm) is modelled well by ⟦h = 6a + 76⟧, where ⟦a⟧ is age in years. (a) Predict the height of a 7-year-old. (b) Predict the height of a 40-year-old and comment. (c) A study finds r = 0.72 between shoe size and reading level for students in Grades 1 to 8. Identify the lurking variable and explain.",
      parts: ["Interpolate", "Extrapolate", "Lurking variable"],
      steps: [
        { text: "(a) Age 7 is inside the data range of 2 to 10.", latex: tex`h = 6(7) + 76 = 118 \text{ cm}` },
        { text: "(b) Age 40 is far outside the range.", latex: tex`h = 6(40) + 76 = 316 \text{ cm}` },
        { text: "Nobody is 3.16 m tall. Growth slows and stops in the late teens, so the linear pattern doesn't continue: this is extrapolation." },
        { text: "(c) Age (grade level) drives both: older students have bigger feet and read at higher levels. Shoe size doesn't cause reading ability." },
      ],
      answer: "(a) **118 cm**; (b) **316 cm**, an unreasonable extrapolation beyond ages 2 to 10; (c) **age** is the lurking variable behind both shoe size and reading level.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Gapminder",
      title: "Gapminder Bubble Chart",
      url: "https://www.gapminder.org/tools/",
      mission: "Open Gapminder's bubble chart, where each bubble is a country. Explore relationships between income, health and other indicators, then hunt for lurking variables that explain why two measures move together.",
      challenges: [
        "With income on the x-axis and life expectancy on the y-axis, describe the direction, form and strength of the relationship.",
        "Press play to animate from 1800 to today. Does the relationship stay the same over time?",
        "Change the y-axis to babies per woman. Name a lurking variable that might affect both income and family size.",
        "Find two indicators that are correlated but where cause probably runs the opposite way from what a headline might claim.",
      ],
      timeEstimate: "15–20 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-nonlinear-regression",
    title: "Non-Linear Regression with Technology",
    teaser: "Your car loses value fastest in year one. An exponential model captures that; a line can't.",
    level: "core",
    tags: ["non-linear regression", "exponential regression", "quadratic regression", "R squared", "depreciation", "technology", "model selection"],
    covers: [5],
    whyLearn: [
      {
        q: "Why do new cars lose so much value right away?",
        a: "Depreciation is roughly exponential: a car loses about the same percentage each year, which is the most dollars when the car is newest.",
      },
      {
        q: "How do you choose between a line, a parabola and an exponential?",
        a: "Look at the scatter plot, compare R², and check the residuals. Then ask whether the model makes sense outside the data, like never going negative.",
      },
      {
        q: "How did public-health teams model the start of outbreaks?",
        a: "Early case counts grow by a roughly constant percentage per day, so they fit exponential regression and estimate the doubling time.",
      },
    ],
    coreMath: {
      summary:
        "When a scatter plot curves, fit a **non-linear model** with technology (Desmos, a graphing calculator, a spreadsheet or Python). Common models: **quadratic** ⟦y = ax^2 + bx + c⟧ for data that rise and fall; **exponential** ⟦y = ab^x⟧ for growth or decay by a constant percentage; **power** ⟦y = ax^b⟧ for scaling relationships. Software reports a **coefficient of determination** ⟦R^2⟧; the closer to 1, the more variation the model explains. Choose a model by the shape of the data, ⟦R^2⟧, a random residual plot and whether the model behaves sensibly in context.",
      formulas: [
        { label: "Exponential model", latex: tex`y = ab^x \quad (b > 1 \text{ growth},\; 0 < b < 1 \text{ decay})` },
        { label: "Quadratic model", latex: tex`y = ax^2 + bx + c` },
        { label: "Percent change per unit", latex: tex`(b - 1) \times 100\%` },
        { label: "Coefficient of determination", latex: tex`R^2 = 1 - \frac{\sum (y - \hat{y})^2}{\sum (y - \bar{y})^2}` },
      ],
      keyIdeas: [
        "A higher R² alone isn't enough; a very wiggly model can fit noise.",
        "Exponential models never cross 0, which suits values and populations.",
        "Interpret b: b = 0.87 means a 13% loss per unit.",
        "Solve for when a target is reached with logarithms, or graph and intersect.",
      ],
    },
    civilian: {
      title: "Planning to sell your car",
      scenario:
        "Using the same 12 used cars, an exponential regression gives ŷ = 37.6(0.867)ˣ thousand dollars, with R² ≈ 0.998, compared with r² ≈ 0.96 for the straight line. So the car loses about 13% of its value each year. At 6 years it's predicted to be worth about $16 000, and it drops below $10 000 at about 9.3 years. Unlike the line, the exponential model never predicts a negative value, so it's safer for a 12- or 15-year-old car too, though still an estimate.",
      figures: [
        { label: "Model", value: "37.6(0.867)ˣ" },
        { label: "Yearly loss", value: "≈ 13%" },
        { label: "Below $10 000", value: "≈ 9.3 years" },
      ],
      takeaway: "Match the model to the shape of the data and to what makes sense in real life.",
    },
    careers: [
      { title: "Pharmacokineticist", sector: "Pharma", description: "Fits exponential decay curves to drug concentrations in the blood to set dosing schedules and estimate a drug's half-life." },
      { title: "Fleet Manager", sector: "Logistics", description: "Uses depreciation curves to decide the best age to replace delivery vehicles, balancing resale value against repair costs." },
      { title: "Biostatistician", sector: "Public Health", description: "Fits growth models to early outbreak data to estimate doubling times and project hospital demand." },
    ],
    mathInAction: {
      problem:
        "Technology fits the exponential model ⟦\\hat{y} = 37.6(0.867)^x⟧ to used-car values ⟦y⟧ (thousands of dollars) against age ⟦x⟧ (years), with ⟦R^2 \\approx 0.998⟧. (a) Interpret 37.6 and 0.867. (b) Predict the value at 6 years. (c) When will the car be worth less than $10 000?",
      parts: ["Interpret the parameters", "Value at 6 years", "When below $10 000"],
      steps: [
        { text: "(a) 37.6 is the predicted value of a new car (⟦x = 0⟧): about $37 600. The base 0.867 means the car keeps 86.7% of its value each year, a loss of about 13.3% per year." },
        { text: "(b) Substitute ⟦x = 6⟧.", latex: tex`\hat{y} = 37.6(0.867)^6 \approx 37.6(0.4247) \approx 16.0` },
        { text: "(c) Solve ⟦37.6(0.867)^x = 10⟧ with logarithms.", latex: tex`(0.867)^x = \frac{10}{37.6} \;\Rightarrow\; x = \frac{\log(10/37.6)}{\log 0.867}` },
        { text: "Evaluate.", latex: tex`x \approx \frac{-0.575}{-0.0620} \approx 9.3 \text{ years}` },
      ],
      answer: "(a) New value ≈ $37 600, losing about 13% per year; (b) about **$16 000** at 6 years; (c) below $10 000 after about **9.3 years**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Model Showdown: Line vs Exponential",
      mission: "The dots are used-car values (thousands of dollars) by age. Desmos fits a straight line (blue) and an exponential curve (red) by regression. Compare R², the shape of each model and what each predicts for older cars.",
      challenges: [
        "Click each regression line in the expression list to read its parameters and R². Which model explains more variation?",
        "Use the slider t to compare both models' predictions at 12 and 15 years. Which one is impossible?",
        "From the exponential model's b value, find the percentage of value lost each year.",
        "Change the 10-year-old car's value from 9 to 15 in the Y list. How do both models respond?",
      ],
      expressions: [
        { id: "X", latex: "X=\\left[0,1,1,2,3,3,4,5,6,7,8,10\\right]" },
        { id: "Y", latex: "Y=\\left[38,33,32,28,25,24,21,19,16,14,12,9\\right]" },
        { id: "pts", latex: "\\left(X,Y\\right)", color: "black" },
        { id: "lin", latex: "Y\\sim mX+c", color: "blue" },
        { id: "exp", latex: "Y\\sim ab^{X}", color: "red" },
        { id: "t", latex: "t=12", slider: { min: 0, max: 16, step: 0.5 } },
        { id: "pl", latex: "\\left(t,mt+c\\right)", color: "blue", label: "line", showLabel: true },
        { id: "pe", latex: "\\left(t,ab^{t}\\right)", color: "red", label: "exponential", showLabel: true },
      ],
      bounds: { left: -0.5, right: 16.5, bottom: -12, top: 42 },
    },
  },
]
