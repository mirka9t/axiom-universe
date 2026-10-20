/* =====================================================================
   AXIOM NEXUS — Mathematics, further practice (part 13)
   Modelling · Statistics & charts · Probability & counting
   ===================================================================== */
nxDeep("model/l1",{
 sec:[["The four questions, applied",[
  nxEg("A draining battery (linear)","A phone at 85% loses 6 percentage points per hour of video.<br>1. Input and output: hours t → battery B. 2. Start: 85. 3. Pattern: subtract 6 each hour → linear. 4. Limits: 0 ≤ B ≤ 100.<br>Model: B = 85 − 6t. It reaches 25% when 85 − 6t = 25 → <b>t = 10 hours</b>."),
  nxEg("A growing town (exponential)","A town of 20,000 grows by 2.5% per year.<br>Start 20,000; multiply by 1.025 each year → P = 20,000(1.025)ᵗ.<br>After 4 years: 20,000 × 1.025⁴ ≈ <b>22,076</b>.")]],
 ["Choosing the model type",[
  nxTab(["The story says…","Model"],[["the same amount each period","Linear: y = mx + b"],["the same percent each period","Exponential: y = a(1 ± r)ᵗ"],["rises then falls (or falls then rises), like a thrown ball","Quadratic"]],"Model types"),
  nxKey("Always state the domain: time can't be negative, and a battery can't go below 0%.")]]],
 sum:["Identify input, output, starting value and pattern.","Constant change → linear; constant percent → exponential; turning point → quadratic.","Write the model, then answer the question with it.","State realistic limits (domain and range).","Check predictions for reasonableness."],
 think:["Model the cooling of a cup of tea. Is linear, exponential or quadratic most realistic? Why?"],
 qs:[["A plant is 5 cm tall and grows 1.5 cm per week. Which model fits?",["h = 5 + 1.5w","h = 5(1.5)ʷ","h = 1.5 + 5w","h = 5w²"],0,"Constant amount per week."],
  ["A car worth $18,000 loses 12% per year. Which model fits?",["V = 18,000(0.88)ᵗ","V = 18,000 − 0.12t","V = 18,000(1.12)ᵗ","V = 18,000(0.12)ᵗ"],0,"Keeps 88% each year."],
  ["Using B = 85 − 6t, when is the battery at 49%?",["t = 6","t = 5","t = 7","t = 8"],0,"6t = 36."]]});

nxDeep("model/l4",{
 sec:[["Solved comparisons",[
  nxEg("Two linear plans","Plan A: 25,000 + 2,000x. Plan B: 10,000 + 3,500x (x = hours).<br>Equal when 25,000 + 2,000x = 10,000 + 3,500x → 15,000 = 1,500x → <b>x = 10</b>.<br>Below 10 hours B is cheaper; above 10, A is cheaper (its rate is lower)."),
  nxEg("Linear vs. exponential","Offer 1: 1,000 sum every day. Offer 2: 1 sum on day 1, doubling each day.<br>Day 20 — Offer 1 pays 1,000; Offer 2 pays 2¹⁹ = <b>524,288 sum</b> that day alone. Exponential growth starts tiny but eventually overwhelms linear growth.")]],
 ["What to compare",[
  nxTab(["Compare","Meaning"],[["Starting values","Who is ahead at the beginning"],["Rates or factors","Who grows faster"],["Intersection","When they are equal"],["Long-run behaviour","Who wins eventually"]],"Comparing models"),
  nxMyth("“The model that starts higher stays ahead.” A lower start with a higher rate (or any exponential growth) eventually overtakes it.")]]],
 sum:["Compare starting values, rates and intersections.","Set models equal to find when they match; test values on each side.","A larger rate wins in the long run; exponential beats linear eventually.","Interpret every number with units.","Check that intersections are within the realistic domain."],
 think:["Which would you choose for a 30-day job: 50,000 sum per day, or 1 sum on day 1 doubling daily? Calculate."],
 qs:[["Plan A costs 40 + 5x and Plan B costs 25 + 8x. When are they equal?",["x = 5","x = 3","x = 8","x = 15"],0,"15 = 3x."],
  ["Which grows faster in the long run?",["y = 2ˣ","y = 100x","y = 50x + 1,000","y = x²"],0,"Exponential beats polynomial."],
  ["In C = 10,000 + 3,500x, what does 3,500 represent?",["Cost per hour","Starting fee","Total cost","Number of hours"],0,"The rate."]]});

