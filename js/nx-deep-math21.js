/* =====================================================================
   AXIOM NEXUS — Mathematics, deeper lessons (part 21)
   Geometry, trigonometry, decimals & complex numbers
   ===================================================================== */
nxDeep("geo1/l2",{
 sec:[["Solved problems",[
  nxEg("The third angle","Two angles are 47° and 68°: the third is 180 − 115 = <b>65°</b>."),
  nxEg("Exterior angle","An exterior angle of 115° equals the sum of the two remote interior angles. If one is 48°, the other is 115 − 48 = <b>67°</b>."),
  nxEg("Isosceles","An isosceles triangle has a 40° vertex angle. The base angles are equal: (180 − 40) ÷ 2 = <b>70° each</b>."),
  nxEg("Possible third side","Two sides are 4 and 9. The third side must be more than 9 − 4 = 5 and less than 9 + 4 = 13: <b>between 5 and 13</b>.")]],
 ["Height is always perpendicular",[
  "Area = ½ × base × height, where the height is the perpendicular distance from the base to the opposite vertex. In an obtuse triangle that height can fall <b>outside</b> the triangle — you extend the base to meet it. Any side can be the base, as long as you use the height that goes with it.",
  nxMyth("“The height of a triangle is one of its sides.” Only in a right triangle (where one leg is perpendicular to the other). In general you need the perpendicular drop.")]]],
 sum:["Angles in a triangle add to 180°.","Exterior angle = sum of the two remote interior angles.","Isosceles: equal sides face equal angles.","Third side: between the difference and the sum of the other two.","Height ⟂ base, sometimes outside the triangle."],
 think:["Can a triangle have two obtuse angles? Can it have two right angles? Explain using the angle sum."],
 qs:[["Two angles of a triangle are 47° and 68°. What is the third?",["65°","75°","115°","25°"],0,"180 − 115."],
  ["The exterior angle at C is 130° and ∠A = 55°. What is ∠B?",["75°","50°","65°","125°"],0,"130 − 55."],
  ["Can 3, 4 and 8 be the sides of a triangle?",["No — 3 + 4 < 8","Yes","Only if it is right-angled","Only if it is isosceles"],0,"The two shorter sides must add to more than the longest."]]});

nxDeep("geo1/l4",{
 sec:[["Solved problems",[
  nxEg("Shadows","A 1.8 m person casts a 2.4 m shadow when a tree casts a 16 m shadow. The sun makes the same angle, so the triangles are similar: h/16 = 1.8/2.4 → h = <b>12 m</b>."),
  nxEg("A parallel line inside a triangle","In triangle ABC, DE ∥ BC with AD = 4, DB = 6 and DE = 5. Triangle ADE ~ ABC with ratio AD/AB = 4/10, so BC = 5 × 10/4 = <b>12.5</b>."),
  nxEg("Areas","Two similar triangles have sides in the ratio 3 : 5. Their areas are in the ratio 3² : 5² = <b>9 : 25</b>.")]],
 ["Same angles, same shape",[
  "Two triangles are similar when their angles match (AA is enough, since the third angle then matches too). Similar triangles are scaled copies: every length — sides, heights, perimeters — has the same ratio k, every area has ratio k², and every volume (for solids) k³.",
  nxKey("Write the ratio with matching vertices in matching positions: if △ADE ~ △ABC, then AD/AB = AE/AC = DE/BC. Mixing up the order is the most common error."),
  nxMyth("“If the sides triple, the area triples.” It is multiplied by 3² = 9.")]]],
 sum:["AA is enough to prove triangles similar.","Corresponding lengths share one ratio k.","Areas have ratio k²; volumes k³.","A line parallel to one side makes a smaller similar triangle.","Match vertices in order when writing ratios."],
 think:["A 30 cm ruler stands upright next to a flagpole. Explain how you could measure the flagpole with only the ruler, a tape measure and a sunny day."],
 qs:[["A 2 m pole casts a 3 m shadow while a building casts a 45 m shadow. How tall is the building?",["30 m","67.5 m","22.5 m","40 m"],0,"h/45 = 2/3."],
  ["Similar triangles have sides in the ratio 2 : 3. The smaller has area 20. What is the larger's area?",["45","30","60","13⅓"],0,"20 × 9/4."],
  ["DE ∥ BC, AD = 3, AB = 9 and BC = 12. What is DE?",["4","3","6","9"],0,"DE = 12 × 3/9."]]});

