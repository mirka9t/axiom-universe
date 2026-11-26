/* =====================================================================
   AXIOM NEXUS — Mathematics, deeper lessons (part 17)
   Numbers, factors, equations & systems
   ===================================================================== */
nxDeep("nums/l2",{
 sec:[["Why there is an order at all",[
  "Order of operations is an agreement, like driving on one side of the road: without it, 8 + 2 × 3 could be 30 or 14 depending on who reads it. Everyone agrees to do brackets first, then exponents, then multiplication and division, then addition and subtraction — so everyone gets 14.",
  nxKey("Multiplication and division are the <b>same rank</b>: do them left to right. The same goes for addition and subtraction. “PEMDAS” does not mean M always comes before D."),
  "Two places where students slip: a fraction bar is a grouping symbol (do the whole top and the whole bottom first), and an exponent applies only to what it touches — −3² means −(3²) = −9, while (−3)² = 9.",
  nxMyth("“8 ÷ 2 × 4 = 1, because multiplication comes first.” Left to right: 8 ÷ 2 = 4, then 4 × 4 = 16.")]],
 ["Solved problems",[
  nxEg("Left to right","8 ÷ 2 × 4 = 4 × 4 = <b>16</b>."),
  nxEg("All four ranks","18 − 6 ÷ 3 + 2² = 18 − 6 ÷ 3 + 4 = 18 − 2 + 4 = <b>20</b>."),
  nxEg("A fraction bar","(12 − 4) ÷ (2 · 2) + 3 = 8 ÷ 4 + 3 = <b>5</b>."),
  nxEg("Signs and powers","−2² + (−2)² = −4 + 4 = <b>0</b>.")]]],
 sum:["Brackets, exponents, × and ÷, + and −.","× and ÷ share a rank: left to right.","+ and − share a rank: left to right.","A fraction bar groups its top and its bottom.","−3² = −9 but (−3)² = 9."],
 think:["Insert one pair of brackets into 2 + 3 × 4 − 1 to make the value 19."],
 qs:[["What is 24 ÷ 4 × 3?",["18","2","8","24"],0,"Left to right: 6 × 3."],
  ["What is 5 + 3 × 2²?",["17","32","41","23"],0,"Exponent, then 3 × 4, then add."],
  ["What is −4²?",["−16","16","8","−8"],0,"The square applies to 4 only."]]});

nxDeep("nums/l7",{
 sec:[["Families of numbers",[
  "Number families nest inside each other like boxes. <b>Natural</b> numbers (1, 2, 3…) sit inside the <b>whole</b> numbers (add 0), which sit inside the <b>integers</b> (add the negatives), which sit inside the <b>rationals</b> (anything p/q with whole-number p and q, q ≠ 0). Rationals and <b>irrationals</b> together make the <b>real</b> numbers.",
  "A rational number's decimal either stops (0.25) or repeats forever (0.4545…). An irrational number's decimal never stops and never repeats — √2, √50 and π are irrational. That's why π = 22/7 is only an approximation: 22/7 = 3.142857…, while π = 3.141592…",
  nxMyth("“Every square root is irrational.” √49 = 7 and √(9/16) = 3/4 are rational. Only square roots of numbers that aren't perfect squares (of rationals) are irrational.")]],
 ["Solved problems",[
  nxEg("Classifying","−7 is an integer, a rational number and a real number — but not a whole number. √49 = 7 is natural, whole, integer, rational and real."),
  nxEg("A repeating decimal is rational","0.4545… = 45/99 = <b>5/11</b>. Any repeating decimal can be written as a fraction."),
  nxEg("Estimating a root","√50 lies between √49 = 7 and √64 = 8, much closer to 7: √50 ≈ <b>7.07</b>.")]]],
 sum:["Natural ⊂ whole ⊂ integers ⊂ rationals ⊂ reals.","Rational decimals stop or repeat.","Irrational decimals never stop or repeat.","Square roots of perfect squares are rational.","Estimate roots between neighbouring perfect squares."],
 think:["Can the sum of two irrational numbers be rational? Try √2 and 3 − √2."],
 qs:[["Which number is irrational?",["√20","√25","0.333…","−3/4"],0,"20 is not a perfect square."],
  ["Which is an integer but not a whole number?",["−5","5","0","1/2"],0,"Whole numbers are 0, 1, 2…"],
  ["√90 lies between…",["9 and 10","8 and 9","10 and 11","44 and 46"],0,"81 < 90 < 100."]]});

