/* =====================================================================
   AXIOM NEXUS — Mathematics, further practice (part 11)
   Word problems · Problem-solving strategies · Roots & radicals
   ===================================================================== */
nxDeep("wp/l1",{
 sec:[["The five steps on real problems",[
  nxEg("Ticket mix","A school buys 25 tickets: student tickets cost 4,000 sum and adult tickets 7,000 sum. The total is 127,000 sum. How many adult tickets?<br><b>Read</b>: find the number of adult tickets. <b>Define</b>: a = adult, s = student.<br><b>Translate</b>: s + a = 25; 4,000s + 7,000a = 127,000.<br><b>Solve</b>: 4,000(25 − a) + 7,000a = 127,000 → 100,000 + 3,000a = 127,000 → <b>a = 9</b>.<br><b>Check</b>: 16 × 4,000 + 9 × 7,000 = 64,000 + 63,000 = 127,000 ✓"),
  nxEg("A garden","A rectangular garden is 3 m longer than it is wide, with area 70 m².<br>w(w + 3) = 70 → w² + 3w − 70 = 0 → (w + 10)(w − 7) = 0 → w = 7 (a width can't be −10).<br>The garden is <b>7 m × 10 m</b>.")]],
 ["Common mistakes",[
  nxMyth("“Once I have a solution to the equation, I'm done.” Check it in the story: negative lengths, fractional people or answers to the wrong question (width instead of length) are common traps."),
  nxKey("Read → define → translate → solve → check. Skipping “define” causes most translation errors.")]]],
 sum:["Read the whole problem and underline the question.","Define every variable in words.","Translate sentences into equations.","Solve, then reject answers that don't fit the context.","Check in the original story and answer exactly what was asked."],
 think:["Write a word problem about your own life that leads to a system of two equations."],
 qs:[["A number plus half of itself is 36. What is the number?",["24","18","12","72"],0,"1.5x = 36."],
  ["A train travels 240 km at 80 km/h. How long does the trip take?",["3 hours","2.5 hours","4 hours","320 hours"],0,"240 ÷ 80."],
  ["In the ticket problem, how many student tickets were bought?",["16","9","25","18"],0,"25 − 9."]]});

nxDeep("wp/l2",{
 sec:[["Three classic setups",[
  nxEg("Mixture","How many litres of a 50% salt solution must be added to 10 L of a 20% solution to make a 30% solution?<br>Salt before + salt added = salt after: 0.20(10) + 0.50x = 0.30(10 + x) → 2 + 0.5x = 3 + 0.3x → 0.2x = 1 → <b>x = 5 L</b>."),
  nxEg("Work together","Aziz can paint a fence in 6 hours; Dina in 3 hours. Working together?<br>Rates add: 1/6 + 1/3 = 1/6 + 2/6 = 1/2 fence per hour → <b>2 hours</b>."),
  nxEg("Moving toward each other","Two cars start 300 km apart and drive toward each other at 70 km/h and 80 km/h. The gap closes at 150 km/h, so they meet after 300 ÷ 150 = <b>2 hours</b>.")]],
 ["The idea behind each setup",[
  nxTab(["Setup","Key equation"],[["Mixture","amount of substance before + added = after (concentration × volume)"],["Work","rates add: 1/time₁ + 1/time₂ = 1/time together"],["Distance","distance = rate × time; closing speed = sum of speeds when moving toward each other"]],"Classic setups"),
  nxMyth("“Two workers taking 6 h and 3 h together take 4.5 h (the average).” Working together must be faster than the faster worker alone. Add rates, not times.")]]],
 sum:["Mixture problems track the amount of the substance, not the percentage.","Work problems add rates (jobs per hour).","Distance = rate × time; approaching objects close the gap at the sum of their speeds.","Sanity check: together is faster than either alone; a mixture's strength lies between its ingredients.","Write units on every quantity."],
 think:["One pipe fills a tank in 4 hours; a drain empties it in 6. With both open, how long to fill? (Hint: subtract the drain's rate.)"],
 qs:[["Pipes fill a tank alone in 4 h and 12 h. Together?",["3 h","8 h","16 h","6 h"],0,"1/4 + 1/12 = 1/3."],
  ["How many litres of 40% solution should be added to 6 L of 10% solution to make 20%?",["3 L","6 L","2 L","4 L"],0,"0.6 + 0.4x = 1.2 + 0.2x."],
  ["Two cyclists 210 km apart ride toward each other at 50 and 55 km/h. When do they meet?",["After 2 h","After 4.2 h","After 3 h","After 1.5 h"],0,"210 ÷ 105."]]});

