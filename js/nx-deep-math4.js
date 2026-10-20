/* =====================================================================
   AXIOM NEXUS — Mathematics, further chapters (part 4)
   Desmos superpowers · The 800 zone
   ===================================================================== */
nxDeep("desmos/l1",{
 sec:[["Desmos moves worth practising",[
  nxTab(["To do this…","Type this","What you get"],[["Graph a line or curve","y = 2x + 7","The graph"],["Plot a point","(2, 3)","A labelled point"],["Restrict the domain","y = x^2 {0 < x < 3}","Only that part of the graph"],["Absolute value","y = abs(x − 3)","The V-shaped graph"],["A vertical line","x = 4","A vertical line"],["Shade an inequality","y < 2x + 1","The region below the line"],["Mean, median, SD of a list","mean([3, 5, 9]), median(…), stdev(…)","The statistic"]],"Desmos syntax"),
  "Clicking a graph shows grey dots at important points — x-intercepts, y-intercepts, maxima, minima and intersections. Click a dot to see its exact coordinates (to several decimal places)."]],
 ["Worked examples",[
  nxEg("An absolute-value equation","Solve |x − 3| = 2x.<br>Type y = abs(x − 3) and y = 2x. They cross once, at <b>x = 1</b> (point (1, 2)).<br>Algebra check: x − 3 = −2x → x = 1 ✓ (the other case, x − 3 = 2x → x = −3, gives a negative right side, so it's rejected — Desmos shows no crossing there)."),
  nxEg("A messy system","Solve 1.5x − 2.25y = 3 and 0.8x + 1.2y = 6.4.<br>Type both exactly as written; click the intersection: <b>(5, 2)</b>.<br>Check: 7.5 − 4.5 = 3 ✓; 4 + 2.4 = 6.4 ✓."),
  nxKey("Desmos accepts equations in any form — you don't need to rearrange to y = … first.")]],
 ["Make your window work",[
  "If an intersection seems to be missing, it may be off-screen. Zoom out with the minus button, or set the window with the wrench (settings) icon. For very large or small values, change the axis ranges so the interesting part fills the screen."]]],
 sum:["Graph both sides of an equation and click intersections to solve it.",
  "Grey points show intercepts, maxima, minima and intersections.",
  "Restrict domains with {…}; use abs(), points, inequalities and list statistics.",
  "Desmos accepts equations in any form; check the window if something seems missing.",
  "Confirm graphical answers with a quick substitution."],
 think:["Which question type from your last practice test would have been faster with Desmos?","Try solving x² = 2ˣ in Desmos. How many solutions are there?"],
 qs:[["Which Desmos input shows only the part of y = x² between x = 0 and x = 3?",["y = x^2 {0 < x < 3}","y = x^2 (0, 3)","y = x^2 ~ 3","x^2 = 0 to 3"],0,"Curly braces restrict the domain."],
  ["To solve f(x) = g(x) graphically, you…",["graph y = f(x) and y = g(x) and find where they cross","graph only f(x)","find the y-intercept of f","find where f(x) = 0"],0,"The x-coordinates of crossings are the solutions."],
  ["|x − 3| = 2x has which solution?",["x = 1","x = −3","x = 3","x = 1 and x = −3"],0,"x = −3 makes the right side negative, so it's rejected."]]});

