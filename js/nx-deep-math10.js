/* =====================================================================
   AXIOM NEXUS — Mathematics, further practice (part 10)
   Inequalities · Absolute value & piecewise · Lines · System speed
   ===================================================================== */
nxDeep("ineq/l3",{
 sec:[["Solved problems",[
  nxEg("A three-part inequality","2 ≤ 3x − 4 < 11 → add 4: 6 ≤ 3x < 15 → divide by 3: <b>2 ≤ x < 5</b>."),
  nxEg("An “or” inequality","x + 3 < −1 or 2x > 10 → <b>x < −4 or x > 5</b> — two separate rays."),
  nxEg("Absolute value, “within”","|2x − 1| ≤ 7 → −7 ≤ 2x − 1 ≤ 7 → −6 ≤ 2x ≤ 8 → <b>−3 ≤ x ≤ 4</b>."),
  nxEg("Absolute value, “beyond”","|x| > 3 → <b>x < −3 or x > 3</b>.")]],
 ["The shape of the answer",[
  nxTab(["Inequality","Picture","Type"],[["|x − a| < d","One segment centred at a","“and” (between)"],["|x − a| > d","Two rays pointing away from a","“or” (outside)"]],"Absolute-value inequalities"),
  nxKey("Less than → between (one piece). Greater than → outside (two pieces).")]]],
 sum:["Solve three-part inequalities by doing each step to all three parts.","“And” gives the overlap; “or” gives both pieces.","|expression| ≤ d becomes −d ≤ expression ≤ d.","|expression| > d becomes expression < −d or expression > d.","Flip the signs when dividing by a negative."],
 think:["Describe in words the set |x − 10| ≥ 4 and sketch it."],
 qs:[["Solve −1 < 2x + 3 ≤ 9.",["−2 < x ≤ 3","−1 < x ≤ 6","−2 ≤ x < 3","x ≤ 3"],0,"Subtract 3, divide by 2."],
  ["Solve |x − 4| > 2.",["x < 2 or x > 6","2 < x < 6","x > 6","x < 2"],0,"More than 2 units from 4."],
  ["How many integers satisfy |x| ≤ 2?",["5","4","2","3"],0,"−2, −1, 0, 1, 2."]]});

nxDeep("ineq/l4",{
 sec:[["Solved problems",[
  nxEg("A budget constraint","Notebooks cost 8,000 sum and pens 3,000 sum. You can spend at most 50,000 sum: 8,000n + 3,000p ≤ 50,000.<br>(4 notebooks, 5 pens): 32,000 + 15,000 = 47,000 ✓ <b>affordable</b>.<br>(5, 4): 40,000 + 12,000 = 52,000 ✗ <b>too much</b>."),
  nxEg("Shading a region","Graph y > −x + 4: draw the line dashed (strict inequality). Test (0, 0): 0 > 4 is false, so shade the side <b>away</b> from the origin."),
  nxEg("A system of inequalities","y ≥ 2x − 1 and y < −x + 5. Test (0, 0): 0 ≥ −1 ✓ and 0 < 5 ✓, so the origin lies in the solution region (where both shadings overlap).")]],
 ["Common mistakes",[
  nxTab(["Mistake","Fix"],[["Solid line for < or >","Use a dashed line when equality isn't included"],["Shading by guesswork","Test a point not on the line, such as (0, 0)"],["Rounding up a budget answer","“Can afford” means round down"]],"Graphing slips")]]],
 sum:["Translate constraints into inequalities with the right symbols.","Test points to check whether a combination satisfies the constraints.","Dashed boundary for < or >; solid for ≤ or ≥.","Shade the side containing a test point that works.","Solutions of a system lie where all shadings overlap."],
 think:["Write a system of two inequalities describing how you split your weekly time between study and sport."],
 qs:[["Is (3, 1) a solution of y ≤ 2x − 4?",["Yes","No","Only on the line","Cannot tell"],0,"1 ≤ 2."],
  ["The boundary of y < 3x + 1 should be drawn…",["dashed","solid","dotted only at intercepts","not at all"],0,"Strict inequality."],
  ["You earn 12,000 sum per hour and need at least 150,000 sum. What is the minimum whole number of hours?",["13","12","12.5","15"],0,"h ≥ 12.5 → 13."]]});

