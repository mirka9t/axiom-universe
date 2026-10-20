/* =====================================================================
   AXIOM NEXUS — Math English: words at work
   Each vocabulary list gets SAT-style sentences that use the words,
   the traps that catch Russian and Uzbek speakers, and checks.
   ===================================================================== */
nxDeep("words/l1",{
 sec:[["Number-writing conventions that differ",[
  "Before the words themselves, notice how English <b>writes numbers</b> — a frequent source of avoidable errors:",
  nxTab(["English","Meaning","Russian / Uzbek habit"],[["1,500","one thousand five hundred (comma separates thousands)","1 500 or 1.500"],["1.5","one and a half (point for decimals)","1,5"],["billion = 10⁹","1,000,000,000","миллиард / milliard"],["trillion = 10¹²","1,000,000,000,000","триллион / trillion"],["$5","five dollars (symbol before the number)","5 $"]],"Writing numbers in English"),
  nxMyth("“On the SAT I can type 1,5 for one and a half.” Grid-in answers use a decimal point: 1.5 (or 3/2). Commas aren't allowed in answers at all.")]],
 ["A translation routine for word problems",[
  nxOl(["Read the whole problem once without writing.","Underline the <b>question</b> (what must be found).","Circle the <b>quantities</b> and their units.","Translate key words into symbols: “of” → ×, “per” → ÷, “is” → =, “at least” → ≥.","Write an equation, solve it, and reread the question before choosing."]),
  nxEg("Translating","“The quotient of a number and 4 is 3 more than the number's reciprocal.”<br>quotient → division: x/4; is → =; 3 more than → + 3; reciprocal → 1/x.<br>Equation: <b>x/4 = 1/x + 3</b>.")]]],
 sum:["One unknown word can block an easy question; learn the key vocabulary.",
  "English uses commas for thousands and points for decimals: 1,500.5.",
  "A billion is 10⁹; a trillion is 10¹².",
  "Translate word problems step by step: question, quantities, key words, equation.",
  "Meet words in real use to make them stick."],
 think:["Which English math word surprised you most when you first met it?","Translate: “Twice the sum of a number and 5 is at most 30.”"],
 qs:[["How is “one and a half” written in English?",["1.5","1,5","1:5","1/5"],0,"English uses a decimal point."],
  ["What is “three billion” in figures?",["3,000,000,000","3,000,000","3,000,000,000,000","300,000,000"],0,"A billion is 10⁹."],
  ["Translate “per” into an operation.",["Division","Addition","Subtraction","Exponent"],0,"e.g. 60 km per 2 hours = 60 ÷ 2."]]});

nxDeep("words/v1",{
 sec:[["The words at work",[
  nxTab(["SAT-style sentence","What it asks"],[["“What is the sum of the first five positive integers?”","1 + 2 + 3 + 4 + 5 = 15"],["“The product of two consecutive even integers is 48.”","x(x + 2) = 48 → 6 and 8"],["“When 47 is divided by 6, what is the remainder?”","47 = 6 × 7 + 5 → remainder 5"],["“The difference between a number and its triple is 20.”","3x − x = 20 → x = 10"],["“Which is the least common multiple of 4 and 6?”","12"],["“How many digits does 10⁶ have?”","7 (1,000,000)"]],"Number words in questions"),
  nxMyth("“Product” means продукт. In mathematics, a <b>product</b> is the result of multiplication (произведение / koʻpaytma). Likewise, the <b>difference</b> is the result of subtraction and the <b>quotient</b> the result of division.")]]],
 sum:["sum (+), difference (−), product (×), quotient (÷), remainder (left over after division).",
  "Consecutive integers follow each other: n, n + 1, n + 2; consecutive even integers: n, n + 2.",
  "A digit is a single symbol 0–9; a number can have many digits.",
  "Factors divide a number; multiples are produced by multiplying it.",
  "“Twice” = × 2, “triple” = × 3, “per” = for each."],
 think:["Write a question using “quotient” and “remainder” together.","What are three consecutive odd integers that add up to 27?"],
 qs:[["The product of 6 and 4 is…",["24","10","2","1.5"],0,"Product means multiplication."],
  ["Three consecutive integers add to 48. What is the smallest?",["15","16","14","17"],0,"n + (n + 1) + (n + 2) = 48 → 3n = 45 → n = 15."],
  ["What is the remainder when 29 is divided by 4?",["1","7","3","0"],0,"29 = 4 × 7 + 1."]]});

