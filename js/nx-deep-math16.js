/* =====================================================================
   AXIOM NEXUS — Mathematics, deeper lessons (part 16)
   Fractions, decimals & percents
   ===================================================================== */
nxDeep("frac/l0",{
 sec:[["What the two numbers really say",[
  "A fraction a/b is a division waiting to happen: a ÷ b. The bottom number (the <b>denominator</b>) says how many equal parts one whole is cut into; the top number (the <b>numerator</b>) counts how many of those parts you have. So 3/4 means “cut the whole into 4 equal parts and take 3” — and it is also exactly the number 3 ÷ 4 = 0.75.",
  "Because a fraction is a number, it has a place on the number line. Fractions smaller than 1 sit between 0 and 1; 7/4 sits between 1 and 2 (it is 1¾). Thinking of fractions as points on a line, not just slices of pizza, is what makes comparing, adding and estimating easy later.",
  nxTab(["Kind","Example","Value"],[["Proper","2/5","less than 1"],["Improper","9/4","1 or more"],["Mixed number","2¼","the same as 9/4"],["Whole number","6/3","exactly 2"]],"Three ways a fraction can look"),
  nxMyth("“A bigger denominator means a bigger fraction.” The opposite: more pieces means smaller pieces. 1/8 of a cake is less than 1/3 of the same cake.")]],
 ["Solved problems",[
  nxEg("Placing a fraction","Where is 7/4 on the number line? 7 ÷ 4 = 1 remainder 3, so 7/4 = <b>1¾</b> — three quarters of the way from 1 to 2."),
  nxEg("Equivalent fractions","Fill in 2/3 = ?/12. The denominator was multiplied by 4, so multiply the numerator by 4 too: <b>8/12</b>. Multiplying top and bottom by the same number is multiplying by 1, so the value doesn't change."),
  nxEg("Simplest form","Simplify 18/24. The greatest common factor is 6: 18 ÷ 6 = 3 and 24 ÷ 6 = 4, so 18/24 = <b>3/4</b>."),
  nxEg("A fraction of a group","3/5 of 40 students walk to school. 40 ÷ 5 = 8 students per fifth, so 3 fifths = <b>24 students</b>.")]]],
 sum:["a/b means a ÷ b: b equal parts, and a of them.","Fractions are numbers with a place on the number line.","Multiply or divide top and bottom by the same number to get an equivalent fraction.","Divide by the GCF to reach simplest form.","More pieces (a bigger denominator) means smaller pieces."],
 think:["Is 5/5 a proper fraction? What numbers are 0/5 and 5/0 — and why can only one of them exist?"],
 qs:[["Which fraction equals 3/4?",["9/12","6/9","3/8","4/3"],0,"Multiply top and bottom by 3."],
  ["Which is the largest?",["2/3","3/5","1/2","5/9"],0,"2/3 ≈ 0.667 beats 0.6, 0.5 and 0.556."],
  ["What is 18/24 in simplest form?",["3/4","9/12","6/8","2/3"],0,"Divide by the GCF, 6."]]});

