/* =====================================================================
   AXIOM NEXUS — Mathematics, further practice (part 12)
   Quadratics · Function families · Advanced functions
   ===================================================================== */
nxDeep("quad/l1",{
 sec:[["Solved factoring",[
  nxEg("Leading coefficient 2","Factor 2x² − 5x − 12. ac = −24; two numbers with product −24 and sum −5: −8 and 3.<br>2x² − 8x + 3x − 12 = 2x(x − 4) + 3(x − 4) = <b>(2x + 3)(x − 4)</b>."),
  nxEg("Common factor first","3x² + 12x = <b>3x(x + 4)</b> — always look for a GCF before anything else."),
  nxEg("Finding a factor among choices","Which is a factor of 6x² + 7x − 3? Factoring: (3x − 1)(2x + 3). Check: 6x² + 9x − 2x − 3 ✓. So <b>3x − 1</b> and <b>2x + 3</b> are factors.")]],
 ["Common mistakes",[
  nxMyth("“x² + 9 factors as (x + 3)(x + 3).” (x + 3)² = x² + 6x + 9. A sum of two squares like x² + 9 doesn't factor over the real numbers."),
  nxKey("Check every factorisation by expanding — it takes ten seconds and catches sign errors.")]]],
 sum:["Look for a GCF first.","For x² + bx + c, find two numbers with product c and sum b.","For ax² + bx + c, use the ac method and grouping.","Set each factor to zero to solve.","Expand to check."],
 think:["Why must you move all terms to one side before using the zero-product rule?"],
 qs:[["Factor x² + 2x − 15.",["(x + 5)(x − 3)","(x − 5)(x + 3)","(x + 15)(x − 1)","(x + 5)(x + 3)"],0,"Product −15, sum 2."],
  ["Which is a factor of 2x² + 7x + 6?",["2x + 3","2x + 1","x + 3","x − 2"],0,"(2x + 3)(x + 2)."],
  ["Solve x² − x − 12 = 0.",["x = 4 or x = −3","x = −4 or x = 3","x = 12 or x = −1","x = 6 or x = −2"],0,"(x − 4)(x + 3) = 0."]]});

nxDeep("quad/l4",{
 sec:[["Solved problems",[
  nxEg("a = 1","y = x² − 8x + 10. Half of −8 is −4; (−4)² = 16.<br>y = (x² − 8x + 16) − 16 + 10 = <b>(x − 4)² − 6</b> → vertex (4, −6)."),
  nxEg("a ≠ 1","y = 2x² + 12x + 7 = 2(x² + 6x) + 7 = 2[(x + 3)² − 9] + 7 = <b>2(x + 3)² − 11</b> → vertex (−3, −11)."),
  nxEg("Solving by completing the square","x² + 4x − 1 = 0 → x² + 4x + 4 = 5 → (x + 2)² = 5 → <b>x = −2 ± √5</b>.")]],
 ["Why it matters",[
  "Vertex form gives the maximum or minimum value directly — useful for optimisation questions (“what is the greatest profit?”, “the lowest point of the cable?”). It also explains where the quadratic formula comes from: completing the square on ax² + bx + c = 0 produces it.",
  nxMyth("“When a ≠ 1, add (b/2)² inside the brackets.” Factor a out of the x-terms first; otherwise the constant you add is multiplied by a and the balance breaks.")]]],
 sum:["For x² + bx, add and subtract (b/2)² to make a perfect square.","Factor out a first when a ≠ 1.","Vertex form a(x − h)² + k shows the vertex (h, k).","The minimum (a > 0) or maximum (a < 0) value is k.","Completing the square solves any quadratic and produces the quadratic formula."],
 think:["Complete the square on x² + bx + c = 0 in general. What formula appears?"],
 qs:[["What is the vertex of y = x² + 10x + 3?",["(−5, −22)","(5, −22)","(−5, 28)","(−10, 3)"],0,"(x + 5)² − 25 + 3."],
  ["What is the minimum value of x² − 6x + 14?",["5","14","3","−5"],0,"(x − 3)² + 5."],
  ["Solve (x − 1)² = 9.",["x = 4 or x = −2","x = 10","x = 3 or x = −3","x = 4"],0,"x − 1 = ±3."]]});