nxDeep("ineq/l5",{
 sec:[["Solved problems",[
  nxEg("Reading graphs","Open circle at −2, arrow to the right → <b>x > −2</b>.<br>Filled circle at 3, arrow to the left → <b>x ≤ 3</b>.<br>Filled circle at −1, open circle at 4, shaded between → <b>−1 ≤ x < 4</b>."),
  nxEg("Writing from words","“The bag can hold no more than 30 kg” → w ≤ 30. “Applicants must be at least 16” → a ≥ 16. “Between 2 and 8 inclusive” → 2 ≤ x ≤ 8.")]],
 ["A complete phrase dictionary",[
  nxTab(["Phrase","Symbol"],[["more than, exceeds, above","&gt;"],["at least, no less than, a minimum of","≥"],["less than, fewer than, below","&lt;"],["at most, no more than, a maximum of, up to","≤"],["between … and … inclusive","a ≤ x ≤ b"],["between … and … (not inclusive)","a &lt; x &lt; b"]],"Inequality phrases"),
  nxMyth("“‘No more than 30’ means less than 30.” It includes 30: x ≤ 30. Exactly 30 is allowed.")]]],
 sum:["Open circle: endpoint excluded; filled circle: included.","The arrow's direction shows greater or less.","“At least” → ≥; “at most” → ≤; “more than” → >; “fewer than” → <.","“Inclusive” keeps the endpoints.","Translate carefully before solving."],
 think:["Find three inequality phrases on signs or rules around you (age limits, weight limits) and write them in symbols."],
 qs:[["Which inequality matches a filled circle at 5 with shading to the right?",["x ≥ 5","x > 5","x ≤ 5","x < 5"],0,"Filled → included; right → greater."],
  ["“You must be at least 16 years old” in symbols is…",["a ≥ 16","a > 16","a ≤ 16","a < 16"],0,"16 itself is allowed."],
  ["“The temperature stayed between −5 and 10 inclusive” is…",["−5 ≤ t ≤ 10","−5 < t < 10","t ≤ 10","t ≥ −5"],0,"Inclusive keeps both ends."]]});

nxDeep("abs/l1",{
 sec:[["Solved problems",[
  nxEg("Reading the vertex","y = |x − 2| + 3: shifted right 2 and up 3 → vertex <b>(2, 3)</b>, opening upward."),
  nxEg("A reflected V","y = −|x + 1| + 4: vertex (−1, 4), opening downward.<br>x-intercepts: −|x + 1| + 4 = 0 → |x + 1| = 4 → x = 3 or x = −5."),
  nxEg("Steepness","y = 2|x| has slopes ±2 — a narrower V. y = ½|x| has slopes ±½ — a wider V.")]],
 ["The general form",[
  nxF("y = a|x − h| + k:  vertex (h, k);  a > 0 opens up, a < 0 opens down;  |a| sets the steepness"),
  nxKey("Read h with the opposite sign: |x − 2| moves right 2; |x + 1| moves left 1.")]]],
 sum:["y = |x| is a V with vertex at the origin and slopes ±1.","y = a|x − h| + k has vertex (h, k).","A negative a flips the V upside down.","|a| > 1 narrows the V; |a| < 1 widens it.","Find x-intercepts by setting y = 0 and solving the absolute-value equation."],
 think:["Sketch y = |x| − 4. Where does it cross the x-axis?"],
 qs:[["What is the vertex of y = |x + 5| − 2?",["(−5, −2)","(5, −2)","(−5, 2)","(5, 2)"],0,"h = −5, k = −2."],
  ["Which way does y = −|x| open?",["Downward","Upward","Left","Right"],0,"The negative sign reflects it."],
  ["Where does y = |x − 1| − 3 cross the x-axis?",["x = 4 and x = −2","x = 3 and x = −3","x = 1","x = 4 only"],0,"|x − 1| = 3."]]});

nxDeep("abs/l2",{
 sec:[["Solved problems",[
  nxEg("Two solutions","|x − 3| = 5 → x − 3 = 5 or x − 3 = −5 → <b>x = 8 or x = −2</b>. On a graph, y = |x − 3| meets y = 5 twice."),
  nxEg("No solution","|x + 2| = −1 has <b>no solution</b>: an absolute value is never negative, and the V never dips below the x-axis."),
  nxEg("Variables on both sides","|2x + 3| = x + 6.<br>Case 1: 2x + 3 = x + 6 → x = 3. Check: |9| = 9 ✓.<br>Case 2: 2x + 3 = −(x + 6) → 3x = −9 → x = −3. Check: |−3| = 3 and −3 + 6 = 3 ✓.<br>Both work: <b>x = 3 or x = −3</b>. Always check, because the right side must be non-negative.")]],
 ["Graphs make it visual",[
  "To solve |x − 1| < 3, picture y = |x − 1| and the line y = 3. The solution is where the V lies <b>below</b> the line: −2 < x < 4. For |x − 1| > 3, it's where the V is <b>above</b> the line: x < −2 or x > 4.",
  nxMyth("“Every absolute-value equation has two solutions.” It can have two, one (when the right side is 0) or none (when the right side is negative) — and with variables on both sides, a case may need to be rejected after checking.")]]],
 sum:["|A| = d (d > 0) gives A = d or A = −d.","|A| = 0 gives one solution; |A| = negative has none.","With variables on both sides, solve both cases and check each.","Below the line → “less than” solutions; above → “greater than”.","Graphing y = |…| and a horizontal line shows the number of solutions."],
 think:["How many solutions does |x − 2| = x have? Check both cases."],
 qs:[["Solve |x + 4| = 9.",["x = 5 or x = −13","x = 5","x = −5 or x = 13","x = 13"],0,"x + 4 = ±9."],
  ["How many solutions does |x| + 5 = 2 have?",["None","One","Two","Infinitely many"],0,"|x| = −3 is impossible."],
  ["Solve |3x| ≤ 12.",["−4 ≤ x ≤ 4","x ≤ 4","−12 ≤ x ≤ 12","x ≥ 4"],0,"−12 ≤ 3x ≤ 12."]]});

