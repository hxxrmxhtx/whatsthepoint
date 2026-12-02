import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mpm2dUnit5Topics: Topic[] = [
  {
    id: "mpm2d-primary-trig-ratios-elevation",
    title: "Primary Trig Ratios & Angles of Elevation",
    teaser: "How can you measure the height of the CN Tower without ever leaving the ground?",
    level: "core",
    tags: ["trigonometry", "SOH CAH TOA", "sine", "cosine", "tangent", "angle of elevation", "angle of depression", "clinometer"],
    covers: [2, 3],
    whyLearn: [
      {
        q: "How do you measure a building's height without climbing it?",
        a: "Stand a known distance away, measure the angle up to the top, and use tan θ = height ÷ distance. Surveyors have measured mountains this way for centuries.",
      },
      {
        q: "How does a lighthouse keeper know how far away a boat is?",
        a: "From the lighthouse's known height and the angle of depression down to the boat, distance = height ÷ tan θ. No tape measure crosses the water.",
      },
      {
        q: "How steep is too steep for a wheelchair ramp or a ski hill?",
        a: "Angle and slope are linked by tan θ = rise/run. A 1 : 12 ramp is only about 4.8°, and black-diamond runs can exceed 30°.",
      },
      {
        q: "How do airline pilots plan their descent?",
        a: "A standard 3° glide path means the plane drops about 52 m per km travelled (tan 3° ≈ 0.052). Trig turns that angle into a descent schedule.",
      },
    ],
    coreMath: {
      summary:
        "In a right triangle, label the sides relative to an acute angle θ: **opposite**, **adjacent** and **hypotenuse**. The three **primary trigonometric ratios** compare pairs of sides, and depend only on the angle, not on the triangle's size (similar triangles). An **angle of elevation** is measured *up* from the horizontal and an **angle of depression** *down* from the horizontal. They are equal as alternate angles between parallel horizontal lines.",
      formulas: [
        { label: "SOH CAH TOA", latex: tex`\sin\theta = \frac{\text{opp}}{\text{hyp}} \qquad \cos\theta = \frac{\text{adj}}{\text{hyp}} \qquad \tan\theta = \frac{\text{opp}}{\text{adj}}` },
        { label: "Finding an angle", latex: tex`\theta = \tan^{-1}\!\left(\frac{\text{opp}}{\text{adj}}\right)` },
        { label: "Height with a clinometer", latex: tex`h = d\tan\theta + \text{eye height}` },
        { label: "Distance from an angle of depression", latex: tex`d = \frac{h}{\tan\theta}` },
      ],
      keyIdeas: [
        "Label sides from the angle you're using, because “opposite” changes if you switch angles.",
        "Choose the ratio that links the side you **know** to the side you **want**.",
        "Calculators must be in **degree** mode for Grade 10 problems.",
        "Don't forget eye height when measuring from where you stand.",
      ],
    },
    civilian: {
      title: "Will the new tree fall on your house?",
      scenario:
        "A storm-damaged maple stands 21 m from your house. Standing 1.6 m tall, 15 m from the trunk, you measure a 52° angle of elevation to the top with a phone clinometer app. Height: ⟦h = 15\\tan 52° + 1.6 \\approx 15(1.280) + 1.6 \\approx 20.8⟧ m. The tree is about 20.8 m tall and the house is 21 m away, so if it falls straight toward you it would *just* miss, by roughly 20 cm. That's close enough to call an arborist.",
      figures: [
        { label: "Angle of elevation", value: "52°" },
        { label: "Tree height", value: "≈ 20.8 m" },
        { label: "Margin vs house", value: "≈ 0.2 m" },
      ],
      takeaway: "One angle and one distance can answer a high-stakes question in under a minute.",
    },
    careers: [
      { title: "Land Surveyor", sector: "Geomatics", description: "Uses total stations (precision angle-measuring instruments) and trig ratios to measure heights, distances and elevations for construction and legal surveys." },
      { title: "Arborist", sector: "Environment", description: "Estimates tree heights with clinometers and tan θ to plan safe removals and assess risk to nearby buildings and power lines." },
      { title: "Airline Pilot", sector: "Aviation", description: "Flies precise approach angles (usually 3°) and converts them to descent rates and distances using tangent." },
      { title: "Roofer", sector: "Skilled Trades", description: "Converts roof pitch (rise over run) to angles and rafter lengths with trig ratios to cut materials accurately." },
    ],
    mathInAction: {
      problem:
        "From a point 85 m from the base of a cell tower, the angle of elevation to the top is 38°. The observer's eye is 1.7 m above the ground. (a) Find the height of the tower to the nearest tenth of a metre. (b) A support cable runs from the top of the tower to a ground anchor 40 m from its base. Find the cable's length and the angle it makes with the ground.",
      parts: ["Tower height", "Cable length and angle"],
      steps: [
        { text: "(a) Relative to the 38° angle, the tower's height above eye level is opposite and the 85 m is adjacent. Use tangent.", latex: tex`\tan 38^\circ = \frac{x}{85} \Rightarrow x = 85\tan 38^\circ \approx 85(0.7813) \approx 66.4\ \text{m}` },
        { text: "Add the eye height.", latex: tex`h \approx 66.4 + 1.7 = 68.1\ \text{m}` },
        { text: "(b) The cable is the hypotenuse of a right triangle with legs 68.1 m and 40 m.", latex: tex`c = \sqrt{68.1^2 + 40^2} \approx \sqrt{6237.6} \approx 79.0\ \text{m}` },
        { text: "Angle with the ground: the height is opposite and the 40 m is adjacent.", latex: tex`\theta = \tan^{-1}\!\left(\frac{68.1}{40}\right) \approx 59.6^\circ` },
      ],
      answer: "(a) The tower is about **68.1 m** tall. (b) The cable is about **79.0 m** long, meeting the ground at about **59.6°**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "trig-height-clinometer",
      title: "Clinometer Height Finder",
      mission: "You're a surveyor with a clinometer. Lock your sightline on the top of a mystery structure, then calculate its height. In depression mode, find how far away a boat is from a lighthouse.",
      challenges: [
        "Lock onto the target, then calculate the height with h = d·tan θ + eye height. Get within 3%.",
        "Walk closer (smaller d). Does the angle you need get bigger or smaller? Explain with tan θ.",
        "In Angle of depression mode, aim at the boat and calculate its distance from the lighthouse base.",
        "Hit New target and solve three in a row. Which source of error matters most in real life?",
      ],
      config: { mode: "elevation" },
    },
  },
]
