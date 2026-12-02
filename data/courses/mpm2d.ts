import type { Course } from "../../types/curriculum"
import { mpm2dUnit1Topics } from "../topics/mpm2d/unit-1-linear-systems"
import { mpm2dUnit2Topics } from "../topics/mpm2d/unit-2-analytic-geometry"
import { mpm2dUnit3Topics } from "../topics/mpm2d/unit-3-quadratic-algebra"
import { mpm2dUnit4Topics } from "../topics/mpm2d/unit-4-quadratic-relations"
import { mpm2dUnit5Topics } from "../topics/mpm2d/unit-5-trigonometry"
import { mpm2dEnrichedTopics } from "../topics/mpm2d/enriched"

/** Unit 5 in teaching order: similarity and congruence first, then right-triangle trig, then oblique triangles. */
const UNIT5_ORDER = [
  "mpm2d-similar-triangles",
  "mpm2d-congruent-triangles-proofs",
  "mpm2d-primary-trig-ratios-elevation",
  "mpm2d-sine-cosine-law",
  "mpm2d-trig-applications-surveying-navigation",
]
const unit5 = [...mpm2dUnit5Topics].sort((a, b) => UNIT5_ORDER.indexOf(a.id) - UNIT5_ORDER.indexOf(b.id))

export const mpm2d: Course = {
  id: "mpm2d",
  code: "MPM2D",
  name: "Principles of Mathematics (Academic)",
  grade: "Grade 10",
  tabLabel: "MPM2D (Gr 10)",
  pathway: "University/College preparation · 110 hours",
  description: "Linear systems, analytic geometry, quadratics and trigonometry: the core of every senior math course.",
  units: [
    {
      id: "mpm2d-u1",
      number: 1,
      title: "Linear Systems",
      kind: "core",
      motivation: "Whenever two options compete, like plans, prices or speeds, a linear system finds the exact moment one beats the other.",
      expectations: [
        "Review of linear relations, slope, equations of lines (slope-intercept, standard, point-slope)",
        "Solving systems of two linear equations: graphing, substitution, elimination",
        "Special cases: parallel (no solution) and coincident (infinite solutions)",
        "Word problems: mixtures, motion, cost/revenue, break-even",
      ],
      topics: mpm2dUnit1Topics,
    },
    {
      id: "mpm2d-u2",
      number: 2,
      title: "Analytic Geometry",
      kind: "core",
      motivation: "GPS, game engines and city planners all turn shapes into coordinates and prove things with algebra.",
      expectations: [
        "Distance between two points; length of a line segment",
        "Midpoint of a line segment",
        "Slopes of parallel and perpendicular lines",
        "Geometric properties of triangles and quadrilaterals verified on a grid",
        "Equations of circles (centre at origin and (h, k)) and their properties",
        "Medians, altitudes, perpendicular bisectors",
      ],
      topics: mpm2dUnit2Topics,
    },
    {
      id: "mpm2d-u3",
      number: 3,
      title: "Quadratic Algebra",
      kind: "core",
      motivation: "Expanding and factoring are the gears behind area, profit and projectile formulas.",
      expectations: [
        "Expanding: binomial × binomial, trinomials, special products",
        "Factoring: common factor, trinomials (a = 1 and a ≠ 1), difference of squares, perfect square trinomials, grouping",
        "Simplifying algebraic expressions, intro to rational expressions",
        "Solving quadratic equations by factoring",
      ],
      topics: mpm2dUnit3Topics,
    },
    {
      id: "mpm2d-u4",
      number: 4,
      title: "Quadratic Relations",
      kind: "core",
      motivation: "Every thrown ball, fountain arc and best-price decision traces a parabola.",
      expectations: [
        "Graphing parabolas: vertex, axis of symmetry, zeros, y-intercept",
        "Standard form y = ax² + bx + c; vertex form y = a(x − h)² + k; factored form y = a(x − r)(x − s)",
        "Transformations of y = x²",
        "Completing the square",
        "The quadratic formula; discriminant and nature of roots",
        "Modelling: projectile motion, area/optimization, revenue problems",
        "Finding intersections of line and parabola",
      ],
      topics: mpm2dUnit4Topics,
    },
    {
      id: "mpm2d-u5",
      number: 5,
      title: "Trigonometry",
      kind: "core",
      motivation: "Measure what you can't reach, like towers, rivers and cliffs, with one angle and one distance.",
      expectations: [
        "Similar triangles and proportional reasoning",
        "Congruent triangles and proofs",
        "Primary trigonometric ratios: sine, cosine, tangent in right triangles",
        "Solving right triangles; angles of elevation and depression",
        "Sine law and cosine law for acute triangles",
        "Applications: surveying, navigation, engineering problems",
      ],
      topics: unit5,
    },
    {
      id: "mpm2d-enriched",
      number: null,
      title: "Enriched / Extension",
      kind: "enriched",
      motivation: "Proof-based geometry and contest algebra for students aiming at Euclid and beyond.",
      expectations: [
        "Proof-based geometry (circle theorems, angle chasing), coordinate proofs",
        "Exact values, rationalizing denominators, simplifying radicals",
        "Quadratic inequalities, systems of linear-quadratic and quadratic-quadratic",
        "Complex numbers (preview of i), Vieta's formulas (sum/product of roots)",
        "Euclid-style contest problems (CEMC Fryer/Galois), inequality basics (AM-GM)",
        "Introduction to sequences, binomial expansions up to power 3–4, simple function notation",
      ],
      topics: mpm2dEnrichedTopics,
    },
  ],
}
