/* =====================================================================
   AXIOM NEXUS — Mathematics, further chapters (part 3)
   Probability · Similarity & trigonometry · Measurement
   ===================================================================== */
nxDeep("probx/pr1",{
 sec:[["Counting outcomes systematically",[
  "Rolling two fair dice gives 6 × 6 = <b>36</b> equally likely ordered outcomes. Listing sums in a grid shows that some totals are much more likely than others:",
  nxTab(["Sum","Ways","Probability"],[["2","1","1/36"],["4","3","3/36"],["7","6","6/36 = 1/6"],["10","3","3/36"],["12","1","1/36"]],"Selected sums of two dice"),
  nxEg("Sum of at least 10","Sums 10, 11 and 12 occur in 3 + 2 + 1 = 6 ways, so P(sum ≥ 10) = 6/36 = <b>1/6</b>.")]],
 ["“At least one” via the complement",[
  nxEg("A famous gambling question","In the 1650s a French gambler asked mathematicians whether betting on at least one six in four rolls of a die was favourable.<br>P(no six in one roll) = 5/6, so P(no six in four rolls) = (5/6)⁴ = 625/1296.<br>P(at least one six) = 1 − 625/1296 = 671/1296 ≈ <b>0.518</b> — slightly better than even, so the bet was favourable.<br>Counting all the “at least one” cases directly would be much harder."),
  nxKey("For “at least one”, calculate “none” and subtract from 1.")]],
 ["Theory and experiment",[
  "<b>Theoretical probability</b> comes from reasoning about equally likely outcomes. <b>Experimental probability</b> (relative frequency) is what fraction of trials actually produced the event. With few trials they can differ a lot; with many trials the relative frequency tends to settle near the theoretical value — the <b>law of large numbers</b>. Ten coin flips might give 7 heads; ten thousand will give very close to half.",
  nxMyth("“After five heads in a row, tails is due.” Each flip of a fair coin is independent; the coin has no memory. The law of large numbers works by swamping early streaks with many later flips, not by correcting them.")]]],
 sum:["P(A) = favourable ÷ total, but only for equally likely outcomes.",
  "List the sample space carefully: two dice have 36 ordered outcomes.",
  "P(not A) = 1 − P(A); “at least one” = 1 − P(none).",
  "Relative frequencies approach theoretical probabilities over many trials.",
  "Independent trials have no memory: streaks don't make other outcomes “due”."],
 think:["Roll two dice 50 times and record the sums. Does 7 come up most often?","Why is it easier to calculate “none” than “at least one”?"],
 qs:[["Two fair dice are rolled. What is the probability that the sum is 8?",["5/36","1/6","8/36","1/8"],0,"(2,6), (3,5), (4,4), (5,3), (6,2): 5 ways."],
  ["A fair coin is flipped three times. What is P(at least one head)?",["7/8","1/8","3/8","1/2"],0,"1 − P(TTT) = 1 − 1/8."],
  ["If P(rain) = 0.35, what is P(no rain)?",["0.65","0.35","0.5","1.35"],0,"Complement: 1 − 0.35."]]});

