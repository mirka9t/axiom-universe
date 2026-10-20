/* =====================================================================
   AXIOM NEXUS — Mathematics, further chapters (part 2)
   Polynomials · Data & statistics · Nonlinear functions
   ===================================================================== */
nxDeep("polyx/p1",{
 sec:[["Special products worth memorising",[
  nxF("(a + b)² = a² + 2ab + b²<br>(a − b)² = a² − 2ab + b²<br>(a + b)(a − b) = a² − b²"),
  nxEg("Using the patterns","(x + 5)² = x² + 10x + 25.<br>(2x − 3)² = 4x² − 12x + 9 (middle term: 2 × 2x × −3 = −12x).<br>(x + 7)(x − 7) = x² − 49.<br>Mental maths: 49 × 51 = (50 − 1)(50 + 1) = 2,500 − 1 = <b>2,499</b>."),
  nxMyth("“(x + 5)² = x² + 25.” Squaring a sum is not the same as summing the squares; the middle term 2ab is always there. Check with x = 1: (1 + 5)² = 36, but 1 + 25 = 26.")]],
 ["Factoring strategies",[
  nxTab(["Type","Example","Factored"],[["Greatest common factor","6x² + 9x","3x(2x + 3)"],["Simple trinomial (find two numbers: product c, sum b)","x² + 7x + 12","(x + 3)(x + 4)"],["Leading coefficient ≠ 1 (ac method)","2x² + 7x + 3","(2x + 1)(x + 3)"],["Difference of squares","9x² − 16","(3x − 4)(3x + 4)"],["Perfect square trinomial","x² − 10x + 25","(x − 5)²"]],"Factoring toolbox"),
  nxEg("The ac method","Factor 2x² + 7x + 3. Multiply a × c = 6. Find two numbers with product 6 and sum 7: 6 and 1.<br>Split the middle term: 2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = <b>(2x + 1)(x + 3)</b>.<br>Check by expanding: 2x² + 6x + x + 3 ✓")]],
 ["Matching coefficients",[
  "If two polynomials are equal for every x, their corresponding coefficients must be equal. The SAT uses this often.",
  nxEg("Finding unknown constants","If (ax + 3)(2x − 5) = 6x² + bx − 15 for all x, find a and b.<br>Expand: 2ax² − 5ax + 6x − 15 = 2ax² + (6 − 5a)x − 15.<br>Match x²: 2a = 6 → a = 3. Match x: b = 6 − 5(3) = <b>−9</b>.")]]],
 sum:["Polynomial degree is the highest exponent with a nonzero coefficient; like terms share variable parts.",
  "Distribute every term: an area model keeps track of all products.",
  "Special products: (a ± b)² = a² ± 2ab + b²; (a + b)(a − b) = a² − b².",
  "Factor with GCF, sum–product, the ac method, difference of squares and perfect squares.",
  "Equal polynomials have equal corresponding coefficients."],
 think:["Use a special product to compute 99² in your head.","Why does the ac method work? Try explaining it with an area model."],
 qs:[["Expand (x − 4)².",["x² − 8x + 16","x² + 16","x² − 16","x² − 4x + 16"],0,"a² − 2ab + b² with a = x, b = 4."],
  ["Factor x² − 9x + 20.",["(x − 4)(x − 5)","(x + 4)(x + 5)","(x − 2)(x − 10)","(x − 4)(x + 5)"],0,"Product 20, sum −9: −4 and −5."],
  ["If (2x + k)(x − 3) = 2x² − x − 15, what is k?",["5","−5","3","15"],0,"Constant term: −3k = −15 → k = 5 (check: k − 6 = −1 ✓)."]]});

