/* =====================================================================
   AXIOM NEXUS — Mathematics, deeper lessons (part 19)
   Polynomials, factoring, exponents & radicals
   ===================================================================== */
nxDeep("poly/l1",{
 sec:[["The vocabulary, and why like terms combine",[
  nxTab(["Word","Meaning","In 5x³ − 2x + 9"],[["Term","a piece separated by + or −","5x³, −2x, 9"],["Coefficient","the number multiplying the letters","5 and −2"],["Constant","a term with no letters","9"],["Degree","the highest total power","3"]],"Polynomial vocabulary"),
  "Like terms have exactly the same letters raised to exactly the same powers. They combine for the same reason 3 apples + 5 apples = 8 apples: 3x² + 5x² = 8x². But x² and x are different “units” (a square versus a length), so 3x² + 5x can't be squeezed into one term. The order of letters doesn't matter: 3ab² and −5b²a are like terms.",
  nxMyth("“(4x² − 3x + 7) − (x² − 5x − 2) = 3x² − 8x + 5.” The minus sign must reach every term in the second bracket: −x² + 5x + 2. The right answer is 3x² + 2x + 9.")]],
 ["Solved problems",[
  nxEg("Subtracting polynomials","(4x² − 3x + 7) − (x² − 5x − 2) = 4x² − 3x + 7 − x² + 5x + 2 = <b>3x² + 2x + 9</b>."),
  nxEg("Distribute, then combine","2(3a − b) − 4(a + 2b) = 6a − 2b − 4a − 8b = <b>2a − 10b</b>."),
  nxEg("Degree with two letters","The degree of 5x³y² − 2xy + 9 is <b>5</b>: in x³y² the powers add to 3 + 2.")]]],
 sum:["Terms are separated by + and −.","Like terms: same letters, same powers.","Add or subtract only the coefficients of like terms.","A minus before a bracket changes every sign inside.","Degree = the highest total power in any term."],
 think:["Why is x² + x² equal to 2x² but x² · x² equal to x⁴?"],
 qs:[["Simplify (5y² + 2y) − (3y² − 4y).",["2y² + 6y","2y² − 2y","8y² − 2y","2y⁴ + 6y"],0,"−(3y² − 4y) = −3y² + 4y."],
  ["What is the degree of 7x⁴ − 3x² + x?",["4","7","3","1"],0,"The highest power."],
  ["Which pair are like terms?",["3ab² and −5b²a","3a²b and 3ab²","4x and 4x²","2xy and 2x"],0,"Same letters with the same powers."]]});

nxDeep("poly/l4",{
 sec:[["Factoring is distributing in reverse",[
  "Distributing turns 6x²(2x − 3) into 12x³ − 18x². Factoring goes back: find what every term shares and pull it out. Always take out the greatest common factor first — it makes everything that follows easier, and many SAT answers are written in that form.",
  "Grouping works on four terms: split them into two pairs, factor each pair, and if the same bracket appears in both, factor it out too.",
  nxKey("Check every factorisation by expanding it again. It takes ten seconds and catches sign errors."),
  nxMyth("“−4x² + 8x = −4x(x + 2).” Expand: −4x² − 8x. Pulling out a negative flips every sign inside: −4x(x − 2).")]],
 ["Solved problems",[
  nxEg("GCF","12x³ − 18x² = <b>6x²(2x − 3)</b>."),
  nxEg("Grouping","x³ + 3x² + 2x + 6 = x²(x + 3) + 2(x + 3) = <b>(x² + 2)(x + 3)</b>."),
  nxEg("Grouping with letters","2ax − 6a + bx − 3b = 2a(x − 3) + b(x − 3) = <b>(2a + b)(x − 3)</b>.")]]],
 sum:["Take out the GCF first.","Factoring reverses distribution.","Group four terms in pairs and look for a shared bracket.","Pulling out a negative flips the signs inside.","Expand to check."],
 think:["Factor x³ − 2x² − 9x + 18 completely. (Grouping, then one more step.)"],
 qs:[["Factor 15a²b − 25ab².",["5ab(3a − 5b)","5a(3ab − 5b²)","5ab(3a − 25b)","15ab(a − b)"],0,"The GCF is 5ab."],
  ["Factor x³ − 5x² + 4x − 20.",["(x² + 4)(x − 5)","(x² − 4)(x − 5)","(x + 4)(x² − 5)","x(x − 5)(x + 4)"],0,"x²(x − 5) + 4(x − 5)."],
  ["What is the GCF of 8x⁴ and 12x²?",["4x²","4x⁴","2x²","24x⁴"],0,"GCF(8, 12) = 4 and the lower power x²."]]});

