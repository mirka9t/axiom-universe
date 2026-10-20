/* =====================================================================
   AXIOM NEXUS — Mathematics, further chapters (part 1)
   Foundations · Linear models · Equations & inequalities
   Every worked answer has been checked by substitution.
   ===================================================================== */
nxDeep("mfound/f1",{
 sec:[["Signed-number rules in one table",[
  nxTab(["Operation","Rule","Example"],[["Add, same signs","Add the sizes, keep the sign","−4 + (−6) = −10"],["Add, different signs","Subtract the sizes, keep the sign of the larger size","−9 + 4 = −5"],["Subtract","Add the opposite","3 − (−5) = 3 + 5 = 8"],["Multiply or divide, same signs","Positive result","(−6) × (−2) = 12"],["Multiply or divide, different signs","Negative result","−15 ÷ 3 = −5"],["Even power of a negative","Positive","(−3)² = 9"],["Odd power of a negative","Negative","(−2)³ = −8"]],"Signed numbers"),
  nxMyth("“−3² equals 9.” Exponents apply before the negative sign unless parentheses say otherwise: −3² = −(3²) = −9, while (−3)² = 9. Calculators follow the same rule, so type parentheses when you mean a negative base.")]],
 ["Worked examples",[
  nxEg("Order of operations with nested signs","Evaluate 18 − 3 × (2 − 5)² ÷ 9.<br>Parentheses: 2 − 5 = −3. Exponent: (−3)² = 9.<br>Multiply and divide left to right: 3 × 9 = 27, then 27 ÷ 9 = 3.<br>Subtract: 18 − 3 = <b>15</b>."),
  nxEg("Absolute values","Evaluate |−8 + 3| − |−2|.<br>Work inside each absolute value first: |−5| − |−2| = 5 − 2 = <b>3</b>.<br>Note: |−8 + 3| is not |−8| + |3| = 11. Absolute value applies to the result of the expression inside."),
  nxEg("Ordering negative fractions","Order −3/4, −0.7 and −2/3 from least to greatest.<br>Convert: −0.75, −0.7, −0.666…<br>On a number line, the most negative is farthest left: <b>−3/4 < −0.7 < −2/3</b>.")]],
 ["Distance on a number line",[
  "The distance between two numbers a and b is <b>|a − b|</b> — the order doesn't matter. The distance between −4 and 7 is |−4 − 7| = |−11| = 11, the same as |7 − (−4)| = 11. This idea returns in absolute-value equations: |x − 3| = 5 means “x is 5 units from 3”, so x = −2 or x = 8.",
  nxTab(["Mistake","Correct"],[["12 ÷ 2 × 3 = 2 (multiplying first)","12 ÷ 2 × 3 = 6 × 3 = 18 (left to right)"],["5 − (−2) = 3","5 − (−2) = 7"],["−2 > −1 because 2 > 1","−2 < −1: it lies farther left"],["|x| = −4 has solutions ±4","No solution: a distance can't be negative"]],"Common mistakes")]]],
 sum:["Numbers increase to the right on a number line; absolute value is distance from zero.",
  "Subtracting means adding the opposite; same signs multiply to positive, different signs to negative.",
  "Order of operations: grouping, exponents, then × and ÷ left to right, then + and − left to right.",
  "−3² = −9 but (−3)² = 9; write parentheses around negative bases.",
  "Distance between a and b is |a − b|."],
 think:["Why must multiplication and division be done left to right instead of multiplication first?","Explain to a friend why −2 is greater than −5 using a temperature example."],
 qs:[["Evaluate 20 − 4 × 3 + 6 ÷ 2.",["11","27","5","24"],0,"20 − 12 + 3 = 11."],
  ["What is the distance between −6 and 2 on a number line?",["8","4","−8","12"],0,"|−6 − 2| = 8."],
  ["Which is greatest?",["−0.4","−1/2","−3/5","−0.45"],0,"−0.4 is closest to zero, so it is greatest."]]});

