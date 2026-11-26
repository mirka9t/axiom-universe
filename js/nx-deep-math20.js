/* =====================================================================
   AXIOM NEXUS — Mathematics, deeper lessons (part 20)
   Data, probability, rates & problem solving
   ===================================================================== */
nxDeep("data/l3",{
 sec:[["Percent of what?",[
  "In data questions the same number can be a percent of three different wholes, and the SAT tests whether you pick the right one. In the table below, 48 is 60% of the ninth graders, 53% of the bus riders and 24% of everyone.",
  nxTab(["","Bus","Walk","Total"],[["9th grade","48","32","80"],["10th grade","42","78","120"],["Total","90","110","200"]],"How 200 students get to school"),
  "Read the question's “of” or “among” to find the whole: “What percent <b>of ninth graders</b> take the bus?” uses 80; “What percent <b>of bus riders</b> are ninth graders?” uses 90.",
  nxKey("A random sample lets you estimate a whole population, with a margin of error. “56% ± 4%” means the true value is plausibly between 52% and 60% — not exactly 56%.")]],
 ["Solved problems",[
  nxEg("Row percent","Percent of 9th graders who ride the bus: 48 ÷ 80 = <b>60%</b>."),
  nxEg("Column percent","Percent of bus riders who are 9th graders: 48 ÷ 90 ≈ <b>53.3%</b>."),
  nxEg("From a sample to a town","In a random sample of 250 voters, 140 support a plan (56%). In a town of 18,000 voters, about 0.56 × 18,000 = <b>10,080</b> are expected to support it.")]]],
 sum:["Find the whole from “of” or “among”.","Row, column and total percents differ.","Random samples estimate populations.","Projection: sample percent × population.","A margin of error gives a range, not a single value."],
 think:["Why would asking 250 people outside a gym be a bad way to estimate how many townspeople exercise?"],
 qs:[["Using the table, what percent of walkers are 10th graders?",["About 70.9%","65%","39%","55%"],0,"78 ÷ 110."],
  ["In a random sample of 400 phones, 12 are faulty. About how many faulty phones are expected in 15,000?",["450","4,500","1,200","45"],0,"3% of 15,000."],
  ["A survey reports 40% ± 3%. The true value is plausibly…",["between 37% and 43%","exactly 40%","between 40% and 43%","between 34% and 46%"],0,"Add and subtract the margin."]]});

nxDeep("data/l7",{
 sec:[["What each display can and can't tell you",[
  nxTab(["Display","Shows","Can't show"],[["Dot plot","every single value","—"],["Histogram","how many values fall in each interval (bin)","exact values, so only roughly the mean or median"],["Box plot","min, Q1, median, Q3, max","the number of values or their exact shape"]],"Three displays"),
  "A box plot cuts the data into four groups with (about) the same number of values each. A long whisker or a wide part of the box doesn't mean more data — it means those values are more spread out.",
  nxKey("Outlier check: a value is unusually far out if it is below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR."),
  nxMyth("“The longer section of the box holds more data.” Each section holds about 25% of the data; length shows spread, not count.")]],
 ["Solved problems",[
  nxEg("Reading a box plot","Min 12, Q1 18, median 25, Q3 31, max 40. IQR = 31 − 18 = <b>13</b>; range = 40 − 12 = <b>28</b>; about half the values lie between 18 and 31."),
  nxEg("Is 40 an outlier?","Q3 + 1.5 × 13 = 31 + 19.5 = 50.5. Since 40 < 50.5, <b>no</b>."),
  nxEg("Median from a histogram","Bins 0–10: 4, 10–20: 7, 20–30: 5, 30–40: 4 (20 values). The median is between the 10th and 11th values; the running total reaches 11 inside 10–20, so the median is <b>in the 10–20 bin</b>.")]]],
 sum:["Dot plots show every value.","Histograms show counts per bin, not exact values.","Box plots show the five-number summary.","Each quarter of a box plot holds about 25% of the data.","Outliers: beyond 1.5 × IQR from the box."],
 think:["Two box plots have the same median, but one box is twice as wide. What does that tell you about the students they describe?"],
 qs:[["A box plot has Q1 = 20 and Q3 = 35. What is the IQR?",["15","55","27.5","20"],0,"Q3 − Q1."],
  ["About what fraction of the data lies between Q1 and the median?",["About 25%","About 50%","About 75%","It depends on the width"],0,"Each quarter holds about 25%."],
  ["Can a histogram tell you the exact median?",["No — only which bin it is in","Yes, always","Only if it is symmetric","Only if the bins are equal"],0,"Exact values are hidden inside bins."]]});