nxDeep("polyx/p2",{
 sec:[["The quadratic formula",[
  nxF("For ax² + bx + c = 0:  x = (−b ± √(b² − 4ac)) ÷ 2a"),
  nxEg("When factoring isn't obvious","Solve 2x² − 3x − 5 = 0. Here a = 2, b = −3, c = −5.<br>Discriminant: b² − 4ac = 9 − 4(2)(−5) = 9 + 40 = 49.<br>x = (3 ± 7) ÷ 4 → x = 10 ÷ 4 = <b>2.5</b> or x = −4 ÷ 4 = <b>−1</b>.<br>Check x = −1: 2 + 3 − 5 = 0 ✓"),
  nxKey("The formula always works for quadratics. Factoring is faster when the numbers are friendly; the formula is the safety net.")]],
 ["Factor and remainder theorems",[
  "For any polynomial p(x): if <b>p(r) = 0</b>, then <b>(x − r)</b> is a factor. More generally, the <b>remainder</b> when p(x) is divided by (x − r) equals <b>p(r)</b>.",
  nxEg("Testing factors","p(x) = x³ − 2x² − 5x + 6.<br>p(1) = 1 − 2 − 5 + 6 = 0 → <b>(x − 1) is a factor</b>.<br>p(2) = 8 − 8 − 10 + 6 = −4 → dividing by (x − 2) leaves remainder <b>−4</b>, so (x − 2) is not a factor.<br>Further: p(3) = 27 − 18 − 15 + 6 = 0 and p(−2) = −8 − 8 + 10 + 6 = 0, so p(x) = (x − 1)(x − 3)(x + 2).")]],
 ["Sum and product of the roots",[
  "For ax² + bx + c = 0, the two roots (real or not) satisfy:",
  nxF("sum of roots = −b ÷ a        product of roots = c ÷ a"),
  "Check with x² − 7x + 12 = 0, whose roots are 3 and 4: sum 7 = −(−7)/1 ✓, product 12 = 12/1 ✓. The SAT sometimes asks for the sum or product without asking you to solve."]]],
 sum:["Zero-product property: if AB = 0, then A = 0 or B = 0.",
  "Roots of a function are its x-intercepts; set the equation equal to zero first.",
  "Quadratic formula: x = (−b ± √(b² − 4ac)) ÷ 2a; the discriminant counts real roots.",
  "p(r) = 0 means (x − r) is a factor; p(r) is the remainder on division by (x − r).",
  "Sum of roots = −b/a; product = c/a."],
 think:["How can you tell from the discriminant that a parabola never touches the x-axis?","Find a cubic with roots 1, 2 and 3."],
 qs:[["How many real solutions does x² + 4x + 5 = 0 have?",["None","One","Two","Infinitely many"],0,"Discriminant 16 − 20 = −4 < 0."],
  ["What is the product of the roots of 3x² − 6x − 9 = 0?",["−3","2","3","−2"],0,"c ÷ a = −9 ÷ 3 = −3."],
  ["What is the remainder when x² + 3x − 1 is divided by (x − 2)?",["9","5","−1","3"],0,"p(2) = 4 + 6 − 1 = 9."]]});

nxDeep("polyx/p3",{
 sec:[["The vertex from standard form",[
  nxEg("Using x = −b ÷ 2a","y = 2x² − 8x + 3.<br>x-coordinate of the vertex: −(−8) ÷ (2 × 2) = 8 ÷ 4 = 2.<br>y-coordinate: 2(2)² − 8(2) + 3 = 8 − 16 + 3 = −5.<br>Vertex <b>(2, −5)</b>; a = 2 > 0, so it's a minimum."),
  nxEg("Completing the square","Write x² + 6x − 7 in vertex form.<br>Half of 6 is 3; 3² = 9. Add and subtract 9: x² + 6x + 9 − 9 − 7 = (x + 3)² − 16.<br>Vertex <b>(−3, −16)</b>. Roots: (x + 3)² = 16 → x + 3 = ±4 → x = 1 or x = −7 — symmetric about x = −3 ✓")]],
 ["A projectile model",[
  "A ball is thrown upward from 1 m above the ground at 20 m/s. A simplified model (taking g ≈ 10 m/s²) gives its height h metres after t seconds as h = −5t² + 20t + 1.",
  nxEg("Reading the model","<b>Maximum height</b>: t = −20 ÷ (2 × −5) = 2 s; h(2) = −20 + 40 + 1 = <b>21 m</b>.<br><b>Starting height</b>: h(0) = 1 m — the constant term.<br><b>Landing time</b>: solve −5t² + 20t + 1 = 0 → t = (20 + √420) ÷ 10 ≈ <b>4.05 s</b> (the negative root is outside the domain).<br>The model ignores air resistance, so real balls fall a little short."),
  nxTab(["Form","Shows","Example"],[["Standard: ax² + bx + c","y-intercept c; direction from a","2x² − 8x + 3"],["Factored: a(x − r₁)(x − r₂)","The roots r₁ and r₂","2(x − 1)(x − 3)"],["Vertex: a(x − h)² + k","The vertex (h, k)","2(x − 2)² − 5"]],"Which form reveals what")]]],
 sum:["Standard form shows the y-intercept; factored form shows roots; vertex form shows the turning point.",
  "Vertex x-coordinate = −b ÷ 2a; substitute to find y.",
  "Complete the square by adding and subtracting (b/2)².",
  "a > 0 opens upward (minimum); a < 0 opens downward (maximum).",
  "In projectile models, the vertex is the maximum height and the positive root is the landing time."],
 think:["Why must the vertex lie exactly halfway between two roots?","In the projectile model, what would change if the ball were thrown from 10 m?"],
 qs:[["What is the vertex of y = x² − 10x + 21?",["(5, −4)","(−5, −4)","(5, 4)","(10, 21)"],0,"x = 5; y = 25 − 50 + 21 = −4."],
  ["h = −16t² + 64t + 5. What is the maximum height?",["69","64","5","133"],0,"t = 2: −64 + 128 + 5 = 69."],
  ["Which form of a quadratic shows its roots directly?",["Factored form","Standard form","Vertex form","None"],0,"a(x − r₁)(x − r₂)."]]});