nxDeep("mfound/f2",{
 sec:[["Percent change, increase and decrease",[
  nxF("percent change = (new − old) ÷ old × 100%<br>increase by r%: new = old × (1 + r)    decrease by r%: new = old × (1 − r)"),
  nxEg("Percent change","A price rises from 250,000 sum to 300,000 sum.<br>Change = 50,000; percent change = 50,000 ÷ 250,000 × 100% = <b>20%</b> increase.<br>Always divide by the <b>original</b> value."),
  nxEg("Successive changes don't simply add","A price rises 20%, then falls 20%.<br>Multipliers: 1.20 × 0.80 = 0.96 → the final price is <b>4% lower</b> than the original, not unchanged."),
  nxEg("Reverse percent","After a 25% discount, a jacket costs 60,000 sum. What was the original price?<br>60,000 = original × 0.75 → original = 60,000 ÷ 0.75 = <b>80,000 sum</b>.<br>Trap: adding 25% of 60,000 gives 75,000 — wrong, because the 25% was taken from the original price.")]],
 ["Ratios in practice",[
  "A ratio a : b compares <b>parts</b>. The whole has a + b parts, so the fraction of the whole in the first part is a ÷ (a + b).",
  nxEg("Sharing in a ratio","Share 120 in the ratio 3 : 5.<br>Total parts = 8; one part = 120 ÷ 8 = 15.<br>Shares: 3 × 15 = <b>45</b> and 5 × 15 = <b>75</b>. Check: 45 + 75 = 120 ✓<br>The first share is 3/8 of the whole (part-to-whole), even though the ratio is 3 : 5 (part-to-part)."),
  nxEg("Fraction operations","2/3 + 3/4 = 8/12 + 9/12 = <b>17/12</b>.<br>(2/3) ÷ (4/9) = 2/3 × 9/4 = 18/12 = <b>3/2</b>.")]],
 ["Common mistakes",[
  nxTab(["Mistake","Correct thinking"],[["2/3 + 1/4 = 3/7","Find a common denominator: 8/12 + 3/12 = 11/12"],["“Up 50%, then down 50% returns to the start”","1.5 × 0.5 = 0.75 → 25% lower"],["Percent change divided by the new value","Always divide by the original value"],["Ratio 2 : 3 means the first part is 2/3 of the whole","It is 2/5 of the whole"]],"Watch out for")]]],
 sum:["a/b means a ÷ b; equivalent fractions name the same value.",
  "Add fractions with a common denominator; divide by multiplying by the reciprocal.",
  "Percent change = (new − old) ÷ old; use multipliers 1 ± r for increases and decreases.",
  "Successive percent changes multiply; reverse percents divide by the multiplier.",
  "A ratio a : b splits a whole into a + b parts."],
 think:["A shop says “40% off, then a further 20% off”. Is that the same as 60% off? Work it out.","Where do you see ratios in recipes or maps?"],
 qs:[["30 is what percent of 120?",["25%","4%","40%","30%"],0,"30 ÷ 120 = 0.25."],
  ["After a 10% discount a book costs 72,000 sum. What was the original price?",["80,000 sum","79,200 sum","64,800 sum","82,000 sum"],0,"72,000 ÷ 0.9 = 80,000."],
  ["Share 84 in the ratio 2 : 5. What is the larger share?",["60","24","42","56"],0,"One part = 84 ÷ 7 = 12; 5 × 12 = 60."]]});