nxDeep("gcf/l2",{
 sec:[["Primes are the building blocks",[
  "A <b>prime</b> has exactly two factors: 1 and itself. Every whole number greater than 1 is either prime or can be written as a product of primes in exactly one way (apart from order) — the Fundamental Theorem of Arithmetic. That uniqueness is why 1 is <i>not</i> counted as prime: otherwise 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3 …",
  nxKey("To test whether n is prime, you only need to try dividing by primes up to √n. For 97: √97 ≈ 9.8, so try 2, 3, 5, 7 — none divide it, so 97 is prime."),
  nxMyth("“All odd numbers are prime.” 9, 15, 21, 25 and 91 (= 7 × 13) are odd and not prime. And 2 is the only even prime.")]],
 ["Solved problems",[
  nxEg("A full factorisation","360 = 2 × 180 = 2 × 2 × 90 = … = <b>2³ × 3² × 5</b>."),
  nxEg("Counting factors","For 2³ × 3² × 5, each factor picks 0–3 twos, 0–2 threes and 0–1 fives: (3 + 1)(2 + 1)(1 + 1) = <b>24 factors</b>."),
  nxEg("Spotting a disguised composite","Is 91 prime? √91 ≈ 9.5; try 2, 3, 5, 7: 91 ÷ 7 = 13. So <b>91 = 7 × 13</b>, not prime.")]]],
 sum:["A prime has exactly two factors.","1 is not prime; 2 is the only even prime.","Every number > 1 has one prime factorisation.","Test divisibility by primes up to √n.","Number of factors: add 1 to each exponent and multiply."],
 think:["Why must every prime greater than 3 be one more or one less than a multiple of 6?"],
 qs:[["What is the prime factorisation of 84?",["2² × 3 × 7","2 × 42","4 × 21","2 × 3 × 14"],0,"Only primes, with exponents."],
  ["Which number is prime?",["53","51","57","91"],0,"51 = 3 × 17, 57 = 3 × 19, 91 = 7 × 13."],
  ["How many factors does 72 = 2³ × 3² have?",["12","6","8","9"],0,"(3 + 1)(2 + 1)."]]});

nxDeep("gcf/l3",{
 sec:[["Where the GCF shows up",[
  "The greatest common factor is the biggest number that divides both numbers exactly. It answers every “largest equal pieces” question: the largest square tile that fits a floor exactly, the longest equal lengths you can cut from two ropes, the most identical gift bags you can make.",
  "Euclid's algorithm works because any number that divides both a and b also divides their difference — and the remainder when you divide. So GCF(a, b) = GCF(b, remainder), and the numbers shrink fast.",
  nxKey("For algebraic terms, take the GCF of the numbers and the lowest power of each shared letter: GCF(12x³y, 18x²y²) = 6x²y.")]],
 ["Solved problems",[
  nxEg("Square tiles","A floor is 48 dm by 36 dm. The largest square tile that fits exactly has side GCF(48, 36) = <b>12 dm</b> (4 × 3 = 12 tiles)."),
  nxEg("Euclid for big numbers","GCF(1071, 462): 1071 = 2 × 462 + 147; 462 = 3 × 147 + 21; 147 = 7 × 21 + 0. The last non-zero remainder: <b>21</b>."),
  nxEg("With prime factors","84 = 2² × 3 × 7 and 120 = 2³ × 3 × 5. Shared primes with the lower powers: 2² × 3 = <b>12</b>.")]]],
 sum:["GCF = the largest number dividing both.","Use it for “largest equal pieces” problems.","Prime factors: take shared primes with the lower power.","Euclid: replace (a, b) with (b, remainder) until the remainder is 0.","For expressions, also take the lowest power of each shared variable."],
 think:["Two numbers have a GCF of 1. Must one of them be prime? Find an example either way."],
 qs:[["What is GCF(84, 120)?",["12","6","24","4"],0,"2² × 3."],
  ["Ribbons of 36 cm and 60 cm are cut into equal pieces as long as possible. How long is each piece?",["12 cm","6 cm","4 cm","24 cm"],0,"GCF(36, 60)."],
  ["What is the GCF of 8a²b and 20ab³?",["4ab","4a²b³","2ab","40a²b³"],0,"GCF of 8 and 20, lowest powers of a and b."]]});

