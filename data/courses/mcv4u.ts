import type { Course } from "../../types/curriculum"
import { mcv4uUnit1Topics } from "../topics/mcv4u/unit-1-limits"
import { mcv4uUnit2Topics } from "../topics/mcv4u/unit-2-derivative-rules"
import { mcv4uUnit3Topics } from "../topics/mcv4u/unit-3-applications"
import { mcv4uUnit4Topics } from "../topics/mcv4u/unit-4-vectors"
import { mcv4uUnit5Topics } from "../topics/mcv4u/unit-5-lines-planes"
import { mcv4uEnrichedTopics } from "../topics/mcv4u/enriched"

export const mcv4u: Course = {
  id: "mcv4u",
  code: "MCV4U",
  name: "Calculus and Vectors (University Preparation)",
  grade: "Grade 12",
  tabLabel: "MCV4U (Gr 12)",
  pathway: "Prerequisite: MHF4U (may be concurrent) · 110 hours",
  description: "Instantaneous change, optimization, and the vectors that describe forces and motion in 3D.",
  units: [
    {
      id: "mcv4u-u1",
      number: 1,
      title: "Rate of Change, Limits & First Principles",
      kind: "core",
      motivation: "How fast is it changing right now? Limits answer the question speed cameras and stock tickers ask.",
      expectations: [
        "Average vs instantaneous rate of change; secant and tangent lines",
        "Limits: intuitive and algebraic; one-sided limits; limits at infinity",
        "Continuity and discontinuity",
        "Derivative from first principles (limit definition)",
        "Differentiability; where a derivative fails to exist",
      ],
      topics: mcv4uUnit1Topics,
    },
    {
      id: "mcv4u-u2",
      number: 2,
      title: "Derivatives & Differentiation Rules",
      kind: "core",
      motivation: "Shortcut rules let engineers find rates of change for any formula in seconds.",
      expectations: [
        "Power rule, sum/difference, constant multiple",
        "Product rule, quotient rule, chain rule",
        "Derivatives of polynomial, rational, radical, exponential and sinusoidal functions",
        "Derivatives of logarithmic functions (ln x), implicit differentiation (enriched)",
        "Higher-order derivatives",
      ],
      topics: mcv4uUnit2Topics,
    },
    {
      id: "mcv4u-u3",
      number: 3,
      title: "Applications of Derivatives",
      kind: "core",
      motivation: "Minimize cost, maximize volume, predict motion: calculus at work.",
      expectations: [
        "Increasing/decreasing intervals; critical points; local and absolute extrema",
        "Concavity and points of inflection; second derivative test",
        "Curve sketching: complete analysis of polynomial, rational, exponential and trig functions",
        "Optimization problems (maximize area, volume, revenue; minimize cost, distance)",
        "Related rates (basic)",
        "Motion: displacement, velocity, acceleration",
      ],
      topics: mcv4uUnit3Topics,
    },
    {
      id: "mcv4u-u4",
      number: 4,
      title: "Geometry & Algebra of Vectors",
      kind: "core",
      motivation: "Wind, currents and forces all have direction. Vectors keep track of it.",
      expectations: [
        "Vectors in 2D and 3D: geometric and Cartesian representations; magnitude and direction",
        "Addition, subtraction, scalar multiplication, linear combinations",
        "Unit vectors, direction cosines; applications to force and velocity (resultant, equilibrium)",
        "Dot product: angle between vectors, projections, work",
        "Cross product: area of parallelogram, torque, perpendicular vector",
        "Properties of dot and cross products",
      ],
      topics: mcv4uUnit4Topics,
    },
    {
      id: "mcv4u-u5",
      number: 5,
      title: "Lines & Planes in 3D Space",
      kind: "core",
      motivation: "Flight paths, 3D graphics and robotics all live in three dimensions.",
      expectations: [
        "Vector, parametric and symmetric equations of a line in 2D/3D",
        "Vector, parametric, scalar (Cartesian) equations of a plane",
        "Intersections of line-line, line-plane, plane-plane (including parallel and skew cases)",
        "Distances: point to line, point to plane, line to line, parallel planes",
        "Systems of linear equations in 3 variables: geometric interpretation, elimination",
      ],
      topics: mcv4uUnit5Topics,
    },
    {
      id: "mcv4u-enriched",
      number: null,
      title: "Enriched / AP Calculus",
      kind: "enriched",
      motivation: "AP Calculus AB/BC: integration, differential equations and series.",
      expectations: [
        "Integration: Riemann sums, definite and indefinite integrals, Fundamental Theorem of Calculus",
        "Techniques of integration: substitution, by parts, partial fractions, trig substitution",
        "Applications: area between curves, volume of revolution, arc length, average value",
        "Differential equations: separable, slope fields, exponential/logistic growth",
        "L'Hôpital's rule, Mean Value Theorem, Rolle's theorem, IVT, linearization",
        "BC extras: parametric/polar/vector calculus, infinite series, Taylor/Maclaurin series",
        "Multivariable preview: partial derivatives, gradient, matrices and determinants",
        "Linear algebra preview: vector spaces, linear independence, rotation matrices",
      ],
      topics: mcv4uEnrichedTopics,
    },
  ],
}