nxDeep("mfound/f3",{
 sec:[["Simplifying expressions",[
  "To simplify, distribute and then combine like terms (terms with the same variable raised to the same power).",
  nxEg("Distribute, then combine","Simplify 3(2x − 4) − 2(x + 1).<br>Distribute: 6x − 12 − 2x − 2. (The −2 multiplies both terms inside: −2 × x and −2 × 1.)<br>Combine: (6x − 2x) + (−12 − 2) = <b>4x − 14</b>.<br>Check with x = 1: original 3(−2) − 2(2) = −10; simplified 4 − 14 = −10 ✓")]],
 ["Equations with fractions",[
  "Clear fractions by multiplying every term on both sides by the least common denominator.",
  nxEg("Clearing denominators","Solve x/3 + x/4 = 7.<br>Multiply every term by 12: 4x + 3x = 84 → 7x = 84 → <b>x = 12</b>.<br>Check: 12/3 + 12/4 = 4 + 3 = 7 ✓"),
  nxKey("Multiplying both sides by the same nonzero number keeps the equation balanced — and turns fractions into whole numbers.")]],
 ["Translating words into algebra",[
  nxTab(["Words","Algebra"],[["the sum of x and 7","x + 7"],["three times the sum of a number and 2","3(n + 2)"],["five less than twice a number","2n − 5"],["a number divided by 5, increased by 1","n/5 + 1"],["is, equals, results in","="],["at least","≥"],["at most, no more than","≤"]],"Translation table"),
  nxEg("A real equation","A phone plan costs $15 per month plus $0.10 per text message. Last month's bill was $23.40. How many texts were sent?<br>Let t = number of texts: 15 + 0.10t = 23.40.<br>Subtract 15: 0.10t = 8.40. Divide by 0.10: <b>t = 84</b> texts.<br>Check: 15 + 8.40 = 23.40 ✓")]]],
 sum:["Expressions combine terms; equations claim two expressions are equal.",
  "Substitute with parentheses: if x = −2, x² = 4 but −x² = −4.",
  "Distribute carefully (including negative signs), then combine like terms.",
  "Clear fractions by multiplying every term by the least common denominator.",
  "Translate words carefully: “less than” reverses order; define the variable first."],
 think:["Write your own word problem that leads to the equation 4x + 10 = 50.","Why is it important to check solutions by substituting into the original equation?"],
 qs:[["Simplify 5(x − 2) − 3x.",["2x − 10","2x − 2","8x − 10","2x + 10"],0,"5x − 10 − 3x = 2x − 10."],
  ["Solve x/2 + 3 = 11.",["16","4","7","28"],0,"x/2 = 8, so x = 16."],
  ["Seven more than three times a number is 31. What is the number?",["8","12","38/3","24"],0,"3n + 7 = 31 → 3n = 24 → n = 8."]]});

nxDeep("linmod/m1",{
 sec:[["Slope from tables and real contexts",[
  nxEg("From a table","x: 2, 5, 8 · y: 7, 13, 19.<br>Δx = 3 each time; Δy = 6 each time → constant rate, so the relationship is linear.<br>Slope = 6 ÷ 3 = <b>2</b>."),
  nxEg("With negative coordinates","Points (−2, 5) and (3, −5).<br>Slope = (−5 − 5) ÷ (3 − (−2)) = −10 ÷ 5 = <b>−2</b>.<br>Careful: 3 − (−2) = 5, not 1."),
  nxEg("Slope with units","A taxi fare is 5,000 sum at 0 km and 35,000 sum at 10 km, rising steadily.<br>Slope = (35,000 − 5,000) ÷ (10 − 0) = <b>3,000 sum per km</b> — the cost of each extra kilometre.")]],
 ["Parallel and perpendicular lines",[
  "<b>Parallel</b> lines have <b>equal</b> slopes. <b>Perpendicular</b> lines have slopes that are <b>negative reciprocals</b>: their product is −1 (unless one line is vertical and the other horizontal).",
  nxTab(["Slope of a line","Parallel slope","Perpendicular slope"],[["2/3","2/3","−3/2"],["−4","−4","1/4"],["1","1","−1"],["0 (horizontal)","0","undefined (vertical)"]],"Related slopes"),
  nxMyth("“A perpendicular slope is just the negative.” It is the negative <b>reciprocal</b>: perpendicular to 3 is −1/3, not −3.")]],
 ["Common mistakes",[
  nxTab(["Mistake","Fix"],[["Computing Δx ÷ Δy","Slope is rise over run: Δy ÷ Δx"],["Subtracting in different orders","Use (y₂ − y₁) and (x₂ − x₁) with the same point first"],["Calling a vertical line's slope 0","Vertical: undefined; horizontal: 0"],["Assuming a curve has one slope","Check for constant differences first"]],"Slope errors")]]],
 sum:["Slope m = Δy ÷ Δx is a constant rate with units of y per unit of x.",
  "Positive slopes rise, negative slopes fall; horizontal = 0, vertical = undefined.",
  "Equal x-steps with equal y-changes in a table indicate a linear relationship.",
  "Parallel lines share slopes; perpendicular slopes are negative reciprocals.",
  "Keep subtraction order consistent and watch double negatives."],
 think:["Find something in daily life that changes at a constant rate. What are the slope's units?","Why does a vertical line have an undefined slope?"],
 qs:[["What is the slope through (−1, 2) and (3, 10)?",["2","1/2","3","8"],0,"(10 − 2) ÷ (3 − (−1)) = 8 ÷ 4 = 2."],
  ["A line has slope −4. What is the slope of a line perpendicular to it?",["1/4","−1/4","4","−4"],0,"Negative reciprocal of −4."],
  ["Which table could represent a linear relationship?",["x: 0, 1, 2; y: 3, 7, 11","x: 0, 1, 2; y: 1, 2, 4","x: 0, 1, 2; y: 5, 5, 7","x: 0, 1, 2; y: 1, 4, 9"],0,"Each step adds 4."]]});

