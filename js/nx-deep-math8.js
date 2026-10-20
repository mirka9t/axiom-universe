/* =====================================================================
   AXIOM NEXUS — Mathematics, further practice (part 8)
   Percentages · Ratios, rates & conversions
   ===================================================================== */
nxDeep("pct/l1",{
 sec:[["Solved problems",[
  nxEg("Percents above 100% and below 1%","250% = 2.5, so 250% of 48 = 2.5 × 48 = <b>120</b>.<br>0.5% = 0.005, so 0.5% of 2,000 = <b>10</b>."),
  nxEg("Finding the percent","x% of 80 is 20 → x/100 × 80 = 20 → x = <b>25</b>."),
  nxEg("Fraction to percent","3/8 = 0.375 = <b>37.5%</b>.")]],
 ["Common mistakes",[
  nxTab(["Wrong","Right"],[["0.3% = 0.3","0.3% = 0.003 (divide by 100)"],["150% of 60 = 60.150","150% of 60 = 1.5 × 60 = 90"],["“Percent” is always less than 100","Values can grow by more than 100%: doubling is +100%"]],"Percent slips"),
  nxKey("To turn a percent into a decimal, move the decimal point two places left: 37.5% → 0.375; 0.8% → 0.008.")]]],
 sum:["Percent means “per hundred”: p% = p ÷ 100.","Percents above 100% mean more than the whole; below 1% are tiny fractions.","Convert fractions to percents by dividing, then multiplying by 100.","Learn benchmark fractions: 1/8 = 12.5%, 1/3 ≈ 33.3%, 3/4 = 75%.","Check that the size of the answer makes sense."],
 think:["Why can a test score never exceed 100%, while a price can increase by 200%?"],
 qs:[["Write 0.3% as a decimal.",["0.003","0.03","0.3","3"],0,"Divide by 100."],
  ["Write 7/20 as a percent.",["35%","7.2%","3.5%","72%"],0,"7 ÷ 20 = 0.35."],
  ["What is 150% of 60?",["90","40","15","600"],0,"1.5 × 60."]]});

nxDeep("pct/l2",{
 sec:[["Solved problems",[
  nxEg("Find the part","35% of 240 = 0.35 × 240 = <b>84</b>."),
  nxEg("Find the percent","18 is what percent of 72? 18 ÷ 72 = 0.25 = <b>25%</b>."),
  nxEg("Find the whole","45 is 15% of what number? whole = 45 ÷ 0.15 = <b>300</b>."),
  nxEg("In context","12 students walk to school, which is 30% of the class. Class size = 12 ÷ 0.30 = <b>40</b>.")]],
 ["One equation for all three",[
  nxF("part = percent (as a decimal) × whole"),
  "Every percent question fills two of the three slots and asks for the third. Write the equation, substitute, solve. This removes the guesswork about whether to multiply or divide.",
  nxMyth("“Of always means multiply, so 45 is 15% of what means 45 × 0.15.” Here 45 is the part and the whole is unknown: 45 = 0.15 × whole, so you divide.")]]],
 sum:["part = percent × whole covers every basic percent question.","Find the part by multiplying; the percent by dividing part by whole; the whole by dividing part by percent.","Convert percents to decimals before calculating.","Identify which number is the part and which is the whole by reading carefully.","Check: a part of a whole should be smaller than the whole when the percent is under 100%."],
 think:["Write one real question for each of the three types using your school or family."],
 qs:[["What is 40% of 85?",["34","45","3.4","340"],0,"0.4 × 85."],
  ["27 is what percent of 90?",["30%","27%","3.3%","63%"],0,"27 ÷ 90 = 0.3."],
  ["60 is 75% of what number?",["80","45","135","75"],0,"60 ÷ 0.75."]]});

