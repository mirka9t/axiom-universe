/* =====================================================================
   AXIOM NEXUS — Mathematics, further practice (part 15)
   Angles & lines · Right triangles · Transformations · Solids · Trig
   ===================================================================== */
nxDeep("geo1/l1",{
 sec:[["Solved problems",[
  nxEg("Alternate interior angles","Two parallel lines are cut by a transversal. Alternate interior angles measure (3x + 15)° and (5x − 25)°: they are equal, so 3x + 15 = 5x − 25 → x = 20 → each is <b>75°</b>."),
  nxEg("Same-side interior angles","Same-side (co-interior) angles measure (2x + 10)° and (4x − 10)°. They're supplementary: 6x = 180 → x = 30 → <b>70° and 110°</b>.")]],
 ["Shapes that help you remember",[
  nxTab(["Pair","Shape it forms","Relationship"],[["Corresponding angles","F","Equal"],["Alternate interior angles","Z","Equal"],["Same-side interior angles","C (or U)","Add to 180°"]],"Parallel-line angle pairs"),
  "The converse also holds: if a transversal makes equal corresponding (or alternate) angles, the lines must be parallel. Geometry proofs and SAT questions use both directions.",
  nxMyth("“Same-side interior angles are equal.” They add to 180°. Only corresponding and alternate angles are equal.")]]],
 sum:["Parallel lines + transversal: corresponding and alternate angles are equal.","Same-side interior angles are supplementary.","F, Z and C shapes help identify the pairs.","Equal corresponding or alternate angles prove lines parallel.","Write an equation from the relationship and solve."],
 think:["Draw two parallel lines and a transversal; label all eight angles if one is 50°."],
 qs:[["A corresponding angle measures 68°. Its partner measures…",["68°","112°","22°","136°"],0,"Corresponding angles are equal."],
  ["A same-side interior angle is 115°. The other is…",["65°","115°","75°","25°"],0,"They add to 180°."],
  ["If alternate interior angles are equal, the lines are…",["parallel","perpendicular","intersecting at 45°","the same line"],0,"Converse of the alternate-angle theorem."]]});

nxDeep("geo1/l3",{
 sec:[["Solved problems",[
  nxEg("A ladder","A 13 m ladder stands with its foot 5 m from a wall. Height reached = √(13² − 5²) = √144 = <b>12 m</b>."),
  nxEg("Diagonal of a box","A box measures 3 × 4 × 12. The space diagonal = √(3² + 4² + 12²) = √169 = <b>13</b> (apply Pythagoras twice: the floor diagonal is 5, then √(5² + 12²) = 13)."),
  nxEg("Special triangles","An isosceles right triangle with hypotenuse 10 has legs 10/√2 = <b>5√2</b>.<br>An equilateral triangle with side 8 splits into two 30-60-90 triangles: height = 4√3; area = ½ × 8 × 4√3 = <b>16√3</b>.")]],
 ["Exact answers",[
  "SAT answer choices often use exact radicals. Keep √2 and √3 in your work instead of decimals, and simplify at the end: 6√2 rather than 8.485.",
  nxKey("Look for Pythagorean triples and their multiples before calculating: 5-12-13, 8-15-17, 7-24-25 save time.")]]],
 sum:["a² + b² = c²; c is opposite the right angle.","Apply Pythagoras twice for a box's space diagonal: √(a² + b² + c²).","45-45-90: legs x, hypotenuse x√2; 30-60-90: x, x√3, 2x.","An equilateral triangle with side s has height (√3/2)s.","Keep exact radicals until the end."],
 think:["Find the longest pencil that fits in a 20 × 15 × 10 cm pencil case."],
 qs:[["A right triangle has hypotenuse 25 and one leg 7. Find the other leg.",["24","18","26","√674"],0,"√(625 − 49)."],
  ["A 30-60-90 triangle has its longer leg 9. What is its hypotenuse?",["6√3","18","9√3","3√3"],0,"Short leg 3√3, hypotenuse 6√3."],
  ["What is the space diagonal of a 2 × 3 × 6 box?",["7","11","√13","6"],0,"√(4 + 9 + 36) = √49."]]});