nxDeep("linmod/m2",{
 sec:[["Writing a line from two points",[
  nxEg("Two points to an equation","Find the line through (2, 5) and (6, 13).<br>Slope m = (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.<br>Substitute a point into y = mx + b: 5 = 2(2) + b → b = 1.<br>Equation: <b>y = 2x + 1</b>. Check with (6, 13): 2(6) + 1 = 13 ✓"),
  nxEg("Standard form to slope-intercept","Rewrite 3x + 4y = 24.<br>4y = −3x + 24 → <b>y = −3/4 x + 6</b>.<br>Slope −3/4; y-intercept 6; x-intercept: set y = 0 → 3x = 24 → x = 8.")]],
 ["Reading m and b in SAT questions",[
  "Many SAT questions give a model and ask what a number <b>means</b>. Always answer in context, with units:",
  nxTab(["Model","Question","Interpretation"],[["C = 45h + 120 (cost of hiring a van for h hours)","What does 45 represent?","The cost increases by $45 for each additional hour"],["C = 45h + 120","What does 120 represent?","A fixed fee of $120 (the cost when h = 0)"],["B = 600 − 25w (money left after w weeks)","What does 25 represent?","The balance decreases by 25 per week"],["B = 600 − 25w","When is the money gone?","600 − 25w = 0 → w = 24 weeks"]],"Interpreting linear models"),
  nxEg("A burning candle","A 30 cm candle burns 1.5 cm per hour. Height: h = 30 − 1.5t.<br>Slope −1.5 cm per hour; intercept 30 cm (starting height).<br>Burns out when 30 − 1.5t = 0 → t = <b>20 hours</b>. For t > 20 the model gives negative heights — outside its domain.")]]],
 sum:["y = mx + b: m is the rate of change, b is the value when x = 0.",
  "From two points: compute m, then substitute a point to find b.",
  "Rearrange standard form ax + by = c into slope-intercept form when needed.",
  "Interpret coefficients in context with units: rate per unit, starting value.",
  "Models have domains: outside them, predictions may be meaningless."],
 think:["Create a linear model for your phone's battery draining during a video. What are m and b?","Why might a model's y-intercept have no real meaning?"],
 qs:[["Which line has slope 4 and passes through (0, −3)?",["y = 4x − 3","y = −3x + 4","y = 4x + 3","y = −4x − 3"],0,"m = 4, b = −3."],
  ["What is the x-intercept of 2x + 5y = 20?",["10","4","20","5"],0,"Set y = 0: 2x = 20 → x = 10."],
  ["In S = 1,200 − 80m, what does 80 represent?",["The amount S decreases each unit of m","The starting value","The final value","The number of units"],0,"It's the rate of decrease per unit of m."]]});