nxDeep("wp/l3",{
 sec:[["Solved multi-step problems",[
  nxEg("Painting a wall","A wall is 4 m by 2.5 m and needs two coats. One litre of paint covers 10 m². Paint comes in 2.5 L cans costing 60,000 sum.<br>Area = 10 m²; two coats = 20 m² → 2 L of paint → one 2.5 L can is enough → <b>60,000 sum</b>."),
  nxEg("Fuel for a trip","A car uses 7 L per 100 km. A 450 km trip needs 7 × 4.5 = 31.5 L. At 11,000 sum per litre: 31.5 × 11,000 = <b>346,500 sum</b>."),
  nxEg("Unit chains","A printer prints 24 pages per minute. Three copies of a 56-page document = 168 pages → 168 ÷ 24 = <b>7 minutes</b>.")]],
 ["Keeping units straight",[
  "In multi-step problems, write the units on every intermediate result: “20 m²”, “2 L”, “1 can”. Units tell you which operation comes next and catch errors such as dividing litres by minutes.",
  nxKey("When an answer must be a whole number of items (cans, buses, boxes), decide whether to round up (you need enough) or down (you can only afford whole items).")]]],
 sum:["Break long problems into small steps with labelled results.","Write units on every number.","Combine rates by multiplication along the unit chain.","Round to whole items in the direction the context requires.","Re-read the question before giving the final answer."],
 think:["Plan a trip: distance, fuel use, fuel price. What does it cost?"],
 qs:[["A phone plays 2 GB of video per hour. How much data do 3.5 hours use?",["7 GB","5.5 GB","1.75 GB","6 GB"],0,"2 × 3.5."],
  ["Tiles cover 0.25 m² each. How many tiles are needed for a 3 m × 2 m floor?",["24","6","12","1.5"],0,"6 ÷ 0.25."],
  ["A recipe needs 150 g of flour per person. Flour comes in 1 kg bags. How many bags for 15 people?",["3","2","2.25","15"],0,"2,250 g → round up to 3 bags."]]});

nxDeep("solve/l1",{
 sec:[["Where the method comes from",[
  "In 1945 the mathematician George Pólya published <i>How to Solve It</i>, describing four phases that good problem-solvers use: <b>understand the problem</b>, <b>devise a plan</b>, <b>carry out the plan</b>, and <b>look back</b>. The last phase — checking and reflecting — is the one students skip most, and the one that turns a solved problem into lasting skill.",
  nxTab(["Phase","Questions to ask"],[["Understand","What is unknown? What is given? Can I draw it?"],["Plan","Have I seen a similar problem? Can I work backwards, find a pattern, or try a simpler case?"],["Carry out","Am I checking each step?"],["Look back","Does the answer make sense? Can I check it another way? What did I learn?"]],"Pólya's four phases")]],
 ["Solved problems",[
  nxEg("Smallest common multiple","What is the smallest positive integer divisible by 2, 3, 4, 5 and 6?<br>Plan: it's the LCM. 4 = 2², 6 = 2 × 3 → LCM = 2² × 3 × 5 = <b>60</b>.<br>Look back: 60 ÷ 2, 3, 4, 5, 6 = 30, 20, 15, 12, 10 ✓"),
  nxEg("Sum and product","Find two numbers with sum 20 and product 96.<br>Let them be x and 20 − x: x(20 − x) = 96 → x² − 20x + 96 = 0 → (x − 8)(x − 12) = 0 → <b>8 and 12</b>.")]]],
 sum:["Pólya's phases: understand, plan, carry out, look back.","Draw a picture or list what's given and unknown.","Plans include patterns, simpler cases, working backwards and equations.","Check each step as you go.","Looking back builds lasting problem-solving skill."],
 think:["Which of Pólya's four phases do you usually skip? What would change if you didn't?"],
 qs:[["Two numbers have sum 15 and product 56. What are they?",["7 and 8","6 and 9","4 and 14","5 and 10"],0,"x² − 15x + 56 = (x − 7)(x − 8)."],
  ["What is Pólya's final phase?",["Look back","Guess","Memorise","Skip ahead"],0,"Checking and reflecting."],
  ["What is the smallest positive integer divisible by 4, 6 and 9?",["36","72","216","18"],0,"LCM(4, 6, 9) = 36."]]});

