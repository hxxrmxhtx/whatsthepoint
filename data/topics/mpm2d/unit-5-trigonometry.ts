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
  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-similar-triangles",
    title: "Similar Triangles & Proportional Reasoning",
    teaser: "How can you measure a flagpole's height using nothing but your own shadow?",
    level: "core",
    tags: ["similar triangles", "proportions", "scale factor", "shadows", "indirect measurement", "AA similarity"],
    covers: [0],
    whyLearn: [
      {
        q: "How did Thales measure the Great Pyramid 2600 years ago?",
        a: "He waited until his shadow was as long as he was tall. At that moment, the pyramid's shadow (measured from its centre) equalled its height too. Same sun angle means similar triangles, and similar triangles have proportional sides.",
      },
      {
        q: "How does a phone camera know how big an object is?",
        a: "Light from the object passes through the lens and forms a tiny similar triangle on the sensor. Knowing the distance and the sensor image size, the ratio gives the real size: the idea behind phone measuring apps.",
      },
      {
        q: "If two sails are the same shape and one is 1.5 times as wide, how much more fabric does it need?",
        a: "Not 1.5 times. Area scales by the square of the scale factor: ⟦1.5^2 = 2.25⟧. A 6 m² sail scaled up by 1.5 needs 13.5 m² of fabric.",
      },
    ],
    coreMath: {
      summary:
        "Two triangles are **similar** if they have the same shape: their corresponding angles are equal and their corresponding sides are in the same ratio, the **scale factor** k. To prove similarity, you only need two pairs of equal angles (**AA**), or all three side ratios equal (**SSS~**), or two side ratios equal with the included angle equal (**SAS~**). Then set up a proportion of corresponding sides and solve. Areas of similar figures scale by ⟦k^2⟧.",
      formulas: [
        { label: "Corresponding sides are proportional", latex: tex`\frac{a'}{a} = \frac{b'}{b} = \frac{c'}{c} = k` },
        { label: "Shadow method", latex: tex`\frac{h_{\text{object}}}{s_{\text{object}}} = \frac{h_{\text{you}}}{s_{\text{you}}}` },
        { label: "Area scale factor", latex: tex`\frac{A'}{A} = k^2` },
      ],
      keyIdeas: [
        "Match corresponding sides carefully: the side opposite the equal angle in each triangle.",
        "Sun rays are parallel, so every shadow triangle at the same moment has the same angles.",
        "AA is enough: if two angles match, the third must match too (angles add to 180°).",
        "Lengths scale by k, areas by k², and volumes by k³.",
      ],
    },
    civilian: {
      title: "How tall is the school flagpole?",
      scenario:
        "At 3 p.m. on a sunny day, you (1.7 m tall) cast a 2.5 m shadow. At the same moment the flagpole casts an 11.5 m shadow. The sun's rays hit both at the same angle, so the triangles are similar: ⟦\\frac{h}{11.5} = \\frac{1.7}{2.5}⟧. Solving: ⟦h = \\frac{1.7 \\times 11.5}{2.5} = 7.82⟧ m. No ladder, no climbing, just a tape measure and the sun.",
      figures: [
        { label: "Your height", value: "1.7 m" },
        { label: "Shadows", value: "2.5 m and 11.5 m" },
        { label: "Flagpole", value: "7.82 m" },
      ],
      takeaway: "Similar triangles let you measure things you can't reach by measuring things you can.",
    },
    careers: [
      { title: "Forester", sector: "Natural Resources", description: "Estimates tree heights with shadow and sight-line triangles to calculate how much lumber a forest stand contains." },
      { title: "Cartographer", sector: "Geomatics", description: "Uses scale factors to turn real distances into map distances, so every road and lake on a map stays proportional." },
      { title: "Photographer / Camera Engineer", sector: "Media & Tech", description: "Uses similar triangles between object, lens and sensor to calculate focal lengths and field of view." },
    ],
    mathInAction: {
      problem:
        "(a) Maya places a mirror flat on the ground 15 m from the base of a tree. She steps back until she sees the top of the tree in the mirror. She is then 2.4 m from the mirror, and her eyes are 1.6 m above the ground. Explain why the triangles are similar and find the height of the tree.\n(b) Two triangular sails are similar with corresponding sides in the ratio 3 : 2. The smaller sail has an area of 6 m². Find the area of the larger sail.",
      parts: ["Mirror method height", "Area of the larger sail"],
      steps: [
        { text: "Light reflects off a mirror at equal angles, and both Maya and the tree stand at 90° to the ground. Two pairs of equal angles: the triangles are similar (AA)." },
        { text: "Set up corresponding sides: height over distance from the mirror.", latex: tex`\frac{h}{15} = \frac{1.6}{2.4}` },
        { text: "Solve for h.", latex: tex`h = \frac{1.6 \times 15}{2.4} = 10 \text{ m}` },
        { text: "(b) The scale factor from small to large is ⟦k = \\frac{3}{2} = 1.5⟧. Areas scale by ⟦k^2⟧.", latex: tex`A = 6 \times 1.5^2 = 6 \times 2.25 = 13.5 \text{ m}^2` },
      ],
      answer: "(a) The triangles are similar by **AA**; the tree is **10 m** tall. (b) The larger sail is **13.5 m²**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "triangle-lab",
      title: "Triangle Lab: Shadow Heights",
      mission: "Measure the shadows of you and a mystery flagpole, then use similar triangles to find the pole's height without climbing it.",
      challenges: [
        "Find the height of 3 different poles using the shadow proportion.",
        "Change the sun angle. Do the shadows change? Does your answer for the pole's height change? Why not?",
        "At what sun angle is your shadow exactly as long as you are tall? (That's Thales's trick.)",
        "Explain why this method fails on a cloudy day or if you measure at a different time from the pole.",
      ],
      config: { startTab: "shadow" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-congruent-triangles-proofs",
    title: "Congruent Triangles & Proofs",
    teaser: "Why are bridges built from triangles, and why does one combination of sides and angles fail?",
    level: "core",
    tags: ["congruent triangles", "SSS", "SAS", "ASA", "SSA", "proof", "two-column proof", "rigidity"],
    covers: [1],
    whyLearn: [
      {
        q: "Why are bridges, cranes and roof trusses made of triangles?",
        a: "Once a triangle's three sides are fixed, its shape can't change: that's SSS congruence. A square frame can be pushed into a diamond, but a triangle stays rigid. Every truss is a chain of rigid triangles.",
      },
      {
        q: "Why doesn't Side-Side-Angle prove triangles congruent?",
        a: "Because the third side can swing like a gate and hit the base in two different places. The same two sides and a non-included angle can build two different triangles. That's why SSA isn't on the list of congruence rules.",
      },
      {
        q: "How do factories know every part is identical?",
        a: "They check the measurements that guarantee congruence (like two sides and the angle between them), not every measurement. Proof tells them which checks are enough.",
      },
    ],
    coreMath: {
      summary:
        "Two triangles are **congruent** (identical in shape and size) if any of these is true: **SSS**, all three pairs of sides are equal; **SAS**, two sides and the angle between them are equal; **ASA** (or **AAS**), two angles and a side are equal. **SSA** and **AAA** do not guarantee congruence. A **proof** is a logical argument: list each statement with a reason (given, shared side, vertically opposite angles, and so on) until you reach a congruence rule, then use it to conclude that other corresponding parts are equal.",
      formulas: [
        { label: "Congruence rules", latex: tex`\text{SSS} \qquad \text{SAS} \qquad \text{ASA} \qquad \text{AAS}` },
        { label: "Not congruence rules", latex: tex`\text{SSA (ambiguous)} \qquad \text{AAA (only similar)}` },
        { label: "Notation", latex: tex`\triangle ABC \cong \triangle DEF \;\Rightarrow\; AB = DE,\ \angle A = \angle D,\ \dots` },
      ],
      keyIdeas: [
        "In SAS the angle must be between the two sides.",
        "A shared side counts as a pair of equal sides (the reflexive property).",
        "Write congruence statements in matching order: if A ↔ D, then A comes first in both names.",
        "After proving congruence, all corresponding parts are equal (CPCTC).",
      ],
    },
    civilian: {
      title: "Guy wires on a radio tower",
      scenario:
        "A radio tower is held up by two guy wires attached 30 m up the tower and anchored 12 m from its base on opposite sides. Both triangles share the tower (side), have a 90° angle at the base (angle) and have 12 m along the ground (side): they're congruent by SAS. So both wires are the same length, ⟦\\sqrt{30^2 + 12^2} = \\sqrt{1044} \\approx 32.31⟧ m, and they pull on the tower equally, which keeps it straight.",
      figures: [
        { label: "Attachment height", value: "30 m" },
        { label: "Anchor distance", value: "12 m" },
        { label: "Each wire", value: "≈ 32.31 m" },
      ],
      takeaway: "Proving two triangles congruent proves every matching part is equal, without measuring them all.",
    },
    careers: [
      { title: "Structural Engineer", sector: "Engineering", description: "Designs trusses from congruent triangles so loads are shared evenly and the frame can't deform." },
      { title: "Quality Control Inspector", sector: "Manufacturing", description: "Uses SAS and SSS ideas to choose the minimum measurements that confirm every part matches the design." },
      { title: "Lawyer", sector: "Law", description: "Builds arguments the same way a proof works: each claim needs a reason, and the conclusion must follow logically." },
    ],
    mathInAction: {
      problem:
        "Kite ABCD has AB = AD and CB = CD. The diagonal AC is drawn.\n(a) Prove that △ABC ≅ △ADC.\n(b) Hence prove that ∠ABC = ∠ADC.\n(c) If ∠BAC = 35°, what is ∠DAC? Give a reason.",
      parts: ["Prove the triangles congruent", "Prove the angles equal", "Find ∠DAC"],
      steps: [
        { text: "Statement: AB = AD. Reason: given." },
        { text: "Statement: CB = CD. Reason: given." },
        { text: "Statement: AC = AC. Reason: common (shared) side." },
        { text: "Three pairs of equal sides.", latex: tex`\therefore\ \triangle ABC \cong \triangle ADC \quad (\text{SSS})` },
        { text: "Corresponding parts of congruent triangles are equal: ∠ABC corresponds to ∠ADC.", latex: tex`\angle ABC = \angle ADC` },
        { text: "Similarly, ∠BAC corresponds to ∠DAC, so ∠DAC = 35°. The diagonal AC bisects the angle at A." },
      ],
      answer: "(a) **△ABC ≅ △ADC by SSS** (two given sides and the shared side AC). (b) **∠ABC = ∠ADC** (corresponding parts). (c) **∠DAC = 35°**, by the same congruence.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "triangle-lab",
      title: "Triangle Lab: SSA Swing Test",
      mission: "Fix angle A and side b, then swing side a like a gate. Discover when the same SSA information builds zero, one, or two different triangles.",
      challenges: [
        "With A = 40° and b = 8, find a value of a that gives two different triangles.",
        "Find the exact value of a that gives just one right triangle. How does it relate to h = b sin A?",
        "Make a ≥ b. How many triangles now? Explain using the picture.",
        "Write one sentence explaining to a friend why SSA is not a congruence rule.",
      ],
      config: { startTab: "ssa" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-sine-cosine-law",
    title: "The Sine Law & Cosine Law",
    teaser: "Two coast guard stations spot a flare at sea: which rescue boat should go?",
    level: "core",
    tags: ["sine law", "cosine law", "oblique triangles", "acute triangles", "solving triangles", "trigonometry"],
    covers: [4],
    migratedFrom: "Sine & Cosine Laws",
    whyLearn: [
      {
        q: "How do rescuers locate a flare without going out to sea?",
        a: "Two stations a known distance apart each measure an angle to the flare. That's two angles and a side, so the sine law gives both distances. In seconds they know which boat is closer.",
      },
      {
        q: "Can a golfer carry the water hazard in one shot?",
        a: "If the tee is 210 m from the dogleg and the dogleg is 150 m from the green, with a 75° bend, the cosine law gives the direct distance: about 224 m. That tells the golfer whether to go for it.",
      },
      {
        q: "What if the triangle has no right angle?",
        a: "SOH CAH TOA only works for right triangles. The sine and cosine laws work for any triangle, which is why surveyors, pilots and engineers use them every day.",
      },
    ],
    coreMath: {
      summary:
        "In any triangle, label sides with lower-case letters opposite the angles with the same upper-case letter. The **sine law** links each side to the sine of its opposite angle; use it when you know a side and its opposite angle plus one more piece (**ASA**, **AAS**). The **cosine law** extends the Pythagorean theorem; use it when you know two sides and the angle between them (**SAS**) or all three sides (**SSS**). In Grade 10, the triangles are acute.",
      formulas: [
        { label: "Sine law", latex: tex`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}` },
        { label: "Cosine law (find a side)", latex: tex`c^2 = a^2 + b^2 - 2ab\cos C` },
        { label: "Cosine law (find an angle)", latex: tex`\cos C = \frac{a^2 + b^2 - c^2}{2ab}` },
        { label: "Angle sum", latex: tex`A + B + C = 180^\circ` },
      ],
      keyIdeas: [
        "Sine law needs a matched pair: a side and its opposite angle.",
        "Cosine law: SAS (two sides and the angle between them) or SSS.",
        "When C = 90°, ⟦\\cos C = 0⟧ and the cosine law becomes ⟦c^2 = a^2 + b^2⟧.",
        "Make sure your calculator is in degree mode, and round only at the end.",
      ],
    },
    civilian: {
      title: "The dogleg golf hole",
      scenario:
        "A golf hole bends around a pond. From the tee it's 210 m to the bend, then 150 m to the green, and the fairway turns at a 75° angle. The direct line over the water is the third side of the triangle (SAS, so cosine law): ⟦d^2 = 210^2 + 150^2 - 2(210)(150)\\cos 75^\\circ \\approx 50\\,294⟧, so ⟦d \\approx 224⟧ m. If you can't hit a ball 224 m, play it safe around the bend.",
      figures: [
        { label: "Tee to bend", value: "210 m" },
        { label: "Bend to green", value: "150 m" },
        { label: "Over the water", value: "≈ 224 m" },
      ],
      takeaway: "Two sides and the angle between them? That's a cosine law problem.",
    },
    careers: [
      { title: "Coast Guard Search & Rescue", sector: "Public Safety", description: "Triangulates distress signals from two stations with the sine law to send the closest vessel." },
      { title: "Land Surveyor", sector: "Geomatics", description: "Measures angles from known points and uses the sine and cosine laws to find property boundaries and distances across rough terrain." },
      { title: "Air Traffic Controller", sector: "Aviation", description: "Uses the cosine law to find distances between aircraft from radar bearings and ranges, maintaining safe separation." },
    ],
    mathInAction: {
      problem:
        "Two coast guard stations, A and B, are 20 km apart along a straight coastline. A distress flare is spotted at F. The angle at A between the coastline and the flare is 52°, and the angle at B is 63°.\n(a) Find ∠AFB.\n(b) Find the distance from each station to the flare.\n(c) Which station should send its boat, and how far offshore is the flare?",
      parts: ["Angle at the flare", "Distances to each station", "Which boat, and how far offshore"],
      steps: [
        { text: "Angles in a triangle add to 180°.", latex: tex`\angle F = 180^\circ - 52^\circ - 63^\circ = 65^\circ` },
        { text: "Now side AB = 20 km is opposite ∠F: a matched pair. Use the sine law. AF is opposite ∠B.", latex: tex`\frac{AF}{\sin 63^\circ} = \frac{20}{\sin 65^\circ} \Rightarrow AF = \frac{20\sin 63^\circ}{\sin 65^\circ} \approx 19.66 \text{ km}` },
        { text: "BF is opposite ∠A.", latex: tex`BF = \frac{20\sin 52^\circ}{\sin 65^\circ} \approx 17.39 \text{ km}` },
        { text: "Station B is closer. The distance offshore is the perpendicular height of the triangle.", latex: tex`AF\sin 52^\circ \approx 19.66 \times 0.788 \approx 15.49 \text{ km}` },
      ],
      answer: "(a) **65°**. (b) AF ≈ **19.66 km**, BF ≈ **17.39 km**. (c) **Station B** sends its boat; the flare is about **15.5 km** offshore.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "triangle-lab",
      title: "Triangle Lab: Sine Law Rescue",
      mission: "Two stations measure angles to a flare. Use the sine law to find each distance and send the closer boat.",
      challenges: [
        "Set the worked solution's values (20 km, 52°, 63°). Do the distances match?",
        "Find angles where both stations are exactly the same distance from the flare. What kind of triangle is that?",
        "Push both angles up toward 85°. What happens to the distances to the flare, and why do the two sightlines become almost parallel?",
        "Predict, before checking: if you increase the angle at A only, which distance changes more?",
      ],
      config: { startTab: "sine" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-trig-applications-surveying-navigation",
    title: "Trig Applications: Surveying & Navigation",
    teaser: "How do you measure the width of a river without getting your feet wet?",
    level: "core",
    tags: ["surveying", "navigation", "bearings", "sine law", "cosine law", "applications", "multi-step problems"],
    covers: [5],
    whyLearn: [
      {
        q: "How do surveyors measure a river they can't cross?",
        a: "They mark two points on their bank a known distance apart and measure the angles to a tree on the far bank. The sine law gives the distance to the tree, and one more step gives the river's width.",
      },
      {
        q: "How does a sailor get home after zig-zagging?",
        a: "Every leg of the trip is a side of a triangle. Knowing two legs and the angle between them, the cosine law gives the straight-line distance home and the sine law gives the direction to steer.",
      },
      {
        q: "What does a bearing like 060° actually mean?",
        a: "A direction measured clockwise from north, written with three digits: 060° is east-northeast, 180° is due south. Ships, planes and search teams all navigate with bearings.",
      },
    ],
    coreMath: {
      summary:
        "Real problems usually need more than one step. **Sketch** the situation and label what you know. Split it into triangles. Choose the right tool for each: right triangle → primary trig ratios; a side and its opposite angle → **sine law**; SAS or SSS → **cosine law**. A **bearing** is an angle measured clockwise from north (000° to 360°). To work with bearings, draw a north line at each point and use parallel-line angle rules to find the angles inside the triangle.",
      formulas: [
        { label: "Choosing a tool", latex: tex`\text{right } \triangle: \text{SOH CAH TOA} \quad \text{ASA/AAS: sine law} \quad \text{SAS/SSS: cosine law}` },
        { label: "Height of a triangle from a side and an angle", latex: tex`h = b\sin A` },
        { label: "Bearing of the return trip", latex: tex`\text{back bearing} = \text{bearing} \pm 180^\circ` },
      ],
      keyIdeas: [
        "Always draw a labelled diagram first. Most errors come from the wrong angle.",
        "Keep unrounded values in your calculator between steps.",
        "North lines at different points are parallel: use alternate and co-interior angles.",
        "Check that your answer makes sense: the longest side is opposite the largest angle.",
      ],
    },
    civilian: {
      title: "How wide is the river?",
      scenario:
        "On a canoe trip you want to know how wide the river is. You place stakes A and B 50 m apart along the bank and sight a tree C on the far bank: ∠A = 70° and ∠B = 60°, so ∠C = 50°. Sine law: ⟦AC = \\frac{50\\sin 60^\\circ}{\\sin 50^\\circ} \\approx 56.53⟧ m. The river's width is the perpendicular distance from C to your bank: ⟦56.53 \\sin 70^\\circ \\approx 53.1⟧ m. That's too far to throw a rope, so plan on paddling.",
      figures: [
        { label: "Baseline", value: "50 m" },
        { label: "Angles", value: "70° and 60°" },
        { label: "River width", value: "≈ 53.1 m" },
      ],
      takeaway: "A baseline and two angles let you measure distances you can't walk.",
    },
    careers: [
      { title: "Land Surveyor", sector: "Geomatics", description: "Measures across rivers, highways and property lines with baselines and angles, then computes distances with the sine and cosine laws." },
      { title: "Ship's Navigator", sector: "Marine", description: "Plots courses as legs on bearings and computes distance and bearing to port, checking GPS against trigonometry." },
      { title: "Search & Rescue Coordinator", sector: "Public Safety", description: "Plans search patterns and computes where teams are from their reported bearings and distances." },
    ],
    mathInAction: {
      problem:
        "A sailboat leaves the harbour and sails 12 km on a bearing of 060°. It then turns and sails 8 km on a bearing of 170°.\n(a) Find the angle between the two legs at the turning point.\n(b) How far is the boat from the harbour?\n(c) Find the bearing of the boat from the harbour.",
      parts: ["Angle at the turn", "Distance from the harbour", "Bearing from the harbour"],
      steps: [
        { text: "At the turning point, the back bearing to the harbour is ⟦060^\\circ + 180^\\circ = 240^\\circ⟧. The new heading is 170°. The angle between them is the interior angle of the triangle.", latex: tex`240^\circ - 170^\circ = 70^\circ` },
        { text: "Two sides and the included angle (SAS): use the cosine law.", latex: tex`d^2 = 12^2 + 8^2 - 2(12)(8)\cos 70^\circ \approx 208 - 65.67 = 142.33` },
        { text: "Take the square root.", latex: tex`d \approx 11.93 \text{ km}` },
        { text: "Find the angle at the harbour, opposite the 8 km side, with the sine law.", latex: tex`\sin H = \frac{8\sin 70^\circ}{11.93} \approx 0.630 \Rightarrow H \approx 39.1^\circ` },
        { text: "The boat turned clockwise, so add this angle to the first bearing.", latex: tex`060^\circ + 39.1^\circ \approx 099^\circ` },
      ],
      answer: "(a) **70°**. (b) About **11.93 km**. (c) A bearing of about **099°** from the harbour.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "triangle-lab",
      title: "Triangle Lab: Cosine Law Sailing",
      mission: "Plan a two-leg sailing trip. Change the leg lengths and the angle between them, then use the cosine law to find the distance and bearing back to the harbour.",
      challenges: [
        "Set 12 km, 8 km and 70°. Do the distance and bearing match the worked solution?",
        "Find the angle between the legs that puts the boat exactly 15 km from the harbour.",
        "Set the angle to 90°. Which simpler rule could you have used, and why?",
        "Plan a route where both legs are 10 km and the boat ends exactly 10 km from the harbour. What triangle is it?",
      ],
      config: { startTab: "cosine" },
    },
  },
]
