/* =====================================================================
   AXIOM NEXUS — Mathematics, further practice (part 14)
   Geometry foundations
   ===================================================================== */
nxDeep("geo0/l1",{
 sec:[["Solved problems",[
  nxEg("Angles on a clock","At 3:00 the hands make 90°; at 4:00, 4 × 30° = 120°.<br>At 2:30 the hour hand is halfway between 2 and 3. A useful formula: angle = |30H − 5.5M| = |30(2) − 5.5(30)| = |60 − 165| = <b>105°</b>."),
  nxEg("Naming objects","A line ↔ continues both ways; a ray starts at one endpoint and continues one way; a segment has two endpoints. Ray AB starts at A and passes through B — ray BA is different.")]],
 ["Angle types",[
  nxTab(["Type","Measure"],[["Acute","Between 0° and 90°"],["Right","Exactly 90°"],["Obtuse","Between 90° and 180°"],["Straight","Exactly 180°"],["Reflex","Between 180° and 360°"]],"Classifying angles"),
  nxKey("A small square in a corner marks a right angle. Without the mark (or a statement), don't assume 90°.")]]],
 sum:["Lines extend both ways; rays one way from an endpoint; segments have two endpoints.","Acute < 90° < obtuse < 180° = straight < reflex < 360°.","Each hour mark on a clock is 30°.","Order of letters matters for rays.","Only marked or stated right angles may be assumed."],
 think:["At what times between 12:00 and 1:00 do the clock hands form a right angle?"],
 qs:[["A 135° angle is…",["obtuse","acute","reflex","right"],0,"Between 90° and 180°."],
  ["What angle do the hands of a clock make at 5:00?",["150°","120°","125°","60°"],0,"5 × 30°."],
  ["How many endpoints does a ray have?",["One","Two","None","Infinitely many"],0,"It starts at one point and continues forever."]]});

nxDeep("geo0/l2",{
 sec:[["Solved problems",[
  nxEg("Supplementary angles","Two supplementary angles measure (3x + 10)° and (2x + 20)°: 5x + 30 = 180 → x = 30 → angles <b>100° and 80°</b>."),
  nxEg("Vertical angles","Vertical angles are equal: 4x − 5 = 2x + 25 → x = 15 → each is <b>55°</b>."),
  nxEg("Around a point","Angles around a point measure 110°, 85°, x° and 2x°: 195 + 3x = 360 → <b>x = 55</b>.")]],
 ["Relationships at a glance",[
  nxTab(["Relationship","Sum or rule"],[["Complementary","Add to 90°"],["Supplementary","Add to 180°"],["Linear pair (adjacent, on a straight line)","Add to 180°"],["Vertical angles","Equal"],["Angles around a point","Add to 360°"]],"Angle relationships"),
  nxMyth("“Complementary and supplementary mean the same.” Complementary pairs make a right angle (90°); supplementary pairs make a straight line (180°). Memory aid: C comes before S, and 90 comes before 180.")]]],
 sum:["Complementary: 90°; supplementary: 180°.","Vertical angles are equal.","Angles on a straight line add to 180°; around a point, 360°.","Set up an equation from the relationship and solve.","Substitute back to find each angle."],
 think:["Two angles are in the ratio 1 : 5 and supplementary. Find them."],
 qs:[["What is the complement of 37°?",["53°","143°","63°","47°"],0,"90 − 37."],
  ["Two supplementary angles are in the ratio 2 : 7. What is the smaller?",["40°","20°","36°","80°"],0,"180 ÷ 9 × 2."],
  ["Vertical angles measure (3x + 12)° and (5x − 20)°. What is each angle?",["60°","16°","48°","72°"],0,"x = 16."]]});

