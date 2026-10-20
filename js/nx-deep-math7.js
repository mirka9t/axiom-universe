/* =====================================================================
   AXIOM NEXUS — Mathematics, further practice (part 7)
   Numbers · GCF & LCM · Fractions & everyday percents
   Each lesson gains solved SAT-style problems, the mistakes to avoid,
   a summary and checks. All answers verified.
   ===================================================================== */
nxDeep("nums/l3",{
 sec:[["Solved problems",[
  nxEg("Several signs at once","Evaluate −7 − (−12) + (−3) × 4.<br>Multiply first: (−3) × 4 = −12.<br>Then left to right: −7 + 12 − 12 = <b>−7</b>."),
  nxEg("Temperature changes","At 6 a.m. it is −8 °C. By noon it rises 15 °C, then falls 11 °C by midnight.<br>−8 + 15 = 7 °C at noon; 7 − 11 = <b>−4 °C</b> at midnight."),
  nxEg("Powers of negatives","(−2)⁴ = 16 (an even number of negative factors). −2⁴ = −16 (the power applies to 2 only). (−1)⁹⁹ = −1 because 99 is odd.")]],
 ["Common mistakes",[
  nxTab(["Wrong","Right","Why"],[["−5 − 3 = −2","−5 − 3 = −8","Moving further left on the number line"],["(−3)(−4) = −12","(−3)(−4) = 12","Same signs multiply to a positive"],["−6 ÷ (−2) = −3","−6 ÷ (−2) = 3","Same signs divide to a positive"],["−(−9) = −9","−(−9) = 9","The opposite of −9 is 9"]],"Sign errors")]]],
 sum:["Subtracting a negative is adding a positive.","Same signs multiply or divide to a positive; different signs to a negative.","An even number of negative factors gives a positive product.","−a² means −(a²); write (−a)² for a negative base.","Check sign answers with a number line or a quick estimate."],
 think:["Explain why (−1) × (−1) = 1 using a pattern: 3 × (−1), 2 × (−1), 1 × (−1), 0 × (−1)…"],
 qs:[["Evaluate (−4)(3) − (−10).",["−2","−22","2","22"],0,"−12 + 10 = −2."],
  ["What is −15 + 9?",["−6","6","−24","24"],0,"Different signs: subtract sizes, keep the larger's sign."],
  ["What is (−1)¹⁰⁰?",["1","−1","100","−100"],0,"An even power of −1 is 1."]]});

nxDeep("nums/l6",{
 sec:[["Mental-maths shortcuts, solved",[
  nxEg("Multiplying by 25","48 × 25 = 48 × 100 ÷ 4 = 4,800 ÷ 4 = <b>1,200</b>."),
  nxEg("Multiplying by 99","99 × 37 = 100 × 37 − 37 = 3,700 − 37 = <b>3,663</b>."),
  nxEg("Building percents","15% of 80 = 10% (8) + 5% (4) = <b>12</b>."),
  nxEg("Estimating to check","4.97 × 19.8 ≈ 5 × 20 = 100. The exact answer, 98.406, is close — so a choice of 9.84 or 984 can be eliminated at once.")]],
 ["Divisibility rules",[
  nxTab(["Divisible by","Rule","Example"],[["2","Last digit even","3,458 ✓"],["3","Digit sum divisible by 3","7,452: 7+4+5+2 = 18 ✓"],["4","Last two digits divisible by 4","1,316: 16 ✓"],["5","Ends in 0 or 5","2,045 ✓"],["6","Divisible by both 2 and 3","7,452 ✓"],["9","Digit sum divisible by 9","7,452: 18 ✓"],["10","Ends in 0","930 ✓"]],"Quick divisibility tests"),
  nxKey("Estimate first, calculate second. A quick estimate catches misplaced decimal points and wrong operations instantly.")]]],
 sum:["× 25 = × 100 ÷ 4; × 99 = × 100 − one copy.","Build percents from 10%, 5% and 1%.","Round to friendly numbers to estimate and check answers.","Divisibility rules for 2, 3, 4, 5, 6, 9 and 10 save time.","Estimation eliminates choices with the wrong size or sign."],
 think:["Invent your own shortcut for multiplying by 11. Test it on 23 × 11 and 47 × 11."],
 qs:[["What is 32 × 25?",["800","750","640","825"],0,"32 × 100 ÷ 4 = 800."],
  ["What is 101 × 23?",["2,323","2,300","2,423","2,233"],0,"2,300 + 23."],
  ["Is 7,452 divisible by 9?",["Yes — its digit sum is 18","No — it is even","No — it ends in 2","Only by 3"],0,"18 is divisible by 9."]]});

