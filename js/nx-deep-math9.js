/* =====================================================================
   AXIOM NEXUS — Mathematics, further practice (part 9)
   Measurement · Equations & models · Polynomials
   ===================================================================== */
nxDeep("meas/l1",{
 sec:[["Solved conversions",[
  nxEg("Moving along the prefix ladder","3.5 km = 3.5 × 1,000 = <b>3,500 m</b>. 250 mg = 250 ÷ 1,000 = <b>0.25 g</b>. 1.2 L = <b>1,200 mL</b>."),
  nxEg("Mixed units","2 km 350 m = 2 km + 0.35 km = <b>2.35 km</b>."),
  nxEg("Areas","1 km² = 1,000 m × 1,000 m = <b>1,000,000 m²</b> — the factor is squared.")]],
 ["Common mistakes",[
  nxTab(["Wrong","Right"],[["Moving the decimal the wrong way","Big unit → small unit: the number gets bigger (multiply)"],["1 km² = 1,000 m²","1 km² = 1,000,000 m²"],["Confusing milli- (÷1,000) with centi- (÷100)","1 m = 100 cm = 1,000 mm"]],"Metric slips"),
  nxKey("Converting to a smaller unit makes the number larger; converting to a larger unit makes it smaller.")]]],
 sum:["kilo = 1,000; centi = 1/100; milli = 1/1,000.","Each step on the metric ladder is a factor of 10.","Area conversions square the factor; volume conversions cube it.","Smaller units → bigger numbers.","1 mL = 1 cm³; 1 L = 1,000 mL."],
 think:["How many millimetres tall are you? How many kilometres?"],
 qs:[["0.45 kg is how many grams?",["450","45","4,500","0.00045"],0,"× 1,000."],
  ["3,700 mL is how many litres?",["3.7","37","370","0.37"],0,"÷ 1,000."],
  ["12 cm is how many metres?",["0.12","1.2","120","0.012"],0,"÷ 100."]]});

nxDeep("meas/l2",{
 sec:[["Key facts and metric links",[
  nxTab(["US customary","Equivalent","Metric link (approx.)"],[["1 foot","12 inches","1 inch = 2.54 cm exactly"],["1 yard","3 feet","≈ 0.914 m"],["1 mile","5,280 feet","≈ 1.609 km"],["1 pound","16 ounces","≈ 0.454 kg (1 kg ≈ 2.2 lb)"],["1 gallon","4 quarts = 8 pints = 16 cups","≈ 3.785 L"]],"US units")]],
 ["Solved conversions",[
  nxEg("Height","5 ft 8 in = 5 × 12 + 8 = 68 in = 68 × 2.54 = <b>172.72 cm</b>."),
  nxEg("Volume chain","3 gallons in cups: 3 × 4 quarts × 2 pints × 2 cups = <b>48 cups</b>."),
  nxEg("Distance","2.5 miles in feet: 2.5 × 5,280 = <b>13,200 ft</b>."),
  nxKey("Write each conversion factor as a fraction and cancel units: 3 gal × (4 qt / 1 gal) × (2 pt / 1 qt) × (2 c / 1 pt).")]]],
 sum:["12 in = 1 ft; 3 ft = 1 yd; 5,280 ft = 1 mile.","16 oz = 1 lb; 1 gallon = 4 quarts = 16 cups.","1 inch = 2.54 cm exactly; 1 mile ≈ 1.609 km; 1 kg ≈ 2.2 lb.","Chain factors so units cancel.","The SAT gives conversion facts when they are needed — but knowing them saves time."],
 think:["A US recipe needs 2 cups of milk. About how many millilitres is that? (1 cup ≈ 237 mL)"],
 qs:[["How many inches are in 4 yards?",["144","48","36","12"],0,"4 × 3 × 12."],
  ["2 lb 6 oz is how many ounces?",["38","26","32","22"],0,"32 + 6."],
  ["1.5 gallons is how many quarts?",["6","3","12","4.5"],0,"1.5 × 4."]]});

