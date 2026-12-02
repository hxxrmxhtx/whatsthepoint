import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mhf4uEnrichedTopics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-polar-parametric",
    title: "Polar Coordinates & Parametric Curves",
    teaser: "Why are some microphones shaped to hear only what's in front of them?",
    level: "enriched",
    tags: ["polar coordinates", "polar graphs", "cardioid", "rose curves", "parametric equations", "microphones"],
    covers: [0],
    whyLearn: [
      {
        q: "How do stage microphones ignore the crowd behind them?",
        a: "Many use a cardioid pickup pattern, ⟦r = \\tfrac{1}{2}(1 + \\cos\\theta)⟧ in polar form. Sensitivity is 1 straight ahead (θ = 0) and 0 directly behind (θ = π).",
      },
      {
        q: "What are polar coordinates?",
        a: "Instead of (x, y), a point is described by its distance r from the origin and its angle θ. Radar, sonar and navigation all think this way.",
      },
      {
        q: "What's a parametric curve?",
        a: "x and y are each given as functions of a third variable, usually time. That's how video games and physics engines trace a thrown ball's path frame by frame.",
      },
    ],
    coreMath: {
      summary:
        "**Polar coordinates** ⟦(r, \\theta)⟧ give a point's distance from the origin and its angle from the positive x-axis. Convert with ⟦x = r\\cos\\theta⟧, ⟦y = r\\sin\\theta⟧, ⟦r^2 = x^2 + y^2⟧, ⟦\\tan\\theta = \\frac{y}{x}⟧. **Polar graphs** like circles ⟦r = 2\\cos\\theta⟧, cardioids ⟦r = a(1 + \\cos\\theta)⟧ and roses ⟦r = a\\cos(k\\theta)⟧ are easy in polar form and messy in Cartesian form. **Parametric equations** ⟦x = f(t),\\ y = g(t)⟧ trace a curve as t changes.",
      formulas: [
        { label: "Conversions", latex: tex`x = r\cos\theta,\quad y = r\sin\theta,\quad r^2 = x^2 + y^2,\quad \tan\theta = \tfrac{y}{x}` },
        { label: "Polar curves", latex: tex`r = a(1 + \cos\theta) \ (\text{cardioid}) \qquad r = a\cos(k\theta) \ (\text{rose})` },
        { label: "Projectile (parametric)", latex: tex`x = v\cos\alpha\,t,\quad y = v\sin\alpha\,t - 4.9t^2` },
      ],
      keyIdeas: [
        "A point has many polar names: (r, θ) = (r, θ + 2π).",
        "Choose θ's quadrant from the signs of x and y, not just from tan⁻¹.",
        "A rose r = a cos(kθ) has k petals if k is odd and 2k if k is even.",
        "Parametric curves have a direction: they're traced as t increases.",
      ],
    },
    civilian: {
      title: "A cardioid microphone",
      scenario:
        "A vocal microphone's sensitivity in direction θ is ⟦r = 0.5(1 + \\cos\\theta)⟧. Straight ahead (θ = 0): r = 1, full sensitivity. To the side (θ = π/2): r = 0.5, half. Behind (θ = π): r = 0, silence. That's why a singer facing the mic is picked up clearly while the stage monitor speakers behind it cause less feedback. On a polar graph this is a heart-shaped curve, the cardioid.",
      figures: [
        { label: "Front (θ = 0)", value: "r = 1" },
        { label: "Side (θ = π/2)", value: "r = 0.5" },
        { label: "Behind (θ = π)", value: "r = 0" },
      ],
      takeaway: "Polar equations describe direction-based patterns naturally.",
    },
    careers: [
      { title: "Audio Engineer", sector: "Music & Media", description: "Chooses microphones by their polar pickup patterns to capture sound and reject noise." },
      { title: "Radar Systems Engineer", sector: "Aerospace & Defence", description: "Processes radar data in polar coordinates (distance and bearing) and converts it to maps." },
      { title: "Physics Engine Programmer", sector: "Games", description: "Moves objects along parametric paths, updating x and y every frame." },
    ],
    mathInAction: {
      problem:
        "(a) Convert ⟦\\left(4, \\frac{\\pi}{3}\\right)⟧ to Cartesian coordinates.\n(b) Convert (−3, 3) to polar coordinates with r > 0 and 0 ≤ θ < 2π.\n(c) Show that ⟦r = 2\\cos\\theta⟧ is a circle and find its centre and radius.",
      parts: ["Polar to Cartesian", "Cartesian to polar", "Identify a curve"],
      steps: [
        { text: "(a)", latex: tex`x = 4\cos\tfrac{\pi}{3} = 2,\quad y = 4\sin\tfrac{\pi}{3} = 2\sqrt{3}` },
        { text: "(b) r = √(9 + 9) = 3√2. The point is in quadrant 2 with related angle π/4.", latex: tex`\left(3\sqrt{2},\ \tfrac{3\pi}{4}\right)` },
        { text: "(c) Multiply by r and convert.", latex: tex`r^2 = 2r\cos\theta \Rightarrow x^2 + y^2 = 2x \Rightarrow (x - 1)^2 + y^2 = 1` },
      ],
      answer: "(a) **(2, 2√3)**. (b) **(3√2, 3π/4)**. (c) Circle, **centre (1, 0)**, **radius 1**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Polar Pattern Designer",
      mission: "The blue curve is r = a(1 + b cos θ), a microphone pattern. The purple curve is a rose r = 2cos(kθ). Change the sliders and predict the shape before you look.",
      challenges: [
        "Set a = 0.5 and b = 1 to get the cardioid. Where is the sensitivity 0?",
        "Set b = 0. What pickup pattern do you get, and what is it good for?",
        "Turn on the rose. How many petals for k = 3? For k = 4?",
        "Turn on the parametric projectile and find the launch angle with the longest range.",
      ],
      expressions: [
        { id: "a", latex: "a=0.5", slider: { min: 0.1, max: 2, step: 0.1 } },
        { id: "b", latex: "b=1", slider: { min: 0, max: 1, step: 0.1 } },
        { id: "mic", latex: "r=a\\left(1+b\\cos\\theta\\right)", color: "blue" },
        { id: "k", latex: "k=3", slider: { min: 1, max: 8, step: 1 } },
        { id: "rose", latex: "r=2\\cos\\left(k\\theta\\right)", color: "purple", hidden: true },
        { id: "al", latex: "\\alpha=0.785", slider: { min: 0.1, max: 1.5, step: 0.005 } },
        { id: "proj", latex: "\\left(4\\cos\\left(\\alpha\\right)t,4\\sin\\left(\\alpha\\right)t-4.9t^{2}\\right)", color: "orange", hidden: true },
      ],
      bounds: { left: -2.5, right: 2.5, bottom: -2, top: 2 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-complex-numbers",
    title: "Complex Numbers & the Complex Plane",
    teaser: "How do electrical engineers handle circuits where voltage and current don't peak together?",
    level: "enriched",
    tags: ["complex numbers", "imaginary unit", "complex plane", "modulus", "De Moivre's theorem", "impedance"],
    covers: [1],
    whyLearn: [
      {
        q: "Why do engineers use “imaginary” numbers for real circuits?",
        a: "In AC circuits, resistors and coils affect current differently, and complex numbers track both at once. An impedance of ⟦Z = 3 + 4i⟧ ohms has size ⟦|Z| = 5⟧ ohms.",
      },
      {
        q: "What does multiplying by i do?",
        a: "It rotates a point 90° counterclockwise around the origin in the complex plane. Multiplying by i twice rotates 180°, which is why ⟦i^2 = -1⟧.",
      },
      {
        q: "Do quadratics like ⟦x^2 - 4x + 13 = 0⟧ really have no solutions?",
        a: "No real solutions, but two complex ones: ⟦x = 2 \\pm 3i⟧. Every polynomial of degree n has exactly n complex roots (counting repeats).",
      },
    ],
    coreMath: {
      summary:
        "A **complex number** is ⟦z = a + bi⟧, where ⟦i^2 = -1⟧; a is the real part and b the imaginary part. Add and subtract by components; multiply by expanding (replacing ⟦i^2⟧ with −1); divide by multiplying by the **conjugate** ⟦\\bar{z} = a - bi⟧. In the **complex plane**, z is the point (a, b); its **modulus** ⟦|z| = \\sqrt{a^2 + b^2}⟧ is its distance from 0. In polar form ⟦z = r(\\cos\\theta + i\\sin\\theta)⟧, **De Moivre's theorem** gives ⟦z^n = r^n(\\cos n\\theta + i\\sin n\\theta)⟧.",
      formulas: [
        { label: "Multiplication", latex: tex`(2 + 3i)(1 - 4i) = 2 - 8i + 3i - 12i^2 = 14 - 5i` },
        { label: "Division", latex: tex`\frac{3 + 2i}{1 - i} = \frac{(3 + 2i)(1 + i)}{(1 - i)(1 + i)} = \frac{1 + 5i}{2}` },
        { label: "De Moivre", latex: tex`\big(r(\cos\theta + i\sin\theta)\big)^n = r^n(\cos n\theta + i\sin n\theta)` },
      ],
      keyIdeas: [
        "Powers of i cycle: i, −1, −i, 1.",
        "Complex roots of real polynomials come in conjugate pairs.",
        "Multiplying complex numbers multiplies moduli and adds angles.",
        "⟦z\\bar{z} = |z|^2⟧ is always real.",
      ],
    },
    civilian: {
      title: "Impedance in a speaker circuit",
      scenario:
        "A speaker coil has a resistance of 3 Ω and, at a certain frequency, an inductive reactance of 4 Ω. Engineers write the impedance as ⟦Z = 3 + 4i⟧ Ω. Its size, ⟦|Z| = \\sqrt{9 + 16} = 5⟧ Ω, sets the current: with 10 V across it, ⟦I = \\frac{10}{5} = 2⟧ A. Its angle, ⟦\\tan^{-1}\\frac{4}{3} \\approx 53^\\circ⟧, tells how far the current lags behind the voltage.",
      figures: [
        { label: "Impedance", value: "3 + 4i Ω" },
        { label: "|Z|", value: "5 Ω" },
        { label: "Current at 10 V", value: "2 A" },
      ],
      takeaway: "Complex numbers pack size and timing into one number.",
    },
    careers: [
      { title: "Electrical Engineer", sector: "Energy & Electronics", description: "Analyses AC circuits with complex impedances to design power systems, speakers and filters." },
      { title: "Signal Processing Engineer", sector: "Telecom", description: "Uses complex numbers in the Fourier transform to compress audio and send data over wireless networks." },
      { title: "Quantum Computing Researcher", sector: "Research", description: "Describes qubit states with complex numbers, since quantum amplitudes are complex." },
    ],
    mathInAction: {
      problem:
        "(a) Simplify ⟦(2 + 3i)(1 - 4i)⟧.\n(b) Simplify ⟦\\dfrac{3 + 2i}{1 - i}⟧.\n(c) Solve ⟦x^2 - 4x + 13 = 0⟧.\n(d) Use De Moivre's theorem to find ⟦(1 + i)^8⟧.",
      parts: ["Multiply", "Divide", "Complex roots", "De Moivre"],
      steps: [
        { text: "(a)", latex: tex`2 - 8i + 3i - 12i^2 = 2 - 5i + 12 = 14 - 5i` },
        { text: "(b) Multiply by the conjugate of the denominator.", latex: tex`\frac{(3 + 2i)(1 + i)}{1 + 1} = \frac{3 + 3i + 2i + 2i^2}{2} = \frac{1 + 5i}{2}` },
        { text: "(c) Quadratic formula.", latex: tex`x = \frac{4 \pm \sqrt{16 - 52}}{2} = \frac{4 \pm 6i}{2} = 2 \pm 3i` },
        { text: "(d) ⟦1 + i = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right)⟧.", latex: tex`(1 + i)^8 = (\sqrt{2})^8(\cos 2\pi + i\sin 2\pi) = 16` },
      ],
      answer: "(a) **14 − 5i**. (b) **½ + (5/2)i**. (c) **x = 2 ± 3i**. (d) **16**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Complex Plane Rotator",
      mission: "Point z = a + bi is blue and w = c + di is orange. The red point is their product z·w. Watch how multiplying multiplies the distances from 0 and adds the angles.",
      challenges: [
        "Set w = i (c = 0, d = 1). How does z·w relate to z?",
        "Set z = 2 + 3i and w = 1 − 4i. Is the product at (14, −5)?",
        "Set w = 1 + i and multiply repeatedly in your head: where is (1 + i)⁸?",
        "Find w so that z·w is always z rotated 180°.",
      ],
      expressions: [
        { id: "a", latex: "a=2", slider: { min: -5, max: 5, step: 0.5 } },
        { id: "b", latex: "b=3", slider: { min: -5, max: 5, step: 0.5 } },
        { id: "c", latex: "c=0", slider: { min: -5, max: 5, step: 0.5 } },
        { id: "d", latex: "d=1", slider: { min: -5, max: 5, step: 0.5 } },
        { id: "z", latex: "\\left(a,b\\right)", color: "blue", label: "z", showLabel: true },
        { id: "w", latex: "\\left(c,d\\right)", color: "orange", label: "w", showLabel: true },
        { id: "zw", latex: "\\left(ac-bd,ad+bc\\right)", color: "red", label: "z·w", showLabel: true },
        { id: "seg", latex: "\\left(t\\left(ac-bd\\right),t\\left(ad+bc\\right)\\right)", color: "red", lineStyle: "DASHED" },
        { id: "segz", latex: "\\left(ta,tb\\right)", color: "blue", lineStyle: "DASHED" },
      ],
      bounds: { left: -16, right: 16, bottom: -12, top: 12 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-conic-sections",
    title: "Conic Sections: Parabolas, Ellipses & Hyperbolas",
    teaser: "Why can someone whispering in one corner of a curved hall be heard across the room?",
    level: "enriched",
    tags: ["conic sections", "parabola", "ellipse", "hyperbola", "foci", "satellite dishes", "whispering gallery"],
    covers: [3],
    whyLearn: [
      {
        q: "Why does a satellite dish have that exact shape?",
        a: "It's a parabola. Every signal arriving parallel to its axis reflects through one point, the focus, where the receiver sits. A 60 cm dish 7.5 cm deep has its focus 30 cm from the centre.",
      },
      {
        q: "How do whispering galleries work?",
        a: "In an elliptical room, sound from one focus reflects off the walls to the other focus. A whisper at one focus is heard clearly at the other.",
      },
      {
        q: "Where do hyperbolas appear?",
        a: "In the paths of some comets and spacecraft, in cooling-tower shapes, and in older radio navigation systems that located ships from differences in signal arrival times.",
      },
    ],
    coreMath: {
      summary:
        "**Conic sections** are curves made by slicing a cone. A **parabola** ⟦x^2 = 4py⟧ has its focus at (0, p). An **ellipse** ⟦\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1⟧ (a > b) has foci at ⟦(\\pm c, 0)⟧ with ⟦c^2 = a^2 - b^2⟧: the sum of distances to the foci is constant (2a). A **hyperbola** ⟦\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1⟧ has foci at ⟦(\\pm c, 0)⟧ with ⟦c^2 = a^2 + b^2⟧ and asymptotes ⟦y = \\pm\\frac{b}{a}x⟧: the difference of distances to the foci is constant.",
      formulas: [
        { label: "Parabola", latex: tex`x^2 = 4py,\quad \text{focus } (0, p)` },
        { label: "Ellipse", latex: tex`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1,\quad c^2 = a^2 - b^2` },
        { label: "Hyperbola", latex: tex`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1,\quad c^2 = a^2 + b^2,\quad y = \pm\tfrac{b}{a}x` },
      ],
      keyIdeas: [
        "Divide to make the right side 1 before reading a and b.",
        "In an ellipse, the larger denominator is on the axis the foci lie along.",
        "Reflective properties come from the foci.",
        "A circle is an ellipse with a = b (both foci at the centre).",
      ],
    },
    civilian: {
      title: "Placing a satellite dish receiver",
      scenario:
        "A satellite dish is 60 cm across and 7.5 cm deep. Put its vertex at the origin: ⟦x^2 = 4py⟧ passes through (30, 7.5), so ⟦900 = 4p(7.5)⟧ and ⟦p = 30⟧ cm. The receiver must be mounted 30 cm in front of the centre of the dish. In an elliptical whispering gallery 50 m long and 30 m wide (a = 25, b = 15), the foci are ⟦c = \\sqrt{625 - 225} = 20⟧ m from the centre.",
      figures: [
        { label: "Dish", value: "x² = 120y" },
        { label: "Receiver", value: "30 cm from vertex" },
        { label: "Gallery foci", value: "±20 m" },
      ],
      takeaway: "Each conic's focus explains how it gathers or reflects waves.",
    },
    careers: [
      { title: "Antenna Engineer", sector: "Telecom", description: "Designs parabolic dishes and places receivers at the focus to capture signals." },
      { title: "Orbital Mechanics Engineer", sector: "Aerospace", description: "Plans satellite and spacecraft paths, which follow elliptical and hyperbolic orbits." },
      { title: "Architect", sector: "Design", description: "Uses elliptical and parabolic shapes for domes, arches and halls with special acoustics." },
    ],
    mathInAction: {
      problem:
        "(a) Write ⟦9x^2 + 25y^2 = 225⟧ in standard form and find the vertices and foci.\n(b) For ⟦\\frac{x^2}{16} - \\frac{y^2}{9} = 1⟧, find the foci and asymptotes.\n(c) Find the focus of a dish 60 cm wide and 7.5 cm deep.",
      parts: ["Ellipse", "Hyperbola", "Parabola"],
      steps: [
        { text: "(a) Divide by 225.", latex: tex`\frac{x^2}{25} + \frac{y^2}{9} = 1:\ a = 5,\ b = 3,\ c = \sqrt{25 - 9} = 4` },
        { text: "Vertices (±5, 0); foci (±4, 0)." },
        { text: "(b) a = 4, b = 3, c = √(16 + 9) = 5.", latex: tex`\text{foci } (\pm 5, 0),\quad y = \pm\tfrac{3}{4}x` },
        { text: "(c) ⟦x^2 = 4py⟧ through (30, 7.5).", latex: tex`900 = 30p \Rightarrow p = 30 \text{ cm}` },
      ],
      answer: "(a) **x²/25 + y²/9 = 1**; vertices **(±5, 0)**, foci **(±4, 0)**. (b) Foci **(±5, 0)**, asymptotes **y = ±¾x**. (c) **30 cm** from the vertex.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Conic Lab: Foci in Action",
      mission: "The blue ellipse has semi-axes a and b, with its foci marked in red. The dashed path shows a ray from one focus bouncing to the other. Switch on the hyperbola and parabola to compare.",
      challenges: [
        "Set a = 5 and b = 3. Are the foci at (±4, 0)?",
        "Move point P around the ellipse. Is the total length of the two dashed segments always 2a?",
        "Make b = a. What shape do you get, and where are the foci?",
        "Turn on the parabola with p = 30 and zoom out. Where is the dish's focus?",
      ],
      expressions: [
        { id: "a", latex: "a=5", slider: { min: 1, max: 10, step: 0.5 } },
        { id: "b", latex: "b=3", slider: { min: 1, max: 10, step: 0.5 } },
        { id: "E", latex: "\\frac{x^{2}}{a^{2}}+\\frac{y^{2}}{b^{2}}=1", color: "blue" },
        { id: "c", latex: "c=\\sqrt{\\left|a^{2}-b^{2}\\right|}" },
        { id: "F", latex: "\\left(-c,0\\right),\\left(c,0\\right)", color: "red", label: "focus", showLabel: true },
        { id: "u", latex: "u=1", slider: { min: 0, max: 6.28, step: 0.01 } },
        { id: "P", latex: "P=\\left(a\\cos u,b\\sin u\\right)", color: "purple", label: "P", showLabel: true },
        { id: "seg1", latex: "\\operatorname{polygon}\\left(\\left(-c,0\\right),P,\\left(c,0\\right)\\right)", color: "orange", lineStyle: "DASHED" },
        { id: "H", latex: "\\frac{x^{2}}{16}-\\frac{y^{2}}{9}=1", color: "green", hidden: true },
        { id: "p", latex: "p=30", slider: { min: 5, max: 60, step: 1 } },
        { id: "par", latex: "x^{2}=4py", color: "black", hidden: true },
      ],
      bounds: { left: -12, right: 12, bottom: -8, top: 8 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mhf4u-logistic-growth",
    title: "Logistic Growth Models",
    teaser: "Why does a new app spread fast at first and then stall?",
    level: "enriched",
    tags: ["logistic growth", "carrying capacity", "S-curve", "inflection point", "exponential vs logistic", "technology adoption"],
    covers: [6],
    whyLearn: [
      {
        q: "Why can't growth stay exponential forever?",
        a: "Resources run out. A new app spreading through a school of 30 000 students can't keep doubling once most students already have it. Logistic growth builds in that ceiling.",
      },
      {
        q: "When is a logistic model growing fastest?",
        a: "At its inflection point, when it reaches half the carrying capacity. After that, growth slows even though the total keeps rising.",
      },
      {
        q: "Where are logistic models used?",
        a: "Epidemics, technology adoption, fish populations, and the spread of ideas and rumours all follow S-shaped logistic curves.",
      },
    ],
    coreMath: {
      summary:
        "A **logistic model** ⟦P(t) = \\frac{K}{1 + Ae^{-rt}}⟧ starts like exponential growth but levels off at the **carrying capacity** K (a horizontal asymptote). The starting value is ⟦P(0) = \\frac{K}{1 + A}⟧, so ⟦A = \\frac{K}{P(0)} - 1⟧. Growth is fastest at the **inflection point**, where ⟦P = \\frac{K}{2}⟧, which happens at ⟦t = \\frac{\\ln A}{r}⟧. The graph is an S-shaped curve.",
      formulas: [
        { label: "Logistic model", latex: tex`P(t) = \frac{K}{1 + Ae^{-rt}}` },
        { label: "Finding A", latex: tex`A = \frac{K}{P_0} - 1` },
        { label: "Inflection point", latex: tex`P = \frac{K}{2} \text{ at } t = \frac{\ln A}{r}` },
      ],
      keyIdeas: [
        "Early on, logistic and exponential models look almost the same.",
        "K is the long-run limit; P never exceeds it if P(0) < K.",
        "The curve is symmetric about its inflection point.",
        "Solving for t uses ln, just like exponential equations.",
      ],
    },
    civilian: {
      title: "A new app goes viral",
      scenario:
        "A study app launches in a school board with 30 000 students. 100 students have it at launch, and it spreads with r = 0.8 per week: ⟦P(t) = \\frac{30\\,000}{1 + 299e^{-0.8t}}⟧. After 5 weeks, ⟦P(5) \\approx 4632⟧ students. Growth is fastest when 15 000 have it, at ⟦t = \\frac{\\ln 299}{0.8} \\approx 7.1⟧ weeks. After that, new sign-ups slow down as the app approaches its 30 000-student ceiling.",
      figures: [
        { label: "Start", value: "100 students" },
        { label: "Week 5", value: "≈ 4632" },
        { label: "Fastest growth", value: "≈ week 7.1" },
      ],
      takeaway: "Logistic models capture growth that must eventually hit a ceiling.",
    },
    careers: [
      { title: "Epidemiologist", sector: "Public Health", description: "Fits logistic curves to outbreak data to predict when cases will peak and level off." },
      { title: "Fisheries Biologist", sector: "Environment", description: "Uses carrying capacity in logistic models to set sustainable catch limits." },
      { title: "Growth Marketer", sector: "Tech", description: "Models app and product adoption with S-curves to forecast user numbers and plan launches." },
    ],
    mathInAction: {
      problem:
        "A wildlife reserve can support 1000 deer. There are 50 deer now and the growth rate is r = 0.5 per year.\n(a) Write the logistic model.\n(b) How many deer will there be after 4 years?\n(c) When will the population reach 500, and why is that time important?",
      parts: ["Model", "Prediction", "Inflection point"],
      steps: [
        { text: "(a) K = 1000; A = 1000/50 − 1 = 19.", latex: tex`P(t) = \frac{1000}{1 + 19e^{-0.5t}}` },
        { text: "(b) Substitute t = 4.", latex: tex`P(4) = \frac{1000}{1 + 19e^{-2}} \approx \frac{1000}{3.571} \approx 280` },
        { text: "(c) Solve P = 500.", latex: tex`1 + 19e^{-0.5t} = 2 \Rightarrow e^{-0.5t} = \tfrac{1}{19} \Rightarrow t = \frac{\ln 19}{0.5} \approx 5.9 \text{ years}` },
        { text: "500 is half the carrying capacity: the inflection point, where the herd grows fastest." },
      ],
      answer: "(a) **P(t) = 1000/(1 + 19e^(−0.5t))**. (b) About **280 deer**. (c) After about **5.9 years**, the point of fastest growth.",
    },
    tryItOut: {
      mode: "desmos",
      title: "S-Curve vs Exponential",
      mission: "The blue curve is a logistic model and the dashed orange curve is pure exponential growth from the same start. Change K, P₀ and r and see where the two models part ways.",
      challenges: [
        "With the deer settings (K = 1000, P₀ = 50, r = 0.5), when do the two models differ by more than 100?",
        "Find the inflection point (red). Does it occur at K/2?",
        "Double r. What happens to the inflection time?",
        "Set the app settings (K = 30 000, P₀ = 100, r = 0.8), zoom out, and check P(5) ≈ 4632.",
      ],
      expressions: [
        { id: "K", latex: "K=1000", slider: { min: 100, max: 30000, step: 100 } },
        { id: "P0", latex: "P_{0}=50", slider: { min: 10, max: 1000, step: 10 } },
        { id: "r", latex: "r=0.5", slider: { min: 0.1, max: 1.5, step: 0.05 } },
        { id: "A", latex: "A=\\frac{K}{P_{0}}-1" },
        { id: "L", latex: "y=\\frac{K}{1+Ae^{-rx}}\\left\\{x\\ge0\\right\\}", color: "blue" },
        { id: "E", latex: "y=P_{0}e^{rx}\\left\\{x\\ge0\\right\\}", color: "orange", lineStyle: "DASHED" },
        { id: "cap", latex: "y=K", color: "green", lineStyle: "DOTTED" },
        { id: "inf", latex: "\\left(\\frac{\\ln A}{r},\\frac{K}{2}\\right)", color: "red", label: "inflection", showLabel: true },
      ],
      bounds: { left: -1, right: 20, bottom: -50, top: 1200 },
    },
  },
]