nxDeep("probx/pr2",{
 sec:[["Tree diagrams",[
  "A <b>tree diagram</b> shows a sequence of events. Multiply along branches to get the probability of a path; add the probabilities of paths that lead to the same outcome.",
  nxEg("Missing class","The bus is late with probability 0.2. If it's late, a student misses the first class with probability 0.6; if it's on time, with probability 0.05.<br>Path late → miss: 0.2 × 0.6 = 0.12.<br>Path on time → miss: 0.8 × 0.05 = 0.04.<br>P(miss class) = 0.12 + 0.04 = <b>0.16</b>.")]],
 ["Counting arrangements and choices",[
  nxTab(["Principle","Rule","Example"],[["Counting principle","Multiply the numbers of choices at each stage","3 shirts × 4 trousers = 12 outfits"],["Permutations (order matters)","n! arrangements of n items","5 books on a shelf: 5! = 120 orders"],["Combinations (order doesn't matter)","C(n, r) = n! ÷ (r!(n − r)!)","Choose 2 of 5 friends: C(5, 2) = 10 pairs"]],"Counting tools"),
  nxEg("Order or no order?","Choosing a president and a secretary from 6 people: order matters → 6 × 5 = <b>30</b> ways.<br>Choosing a 2-person committee from 6 people: order doesn't matter → 30 ÷ 2 = <b>15</b> ways.")]],
 ["The addition rule in action",[
  nxEg("Cards","From a standard 52-card deck, what is P(heart or king)?<br>Hearts: 13. Kings: 4. The king of hearts is counted in both.<br>P = 13/52 + 4/52 − 1/52 = 16/52 = <b>4/13</b>."),
  nxKey("“And” usually means multiply (with conditions); “or” means add — then subtract any overlap you counted twice.")]]],
 sum:["P(A and B) = P(A) × P(B | A); for independent events, P(A) × P(B).",
  "Without replacement, update the counts for the second draw.",
  "Tree diagrams: multiply along branches, add the paths you want.",
  "Counting principle, permutations (order matters) and combinations (it doesn't).",
  "P(A or B) = P(A) + P(B) − P(A and B)."],
 think:["How many different 4-digit PIN codes are possible? Why does this make guessing hard?","Draw a tree diagram for two flips of a coin."],
 qs:[["A bag has 3 red and 2 blue counters. Two are drawn WITH replacement. P(both red)?",["9/25","3/10","6/25","3/5"],0,"(3/5) × (3/5) = 9/25."],
  ["How many 3-person committees can be chosen from 6 people?",["20","120","18","6"],0,"C(6, 3) = 20."],
  ["From a 52-card deck, what is P(heart or queen)?",["16/52","17/52","13/52","4/52"],0,"13 + 4 − 1 = 16."]]});

nxDeep("probx/pr3",{
 sec:[["A complete two-way table",[
  nxTab(["","Plays music","No music","Total"],[["Plays sport","30","70","100"],["No sport","50","50","100"],["Total","80","120","200"]],"200 students surveyed"),
  nxEg("Reading conditional probabilities","P(music | sport) = 30 ÷ 100 = <b>0.30</b> (only the sport row).<br>P(sport | music) = 30 ÷ 80 = <b>0.375</b> (only the music column).<br>P(music and sport) = 30 ÷ 200 = <b>0.15</b> (the whole table).<br>Independence check: P(music) = 80 ÷ 200 = 0.40, but P(music | sport) = 0.30 ≠ 0.40, so playing sport and playing music are <b>not independent</b> in this group.")]],
 ["Reasoning backwards",[
  "Sometimes we know P(B | A) but need P(A | B). Turning probabilities into imagined counts makes this easy.",
  nxEg("Where did the faulty item come from?","Factory A makes 60% of a shop's lamps, and 2% of them are faulty. Factory B makes 40%, and 5% of them are faulty.<br>Imagine 1,000 lamps: 600 from A (12 faulty) and 400 from B (20 faulty). Total faulty: 32.<br>Given a lamp is faulty, P(from B) = 20 ÷ 32 = <b>0.625</b>.<br>Even though B makes fewer lamps, most faulty lamps come from B."),
  nxMyth("“P(A | B) is the same as P(B | A).” The probability that a faulty lamp came from B (62.5%) is very different from the probability that a lamp from B is faulty (5%). Always ask: “out of which group?”")]]],
 sum:["P(A | B) = P(A and B) ÷ P(B): restrict attention to group B.",
  "In a two-way table, the condition picks the row or column for the denominator.",
  "Joint probabilities use the grand total; conditional ones use a subgroup total.",
  "A and B are independent when P(A | B) = P(A).",
  "Imagined counts (out of 1,000) make reverse conditional questions clear."],
 think:["Survey your class about two habits and build a two-way table. Are they independent?","Why is it easy to confuse P(A | B) with P(B | A)?"],
 qs:[["From the table above, what is P(sport | no music)?",["70/120","70/200","70/100","50/120"],0,"Restrict to the 120 non-musicians: 70 play sport."],
  ["From the table above, what fraction of all students play both?",["0.15","0.30","0.375","0.40"],0,"30 ÷ 200."],
  ["In the lamp example, given a lamp is faulty, what is P(it came from factory A)?",["0.375","0.6","0.02","0.625"],0,"12 ÷ 32."]]});