nxDeep("geo1/l5",{
 sec:[["Solved problems",[
  nxEg("Regular polygons","Each interior angle of a regular hexagon is (6 − 2) × 180 ÷ 6 = <b>120°</b>; of a regular decagon, 1440 ÷ 10 = <b>144°</b>."),
  nxEg("Working backwards with exterior angles","A regular polygon has interior angles of 150°, so each exterior angle is 30°. The exterior angles add to 360°, so it has 360 ÷ 30 = <b>12 sides</b>."),
  nxEg("An irregular pentagon","Angles x, x + 10, x + 20, x + 30 and x + 40 add to 540°: 5x + 100 = 540 → <b>x = 88°</b>.")]],
 ["The exterior-angle shortcut",[
  "Walk once around any convex polygon and you turn through one full turn — 360° — whatever the number of sides. So the exterior angles always add to 360°, and for a regular polygon each one is 360° ÷ n. Interior and exterior angles at a vertex form a straight line, so interior = 180° − exterior. This is often faster than (n − 2) × 180°.",
  nxMyth("“The exterior angles of a polygon with more sides add to more.” Always 360°, for a triangle or a 100-gon.")]]],
 sum:["Interior sum = (n − 2) × 180°.","Exterior angles always add to 360°.","Regular polygon: each exterior = 360° ÷ n.","Interior + exterior = 180° at each vertex.","Work backwards from an angle to n."],
 think:["Why can't a regular polygon have interior angles of 100°?"],
 qs:[["What is the sum of the interior angles of an octagon?",["1,080°","1,440°","900°","720°"],0,"(8 − 2) × 180."],
  ["A regular polygon has exterior angles of 24°. How many sides?",["15","24","12","18"],0,"360 ÷ 24."],
  ["What is each interior angle of a regular 9-sided polygon?",["140°","135°","144°","160°"],0,"180 − 360/9."]]});

nxDeep("geo1/l6",{
 sec:[["Solved problems",[
  nxEg("Choosing a test","Two triangles have two pairs of equal sides and the angles <i>between</i> them equal: <b>SAS</b> proves them congruent. If the equal angle is not between the sides (SSA), it does not."),
  nxEg("Using congruence","If △ABC ≅ △DEF with AB = 7 and ∠B = 50°, then <b>DE = 7 and ∠E = 50°</b> — corresponding parts of congruent triangles are equal."),
  nxEg("Big side, big angle","In a triangle with sides 5, 7 and 10, the largest angle is opposite the 10 and the smallest opposite the 5.")]],
 ["Which shortcuts work, and which don't",[
  nxTab(["Shortcut","Proves congruence?"],[["SSS, SAS, ASA, AAS","yes"],["HL (right triangles: hypotenuse and a leg)","yes"],["AAA","no — same shape, possibly different size"],["SSA","no — two different triangles can fit"]],"Congruence tests"),
  nxMyth("“Equal angles mean congruent triangles.” Equal angles only guarantee the same shape (similar); one triangle could be a blown-up copy of the other.")]]],
 sum:["SSS, SAS, ASA, AAS and HL prove congruence.","AAA and SSA do not.","Corresponding parts of congruent triangles are equal.","The longest side is opposite the largest angle.","Third side: between the difference and the sum."],
 think:["Draw two different triangles with sides 5 and 8 and a 30° angle not between them. Why does SSA fail?"],
 qs:[["Which does NOT prove two triangles congruent?",["SSA","SAS","ASA","SSS"],0,"Two different triangles can share SSA."],
  ["A triangle has sides 7 and 12. Which could be the third side?",["10","4","19","20"],0,"It must be between 5 and 19."],
  ["The side opposite the largest angle of a triangle is…",["the longest side","the shortest side","impossible to tell","equal to the others"],0,"Bigger angle, bigger side."]]});