nxDeep("gcf/l5",{
 sec:[["Why GCF × LCM = a × b",[
  "Write both numbers as primes. For each prime, the GCF takes the <b>smaller</b> exponent and the LCM takes the <b>larger</b>. Smaller + larger is always the sum of the two exponents — which is exactly the exponent in a × b. So GCF × LCM = a × b for any two numbers.",
  "The rule is for <b>two</b> numbers only. For 4, 6 and 10: GCF = 2 and LCM = 60, so GCF × LCM = 120, but 4 × 6 × 10 = 240.",
  nxKey("LCM answers “when do they meet again?”: buses every 12 and 15 minutes leave together every LCM(12, 15) = 60 minutes.")]],
 ["Solved problems",[
  nxEg("Checking the rule","12 = 2² × 3 and 18 = 2 × 3². GCF = 2 × 3 = 6; LCM = 2² × 3² = 36. 6 × 36 = 216 = 12 × 18 ✓"),
  nxEg("Find the LCM without listing","Two numbers multiply to 1,800 and their GCF is 15. LCM = 1,800 ÷ 15 = <b>120</b>."),
  nxEg("LCM of three numbers","LCM(6, 8, 9): 6 = 2 × 3, 8 = 2³, 9 = 3². Highest powers: 2³ × 3² = <b>72</b>.")]]],
 sum:["GCF takes the lower power of each prime; LCM the higher.","For two numbers, GCF × LCM = a × b.","The rule fails for three or more numbers.","LCM answers “when together again?”","GCF answers “largest equal pieces?”"],
 think:["If GCF(a, b) = 1, what is LCM(a, b)? Why?"],
 qs:[["GCF(a, b) = 8, LCM(a, b) = 96 and a = 24. What is b?",["32","4","12","72"],0,"8 × 96 ÷ 24."],
  ["What is LCM(6, 8, 9)?",["72","48","432","24"],0,"2³ × 3²."],
  ["Two lights blink every 6 s and every 10 s. They blink together now. When is the next time?",["30 s","60 s","16 s","2 s"],0,"LCM(6, 10)."]]});

nxDeep("alg/l4",{
 sec:[["Treat the other letters like numbers",[
  "Solving for a letter uses exactly the same moves as solving for x: undo addition and subtraction first, then multiplication and division, doing the same thing to both sides. The only difference is that your answer is an expression instead of a number.",
  nxOl(["Circle the letter you want.","Undo whatever is added or subtracted from its term.","Undo whatever multiplies or divides it.","If the letter appears twice, collect those terms and factor it out."]),
  nxMyth("“To solve P = 2l + 2w for w, divide only the 2l by 2.” You must divide the whole side: w = (P − 2l) ÷ 2, not P − 2l ÷ 2.")]],
 ["Solved problems",[
  nxEg("Perimeter","P = 2l + 2w → P − 2l = 2w → <b>w = (P − 2l)/2</b>."),
  nxEg("Temperature","F = (9/5)C + 32 → F − 32 = (9/5)C → <b>C = (5/9)(F − 32)</b>."),
  nxEg("A trapezoid","A = ½h(b₁ + b₂) → 2A = h(b₁ + b₂) → 2A/h = b₁ + b₂ → <b>b₂ = 2A/h − b₁</b>."),
  nxEg("Scaling instead of solving","If 3a + 2b = 12, then 6a + 4b = 2(3a + 2b) = <b>24</b> — no need to find a or b.")]]],
 sum:["Same moves as solving for x.","Undo + and − first, then × and ÷.","Divide or multiply the whole side.","If the letter appears twice, collect and factor.","Look for a multiple of a given expression before solving."],
 think:["Solve y = (3x − 5)/(x + 2) for x. (Hint: multiply out, collect the x-terms, factor.)"],
 qs:[["Solve v = u + at for t.",["(v − u)/a","v − u − a","(v + u)/a","a/(v − u)"],0,"Subtract u, then divide by a."],
  ["Solve A = πr² for r (r > 0).",["√(A/π)","A/(2π)","√A/π","πA²"],0,"Divide by π, then take the square root."],
  ["If 2x + 3y = 7, what is 4x + 6y?",["14","7","21","28"],0,"It's 2(2x + 3y)."]]});