nxDeep("meas/l3",{
 sec:[["Solved problems",[
  nxEg("Decimal hours","2.75 h = 2 h + 0.75 × 60 min = <b>2 h 45 min</b>. 135 min = 135 ÷ 60 = <b>2.25 h</b>."),
  nxEg("Average speed","A bus travels 150 km in 2 h 30 min = 2.5 h: speed = 150 ÷ 2.5 = <b>60 km/h</b>."),
  nxEg("Elapsed time","From 9:45 to 13:20: 15 min to 10:00, then 3 h 20 min → <b>3 h 35 min</b>."),
  nxEg("Temperature","F = (9/5)C + 32: 25 °C → 45 + 32 = <b>77 °F</b>. 98.6 °F → (98.6 − 32) × 5/9 = <b>37 °C</b>. Kelvin: K = C + 273.15.")]],
 ["Common mistakes",[
  nxMyth("“2.5 hours is 2 hours 50 minutes.” Decimal hours are fractions of 60 minutes: 0.5 h = 30 min, so 2.5 h = 2 h 30 min."),
  nxKey("Convert all times to one unit (usually hours or minutes) before dividing distance by time.")]]],
 sum:["Decimal hours × 60 = minutes; minutes ÷ 60 = hours.","Speed = distance ÷ time with matching units.","Count elapsed time in steps to the next whole hour.","F = (9/5)C + 32; C = (5/9)(F − 32); K = C + 273.15.","Check reasonableness: room temperature is about 20–25 °C (68–77 °F)."],
 think:["Your journey takes 1.4 hours. How many minutes is that?"],
 qs:[["3.6 hours is…",["3 h 36 min","3 h 60 min","3 h 6 min","3 h 40 min"],0,"0.6 × 60 = 36."],
  ["210 km in 3.5 hours is an average speed of…",["60 km/h","70 km/h","73.5 km/h","52.5 km/h"],0,"210 ÷ 3.5."],
  ["What is 10 °C in Fahrenheit?",["50 °F","18 °F","42 °F","283 °F"],0,"18 + 32."]]});

nxDeep("alg/l0",{
 sec:[["All four types, solved",[
  nxEg("Undo with the opposite operation","x + 17 = 42 → subtract 17 → <b>x = 25</b>.<br>x − 9 = −4 → add 9 → <b>x = 5</b>.<br>6x = −42 → divide by 6 → <b>x = −7</b>.<br>x/5 = 12 → multiply by 5 → <b>x = 60</b>."),
  nxEg("A fraction coefficient","(2/3)x = 18 → multiply both sides by the reciprocal 3/2 → x = 18 × 3/2 = <b>27</b>.<br>Check: (2/3)(27) = 18 ✓")]],
 ["Why checking matters",[
  "Substitute your answer into the original equation. If 6x = −42 and you found x = 7, the check gives 42 ≠ −42 — a sign error caught in two seconds.",
  nxMyth("“To solve 6x = −42, subtract 6.” The 6 multiplies x, so the opposite operation is division. Undo what's being done to x."),
  nxKey("Whatever you do to one side, do to the other — the balance stays level.")]]],
 sum:["Addition ↔ subtraction and multiplication ↔ division undo each other.","Do the same operation to both sides.","For a fraction coefficient, multiply by its reciprocal.","Always check by substituting into the original equation.","Watch signs when dividing by negatives."],
 think:["Make up one equation of each type with the answer −3."],
 qs:[["Solve x − 13 = 20.",["33","7","−7","260"],0,"Add 13."],
  ["Solve −4x = 28.",["−7","7","24","−112"],0,"Divide by −4."],
  ["Solve (3/4)x = 12.",["16","9","36","3"],0,"12 × 4/3."]]});

nxDeep("alg/l3",{
 sec:[["Solved word problems",[
  nxEg("Consecutive integers","The sum of three consecutive integers is 72.<br>n + (n + 1) + (n + 2) = 72 → 3n + 3 = 72 → n = 23. The integers are <b>23, 24, 25</b>."),
  nxEg("A rectangle","A rectangle's length is 3 more than twice its width, and its perimeter is 48.<br>l = 2w + 3; 2(w + 2w + 3) = 48 → 6w + 6 = 48 → w = 7, l = 17.<br>Check: 2(7 + 17) = 48 ✓"),
  nxEg("Ages","Aziz is 4 years older than Dina. In 5 years, their ages will add to 40. How old is Dina now?<br>(d + 4 + 5) + (d + 5) = 40 → 2d + 14 = 40 → <b>d = 13</b> (Aziz is 17).")]],
 ["Common mistakes",[
  nxTab(["Phrase","Wrong","Right"],[["5 less than x","5 − x","x − 5"],["the product of 3 and the sum of x and 2","3x + 2","3(x + 2)"],["x decreased by 20%","x − 20","0.8x"]],"Translation traps"),
  nxKey("Define the variable in words (“Let d = Dina's age now”) before writing the equation, and state the answer in words at the end.")]]],
 sum:["Define the variable clearly before writing an equation.","Consecutive integers: n, n + 1, n + 2; consecutive evens: n, n + 2.","“Less than” reverses order; “sum of … times” needs brackets.","Check the answer in the story, not only in the equation.","Answer the question that was asked (both ages? the width?)."],
 think:["Write your own age problem and swap with a friend."],
 qs:[["A number decreased by 7 is 12. What is the number?",["19","5","−5","84"],0,"x − 7 = 12."],
  ["Twice a number plus 5 is 31. What is the number?",["13","18","15.5","26"],0,"2x = 26."],
  ["Two consecutive even integers sum to 46. What is the larger?",["24","22","23","26"],0,"n + n + 2 = 46 → n = 22."]]});

