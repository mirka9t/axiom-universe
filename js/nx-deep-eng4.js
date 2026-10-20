/* =====================================================================
   AXIOM NEXUS — SAT Reading & Writing, textbook chapters (part 4)
   Support or weaken a claim · Tables and graphs · Sentences and clauses
   ===================================================================== */
nxDeep("rw-evid/l1",{
 sec:[["Know what kind of claim you're testing",[
  nxTab(["Claim type","Example","What supports it"],[
   ["Causal","“Traffic noise causes higher bird songs.”","Changing the cause changes the effect (ideally in a controlled comparison)"],
   ["Comparative","“City birds sing higher than rural birds.”","A measured difference between the two groups"],
   ["Correlational","“Noisier streets go with higher songs.”","A consistent pattern across many locations"],
   ["General","“Many songbirds adjust their pitch to noise.”","Evidence from several species, not just one"],
   ["Mechanism","“Higher notes are easier to hear over low traffic rumble.”","Measurements showing high notes are less masked by low-frequency noise"]],"Five types of claim"),
  nxKey("The strongest supporting evidence for a causal claim is usually a <b>change</b>: when the suspected cause was added or removed, the effect appeared or disappeared — while other things stayed the same.")]],
 ["Supporting and weakening",[
  "To <b>support</b> a claim, a finding must make it more likely: the cause present → the effect appears; or the cause removed → the effect disappears. To <b>weaken</b> it, a finding can show the cause without the effect, the effect without the cause, or an <b>alternative explanation</b> that could produce the same pattern.",
  nxEg("Alternative explanations","Claim: “Students who use the school's new study app earn higher grades because the app improves their study habits.”<br><b>Supports</b>: In a randomly assigned trial, students given the app improved more than similar students without it.<br><b>Weakens (alternative explanation)</b>: Students who chose to download the app already had higher grades before it was released.<br><b>Weakens (cause without effect)</b>: Students who used the app daily for a term showed no change in study time.<br>Irrelevant: “The app has a pleasant colour scheme.”")]],
 ["Worked example: science claim",[
  nxQuote("Researchers hypothesise that a species of desert beetle survives dry seasons partly by collecting water from morning fog: tiny bumps on its back attract water droplets, which roll down grooves toward its mouth."),
  nxEg("Choosing the strongest support","Which finding would most directly support the hypothesis?<br>A) The beetles are most active at night. → doesn't address water collection.<br>B) <b>Beetles placed in a fog chamber gained measurable body water, but beetles with their back bumps coated in wax did not.</b> → tests the exact mechanism; removing the bumps removes the effect. ✓<br>C) Other desert animals also drink dew. → about other animals.<br>D) The beetles' shells are dark in colour. → irrelevant detail.")]],
 ["Quotation questions in literature",[
  "Some questions state a claim about a literary work and ask which quotation best illustrates it. Break the claim into all its parts, and choose the quotation that shows <b>every</b> part.",
  nxQuote("Claim: In the poem, the speaker presents the city at night as both lonely and beautiful."),
  nxEg("Matching every part","A) “The streets lie empty, every window dark.” → lonely only.<br>B) “The lamps spill gold across the river's skin.” → beautiful only.<br>C) “<b>Alone, I watch the lamps spill gold across the empty square.</b>” → lonely (“alone”, “empty”) and beautiful (“spill gold”). ✓<br>D) “By morning, traffic fills the bridge again.” → not about night.")]],
 ["Traps on evidence questions",[
  nxUl(["<b>Topic match only</b>: a finding about the same topic that doesn't bear on the specific claim.","<b>Wrong variable</b>: evidence about a nearby group (other birds, other cities, other years).","<b>Wrong direction</b>: a “support” answer that actually weakens, or vice versa.","<b>Partial match</b>: in quotation questions, shows only one part of a two-part claim."]),
  nxMyth("“The most surprising or dramatic finding is the strongest evidence.” The strongest evidence is the one most directly connected to the claim's exact variables, not the most interesting.")]]],
 sum:["Identify the claim type: causal, comparative, correlational, general or mechanism.",
  "Support: cause → effect, or remove cause → effect disappears. Weaken: cause without effect, effect without cause, or an alternative explanation.",
  "The best evidence tests the exact mechanism or variables in the claim.",
  "For quotation questions, the right quotation shows every part of the claim.",
  "Traps: topic match only, wrong variable, wrong direction, partial match."],
 think:["Think of a claim you've heard about health or study habits. What evidence would most directly support it?","Write an alternative explanation for this claim: “Students who eat breakfast get better grades because breakfast improves concentration.”"],
 qs:[["Claim: “A fertiliser increases tomato yield.” Which finding most directly supports it?",["Plots randomly given the fertiliser produced more tomatoes than similar plots without it","Tomatoes are popular in markets","The fertiliser is cheap","Some farmers like the fertiliser"],0,"A controlled comparison isolates the cause."],
  ["Which finding would weaken the claim that a new reading programme improved scores?",["Scores rose equally in schools without the programme","Scores rose in schools with the programme","Teachers liked the programme","The programme used colourful books"],0,"The effect without the cause suggests something else caused it."],
  ["A claim says a character is “proud yet secretly afraid.” The best quotation must show…",["both pride and hidden fear","only pride","only fear","neither"],0,"Every part of the claim must be illustrated."]]});