nxDeep("pct/l3",{
 sec:[["Solved problems",[
  nxEg("Writing multipliers","Increase by 18% → × 1.18. Decrease by 7% → × 0.93. Increase by 150% → × 2.5."),
  nxEg("Two increases","A price rises 10% twice: 1.10 × 1.10 = 1.21 → a total increase of <b>21%</b>, not 20%."),
  nxEg("Percent change","80 → 92: (92 − 80) ÷ 80 = <b>+15%</b>. 50 → 35: (35 − 50) ÷ 50 = <b>−30%</b>."),
  nxEg("Repeated growth","A population grows 5% per year for 3 years: 1.05³ = 1.157625 → about <b>15.8%</b> in total. Repeated percent change is exactly what exponential functions model.")]],
 ["Common mistakes",[
  nxMyth("“A 50% decrease followed by a 50% increase gets you back to the start.” 0.5 × 1.5 = 0.75 — you end 25% below where you began."),
  nxKey("Percent changes multiply. Write each as a multiplier, multiply them, then turn the result back into a percent.")]]],
 sum:["Increase by r% → × (1 + r); decrease by r% → × (1 − r).","Successive changes: multiply the multipliers.","Percent change = (new − old) ÷ old.","Repeated percent change is exponential growth or decay.","Increases and decreases of the same percent don't cancel."],
 think:["A stock falls 20% one year and rises 20% the next. Has it recovered? By how much is it up or down?"],
 qs:[["What multiplier represents a 6% decrease?",["0.94","1.06","0.06","0.6"],0,"1 − 0.06."],
  ["A price goes from 200 to 250. What is the percent change?",["25%","20%","50%","2.5%"],0,"50 ÷ 200."],
  ["Two successive 50% increases are equivalent to…",["a 125% increase","a 100% increase","a 150% increase","a 75% increase"],0,"1.5 × 1.5 = 2.25."]]});

nxDeep("pct/l6",{
 sec:[["Solved problems",[
  nxEg("Profit percent","A trader buys an item for 40,000 sum and sells it for 52,000 sum. Profit = 12,000; profit percent on cost = 12,000 ÷ 40,000 = <b>30%</b>."),
  nxEg("Markup, then sale","A shop marks up a $100 item by 50% to $150, then offers 20% off: 150 × 0.8 = <b>$120</b> — still a 20% profit on cost."),
  nxEg("Simple vs. compound","$1,000 at 6% per year for 2 years.<br>Simple: 1,000 × 0.06 × 2 = $120 interest.<br>Compound (annually): 1,000 × 1.06² = $1,123.60 → $123.60 interest — $3.60 more, because year 2 earns interest on year 1's interest."),
  nxEg("Monthly compounding","$1,000 at 12% per year compounded monthly: each month × 1.01. After 1 year: 1,000 × 1.01¹² ≈ <b>$1,126.83</b> — slightly more than 12% annual compounding ($1,120).")]],
 ["Common mistakes",[
  nxTab(["Mistake","Fix"],[["Profit percent calculated on the selling price","Usually calculated on the cost price — read the question"],["Using the annual rate for each month","Divide the annual rate by 12 for monthly compounding"],["Adding markup and discount percents","Multiply the multipliers: 1.5 × 0.8 = 1.2"]],"Money slips")]]],
 sum:["Profit = selling price − cost; profit percent is usually based on cost.","Markups and discounts combine by multiplying multipliers.","Simple interest: P × r × t; compound: P(1 + r)ᵗ.","Compounding more often (monthly) gives slightly more.","Always check which base the question uses."],
 think:["Would you rather have 10% simple interest or 9% compound interest for 20 years? Work it out."],
 qs:[["An item bought for 80 is sold for 100. What is the profit percent on cost?",["25%","20%","80%","100%"],0,"20 ÷ 80."],
  ["$2,000 at 5% compounded annually for 2 years grows to…",["$2,205","$2,200","$2,100","$2,210"],0,"2,000 × 1.05²."],
  ["A $50 item is marked up 40%. What is the new price?",["$70","$54","$90","$20"],0,"50 × 1.4."]]});