nxDeep("frac/l2",{
 sec:[["One number, three outfits",[
  "A fraction, a decimal and a percent can all describe exactly the same amount. <b>Percent</b> means “per hundred”, so 37% is 37/100 = 0.37. To turn a decimal into a percent, multiply by 100 (move the point two places right); to go back, divide by 100.",
  "To turn a fraction into a decimal, divide the top by the bottom: 3/8 = 3 ÷ 8 = 0.375 = 37.5%. Some fractions give repeating decimals: 1/3 = 0.333… = 33⅓%. Knowing the common ones by heart saves real time on the SAT.",
  nxTab(["Fraction","Decimal","Percent"],[["1/8","0.125","12.5%"],["1/6","0.1666…","16⅔%"],["1/5","0.2","20%"],["1/3","0.333…","33⅓%"],["3/8","0.375","37.5%"],["5/8","0.625","62.5%"],["7/8","0.875","87.5%"]],"Worth memorising"),
  nxMyth("“0.5% is the same as 0.5.” 0.5% means 0.5 per hundred = 0.005 — one two-hundredth. Percents smaller than 1% are real and common in interest rates.")]],
 ["Solved problems",[
  nxEg("Small percents","4.5% as a decimal: 4.5 ÷ 100 = <b>0.045</b>. And 0.5% of 400 = 0.005 × 400 = <b>2</b>."),
  nxEg("Percents above 100","135% of 60 = 1.35 × 60 = <b>81</b>. More than 100% of a number is more than the number itself."),
  nxEg("Mental shortcut","15% of 80: 10% is 8 and 5% is half of that, 4. So 15% = <b>12</b>.")]]],
 sum:["Percent means per hundred.","Decimal → percent: × 100; percent → decimal: ÷ 100.","Fraction → decimal: divide top by bottom.","Percents can be above 100% or below 1%.","Build tricky percents from 10%, 5% and 1%."],
 think:["Without a calculator, find 17.5% of 240. (Hint: 10% + 5% + 2.5%.)"],
 qs:[["What is 0.07 as a percent?",["7%","70%","0.7%","0.07%"],0,"Multiply by 100."],
  ["What is 5/8 as a percent?",["62.5%","58%","0.625%","6.25%"],0,"5 ÷ 8 = 0.625."],
  ["What is 0.2% of 500?",["1","10","100","0.1"],0,"0.002 × 500."]]});

nxDeep("frac/l3",{
 sec:[["Always compare with the start",[
  nxF("percent change = (new − original) ÷ original × 100%"),
  "The base of a percent change is always the <b>original</b> (old) value. That's why the same gap gives different percents in different directions: 50 → 75 is a 50% increase (25 out of 50), but 75 → 50 is only a 33⅓% decrease (25 out of 75).",
  "The multiplier view is faster: increasing by p% multiplies by (1 + p/100); decreasing by p% multiplies by (1 − p/100). A 15% rise is × 1.15; a 15% drop is × 0.85.",
  nxKey("Percent vs percentage points: an interest rate rising from 4% to 5% rises by 1 percentage point — but by 25% of its old value. SAT questions use both phrases on purpose.")]],
 ["Solved problems",[
  nxEg("An increase","A price rises from $80 to $92. Change = 12; 12 ÷ 80 = 0.15, so a <b>15% increase</b>."),
  nxEg("A decrease","Attendance falls from 250 to 210. Change = −40; 40 ÷ 250 = 0.16, so a <b>16% decrease</b>."),
  nxEg("Using a multiplier","A $64 jacket is reduced by 25%: 64 × 0.75 = <b>$48</b>, in one step.")]]],
 sum:["Divide the change by the ORIGINAL value.","The same gap is a bigger percent of a smaller base.","Increase p% → × (1 + p/100); decrease → × (1 − p/100).","Percentage points measure differences between percents.","Check the direction: increase or decrease?"],
 think:["A shop raises a price by 20% and later lowers the new price by 20%. Is it back where it started? Try it with $100."],
 qs:[["A number goes from 40 to 50. What is the percent change?",["25% increase","20% increase","10% increase","50% increase"],0,"10 ÷ 40."],
  ["A price falls from 120 to 90. What is the percent change?",["25% decrease","30% decrease","33⅓% decrease","20% decrease"],0,"30 ÷ 120."],
  ["A rate rises from 4% to 5%. By what percent did it increase?",["25%","1%","20%","5%"],0,"1 percentage point out of 4."]]});

