import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mpm2dUnit2Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-distance-formula",
    title: "Distance Between Two Points",
    teaser: "How does your phone's GPS pinpoint your location using satellites 20 000 km away?",
    level: "core",
    tags: ["distance formula", "length of a line segment", "Pythagorean theorem", "coordinates", "GPS"],
    covers: [0],
    migratedFrom: "Distance, Midpoints & Circles",
    whyLearn: [
      {
        q: "How does GPS find you from satellites in space?",
        a: "Each satellite's signal tells your phone its distance from that satellite. Distance-formula circles (spheres in 3D) from several satellites intersect at exactly one spot: you.",
      },
      {
        q: "How do video games know two characters collided?",
        a: "They compute the distance between the centres every frame. If it's smaller than the sum of the hit-box radii, that's a hit.",
      },
      {
        q: "How do delivery apps calculate “3.2 km away”?",
        a: "Straight-line (as-the-crow-flies) distance between your coordinates and the restaurant's is the distance formula. Road distance is then layered on top.",
      },
    ],
    coreMath: {
      summary:
        "The distance between two points is the length of the segment joining them. Draw a right triangle with horizontal leg ⟦\\Delta x⟧ and vertical leg ⟦\\Delta y⟧. The **Pythagorean theorem** gives the hypotenuse, and that is the **distance formula**. It works in every quadrant because squaring removes negative signs.",
      formulas: [
        { label: "Distance formula", latex: tex`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}` },
        { label: "Where it comes from", latex: tex`d^2 = (\Delta x)^2 + (\Delta y)^2` },
        { label: "Distance from the origin", latex: tex`d = \sqrt{x^2 + y^2}` },
      ],
      keyIdeas: [
        "Order doesn't matter: ⟦(x_2 - x_1)^2 = (x_1 - x_2)^2⟧.",
        "Leave answers as exact simplified radicals (⟦2\\sqrt{13}⟧) unless a decimal is requested.",
        "Scale matters: if each grid unit is 0.5 km, multiply the result by 0.5.",
        "Equal distances from a point define a circle. That's the bridge to GPS and circle equations.",
      ],
    },
    civilian: {
      title: "Which pizza place is actually closer?",
      scenario:
        "On a city map with 1 unit = 1 km, your home is at (2, −1). Pizza A is at (7, 3) and Pizza B is at (−2, 4). ⟦d_A = \\sqrt{5^2 + 4^2} = \\sqrt{41} \\approx 6.4⟧ km and ⟦d_B = \\sqrt{(-4)^2 + 5^2} = \\sqrt{41} \\approx 6.4⟧ km. They're exactly tied! With a $0.75/km delivery fee, both charge ⟦\\approx \\$4.80⟧, so pick on taste. A third shop at (5, 5) is ⟦\\sqrt{9 + 36} = \\sqrt{45} \\approx 6.7⟧ km away.",
      figures: [
        { label: "Pizza A", value: "√41 ≈ 6.4 km" },
        { label: "Pizza B", value: "√41 ≈ 6.4 km" },
        { label: "Delivery fee", value: "≈ $4.80 each" },
      ],
      takeaway: "Two different-looking routes can be the same length. The formula settles it instantly.",
    },
    careers: [
      { title: "GPS / Navigation Engineer", sector: "Aerospace & Tech", description: "Builds positioning algorithms that turn signal travel times into distances, then trilaterate a location to within metres." },
      { title: "Game Physics Programmer", sector: "Entertainment", description: "Runs distance checks thousands of times per second for collisions, aim assist and enemy awareness ranges." },
      { title: "Emergency Services Dispatcher Analyst", sector: "Public Safety", description: "Uses coordinate distances to recommend the nearest available ambulance or fire truck to a 911 call." },
    ],
    mathInAction: {
      problem:
        "A search-and-rescue drone base is at ⟦B(-3, 2)⟧ on a park map where 1 unit = 0.5 km. A lost hiker's phone pings from ⟦H(5, -4)⟧. The drone has enough battery for a 6 km round trip. (a) Find the exact distance BH in map units. (b) Convert to kilometres. (c) Can the drone fly out and back?",
      parts: ["Exact distance in units", "Distance in km", "Round-trip feasibility"],
      steps: [
        { text: "Find the differences.", latex: tex`\Delta x = 5 - (-3) = 8,\qquad \Delta y = -4 - 2 = -6` },
        { text: "Apply the distance formula.", latex: tex`d = \sqrt{8^2 + (-6)^2} = \sqrt{64 + 36} = \sqrt{100} = 10\ \text{units}` },
        { text: "Convert using the scale.", latex: tex`10 \times 0.5 = 5\ \text{km one way}` },
        { text: "The round trip is double the one-way distance.", latex: tex`2 \times 5 = 10\ \text{km} > 6\ \text{km}` },
      ],
      answer: "(a) **10 units**; (b) **5 km**; (c) **No**. The 10 km round trip exceeds the 6 km battery limit, so a ground team or a closer launch point is needed.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "coordinate-battleship",
      title: "Sonar Battleship: Triangulate Like GPS",
      mission: "Each miss returns the exact distance to the nearest hidden ship, drawn as a sonar circle. Use the distance formula and intersecting circles to sink the fleet in as few shots as possible.",
      challenges: [
        "Fire at (0, 0). Write the sonar distance as √n, then list three lattice points that are exactly that far away.",
        "Use two misses whose circles intersect to locate a ship in no more than 4 shots.",
        "Sink the whole fleet in under 20 shots.",
        "Explain how this game is the same idea as GPS satellites finding your phone.",
      ],
      config: { mode: "distance", gridSize: 6 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-midpoint",
    title: "Midpoint of a Line Segment",
    teaser: "Where should two towns build a shared fire station so neither one is favoured?",
    level: "core",
    tags: ["midpoint", "midpoint formula", "line segment", "average", "coordinates", "fair location"],
    covers: [1],
    whyLearn: [
      {
        q: "Where should two towns build a shared cell tower?",
        a: "At the midpoint of the segment joining them. It's equally far from both, so neither community gets weaker signal.",
      },
      {
        q: "How do animators make smooth motion between two poses?",
        a: "In-between frames are computed by averaging coordinates; the midpoint is the very first in-between. Repeat it and you get smooth 60 fps animation.",
      },
      {
        q: "How do you find the centre of a circle from a diameter's endpoints?",
        a: "The centre is the midpoint of any diameter. Engineers use this to locate the centre of a pipe or wheel from two edge measurements.",
      },
    ],
    coreMath: {
      summary:
        "The **midpoint** of a segment is the point exactly halfway between its endpoints. Its coordinates are the **averages** of the endpoints' x-coordinates and y-coordinates. Working backwards, if you know one endpoint and the midpoint, you can find the missing endpoint.",
      formulas: [
        { label: "Midpoint formula", latex: tex`M = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)` },
        { label: "Missing endpoint", latex: tex`x_2 = 2x_M - x_1, \qquad y_2 = 2y_M - y_1` },
        { label: "Midpoint is equidistant", latex: tex`d(A, M) = d(M, B) = \tfrac{1}{2}\, d(A, B)` },
      ],
      keyIdeas: [
        "It's an average: add the coordinates, divide by 2.",
        "The midpoint is a lattice point only when both coordinate sums are even.",
        "To find a missing endpoint, “go the same distance again” past the midpoint.",
        "Midpoints of a triangle's sides are the starting points for medians and the midsegment theorem.",
      ],
    },
    civilian: {
      title: "Meeting a friend halfway",
      scenario:
        "On a grid where 1 unit = 1 km, you live at (−6, 1) and your friend lives at (4, 7). The fair meeting point is ⟦M = \\left(\\tfrac{-6+4}{2}, \\tfrac{1+7}{2}\\right) = (-1, 4)⟧. You each travel ⟦\\sqrt{5^2 + 3^2} = \\sqrt{34} \\approx 5.8⟧ km. The café at (0, 4) is just 1 km from that fair point, so it's the obvious pick.",
      figures: [
        { label: "Your home", value: "(−6, 1)" },
        { label: "Friend's home", value: "(4, 7)" },
        { label: "Fair midpoint", value: "(−1, 4), 5.8 km each" },
      ],
      takeaway: "The midpoint turns “let's meet in the middle” into an exact address.",
    },
    careers: [
      { title: "Urban Planner", sector: "Government", description: "Locates shared facilities like fire stations, libraries and transit hubs at or near midpoints and centroids to serve communities fairly." },
      { title: "Animator", sector: "Media", description: "Interpolates coordinates between keyframes; midpoint averaging is the simplest form of “tweening” in animation software." },
      { title: "Machinist", sector: "Manufacturing", description: "Finds the centre of a part from edge measurements (the midpoint of a diameter) before drilling or turning on a CNC machine." },
    ],
    mathInAction: {
      problem:
        "A cell tower must be installed exactly halfway between Town A at ⟦(-4, 7)⟧ and Town B at ⟦(6, -1)⟧ on a regional map (1 unit = 1 km). (a) Find the tower's coordinates. (b) Find the distance from the tower to each town. (c) A road from a fire hall at F(−2, 9) runs straight through the tower and continues the same distance to a depot G, so the tower is the midpoint of FG. Where is G?",
      parts: ["Tower location", "Distance to each town", "Location of the depot G"],
      steps: [
        { text: "Average the coordinates.", latex: tex`M = \left(\frac{-4 + 6}{2},\ \frac{7 + (-1)}{2}\right) = (1, 3)` },
        { text: "Distance from M to A.", latex: tex`d = \sqrt{(1 - (-4))^2 + (3 - 7)^2} = \sqrt{25 + 16} = \sqrt{41} \approx 6.4\ \text{km}` },
        { text: "By symmetry MB is also ⟦\\sqrt{41}⟧. Check: ⟦\\sqrt{(6-1)^2 + (-1-3)^2} = \\sqrt{41}⟧ ✔." },
        { text: "For G, use the missing-endpoint formula with F and M.", latex: tex`x_G = 2(1) - (-2) = 4,\qquad y_G = 2(3) - 9 = -3` },
        { text: "Check: the midpoint of F(−2, 9) and G(4, −3) is ⟦\\left(\\tfrac{-2 + 4}{2}, \\tfrac{9 + (-3)}{2}\\right) = (1, 3)⟧ ✔, the tower." },
      ],
      answer: "(a) Tower at **(1, 3)**; (b) **√41 ≈ 6.4 km** to each town; (c) the depot is at **G(4, −3)**.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "coordinate-battleship",
      title: "Spotter Battleship: Midpoint Torpedoes",
      mission: "Your torpedo can only land at the midpoint of two spotter boats. Choose spotter coordinates so that the midpoint hits the target.",
      challenges: [
        "Hit (1, 3) using spotters at (−4, 7) and one other point. Which point must it be?",
        "Try spotters (−3, 2) and (2, 5). Why does the torpedo splash between grid lines?",
        "Sink one full ship using only midpoint shots.",
        "Find a rule: when is the midpoint of two lattice points also a lattice point?",
      ],
      config: { mode: "midpoint", gridSize: 6 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-parallel-perpendicular-slopes",
    title: "Slopes of Parallel & Perpendicular Lines",
    teaser: "How do city engineers guarantee every street in a grid meets at a perfect 90°?",
    level: "core",
    tags: ["parallel lines", "perpendicular lines", "negative reciprocal", "slope", "right angles"],
    covers: [2],
    whyLearn: [
      {
        q: "How do surveyors lay out streets that cross at exactly 90°?",
        a: "Perpendicular slopes multiply to −1. If Main Street has slope 2/3, the cross street must have slope −3/2. Surveyors check this with coordinates, not eyeballs.",
      },
      {
        q: "How does a carpenter know shelves are level and parallel?",
        a: "Parallel shelves have equal slopes, ideally 0. Matching slopes keeps every shelf at the same angle.",
      },
      {
        q: "How does a pool table's cushion bounce work?",
        a: "The ball's path in and out is symmetric about the perpendicular to the cushion. Perpendicular slopes let physics engines compute every bounce.",
      },
    ],
    coreMath: {
      summary:
        "**Parallel** lines have **equal slopes** (they never meet). **Perpendicular** lines meet at 90°, and their slopes are **negative reciprocals**: flip the fraction and change the sign, so the product of the slopes is −1. The exception is horizontal (⟦m = 0⟧) and vertical (undefined slope) lines, which are perpendicular to each other.",
      formulas: [
        { label: "Parallel", latex: tex`m_1 = m_2` },
        { label: "Perpendicular", latex: tex`m_2 = -\frac{1}{m_1} \quad\Longleftrightarrow\quad m_1 \cdot m_2 = -1` },
        { label: "Example", latex: tex`m_1 = \tfrac{2}{3} \;\Rightarrow\; m_{\parallel} = \tfrac{2}{3},\quad m_{\perp} = -\tfrac{3}{2}` },
      ],
      keyIdeas: [
        "To write a perpendicular line through a point: find the negative reciprocal slope, then use point-slope form.",
        "Graphs only *look* perpendicular when the x and y axes use the same scale.",
        "Perpendicular slopes always have opposite signs, so one line rises and the other falls.",
        "Use slopes to prove right angles in triangles and rectangles on a grid.",
      ],
    },
    civilian: {
      title: "Hanging a gallery wall that looks right",
      scenario:
        "You're hanging three frames along a staircase that rises 18 cm for every 25 cm of run (slope 0.72). To look intentional, the frames' top edges should be **parallel** to the stairs: also slope 0.72. A floating shelf below must be level (slope 0). The vertical edge of each frame (undefined slope) is then perpendicular to the shelf. If you tilt one frame's edge to slope 0.75, over a 60 cm frame the top edge ends up ⟦60 \\times (0.75 - 0.72) = 1.8⟧ cm off parallel. People notice that.",
      figures: [
        { label: "Stair slope", value: "18/25 = 0.72" },
        { label: "Frame top slope", value: "0.72 (parallel)" },
        { label: "Error at slope 0.75", value: "1.8 cm over 60 cm" },
      ],
      takeaway: "“It looks crooked” is really “the slopes aren't equal.” Matching slopes is what makes a layout look professional.",
    },
    careers: [
      { title: "Land Surveyor", sector: "Geomatics", description: "Sets out property lines and road allowances with perpendicular and parallel bearings, verified by slope products on coordinate plans." },
      { title: "Carpenter", sector: "Skilled Trades", description: "Keeps rafters parallel and studs perpendicular to plates; out-of-square framing causes cracked drywall and sticky doors." },
      { title: "Robotics Engineer", sector: "Tech", description: "Programs robot arms to move along paths perpendicular to a surface for welding, painting and pick-and-place accuracy." },
    ],
    mathInAction: {
      problem:
        "A new road will run from ⟦P(-2, 5)⟧ to ⟦Q(4, 1)⟧. A bike path must cross it at a right angle, passing through the road's midpoint. (a) Find the slope of PQ. (b) Find the slope of the bike path. (c) Write the bike path's equation. (d) A parallel service lane passes through (0, −2). Write its equation.",
      parts: ["Slope of PQ", "Perpendicular slope", "Bike path equation", "Parallel service lane"],
      steps: [
        { text: "Slope of the road.", latex: tex`m_{PQ} = \frac{1 - 5}{4 - (-2)} = \frac{-4}{6} = -\frac{2}{3}` },
        { text: "Perpendicular slope: take the negative reciprocal.", latex: tex`m_{\perp} = \frac{3}{2}` },
        { text: "Midpoint of PQ.", latex: tex`M = \left(\frac{-2+4}{2}, \frac{5+1}{2}\right) = (1, 3)` },
        { text: "Point-slope through M, then simplify.", latex: tex`y - 3 = \tfrac{3}{2}(x - 1) \Rightarrow y = \tfrac{3}{2}x + \tfrac{3}{2}` },
        { text: "The service lane is parallel to the road (slope ⟦-\\tfrac{2}{3}⟧) with y-intercept −2.", latex: tex`y = -\tfrac{2}{3}x - 2` },
      ],
      answer: "(a) ⟦-\\tfrac{2}{3}⟧; (b) ⟦\\tfrac{3}{2}⟧; (c) ⟦y = \\tfrac{3}{2}x + \\tfrac{3}{2}⟧ (it's the perpendicular bisector of PQ); (d) ⟦y = -\\tfrac{2}{3}x - 2⟧.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Perpendicular & Parallel Through Any Point",
      mission: "Change the main road's slope m and drag point P. Desmos draws a parallel line (green) and a perpendicular line (red) through P. Check that the slopes behave as predicted.",
      challenges: [
        "Set m = 2/3 (about 0.67). Read the perpendicular slope and confirm the product is −1.",
        "Set m = 0. What happens to the perpendicular line, and why is its slope undefined?",
        "Make all three lines pass through the same point. Where must P be?",
        "Find m so the perpendicular line has slope −4. Predict it first.",
      ],
      expressions: [
        { id: "m", latex: "m=0.67", slider: { min: -5, max: 5, step: 0.01 } },
        { id: "b", latex: "b=1", slider: { min: -6, max: 6, step: 0.5 } },
        { id: "road", latex: "y=mx+b", color: "blue" },
        { id: "P", latex: "P=(3,-2)", color: "black", label: "P", showLabel: true },
        { id: "par", latex: "y-P.y=m(x-P.x)", color: "green", lineStyle: "DASHED" },
        { id: "perp", latex: "y-P.y=-\\frac{1}{m}(x-P.x)", color: "red" },
        { id: "mp", latex: "m_{perp}=-\\frac{1}{m}" },
        { id: "prod", latex: "m\\cdot m_{perp}" },
      ],
      bounds: { left: -10, right: 10, bottom: -8, top: 8 },
      squareAxes: true,
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-verifying-shape-properties",
    title: "Verifying Properties of Triangles & Quadrilaterals",
    teaser: "How can a drone survey PROVE that a property's corners form a perfect rectangle without measuring a single angle?",
    level: "core",
    tags: ["coordinate geometry", "classifying shapes", "rectangle", "parallelogram", "isosceles", "right triangle", "proof"],
    covers: [3],
    whyLearn: [
      {
        q: "How do surveyors prove a lot is rectangular using only GPS points?",
        a: "Opposite sides have equal slopes (parallel), adjacent slopes multiply to −1 (right angles), and the diagonals are equal. Coordinates replace the protractor.",
      },
      {
        q: "How does a city verify that a new park is a rhombus as designed?",
        a: "Compute all four side lengths with the distance formula. Four equal sides confirm a rhombus; equal diagonals would upgrade it to a square.",
      },
      {
        q: "How do architects check a roof truss is isosceles (symmetric)?",
        a: "The two sloped sides must have equal length. One distance calculation per side proves the load will be balanced.",
      },
    ],
    coreMath: {
      summary:
        "To classify a shape on a grid, translate each property into a calculation. **Equal lengths** → distance formula. **Parallel sides** → equal slopes. **Right angles** → slopes with product −1. **Diagonals bisect each other** → equal midpoints. Combine these tests to prove a figure is (or isn't) a parallelogram, rectangle, rhombus, square, right triangle or isosceles triangle.",
      formulas: [
        { label: "Length test", latex: tex`d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}` },
        { label: "Parallel / perpendicular tests", latex: tex`m_1 = m_2 \quad\text{or}\quad m_1 m_2 = -1` },
        { label: "Diagonals bisect each other", latex: tex`M_{AC} = M_{BD} \;\Rightarrow\; \text{parallelogram}` },
        { label: "Rectangle checklist", latex: tex`\text{parallelogram} + \text{one right angle} \ \ (\text{or } AC = BD)` },
      ],
      keyIdeas: [
        "Plan your proof: list the properties that define the shape, then pick the formula for each.",
        "Sketch the points first. It tells you which sides are adjacent and which are opposite.",
        "One counterexample (one unequal side) disproves a classification.",
        "Show all calculations: on assessments the reasoning is the proof.",
      ],
    },
    civilian: {
      title: "Checking a backyard rink is actually square",
      scenario:
        "You stake out a backyard rink at A(0, 0), B(8, 1), C(7, 9), D(−1, 8) (metres). Side lengths: AB = ⟦\\sqrt{65}⟧, BC = ⟦\\sqrt{65}⟧, CD = ⟦\\sqrt{65}⟧, DA = ⟦\\sqrt{65}⟧, so it's a rhombus. Slopes: AB = 1/8 and BC = −8, product −1, so there's a right angle. The diagonals AC and BD both have length ⟦\\sqrt{130}⟧. It's a **square**, about 8.06 m per side, so the boards you bought (four × 8.1 m) fit with 4 cm to spare.",
      figures: [
        { label: "Each side", value: "√65 ≈ 8.06 m" },
        { label: "Slopes AB · BC", value: "(1/8)(−8) = −1" },
        { label: "Diagonals", value: "both √130" },
      ],
      takeaway: "A few formulas confirm a layout is square before you flood it with water and it freezes crooked.",
    },
    careers: [
      { title: "Ontario Land Surveyor", sector: "Geomatics", description: "Certifies lot shapes and building footprints from coordinate data, using slopes and lengths as legal evidence." },
      { title: "Quality Control Inspector", sector: "Manufacturing", description: "Uses coordinate-measuring machines (CMMs) that record points on a part, then verifies right angles, parallel edges and equal lengths." },
      { title: "Architectural Technologist", sector: "Construction", description: "Checks CAD drawings for squareness and symmetry with coordinate calculations before plans go to permit." },
    ],
    mathInAction: {
      problem:
        "The vertices of quadrilateral ABCD are ⟦A(-2, 1)⟧, ⟦B(2, 4)⟧, ⟦C(5, 0)⟧ and ⟦D(1, -3)⟧. Prove that ABCD is a square.",
      steps: [
        { text: "Side lengths (distance formula).", latex: tex`AB = \sqrt{4^2 + 3^2} = 5,\ \ BC = \sqrt{3^2 + (-4)^2} = 5,\ \ CD = \sqrt{(-4)^2 + (-3)^2} = 5,\ \ DA = \sqrt{(-3)^2 + 4^2} = 5` },
        { text: "All four sides are equal, so ABCD is a rhombus. Now test for a right angle with slopes.", latex: tex`m_{AB} = \tfrac{3}{4},\qquad m_{BC} = -\tfrac{4}{3}` },
        { text: "The product of adjacent slopes is −1, so AB ⊥ BC.", latex: tex`\tfrac{3}{4}\cdot\left(-\tfrac{4}{3}\right) = -1` },
        { text: "Confirm with the diagonals: equal lengths are a second check.", latex: tex`AC = \sqrt{7^2 + (-1)^2} = \sqrt{50},\qquad BD = \sqrt{(-1)^2 + (-7)^2} = \sqrt{50}` },
      ],
      answer: "All sides equal 5 and adjacent sides are perpendicular (diagonals are also equal at ⟦\\sqrt{50}⟧), so **ABCD is a square**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "GeoGebra",
      title: "GeoGebra Geometry: Shape Detective",
      url: "https://www.geogebra.org/geometry",
      mission: "Plot quadrilaterals by coordinates, then use GeoGebra's Distance, Slope and Angle tools to test which shape you really built.",
      challenges: [
        "Plot A(−2, 1), B(2, 4), C(5, 0), D(1, −3) and use Polygon. Measure all sides and one angle to confirm it's a square.",
        "Move D to (0, −3). Which properties break? Is it still a parallelogram? Prove it with midpoints of the diagonals.",
        "Build a rectangle that is NOT a square with no horizontal or vertical sides. Record the slopes that prove it.",
        "Build a kite and list two calculations that distinguish it from a rhombus.",
      ],
      timeEstimate: "15–20 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-equation-of-a-circle",
    title: "Equations of Circles",
    teaser: "How does a cell tower's coverage map decide if YOUR house gets signal?",
    level: "core",
    tags: ["circle", "equation of a circle", "radius", "centre", "(h, k)", "x² + y² = r²", "coverage"],
    covers: [4],
    migratedFrom: "Distance, Midpoints & Circles",
    whyLearn: [
      {
        q: "How does a carrier know if your house is inside a tower's coverage?",
        a: "Coverage is a circle: (x − h)² + (y − k)² ≤ r². Plug in your coordinates. If the left side is smaller than r², you have signal.",
      },
      {
        q: "How did earthquake scientists locate the 2010 Val-des-Bois quake near Ottawa?",
        a: "Each seismograph station gives a distance to the epicentre, which draws a circle. Three circles intersect at one point: the epicentre.",
      },
      {
        q: "How do Wi-Fi “dead zones” get mapped?",
        a: "Each router's range is a circle. Points outside every circle's equation are dead zones, which tells you where to place a mesh node.",
      },
    ],
    coreMath: {
      summary:
        "A **circle** is every point at a fixed distance ⟦r⟧ (the radius) from a centre. Writing that with the distance formula gives the circle's equation. With centre at the origin, ⟦x^2 + y^2 = r^2⟧. With centre ⟦(h, k)⟧, shift: ⟦(x - h)^2 + (y - k)^2 = r^2⟧. To test any point, substitute it: **< r²** means inside, **= r²** means on the circle, **> r²** means outside.",
      formulas: [
        { label: "Centre at origin", latex: tex`x^2 + y^2 = r^2` },
        { label: "Centre (h, k)", latex: tex`(x - h)^2 + (y - k)^2 = r^2` },
        { label: "Point test", latex: tex`(x_0 - h)^2 + (y_0 - k)^2 \;\begin{cases} < r^2 & \text{inside} \\ = r^2 & \text{on} \\ > r^2 & \text{outside} \end{cases}` },
      ],
      keyIdeas: [
        "Watch the signs: ⟦(x + 3)^2⟧ means ⟦h = -3⟧.",
        "The right side is ⟦r^2⟧, not ⟦r⟧: ⟦x^2 + y^2 = 49⟧ has radius 7.",
        "The centre is the midpoint of any diameter, which links back to the midpoint formula.",
        "Find r from the centre and any point on the circle using the distance formula.",
      ],
    },
    civilian: {
      title: "Does your cottage get LTE?",
      scenario:
        "A tower sits at (1, 3) on a regional map (1 unit = 1 km) with an 8 km radius: ⟦(x - 1)^2 + (y - 3)^2 = 64⟧. Your cottage at (6, −2): ⟦5^2 + (-5)^2 = 50 < 64⟧, so you're inside with about ⟦8 - \\sqrt{50} \\approx 0.9⟧ km to spare. Your friend's cottage at (−6, −2): ⟦(-7)^2 + (-5)^2 = 74 > 64⟧, so they're outside by about ⟦\\sqrt{74} - 8 \\approx 0.6⟧ km and need a signal booster.",
      figures: [
        { label: "Tower", value: "(1, 3), r = 8 km" },
        { label: "Your cottage", value: "50 < 64 ✓ inside" },
        { label: "Friend's cottage", value: "74 > 64 ✗ outside" },
      ],
      takeaway: "One substitution tells you whether a point is inside, on or outside, and that's how coverage maps are built.",
    },
    careers: [
      { title: "Telecommunications Engineer", sector: "Telecom", description: "Plans tower locations by overlapping coverage circles to minimise dead zones across rural Ontario." },
      { title: "Seismologist", sector: "Earth Science", description: "Locates earthquake epicentres by intersecting circles whose radii come from seismic-wave arrival times." },
      { title: "Irrigation Designer", sector: "Agriculture", description: "Lays out circular sprinkler and centre-pivot coverage, and uses circle equations to make sure every part of the field gets water." },
    ],
    mathInAction: {
      problem:
        "A new cellular tower is installed exactly halfway between Town A at ⟦(-4, 7)⟧ and Town B at ⟦(6, -1)⟧ (1 unit = 1 km). Its signal reaches 8 km in all directions. (a) Write the equation of the signal boundary. (b) Does a farm at ⟦(-5, -1)⟧ get signal? (c) Does Town B get signal?",
      parts: ["Signal boundary equation", "Farm at (−5, −1)", "Town B"],
      steps: [
        { text: "The tower is at the midpoint of AB.", latex: tex`(h, k) = \left(\frac{-4 + 6}{2}, \frac{7 + (-1)}{2}\right) = (1, 3)` },
        { text: "Substitute the centre and ⟦r = 8⟧.", latex: tex`(x - 1)^2 + (y - 3)^2 = 64` },
        { text: "Test the farm.", latex: tex`(-5 - 1)^2 + (-1 - 3)^2 = 36 + 16 = 52 < 64 \Rightarrow \text{inside}` },
        { text: "Test Town B.", latex: tex`(6 - 1)^2 + (-1 - 3)^2 = 25 + 16 = 41 < 64 \Rightarrow \text{inside}` },
      ],
      answer: "(a) ⟦(x - 1)^2 + (y - 3)^2 = 64⟧; (b) **Yes**, the farm is inside (52 < 64); (c) **Yes**, Town B is inside (41 < 64, about 6.4 km from the tower).",
    },
    tryItOut: {
      mode: "desmos",
      title: "Cell Tower Coverage Planner",
      mission: "Move the tower (h, k) and change its range R. Cover all three towns with ONE tower using the smallest possible radius.",
      challenges: [
        "With the default tower, which towns are covered? Confirm each one by substituting into the equation.",
        "Cover all three towns. What is your smallest R? Record your circle's equation.",
        "Place the tower so that Town A and Town C are exactly ON the circle. What do you notice about the tower's position?",
        "Find a tower location and radius where exactly two towns are covered and the third is outside by less than 1 km.",
      ],
      expressions: [
        { id: "h", latex: "h=1", slider: { min: -10, max: 10, step: 0.5 } },
        { id: "k", latex: "k=3", slider: { min: -10, max: 10, step: 0.5 } },
        { id: "R", latex: "R=8", slider: { min: 1, max: 14, step: 0.1 } },
        { id: "circ", latex: "(x-h)^2+(y-k)^2\\le R^2", color: "blue" },
        { id: "T", latex: "(h,k)", color: "black", label: "tower", showLabel: true },
        { id: "A", latex: "(-4,7)", color: "red", label: "Town A", showLabel: true },
        { id: "B", latex: "(6,-1)", color: "red", label: "Town B", showLabel: true },
        { id: "C", latex: "(-6,-4)", color: "red", label: "Town C", showLabel: true },
      ],
      bounds: { left: -13, right: 13, bottom: -10, top: 13 },
      squareAxes: true,
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mpm2d-medians-altitudes-bisectors",
    title: "Medians, Altitudes & Perpendicular Bisectors",
    teaser: "Where should three towns build ONE hospital so the farthest town isn't left out?",
    level: "core",
    tags: ["median", "altitude", "perpendicular bisector", "circumcentre", "centroid", "orthocentre", "triangle centres"],
    covers: [5],
    whyLearn: [
      {
        q: "Where should three towns put a shared hospital?",
        a: "At the circumcentre, where the perpendicular bisectors of the triangle's sides meet. It's the same distance from all three towns.",
      },
      {
        q: "Where do you balance a triangular sign on one finger?",
        a: "At the centroid, where the three medians meet. It's the triangle's centre of mass, which engineers use for balancing loads.",
      },
      {
        q: "What's the shortest path from a town to a straight highway?",
        a: "An altitude (a perpendicular). Planners use it to design the shortest access road to a new highway.",
      },
    ],
    coreMath: {
      summary:
        "Three special segments each give a triangle its own “centre”. A **median** joins a vertex to the midpoint of the opposite side, and the three medians meet at the **centroid** (balance point). An **altitude** runs from a vertex perpendicular to the opposite side, and the three meet at the **orthocentre**. A **perpendicular bisector** passes through a side's midpoint at 90°, and the three meet at the **circumcentre**, which is equidistant from all three vertices.",
      formulas: [
        { label: "Median from A", latex: tex`\text{line through } A \text{ and } M_{BC} = \left(\tfrac{x_B + x_C}{2}, \tfrac{y_B + y_C}{2}\right)` },
        { label: "Perpendicular bisector of AB", latex: tex`\text{through } M_{AB},\ \ m = -\frac{1}{m_{AB}}` },
        { label: "Altitude from C", latex: tex`\text{through } C,\ \ m = -\frac{1}{m_{AB}}` },
        { label: "Centroid", latex: tex`G = \left(\frac{x_A + x_B + x_C}{3},\ \frac{y_A + y_B + y_C}{3}\right)` },
      ],
      keyIdeas: [
        "Median → **midpoint**. Altitude → **perpendicular** slope. Perpendicular bisector → **both**.",
        "To find where two lines meet, solve their equations as a linear system.",
        "The circumcentre is the centre of the circle through all three vertices.",
        "In a right triangle, the circumcentre is the midpoint of the hypotenuse.",
      ],
    },
    civilian: {
      title: "Placing a shared regional hospital",
      scenario:
        "Three towns sit at A(−6, −2), B(4, −4) and C(0, 6) (km). The perpendicular bisector of AB passes through (−1, −3) with slope 5. The perpendicular bisector of BC passes through (2, 1) with slope 2/5. Solving the system gives the circumcentre ⟦\\left(-\\tfrac{9}{23}, \\tfrac{1}{23}\\right) \\approx (-0.39, 0.04)⟧, about 6.0 km from every town. That's the fairest site if travel time is all that matters.",
      figures: [
        { label: "Circumcentre", value: "≈ (−0.39, 0.04)" },
        { label: "Distance to each town", value: "≈ 6.0 km" },
        { label: "Centroid (balance pt)", value: "(−0.67, 0)" },
      ],
      takeaway: "Perpendicular bisectors turn “fair to everyone” into a precise point on a map.",
    },
    careers: [
      { title: "Health Services Planner", sector: "Public Health", description: "Locates hospitals, clinics and ambulance bases using triangle centres and distance models so no community is left far from care." },
      { title: "Mechanical Engineer", sector: "Engineering", description: "Finds centroids of triangular plates and brackets to predict balance and stress in machines and structures." },
      { title: "Wireless Network Designer", sector: "Telecom", description: "Places access points at circumcentres so three key locations sit exactly on the edge of strong coverage." },
    ],
    mathInAction: {
      problem:
        "Triangle ABC has vertices ⟦A(-6, -2)⟧, ⟦B(4, -4)⟧ and ⟦C(0, 6)⟧. (a) Find the equation of the median from C. (b) Find the equation of the altitude from C. (c) Find the equation of the perpendicular bisector of AB.",
      parts: ["Median from C", "Altitude from C", "Perpendicular bisector of AB"],
      steps: [
        { text: "Midpoint of AB (needed for the median and the bisector).", latex: tex`M_{AB} = \left(\frac{-6 + 4}{2}, \frac{-2 + (-4)}{2}\right) = (-1, -3)` },
        { text: "(a) Median: line through C(0, 6) and (−1, −3).", latex: tex`m = \frac{-3 - 6}{-1 - 0} = 9 \;\Rightarrow\; y = 9x + 6` },
        { text: "Slope of AB, then the perpendicular slope.", latex: tex`m_{AB} = \frac{-4 - (-2)}{4 - (-6)} = -\frac{1}{5} \;\Rightarrow\; m_\perp = 5` },
        { text: "(b) Altitude: slope 5 through C(0, 6).", latex: tex`y = 5x + 6` },
        { text: "(c) Perpendicular bisector: slope 5 through ⟦M_{AB}(-1, -3)⟧.", latex: tex`y + 3 = 5(x + 1) \Rightarrow y = 5x + 2` },
      ],
      answer: "(a) Median: ⟦y = 9x + 6⟧; (b) Altitude: ⟦y = 5x + 6⟧; (c) Perpendicular bisector: ⟦y = 5x + 2⟧. (The altitude and bisector are parallel, as both are ⊥ AB.)",
    },
    tryItOut: {
      mode: "desmos",
      title: "Triangle Centre Finder",
      mission: "Drag the three towns A, B, C. The three perpendicular bisectors (red) always meet at one point: the hospital site that's equally far from every town.",
      challenges: [
        "Drag C until the circumcentre lands outside the triangle. What kind of triangle did you make?",
        "Make a right triangle. Where is the circumcentre now?",
        "Turn on the medians (click their circles in the list). Do they meet at the same point as the bisectors? When might they?",
        "Make an equilateral-looking triangle. What happens to all the centres?",
      ],
      expressions: [
        { id: "A", latex: "A=(-6,-2)", color: "black", label: "A", showLabel: true },
        { id: "B", latex: "B=(4,-4)", color: "black", label: "B", showLabel: true },
        { id: "C", latex: "C=(0,6)", color: "black", label: "C", showLabel: true },
        { id: "tri", latex: "\\operatorname{polygon}(A,B,C)", color: "blue" },
        { id: "pAB", latex: "(x-\\frac{A.x+B.x}{2})(B.x-A.x)+(y-\\frac{A.y+B.y}{2})(B.y-A.y)=0", color: "red", lineStyle: "DASHED" },
        { id: "pBC", latex: "(x-\\frac{B.x+C.x}{2})(C.x-B.x)+(y-\\frac{B.y+C.y}{2})(C.y-B.y)=0", color: "red", lineStyle: "DASHED" },
        { id: "pCA", latex: "(x-\\frac{C.x+A.x}{2})(A.x-C.x)+(y-\\frac{C.y+A.y}{2})(A.y-C.y)=0", color: "red", lineStyle: "DASHED" },
        { id: "G", latex: "G=(\\frac{A.x+B.x+C.x}{3},\\frac{A.y+B.y+C.y}{3})", color: "green", label: "centroid", showLabel: true, hidden: true },
        { id: "mA", latex: "\\left(A.x+t\\left(\\frac{B.x+C.x}{2}-A.x\\right),A.y+t\\left(\\frac{B.y+C.y}{2}-A.y\\right)\\right)", color: "green", hidden: true },
        { id: "mB", latex: "\\left(B.x+t\\left(\\frac{C.x+A.x}{2}-B.x\\right),B.y+t\\left(\\frac{C.y+A.y}{2}-B.y\\right)\\right)", color: "green", hidden: true },
        { id: "mC", latex: "\\left(C.x+t\\left(\\frac{A.x+B.x}{2}-C.x\\right),C.y+t\\left(\\frac{A.y+B.y}{2}-C.y\\right)\\right)", color: "green", hidden: true },
      ],
      bounds: { left: -11, right: 11, bottom: -8, top: 9 },
      squareAxes: true,
    },
  },
]