nxDeep("nums/l9",{
 sec:[["Solved comparisons",[
  nxEg("Mixed forms","Order 0.6, 5/8, 0.58 and 3/5 from least to greatest.<br>Convert: 0.6, 0.625, 0.58, 0.6.<br>Order: <b>0.58 < 0.6 = 3/5 < 5/8</b>. (0.6 and 3/5 are equal.)"),
  nxEg("Cross-multiplying","Which is larger, 7/9 or 11/14?<br>Compare 7 × 14 = 98 with 9 × 11 = 99. Since 98 < 99, <b>7/9 < 11/14</b>."),
  nxEg("Negative decimals","−2.5 or −2.45? −2.5 is further left on the number line, so <b>−2.5 < −2.45</b>.")]],
 ["Benchmarks",[
  "Comparing with familiar values often avoids calculation: 5/11 is a little less than 1/2 (5.5/11), while 6/11 is a little more. 99/100 is just under 1; 101/100 is just over.",
  nxMyth("“0.45 is bigger than 0.5 because 45 is bigger than 5.” Compare place by place: 0.45 = 0.45 and 0.5 = 0.50. Since 45 hundredths < 50 hundredths, 0.45 < 0.5.")]]],
 sum:["Convert everything to one form (decimals) before ordering.","Compare decimals place by place; add trailing zeros to line them up.","Cross-multiply to compare two positive fractions.","For negatives, the number further from zero is smaller.","Benchmarks like 1/2 and 1 speed up comparisons."],
 think:["Which is larger, 13/27 or 1/2? Answer without a calculator and explain."],
 qs:[["Which is greatest?",["5/7","0.7","0.69","2/3"],0,"5/7 ≈ 0.714."],
  ["Which statement is true?",["−1/3 < −0.3","−1/3 > −0.3","−1/3 = −0.3","They can't be compared"],0,"−0.333… is further left."],
  ["Order 3/4, 0.7 and 7/10 from least to greatest.",["0.7 = 7/10 < 3/4","3/4 < 0.7 < 7/10","7/10 < 0.7 < 3/4","0.7 < 3/4 < 7/10"],0,"0.7 and 7/10 are equal; 3/4 = 0.75."]]});

nxDeep("gcf/l4",{
 sec:[["Solved problems",[
  nxEg("Using the GCF","LCM(12, 18) = 12 × 18 ÷ GCF(12, 18) = 216 ÷ 6 = <b>36</b>."),
  nxEg("Buses leaving together","Bus A leaves every 12 minutes and bus B every 18 minutes. Both leave at 8:00. When do they next leave together?<br>LCM(12, 18) = 36 → <b>8:36</b>."),
  nxEg("Three numbers","LCM(4, 6, 10): 4 = 2², 6 = 2 × 3, 10 = 2 × 5. Take the highest power of each prime: 2² × 3 × 5 = <b>60</b>.")]],
 ["Common mistakes",[
  nxMyth("“The LCM is just the product.” Multiplying gives a common multiple, but not always the least: 12 × 18 = 216, while the LCM is 36. The product equals the LCM only when the numbers share no common factor."),
  nxKey("GCF answers “largest equal groups” questions; LCM answers “when do they meet again” questions.")]]],
 sum:["The LCM is the smallest number both divide into.","Methods: list multiples, prime factorisation (highest powers) or a × b ÷ GCF.","For several numbers, take the highest power of every prime that appears.","Repeating-event problems (“together again”) use the LCM.","The product is the LCM only for numbers with no common factor."],
 think:["Two lighthouses flash every 15 s and 20 s. If they flash together now, how many times will they flash together in 10 minutes?"],
 qs:[["What is LCM(8, 12)?",["24","96","4","48"],0,"8 × 12 ÷ GCF 4 = 24."],
  ["Lights flash every 6 s and every 8 s. They flash together now. When next?",["After 24 s","After 48 s","After 14 s","After 2 s"],0,"LCM(6, 8) = 24."],
  ["What is LCM(9, 15)?",["45","135","3","30"],0,"9 × 15 ÷ 3 = 45."]]});