nxDeep("rw-evid/l2",{
 sec:[["Read the graphic before the choices",[
  "Spend ten seconds orienting yourself before reading choices:",
  nxOl(["<b>Title</b>: what does the graphic show?","<b>Axes or columns</b>: what is measured, and in what <b>units</b> (thousands? percent? millions of dollars?)","<b>Legend</b>: which line or bar is which group?","<b>Scale</b>: does the axis start at zero? Is it evenly spaced?","<b>The text's claim</b>: what exactly does the student or researcher want to show?"]),
  nxKey("Every correct answer must be both <b>accurate</b> (true according to the data) and <b>relevant</b> (it completes the specific claim). Most wrong answers fail one of these tests.")]],
 ["Percent change vs. percentage points",[
  "Two measures of change are easy to confuse. If a school's pass rate rises from 20% to 30%, it has risen by <b>10 percentage points</b> — but by <b>50 percent</b> relative to where it started (10 ÷ 20). SAT data questions often hinge on this difference.",
  nxF("percent change = (new − old) ÷ old × 100"),
  nxTab(["From","To","Change in points","Percent change"],[["20%","30%","+10 points","+50%"],["50%","60%","+10 points","+20%"],["40%","30%","−10 points","−25%"]],"Same points, different percentages")]],
 ["Worked example: a claim with two parts",[
  nxTab(["Year","Solar (GWh)","Wind (GWh)","Coal (GWh)"],[["2018","120","300","4,200"],["2020","410","350","4,050"],["2022","980","390","3,700"]],"Electricity generated in a hypothetical region"),
  nxQuote("A student claims that while solar generation grew dramatically in the region between 2018 and 2022, coal remained the largest single source of electricity."),
  nxEg("Testing each choice","The claim has <b>two parts</b>: (1) solar grew dramatically; (2) coal was still the largest source.<br>A) “Wind generation increased every year.” → accurate but irrelevant.<br>B) “Solar generation rose from 120 to 980 GWh.” → covers part 1 only.<br>C) “<b>Solar generation rose from 120 to 980 GWh, yet coal still produced 3,700 GWh in 2022, more than any other source.</b>” → both parts. ✓<br>D) “Coal generation increased from 2018 to 2022.” → inaccurate: coal fell.")]],
 ["Graphs described in words",[
  "Some questions describe a graph's pattern. Know the vocabulary of trends: <b>increased steadily</b>, <b>peaked</b>, <b>plateaued</b> (levelled off), <b>fluctuated</b> (rose and fell), <b>declined sharply</b>, <b>converged</b> (came closer together), <b>diverged</b> (moved apart).",
  nxEg("Matching a trend description","Data: a city's average July temperature: 2000 — 31 °C; 2005 — 32 °C; 2010 — 32 °C; 2015 — 34 °C; 2020 — 35 °C.<br>Claim: “Temperatures generally rose over the period, though they held steady for part of it.”<br>Correct: “Average July temperatures rose from 31 °C to 35 °C overall, remaining at 32 °C between 2005 and 2010.”<br>Wrong: “Temperatures rose every five years” (inaccurate: 2005–2010 flat).")]],
 ["Common data traps",[
  nxUl(["<b>Wrong category</b>: comparing wind when the claim is about solar.","<b>Wrong year or unit</b>: reading thousands as millions, or 2020 as 2022.","<b>Direction errors</b>: saying “increased” when values fell.","<b>Causation from data</b>: a graph shows that two things changed together, not that one caused the other.","<b>True but off-claim</b>: an accurate statement that doesn't support the specific claim."]),
  nxMyth("“If every number in a choice appears in the table, the choice is correct.” Numbers can be accurate but irrelevant — or combined into a false comparison. Check the claim first, then the numbers.")]]],
 sum:["Read title, axes, units, legend and scale before choices.",
  "Correct answers are accurate and relevant to the specific claim.",
  "Percentage points ≠ percent change: 20% → 30% is +10 points but +50%.",
  "Multi-part claims need evidence for every part.",
  "Know trend words: peaked, plateaued, fluctuated, converged, diverged."],
 think:["Find a graph in a news article. Write one accurate but irrelevant statement and one that supports the headline.","A price rises from 50 to 75. What's the percent change?"],
 qs:[["A survey's “yes” answers rise from 40% to 50%. This is…",["a 10-point increase, or a 25% increase","a 10% increase","a 50% increase","a 25-point increase"],0,"(50 − 40) ÷ 40 = 25% relative change."],
  ["A claim has two parts. A choice supports only one part. It is…",["incomplete and likely wrong","correct","accurate and complete","irrelevant to the data"],0,"Both parts of the claim must be supported."],
  ["Which word describes values that rise and fall without a clear trend?",["fluctuated","plateaued","converged","peaked"],0,"Fluctuate means vary up and down."]]});