nxDeep("alg/l6",{
 sec:[["Solved models",[
  nxEg("Membership cost","A gym charges a 50,000 sum joining fee plus 30,000 sum per month: C = 30,000m + 50,000. After 8 months: <b>290,000 sum</b>."),
  nxEg("Draining tank","A 600 L tank drains at 15 L per minute: V = 600 − 15t. It is empty when 600 − 15t = 0 → <b>t = 40 minutes</b>."),
  nxEg("Model from two data points","A data plan costs 60,000 sum for 10 GB and 105,000 sum for 25 GB (linear pricing).<br>Slope = (105,000 − 60,000) ÷ (25 − 10) = 3,000 sum per GB.<br>60,000 = 3,000(10) + b → b = 30,000.<br>Model: <b>C = 3,000g + 30,000</b> — a 30,000 base fee plus 3,000 per GB.")]],
 ["Reading the numbers",[
  nxTab(["Model","Number","Meaning"],[["P = 120 − 8d","8","P decreases by 8 each day"],["P = 120 − 8d","120","The value of P at the start (d = 0)"],["C = 3,000g + 30,000","3,000","Cost per extra gigabyte"]],"Interpreting models"),
  nxKey("In context, the slope is a rate (per unit) and the intercept is a starting value. Always give units.")]]],
 sum:["Identify the starting value (intercept) and the rate (slope) from the story.","Write y = (rate)x + (start).","From two data points: slope first, then solve for the intercept.","Set the model equal to a target to answer “when” questions.","Interpret coefficients with units and context."],
 think:["Create a linear model for saving money each week toward a goal. When will you reach it?"],
 qs:[["A line passes through (2, 18) and (5, 30). Which equation fits?",["y = 4x + 10","y = 6x + 6","y = 4x + 18","y = 12x"],0,"Slope 12/3 = 4; 18 = 8 + b."],
  ["V = 600 − 15t. When does V equal 150?",["t = 30","t = 40","t = 10","t = 45"],0,"15t = 450."],
  ["In C = 45h + 20, what does 20 represent?",["A fixed starting charge","The cost per hour","The number of hours","The total cost"],0,"The value when h = 0."]]});

nxDeep("poly/l2",{
 sec:[["Solved products",[
  nxEg("Two binomials","(x + 4)(x − 7) = x² − 7x + 4x − 28 = <b>x² − 3x − 28</b>."),
  nxEg("Leading coefficients","(2x + 3)(3x − 1) = 6x² − 2x + 9x − 3 = <b>6x² + 7x − 3</b>."),
  nxEg("Binomial × trinomial","(x + 2)(x² − 3x + 5) = x³ − 3x² + 5x + 2x² − 6x + 10 = <b>x³ − x² − x + 10</b>.<br>Check at x = 1: (3)(3) = 9 and 1 − 1 − 1 + 10 = 9 ✓")]],
 ["Common mistakes",[
  nxMyth("“FOIL works for every product.” FOIL is just a memory aid for two binomials. For bigger products, use the area model: every term in one bracket multiplies every term in the other."),
  nxKey("Count the products: a 2-term × 3-term multiplication must produce 6 products before you combine like terms.")]]],
 sum:["Distribute every term of one factor across every term of the other.","The area model organises products in a grid.","FOIL: First, Outer, Inner, Last — for two binomials only.","Combine like terms at the end.","Check by substituting a value such as x = 1 or x = 2."],
 think:["Use an area model to show why (x + 3)² is not x² + 9."],
 qs:[["Expand (x − 5)(x + 2).",["x² − 3x − 10","x² + 3x − 10","x² − 10","x² − 7x − 10"],0,"2x − 5x = −3x."],
  ["What is the coefficient of x in (3x + 2)(x − 4)?",["−10","−12","2","14"],0,"−12x + 2x."],
  ["Expand (x + 1)(x² + x + 1).",["x³ + 2x² + 2x + 1","x³ + x² + x + 1","x³ + 2x² + x + 1","x³ + 1"],0,"x³ + x² + x + x² + x + 1."]]});

