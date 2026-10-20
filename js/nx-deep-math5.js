/* =====================================================================
   AXIOM NEXUS — Mathematics, further chapters (part 5)
   Top 20 SAT traps · The digital SAT & test day
   Test details follow the College Board's published information for
   the digital SAT; the College Board website is the final authority.
   ===================================================================== */
nxDeep("traps/l1",{
 sec:[["More reading traps, worked through",[
  nxEg("Answer the question asked","If 2x + 3y = 12 and y = 2, what is 4x?<br>2x + 6 = 12 → x = 3. Trap answer: <b>3</b>. Asked: 4x = <b>12</b>."),
  nxEg("Unit conversion","A train travels at 72 km/h. What is its speed in metres per second?<br>72 km/h = 72,000 m ÷ 3,600 s = <b>20 m/s</b>. Trap answer: 72.<br>Shortcut: km/h ÷ 3.6 = m/s."),
  nxEg("NOT questions","Which of the following is NOT a factor of 36? A) 4 B) 6 C) 8 D) 9.<br>36 ÷ 8 = 4.5, so the answer is <b>C</b>. Students who look for a factor stop at A."),
  nxEg("Percent of what?","In a class of 40, 75% passed an exam, and 20% of those who passed earned an A. How many earned an A?<br>Passed: 0.75 × 40 = 30. A grades: 0.20 × 30 = <b>6</b>. Trap: 0.20 × 40 = 8."),
  nxEg("Rounding instructions","Write 2/3 as a decimal to the nearest hundredth: <b>0.67</b>. To the nearest tenth: 0.7. Read which place is asked before rounding.")]],
 ["A defensive routine",[
  nxOl(["Underline the quantity asked for (2x, the positive root, the total, the percent).","Circle units and words like NOT, EXCEPT, LEAST, MOST.","Before choosing, reread the question and compare it with what you calculated."]),
  nxKey("Most “silly mistakes” are actually reading mistakes. A three-second reread before choosing prevents many of them.")]]],
 sum:["Trap 1: answering a different question — underline what's asked.",
  "Trap 2: units — write units next to every number; km/h ÷ 3.6 = m/s.",
  "Trap 3: NOT / EXCEPT / LEAST — write the word on your scratch paper.",
  "Trap 4: percent of the wrong whole — find the word after “of”.",
  "Trap 5: rounding too early or to the wrong place."],
 think:["Which of these five traps has cost you points before?","Write your own question with a “percent of what?” trap."],
 qs:[["If 3x − 4 = 11, what is x + 5?",["10","5","15","7"],0,"x = 5, so x + 5 = 10."],
  ["Convert 54 km/h to m/s.",["15","54","194.4","5.4"],0,"54 ÷ 3.6 = 15."],
  ["Of 60 students, 40% play chess, and half of the chess players also play football. How many play both?",["12","24","30","20"],0,"0.4 × 60 = 24; half is 12."]]});

nxDeep("traps/l2",{
 sec:[["More algebra traps",[
  nxEg("Dividing by a variable","Solve x² = 3x.<br>Trap: divide both sides by x → x = 3, losing a solution.<br>Correct: x² − 3x = 0 → x(x − 3) = 0 → <b>x = 0 or x = 3</b>.<br>Rule: never divide by an expression that could be zero; factor instead."),
  nxEg("Square roots of squares","√(x²) is |x|, not x. If x = −5, √(x²) = √25 = 5 = |−5|.<br>So x² = 49 gives x = 7 or x = −7, not just 7."),
  nxEg("Cancelling correctly","(6x + 12)/6 = 6(x + 2)/6 = <b>x + 2</b> ✓ (6 is a factor of the whole numerator).<br>(x + 6)/6 cannot be simplified to x + 1 or x: 6 is a term, not a factor of the whole numerator."),
  nxEg("Negative signs","5 − (2x − 3) = 5 − 2x + 3 = <b>8 − 2x</b>.<br>Trap: 5 − 2x − 3 = 2 − 2x.")]],
 ["Inequality direction",[
  nxEg("Flip when multiplying or dividing by a negative","−3x > 12 → x < −4.<br>Test x = −5: −3(−5) = 15 > 12 ✓. Test x = 0: 0 > 12 ✗ — confirms x must be less than −4."),
  nxMyth("“You also flip the sign when subtracting a negative.” Only multiplying or dividing by a negative number flips an inequality. Adding or subtracting any number never does.")]]],
 sum:["Trap 6: a minus before brackets changes every sign inside.",
  "Trap 7: multiplying or dividing an inequality by a negative flips it.",
  "Trap 8: squaring creates extraneous solutions — check in the original.",
  "Trap 9: (a + b)² ≠ a² + b²; trap 10: cancel factors, never terms.",
  "Don't divide by a variable that could be zero; √(x²) = |x|."],
 think:["Find a pair of values where (a + b)² and a² + b² are equal. What's special about them?","Explain to a friend why (x + 6)/6 can't become x + 1."],
 qs:[["Solve x² = 5x.",["x = 0 or x = 5","x = 5 only","x = 0 only","x = −5 or x = 5"],0,"x(x − 5) = 0."],
  ["Simplify 7 − (3 − 2x).",["4 + 2x","4 − 2x","10 − 2x","10 + 2x"],0,"7 − 3 + 2x."],
  ["Solve −4x ≤ 20.",["x ≥ −5","x ≤ −5","x ≥ 5","x ≤ 5"],0,"Divide by −4 and flip."]]});