nxDeep("quad/l7",{
 sec:[["Solved problems",[
  nxEg("Two intersections","y = x² − 2x and y = x + 4: x² − 2x = x + 4 → x² − 3x − 4 = 0 → (x − 4)(x + 1) = 0.<br>Points: <b>(4, 8)</b> and <b>(−1, 3)</b> (substitute into the line)."),
  nxEg("No intersection","y = x² + 3 and y = 2x + 1: x² − 2x + 2 = 0. Discriminant 4 − 8 = −4 < 0 → <b>no intersection</b>."),
  nxEg("A tangent line","y = x² and y = 4x − 4: x² − 4x + 4 = 0 → (x − 2)² = 0 → exactly one point, <b>(2, 4)</b>.")]],
 ["Reading the discriminant",[
  nxTab(["Discriminant of the combined equation","Meaning"],[["Positive","The line cuts the parabola at two points (secant)"],["Zero","The line touches at one point (tangent)"],["Negative","The line misses the parabola"]],"Counting intersections"),
  nxKey("Substitute the line into the parabola, collect everything on one side, then use the discriminant or factor.")]]],
 sum:["Set the expressions for y equal to find intersections.","The result is a quadratic in x.","Two, one or zero real solutions → secant, tangent or no intersection.","Use the line's equation to get each y-coordinate.","Check points in both equations."],
 think:["For which values of k does y = k meet y = x² − 4? Describe all three cases."],
 qs:[["Where does y = x² meet y = 9?",["(3, 9) and (−3, 9)","(3, 9) only","(9, 81)","They don't meet"],0,"x² = 9."],
  ["For which b is y = 2x + b tangent to y = x²?",["−1","1","0","4"],0,"x² − 2x − b = 0: 4 + 4b = 0."],
  ["How many points do y = x² − 4 and y = −5 share?",["None","One","Two","Infinitely many"],0,"x² = −1 has no real solution."]]});

nxDeep("func/l4",{
 sec:[["Telling them apart in tables",[
  nxTab(["x","Linear","Quadratic","Exponential"],[["0","3","1","2"],["1","7","2","6"],["2","11","5","18"],["3","15","10","54"]],"Three patterns"),
  nxEg("Diagnosing each column","Linear: differences 4, 4, 4 — constant first differences.<br>Quadratic: differences 1, 3, 5; second differences 2, 2 — constant second differences.<br>Exponential: ratios 3, 3, 3 — constant ratios.")]],
 ["From stories",[
  nxTab(["Story","Model type"],[["A rental costs $40 per day","Linear (constant change per day)"],["A bacteria colony doubles every hour","Exponential (constant factor)"],["The area of a square depends on its side","Quadratic (side squared)"],["A ball's height over time","Quadratic (gravity)"],["A car loses 15% of its value each year","Exponential decay"]],"Matching stories to models"),
  nxMyth("“If a graph curves upward, it must be exponential.” Quadratics curve too. Check the table: constant ratios → exponential; constant second differences → quadratic.")]]],
 sum:["Linear: constant first differences (add the same amount).","Quadratic: constant second differences.","Exponential: constant ratios (multiply by the same factor).","“Per unit” stories are linear; “percent per period” stories are exponential.","Exponential growth eventually overtakes every polynomial."],
 think:["Make a table for y = x² and y = 2ˣ for x = 0 to 6. When does 2ˣ overtake x² for good?"],
 qs:[["A table shows 5, 10, 20, 40 for x = 0, 1, 2, 3. The pattern is…",["exponential","linear","quadratic","constant"],0,"Each value doubles."],
  ["Constant second differences indicate…",["a quadratic","a linear function","an exponential","nothing"],0,"Second differences are constant for quadratics."],
  ["“Savings increase by $50 each week” is…",["linear","exponential","quadratic","inverse"],0,"Same amount added each week."]]});