nxDeep("geo2/l2",{
 sec:[["Solved problems",[
  nxEg("Trapezoid","Bases 8 and 14, height 5: A = ½(8 + 14) × 5 = <b>55</b>."),
  nxEg("Composite with a curve","A 10 × 6 rectangle with a semicircle on one 6-unit side: 60 + ½π(3²) = 60 + 4.5π ≈ <b>74.1</b> square units."),
  nxEg("Scaling","Doubling every side of a shape multiplies its perimeter by 2 and its area by <b>4</b>.")]],
 ["Area is counting squares",[
  "Every area formula is a shortcut for counting unit squares. A rectangle is rows × columns. A parallelogram is a rectangle with a triangle cut from one end and moved to the other — same base × height. A triangle is half a parallelogram, and a trapezoid is the average of its two bases times the height.",
  nxMyth("“Shapes with the same perimeter have the same area.” A 1 × 9 rectangle and a 5 × 5 square both have perimeter 20, but their areas are 9 and 25. A 1 × 12 rectangle even has a longer perimeter (26) than the square and a smaller area (12).")]]],
 sum:["Rectangle: lw; triangle: ½bh; parallelogram: bh.","Trapezoid: ½(b₁ + b₂)h.","Circle: πr²; semicircle: ½πr².","Composite: add pieces, subtract holes.","Scale k: perimeter × k, area × k²."],
 think:["Of all rectangles with perimeter 24, which has the largest area? Try a table."],
 qs:[["What is the area of a trapezoid with bases 6 and 10 and height 4?",["32","64","40","24"],0,"½ × 16 × 4."],
  ["A square has perimeter 36. What is its area?",["81","36","324","144"],0,"Side 9."],
  ["A rectangle's sides are tripled. Its area is multiplied by…",["9","3","6","27"],0,"3²."]]});

nxDeep("geo2/l3",{
 sec:[["Solved problems",[
  nxEg("Cylinder","r = 3, h = 10: V = π(3²)(10) = <b>90π</b>. Surface area = 2πr² + 2πrh = 18π + 60π = <b>78π</b>."),
  nxEg("Cone","r = 3, h = 4: V = ⅓π(9)(4) = <b>12π</b> — exactly a third of the cylinder with the same base and height."),
  nxEg("Working backwards","A cube has volume 64, so its edge is ∛64 = 4 and its surface area is 6 × 16 = <b>96</b>.")]],
 ["Volume = base area × height",[
  "Every prism and cylinder is a stack of identical slices, so its volume is the area of one slice (the base) times the height. Pointed solids — cones and pyramids — hold exactly one third of the matching prism or cylinder. A sphere of radius r holds (4/3)πr³.",
  nxMyth("“Volume and surface area are measured in the same units.” Volume is cubic (cm³), surface area square (cm²). A cube of side 6 has volume 216 and surface area 216 — equal numbers, but different kinds of quantity.")]]],
 sum:["Prism or cylinder: V = (base area) × h.","Cone or pyramid: one third of that.","Sphere: V = (4/3)πr³.","Surface area: unfold and add the faces.","Scale k: surface × k², volume × k³."],
 think:["A cylindrical can and a cone have the same radius and the same volume. How does the cone's height compare with the can's?"],
 qs:[["What is the volume of a cylinder with r = 2 and h = 5?",["20π","10π","40π","4π"],0,"π × 4 × 5."],
  ["A cube has surface area 150. What is its volume?",["125","25","150","216"],0,"Each face is 25, so the edge is 5."],
  ["What is the volume of a sphere with radius 3?",["36π","12π","108π","27π"],0,"(4/3)π × 27."]]});

nxDeep("geo2/l4",{
 sec:[["The rules, and why they hold",[
  nxTab(["Rule","Why"],[["An inscribed angle is half the central angle on the same arc","Draw the radius to the vertex: it makes two isosceles triangles"],["An angle in a semicircle is 90°","The central angle is 180°, half of which is 90°"],["A tangent is perpendicular to the radius at the point of contact","The radius is the shortest distance from the centre to the tangent line"],["Two tangents from one point are equal","The two right triangles they form are congruent (HL)"],["The perpendicular from the centre bisects a chord","Two congruent right triangles again"]],"Circle rules"),
  nxKey("Many circle questions are really right-triangle questions: draw the radius to a tangent point, or from the centre to the middle of a chord, and use Pythagoras.")]],
 ["Solved problems",[
  nxEg("Inscribed angle","A central angle of 110° stands on the same arc as an inscribed angle, which is therefore <b>55°</b>."),
  nxEg("Tangent length","A point is 13 units from the centre of a circle of radius 5. The tangent from it has length √(13² − 5²) = <b>12</b>."),
  nxEg("Chord","A chord of length 16 is 6 units from the centre: half the chord (8) and the distance (6) form a right triangle with the radius, r = √(64 + 36) = <b>10</b>.")]]],
 sum:["Inscribed angle = ½ central angle on the same arc.","Angle in a semicircle = 90°.","Tangent ⟂ radius.","Tangents from one point are equal.","The perpendicular from the centre bisects a chord."],
 think:["A quadrilateral has all four vertices on a circle. Why must its opposite angles add to 180°?"],
 qs:[["An inscribed angle stands on an arc of 80°. What is the angle?",["40°","80°","160°","20°"],0,"Half the arc."],
  ["A triangle is inscribed with one side a diameter. The angle opposite the diameter is…",["90°","60°","180°","it depends"],0,"An angle in a semicircle."],
  ["A point is 10 units from the centre of a circle of radius 6. How long is the tangent from it?",["8","4","16","√136"],0,"√(100 − 36)."]]});