nxDeep("words/v2",{
 sec:[["The words at work",[
  nxTab(["SAT-style sentence","What it asks"],[["“A $40 shirt has a 15% markup.”","New price: 40 × 1.15 = $46"],["“After a 20% discount, the price is $32.”","Original: 32 ÷ 0.8 = $40"],["“The numerator is 3 less than the denominator.”","Fraction (d − 3)/d"],["“What is the reciprocal of 2/5?”","5/2"],["“$500 earns 4% simple interest per year for 3 years.”","Interest: 500 × 0.04 × 3 = $60"],["“$500 earns 4% compound interest, compounded annually, for 3 years.”","500 × 1.04³ ≈ $562.43"]],"Fraction and percent words in questions"),
  nxMyth("“Simple interest and compound interest give the same result.” Simple interest is calculated only on the original principal; compound interest is also earned on previous interest, so it grows faster.")]]],
 sum:["Numerator (top) and denominator (bottom); reciprocal flips a fraction.",
  "Markup and tax increase a price; discount decreases it.",
  "Simple interest: principal × rate × time; compound interest multiplies by (1 + r) each period.",
  "Percent change compares new and original values.",
  "Equivalent fractions name the same value."],
 think:["Which grows more in 10 years at 5%: simple or compound interest on $1,000? By how much?","Explain “markup” using a real shop example."],
 qs:[["What is the reciprocal of 3/7?",["7/3","−3/7","3/7","1/7"],0,"Flip the fraction."],
  ["$200 at 5% simple interest for 2 years earns…",["$20","$10","$220","$20.50"],0,"200 × 0.05 × 2 = 20."],
  ["A $60 item is discounted 25%. What is the new price?",["$45","$15","$35","$75"],0,"60 × 0.75 = 45."]]});

nxDeep("words/v3",{
 sec:[["The words at work",[
  nxTab(["SAT-style sentence","What it asks"],[["“y varies directly with x, and y = 12 when x = 3.”","y = kx, k = 4 → y = 4x"],["“y varies inversely with x, and y = 6 when x = 2.”","y = k/x, k = 12 → y = 12/x"],["“The unit rate is $0.80 per apple.”","Price ÷ number of apples"],["“A map scale is 1 cm : 5 km.”","Each cm represents 5 km"],["“The density of the metal is 8 g/cm³.”","Mass ÷ volume"],["“The ratio of boys to girls is 3 to 4.”","3 : 4 (part-to-part)"]],"Ratio and rate words in questions"),
  nxEg("Inverse variation","If y varies inversely with x and y = 6 when x = 2, find y when x = 4.<br>k = xy = 12, so y = 12/4 = <b>3</b>. Doubling x halved y — the signature of inverse variation."),
  nxMyth("“Varies inversely” means “goes down by the same amount”. Inverse variation means the <b>product</b> xy stays constant: doubling one halves the other.")]]],
 sum:["A ratio compares quantities; a rate compares quantities with different units.",
  "Unit rate: amount per one unit.",
  "Direct variation: y = kx; inverse variation: y = k/x.",
  "Density = mass ÷ volume; average speed = total distance ÷ total time.",
  "Convert units before comparing rates."],
 think:["Give a real example of inverse variation (hint: speed and travel time).","Find the unit price of two sizes of the same drink in a shop."],
 qs:[["y varies directly with x; y = 10 when x = 2. What is y when x = 5?",["25","10","4","50"],0,"k = 5, y = 5 × 5."],
  ["y varies inversely with x; y = 8 when x = 3. What is y when x = 6?",["4","16","8","2"],0,"xy = 24 → y = 4."],
  ["A metal block has mass 270 g and volume 100 cm³. Its density is…",["2.7 g/cm³","27,000 g/cm³","0.37 g/cm³","270 g/cm³"],0,"270 ÷ 100."]]});

nxDeep("words/v4",{
 sec:[["The words at work",[
  nxTab(["SAT-style sentence","What it asks"],[["“In 3x² − 5x + 2, what is the coefficient of x?”","−5"],["“Which expression is equivalent to 2(x + 3) + x?”","3x + 6"],["“Isolate h in A = bh/2.”","h = 2A/b"],["“The equation has no solution.”","Simplifies to a false statement like 3 = 5"],["“Evaluate 2a − b when a = 4 and b = −3.”","8 − (−3) = 11"],["“What is the constant term of 4x − 7?”","−7"]],"Algebra words in questions"),
  nxMyth("“Solve” and “evaluate” mean the same. To <b>evaluate</b> is to calculate an expression's value for given inputs; to <b>solve</b> is to find the input that makes an equation true.")]]],
 sum:["A coefficient multiplies a variable; a constant stands alone; terms are separated by + and −.",
  "Like terms share variables and powers.",
  "Distribute, isolate, substitute, eliminate: the verbs of algebra.",
  "“At least” → ≥; “at most” → ≤; round up or down as the context requires.",
  "Evaluate = compute a value; solve = find what makes an equation true."],
 think:["Write an equation with infinitely many solutions and explain why.","Make a flashcard for each algebra verb with an example."],
 qs:[["What is the coefficient of x² in 5 − 2x + 7x²?",["7","5","−2","2"],0,"The number multiplying x²."],
  ["Evaluate 3m − n for m = 2 and n = −4.",["10","2","−2","14"],0,"6 − (−4) = 10."],
  ["“Isolate x” in y = 5x + 2 gives…",["x = (y − 2)/5","x = 5y + 2","x = y − 2/5","x = (y + 2)/5"],0,"Subtract 2, then divide by 5."]]});