nxDeep("geo0/l3",{
 sec:[["Solved problems",[
  nxEg("Exterior angle","An exterior angle equals the sum of the two remote interior angles. If those are 45° and 60°, the exterior angle is <b>105°</b>."),
  nxEg("Triangle inequality","Can sides 3, 4 and 8 form a triangle? 3 + 4 = 7 < 8 → <b>no</b>.<br>For sides 5 and 9, the third side c satisfies 9 − 5 < c < 9 + 5 → <b>4 < c < 14</b>."),
  nxEg("Isosceles triangles","An isosceles triangle has an apex angle of 40°; the base angles are equal: (180 − 40) ÷ 2 = <b>70°</b> each.")]],
 ["Side and angle connections",[
  "In any triangle, the <b>longest side is opposite the largest angle</b> and the shortest side opposite the smallest angle. In an isosceles triangle, equal sides are opposite equal angles.",
  nxKey("Three tools solve most triangle-angle problems: the 180° sum, the exterior-angle rule and isosceles symmetry.")]]],
 sum:["Interior angles add to 180°.","An exterior angle equals the sum of the two remote interior angles.","Triangle inequality: any two sides sum to more than the third.","Isosceles: equal sides ↔ equal opposite angles.","The largest angle is opposite the longest side."],
 think:["Why must the sum of two sides be greater than the third? Try building one with straws."],
 qs:[["An exterior angle's remote interior angles are 35° and 70°. What is the exterior angle?",["105°","75°","145°","110°"],0,"35 + 70."],
  ["Which lengths can form a triangle?",["5, 7, 10","2, 3, 6","1, 1, 3","4, 4, 9"],0,"5 + 7 > 10."],
  ["The base angles of an isosceles triangle are 52°. What is the apex angle?",["76°","128°","52°","104°"],0,"180 − 104."]]});

nxDeep("geo0/l4",{
 sec:[["Solved problems",[
  nxEg("Parallelogram angles","One angle of a parallelogram is 65°. Opposite angles are equal and neighbouring angles are supplementary: the angles are <b>65°, 115°, 65°, 115°</b>."),
  nxEg("Rhombus","A rhombus has diagonals 10 and 24. The diagonals bisect each other at right angles, forming right triangles with legs 5 and 12 → each side = √(25 + 144) = <b>13</b>. Area = (10 × 24) ÷ 2 = <b>120</b>."),
  nxEg("Polygon angles","The interior angles of an n-sided polygon add to (n − 2) × 180°. A hexagon: 4 × 180 = 720°; each angle of a regular hexagon is 720 ÷ 6 = <b>120°</b>.")]],
 ["The quadrilateral family",[
  nxTab(["Shape","Key properties"],[["Parallelogram","Opposite sides parallel and equal; opposite angles equal; diagonals bisect each other"],["Rectangle","Parallelogram with four right angles; diagonals equal"],["Rhombus","Parallelogram with four equal sides; diagonals perpendicular"],["Square","Both a rectangle and a rhombus"],["Trapezoid","At least one pair of parallel sides"]],"Quadrilaterals"),
  nxMyth("“A square isn't a rectangle.” A square has four right angles, so it is a special rectangle (and a special rhombus).")]]],
 sum:["Quadrilateral angles add to 360°; polygons: (n − 2) × 180°.","Parallelograms: opposite sides and angles equal; diagonals bisect.","Rhombus diagonals are perpendicular; rectangle diagonals are equal.","A square is both a rectangle and a rhombus.","Rhombus area = product of diagonals ÷ 2."],
 think:["Is every rectangle a parallelogram? Is every parallelogram a rectangle? Explain."],
 qs:[["A quadrilateral has angles 80°, 95°, 110° and x°. Find x.",["75","85","65","95"],0,"360 − 285."],
  ["A rhombus has diagonals 6 and 8. How long is each side?",["5","7","10","14"],0,"Legs 3 and 4."],
  ["What is each interior angle of a regular octagon?",["135°","120°","144°","108°"],0,"1,080 ÷ 8."]]});

nxDeep("geo0/l5",{
 sec:[["Solved problems",[
  nxEg("An L-shape","A 10 × 8 rectangle with a 4 × 3 corner removed. Area = 80 − 12 = <b>68</b>. The perimeter is still 2(10 + 8) = <b>36</b>: the two new inner edges exactly replace the removed outer edges."),
  nxEg("Shaded region","A circle of radius 4 sits inside a square of side 8. Shaded area outside the circle: 64 − 16π ≈ <b>13.73</b>."),
  nxEg("A ring","The area between circles of radius 5 and 3: π(25) − π(9) = <b>16π</b>.")]],
 ["Common mistakes",[
  nxTab(["Mistake","Fix"],[["Using a slanted side as the height","Height is perpendicular to the base"],["Using the diameter in πr²","Halve the diameter first"],["Giving area in cm instead of cm²","Area units are squared"]],"Area slips"),
  nxKey("For shaded regions, compute “big minus small”; for composite shapes, “add the pieces”.")]]],
 sum:["Rectangle lw; triangle ½bh; parallelogram bh; trapezoid ½(b₁ + b₂)h; circle πr².","Heights are perpendicular to bases.","Shaded region = outer area − inner area.","Cutting a rectangular corner from a rectangle keeps the perimeter the same.","Area units are squared."],
 think:["Design two shapes with the same perimeter but different areas."],
 qs:[["A parallelogram has base 9 and height 5. What is its area?",["45","22.5","28","14"],0,"b × h."],
  ["What is the circumference of a circle with radius 7?",["14π","49π","7π","28π"],0,"2πr."],
  ["What is the area of the ring between circles of radii 5 and 3?",["16π","4π","8π","34π"],0,"25π − 9π."]]});