nxDeep("poly/l5",{
 sec:[["Two numbers do all the work",[
  "Expanding (x + p)(x + q) gives x² + (p + q)x + pq. So to factor x² + bx + c, find two numbers that <b>multiply to c</b> and <b>add to b</b>. The signs tell you where to look:",
  nxTab(["c","b","The two numbers"],[["positive","positive","both positive"],["positive","negative","both negative"],["negative","either","opposite signs; the bigger one has b's sign"]],"Let the signs guide you"),
  nxKey("Not every trinomial factors over the integers: x² + 4x + 5 has no two integers with product 5 and sum 4. That is fine — use the quadratic formula instead.")]],
 ["Solved problems",[
  nxEg("Both positive","x² + 11x + 24: 3 × 8 = 24 and 3 + 8 = 11 → <b>(x + 3)(x + 8)</b>."),
  nxEg("Opposite signs","x² − 2x − 35: −7 × 5 = −35 and −7 + 5 = −2 → <b>(x − 7)(x + 5)</b>."),
  nxEg("Solving","x² − x − 12 = 0 → (x − 4)(x + 3) = 0 → <b>x = 4 or x = −3</b>.")]]],
 sum:["x² + bx + c = (x + p)(x + q) with pq = c and p + q = b.","c > 0: same signs; c < 0: opposite signs.","List factor pairs of c in order.","Set each factor to 0 to solve.","If no pair works, use the quadratic formula."],
 think:["For how many integers b does x² + bx + 12 factor over the integers? List them."],
 qs:[["Factor x² + 9x + 20.",["(x + 4)(x + 5)","(x + 2)(x + 10)","(x + 1)(x + 20)","(x − 4)(x − 5)"],0,"4 × 5 = 20, 4 + 5 = 9."],
  ["Factor x² − 3x − 28.",["(x − 7)(x + 4)","(x + 7)(x − 4)","(x − 14)(x + 2)","(x − 7)(x − 4)"],0,"−7 × 4 = −28, −7 + 4 = −3."],
  ["Solve x² + 2x − 15 = 0.",["x = 3 or x = −5","x = −3 or x = 5","x = 15 or x = −1","x = 5 or x = −5"],0,"(x + 5)(x − 3) = 0."]]});

nxDeep("poly/l6",{
 sec:[["Split the middle, then group",[
  nxOl(["Take out any common factor first.","Multiply a × c.","Find two numbers that multiply to ac and add to b.","Split bx into those two terms.","Factor by grouping."]),
  "Why it works: in (px + q)(rx + s), the middle term comes from ps·x + qr·x, and the product of those two coefficients, ps × qr, equals pr × qs = a × c. So the two numbers you are looking for are exactly the two halves of the middle term.",
  nxKey("Quick test: ax² + bx + c factors over the integers only when b² − 4ac is a perfect square.")]],
 ["Solved problems",[
  nxEg("Both positive","6x² + 11x + 4: ac = 24 → 3 and 8. 6x² + 3x + 8x + 4 = 3x(2x + 1) + 4(2x + 1) = <b>(3x + 4)(2x + 1)</b>."),
  nxEg("A negative c","4x² − 4x − 15: ac = −60 → −10 and 6. 4x² − 10x + 6x − 15 = 2x(2x − 5) + 3(2x − 5) = <b>(2x + 3)(2x − 5)</b>."),
  nxEg("GCF first","6x² − 15x − 9 = 3(2x² − 5x − 3) = <b>3(2x + 1)(x − 3)</b>.")]]],
 sum:["GCF first.","Find two numbers with product ac and sum b.","Split the middle term and group.","b² − 4ac must be a perfect square.","Expand to check."],
 think:["Factor 12x² + 5x − 2 and check your answer by expanding."],
 qs:[["Factor 2x² + 7x + 3.",["(2x + 1)(x + 3)","(2x + 3)(x + 1)","(2x − 1)(x − 3)","(2x + 1)(x − 3)"],0,"ac = 6 → 1 and 6."],
  ["Factor 3x² − 10x + 8.",["(3x − 4)(x − 2)","(3x − 2)(x − 4)","(3x + 4)(x + 2)","(3x − 8)(x − 1)"],0,"ac = 24 → −4 and −6."],
  ["Which factors over the integers?",["2x² + 5x − 3","2x² + 5x + 4","x² + x + 1","3x² + 2x + 5"],0,"25 + 24 = 49 is a perfect square."]]});