nxDeep("rw-bound/l1",{
 sec:[["Joining words you must recognise",[
  "Boundary questions depend on spotting three kinds of joining words:",
  nxTab(["Type","Words","Rule"],[
   ["Coordinating conjunctions (FANBOYS)","for, and, nor, but, or, yet, so","Join two independent clauses with a comma before them"],
   ["Subordinating conjunctions","because, although, while, since, when, if, unless, whereas, after, before, once","Make a clause dependent; it can't stand alone"],
   ["Conjunctive adverbs","however, therefore, moreover, consequently, nevertheless, thus, furthermore, instead, meanwhile","Can't join clauses with just a comma; use a semicolon or period before them"]],"Three kinds of joining words"),
  nxEg("The same idea, correctly punctuated","Two clauses: “The storm closed the road” + “the bus took a longer route”.<br>✅ The storm closed the road<b>, so</b> the bus took a longer route. (FANBOYS)<br>✅ <b>Because</b> the storm closed the road, the bus took a longer route. (subordinating)<br>✅ The storm closed the road<b>; therefore,</b> the bus took a longer route. (conjunctive adverb)<br>❌ The storm closed the road<b>, therefore</b> the bus took a longer route. (comma splice)")]],
 ["Run-ons and fragments",[
  nxTab(["Error","What it looks like","Fix"],[
   ["Comma splice","Two independent clauses joined only by a comma","Use a period, semicolon, or comma + FANBOYS"],
   ["Fused sentence","Two independent clauses with no punctuation at all","Same fixes"],
   ["Fragment","A dependent clause or phrase punctuated as a sentence","Attach it to an independent clause"]],"Three sentence errors"),
  nxEg("Spotting a fragment","❌ “The observatory was rebuilt in 2010. Although the original instruments were lost.”<br>“Although the original instruments were lost” can't stand alone.<br>✅ “The observatory was rebuilt in 2010, although the original instruments were lost.”")]],
 ["Semicolons beyond two clauses",[
  "A semicolon also separates items in a list when the items themselves contain commas: “The tour visited Samarkand, Uzbekistan; Almaty, Kazakhstan; and Bishkek, Kyrgyzstan.” Without the semicolons, the reader can't tell where each item ends.",
  nxMyth("“A semicolon can introduce a list, like a colon.” No: a semicolon joins two complete sentences (or separates complex list items). To introduce a list after a complete sentence, use a colon.")]],
 ["A decision tree for boundary questions",[
  nxOl(["Find the boundary: is there a complete sentence on each side of the blank?","If <b>yes, both sides are independent</b>: use a period, a semicolon, a comma + FANBOYS, or a colon/dash if the second explains the first.","If <b>one side is dependent</b> (begins with because, although, which, when…) or is a phrase: use a comma or nothing — never a semicolon.","If a <b>conjunctive adverb</b> (however, therefore) starts the second clause: semicolon or period before it, comma after it.","If two choices are equally correct by these rules (period vs. semicolon), the question must be testing something else."]),
  nxEg("Worked boundary question","“Uzbekistan is one of only two doubly landlocked countries in the world ___ to reach the ocean from Tashkent, a traveller must cross at least two other countries.”<br>Choices: A) world, B) world: C) world D) world, which<br>Left of the blank: a complete sentence. Right: a complete sentence that <b>explains</b> the first.<br>A → a comma alone between two sentences: comma splice ❌<br>C → no punctuation at all: fused sentence ❌<br>D → “which” makes the second part ungrammatical ❌<br>B → a colon after a complete sentence, introducing an explanation ✓<br>A period or semicolon would also have been correct — which is exactly why the SAT never offers two of them together. If you ever think two choices are equally right, look again: one has a hidden error.")]],
 ["A sentence worth remembering",[
  nxLife("Uzbekistan and Liechtenstein are the world's only doubly landlocked countries — every country around them is also landlocked. It's a good example sentence to remember, because it naturally invites a colon: the second part explains the first.")]]],
 sum:["FANBOYS join independent clauses with a comma; subordinating conjunctions create dependent clauses; conjunctive adverbs need a semicolon or period before them.",
  "Comma splices, fused sentences and fragments are the three main errors.",
  "Semicolons separate list items that contain commas; colons, not semicolons, introduce lists.",
  "Use the decision tree: independent on both sides? dependent clause? conjunctive adverb?",
  "If two choices seem right, look for a hidden error in one of them."],
 think:["Write one sentence pair joined three correct ways: FANBOYS, subordinating conjunction and conjunctive adverb.","Find a comma splice in an online comment and fix it."],
 qs:[["“The experiment failed ___ the team learned a great deal.” Which is correct?",[", but",", however","; but,"," however"],0,"Comma + FANBOYS joins two independent clauses."],
  ["Which is a fragment?",["Although the museum was closed on Monday.","The museum was closed on Monday.","The museum, which is old, was closed.","Close the museum on Monday."],0,"A dependent clause can't stand alone."],
  ["What punctuation must come before “however” when it joins two independent clauses?",["A semicolon or a period","A comma only","Nothing","A dash only"],0,"Conjunctive adverbs aren't FANBOYS."]]});
