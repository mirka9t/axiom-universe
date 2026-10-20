/* =====================================================================
   AXIOM NEXUS — SAT Reading & Writing, textbook chapters (part 5)
   Commas · Colons, dashes & apostrophes · Subject–verb agreement
   ===================================================================== */
nxDeep("rw-bound/l2",{
 sec:[["Essential and non-essential clauses",[
  "A <b>restrictive</b> (essential) clause identifies which thing you mean; removing it changes the meaning, so it takes <b>no commas</b>. A <b>non-restrictive</b> (non-essential) clause adds extra information about something already identified, so it's fenced off <b>with commas</b>.",
  nxTab(["Sentence","Clause type","Meaning"],[
   ["The students who finished early left the room.","Essential (no commas)","Only the students who finished early left."],
   ["The students, who finished early, left the room.","Non-essential (commas)","All the students finished early, and all left."],
   ["The bridge that crosses the Chirchik River was repaired.","Essential","Identifies which bridge."],
   ["The new bridge, which crosses the Chirchik River, was repaired.","Non-essential","Adds information about a bridge already identified."]],"Commas change meaning"),
  "In formal American English (the SAT's standard), <b>that</b> introduces essential clauses and <b>which</b> introduces non-essential clauses, usually after a comma."]],
 ["Appositives: titles and names",[
  "An <b>appositive</b> renames a noun. When it's non-essential, use commas; when it's essential, don't. The SAT loves this pattern:",
  nxTab(["Correct","Why"],[
   ["The poet Alisher Navoi wrote in Chagatai Turkic.","“Alisher Navoi” is essential: it tells us which poet. No commas."],
   ["Alisher Navoi, a 15th-century poet, wrote in Chagatai Turkic.","“a 15th-century poet” is extra information. Commas."],
   ["Physicist Lise Meitner helped explain nuclear fission.","A title or job before a name: no comma."]],"Appositives"),
  nxMyth("“Always put a comma before a name.” A descriptive title right before a name — “astronomer Ulugh Beg”, “the novelist Chinua Achebe” — takes no comma, because the name is essential to identify the person.")]],
 ["Introductory elements and interrupters",[
  nxUl(["After an <b>introductory phrase or clause</b>: “In 1908, archaeologists uncovered the observatory.” “Because the data were incomplete, the team repeated the test.”",
   "Around <b>interrupting transitions</b> in the middle of a clause: “The results, however, were surprising.”",
   "After <b>introductory transitions</b>: “Nevertheless, the plan went ahead.”",
   "Not after a short introductory phrase if it's very short and clear (“In May we travelled”) — but the SAT usually tests longer ones."])]],
 ["Lists and adjectives",[
  "Use commas between three or more list items. The SAT accepts the final (“Oxford”) comma before <i>and</i>, but be <b>consistent</b> within a passage.",
  "For two or more adjectives before a noun, use a comma only if they're <b>coordinate</b> — equally describing the noun. Test: can you reverse them or put “and” between them? “A long, difficult journey” → “a difficult and long journey” works → comma. “A bright red scarf” → “a red and bright scarf” sounds wrong → no comma."]],
 ["Where commas don't belong",[
  nxTab(["Wrong","Right","Rule"],[
   ["The ancient caravanserai near the river, is now a museum.","The ancient caravanserai near the river is now a museum.","No comma between subject and verb"],
   ["She opened the door, and walked into the room.","She opened the door and walked into the room.","No comma between two verbs sharing one subject"],
   ["Researchers found, that the species was declining.","Researchers found that the species was declining.","No comma before a “that” clause after a verb"],
   ["Bring materials such as, paper and glue.","Bring materials such as paper and glue.","No comma after “such as”"]],"Comma errors"),
  nxEg("Worked comma question","“The manuscripts ___ which were discovered in a sealed room in 1900 ___ include some of the oldest printed texts in the world.”<br>Choices: A) manuscripts, … 1900, B) manuscripts … 1900, C) manuscripts, … 1900 D) manuscripts — … 1900,<br>The clause “which were discovered in a sealed room in 1900” is non-essential (“which”), so it needs a <b>matching pair</b> of commas.<br>B → no commas at all ❌. C → only one comma ❌. D → dash and comma mismatched ❌.<br>A → matching commas ✓"),
  nxKey("A non-essential element needs matching punctuation on both sides: two commas, two dashes or two parentheses — never a mix.")]]],
 sum:["Essential clauses (that) take no commas; non-essential clauses (which) take commas.",
  "Essential appositives and titles before names take no commas: “the poet Alisher Navoi”.",
  "Commas follow introductory elements and surround interrupting transitions.",
  "Coordinate adjectives (reversible, can take “and”) get commas; be consistent with the final list comma.",
  "No commas between subject and verb, between two verbs of one subject, before “that” clauses or after “such as”."],
 think:["Write one sentence where adding commas changes its meaning.","Find a sentence in your notes with a comma between subject and verb, and fix it."],
 qs:[["Which is punctuated correctly?",["The scientist Marie Curie won two Nobel Prizes.","The scientist, Marie Curie won two Nobel Prizes.","The scientist Marie Curie, won two Nobel Prizes.","The, scientist Marie Curie won two Nobel Prizes."],0,"The name is essential, so no commas."],
  ["“My sister who lives in Bukhara is a doctor” (no commas) implies that…",["you have more than one sister","you have only one sister","your sister is not a doctor","Bukhara is your home"],0,"The essential clause identifies which sister."],
  ["Which sentence has a comma error?",["The team tested the device, and recorded the results.","After the test, the team recorded the results.","The results, however, were unclear.","The team, which met daily, recorded the results."],0,"No comma between two verbs sharing one subject."]]});