nxDeep("poly/l8",{
 sec:[["Division and the remainder shortcut",[
  "Polynomial long division works like number division: divide the leading terms, multiply back, subtract, bring down, repeat. The result is written dividend = divisor × quotient + remainder — just like 17 = 5 × 3 + 2.",
  nxF("Remainder theorem: the remainder of p(x) ÷ (x − a) is p(a)."),
  "Why: write p(x) = (x − a)q(x) + R. Put x = a: the first part becomes 0, leaving p(a) = R. So if p(a) = 0, the remainder is 0 and (x − a) is a factor — the <b>factor theorem</b>, a favourite SAT idea.",
  nxMyth("“The remainder of p(x) ÷ (x + 2) is p(2).” x + 2 = x − (−2), so the remainder is p(−2).")]],
 ["Solved problems",[
  nxEg("Long division","(x² + 5x + 7) ÷ (x + 2) = <b>x + 3, remainder 1</b>. Check: (x + 2)(x + 3) + 1 = x² + 5x + 7 ✓"),
  nxEg("Remainder without dividing","x³ − 2x² + 4 divided by x − 3: p(3) = 27 − 18 + 4 = <b>13</b>."),
  nxEg("Quotient-plus-remainder form","(2x² + 3x − 1)/(x + 1) = <b>2x + 1 − 2/(x + 1)</b>, because (x + 1)(2x + 1) = 2x² + 3x + 1, which is 2 more than the top.")]]],
 sum:["Dividend = divisor × quotient + remainder.","Remainder of p(x) ÷ (x − a) is p(a).","p(a) = 0 ⇔ (x − a) is a factor.","Divide by (x + a) → evaluate at −a.","Check by multiplying back."],
 think:["p(x) = x³ + kx + 6 has (x − 2) as a factor. Find k."],
 qs:[["What is the remainder when x³ + x − 5 is divided by x − 2?",["5","−5","3","0"],0,"p(2) = 8 + 2 − 5."],
  ["Simplify (x² − x − 6)/(x − 3).",["x + 2","x − 2","x + 3","x − 6"],0,"x² − x − 6 = (x − 3)(x + 2)."],
  ["If p(−1) = 0, which must be a factor of p(x)?",["x + 1","x − 1","x","p(x) + 1"],0,"Factor theorem with a = −1."]]});

nxDeep("quad/l5",{
 sec:[["Zeros, factors and the shape of the graph",[
  "Three ways of saying the same thing: <b>p(a) = 0</b>, <b>(x − a) is a factor of p</b>, and <b>the graph crosses or touches the x-axis at a</b>. A polynomial of degree n has at most n real zeros.",
  "If a factor is repeated, the zero has <b>multiplicity</b>. An even multiplicity (like (x − 2)²) makes the graph touch the axis and turn back; an odd one makes it cross.",
  nxKey("The y-intercept is p(0): just multiply the constant parts of the factors (with the leading coefficient).")]],
 ["Solved problems",[
  nxEg("Building from zeros","Zeros −2, 1 and 3, leading coefficient 1: p(x) = (x + 2)(x − 1)(x − 3). Its y-intercept is p(0) = 2 × (−1) × (−3) = <b>6</b>."),
  nxEg("Touch or cross","y = (x − 2)²(x + 1) <b>touches</b> the axis at x = 2 and <b>crosses</b> at x = −1."),
  nxEg("Finding the other zero","A quadratic with leading coefficient 1 has p(4) = 0 and p(0) = −8. p(x) = (x − 4)(x − r) and p(0) = 4r = −8, so the other zero is <b>r = −2</b>.")]]],
 sum:["p(a) = 0 ⇔ (x − a) is a factor ⇔ an x-intercept at a.","Degree n → at most n real zeros.","Even multiplicity touches; odd multiplicity crosses.","y-intercept = p(0).","Build a polynomial by multiplying (x − zero) factors."],
 think:["Sketch y = x(x − 3)² without a calculator: where does it cross, where does it touch, and is it positive for large x?"],
 qs:[["What are the zeros of y = x(x − 5)(x + 3)?",["0, 5 and −3","0, −5 and 3","Only 5 and −3","15"],0,"Each factor = 0."],
  ["If p(3) = 0, which must be a factor of p(x)?",["x − 3","x + 3","3x","x − 1/3"],0,"Factor theorem."],
  ["At x = −1, the graph of y = (x + 1)²(x − 4)…",["touches the x-axis and turns back","crosses the x-axis","has no x-intercept","has a vertical asymptote"],0,"Multiplicity 2 is even."]]});