nxDeep("traps/l3",{
 sec:[["More number traps",[
  nxEg("Average speed","A car drives 120 km at 30 km/h, then 120 km back at 60 km/h.<br>Time: 120 ÷ 30 = 4 h, 120 ÷ 60 = 2 h. Total 240 km in 6 h → <b>40 km/h</b>, not 45.<br>The car spends more time at the slower speed, so the average leans toward it."),
  nxEg("“More than” vs. “less than” percents","A is 25% more than B. If B = 80, A = 80 × 1.25 = 100.<br>Then B is 20 less than A, which is 20% <b>less</b> than A (20 ÷ 100), not 25%.<br>The base changes, so the percentage changes."),
  nxEg("Percentage points","An interest rate rises from 4% to 5%: up <b>1 percentage point</b>, but up <b>25 percent</b> (1 ÷ 4)."),
  nxEg("Rounding in context","130 students travel in buses holding 40 each: 130 ÷ 40 = 3.25 → <b>4 buses</b> (you need enough).<br>With 50,000 sum and tickets at 15,000 sum: 3.33 → <b>3 tickets</b> (you can only afford whole tickets).")]],
 ["The pattern behind these traps",[
  "Almost every number trap comes from using the wrong <b>whole</b>: averaging speeds instead of using total distance and total time; taking a percentage of the new value instead of the original; dividing by part of a ratio instead of the total; or ignoring that real objects come in whole numbers.",
  nxKey("Before calculating, ask: what is the whole here? Total distance and time, the original amount, the sum of the ratio parts, a whole number of objects.")]]],
 sum:["Trap 11: average speed = total distance ÷ total time, not the average of speeds.",
  "Trap 12: successive percent changes multiply (1.2 × 0.8 = 0.96).",
  "Trap 13: percentage points ≠ percent change.",
  "Trap 14: ratio 2 : 3 means the first part is 2/5 of the whole.",
  "Trap 15: round up when you need enough; round down when you can only afford whole items."],
 think:["Why is the average speed for a round trip always closer to the slower speed?","Find a news headline that confuses percentage points with percent."],
 qs:[["You cycle 30 km at 10 km/h and 30 km at 30 km/h. Average speed?",["15 km/h","20 km/h","25 km/h","18 km/h"],0,"Time 3 + 1 = 4 h; 60 ÷ 4 = 15."],
  ["X is 50% more than Y. By what percent is Y less than X?",["About 33.3%","50%","25%","66.7%"],0,"If Y = 100, X = 150; 50 ÷ 150 ≈ 33.3%."],
  ["250 people must cross a river in boats that hold 30 each. How many trips are needed?",["9","8","8.33","10"],0,"250 ÷ 30 = 8.33…, so 9 trips."]]});