nxDeep("geo1/l7",{
 sec:[["Coordinate rules",[
  nxTab(["Transformation","Rule"],[["Translation by (a, b)","(x, y) → (x + a, y + b)"],["Reflection in the x-axis","(x, y) → (x, −y)"],["Reflection in the y-axis","(x, y) → (−x, y)"],["Reflection in y = x","(x, y) → (y, x)"],["Rotation 90° anticlockwise about the origin","(x, y) → (−y, x)"],["Rotation 180° about the origin","(x, y) → (−x, −y)"],["Dilation by k from the origin","(x, y) → (kx, ky)"]],"Transformation rules")]],
 ["Solved problems",[
  nxEg("One point, three moves","Point P(3, −2).<br>Reflect in the y-axis: <b>(−3, −2)</b>. Rotate 90° anticlockwise about the origin: <b>(2, 3)</b>. Dilate by 2: <b>(6, −4)</b>."),
  nxEg("What stays the same","Translations, reflections and rotations are <b>rigid</b>: they keep lengths and angles, so the image is congruent. Dilations keep angles but multiply lengths by k, so the image is similar."),
  nxMyth("“A reflection in the y-axis changes the y-coordinate.” It flips left–right, so it changes the sign of x: (3, −2) → (−3, −2).")]]],
 sum:["Translations shift; reflections flip; rotations turn; dilations resize.","Rigid transformations produce congruent images.","Dilations produce similar images with lengths × k.","Know the coordinate rules for common reflections and rotations.","Sketch to check the direction of a rotation."],
 think:["Which single transformation is the same as reflecting in the x-axis and then in the y-axis?"],
 qs:[["Reflect (4, 1) in the x-axis.",["(4, −1)","(−4, 1)","(1, 4)","(−4, −1)"],0,"The y-coordinate changes sign."],
  ["Rotate (2, 5) by 180° about the origin.",["(−2, −5)","(5, 2)","(−5, 2)","(2, −5)"],0,"Both signs change."],
  ["A segment of length 4 is dilated by a factor of 3. Its new length is…",["12","7","4","64"],0,"Lengths multiply by k."]]});

nxDeep("geo2/l6",{
 sec:[["Solved problems",[
  nxEg("A cone","A cone has radius 3 and height 4, so its slant height is l = √(9 + 16) = 5.<br>Surface area = πr² + πrl = 9π + 15π = <b>24π</b>."),
  nxEg("A sphere","A sphere of radius 6 has surface area 4π(36) = <b>144π</b>."),
  nxEg("Similar solids","Two similar boxes have surface areas in the ratio 9 : 16. Length ratio = 3 : 4, so the volume ratio is 3³ : 4³ = <b>27 : 64</b>.")]],
 ["The scale-factor chain",[
  nxF("lengths : areas : volumes = k : k² : k³"),
  "Given any one of the three ratios, you can find the others: take square or cube roots to get k, then raise it to the power you need.",
  nxKey("Slant height is not the same as height. For a cone, use the height for volume (⅓πr²h) and the slant height for the curved surface (πrl).")]]],
 sum:["Cone surface area = πr² + πrl, with slant height l = √(r² + h²).","Sphere surface area = 4πr².","Similar solids: lengths k, areas k², volumes k³.","Move between ratios with roots and powers.","Height and slant height play different roles."],
 think:["If you double the radius of a sphere, how much more paint covers it? How much more air fills it?"],
 qs:[["What is the surface area of a cube with side 3?",["54","27","36","9"],0,"6 × 9."],
  ["What is the surface area of a sphere with radius 2?",["16π","8π","32π/3","4π"],0,"4π(4)."],
  ["Similar solids have volumes 8 and 125. What is the ratio of their surface areas?",["4 : 25","2 : 5","8 : 125","16 : 625"],0,"k = 2 : 5; areas k²."]]});