nxDeep("exp/l3",{
 sec:[["Solved problems",[
  nxEg("Multiplying","(3 × 10⁵)(4 × 10⁻²) = 12 × 10³ = <b>1.2 × 10⁴</b>. Multiply the numbers, add the exponents, then fix the front number so it is between 1 and 10."),
  nxEg("Dividing","(6 × 10⁸) ÷ (1.5 × 10³) = 4 × 10⁵."),
  nxEg("Adding","3.2 × 10⁴ + 5 × 10³ = 3.2 × 10⁴ + 0.5 × 10⁴ = <b>3.7 × 10⁴</b>. Powers must match before you add."),
  nxEg("How many times larger","The Sun's mass is about 2 × 10³⁰ kg and Earth's about 6 × 10²⁴ kg: (2 ÷ 6) × 10⁶ ≈ <b>3.3 × 10⁵</b> — the Sun is roughly 330,000 times heavier.")]],
 ["Why scientists write numbers this way",[
  "Scientific notation separates <b>how precise</b> a number is (the front part) from <b>how big</b> it is (the power of 10). Comparing sizes becomes comparing exponents: 3 × 10⁸ is a thousand times 3 × 10⁵, however long the zeros would be.",
  nxMyth("“14 × 10⁸ is in scientific notation.” The front number must be at least 1 and less than 10: 14 × 10⁸ = 1.4 × 10⁹.")]]],
 sum:["a × 10ⁿ with 1 ≤ a < 10.","Multiply: multiply fronts, add exponents.","Divide: divide fronts, subtract exponents.","Add or subtract only with matching powers.","Readjust the front number at the end."],
 think:["Light travels about 3 × 10⁸ m/s. How long does it take to cross 1.5 × 10¹¹ m (Sun to Earth)? Give your answer in minutes."],
 qs:[["What is 0.00045 in scientific notation?",["4.5 × 10⁻⁴","4.5 × 10⁴","45 × 10⁻⁵","4.5 × 10⁻³"],0,"Move the point 4 places right."],
  ["What is (2 × 10³)(7 × 10⁵)?",["1.4 × 10⁹","1.4 × 10⁸","9 × 10⁸","1.4 × 10¹⁵"],0,"14 × 10⁸ = 1.4 × 10⁹."],
  ["8 × 10⁶ is how many times 2 × 10²?",["40,000","4,000","400","4 × 10⁸"],0,"4 × 10⁴."]]});

nxDeep("exp/l4",{
 sec:[["Isolate, square, check",[
  nxOl(["Get the radical alone on one side.","Square both sides (or cube, for a cube root) — the whole side, not term by term.","Solve the resulting equation.","Check every answer in the ORIGINAL equation."]),
  "Squaring can create fake (extraneous) solutions because it erases signs: 3 ≠ −3, but 3² = (−3)². A square root is never negative, so any “solution” that makes a square root equal a negative number must be thrown away. Cube roots don't have this problem, because cubing keeps the sign.",
  nxMyth("“Squaring √a + b gives a + b².” (√a + b)² = a + 2b√a + b². Isolate the radical first so you square only it.")]],
 ["Solved problems",[
  nxEg("Isolate first","√(2x + 3) + 1 = 6 → √(2x + 3) = 5 → 2x + 3 = 25 → <b>x = 11</b>. Check: √25 + 1 = 6 ✓"),
  nxEg("A fake solution","√(x + 7) = x − 5 → x + 7 = x² − 10x + 25 → x² − 11x + 18 = 0 → x = 2 or 9. Check x = 2: √9 = 3 but 2 − 5 = −3 ✗. Only <b>x = 9</b> works (√16 = 4 = 9 − 5 ✓)."),
  nxEg("A cube root","∛(x − 1) = 3 → x − 1 = 27 → <b>x = 28</b>.")]]],
 sum:["Isolate the radical before squaring.","Square whole sides.","Squaring can add fake solutions.","Always check in the original equation.","Cube roots don't create fake solutions."],
 think:["Without solving, explain why √(x − 3) = −2 has no solution."],
 qs:[["Solve √(3x − 2) = 4.",["6","2","14/3","18"],0,"3x − 2 = 16."],
  ["What are the solutions of √(x + 2) = x?",["x = 2 only","x = −1 and x = 2","x = −1 only","There are none"],0,"x = −1 gives √1 = 1 ≠ −1."],
  ["Solve ∛(2x) = −2.",["−4","4","−8","There is no solution"],0,"2x = −8."]]});