nxDeep("traps/l4",{
 sec:[["More geometry and data traps",[
  nxEg("Diameter in the formula","A circle has diameter 14. Area = π × 7² = <b>49π</b>. Trap: π × 14² = 196π — four times too big."),
  nxEg("“Not drawn to scale”","A triangle looks isosceles in the figure, but the question gives sides 5, 6 and 7. Use the numbers, not the picture: it is scalene."),
  nxEg("Box plots","A box plot's box spans from Q₁ to Q₃ and contains the middle <b>50%</b> of the data — regardless of how wide the box looks. A longer whisker doesn't mean more data points; it means the values are more spread out."),
  nxEg("Conditional confusion","In a survey, 40 of 50 basketball players are tall, and 40 of 200 tall students play basketball.<br>P(tall | basketball) = 40/50 = 80%. P(basketball | tall) = 40/200 = 20%.<br>Trap: treating these as the same number.")]],
 ["Checking plausibility",[
  nxUl(["An area answer must have square units; a volume answer cubic units.","A probability must be between 0 and 1.","A hypotenuse must be the longest side.","A median can't be outside the range of the data.","A percent increase from a small base can be huge; check which base is used."]),
  nxKey("A ten-second plausibility check — units, size, range — catches errors that careful algebra misses.")]]],
 sum:["Trap 16: halve the diameter before using r.",
  "Trap 17: areas scale by k², volumes by k³.",
  "Trap 18: trust given measurements, not the picture, unless marked.",
  "Trap 19: correlation in observational data isn't causation.",
  "Trap 20: with outliers, the median describes the centre better than the mean."],
 think:["Why might a test say “figure not drawn to scale”?","Write a two-way table where P(A | B) and P(B | A) are very different."],
 qs:[["A circle has diameter 20. Its area is kπ. What is k?",["100","400","20","10"],0,"r = 10, area = 100π."],
  ["The side lengths of a cube are tripled. Its volume becomes…",["27 times larger","9 times larger","3 times larger","6 times larger"],0,"3³ = 27."],
  ["In a box plot, what fraction of the data lies inside the box?",["About half","About a quarter","All of it","It depends on the box width"],0,"The box spans Q₁ to Q₃."]]});

nxDeep("satday/l1",{
 sec:[["How student-produced responses work",[
  "About a quarter of the math questions ask you to type your own answer. The official rules include:",
  nxUl(["Positive answers can use up to <b>5 characters</b>, and negative answers up to <b>6</b> (including the minus sign).","<b>Fractions</b> are fine (7/2); <b>mixed numbers</b> are not (enter 3.5 or 7/2, never 3 1/2).","If a decimal is too long, enter it to fill the space: 2/3 can be entered as .6666, .6667, 0.666 or 0.667 (not 0.66 or 0.67).","Don't type symbols such as %, $, units or commas.","If there are several correct answers, enter just one."]),
  nxMyth("“I should round decimals to two places.” For long decimals, the SAT expects you to fill the available characters (like .6667). A shorter rounded answer such as 0.67 is marked wrong.")]],
 ["What's on the reference sheet",[
  "Every math question gives access to a reference sheet with: the area and circumference of a circle; the areas of a rectangle and a triangle; the Pythagorean theorem; the side ratios of 30-60-90 and 45-45-90 triangles; the volumes of a rectangular prism, cylinder, sphere, cone and pyramid; and the facts that a circle has 360° (2π radians) and a triangle's angles sum to 180°.",
  "You don't need to memorise those formulas — but knowing them saves the time of looking them up. Formulas not on the sheet, such as the quadratic formula, slope, and the distance formula, must be known."]],
 ["How questions are ordered",[
  "Unlike Reading and Writing, math questions are not grouped by topic; each module's questions generally run from easier to harder. That means early questions are worth securing carefully, and the last few in a module are where flagging and returning pays off most."]]],
 sum:["R&W: 2 modules × 27 questions, 32 minutes each; Math: 2 × 22 questions, 35 minutes each; 10-minute break.",
  "Each section is scored 200–800; total 400–1600; there is no penalty for wrong answers.",
  "About a quarter of math questions are student-produced responses with specific entry rules.",
  "The reference sheet covers common area, volume and triangle facts — but not slope or the quadratic formula.",
  "Math questions generally get harder within each module."],
 think:["How would you enter 5/12 in a student-produced response box?","Which formulas not on the reference sheet do you still need to memorise?"],
 qs:[["Which entry is NOT acceptable for an answer of 3½?",["3 1/2","3.5","7/2","3.50"],0,"Mixed numbers aren't accepted."],
  ["Which formula must you memorise because it is not on the reference sheet?",["The quadratic formula","Area of a circle","Volume of a cylinder","The Pythagorean theorem"],0,"It isn't provided."],
  ["How many minutes is each math module?",["35","32","70","22"],0,"Two modules of 35 minutes."]]});