nxDeep("geo2/l7",{
 sec:[["Solved problems",[
  nxEg("A silo","A silo is a cylinder (radius 3 m, height 10 m) topped by a hemisphere of the same radius.<br>Cylinder: π(9)(10) = 90π. Hemisphere: ½ × (4/3)π(27) = 18π. Total = <b>108π ≈ 339 m³</b>."),
  nxEg("A pipe","A pipe has outer radius 5 cm, inner radius 4 cm and length 20 cm. Volume of material = π(25 − 16)(20) = <b>180π cm³</b>."),
  nxEg("Filling a tank","A tank measures 2 m × 1.5 m × 1 m = 3 m³ = 3,000 L. Filling at 25 L per minute takes 3,000 ÷ 25 = <b>120 minutes</b>.")]],
 ["Strategy for composite solids",[
  nxOl(["Split the solid into familiar parts (prisms, cylinders, cones, spheres).","Add volumes of joined parts; subtract volumes of holes.","Convert to the units the question wants (1 m³ = 1,000 L; 1 L = 1,000 cm³).","Check the answer's size against a rough estimate."]),
  nxMyth("“A hemisphere's volume is (4/3)πr².” A hemisphere is half a sphere: (2/3)πr³ — the radius is cubed.")]]],
 sum:["Split composite solids into standard parts.","Add joined parts; subtract hollow parts.","Hemisphere volume = (2/3)πr³.","1 m³ = 1,000 L; 1 L = 1,000 cm³.","Rate problems: time = volume ÷ rate."],
 think:["Estimate the volume of water in a cylindrical glass in your kitchen. Check with measurements."],
 qs:[["A cone (r = 2, h = 3) sits on a cylinder (r = 2, h = 6). What is the total volume?",["28π","24π","32π","36π"],0,"24π + 4π."],
  ["How many 250 mL cups can be filled from a 2 L bottle?",["8","4","12","80"],0,"2,000 ÷ 250."],
  ["A 10 × 10 × 10 cm block has a 4 × 4 cm square hole running through it. What volume of material remains?",["840 cm³","960 cm³","600 cm³","1,000 cm³"],0,"1,000 − 160."]]});

nxDeep("trig/l5",{
 sec:[["Solved problems",[
  nxEg("Using the Pythagorean identity","If sin θ = 3/5 and θ is acute, then cos²θ = 1 − 9/25 = 16/25 → cos θ = <b>4/5</b> and tan θ = <b>3/4</b> — a 3-4-5 triangle."),
  nxEg("Similar triangles share ratios","Every right triangle with a 30° angle is similar, so sin 30° = opposite ÷ hypotenuse is always 1/2, however big the triangle."),
  nxEg("Complementary angles","If cos(2x + 10)° = sin(3x − 5)° for acute angles, the angles are complementary: 2x + 10 + 3x − 5 = 90 → 5x = 85 → <b>x = 17</b>.")]],
 ["Why the identity is true",[
  "In a right triangle with hypotenuse 1, the legs are sin θ and cos θ. Pythagoras gives <b>sin²θ + cos²θ = 1</b> — for every angle. Trigonometric ratios are simply side ratios of similar right triangles, which is why they depend only on the angle.",
  nxKey("For SAT trig questions, sketch a right triangle and label the sides from the ratio you're given. The third side comes from Pythagoras.")]]],
 sum:["sin²θ + cos²θ = 1 for every angle.","Given one ratio, sketch a triangle and find the third side.","Trig ratios depend only on the angle because right triangles with equal angles are similar.","sin θ = cos(90° − θ); complementary angles swap sine and cosine.","Use exact values from special triangles where possible."],
 think:["If tan θ = 1, what are sin θ and cos θ? Draw the triangle."],
 qs:[["If cos θ = 5/13 and θ is acute, what is sin θ?",["12/13","8/13","5/12","13/12"],0,"5-12-13 triangle."],
  ["What is sin²(40°) + cos²(40°)?",["1","0","40","2"],0,"The Pythagorean identity."],
  ["If sin a° = cos(2a)° with both angles acute, what is a?",["30","45","60","15"],0,"a + 2a = 90."]]});
