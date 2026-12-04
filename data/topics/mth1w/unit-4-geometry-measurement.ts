import type { Topic } from "../../../types/curriculum"

const tex = String.raw

export const mth1wUnit4Topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-angle-relationships",
    title: "Angle Relationships: Parallel Lines, Triangles & Polygons",
    teaser: "Why is every stop sign's corner exactly 135°, and how do carpenters cut a perfect hexagon?",
    level: "core",
    tags: ["angles", "parallel lines", "transversal", "alternate angles", "corresponding angles", "triangle sum", "polygons", "exterior angle"],
    covers: [0],
    whyLearn: [
      {
        q: "Why is every corner of a stop sign 135°?",
        a: "A stop sign is a regular octagon. Its interior angles add to ⟦(8 - 2) \\times 180^\\circ = 1080^\\circ⟧, and ⟦1080^\\circ \\div 8 = 135^\\circ⟧. Sign makers cut every corner to that angle so the eight sides close up perfectly.",
      },
      {
        q: "Why do bees build hexagons?",
        a: "Each interior angle of a regular hexagon is 120°, and three of them meet at a point to make exactly 360°. Hexagons tile with no gaps and use less wax per cell than squares or triangles.",
      },
      {
        q: "How do pool players bank a ball off the rail?",
        a: "The ball leaves the rail at the same angle it hit it. Players imagine the rail as a mirror and use equal angles (and parallel-line angle rules) to aim at a spot on the cushion.",
      },
      {
        q: "How does a carpenter build a hexagonal planter box?",
        a: "Each exterior angle of a regular hexagon is ⟦360^\\circ \\div 6 = 60^\\circ⟧, so each board end is cut at half of that: a 30° mitre. Twelve 30° cuts and the box closes perfectly.",
      },
    ],
    coreMath: {
      summary:
        "Angles on a straight line add to 180° (**supplementary**); opposite angles at an intersection are equal. When a **transversal** crosses two **parallel** lines, **alternate** angles (Z-pattern) are equal, **corresponding** angles (F-pattern) are equal, and **co-interior** angles (C-pattern) add to 180°. The angles in any triangle add to 180°, and an **exterior angle** of a triangle equals the sum of the two opposite interior angles. For any polygon with ⟦n⟧ sides, the interior angles add to ⟦(n - 2) \\times 180^\\circ⟧ and the exterior angles always add to 360°.",
      formulas: [
        { label: "Parallel lines & a transversal", latex: tex`\text{alternate: } a = b \qquad \text{corresponding: } a = c \qquad \text{co-interior: } a + d = 180^\circ` },
        { label: "Triangle", latex: tex`\angle A + \angle B + \angle C = 180^\circ \qquad \text{exterior } \angle = \angle A + \angle B` },
        { label: "Sum of interior angles of a polygon", latex: tex`S = (n - 2) \times 180^\circ` },
        { label: "Each angle of a regular polygon", latex: tex`\text{interior} = \frac{(n - 2) \times 180^\circ}{n} \qquad \text{exterior} = \frac{360^\circ}{n}` },
      ],
      keyIdeas: [
        "Parallel-line rules only work if the lines are actually parallel. Look for arrow marks.",
        "Always give a reason: “alternate angles”, “angles in a triangle”, not just a number.",
        "Exterior angles of any convex polygon add to 360°, no matter how many sides.",
        "A regular polygon tiles the plane only if its interior angle divides 360° evenly (triangles, squares, hexagons).",
      ],
    },
    civilian: {
      title: "Building a hexagonal garden bed",
      scenario:
        "You're building a raised garden bed in the shape of a regular hexagon from six 60 cm boards. The interior angle at each corner is ⟦\\frac{(6 - 2) \\times 180^\\circ}{6} = 120^\\circ⟧, so each board end needs a mitre cut of ⟦\\frac{180^\\circ - 120^\\circ}{2} = 30^\\circ⟧. Cut at 45° (like a picture frame) and the six boards would only close into a square with gaps. An octagonal bed needs 22.5° cuts, because each exterior angle is 45°.",
      figures: [
        { label: "Interior angle", value: "120°" },
        { label: "Mitre cut (hexagon)", value: "30°" },
        { label: "Mitre cut (octagon)", value: "22.5°" },
      ],
      takeaway: "Polygon angle formulas tell you exactly where to set the saw, before you waste any wood.",
    },
    careers: [
      { title: "Carpenter / Finish Carpenter", sector: "Skilled Trades", description: "Calculates mitre and bevel angles for trim, stairs and frames so pieces meet tightly, using polygon and supplementary-angle rules." },
      { title: "Civil Engineer", sector: "Infrastructure", description: "Designs intersections where roads cross at angles, using parallel-line angle rules to lay out lanes, ramps and sightlines." },
      { title: "Game Level Designer", sector: "Entertainment", description: "Programs how lasers, balls and light bounce off walls by applying equal-angle reflection rules thousands of times per second." },
      { title: "Architect", sector: "Design", description: "Uses interior-angle sums to design polygonal rooms, roofs and tiled floors that fit together with no gaps." },
    ],
    mathInAction: {
      problem:
        "Two parallel roads, Main St and King St, are crossed by a straight railway. The railway makes a 62° angle with Main St (measured on the east side, above Main St). A walking path joins the railway to King St, making a 48° angle with King St, and forms a triangle with the railway and King St.\n(a) Find the angle between the railway and King St inside the triangle.\n(b) Find the third angle of the triangle.\n(c) Find the exterior angle at the path's corner on King St.",
      parts: ["Railway–King St angle", "Third angle of the triangle", "Exterior angle"],
      steps: [
        { text: "Main St ∥ King St and the railway is a transversal. The 62° angle and the angle inside the triangle at King St are alternate angles.", latex: tex`\angle(\text{railway}, \text{King}) = 62^\circ \quad \text{(alternate angles)}` },
        { text: "The angles in the triangle add to 180°.", latex: tex`62^\circ + 48^\circ + x = 180^\circ \Rightarrow x = 70^\circ` },
        { text: "The exterior angle at the path's corner equals the sum of the two opposite interior angles.", latex: tex`\text{exterior} = 62^\circ + 70^\circ = 132^\circ` },
        { text: "Check: it should also be supplementary to the 48° interior angle there.", latex: tex`180^\circ - 48^\circ = 132^\circ \ \checkmark` },
      ],
      answer: "(a) **62°** (alternate angles). (b) **70°** (angles in a triangle). (c) **132°** (exterior angle = sum of the opposite interior angles).",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "GeoGebra",
      title: "Parallel Lines & Related Angles",
      url: "https://www.geogebra.org/m/SWWa3qyD",
      mission: "Tick one angle-pair box at a time, then drag the green points to change the angles. Find out which pairs always stay equal and which always add to 180°.",
      challenges: [
        "Tick Show Corresponding Angles and drag the green points. Do the red and blue angles stay equal? Which letter pattern (Z, F or C) do they make?",
        "Tick Show Alternate Interior Angles. Are they equal or supplementary? Check that they form a Z.",
        "Tick Show Same-Side Interior Angles (the co-interior angles from The Core Math). What do the two angles always add to?",
        "Drag until one angle reads about 73°. Predict all 8 angles at the two crossings, then tick each pair to check.",
      ],
      timeEstimate: "10–15 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-pythagorean-theorem",
    title: "The Pythagorean Theorem",
    teaser: "Is a 65-inch TV actually 65 inches wide? (Spoiler: not even close.)",
    level: "core",
    tags: ["Pythagorean theorem", "right triangles", "hypotenuse", "TV size", "ladder", "diagonal", "square roots"],
    covers: [1],
    migratedFrom: "Pythagorean Theorem",
    whyLearn: [
      {
        q: "Is a 65″ TV 65 inches wide?",
        a: "No. TVs are measured along the diagonal. A 16:9 screen with a 65″ diagonal is only about 56.7″ (144 cm) wide and 31.9″ (81 cm) tall. Measure your wall unit before you buy!",
      },
      {
        q: "How do builders check a corner is perfectly square without a giant protractor?",
        a: "The 3-4-5 rule: measure 3 m along one wall and 4 m along the other. If the diagonal between those marks is exactly 5 m, the corner is 90°, because ⟦3^2 + 4^2 = 5^2⟧.",
      },
      {
        q: "How much shorter is it to cut across a park instead of walking around it?",
        a: "Walking 300 m east then 400 m north is 700 m. Cutting diagonally is ⟦\\sqrt{300^2 + 400^2} = 500⟧ m. That's 200 m saved, which is why every park has a dirt path across the corner.",
      },
      {
        q: "How long a ladder do you need to reach a second-floor window?",
        a: "If the window is 6 m up and the ladder's base must be 1.5 m from the wall, you need ⟦\\sqrt{6^2 + 1.5^2} \\approx 6.18⟧ m of ladder. A 6 m ladder won't make it.",
      },
    ],
    coreMath: {
      summary:
        "In a **right triangle**, the side opposite the 90° angle is the **hypotenuse** (the longest side, ⟦c⟧). The **Pythagorean theorem** says the square on the hypotenuse equals the sum of the squares on the other two sides (the **legs**). Use it to find a missing side: add squares to find the hypotenuse, or subtract squares to find a leg. The **converse** also works: if ⟦a^2 + b^2 = c^2⟧, the triangle must have a right angle.",
      formulas: [
        { label: "Pythagorean theorem", latex: tex`a^2 + b^2 = c^2` },
        { label: "Find the hypotenuse", latex: tex`c = \sqrt{a^2 + b^2}` },
        { label: "Find a leg", latex: tex`a = \sqrt{c^2 - b^2}` },
        { label: "Screen width from diagonal (16:9)", latex: tex`w = d \cdot \frac{16}{\sqrt{16^2 + 9^2}} \approx 0.872\,d` },
      ],
      keyIdeas: [
        "Only works for right triangles. Check for the 90° angle first.",
        "The hypotenuse is always the longest side. If your answer for a leg is longer than ⟦c⟧, you added instead of subtracted.",
        "Pythagorean triples (3-4-5, 5-12-13, 8-15-17) and their multiples give whole-number sides.",
        "Square first, then add, then take the square root. ⟦\\sqrt{a^2 + b^2} \\neq a + b⟧.",
      ],
    },
    civilian: {
      title: "Will the new TV fit in the cabinet?",
      scenario:
        "Your family's TV cabinet opening is 120 cm wide. You want a 55″ TV (16:9). One ratio unit is ⟦55 \\div \\sqrt{16^2 + 9^2} = 55 \\div \\sqrt{337} \\approx 2.996⟧ in, so the screen is ⟦16 \\times 2.996 \\approx 47.9⟧ in wide and ⟦9 \\times 2.996 \\approx 27.0⟧ in tall. Converting, ⟦47.9 \\times 2.54 \\approx 121.8⟧ cm wide, and that's before the frame. It doesn't fit, even though “55 inches” sounds like 140 cm.",
      figures: [
        { label: "Screen width", value: "47.9″ ≈ 121.8 cm" },
        { label: "Screen height", value: "27.0″ ≈ 68.5 cm" },
        { label: "Cabinet", value: "120 cm ✗" },
      ],
      takeaway: "The diagonal is the hypotenuse. Use Pythagoras to turn the box size into the real width before you buy.",
    },
    careers: [
      { title: "Framer / Construction Worker", sector: "Skilled Trades", description: "Uses the 3-4-5 rule to square foundations and walls, and calculates rafter lengths from roof rise and run." },
      { title: "Firefighter", sector: "Emergency Services", description: "Positions ladders using the relationship between ladder length, base distance and height so the ladder reaches the window at a safe angle." },
      { title: "Audio-Visual Installer", sector: "Electronics", description: "Converts advertised screen diagonals into real widths and heights to plan wall mounts, cabinets and viewing distances." },
      { title: "Game Developer", sector: "Tech", description: "Calculates the straight-line distance between characters every frame with ⟦\\sqrt{\\Delta x^2 + \\Delta y^2}⟧ for collisions and line-of-sight." },
    ],
    mathInAction: {
      problem:
        "A painter leans a 6.5 m ladder against a house. For safety, the base is placed 1.6 m from the wall.\n(a) How high up the wall does the ladder reach?\n(b) The bottom of a window is 6.0 m above the ground. Does the ladder reach it?\n(c) A safety rule says the base should be about ¼ of the height reached away from the wall. Is the ladder set up safely?",
      parts: ["Height reached", "Does it reach the window?", "Safety check"],
      steps: [
        { text: "The ladder is the hypotenuse (6.5 m); the base distance is one leg (1.6 m). Find the other leg, the height h.", latex: tex`h^2 + 1.6^2 = 6.5^2` },
        { text: "Subtract to isolate ⟦h^2⟧.", latex: tex`h^2 = 42.25 - 2.56 = 39.69` },
        { text: "Take the square root.", latex: tex`h = \sqrt{39.69} = 6.3 \text{ m}` },
        { text: "Compare with the window: ⟦6.3 > 6.0⟧, so the ladder reaches 0.3 m above the window sill." },
        { text: "Safety rule: the base should be about a quarter of the height.", latex: tex`\frac{6.3}{4} = 1.575 \text{ m} \approx 1.6 \text{ m} \ \checkmark` },
      ],
      answer: "(a) **6.3 m**. (b) **Yes**, it reaches 0.3 m above the window. (c) **Yes**: ¼ of 6.3 m ≈ 1.6 m, which matches the base distance.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "tv-size-checker",
      title: "TV Size Mythbuster",
      mission: "Choose a TV by its advertised diagonal and see its true width and height. Then find the biggest TV that actually fits the cabinet.",
      challenges: [
        "With the cabinet at 140 cm × 90 cm, find the largest 16:9 TV (whole inches) that fits, including a 1 cm bezel.",
        "Switch to 4:3 with the same 65″ diagonal. Is the screen wider or narrower? Why?",
        "Check the widget's width for a 50″ TV by hand: width = 50 × 16 ÷ √337.",
        "Compare the screen area of one 65″ TV with two 46″ TVs. Which gives more picture?",
      ],
      config: { diagonal: 65, cabinetWidthCm: 140, cabinetHeightCm: 90 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-perimeter-area-composite",
    title: "Perimeter & Area of Composite Shapes",
    teaser: "Is one 18-inch pizza more food than two 12-inch pizzas?",
    level: "core",
    tags: ["perimeter", "area", "circumference", "composite shapes", "circle", "trapezoid", "landscaping", "pizza"],
    covers: [2],
    whyLearn: [
      {
        q: "Is one 18″ pizza more than two 12″ pizzas?",
        a: "Yes! One 18″ pizza is ⟦\\pi(9)^2 \\approx 254⟧ in². Two 12″ pizzas are ⟦2\\pi(6)^2 \\approx 226⟧ in². Area depends on the radius squared, so a bigger pizza wins by more than you'd guess.",
      },
      {
        q: "Why does a fence quote use perimeter, but sod uses area?",
        a: "Fencing goes around the edge (a length, in metres) while sod covers the surface (an area, in square metres). Mixing them up on a landscaping quote can cost hundreds of dollars.",
      },
      {
        q: "Why do flooring stores tell you to buy 10% extra?",
        a: "Composite rooms (L-shapes, closets, angled walls) mean tiles and planks get cut, and offcuts are wasted. Area × 1.1 covers the waste so you don't run short mid-job.",
      },
      {
        q: "How long is one lap of a running track?",
        a: "A standard track is two straights plus two semicircles. With 84.39 m straights and a 36.5 m inner radius, the inner edge is ⟦2(84.39) + 2\\pi(36.5) \\approx 398⟧ m. Lane 1 runners cover 400 m because they run a little outside the edge.",
      },
    ],
    coreMath: {
      summary:
        "**Perimeter** is the distance around a shape (a length). **Area** is the space inside (square units). A **composite shape** is made of simpler shapes. To find its area, split it into rectangles, triangles, trapezoids and circles, then **add** pieces or **subtract** holes. For perimeter, add only the outside edges: inside cut lines don't count. Circles use ⟦\\pi⟧: the circumference is ⟦\\pi d⟧ and the area is ⟦\\pi r^2⟧.",
      formulas: [
        { label: "Rectangle & triangle", latex: tex`A = lw \qquad A = \frac{bh}{2}` },
        { label: "Parallelogram & trapezoid", latex: tex`A = bh \qquad A = \frac{(a + b)h}{2}` },
        { label: "Circle", latex: tex`C = 2\pi r = \pi d \qquad A = \pi r^2` },
        { label: "Composite area", latex: tex`A_{\text{total}} = A_1 + A_2 + \dots - A_{\text{holes}}` },
      ],
      keyIdeas: [
        "Sketch and label every piece before calculating.",
        "Use the radius for area. If you're given a diameter, halve it first.",
        "Cutting a corner out of a rectangle (an L-shape) can leave the perimeter unchanged while the area drops.",
        "Doubling all lengths doubles the perimeter but multiplies the area by 4.",
      ],
    },
    civilian: {
      title: "Sodding the backyard",
      scenario:
        "A backyard is a 15 m × 12 m rectangle with a 5 m × 4 m patio in one corner, plus a round above-ground pool with a 2 m radius. Sod covers ⟦180 - 20 - \\pi(2)^2 \\approx 147.4⟧ m². With 10% extra for cutting, buy ⟦147.4 \\times 1.1 \\approx 162.2⟧, so 163 m² at $4.50/m² = $733.50. The fence around the yard is still 2(15) + 2(12) = 54 m: the patio and pool change how much sod you need, not the length of the boundary.",
      figures: [
        { label: "Sod area", value: "≈ 147.4 m²" },
        { label: "Sod cost (+10%)", value: "$733.50" },
        { label: "Fence", value: "54 m" },
      ],
      takeaway: "Area tells you what covers the ground; perimeter tells you what goes around it. Real quotes need both.",
    },
    careers: [
      { title: "Landscape Designer", sector: "Landscaping", description: "Measures irregular yards as combinations of rectangles, triangles and circles to price sod, stone and fencing accurately." },
      { title: "Flooring Installer", sector: "Skilled Trades", description: "Calculates the area of L-shaped and angled rooms, adds a waste factor and orders the right number of boxes of tile or hardwood." },
      { title: "Urban Planner", sector: "Municipal Government", description: "Computes lot areas and green-space percentages to check that new developments meet zoning bylaws." },
    ],
    mathInAction: {
      problem:
        "A school running track is a rectangle with a semicircle on each end. The straight sections are 84.39 m long and the inner radius of each semicircle is 36.5 m.\n(a) Find the length of one lap along the inside edge.\n(b) Find the area of the infield (everything inside the track).\n(c) Artificial turf costs $45 per m². How much would it cost to turf the infield?",
      parts: ["Inner lap length", "Infield area", "Turf cost"],
      steps: [
        { text: "Perimeter: two straights plus two semicircles. Two semicircles make one full circle.", latex: tex`P = 2(84.39) + 2\pi(36.5) \approx 168.78 + 229.34 = 398.1 \text{ m}` },
        { text: "Area: the middle rectangle is 84.39 m long and twice the radius (73 m) wide.", latex: tex`A_{\text{rect}} = 84.39 \times 73 \approx 6160.5 \text{ m}^2` },
        { text: "The two semicircles together make one circle of radius 36.5 m.", latex: tex`A_{\text{circle}} = \pi(36.5)^2 \approx 4185.4 \text{ m}^2` },
        { text: "Add the pieces.", latex: tex`A \approx 6160.5 + 4185.4 = 10\,345.9 \text{ m}^2` },
        { text: "Multiply by the cost per square metre.", latex: tex`10\,345.9 \times \$45 \approx \$465\,564` },
      ],
      answer: "(a) About **398.1 m**. (b) About **10 346 m²**. (c) About **$465 564**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "PhET",
      title: "Area Builder",
      url: "https://phet.colorado.edu/en/simulations/area-builder",
      embedUrl: "https://phet.colorado.edu/sims/html/area-builder/latest/area-builder_all.html",
      mission: "Build composite shapes from unit squares and triangles and predict their area and perimeter before the sim reveals them.",
      challenges: [
        "On the Explore screen, build two different shapes that both have an area of 12 square units. Do they have the same perimeter?",
        "Build the shape with area 12 that has the smallest possible perimeter. What shape is it?",
        "Build an L-shape, then remove one corner square. Did the perimeter go up, down or stay the same? Explain.",
        "On the Game screen, clear Level 3 with no mistakes.",
      ],
      timeEstimate: "10–15 min",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-surface-area-volume",
    title: "Surface Area & Volume of 3D Objects",
    teaser: "Why are pop cans the shape they are, and could a different shape save tonnes of aluminium?",
    level: "core",
    tags: ["surface area", "volume", "prism", "cylinder", "cone", "pyramid", "sphere", "capacity", "packaging"],
    covers: [3],
    whyLearn: [
      {
        q: "Why are pop cans shaped the way they are?",
        a: "A 355 mL cylinder uses the least aluminium when its height equals its diameter (about 7.7 cm by 7.7 cm). Real cans are taller and thinner because they're easier to hold and stack, and that costs extra metal on billions of cans.",
      },
      {
        q: "How much water does a backyard pool hold?",
        a: "A round pool 4.6 m across and 1.2 m deep holds ⟦\\pi(2.3)^2(1.2) \\approx 19.9⟧ m³, which is about 19 900 L. At 30 L per minute from a garden hose, that's roughly 11 hours to fill.",
      },
      {
        q: "Why does crushed ice melt faster than one big cube?",
        a: "Crushing keeps the volume the same but massively increases the surface area touching the warm drink. More surface means faster heat transfer.",
      },
      {
        q: "Why do HVAC technicians measure your room?",
        a: "Air conditioners are sized by the volume of air they must cool. A 4 m × 5 m room with a 2.5 m ceiling holds 50 m³ of air. Too small a unit runs constantly; too big a unit cycles on and off and leaves the room clammy.",
      },
    ],
    coreMath: {
      summary:
        "**Volume** is the space inside a 3D object (cubic units); **surface area** is the total area of all its faces (square units). For **prisms and cylinders**, volume = base area × height. **Pyramids and cones** hold exactly one-third of the prism or cylinder with the same base and height. A **sphere** has ⟦V = \\frac{4}{3}\\pi r^3⟧. Surface area is found by adding the areas of the faces; a net (the 3D shape unfolded flat) helps you see every face. Capacity: 1 cm³ = 1 mL and 1 m³ = 1000 L.",
      formulas: [
        { label: "Prism & cylinder", latex: tex`V = (\text{area of base}) \times h \qquad V_{\text{cyl}} = \pi r^2 h` },
        { label: "Cylinder surface area", latex: tex`SA = 2\pi r^2 + 2\pi r h` },
        { label: "Pyramid & cone", latex: tex`V = \frac{1}{3}(\text{area of base})h \qquad V_{\text{cone}} = \frac{1}{3}\pi r^2 h` },
        { label: "Cone surface area & sphere", latex: tex`SA_{\text{cone}} = \pi r^2 + \pi r s \qquad V_{\text{sphere}} = \frac{4}{3}\pi r^3,\ SA = 4\pi r^2` },
      ],
      keyIdeas: [
        "For a cone or pyramid, ⟦s⟧ is the slant height. Find it with the Pythagorean theorem: ⟦s = \\sqrt{r^2 + h^2}⟧.",
        "For a fixed volume, the cylinder with the least surface area has height = diameter.",
        "Doubling every dimension multiplies surface area by 4 and volume by 8.",
        "Check units: area in cm², volume in cm³, capacity in mL or L.",
      ],
    },
    civilian: {
      title: "Filling the backyard pool",
      scenario:
        "Your family's round above-ground pool is 4.6 m in diameter, filled to 1.2 m deep. Its volume is ⟦\\pi(2.3)^2(1.2) \\approx 19.94⟧ m³, which is about 19 900 L, since each cubic metre holds 1000 L. A garden hose delivers about 30 L per minute, so filling takes about ⟦19\\,900 \\div 30 \\approx 663⟧ minutes, or roughly 11 hours. Start it the night before the pool party!",
      figures: [
        { label: "Volume", value: "≈ 19.9 m³" },
        { label: "Water", value: "≈ 19 900 L" },
        { label: "Fill time", value: "≈ 11 h" },
      ],
      takeaway: "Volume turns a pool, tank or room into numbers you can plan with: litres, cost and time.",
    },
    careers: [
      { title: "Packaging Engineer", sector: "Manufacturing", description: "Designs boxes, bottles and cans that hold a set volume with the least material, saving companies money and cutting waste." },
      { title: "HVAC Technician", sector: "Skilled Trades", description: "Calculates room volumes to size furnaces and air conditioners, and duct surface areas to estimate heat loss." },
      { title: "Civil Engineer", sector: "Construction", description: "Calculates the volume of concrete for foundations, columns and cylindrical piers, ordering exactly enough truckloads." },
    ],
    mathInAction: {
      problem:
        "A waffle cone has a radius of 2.5 cm and a height of 12 cm. It's filled with ice cream, with a hemisphere of ice cream (radius 2.5 cm) on top.\n(a) Find the total volume of ice cream.\n(b) Find the slant height of the cone.\n(c) How much waffle is needed for the cone's curved surface (lateral area)?",
      parts: ["Total volume", "Slant height", "Lateral area of the cone"],
      steps: [
        { text: "Volume of the cone.", latex: tex`V_{\text{cone}} = \frac{1}{3}\pi(2.5)^2(12) = 25\pi \approx 78.5 \text{ cm}^3` },
        { text: "Volume of the hemisphere (half a sphere).", latex: tex`V_{\text{hemi}} = \frac{1}{2} \cdot \frac{4}{3}\pi(2.5)^3 \approx 32.7 \text{ cm}^3` },
        { text: "Add them.", latex: tex`V \approx 78.5 + 32.7 = 111.3 \text{ cm}^3` },
        { text: "The slant height is the hypotenuse of a right triangle with legs r = 2.5 and h = 12.", latex: tex`s = \sqrt{2.5^2 + 12^2} = \sqrt{150.25} \approx 12.26 \text{ cm}` },
        { text: "The waffle is only the curved (lateral) surface, so leave out the base circle.", latex: tex`A = \pi r s = \pi(2.5)(12.26) \approx 96.3 \text{ cm}^2` },
      ],
      answer: "(a) About **111.3 cm³** (≈ 111 mL). (b) About **12.26 cm**. (c) About **96.3 cm²** of waffle.",
    },
    tryItOut: {
      mode: "interactive-widget",
      widget: "can-design-studio",
      title: "Soda-Can Design Studio",
      mission: "Redesign the 355 mL pop can. Change the radius (the height adjusts to keep the volume fixed) and find the shape that uses the least aluminium.",
      challenges: [
        "Find the radius that gives the smallest surface area. What do you notice about the height compared with the diameter?",
        "A real can is about 3.3 cm in radius. How much extra aluminium (%) does it use compared with the best design?",
        "Try a very skinny can (r = 2 cm) and a very wide one (r = 7 cm). Which wastes more metal?",
        "Explain why companies still make tall, thin cans even though they use more material.",
      ],
      config: { volume: 355 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-unit-conversions",
    title: "Unit Conversions: Metric & Imperial",
    teaser: "How did a units mix-up leave an Air Canada jet out of fuel at 41 000 feet?",
    level: "core",
    tags: ["unit conversion", "metric", "imperial", "dimensional analysis", "temperature", "Gimli Glider", "kilograms", "pounds"],
    covers: [4],
    whyLearn: [
      {
        q: "How did a 1983 Air Canada flight run out of fuel in mid-air?",
        a: "Ground crew converted the fuel using pounds per litre (1.77) instead of kilograms per litre (0.803). The jet got less than half the fuel it needed, ran dry over Manitoba and glided to a landing at an old airbase in Gimli. It's now called the “Gimli Glider”.",
      },
      {
        q: "How did NASA lose a Mars spacecraft?",
        a: "In 1999 one team gave thruster data in pound-force seconds and another read it as newton-seconds. The Mars Climate Orbiter flew too close to Mars and was destroyed. That's a mission worth about $125 million, lost to a units mismatch.",
      },
      {
        q: "Why does the US speed limit sign say 65?",
        a: "It's in miles per hour. 65 mph ≈ 105 km/h. Drive a rental car across the border without converting and you could be speeding, or crawling.",
      },
      {
        q: "Why does the recipe say to bake at 350°?",
        a: "American recipes use Fahrenheit. 350 °F is about 177 °C. Set your Canadian oven to 350 °C (which most ovens can't even reach) and dinner is charcoal.",
      },
    ],
    coreMath: {
      summary:
        "Converting units means multiplying by a **conversion factor** equal to 1, like ⟦\\frac{2.54 \\text{ cm}}{1 \\text{ in}}⟧. Write it so the unit you want to get rid of cancels: this is **dimensional analysis**. Metric units are based on powers of 10 (kilo = 1000, centi = ⟦\\frac{1}{100}⟧, milli = ⟦\\frac{1}{1000}⟧). For area and volume, the factor is squared or cubed: 1 m² = 10 000 cm². Temperature isn't a simple multiplication because the scales start at different points: ⟦F = 1.8C + 32⟧.",
      formulas: [
        { label: "Key conversion factors", latex: tex`1 \text{ in} = 2.54 \text{ cm} \quad 1 \text{ mi} \approx 1.609 \text{ km} \quad 1 \text{ kg} \approx 2.205 \text{ lb} \quad 1 \text{ US gal} \approx 3.785 \text{ L}` },
        { label: "Dimensional analysis", latex: tex`100\ \frac{\text{km}}{\text{h}} \times \frac{1 \text{ mi}}{1.609 \text{ km}} \approx 62.1\ \frac{\text{mi}}{\text{h}}` },
        { label: "Temperature", latex: tex`F = 1.8C + 32 \qquad C = \frac{F - 32}{1.8}` },
        { label: "Area and volume conversions", latex: tex`1 \text{ m}^2 = 100^2 \text{ cm}^2 = 10\,000 \text{ cm}^2 \qquad 1 \text{ m}^3 = 1000 \text{ L}` },
      ],
      keyIdeas: [
        "Write units in every step. If they don't cancel to what you want, the factor is upside down.",
        "Converting to a smaller unit gives a bigger number (3 m = 300 cm).",
        "−40° is the same in Celsius and Fahrenheit.",
        "Squares and cubes: a 2 m × 3 m rug is 6 m², which is 60 000 cm², not 600 cm².",
      ],
    },
    civilian: {
      title: "Is gas really cheaper in Buffalo?",
      scenario:
        "Ontario gas is $1.45/L. Across the border it's US$3.29 per US gallon. Convert to litres: US$3.29 ÷ 3.785 ≈ US$0.869/L. At an exchange rate of $1.38 CAD per US dollar, that's ⟦0.869 \\times 1.38 \\approx \\$1.20⟧ CAD/L. Filling a 50 L tank saves about ⟦(1.45 - 1.20) \\times 50 \\approx \\$12.50⟧, but if you drive 40 km out of your way to get there, the extra gas and time can wipe that out.",
      figures: [
        { label: "US price", value: "US$3.29/gal" },
        { label: "Converted", value: "≈ C$1.20/L" },
        { label: "Saving on 50 L", value: "≈ $12.50" },
      ],
      takeaway: "Prices in different units and currencies can't be compared until you convert both to the same unit.",
    },
    careers: [
      { title: "Aircraft Fuel Planner / Pilot", sector: "Aviation", description: "Converts fuel between litres, kilograms and pounds for every flight, and double-checks the numbers because a units error can be catastrophic." },
      { title: "Registered Nurse", sector: "Health Care", description: "Converts patient weights from pounds to kilograms and medication amounts between mg and mL, where an error by a factor of 10 is dangerous." },
      { title: "CNC Machinist", sector: "Manufacturing", description: "Works with drawings in both inches and millimetres, converting to tolerances as small as a hundredth of a millimetre." },
      { title: "Chef", sector: "Food Service", description: "Converts American recipes from cups, ounces and °F to grams, millilitres and °C, and scales them up for large orders." },
    ],
    mathInAction: {
      problem:
        "Air Canada Flight 143 (1983) needed 22 300 kg of fuel. The tanks already held 7682 L. Jet fuel has a density of 0.803 kg/L, but the crew mistakenly used 1.77 (which is pounds per litre).\n(a) Using 1.77, how much fuel did the crew think was already on board, and how many litres did they add?\n(b) The crew added that amount. What mass of fuel was actually on board?\n(c) What percent of the needed fuel was that?",
      parts: ["The crew's calculation", "Actual fuel on board", "Percent of the fuel needed"],
      steps: [
        { text: "The crew multiplied by 1.77 and thought the answer was in kilograms.", latex: tex`7682 \times 1.77 \approx 13\,597 \text{ “kg” (really lb)}` },
        { text: "They then calculated the fuel to add by dividing the shortfall by 1.77 again.", latex: tex`\frac{22\,300 - 13\,597}{1.77} \approx 4917 \text{ L}` },
        { text: "Total fuel on board in litres.", latex: tex`7682 + 4917 = 12\,599 \text{ L}` },
        { text: "Convert to kilograms using the correct density.", latex: tex`12\,599 \text{ L} \times 0.803\ \frac{\text{kg}}{\text{L}} \approx 10\,117 \text{ kg}` },
        { text: "Compare with the 22 300 kg needed.", latex: tex`\frac{10\,117}{22\,300} \times 100\% \approx 45\%` },
      ],
      answer: "(a) They thought **13 597 kg** was on board and added **4917 L**. (b) Only about **10 117 kg**. (c) About **45%** of the fuel needed, which is why the plane ran out halfway.",
    },
    tryItOut: {
      mode: "desmos",
      title: "Celsius vs Fahrenheit: Test the Shortcut",
      mission: "The blue line is the exact conversion F = 1.8C + 32. The orange line is the popular shortcut “double it and add 30”. Find where the shortcut works and where it fails.",
      challenges: [
        "Find where the blue line crosses the dashed line y = x. What temperature is the same in both scales?",
        "Find where the shortcut and the exact rule agree exactly. What Celsius temperature is it?",
        "For which Celsius temperatures is the shortcut off by more than 5 °F? Use the graph to estimate.",
        "Keep a = 2 (easy to double in your head) and change only b. Which b keeps the shortcut within 3 °F for every temperature from 0 °C to 30 °C?",
      ],
      expressions: [
        { id: "exact", latex: "y=1.8x+32", color: "blue", label: "exact", showLabel: true },
        { id: "a", latex: "a=2", slider: { min: 1, max: 3, step: 0.05 } },
        { id: "b", latex: "b=30", slider: { min: 0, max: 40, step: 1 } },
        { id: "rule", latex: "y=ax+b", color: "orange", lineStyle: "DASHED" },
        { id: "same", latex: "y=x", color: "black", lineStyle: "DOTTED" },
        { id: "p40", latex: "(-40,-40)", color: "red", label: "−40° = −40°", showLabel: true },
      ],
      bounds: { left: -50, right: 50, bottom: -60, top: 130 },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mth1w-constructions-circles",
    title: "Geometric Constructions & Circle Properties",
    teaser: "How does an archaeologist rebuild a whole plate from one broken piece?",
    level: "core",
    tags: ["constructions", "perpendicular bisector", "angle bisector", "circle", "chord", "radius", "tangent", "circumcentre"],
    covers: [5],
    whyLearn: [
      {
        q: "How can you find the original size of a broken plate?",
        a: "Draw two chords on the fragment's edge and construct their perpendicular bisectors. Every perpendicular bisector of a chord passes through the centre, so where they cross is the plate's centre, and the radius follows.",
      },
      {
        q: "Where should a cell tower go to serve three towns equally?",
        a: "At the point the same distance from all three: where the perpendicular bisectors of the triangle's sides meet (the circumcentre). A circle centred there passes through all three towns.",
      },
      {
        q: "How do you make a perfect 60° angle without a protractor?",
        a: "With a compass: draw a circle, then mark off one radius along it from any point. The two points and the centre form an equilateral triangle, so every angle is exactly 60°.",
      },
    ],
    coreMath: {
      summary:
        "A **construction** uses only a compass and a straightedge. Key constructions: the **perpendicular bisector** of a segment (every point on it is equally far from both ends), the **angle bisector** (every point on it is equally far from both arms), and the **equilateral triangle**. Circle properties: a **radius** goes from the centre to the circle; a **chord** joins two points on it; the perpendicular from the centre to a chord **bisects** the chord; a **tangent** touches the circle once and is perpendicular to the radius at that point.",
      formulas: [
        { label: "Chord distance from centre (Pythagoras)", latex: tex`\left(\frac{\text{chord}}{2}\right)^2 + d^2 = r^2` },
        { label: "Circumference & area", latex: tex`C = 2\pi r = \pi d \qquad A = \pi r^2` },
        { label: "Radius from chord and arc height (sagitta h)", latex: tex`r = \frac{(\text{chord}/2)^2 + h^2}{2h}` },
      ],
      keyIdeas: [
        "The perpendicular bisector of any chord passes through the centre of the circle.",
        "Two chords' perpendicular bisectors are enough to locate the centre.",
        "A tangent line is always at 90° to the radius at the point of contact.",
        "The circumcentre is equidistant from a triangle's three vertices; the incentre (where the angle bisectors meet) is equidistant from its three sides.",
      ],
    },
    civilian: {
      title: "Rebuilding a broken plate",
      scenario:
        "You find a curved piece of an old plate. Its straight edge-to-edge chord is 16 cm, and the curve rises 4 cm above the middle of the chord. The perpendicular from the centre bisects the chord into two 8 cm halves, so ⟦8^2 + (r - 4)^2 = r^2⟧. Expanding: ⟦64 + r^2 - 8r + 16 = r^2⟧, so ⟦8r = 80⟧ and ⟦r = 10⟧ cm. The plate was 20 cm across, with a circumference of about ⟦\\pi(20) \\approx 62.8⟧ cm.",
      figures: [
        { label: "Chord", value: "16 cm" },
        { label: "Arc height", value: "4 cm" },
        { label: "Original plate", value: "20 cm across" },
      ],
      takeaway: "A chord and its perpendicular bisector turn a fragment into a full circle.",
    },
    careers: [
      { title: "Archaeologist", sector: "Heritage & Museums", description: "Reconstructs pottery, wheels and round structures from fragments by locating the centre with chord bisectors and estimating the original radius." },
      { title: "Telecommunications Planner", sector: "Telecom", description: "Places towers at circumcentres and plans circular coverage zones so towns are served with the fewest towers possible." },
      { title: "CAD Drafter", sector: "Engineering", description: "Uses digital construction tools (bisectors, tangents, arcs) to draw precise machine parts and building plans." },
    ],
    mathInAction: {
      problem:
        "A straight path 24 m long crosses a circular fountain plaza from edge to edge. The path's closest point to the centre of the plaza is 5 m away.\n(a) Find the radius of the plaza.\n(b) Find the circumference of the plaza.\n(c) Find the area of the plaza.",
      parts: ["Radius", "Circumference", "Area"],
      steps: [
        { text: "The path is a chord. The perpendicular from the centre bisects it, so each half is 12 m. This forms a right triangle with legs 12 m and 5 m; the radius is the hypotenuse.", latex: tex`r^2 = 12^2 + 5^2 = 144 + 25 = 169` },
        { text: "Take the square root.", latex: tex`r = \sqrt{169} = 13 \text{ m}` },
        { text: "Circumference.", latex: tex`C = 2\pi(13) = 26\pi \approx 81.7 \text{ m}` },
        { text: "Area.", latex: tex`A = \pi(13)^2 = 169\pi \approx 530.9 \text{ m}^2` },
      ],
      answer: "(a) **13 m**. (b) **26π ≈ 81.7 m**. (c) **169π ≈ 530.9 m²**.",
    },
    tryItOut: {
      mode: "curated-activity",
      provider: "Euclidea",
      title: "Euclidea: Compass & Straightedge Puzzles",
      url: "https://www.euclidea.xyz/",
      mission: "Solve geometry construction puzzles using only a compass and straightedge, in as few moves as possible, just like the ancient Greeks.",
      challenges: [
        "Complete the first level: construct an equilateral triangle on a given segment.",
        "Find the level where you construct a perpendicular bisector. Explain why every point on it is equally far from both ends.",
        "Find a level that asks for the centre of a circle. Use two chords and their perpendicular bisectors.",
        "Earn the star for the fewest moves on any two levels.",
      ],
      timeEstimate: "15–20 min",
    },
  },
]