nxDeep("rw-bound/l3",{
 sec:[["The colon in depth",[
  "A colon has one strict rule and several uses. The rule: what comes <b>before</b> a colon must be a complete sentence. After it can come:",
  nxTab(["Use","Example"],[["A list","The kit contains three items: a compass, a map, and a torch."],["An explanation","The result was clear: the new design used 40% less energy."],["An example","Some words have surprising origins: “algorithm” comes from al-Khwarizmi's name."],["A quotation","She ended with a warning: “Check every number twice.”"],["A complete sentence that restates or expands","There was only one problem: no one had a key."]],"Uses of the colon"),
  nxMyth("“Use a colon before every list.” Not after an incomplete sentence: “The kit contains: a compass…” ❌ and not after “such as” or “including”. Write “The kit contains a compass, a map, and a torch.”")]],
 ["The dash in depth",[
  "A <b>single dash</b> works like a colon, adding an explanation or a dramatic final element: “She had trained for one thing — the marathon.” A <b>pair of dashes</b> works like a pair of commas, setting off non-essential information, usually with more emphasis: “The museum — rebuilt after the 1966 earthquake — now attracts thousands of visitors.”",
  "Consistency is the key test: if a non-essential element begins with a dash, it must end with a dash (unless it ends the sentence)."]],
 ["Apostrophes in depth",[
  nxTab(["Situation","Rule","Example"],[
   ["Singular noun","Add ’s","the student's notebook"],
   ["Plural noun ending in s","Add ’ only","the students' notebooks"],
   ["Irregular plural (no s)","Add ’s","the children's books, the women's team"],
   ["Name ending in s","Usually add ’s","James's essay (James' is also seen)"],
   ["Joint possession","Apostrophe on the last name only","Amir and Dina's project (one shared project)"],
   ["Separate possession","Apostrophe on each name","Amir's and Dina's projects (two projects)"],
   ["Possessive pronouns","Never an apostrophe","its, theirs, yours, hers, ours, whose"]],"Apostrophe rules"),
  "Contractions use apostrophes for missing letters: <b>it's</b> = it is / it has; <b>who's</b> = who is; <b>they're</b> = they are; <b>you're</b> = you are. Test by expanding: “The company and <i>it's</i> employees” → “it is employees”? Wrong → <b>its</b>.",
  nxEg("Worked apostrophe question","“The three ___ reports were submitted on time, but one of the ___ graphs contained an error.”<br>First blank: reports belonging to three researchers → plural possessive: <b>researchers'</b>.<br>Second blank: graphs belonging to one report → singular possessive: <b>report's</b>.<br>Answer: researchers' … report's.")]],
 ["Question marks and quotations",[
  "A <b>direct question</b> takes a question mark: “Where is the museum?” An <b>indirect question</b>, reported inside a statement, doesn't: “She asked where the museum was.” (Also notice the word order: “where the museum <i>was</i>”, not “where was the museum”.)",
  "In American English, commas and periods go <b>inside</b> closing quotation marks: “The answer,” he said, “is in the data.”"]],
 ["Choosing among colon, dash, comma and semicolon",[
  nxTab(["Situation","Choose"],[["Two complete sentences, closely related","Semicolon or period"],["A complete sentence followed by a list or explanation","Colon (or a single dash)"],["Extra information inside a sentence","Pair of commas, dashes or parentheses — matching"],["Dependent clause + independent clause","Comma"],["Two complete sentences joined by FANBOYS","Comma before the FANBOYS"]],"Punctuation choices"),
  nxKey("When you're unsure, read the words on each side of the blank and ask: is each side a complete sentence? That single question resolves most punctuation items.")]]],
 sum:["A colon must follow a complete sentence; it introduces lists, explanations, examples, quotations.",
  "A single dash adds an explanation; paired dashes set off extra information and must match.",
  "Plural possessives: students' (regular), children's (irregular); joint vs. separate possession.",
  "Possessive pronouns (its, whose, theirs) never take apostrophes; test contractions by expanding them.",
  "Indirect questions take no question mark; American English puts commas and periods inside quotation marks."],
 think:["Write three sentences using a colon for a list, an explanation and a quotation.","Correct this: “Its time to check the team's and their coach's schedules.” Is anything wrong?"],
 qs:[["Which sentence uses a colon correctly?",["The recipe has one secret: patience.","The recipe has: rice, carrots and lamb.","The recipe includes: patience.","The: recipe has one secret."],0,"A complete sentence comes before the colon."],
  ["The books belonging to several children are the…",["children's books","childrens' books","childrens books","children books'"],0,"Irregular plural + 's."],
  ["Which sentence punctuates an indirect question correctly?",["He asked whether the train was late.","He asked whether the train was late?","He asked, whether was the train late?","He asked whether was the train late."],0,"Indirect questions end with a period and use statement word order."]]});

