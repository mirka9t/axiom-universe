/* =====================================================================
   AXIOM NEXUS — Mathematics, deeper lessons (part 18)
   Lines, functions, sequences & models
   ===================================================================== */
nxDeep("lines/l7",{
 sec:[["What y = 3 and x = −2 really say",[
  "An equation of a line is a rule every point on it obeys. y = 3 says “the y-coordinate is 3” and puts no condition on x — so it is every point (anything, 3): a <b>horizontal</b> line with slope 0. x = −2 says “x is −2, y can be anything”: a <b>vertical</b> line. Its run is 0, and you can't divide by 0, so its slope is <b>undefined</b>. A vertical line is also not a function, because one input (−2) has infinitely many outputs.",
  nxTab(["Form of the equation","Fastest way to graph it"],[["y = mx + b","Plot (0, b), then step: right 1, up m"],["Ax + By = C","Find both intercepts (set x = 0, then y = 0)"],["Any form","Make a small table of x-values"]],"Three ways to graph any line"),
  nxMyth("“y = 3 is vertical because it's about the y-axis.” It is horizontal: it crosses the y-axis at 3 and runs parallel to the x-axis.")]],
 ["Solved problems",[
  nxEg("Intercepts","Graph 2x + 3y = 12. x = 0 → y = 4; y = 0 → x = 6. Join <b>(0, 4) and (6, 0)</b>. The slope is −4/6 = −2/3."),
  nxEg("Through a point","The horizontal line through (4, −1) is <b>y = −1</b>; the vertical line through it is <b>x = 4</b>."),
  nxEg("Where lines meet","x = 3 meets y = 2x − 1 where x = 3: y = 5, so at <b>(3, 5)</b>.")]]],
 sum:["y = k is horizontal with slope 0.","x = k is vertical with undefined slope.","A vertical line is not a function.","Intercepts are the quickest way to graph Ax + By = C.","Lines are sets of points that obey one rule."],
 think:["Write the equations of the four sides of the square with corners (1, 1), (5, 1), (5, 5) and (1, 5)."],
 qs:[["Which line passes through (2, 5) and (2, −3)?",["x = 2","y = 2","y = 5","x = 5"],0,"Both points have x = 2."],
  ["What is the slope of y = −4?",["0","−4","Undefined","4"],0,"A horizontal line."],
  ["What is the x-intercept of 3x − 4y = 24?",["(8, 0)","(0, −6)","(6, 0)","(0, 8)"],0,"Set y = 0: 3x = 24."]]});

nxDeep("func/l3",{
 sec:[["Why the inside moves the “wrong” way",[
  nxTab(["Change","Effect on the graph of f"],[["f(x) + k","up k (down if k < 0)"],["f(x − h)","right h (left if h < 0)"],["−f(x)","reflect in the x-axis"],["f(−x)","reflect in the y-axis"],["a · f(x)","vertical stretch by a"]],"Transformations"),
  "Changes outside f act on the outputs, so they do what they say. Changes inside act on the inputs, so they look backwards. Take g(x) = f(x − 3): g(5) = f(2). Whatever f did at x = 2, g does at x = 5 — the whole graph has moved 3 to the <b>right</b>.",
  nxMyth("“f(x + 2) moves the graph right 2.” It moves it left 2: g(0) = f(2), so the point that was at x = 2 is now at x = 0.")]],
 ["Solved problems",[
  nxEg("Reading a vertex","y = (x + 4)² − 7 is y = x² moved left 4 and down 7: vertex <b>(−4, −7)</b>."),
  nxEg("Following one point","If f(2) = 5, then y = f(x − 3) + 1 contains (2 + 3, 5 + 1) = <b>(5, 6)</b>."),
  nxEg("From a table","If g(x) = f(x + 1) and f(4) = 10, then g(3) = f(4) = <b>10</b>: every value appears one step earlier.")]]],
 sum:["Outside changes act on y and go the way they say.","Inside changes act on x and go the opposite way.","−f(x) flips over the x-axis; f(−x) over the y-axis.","Track one known point through each change.","Vertex form: y = a(x − h)² + k has vertex (h, k)."],
 think:["Describe how to turn the graph of y = √x into y = −√(x + 2) + 1, step by step."],
 qs:[["The graph of y = f(x − 5) is the graph of f shifted…",["5 right","5 left","5 up","5 down"],0,"Inside changes go the opposite way."],
  ["What is the vertex of y = −(x − 1)² + 3?",["(1, 3)","(−1, 3)","(1, −3)","(−1, −3)"],0,"Vertex form (h, k)."],
  ["(4, 7) is on y = f(x). Which point is on y = f(x) − 2?",["(4, 5)","(2, 7)","(4, 9)","(6, 7)"],0,"Outputs drop by 2."]]});

