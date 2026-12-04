import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mhf4uUnit4Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-radian-measure",
    title: "Radian Measure, Arc Length & Sector Area",
    teaser: "How fast is the tip of a wind-turbine blade really moving?",
    level: "core",
    tags: ["radians", "arc length", "sector area", "angular velocity", "conversion", "wind turbines"],
    covers: [0],
    migratedFrom: "Radian Measure",
    whyLearn: [
      {
        q: "How fast does a wind-turbine blade tip travel?",
        a: "A 50 m blade turning at 15 rpm sweeps ⟦15 \\times 2\\pi \\approx 94.2⟧ radians a minute. Tip speed = rω ≈ 78.5 m/s, about 283 km/h, faster than a race car.",
      },
      {
        q: "Why switch from degrees to radians?",
        a: "Radians measure angle by arc length, so arc length is simply ⟦r\\theta⟧ and sector area is ⟦\\tfrac{1}{2}r^2\\theta⟧. Calculus formulas for trig functions only work in radians.",
      },
      {
        q: "How much crust is on one slice of pizza?",
        a: "Cut a 30 cm pizza into 8 equal slices: each has central angle ⟦\\frac{\\pi}{4}⟧, so the crust is ⟦15 \\cdot \\frac{\\pi}{4} \\approx 11.8⟧ cm long.",
      },
    ],
    coreMath: {
      summary:
        "One **radian** is the central angle that cuts off an arc equal in length to the radius. A full turn is ⟦2\\pi⟧ rad = 360°, so π rad = 180°. With θ in radians: **arc length** ⟦a = r\\theta⟧, **sector area** ⟦A = \\tfrac{1}{2}r^2\\theta⟧, and **angular velocity** ⟦\\omega = \\frac{\\theta}{t}⟧ gives linear speed ⟦v = r\\omega⟧.",
      formulas: [
        { label: "Conversion", latex: tex`\theta_{\text{rad}} = \theta_{\text{deg}} \cdot \frac{\pi}{180^\circ} \qquad \theta_{\text{deg}} = \theta_{\text{rad}} \cdot \frac{180^\circ}{\pi}` },
        { label: "Arc length and sector area", latex: tex`a = r\theta \qquad A = \tfrac{1}{2}r^2\theta` },
        { label: "Angular and linear speed", latex: tex`\omega = \frac{\theta}{t} \qquad v = r\omega` },
      ],
      keyIdeas: [
        "Leave answers in terms of π when asked for exact values.",
        "1 revolution = 2π rad; to convert rpm to rad/min, multiply by 2π.",
        "Always use radians in arc and sector formulas.",
        "Special angles: π/6 = 30°, π/4 = 45°, π/3 = 60°, π/2 = 90°.",
      ],
    },
    civilian: {
      title: "Slicing a pizza",
      scenario:
        "A 30 cm pizza (radius 15 cm) is cut into 8 equal slices, so each central angle is ⟦\\frac{2\\pi}{8} = \\frac{\\pi}{4}⟧. Crust per slice: ⟦a = 15 \\cdot \\frac{\\pi}{4} \\approx 11.8⟧ cm. Area per slice: ⟦\\tfrac{1}{2}(15)^2\\frac{\\pi}{4} \\approx 88.4⟧ cm². Cut it into 6 slices instead and each gets ⟦\\frac{\\pi}{3}⟧: about 15.7 cm of crust and 117.8 cm² of pizza.",
      figures: [
        { label: "Angle per slice", value: "π/4 rad" },
        { label: "Crust", value: "≈ 11.8 cm" },
        { label: "Area", value: "≈ 88.4 cm²" },
      ],
      takeaway: "In radians, arcs and sectors are just multiplication.",
    },
    careers: [
      { title: "Wind Turbine Engineer", sector: "Energy", description: "Uses angular velocity and blade length to calculate tip speeds, noise and stresses on turbines." },
      { title: "Machinist", sector: "Skilled Trades", description: "Sets lathe and mill speeds from rpm and tool radius so cutting surfaces move at the right linear speed." },
      { title: "Track & Field Coach", sector: "Sports", description: "Uses arc lengths to stagger starting positions on curved lanes so every runner covers the same distance." },
    ],
    mathInAction: {
      problem:
        "(a) Convert 225° to radians (exact) and ⟦\\frac{2\\pi}{3}⟧ to degrees.\n(b) Find the arc length for θ = 2.5 rad on a circle of radius 8 cm.\n(c) Find the area of a sector with radius 6 m and angle ⟦\\frac{\\pi}{3}⟧.\n(d) A 50 m turbine blade turns at 15 rpm. Find the tip speed in km/h.",
      parts: ["Conversions", "Arc length", "Sector area", "Tip speed"],
      steps: [
        { text: "(a)", latex: tex`225^\circ \cdot \frac{\pi}{180^\circ} = \frac{5\pi}{4} \qquad \frac{2\pi}{3} \cdot \frac{180^\circ}{\pi} = 120^\circ` },
        { text: "(b)", latex: tex`a = 8(2.5) = 20 \text{ cm}` },
        { text: "(c)", latex: tex`A = \tfrac{1}{2}(6)^2\left(\tfrac{\pi}{3}\right) = 6\pi \approx 18.85 \text{ m}^2` },
        { text: "(d) ω = 15 × 2π ≈ 94.25 rad/min ≈ 1.571 rad/s.", latex: tex`v = 50(1.571) \approx 78.5 \text{ m/s} \approx 283 \text{ km/h}` },
      ],
      answer: "(a) **5π/4** and **120°**. (b) **20 cm**. (c) **6π ≈ 18.85 m²**. (d) About **283 km/h**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Sector Slicer",
      mission: "Change the radius R and the angle α (in radians). The shaded sector, the orange arc and the live readouts L (arc length) and S (sector area) update together.",
      challenges: [
        "Set R = 15 and α = π/4 (about 0.785). Do the readouts match the pizza slice?",
        "Find the angle α that makes the arc length exactly equal to R. What is that angle called?",
        "Double R. What happens to the arc length? To the area?",
        "Find α for a sector of area 50 when R = 10.",
      ],
      expressions: [
        { id: "R", latex: "R=15", slider: { min: 1, max: 20, step: 0.5 } },
        { id: "t", latex: "\\alpha=0.785", slider: { min: 0.1, max: 6.28, step: 0.005 } },
        { id: "circ", latex: "x^{2}+y^{2}=R^{2}", color: "black", lineStyle: "DOTTED" },
        { id: "U", latex: "U=\\left[0,0.02,...,1\\right]" },
        { id: "sec", latex: "\\operatorname{polygon}\\left(\\operatorname{join}\\left(\\left(0,0\\right),\\left(R\\cos\\left(\\alpha U\\right),R\\sin\\left(\\alpha U\\right)\\right)\\right)\\right)", color: "blue" },
        { id: "arc", latex: "\\left(R\\cos\\left(\\alpha t\\right),R\\sin\\left(\\alpha t\\right)\\right)", color: "orange" },
        { id: "L", latex: "L=R\\alpha" },
        { id: "S", latex: "S=\\frac{1}{2}R^{2}\\alpha" },
      ],
      bounds: { left: -24, right: 24, bottom: -18, top: 18 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-unit-circle-radians",
    title: "The Unit Circle & Exact Values in Radians",
    teaser: "Where is a robot arm's gripper when its joint turns 5π/6 radians?",
    level: "core",
    tags: ["unit circle", "radians", "exact values", "special angles", "CAST", "related acute angle"],
    covers: [1],
    whyLearn: [
      {
        q: "How does a robot know where its gripper is?",
        a: "A 0.8 m arm at angle θ puts the gripper at ⟦(0.8\\cos\\theta,\\ 0.8\\sin\\theta)⟧. At ⟦\\frac{5\\pi}{6}⟧ that's about (−0.693, 0.4) m from the joint, using exact unit-circle values.",
      },
      {
        q: "Why memorize the unit circle in radians?",
        a: "Calculus, physics and programming libraries all use radians. Knowing that ⟦\\sin\\frac{\\pi}{6} = \\frac{1}{2}⟧ without a calculator makes later work much faster.",
      },
      {
        q: "Is there a pattern to all those values?",
        a: "Yes. Every special angle is a multiple of ⟦\\frac{\\pi}{6}⟧ or ⟦\\frac{\\pi}{4}⟧. Find its related acute angle, use the special triangle, then fix the sign with CAST.",
      },
    ],
    coreMath: {
      summary:
        "On the **unit circle** (radius 1), the point at angle θ is ⟦(\\cos\\theta, \\sin\\theta)⟧ and ⟦\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}⟧. For exact values, find the **related acute angle** β (distance to the x-axis), use the special-triangle values for β, then apply the **CAST** rule for the sign. Angles differing by ⟦2\\pi⟧ (co-terminal) have the same values.",
      formulas: [
        { label: "Special values", latex: tex`\sin\tfrac{\pi}{6} = \tfrac{1}{2},\ \sin\tfrac{\pi}{4} = \tfrac{\sqrt{2}}{2},\ \sin\tfrac{\pi}{3} = \tfrac{\sqrt{3}}{2}` },
        { label: "Related acute angle β", latex: tex`\text{Q2: } \pi - \theta \quad \text{Q3: } \theta - \pi \quad \text{Q4: } 2\pi - \theta` },
        { label: "Example", latex: tex`\cos\tfrac{11\pi}{6} = +\cos\tfrac{\pi}{6} = \tfrac{\sqrt{3}}{2} \quad (\text{Q4: cos positive})` },
      ],
      keyIdeas: [
        "Angles with denominator 6 relate to π/6; denominator 4 to π/4; denominator 3 to π/3.",
        "Quadrantal angles (0, π/2, π, 3π/2) lie on the axes.",
        "Negative angles go clockwise: −π/3 is co-terminal with 5π/3.",
        "tan is undefined where cos = 0.",
      ],
    },
    civilian: {
      title: "Positioning a robot arm",
      scenario:
        "A warehouse robot has a 0.8 m arm. Its joint rotates to ⟦\\frac{5\\pi}{6}⟧ (150°) to grab a box. The related acute angle is ⟦\\frac{\\pi}{6}⟧, in quadrant 2 where cos is negative: ⟦\\cos\\frac{5\\pi}{6} = -\\frac{\\sqrt{3}}{2}⟧, ⟦\\sin\\frac{5\\pi}{6} = \\frac{1}{2}⟧. The gripper is at ⟦\\left(-0.4\\sqrt{3},\\ 0.4\\right) \\approx (-0.693, 0.4)⟧ m. Exact values avoid rounding errors that would add up over thousands of moves.",
      figures: [
        { label: "Angle", value: "5π/6 rad" },
        { label: "Related angle", value: "π/6" },
        { label: "Gripper", value: "≈ (−0.693, 0.4) m" },
      ],
      takeaway: "The unit circle turns any rotation into exact coordinates.",
    },
    careers: [
      { title: "Robotics Engineer", sector: "Robotics", description: "Converts joint angles in radians into gripper positions with sine and cosine." },
      { title: "Game Developer", sector: "Entertainment", description: "Rotates characters, cameras and projectiles using unit-circle values in radian-based code." },
      { title: "Satellite Engineer", sector: "Aerospace", description: "Tracks orbital positions with angles in radians and their sine and cosine values." },
    ],
    mathInAction: {
      problem:
        "Find exact values.\n(a) ⟦\\sin\\frac{5\\pi}{4}⟧\n(b) ⟦\\cos\\frac{11\\pi}{6}⟧\n(c) ⟦\\tan\\frac{2\\pi}{3}⟧\n(d) Find all θ in ⟦[0, 2\\pi]⟧ with ⟦\\cos\\theta = -\\frac{1}{2}⟧.",
      parts: ["Quadrant 3", "Quadrant 4", "Quadrant 2", "Solving"],
      steps: [
        { text: "(a) Related angle π/4, Q3: sine negative.", latex: tex`\sin\tfrac{5\pi}{4} = -\tfrac{\sqrt{2}}{2}` },
        { text: "(b) Related angle π/6, Q4: cosine positive.", latex: tex`\cos\tfrac{11\pi}{6} = \tfrac{\sqrt{3}}{2}` },
        { text: "(c) Related angle π/3, Q2: tangent negative.", latex: tex`\tan\tfrac{2\pi}{3} = -\sqrt{3}` },
        { text: "(d) Related angle π/3; cosine negative in Q2 and Q3.", latex: tex`\theta = \pi - \tfrac{\pi}{3} = \tfrac{2\pi}{3},\quad \theta = \pi + \tfrac{\pi}{3} = \tfrac{4\pi}{3}` },
      ],
      answer: "(a) **−√2/2**. (b) **√3/2**. (c) **−√3**. (d) **2π/3, 4π/3**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "unit-circle-lab",
      title: "Unit Circle Lab: Radian Quiz",
      mission: "Answer exact-value questions with angles shown in radians. Use the related acute angle for the size and CAST for the sign.",
      challenges: [
        "Score 8 out of 10 without a calculator.",
        "Switch to the dial. Find every angle with sin θ = −√3/2 and write them in radians.",
        "Which angles have tan θ = 1? Explain using the dial.",
        "Before each answer, say the related acute angle aloud. Does your accuracy improve?",
      ],
      config: { startTab: "quiz", radians: true },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-sinusoidal-functions-radians",
    title: "Sinusoidal Functions in Radians",
    teaser: "Why do Ontario outlets deliver 120 V but peak at about 170 V, 60 times a second?",
    level: "core",
    tags: ["sinusoidal functions", "radians", "amplitude", "period", "phase shift", "AC electricity"],
    covers: [2],
    whyLearn: [
      {
        q: "What does “120 V, 60 Hz” on a wall outlet mean?",
        a: "The voltage is a sine wave, ⟦V(t) \\approx 170\\sin(120\\pi t)⟧. It peaks at about 170 V (120√2), repeats 60 times a second, and the 120 V is an average-power value.",
      },
      {
        q: "How does the period work in radians?",
        a: "For ⟦y = \\sin(kx)⟧ the period is ⟦\\frac{2\\pi}{|k|}⟧. With k = 120π, one cycle takes ⟦\\frac{2\\pi}{120\\pi} = \\frac{1}{60}⟧ s.",
      },
      {
        q: "Where else do radian-based waves appear?",
        a: "Sound synthesis, radio signals, heartbeat monitors and vibration analysis all use ⟦\\sin(kt)⟧ with t in seconds and k in radians per second.",
      },
    ],
    coreMath: {
      summary:
        "In radians, ⟦y = a\\sin(k(x - d)) + c⟧ (or cos) has **amplitude** |a|, **period** ⟦\\frac{2\\pi}{|k|}⟧, **phase shift** d and **midline** y = c. Factor k out first: ⟦\\sin(2x - \\frac{\\pi}{2}) = \\sin(2(x - \\frac{\\pi}{4}))⟧. To graph, mark the start of one cycle at x = d, divide the period into quarters, and plot midline, max, midline, min, midline.",
      formulas: [
        { label: "General form", latex: tex`y = a\sin\big(k(x - d)\big) + c` },
        { label: "Period and frequency", latex: tex`T = \frac{2\pi}{|k|} \qquad f = \frac{1}{T}` },
        { label: "Ontario AC voltage", latex: tex`V(t) \approx 170\sin(120\pi t),\quad T = \tfrac{1}{60} \text{ s}` },
      ],
      keyIdeas: [
        "Quarter-period steps give the five key points of each cycle.",
        "A negative a flips the wave; a negative k reflects it horizontally.",
        "Max = c + |a| and min = c − |a|.",
        "Use radian mode on your calculator.",
      ],
    },
    civilian: {
      title: "The power in your wall outlet",
      scenario:
        "Ontario's household electricity is alternating current at 60 Hz. The voltage swings between about +170 V and −170 V: ⟦V(t) = 170\\sin(120\\pi t)⟧, t in seconds. Amplitude 170 V, period ⟦\\frac{2\\pi}{120\\pi} = \\frac{1}{60}⟧ s ≈ 16.7 ms, midline 0. The familiar “120 V” is the RMS value, ⟦\\frac{170}{\\sqrt{2}} \\approx 120⟧ V, which delivers the same average power as a steady 120 V.",
      figures: [
        { label: "Peak voltage", value: "≈ 170 V" },
        { label: "Period", value: "1/60 s ≈ 16.7 ms" },
        { label: "RMS", value: "≈ 120 V" },
      ],
      takeaway: "Amplitude, period and midline describe any wave, from tides to electricity.",
    },
    careers: [
      { title: "Electrician", sector: "Skilled Trades", description: "Works with AC voltage and current waves, using peak and RMS values to size wires and breakers safely." },
      { title: "Sound Engineer", sector: "Music & Media", description: "Synthesizes and filters audio as sums of sine waves with set amplitudes and frequencies." },
      { title: "Cardiology Technician", sector: "Health Care", description: "Reads periodic heart-signal traces and measures their periods and amplitudes." },
    ],
    mathInAction: {
      problem:
        "For ⟦y = 3\\sin\\left(2\\left(x - \\frac{\\pi}{4}\\right)\\right) + 1⟧:\n(a) State the amplitude, period, phase shift and midline.\n(b) Find the first maximum and minimum for x ≥ 0.\n(c) State the range.",
      parts: ["Properties", "Max and min", "Range"],
      steps: [
        { text: "(a) a = 3, k = 2, d = π/4, c = 1.", latex: tex`\text{amplitude } 3,\quad T = \frac{2\pi}{2} = \pi,\quad \text{shift } \tfrac{\pi}{4} \text{ right},\quad y = 1` },
        { text: "(b) Maximum when the inside equals π/2.", latex: tex`2\left(x - \tfrac{\pi}{4}\right) = \tfrac{\pi}{2} \Rightarrow x = \tfrac{\pi}{2},\ y = 4` },
        { text: "Minimum when the inside equals 3π/2.", latex: tex`2\left(x - \tfrac{\pi}{4}\right) = \tfrac{3\pi}{2} \Rightarrow x = \pi,\ y = -2` },
        { text: "(c)", latex: tex`R = [1 - 3,\ 1 + 3] = [-2,\ 4]` },
      ],
      answer: "(a) Amplitude **3**, period **π**, phase shift **π/4 right**, midline **y = 1**. (b) Max **(π/2, 4)**, min **(π, −2)**. (c) **[−2, 4]**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Radian Wave Matcher",
      mission: "Match the blue wave y = a sin(k(x − d)) + c to the dashed orange target. The x-axis is in radians, with grid lines every π/4.",
      challenges: [
        "Match the target. Does your equation agree with the worked solution?",
        "Set k = 4. How many complete cycles fit between x = 0 and x = 2π? Use that idea to explain why k = 120π gives 60 cycles every second for a wall outlet.",
        "What value of k gives a period of 4π?",
        "Write the target as a cosine function by changing d only.",
      ],
      expressions: [
        { id: "a", latex: "a=1", slider: { min: -5, max: 5, step: 0.5 } },
        { id: "k", latex: "k=1", slider: { min: 0.5, max: 4, step: 0.5 } },
        { id: "d", latex: "d=0", slider: { min: -3.1416, max: 3.1416, step: 0.3927 } },
        { id: "c", latex: "c=0", slider: { min: -4, max: 4, step: 0.5 } },
        { id: "w", latex: "y=a\\sin\\left(k\\left(x-d\\right)\\right)+c", color: "blue" },
        { id: "target", latex: "y=3\\sin\\left(2\\left(x-\\frac{\\pi}{4}\\right)\\right)+1", color: "orange", lineStyle: "DASHED" },
        { id: "mid", latex: "y=c", color: "purple", lineStyle: "DOTTED" },
      ],
      bounds: { left: -1, right: 7, bottom: -5, top: 5 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-reciprocal-trig-functions",
    title: "Reciprocal Trig Functions: csc, sec & cot",
    teaser: "How far along the shore does a lighthouse beam land as it sweeps?",
    level: "core",
    tags: ["cosecant", "secant", "cotangent", "reciprocal trig ratios", "asymptotes", "lighthouse"],
    covers: [3],
    migratedFrom: "Reciprocal Trig Ratios",
    whyLearn: [
      {
        q: "Why does a lighthouse beam race along the shore?",
        a: "With the lighthouse 2 km offshore, the beam's distance to its spot on the shore is ⟦2\\sec\\theta⟧. As θ approaches ⟦\\frac{\\pi}{2}⟧, sec θ shoots to infinity: the spot speeds off along the coast.",
      },
      {
        q: "What are csc, sec and cot?",
        a: "The reciprocals of sin, cos and tan. ⟦\\csc\\theta = \\frac{1}{\\sin\\theta}⟧, ⟦\\sec\\theta = \\frac{1}{\\cos\\theta}⟧, ⟦\\cot\\theta = \\frac{1}{\\tan\\theta}⟧.",
      },
      {
        q: "Why do their graphs have so many asymptotes?",
        a: "Wherever the original function is 0, its reciprocal is undefined. sin x = 0 at every multiple of π, so csc x has an asymptote at each one.",
      },
    ],
    coreMath: {
      summary:
        "The **reciprocal trig functions** are ⟦\\csc x = \\frac{1}{\\sin x}⟧, ⟦\\sec x = \\frac{1}{\\cos x}⟧ and ⟦\\cot x = \\frac{\\cos x}{\\sin x}⟧. Their graphs follow the reciprocal rules: **vertical asymptotes** at the zeros of the original, **invariant points** where the original equals ±1, and U-shaped branches that open away from the axis. csc and sec have period ⟦2\\pi⟧ and range ⟦(-\\infty, -1] \\cup [1, \\infty)⟧; cot has period π and range ℝ.",
      formulas: [
        { label: "Definitions", latex: tex`\csc x = \frac{1}{\sin x},\quad \sec x = \frac{1}{\cos x},\quad \cot x = \frac{1}{\tan x} = \frac{\cos x}{\sin x}` },
        { label: "Asymptotes", latex: tex`\csc, \cot:\ x = k\pi \qquad \sec:\ x = \tfrac{\pi}{2} + k\pi` },
        { label: "Exact values", latex: tex`\csc\tfrac{\pi}{6} = 2,\quad \sec\tfrac{3\pi}{4} = -\sqrt{2},\quad \cot\tfrac{5\pi}{3} = -\tfrac{1}{\sqrt{3}}` },
      ],
      keyIdeas: [
        "Don't confuse csc x with ⟦\\sin^{-1}x⟧ (the inverse function).",
        "Find reciprocal values by finding sin, cos or tan first, then flipping.",
        "csc and sec are never between −1 and 1.",
        "The sign of each reciprocal matches the sign of the original.",
      ],
    },
    civilian: {
      title: "Following a lighthouse beam",
      scenario:
        "A lighthouse stands 2 km offshore from a straight beach. As its beam rotates through angle θ from the perpendicular, the lit spot is ⟦2\\tan\\theta⟧ km along the beach and ⟦2\\sec\\theta⟧ km from the lighthouse. At ⟦\\theta = \\frac{\\pi}{3}⟧, the spot is ⟦2\\sqrt{3} \\approx 3.46⟧ km along the beach and exactly ⟦2 \\cdot 2 = 4⟧ km away. As θ approaches ⟦\\frac{\\pi}{2}⟧, sec θ has a vertical asymptote and the beam never reaches the beach.",
      figures: [
        { label: "Distance to spot", value: "2 sec θ km" },
        { label: "θ = π/3", value: "4 km" },
        { label: "Along the beach", value: "≈ 3.46 km" },
      ],
      takeaway: "Reciprocal trig functions model distances that blow up as an angle approaches 90°.",
    },
    careers: [
      { title: "Coast Guard Officer", sector: "Public Safety", description: "Uses beam and bearing angles with trig ratios to locate vessels relative to lighthouses and shore." },
      { title: "Optical Engineer", sector: "Technology", description: "Uses secant and cosecant relationships to trace light rays through lenses and fibre optics." },
      { title: "Surveyor", sector: "Geomatics", description: "Calculates slope distances from horizontal distances using sec θ." },
    ],
    mathInAction: {
      problem:
        "(a) Find exact values of ⟦\\csc\\frac{\\pi}{6}⟧, ⟦\\sec\\frac{3\\pi}{4}⟧ and ⟦\\cot\\frac{5\\pi}{3}⟧.\n(b) State the equations of the asymptotes of ⟦y = \\sec x⟧ on ⟦[0, 2\\pi]⟧.\n(c) If ⟦\\csc\\theta = -\\frac{5}{3}⟧ and θ is in quadrant 3, find sec θ and cot θ.",
      parts: ["Exact values", "Asymptotes", "From one ratio to others"],
      steps: [
        { text: "(a) Find the original ratio and flip it.", latex: tex`\csc\tfrac{\pi}{6} = \frac{1}{1/2} = 2,\quad \sec\tfrac{3\pi}{4} = \frac{1}{-\sqrt{2}/2} = -\sqrt{2},\quad \cot\tfrac{5\pi}{3} = \frac{1}{-\sqrt{3}} = -\frac{\sqrt{3}}{3}` },
        { text: "(b) cos x = 0 at π/2 and 3π/2.", latex: tex`x = \tfrac{\pi}{2},\ x = \tfrac{3\pi}{2}` },
        { text: "(c) ⟦\\sin\\theta = -\\frac{3}{5}⟧. In Q3, cos is negative: ⟦\\cos\\theta = -\\frac{4}{5}⟧ (3-4-5 triangle).", latex: tex`\sec\theta = -\tfrac{5}{4},\qquad \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{-4/5}{-3/5} = \tfrac{4}{3}` },
      ],
      answer: "(a) **2**, **−√2**, **−√3/3**. (b) **x = π/2, 3π/2**. (c) **sec θ = −5/4**, **cot θ = 4/3**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Reciprocal Trig Explorer",
      mission: "The dashed curve is sin x and the blue curve is csc x. Turn on cos and sec, or tan and cot, and compare where the asymptotes and invariant points appear.",
      challenges: [
        "Find where csc x has asymptotes on [0, 2π]. Where is sin x zero?",
        "Turn on sec x. Where does it touch cos x? What are those points called?",
        "Turn on cot x. What is its period?",
        "Explain why csc x has no values between −1 and 1.",
      ],
      expressions: [
        { id: "s", latex: "y=\\sin x", color: "black", lineStyle: "DASHED" },
        { id: "csc", latex: "y=\\csc x", color: "blue" },
        { id: "c", latex: "y=\\cos x", color: "green", lineStyle: "DASHED", hidden: true },
        { id: "sec", latex: "y=\\sec x", color: "green", hidden: true },
        { id: "t", latex: "y=\\tan x", color: "purple", lineStyle: "DASHED", hidden: true },
        { id: "cot", latex: "y=\\cot x", color: "purple", hidden: true },
        { id: "inv", latex: "y=\\pm1", color: "orange", lineStyle: "DOTTED" },
      ],
      bounds: { left: -1, right: 7, bottom: -4, top: 4 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-compound-double-angle",
    title: "Compound & Double Angle Formulas",
    teaser: "How do noise-cancelling headphones make sound disappear?",
    level: "core",
    tags: ["compound angle formulas", "double angle formulas", "exact values", "noise cancelling", "projectile range", "sin(a + b)"],
    covers: [4],
    migratedFrom: "Compound & Double Angle",
    whyLearn: [
      {
        q: "How do noise-cancelling headphones work?",
        a: "They play a copy of the noise shifted by π. The compound angle formula shows ⟦\\sin(x + \\pi) = -\\sin x⟧, so the two waves add to zero.",
      },
      {
        q: "Why is 45° the best angle to kick a ball the farthest?",
        a: "Ignoring air resistance, range is ⟦R = \\frac{v^2\\sin 2\\theta}{g}⟧ using a double angle formula. sin 2θ is largest when 2θ = 90°, so θ = 45°.",
      },
      {
        q: "Can you find sin 75° exactly without a calculator?",
        a: "Yes: 75° = 45° + 30°, and the compound angle formula gives ⟦\\frac{\\sqrt{6} + \\sqrt{2}}{4}⟧.",
      },
    ],
    coreMath: {
      summary:
        "The **compound angle formulas** expand trig functions of sums and differences: ⟦\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b⟧, ⟦\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b⟧. Setting a = b gives the **double angle formulas** ⟦\\sin 2x = 2\\sin x\\cos x⟧ and ⟦\\cos 2x = \\cos^2 x - \\sin^2 x = 1 - 2\\sin^2 x = 2\\cos^2 x - 1⟧. Use them for exact values of angles like ⟦\\frac{\\pi}{12}⟧, for simplifying, and for proving identities.",
      formulas: [
        { label: "Compound angles", latex: tex`\sin(a \pm b) = \sin a\cos b \pm \cos a\sin b \qquad \cos(a \pm b) = \cos a\cos b \mp \sin a\sin b` },
        { label: "Double angles", latex: tex`\sin 2x = 2\sin x\cos x \qquad \cos 2x = 1 - 2\sin^2 x = 2\cos^2 x - 1` },
        { label: "Tangent", latex: tex`\tan(a \pm b) = \frac{\tan a \pm \tan b}{1 \mp \tan a\tan b}` },
      ],
      keyIdeas: [
        "⟦\\sin(a + b) \\ne \\sin a + \\sin b⟧.",
        "Watch the sign flip in the cosine formula.",
        "Write awkward angles as sums or differences of special angles: π/12 = π/3 − π/4.",
        "Choose the version of cos 2x that matches what you know.",
      ],
    },
    civilian: {
      title: "Kicking for distance",
      scenario:
        "A soccer ball leaves a player's foot at 20 m/s. Ignoring air resistance, it lands ⟦R = \\frac{v^2\\sin 2\\theta}{9.8}⟧ metres away. At 30°: ⟦\\frac{400\\sin 60^\\circ}{9.8} \\approx 35.3⟧ m. At 45°: ⟦\\frac{400(1)}{9.8} \\approx 40.8⟧ m, the maximum. At 60° it's also 35.3 m, because ⟦\\sin 120^\\circ = \\sin 60^\\circ⟧. The formula comes from ⟦2\\sin\\theta\\cos\\theta = \\sin 2\\theta⟧, the double angle identity.",
      figures: [
        { label: "30° or 60°", value: "≈ 35.3 m" },
        { label: "45°", value: "≈ 40.8 m (max)" },
        { label: "Identity", value: "2 sin θ cos θ = sin 2θ" },
      ],
      takeaway: "Double angle formulas reveal hidden symmetries in real models.",
    },
    careers: [
      { title: "Audio Engineer", sector: "Technology", description: "Designs noise cancellation and audio effects by shifting and adding waves using compound angle formulas." },
      { title: "Ballistics Specialist", sector: "Physics & Forensics", description: "Uses double angle formulas in range equations for projectiles." },
      { title: "Electrical Engineer", sector: "Energy", description: "Combines AC signals with different phases, simplifying the sums with compound angle identities." },
    ],
    mathInAction: {
      problem:
        "(a) Find the exact value of ⟦\\sin 75^\\circ⟧.\n(b) Find the exact value of ⟦\\cos\\frac{\\pi}{12}⟧.\n(c) If ⟦\\sin x = \\frac{3}{5}⟧ and x is in quadrant 2, find sin 2x and cos 2x.",
      parts: ["sin 75°", "cos π/12", "Double angles"],
      steps: [
        { text: "(a) 75° = 45° + 30°.", latex: tex`\sin 45^\circ\cos 30^\circ + \cos 45^\circ\sin 30^\circ = \tfrac{\sqrt{2}}{2}\cdot\tfrac{\sqrt{3}}{2} + \tfrac{\sqrt{2}}{2}\cdot\tfrac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4}` },
        { text: "(b) π/12 = π/3 − π/4.", latex: tex`\cos\tfrac{\pi}{3}\cos\tfrac{\pi}{4} + \sin\tfrac{\pi}{3}\sin\tfrac{\pi}{4} = \tfrac{1}{2}\cdot\tfrac{\sqrt{2}}{2} + \tfrac{\sqrt{3}}{2}\cdot\tfrac{\sqrt{2}}{2} = \frac{\sqrt{2} + \sqrt{6}}{4}` },
        { text: "(c) In Q2, cos is negative: ⟦\\cos x = -\\frac{4}{5}⟧.", latex: tex`\sin 2x = 2\left(\tfrac{3}{5}\right)\left(-\tfrac{4}{5}\right) = -\tfrac{24}{25}` },
        { text: "Use ⟦\\cos 2x = 1 - 2\\sin^2 x⟧.", latex: tex`\cos 2x = 1 - 2\left(\tfrac{9}{25}\right) = \tfrac{7}{25}` },
      ],
      answer: "(a) **(√6 + √2)/4**. (b) **(√6 + √2)/4** (the same, since π/12 = 15° and sin 75° = cos 15°). (c) **sin 2x = −24/25**, **cos 2x = 7/25**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "wave-mixer",
      title: "Wave Mixer: Noise Cancelling",
      mission: "Add an anti-noise wave to incoming noise. Change its phase shift and amplitude and use the compound angle expansion to predict how loud the result is.",
      challenges: [
        "Find the phase shift that makes the sound disappear completely. Explain with sin(x + φ).",
        "Set φ = 0°. What is the combined amplitude, and why?",
        "Set φ = 90°. Use the expansion to explain why the amplitude is about 1.41.",
        "Switch to Tuning beats and explain the pulsing with a sum-to-product identity.",
      ],
      config: { startTab: "cancel" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-proving-trig-identities",
    title: "Proving Trigonometric Identities",
    teaser: "Why does a 170 V peak AC supply count as “120 V”?",
    level: "core",
    tags: ["trigonometric identities", "proof", "Pythagorean identity", "double angle", "LS = RS", "RMS"],
    covers: [5],
    whyLearn: [
      {
        q: "Why is 170 V peak AC called 120 V?",
        a: "Power depends on ⟦\\sin^2 t⟧. The identity ⟦\\sin^2 t = \\frac{1 - \\cos 2t}{2}⟧ shows its average is ½, so effective voltage = ⟦\\frac{170}{\\sqrt{2}} \\approx 120⟧ V.",
      },
      {
        q: "Why prove identities instead of checking a few angles?",
        a: "A few matching values don't guarantee a match everywhere. A proof shows it's true for every angle, which engineers rely on when they simplify formulas.",
      },
      {
        q: "What's the general strategy?",
        a: "Work on one side at a time. Rewrite in sin and cos, use double angle and Pythagorean identities, combine fractions, factor, and simplify until both sides match.",
      },
    ],
    coreMath: {
      summary:
        "To **prove an identity**, show the left side (LS) and right side (RS) are equal for all valid x, by transforming each side separately; never move terms across the equals sign. Useful tools: **Pythagorean** ⟦\\sin^2 x + \\cos^2 x = 1⟧; **quotient** ⟦\\tan x = \\frac{\\sin x}{\\cos x}⟧; **reciprocal**; **compound and double angle** formulas; algebra (common denominators, factoring, difference of squares, conjugates). To **disprove**, find one counterexample.",
      formulas: [
        { label: "Power-reducing", latex: tex`\sin^2 x = \frac{1 - \cos 2x}{2} \qquad \cos^2 x = \frac{1 + \cos 2x}{2}` },
        { label: "Difference of squares", latex: tex`\cos^4 x - \sin^4 x = (\cos^2 x - \sin^2 x)(\cos^2 x + \sin^2 x) = \cos 2x` },
        { label: "Example", latex: tex`\frac{1 - \cos 2x}{\sin 2x} = \frac{2\sin^2 x}{2\sin x\cos x} = \tan x` },
      ],
      keyIdeas: [
        "Start with the more complicated side.",
        "Converting everything to sin and cos is usually a safe first move.",
        "Look for ⟦1 - \\cos^2 x⟧, ⟦1 - \\sin^2 x⟧ and double angles in disguise.",
        "Note restrictions where denominators would be zero.",
      ],
    },
    civilian: {
      title: "Where “120 V” comes from",
      scenario:
        "The power delivered by AC voltage ⟦V = 170\\sin(120\\pi t)⟧ through a resistor is proportional to ⟦V^2 = 170^2\\sin^2(120\\pi t)⟧. The identity ⟦\\sin^2\\theta = \\frac{1 - \\cos 2\\theta}{2}⟧ splits this into a constant part, ⟦\\frac{170^2}{2}⟧, and a wave that averages to 0. So the average of ⟦V^2⟧ is ⟦\\frac{170^2}{2}⟧, and the equivalent steady voltage is ⟦\\sqrt{\\frac{170^2}{2}} = \\frac{170}{\\sqrt{2}} \\approx 120⟧ V.",
      figures: [
        { label: "Peak", value: "170 V" },
        { label: "Identity", value: "sin²θ = (1 − cos 2θ)/2" },
        { label: "Effective", value: "≈ 120 V" },
      ],
      takeaway: "Identities rewrite formulas into forms that reveal what's really going on.",
    },
    careers: [
      { title: "Power Systems Engineer", sector: "Energy", description: "Uses power-reducing identities to compute average power and RMS values in electrical grids." },
      { title: "Signal Processing Engineer", sector: "Telecom", description: "Simplifies products and powers of sinusoids with identities to design radio and Wi-Fi systems." },
      { title: "Mathematician", sector: "Research", description: "Proves identities that become trusted tools for scientists and engineers." },
    ],
    mathInAction: {
      problem:
        "Prove each identity.\n(a) ⟦\\dfrac{1 - \\cos 2x}{\\sin 2x} = \\tan x⟧\n(b) ⟦\\dfrac{\\sin x}{1 + \\cos x} + \\dfrac{1 + \\cos x}{\\sin x} = 2\\csc x⟧\n(c) ⟦\\cos^4 x - \\sin^4 x = \\cos 2x⟧",
      parts: ["Double angles", "Common denominator", "Difference of squares"],
      steps: [
        { text: "(a) LS: use ⟦1 - \\cos 2x = 2\\sin^2 x⟧ and ⟦\\sin 2x = 2\\sin x\\cos x⟧.", latex: tex`\frac{2\sin^2 x}{2\sin x\cos x} = \frac{\sin x}{\cos x} = \tan x = \text{RS}` },
        { text: "(b) LS: common denominator ⟦\\sin x(1 + \\cos x)⟧.", latex: tex`\frac{\sin^2 x + (1 + \cos x)^2}{\sin x(1 + \cos x)} = \frac{\sin^2 x + 1 + 2\cos x + \cos^2 x}{\sin x(1 + \cos x)}` },
        { text: "Use ⟦\\sin^2 x + \\cos^2 x = 1⟧ and factor.", latex: tex`\frac{2 + 2\cos x}{\sin x(1 + \cos x)} = \frac{2(1 + \cos x)}{\sin x(1 + \cos x)} = \frac{2}{\sin x} = 2\csc x = \text{RS}` },
        { text: "(c) LS: difference of squares.", latex: tex`(\cos^2 x - \sin^2 x)(\cos^2 x + \sin^2 x) = (\cos 2x)(1) = \text{RS}` },
      ],
      answer: "All three are proved by transforming the left side into the right side.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Identity or Impostor?",
      mission: "The blue curve is the left side and the dashed orange curve is the right side. Matching everywhere suggests an identity; any gap proves it's false. Edit them to test your own conjectures.",
      challenges: [
        "Check (1 − cos 2x)/sin 2x = tan x. Where are both sides undefined?",
        "Turn on the impostor (red), cos 2x = 2 cos x. Find an x-value that proves it false.",
        "Edit the sides to test cos⁴x − sin⁴x = cos 2x.",
        "Explain why matching graphs is evidence, but not a proof.",
      ],
      expressions: [
        { id: "L", latex: "y=\\frac{1-\\cos\\left(2x\\right)}{\\sin\\left(2x\\right)}", color: "blue" },
        { id: "R", latex: "y=\\tan x", color: "orange", lineStyle: "DASHED" },
        { id: "fake", latex: "y=\\cos\\left(2x\\right)-2\\cos x", color: "red", hidden: true },
      ],
      bounds: { left: -1, right: 7, bottom: -4, top: 4 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-solving-trig-equations",
    title: "Solving Trigonometric Equations",
    teaser: "When is the harbour deep enough for a ferry to dock?",
    level: "core",
    tags: ["trigonometric equations", "quadratic form", "factoring", "radians", "general solutions", "tides"],
    covers: [6],
    whyLearn: [
      {
        q: "How does a ferry captain plan around the tide?",
        a: "If the depth is ⟦d(t) = 3\\sin\\frac{\\pi t}{6} + 5⟧ and the ferry needs 6.5 m, solving ⟦\\sin\\frac{\\pi t}{6} \\ge \\frac{1}{2}⟧ gives the safe window: from 1 h to 5 h after midnight, then again from 13 h to 17 h.",
      },
      {
        q: "Why do trig equations have several solutions?",
        a: "Trig functions repeat. In one cycle, two angles share a sine value; over several cycles, there are even more. Always check the interval you're asked for.",
      },
      {
        q: "What if the equation has sin² or a double angle?",
        a: "Treat it like algebra: substitute identities, factor (often as a quadratic), and solve each factor separately.",
      },
    ],
    coreMath: {
      summary:
        "To solve a **trig equation** on an interval: isolate the trig function, find the **related acute angle** from the absolute value, use **CAST** to find all angles in one cycle, and add multiples of the period if the interval is longer. For **quadratic-form** equations, factor (e.g. ⟦2\\cos^2 x - \\cos x - 1 = (2\\cos x + 1)(\\cos x - 1)⟧). Replace double angles with identities so every term uses the same angle, then factor. Never divide by a trig function; factor it out instead.",
      formulas: [
        { label: "Linear", latex: tex`2\sin x - 1 = 0 \Rightarrow \sin x = \tfrac{1}{2} \Rightarrow x = \tfrac{\pi}{6},\ \tfrac{5\pi}{6}` },
        { label: "Quadratic form", latex: tex`(2\cos x + 1)(\cos x - 1) = 0` },
        { label: "Double angle", latex: tex`\sin 2x = \cos x \Rightarrow \cos x(2\sin x - 1) = 0` },
      ],
      keyIdeas: [
        "For sin(kx) = c, solve for kx first over the stretched interval, then divide by k.",
        "Check the interval endpoints: [0, 2π] includes both 0 and 2π.",
        "Values outside [−1, 1] give no solutions for sin and cos.",
        "Graphing both sides confirms how many solutions to expect.",
      ],
    },
    civilian: {
      title: "Docking the ferry",
      scenario:
        "A harbour's depth t hours after midnight is ⟦d(t) = 3\\sin\\left(\\frac{\\pi t}{6}\\right) + 5⟧ metres. A ferry needs at least 6.5 m. Solve ⟦3\\sin\\frac{\\pi t}{6} + 5 = 6.5⟧: ⟦\\sin\\frac{\\pi t}{6} = \\frac{1}{2}⟧, so ⟦\\frac{\\pi t}{6} = \\frac{\\pi}{6}⟧ or ⟦\\frac{5\\pi}{6}⟧, giving t = 1 and t = 5. The period is 12 h, so the ferry can dock from 1:00 to 5:00 and again from 13:00 to 17:00 (1 p.m. to 5 p.m.).",
      figures: [
        { label: "Equation", value: "sin(πt/6) = 1/2" },
        { label: "Morning window", value: "1:00 – 5:00" },
        { label: "Afternoon window", value: "13:00 – 17:00" },
      ],
      takeaway: "Solving trig equations turns a periodic model into a schedule.",
    },
    careers: [
      { title: "Harbour Master", sector: "Marine Transport", description: "Schedules ship arrivals and departures by solving tide equations for safe depths." },
      { title: "Solar Installer", sector: "Energy", description: "Solves for the times of day when the sun's angle makes panels most effective." },
      { title: "Acoustics Engineer", sector: "Engineering", description: "Solves trig equations to find where sound waves cancel or reinforce in a room." },
    ],
    mathInAction: {
      problem:
        "Solve for ⟦0 \\le x \\le 2\\pi⟧.\n(a) ⟦2\\sin x - 1 = 0⟧\n(b) ⟦2\\cos^2 x - \\cos x - 1 = 0⟧\n(c) ⟦\\sin 2x = \\cos x⟧",
      parts: ["Linear", "Quadratic form", "Double angle"],
      steps: [
        { text: "(a) sin x = ½, related angle π/6, sine positive in Q1 and Q2.", latex: tex`x = \tfrac{\pi}{6},\ \tfrac{5\pi}{6}` },
        { text: "(b) Factor.", latex: tex`(2\cos x + 1)(\cos x - 1) = 0 \Rightarrow \cos x = -\tfrac{1}{2} \text{ or } \cos x = 1` },
        { text: "cos x = −½ in Q2 and Q3; cos x = 1 at 0 and 2π.", latex: tex`x = 0,\ \tfrac{2\pi}{3},\ \tfrac{4\pi}{3},\ 2\pi` },
        { text: "(c) Use the double angle formula and factor (don't divide by cos x).", latex: tex`2\sin x\cos x - \cos x = 0 \Rightarrow \cos x(2\sin x - 1) = 0` },
        { text: "cos x = 0 or sin x = ½.", latex: tex`x = \tfrac{\pi}{6},\ \tfrac{\pi}{2},\ \tfrac{5\pi}{6},\ \tfrac{3\pi}{2}` },
      ],
      answer: "(a) **π/6, 5π/6**. (b) **0, 2π/3, 4π/3, 2π**. (c) **π/6, π/2, 5π/6, 3π/2**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Tide Window Finder",
      mission: "The blue curve is the harbour depth and the green line is the depth the ferry needs. Intersections are the solutions; the shaded strips are the safe docking windows.",
      challenges: [
        "With a 6.5 m requirement, read the four intersection times in the first 24 hours.",
        "Raise the requirement to 7.5 m. How do the windows change? Check algebraically.",
        "What requirement gives exactly one moment per cycle when docking is possible?",
        "Change the tide period P to 12.4 h (closer to real tides). How do the windows drift?",
      ],
      expressions: [
        { id: "P", latex: "P=12", slider: { min: 10, max: 14, step: 0.1 } },
        { id: "N", latex: "N=6.5", slider: { min: 2, max: 8.5, step: 0.1 } },
        { id: "d", latex: "d\\left(t\\right)=3\\sin\\left(\\frac{2\\pi t}{P}\\right)+5", hidden: true },
        { id: "dg", latex: "y=d\\left(x\\right)\\left\\{0\\le x\\le24\\right\\}", color: "blue" },
        { id: "need", latex: "y=N", color: "green", lineStyle: "DASHED" },
        { id: "ok", latex: "0\\le y\\le d\\left(x\\right)\\left\\{d\\left(x\\right)\\ge N\\right\\}\\left\\{0\\le x\\le24\\right\\}", color: "green" },
      ],
      bounds: { left: -1, right: 25, bottom: -0.5, top: 9 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-trig-rates-modelling",
    title: "Rates of Change in Periodic Models",
    teaser: "When is the tide rising fastest, and how fast?",
    level: "core",
    tags: ["rates of change", "sinusoidal models", "instantaneous rate", "tides", "periodic modelling", "maximum rate"],
    covers: [7],
    whyLearn: [
      {
        q: "When does the tide rise fastest?",
        a: "At mid-tide, when the depth crosses its midline. For ⟦d(t) = 3\\sin\\frac{\\pi t}{6} + 5⟧, the rate at t = 0 is about 1.57 m/h. At high tide (t = 3) the rate is 0: the water momentarily stops rising.",
      },
      {
        q: "Why does this matter in real life?",
        a: "Fast-rising water can strand people on tidal flats. Knowing when the rate peaks tells coastal guides when to be most careful.",
      },
      {
        q: "Is there a pattern to the rate of a sine wave?",
        a: "Yes. The rate of change of a sine wave is itself a cosine wave: largest at the midline, zero at the peaks and troughs. You'll prove this in calculus.",
      },
    ],
    coreMath: {
      summary:
        "For a sinusoidal model, the **average rate of change** over an interval is the secant slope ⟦\\frac{f(b) - f(a)}{b - a}⟧, and the **instantaneous rate** is estimated by the difference quotient with a tiny h. The rate is **greatest in size at the midline crossings** and **zero at maxima and minima**. For ⟦y = a\\sin(kx)⟧, the largest rate is ⟦|ak|⟧ (amplitude × angular frequency).",
      formulas: [
        { label: "Average rate", latex: tex`\frac{d(3) - d(0)}{3 - 0} = \frac{8 - 5}{3} = 1 \text{ m/h}` },
        { label: "Instantaneous estimate", latex: tex`\frac{d(0.001) - d(0)}{0.001} \approx 1.571 \text{ m/h}` },
        { label: "Maximum rate", latex: tex`|ak| = 3 \cdot \tfrac{\pi}{6} = \tfrac{\pi}{2} \approx 1.571 \text{ m/h}` },
      ],
      keyIdeas: [
        "Rising at the midline going up; falling at the midline going down.",
        "Rate = 0 at every peak and trough.",
        "Average rates over a full period are 0.",
        "Units: output units per input unit (m/h, V/s, …).",
      ],
    },
    civilian: {
      title: "Walking the tidal flats",
      scenario:
        "At a tidal beach, the depth over the flats is ⟦d(t) = 3\\sin\\left(\\frac{\\pi t}{6}\\right) + 5⟧ m. From mid-tide (t = 0) to high tide (t = 3), the water rises 3 m: an average of 1 m/h. But at t = 0 the instantaneous rate is about ⟦\\frac{\\pi}{2} \\approx 1.57⟧ m/h, more than 2.5 cm per minute, while at t = 3 it's 0. Guides tell visitors to leave the flats well before mid-tide, when the water rises fastest.",
      figures: [
        { label: "Average, 0–3 h", value: "1 m/h" },
        { label: "At mid-tide", value: "≈ 1.57 m/h" },
        { label: "At high tide", value: "0 m/h" },
      ],
      takeaway: "Periodic models change fastest at the midline and pause at the peaks.",
    },
    careers: [
      { title: "Coastal Safety Officer", sector: "Public Safety", description: "Uses tide-rate models to set safe times for visiting beaches, flats and sea caves." },
      { title: "Mechanical Engineer", sector: "Engineering", description: "Calculates the speeds of pistons and rotating parts, which follow sinusoidal rates of change." },
      { title: "Climate Data Analyst", sector: "Environment", description: "Measures how quickly seasonal temperatures change during the year to study shifting seasons." },
    ],
    mathInAction: {
      problem:
        "For ⟦d(t) = 3\\sin\\left(\\frac{\\pi t}{6}\\right) + 5⟧:\n(a) Find the average rate of change from t = 0 to t = 3.\n(b) Estimate the instantaneous rate at t = 0 using h = 0.1, 0.01 and 0.001.\n(c) What is the instantaneous rate at t = 3? Explain.\n(d) When in the first 12 h is the depth falling fastest?",
      parts: ["Average rate", "Instantaneous estimate", "At high tide", "Fastest fall"],
      steps: [
        { text: "(a)", latex: tex`\frac{d(3) - d(0)}{3} = \frac{8 - 5}{3} = 1 \text{ m/h}` },
        { text: "(b) Difference quotients from t = 0.", latex: tex`1.5698,\quad 1.5708,\quad 1.5708 \ \Rightarrow \ \approx 1.571 \text{ m/h}` },
        { text: "(c) t = 3 is a maximum (high tide). The tangent is horizontal, so the rate is 0." },
        { text: "(d) Falling fastest at the midline going down, half a period after t = 0.", latex: tex`t = 6 \text{ h},\ \text{rate} \approx -1.571 \text{ m/h}` },
      ],
      answer: "(a) **1 m/h**. (b) About **1.571 m/h** (= π/2). (c) **0 m/h** at high tide. (d) At **t = 6 h**, about **−1.571 m/h**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "rate-lab",
      title: "Rate of Change Lab: Tide",
      mission: "Pick a time on the tide curve and shrink h. Find where the water rises fastest, falls fastest and momentarily stops.",
      challenges: [
        "At t = 0, shrink h to 0.001. Do you get about 1.571 m/h?",
        "Find a time when the rate is 0. Is it high or low tide?",
        "Find the time in the first 12 h when the depth falls fastest.",
        "Compare the rate at t = 1 and t = 2. Why is it smaller at t = 2?",
      ],
      config: { fn: "tide", a: 0 },
    },
  },
]
