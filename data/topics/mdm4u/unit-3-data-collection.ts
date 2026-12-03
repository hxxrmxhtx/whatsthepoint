import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mdm4uUnit3Topics: Topic[] = [
  {
    id: "mdm4u-populations-sampling-methods",
    title: "Populations, Samples & Sampling Methods",
    teaser: "How can a poll of 1000 people predict how 11 million Ontario voters feel?",
    level: "core",
    tags: ["population", "sample", "simple random sample", "stratified", "systematic", "cluster", "convenience", "census"],
    covers: [0],
    whyLearn: [
      {
        q: "How can 1000 people speak for millions?",
        a: "If they're chosen at random, every kind of voter has a fair chance of being included. A random sample of 1000 is accurate to within about 3 percentage points, 19 times out of 20.",
      },
      {
        q: "Why doesn't Statistics Canada survey everyone every month?",
        a: "A census is slow and expensive. Monthly surveys such as the Labour Force Survey use carefully designed random samples instead, and still produce reliable unemployment rates.",
      },
      {
        q: "Why does asking your friends give a bad answer?",
        a: "Your friends are a convenience sample: similar ages, interests and opinions. A bigger sample of friends just repeats the same bias more confidently.",
      },
    ],
    coreMath: {
      summary:
        "The **population** is the whole group you want to learn about; a **sample** is the part you actually measure; a **census** measures everyone. A good sample is **representative**. In a **simple random sample**, every group of ⟦n⟧ individuals is equally likely to be chosen. A **systematic** sample picks every ⟦k^{\\text{th}}⟧ person from a list after a random start. A **stratified** sample splits the population into groups (strata) and samples randomly from each, often in proportion to their size. A **cluster** sample randomly picks whole groups (like homerooms) and surveys everyone in them. **Convenience** and **voluntary-response** samples are easy but usually biased.",
      formulas: [
        { label: "Systematic interval", latex: tex`k = \frac{N}{n}` },
        { label: "Proportional stratified sample", latex: tex`n_i = n \times \frac{N_i}{N}` },
        { label: "Sample proportion", latex: tex`\hat{p} = \frac{\text{number in sample with trait}}{n}` },
      ],
      keyIdeas: [
        "Randomness protects against bias you didn't think of.",
        "A larger biased sample is still biased.",
        "Stratify when subgroups differ a lot and you need each one represented.",
        "The **sampling frame** (the list you pick from) must cover the whole population.",
      ],
    },
    civilian: {
      title: "Surveying a high school about the cafeteria",
      scenario:
        "A school of 1200 students has 330 in Grade 9, 310 in Grade 10, 290 in Grade 11 and 270 in Grade 12. The council wants a sample of 120. A proportional stratified sample takes 10% of each grade: 33, 31, 29 and 27 students, picked at random from each class list. A systematic sample would instead go through the full student list and take every 1200 ÷ 120 = 10th name after a random start between 1 and 10. Standing at the cafeteria door would miss everyone who eats elsewhere, which is exactly who the council most needs to hear from.",
      figures: [
        { label: "Population", value: "1200 students" },
        { label: "Sample", value: "120 (10%)" },
        { label: "Systematic interval", value: "every 10th" },
      ],
      takeaway: "Decide who could be chosen before deciding how many to choose.",
    },
    careers: [
      { title: "Survey Statistician", sector: "Statistics Canada", description: "Designs national samples, stratified by province and region, so that monthly estimates such as the unemployment rate are accurate for every part of Canada." },
      { title: "Polling Analyst", sector: "Media & Politics", description: "Builds and weights samples of voters so that a 1000-person poll reflects the population's mix of ages, regions and genders." },
      { title: "Wildlife Biologist", sector: "Environment", description: "Uses cluster and systematic sampling of plots and transects to estimate animal populations across huge areas of Ontario forest." },
    ],
    mathInAction: {
      problem:
        "A school has 1200 students: 330 in Grade 9, 310 in Grade 10, 290 in Grade 11 and 270 in Grade 12. (a) Find how many students from each grade should be in a proportional stratified sample of 120. (b) Describe how to take a systematic sample of 120 from the alphabetical student list. (c) In the stratified sample, 20 Grade 9s, 16 Grade 10s, 12 Grade 11s and 9 Grade 12s want a later start time. Estimate the percentage of the whole school that does.",
      parts: ["Stratified sample sizes", "Systematic sample", "Estimate the school proportion"],
      steps: [
        { text: "(a) The sample is ⟦\\tfrac{120}{1200} = 10\\%⟧ of the school, so take 10% of each grade.", latex: tex`n_9 = 33,\quad n_{10} = 31,\quad n_{11} = 29,\quad n_{12} = 27` },
        { text: "Check: ⟦33 + 31 + 29 + 27 = 120⟧. ✓" },
        { text: "(b) The interval is ⟦k = 1200 \\div 120 = 10⟧. Choose a random starting number from 1 to 10 (say 7), then take names 7, 17, 27, …, 1197." },
        { text: "(c) Add the yes responses and divide by the sample size.", latex: tex`\hat{p} = \frac{20 + 16 + 12 + 9}{120} = \frac{57}{120} = 0.475` },
      ],
      answer: "(a) 33, 31, 29 and 27 students; (b) every 10th name after a random start from 1 to 10; (c) about **47.5%** of the school wants a later start.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "poll-rigging-lab",
      title: "Poll-Rigging Lab: Sampling Methods",
      mission: "The school is split into four areas with very different opinions. Take samples with each method and compare the results with the true percentage. Find out which methods are biased and which only suffer from random error.",
      challenges: [
        "Take five samples using “Stand outside the arena”. How far off is the average result?",
        "Take five simple random samples of 40. How much do they vary? Is the average close to the truth?",
        "Increase the sample size to 100 for the arena method. Does the bias go away?",
        "Compare simple random and stratified samples. Which one varies less from sample to sample, and why?",
      ],
      config: { startTab: "sample", sampleSize: 40 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-bias-in-data-collection",
    title: "Bias in Surveys: Wording, Response & Non-Response",
    teaser: "Change one sentence in a survey question and support can swing from 18% to 74%.",
    level: "core",
    tags: ["bias", "leading questions", "response bias", "non-response bias", "sampling bias", "measurement bias", "survey design"],
    covers: [1],
    whyLearn: [
      {
        q: "Can a survey question really change people's answers?",
        a: "Yes. A question that opens with “Doctors say teens need more sleep…” pushes people toward yes. Wording bias can move results by dozens of percentage points.",
      },
      {
        q: "Why do anonymous surveys give different answers?",
        a: "When answers can be traced back to you, people give the socially acceptable answer. That's response bias, and anonymity is the main fix.",
      },
      {
        q: "If only 17% of people return a survey, can you trust it?",
        a: "Be careful. The people who reply often care more or feel differently from those who don't. Non-response bias can't be fixed by just collecting more replies.",
      },
    ],
    coreMath: {
      summary:
        "**Bias** is a systematic error that pushes results in one direction, and taking a bigger sample doesn't remove it. **Sampling bias**: the method leaves out part of the population. **Non-response bias**: many chosen people don't answer, and they differ from those who do. **Response bias**: people answer inaccurately, often to look good or because they feel watched. **Measurement bias**: the question or tool itself distorts the answer, through **leading** or **loaded** wording, **double-barrelled** questions (two questions in one) or a badly calibrated instrument. Good design uses neutral wording, random selection, anonymity and follow-up of non-responders.",
      formulas: [
        { label: "Response rate", latex: tex`\text{response rate} = \frac{\text{responses}}{\text{surveys sent}}` },
        { label: "Total error", latex: tex`\text{error} = \text{bias} + \text{random sampling error}` },
        { label: "Random error shrinks with n", latex: tex`\text{margin of error} \propto \frac{1}{\sqrt{n}}` },
      ],
      keyIdeas: [
        "Random error shrinks as ⟦n⟧ grows; bias does not.",
        "Pilot-test questions on a few people before the real survey.",
        "Offer balanced options and avoid emotional words.",
        "Report the response rate along with the results.",
      ],
    },
    civilian: {
      title: "The late-start survey",
      scenario:
        "A student council asked about starting school at 9:30 instead of 8:30 with five different wordings on five random groups of 200 students. A neutral question (“8:30 or 9:30?”) got 52% support. Opening with “Sleep doctors say teens need more rest” pushed it to 74%. Mentioning only the downsides dropped it to 31%, and the loaded version “Should the school force students to stay until 4:30?” got just 18%. Same students, same idea, and the results range over 56 percentage points depending on wording alone.",
      figures: [
        { label: "Neutral wording", value: "52%" },
        { label: "Leading (yes)", value: "74%" },
        { label: "Loaded (no)", value: "18%" },
      ],
      takeaway: "Before trusting a poll, read the exact question that was asked.",
    },
    careers: [
      { title: "Survey Methodologist", sector: "Research", description: "Writes and tests question wording, order and answer choices so that surveys measure real opinions rather than reactions to phrasing." },
      { title: "UX Researcher", sector: "Tech", description: "Designs user interviews and in-app surveys that avoid leading questions, so product decisions rest on honest feedback." },
      { title: "Data Journalist", sector: "Media", description: "Checks a poll's question wording, sample and response rate before reporting it, and explains to readers why two polls disagree." },
    ],
    mathInAction: {
      problem:
        "A city mails 500 surveys asking residents whether they support a new bike lane on their street. 85 are returned and 68 of those support it. (a) Find the response rate and the sample's level of support. (b) Identify the most likely type of bias and its probable direction. (c) A follow-up phone call to a random 40 non-responders finds 14 in support. Estimate support among all 500 households.",
      parts: ["Response rate and support", "Type of bias", "Adjusted estimate"],
      steps: [
        { text: "(a) Divide responses by surveys sent, and supporters by responses.", latex: tex`\frac{85}{500} = 17\%, \qquad \frac{68}{85} = 80\%` },
        { text: "(b) With 83% not responding, this is **non-response bias**. People who strongly want the bike lane are more motivated to return the survey, so 80% likely overestimates support." },
        { text: "(c) Among non-responders, estimated support is ⟦\\tfrac{14}{40} = 35\\%⟧. Apply it to the 415 who didn't respond.", latex: tex`0.35 \times 415 \approx 145` },
        { text: "Combine the two groups.", latex: tex`\frac{68 + 145}{500} = \frac{213}{500} \approx 43\%` },
      ],
      answer: "(a) 17% response rate, 80% support among responders; (b) non-response bias, probably inflating support; (c) adjusted support is about **43%**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "poll-rigging-lab",
      title: "Question-Wording & Response-Bias Lab",
      mission: "Run the same survey with five different wordings, then ask a sensitive question in three different ways. Compare every result with the truth and name the type of bias behind each gap.",
      challenges: [
        "Run every wording at least once. Which two wordings are furthest apart, and by how much?",
        "Explain why the double-barrelled question can't be interpreted even though it gives a number.",
        "In Part 2, compare the anonymous form with the principal's interview. What causes the gap?",
        "Increase the sample size to 500 and rerun a leading question. Does a bigger sample fix the bias?",
      ],
      config: { startTab: "wording" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-experiments-observational-studies",
    title: "Experiments vs Observational Studies",
    teaser: "Kids who eat breakfast get better grades. Does breakfast cause better grades?",
    level: "core",
    tags: ["experiment", "observational study", "random assignment", "control group", "placebo", "blinding", "confounding variables"],
    covers: [1],
    whyLearn: [
      {
        q: "Does eating breakfast make students smarter?",
        a: "An observational study can't say. Families with time for breakfast may also have more sleep, money or support. Only a randomized experiment can test cause and effect.",
      },
      {
        q: "Why do drug trials give some patients a sugar pill?",
        a: "People often feel better just because they're being treated: the placebo effect. Comparing with a placebo group isolates what the drug itself does.",
      },
      {
        q: "Why does it matter who decides which group you're in?",
        a: "If people choose their own group, the groups differ in other ways. Random assignment makes the groups alike on average, even in ways nobody measured.",
      },
    ],
    coreMath: {
      summary:
        "In an **observational study**, researchers measure people without changing anything; it can show association but not cause and effect, because of **confounding (lurking) variables**. In an **experiment**, researchers deliberately apply a **treatment**. A well-designed experiment has a **control group** (no treatment or a **placebo**), **random assignment** of subjects to groups, enough subjects (**replication**), and ideally **blinding**: subjects (single-blind), and also the people measuring results (double-blind), don't know who got which treatment. The difference between group results, if large compared with chance variation, is evidence of cause and effect.",
      formulas: [
        { label: "Treatment effect (estimate)", latex: tex`\bar{x}_{\text{treatment}} - \bar{x}_{\text{control}}` },
        { label: "Relative change", latex: tex`\frac{\bar{x}_{\text{treatment}} - \bar{x}_{\text{control}}}{\bar{x}_{\text{control}}} \times 100\%` },
        { label: "Number of possible random splits", latex: tex`\binom{2n}{n}` },
      ],
      keyIdeas: [
        "Random **selection** helps you generalize; random **assignment** lets you claim cause.",
        "Ethics limit experiments: you can't assign people to smoke.",
        "Confounders are variables linked to both the explanatory and the response variable.",
        "Double-blind design removes bias from both subjects and measurers.",
      ],
    },
    civilian: {
      title: "Does breakfast boost marks?",
      scenario:
        "A survey of 400 students finds that the 260 who usually eat breakfast average 78%, while the 140 who don't average 71%. That's a 7-point gap, but it's observational: breakfast-eaters might also sleep more, have shorter commutes or have parents at home in the morning. To test cause, a school could randomly assign 60 volunteers to receive a free breakfast and 60 to receive it after the study, then compare marks over a term. Random assignment spreads sleep, commute and family factors evenly between the groups.",
      figures: [
        { label: "Breakfast-eaters", value: "78%" },
        { label: "Non-eaters", value: "71%" },
        { label: "Proves cause?", value: "No" },
      ],
      takeaway: "Association from observation is a clue; cause needs a randomized experiment.",
    },
    careers: [
      { title: "Clinical Research Coordinator", sector: "Health Care", description: "Runs randomized, double-blind drug trials at Ontario hospitals, keeping treatment codes hidden until the results are analyzed." },
      { title: "Product Experimentation Analyst", sector: "Tech", description: "Runs A/B tests in which users are randomly shown two versions of an app, so a change in sign-ups can be credited to the design." },
      { title: "Agricultural Scientist", sector: "Agriculture", description: "Randomly assigns fertilizer treatments to field plots so that soil and drainage differences don't confound the yield comparison." },
    ],
    mathInAction: {
      problem:
        "A researcher tests whether a caffeinated drink speeds up reaction time. 40 volunteers are available. (a) Describe a randomized, double-blind design. (b) The caffeine group's mean reaction time is 0.31 s and the placebo group's is 0.34 s. Find the difference and the relative change. (c) Explain why a study that simply compared daily coffee drinkers with non-drinkers would be weaker.",
      parts: ["Design the experiment", "Treatment effect", "Why observational is weaker"],
      steps: [
        { text: "(a) Number the volunteers 1 to 40 and use a random number generator to put 20 in the caffeine group and 20 in a placebo group (a drink that looks and tastes the same). Neither the volunteers nor the person timing reactions knows who got which drink (double-blind). Everyone takes the same reaction test." },
        { text: "(b) Subtract the group means.", latex: tex`0.31 - 0.34 = -0.03 \text{ s}` },
        { text: "Relative change compared with the placebo group.", latex: tex`\frac{-0.03}{0.34} \times 100\% \approx -8.8\%` },
        { text: "(c) Coffee drinkers choose to drink coffee and may differ in age, sleep or habits. Those confounding variables could explain a difference, so the observational study shows association only." },
      ],
      answer: "(a) Random assignment to caffeine vs placebo, double-blind, same test; (b) the caffeine group was **0.03 s faster**, about **8.8%**; (c) self-selected groups allow confounding variables, so no cause-and-effect claim.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Rossman/Chance Applets",
      title: "Randomizing Subjects Applet",
      url: "https://www.rossmanchance.com/applets/index2021.html",
      mission: "Open the Rossman/Chance applet collection and choose “Randomizing Subjects” under Probability. Randomly split a group of subjects into two treatment groups many times, and watch how random assignment balances variables like gender and height between the groups, even though nobody balanced them on purpose.",
      challenges: [
        "Randomize once and compare the two groups' proportion of men. Is it exactly equal?",
        "Randomize 1000 times. What is the typical difference between the groups? Is it centred at 0?",
        "Look at a variable the researchers never measured (such as a hidden gene). Does random assignment balance it too?",
        "Explain in two sentences why this lets an experiment claim cause and effect.",
      ],
      timeEstimate: "15–20 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-data-types-sources",
    title: "Types of Data & Data Sources",
    teaser: "Your phone tracks steps, sleep and mood. Each one needs a different kind of graph.",
    level: "core",
    tags: ["categorical data", "quantitative data", "discrete", "continuous", "primary data", "secondary data", "microdata", "time series"],
    covers: [2],
    whyLearn: [
      {
        q: "Why can't you calculate an average favourite colour?",
        a: "Colour is categorical: the categories have no numeric meaning. You can find the mode or percentages, but not a mean.",
      },
      {
        q: "Why is shoe size discrete but foot length continuous?",
        a: "Shoe sizes jump in half-size steps; foot length can be any value in a range. That changes whether you use a bar graph or a histogram.",
      },
      {
        q: "Should you collect your own data or download it?",
        a: "Primary data (your own survey) answers exactly your question. Secondary data (Statistics Canada, Our World in Data) is bigger and cheaper but was collected for someone else's question.",
      },
    ],
    coreMath: {
      summary:
        "Every variable is one of two types. **Categorical (qualitative)** variables place individuals in groups: **nominal** if the groups have no order (province, music genre) and **ordinal** if they do (satisfaction rating, T-shirt size). **Quantitative (numerical)** variables are measured or counted: **discrete** if they take separate values, usually counts (siblings, goals), and **continuous** if any value in a range is possible (height, time). Data are **primary** if you collect them and **secondary** if someone else did. **Cross-sectional** data describe many individuals at one time; **time-series** data follow one quantity over time.",
      formulas: [
        { label: "Relative frequency", latex: tex`\text{relative frequency} = \frac{f}{n}` },
        { label: "Percent of total", latex: tex`\%\text{ of total} = \frac{f}{n}\times 100\%` },
        { label: "Circle-graph angle", latex: tex`\theta = \frac{f}{n}\times 360^\circ` },
      ],
      keyIdeas: [
        "The type of variable decides the summary statistic and the graph.",
        "Numbers can be categorical: postal codes and jersey numbers aren't quantities.",
        "Check secondary data for its source, date, definitions and sample.",
        "Continuous data are always rounded when recorded, but they're still continuous.",
      ],
    },
    civilian: {
      title: "What your phone's health app records",
      scenario:
        "In one week, a health app logs your daily step count (quantitative, discrete: 6214, 9870, …), hours slept (quantitative, continuous: 7.4, 6.1, …), mood rating from 1 to 5 (categorical, ordinal) and main activity type (categorical, nominal: walk, bike, gym). It can sensibly report a mean of 8150 steps and 6.8 hours of sleep, but for activity type only counts or percentages make sense, such as “walk: 4 of 7 days, 57%”. A mood “average” of 3.4 is common but risky, because the gap between ratings 1 and 2 may not equal the gap between 4 and 5.",
      figures: [
        { label: "Steps", value: "discrete" },
        { label: "Sleep hours", value: "continuous" },
        { label: "Activity type", value: "nominal" },
      ],
      takeaway: "Identify the variable type before choosing a statistic or a graph.",
    },
    careers: [
      { title: "Data Engineer", sector: "Tech", description: "Defines the type of every field in a database (category, integer, decimal, date) so that analysts' calculations and charts work correctly." },
      { title: "Health Informatics Specialist", sector: "Health Care", description: "Combines primary clinic data with secondary provincial health data, checking that definitions and categories match before merging them." },
      { title: "Census Data Analyst", sector: "Statistics Canada", description: "Codes census responses into standard categories and continuous measures so that results compare fairly across regions and years." },
    ],
    mathInAction: {
      problem:
        "A class survey records each student's (i) number of siblings, (ii) height in cm, (iii) preferred streaming service and (iv) rating of the cafeteria from 1 (poor) to 5 (excellent). (a) Classify each variable. (b) Of 32 students, 14 prefer Service A, 10 Service B and 8 Service C. Find the relative frequencies and the circle-graph angles. (c) Name a suitable graph for (i) and (ii).",
      parts: ["Classify the variables", "Relative frequencies and angles", "Choose graphs"],
      steps: [
        { text: "(a) Siblings: quantitative, discrete (a count). Height: quantitative, continuous. Streaming service: categorical, nominal. Cafeteria rating: categorical, ordinal." },
        { text: "(b) Relative frequency = count ÷ 32.", latex: tex`\frac{14}{32} = 0.4375,\quad \frac{10}{32} = 0.3125,\quad \frac{8}{32} = 0.25` },
        { text: "Multiply each relative frequency by 360°.", latex: tex`157.5^\circ,\quad 112.5^\circ,\quad 90^\circ \quad (\text{sum } 360^\circ \checkmark)` },
        { text: "(c) Siblings are discrete with few values, so use a bar graph (or dot plot). Heights are continuous, so group them into intervals and use a histogram." },
      ],
      answer: "(a) discrete, continuous, nominal, ordinal; (b) 43.75%, 31.25%, 25% with angles 157.5°, 112.5°, 90°; (c) bar graph for siblings, histogram for heights.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "CODAP",
      title: "CODAP: Explore a Real Dataset",
      url: "https://codap.concord.org/",
      mission: "Open CODAP, launch it with a sample document (the Mammals dataset works well), and classify every attribute as categorical or quantitative, discrete or continuous. Then drag attributes onto a graph and see how CODAP draws each type differently.",
      challenges: [
        "List every attribute in the dataset and label it nominal, ordinal, discrete or continuous.",
        "Drag a categorical attribute to a graph axis. What kind of display does CODAP make?",
        "Drag a continuous attribute to the axis. Change it to a histogram and adjust the bin width.",
        "Find one attribute that is stored as numbers but is really categorical, and explain why.",
      ],
      timeEstimate: "15–20 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mdm4u-misleading-graphs-statistics",
    title: "Misleading Graphs & Misused Statistics",
    teaser: "A bar that looks 50% taller can represent a difference of only 8%.",
    level: "core",
    tags: ["misleading graphs", "truncated axis", "lie factor", "misuse of statistics", "cherry-picking", "media literacy", "data visualization"],
    covers: [3],
    whyLearn: [
      {
        q: "How can a graph lie without any false numbers?",
        a: "Start the y-axis at 40 instead of 0 and a 52-vs-48 difference looks like 12-vs-8. Every number is true, but the picture exaggerates the gap six-fold.",
      },
      {
        q: "Why does an ad say “4 out of 5 dentists recommend…”?",
        a: "Without the sample size, the question asked and who was surveyed, the claim is unchecked. Maybe 5 dentists were asked, or they could choose several brands.",
      },
      {
        q: "Can an average be technically true but misleading?",
        a: "Yes. A company's “average salary” of $95 000 can be driven by a few executives while most workers earn far less. The median would tell a different story.",
      },
    ],
    coreMath: {
      summary:
        "Graphs and statistics can mislead even when every number is accurate. Common tricks: a **truncated (non-zero) vertical axis** on a bar graph, which exaggerates differences; **unequal intervals** on an axis; **3-D or picture graphs** where area or volume grows faster than the data; **cherry-picking** a time window or subset; choosing the **mean vs median** to suit the story; and **percentages without base numbers** (a 100% increase from 1 case to 2). Edward Tufte's **lie factor** compares the size of the effect shown in the graphic with the size of the effect in the data; a value near 1 is honest.",
      formulas: [
        { label: "Lie factor", latex: tex`\text{lie factor} = \frac{\text{size of effect shown in graphic}}{\text{size of effect in data}}` },
        { label: "Relative change", latex: tex`\text{relative change} = \frac{\text{new} - \text{old}}{\text{old}}` },
        { label: "Percentage points vs percent", latex: tex`20\% \to 25\% \text{ is } +5 \text{ points but } +25\%` },
      ],
      keyIdeas: [
        "Bar graphs must start at 0, because bar length IS the message.",
        "Line graphs may use a narrower range, but it should be clearly labelled.",
        "Ask: compared with what? Out of how many? Over what time period?",
        "Percentage points and percent are not the same thing.",
      ],
    },
    civilian: {
      title: "The phone-plan ad",
      scenario:
        "An ad compares network reliability: “Our network: 52% fewer dropped calls. Theirs: 48%.” Its bar chart's y-axis starts at 40, so the bars are drawn 12 and 8 units tall. Visually, our bar is 50% taller; in the data, 52 is only (52 − 48) ÷ 48 ≈ 8.3% bigger than 48. The lie factor is 50 ÷ 8.3 ≈ 6, so the picture exaggerates the advantage six times. Redrawn from 0, the bars are nearly the same height.",
      figures: [
        { label: "Visual difference", value: "50%" },
        { label: "Actual difference", value: "8.3%" },
        { label: "Lie factor", value: "≈ 6" },
      ],
      takeaway: "Check the axis before believing the bars.",
    },
    careers: [
      { title: "Data Visualization Designer", sector: "Media", description: "Designs charts for news sites that follow honest-scale rules, so readers see the true size of changes in prices, polls or health data." },
      { title: "Advertising Standards Analyst", sector: "Regulation", description: "Reviews comparative ads for misleading charts and statistics, and orders changes when claims exaggerate the data." },
      { title: "Fact-Checker", sector: "Journalism", description: "Traces viral statistics back to the original source to check the sample, the question and the base numbers behind a percentage." },
    ],
    mathInAction: {
      problem:
        "A bar graph shows Company A's customer satisfaction at 48% and Company B's at 52%. The vertical axis starts at 40%. (a) Find the drawn bar heights and how much taller B's bar looks. (b) Find the actual relative difference. (c) Calculate the lie factor and describe how to fix the graph.",
      parts: ["Visual difference", "Actual difference", "Lie factor"],
      steps: [
        { text: "(a) With the axis starting at 40, the visible bars are ⟦48 - 40 = 8⟧ and ⟦52 - 40 = 12⟧ units tall.", latex: tex`\frac{12 - 8}{8} = 0.5 = 50\% \text{ taller}` },
        { text: "(b) Compare the real values.", latex: tex`\frac{52 - 48}{48} \approx 0.083 = 8.3\%` },
        { text: "(c) Divide the visual effect by the data effect.", latex: tex`\text{lie factor} = \frac{0.5}{0.083} = 6` },
        { text: "Fix: start the vertical axis at 0, or use a dot plot with a clearly labelled scale if the small difference must be visible." },
      ],
      answer: "(a) Bars of 8 and 12 units, so B looks **50%** taller; (b) the real difference is **8.3%**; (c) lie factor **6**: start the axis at 0.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "chart-truth-lab",
      title: "Chart Truth Lab: Axis Manipulator",
      mission: "Drag the starting value of the y-axis and watch a tiny difference turn into a dramatic one. Then switch tabs and pick the honest chart type for different kinds of data.",
      challenges: [
        "Move the axis start until the taller bar looks twice as tall as the shorter one. What is the lie factor?",
        "Return the axis to 0. Describe the difference in one honest sentence.",
        "Find a real ad or news graphic with a truncated axis and calculate its lie factor.",
        "In the chart-type tab, explain why a circle graph is a bad choice for data that don't add up to a whole.",
      ],
      config: { startTab: "axis" },
    },
  },
]