nxDeep("gcf/l7",{
 sec:[["Solved problems",[
  nxEg("Simplifying in one step","Simplify 84/126. GCF(84, 126) = 42, so 84/126 = <b>2/3</b>."),
  nxEg("Adding with the least common denominator","5/12 + 7/18. LCD = LCM(12, 18) = 36.<br>5/12 = 15/36 and 7/18 = 14/36, so the sum is <b>29/36</b>."),
  nxEg("Algebraic fractions","3/(4x) + 5/(6x). LCD = 12x.<br>9/(12x) + 10/(12x) = <b>19/(12x)</b>."),
  nxEg("Cancelling common factors","(6x²)/(9x) = (3x · 2x)/(3x · 3) = <b>2x/3</b> (for x ≠ 0).")]],
 ["Why the LCD matters",[
  "Any common denominator works, but the least one keeps numbers small and avoids simplifying at the end. 5/12 + 7/18 with denominator 216 gives 90/216 + 84/216 = 174/216 — which still simplifies to 29/36.",
  nxMyth("“You can cancel the x's in (x + 3)/x.” You can only cancel common <b>factors</b> of the whole numerator and denominator. Here x is a term in the numerator, not a factor.")]]],
 sum:["Simplify by dividing top and bottom by their GCF.","Add or subtract with the LCD = LCM of the denominators.","The same rules apply to algebraic fractions.","Cancel factors, never terms.","State restrictions (x ≠ 0) when a variable is in a denominator."],
 think:["Why does using the LCD instead of any common denominator save work?"],
 qs:[["Simplify 45/60.",["3/4","9/12","15/20","4/5"],0,"GCF 15."],
  ["What is 1/6 + 3/8?",["13/24","4/14","1/2","4/24"],0,"4/24 + 9/24."],
  ["What is the LCD of 1/10 and 1/15?",["30","150","5","60"],0,"LCM(10, 15) = 30."]]});

nxDeep("frac/l1",{
 sec:[["Solved problems",[
  nxEg("Improper fractions and mixed numbers","7/4 = 7 ÷ 4 = 1.75 = <b>1¾</b>. Going back: 1¾ = (4 + 3)/4 = 7/4."),
  nxEg("Dividing fractions","(3/4) ÷ (9/10) = 3/4 × 10/9 = 30/36 = <b>5/6</b>."),
  nxEg("Sharing","Six friends share 3/4 of a pizza equally. Each gets (3/4) ÷ 6 = 3/24 = <b>1/8</b> of the whole pizza."),
  nxEg("A complex fraction","(1/2 + 1/3) ÷ (1/6) = (5/6) ÷ (1/6) = <b>5</b> — how many sixths fit into five-sixths.")]],
 ["Common mistakes",[
  nxTab(["Wrong","Right"],[["1/2 + 1/3 = 2/5","3/6 + 2/6 = 5/6"],["(2/3) ÷ 4 = 8/3","(2/3) ÷ 4 = 2/12 = 1/6"],["Flipping the first fraction when dividing","Flip the divisor (second fraction) only"]],"Fraction slips"),
  nxKey("Every fraction is a division. When in doubt, ask “how many of these fit into that?”")]]],
 sum:["a/b means a ÷ b; improper fractions convert to mixed numbers by division.","Multiply straight across; divide by multiplying by the reciprocal of the divisor.","Add and subtract only with a common denominator.","Complex fractions simplify by working out top and bottom first.","Simplify at the end — or cancel common factors before multiplying."],
 think:["Draw a picture showing why 3/4 ÷ 6 = 1/8."],
 qs:[["What is (2/3) ÷ 4?",["1/6","8/3","2/3","6"],0,"2/3 × 1/4 = 2/12 = 1/6."],
  ["Write 5/8 as a decimal.",["0.625","0.58","1.6","0.85"],0,"5 ÷ 8."],
  ["What is (2/5) × (15/4)?",["3/2","30/9","8/75","17/9"],0,"30/20 = 3/2."]]});