nxDeep("data/l2",{
 sec:[["Solved problems",[
  nxEg("Comparing spread","Class A's scores range from 70 to 80; Class B's from 50 to 100. Both means are 75. Class B's values lie farther from the mean, so <b>Class B has the larger standard deviation</b>."),
  nxEg("Adding a value equal to the mean","A data set has mean 20 and some spread. Adding another value of exactly 20 keeps the mean at 20 but <b>slightly decreases</b> the standard deviation — one more value with zero distance from the mean."),
  nxEg("Range and IQR","Data: 4, 7, 8, 10, 12, 15, 30. Range = 30 − 4 = 26. Q₁ = 7, Q₃ = 15 → IQR = 8. The outlier 30 inflates the range but not the IQR.")]],
 ["Common mistakes",[
  nxMyth("“A larger standard deviation means larger values.” SD measures spread, not size. {100, 100, 100} has SD 0; {1, 5, 9} has a larger SD despite smaller values."),
  nxKey("To compare SDs without calculating, ask: which set's values are typically farther from its own mean?")]]],
 sum:["Standard deviation measures typical distance from the mean.","Compare spreads visually: wider distributions have larger SDs.","Adding a value at the mean leaves the mean unchanged and lowers the SD slightly.","IQR resists outliers; range doesn't.","Spread is independent of the size of the values."],
 think:["Create two data sets with the same mean and range but different standard deviations."],
 qs:[["Which set has the larger standard deviation?",["2, 10, 18","9, 10, 11","10, 10, 10","8, 10, 12"],0,"Its values are farthest from the mean of 10."],
  ["Every value in a set is multiplied by 3. The standard deviation…",["triples","stays the same","increases by 3","becomes 9 times as large"],0,"Spread scales with the values."],
  ["For 3, 5, 9, 11, 13, 20, 41, what is the IQR? (Q₁ and Q₃ are the medians of the lower and upper three values.)",["15","38","8","11"],0,"Q₁ = 5, Q₃ = 20."]]});

nxDeep("data/l4",{
 sec:[["Solved problems",[
  nxEg("Prediction and residual","A café's line of best fit is ŷ = 15x − 120, where x is temperature (°C) and y is cold drinks sold.<br>At 30 °C: ŷ = 15(30) − 120 = <b>330</b>. If 350 were actually sold, the residual is 350 − 330 = <b>+20</b> (the point lies above the line)."),
  nxEg("Interpreting the slope","The slope 15 means each 1 °C rise is <b>associated with</b> about 15 more drinks sold, on average, within the range of the data."),
  nxEg("Judging a prediction","The data covered 18–35 °C. Predicting sales at 5 °C would give ŷ = −45 — a negative number of drinks, which shows extrapolation has broken the model.")]],
 ["Common mistakes",[
  nxTab(["Mistake","Fix"],[["Residual = predicted − actual","Residual = actual − predicted"],["Saying x causes y","Say “is associated with” for observational data"],["Predicting far outside the data","Stay within the observed range"]],"Scatterplot slips")]]],
 sum:["A line of best fit summarises a linear trend.","Predict by substituting x; residual = actual − predicted.","Positive residuals are above the line, negative below.","Interpret slope as an association with units.","Extrapolation can give impossible results."],
 think:["Collect 8 data pairs (e.g. hours of sleep and mood) and sketch a line of best fit by eye."],
 qs:[["ŷ = 4x + 10. At x = 5 the actual value is 27. What is the residual?",["−3","3","30","27"],0,"ŷ = 30; 27 − 30."],
  ["What does a residual of 0 mean?",["The point lies exactly on the line","The prediction is impossible","The slope is zero","There is no correlation"],0,"Actual equals predicted."],
  ["In ŷ = 15x − 120, what is the predicted y when x = 20?",["180","300","−105","200"],0,"300 − 120."]]});