nxDeep("desmos/l2",{
 sec:[["Regression with tables",[
  nxEg("An exponential model from data","A table shows a quantity over time: (0, 50), (1, 60), (2, 72), (3, 86.4).<br>Enter the table in Desmos (columns x₁, y₁), then type y₁ ~ a·b^x₁.<br>Desmos reports a = 50 and b = 1.2, so <b>y = 50(1.2)ˣ</b> — 20% growth per step.<br>Hand check: 50 × 1.2 = 60, 60 × 1.2 = 72, 72 × 1.2 = 86.4 ✓"),
  "The ~ (tilde) symbol tells Desmos to find the best-fitting parameters. For linear data use y₁ ~ mx₁ + b; for quadratic, y₁ ~ ax₁² + bx₁ + c."]],
 ["Sliders for “for what value…” questions",[
  nxEg("Tangency with a slider","For what value of k is the line y = 4x + k tangent to y = x²?<br>Type both; add a slider for k. Drag until the line just touches the parabola: k = −4 (touching at (2, 4)).<br>Algebra: x² − 4x − k = 0 has one solution when 16 + 4k = 0 → k = −4 ✓"),
  nxEg("Testing equivalent expressions","Which is equivalent to (x + 2)² − 4x?<br>A) x² + 4  B) x² + 4x + 4  C) x² − 4  D) x² + 8x + 4.<br>Graph the original and each choice; only A lies exactly on top.<br>Algebra: x² + 4x + 4 − 4x = <b>x² + 4</b> ✓")]],
 ["A caution about decimals",[
  nxMyth("“Desmos's decimal answer is the exact answer.” Desmos shows decimals like 1.41421. If the choices are exact (√2, 2√3, 5π), convert the choices to decimals to compare — or solve algebraically. Don't copy a long decimal into a grid-in if a fraction is exact and fits.")]]],
 sum:["Sliders reveal values of a constant that make graphs touch, cross or miss.",
  "Regression with ~ fits linear (mx + b), quadratic and exponential (a·bˣ) models to tables.",
  "Graph an expression and the choices to find which are equivalent.",
  "Convert exact answer choices to decimals to compare with Desmos output.",
  "Confirm slider findings with algebra when time allows."],
 think:["Create a table of your own that grows by 10% per step, and check it with exponential regression.","Why do equivalent expressions have identical graphs?"],
 qs:[["Which Desmos input fits an exponential model to a table?",["y₁ ~ a·b^x₁","y = a·b^x","y₁ = mx₁ + b","x₁ ~ y₁"],0,"The tilde requests a best fit."],
  ["A table has (0, 200), (1, 100), (2, 50). Which model fits?",["y = 200(0.5)ˣ","y = 200 − 100x","y = 200(2)ˣ","y = 100x"],0,"Each step halves the value."],
  ["For what k is y = 6x + k tangent to y = x²?",["−9","9","6","−6"],0,"x² − 6x − k = 0: 36 + 4k = 0 → k = −9."]]});

nxDeep("desmos/l3",{
 sec:[["Hand or calculator? A quick guide",[
  nxTab(["Situation","Faster method"],[["One-step arithmetic (2x = 14)","By hand"],["Messy decimals or fractions in a system","Desmos"],["Find intersections of curves","Desmos"],["Read a value from a table or chart","By hand"],["Answer must be exact (3√2, 5π)","By hand (use Desmos to check)"],["Find the vertex or minimum of a quadratic","Either — Desmos is very fast"],["Geometry from a diagram","By hand with a sketch"],["Checking an algebraic answer","Desmos"]],"Choosing a method")]],
 ["Verification strategies",[
  "Even when you solve by hand, a quick independent check catches many errors:",
  nxUl(["<b>Substitute</b> your answer into the original equation.","<b>Estimate</b>: is the size and sign of your answer reasonable?","<b>Graph</b>: does Desmos show a crossing at your x-value?","<b>Test a choice</b>: for “which expression is equivalent”, plug in x = 2 (avoid 0 and 1, which hide differences)."]),
  nxEg("Why avoid x = 1 when testing","Is x² equivalent to x³? At x = 1: 1 = 1 (looks equivalent!). At x = 0: 0 = 0 (again!). At x = 2: 4 ≠ 8 — not equivalent.<br>Test values like 2 or 3 expose differences that 0 and 1 hide."),
  nxKey("The goal isn't to use Desmos as much as possible — it's to get the right answer quickly. Pick the tool that fits the question.")]]],
 sum:["Use mental or written methods for simple arithmetic and reading questions.",
  "Use Desmos for messy systems, curve intersections and checking.",
  "Exact-form answers need algebra; Desmos can confirm them with decimals.",
  "Verify by substitution, estimation, graphing or testing values.",
  "Test with values like 2 or 3, not 0 or 1, when comparing expressions."],
 think:["List three question types where you'll always use Desmos and three where you won't.","Why can testing x = 1 make two different expressions look equivalent?"],
 qs:[["Which question is usually fastest by hand?",["Solve 3x = 21","Find the intersection of y = x³ − 2x and y = 0.5x + 1","Solve a system with decimal coefficients","Fit a model to a table"],0,"One-step arithmetic is fastest mentally."],
  ["To test whether two expressions are equivalent, which value is best?",["x = 3","x = 0","x = 1","x = −1 only"],0,"0 and 1 can hide differences."],
  ["Desmos gives 4.2426. Which exact answer matches?",["3√2","2√3","4√2","√17"],0,"3√2 ≈ 4.2426."]]});