nxDeep("linmod/m3",{
 sec:[["Feasible regions from constraints",[
  "Real decisions often involve several constraints at once. Each becomes an inequality, and the points that satisfy all of them form the <b>feasible region</b>.",
  nxEg("Planning study hours","Amir wants at least 10 hours of practice this week, splitting time between maths (x hours) and reading (y hours), with no more than 6 hours of reading.<br>Constraints: x + y ≥ 10, y ≤ 6, x ≥ 0, y ≥ 0.<br>Is (5, 4) feasible? 5 + 4 = 9 < 10 → <b>no</b>.<br>Is (5, 5) feasible? 10 ≥ 10 ✓ and 5 ≤ 6 ✓ → <b>yes</b>.<br>Is (3, 7)? 10 ≥ 10 ✓ but 7 > 6 → no.")]],
 ["Break-even analysis",[
  nxEg("When does a business start to profit?","A student sells handmade bracelets for $15 each. Materials cost $7 per bracelet, plus $2,000 for equipment.<br>Revenue R = 15x; cost C = 2,000 + 7x.<br>Break-even: 15x = 2,000 + 7x → 8x = 2,000 → <b>x = 250</b> bracelets.<br>Profit P = R − C = 8x − 2,000: negative below 250, positive above.<br>Each bracelet beyond 250 adds $8 of profit — the difference in slopes."),
  nxKey("Where two linear models cross, the quantities are equal. To the left and right, the one with the larger slope eventually wins.")]],
 ["Choosing between plans",[
  nxTab(["Visits per month","Gym A: 40 + 5v","Gym B: 25 + 8v","Cheaper"],[["3","55","49","B"],["5","65","65","Equal"],["8","80","89","A"]],"Comparing two plans"),
  "Setting 40 + 5v = 25 + 8v gives 15 = 3v → v = 5. Below 5 visits, Gym B is cheaper; above 5, Gym A. Always test a value on each side of the intersection."]]],
 sum:["Two linear models can be compared by slope, starting value and intersection.",
  "Set models equal to find a break-even point; test values on each side.",
  "Constraints become inequalities; feasible points satisfy all of them.",
  "Whole-number contexts (tickets, people) require rounding to feasible values.",
  "Profit = revenue − cost; the slope difference shows profit per extra unit."],
 think:["Compare two mobile data plans available where you live. Where do they break even?","Why do you round down when a budget limits the number of tickets?"],
 qs:[["Gym A costs 40 + 5v, Gym B costs 25 + 8v. At how many visits are they equal?",["5","3","15","8"],0,"3v = 15 → v = 5."],
  ["Items cost $7 each and you have at most $50. What is the greatest number you can buy?",["7","8","6","50"],0,"7n ≤ 50 → n ≤ 7.14…, so 7."],
  ["Revenue R = 12x and cost C = 600 + 4x. What is the break-even quantity?",["75","50","150","600"],0,"8x = 600 → x = 75."]]});

