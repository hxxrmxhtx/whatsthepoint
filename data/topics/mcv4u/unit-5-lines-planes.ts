import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mcv4uUnit5Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-equations-of-lines",
    title: "Equations of Lines in 2D & 3D",
    teaser: "How does an air-traffic computer describe a drone's straight flight path?",
    level: "core",
    tags: ["vector equation", "parametric equations", "symmetric equations", "lines in 3D", "direction vector", "flight paths"],
    covers: [0],
    whyLearn: [
      {
        q: "How do you describe a straight path in 3D?",
        a: "With a starting point and a direction vector: ⟦\\vec{r} = \\vec{r}_0 + t\\vec{m}⟧. A drone leaving (2, 1, 0) with velocity [3, 4, 2] per minute is at (17, 21, 10) after 5 minutes.",
      },
      {
        q: "Why not just use y = mx + b?",
        a: "Slope-intercept form only works in 2D. In 3D, a line has no single slope, but it always has a direction vector.",
      },
      {
        q: "What does the parameter t mean?",
        a: "Often it's time. Each value of t gives one point on the line, so the same equation tells you where an object is at any moment.",
      },
    ],
    coreMath: {
      summary:
        "A line through point ⟦P_0(x_0, y_0, z_0)⟧ with **direction vector** ⟦\\vec{m} = [a, b, c]⟧ has a **vector equation** ⟦\\vec{r} = [x_0, y_0, z_0] + t[a, b, c]⟧, **parametric equations** ⟦x = x_0 + at,\\ y = y_0 + bt,\\ z = z_0 + ct⟧, and **symmetric equations** ⟦\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}⟧ (when a, b, c ≠ 0). A direction vector through two points A and B is ⟦\\overrightarrow{AB}⟧. A point lies on the line if one value of t satisfies all three parametric equations.",
      formulas: [
        { label: "Vector form", latex: tex`\vec{r} = \vec{r}_0 + t\vec{m},\quad t \in \mathbb{R}` },
        { label: "Parametric form", latex: tex`x = x_0 + at,\quad y = y_0 + bt,\quad z = z_0 + ct` },
        { label: "Symmetric form", latex: tex`\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c}` },
      ],
      keyIdeas: [
        "A line's equations aren't unique: any point and any parallel direction vector work.",
        "Parallel lines have scalar-multiple direction vectors.",
        "To test a point, solve for t in one equation and check the others.",
        "In 2D, the normal [A, B] of Ax + By + C = 0 is perpendicular to the direction.",
      ],
    },
    civilian: {
      title: "A drone's delivery route",
      scenario:
        "A delivery drone takes off from a rooftop pad at (2, 1, 0) (in hundreds of metres) and flies in a straight line with velocity [3, 4, 2] hundred metres per minute. Its position after t minutes is ⟦\\vec{r} = [2, 1, 0] + t[3, 4, 2]⟧. After 5 minutes it's at (17, 21, 10): 1.7 km east, 2.1 km north and 1 km up. Its speed is ⟦|[3, 4, 2]| = \\sqrt{29} \\approx 5.39⟧ hundred metres per minute, about 32 km/h.",
      figures: [
        { label: "Start", value: "(2, 1, 0)" },
        { label: "Direction", value: "[3, 4, 2] per min" },
        { label: "At t = 5", value: "(17, 21, 10)" },
      ],
      takeaway: "A point plus a direction vector describes any straight path in 3D.",
    },
    careers: [
      { title: "Air Traffic Systems Engineer", sector: "Aviation", description: "Models flight paths as 3D lines to predict and prevent conflicts between aircraft." },
      { title: "Game Developer", sector: "Entertainment", description: "Casts rays (lines in 3D) to detect what a player is aiming at or what a camera can see." },
      { title: "CNC Programmer", sector: "Manufacturing", description: "Writes tool paths as parametric lines so cutting tools move precisely through 3D space." },
    ],
    mathInAction: {
      problem:
        "A line passes through A(1, −2, 3) and B(4, 0, −1).\n(a) Write its vector, parametric and symmetric equations.\n(b) Is the point (7, 2, −5) on the line?\n(c) Is the point (2, 1, 1) on the line?",
      parts: ["Equations", "Point test 1", "Point test 2"],
      steps: [
        { text: "(a) Direction vector ⟦\\overrightarrow{AB} = [3, 2, -4]⟧.", latex: tex`\vec{r} = [1, -2, 3] + t[3, 2, -4]` },
        { text: "Parametric and symmetric forms.", latex: tex`x = 1 + 3t,\ y = -2 + 2t,\ z = 3 - 4t \qquad \frac{x - 1}{3} = \frac{y + 2}{2} = \frac{z - 3}{-4}` },
        { text: "(b) From x: 7 = 1 + 3t gives t = 2. Check: y = −2 + 4 = 2 ✓, z = 3 − 8 = −5 ✓. On the line." },
        { text: "(c) From x: t = 1/3. Then y = −2 + 2/3 = −4/3 ≠ 1. Not on the line." },
      ],
      answer: "(a) **r = [1, −2, 3] + t[3, 2, −4]**; parametric and symmetric forms as shown. (b) **Yes** (t = 2). (c) **No**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "GeoGebra",
      title: "GeoGebra 3D: Flight Path Plotter",
      url: "https://www.geogebra.org/3d",
      mission: "Plot a 3D line from a point and a direction vector, then test which points lie on it by rotating the view and checking parameters.",
      challenges: [
        "Type Line((1, -2, 3), (4, 0, -1)). Rotate the view to see the line in 3D.",
        "Type the point (7, 2, -5). Does it sit on the line? Confirm with t = 2.",
        "Plot the drone path Curve(2 + 3t, 1 + 4t, 2t, t, 0, 5) and find its endpoint.",
        "Create a second line parallel to the first through the origin. What direction vector did you use?",
      ],
      timeEstimate: "10–15 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-equations-of-planes",
    title: "Equations of Planes",
    teaser: "How do solar installers describe the exact tilt of a roof?",
    level: "core",
    tags: ["planes", "normal vector", "scalar equation", "vector equation of a plane", "parametric equations", "solar panels"],
    covers: [1],
    whyLearn: [
      {
        q: "How do you describe a sloped roof mathematically?",
        a: "By its normal vector, the direction it faces. A roof through three surveyed corners has normal [3, 4, 5] and scalar equation ⟦3x + 4y + 5z = 13⟧.",
      },
      {
        q: "Why do solar installers care about normals?",
        a: "Panel output depends on the angle between the panel's normal and the sun's direction, which is a dot product.",
      },
      {
        q: "How many points define a plane?",
        a: "Three points not on one line. Two direction vectors from them, crossed together, give the normal.",
      },
    ],
    coreMath: {
      summary:
        "A plane can be written in **vector form** ⟦\\vec{r} = \\vec{r}_0 + s\\vec{a} + t\\vec{b}⟧ (a point and two non-parallel direction vectors), **parametric form**, or **scalar (Cartesian) form** ⟦Ax + By + Cz + D = 0⟧, where ⟦\\vec{n} = [A, B, C]⟧ is the **normal vector**. Get the normal with ⟦\\vec{n} = \\vec{a}\\times\\vec{b}⟧, then find D by substituting a point. Two planes are parallel if their normals are parallel, and perpendicular if their normals' dot product is 0.",
      formulas: [
        { label: "Vector form", latex: tex`\vec{r} = \vec{r}_0 + s\vec{a} + t\vec{b}` },
        { label: "Scalar form", latex: tex`Ax + By + Cz + D = 0,\quad \vec{n} = [A, B, C]` },
        { label: "Normal from two directions", latex: tex`\vec{n} = \vec{a}\times\vec{b}` },
      ],
      keyIdeas: [
        "A point lies on the plane if it satisfies the scalar equation.",
        "Any non-zero multiple of the normal is also a normal.",
        "The coefficients of x, y, z give the normal directly.",
        "Check by substituting all three original points.",
      ],
    },
    civilian: {
      title: "Surveying a roof for solar panels",
      scenario:
        "A surveyor measures three corners of a sloped roof section at A(1, 0, 2), B(3, 1, 0) and C(0, 2, 1) (metres). Directions in the roof: ⟦\\overrightarrow{AB} = [2, 1, -2]⟧ and ⟦\\overrightarrow{AC} = [-1, 2, -1]⟧. Their cross product is the normal ⟦\\vec{n} = [3, 4, 5]⟧, so the roof lies in ⟦3x + 4y + 5z = 13⟧. All three corners check: 13, 13, 13. The installer uses ⟦\\vec{n}⟧ to compute the panels' angle to the sun.",
      figures: [
        { label: "Directions", value: "[2, 1, −2], [−1, 2, −1]" },
        { label: "Normal", value: "[3, 4, 5]" },
        { label: "Plane", value: "3x + 4y + 5z = 13" },
      ],
      takeaway: "The cross product of two directions in a plane gives its normal, and the normal gives its equation.",
    },
    careers: [
      { title: "Solar Installer", sector: "Energy", description: "Uses roof planes and normal vectors to choose panel angles that capture the most sunlight." },
      { title: "Architectural Technologist", sector: "Construction", description: "Models roofs, walls and ramps as planes in 3D design software." },
      { title: "Geologist", sector: "Earth Science", description: "Describes tilted rock layers as planes using strike-and-dip measurements." },
    ],
    mathInAction: {
      problem:
        "(a) Find the scalar equation of the plane through A(1, 0, 2), B(3, 1, 0) and C(0, 2, 1).\n(b) Is the point (2, 0, 1.4) on the plane?\n(c) Are the planes 3x + 4y + 5z = 13 and 6x + 8y + 10z = 5 parallel?",
      parts: ["Plane through three points", "Point test", "Parallel planes"],
      steps: [
        { text: "(a) Two direction vectors and their cross product.", latex: tex`\overrightarrow{AB} = [2, 1, -2],\ \overrightarrow{AC} = [-1, 2, -1] \Rightarrow \vec{n} = [3, 4, 5]` },
        { text: "Substitute A to find the constant.", latex: tex`3(1) + 4(0) + 5(2) = 13 \Rightarrow 3x + 4y + 5z = 13` },
        { text: "(b)", latex: tex`3(2) + 4(0) + 5(1.4) = 6 + 7 = 13 \ \checkmark` },
        { text: "(c) Normals [3, 4, 5] and [6, 8, 10] = 2[3, 4, 5] are parallel; the planes are distinct (13 ≠ 2.5 after dividing by 2), so they're parallel and don't intersect." },
      ],
      answer: "(a) **3x + 4y + 5z = 13**. (b) **Yes**. (c) **Parallel** (and distinct).",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "GeoGebra",
      title: "GeoGebra 3D: Roof Plane Builder",
      url: "https://www.geogebra.org/3d",
      mission: "Build a plane from three points, show its normal vector, and check which other points lie on it.",
      challenges: [
        "Type Plane((1, 0, 2), (3, 1, 0), (0, 2, 1)). What equation does GeoGebra show?",
        "Type n = Vector((3, 4, 5)) and place it at A with Translate(n, (1, 0, 2)). Is it perpendicular to the roof?",
        "Plot the plane 6x + 8y + 10z = 5. Rotate the view: do the two planes ever meet?",
        "Find a plane through A that is perpendicular to the roof. Test your normal with a dot product.",
      ],
      timeEstimate: "10–15 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-intersections-lines-planes",
    title: "Intersections of Lines & Planes",
    teaser: "Where does a laser beam hit a tilted mirror?",
    level: "core",
    tags: ["intersection", "line and plane", "two planes", "skew lines", "parallel", "coincident"],
    covers: [2],
    whyLearn: [
      {
        q: "Where does a laser beam hit a tilted surface?",
        a: "Substitute the beam's parametric equations into the plane's equation and solve for t. One value of t means one hit point.",
      },
      {
        q: "Do two lines in 3D always meet or run parallel?",
        a: "No. In 3D, lines can be skew: not parallel, yet never touching, like a highway passing over another road.",
      },
      {
        q: "What does it look like when two planes meet?",
        a: "A line, like the crease where two walls meet. Its direction is the cross product of the two normals.",
      },
    ],
    coreMath: {
      summary:
        "**Line and plane**: substitute the line's parametric equations into the plane's scalar equation. One solution for t gives one intersection point; a false statement (like 0 = 5) means the line is parallel to the plane; a true statement for all t means the line lies in the plane. **Two planes**: if the normals aren't parallel, they meet in a line with direction ⟦\\vec{n}_1\\times\\vec{n}_2⟧; find one point by setting a variable to 0. **Two lines in 3D**: they can intersect, be parallel, coincide or be **skew**.",
      formulas: [
        { label: "Line into plane", latex: tex`3(1 + 3t) + 4(-2 + 2t) + 5(3 - 4t) = 13 \Rightarrow 10 - 3t = 13 \Rightarrow t = -1` },
        { label: "Two planes", latex: tex`\vec{m} = \vec{n}_1\times\vec{n}_2 = [1, 1, 1]\times[1, -1, 2] = [3, -1, -2]` },
        { label: "Cases", latex: tex`\text{one point},\quad \text{no intersection (parallel)},\quad \text{infinitely many (contained)}` },
      ],
      keyIdeas: [
        "Always substitute into the scalar equation of the plane.",
        "A line is parallel to a plane if its direction is perpendicular to the normal (dot product 0).",
        "Skew lines are not parallel and have no common point.",
        "Check intersection points in both original equations.",
      ],
    },
    civilian: {
      title: "Aiming a laser at a mirror",
      scenario:
        "At a science centre, a laser beam follows ⟦\\vec{r} = [1, -2, 3] + t[3, 2, -4]⟧ (metres) toward a tilted mirror in the plane ⟦3x + 4y + 5z = 13⟧. Substituting: ⟦3(1 + 3t) + 4(-2 + 2t) + 5(3 - 4t) = 10 - 3t = 13⟧, so t = −1. The beam hits the mirror at ⟦(1 - 3,\\ -2 - 2,\\ 3 + 4) = (-2, -4, 7)⟧. The negative t means the mirror is behind the laser's starting point, so the beam must be aimed the other way.",
      figures: [
        { label: "Beam", value: "[1, −2, 3] + t[3, 2, −4]" },
        { label: "t", value: "−1" },
        { label: "Hit point", value: "(−2, −4, 7)" },
      ],
      takeaway: "Substitute the line into the plane: the parameter value pins down the intersection.",
    },
    careers: [
      { title: "Optical Engineer", sector: "Technology", description: "Traces light rays through 3D scenes by intersecting lines with mirror and lens surfaces." },
      { title: "Ray-Tracing Graphics Developer", sector: "Games & Film", description: "Computes millions of line–plane intersections per frame to render realistic lighting." },
      { title: "Mining Engineer", sector: "Resources", description: "Finds where drill paths (lines) cross ore layers (planes) underground." },
    ],
    mathInAction: {
      problem:
        "(a) Find the intersection of the line ⟦\\vec{r} = [1, -2, 3] + t[3, 2, -4]⟧ and the plane 3x + 4y + 5z = 13.\n(b) Find a vector equation of the line where the planes x + y + z = 6 and x − y + 2z = 3 meet.",
      parts: ["Line and plane", "Two planes"],
      steps: [
        { text: "(a) Substitute the parametric equations.", latex: tex`3 + 9t - 8 + 8t + 15 - 20t = 13 \Rightarrow -3t = 3 \Rightarrow t = -1` },
        { text: "Point.", latex: tex`(1 - 3,\ -2 - 2,\ 3 + 4) = (-2, -4, 7)` },
        { text: "(b) Direction = cross product of the normals.", latex: tex`[1, 1, 1]\times[1, -1, 2] = [3, -1, -2]` },
        { text: "Find a point: set z = 0, then x + y = 6 and x − y = 3, so x = 4.5, y = 1.5.", latex: tex`\vec{r} = [4.5, 1.5, 0] + t[3, -1, -2]` },
      ],
      answer: "(a) **(−2, −4, 7)**. (b) **r = [4.5, 1.5, 0] + t[3, −1, −2]**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "GeoGebra",
      title: "GeoGebra 3D: Intersection Hunter",
      url: "https://www.geogebra.org/3d",
      mission: "Plot lines and planes in 3D and use GeoGebra's Intersect command to check your algebra.",
      challenges: [
        "Plot the plane 3x + 4y + 5z = 13 and the line through (1, -2, 3) with direction (3, 2, -4). Use Intersect. Is it (-2, -4, 7)?",
        "Plot the planes x + y + z = 6 and x - y + 2z = 3. Use Intersect to find their line of intersection.",
        "Create two skew lines. Rotate the view to convince yourself they never meet.",
        "Find a line that lies completely inside the plane 3x + 4y + 5z = 13.",
      ],
      timeEstimate: "12–18 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-distances-3d",
    title: "Distances: Points, Lines & Planes",
    teaser: "How much clearance does a drone have above a sloped roof?",
    level: "core",
    tags: ["distance", "point to plane", "point to line", "skew lines", "perpendicular distance", "normal vector"],
    covers: [3],
    whyLearn: [
      {
        q: "How close is a drone to a sloped roof?",
        a: "The shortest distance is perpendicular to the roof. For a drone at (2, 1, 3) and a roof in ⟦3x + 4y + 5z = 13⟧, it's ⟦\\frac{12}{\\sqrt{50}} \\approx 1.70⟧ m.",
      },
      {
        q: "Why is the shortest distance always perpendicular?",
        a: "Any slanted path is the hypotenuse of a right triangle, so it's longer than the perpendicular side.",
      },
      {
        q: "Where do 3D distance formulas get used?",
        a: "Collision avoidance for drones and robots, minimum clearance for bridges and power lines, and the distance between skew pipelines or flight paths.",
      },
    ],
    coreMath: {
      summary:
        "The distance from point ⟦P(x_0, y_0, z_0)⟧ to the plane ⟦Ax + By + Cz + D = 0⟧ is ⟦d = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}⟧ (in 2D, the point-to-line version drops z). The distance from P to a line through Q with direction ⟦\\vec{m}⟧ is ⟦\\frac{|\\overrightarrow{QP}\\times\\vec{m}|}{|\\vec{m}|}⟧. For **skew lines**, project the vector between any two points onto the common normal ⟦\\vec{m}_1\\times\\vec{m}_2⟧. For **parallel planes**, use the point-to-plane formula with a point from one plane.",
      formulas: [
        { label: "Point to plane", latex: tex`d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}` },
        { label: "Point to line", latex: tex`d = \frac{|\overrightarrow{QP}\times\vec{m}|}{|\vec{m}|}` },
        { label: "Skew lines", latex: tex`d = \frac{|\overrightarrow{P_1P_2}\cdot(\vec{m}_1\times\vec{m}_2)|}{|\vec{m}_1\times\vec{m}_2|}` },
      ],
      keyIdeas: [
        "Put the plane in Ax + By + Cz + D = 0 form before using the formula.",
        "The absolute value makes the distance positive.",
        "A distance of 0 means the point lies on the plane or line.",
        "The 2D point-to-line formula is the same idea with one fewer coordinate.",
      ],
    },
    civilian: {
      title: "Drone clearance over a roof",
      scenario:
        "A roof lies in the plane ⟦3x + 4y + 5z - 13 = 0⟧ (metres), and an inspection drone hovers at (2, 1, 3). Its clearance is ⟦d = \\frac{|3(2) + 4(1) + 5(3) - 13|}{\\sqrt{9 + 16 + 25}} = \\frac{12}{\\sqrt{50}} \\approx 1.70⟧ m. If the safety rule requires 2 m, the drone must move away from the roof along the normal direction [3, 4, 5] by at least another 0.30 m.",
      figures: [
        { label: "Plane", value: "3x + 4y + 5z = 13" },
        { label: "Drone", value: "(2, 1, 3)" },
        { label: "Clearance", value: "≈ 1.70 m" },
      ],
      takeaway: "The normal vector gives both the direction and the size of the shortest gap.",
    },
    careers: [
      { title: "Drone Pilot", sector: "Inspection & Media", description: "Keeps safe distances from roofs, towers and power lines, often with software using point-to-plane distances." },
      { title: "Collision-Avoidance Engineer", sector: "Robotics & Automotive", description: "Computes shortest distances between robot arms, vehicles and obstacles in real time." },
      { title: "Pipeline Engineer", sector: "Energy", description: "Checks clearance between skew pipelines and cables that cross at different heights." },
    ],
    mathInAction: {
      problem:
        "(a) Find the distance from P(2, 1, 3) to the plane 3x + 4y + 5z = 13.\n(b) Find the distance from P(3, 4) to the line 3x − 4y + 2 = 0 in 2D.\n(c) Find the distance between the parallel planes 3x + 4y + 5z = 13 and 3x + 4y + 5z = 3.",
      parts: ["Point to plane", "Point to line (2D)", "Parallel planes"],
      steps: [
        { text: "(a) Rewrite as 3x + 4y + 5z − 13 = 0.", latex: tex`d = \frac{|6 + 4 + 15 - 13|}{\sqrt{50}} = \frac{12}{\sqrt{50}} \approx 1.70` },
        { text: "(b)", latex: tex`d = \frac{|3(3) - 4(4) + 2|}{\sqrt{9 + 16}} = \frac{|-5|}{5} = 1` },
        { text: "(c) Pick a point on the second plane, e.g. (1, 0, 0) (since 3 = 3 ✓).", latex: tex`d = \frac{|3(1) + 0 + 0 - 13|}{\sqrt{50}} = \frac{10}{\sqrt{50}} = \sqrt{2} \approx 1.41` },
      ],
      answer: "(a) **12/√50 ≈ 1.70**. (b) **1**. (c) **√2 ≈ 1.41**.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Shortest Distance Finder (2D)",
      mission: "The blue line is Ax + By + C = 0 and P is a point you control. The red segment is the perpendicular to the line. Compare its length with the distance formula, then try a slanted path.",
      challenges: [
        "With the line 3x − 4y + 2 = 0 and P = (3, 4), is the distance 1?",
        "Drag P onto the line. What does the formula give?",
        "Turn on the slanted path to point Q on the line. Is it ever shorter than the red segment?",
        "Explain how the 3D point-to-plane formula extends this one.",
      ],
      expressions: [
        { id: "A", latex: "A=3", slider: { min: -5, max: 5, step: 1 } },
        { id: "B", latex: "B=-4", slider: { min: -5, max: 5, step: 1 } },
        { id: "C", latex: "C=2", slider: { min: -10, max: 10, step: 1 } },
        { id: "line", latex: "Ax+By+C=0", color: "blue" },
        { id: "p", latex: "p=3", slider: { min: -6, max: 6, step: 0.5 } },
        { id: "q", latex: "q=4", slider: { min: -6, max: 6, step: 0.5 } },
        { id: "P", latex: "\\left(p,q\\right)", color: "black", label: "P", showLabel: true },
        { id: "k", latex: "k=\\frac{Ap+Bq+C}{A^{2}+B^{2}}" },
        { id: "seg", latex: "\\left(p-tkA,q-tkB\\right)", color: "red" },
        { id: "d", latex: "d=\\frac{\\left|Ap+Bq+C\\right|}{\\sqrt{A^{2}+B^{2}}}" },
        { id: "s", latex: "s=0", slider: { min: -4, max: 4, step: 0.1 } },
        { id: "Q", latex: "Q=\\left(p-kA-sB,q-kB+sA\\right)", color: "green", hidden: true },
        { id: "slant", latex: "\\left(p+t\\left(Q.x-p\\right),q+t\\left(Q.y-q\\right)\\right)", color: "green", lineStyle: "DASHED", hidden: true },
      ],
      bounds: { left: -6, right: 8, bottom: -3, top: 7 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcv4u-systems-three-variables",
    title: "Systems of Equations in Three Variables",
    teaser: "If three café combos have different prices, what does each item cost?",
    level: "core",
    tags: ["systems of equations", "three variables", "elimination", "planes", "unique solution", "inconsistent systems"],
    covers: [4],
    whyLearn: [
      {
        q: "How can you work out item prices from combo prices?",
        a: "Each combo gives one equation. Three independent combos give three equations in three unknowns, which elimination solves: coffee $2, muffin $3, juice $4.50.",
      },
      {
        q: "What does a system of three equations look like?",
        a: "Three planes in 3D. A unique solution is the single point where all three meet. They can also meet in a line, or not share any common point at all.",
      },
      {
        q: "Where are large systems used?",
        a: "Engineering structures, economics models, GPS positioning and computer graphics solve systems with thousands of variables every second.",
      },
    ],
    coreMath: {
      summary:
        "A **linear system in three variables** represents three planes. **Elimination**: combine pairs of equations to eliminate one variable, giving a 2 × 2 system; solve it, then back-substitute. Outcomes: a **unique solution** (planes meet at one point), **infinitely many** (they share a line or are the same plane), or **no solution** (no common point, e.g. parallel planes or a triangular prism arrangement). A false statement like 0 = 5 during elimination means no solution; 0 = 0 signals infinitely many.",
      formulas: [
        { label: "System", latex: tex`\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}` },
        { label: "Eliminate z", latex: tex`(1) + (3):\ 2x + 3y = 8 \qquad (2) + (3):\ 3x + y = 5` },
        { label: "Solution", latex: tex`(x, y, z) = (1, 2, 3)` },
      ],
      keyIdeas: [
        "Eliminate the same variable from two different pairs.",
        "Always check the solution in all three original equations.",
        "Each equation is a plane; the solution is where they all meet.",
        "Parallel normals signal parallel planes and possibly no solution.",
      ],
    },
    civilian: {
      title: "Café combo pricing",
      scenario:
        "A café sells three breakfast combos. Coffee + muffin + juice costs $9.50. Two coffees + one muffin costs $7.00. Coffee + two muffins + juice costs $12.50. With c, m and j as the prices: ⟦c + m + j = 9.5⟧, ⟦2c + m = 7⟧, ⟦c + 2m + j = 12.5⟧. Subtracting the first from the third gives m = 3. Then 2c + 3 = 7, so c = 2, and j = 9.5 − 2 − 3 = 4.5. Coffee $2, muffin $3, juice $4.50.",
      figures: [
        { label: "Coffee", value: "$2.00" },
        { label: "Muffin", value: "$3.00" },
        { label: "Juice", value: "$4.50" },
      ],
      takeaway: "Three independent equations pin down three unknowns.",
    },
    careers: [
      { title: "Operations Research Analyst", sector: "Business", description: "Sets up and solves large linear systems to allocate resources, staff and budgets." },
      { title: "Structural Engineer", sector: "Construction", description: "Solves systems of force equations to find the load on every member of a truss." },
      { title: "GPS Engineer", sector: "Technology", description: "Solves systems of distance equations from several satellites to pinpoint a receiver's position." },
    ],
    mathInAction: {
      problem:
        "Solve the system and interpret it geometrically.\n⟦x + y + z = 6⟧\n⟦2x - y + z = 3⟧\n⟦x + 2y - z = 2⟧",
      parts: ["Eliminate z", "Solve the 2 × 2 system", "Back-substitute and interpret"],
      steps: [
        { text: "Add equations (1) and (3), and (2) and (3).", latex: tex`2x + 3y = 8 \qquad 3x + y = 5` },
        { text: "From 3x + y = 5, y = 5 − 3x. Substitute.", latex: tex`2x + 15 - 9x = 8 \Rightarrow x = 1,\ y = 2` },
        { text: "Back-substitute into (1).", latex: tex`1 + 2 + z = 6 \Rightarrow z = 3` },
        { text: "Check (2): 2 − 2 + 3 = 3 ✓. (3): 1 + 4 − 3 = 2 ✓. The three planes meet at the single point (1, 2, 3)." },
      ],
      answer: "**(x, y, z) = (1, 2, 3)**: three planes intersecting at one point.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "GeoGebra",
      title: "GeoGebra 3D: Where Three Planes Meet",
      url: "https://www.geogebra.org/3d",
      mission: "Plot all three planes of a system and rotate the view to see how they meet. Then change one equation to create the other possible cases.",
      challenges: [
        "Enter x + y + z = 6, 2x - y + z = 3 and x + 2y - z = 2. Use Intersect to confirm they meet at (1, 2, 3).",
        "Change the third plane to x + y + z = 10. How many solutions now? What do you see?",
        "Change the third plane to 3x + 0y + 2z = 9 (the sum of the first two). Describe the intersection.",
        "Enter the café system with c, m, j as x, y, z. Does GeoGebra find (2, 3, 4.5)?",
      ],
      timeEstimate: "12–18 min",
    },
  },
]