nxDeep("abs/l3",{
 sec:[["Solved problems",[
  nxEg("Evaluating a piecewise function","f(x) = x + 2 if x < 1, and 3x if x ≥ 1.<br>f(0): 0 < 1 → 0 + 2 = <b>2</b>. f(1): 1 ≥ 1 → 3(1) = <b>3</b>. f(4): <b>12</b>."),
  nxEg("A taxi fare","A taxi charges 8,000 sum for the first 3 km, then 2,500 sum per extra km:<br>f(d) = 8,000 for 0 < d ≤ 3; f(d) = 8,000 + 2,500(d − 3) for d > 3.<br>f(7) = 8,000 + 2,500 × 4 = <b>18,000 sum</b>."),
  nxEg("|x| is piecewise","|x| = x when x ≥ 0 and −x when x < 0 — which is why its graph is two straight pieces meeting at the origin.")]],
 ["Common mistakes",[
  nxMyth("“Use whichever formula is first.” First check which interval the input belongs to; boundary points belong only to the piece whose condition includes them (≤ or ≥)."),
  nxKey("Piecewise functions model real rules that change at thresholds: tax brackets, phone plans, shipping costs, taxi fares.")]]],
 sum:["A piecewise function uses different rules on different intervals of the input.","Choose the piece by checking the input's interval first.","Boundary values belong to the piece with ≤ or ≥.","|x| is the piecewise function x (x ≥ 0), −x (x < 0).","Many real pricing rules are piecewise."],
 think:["Write a piecewise function for a phone plan: 30,000 sum for up to 10 GB, then 4,000 sum per extra GB."],
 qs:[["f(x) = x² if x ≤ 2, and 10 − x if x > 2. What is f(3)?",["7","9","4","10"],0,"3 > 2 → 10 − 3."],
  ["Using the same f, what is f(−1)?",["1","11","−1","9"],0,"−1 ≤ 2 → (−1)²."],
  ["Using the taxi fare above, how much is a 10 km ride?",["25,500 sum","33,000 sum","18,000 sum","28,000 sum"],0,"8,000 + 2,500 × 7."]]});

nxDeep("abs/l4",{
 sec:[["Solved problems",[
  nxEg("Manufacturing tolerance","A bolt should be 50 mm long, with a tolerance of ±0.2 mm: |L − 50| ≤ 0.2 → <b>49.8 ≤ L ≤ 50.2</b>. A 49.7 mm bolt is rejected."),
  nxEg("From a range to absolute value","Acceptable values run from 12 to 20. Centre = (12 + 20) ÷ 2 = 16; half-width = (20 − 12) ÷ 2 = 4 → <b>|x − 16| ≤ 4</b>."),
  nxEg("A thermostat","A room should stay within 1.5 °C of 21 °C: |T − 21| ≤ 1.5 → 19.5 ≤ T ≤ 22.5.")]],
 ["The recipe",[
  nxF("|x − centre| ≤ allowed distance"),
  "Every tolerance problem has the same shape: a target value (the centre) and a maximum allowed difference. That's exactly what absolute value measures — distance from the centre.",
  nxKey("To convert a range a ≤ x ≤ b into absolute value form: centre = (a + b)/2, distance = (b − a)/2.")]]],
 sum:["Absolute value measures distance from a centre.","Tolerance problems: |measured − target| ≤ tolerance.","Range a to b ↔ |x − (a + b)/2| ≤ (b − a)/2.","Values outside the band fail the specification.","Check endpoints: ≤ includes them."],
 think:["A school bag must weigh 4 kg ± 0.5 kg. Write this with absolute value and list the allowed range."],
 qs:[["What range does |w − 250| ≤ 5 describe?",["245 ≤ w ≤ 255","250 ≤ w ≤ 255","w ≤ 255","240 ≤ w ≤ 260"],0,"5 either side of 250."],
  ["Write 3 ≤ x ≤ 11 using absolute value.",["|x − 7| ≤ 4","|x − 4| ≤ 7","|x − 3| ≤ 11","|x + 7| ≤ 4"],0,"Centre 7, half-width 4."],
  ["A part must be 50 ± 0.2 mm. Is 49.7 mm acceptable?",["No","Yes","Only if rounded","Cannot tell"],0,"|49.7 − 50| = 0.3 > 0.2."]]});