nxDeep("func/l5",{
 sec:[["Every number in a model means something",[
  "In a real-world function, each constant has a meaning, and the SAT loves to ask for it. In a linear model y = b + mx, <b>b</b> is the value when x = 0 (the start, a fixed fee, an initial amount) and <b>m</b> is the change per one unit of x (a rate, with units). f(5) means “the output when the input is 5”, and solving f(x) = 0 asks when the quantity runs out.",
  nxKey("Always say the units: “12 dollars per ticket”, “8 mm per hour”. If you can't name the units of a number, you haven't understood what it means yet."),
  nxMyth("“f(3) means f times 3.” It means “f evaluated at 3” — the output for input 3.")]],
 ["Solved problems",[
  nxEg("A phone plan","C(m) = 15 + 0.05m: $15 is the monthly fee and $0.05 the cost per minute. C(200) = 15 + 10 = <b>$25</b>."),
  nxEg("From a table","x: 0, 2, 4 → y: 7, 13, 19. y rises 6 every 2, so 3 per 1, and starts at 7: <b>y = 3x + 7</b>."),
  nxEg("Interpreting","D(t) = 240 − 60t is the distance left on a trip after t hours. D(3) = 60 means <b>after 3 hours, 60 km remain</b>; D(t) = 0 at t = 4 means the trip takes 4 hours.")]]],
 sum:["The constant term is the value at input 0.","The coefficient of x is the rate per unit.","f(a) is the output at input a.","Setting f(x) = 0 asks when the quantity reaches zero.","Name the units of every number."],
 think:["A taxi charges T(k) = 8 + 2.5k. Explain in one sentence what T(10) − T(9) means."],
 qs:[["In C(n) = 40 + 12n for buying n items, what does 12 represent?",["The cost per item","The starting cost","The total cost","The number of items"],0,"It's multiplied by n."],
  ["Which equation fits the points (1, 5), (3, 11), (5, 17)?",["y = 3x + 2","y = 2x + 3","y = 6x − 1","y = 3x + 5"],0,"Rate 3, and 3 + 2 = 5."],
  ["A candle's height is h(t) = 200 − 15t mm after t hours. When does it burn out?",["After 13⅓ hours","After 15 hours","After 200 hours","After 185 hours"],0,"200 ÷ 15."]]});

nxDeep("func/l7",{
 sec:[["The two patterns, and their formulas",[
  nxF("arithmetic: aₙ = a₁ + (n − 1)d<br>geometric: aₙ = a₁ · r<sup>n−1</sup>"),
  "An arithmetic sequence adds the same difference d every step — it is a linear function sampled at whole numbers. A geometric sequence multiplies by the same ratio r — an exponential function. Test with three terms: equal differences → arithmetic; equal ratios → geometric.",
  "The (n − 1) is there because the first term has had zero steps added: the 20th term has had 19 steps.",
  nxMyth("“The nth term is a₁ + n·d.” That counts one step too many: the 1st term would already be a₁ + d.")]],
 ["Solved problems",[
  nxEg("Arithmetic","7, 11, 15, …: the 20th term is 7 + 19 × 4 = <b>83</b>."),
  nxEg("Geometric","3, 6, 12, …: the 8th term is 3 × 2⁷ = <b>384</b>."),
  nxEg("Two terms given","a₃ = 10 and a₇ = 26 in an arithmetic sequence: 4 steps add 16, so d = 4 and a₁ = 10 − 2 × 4 = <b>2</b>.")]]],
 sum:["Arithmetic: add d; aₙ = a₁ + (n − 1)d.","Geometric: multiply by r; aₙ = a₁rⁿ⁻¹.","Equal differences → arithmetic; equal ratios → geometric.","Between two known terms, count the steps.","Arithmetic is linear; geometric is exponential."],
 think:["A sequence starts 2, 6, … Give the next two terms if it is arithmetic, and if it is geometric. When do they first differ by more than 100?"],
 qs:[["What is the 50th term of 2, 5, 8, …?",["149","152","150","147"],0,"2 + 49 × 3."],
  ["What is the 6th term of 5, 15, 45, …?",["1,215","405","3,645","135"],0,"5 × 3⁵."],
  ["In a geometric sequence a₂ = 12 and a₅ = 96. What is the ratio?",["2","3","4","8"],0,"r³ = 96 ÷ 12 = 8."]]});