nxDeep("data/l10",{
 sec:[["How spread reacts to changes",[
  "Standard deviation measures the typical distance of the values from the mean. Small SD: values huddle close to the mean. Large SD: they scatter. On the SAT you almost never compute it — you reason about it.",
  nxTab(["Change to every value","Mean","Range, IQR, SD"],[["Add the same number k","+ k","unchanged"],["Multiply by k (k > 0)","× k","× k"],["Add an extreme outlier","moves a lot","range and SD grow a lot; IQR barely changes"]],"What happens to centre and spread"),
  nxMyth("“Adding 10 points to everyone's score increases the spread.” Everyone moves together, so the distances between scores — and the SD — stay the same.")]],
 ["Solved problems",[
  nxEg("A classic set","2, 4, 4, 4, 5, 5, 7, 9 has mean 5 and (population) standard deviation exactly <b>2</b>. Add 10 to each value: the mean becomes 15, the SD is still 2. Multiply each by 3: the SD becomes <b>6</b>."),
  nxEg("Same mean, different spread","Two classes both average 70. Class A's scores are all between 68 and 72; class B's range from 40 to 100. <b>Class B</b> has the larger standard deviation."),
  nxEg("Robust or not","For 3, 5, 6, 8, 100: the range is 97, but the IQR is about the middle values only — the 100 barely affects it. Use the IQR (and median) when there are outliers.")]]],
 sum:["SD ≈ the typical distance from the mean.","Adding a constant doesn't change spread.","Multiplying by k multiplies spread by k.","Outliers inflate range and SD, not much the IQR.","Compare spread by how tightly values cluster."],
 think:["Can a data set have a standard deviation of 0? What would it look like?"],
 qs:[["If every value increases by 5, the standard deviation…",["stays the same","increases by 5","is multiplied by 5","decreases by 5"],0,"The values move together."],
  ["Which is least affected by one extreme outlier?",["The IQR","The range","The standard deviation","The mean"],0,"It uses only the middle half."],
  ["Set A: 10, 10, 10, 10. Set B: 5, 10, 15, 10. Which has the larger SD?",["B","A","They are equal","It can't be told"],0,"A has no spread at all."]]});

nxDeep("prob/l1",{
 sec:[["Solved problems",[
  nxEg("Two dice","The sum is 8 in 5 of the 36 equally likely outcomes (2+6, 3+5, 4+4, 5+3, 6+2): P = <b>5/36</b>."),
  nxEg("“Not”","A bag has 5 red, 3 blue and 2 green marbles. P(not blue) = 1 − 3/10 = <b>7/10</b>."),
  nxEg("“At least one”","P(at least one head in 3 coin flips) = 1 − P(no heads) = 1 − 1/8 = <b>7/8</b>.")]],
 ["Probabilities live between 0 and 1",[
  "A probability of 0 means impossible, 1 means certain, and everything else is in between — a probability can never be negative or greater than 1. When outcomes are equally likely, P = favourable outcomes ÷ total outcomes.",
  nxMyth("“A coin that landed heads five times is due for tails.” Coins have no memory: each flip is still 1/2. (This mistake is called the gambler's fallacy.)")]]],
 sum:["P = favourable ÷ total, for equally likely outcomes.","0 ≤ P ≤ 1.","P(not A) = 1 − P(A).","“At least one” = 1 − P(none).","Independent events have no memory."],
 think:["Is it more likely to roll at least one 6 in four rolls of one die, or a double 6 in 24 rolls of two dice? (A famous 17th-century puzzle.)"],
 qs:[["What is the probability that two dice sum to 7?",["1/6","7/36","1/12","1/7"],0,"6 of 36 outcomes."],
  ["What is P(at least one six in two rolls)?",["11/36","1/3","1/36","10/36"],0,"1 − 25/36."],
  ["A fair coin has landed heads 5 times in a row. What is P(heads) next?",["1/2","Less than 1/2","More than 1/2","1/32"],0,"Each flip is independent."]]});