nxDeep("hard/l1",{
 sec:[["More parameter patterns",[
  nxEg("Two real solutions","For what values of k does x² + kx + 16 = 0 have two real solutions?<br>Need discriminant > 0: k² − 64 > 0 → k² > 64 → <b>k < −8 or k > 8</b>."),
  nxEg("A factor condition","If (x − 3) is a factor of x³ + kx − 6, find k.<br>p(3) = 0: 27 + 3k − 6 = 0 → 3k = −21 → <b>k = −7</b>."),
  nxEg("Infinitely many solutions in a system","ax + 6y = 10 and 2x + 3y = 5 have infinitely many solutions.<br>The second equation × 2 gives 4x + 6y = 10, so the first must be identical: <b>a = 4</b>.")]],
 ["A systematic approach",[
  nxOl(["Translate the condition into a rule (table in this lesson).","Write an equation or inequality for the constant.","Solve it.","Check the condition with your value — for example, confirm the constants differ for “no solution”."]),
  nxMyth("“For no solution, just make the slopes equal.” Equal slopes alone could give the same line (infinitely many solutions). For no solution, the slopes must be equal <b>and</b> the intercepts different.")]]],
 sum:["Linear equation: no solution → same x-coefficients, different constants; infinite → identical sides.",
  "System: no solution → a₁/a₂ = b₁/b₂ ≠ c₁/c₂; infinite → all ratios equal.",
  "Quadratic: one solution → discriminant 0; none → negative; two → positive.",
  "(x − a) is a factor of p ⟺ p(a) = 0.",
  "Always check that the constant satisfies the exact condition asked."],
 think:["Write your own parameter question for each row of the rule table.","Why does a tangent line correspond to a zero discriminant?"],
 qs:[["For what c does x² − 10x + c = 0 have exactly one solution?",["25","10","100","5"],0,"100 − 4c = 0 → c = 25."],
  ["For which k does x² + kx + 9 = 0 have no real solutions?",["−6 < k < 6","k > 6","k < −6","k = 6"],0,"k² − 36 < 0 → |k| < 6."],
  ["If (x + 2) is a factor of x³ + kx + 4, what is k?",["−2","2","4","−4"],0,"p(−2) = −8 − 2k + 4 = 0 → k = −2."]]});

nxDeep("hard/l2",{
 sec:[["More equivalent-expression patterns",[
  nxEg("Difference of squares","If 4x² − 9 = (ax + b)(ax − b) with a and b positive, then a² = 4 and b² = 9 → <b>a = 2, b = 3</b>."),
  nxEg("Perfect square","If (x + 5)² = x² + kx + 25 for all x, then k = 2 × 5 = <b>10</b>."),
  nxEg("Polynomial division","Write (x² + 5x + 7) ÷ (x + 2) as a quotient plus a remainder term.<br>(x + 2)(x + 3) = x² + 5x + 6, which is 1 less than the numerator.<br>So (x² + 5x + 7)/(x + 2) = <b>x + 3 + 1/(x + 2)</b>.")]],
 ["Choosing smart test values",[
  "Because an identity holds for all x, you can substitute convenient values to create equations quickly. Choose values that make factors zero:",
  nxEg("Using x-values that eliminate terms","If 3x² + 5x − 2 = (3x − 1)(x + c) for all x, find c.<br>Substitute x = 0: −2 = (−1)(c) → <b>c = 2</b>.<br>Check: (3x − 1)(x + 2) = 3x² + 6x − x − 2 = 3x² + 5x − 2 ✓"),
  nxKey("Expand and match coefficients when the algebra is short; substitute convenient values when expanding is long.")]]],
 sum:["Identities are true for all x, so corresponding coefficients match.",
  "Use special products: difference of squares, perfect squares.",
  "Divide polynomials by finding the quotient and checking the remainder.",
  "Substitute convenient values (often 0, or roots) to get quick equations.",
  "Always expand your final answer to verify."],
 think:["Create an identity question where the plug-in method is much faster than expanding.","Why can't you use the plug-in shortcut for an equation that's true for only one x?"],
 qs:[["If (x + k)² = x² + 14x + 49 for all x, what is k?",["7","14","49","−7"],0,"2k = 14 and k² = 49."],
  ["(2x − 1)(x + 4) = 2x² + bx − 4. What is b?",["7","8","−7","9"],0,"8x − x = 7x."],
  ["(x² + 3x + 5)/(x + 1) equals x + 2 + R/(x + 1). What is R?",["3","5","2","1"],0,"(x + 1)(x + 2) = x² + 3x + 2; 5 − 2 = 3."]]});