nxDeep("poly/l3",{
 sec:[["Solved problems",[
  nxEg("Perfect square","(3x + 4)² = 9x² + 2(3x)(4) + 16 = <b>9x² + 24x + 16</b>."),
  nxEg("Difference of squares","(5 − 2y)(5 + 2y) = <b>25 − 4y²</b>."),
  nxEg("Mental arithmetic","102² = (100 + 2)² = 10,000 + 400 + 4 = <b>10,404</b>. 47 × 53 = (50 − 3)(50 + 3) = 2,500 − 9 = <b>2,491</b>."),
  nxEg("Factoring with the patterns","x² − 14x + 49 = <b>(x − 7)²</b>. 16a² − 81 = <b>(4a − 9)(4a + 9)</b>.")]],
 ["Recognising the patterns",[
  nxTab(["Looks like","Pattern","Factored"],[["a² + 2ab + b²","Perfect square trinomial","(a + b)²"],["a² − 2ab + b²","Perfect square trinomial","(a − b)²"],["a² − b²","Difference of squares","(a − b)(a + b)"]],"Special products"),
  nxMyth("“a² + b² factors as (a + b)(a − b).” Only a <b>difference</b> of squares factors this way; a sum of squares such as x² + 9 doesn't factor over the real numbers.")]]],
 sum:["(a ± b)² = a² ± 2ab + b²; the middle term is twice the product.","(a + b)(a − b) = a² − b².","Use the patterns for fast mental arithmetic.","Recognise perfect squares and differences of squares to factor quickly.","A sum of squares doesn't factor over the reals."],
 think:["Use a special product to compute 999 × 1,001 mentally."],
 qs:[["Expand (x − 6)².",["x² − 12x + 36","x² − 36","x² + 36","x² − 6x + 36"],0,"−2 × 6x = −12x."],
  ["Factor 25x² − 1.",["(5x − 1)(5x + 1)","(25x − 1)(x + 1)","(5x − 1)²","Doesn't factor"],0,"Difference of squares."],
  ["What is 98²?",["9,604","9,804","9,600","9,016"],0,"(100 − 2)² = 10,000 − 400 + 4."]]});

nxDeep("poly/l7",{
 sec:[["Solved problems",[
  nxEg("Simplify by factoring","(x² − 9)/(x² + 3x) = (x − 3)(x + 3) / (x(x + 3)) = <b>(x − 3)/x</b>, for x ≠ 0 and x ≠ −3."),
  nxEg("Multiply","(2x/(x + 1)) × ((x² − 1)/(4x²)) = 2x(x − 1)(x + 1) / ((x + 1) · 4x²) = <b>(x − 1)/(2x)</b>."),
  nxEg("Add with a common denominator","1/(x − 2) + 3/(x + 2) = [(x + 2) + 3(x − 2)] / ((x − 2)(x + 2)) = <b>(4x − 4)/(x² − 4)</b>.")]],
 ["Restrictions survive cancelling",[
  "When a factor cancels, the value that made it zero is still excluded. (x² − 9)/(x² + 3x) simplifies to (x − 3)/x, but x = −3 remains forbidden because the original expression is undefined there.",
  nxMyth("“(x + 6)/(x + 2) = 6/2 = 3 after cancelling x.” Only common factors cancel. Neither numerator nor denominator is a product containing x as a factor, so nothing cancels."),
  nxKey("Factor completely first; then cancel whole common factors; then state restrictions.")]]],
 sum:["Factor numerators and denominators completely.","Cancel only common factors, never terms.","Multiply across and divide by multiplying by the reciprocal.","Add and subtract over a common denominator.","Values excluded in the original stay excluded after simplifying."],
 think:["Why is x = 2 excluded from (x² − 4)/(x − 2) even though it simplifies to x + 2?"],
 qs:[["Simplify (x² − 4)/(x − 2) for x ≠ 2.",["x + 2","x − 2","x² − 2","2"],0,"(x − 2)(x + 2)/(x − 2)."],
  ["What is 1/x + 1/(2x)?",["3/(2x)","2/(3x)","1/(3x)","2/(2x)"],0,"2/(2x) + 1/(2x)."],
  ["Simplify (x + 3)/(x² + 5x + 6).",["1/(x + 2)","1/(x + 3)","x + 2","(x + 3)/(x + 2)"],0,"x² + 5x + 6 = (x + 2)(x + 3)."]]});
