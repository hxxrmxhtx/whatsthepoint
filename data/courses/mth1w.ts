import type { Course } from "../../types/curriculum"
import { mth1wUnit1Topics } from "../topics/mth1w/unit-1-number"
import { mth1wUnit2Topics } from "../topics/mth1w/unit-2-algebra"
import { mth1wUnit3Topics } from "../topics/mth1w/unit-3-data"
import { mth1wUnit4Topics } from "../topics/mth1w/unit-4-geometry-measurement"
import { mth1wUnit5Topics } from "../topics/mth1w/unit-5-financial-literacy"
import { mth1wEnrichedTopics } from "../topics/mth1w/enriched"

/** Unit 5 in teaching order: budget first, then interest, value change, comparisons, everyday percents. */
const UNIT5_ORDER = [
  "mth1w-budgeting-income-saving",
  "mth1w-simple-compound-interest",
  "mth1w-appreciation-depreciation",
  "mth1w-comparing-financial-options",
  "mth1w-tax-discounts-currency",
]
const unit5 = [...mth1wUnit5Topics].sort((a, b) => UNIT5_ORDER.indexOf(a.id) - UNIT5_ORDER.indexOf(b.id))

export const mth1w: Course = {
  id: "mth1w",
  code: "MTH1W",
  name: "Mathematics (De-streamed)",
  grade: "Grade 9",
  tabLabel: "MTH1W (Gr 9)",
  pathway: "Ontario 2021 de-streamed course · 110 hours",
  description: "Number sense, algebra, data, geometry and financial literacy: the toolkit every later course builds on.",
  units: [
    {
      id: "mth1w-u1",
      number: 1,
      title: "Number",
      kind: "core",
      motivation: "Every price, recipe, battery percentage and bank balance is a rational number, so this unit is about not getting fooled by them.",
      expectations: [
        "Rational numbers: integers, fractions, decimals, operations and order of operations",
        "Positive and negative (integer) exponents; exponent laws",
        "Percentages, ratios, rates, proportional reasoning",
        "Scientific notation and estimation; square roots (perfect squares)",
      ],
      topics: mth1wUnit1Topics,
    },
    {
      id: "mth1w-u2",
      number: 2,
      title: "Algebra (incl. Coding & Algorithms)",
      kind: "core",
      motivation: "Algebra is how apps, spreadsheets and businesses write one rule that works for every customer.",
      expectations: [
        "Algebraic expressions, variables, terms, like terms",
        "Adding, subtracting, multiplying polynomials (up to binomial × binomial); distributive property",
        "Solving linear equations (one- and multi-step, with fractions)",
        "Linear inequalities and graphing them on a number line",
        "Linear and non-linear relations; tables, graphs, equations",
        "Slope, rate of change, y-intercept, initial value; y = mx + b",
        "Coding and algorithms: loops, conditionals, variables, flowcharts",
      ],
      topics: mth1wUnit2Topics,
    },
    {
      id: "mth1w-u3",
      number: 3,
      title: "Data",
      kind: "core",
      motivation: "Polls, sports stats and social-media claims are data stories, and this unit teaches you to read them critically.",
      expectations: [
        "Data collection: sampling, bias, surveys, primary/secondary data",
        "Representing data: bar, line, circle, histogram, scatter plots",
        "Measures of central tendency, range, outliers",
        "Lines of best fit and interpreting trends",
        "Probability: theoretical vs experimental, simple events",
        "Mathematical modelling with data",
      ],
      topics: mth1wUnit3Topics,
    },
    {
      id: "mth1w-u4",
      number: 4,
      title: "Geometry and Measurement",
      kind: "core",
      motivation: "From TV screen sizes to paint cans, geometry decides how much space and material you really get.",
      expectations: [
        "Angle relationships: parallel lines, triangles, polygons, exterior angles",
        "Pythagorean theorem and applications",
        "Perimeter, area, circumference of 2D shapes and composite figures",
        "Surface area and volume: prisms, cylinders, pyramids, cones, spheres",
        "Unit conversions (metric/imperial)",
        "Geometric constructions, circle properties",
      ],
      topics: mth1wUnit4Topics,
    },
    {
      id: "mth1w-u5",
      number: 5,
      title: "Financial Literacy",
      kind: "core",
      motivation: "Interest, credit and budgeting decide whether money works for you or against you, starting with your first paycheque.",
      expectations: [
        "Budgeting, income, expenses, saving goals",
        "Simple and compound interest; borrowing and credit, interest rates",
        "Appreciation and depreciation",
        "Comparing financial options and decision-making",
        "Currency exchange, sales tax, discounts and markups",
      ],
      topics: unit5,
    },
    {
      id: "mth1w-enriched",
      number: null,
      title: "Enriched / Extension",
      kind: "enriched",
      motivation: "Contest-style puzzles and coding challenges for students who want to go further.",
      expectations: [
        "Pre-contest topics (Gauss/Pascal): number puzzles, divisibility rules, prime factorization, GCF/LCM",
        "Algebra tiles, linear Diophantine puzzles, patterning and sequences",
        "Introduction to proof by example/counterexample, basic combinatorics (tree diagrams)",
        "Programming in Python/Scratch with data and geometry; spreadsheet modelling",
        "Irrational numbers (π, √2), simple surds, rational vs irrational classification",
      ],
      topics: mth1wEnrichedTopics,
    },
  ],
}