nxDeep("func/l6",{
 sec:[["Solved problems",[
  nxEg("From factored form","y = −2(x − 1)(x − 5): roots 1 and 5; the vertex is halfway, at x = 3: y = −2(2)(−2) = 8 → vertex <b>(3, 8)</b>, a maximum because a < 0."),
  nxEg("From vertex form to roots","y = 3(x + 2)² − 12: set y = 0 → (x + 2)² = 4 → x + 2 = ±2 → <b>x = 0 or x = −4</b>. The y-intercept is 3(4) − 12 = 0, consistent with the root at 0."),
  nxEg("Exponential forms","y = 500(1.08)ᵗ shows the starting value 500 and an 8% growth rate. y = 500(1.08²)^(t/2) is the same function written to show growth per two periods (16.64%).")]],
 ["Choose the form for the question",[
  nxTab(["The question asks for…","Use this form"],[["x-intercepts / zeros","Factored"],["Maximum or minimum, axis of symmetry","Vertex"],["y-intercept","Standard (the constant term)"],["Initial value and growth rate","y = a·bᵗ"]],"Form selection"),
  nxKey("If a question asks for a feature, look for the answer choice written in the form that displays it.")]]],
 sum:["Factored form shows zeros; vertex form shows the turning point; standard form shows the y-intercept.","The vertex x-coordinate is the average of the roots.","Exponential a·bᵗ shows the initial value a and growth factor b.","Equivalent forms can emphasise different periods.","Pick the form that displays what the question asks."],
 think:["Write one quadratic in all three forms. Which features does each reveal?"],
 qs:[["What is the maximum value of y = −(x − 4)² + 9?",["9","4","−9","13"],0,"The vertex is (4, 9)."],
  ["What are the zeros of y = (x + 3)(x − 7)?",["−3 and 7","3 and −7","−21","3 and 7"],0,"Set each factor to zero."],
  ["What is the y-intercept of y = 2(x − 1)² − 5?",["−3","−5","1","3"],0,"2(1) − 5."]]});

nxDeep("func/l8",{
 sec:[["The parent function family",[
  nxTab(["Parent","Shape","Key features"],[["y = x","Straight line","Slope 1, through the origin"],["y = x²","Parabola","Vertex (0, 0), symmetric"],["y = x³","S-curve","Through the origin, increasing everywhere"],["y = |x|","V","Vertex (0, 0)"],["y = √x","Half-curve","Domain x ≥ 0, starts at (0, 0)"],["y = 2ˣ","Exponential","Horizontal asymptote y = 0, passes (0, 1)"],["y = 1/x","Two branches","Asymptotes x = 0 and y = 0"]],"Parent functions"),
  "Every graph on the SAT is a parent function moved, stretched or reflected. Recognise the parent, then read the transformations."]],
 ["Reading any graph",[
  nxEg("A transformed square root","f(x) = √(x − 2) + 1 is the √x graph moved right 2 and up 1: it starts at (2, 1) and increases. Domain x ≥ 2; range y ≥ 1."),
  nxUl(["<b>Intercepts</b>: where the graph crosses the axes.","<b>Maximum and minimum</b> points.","<b>Increasing and decreasing</b> intervals (read left to right).","<b>End behaviour</b>: what happens as x gets very large or very negative.","<b>Asymptotes</b>: lines the graph approaches but doesn't reach."]),
  nxMyth("“A function is increasing if its y-values are positive.” Increasing means the graph rises as you move right, whether the values are positive or negative.")]]],
 sum:["Know the seven parent functions and their key features.","Every graph is a parent function transformed.","Read intercepts, extremes, increasing/decreasing intervals, end behaviour and asymptotes.","Square roots have restricted domains; exponentials have horizontal asymptotes.","Increasing/decreasing describes direction, not sign."],
 think:["Sketch y = −2ˣ + 3. What is its asymptote and range?"],
 qs:[["Which parent function has the horizontal asymptote y = 0 and passes through (0, 1)?",["y = 2ˣ","y = x²","y = √x","y = |x|"],0,"Exponential."],
  ["What is the domain of y = √x?",["x ≥ 0","All real numbers","x > 0","x ≤ 0"],0,"No square roots of negatives (in the reals)."],
  ["The graph of y = (x − 3)³ passes through which point that corresponds to the origin of y = x³?",["(3, 0)","(−3, 0)","(0, 3)","(0, −27)"],0,"Shifted right 3."]]});