nxDeep("hard/l3",{
 sec:[["Composition and inverses",[
  nxEg("Order matters","f(x) = 3x − 2 and g(x) = x².<br>f(g(2)) = f(4) = 10. g(f(2)) = g(4) = 16.<br>Different answers: always evaluate the inside function first."),
  nxEg("Finding an inverse","f(x) = (x − 4)/3. Write y = (x − 4)/3, swap x and y: x = (y − 4)/3, solve: y = 3x + 4.<br>So <b>f⁻¹(x) = 3x + 4</b>. Check: f(f⁻¹(5)) = f(19) = (19 − 4)/3 = 5 ✓")]],
 ["Building functions from points",[
  nxEg("An exponential through two points","f(x) = a·bˣ with f(0) = 5 and f(2) = 45.<br>f(0) = a = 5. f(2) = 5b² = 45 → b² = 9 → b = 3 (b > 0 for an exponential).<br><b>f(x) = 5 · 3ˣ</b>."),
  nxEg("A linear function from a table","x: 1, 4 → f: 7, 16. Slope = (16 − 7)/(4 − 1) = 3. f(x) = 3x + b; 7 = 3 + b → b = 4.<br><b>f(x) = 3x + 4</b>, so f(10) = 34."),
  nxKey("Write every intermediate value down. Most errors in multi-step function questions come from skipped steps, not missing ideas.")]]],
 sum:["Evaluate compositions from the inside out; f(g(x)) and g(f(x)) usually differ.",
  "Find inverses by swapping x and y and solving; check with f(f⁻¹(x)) = x.",
  "Use transformations: g(x) = f(x − 3) + 1 means look up f at x − 3.",
  "Build exponentials from f(0) = a, then solve for b.",
  "Record each step on paper to avoid slips."],
 think:["Is f(g(x)) ever equal to g(f(x))? Find an example.","Why must b be positive in an exponential model?"],
 qs:[["f(x) = 2x + 1 and g(x) = x − 3. What is f(g(5))?",["5","8","10","13"],0,"g(5) = 2; f(2) = 5."],
  ["What is the inverse of f(x) = 2x − 6?",["f⁻¹(x) = (x + 6)/2","f⁻¹(x) = 2x + 6","f⁻¹(x) = (x − 6)/2","f⁻¹(x) = x/2 − 6"],0,"x = 2y − 6 → y = (x + 6)/2."],
  ["f(x) = a·bˣ, f(0) = 2, f(3) = 54. What is b?",["3","27","9","6"],0,"2b³ = 54 → b³ = 27 → b = 3."]]});