nxDeep("datax/d1",{
 sec:[["Quartiles, IQR and outliers",[
  "The <b>quartiles</b> split ordered data into four parts. Q₁ is the median of the lower half and Q₃ the median of the upper half. A common rule flags a value as an <b>outlier</b> if it is more than <b>1.5 × IQR</b> below Q₁ or above Q₃.",
  nxEg("Finding an outlier","Data: 3, 5, 7, 8, 9, 11, 13, 15, 40.<br>Median (5th value) = 9. Lower half 3, 5, 7, 8 → Q₁ = 6. Upper half 11, 13, 15, 40 → Q₃ = 14.<br>IQR = 14 − 6 = 8; 1.5 × IQR = 12.<br>Fences: 6 − 12 = −6 and 14 + 12 = 26. Since 40 > 26, <b>40 is an outlier</b>.")]],
 ["Standard deviation without the formula",[
  "Standard deviation (SD) measures how far values typically lie from the mean. The SAT rarely asks you to calculate it, but often asks you to <b>compare</b> spreads.",
  nxEg("Comparing spreads","Set A: 48, 50, 52. Set B: 30, 50, 70. Both have mean 50.<br>Set B's values are much farther from the mean, so <b>Set B has the larger standard deviation</b>."),
  nxTab(["Change to every value","Mean and median","Range, IQR, SD"],[["Add 5","Increase by 5","Unchanged"],["Multiply by 2","Doubled","Doubled"],["Remove a high outlier","Mean falls noticeably; median changes little","Range shrinks; SD shrinks"]],"How summaries respond to changes")]],
 ["Mean versus median",[
  nxEg("One extreme score","Test scores 70, 75, 80, 85, 90: mean = 80, median = 80.<br>Add a score of 30: mean = 430 ÷ 6 ≈ <b>71.7</b>; median = (75 + 80) ÷ 2 = <b>77.5</b>.<br>One low score moved the mean by about 8 points and the median by only 2.5."),
  nxKey("For skewed data or data with outliers (incomes, house prices), the median usually describes a typical value better than the mean.")]]],
 sum:["Mean uses every value; median is the middle; range and IQR describe spread.",
  "Q₁ and Q₃ are medians of the lower and upper halves; IQR = Q₃ − Q₁.",
  "Outlier rule: below Q₁ − 1.5·IQR or above Q₃ + 1.5·IQR.",
  "Adding a constant shifts centre but not spread; multiplying scales both.",
  "Outliers move the mean and range far more than the median and IQR."],
 think:["Why do news reports often use median household income instead of mean income?","Construct a data set with mean 10 and median 6."],
 qs:[["Data: 2, 4, 6, 8, 10, 12, 14, 16. What is the IQR? (Q₁ and Q₃ are medians of each half.)",["8","6","14","10"],0,"Q₁ = 5, Q₃ = 13, IQR = 8."],
  ["Every value in a data set increases by 10. What happens to the standard deviation?",["It stays the same","It increases by 10","It doubles","It decreases"],0,"Spread is unchanged by a shift."],
  ["A data set has a very large outlier. Which measure of centre is less affected?",["The median","The mean","The range","The maximum"],0,"The median depends only on the middle values."]]});

