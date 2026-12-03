import type { Course } from "../../types/curriculum"
import { mdm4uUnit1Topics } from "../topics/mdm4u/unit-1-counting"
import { mdm4uUnit2Topics } from "../topics/mdm4u/unit-2-probability"
import { mdm4uUnit3Topics } from "../topics/mdm4u/unit-3-data-collection"
import { mdm4uUnit4Topics } from "../topics/mdm4u/unit-4-one-variable"
import { mdm4uUnit5Topics } from "../topics/mdm4u/unit-5-two-variable"
import { mdm4uUnit6Topics } from "../topics/mdm4u/unit-6-distributions"
import { mdm4uUnit7Topics } from "../topics/mdm4u/unit-7-culminating"
import { mdm4uEnrichedTopics } from "../topics/mdm4u/enriched"

export const mdm4u: Course = {
  id: "mdm4u",
  code: "MDM4U",
  name: "Mathematics of Data Management (University Preparation)",
  grade: "Grade 12",
  tabLabel: "MDM4U (Gr 12)",
  pathway: "Prerequisite: MCR3U or MCF3M · 110 hours",
  description: "Counting, probability and statistics: the math of uncertainty, decisions and evidence.",
  units: [
    {
      id: "mdm4u-u1",
      number: 1,
      title: "Counting & Combinatorics",
      kind: "core",
      motivation: "How many passwords, lineups or lottery tickets? Counting reveals how big “possible” really is.",
      expectations: [
        "Fundamental counting principle (addition and multiplication)",
        "Factorials; permutations (with and without repetition, restrictions)",
        "Combinations; Pascal's triangle and the binomial theorem",
        "Counting problems with constraints (committees, arrangements, paths on grids)",
        "Inclusion-exclusion and the pigeonhole principle (enriched)",
      ],
      topics: mdm4uUnit1Topics,
    },
    {
      id: "mdm4u-u2",
      number: 2,
      title: "Probability",
      kind: "core",
      motivation: "Medical tests, games and forecasts: probability is how you make good decisions when you're not sure.",
      expectations: [
        "Theoretical and experimental probability; simulations",
        "Sample spaces, tree diagrams, Venn diagrams",
        "Mutually exclusive and independent events",
        "Conditional probability; Bayes' theorem (intro)",
        "Expected value; fair games and decision-making",
        "Odds, law of large numbers",
      ],
      topics: mdm4uUnit2Topics,
    },
    {
      id: "mdm4u-u3",
      number: 3,
      title: "Data Collection & Organization",
      kind: "core",
      motivation: "Bad samples make bad headlines. Learn to spot them, and to design better ones.",
      expectations: [
        "Populations vs samples; sampling methods (random, stratified, cluster, systematic, convenience)",
        "Bias in sampling and questions; survey and experiment design",
        "Data types: categorical, discrete, continuous; primary vs secondary sources",
        "Spotting misuse of data and statistics in media",
      ],
      topics: mdm4uUnit3Topics,
    },
    {
      id: "mdm4u-u4",
      number: 4,
      title: "One-Variable Statistics",
      kind: "core",
      motivation: "Averages hide stories, and spread and shape tell the rest.",
      expectations: [
        "Mean, median, mode; weighted mean",
        "Range, IQR, variance, standard deviation (sample and population)",
        "Frequency tables, histograms, box plots; percentiles and quartiles",
        "z-scores; outlier detection",
        "Shape of distributions, skewness",
      ],
      topics: mdm4uUnit4Topics,
    },
    {
      id: "mdm4u-u5",
      number: 5,
      title: "Two-Variable Statistics",
      kind: "core",
      motivation: "Does X really cause Y? Correlation, regression and the traps in between.",
      expectations: [
        "Scatter plots; direction, form, strength",
        "Correlation coefficient r; coefficient of determination r²",
        "Lines of best fit; least squares and linear regression",
        "Residuals and interpreting a model",
        "Cause-and-effect vs correlation; lurking variables; extrapolation",
        "Non-linear regression (technology)",
      ],
      topics: mdm4uUnit5Topics,
    },
    {
      id: "mdm4u-u6",
      number: 6,
      title: "Probability Distributions",
      kind: "core",
      motivation: "From overbooked flights to test scores, distributions predict the shape of uncertainty.",
      expectations: [
        "Discrete random variables and probability distributions",
        "Binomial distribution; hypergeometric distribution; geometric distribution",
        "Expected value and variance of distributions",
        "Continuous distributions, especially the normal distribution; 68-95-99.7 rule",
        "Normal approximation to the binomial",
        "Confidence intervals and margin of error (intro)",
      ],
      topics: mdm4uUnit6Topics,
    },
    {
      id: "mdm4u-u7",
      number: 7,
      title: "Culminating Investigation & Data Tools",
      kind: "core",
      motivation: "Ask your own question, collect real data and defend your conclusion.",
      expectations: [
        "Independent research question, data collection, analysis",
        "Using spreadsheets, Fathom/TinkerPlots, Desmos, Python, or R",
        "Communicating findings with graphs and written conclusions",
      ],
      topics: mdm4uUnit7Topics,
    },
    {
      id: "mdm4u-enriched",
      number: null,
      title: "Enriched / AP Statistics",
      kind: "enriched",
      motivation: "AP Statistics and first-year university: inference, simulation and networks.",
      expectations: [
        "Inference: confidence intervals, hypothesis testing (z, t), p-values, Type I/II errors",
        "Chi-square tests (goodness of fit, independence, homogeneity), ANOVA (intro)",
        "Linear regression inference, residual plots, transformations to linearity",
        "Sampling distributions and Central Limit Theorem; experimental design",
        "Bayesian reasoning, Markov chains, Monte Carlo simulation",
        "Discrete math/graph theory: Euler/Hamilton paths, networks, matrices, voting theory",
        "Poisson distribution, exponential distribution, joint distributions",
      ],
      topics: mdm4uEnrichedTopics,
    },
  ],
}