nxDeep("alg/l5",{
 sec:[["Read the equation after simplifying",[
  "Simplify both sides to the form ax + b = cx + d. Then the equation tells you everything:",
  nxTab(["After simplifying","Number of solutions","Graph of each side"],[["a ≠ c","exactly one","lines that cross"],["a = c and b ≠ d","none (a false statement like 6 = 5)","parallel lines"],["a = c and b = d","infinitely many (a true statement like 0 = 0)","the same line"]],"One, none or infinitely many"),
  nxMyth("“0 = 0 means x = 0.” When the x's cancel and a true statement is left, <b>every</b> x works — the two sides are the same expression.")]],
 ["Solved problems",[
  nxEg("No solution","3(x + 2) = 3x + 5 → 3x + 6 = 3x + 5 → 6 = 5, false. <b>No solution.</b>"),
  nxEg("Infinitely many","2(2x − 1) = 4x − 2 → 4x − 2 = 4x − 2. <b>Every x works.</b>"),
  nxEg("Find the constant","For which k does kx + 4 = 6x − 1 have no solution? The x-coefficients must match, k = 6; then 4 ≠ −1, so <b>k = 6</b>.")]]],
 sum:["Simplify to ax + b = cx + d.","Different x-coefficients: one solution.","Same coefficient, different constants: none.","Same coefficient and same constant: infinitely many.","Graphically: crossing, parallel or identical lines."],
 think:["For what values of m and n does mx + 3 = 4x + n have infinitely many solutions? No solution?"],
 qs:[["How many solutions does 5x − 3 = 5x + 2 have?",["None","Exactly one, x = 0","Infinitely many","Two"],0,"It simplifies to −3 = 2."],
  ["How many solutions does 4(x − 1) = 2(2x − 2) have?",["Infinitely many","None","Exactly one, x = 1","Exactly one, x = 0"],0,"Both sides are 4x − 4."],
  ["For what a does ax + 7 = 3x + 7 have infinitely many solutions?",["3","7","0","−3"],0,"Both sides must be identical."]]});

nxDeep("sys/l4",{
 sec:[["Two facts for two unknowns",[
  "A word problem with two unknowns needs two separate facts. Usually one equation counts <b>items</b> (how many tickets, coins or litres) and the other counts <b>value</b> (how much money, how much pure substance). Name the unknowns clearly, write one equation per fact, then substitute or eliminate.",
  nxTab(["","Number","Value each","Total value"],[["Adult tickets","a","$12","12a"],["Student tickets","s","$7","7s"],["Total","150","","$1,400"]],"The table method"),
  nxKey("Check the answer against the story, not just the equations: whole numbers of tickets, no negative coins, totals that match.")]],
 ["Solved problems",[
  nxEg("Tickets","a + s = 150 and 12a + 7s = 1400. Substitute s = 150 − a: 12a + 1050 − 7a = 1400 → 5a = 350 → <b>a = 70 adults, s = 80 students</b>."),
  nxEg("Coins","30 coins of 10¢ and 25¢ are worth $5.10: d + q = 30 and 10d + 25q = 510 → 300 + 15q = 510 → <b>q = 14, d = 16</b>."),
  nxEg("Mixture","Mix a 20% and a 50% solution to make 30 L of 40%: x + y = 30 and 0.2x + 0.5y = 12 → 6 + 0.3y = 12 → <b>y = 20 L of 50%, x = 10 L of 20%</b>.")]]],
 sum:["Two unknowns need two independent equations.","One equation counts items, one counts value.","Use a table to organise the information.","Substitute or eliminate to solve.","Check the answer makes sense in the story."],
 think:["Could a ticket problem with prices $10 and $15 and a total of $1,234 have a whole-number answer? Why not?"],
 qs:[["Pens cost $2 and notebooks $5. 12 items cost $39. How many notebooks?",["5","7","6","4"],0,"p + n = 12 and 2p + 5n = 39."],
  ["Two numbers add to 50 and differ by 14. What is the larger?",["32","18","36","25"],0,"Add the equations: 2L = 64."],
  ["A farm has chickens and cows: 20 heads and 56 legs. How many cows?",["8","12","10","14"],0,"2(20 − w) + 4w = 56."]]});