nxDeep("datax/d2",{
 sec:[["Describing a scatterplot completely",[
  "A complete description mentions four things: <b>direction</b> (positive, negative), <b>form</b> (linear, curved), <b>strength</b> (strong, moderate, weak — how tightly points cluster around the trend) and any <b>unusual features</b> (outliers, clusters).",
  nxEg("A model description","“The scatterplot of hours of practice against typing speed shows a strong, positive, roughly linear association, with one outlier: a student who practised 2 hours but typed 70 words per minute.”"),
  nxTab(["Correlation r","Description"],[["close to +1","Strong positive linear association"],["around +0.5","Moderate positive"],["close to 0","Little or no linear association (a curve may still exist)"],["around −0.5","Moderate negative"],["close to −1","Strong negative linear association"]],"Reading correlation values")]],
 ["Lurking variables",[
  "A strong association can be produced by a third, unmeasured variable — a <b>lurking</b> or <b>confounding</b> variable. Among children, shoe size and reading ability are positively associated — not because big feet help reading, but because <b>age</b> increases both.",
  nxEg("Interpreting a line of best fit","A line of best fit for study hours (x) and test score (y) is ŷ = 2.4x + 15.<br>Correct interpretation: “Each additional hour of study is <b>associated with</b> a predicted increase of 2.4 points.”<br>Incorrect: “Studying one more hour <b>causes</b> a 2.4-point increase.” The data are observational — motivated students may both study more and score higher.")]]],
 sum:["Scatterplots pair two quantitative variables for each observation.",
  "Describe direction, form, strength and unusual features.",
  "Correlation runs from −1 to 1 and measures linear association only.",
  "Lurking variables can create associations without causation.",
  "Interpret slopes as associations (“is associated with”), not causes, for observational data."],
 think:["Name a lurking variable for the association between ice-cream sales and sunburn.","Sketch a scatterplot with a strong relationship but correlation near 0."],
 qs:[["Among children, shoe size and reading score are positively associated. The most likely explanation is…",["a lurking variable — age","bigger feet improve reading","reading makes feet grow","coincidence only"],0,"Age increases both."],
  ["Which describes a correlation of −0.9?",["Strong negative linear association","Weak positive association","No association","Perfect positive association"],0,"Close to −1 is strong and negative."],
  ["ŷ = 3x + 40 models score from hours studied. The 3 means…",["predicted score rises 3 points per extra hour","the score is always 3","40 hours are needed","scores fall by 3"],0,"Slope = change in predicted y per unit x."]]});

nxDeep("datax/d3",{
 sec:[["Predictions and residuals in practice",[
  nxF("residual = observed y − predicted ŷ"),
  nxEg("Computing a residual","A model predicts ŷ = 3.2x + 10. For x = 5, ŷ = 3.2(5) + 10 = 26.<br>The observed value is 23, so the residual = 23 − 26 = <b>−3</b>: the point lies 3 units <b>below</b> the line.")]],
 ["Residual plots",[
  "A <b>residual plot</b> graphs residuals against x. If a linear model fits well, residuals scatter randomly above and below zero with no pattern. A <b>curved pattern</b> in the residuals means the relationship isn't really linear — try a different model. A <b>fan shape</b> (residuals spreading out as x grows) means predictions are less reliable for larger x.",
  nxKey("Small, patternless residuals are the sign of a good linear model.")]],
 ["The dangers of extrapolation",[
  nxEg("Growing forever?","Between ages 3 and 12, a child grows about 6 cm per year: height ≈ 6(age) + 75 cm.<br>Interpolation at age 8: 6(8) + 75 = 123 cm — reasonable.<br>Extrapolation to age 40: 6(40) + 75 = 315 cm — over 3 metres, obviously absurd. Growth stops in the late teens.<br>The model was only valid for the ages used to build it."),
  nxMyth("“A precise calculator answer is a reliable prediction.” Precision isn't accuracy. A prediction far outside the data's range can be precise to many decimal places and completely wrong.")]]],
 sum:["A line of fit's slope is the predicted change in y per unit x; the intercept may lack meaning.",
  "Residual = observed − predicted; positive above the line, negative below.",
  "Patternless residuals support a linear model; curves suggest a nonlinear relationship.",
  "Interpolation (inside the data's range) is safer than extrapolation (outside).",
  "Models describe a particular data set and context."],
 think:["Why might an intercept of a model for adult salaries vs. years of experience be misleading?","Find a real situation where extrapolation would be dangerous."],
 qs:[["Model ŷ = 2x + 5; at x = 4 the observed value is 16. What is the residual?",["3","−3","13","16"],0,"ŷ = 13; 16 − 13 = 3."],
  ["Residuals form a clear U-shaped pattern. What does that suggest?",["A nonlinear model may fit better","The linear model is perfect","There are no outliers","The data are random"],0,"Patterns in residuals indicate a poor linear fit."],
  ["Which prediction is an extrapolation for data collected for x from 0 to 10?",["Predicting at x = 25","Predicting at x = 5","Predicting at x = 9","Predicting at x = 0.5"],0,"25 is outside the observed range."]]});