nxDeep("hard/l4",{
 sec:[["More hidden right triangles",[
  nxEg("Tangent length","A point P is 13 units from the centre of a circle of radius 5. A tangent from P touches the circle at T. Find PT.<br>A radius meets a tangent at 90°, so triangle OTP is right-angled at T: PT² + 5² = 13² → PT² = 144 → <b>PT = 12</b>."),
  nxEg("Equilateral triangle in a circle","An equilateral triangle with side 6 is inscribed in a circle. Its height is 6 × √3/2 = 3√3, and the centre lies two-thirds of the way down from a vertex, so r = ⅔ × 3√3 = <b>2√3</b>.<br>(In general, side = r√3.) Triangle area = (√3/4) × 36 = 9√3."),
  nxEg("A point and a circle","Is (1, −1) inside, on or outside (x − 4)² + (y − 3)² = 16?<br>(1 − 4)² + (−1 − 3)² = 9 + 16 = 25 > 16 → distance 5 > radius 4 → <b>outside</b>.")]],
 ["Strategy for combination problems",[
  nxOl(["Draw a clear sketch, even if a figure is given.","Mark radii — they're all equal, and radii to tangent points are perpendicular to the tangent.","Look for right triangles: chords cut by perpendicular radii, tangents, inscribed squares (diagonal = diameter) and coordinates (distance formula).","Write the Pythagorean equation and solve."]),
  nxMyth("“If it looks like a right angle, it is one.” Only angles marked or stated as right angles (or proven from facts like radius–tangent) can be used.")]]],
 sum:["A perpendicular from the centre bisects a chord, forming a right triangle with the radius.",
  "A radius to a tangent point is perpendicular to the tangent.",
  "An inscribed square's diagonal is the diameter; an inscribed equilateral triangle has side r√3.",
  "Compare (x − h)² + (y − k)² with r² to place a point inside, on or outside a circle.",
  "Sketch, mark radii, find the right triangle, apply Pythagoras."],
 think:["Why is the radius perpendicular to the tangent at the point of contact?","Find the area of a circle that passes through all four corners of a 6 × 8 rectangle."],
 qs:[["A tangent from a point 10 units from the centre of a circle of radius 6 has what length?",["8","4","16","√136"],0,"√(100 − 36) = 8."],
  ["A square with side 4 is inscribed in a circle. What is the circle's radius?",["2√2","4","4√2","2"],0,"Diagonal 4√2 is the diameter."],
  ["Is (2, 2) inside x² + y² = 9?",["Yes","No — on the circle","No — outside","Cannot tell"],0,"4 + 4 = 8 < 9."]]});

nxDeep("hard/l5",{
 sec:[["The two-pass strategy",[
  nxOl(["<b>Pass 1</b>: answer every question you can do confidently. Flag anything that will take more than about two minutes.","<b>Pass 2</b>: return to the flagged questions with the time you saved.","<b>Final minute</b>: make sure every question has an answer — eliminate what you can and guess the rest."]),
  "Because every question counts and there's no guessing penalty, a question you skip and never return to is a guaranteed zero; a smart guess has at least a 25% chance."]],
 ["How to review a practice test",[
  nxTab(["Error type","Example","Fix"],[["Concept gap","Didn't know how to find a vertex","Re-learn the lesson; do 10 targeted questions"],["Careless slip","Lost a negative sign","Write every step; check with substitution"],["Misread question","Solved for x when asked for 2x","Underline what's asked"],["Time pressure","Didn't reach the last questions","Practise the two-pass strategy"],["Trap answer","Picked the first plausible choice","Check all four choices before committing"]],"Diagnosing mistakes"),
  nxKey("A practice test is only as valuable as the review afterwards. Spend at least as long reviewing as you spent taking it.")]]],
 sum:["Every question carries equal weight in the moment — don't spend four minutes on one.",
  "Underline what is asked; write every step; check with a second method.",
  "Watch units, rounding instructions and grid-in rules.",
  "Use a two-pass strategy and never leave blanks.",
  "Review each practice test by classifying every error."],
 think:["Which error type appears most in your last practice test?","Time how long you spend on your hardest question type. Is it worth it?"],
 qs:[["What should you do with a question that will take more than about two minutes on the first pass?",["Flag it and return later","Leave it blank permanently","Spend as long as needed","Guess immediately and never return"],0,"Bank the easier points first."],
  ["You solved for x = 4 but the question asked for 3x − 2. The answer is…",["10","4","12","6"],0,"3(4) − 2 = 10."],
  ["Which review action is most useful after a practice test?",["Classify each error and practise that type","Only check the score","Retake the same test immediately","Memorise the answers"],0,"Patterns in errors show what to fix."]]});