nxDeep("frac/l5",{
 sec:[["Solved problems",[
  nxEg("Service charge","A restaurant bill is 80,000 sum plus a 15% service charge: 80,000 × 1.15 = <b>92,000 sum</b>."),
  nxEg("Discount, then tax","A $120 jacket is 25% off, then 10% tax is added: 120 × 0.75 × 1.10 = <b>$99</b>.<br>The order doesn't matter: 120 × 1.10 × 0.75 is also $99."),
  nxEg("Simple interest for part of a year","2,000,000 sum at 12% simple interest per year for 6 months: I = 2,000,000 × 0.12 × 0.5 = <b>120,000 sum</b>."),
  nxEg("“Percent more than”","A costs 60 and B costs 75. B is (75 − 60) ÷ 60 = <b>25% more</b> than A, but A is (75 − 60) ÷ 75 = <b>20% less</b> than B — the base changes.")]],
 ["Common mistakes",[
  nxMyth("“25% off and then 10% tax is the same as 15% off.” Multipliers combine by multiplying: 0.75 × 1.10 = 0.825, which is 17.5% off overall."),
  nxKey("Turn every percent into a multiplier: + r% → × (1 + r), − r% → × (1 − r). Then chain them.")]]],
 sum:["Tax, tip and markup multiply by (1 + r); discounts by (1 − r).","Chain several changes by multiplying the multipliers.","Simple interest I = P × r × t (t in years).","“More than” and “less than” percents use different bases.","Estimate to check: a discounted price must be lower than the original."],
 think:["A shop offers “20% off, then another 20% off”. Is that 40% off? Calculate the real discount."],
 qs:[["A $40 item has 8% sales tax. What is the total?",["$43.20","$48","$40.80","$43.00"],0,"40 × 1.08."],
  ["A 20% tip on a $35 meal is…",["$7","$3.50","$5","$7.50"],0,"0.2 × 35."],
  ["$500 earns 4% simple interest per year for 3 years. How much interest?",["$60","$20","$560","$62.43"],0,"500 × 0.04 × 3."]]});

nxDeep("frac/l6",{
 sec:[["Solved problems",[
  nxEg("After an increase","After a 15% increase, a price is 69. Original = 69 ÷ 1.15 = <b>60</b>."),
  nxEg("After a discount","After a 30% discount, a phone costs 4,200,000 sum. Original = 4,200,000 ÷ 0.70 = <b>6,000,000 sum</b>."),
  nxEg("Population","After a 20% decrease, a town has 8,000 people. Original = 8,000 ÷ 0.80 = <b>10,000</b>."),
  nxEg("Removing tax","A price including 12% tax is 5,600. Before tax: 5,600 ÷ 1.12 = <b>5,000</b>.")]],
 ["The one trap to avoid",[
  nxMyth("“To undo a 20% increase, take 20% off.” A 20% increase then a 20% decrease gives 1.2 × 0.8 = 0.96 of the original — not the original. To undo a change, divide by the multiplier."),
  nxKey("new = original × multiplier, so original = new ÷ multiplier.")]]],
 sum:["Write the change as a multiplier (1 ± r).","Original = new value ÷ multiplier.","Never subtract the same percent of the new value.","Check by applying the change to your answer.","The same method removes tax or adds back a discount."],
 think:["A price rose 25% and is now 500. A friend says the original was 375. What mistake did they make?"],
 qs:[["After a 25% increase, a value is 150. What was it originally?",["120","112.5","125","187.5"],0,"150 ÷ 1.25."],
  ["After 40% off, a coat costs $36. What was the original price?",["$60","$50.40","$90","$21.60"],0,"36 ÷ 0.6."],
  ["A total including 8% tax is $54. What was the price before tax?",["$50","$49.68","$46","$58.32"],0,"54 ÷ 1.08."]]});