nxDeep("nonfx/n1",{
 sec:[["Growth and decay formulas",[
  nxF("growth: y = a(1 + r)ᵗ        decay: y = a(1 − r)ᵗ"),
  nxEg("Population growth","A town of 50,000 grows by 3% per year. After 10 years: 50,000 × 1.03¹⁰ ≈ 50,000 × 1.3439 ≈ <b>67,196</b>.<br>Linear thinking (3% of 50,000 = 1,500 per year) would predict 65,000 — compounding adds about 2,200 extra."),
  nxEg("Depreciation","A car worth $20,000 loses 15% of its value each year. After 3 years: 20,000 × 0.85³ = 20,000 × 0.614125 = <b>$12,282.50</b>."),
  "A handy estimate is the <b>rule of 70</b>: something growing at r% per year doubles in about 70 ÷ r years. At 7% per year, doubling takes about 10 years (1.07¹⁰ ≈ 1.97 ✓)."]],
 ["Exponential eventually wins",[
  nxTab(["x","Linear: 100 + 50x","Exponential: 2ˣ"],[["0","100","1"],["5","350","32"],["9","550","512"],["10","600","1,024"],["15","850","32,768"]],"Linear vs. exponential"),
  "The linear function starts far ahead, but between x = 9 and x = 10 the exponential overtakes it — and then leaves it far behind. Any exponential growth eventually exceeds any linear growth.",
  nxKey("Linear adds the same amount each step; exponential multiplies by the same factor. Check differences (linear) or ratios (exponential) in a table.")]]],
 sum:["Linear patterns add a constant; exponential patterns multiply by a constant factor.",
  "y = a·bˣ: a is the starting value; b > 1 grows, 0 < b < 1 decays.",
  "An r% change multiplies by (1 ± r); repeated changes compound.",
  "Rule of 70: doubling time ≈ 70 ÷ (percent growth rate).",
  "Exponential growth eventually overtakes any linear growth."],
 think:["Why does compounding make savings grow faster over long periods?","A rumour spreads by doubling every hour. How many people know after 10 hours if 1 person starts it?"],
 qs:[["$1,000 grows by 10% per year. What is it worth after 2 years?",["$1,210","$1,200","$1,100","$1,020"],0,"1,000 × 1.1² = 1,210."],
  ["Which table shows exponential growth?",["1, 3, 9, 27","2, 4, 6, 8","10, 15, 20, 25","5, 5, 5, 5"],0,"Each value is multiplied by 3."],
  ["About how long does it take money to double at 5% per year (rule of 70)?",["14 years","5 years","35 years","70 years"],0,"70 ÷ 5 = 14."]]});