nxDeep("lines/l4",{
 sec:[["Solved problems",[
  nxEg("Point and slope","Line through (3, −2) with slope 4: y − (−2) = 4(x − 3) → y + 2 = 4x − 12 → <b>y = 4x − 14</b>."),
  nxEg("Two points","Through (−1, 5) and (2, −1): slope = (−1 − 5) ÷ (2 − (−1)) = −6 ÷ 3 = −2.<br>y − 5 = −2(x + 1) → <b>y = −2x + 3</b>. Check with (2, −1): −4 + 3 = −1 ✓"),
  nxEg("From a graph","A line passes through grid points (0, 1) and (2, 4): slope 3/2, intercept 1 → <b>y = 1.5x + 1</b>. Choose points exactly on grid intersections to avoid reading errors.")]],
 ["Why point-slope form helps",[
  nxF("y − y₁ = m(x − x₁)"),
  "Point-slope form lets you write a line immediately from any point and slope — no need to find the intercept first. Convert to slope-intercept form when the question asks for it.",
  nxMyth("“In point-slope form, use the signs as they appear in the point.” The form subtracts the coordinates: for the point (−1, 5), write y − 5 = m(x − (−1)) = m(x + 1).")]]],
 sum:["Point-slope form: y − y₁ = m(x − x₁).","From two points: find the slope, then use either point.","Convert to y = mx + b by distributing and isolating y.","Read graphs using exact grid points.","Check by substituting the second point."],
 think:["Why do you get the same line whichever of the two points you use?"],
 qs:[["Which is the line through (2, 7) with slope −3?",["y = −3x + 13","y = −3x + 7","y = 3x + 1","y = −3x − 1"],0,"y − 7 = −3(x − 2)."],
  ["What is the y-intercept of y − 4 = 2(x − 1)?",["2","4","−2","1"],0,"y = 2x + 2."],
  ["Which line passes through (1, 1) and (3, 7)?",["y = 3x − 2","y = 2x − 1","y = 3x + 1","y = 6x − 5"],0,"Slope 6/2 = 3."]]});

nxDeep("sys/l6",{
 sec:[["Solved speed tricks",[
  nxEg("Add or subtract to get the target directly","3x + 2y = 17 and 2x + 3y = 13. Find x + y.<br>Add: 5x + 5y = 30 → <b>x + y = 6</b>. (Subtract: x − y = 4.) No need to find x and y — though they are 5 and 1."),
  nxEg("Substitute when a variable is isolated","y = 2x − 3 and 4x + y = 21 → 4x + 2x − 3 = 21 → x = 4, y = 5."),
  nxEg("Backsolving","A system's solution is one of four given points. Test each in both equations — often faster than solving, especially on multiple-choice questions.")]],
 ["Choosing the method",[
  nxTab(["The system looks like…","Fastest method"],[["One variable already isolated (y = …)","Substitution"],["Matching or opposite coefficients","Elimination"],["Asks for x + y or x − y","Add or subtract the equations"],["Messy decimals or fractions","Desmos"],["Choices are points","Test the choices"]],"Method guide"),
  nxKey("Before solving, read what the question asks for. If it wants 2x + 2y, you may never need x and y separately.")]]],
 sum:["Look at the target expression before solving.","Adding or subtracting equations can produce x + y or x − y directly.","Use substitution when a variable is already isolated.","Use Desmos for messy coefficients; backsolve when choices are given.","Always check the solution in both equations."],
 think:["Create a system where adding the equations gives x + y immediately."],
 qs:[["If 2x + y = 11 and x + 2y = 10, what is x + y?",["7","21","3","1"],0,"Adding: 3x + 3y = 21."],
  ["Solve y = x + 1 and 3x + y = 9. What is x?",["2","3","1","8/3"],0,"4x + 1 = 9."],
  ["If 5x + 3y = 31 and 3x + 5y = 25, what is x − y?",["3","6","2","4"],0,"Subtracting: 2x − 2y = 6."]]});