nxDeep("data/l5",{
 sec:[["A worked two-way table",[
  nxTab(["","Tea","Coffee","Total"],[["Under 30","20","40","60"],["30 and over","50","40","90"],["Total","70","80","150"]],"Drink preference by age (150 people)"),
  nxEg("Three different questions","P(coffee | under 30) = 40 ÷ 60 = <b>2/3</b> (the under-30 row).<br>P(under 30 | coffee) = 40 ÷ 80 = <b>1/2</b> (the coffee column).<br>Fraction of everyone who is 30+ and drinks tea = 50 ÷ 150 = <b>1/3</b> (the whole table)."),
  nxEg("Comparing groups","Is coffee preference associated with age? Under 30: 40/60 ≈ 67% prefer coffee. 30+: 40/90 ≈ 44%. The percentages differ, so in this sample preference is associated with age.")]],
 ["Common mistakes",[
  nxMyth("“P(coffee | under 30) and P(under 30 | coffee) are the same.” The first divides by the under-30 total (60); the second by the coffee total (80). Swapping the condition changes the denominator."),
  nxKey("Say the denominator out loud: “out of the people who…”. That group's total goes on the bottom.")]]],
 sum:["Rows and columns each give a different conditional probability.","“Given” names the group in the denominator.","Joint fractions use the grand total.","Compare row (or column) percentages to see associations.","Swapping the condition usually changes the answer."],
 think:["Build a two-way table for your class: subject preference by grade."],
 qs:[["From the table, what fraction of tea drinkers are under 30?",["2/7","1/3","20/150","1/2"],0,"20 ÷ 70."],
  ["What fraction of the 30-and-over group drinks coffee?",["4/9","1/2","40/150","8/15"],0,"40 ÷ 90."],
  ["What fraction of all 150 people drink coffee?",["8/15","1/2","2/3","4/9"],0,"80 ÷ 150."]]});

nxDeep("data/l8",{
 sec:[["Solved problems",[
  nxEg("Combining groups","Class A (20 students) averages 70; Class B (30 students) averages 80.<br>Combined total = 20 × 70 + 30 × 80 = 1,400 + 2,400 = 3,800 over 50 students → <b>76</b>.<br>Not 75: the larger class pulls the average toward its own mean."),
  nxEg("Weighted grades","Tests count 60% and homework 40%. Test average 80, homework 95.<br>Grade = 0.6 × 80 + 0.4 × 95 = 48 + 38 = <b>86</b>."),
  nxEg("Score needed","After 4 tests the average is 82. What score on test 5 gives an average of 85?<br>Total needed: 5 × 85 = 425. Current total: 4 × 82 = 328. Needed: 425 − 328 = <b>97</b>.")]],
 ["The balance-point idea",[
  "A weighted average works like a see-saw: each group sits at its mean, with weight equal to its size. The balance point lies closer to the heavier group. That's why the combined average of 70 (20 students) and 80 (30 students) is 76 — closer to 80.",
  nxMyth("“The combined average is the average of the averages.” Only when the groups are the same size. Otherwise weight each average by its group size.")]]],
 sum:["Combined mean = total of all values ÷ total count.","Weight each group's mean by its size.","Weighted grades: Σ(weight × score).","Score needed = target total − current total.","The combined mean lies closer to the larger group's mean."],
 think:["Your quiz average is 78 after 6 quizzes. What do you need on the 7th to reach 80?"],
 qs:[["10 students average 60 and 30 students average 80. What is the combined average?",["75","70","72","68"],0,"(600 + 2,400) ÷ 40."],
  ["After 3 tests averaging 70, what score is needed on the 4th to average 75?",["90","80","85","95"],0,"300 − 210."],
  ["A course is 70% exams, 30% project. Exam average 80, project 90. Final grade?",["83","85","81","87"],0,"56 + 27."]]});

nxDeep("data/l9",{
 sec:[["Solved problems",[
  nxEg("Pie charts","A category with 25% of the data gets 0.25 × 360° = <b>90°</b>. A 15% slice of a 2,400,000 sum budget is 0.15 × 2,400,000 = <b>360,000 sum</b>."),
  nxEg("Histograms","A histogram shows how many values fall in each interval, not individual values. From bars 60–70: 4, 70–80: 9, 80–90: 7 you can find the total (20) and the interval containing the median (the 10th and 11th values are in 70–80), but not the exact mean."),
  nxEg("Rate of change on a line graph","From 40 units in 2018 to 60 units in 2022: (60 − 40) ÷ (2022 − 2018) = <b>5 units per year</b>.")]],
 ["Spotting misleading charts",[
  nxUl(["<b>Truncated axes</b> exaggerate small differences.","<b>Uneven intervals</b> on an axis distort trends.","<b>3D pie charts</b> make front slices look bigger.","<b>Pictograms</b> that scale in two dimensions exaggerate growth (doubling the height also doubles the width, quadrupling the area)."]),
  nxKey("Read the title, axes, units and scale before the bars or lines. Most chart errors come from skipping that step.")]]],
 sum:["Pie chart angle = percent × 360°.","Histograms show counts per interval; find totals and the median interval.","Rate of change = change in value ÷ change in time.","Check axes for truncation and uneven scales.","Always read titles, units and scales first."],
 think:["Find a chart online with a truncated axis. Redraw it starting at zero. Does the story change?"],
 qs:[["What angle represents 30% in a pie chart?",["108°","30°","120°","90°"],0,"0.3 × 360."],
  ["A histogram has bars of 5, 8, 12 and 5. How many values are there?",["30","12","4","25"],0,"Add the bars."],
  ["A value goes from 150 in 2015 to 210 in 2020. Average rate of change?",["12 per year","60 per year","10 per year","42 per year"],0,"60 ÷ 5."]]});