nxDeep("simx/s1",{
 sec:[["How to show triangles are similar",[
  nxTab(["Test","What you need"],[["AA","Two pairs of equal angles (the third pair then matches automatically)"],["SAS similarity","Two pairs of sides in the same ratio, with equal included angles"],["SSS similarity","All three pairs of sides in the same ratio"]],"Similarity tests"),
  "On the SAT, AA is by far the most common: parallel lines, shared angles and right angles quickly give two equal angles."]],
 ["Indirect measurement",[
  nxEg("Measuring a tree with shadows","At the same time of day, a 1.6 m tall student casts a 2 m shadow and a tree casts a 15 m shadow. The sun's rays make the same angle with the ground, so the triangles are similar.<br>height ÷ shadow is equal: 1.6 ÷ 2 = h ÷ 15 → h = 15 × 0.8 = <b>12 m</b>."),
  nxEg("A line parallel to a side","In triangle ABC, DE is parallel to BC, with D on AB and E on AC. AD = 4, DB = 6 and DE = 5. Find BC.<br>Triangle ADE ~ triangle ABC (AA: shared angle A, corresponding angles from the parallel lines).<br>AB = 4 + 6 = 10, so the scale factor from ADE to ABC is 10 ÷ 4 = 2.5.<br>BC = 5 × 2.5 = <b>12.5</b>.<br>Trap: using DB (6) instead of AB (10) — the corresponding side is the whole of AB."),
  nxKey("Write ratios with corresponding sides in the same order, small triangle over large triangle, every time.")]]],
 sum:["Similar figures have equal angles and proportional sides; vertex order shows correspondence.",
  "Scale factor k = new length ÷ original length; apply the same k to every length.",
  "AA, SAS and SSS similarity tests; AA is the most common on tests.",
  "Shadows and parallel lines create similar triangles for indirect measurement.",
  "Use whole sides (AB, not DB) when matching a smaller triangle inside a larger one."],
 think:["How could you measure the height of your school building with a mirror on the ground?","Why does a line parallel to one side of a triangle always create a similar triangle?"],
 qs:[["A 2 m pole casts a 3 m shadow while a building casts a 24 m shadow. How tall is the building?",["16 m","36 m","12 m","18 m"],0,"2/3 = h/24 → h = 16."],
  ["In triangle PQR, ST ∥ QR with PS = 3, SQ = 6, ST = 4. Find QR.",["12","8","6","4.5"],0,"PQ = 9; ratio 9/3 = 3; QR = 12."],
  ["Which information alone proves two triangles similar?",["Two pairs of equal angles","One pair of equal sides","One equal angle","Equal perimeters"],0,"AA similarity."]]});

nxDeep("simx/s2",{
 sec:[["Maps and scale drawings",[
  nxEg("Areas on a map","A map has a scale of 1 : 50,000, so 1 cm on the map represents 50,000 cm = 500 m.<br>A park covers 3 cm² on the map. Each 1 cm² represents 500 m × 500 m = 250,000 m² = 0.25 km².<br>The park's real area is 3 × 0.25 = <b>0.75 km²</b>.<br>Trap: multiplying 3 cm² by 50,000 — areas scale by the square of the factor.")]],
 ["Why giants can't exist: the square–cube law",[
  "Galileo noticed a consequence of scaling in 1638. If an animal were scaled up 10 times in every length, its <b>weight</b> (proportional to volume) would grow 10³ = 1,000 times, but the <b>strength</b> of its bones (proportional to their cross-sectional area) only 10² = 100 times. Each bone would carry ten times as much stress — it would collapse.",
  "That's why elephants have proportionally much thicker legs than gazelles, and why insects can be so strong for their size. It also explains why small animals lose heat faster: they have more surface area per unit of volume.",
  nxEg("Similar containers","Two similar cylinders have volumes in the ratio 8 : 27.<br>Length ratio = ∛8 : ∛27 = <b>2 : 3</b>.<br>Surface area ratio = 2² : 3² = <b>4 : 9</b>.")]]],
 sum:["Lengths scale by k, areas by k², volumes by k³.",
  "Reverse with roots: area ratio → square root for length; volume ratio → cube root.",
  "Map areas scale by the square of the map scale.",
  "The square–cube law limits the size of animals and structures.",
  "Keep units consistent: cm², m², cm³ follow the dimensions."],
 think:["If a photo is enlarged so its width doubles, how much more ink does it need?","Why do tiny animals like mice need to eat so often?"],
 qs:[["Similar figures have an area ratio of 25 : 49. What is their length ratio?",["5 : 7","25 : 49","125 : 343","625 : 2401"],0,"Take square roots."],
  ["A sculpture is copied at 3 times the length. How much more bronze (volume) is needed?",["27 times","9 times","3 times","6 times"],0,"Volume scales by 3³."],
  ["On a 1 : 10,000 map, 1 cm² represents…",["10,000 m²","100 m²","1 km²","10,000 cm²"],0,"1 cm → 100 m, so 1 cm² → 100 m × 100 m."]]});