nxDeep("pct/l7",{
 sec:[["Solved problems",[
  nxEg("Points vs. percent","Unemployment rises from 5% to 6%: +1 percentage point, but (6 − 5) ÷ 5 = <b>+20%</b> relative increase."),
  nxEg("Percent error","A student measures 9.6 cm for a length that is really 10 cm. Percent error = |9.6 − 10| ÷ 10 × 100% = <b>4%</b>."),
  nxEg("Percents in a table","In a survey of 200 students, 60 of the 120 girls and 30 of the 80 boys play an instrument.<br>Percent of girls who play: 60 ÷ 120 = 50%. Percent of players who are girls: 60 ÷ 90 ≈ 66.7%. Different denominators, different answers.")]],
 ["Common mistakes",[
  nxMyth("“Approval rose 3% from 30% to 33%.” It rose 3 percentage points; in relative terms, it rose 10%. Headlines often blur the two."),
  nxKey("Percent error always divides by the true (accepted) value and uses the absolute difference.")]]],
 sum:["Percentage points measure the difference between two percents; percent change is relative.","Percent error = |measured − actual| ÷ actual × 100%.","In tables, the denominator is the group named after “of” or “given”.","Read headlines carefully for points vs. percent.","State the base in words before dividing."],
 think:["Find an example in the news where a change in percentage points is reported. What is the relative change?"],
 qs:[["A rate goes from 40% to 50%. Which description is correct?",["Up 10 percentage points, a 25% increase","Up 10%","Up 25 percentage points","Up 50%"],0,"10 ÷ 40 = 25% relative."],
  ["A measurement of 48 g has a true value of 50 g. What is the percent error?",["4%","2%","4.2%","96%"],0,"2 ÷ 50."],
  ["Support rises from 30% to 33%. What is the relative increase?",["10%","3%","33%","9%"],0,"3 ÷ 30."]]});

nxDeep("ratio/l3",{
 sec:[["Solved problems",[
  nxEg("Squared units","2 m² in cm²: 1 m = 100 cm, so 1 m² = 100 × 100 = 10,000 cm² → 2 m² = <b>20,000 cm²</b>."),
  nxEg("Cubed units","1 m³ = 100 × 100 × 100 = 1,000,000 cm³ = <b>1,000 litres</b> (1 litre = 1,000 cm³)."),
  nxEg("Speed","72 km/h = 72,000 m ÷ 3,600 s = <b>20 m/s</b>."),
  nxEg("Density","A 500 g object has a volume of 200 cm³: density = 500 ÷ 200 = <b>2.5 g/cm³</b>.<br>Water's density is about 1,000 kg/m³, so 3 m³ of water has a mass of about <b>3,000 kg</b>.")]],
 ["Common mistakes",[
  nxMyth("“1 m² = 100 cm².” Square the conversion factor for areas (100² = 10,000) and cube it for volumes (100³ = 1,000,000)."),
  nxKey("Write conversion factors as fractions equal to 1 (100 cm / 1 m) and multiply, cancelling units like numbers. The units tell you whether to multiply or divide.")]]],
 sum:["Chain conversion factors written as fractions equal to 1.","Area conversions square the factor; volume conversions cube it.","1 litre = 1,000 cm³; 1 m³ = 1,000 L.","km/h ÷ 3.6 = m/s.","Density = mass ÷ volume."],
 think:["How many litres of water would fill a classroom 8 m × 6 m × 3 m?"],
 qs:[["How many cm² are in 5 m²?",["50,000","500","5,000","500,000"],0,"5 × 10,000."],
  ["2.5 litres is how many cm³?",["2,500","250","25,000","0.0025"],0,"1 L = 1,000 cm³."],
  ["Convert 90 km/h to m/s.",["25","324","15","9"],0,"90 ÷ 3.6."]]});