nxDeep("eqx/e1",{
 sec:[["Parentheses and fractions",[
  nxEg("Distributing negatives","Solve 3(x − 4) − 2(x + 1) = 5.<br>3x − 12 − 2x − 2 = 5 → x − 14 = 5 → <b>x = 19</b>.<br>Check: 3(15) − 2(20) = 45 − 40 = 5 ✓"),
  nxEg("Fractions on both sides","Solve (2x + 1)/3 = (x − 2)/2.<br>Multiply both sides by 6: 2(2x + 1) = 3(x − 2) → 4x + 2 = 3x − 6 → <b>x = −8</b>.<br>Check: (−16 + 1)/3 = −5 and (−8 − 2)/2 = −5 ✓")]],
 ["Solving for a variable in a formula",[
  "Formulas can be rearranged with the same balance rules. Treat the other letters as if they were numbers.",
  nxEg("Rearranging formulas","Trapezoid area A = ½h(b₁ + b₂). Solve for h: multiply by 2 → 2A = h(b₁ + b₂) → <b>h = 2A ÷ (b₁ + b₂)</b>.<br>Temperature F = (9/5)C + 32. Solve for C: F − 32 = (9/5)C → <b>C = (5/9)(F − 32)</b>.<br>Perimeter P = 2l + 2w. Solve for w: <b>w = (P − 2l) ÷ 2</b>.")]],
 ["Special cases the SAT loves",[
  "A linear equation can have one solution, no solution or infinitely many. Compare the two sides after simplifying:",
  nxTab(["After simplifying","Number of solutions","Example"],[["Different coefficients of x","Exactly one","3x + 1 = x + 7 → x = 3"],["Same x-coefficients, different constants","None","2x + 5 = 2x + 1 → 5 = 1, false"],["Identical sides","Infinitely many","2(x + 3) = 2x + 6 → 6 = 6, true"]],"Solution counts"),
  nxEg("Finding k","For what value of k does 3(x + k) = 3x + 12 have infinitely many solutions?<br>Left side: 3x + 3k. For the sides to be identical, 3k = 12 → <b>k = 4</b>.<br>Any other k makes the constants different, giving no solution.")]]],
 sum:["Collect variable terms on one side, constants on the other, then divide.",
  "Distribute negatives carefully; clear fractions by multiplying by a common denominator.",
  "Rearrange formulas by treating other letters as numbers.",
  "Same coefficients + different constants → no solution; identical sides → infinitely many.",
  "Always check by substituting into the original equation."],
 think:["Write an equation with no solution and one with infinitely many. Explain the difference.","Rearrange the formula for the area of a circle to solve for r."],
 qs:[["Solve 2(x + 3) = 5x − 9.",["5","1","−5","3"],0,"2x + 6 = 5x − 9 → 15 = 3x → x = 5."],
  ["For what value of c does 6x + c = 2(3x + 4) have infinitely many solutions?",["8","4","6","2"],0,"2(3x + 4) = 6x + 8, so c must be 8."],
  ["Solve P = 2l + 2w for w.",["w = (P − 2l) ÷ 2","w = P − 2l","w = P ÷ 2 − l²","w = 2P − l"],0,"Subtract 2l, then divide by 2."]]});

nxDeep("eqx/e2",{
 sec:[["Compound inequalities",[
  "An “and” inequality like −3 < 2x + 1 ≤ 9 can be solved all at once by applying each step to all three parts.",
  nxEg("Solving a compound inequality","−3 < 2x + 1 ≤ 9.<br>Subtract 1 from all parts: −4 < 2x ≤ 8.<br>Divide by 2: <b>−2 < x ≤ 4</b>.<br>On a number line: an open circle at −2, a filled circle at 4, shaded between."),
  "An “or” inequality (x < −1 or x ≥ 3) describes two separate pieces of the number line."]],
 ["Absolute-value inequalities",[
  "Think in distances. |x − a| < d means “x is less than d units from a” — a single interval. |x − a| > d means “more than d units away” — two rays.",
  nxEg("Two types","|x − 3| < 5: within 5 of 3 → <b>−2 < x < 8</b>.<br>|x + 1| ≥ 4: at least 4 from −1 → <b>x ≤ −5 or x ≥ 3</b>.<br>(|x + 1| = |x − (−1)|, so the centre is −1.)")]],
 ["Inequalities in word problems",[
  nxEg("Taxi budget","A taxi charges 6,000 sum plus 2,500 sum per km. You have 40,000 sum. How far can you travel?<br>6,000 + 2,500d ≤ 40,000 → 2,500d ≤ 34,000 → <b>d ≤ 13.6 km</b>."),
  nxTab(["Phrase","Symbol"],[["at least, no less than, minimum","≥"],["at most, no more than, maximum","≤"],["more than, exceeds",">"],["fewer than, below","<"]],"Inequality phrases"),
  nxKey("When you multiply or divide by a negative, flip the inequality. Then test a value to make sure the direction is right.")]]],
 sum:["< and > exclude the endpoint (open circle); ≤ and ≥ include it (filled circle).",
  "Multiplying or dividing by a negative reverses the inequality.",
  "Compound “and” inequalities are solved on all three parts at once.",
  "|x − a| < d is one interval; |x − a| > d is two rays.",
  "Translate “at least” as ≥ and “at most” as ≤."],
 think:["Why does dividing by a negative number reverse an inequality? Try it with −2 < 4.","Describe |x − 10| ≤ 2 in words."],
 qs:[["Solve 5 − 2x > 11.",["x < −3","x > −3","x < 3","x > 3"],0,"−2x > 6 → divide by −2 and flip: x < −3."],
  ["Which describes |x − 2| ≤ 3?",["−1 ≤ x ≤ 5","x ≤ −1 or x ≥ 5","−5 ≤ x ≤ 1","x ≤ 5"],0,"Within 3 units of 2."],
  ["How many integers satisfy −2 < x ≤ 3?",["5","6","4","3"],0,"−1, 0, 1, 2, 3."]]});