nxDeep("simx/s3",{
 sec:[["Pythagorean triples",[
  "Some right triangles have whole-number sides — <b>Pythagorean triples</b>. Recognising them saves time: <b>3-4-5</b>, <b>5-12-13</b>, <b>8-15-17</b>, <b>7-24-25</b>, and their multiples such as 6-8-10 or 9-12-15."]],
 ["The distance formula is Pythagoras",[
  nxF("d = √((x₂ − x₁)² + (y₂ − y₁)²)"),
  nxEg("Distance between two points","From (1, 2) to (7, 10): horizontal leg 6, vertical leg 8.<br>d = √(36 + 64) = √100 = <b>10</b> — a 6-8-10 triangle.")]],
 ["Acute, right or obtuse?",[
  "For a triangle with longest side c: if a² + b² = c² the triangle is <b>right</b>; if a² + b² > c² it is <b>acute</b>; if a² + b² < c² it is <b>obtuse</b>.",
  nxEg("Classify 6, 7, 10","36 + 49 = 85 and 10² = 100. Since 85 < 100, the triangle is <b>obtuse</b>."),
  nxEg("Special right triangles","30-60-90 with hypotenuse 12: short leg 12 ÷ 2 = <b>6</b>; long leg 6√3 ≈ <b>10.39</b>.<br>45-45-90 with legs 5: hypotenuse <b>5√2</b> ≈ 7.07."),
  nxMyth("“The Pythagorean theorem works for any triangle.” It only holds for right triangles. For other triangles, a² + b² differs from c², which is exactly how you can tell the triangle's type.")]]],
 sum:["a² + b² = c² for right triangles, with c the hypotenuse.",
  "Common triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25 and multiples.",
  "The distance formula applies Pythagoras on the coordinate plane.",
  "Compare a² + b² with c² to classify a triangle as acute, right or obtuse.",
  "45-45-90: 1 : 1 : √2; 30-60-90: 1 : √3 : 2."],
 think:["Use Pythagoras to find the diagonal of your phone screen from its width and height.","Why must the hypotenuse be the longest side?"],
 qs:[["A rectangle is 9 by 12. How long is its diagonal?",["15","21","√108","13"],0,"9-12-15 is a multiple of 3-4-5."],
  ["A triangle has sides 5, 6 and 8. It is…",["obtuse","acute","right","impossible"],0,"25 + 36 = 61 < 64."],
  ["A 45-45-90 triangle has hypotenuse 8. How long is each leg?",["4√2","8√2","4","2√2"],0,"leg = 8 ÷ √2 = 4√2."]]});

nxDeep("simx/s4",{
 sec:[["Finding sides and angles",[
  nxEg("Finding sides","A right triangle has a 40° angle and hypotenuse 20.<br>Opposite = 20 × sin 40° ≈ 20 × 0.6428 ≈ <b>12.86</b>.<br>Adjacent = 20 × cos 40° ≈ 20 × 0.7660 ≈ <b>15.32</b>.<br>Check: 12.86² + 15.32² ≈ 165.4 + 234.7 ≈ 400 = 20² ✓"),
  nxEg("Finding an angle","Opposite = 7, adjacent = 10. tan θ = 7 ÷ 10 = 0.7 → θ = tan⁻¹(0.7) ≈ <b>35.0°</b>."),
  nxEg("Angle of elevation","From 50 m away from the base of a tower, the angle of elevation to its top is 35°.<br>tan 35° = height ÷ 50 → height = 50 × tan 35° ≈ 50 × 0.7002 ≈ <b>35.0 m</b>.")]],
 ["Complementary angles",[
  "In a right triangle the two acute angles add to 90°, and the side opposite one is adjacent to the other. So <b>sin θ = cos(90° − θ)</b>. The SAT loves this: if sin x° = cos y° for acute angles, then <b>x + y = 90</b>.",
  nxTab(["θ","sin θ","cos θ","tan θ"],[["30°","1/2","√3/2","1/√3 = √3/3"],["45°","√2/2","√2/2","1"],["60°","√3/2","1/2","√3"]],"Exact values worth knowing"),
  nxKey("On the calculator, check that angle mode is set to degrees when the problem uses degrees.")]]],
 sum:["sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent (SOH-CAH-TOA).",
  "Label opposite and adjacent from the chosen angle every time.",
  "Use inverse functions to find angles from side ratios.",
  "Angles of elevation and depression create right triangles with the horizontal.",
  "sin θ = cos(90° − θ); exact values for 30°, 45° and 60° come from special triangles."],
 think:["Measure the angle of elevation to the top of a building from a known distance and estimate its height.","Why is sin 30° exactly 1/2? Use a 30-60-90 triangle."],
 qs:[["If sin a° = cos 20° and a is acute, what is a?",["70","20","160","110"],0,"a + 20 = 90."],
  ["tan θ = 1 for an acute angle θ. What is θ?",["45°","30°","60°","90°"],0,"Opposite equals adjacent."],
  ["A ladder 10 m long makes a 60° angle with the ground. How high does it reach?",["5√3 m ≈ 8.66 m","5 m","10√3 m","20 m"],0,"10 × sin 60° = 10 × √3/2."]]});

