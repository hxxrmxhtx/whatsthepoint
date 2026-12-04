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
        "Lower the airspeed to 150 km/h, then raise the wind above 150 km/h. Why can no heading track due north now? What does sin α > 1 mean physically?",
      ],
      config: { windSpeed: 80, windFromDeg: 270, airspeed: 400 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-dot-product",
    title: "The Dot Product: Angles, Projections & Work",
    teaser: "Why does pulling a sled at an angle waste some of your effort?",
    level: "core",
    tags: ["dot product", "angle between vectors", "projection", "work", "perpendicular vectors", "scalar product"],
    covers: [3],
    whyLearn: [
      {
        q: "Why does pulling a sled at an angle waste effort?",
        a: "Only the part of your force along the ground moves the sled. Pulling 50 N at 30° over 20 m does ⟦50 \\times 20 \\times \\cos 30^\\circ \\approx 866⟧ J of work, not 1000 J.",
      },
      {
        q: "How can you tell if two vectors are perpendicular?",
        a: "Their dot product is 0. Engineers and game developers use this test constantly, from checking right angles in designs to lighting calculations in 3D graphics.",
      },
      {
        q: "What's a projection?",
        a: "The shadow one vector casts on another. It answers questions like “how much of the wind is a headwind?” or “how much of this force acts along the ramp?”",
      },
    ],
    coreMath: {
      summary:
        "The **dot product** of ⟦\\vec{u} = [u_1, u_2, u_3]⟧ and ⟦\\vec{v} = [v_1, v_2, v_3]⟧ is the scalar ⟦\\vec{u}\\cdot\\vec{v} = u_1v_1 + u_2v_2 + u_3v_3 = |\\vec{u}||\\vec{v}|\\cos\\theta⟧. It gives the **angle** between vectors, tests for **perpendicularity** (⟦\\vec{u}\\cdot\\vec{v} = 0⟧), and computes **work** ⟦W = \\vec{F}\\cdot\\vec{d}⟧. The **vector projection** of ⟦\\vec{u}⟧ onto ⟦\\vec{v}⟧ is ⟦\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{v}|^2}\\vec{v}⟧.",
      formulas: [
        { label: "Dot product", latex: tex`\vec{u}\cdot\vec{v} = u_1v_1 + u_2v_2 + u_3v_3 = |\vec{u}||\vec{v}|\cos\theta` },
        { label: "Angle", latex: tex`\cos\theta = \frac{\vec{u}\cdot\vec{v}}{|\vec{u}||\vec{v}|}` },
        { label: "Projection and work", latex: tex`\text{proj}_{\vec{v}}\vec{u} = \frac{\vec{u}\cdot\vec{v}}{|\vec{v}|^2}\vec{v} \qquad W = \vec{F}\cdot\vec{d}` },
      ],
      keyIdeas: [
        "The dot product is a number, not a vector.",
        "Positive dot product: angle < 90°; zero: 90°; negative: > 90°.",
        "Work is measured in joules (N·m) and can be negative.",
        "The scalar projection ⟦\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{v}|}⟧ is the projection's signed length.",
      ],
    },
    civilian: {
      title: "Pulling a sled",
      scenario:
        "You pull a toboggan 20 m across flat snow with a rope at 30° above the ground and a force of 50 N. Work ⟦= |\\vec{F}||\\vec{d}|\\cos 30^\\circ = 50 \\times 20 \\times 0.866 \\approx 866⟧ J. In components, ⟦\\vec{F} = [43.3, 25]⟧ and ⟦\\vec{d} = [20, 0]⟧, so ⟦\\vec{F}\\cdot\\vec{d} = 866⟧ J. The vertical 25 N lifts the front of the sled slightly but does no work moving it forward.",
      figures: [
        { label: "Force", value: "50 N at 30°" },
        { label: "Distance", value: "20 m" },
        { label: "Work", value: "≈ 866 J" },
      ],
      takeaway: "The dot product keeps only the part of one vector that lines up with another.",
    },
    careers: [
      { title: "Mechanical Engineer", sector: "Engineering", description: "Calculates work, power and force components along machine parts with dot products." },
      { title: "3D Graphics Programmer", sector: "Games & Film", description: "Uses dot products of surface normals and light directions to shade objects realistically." },
      { title: "Sailing Navigator", sector: "Marine", description: "Projects wind and current vectors onto the boat's heading to find the useful push." },
    ],
    mathInAction: {
      problem:
        "Let ⟦\\vec{u} = [3, -1, 2]⟧ and ⟦\\vec{v} = [1, 4, 2]⟧.\n(a) Find ⟦\\vec{u}\\cdot\\vec{v}⟧ and the angle between them.\n(b) Find the vector projection of ⟦\\vec{u}⟧ onto ⟦\\vec{v}⟧.\n(c) A force ⟦\\vec{F} = [10, 5, 0]⟧ N moves an object along ⟦\\vec{d} = [4, 0, 3]⟧ m. Find the work done.",
      parts: ["Dot product and angle", "Projection", "Work"],
      steps: [
        { text: "(a)", latex: tex`\vec{u}\cdot\vec{v} = 3 - 4 + 4 = 3,\quad |\vec{u}| = \sqrt{14},\ |\vec{v}| = \sqrt{21}` },
        { text: "Angle.", latex: tex`\cos\theta = \frac{3}{\sqrt{294}} \approx 0.175 \Rightarrow \theta \approx 79.9^\circ` },
        { text: "(b)", latex: tex`\text{proj}_{\vec{v}}\vec{u} = \frac{3}{21}[1, 4, 2] = \left[\tfrac{1}{7}, \tfrac{4}{7}, \tfrac{2}{7}\right]` },
        { text: "(c)", latex: tex`W = 10(4) + 5(0) + 0(3) = 40 \text{ J}` },
      ],
      answer: "(a) **3**, **θ ≈ 79.9°**. (b) **[1/7, 4/7, 2/7]**. (c) **40 J**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "vector-product-lab",
      title: "Vector Product Lab: Work",
      mission: "Change the pulling force, the angle and the distance. Watch the projection of the force onto the displacement, which is the only part that does work.",
      challenges: [
        "Set 50 N, 30° and 20 m. Is the work about 866 J?",
        "Find the angle where the work is exactly 0. Explain using cos θ.",
        "Set the angle to 120°. What does negative work mean?",
        "Find the angle that does half the work of pulling straight along the ground.",
      ],
      config: { startTab: "dot" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-cross-product",
    title: "The Cross Product: Torque & Area",
    teaser: "Why is it easier to loosen a lug nut with a longer wrench?",
    level: "core",
    tags: ["cross product", "torque", "area of parallelogram", "right-hand rule", "perpendicular vector", "vector product"],
    covers: [4],
    migratedFrom: "Cross Product & Torque",
    whyLearn: [
      {
        q: "Why does a longer wrench make loosening easier?",
        a: "Torque is ⟦\\vec{\\tau} = \\vec{r}\\times\\vec{F}⟧, with size ⟦|\\vec{r}||\\vec{F}|\\sin\\theta⟧. Doubling the wrench length doubles the torque for the same push. Car lug nuts typically need roughly 100 to 140 N·m.",
      },
      {
        q: "How do you find a vector perpendicular to two others?",
        a: "Their cross product. It's how 3D software finds the direction a surface faces, and how engineers find the axis of a rotation.",
      },
      {
        q: "What does the size of a cross product mean?",
        a: "The area of the parallelogram the two vectors span. Half of it gives the area of a triangle in 3D.",
      },
    ],
    coreMath: {
      summary:
        "The **cross product** of ⟦\\vec{u}⟧ and ⟦\\vec{v}⟧ in 3D is the vector ⟦\\vec{u}\\times\\vec{v} = [u_2v_3 - u_3v_2,\\ u_3v_1 - u_1v_3,\\ u_1v_2 - u_2v_1]⟧. It is **perpendicular** to both, its direction follows the **right-hand rule**, and its **magnitude** is ⟦|\\vec{u}||\\vec{v}|\\sin\\theta⟧, the area of the parallelogram formed by the two vectors. **Torque** is ⟦\\vec{\\tau} = \\vec{r}\\times\\vec{F}⟧.",
      formulas: [
        { label: "Components", latex: tex`\vec{u}\times\vec{v} = [u_2v_3 - u_3v_2,\ u_3v_1 - u_1v_3,\ u_1v_2 - u_2v_1]` },
        { label: "Magnitude", latex: tex`|\vec{u}\times\vec{v}| = |\vec{u}||\vec{v}|\sin\theta = \text{area of parallelogram}` },
        { label: "Torque", latex: tex`|\vec{\tau}| = |\vec{r}||\vec{F}|\sin\theta` },
      ],
      keyIdeas: [
        "The cross product only exists in 3D (2D vectors use z = 0).",
        "⟦\\vec{v}\\times\\vec{u} = -(\\vec{u}\\times\\vec{v})⟧: order matters.",
        "Parallel vectors have cross product ⟦\\vec{0}⟧.",
        "Check your answer: it must dot to 0 with both original vectors.",
      ],
    },
    civilian: {
      title: "Changing a tire",
      scenario:
        "A car's lug nuts need roughly 110 N·m to loosen. With a 0.3 m wrench pushed at 90°, you'd need ⟦\\frac{110}{0.3} \\approx 367⟧ N, a hard push. A 0.4 m wrench cuts that to 275 N. Push at 60° instead of 90° and the torque drops by a factor of ⟦\\sin 60^\\circ \\approx 0.87⟧. With a 0.3 m wrench and 200 N at 90°, you get 60 N·m; at 60°, about 52 N·m.",
      figures: [
        { label: "Needed", value: "≈ 110 N·m" },
        { label: "0.4 m wrench at 90°", value: "275 N push" },
        { label: "0.3 m, 200 N, 60°", value: "≈ 52 N·m" },
      ],
      takeaway: "Torque grows with lever length and with how close the push is to perpendicular.",
    },
    careers: [
      { title: "Automotive Technician", sector: "Skilled Trades", description: "Tightens bolts to specified torques using torque wrenches calibrated with r × F." },
      { title: "Robotics Engineer", sector: "Robotics", description: "Computes torques at robot joints to choose motors strong enough to lift loads." },
      { title: "3D Modelling Developer", sector: "Software", description: "Uses cross products to find surface normals for lighting, collisions and printing." },
    ],
    mathInAction: {
      problem:
        "Let ⟦\\vec{u} = [2, 1, -1]⟧ and ⟦\\vec{v} = [1, 3, 2]⟧.\n(a) Find ⟦\\vec{u}\\times\\vec{v}⟧ and verify it's perpendicular to both.\n(b) Find the area of the parallelogram and the triangle they determine.\n(c) A 0.3 m wrench is pushed with 200 N at 60° to the handle. Find the torque.",
      parts: ["Cross product", "Areas", "Torque"],
      steps: [
        { text: "(a)", latex: tex`\vec{u}\times\vec{v} = [(1)(2) - (-1)(3),\ (-1)(1) - (2)(2),\ (2)(3) - (1)(1)] = [5, -5, 5]` },
        { text: "Check.", latex: tex`[5, -5, 5]\cdot[2, 1, -1] = 0,\quad [5, -5, 5]\cdot[1, 3, 2] = 0 \ \checkmark` },
        { text: "(b)", latex: tex`|[5, -5, 5]| = 5\sqrt{3} \approx 8.66 \text{ (parallelogram)},\quad \tfrac{5\sqrt{3}}{2} \approx 4.33 \text{ (triangle)}` },
        { text: "(c)", latex: tex`|\vec{\tau}| = 0.3(200)\sin 60^\circ \approx 52.0 \text{ N·m}` },
      ],
      answer: "(a) **[5, −5, 5]**, perpendicular to both ✓. (b) **5√3 ≈ 8.66** and **≈ 4.33** square units. (c) **≈ 52.0 N·m**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "vector-product-lab",
      title: "Vector Product Lab: Torque",
      mission: "Change the wrench length, push force and angle. The shaded parallelogram's area is the torque, and the symbol shows whether the torque points out of or into the page.",
      challenges: [
        "Set 0.3 m, 200 N, 90°. Is the torque 60 N·m?",
        "Keep the force at 200 N. Find a wrench length and angle that give 110 N·m.",
        "Set the angle to 0°. Why is there no torque, and what happens to the parallelogram?",
        "Compare 30° and 150°. Same size torque? Explain with sin θ.",
      ],
      config: { startTab: "cross" },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-vector-product-properties",
    title: "Properties of Dot & Cross Products (Triple Product)",
    teaser: "How do video games decide which surfaces you can't see?",
    level: "core",
    tags: ["properties of vectors", "commutative", "anti-commutative", "triple scalar product", "volume", "back-face culling"],
    covers: [5],
    whyLearn: [
      {
        q: "How does a game skip drawing surfaces facing away from you?",
        a: "It takes the dot product of each surface's normal (found with a cross product) and the direction to the camera. If it's negative, the surface faces away and isn't drawn, saving huge amounts of work.",
      },
      {
        q: "Does order matter when multiplying vectors?",
        a: "For the dot product, no: ⟦\\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u}⟧. For the cross product, yes: swapping the order flips the direction.",
      },
      {
        q: "How can you find the volume of a slanted box?",
        a: "The triple scalar product ⟦|(\\vec{u}\\times\\vec{v})\\cdot\\vec{w}|⟧ gives the volume of the parallelepiped built on three edge vectors.",
      },
    ],
    coreMath: {
      summary:
        "**Dot product properties**: commutative (⟦\\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u}⟧), distributive, and ⟦\\vec{u}\\cdot\\vec{u} = |\\vec{u}|^2⟧. **Cross product properties**: anti-commutative (⟦\\vec{v}\\times\\vec{u} = -\\vec{u}\\times\\vec{v}⟧), distributive, ⟦\\vec{u}\\times\\vec{u} = \\vec{0}⟧, and ⟦\\vec{u}\\times\\vec{v}⟧ is perpendicular to both. The **triple scalar product** ⟦(\\vec{u}\\times\\vec{v})\\cdot\\vec{w}⟧ gives the volume of the parallelepiped (in absolute value); if it's 0, the three vectors are coplanar.",
      formulas: [
        { label: "Dot product", latex: tex`\vec{u}\cdot\vec{v} = \vec{v}\cdot\vec{u},\quad \vec{u}\cdot(\vec{v} + \vec{w}) = \vec{u}\cdot\vec{v} + \vec{u}\cdot\vec{w},\quad \vec{u}\cdot\vec{u} = |\vec{u}|^2` },
        { label: "Cross product", latex: tex`\vec{v}\times\vec{u} = -(\vec{u}\times\vec{v}),\quad \vec{u}\times\vec{u} = \vec{0}` },
        { label: "Triple scalar product", latex: tex`V = |(\vec{u}\times\vec{v})\cdot\vec{w}|` },
      ],
      keyIdeas: [
        "The cross product isn't associative: ⟦(\\vec{u}\\times\\vec{v})\\times\\vec{w} \\ne \\vec{u}\\times(\\vec{v}\\times\\vec{w})⟧ in general.",
        "A zero triple product means the three vectors lie in one plane.",
        "Properties let you simplify vector expressions before computing.",
        "Normals from cross products depend on order; graphics engines use a consistent winding.",
      ],
    },
    civilian: {
      title: "Hidden surfaces in a video game",
      scenario:
        "A triangle in a 3D game has edge vectors ⟦\\vec{u} = [2, 1, -1]⟧ and ⟦\\vec{v} = [1, 3, 2]⟧. Its normal is ⟦\\vec{n} = \\vec{u}\\times\\vec{v} = [5, -5, 5]⟧. If the direction from the triangle to the camera is ⟦\\vec{c} = [0, 1, 4]⟧, then ⟦\\vec{n}\\cdot\\vec{c} = 0 - 5 + 20 = 15 > 0⟧: the triangle faces the camera and is drawn. If the camera moved so the dot product became negative, the engine would skip it.",
      figures: [
        { label: "Normal", value: "[5, −5, 5]" },
        { label: "n · c", value: "15 > 0 (visible)" },
        { label: "Also", value: "volume of parallelepiped = 15" },
      ],
      takeaway: "Cross products find directions; dot products compare them.",
    },
    careers: [
      { title: "Game Engine Developer", sector: "Entertainment", description: "Uses normals and dot products for culling, lighting and collision detection in real time." },
      { title: "Crystallographer", sector: "Science", description: "Computes unit-cell volumes of crystals with the triple scalar product." },
      { title: "Surveyor", sector: "Geomatics", description: "Checks whether measured points are coplanar and computes 3D volumes for earthworks." },
    ],
    mathInAction: {
      problem:
        "Let ⟦\\vec{u} = [2, 1, -1]⟧, ⟦\\vec{v} = [1, 3, 2]⟧ and ⟦\\vec{w} = [0, 1, 4]⟧.\n(a) Find ⟦\\vec{v}\\times\\vec{u}⟧ using a property, without recomputing.\n(b) Find the volume of the parallelepiped determined by the three vectors.\n(c) Show that ⟦\\vec{u}\\cdot\\vec{u} = |\\vec{u}|^2⟧.",
      parts: ["Anti-commutativity", "Triple scalar product", "Dot with itself"],
      steps: [
        { text: "(a) ⟦\\vec{u}\\times\\vec{v} = [5, -5, 5]⟧, so", latex: tex`\vec{v}\times\vec{u} = -[5, -5, 5] = [-5, 5, -5]` },
        { text: "(b)", latex: tex`(\vec{u}\times\vec{v})\cdot\vec{w} = [5, -5, 5]\cdot[0, 1, 4] = 0 - 5 + 20 = 15` },
        { text: "The volume is |15| = 15 cubic units." },
        { text: "(c)", latex: tex`\vec{u}\cdot\vec{u} = 4 + 1 + 1 = 6 = \left(\sqrt{6}\right)^2 = |\vec{u}|^2 \ \checkmark` },
      ],
      answer: "(a) **[−5, 5, −5]**. (b) **15 cubic units**. (c) Both equal **6** ✓.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "GeoGebra",
      title: "GeoGebra 3D: Cross Product Builder",
      url: "https://www.geogebra.org/3d",
      mission: "Build vectors in GeoGebra's 3D calculator, compute their cross product, and rotate the view to see that it sticks straight out of the plane of the other two.",
      challenges: [
        "Type u = Vector((2, 1, -1)) and v = Vector((1, 3, 2)), then w = Cross(u, v). Rotate the view: is w perpendicular to both?",
        "Type Cross(v, u). How does it compare with w?",
        "Type Dot(w, u) and Dot(w, v). What do you get, and why?",
        "Type Dot(Cross(u, v), Vector((0, 1, 4))). Is the parallelepiped volume 15?",
      ],
      timeEstimate: "10–15 min",
    },
  },
]