nxDeep("nonfx/n2",{
 sec:[["Transformations at a glance",[
  nxTab(["Rule","Effect on the graph of f"],[["f(x) + k","Up k units"],["f(x) − k","Down k units"],["f(x − h)","Right h units"],["f(x + h)","Left h units"],["−f(x)","Reflect across the x-axis"],["f(−x)","Reflect across the y-axis"],["a·f(x), a > 1","Vertical stretch by factor a"]],"Transformations"),
  nxEg("Building a graph","g(x) = (x − 3)² + 2 comes from f(x) = x² by moving <b>right 3</b> and <b>up 2</b>. Its vertex moves from (0, 0) to <b>(3, 2)</b>.<br>Trap: “x − 3” moves right, not left — the inside change works opposite to the sign.")]],
 ["Domain and range",[
  nxEg("Finding domains","f(x) = √(2x − 6): need 2x − 6 ≥ 0 → <b>x ≥ 3</b>. Range: y ≥ 0.<br>g(x) = 1 ÷ (x² − 4): denominator zero when x = ±2 → domain is all real numbers <b>except 2 and −2</b>.")]],
 ["Extraneous solutions",[
  "Squaring both sides of an equation can create solutions that don't satisfy the original. Always check.",
  nxEg("Checking candidates","Solve √(x + 6) = x.<br>Square: x + 6 = x² → x² − x − 6 = 0 → (x − 3)(x + 2) = 0 → x = 3 or x = −2.<br>Check x = 3: √9 = 3 ✓. Check x = −2: √4 = 2, but the right side is −2 ✗.<br>Only <b>x = 3</b> is a solution; −2 is extraneous."),
  nxMyth("“If my algebra was correct, every answer must work.” Squaring is not reversible — it turns −2 = 2 into a true statement 4 = 4. That's why checking in the original equation isn't optional.")]]],
 sum:["A function gives exactly one output for each input in its domain.",
  "Domain restrictions: no zero denominators; no negative values under even roots.",
  "f(x − h) shifts right, f(x) + k shifts up; negatives reflect.",
  "|x − h| = d means distance d from h: two solutions if d > 0.",
  "Squaring can introduce extraneous solutions — check every candidate."],
 think:["Describe the transformations that turn y = |x| into y = −|x + 1| + 4.","Why can't a square root of a real number be negative?"],
 qs:[["The graph of y = (x + 4)² is the graph of y = x² moved…",["4 units left","4 units right","4 units up","4 units down"],0,"x + 4 = x − (−4): a shift left."],
  ["What is the domain of f(x) = 1 ÷ (x − 5)?",["All real numbers except 5","x > 5","x ≥ 5","All real numbers"],0,"Exclude the input that makes the denominator zero."],
  ["Solve √(x + 2) = x. Which solutions are valid?",["x = 2 only","x = −1 only","x = 2 and x = −1","No solution"],0,"x² − x − 2 = 0 gives 2 or −1; √1 = 1 ≠ −1."]]});

nxDeep("nonfx/n3",{
 sec:[["A line and a circle",[
  nxEg("Substitution into a circle","Solve x² + y² = 25 and y = x + 1.<br>Substitute: x² + (x + 1)² = 25 → 2x² + 2x + 1 = 25 → 2x² + 2x − 24 = 0 → x² + x − 12 = 0 → (x + 4)(x − 3) = 0.<br>x = 3 → y = 4; x = −4 → y = −3.<br>Intersections: <b>(3, 4)</b> and <b>(−4, −3)</b>. Check: 9 + 16 = 25 ✓ and 16 + 9 = 25 ✓")]],
 ["Counting intersections with the discriminant",[
  nxEg("Tangent lines","For which k does y = 2x + k touch the parabola y = x² exactly once?<br>Set equal: x² = 2x + k → x² − 2x − k = 0.<br>Discriminant: (−2)² − 4(1)(−k) = 4 + 4k.<br>Exactly one intersection when 4 + 4k = 0 → <b>k = −1</b>. Two intersections when k > −1; none when k < −1."),
  nxKey("When substitution produces a quadratic, the discriminant tells you how many intersection points exist: positive → 2, zero → 1 (tangent), negative → 0.")]],
 ["Graphing as a check",[
  "On the digital SAT, the built-in Desmos graphing calculator can show intersections instantly: type both equations and click the grey points where the graphs cross. Use it to check algebra — or as the main method when the algebra is messy. Always make sure the window shows every intersection."]]],
 sum:["A nonlinear system's solutions are the points on both graphs.",
  "Substitute a linear equation into a curve's equation to get a single-variable equation.",
  "Line–parabola and line–circle systems can have 0, 1 or 2 solutions.",
  "The discriminant of the resulting quadratic counts intersections; zero means tangent.",
  "Graph both equations to check, but verify points in both original equations."],
 think:["Can a line meet a circle at exactly three points? Why or why not?","Sketch a parabola and three lines that meet it 0, 1 and 2 times."],
 qs:[["How many solutions does y = x² and y = −1 have?",["None","One","Two","Infinitely many"],0,"x² = −1 has no real solution."],
  ["The system y = x² + 1 and y = 2x has how many solutions?",["One","Two","None","Three"],0,"x² − 2x + 1 = 0 → (x − 1)² = 0: tangent at x = 1."],
  ["Solve y = x + 2 and y = x². Which is a solution?",["(2, 4)","(1, 1)","(−2, 4)","(0, 2)"],0,"x² = x + 2 → x = 2 or −1; (2, 4) works."]]});