nxDeep("spacex/g1",{
 sec:[["Composite figures with curves",[
  nxEg("Rectangle with a semicircle","A shape is a 10 × 4 rectangle with a semicircle on one 4-unit side.<br>Area = 10 × 4 + ½π(2)² = 40 + 2π ≈ <b>46.28</b> square units.<br>Perimeter = 10 + 4 + 10 + ½(2π × 2) = 24 + 2π ≈ <b>30.28</b> units. (The side under the semicircle is inside the shape, so it isn't part of the perimeter.)"),
  nxEg("Area by subtraction","A circle fits exactly inside a square of side 10. The four corner regions outside the circle have total area 100 − π(5)² = 100 − 25π ≈ <b>21.46</b> square units.")]],
 ["Units of area",[
  "Because area has two dimensions, converting area units squares the length conversion: 1 m = 100 cm, so 1 m² = 100 × 100 = <b>10,000 cm²</b>. Similarly 1 km² = 1,000,000 m², and 1 hectare = 10,000 m².",
  nxMyth("“1 m² = 100 cm².” A square metre is 100 cm by 100 cm, which is 10,000 cm²."),
  nxTab(["Shape","Area formula"],[["Rectangle","l × w"],["Triangle","½ × b × h"],["Parallelogram","b × h"],["Trapezoid","½(b₁ + b₂) × h"],["Circle","πr²"]],"Area formulas")]]],
 sum:["Perimeter measures the boundary (linear units); area the region (square units).",
  "Split composite shapes into simple pieces; add or subtract areas.",
  "Interior edges don't count toward perimeter.",
  "Heights must be perpendicular to the chosen base.",
  "Area unit conversions square the length conversion: 1 m² = 10,000 cm²."],
 think:["Estimate the area of your bedroom floor in m² and cm².","Design a composite shape with area exactly 50 + 8π."],
 qs:[["A trapezoid has bases 6 and 10 and height 4. What is its area?",["32","64","40","24"],0,"½(6 + 10) × 4 = 32."],
  ["A 12 × 8 rectangle has a 4 × 3 rectangle cut out. What area remains?",["84","96","12","108"],0,"96 − 12 = 84."],
  ["How many cm² are in 2 m²?",["20,000","200","2,000","200,000"],0,"2 × 10,000."]]});

