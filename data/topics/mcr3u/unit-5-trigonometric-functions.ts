import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcr3uUnit5Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-standard-position-special-triangles",
    title: "Angles in Standard Position & Special Triangles",
    teaser: "Where exactly is the tip of a wind-turbine blade when it's pointing at 150°?",
    level: "core",
    tags: ["standard position", "terminal arm", "reference angle", "special triangles", "unit circle", "trig ratios beyond 90°"],
    covers: [0],
    whyLearn: [
      {
        q: "How does a wind farm track every blade tip?",
        a: "Each blade is a terminal arm rotating from the positive x-axis. A 40 m blade at 150° has its tip at ⟦(40\\cos 150^\\circ,\\ 40\\sin 150^\\circ) = (-34.64,\\ 20)⟧ m from the hub. Trig ratios work for any angle, not just acute ones.",
      },
      {
        q: "How do radar screens show where planes are?",
        a: "A radar sweeps 360°. Each blip has a distance r and an angle θ in standard position; its map position is ⟦(r\\cos\\theta,\\ r\\sin\\theta)⟧.",
      },
      {
        q: "Why memorize the 30-60-90 and 45-45-90 triangles?",
        a: "They give exact values like ⟦\\sin 30^\\circ = \\tfrac{1}{2}⟧ and ⟦\\cos 45^\\circ = \\tfrac{\\sqrt{2}}{2}⟧ without a calculator, and with reference angles they give exact values all the way around the circle.",
      },
    ],
    coreMath: {
      summary:
        "An angle is in **standard position** when its vertex is at the origin and its initial arm is on the positive x-axis; it opens counterclockwise to the **terminal arm**. For a point (x, y) on the terminal arm at distance ⟦r = \\sqrt{x^2 + y^2}⟧: ⟦\\sin\\theta = \\frac{y}{r}⟧, ⟦\\cos\\theta = \\frac{x}{r}⟧, ⟦\\tan\\theta = \\frac{y}{x}⟧. The **reference angle** is the acute angle between the terminal arm and the x-axis. The **special triangles** (45-45-90 with sides 1, 1, √2 and 30-60-90 with sides 1, √3, 2) give exact values.",
      formulas: [
        { label: "Ratios for any angle", latex: tex`\sin\theta = \frac{y}{r},\quad \cos\theta = \frac{x}{r},\quad \tan\theta = \frac{y}{x},\quad r = \sqrt{x^2 + y^2}` },
        { label: "Reference angles", latex: tex`\text{Q2: } 180^\circ - \theta \quad \text{Q3: } \theta - 180^\circ \quad \text{Q4: } 360^\circ - \theta` },
        { label: "Special triangles", latex: tex`\sin 30^\circ = \tfrac{1}{2},\ \cos 30^\circ = \tfrac{\sqrt{3}}{2},\ \sin 45^\circ = \cos 45^\circ = \tfrac{\sqrt{2}}{2},\ \tan 60^\circ = \sqrt{3}` },
      ],
      keyIdeas: [
        "r is always positive; the signs of x and y give the signs of the ratios.",
        "On the unit circle (r = 1), the point is simply ⟦(\\cos\\theta, \\sin\\theta)⟧.",
        "Draw the reference triangle to the x-axis, never the y-axis.",
        "Angles of 0°, 90°, 180° and 270° lie on an axis: some ratios are 0 or undefined.",
      ],
    },
    civilian: {
      title: "Tracking a wind-turbine blade",
      scenario:
        "A wind turbine's hub is 80 m above the ground and each blade is 40 m long. When one blade is at 150° in standard position, its tip is ⟦40\\cos 150^\\circ = -34.64⟧ m horizontally and ⟦40\\sin 150^\\circ = 20⟧ m vertically from the hub. The reference angle is 30°, so ⟦\\sin 150^\\circ = \\sin 30^\\circ = \\tfrac{1}{2}⟧ exactly. The tip is 100 m above the ground. Maintenance crews use exactly this to schedule inspections when a blade is pointing straight down (270°).",
      figures: [
        { label: "Angle", value: "150° (ref. 30°)" },
        { label: "Tip offset", value: "(−34.64, 20) m" },
        { label: "Tip height", value: "100 m" },
      ],
      takeaway: "Standard position turns any rotation into coordinates you can calculate exactly.",
    },
    careers: [
      { title: "Wind Turbine Technician", sector: "Energy", description: "Uses blade angles and lengths to calculate tip positions and heights for maintenance and safety checks." },
      { title: "Robotics Engineer", sector: "Robotics", description: "Converts joint angles into (x, y) positions of a robot arm's gripper using cos θ and sin θ." },
      { title: "Radar Operator", sector: "Aviation & Defence", description: "Reads targets as distances and bearings, then converts them to map coordinates with trig ratios." },
    ],
    mathInAction: {
      problem:
        "(a) The point P(−5, 12) is on the terminal arm of angle θ in standard position. Find r, the three primary trig ratios, and θ to the nearest tenth of a degree.\n(b) Use a special triangle and a reference angle to find the exact value of ⟦\\sin 225^\\circ⟧ and ⟦\\cos 225^\\circ⟧.",
      parts: ["Ratios from a point", "Exact values at 225°"],
      steps: [
        { text: "(a) Find r.", latex: tex`r = \sqrt{(-5)^2 + 12^2} = \sqrt{169} = 13` },
        { text: "Write the ratios.", latex: tex`\sin\theta = \tfrac{12}{13},\quad \cos\theta = -\tfrac{5}{13},\quad \tan\theta = -\tfrac{12}{5}` },
        { text: "P is in quadrant 2. The reference angle is ⟦\\tan^{-1}(12/5) \\approx 67.4^\\circ⟧.", latex: tex`\theta = 180^\circ - 67.4^\circ = 112.6^\circ` },
        { text: "(b) 225° is in quadrant 3 with reference angle 45°. In Q3, x and y are both negative.", latex: tex`\sin 225^\circ = -\tfrac{\sqrt{2}}{2} \qquad \cos 225^\circ = -\tfrac{\sqrt{2}}{2}` },
      ],
      answer: "(a) **r = 13**, **sin θ = 12/13**, **cos θ = −5/13**, **tan θ = −12/5**, **θ ≈ 112.6°**. (b) **sin 225° = cos 225° = −√2/2**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "unit-circle-lab",
      title: "Unit Circle Lab: Radar Dial",
      mission: "Spin the terminal arm around the unit circle. Watch the point (cos θ, sin θ), the reference angle and the CAST quadrant update live.",
      challenges: [
        "Find all four angles from 0° to 360° with a reference angle of 30°. What do their sines have in common?",
        "At which angles is cos θ = 0? Is tan θ defined there?",
        "Compare 150° and 210°. Which ratio stays the same and which changes sign?",
        "Find an angle where sin θ and cos θ are both negative. Which quadrant is it in?",
      ],
      config: { startTab: "dial", radians: false },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-exact-values-cast",
    title: "Exact Trig Values, the CAST Rule & Solving for Angles",
    teaser: "At which two moments on a Ferris wheel are you exactly 10 m above the axle?",
    level: "core",
    tags: ["CAST rule", "exact values", "reference angles", "solving trig equations", "two solutions", "unit circle"],
    covers: [1],
    whyLearn: [
      {
        q: "Why does a trig equation usually have two answers?",
        a: "Two points on a circle have the same height: one on the way up, one on the way down. On a 20 m radius Ferris wheel, you're 10 m above the axle when ⟦\\sin\\theta = \\tfrac{1}{2}⟧: at 30° and again at 150°.",
      },
      {
        q: "What does CAST stand for?",
        a: "It tells you which ratios are positive in each quadrant, starting in Q4 and going counterclockwise: Cosine, All, Sine, Tangent. Combined with a reference angle, it gives every exact value.",
      },
      {
        q: "Why doesn't my calculator give both answers?",
        a: "⟦\\sin^{-1}⟧ only returns one angle, between −90° and 90°. You need the CAST rule to find the second angle in 0° to 360°.",
      },
    ],
    coreMath: {
      summary:
        "The **CAST rule** gives the signs of the ratios by quadrant: all positive in Q1; only sine in Q2; only tangent in Q3; only cosine in Q4. To find an **exact value**, find the reference angle, use a special triangle for the size, and CAST for the sign. To **solve** ⟦\\sin\\theta = k⟧ (or cos, tan) for 0° ≤ θ < 360°: find the reference angle from ⟦|k|⟧, decide which two quadrants match the sign of k, and write both angles.",
      formulas: [
        { label: "CAST", latex: tex`\text{Q1: all} > 0 \quad \text{Q2: } \sin > 0 \quad \text{Q3: } \tan > 0 \quad \text{Q4: } \cos > 0` },
        { label: "Two solutions", latex: tex`\sin\theta = \tfrac{1}{2} \Rightarrow \theta = 30^\circ,\ 150^\circ` },
        { label: "Angle from reference angle α", latex: tex`\text{Q1: } \alpha \quad \text{Q2: } 180^\circ - \alpha \quad \text{Q3: } 180^\circ + \alpha \quad \text{Q4: } 360^\circ - \alpha` },
      ],
      keyIdeas: [
        "Always find the reference angle from the positive value: ⟦\\sin^{-1}(0.5)⟧, not ⟦\\sin^{-1}(-0.5)⟧.",
        "Negative sine → Q3 and Q4; negative cosine → Q2 and Q3; negative tangent → Q2 and Q4.",
        "Check both answers by substituting them back into the original equation.",
        "Values like ⟦\\sin\\theta = 1⟧ give only one angle (90°) in 0° to 360°.",
      ],
    },
    civilian: {
      title: "Two moments at the same height",
      scenario:
        "On a Ferris wheel with a 20 m radius, you start level with the axle (0°) and rotate counterclockwise. Your height above the axle is ⟦20\\sin\\theta⟧. When are you 10 m above it? ⟦\\sin\\theta = \\tfrac{1}{2}⟧, so the reference angle is 30°. Sine is positive in Q1 and Q2: θ = 30° (going up) and θ = 150° (coming down). You're 10 m below the axle at 210° and 330°, where sine is negative.",
      figures: [
        { label: "Equation", value: "sin θ = 1/2" },
        { label: "10 m above", value: "30° and 150°" },
        { label: "10 m below", value: "210° and 330°" },
      ],
      takeaway: "Circular motion repeats heights, so trig equations come in pairs. CAST finds both.",
    },
    careers: [
      { title: "Animator", sector: "Film & Games", description: "Finds the exact frames where a rotating object reaches a given height so effects and sounds sync perfectly." },
      { title: "Electrical Engineer", sector: "Energy", description: "Solves trig equations to find when alternating current reaches a given voltage, twice in every cycle." },
      { title: "Navigation Systems Developer", sector: "Aerospace", description: "Resolves angle ambiguities in heading calculations using the signs of sine and cosine." },
    ],
    mathInAction: {
      problem:
        "Solve for 0° ≤ θ < 360°.\n(a) ⟦\\sin\\theta = -\\frac{\\sqrt{3}}{2}⟧ (exact)\n(b) ⟦\\cos\\theta = -0.4⟧ (to the nearest tenth of a degree)\n(c) ⟦\\tan\\theta = 1⟧\n(d) Find the exact value of ⟦\\cos 330^\\circ + \\sin 210^\\circ⟧.",
      parts: ["Negative sine", "Negative cosine", "Tangent", "Exact value"],
      steps: [
        { text: "(a) Reference angle: ⟦\\sin\\alpha = \\tfrac{\\sqrt{3}}{2} \\Rightarrow \\alpha = 60^\\circ⟧. Sine is negative in Q3 and Q4.", latex: tex`\theta = 180^\circ + 60^\circ = 240^\circ \quad \text{or} \quad 360^\circ - 60^\circ = 300^\circ` },
        { text: "(b) Reference angle: ⟦\\cos^{-1}(0.4) \\approx 66.4^\\circ⟧. Cosine is negative in Q2 and Q3.", latex: tex`\theta \approx 113.6^\circ \quad \text{or} \quad 246.4^\circ` },
        { text: "(c) Reference angle 45°. Tangent is positive in Q1 and Q3.", latex: tex`\theta = 45^\circ \quad \text{or} \quad 225^\circ` },
        { text: "(d) 330° is Q4 (reference 30°, cos positive); 210° is Q3 (reference 30°, sin negative).", latex: tex`\tfrac{\sqrt{3}}{2} + \left(-\tfrac{1}{2}\right) = \frac{\sqrt{3} - 1}{2}` },
      ],
      answer: "(a) **240°, 300°**. (b) **≈ 113.6°, 246.4°**. (c) **45°, 225°**. (d) **(√3 − 1)/2**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "unit-circle-lab",
      title: "Unit Circle Lab: Exact-Value Challenge",
      mission: "Find exact values of sin, cos and tan for special angles all around the circle, without a calculator. Use the reference angle for the size and CAST for the sign.",
      challenges: [
        "Score 8 out of 10. Which angles caught you out?",
        "Before answering, say the reference angle and quadrant out loud. Does it improve your score?",
        "Use the Radar dial to find every angle where sin θ = −1/2.",
        "Explain why tan 90° and tan 270° are undefined using the unit circle.",
      ],
      config: { startTab: "quiz" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-sine-law-ambiguous-3d",
    title: "The Ambiguous Case & 3D Trig Problems",
    teaser: "How tall is a tower you can't walk up to, using two points and three angles?",
    level: "core",
    tags: ["ambiguous case", "SSA", "sine law", "cosine law", "3D problems", "obtuse triangles", "surveying"],
    covers: [2],
    whyLearn: [
      {
        q: "Why can the same measurements give two different triangles?",
        a: "With two sides and an angle not between them (SSA), the third side can swing to two positions. A surveyor who forgets this may locate a landmark in the wrong place entirely.",
      },
      {
        q: "How do surveyors find the height of something they can't reach?",
        a: "They combine two triangles: one flat on the ground (sine law to find a distance) and one standing up (tan of the angle of elevation). Splitting a 3D problem into 2D triangles is the key skill.",
      },
      {
        q: "Does the sine law work for obtuse angles?",
        a: "Yes. ⟦\\sin\\theta⟧ is positive for angles up to 180°, and ⟦\\sin\\theta = \\sin(180^\\circ - \\theta)⟧. That's exactly why the ambiguous case has two possible angles.",
      },
    ],
    coreMath: {
      summary:
        "In the **ambiguous case** (SSA: angle A, side a opposite it, and side b), compare a with the height ⟦h = b\\sin A⟧. If ⟦a < h⟧: no triangle. If ⟦a = h⟧: one right triangle. If ⟦h < a < b⟧: **two triangles** (angle B and ⟦180^\\circ - B⟧). If ⟦a \\ge b⟧: one triangle. For **3D problems**, draw the figure, identify the right triangles and the triangles lying in a plane, and solve them one at a time, carrying unrounded values forward.",
      formulas: [
        { label: "Height test", latex: tex`h = b\sin A` },
        { label: "Two triangles (h < a < b)", latex: tex`B_1 = \sin^{-1}\!\left(\frac{b\sin A}{a}\right),\quad B_2 = 180^\circ - B_1` },
        { label: "Sine and cosine laws", latex: tex`\frac{a}{\sin A} = \frac{b}{\sin B} \qquad c^2 = a^2 + b^2 - 2ab\cos C` },
      ],
      keyIdeas: [
        "Check for the ambiguous case whenever you're given SSA.",
        "⟦\\sin^{-1}⟧ only gives the acute angle; the obtuse one is ⟦180^\\circ⟧ minus it.",
        "In 3D, a vertical height is perpendicular to the ground, so its triangle has a right angle.",
        "Label each triangle in the 3D diagram separately before you calculate.",
      ],
    },
    civilian: {
      title: "Measuring a tower across a ravine",
      scenario:
        "Surveyors at A and B, 200 m apart on flat ground, can't reach the base C of a tower across a ravine. They measure ∠CAB = 70° and ∠CBA = 60°, so ∠ACB = 50°. Sine law: ⟦AC = \\frac{200\\sin 60^\\circ}{\\sin 50^\\circ} \\approx 226.1⟧ m. From A, the angle of elevation to the top is 32°, so the height is ⟦226.1 \\tan 32^\\circ \\approx 141.3⟧ m. One flat triangle plus one vertical triangle gives a height nobody had to climb.",
      figures: [
        { label: "Baseline", value: "200 m" },
        { label: "AC (sine law)", value: "≈ 226.1 m" },
        { label: "Tower height", value: "≈ 141.3 m" },
      ],
      takeaway: "Break 3D problems into flat triangles and solve them in sequence.",
    },
    careers: [
      { title: "Land Surveyor", sector: "Geomatics", description: "Measures heights and distances across rivers and ravines with baselines, horizontal angles and angles of elevation." },
      { title: "Search & Rescue Pilot", sector: "Public Safety", description: "Locates hikers in mountain terrain by combining compass bearings, distances and elevation angles in 3D." },
      { title: "Telecom Tower Engineer", sector: "Telecom", description: "Calculates tower heights and cable lengths needed to reach antennas from points on uneven ground." },
    ],
    mathInAction: {
      problem:
        "In △ABC, ∠A = 35°, a = 9 cm and b = 14 cm.\n(a) Show that this is the ambiguous case and that two triangles are possible.\n(b) Find both possible measures of ∠B, ∠C and side c.",
      parts: ["Height test", "Solve both triangles"],
      steps: [
        { text: "(a) Find the height and compare.", latex: tex`h = 14\sin 35^\circ \approx 8.03 \qquad 8.03 < 9 < 14` },
        { text: "Since h < a < b, two triangles are possible." },
        { text: "(b) Sine law for B.", latex: tex`\sin B = \frac{14\sin 35^\circ}{9} \approx 0.892 \Rightarrow B_1 \approx 63.2^\circ,\ B_2 \approx 116.8^\circ` },
        { text: "Third angles.", latex: tex`C_1 = 180^\circ - 35^\circ - 63.2^\circ \approx 81.8^\circ \qquad C_2 \approx 28.2^\circ` },
        { text: "Sine law for c in each triangle.", latex: tex`c_1 = \frac{9\sin 81.8^\circ}{\sin 35^\circ} \approx 15.5 \qquad c_2 = \frac{9\sin 28.2^\circ}{\sin 35^\circ} \approx 7.4` },
      ],
      answer: "(a) h ≈ 8.03 < 9 < 14, so **two triangles**. (b) Triangle 1: **B ≈ 63.2°, C ≈ 81.8°, c ≈ 15.5 cm**. Triangle 2: **B ≈ 116.8°, C ≈ 28.2°, c ≈ 7.4 cm**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "triangle-lab",
      title: "Triangle Lab: SSA Swing Test",
      mission: "Set A = 35°, b = 10 and a = 6.5. Side a is longer than the height b sin A but shorter than b, so it can swing to two positions. Watch both triangles appear.",
      challenges: [
        "With A = 35° and b = 10, find the range of values of a that give two triangles.",
        "Find the exact value of a that gives one right triangle. Check it equals b sin A.",
        "Raise A to 80° with b = 10. Is the two-triangle range of a wider or narrower than at 35°? Explain using b sin A.",
        "Switch to Sine law rescue and solve a triangle where one angle is obtuse.",
      ],
      config: { startTab: "ssa" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-trig-identities",
    title: "Trigonometric Identities",
    teaser: "How do game engines keep every direction vector exactly one unit long?",
    level: "core",
    tags: ["identities", "Pythagorean identity", "quotient identity", "reciprocal ratios", "proof", "LHS = RHS"],
    covers: [3],
    whyLearn: [
      {
        q: "How do video games keep characters moving at the right speed?",
        a: "A direction is stored as ⟦(\\cos\\theta, \\sin\\theta)⟧, and ⟦\\sin^2\\theta + \\cos^2\\theta = 1⟧ guarantees it has length 1. If cos θ = 0.6, sin θ must be ±0.8; at 5 m/s the velocity is (3, 4).",
      },
      {
        q: "Why prove identities when you could just test numbers?",
        a: "Testing 1000 angles can't rule out the 1001st. A proof shows an equation holds for every angle where it's defined. That certainty is why engineers can rely on identities in critical systems.",
      },
      {
        q: "What's the trick to proving an identity?",
        a: "Work on one side only, rewrite everything in terms of sin and cos, look for ⟦\\sin^2 + \\cos^2⟧, and simplify until it matches the other side.",
      },
    ],
    coreMath: {
      summary:
        "A **trigonometric identity** is an equation that's true for every angle where both sides are defined. The core identities are the **quotient identity** ⟦\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}⟧, the **Pythagorean identity** ⟦\\sin^2\\theta + \\cos^2\\theta = 1⟧ (from ⟦x^2 + y^2 = r^2⟧) and the **reciprocal ratios** csc, sec and cot. To **prove** an identity, write LHS and RHS separately, then simplify one side (or both independently) until they match. Never move terms across the equals sign.",
      formulas: [
        { label: "Quotient identity", latex: tex`\tan\theta = \frac{\sin\theta}{\cos\theta}` },
        { label: "Pythagorean identity", latex: tex`\sin^2\theta + \cos^2\theta = 1` },
        { label: "Reciprocal ratios", latex: tex`\csc\theta = \frac{1}{\sin\theta},\quad \sec\theta = \frac{1}{\cos\theta},\quad \cot\theta = \frac{1}{\tan\theta}` },
      ],
      keyIdeas: [
        "Rearranged forms are useful: ⟦1 - \\cos^2\\theta = \\sin^2\\theta⟧.",
        "Start with the more complicated side.",
        "Common moves: common denominators, factoring, expanding, multiplying by a conjugate.",
        "To disprove an identity, one counterexample is enough.",
      ],
    },
    civilian: {
      title: "Normalizing a direction in a game",
      scenario:
        "A game character runs in a direction where ⟦\\cos\\theta = 0.6⟧ (toward the upper right). The engine needs sin θ. From the Pythagorean identity, ⟦\\sin^2\\theta = 1 - 0.36 = 0.64⟧, so ⟦\\sin\\theta = 0.8⟧ (positive, since the direction is upward). At 5 m/s, the velocity is ⟦(5 \\times 0.6,\\ 5 \\times 0.8) = (3, 4)⟧ m/s, and its length is ⟦\\sqrt{9 + 16} = 5⟧ ✓. Without the identity, rounding errors would slowly make characters speed up or slow down.",
      figures: [
        { label: "cos θ", value: "0.6" },
        { label: "sin θ (identity)", value: "0.8" },
        { label: "Velocity", value: "(3, 4) m/s" },
      ],
      takeaway: "Identities let you find one ratio from another, exactly, with no calculator.",
    },
    careers: [
      { title: "Game Engine Programmer", sector: "Entertainment", description: "Uses sin² + cos² = 1 to keep direction vectors normalized so movement and lighting stay accurate." },
      { title: "Signal Processing Engineer", sector: "Telecom", description: "Simplifies trig expressions with identities to design filters and decode radio and Wi-Fi signals." },
      { title: "Physicist", sector: "Science", description: "Uses identities to simplify wave and rotation equations before solving them." },
    ],
    mathInAction: {
      problem:
        "Prove each identity.\n(a) ⟦\\tan\\theta\\cos\\theta = \\sin\\theta⟧\n(b) ⟦(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta⟧\n(c) ⟦\\dfrac{1 - \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\tan\\theta⟧\n(d) Check (b) numerically for θ = 30°.",
      parts: ["Quotient identity", "Expand and use Pythagoras", "Rearranged Pythagorean identity", "Numerical check"],
      steps: [
        { text: "(a) LHS: replace tan with sin/cos.", latex: tex`\frac{\sin\theta}{\cos\theta}\cdot\cos\theta = \sin\theta = \text{RHS}` },
        { text: "(b) LHS: expand, then group ⟦\\sin^2 + \\cos^2⟧.", latex: tex`\sin^2\theta + 2\sin\theta\cos\theta + \cos^2\theta = 1 + 2\sin\theta\cos\theta = \text{RHS}` },
        { text: "(c) LHS: ⟦1 - \\cos^2\\theta = \\sin^2\\theta⟧, then cancel one sin.", latex: tex`\frac{\sin^2\theta}{\sin\theta\cos\theta} = \frac{\sin\theta}{\cos\theta} = \tan\theta = \text{RHS}` },
        { text: "(d) θ = 30°: both sides equal ⟦1 + \\tfrac{\\sqrt{3}}{2}⟧.", latex: tex`\left(\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}\right)^2 \approx 1.866 \qquad 1 + 2\left(\tfrac{1}{2}\right)\left(\tfrac{\sqrt{3}}{2}\right) \approx 1.866 \ \checkmark` },
      ],
      answer: "All three are proved by simplifying the left side to match the right. (d) Both sides ≈ **1.866** at 30°.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Identity or Fake?",
      mission: "The blue curve is the left side and the dashed orange curve is the right side. If they match everywhere, it's an identity. If they ever separate, it's a fake. Edit them to test your own.",
      challenges: [
        "Is (sin x + cos x)² = 1 + 2 sin x cos x an identity? What do the curves show?",
        "Turn on the fake (red): (sin x + cos x)² = 1. Find an angle where it fails.",
        "Edit the left side to tan x cos x and the right side to sin x. Where are they undefined?",
        "Explain why matching graphs is strong evidence but not a proof.",
      ],
      expressions: [
        { id: "L", latex: "y=\\left(\\sin\\left(x\\right)+\\cos\\left(x\\right)\\right)^{2}", color: "blue" },
        { id: "R", latex: "y=1+2\\sin\\left(x\\right)\\cos\\left(x\\right)", color: "orange", lineStyle: "DASHED" },
        { id: "F", latex: "y=1", color: "red", hidden: true },
      ],
      bounds: { left: -7, right: 7, bottom: -1, top: 3 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-graphing-sine-cosine",
    title: "Graphing Sine & Cosine Functions",
    teaser: "Can one equation describe how many hours of daylight Toronto gets on every day of the year?",
    level: "core",
    tags: ["sinusoidal functions", "amplitude", "period", "phase shift", "vertical shift", "transformations", "daylight"],
    covers: [4],
    whyLearn: [
      {
        q: "Why does daylight change so smoothly through the year?",
        a: "It follows a sine curve. Toronto gets about 15.4 hours of daylight in late June and about 9 hours in late December. A sinusoid with amplitude 3.2 h, midline 12.2 h and period 365 days fits the whole year.",
      },
      {
        q: "How do sound and light waves relate to sine?",
        a: "A pure tone is a sine wave: amplitude is loudness and period sets pitch. Changing a, k, d and c in ⟦y = a\\sin(k(x - d)) + c⟧ changes every property of the wave.",
      },
      {
        q: "What's the difference between sine and cosine graphs?",
        a: "They're the same wave shifted by 90°: ⟦\\cos x = \\sin(x + 90^\\circ)⟧. Cosine starts at a maximum, sine starts at the midline. Choose whichever makes your model simplest.",
      },
    ],
    coreMath: {
      summary:
        "Sinusoidal functions have the form ⟦y = a\\sin(k(x - d)) + c⟧ (or cos). **Amplitude** = |a|, half the distance from max to min. **Period** = ⟦\\frac{360^\\circ}{|k|}⟧, the length of one cycle. **Phase shift** = d, the horizontal shift. **Vertical shift** = c, which sets the **midline** y = c. The maximum is c + |a| and the minimum is c − |a|. To graph: draw the midline, mark one period, divide it into quarters, and plot max, midline and min points.",
      formulas: [
        { label: "General form", latex: tex`y = a\sin\big(k(x - d)\big) + c` },
        { label: "Period", latex: tex`\text{period} = \frac{360^\circ}{|k|}` },
        { label: "From max and min", latex: tex`a = \frac{\max - \min}{2} \qquad c = \frac{\max + \min}{2}` },
      ],
      keyIdeas: [
        "Factor k out before reading the phase shift: ⟦\\sin(2x - 60^\\circ) = \\sin(2(x - 30^\\circ))⟧.",
        "The five key points of one sine cycle are midline, max, midline, min, midline.",
        "A negative a reflects the wave: it starts by going down.",
        "Range: ⟦[c - |a|,\\ c + |a|]⟧.",
      ],
    },
    civilian: {
      title: "Toronto's daylight all year",
      scenario:
        "Toronto has about 15.4 hours of daylight at the June solstice and about 9.0 hours at the December solstice. So ⟦a = \\frac{15.4 - 9.0}{2} = 3.2⟧, ⟦c = \\frac{15.4 + 9.0}{2} = 12.2⟧ and the period is 365 days. Daylight crosses the midline (12.2 h, rising) near the March equinox, around day 80: ⟦D(t) = 3.2\\sin\\left(\\frac{360^\\circ}{365}(t - 80)\\right) + 12.2⟧. For June 21 (day 172) it predicts about 15.4 h. ✓",
      figures: [
        { label: "Amplitude", value: "3.2 h" },
        { label: "Midline", value: "12.2 h" },
        { label: "Period", value: "365 days" },
      ],
      takeaway: "Max, min and period are enough to build a sinusoidal model of any repeating pattern.",
    },
    careers: [
      { title: "Solar Energy Analyst", sector: "Energy", description: "Models seasonal daylight and sun angle with sinusoids to predict solar panel output through the year." },
      { title: "Acoustical Engineer", sector: "Engineering", description: "Designs and analyses sound waves using amplitude, frequency and phase." },
      { title: "Climatologist", sector: "Environment", description: "Fits sinusoidal models to temperature records to separate seasonal cycles from long-term trends." },
    ],
    mathInAction: {
      problem:
        "For ⟦y = 3\\sin(2(x - 30^\\circ)) + 1⟧:\n(a) State the amplitude, period, phase shift and equation of the midline.\n(b) Find the maximum and minimum values and the first x-values (x ≥ 0) where they occur.\n(c) State the domain and range.",
      parts: ["Properties", "Max and min", "Domain and range"],
      steps: [
        { text: "(a) a = 3, k = 2, d = 30°, c = 1.", latex: tex`\text{amplitude } 3,\quad \text{period } \frac{360^\circ}{2} = 180^\circ,\quad \text{phase shift } 30^\circ \text{ right},\quad y = 1` },
        { text: "(b) Max = c + a = 4; min = c − a = −2." },
        { text: "Sine reaches its max when the inside angle is 90°.", latex: tex`2(x - 30^\circ) = 90^\circ \Rightarrow x = 75^\circ` },
        { text: "It reaches its min when the inside angle is 270°.", latex: tex`2(x - 30^\circ) = 270^\circ \Rightarrow x = 165^\circ` },
        { text: "(c) Sine is defined for all x.", latex: tex`D = \mathbb{R} \qquad R = [-2,\ 4]` },
      ],
      answer: "(a) Amplitude **3**, period **180°**, phase shift **30° right**, midline **y = 1**. (b) Max **4** at **x = 75°**; min **−2** at **x = 165°**. (c) Domain **ℝ**, range **[−2, 4]**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Wave-Match Studio",
      mission: "The blue wave is y = a sin(k(x − d)) + c, with x in degrees. Match it to the dashed orange target wave by adjusting the four sliders.",
      challenges: [
        "Match the orange target wave exactly. Write its equation.",
        "Set the sliders to the worked solution's wave. Do the max and min appear at 75° and 165°?",
        "Change k from 1 to 3. How many cycles now fit in 360°?",
        "Make a cosine wave using only the sine function and a phase shift.",
      ],
      expressions: [
        { id: "a", latex: "a=1", slider: { min: -5, max: 5, step: 0.5 } },
        { id: "k", latex: "k=1", slider: { min: 0.5, max: 4, step: 0.5 } },
        { id: "d", latex: "d=0", slider: { min: -180, max: 180, step: 15 } },
        { id: "c", latex: "c=0", slider: { min: -4, max: 4, step: 0.5 } },
        { id: "w", latex: "y=a\\sin\\left(\\frac{\\pi}{180}k\\left(x-d\\right)\\right)+c", color: "blue" },
        { id: "target", latex: "y=3\\sin\\left(\\frac{\\pi}{180}\\cdot2\\left(x-30\\right)\\right)+1", color: "orange", lineStyle: "DASHED" },
        { id: "mid", latex: "y=c", color: "purple", lineStyle: "DOTTED" },
      ],
      bounds: { left: -30, right: 750, bottom: -6, top: 6 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcr3u-periodic-modelling",
    title: "Modelling Periodic Phenomena",
    teaser: "When is it safe to walk into the sea caves at the Bay of Fundy?",
    level: "core",
    tags: ["periodic functions", "sinusoidal models", "Ferris wheel", "tides", "Bay of Fundy", "solving with models"],
    covers: [5],
    whyLearn: [
      {
        q: "How do park rangers know when the sea caves are safe?",
        a: "Bay of Fundy tides rise and fall by many metres roughly every 12.4 hours. A sinusoidal model of the depth tells rangers exactly when the water is low enough, and when visitors must leave.",
      },
      {
        q: "How high are you 3 minutes into a Ferris wheel ride?",
        a: "A 50 m wheel boarding at 2 m and turning once every 8 minutes gives ⟦h(t) = -25\\cos(45t^\\circ) + 27⟧. At 3 minutes you're about 44.7 m up.",
      },
      {
        q: "What else repeats like this?",
        a: "Heartbeats, alternating current, seasonal sales, predator and prey populations and pendulums. Any regular cycle can be modelled with sine or cosine.",
      },
    ],
    coreMath: {
      summary:
        "To **model** a periodic situation with ⟦y = a\\cos(k(x - d)) + c⟧ (or sin): find the **max** and **min** to get ⟦a = \\frac{\\max - \\min}{2}⟧ and ⟦c = \\frac{\\max + \\min}{2}⟧; find the **period** to get ⟦k = \\frac{360^\\circ}{\\text{period}}⟧; choose cosine if you know when a maximum occurs (that's d), or negative cosine if you start at a minimum. Then use the model to predict values, or solve for when the quantity reaches a target.",
      formulas: [
        { label: "Model", latex: tex`y = a\cos\big(k(x - d)\big) + c,\quad k = \frac{360^\circ}{\text{period}}` },
        { label: "Ferris wheel (board at bottom)", latex: tex`h(t) = -r\cos\left(\frac{360^\circ}{T}t\right) + (r + \text{boarding height})` },
        { label: "Bay of Fundy tide (example)", latex: tex`d(t) = 7\cos\left(\frac{360^\circ}{12.4}(t - 3)\right) + 8` },
      ],
      keyIdeas: [
        "Starting at the bottom → use −cos; starting at the top → use cos; starting at the midline → use sin.",
        "Check units: if the period is in minutes, t must be in minutes.",
        "Solving gives several times per cycle; list all those in the domain.",
        "Real cycles drift; models are approximations for planning.",
      ],
    },
    civilian: {
      title: "Planning a sea-cave walk",
      scenario:
        "At a Bay of Fundy beach, high tide is 15 m deep at 3:00 a.m. and low tide is 1 m, with a period of 12.4 h. So ⟦a = 7⟧, ⟦c = 8⟧ and ⟦d(t) = 7\\cos\\left(\\frac{360^\\circ}{12.4}(t - 3)\\right) + 8⟧. The caves are safe below 5 m: ⟦\\cos(\\dots) < -\\tfrac{3}{7}⟧, so the angle is between about 115.4° and 244.6°. That's from about 6:58 a.m. to 11:26 a.m., a window of about 4.5 hours.",
      figures: [
        { label: "Model", value: "7cos(…(t − 3)) + 8" },
        { label: "Safe level", value: "below 5 m" },
        { label: "Safe window", value: "≈ 6:58–11:26 a.m." },
      ],
      takeaway: "A sinusoidal model turns a tide table into a safety plan.",
    },
    careers: [
      { title: "Park Ranger / Coastal Guide", sector: "Tourism & Parks", description: "Uses tide predictions to plan safe access to beaches, caves and tidal flats, and to warn visitors." },
      { title: "Marine Engineer", sector: "Energy", description: "Models tidal cycles to design tidal-power turbines that generate electricity as the water rises and falls." },
      { title: "Amusement Ride Engineer", sector: "Entertainment", description: "Models rider height and speed on Ferris wheels and pendulum rides to check comfort and safety." },
    ],
    mathInAction: {
      problem:
        "A Ferris wheel has a diameter of 50 m. Riders board at the bottom, 2 m above the ground, and one full rotation takes 8 minutes.\n(a) Write an equation for a rider's height h (m) after t minutes.\n(b) Find the rider's height after 3 minutes.\n(c) When does the rider first reach a height of 40 m?",
      parts: ["Equation", "Height at 3 minutes", "First time at 40 m"],
      steps: [
        { text: "r = 25, axle height = 25 + 2 = 27, k = 360° ÷ 8 = 45°. Start at the bottom → −cos.", latex: tex`h(t) = -25\cos(45t^\circ) + 27` },
        { text: "(b) Substitute t = 3.", latex: tex`h(3) = -25\cos 135^\circ + 27 \approx 17.68 + 27 = 44.7 \text{ m}` },
        { text: "(c) Set h = 40.", latex: tex`-25\cos(45t^\circ) = 13 \Rightarrow \cos(45t^\circ) = -0.52` },
        { text: "First solution (cosine negative, so Q2).", latex: tex`45t = \cos^{-1}(-0.52) \approx 121.3^\circ \Rightarrow t \approx 2.70 \text{ min}` },
      ],
      answer: "(a) **h(t) = −25cos(45t°) + 27**. (b) About **44.7 m**. (c) After about **2.7 minutes**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "sinusoid-lab",
      title: "Sinusoid Lab: Ferris Wheel & Tides",
      mission: "Ride a Ferris wheel and watch your height trace a sinusoid. Then model the Bay of Fundy tides and find the safe windows for the sea caves.",
      challenges: [
        "Set the wheel to the worked solution (50 m, 2 m boarding, 8 min). Check your height at 3 minutes.",
        "Double the period. What changes on the graph, and what stays the same?",
        "In Tides, set amplitude 7, mean 8, high tide at 3:00 and safe level 5. Do the windows match Everyday Life?",
        "Find a safe level that gives exactly 6 hours of safe time per day.",
      ],
      config: { startTab: "ferris" },
    },
  },
]