nxDeep("solve/l4",{
 sec:[["Solved problems",[
  nxEg("Estimating roots","√50 lies between √49 = 7 and √64 = 8, very close to 7 (it's about 7.07). Any choice above 8 can be eliminated immediately."),
  nxEg("“Which must be true?” by testing","If x < 0, which must be true? I. x² > 0 II. x³ < 0 III. x² > x.<br>Test x = −1: 1 > 0 ✓; −1 < 0 ✓; 1 > −1 ✓. Test x = −0.5: 0.25 > 0 ✓; −0.125 < 0 ✓; 0.25 > −0.5 ✓.<br>All three hold for every negative x (a square is positive, a cube keeps the sign), so <b>I, II and III</b>."),
  nxEg("Testing extremes","Claim: “x² > x for all x.” Test a value between 0 and 1: x = 0.5 gives 0.25 > 0.5 — false. One counterexample disproves an “always” claim.")]],
 ["Choosing test values",[
  nxUl(["Include <b>negatives</b>, <b>zero</b> and <b>fractions between 0 and 1</b> — they behave differently from large positive whole numbers.","Avoid 0 and 1 alone when testing equivalence, because they hide differences.","For “which must be true”, one counterexample eliminates a statement; for “which could be true”, one example is enough."]),
  nxKey("Estimation and smart test values often eliminate two or three choices before any algebra.")]]],
 sum:["Estimate to eliminate choices of the wrong size or sign.","Test negatives, zero and fractions as well as whole numbers.","One counterexample disproves an “always” statement.","For 0 < x < 1, powers shrink: x³ < x² < x < √x.","Use elimination even when you can't finish a problem."],
 think:["Find a counterexample to: “If a > b, then a² > b².”"],
 qs:[["√90 lies between which consecutive integers?",["9 and 10","8 and 9","10 and 11","44 and 46"],0,"81 < 90 < 100."],
  ["If 0 < x < 1, which is largest?",["√x","x","x²","x³"],0,"e.g. x = 0.25: √x = 0.5."],
  ["Which pair disproves “if a > b then a² > b²”?",["a = 1, b = −3","a = 3, b = 1","a = 5, b = 4","a = 2, b = 0"],0,"1 > −3 but 1 < 9."]]});

nxDeep("solve/l5",{
 sec:[["Solved problems",[
  nxEg("A repeating units digit","What is the units digit of 7²⁰²⁶?<br>Powers of 7 end in 7, 9, 3, 1, then repeat (a cycle of 4).<br>2026 = 4 × 506 + 2, so 7²⁰²⁶ ends like 7² → <b>9</b>."),
  nxEg("Working backwards","A number is doubled, then 5 is subtracted, then the result is divided by 3, giving 7. Find the number.<br>Undo in reverse order: 7 × 3 = 21 → 21 + 5 = 26 → 26 ÷ 2 = <b>13</b>."),
  nxEg("A growing pattern","1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9, 1 + 3 + 5 + 7 = 16… The sum of the first n odd numbers is <b>n²</b>. So the first 20 odd numbers add to 400.")]],
 ["When to use each strategy",[
  nxTab(["Problem clue","Strategy"],[["Very large exponents or many repetitions","Look for a cycle or pattern"],["The final result is given; the start is unknown","Work backwards"],["A sequence of figures or numbers","Make a table of small cases"]],"Pattern and backwards strategies"),
  nxMyth("“A pattern that works for three cases must work forever.” Patterns suggest answers; check them with more cases or an explanation. (For the odd numbers, an n × n square of dots grows by an L-shape of 2n + 1 dots.)")]]],
 sum:["Units digits of powers repeat in short cycles; use the remainder to find the position.","Work backwards by undoing operations in reverse order.","Build tables of small cases to find patterns.","Sum of the first n odd numbers = n².","Verify patterns before relying on them."],
 think:["What is the units digit of 2¹⁰⁰? Find the cycle first."],
 qs:[["What is the units digit of 3¹⁰?",["9","3","7","1"],0,"Cycle 3, 9, 7, 1; 10 = 4 × 2 + 2."],
  ["Add 4 to a number, then multiply by 3, to get 36. What is the number?",["8","12","32","9"],0,"36 ÷ 3 = 12; 12 − 4 = 8."],
  ["What is the sum of the first 15 odd numbers?",["225","210","240","256"],0,"15²."]]});

nxDeep("exp/l2",{
 sec:[["Solved problems",[
  nxEg("Simplifying roots","√72 = √(36 × 2) = <b>6√2</b>. ∛54 = ∛(27 × 2) = <b>3∛2</b>."),
  nxEg("Fractional powers","16^(3/4) = (⁴√16)³ = 2³ = <b>8</b>. 27^(−2/3) = 1 ÷ (∛27)² = 1 ÷ 9 = <b>1/9</b>."),
  nxEg("Estimating","√40 lies between 6 (√36) and 7 (√49), closer to 6: about <b>6.3</b> (6.32…)."),
  nxEg("Square roots and ±","x² = 49 has two solutions, <b>x = 7 or x = −7</b>. But √49 means only the positive root, 7.")]],
 ["The key link",[
  nxF("a^(m/n) = (ⁿ√a)ᵐ = ⁿ√(aᵐ)"),
  "The denominator of the fractional exponent is the root; the numerator is the power. Taking the root first usually keeps the numbers small.",
  nxKey("√ means the principal (non-negative) root; solving x² = k gives ±√k.")]]],
 sum:["Simplify roots by pulling out perfect-square (or perfect-cube) factors.","a^(1/n) = ⁿ√a; a^(m/n) = (ⁿ√a)ᵐ.","Negative exponents mean reciprocals.","Estimate roots between neighbouring perfect squares.","√k is non-negative; x² = k gives ±√k."],
 think:["Why is it easier to compute 32^(3/5) by taking the fifth root first?"],
 qs:[["What is 8^(2/3)?",["4","16/3","64","2"],0,"(∛8)² = 2² = 4."],
  ["Simplify √50.",["5√2","2√5","25√2","10√5"],0,"√(25 × 2)."],
  ["Solve x² = 49.",["x = ±7","x = 7","x = 24.5","x = −7"],0,"Two square roots."]]});