nxDeep("frac/l4",{
 sec:[["Switching forms and comparing",[
  "A mixed number is a whole plus a fraction. To make it improper, multiply the whole by the denominator and add the numerator: 3⅖ = (3 × 5 + 2)/5 = 17/5. To go back, divide: 17 ÷ 5 = 3 remainder 2.",
  "To compare two fractions, give them a common denominator — or use the cross-multiplication shortcut: for a/b and c/d (with positive denominators), compare a × d with b × c. Whichever product is bigger belongs to the bigger fraction.",
  nxKey("Benchmarks are often fastest: 4/9 is a little under 1/2 and 5/9 a little over, so 4/9 < 5/9 without any calculation."),
  nxMyth("“Compare the numerators.” 3/8 has the bigger numerator than 2/3 but is far smaller: 0.375 vs 0.667.")]],
 ["Solved problems",[
  nxEg("Cross-multiplying","Which is bigger, 5/7 or 7/10? 5 × 10 = 50 and 7 × 7 = 49, so <b>5/7 is bigger</b> (just)."),
  nxEg("Ordering three","Order 3/4, 2/3 and 5/8. With denominator 24: 18/24, 16/24, 15/24, so <b>5/8 < 2/3 < 3/4</b>."),
  nxEg("Reciprocal of a mixed number","The reciprocal of 2⅓: first 2⅓ = 7/3, then flip: <b>3/7</b>.")]]],
 sum:["Mixed → improper: whole × denominator + numerator, over the denominator.","Compare with a common denominator or cross-multiply.","Use 1/2 and 1 as benchmarks.","Convert mixed numbers before finding reciprocals.","Never compare numerators alone."],
 think:["Find a fraction between 3/5 and 2/3. How many are there?"],
 qs:[["Write 4⅜ as an improper fraction.",["35/8","12/8","43/8","32/8"],0,"4 × 8 + 3 = 35."],
  ["Which is larger: 7/9 or 4/5?",["4/5","7/9","They are equal","It can't be told"],0,"7 × 5 = 35 < 9 × 4 = 36."],
  ["What is the reciprocal of 1⅖?",["5/7","7/5","5/2","2/5"],0,"1⅖ = 7/5."]]});

nxDeep("frac/l7",{
 sec:[["Why you need the same-sized pieces",[
  "You can only add things that are counted in the same unit: 2 apples + 3 apples = 5 apples, but 2 thirds + 3 quarters isn't “5 of anything” until both are cut into the same size of piece. The common denominator is that shared piece size; the smallest one is the least common multiple (LCM) of the denominators.",
  nxOl(["Find the LCD (the LCM of the denominators).","Rewrite each fraction with that denominator.","Add or subtract the numerators; keep the denominator.","Simplify, and turn improper answers into mixed numbers if asked."]),
  nxMyth("“1/2 + 1/3 = 2/5.” Adding tops and bottoms gives an answer smaller than 1/2 — impossible when you add a positive amount to 1/2. The right answer is 3/6 + 2/6 = 5/6.")]],
 ["Solved problems",[
  nxEg("Different denominators","5/6 + 3/8: the LCD is 24. 20/24 + 9/24 = 29/24 = <b>1 5/24</b>."),
  nxEg("Mixed numbers with borrowing","3¼ − 1⅔: as improper fractions 13/4 − 5/3 = 39/12 − 20/12 = 19/12 = <b>1 7/12</b>."),
  nxEg("With letters","1/x + 1/(2x): the LCD is 2x, so 2/(2x) + 1/(2x) = <b>3/(2x)</b>. The same rule works for algebra.")]]],
 sum:["Only same-sized pieces can be added.","The LCD is the LCM of the denominators.","Add the numerators; keep the denominator.","Convert mixed numbers to improper fractions to avoid borrowing errors.","Check the size of the answer with a quick estimate."],
 think:["Estimate 7/8 + 11/12 before calculating. Is the exact answer more or less than 2?"],
 qs:[["What is 2/3 + 1/4?",["11/12","3/7","3/12","1"],0,"8/12 + 3/12."],
  ["What is 5 − 2¾?",["2¼","3¼","2¾","3¾"],0,"5 − 2.75 = 2.25."],
  ["What is 7/10 − 1/4?",["9/20","6/6","3/20","1/2"],0,"14/20 − 5/20."]]});