nxDeep("sys/l5",{
 sec:[["What the constant has to do",[
  "For a system ax + by = c and dx + ey = f, compare the ratios a/d, b/e and c/f:",
  nxTab(["Ratios","Solutions","Lines"],[["a/d ≠ b/e","exactly one","cross"],["a/d = b/e ≠ c/f","none","parallel"],["a/d = b/e = c/f","infinitely many","the same line"]],"Systems with a constant k"),
  "For a quadratic such as x² + bx + k = 0, the question “exactly one solution” means the discriminant b² − 4ac is zero; “no real solution” means it is negative.",
  nxMyth("“No solution means k = 0.” k is whatever makes the lines parallel — it is rarely zero.")]],
 ["Solved problems",[
  nxEg("No solution","2x + 3y = 5 and kx + 6y = 7: parallel needs k/2 = 6/3, so k = 4; and 7/5 ≠ 2, so <b>k = 4</b> gives no solution."),
  nxEg("Infinitely many","x − 2y = 4 and 3x + ky = 12: everything must be ×3: k = <b>−6</b> (and 12 = 3 × 4 ✓)."),
  nxEg("A quadratic","x² + 6x + k = 0 has exactly one solution when 36 − 4k = 0, so <b>k = 9</b> (it becomes (x + 3)² = 0).")]]],
 sum:["Compare a/d, b/e and c/f.","Equal x- and y-ratios but different constants: no solution.","All three ratios equal: infinitely many.","Quadratic: one solution when b² − 4ac = 0.","Check the constant ratio too."],
 think:["For which k do the lines y = kx + 1 and y = (k² − 2)x + 3 never meet?"],
 qs:[["For which k does kx − 4y = 8, 3x − 2y = 5 have no solution?",["6","3","−6","2"],0,"k/3 = −4/−2 = 2, and 8/5 ≠ 2."],
  ["For which c do y = 2x + c and y = 2x + 5 have infinitely many solutions?",["5","2","0","Any c"],0,"They must be the same line."],
  ["x² − 10x + k = 0 has exactly one real solution when k = …",["25","10","100","5"],0,"100 − 4k = 0."]]});

nxDeep("solve/l2",{
 sec:[["When the choices do the work",[
  "Multiple choice gives you the answers — use them. If the <b>choices contain variables</b>, plug in an easy number for each variable, find the target value, and see which choice matches. If the <b>choices are numbers</b>, backsolve: try them in the question. SAT numeric choices are usually in order, so start with a middle one; if it's too big, you know which way to go.",
  nxKey("When plugging in, avoid 0 and 1 (they make many expressions look alike) and numbers already in the question. If two choices match, try a second number."),
  nxMyth("“Plugging in is a trick, not real maths.” It is exactly what checking an identity means: two expressions are equal if they give the same value for every input.")]],
 ["Solved problems",[
  nxEg("Plugging in","Which expression equals (x² − 9)/(x − 3) for x ≠ 3? Try x = 5: (25 − 9)/2 = 8. Of the choices, only <b>x + 3</b> gives 8."),
  nxEg("Backsolving","A number increased by 40% is 84. Choices: 50, 60, 70, 80. Try 60: 60 × 1.4 = 84 ✓ — <b>60</b>."),
  nxEg("Two matches","Testing x = 2 matches both x² and 2x. Testing x = 3 gives 9 and 6 — now only one choice can be right.")]]],
 sum:["Variables in the choices → plug in numbers.","Numbers in the choices → backsolve.","Start backsolving from a middle choice.","Avoid 0 and 1 when plugging in.","If two choices match, test another number."],
 think:["Which choices would 0 fail to separate in a question about x², x³ and x?"],
 qs:[["Which expression equals (x² − 4)/(x + 2) for x ≠ −2?",["x − 2","x + 2","x² − 2","x − 4"],0,"Try x = 3: 5/5 = 1 = 3 − 2."],
  ["Why avoid plugging in x = 1?",["Many expressions give the same value at 1","It isn't allowed on the SAT","1 isn't a real number","It always gives a negative answer"],0,"1² = 1³ = 1."],
  ["If 3(n − 4) = 2n + 5, what is n?",["17","9","13","21"],0,"3n − 12 = 2n + 5."]]});