nxDeep("func/l9",{
 sec:[["Undoing a function",[
  "An inverse function runs the machine backwards: if f turns a into b, then f⁻¹ turns b back into a. So f(2) = 9 means f⁻¹(9) = 2 — you can answer many inverse questions without finding a formula at all.",
  "To find a formula: write y = f(x), swap x and y, and solve for y. Swapping the coordinates is also why the graph of f⁻¹ is the mirror image of f in the line <b>y = x</b>, and why the domain and range trade places.",
  nxKey("Only one-to-one functions have inverse functions. If a horizontal line hits the graph twice (like y = x²), going backwards would give two answers."),
  nxMyth("“f⁻¹(x) means 1/f(x).” The −1 here means “inverse”, not a reciprocal power.")]],
 ["Solved problems",[
  nxEg("Swap and solve","f(x) = 3x − 5: x = 3y − 5 → y = (x + 5)/3, so <b>f⁻¹(x) = (x + 5)/3</b>. Check: f(f⁻¹(4)) = 3 × 3 − 5 = 4 ✓"),
  nxEg("A fraction","f(x) = (x + 1)/2: x = (y + 1)/2 → 2x = y + 1 → <b>f⁻¹(x) = 2x − 1</b>."),
  nxEg("Without a formula","If f(2) = 9, then <b>f⁻¹(9) = 2</b>.")]]],
 sum:["f⁻¹ undoes f: f(a) = b ⇔ f⁻¹(b) = a.","Swap x and y, then solve for y.","The graphs are mirror images in y = x.","Domain and range swap.","f⁻¹(x) is not 1/f(x)."],
 think:["Is there a function that is its own inverse? Try f(x) = 6 − x and f(x) = 1/x."],
 qs:[["What is the inverse of f(x) = 2x + 6?",["(x − 6)/2","(x + 6)/2","2x − 6","1/(2x + 6)"],0,"Swap and solve."],
  ["If g(5) = 1, what is g⁻¹(1)?",["5","1/5","1","−5"],0,"The inverse sends 1 back to 5."],
  ["The graph of an inverse function is the reflection of the original in…",["the line y = x","the x-axis","the y-axis","the origin"],0,"x and y swap."]]});

nxDeep("model/l2",{
 sec:[["Two points are enough for a line",[
  "Two data points fix a linear model. The <b>rate</b> is the change in output divided by the change in input, with units (km per hour, members per year). The <b>start value</b> comes from putting one point back into y = mx + b. If the input is a year, it's often cleaner to count time from the first year: M = 420 + 30(t − 2018).",
  nxKey("Use the model to predict only near your data. A plant growing 3 cm a day for a week won't be 10 metres tall after ten years."),
  nxMyth("“The slope is the first y-value divided by the first x-value.” The slope is the change in y over the change in x between two points.")]],
 ["Solved problems",[
  nxEg("Distance and time","After 2 h a car is 130 km from home; after 5 h, 310 km. Rate = 180 ÷ 3 = 60 km/h. Start = 130 − 60 × 2 = 10. Model: <b>d = 60t + 10</b> — it started 10 km from home."),
  nxEg("Membership","A club had 420 members in 2018 and 540 in 2022: 120 ÷ 4 = 30 per year. In 2025: 420 + 30 × 7 = <b>630</b>."),
  nxEg("From a table","Cost: 3 items → $27, 7 items → $47. Rate $5 per item; start 27 − 15 = 12. <b>C = 5n + 12</b>.")]]],
 sum:["Rate = change in y ÷ change in x, with units.","Start value: substitute one point into y = mx + b.","Shift time to start from the first year if helpful.","Check the model with the second point.","Don't extrapolate far beyond the data."],
 think:["A tree was 1.2 m tall at age 2 and 3.0 m at age 8. Use the model to estimate its height at 50. Why is that answer unreliable?"],
 qs:[["Which linear model passes through (0, 25) and (4, 45)?",["y = 5x + 25","y = 4x + 25","y = 20x + 25","y = 5x + 45"],0,"20 ÷ 4 = 5."],
  ["A plant is 12 cm on day 3 and 21 cm on day 6. How fast does it grow?",["3 cm per day","9 cm per day","4 cm per day","7 cm per day"],0,"9 cm in 3 days."],
  ["In C = 80 + 1.5m, what is the cost when m = 40?",["140","120","81.5","60"],0,"80 + 60."]]});