nxDeep("spacex/g2",{
 sec:[["Worked examples",[
  nxEg("A water tank","A cylindrical tank has radius 0.5 m and height 2 m.<br>V = πr²h = π × 0.25 × 2 = 0.5π ≈ 1.571 m³.<br>Since 1 m³ = 1,000 litres, the tank holds about <b>1,571 litres</b>."),
  nxEg("Cone and sphere","An ice-cream cone has radius 3 cm and height 10 cm: V = ⅓π(3²)(10) = <b>30π ≈ 94.2 cm³</b>.<br>A scoop of ice cream is a sphere of radius 3 cm: V = (4/3)π(3³) = <b>36π ≈ 113.1 cm³</b> — more than the cone holds, so it will overflow if it melts.")]],
 ["How dimensions change volume",[
  nxTab(["Change to a cylinder","Effect on volume"],[["Double the height","× 2"],["Double the radius","× 4 (radius is squared)"],["Double both","× 8"],["Halve the radius","× ¼"]],"Scaling a cylinder"),
  nxKey("Look at the formula: whatever is squared affects the result squared. That's why radius matters more than height for cylinders and cones.")]],
 ["Surface area in practice",[
  "Surface area tells you how much material covers a solid — paint, wrapping, sheet metal. A closed cylinder's surface is two circles plus a rectangle that wraps around: 2πr² + 2πrh. A cube with side s has 6 faces: 6s².",
  nxEg("Labelling a can","A can has radius 4 cm and height 11 cm. The label covers only the curved side: 2πrh = 2π × 4 × 11 = 88π ≈ <b>276.5 cm²</b>.")]]],
 sum:["Prism and cylinder volume = base area × height; cylinder V = πr²h.",
  "Pyramid and cone volume = ⅓ × base area × height; sphere V = (4/3)πr³, SA = 4πr².",
  "Closed cylinder surface area = 2πr² + 2πrh.",
  "Doubling the radius quadruples a cylinder's volume; doubling all lengths multiplies by 8.",
  "1 m³ = 1,000 litres; keep units consistent before calculating."],
 think:["Which holds more: a cylinder 10 cm tall with radius 5, or one 20 cm tall with radius 3.5?","Why do drink cans tend to be shaped close to squat cylinders?"],
 qs:[["What is the surface area of a cube with side 4?",["96","64","16","24"],0,"6 × 4² = 96."],
  ["A cylinder has radius 2 and height 7. What is its volume?",["28π","14π","56π","4π"],0,"π × 4 × 7."],
  ["If a cone's radius is tripled and its height unchanged, its volume becomes…",["9 times larger","3 times larger","27 times larger","unchanged"],0,"Radius is squared: 3² = 9."]]});

nxDeep("spacex/g3",{
 sec:[["Inscribed angles",[
  "An <b>inscribed angle</b> has its vertex on the circle. It measures <b>half</b> the central angle that cuts off the same arc. A special case: any angle inscribed in a <b>semicircle</b> is a right angle (90°), because the central angle is 180°.",
  nxEg("Using inscribed angles","An arc measures 100°. The central angle on that arc is 100°; an inscribed angle on the same arc is <b>50°</b>.")]],
 ["The equation of a circle",[
  nxF("(x − h)² + (y − k)² = r²    centre (h, k), radius r"),
  nxEg("Completing the square to find the centre","x² + y² − 6x + 4y − 12 = 0.<br>Group: (x² − 6x) + (y² + 4y) = 12.<br>Complete squares: (x² − 6x + 9) + (y² + 4y + 4) = 12 + 9 + 4 = 25.<br>(x − 3)² + (y + 2)² = 25 → centre <b>(3, −2)</b>, radius <b>5</b>.")]],
 ["Working in radians",[
  "A full turn is 360° = 2π radians, so <b>180° = π radians</b>. To convert degrees to radians, multiply by π/180. In radians, arc length and sector area have simple formulas:",
  nxF("arc length s = rθ        sector area = ½r²θ    (θ in radians)"),
  nxEg("Radians in action","Radius 6, central angle 60° = π/3 radians.<br>Arc length = 6 × π/3 = <b>2π</b>. Sector area = ½ × 36 × π/3 = <b>6π</b>.<br>Check with degrees: (60/360) × 2π(6) = 2π ✓ and (60/360) × π(36) = 6π ✓")]]],
 sum:["C = 2πr, A = πr²; arc length and sector area are θ/360 of the whole in degrees.",
  "An inscribed angle is half the central angle on the same arc; an angle in a semicircle is 90°.",
  "Circle equation: (x − h)² + (y − k)² = r²; complete the square to find centre and radius.",
  "180° = π radians; in radians, s = rθ and sector area = ½r²θ.",
  "Use the radius, not the diameter, in formulas."],
 think:["Why is an angle in a semicircle always 90°? Try drawing several.","Convert the angles of a regular hexagon's centre (60°) into radians."],
 qs:[["An inscribed angle cuts off an arc of 100°. What is its measure?",["50°","100°","200°","25°"],0,"Half the arc's central angle."],
  ["What is the centre of x² + y² + 8x − 2y = 8?",["(−4, 1)","(4, −1)","(8, −2)","(−8, 2)"],0,"(x + 4)² + (y − 1)² = 25."],
  ["Convert 135° to radians.",["3π/4","π/4","2π/3","5π/6"],0,"135 × π/180 = 3π/4."]]});
