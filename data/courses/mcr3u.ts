import type { Course } from "../../types/curriculum"
import { mcr3uUnit1Topics } from "../topics/mcr3u/unit-1-functions"
import { mcr3uUnit2Topics } from "../topics/mcr3u/unit-2-equivalent-expressions"
import { mcr3uUnit3Topics } from "../topics/mcr3u/unit-3-quadratic-functions"
import { mcr3uUnit4Topics } from "../topics/mcr3u/unit-4-exponential-functions"
import { mcr3uUnit5Topics } from "../topics/mcr3u/unit-5-trigonometric-functions"
import { mcr3uUnit6Topics } from "../topics/mcr3u/unit-6-discrete-functions"
import { mcr3uEnrichedTopics } from "../topics/mcr3u/enriched"

export const mcr3u: Course = {
  id: "mcr3u",
  code: "MCR3U",
  name: "Functions (University Preparation)",
  grade: "Grade 11",
  tabLabel: "MCR3U (Gr 11)",
  pathway: "Prerequisite: MPM2D · 110 hours",
  description: "Functions as machines that model growth, waves, money and change.",
  units: [
    {
      id: "mcr3u-u1",
      number: 1,
      title: "Introduction to Functions",
      kind: "core",
      motivation: "Functions are input-output machines, the language of every app, sensor and spreadsheet.",
      expectations: [
        "Relations vs functions; vertical line test",
        "Function notation f(x); domain and range (set, interval, inequality notation)",
        "Parent functions: x, x², √x, 1/x, |x|",
        "Transformations y = af(k(x − d)) + c; order of transformations",
        "Inverse functions: graphs, equations, one-to-one tests, restrictions",
        "Piecewise functions; operations on functions previewed",
      ],
      topics: mcr3uUnit1Topics,
    },
    {
      id: "mcr3u-u2",
      number: 2,
      title: "Equivalent Algebraic Expressions",
      kind: "core",
      motivation: "Simplifying is how engineers make formulas faster, safer and easier to check.",
      expectations: [
        "Simplifying polynomial, rational and radical expressions",
        "Rational (fractional) and negative exponents",
        "Factoring: polynomial by grouping, sum/difference of cubes (enriched), factor theorem",
        "Adding, subtracting, multiplying and dividing rational expressions",
        "Solving rational equations; restrictions on variables",
      ],
      topics: mcr3uUnit2Topics,
    },
    {
      id: "mcr3u-u3",
      number: 3,
      title: "Quadratic Functions",
      kind: "core",
      motivation: "Maximum profit, highest jump, best fence: quadratics find the optimal answer.",
      expectations: [
        "Review of vertex/standard/factored forms; completing the square",
        "Maximum and minimum values; optimization",
        "Quadratic equations: factoring, quadratic formula, discriminant",
        "Quadratic inequalities",
        "Modelling real-world quadratics (revenue, projectile, area)",
        "Linear-quadratic systems; quadratic-quadratic intersections",
      ],
      topics: mcr3uUnit3Topics,
    },
    {
      id: "mcr3u-u4",
      number: 4,
      title: "Exponential Functions",
      kind: "core",
      motivation: "Viral videos, half-lives and interest all grow (or shrink) by the same factor each step.",
      expectations: [
        "Laws of exponents; rational exponents",
        "Graphing exponential functions y = a(b)ˣ; growth and decay",
        "Half-life, doubling time, compound interest as exponential models",
        "Solving exponential equations with common bases",
        "Transformations of exponential functions",
        "Intro to logarithms where used (inverse of exponentials)",
      ],
      topics: mcr3uUnit4Topics,
    },
    {
      id: "mcr3u-u5",
      number: 5,
      title: "Trigonometric Functions",
      kind: "core",
      motivation: "Tides, Ferris wheels and sound waves repeat, and sine and cosine describe every cycle.",
      expectations: [
        "Angles in standard position up to 360°; reference angles; special triangles",
        "Exact trig values; CAST rule",
        "Sine law (including ambiguous case) and cosine law for any triangle; 2D and 3D applications",
        "Trigonometric identities: reciprocal, quotient, Pythagorean; proving simple identities",
        "Graphing sine and cosine; amplitude, period, phase shift, vertical shift",
        "Modelling periodic phenomena (tides, Ferris wheels, sound)",
      ],
      topics: mcr3uUnit5Topics,
    },
    {
      id: "mcr3u-u6",
      number: 6,
      title: "Discrete Functions (Sequences, Series & Finance)",
      kind: "core",
      motivation: "Loans, savings plans and stadium seating are sequences, and series add them all up.",
      expectations: [
        "Sequences as functions; recursive vs explicit formulas",
        "Arithmetic sequences and series; geometric sequences and series",
        "Sigma notation, Pascal's triangle and binomial coefficients",
        "Compound interest, present and future value",
        "Ordinary simple annuities; loans and mortgages; amortization tables",
      ],
      topics: mcr3uUnit6Topics,
    },
    {
      id: "mcr3u-enriched",
      number: null,
      title: "Enriched / Extension",
      kind: "enriched",
      motivation: "A head start on calculus, proofs and contest-level functions.",
      expectations: [
        "Radian measure and unit circle early; sinusoidal modelling with regression",
        "Rate of change (average) and intro to instantaneous rate; secants and tangents",
        "Binomial theorem, mathematical induction (intro), recurrence relations, Fibonacci/golden ratio",
        "Sum/difference of cubes, polynomial remainder theorem, rational root theorem",
        "Function composition, inverse proof techniques, absolute value equations/inequalities",
        "Contest math (CEMC Euclid/Galois), logarithms beyond common bases",
        "Technology: Desmos, Python plots, spreadsheet amortization",
      ],
      topics: mcr3uEnrichedTopics,
    },
  ],
}