nxDeep("words/v5",{
 sec:[["The words at work",[
  nxTab(["SAT-style sentence","What it asks"],[["“What is the y-intercept of y = 3x − 4?”","−4 (where x = 0)"],["“Line ℓ is perpendicular to y = 2x + 1.”","Slope −1/2"],["“Find the midpoint of (2, 8) and (6, 2).”","(4, 5)"],["“The graph passes through the origin.”","It contains (0, 0)"],["“Which line is steeper?”","The one with the larger absolute slope"],["“A horizontal line through (3, 5)”","y = 5"]],"Graph words in questions"),
  nxMyth("“A horizontal line has the equation x = constant.” A horizontal line has a constant <b>y</b>: y = 5. A vertical line has a constant x: x = 3.")]]],
 sum:["The origin is (0, 0); axes are the x-axis and y-axis.",
  "Slope (rise over run) measures steepness; the y-intercept is where x = 0.",
  "Parallel lines share slopes; perpendicular slopes are negative reciprocals.",
  "Midpoint: average the coordinates.",
  "Horizontal: y = c; vertical: x = c."],
 think:["Explain “negative reciprocal” in your own words with an example.","Which forms of a line equation do you find easiest to read? Why?"],
 qs:[["What is the midpoint of (−2, 4) and (6, 0)?",["(2, 2)","(4, 4)","(8, −4)","(2, 4)"],0,"Average x: 2; average y: 2."],
  ["What is the equation of the vertical line through (7, −1)?",["x = 7","y = −1","y = 7x","x = −1"],0,"Vertical lines have constant x."],
  ["Which slope makes the steepest line?",["−5","2","1/2","3"],0,"Steepness depends on absolute value: |−5| = 5."]]});

nxDeep("words/v6",{
 sec:[["The words at work",[
  nxTab(["SAT-style sentence","What it asks"],[["“What is the degree of 4x³ − x + 9?”","3"],["“Expand (x + 2)².”","x² + 4x + 4"],["“Write 0.00052 in scientific notation.”","5.2 × 10⁻⁴"],["“Which is an extraneous solution?”","A value from the algebra that fails the original equation"],["“The parabola's axis of symmetry is x = 3.”","The vertex has x-coordinate 3"],["“What are the zeros of (x − 1)(x + 4)?”","1 and −4"]],"Power and polynomial words in questions"),
  nxMyth("“Degree” always means angle. In algebra, the <b>degree</b> of a polynomial is its highest power (степень); in geometry, a degree is a unit of angle (градус). Context decides.")]]],
 sum:["Base and exponent: in 2⁵, 2 is the base and 5 the exponent.",
  "A polynomial's degree is its highest exponent.",
  "Expand multiplies out; factor writes as a product.",
  "Zeros (roots) are inputs giving output 0; the vertex is a parabola's turning point.",
  "Scientific notation: a × 10ⁿ with 1 ≤ a < 10."],
 think:["Write 4,500,000 and 0.0003 in scientific notation.","Why might the word “root” be confusing (square root vs. root of an equation)?"],
 qs:[["What is the degree of 7 − 3x⁵ + x²?",["5","7","2","3"],0,"The highest exponent."],
  ["Write 3,200,000 in scientific notation.",["3.2 × 10⁶","32 × 10⁵","3.2 × 10⁵","0.32 × 10⁷"],0,"Move the decimal 6 places."],
  ["What are the zeros of (x + 3)(x − 5)?",["−3 and 5","3 and −5","3 and 5","−3 and −5"],0,"Set each factor to zero."]]});