nxDeep("prob/l2",{
 sec:[["Counting before you divide",[
  "The <b>multiplication principle</b>: if one choice can be made in m ways and another in n ways, together they can be made in m × n ways. Arranging n different objects in a line gives n × (n − 1) × … × 1 = n! orders. When order doesn't matter (choosing a team rather than lining it up), divide out the repeated orders: choosing 2 from 5 is (5 × 4) ÷ 2 = 10.",
  nxF("P(A or B) = P(A) + P(B) − P(A and B)"),
  nxMyth("“P(red or king) = 26/52 + 4/52.” The two red kings would be counted twice; subtract them: 28/52 = 7/13.")]],
 ["Solved problems",[
  nxEg("Outfits","4 shirts and 3 pairs of trousers: <b>12 outfits</b>."),
  nxEg("Codes","Three-letter codes from 26 letters, repeats allowed: 26³ = <b>17,576</b>."),
  nxEg("Arranging","5 different books on a shelf: 5! = <b>120</b> orders."),
  nxEg("Or","P(red or king) = 26/52 + 4/52 − 2/52 = <b>7/13</b>.")]]],
 sum:["m choices then n choices: m × n.","n objects in a line: n!.","If order doesn't matter, divide out repeated orders.","P(A or B) = P(A) + P(B) − P(A and B).","Count carefully before dividing."],
 think:["How many different handshakes happen if 10 people each shake hands once with everyone else? Why do you divide by 2?"],
 qs:[["A menu has 3 starters, 5 mains and 2 desserts. How many three-course meals?",["30","10","15","60"],0,"3 × 5 × 2."],
  ["In how many ways can 4 people stand in a line?",["24","16","12","4"],0,"4! = 24."],
  ["From a 52-card deck, what is P(red or face card)?",["8/13","19/26","1/2","6/13"],0,"(26 + 12 − 6)/52."]]});

nxDeep("prob/l5",{
 sec:[["When the first event changes the second",[
  nxF("P(A and B) = P(A) × P(B | A)"),
  "P(B | A) — “B given A” — is the probability of B once you know A happened. Drawing without replacement changes it: after taking one red marble out, fewer reds are left. Events are <b>independent</b> exactly when knowing A doesn't change B: P(B | A) = P(B), which is the same as P(A and B) = P(A) × P(B).",
  nxMyth("“P(A | B) = P(B | A).” Most professional basketball players are tall, but most tall people are not professional basketball players. The base (“given”) group is different.")]],
 ["Solved problems",[
  nxEg("Without replacement","4 red and 6 blue marbles; draw two. P(both red) = 4/10 × 3/9 = <b>2/15</b>. With replacement it would be 4/10 × 4/10 = 4/25."),
  nxEg("Testing independence","P(A) = 0.5, P(B) = 0.4, P(A and B) = 0.2. Since 0.5 × 0.4 = 0.2, A and B are <b>independent</b>."),
  nxEg("From a table","Of 50 chess players, 20 also play piano. P(piano | chess) = 20/50 = <b>2/5</b> — the “given” group is the 50 chess players.")]]],
 sum:["P(A and B) = P(A) × P(B | A).","Without replacement, the second probability changes.","Independent: P(B | A) = P(B).","The “given” event is the new whole.","P(A | B) is usually not P(B | A)."],
 think:["A test is 99% accurate for a disease that 1 in 1,000 people have. If someone tests positive, is it likely they have the disease? (Try 100,000 people.)"],
 qs:[["Two cards are drawn without replacement. What is P(both aces)?",["1/221","1/169","2/52","1/13"],0,"4/52 × 3/51."],
  ["A and B are independent with P(A) = 0.3 and P(B) = 0.5. What is P(A and B)?",["0.15","0.8","0.2","0.35"],0,"Multiply."],
  ["Of 50 students who play chess, 20 also play piano. What is P(piano | chess)?",["2/5","1/5","2/7","5/2"],0,"20 out of the 50 chess players."]]});