nxDeep("ratio/l5",{
 sec:[["Solved problems",[
  nxEg("Direct variation","The cost of apples varies directly with weight. 3 kg costs 45,000 sum. Cost of 7 kg?<br>k = 45,000 ÷ 3 = 15,000 per kg → 7 × 15,000 = <b>105,000 sum</b>."),
  nxEg("Inverse variation","6 workers take 10 days to finish a job. How long would 15 workers take (same rate)?<br>workers × days is constant: 6 × 10 = 60 → 60 ÷ 15 = <b>4 days</b>."),
  nxEg("Variation with squares","A square's area varies with the square of its side: A = s². Triple the side and the area becomes 3² = <b>9 times</b> as large."),
  nxEg("Inverse square","Light intensity varies inversely with the square of distance. Move twice as far away and the intensity becomes 1/2² = <b>¼</b>.")]],
 ["Recognising the type",[
  nxTab(["In a table…","Relationship","Equation"],[["y ÷ x is constant","Direct variation","y = kx"],["x × y is constant","Inverse variation","y = k/x"],["y ÷ x² is constant","Varies with the square","y = kx²"]],"Spotting variation"),
  nxMyth("“Inverse variation means y decreases by a fixed amount as x increases.” That's a line with negative slope. Inverse variation keeps the product constant, so the graph is a curve.")]]],
 sum:["Direct variation: y = kx; doubling x doubles y; the graph passes through the origin.","Inverse variation: y = k/x; doubling x halves y; xy is constant.","Find k from one data pair, then use it.","Squares and inverse squares produce faster changes.","Test a table by checking ratios or products."],
 think:["Is the time to drive to school inversely proportional to speed? What assumptions does that need?"],
 qs:[["y varies directly with x; y = 18 when x = 6. Find y when x = 10.",["30","24","60","3"],0,"k = 3."],
  ["y varies inversely with x; y = 4 when x = 9. Find y when x = 12.",["3","5.3","36","16"],0,"xy = 36."],
  ["8 pumps fill a tank in 6 hours. How long would 12 pumps take?",["4 hours","9 hours","3 hours","5 hours"],0,"48 pump-hours ÷ 12."]]});

nxDeep("ratio/l6",{
 sec:[["Solved problems",[
  nxEg("Scaling a recipe","3 cups of flour make 12 cookies. For 30 cookies: 3 × (30 ÷ 12) = 3 × 2.5 = <b>7.5 cups</b>."),
  nxEg("Scale drawing","A plan has a scale of 1 : 200. A wall measures 4.5 cm on the plan, so the real wall is 4.5 × 200 = 900 cm = <b>9 m</b>."),
  nxEg("Map distance","On a 1 : 25,000 map, two villages are 6 cm apart: 6 × 25,000 = 150,000 cm = <b>1.5 km</b>."),
  nxEg("Three-part ratio","Concrete is mixed cement : sand : gravel = 1 : 2 : 3. For 30 kg: total parts 6, one part = 5 kg → <b>5 kg, 10 kg, 15 kg</b>.")]],
 ["Common mistakes",[
  nxMyth("“A 1 : 200 scale means 1 cm = 200 m.” The ratio has the same units on both sides: 1 cm represents 200 cm (2 m). Convert the units at the end."),
  nxKey("In a ratio table, multiply or divide both quantities by the same number — never add the same amount to both.")]]],
 sum:["Ratio tables scale both quantities by the same factor.","Double number lines show two quantities that grow together.","Scale 1 : n means 1 unit represents n of the same unit.","For multi-part ratios, find the value of one part first.","Convert units after scaling."],
 think:["Measure your desk and draw it at a scale of 1 : 10. What size is the drawing?"],
 qs:[["On a 1 : 50 plan, a room is 7 cm long. What is its real length?",["3.5 m","350 m","35 cm","7 m"],0,"7 × 50 = 350 cm."],
  ["4 pens cost 6,000 sum. How much do 10 pens cost?",["15,000 sum","12,000 sum","24,000 sum","16,000 sum"],0,"1,500 each."],
  ["On a 1 : 100,000 map, 3.2 cm represents…",["3.2 km","32 km","320 m","0.32 km"],0,"320,000 cm = 3.2 km."]]});