nxDeep("rw-form/l1",{
 sec:[["Compound subjects and add-on phrases",[
  "Two subjects joined by <b>and</b> make a plural subject: “The museum and the library <b>are</b> closed.” But phrases like <i>along with, as well as, together with, in addition to</i> don't create a compound subject — they're extra information: “The museum, along with the library, <b>is</b> closed.”",
  "With <b>or / nor</b>, the verb agrees with the <b>nearer</b> subject: “Either the students or the teacher <b>is</b> responsible.” “Either the teacher or the students <b>are</b> responsible.”"]],
 ["Indefinite pronouns and quantities",[
  nxTab(["Always singular","Always plural","Depends on the noun after “of” (SANAM)"],[["each, every, either, neither, everyone, someone, anyone, nobody, everything","both, few, many, several","some, any, none, all, most"]],"Indefinite pronouns"),
  nxUl(["“Most of the <b>water</b> <b>is</b> polluted” (uncountable → singular) vs. “Most of the <b>rivers</b> <b>are</b> polluted” (plural).","“<b>The number</b> of applicants <b>has</b> grown” (singular: one number) vs. “<b>A number</b> of applicants <b>have</b> withdrawn” (plural: several applicants).","Amounts treated as one unit are singular: “Ten kilometres <b>is</b> a long walk.” “Five dollars <b>was</b> enough.”","Titles and names are singular: “<i>The Canterbury Tales</i> <b>is</b> a classic.” “The United Nations <b>was</b> founded in 1945.”"])]],
 ["Inverted sentences",[
  "When the verb comes before the subject, find the subject after it: “There <b>are</b> three reasons.” “Here <b>is</b> the result.” “Among the ruins <b>were</b> two golden bowls.” (Subject: bowls.)",
  nxEg("Long science subject","“The rapid melting of glaciers in several mountain ranges across Central Asia ___ a growing concern for farmers downstream.”<br>Strip prepositional phrases: “of glaciers”, “in several mountain ranges”, “across Central Asia”.<br>True subject: <b>melting</b> (singular). Verb: <b>is</b>.<br>Decoys: “glaciers”, “ranges” — both plural and closer to the blank.")]],
 ["A four-step method",[
  nxOl(["Find the verb in the blank.","Ask “who or what is doing it?”","Cross out prepositional phrases, “which/who” clauses and add-on phrases between commas.","Match the verb to the true subject — and check the tense still fits the passage."]),
  nxEg("Worked question","“The list of rules that the club members agreed to follow ___ posted on the wall.”<br>Cross out “of rules” and “that the club members agreed to follow”.<br>Subject: <b>list</b> (singular) → <b>is</b>.<br>Traps: “rules”, “members” — both plural."),
  nxMyth("“The noun right before the verb is the subject.” In SAT sentences it often isn't — the test deliberately places a plural noun right before a verb with a singular subject (or vice versa).")]]],
 sum:["“And” makes subjects plural; “along with”, “as well as” and “together with” don't.",
  "With or/nor, agree with the nearer subject.",
  "Each, every, everyone are singular; both, few, many, several plural; some, any, none, all, most depend on the noun.",
  "“The number” is singular; “a number” is plural; amounts and titles are singular.",
  "In inverted sentences, find the subject after the verb; cross out phrases to find the true subject."],
 think:["Write a sentence with a long subject full of prepositional phrases. Ask a friend to find the subject.","Why do you think the SAT puts decoy nouns right before the verb?"],
 qs:[["The teacher, as well as her students, ___ excited about the trip.",["is","are","were","have been"],0,"“As well as her students” is extra; the subject is “teacher”."],
  ["Most of the bread ___ eaten; most of the apples ___ left.",["was … were","were … was","was … was","were … were"],0,"Most + uncountable bread = singular; most + plural apples = plural."],
  ["Among the documents in the archive ___ a letter from 1924.",["is","are","were","have been"],0,"Inverted: the subject is “a letter”."]]});