nxDeep("prob/l3",{
 sec:[["Solved problems",[
  nxEg("At least one six in two rolls","P(no six) = (5/6)² = 25/36 → P(at least one six) = <b>11/36</b>."),
  nxEg("Expected counts","Rolling a fair die 300 times, the expected number of sixes is 300 × 1/6 = <b>50</b>. Actual results will vary around this."),
  nxEg("Without replacement","A bag has 4 red and 6 blue counters. Two are drawn without replacement. P(at least one red) = 1 − P(both blue) = 1 − (6/10)(5/9) = 1 − 1/3 = <b>2/3</b>.")]],
 ["Expected value in decisions",[
  "Expected counts extend to <b>expected value</b>: multiply each outcome by its probability and add. A game that pays 10,000 sum with probability 0.1 and nothing otherwise has an expected value of 1,000 sum — so paying 2,000 sum to play loses money on average.",
  nxKey("Expected value describes the long-run average, not what happens in one try.")]]],
 sum:["“At least one” = 1 − P(none).","Two dice: 36 equally likely ordered outcomes.","Expected count = number of trials × probability.","Without replacement, update counts after each draw.","Expected value = Σ(outcome × probability)."],
 think:["Is a raffle with 500 tickets at 5,000 sum each and one 1,000,000 sum prize a good deal for buyers? Compute the expected value."],
 qs:[["A coin is flipped 4 times. What is P(at least one head)?",["15/16","1/16","1/2","3/4"],0,"1 − (1/2)⁴."],
  ["Two dice are rolled 180 times. About how many times would you expect a sum of 7?",["30","25","18","36"],0,"180 × 6/36."],
  ["From 3 red and 5 blue counters, 2 are drawn without replacement. P(no red)?",["5/14","25/64","5/8","3/14"],0,"(5/8)(4/7) = 20/56."]]});

nxDeep("prob/l4",{
 sec:[["Solved problems",[
  nxEg("Arranging some of the items","How many ways can 4 of 7 books be arranged on a shelf? 7 × 6 × 5 × 4 = <b>840</b> (order matters)."),
  nxEg("Choosing a group","How many ways to choose 3 toppings from 10? C(10, 3) = (10 × 9 × 8) ÷ (3 × 2 × 1) = <b>120</b> (order doesn't matter)."),
  nxEg("Codes with repetition","How many 3-letter codes can be made from 26 letters if letters may repeat? 26³ = <b>17,576</b>."),
  nxEg("Probability with combinations","A committee of 3 is chosen at random from 5 girls and 4 boys. P(all girls) = C(5, 3) ÷ C(9, 3) = 10 ÷ 84 = <b>5/42</b>.")]],
 ["Deciding which tool",[
  nxTab(["Question","Tool"],[["Does order matter (rankings, codes, seats)?","Permutations / counting principle"],["Is it just a group (teams, committees, toppings)?","Combinations"],["Can items repeat?","Multiply the full number of choices each time"]],"Counting decisions"),
  nxMyth("“Choosing a president and vice-president is a combination.” Different roles make order matter: Amir as president and Dina as vice-president differs from the reverse.")]]],
 sum:["Counting principle: multiply choices at each stage.","Permutations (order matters): n × (n − 1) × …","Combinations (order doesn't matter): C(n, r) = n!/(r!(n − r)!).","With repetition allowed, multiply the full set each time.","Probability = favourable selections ÷ total selections."],
 think:["How many different 6-digit PINs are possible? How many if no digit may repeat?"],
 qs:[["How many ways can 5 people stand in a line?",["120","25","60","5"],0,"5!."],
  ["How many pairs can be chosen from 8 people?",["28","56","16","64"],0,"C(8, 2)."],
  ["Two of six friends are chosen at random. What is P(Amir and Dina are the two chosen)?",["1/15","1/30","2/6","1/36"],0,"1 ÷ C(6, 2)."]]});