nxDeep("exp/l6",{
 sec:[["Why the rules must be true",[
  "Exponent rules aren't arbitrary — they're forced by patterns. Each step down in the exponent divides by the base:",
  nxTab(["Power of 2","Value"],[["2³","8"],["2²","4"],["2¹","2"],["2⁰","1"],["2⁻¹","1/2"],["2⁻²","1/4"]],"Keep halving"),
  "Continuing the pattern forces 2⁰ = 1 and 2⁻ⁿ = 1/2ⁿ. Similarly, x^(1/2) × x^(1/2) = x¹ = x, which forces x^(1/2) = √x."]],
 ["Solved problems",[
  nxEg("Negative exponents","4⁻² = 1/4² = <b>1/16</b>. (2/3)⁻² = (3/2)² = <b>9/4</b> — flip, then square."),
  nxEg("Zero exponents","5⁰ = 1, (x³)⁰ = 1 for x ≠ 0, (−7)⁰ = 1. (The expression 0⁰ is usually left undefined in algebra.)"),
  nxEg("Mixed","(x⁻² · x⁵)/x² = x^(−2 + 5 − 2) = <b>x</b>."),
  nxMyth("“A negative exponent makes the number negative.” 2⁻³ = 1/8, which is positive. A negative exponent means a reciprocal, not a negative value.")]]],
 sum:["The pattern of division forces a⁰ = 1 (a ≠ 0).","a⁻ⁿ = 1/aⁿ: a reciprocal, not a negative.","(a/b)⁻ⁿ = (b/a)ⁿ.","a^(1/n) = ⁿ√a because powers must multiply consistently.","Combine exponents by adding when multiplying the same base."],
 think:["Use the pattern 3³, 3², 3¹ … to explain why 3⁻² = 1/9."],
 qs:[["What is 4⁻²?",["1/16","−16","−8","1/8"],0,"1/4²."],
  ["What is (1/5)⁻¹?",["5","−5","1/5","−1/5"],0,"Flip the fraction."],
  ["Simplify (x³)⁰ for x ≠ 0.",["1","0","x³","x"],0,"Anything non-zero to the power 0 is 1."]]});

nxDeep("exp/l7",{
 sec:[["Solved problems",[
  nxEg("Simplify","√48 = √(16 × 3) = <b>4√3</b>."),
  nxEg("Add like radicals","2√12 + 3√27 = 2(2√3) + 3(3√3) = 4√3 + 9√3 = <b>13√3</b>."),
  nxEg("Multiply","(3√2)(5√6) = 15√12 = 15 × 2√3 = <b>30√3</b>."),
  nxEg("Rationalise","6/√3 = 6√3/3 = <b>2√3</b>.<br>With a sum: 1/(√5 − 2) — multiply by the conjugate (√5 + 2): (√5 + 2)/(5 − 4) = <b>√5 + 2</b>.")]],
 ["Common mistakes",[
  nxTab(["Wrong","Right"],[["√9 + √16 = √25 = 5","√9 + √16 = 3 + 4 = 7"],["√2 + √3 = √5","Unlike radicals don't combine"],["(√3)² = 9","(√3)² = 3"]],"Radical slips"),
  nxKey("Only like radicals add (same number under the root). Multiplication and division work freely: √a × √b = √(ab).")]]],
 sum:["Pull out perfect squares: √48 = 4√3.","Add or subtract only like radicals.","Multiply outside numbers together and inside numbers together.","Rationalise by multiplying by √ or by the conjugate.","√a + √b ≠ √(a + b)."],
 think:["Show with numbers that √(a + b) is not √a + √b."],
 qs:[["Simplify √75.",["5√3","3√5","25√3","15"],0,"√(25 × 3)."],
  ["What is √8 + √18?",["5√2","√26","2√2 + 3","6√2"],0,"2√2 + 3√2."],
  ["Rationalise 10/√5.",["2√5","10√5","√5/2","5√2"],0,"10√5/5."]]});