nxDeep("frac/l8",{
 sec:[["Why “flip and multiply” works",[
  "Dividing asks “how many of these fit into that?”. How many quarters fit into 3 wholes? Four in each whole, so 3 ÷ 1/4 = 3 × 4 = 12. Dividing by a fraction is the same as multiplying by its <b>reciprocal</b> — that is the whole reason for “keep, change, flip”.",
  "Multiplying fractions is “a part of a part”: 2/3 × 3/4 means two thirds of three quarters, which is 6/12 = 1/2. Multiply straight across, and cancel common factors first to keep the numbers small.",
  nxMyth("“Multiplying always makes a number bigger.” Multiplying by a fraction less than 1 makes it smaller (½ × 10 = 5), and dividing by such a fraction makes it bigger (10 ÷ ½ = 20).")]],
 ["Solved problems",[
  nxEg("Mixed numbers","2½ × 1⅗ = 5/2 × 8/5 = 40/10 = <b>4</b>. Always convert mixed numbers first."),
  nxEg("Dividing","3/4 ÷ 9/10 = 3/4 × 10/9 = 30/36 = <b>5/6</b>."),
  nxEg("A word problem","A 6¾ m ribbon is cut into pieces 3/8 m long. 27/4 ÷ 3/8 = 27/4 × 8/3 = <b>18 pieces</b>.")]]],
 sum:["Multiply straight across; cancel first.","Dividing by a fraction = multiplying by its reciprocal.","Convert mixed numbers before multiplying or dividing.","“Of” means multiply.","× (less than 1) shrinks; ÷ (less than 1) grows."],
 think:["Without calculating, decide whether 7 ÷ 0.9 is more or less than 7, and explain why."],
 qs:[["What is 4/9 × 3/8?",["1/6","7/17","12/17","32/27"],0,"12/72 = 1/6."],
  ["What is 5/6 ÷ 5/12?",["2","1/2","25/72","10/12"],0,"5/6 × 12/5 = 2."],
  ["What is 1½ ÷ 3/4?",["2","9/8","1⅛","3/8"],0,"3/2 × 4/3 = 2."]]});

nxDeep("frac/l9",{
 sec:[["Find the whole each fraction belongs to",[
  "Most fraction word problems hinge on one question: <b>a fraction of what?</b> “A quarter of the rest” is a quarter of what is left, not of the original. Draw a bar for the whole, cut it as the story says, and label each piece — the arithmetic becomes obvious.",
  nxKey("If a part is known and its fraction is known, the whole is part ÷ fraction. If 2/7 of a number is 18, the number is 18 ÷ 2/7 = 63.")]],
 ["Solved problems",[
  nxEg("Fraction of the rest","Ali spends 1/3 of his money, then 1/4 of what's left, and has $60 left. After the first step 2/3 remains; after the second, 3/4 of that = 1/2 of the original. So the original is <b>$120</b>. Check: 120 → 80 → 60 ✓."),
  nxEg("Parts of a class","3/5 of a class are girls and there are 12 boys. Boys are 2/5 of the class, so one fifth is 6 and the class has <b>30 students</b> (18 girls)."),
  nxEg("Filling a tank","A tank is 2/3 full. After adding 10 litres it is 7/8 full. The 10 L fills 7/8 − 2/3 = 21/24 − 16/24 = 5/24 of the tank, so the tank holds 10 ÷ 5/24 = <b>48 litres</b>.")]]],
 sum:["Ask “a fraction of what?” every time.","Draw a bar model and label the pieces.","Whole = part ÷ fraction.","“The rest” changes the base.","Check by running the story forward."],
 think:["A book: on day 1 you read 1/4 of it, on day 2 one third of the rest, and 120 pages remain. How long is the book?"],
 qs:[["2/7 of a number is 18. What is the number?",["63","36","126","45"],0,"18 ÷ 2/7."],
  ["What is 1/4 of 1/3 of 96?",["8","32","24","12"],0,"96 ÷ 3 = 32; 32 ÷ 4 = 8."],
  ["After eating 3/8 of a pizza, 15 slices are left. How many slices were there?",["24","40","9","30"],0,"15 is 5/8 of the pizza."]]});