nxDeep("exp/l5",{
 sec:[["Solved problems",[
  nxEg("Make the bases match","4ˣ⁺¹ = 8ˣ → 2<sup>2x+2</sup> = 2<sup>3x</sup> → 2x + 2 = 3x → <b>x = 2</b>."),
  nxEg("A product","9ˣ · 3 = 27² → 3<sup>2x+1</sup> = 3⁶ → 2x + 1 = 6 → <b>x = 5/2</b>."),
  nxEg("Monthly vs yearly","1.04<sup>12t</sup> = (1.04¹²)ᵗ ≈ 1.601ᵗ: growing 4% a month is the same as growing about <b>60% a year</b>, not 48%.")]],
 ["Why matching bases works",[
  "Exponential functions are one-to-one: if 2ᵃ = 2ᵇ then a = b. So once both sides are powers of the same base, you can drop the base and solve a simple equation for the exponents. The common bases on the SAT are 2 (2, 4, 8, 16, 32), 3 (3, 9, 27, 81) and 5 (5, 25, 125).",
  nxKey("Equivalent forms answer different questions: (1.04¹²)ᵗ shows the yearly factor, 1.04^(12t) the monthly one. Ask yourself which rate the question wants.")]]],
 sum:["Rewrite both sides with the same base.","Then set the exponents equal.","Know powers of 2, 3 and 5.","(aᵐ)ⁿ = aᵐⁿ turns monthly rates into yearly ones.","Pick the form that shows the rate asked for."],
 think:["Solve 2ˣ · 4ˣ = 64 and 3ˣ⁺¹ + 3ˣ = 108."],
 qs:[["If 2^(3x) = 32, then x = …",["5/3","5","3/5","2"],0,"32 = 2⁵, so 3x = 5."],
  ["If 25ˣ = 125, then x = …",["3/2","2/3","5","3"],0,"5^(2x) = 5³."],
  ["Which is equivalent to 3^(x + 2)?",["9 · 3ˣ","3ˣ + 9","6 · 3ˣ","3^(2x)"],0,"3ˣ · 3²."]]});

nxDeep("advm/l2",{
 sec:[["Solved problems",[
  nxEg("Simplify and keep the restrictions","(x² − 9)/(x² + 5x + 6) = (x − 3)(x + 3)/((x + 2)(x + 3)) = <b>(x − 3)/(x + 2)</b>, for x ≠ −3 and x ≠ −2. The −3 stays forbidden even though its factor cancelled."),
  nxEg("Multiplying","x/(x + 1) × (x² − 1)/x² = x(x − 1)(x + 1)/((x + 1)x²) = <b>(x − 1)/x</b>, for x ≠ 0, ±1."),
  nxEg("Adding","2/x + 3/(x + 1) = (2(x + 1) + 3x)/(x(x + 1)) = <b>(5x + 2)/(x(x + 1))</b>.")]],
 ["Cancel factors, never terms",[
  "You may cancel a factor that multiplies the <b>whole</b> top and the <b>whole</b> bottom, because that is dividing both by the same thing. You may never cancel a single term out of a sum: (x + 6)/x is not 6, and (x² + 9)/(x + 3) does not simplify at all.",
  nxMyth("“(x² − 4x)/(x² − 16) = −4x/−16 = x/4.” You can't cross out x² from a sum. Factor first: x(x − 4)/((x − 4)(x + 4)) = x/(x + 4).")]]],
 sum:["Factor top and bottom completely first.","Cancel only common factors.","Restrictions come from the original denominator.","Multiply across; divide by flipping.","Add with a common denominator."],
 think:["For which x is (x² − 1)/(x − 1) equal to x + 1? Is there any x where they differ?"],
 qs:[["Simplify (x² − 4x)/(x² − 16).",["x/(x + 4)","x/(x − 4)","x/4","1/(x + 4)"],0,"x(x − 4)/((x − 4)(x + 4))."],
  ["Which values are excluded from (x + 1)/(x² − 9)?",["3 and −3","−1","9","0"],0,"The denominator can't be zero."],
  ["What is 1/x − 1/(x + 2)?",["2/(x(x + 2))","−2/(x(x + 2))","1/(x(x + 2))","0"],0,"(x + 2 − x)/(x(x + 2))."]]});