nxDeep("ratio/l2",{
 sec:[["Solved problems",[
  nxEg("Scaling a price","3 kg of apples cost $7.50, so 1 kg costs $2.50 and 8 kg cost <b>$20</b>."),
  nxEg("Better buy","12 oz for $3.60 is $0.30 per ounce; 20 oz for $5.40 is $0.27 per ounce. The <b>20 oz</b> pack is cheaper per ounce."),
  nxEg("Speed","90 km in 1.5 h is 60 km/h. At that speed, 210 km takes 210 ÷ 60 = <b>3.5 h</b>."),
  nxEg("Inverse proportion","6 workers finish a job in 10 days, so the job is 60 worker-days. 4 workers need 60 ÷ 4 = <b>15 days</b>.")]],
 ["Direct or inverse?",[
  "In a <b>direct</b> proportion both quantities grow together (twice the apples, twice the cost), so their ratio stays fixed. In an <b>inverse</b> proportion one grows as the other shrinks (more workers, fewer days), so their product stays fixed. Ask yourself which one the story describes before setting up the equation.",
  nxMyth("“More workers means more days, because 6 : 10 = 4 : x.” That sets up a direct proportion for an inverse situation and gives 6⅔ days instead of 15.")]]],
 sum:["Find the unit rate, then scale.","Compare deals by price per unit.","Distance = speed × time.","Direct proportion: the ratio is constant.","Inverse proportion: the product is constant."],
 think:["A recipe for 4 people uses 300 g of rice. How much for 10 people? Is cooking time also proportional to the number of people?"],
 qs:[["5 notebooks cost $8.75. How much do 12 cost?",["$21.00","$20.00","$17.50","$24.00"],0,"$1.75 each."],
  ["Which is the better buy?",["3 L for $4.80","2 L for $3.40","They're the same","It can't be told"],0,"$1.60 per litre vs $1.70."],
  ["8 pumps empty a tank in 6 hours. How long do 12 pumps take?",["4 hours","9 hours","3 hours","5 hours"],0,"48 pump-hours ÷ 12."]]});

nxDeep("meas/l4",{
 sec:[["Square the factor for area, cube it for volume",[
  "1 m = 100 cm, but a square metre is 100 cm by 100 cm, so 1 m² = 100 × 100 = <b>10,000 cm²</b>. A cubic metre is 100 × 100 × 100 = <b>1,000,000 cm³</b>, which is 1,000 litres. Likewise 1 ft² = 12² = 144 in² and 1 yd³ = 3³ = 27 ft³.",
  "For rates, convert the top and the bottom separately: 72 km/h = 72,000 m ÷ 3,600 s = 20 m/s. A quick rule: km/h ÷ 3.6 = m/s.",
  nxMyth("“1 m² = 100 cm².” That's 1 m converted to cm. Area has two dimensions, so the factor is squared.")]],
 ["Solved problems",[
  nxEg("Area","A 2.5 m² poster is 2.5 × 10,000 = <b>25,000 cm²</b>."),
  nxEg("Volume","A tank of 0.8 m³ holds 0.8 × 1,000 = <b>800 L</b>."),
  nxEg("Speed","3 ft/s = 3 × 3,600 ÷ 5,280 ≈ <b>2.05 mph</b> (3,600 s in an hour, 5,280 ft in a mile).")]]],
 sum:["Length factor k → area factor k² → volume factor k³.","1 m² = 10,000 cm²; 1 m³ = 1,000 L.","1 ft² = 144 in²; 1 yd³ = 27 ft³.","Convert both parts of a rate.","km/h ÷ 3.6 = m/s."],
 think:["A model car is built at a scale of 1 : 20. How many times more paint does the real car need? How many times heavier is it, if made of the same material?"],
 qs:[["How many cm² are in 2.5 m²?",["25,000","250","2,500","250,000"],0,"× 10,000."],
  ["How many ft³ are in 3 yd³?",["81","9","27","243"],0,"3 × 27."],
  ["15 m/s is how many km/h?",["54","4.17","900","25"],0,"× 3.6."]]});

