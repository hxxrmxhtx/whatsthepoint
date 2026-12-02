import type { Course } from "../../types/curriculum"
import { mhf4uUnit1Topics } from "../topics/mhf4u/unit-1-characteristics"
import { mhf4uUnit2Topics } from "../topics/mhf4u/unit-2-polynomials"
import { mhf4uUnit3Topics } from "../topics/mhf4u/unit-3-rational"
import { mhf4uUnit4Topics } from "../topics/mhf4u/unit-4-trigonometry"
import { mhf4uUnit5Topics } from "../topics/mhf4u/unit-5-exp-log"
import { mhf4uUnit6Topics } from "../topics/mhf4u/unit-6-combining"
import { mhf4uEnrichedTopics } from "../topics/mhf4u/enriched"

export const mhf4u: Course = {
  id: "mhf4u",
  code: "MHF4U",
  name: "Advanced Functions (University Preparation)",
  grade: "Grade 12",
  tabLabel: "MHF4U (Gr 12)",
  pathway: "Prerequisite: MCR3U · 110 hours · Core prerequisite for MCV4U",
  description: "Polynomials, rational, trig, exponential and logarithmic functions, and how they combine and change.",
  units: [
    {
      id: "mhf4u-u1",
      number: 1,
      title: "Characteristics of Functions",
      kind: "core",
      motivation: "Reading a graph's shape (where it rises, falls and flips) is how analysts spot trends.",
      expectations: [
        "Function notation, domain, range, intervals of increase/decrease, symmetry (even/odd)",
        "Transformations of parent functions and key graph features",
        "Composition and inverses; combining functions",
        "Rates of change: average vs instantaneous (secant and tangent)",
      ],
      topics: mhf4uUnit1Topics,
    },
    {
      id: "mhf4u-u2",
      number: 2,
      title: "Polynomial Functions, Equations & Inequalities",
      kind: "core",
      motivation: "Roller coasters, box designs and population models are polynomials in disguise.",
      expectations: [
        "Cubic, quartic and higher-degree polynomials; end behaviour; zeros and multiplicity",
        "Long division, synthetic division, remainder and factor theorems",
        "Factoring polynomials of degree 3 or higher",
        "Solving polynomial equations algebraically and graphically",
        "Polynomial inequalities (interval/sign charts)",
        "Families of polynomial functions; modelling",
      ],
      topics: mhf4uUnit2Topics,
    },
    {
      id: "mhf4u-u3",
      number: 3,
      title: "Rational Functions",
      kind: "core",
      motivation: "Asymptotes explain limits you can approach but never reach, like 100% efficiency or the speed of light.",
      expectations: [
        "Reciprocal functions and transformations",
        "Vertical, horizontal and oblique asymptotes; holes/discontinuities; intercepts",
        "Graphing rational functions",
        "Solving rational equations and inequalities",
        "Applications (concentration, work, speed problems)",
      ],
      topics: mhf4uUnit3Topics,
    },
    {
      id: "mhf4u-u4",
      number: 4,
      title: "Trigonometric Functions",
      kind: "core",
      motivation: "Radians, identities and waves power everything from radar to audio engineering.",
      expectations: [
        "Radian measure and conversion with degrees; arc length and sector area",
        "Unit circle, special angles, exact values",
        "Graphing sinusoidal functions with transformations",
        "Reciprocal trig functions (csc, sec, cot) and their graphs",
        "Compound angle and double angle formulas",
        "Proving trigonometric identities",
        "Solving trigonometric equations (including quadratic in form)",
        "Rates of change of trig functions; modelling periodic phenomena",
      ],
      topics: mhf4uUnit4Topics,
    },
    {
      id: "mhf4u-u5",
      number: 5,
      title: "Exponential & Logarithmic Functions",
      kind: "core",
      motivation: "Earthquakes, decibels and pH are log scales, built for numbers too big to compare directly.",
      expectations: [
        "Exponent laws and exponential graphs; the number e",
        "Logarithms as inverses; logarithmic graphs and transformations",
        "Laws of logarithms; change of base",
        "Solving exponential and logarithmic equations",
        "Word problems: growth/decay, pH, decibels, Richter scale, finance",
        "Rates of change for exponential/log models",
      ],
      topics: mhf4uUnit5Topics,
    },
    {
      id: "mhf4u-u6",
      number: 6,
      title: "Combining Functions & Rates of Change",
      kind: "core",
      motivation: "Real systems mix several functions at once, and this unit is the doorway to calculus.",
      expectations: [
        "Sums, differences, products, quotients and composition of functions; domain restrictions",
        "Behaviour of combined functions; graphs",
        "Average and instantaneous rates of change in context",
        "Preview of derivative as limit of difference quotient",
      ],
      topics: mhf4uUnit6Topics,
    },
    {
      id: "mhf4u-enriched",
      number: null,
      title: "Enriched / Extension",
      kind: "enriched",
      motivation: "First-year university topics: complex numbers, polar graphs and conics.",
      expectations: [
        "Polar coordinates and polar graphs, parametric equations",
        "Complex numbers, De Moivre's theorem, roots of unity",
        "Inverse trig functions, hyperbolic functions (intro)",
        "Conic sections: parabola, ellipse, hyperbola; partial fractions",
        "Sequences/series, limits at infinity, continuity; mathematical induction",
        "Fundamental theorem of algebra, rational root theorem, Descartes' rule of signs",
        "Matrices and systems (intro); logistic and piecewise models",
      ],
      topics: mhf4uEnrichedTopics,
    },
  ],
}