nxDeep("model/l3",{
 sec:[["Equal ratios, not equal steps",[
  nxF("y = a · b<sup>t</sup>  (a = starting value, b = growth factor per step)"),
  "Exponential data change by the same <b>factor</b> each step. Check consecutive ratios: 200, 240, 288 → 240/200 = 1.2 and 288/240 = 1.2, so b = 1.2, which means 20% growth per step. A factor below 1 is decay: b = 0.85 means a 15% drop per step.",
  "When the data points are several steps apart, the factor for one step is a root: if the value multiplies by 1.44 over 2 steps, one step multiplies by √1.44 = 1.2.",
  nxMyth("“y = 300(0.85)ᵗ decreases by 85% each step.” It keeps 85% each step, so it decreases by 15%.")]],
 ["Solved problems",[
  nxEg("Two points apart","500 at t = 0 and 720 at t = 2: b² = 720 ÷ 500 = 1.44, b = 1.2, so <b>P = 500(1.2)ᵗ</b> — 20% growth per period."),
  nxEg("Half-life","80 mg of a drug with a 6-hour half-life: A = 80(½)<sup>t/6</sup>. After 18 h (three half-lives): 80 → 40 → 20 → <b>10 mg</b>."),
  nxEg("Doubling time","A colony doubles every 3 days: P = P₀ · 2<sup>t/3</sup>. After 12 days it is 2⁴ = <b>16 times</b> as big.")]]],
 sum:["y = a·bᵗ: a is the start, b the factor per step.","Growth rate = b − 1; decay rate = 1 − b.","Check equal ratios to spot exponential data.","Over n steps the factor is bⁿ; one step is the nth root.","Half-life: (½)^(t/h); doubling: 2^(t/d)."],
 think:["Which grows bigger after 30 days: $1,000 that grows by $100 a day, or $1 that doubles every day?"],
 qs:[["y = 300(0.85)ᵗ represents…",["a 15% decrease per unit of t","an 85% decrease per unit of t","a 15% increase per unit of t","a decrease of 0.85 per unit of t"],0,"It keeps 85% each step."],
  ["100 bacteria double every 4 hours. How many after 12 hours?",["800","400","1,200","300"],0,"Three doublings."],
  ["A value grows from 1,000 to 1,210 in 2 years at a constant percent rate. What rate?",["10% a year","21% a year","10.5% a year","11% a year"],0,"1.21 = 1.1²."]]});

nxDeep("quad/l6",{
 sec:[["Read the solutions straight from the coefficients",[
  nxF("ax² + bx + c = 0:  sum of solutions = −b/a,  product = c/a"),
  "Why: if the solutions are r and s, the quadratic is a(x − r)(x − s) = a(x² − (r + s)x + rs). Matching coefficients gives b = −a(r + s) and c = a·rs. This works even when the solutions are messy irrational or complex numbers — you never need to find them.",
  nxMyth("“The sum of the solutions is b/a.” The sign flips: it is −b/a. For x² − 5x + 6 = 0 the solutions 2 and 3 add to +5 = −(−5)/1.")]],
 ["Solved problems",[
  nxEg("Reading them off","2x² − 7x + 3 = 0: sum = 7/2 and product = 3/2. (The solutions are 3 and ½ — check: 3.5 and 1.5 ✓)"),
  nxEg("Building a quadratic","Solutions −2 and 5: sum 3, product −10, so <b>x² − 3x − 10 = 0</b>."),
  nxEg("Without solving","If r and s solve x² − 6x + 4 = 0, then r² + s² = (r + s)² − 2rs = 36 − 8 = <b>28</b>.")]]],
 sum:["Sum = −b/a; product = c/a.","They come from a(x − r)(x − s).","Use them to build a quadratic from its solutions.","Combine them to find expressions like r² + s².","They work even for irrational solutions."],
 think:["If one solution of x² + kx + 12 = 0 is 3, find the other solution and k — without the quadratic formula."],
 qs:[["What is the sum of the solutions of 3x² + 12x − 5 = 0?",["−4","4","−5/3","12"],0,"−12 ÷ 3."],
  ["What is the product of the solutions of x² − 9x + 14 = 0?",["14","9","−14","−9"],0,"c/a (the solutions are 2 and 7)."],
  ["Which quadratic has solutions 4 and −1?",["x² − 3x − 4 = 0","x² + 3x − 4 = 0","x² − 5x + 4 = 0","x² + 3x + 4 = 0"],0,"Sum 3, product −4."]]});