nxDeep("satday/l2",{
 sec:[["Using adaptivity to your advantage",[
  nxUl(["<b>Module 1 is the gatekeeper.</b> Work steadily and accurately; careless mistakes here can route you to the easier Module 2.","<b>Don't read the routing.</b> A hard Module 2 is a good sign, not a reason to panic.","<b>Every question deserves an answer.</b> Unscored pretest questions can't be identified, and there's no penalty for guessing."])]],
 ["Score reports and sending scores",[
  "Your score report shows a total score (400–1600), the two section scores and percentiles comparing you with other test-takers. Scores usually appear in your College Board account some days after the test — check the official dates for your test.",
  "Many universities “superscore” — combining your best Reading and Writing and best Math from different test dates — but policies differ. Check each university's own rules."]],
 ["Practise like the real thing",[
  nxEg("A realistic practice routine","Take full Bluebook practice tests on the same kind of device you'll use on test day, at the same time of morning, with the 10-minute break and no phone.<br>Afterwards, review every error by type (see the 800-zone checklist).<br>Space full tests at least a week apart, with targeted practice in between."),
  nxKey("Familiarity reduces anxiety: the more the real test feels like your practice, the more of your attention goes to the questions.")]]],
 sum:["The test adapts by module: Module 1 performance decides Module 2's difficulty.",
  "Top scores need a strong Module 1 and high accuracy in the harder Module 2.",
  "Score reports show totals, section scores and percentiles; many universities superscore.",
  "There's no penalty for guessing; answer every question.",
  "Practise in Bluebook under realistic conditions and review every error."],
 think:["How would you feel if Module 2 seemed much harder? What would you tell yourself?","Plan your next full practice test: day, time and device."],
 qs:[["A student finds Math Module 2 much harder than Module 1. This most likely means…",["they did well on Module 1","they did badly on Module 1","the test is broken","nothing at all"],0,"Strong Module 1 performance leads to the harder Module 2."],
  ["What does “superscoring” mean?",["Combining your best section scores from different test dates","Adding bonus points for hard questions","Rounding scores up","Taking the test twice in one day"],0,"Policies vary by university."],
  ["Is there a penalty for a wrong answer on the digital SAT?",["No","Yes, a quarter point","Yes, one point","Only in Module 2"],0,"Never leave blanks."]]});

nxDeep("satday/l3",{
 sec:[["Bluebook tools in detail",[
  nxTab(["Tool","How it helps"],[["Desmos graphing calculator","Built into every math question; the same interface as the free online Desmos"],["Reference sheet","Formulas for area, volume and special triangles"],["Mark for review","Flag questions; the review page shows which are flagged or unanswered"],["Answer eliminator","Cross out choices you've ruled out"],["Annotation and highlighting","Available in Reading and Writing passages"],["Countdown timer","Can be hidden; a warning appears near the end"]],"Tools in Bluebook"),
  "You may also bring an approved handheld calculator if you prefer one. Check the College Board's approved list."]],
 ["If something goes wrong",[
  "If your device has a problem, raise your hand and tell the proctor. Bluebook saves your progress and is designed to let you continue — you won't lose answers because a laptop freezes. Make sure your device is fully charged and bring your charger anyway.",
  nxLife("Install Bluebook early and complete the exam setup before test day. Doing it the night before, when servers are busy and you're nervous, is a common source of avoidable stress.")]]],
 sum:["The test runs in the Bluebook app on a laptop or tablet.",
  "Desmos, a reference sheet, mark-for-review, an answer eliminator and a timer are built in.",
  "An approved handheld calculator is also allowed.",
  "Bluebook saves progress if a device has problems; tell the proctor immediately.",
  "Install Bluebook and complete setup well before test day."],
 think:["Which Bluebook tool will you practise most before the test?","What's on your test-day device checklist?"],
 qs:[["Which tool lets you cross out answer choices?",["The answer eliminator","Mark for review","The reference sheet","Desmos"],0,"It's the built-in strike-out tool."],
  ["What should you do if your device freezes during the test?",["Tell the proctor; Bluebook saves progress","Restart the whole test at home","Leave the test centre","Keep clicking until it works"],0,"Proctors are trained to help you continue."],
  ["Can you use a handheld calculator on the digital SAT math section?",["Yes, if it's on the approved list","No, never","Only in Module 2","Only for geometry"],0,"Desmos is built in, but approved calculators are allowed."]]});