nxDeep("advm/l1",{
 sec:[["Solved problems",[
  nxEg("Doubling","Bacteria double every 20 minutes. Starting with 500, after 2 hours (6 doublings): 500 × 2⁶ = 500 × 64 = <b>32,000</b>."),
  nxEg("Half-life","Caffeine has a half-life of about 5 hours. 200 mg after 15 hours (3 half-lives): 200 × (½)³ = <b>25 mg</b>."),
  nxEg("Writing the model","Doubling time T: N(t) = N₀ · 2^(t/T). Half-life h: N(t) = N₀ · (½)^(t/h). For the bacteria: N(t) = 500 · 2^(t/20), t in minutes.")]],
 ["Common mistakes",[
  nxMyth("“Doubling every 20 minutes for 2 hours means multiplying by 2 × 6 = 12.” Doublings compound: 2⁶ = 64. Each doubling multiplies the previous amount."),
  nxKey("Count how many periods have passed (time ÷ period), then raise the factor to that power.")]]],
 sum:["Exponential growth multiplies by a constant factor each period.","Doubling time T: N₀ · 2^(t/T); half-life h: N₀ · (½)^(t/h).","Number of periods = total time ÷ period length.","Decay factors are between 0 and 1.","Compounding grows much faster than adding."],
 think:["If a video's views triple every day, how many days until 1 view becomes over a million?"],
 qs:[["100 bacteria double every 3 hours. How many after 12 hours?",["1,600","800","400","2,400"],0,"4 doublings: 100 × 16."],
  ["80 mg of a drug has a half-life of 6 hours. How much remains after 18 hours?",["10 mg","20 mg","40 mg","26.7 mg"],0,"3 half-lives: 80 ÷ 8."],
  ["Which equation shows exponential decay?",["y = 50(0.9)ᵗ","y = 50(1.1)ᵗ","y = 50 − 0.9t","y = 50t²"],0,"Factor between 0 and 1."]]});

nxDeep("advm/l4",{
 sec:[["Solved problems",[
  nxEg("Reading the numbers","y = 1,200(1.05)ᵗ: initial value 1,200; growth factor 1.05 → <b>5% growth</b> per period."),
  nxEg("Different time periods","y = 300(2)^(t/4), t in years: the exponent increases by 1 every 4 years, so the amount <b>doubles every 4 years</b>."),
  nxEg("Equivalent forms","1.21ᵗ = (1.1²)ᵗ = 1.1^(2t): a 21% increase per year is the same as a 10% increase per half-year."),
  nxEg("Compound interest","A = P(1 + r/n)^(nt). $1,000 at 6% compounded quarterly for 2 years: 1,000 × 1.015⁸ ≈ <b>$1,126.49</b>.")]],
 ["Common mistakes",[
  nxTab(["Model","Wrong reading","Right reading"],[["700(0.85)ᵗ","Decreases by 85%","Decreases by 15% (keeps 85%)"],["50(3)^(t/2)","Triples every period","Triples every 2 time units"],["2,000(1.02)^(4t)","2% per year","2% per quarter (4 times a year)"]],"Reading exponential models")]]],
 sum:["In a·bᵗ, a is the initial value and b the factor per period.","b = 1 + r for growth, 1 − r for decay.","An exponent like t/4 means one full factor every 4 time units.","Equivalent forms rewrite the factor for a different period.","Compound interest: A = P(1 + r/n)^(nt)."],
 think:["Show that 100(1.44)^(t) and 100(1.2)^(2t) are equivalent. What does each say about growth?"],
 qs:[["In y = 700(0.85)ᵗ, by what percent does y decrease each period?",["15%","85%","0.85%","70%"],0,"1 − 0.85."],
  ["y = 50(3)^(t/2) triples every…",["2 time units","3 time units","1 time unit","6 time units"],0,"The exponent rises by 1 every 2 units."],
  ["In A = 2,000(1.02)^(4t), what is the interest rate per quarter?",["2%","8%","4%","0.5%"],0,"The factor per compounding period is 1.02."]]});