nxDeep("trig/l2",{
 sec:[["Solved problems",[
  nxEg("Degrees → radians","150° × π/180 = <b>5π/6</b>."),
  nxEg("Radians → degrees","7π/4 × 180/π = <b>315°</b>."),
  nxEg("Arc and sector","r = 6, θ = π/3: arc length s = rθ = <b>2π</b>; sector area = ½r²θ = ½ × 36 × π/3 = <b>6π</b>."),
  nxEg("A point on the unit circle","At angle π/3 the point is (cos π/3, sin π/3) = <b>(1/2, √3/2)</b>.")]],
 ["Why radians are natural",[
  "A radian is the angle that cuts off an arc exactly one radius long. A full circle has circumference 2πr — that is 2π radius-lengths — so a full turn is 2π radians = 360°. With radians, arc length is simply s = rθ, with no messy 360 in the formula; that's why calculus and physics use them.",
  nxKey("On the unit circle (radius 1), the point at angle θ is (cos θ, sin θ). So sine is the height and cosine the horizontal position of that point.")]]],
 sum:["π radians = 180°.","Degrees → radians: × π/180; back: × 180/π.","Arc length s = rθ (θ in radians).","Sector area = ½r²θ.","The unit-circle point is (cos θ, sin θ)."],
 think:["How many radians does the minute hand of a clock turn through in 20 minutes?"],
 qs:[["What is 225° in radians?",["5π/4","3π/4","4π/5","9π/4"],0,"225 × π/180."],
  ["A circle of radius 4 has a central angle of 3π/2. How long is the arc?",["6π","12π","3π","8π"],0,"s = 4 × 3π/2."],
  ["Which point is at angle π/2 on the unit circle?",["(0, 1)","(1, 0)","(−1, 0)","(0, −1)"],0,"A quarter turn from (1, 0)."]]});

nxDeep("trig/l4",{
 sec:[["Solved problems",[
  nxEg("Reference angle","sin(5π/6): the reference angle is π/6 and the angle is in quadrant II, where sine is positive, so sin(5π/6) = <b>1/2</b>."),
  nxEg("A negative value","cos(4π/3): reference angle π/3, quadrant III where cosine is negative: <b>−1/2</b>."),
  nxEg("Using sin² + cos² = 1","If sin θ = 3/5 and θ is in quadrant II, then cos²θ = 1 − 9/25 = 16/25, and cosine is negative there: cos θ = <b>−4/5</b>.")]],
 ["Signs by quadrant",[
  nxTab(["Quadrant","sin","cos","tan"],[["I (0 to π/2)","+","+","+"],["II (π/2 to π)","+","−","−"],["III (π to 3π/2)","−","−","+"],["IV (3π/2 to 2π)","−","+","−"]],"Which functions are positive"),
  "Every angle's sine and cosine equal those of its reference angle (its acute angle to the x-axis) up to a sign, and the quadrant decides the sign. So you only ever need the values for π/6, π/4 and π/3.",
  nxMyth("“sin(π − θ) = −sin θ.” The point for π − θ is the mirror image across the y-axis: same height, so sin(π − θ) = sin θ; it's the cosine that changes sign.")]]],
 sum:["Find the reference angle, then the sign from the quadrant.","sin is + in I and II; cos in I and IV; tan in I and III.","sin²θ + cos²θ = 1.","sin(π − θ) = sin θ; cos(π − θ) = −cos θ.","Memorise the π/6, π/4, π/3 values."],
 think:["Find all angles between 0 and 2π with sin θ = −√2/2."],
 qs:[["What is cos π?",["−1","0","1","π"],0,"The point is (−1, 0)."],
  ["What is sin(7π/6)?",["−1/2","1/2","−√3/2","√3/2"],0,"Reference π/6, quadrant III."],
  ["θ is in quadrant III. Which is positive?",["tan θ","sin θ","cos θ","None of them"],0,"Both sin and cos are negative, so their ratio is positive."]]});