nxDeep("words/v7",{
 sec:[["The words at work",[
  nxTab(["SAT-style sentence","What it asks"],[["“What is f(3) if f(x) = 2x − 1?”","5 (the output for input 3)"],["“What is the domain of f(x) = √(x − 2)?”","x ≥ 2"],["“The function is increasing on 0 < x < 4.”","Outputs rise as x rises there"],["“The population decays by 8% per year.”","Multiply by 0.92 each year"],["“The graph of g is a reflection of f across the x-axis.”","g(x) = −f(x)"],["“The half-life is 3 days.”","Every 3 days the amount halves"]],"Function words in questions"),
  nxMyth("“Range” always means the same thing. For a function, the <b>range</b> is the set of possible outputs (область значений); in statistics, the range is maximum − minimum (размах). Read the context.")]]],
 sum:["A function maps each input in its domain to one output in its range.",
  "f(3) means the output when the input is 3.",
  "Transformations: shift, reflect, stretch.",
  "Exponential growth and decay use a growth factor; half-life is the time to halve.",
  "Increasing/decreasing describe how outputs change as inputs increase."],
 think:["Find something in nature that decays exponentially and estimate its half-life.","Why can't a function give two outputs for one input?"],
 qs:[["If f(x) = x² + 1, what is f(−3)?",["10","−8","7","−10"],0,"(−3)² + 1 = 10."],
  ["An amount decreases by 10% per year. Which factor is used?",["0.9","0.1","1.1","10"],0,"1 − 0.10."],
  ["A drug's half-life is 4 hours. What fraction remains after 12 hours?",["1/8","1/4","1/3","1/12"],0,"Three half-lives: (1/2)³."]]});

nxDeep("words/v8",{
 sec:[["The words at work",[
  nxTab(["SAT-style sentence","What it asks"],[["“A random sample of 200 students was surveyed.”","Results can be generalised to the population sampled from"],["“The margin of error is 3%.”","The true value is plausibly within ±3 percentage points"],["“Which statement about the outlier is true?”","Effects of an extreme value on mean, median, range"],["“Based on the line of best fit, predict y when x = 10.”","Substitute into the model"],["“Given that a student plays chess, what is the probability…”","Conditional probability: use the chess group only"],["“Is there evidence of causation?”","Only with random assignment"]],"Data words in questions"),
  nxMyth("“Random sample” and “random assignment” mean the same. Random <b>sampling</b> lets you generalise to a population; random <b>assignment</b> to groups lets you conclude cause and effect.")]]],
 sum:["Mean, median and mode describe centre; range, IQR and standard deviation describe spread.",
  "A sample represents a population; random samples reduce bias.",
  "Margin of error describes uncertainty in an estimate.",
  "Association/correlation isn't causation; experiments with random assignment test causes.",
  "“Given that” signals conditional probability."],
 think:["Explain the difference between random sampling and random assignment with your own example.","Why do larger samples have smaller margins of error?"],
 qs:[["Which allows a conclusion about cause and effect?",["Random assignment to treatment groups","A large survey","A random sample","A strong correlation"],0,"Only randomised experiments support causal claims."],
  ["Data: 4, 4, 5, 7, 10. What is the mode?",["4","5","6","10"],0,"The most frequent value."],
  ["A poll estimates 52% with a margin of error of 3%. Which range is plausible?",["49% to 55%","50% to 54%","52% exactly","3% to 52%"],0,"52 ± 3."]]});

nxDeep("words/v9",{
 sec:[["The words at work",[
  nxTab(["SAT-style sentence","What it asks"],[["“Angles A and B are supplementary; A = 110°.”","B = 70°"],["“Angles C and D are complementary; C = 35°.”","D = 55°"],["“Triangles ABC and DEF are congruent.”","Same shape and same size"],["“Find the circumference of a circle with radius 5.”","10π"],["“A chord of the circle has length 8.”","A segment joining two points on the circle"],["“Line t is a transversal of two parallel lines.”","Use corresponding and alternate angles"]],"Geometry words in questions"),
  nxMyth("“Tangent” has only one meaning. In geometry, a <b>tangent line</b> touches a circle at one point; in trigonometry, <b>tangent</b> (tan) is opposite ÷ adjacent. Same word, different ideas.")]]],
 sum:["Complementary angles sum to 90°; supplementary to 180°.",
  "Similar figures have the same shape; congruent figures have the same shape and size.",
  "Radius, diameter, circumference, arc, sector, chord and tangent describe circles.",
  "Sine, cosine and tangent compare opposite, adjacent and hypotenuse.",
  "Perimeter (length), area (square units), volume (cubic units)."],
 think:["Make a sketch labelling radius, diameter, chord, arc, sector and tangent.","How can you remember complementary (90°) vs. supplementary (180°)?"],
 qs:[["Two angles are complementary. One is 28°. What is the other?",["62°","152°","28°","72°"],0,"90 − 28."],
  ["Which word means “same shape and same size”?",["Congruent","Similar","Supplementary","Adjacent"],0,"Similar figures can differ in size."],
  ["A line touching a circle at exactly one point is a…",["tangent","chord","secant","diameter"],0,"Tangent lines touch once."]]});