nxDeep("eqx/e3",{
 sec:[["Elimination, step by step",[
  nxEg("Scaling one equation","Solve 2x + 3y = 13 and 4x − y = 5.<br>Multiply the second equation by 3: 12x − 3y = 15.<br>Add to the first: 14x = 28 → x = 2.<br>Substitute: 4(2) − y = 5 → y = 3.<br>Solution <b>(2, 3)</b>. Check in the first: 2(2) + 3(3) = 13 ✓")]],
 ["Systems in context",[
  nxEg("Ticket sales","A school sells 50 tickets: adults pay $12 and children $7. Total revenue is $475. How many of each?<br>a + c = 50 and 12a + 7c = 475.<br>Substitute c = 50 − a: 12a + 7(50 − a) = 475 → 5a + 350 = 475 → a = 25, so c = 25.<br><b>25 adult and 25 child tickets.</b> Check: 300 + 175 = 475 ✓")]],
 ["Counting solutions from coefficients",[
  "For a₁x + b₁y = c₁ and a₂x + b₂y = c₂:",
  nxTab(["Condition","Lines","Solutions"],[["a₁/a₂ ≠ b₁/b₂","Different slopes, intersect","Exactly one"],["a₁/a₂ = b₁/b₂ ≠ c₁/c₂","Parallel, different lines","None"],["a₁/a₂ = b₁/b₂ = c₁/c₂","The same line","Infinitely many"]],"Number of solutions"),
  nxEg("Finding k for no solution","For what k does kx + 3y = 6 and 4x + 6y = 5 have no solution?<br>Need equal slopes: k/4 = 3/6 → <b>k = 2</b>.<br>Check the constants: 6/5 ≠ 1/2, so the lines are parallel and distinct ✓"),
  nxKey("A system's solution is the point both equations agree on. Parallel lines never agree; identical lines always do.")]]],
 sum:["A system's solution satisfies every equation — the intersection of their graphs.",
  "Substitution suits isolated variables; elimination suits matching coefficients.",
  "Scale an equation to make a variable cancel, then substitute back.",
  "Compare coefficient ratios to count solutions: one, none or infinitely many.",
  "Check solutions in both original equations and in the context."],
 think:["Write a real problem about prices that leads to a system of two equations.","Why do parallel lines produce “no solution”?"],
 qs:[["Solve x + y = 10 and x − y = 4. What is x?",["7","3","6","14"],0,"Adding: 2x = 14 → x = 7."],
  ["For what k does 6x + ky = 3 and 2x + 3y = 7 have no solution?",["9","3","2","6"],0,"6/2 = k/3 → k = 9; 3/7 ≠ 3, so no solution."],
  ["Pens cost $2 and notebooks $5. Ten items cost $32. How many notebooks?",["4","6","5","3"],0,"p + n = 10, 2p + 5n = 32 → 2(10 − n) + 5n = 32 → 3n = 12 → n = 4."]]});