nxDeep("advm/l5",{
 sec:[["Solved problems",[
  nxEg("Cross-multiplying","3/(x − 1) = 6/(x + 2) → 3(x + 2) = 6(x − 1) → 3x + 6 = 6x − 6 → <b>x = 4</b>. Check: 3/3 = 1 and 6/6 = 1 ✓"),
  nxEg("Clearing denominators","1/x + 1/(2x) = 1/4. Multiply every term by 4x: 4 + 2 = x → <b>x = 6</b>. Check: 1/6 + 1/12 = 3/12 = 1/4 ✓"),
  nxEg("An extraneous solution","x/(x − 2) = 2/(x − 2) + 3. Multiply by (x − 2): x = 2 + 3(x − 2) → x = 3x − 4 → x = 2.<br>But x = 2 makes the denominators zero — it's <b>extraneous</b>, so the equation has <b>no solution</b>.")]],
 ["The safe procedure",[
  nxOl(["List the forbidden values (denominators = 0).","Multiply every term by the least common denominator.","Solve the resulting equation.","Reject any solution that is forbidden; check the rest in the original."]),
  nxKey("Multiplying by an expression that can be zero can create false solutions. That's why step 4 is never optional.")]]],
 sum:["Forbidden values make a denominator zero.","Clear fractions by multiplying every term by the LCD.","Cross-multiplying works when each side is a single fraction.","Reject solutions equal to forbidden values (extraneous).","Check every remaining solution in the original equation."],
 think:["Why can multiplying both sides of an equation by (x − 2) introduce a false solution?"],
 qs:[["Solve 2/x = 8/(x + 6).",["x = 2","x = −2","x = 6","x = 3"],0,"2x + 12 = 8x."],
  ["Solve 5/(x + 1) = 1.",["x = 4","x = 5","x = −1","x = 6"],0,"x + 1 = 5."],
  ["Solve x²/(x − 3) = 9/(x − 3).",["x = −3 only","x = 3 only","x = ±3","No solution"],0,"x = 3 is forbidden."]]});

nxDeep("advm/l6",{
 sec:[["Solved problems",[
  nxEg("Zeros and multiplicity","f(x) = (x − 1)²(x + 2): zeros at x = 1 (multiplicity 2 — the graph touches and bounces) and x = −2 (multiplicity 1 — the graph crosses)."),
  nxEg("End behaviour","f(x) = (x − 1)²(x + 2) has degree 3 with a positive leading coefficient: it falls to the left and rises to the right.<br>f(x) = −x⁴ + 3x has degree 4 with a negative leading coefficient: both ends point down."),
  nxEg("From graph to equation","A cubic crosses the x-axis at −3, 0 and 2 and rises to the right. A possible equation: <b>y = x(x + 3)(x − 2)</b> (any positive multiple also works).")]],
 ["End behaviour at a glance",[
  nxTab(["Degree","Leading coefficient","Left end","Right end"],[["Even","Positive","Up","Up"],["Even","Negative","Down","Down"],["Odd","Positive","Down","Up"],["Odd","Negative","Up","Down"]],"End behaviour"),
  nxKey("Odd multiplicity: the graph crosses the axis. Even multiplicity: it touches and turns back.")]]],
 sum:["Each factor (x − r) gives a zero at x = r.","Odd multiplicity crosses; even multiplicity bounces.","The leading term decides end behaviour.","Even degree: both ends the same way; odd degree: opposite ways.","Build an equation from zeros and end behaviour."],
 think:["Sketch y = x²(x − 3). Where does it bounce and where does it cross?"],
 qs:[["What are the zeros of x(x − 4)²?",["0 and 4 (bounces at 4)","0 and −4","4 only","0 only"],0,"Multiplicity 2 at x = 4."],
  ["What is the end behaviour of y = 2x³?",["Down on the left, up on the right","Up on both ends","Down on both ends","Up on the left, down on the right"],0,"Odd degree, positive leading coefficient."],
  ["What is the end behaviour of y = −x²?",["Down on both ends","Up on both ends","Down left, up right","Up left, down right"],0,"Even degree, negative leading coefficient."]]});