nxDeep("geo0/l6",{
 sec:[["Euler's formula",[
  "For any convex polyhedron, <b>vertices − edges + faces = 2</b> (Euler, 18th century).",
  nxTab(["Solid","Vertices","Edges","Faces","V − E + F"],[["Cube","8","12","6","2"],["Triangular prism","6","9","5","2"],["Square pyramid","5","8","5","2"]],"Checking Euler's formula")]],
 ["Solved problems",[
  nxEg("A box","A box measures 4 × 5 × 6. Volume = <b>120</b> cubic units. Surface area = 2(4×5 + 4×6 + 5×6) = 2(20 + 24 + 30) = <b>148</b> square units."),
  nxEg("A cylinder","Radius 3, height 10: V = π(9)(10) = <b>90π</b>. Surface area = 2π(9) + 2π(3)(10) = 18π + 60π = <b>78π</b>."),
  nxKey("Volume counts cubes that fill the solid; surface area counts squares that cover its outside.")]]],
 sum:["Faces, edges and vertices satisfy V − E + F = 2 for convex polyhedra.","Box: V = lwh; SA = 2(lw + lh + wh).","Cylinder: V = πr²h; SA = 2πr² + 2πrh.","Volume uses cubic units; surface area square units.","Draw the net to see every face for surface area."],
 think:["Can a polyhedron have 7 vertices, 12 edges and 6 faces? Use Euler's formula."],
 qs:[["How many faces does a triangular prism have?",["5","6","3","9"],0,"2 triangles + 3 rectangles."],
  ["What is the volume of a cube with side 5?",["125","25","150","75"],0,"5³."],
  ["What is the surface area of a 2 × 3 × 4 box?",["52","24","26","48"],0,"2(6 + 8 + 12)."]]});

nxDeep("geo0/l7",{
 sec:[["Solved problems",[
  nxEg("Classifying a shape","A(0, 0), B(4, 0), C(4, 3), D(0, 3): sides AB and DC are horizontal, AD and BC vertical → a <b>rectangle</b>, 4 by 3. Diagonal = √(16 + 9) = <b>5</b>."),
  nxEg("Triangle area from coordinates","(1, 1), (7, 1), (4, 5): the base lies on y = 1 with length 6; the height is 5 − 1 = 4. Area = ½ × 6 × 4 = <b>12</b>."),
  nxEg("Testing for a right angle","A(1, 2), B(4, 6), C(8, 3). Slope AB = 4/3, slope BC = −3/4. Their product is −1, so <b>angle B is a right angle</b>.")]],
 ["Your coordinate toolkit",[
  nxTab(["Question","Tool"],[["How long is a side?","Distance formula"],["Where is the centre of a segment?","Midpoint formula"],["Are sides parallel or perpendicular?","Compare slopes"],["What is the area?","Base and height on grid lines, or split into rectangles and triangles"]],"Coordinate geometry tools"),
  nxKey("Sketch the points first. Many coordinate problems become simple once you see horizontal and vertical segments.")]]],
 sum:["Use distance, midpoint and slope to analyse shapes on a grid.","Equal slopes → parallel; slopes with product −1 → perpendicular.","Horizontal and vertical segments make bases and heights easy.","Sketch before calculating.","The distance formula is Pythagoras on a grid."],
 think:["Show that (0, 0), (2, 1), (3, 3) and (1, 2) form a rhombus."],
 qs:[["What is the perimeter of the rectangle with vertices (−2, 1), (4, 1), (4, 5), (−2, 5)?",["20","24","10","32"],0,"2(6 + 4)."],
  ["What is the midpoint of (−3, 4) and (5, −2)?",["(1, 1)","(2, 2)","(4, −3)","(1, 3)"],0,"Average the coordinates."],
  ["What is the area of the triangle with vertices (0, 0), (6, 0), (0, 8)?",["24","48","14","10"],0,"½ × 6 × 8."]]});