nxDeep("wp/l4",{
 sec:[["Solved problems",[
  nxEg("Towards each other","Two trains 300 km apart travel towards each other at 70 and 80 km/h. Together they close 150 km each hour, so they meet after <b>2 hours</b>."),
  nxEg("Catching up","A truck leaves at 60 km/h; a car follows an hour later at 80 km/h. The gap is 60 km and closes at 20 km/h, so the car catches up after <b>3 hours</b> of driving."),
  nxEg("Working together","A can do a job in 6 h, B in 3 h. Per hour: 1/6 + 1/3 = 1/2 of the job, so together <b>2 hours</b>."),
  nxEg("A leak","A pipe fills a tank in 4 h; a drain empties it in 12 h. Net per hour: 1/4 − 1/12 = 1/6 — full in <b>6 hours</b>."),
  nxEg("Diluting","How much water turns 10 L of 30% salt solution into 20%? The salt stays 3 L: 3 = 0.20(10 + w) → <b>w = 5 L</b>.")]],
 ["One idea behind all three",[
  "Motion, work and mixture problems all use amount = rate × time (or amount = concentration × volume). When things act together, their <b>rates</b> add (or subtract), never their times. In mixtures, track the pure substance: it is the one quantity that doesn't change when you add water.",
  nxMyth("“Two people who take 6 h and 3 h take 4.5 h together (the average).” Working together must be faster than the faster person alone: 2 h.")]]],
 sum:["Amount = rate × time.","Moving towards each other: add speeds.","Catching up: subtract speeds.","Working together: add rates (jobs per hour).","Mixtures: track the pure substance."],
 think:["Two people working together take 4 hours. One alone takes 6 hours. How long does the other take alone?"],
 qs:[["Two cyclists 45 km apart ride towards each other at 12 and 18 km/h. When do they meet?",["After 1.5 h","After 2 h","After 1 h","After 2.5 h"],0,"45 ÷ 30."],
  ["One painter takes 5 h, another 20 h. Together?",["4 h","12.5 h","15 h","3 h"],0,"1/5 + 1/20 = 1/4."],
  ["How much water must be added to 6 L of 50% juice to make 30% juice?",["4 L","2 L","3 L","6 L"],0,"3 = 0.3(6 + w)."]]});

nxDeep("solve/l3",{
 sec:[["Solved problems",[
  nxEg("List it: handshakes","6 people each shake hands once with everyone else. Person 1 shakes 5 hands, person 2 four new ones, … : 5 + 4 + 3 + 2 + 1 = <b>15</b> (in general n(n − 1)/2)."),
  nxEg("Table it: ages","Ann is 3 times as old as Ben. In 10 years she'll be twice his age. Table: now (3b, b), later (3b + 10, b + 10). 3b + 10 = 2(b + 10) → b = 10: <b>Ben 10, Ann 30</b>."),
  nxEg("List it systematically","Ways to make 30¢ from quarters, dimes and nickels, starting with the biggest coin: (1Q, 1N), (3D), (2D, 2N), (1D, 4N), (6N) — <b>5 ways</b>."),
  nxEg("Draw it","A snail in a 10 m well climbs 3 m each day and slips 2 m each night. After 7 days and nights it is at 7 m; on day 8 it climbs to 10 m and is out — <b>day 8</b>, not day 10.")]],
 ["Why making it visible works",[
  "Working memory can only juggle a few things at once. A sketch, a table or an organised list moves the information out of your head and onto paper, so you can see patterns — and you stop double-counting or missing cases. Start the list with the largest item, change one thing at a time, and you'll know when you've found them all.",
  nxKey("On the SAT, a 20-second sketch often saves two minutes of algebra — and catches traps like the snail's last day.")]]],
 sum:["Draw it, table it, or list it.","Lists: start from the biggest and change one thing at a time.","Tables organise before-and-after stories.","Sketches reveal traps and edge cases.","Check your answer against the story."],
 think:["How many squares (of any size) are on a 4 × 4 grid? Make a list by size."],
 qs:[["How many handshakes happen among 8 people?",["28","56","64","16"],0,"8 × 7 ÷ 2."],
  ["In how many ways can you make 25¢ using only nickels and dimes?",["3","2","4","5"],0,"(2D, 1N), (1D, 3N), (5N)."],
  ["How many rectangles with whole-number sides have perimeter 20?",["5","10","4","6"],0,"l + w = 10 with l ≥ w ≥ 1."]]});