nxDeep("pct/l4",{
 sec:[["Multiply the multipliers",[
  "When percent changes happen one after another, each one acts on the <b>new</b> amount. So you can't add them — you multiply their multipliers. +25% then −20% is 1.25 × 0.80 = 1.00: no change at all. +10% then −10% is 1.10 × 0.90 = 0.99: a 1% loss.",
  nxF("final = start × (1 ± p₁/100) × (1 ± p₂/100) × …"),
  "Repeated equal changes become a power: growing 10% a year for 3 years multiplies by 1.1³ = 1.331, an increase of 33.1% — more than 3 × 10% because each year's growth earns growth.",
  nxMyth("“A 30% discount followed by an extra 20% off is 50% off.” 0.7 × 0.8 = 0.56, so you pay 56% — a 44% total discount.")]],
 ["Solved problems",[
  nxEg("Up then down","$200 rises 15% then falls 10%: 200 × 1.15 × 0.90 = <b>$207</b>."),
  nxEg("Percent of a percent","40% of 25% of a number: 0.4 × 0.25 = 0.1, so it is <b>10%</b> of the number."),
  nxEg("Start with 100","When no amount is given, start with 100: 100 → +20% → 120 → −25% → 90, a <b>10% decrease</b> overall.")]]],
 sum:["Each change uses the new amount as its base.","Multiply the multipliers; never add the percents.","Equal repeated changes give a power: (1 + r)ⁿ.","Starting with 100 makes the net change easy to read.","Net change = product − 1."],
 think:["Is a 50% increase followed by a 50% decrease the same as a 50% decrease followed by a 50% increase?"],
 qs:[["200 increased by 15% and then decreased by 10% is…",["207","210","205","190"],0,"200 × 1.15 × 0.9."],
  ["Discounts of 20% and then 10% equal a single discount of…",["28%","30%","25%","32%"],0,"0.8 × 0.9 = 0.72."],
  ["A population grows 5% a year for 2 years. The total increase is…",["10.25%","10%","5.25%","11%"],0,"1.05² = 1.1025."]]});

nxDeep("pct/l5",{
 sec:[["Undo the multiplier, don't subtract",[
  "A changed amount is the original times a multiplier, so the original is the new amount <b>divided</b> by that multiplier. After a 15% discount, the price is 0.85 × original; if it is $68, the original is 68 ÷ 0.85 = $80.",
  nxF("original = final ÷ (1 ± p/100)"),
  nxMyth("“Take 15% of the sale price and add it back.” 68 + 0.15 × 68 = 78.20, not 80 — the 15% was taken from the original, a bigger number, so adding 15% of a smaller number undershoots.")]],
 ["Solved problems",[
  nxEg("Tax included","A bill of $84 includes 12% tax. Before tax: 84 ÷ 1.12 = <b>$75</b>."),
  nxEg("After growth","A town grew 20% to 54,000 people. Before: 54,000 ÷ 1.2 = <b>45,000</b>."),
  nxEg("Find the percent","A price went from $45 to $54. The change is 9 and 9 ÷ 45 = 0.2, so a <b>20% increase</b>.")]]],
 sum:["New amount = original × multiplier.","Original = new amount ÷ multiplier.","Never subtract the percent of the final amount.","Tax included: divide by 1 + rate.","Check by applying the change to your answer."],
 think:["After a 40% markup, a store sells a shirt for $35. How much did the store pay? What percent of the selling price is profit?"],
 qs:[["The sale price is $63 after 30% off. What was the original price?",["$90","$81.90","$93","$84"],0,"63 ÷ 0.7."],
  ["After a 25% increase the value is 150. What was it before?",["120","112.5","125","187.5"],0,"150 ÷ 1.25."],
  ["After an 8% raise, a salary is 2,700. What was it before?",["2,500","2,484","2,592","2,600"],0,"2,700 ÷ 1.08."]]});