nxDeep("nums/l10",{
 sec:[["Solved problems",[
  nxEg("Adding","3.07 + 12.5: line up the points — 3.07 + 12.50 = <b>15.57</b>."),
  nxEg("Multiplying","4.2 × 0.35: 42 × 35 = 1470, and there are 1 + 2 = 3 decimal places: <b>1.470 = 1.47</b>."),
  nxEg("Dividing","7.2 ÷ 0.08: move both points two places, 720 ÷ 8 = <b>90</b>."),
  nxEg("Rounding","2.96 to the nearest tenth: the hundredths digit 6 rounds the 9 up, carrying: <b>3.0</b>.")]],
 ["Why the decimal rules work",[
  "Decimals are fractions with denominators 10, 100, 1000… 0.35 is 35/100, so 4.2 × 0.35 = (42/10) × (35/100) = 1470/1000 — which is why you count decimal places. Dividing by 0.08 is the same as dividing by 8/100; multiplying the top and bottom by 100 gives a whole-number divisor without changing the answer.",
  nxMyth("“Multiplying by a decimal always makes the number bigger.” 50 × 0.4 = 20. Multiplying by a number less than 1 makes it smaller.")]]],
 sum:["Add and subtract with the points lined up.","Multiply as whole numbers, then count decimal places.","Divide: make the divisor whole by moving both points.","Rounding can carry into the next digit.","× (less than 1) makes smaller; ÷ makes bigger."],
 think:["Without calculating, put these in order: 6 × 0.9, 6 ÷ 0.9, 6 × 1.1, 6 ÷ 1.1."],
 qs:[["What is 0.6 × 0.04?",["0.024","0.24","0.0024","2.4"],0,"6 × 4 = 24 with 3 decimal places."],
  ["What is 9.6 ÷ 0.3?",["32","3.2","0.32","320"],0,"96 ÷ 3."],
  ["Round 5.678 to the nearest tenth.",["5.7","5.6","5.68","6"],0,"The hundredths digit is 7."]]});

nxDeep("advm/l3",{
 sec:[["Solved problems",[
  nxEg("Multiplying","(3 + 2i)(1 − 4i) = 3 − 12i + 2i − 8i² = 3 − 10i + 8 = <b>11 − 10i</b> (since i² = −1)."),
  nxEg("Powers of i","The powers of i repeat every 4: i, −1, −i, 1. So i²³ = i²⁰ · i³ = 1 · (−i) = <b>−i</b>."),
  nxEg("Dividing","(2 + i)/(1 − i): multiply top and bottom by the conjugate 1 + i: (2 + 2i + i + i²)/(1 + 1) = <b>(1 + 3i)/2</b>.")]],
 ["Why mathematicians invented i",[
  "x² = −1 has no real solution, because every real number squared is 0 or positive. Inventing a number i with i² = −1 lets every quadratic equation have solutions — and the resulting complex numbers follow all the usual rules of algebra. They turn out to describe real things: alternating current, waves and quantum physics all use them.",
  nxMyth("“i is imaginary, so the rules of algebra don't apply.” They do: add like terms, multiply out brackets, and replace i² with −1 wherever it appears.")]]],
 sum:["i² = −1.","Add or subtract real and imaginary parts separately.","Multiply out, then replace i² with −1.","Divide by multiplying by the conjugate.","Powers of i cycle: i, −1, −i, 1."],
 think:["Show that x = 1 + 2i solves x² − 2x + 5 = 0."],
 qs:[["What is (4 − i) + (2 + 5i)?",["6 + 4i","6 − 4i","2 + 4i","8 − 5i"],0,"Add real and imaginary parts."],
  ["What is i¹⁰?",["−1","1","i","−i"],0,"i⁸ · i² = 1 · (−1)."],
  ["What is (1 + i)²?",["2i","2","0","1"],0,"1 + 2i + i² = 2i."]]});