nxDeep("satday/l4",{
 sec:[["If you have less time",[
  nxTab(["Weeks left","Focus"],[["4 weeks","Week 1: diagnostic test + biggest-gap topics. Weeks 2–3: daily targeted practice, one full test per week. Week 4: traps, formulas, mistake review, one final test early in the week."],["2 weeks","Diagnostic test; fix the 3–4 most frequent error types; Desmos skills; one more full test; rest before test day."],["1 week","Light review only: formulas, traps, mistake list; one timed module per day; sleep."]],"Compressed plans")]],
 ["A weekly rhythm",[
  nxTab(["Day","Activity (about an hour)"],[["Mon–Thu","1 lesson + 15–20 targeted questions + 5 min review of mistakes"],["Fri","Timed mixed set (one module)"],["Sat","Full practice test (every other week) or longer review"],["Sun","Rest or light flashcards"]],"A sustainable week"),
  nxKey("Consistency beats intensity. An hour a day for eight weeks builds far more than a few desperate all-day sessions."),
  nxMyth("“If I study 10 hours the day before, I'll catch up.” Cramming produces quick forgetting and tired test-taking. Spaced, regular practice is what builds lasting skill.")]]],
 sum:["An 8-week plan moves from foundations to algebra, advanced topics, practice tests and review.",
  "With 4, 2 or 1 weeks left, focus on the biggest gaps, traps and timed practice.",
  "Daily routine: a lesson, 15–20 questions and a few minutes of mistake review.",
  "Space full practice tests and review each one thoroughly.",
  "Consistency beats last-minute cramming."],
 think:["Count the weeks to your test. Which plan fits you?","Which day of the week will you take practice tests?"],
 qs:[["With two weeks left, what should you prioritise?",["Your most frequent error types and timed practice","Learning every new topic","Taking a full test every day","Stopping all study"],0,"Target the biggest, fastest gains."],
  ["Why is spaced practice better than cramming?",["It builds longer-lasting memory","It takes less total time","It requires no review","It avoids practice tests"],0,"Spacing improves long-term retention."],
  ["How often should full practice tests be taken in an 8-week plan?",["About weekly or every other week, with review","Every day","Never","Only on the last day"],0,"Space them out and review each one."]]});

nxDeep("satday/l5",{
 sec:[["A test-day timeline",[
  nxTab(["When","What to do"],[["The evening before","Pack ID, admission ticket, charged device and charger, pencils, approved calculator, water and a snack; set two alarms"],["Morning","Normal breakfast; leave early; arrive by the time on your admission ticket"],["Before starting","Turn off and store your phone as instructed; take a few slow breaths"],["Reading and Writing","Two 32-minute modules; flag and return"],["Break (10 minutes)","Eat your snack, drink water, stretch; don't discuss questions"],["Math","Two 35-minute modules; Desmos and the reference sheet are ready"]],"On the day")]],
 ["Managing nerves",[
  "Some nervousness is normal and even helpful. The tools from the Psychology lessons work here: a slow breath with a long exhale, reframing a racing heart as energy (“I'm ready”), and a two-minute reset if your mind goes blank — flag the question, breathe, and move to the next one.",
  nxKey("A blank moment is a pause, not a verdict. Move on; your brain often finds the answer while you work on something else.")]],
 ["After the test",[
  "Scores appear in your College Board account after the test; check the official dates for your administration. Look at the score report's section details to plan your next steps — whether that's applying, or a focused plan for another attempt."]]],
 sum:["Final days: no new topics; review formulas, traps and your mistake list; sleep well.",
  "The night before: pack everything, check Bluebook, set alarms.",
  "On the day: arrive early, use the break well, flag and return, never leave blanks.",
  "Manage nerves with slow breathing, reframing and two-minute resets.",
  "Always follow the College Board's official rules for ID, devices and allowed items."],
 think:["Write your personal test-day packing list.","Which calming tool will you use if your mind goes blank?"],
 qs:[["What should you avoid in the last two or three days before the test?",["Starting new topics","Sleeping well","Reviewing your mistake list","Checking the test location"],0,"Focus on review and rest."],
  ["How long is the break between Reading and Writing and Math?",["10 minutes","5 minutes","30 minutes","There is no break"],0,"One 10-minute break."],
  ["Your mind goes blank on a question. What is the best first step?",["Flag it, take a slow breath and move on","Stare at it until you remember","Leave the test","Guess randomly on every remaining question"],0,"Return later with a calmer mind."]]});
