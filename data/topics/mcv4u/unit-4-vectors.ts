import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcv4uUnit4Topics: Topic[] = [
  {
    id: "mcv4u-vector-addition-resultants",
    title: "Vector Addition, Components & Resultants",
    teaser: "Why do pilots land in a crosswind with the plane's nose pointed AWAY from the runway?",
    level: "core",
    tags: ["vectors", "resultant", "components", "magnitude", "direction", "bearings", "velocity", "crosswind", "tip-to-tail"],
    covers: [0, 1, 2],
    whyLearn: [
      {
        q: "Why do planes “crab” sideways when landing in a crosswind?",
        a: "Ground velocity = air velocity + wind velocity. To track straight down the runway, the pilot points the nose into the wind so the sideways components cancel.",
      },
      {
        q: "How does a ferry cross a river current to land at the dock directly opposite?",
        a: "The captain aims upstream at the angle where the boat's upstream component exactly cancels the current. It's the same vector sum, on water.",
      },
      {
        q: "How do structural engineers know a bridge cable won't snap?",
        a: "Every force on a joint is a vector. For the bridge to stand still, the vector sum must be zero (equilibrium). Components show exactly how much tension each cable carries.",
      },
    ],
    coreMath: {
      summary:
        "A **vector** has both **magnitude** and **direction**. Add vectors geometrically **tip-to-tail**: the **resultant** runs from the first tail to the last tip. Algebraically, break each vector into **components** and add component-wise. Navigation uses **bearings** measured clockwise from north, so a vector of magnitude ⟦v⟧ on bearing ⟦\\theta⟧ has components ⟦(v\\sin\\theta,\\ v\\cos\\theta)⟧ (east, north).",
      formulas: [
        { label: "Component form & addition", latex: tex`\vec{a} = [a_1, a_2],\ \ \vec{b} = [b_1, b_2] \;\Rightarrow\; \vec{a} + \vec{b} = [a_1 + b_1,\ a_2 + b_2]` },
        { label: "Magnitude", latex: tex`|\vec{r}| = \sqrt{r_1^2 + r_2^2}` },
        { label: "Bearing to components (east, north)", latex: tex`\vec{v} = [\,v\sin\theta,\ v\cos\theta\,]` },
        { label: "Cosine law for two vectors", latex: tex`|\vec{a} + \vec{b}|^2 = |\vec{a}|^2 + |\vec{b}|^2 - 2|\vec{a}||\vec{b}|\cos\phi` },
        { label: "Crosswind correction", latex: tex`\sin\alpha = \frac{\text{crosswind component}}{\text{airspeed}}` },
      ],
      keyIdeas: [
        "Wind is described by where it blows **from**: a 270° (west) wind pushes you **east**.",
        "Heading = where the nose points. Track = where you actually go (the resultant).",
        "Scalar multiplication stretches a vector: ⟦2\\vec{v}⟧ has double the length, same direction.",
        "Equilibrium: forces sum to the zero vector ⟦\\vec{0}⟧.",
      ],
    },
    civilian: {
      title: "Paddling across the Ottawa River",
      scenario:
        "You can paddle a canoe at 4 km/h in still water. The river flows east at 1.5 km/h and is 600 m wide. If you aim straight across (north), your resultant is ⟦[1.5, 4]⟧: speed ⟦\\sqrt{1.5^2 + 4^2} \\approx 4.27⟧ km/h, but you drift ⟦0.6 \\times \\tfrac{1.5}{4} = 0.225⟧ km = **225 m** downstream. To land directly opposite, aim upstream by ⟦\\alpha = \\sin^{-1}(1.5/4) \\approx 22°⟧. You arrive on target, but your cross-river speed drops to ⟦4\\cos 22° \\approx 3.71⟧ km/h, and the crossing takes about 9.7 min instead of 9.",
      figures: [
        { label: "Aim straight: drift", value: "225 m downstream" },
        { label: "Correction angle", value: "≈ 22° upstream" },
        { label: "Crossing time", value: "≈ 9.7 min" },
      ],
      takeaway: "Pointing at your destination isn't the same as going there. Vectors tell you where to aim.",
    },
    careers: [
      { title: "Airline / Bush Pilot", sector: "Aviation", description: "Computes wind-correction angles and ground speed with vector components for every leg, which is critical on Northern Ontario routes with strong winds." },
      { title: "Structural Engineer", sector: "Engineering", description: "Resolves forces into components at every joint of bridges and towers, ensuring the vector sum is zero so the structure stays in equilibrium." },
      { title: "Video Game Physics Developer", sector: "Entertainment", description: "Adds velocity, gravity and wind vectors every frame to move characters and projectiles realistically." },
      { title: "Marine Navigator", sector: "Shipping", description: "Corrects ship headings for currents and wind using vector triangles, as on Great Lakes freighters." },
    ],
    mathInAction: {
      problem:
        "A plane has an airspeed of 400 km/h and must fly to an airport 450 km due north. A wind blows from the west (bearing 270°) at 80 km/h. (a) If the pilot heads due north, find the plane's ground speed and actual track. (b) What heading must the pilot fly to track due north? (c) What is the ground speed on that heading, and how long does the trip take?",
      parts: ["Ground velocity heading north", "Corrected heading", "Ground speed and flight time"],
      steps: [
        { text: "Components (east, north). Air: heading 000° → ⟦[0, 400]⟧. Wind from 270° blows toward 090° → ⟦[80, 0]⟧.", latex: tex`\vec{r} = [0, 400] + [80, 0] = [80, 400]` },
        { text: "Magnitude and direction of the resultant.", latex: tex`|\vec{r}| = \sqrt{80^2 + 400^2} \approx 407.9\ \text{km/h}, \qquad \theta = \tan^{-1}\!\left(\tfrac{80}{400}\right) \approx 11.3^\circ` },
        { text: "So the track is about 011° (drifting east). To cancel the 80 km/h east component, point the nose west of north by ⟦\\alpha⟧.", latex: tex`400\sin\alpha = 80 \Rightarrow \alpha = \sin^{-1}(0.2) \approx 11.5^\circ` },
        { text: "Heading ≈ 360° − 11.5° = 348.5°. The north component is now:", latex: tex`400\cos 11.5^\circ \approx 391.9\ \text{km/h}` },
        { text: "Flight time = distance ÷ ground speed.", latex: tex`t = \frac{450}{391.9} \approx 1.148\ \text{h} \approx 1\ \text{h}\ 9\ \text{min}` },
      ],
      answer: "(a) ≈ **407.9 km/h on a track of 011°**; (b) heading ≈ **348.5°**; (c) ground speed ≈ **391.9 km/h**, flight time ≈ **1 h 9 min**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "vector-crosswind-sim",
      title: "Crosswind Landing Simulator",
      mission: "Land on a runway 450 km due north with a strong west wind. Adjust your heading until the resultant ground velocity r points exactly north, then hit Fly it.",
      challenges: [
        "Point the nose due north and fly. How far east do you miss by? Check with the drift you'd predict from the components.",
        "Find the heading that lands you. Compare with α = sin⁻¹(80/400).",
        "Change the wind to blow FROM 045° (a northeast headwind). What happens to ground speed and to the correction?",
        "Find a wind speed so strong that no heading can track due north. What does sin α > 1 mean physically?",
      ],
      config: { windSpeed: 80, windFromDeg: 270, airspeed: 400 },
    },
  },
]
