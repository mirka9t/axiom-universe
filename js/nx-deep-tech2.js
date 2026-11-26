/* =====================================================================
   PYTHON · RESEARCH · MEDIA · SAFETY — practice chapters
   Each lesson gets worked practice with full solutions.
   ===================================================================== */
nxDeep("py-basics/l1",{
 sec:[["Practice with solutions",[
  "Try each task before reading the solution. Typing the code yourself (in the Python playground) teaches far more than reading it.",
  nxEg("Task 1 · temperature converter","Ask for a temperature in Celsius and print it in Fahrenheit (F = C × 9 ÷ 5 + 32), rounded to one decimal place."),
  nxCode('c = float(input("Temperature in °C: "))\nf = c * 9 / 5 + 32\nprint(f"{c}°C is {f:.1f}°F")'),
  "Why <code>float()</code>? <code>input()</code> always returns a string; without converting it, <code>c * 9</code> would repeat the text nine times instead of multiplying.",
  nxEg("Task 2 · seconds to minutes","Turn a number of seconds into minutes and seconds, e.g. 135 → “2 min 15 s”. Use <code>//</code> (whole-number division) and <code>%</code> (remainder)."),
  nxCode('total = int(input("Seconds: "))\nminutes = total // 60\nseconds = total % 60\nprint(f"{minutes} min {seconds} s")'),
  nxEg("Task 3 · predict the output","What does each line print?<br><code>print(7 / 2)</code> → <b>3.5</b> (normal division always gives a float)<br><code>print(7 // 2)</code> → <b>3</b><br><code>print(7 % 2)</code> → <b>1</b><br><code>print(2 ** 10)</code> → <b>1024</b><br><code>print(\"3\" + \"4\")</code> → <b>34</b> (joining text, not adding numbers)")]]],
 qs:[["What does <code>print(17 % 5)</code> output?",["2","3","3.4","12"],0,"17 = 3 × 5 + 2, so the remainder is 2."],
  ["What is the type of <code>input(\"Age: \")</code> when the user types 15?",["str","int","float","bool"],0,"input() always returns a string; convert with int()."]]});

nxDeep("py-basics/l2",{
 sec:[["Practice with solutions",[
  nxEg("Task 1 · grade calculator","Read a score from 0 to 100 and print A (90+), B (80–89), C (70–79) or “Keep going” otherwise."),
  nxCode('score = int(input("Score: "))\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\nelse:\n    print("Keep going")'),
  "The order matters: Python checks the conditions from the top and stops at the first true one. If <code>score >= 70</code> came first, a score of 95 would print C.",
  nxEg("Task 2 · sum of 1 to n","Add up all whole numbers from 1 to n with a loop, then check the answer with the formula n(n + 1) ÷ 2."),
  nxCode('n = int(input("n: "))\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total, n * (n + 1) // 2)   # for n = 100: 5050 5050'),
  nxEg("Task 3 · guess the number (while loop)","The computer keeps asking until the guess is right, and counts the attempts."),
  nxCode('import random\nsecret = random.randint(1, 20)\nattempts = 0\nguess = None\nwhile guess != secret:\n    guess = int(input("Guess 1-20: "))\n    attempts += 1\n    if guess < secret:\n        print("Higher")\n    elif guess > secret:\n        print("Lower")\nprint(f"Correct in {attempts} attempts!")')]]],
 qs:[["How many times does <code>for i in range(2, 10, 3):</code> run?",["3 (i = 2, 5, 8)","8","3 (i = 3, 6, 9)","2"],0,"Start at 2, step 3, stop before 10: 2, 5, 8."]]});

nxDeep("py-data/l1",{
 sec:[["Practice with solutions",[
  nxEg("Task 1 · statistics without built-ins","Given a list of marks, find the mean, the highest and the lowest — first by hand with a loop, then check with Python’s tools."),
  nxCode('marks = [72, 85, 90, 64, 78]\ntotal = 0\nhighest = marks[0]\nfor m in marks:\n    total += m\n    if m > highest:\n        highest = m\nprint(total / len(marks), highest)   # 77.8 90\nprint(sum(marks) / len(marks), max(marks), min(marks))   # 77.8 90 64'),
  nxEg("Task 2 · count vowels","Count the vowels in a sentence."),
  nxCode('text = "Biochemistry is the chemistry of life"\ncount = 0\nfor ch in text.lower():\n    if ch in "aeiou":\n        count += 1\nprint(count)   # 11'),
  nxEg("Task 3 · predict the slices","<code>w = \"PYTHON\"</code><br><code>w[0]</code> → <b>P</b>; <code>w[-1]</code> → <b>N</b>; <code>w[1:4]</code> → <b>YTH</b> (stops before index 4); <code>w[::-1]</code> → <b>NOHTYP</b> (reversed); <code>w[::2]</code> → <b>PTO</b>."),
  nxEg("Task 4 · a list comprehension","Make a list of the squares of the even numbers from 1 to 10:<br><code>[x * x for x in range(1, 11) if x % 2 == 0]</code> → <b>[4, 16, 36, 64, 100]</b>")]]],
 qs:[["What does <code>[3, 1, 2][1:]</code> give?",["[1, 2]","[3, 1]","[3]","[1]"],0,"Slice from index 1 to the end."]]});

nxDeep("py-data/l2",{
 sec:[["Practice with solutions",[
  nxEg("Task 1 · a reusable BMI function","Write a function that takes mass (kg) and height (m) and returns the body-mass index, rounded to one decimal place. Then test it."),
  nxCode('def bmi(mass_kg, height_m):\n    """Return body-mass index rounded to 1 decimal place."""\n    return round(mass_kg / height_m ** 2, 1)\n\nprint(bmi(60, 1.70))   # 20.8\nassert bmi(81, 1.80) == 25.0'),
  "The <code>assert</code> line is a tiny automatic test: if the function ever returns the wrong value, Python stops with an error. Professional programmers write thousands of tests like this.",
  nxEg("Task 2 · is it prime?","Return True if n is prime. You only need to check divisors up to √n: if n had a factor bigger than √n, it would also have one smaller."),
  nxCode('def is_prime(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\nprint([n for n in range(1, 30) if is_prime(n)])\n# [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]'),
  nxEg("Task 3 · scope puzzle","What does this print?<br><code>x = 5<br>def change():<br>&nbsp;&nbsp;&nbsp;&nbsp;x = 10<br>change()<br>print(x)</code><br>Answer: <b>5</b>. The <code>x = 10</code> inside the function creates a new, local variable; the outer <code>x</code> is untouched. To change outer values, <b>return</b> the new value instead.")]]],
 qs:[["What does a function without a <code>return</code> statement give back?",["None","0","An error","The last value calculated"],0,"Python functions return None by default."]]});

nxDeep("rs-method/l1",{
 sec:[["A worked example: from a vague topic to a testable study",[
  nxOl(["<b>Topic:</b> “phones and sleep”. Too broad to test.","<b>Narrow it:</b> Does using a phone in bed affect how long teenagers sleep?","<b>Make it measurable:</b> “phone use in bed” = minutes of screen time after lights out (from the phone’s own screen-time log); “sleep” = hours between lights out and waking (from a sleep diary).","<b>Hypothesis:</b> Students who use their phone for more than 30 minutes after lights out sleep less than those who use it for under 10 minutes.","<b>Null hypothesis:</b> There is no difference in sleep between the two groups.","<b>Feasible?</b> 40 classmates, two weeks, free tools — yes. Ethical? Voluntary, anonymous, parents informed — yes."]),
  nxKey("A good research question can be answered with data you can actually collect, in the time you actually have.")]],
 ["Practice: improve these questions",[
  nxEg("Question 1","“Is social media bad?” → too vague (“bad” for what? which platforms? whom?). Better: “Is time spent on short-video apps related to self-reported concentration during homework among 14–16-year-olds?”"),
  nxEg("Question 2","“Does music help?” → Better: “Do students solve more maths problems in 15 minutes in silence or with instrumental music?” — now there is one independent variable (music or silence) and one dependent variable (problems solved).")]]],
 qs:[["Which is the best research question?",["Does background music change the number of word-pairs students remember in 10 minutes?","Is music good?","Why do people like music?","Music and the brain"],0,"It has a clear variable to change and a clear outcome to measure."]]});

nxDeep("rs-method/l2",{
 sec:[["Spot the flaw: four studies",[
  nxEg("Study 1","A researcher asks the first 20 people leaving a gym whether exercise improves mood. All say yes.<br><b>Flaw:</b> sampling bias — people at a gym already like exercise. A random sample of the population is needed."),
  nxEg("Study 2","A teacher tries a new homework method with her strongest class and compares their test results with last year’s weaker class.<br><b>Flaw:</b> confounding — the classes differ in ability. She needs comparable groups, ideally randomly assigned."),
  nxEg("Study 3","Volunteers are told they are taking a new energy pill, and they report feeling more energetic.<br><b>Flaw:</b> no placebo group and no blinding — expectation alone can explain the result."),
  nxEg("Study 4","An online poll with 50,000 votes finds that most people want a four-day school week.<br><b>Flaw:</b> self-selection — only people who care strongly vote. A huge biased sample is still biased.")]],
 ["Random assignment, step by step",[
  "Write each participant’s name on a slip, shuffle, and deal them alternately into group A and group B (or let a computer do it). Because chance decides, other differences — ability, motivation, sleep — tend to spread evenly between groups. That is why randomised controlled trials are the strongest design for testing cause and effect."]]],
 qs:[["Why does a large online poll not guarantee accurate results?",["Respondents choose themselves, so the sample may not represent the population","Large samples are always inaccurate","Online polls cannot count votes","Polls need exactly 1,000 people"],0,"Self-selection bias does not shrink as the sample grows."]]});

nxDeep("rs-sources/l1",{
 sec:[["Practice: judge three sources",[
  nxEg("Source A","An article in a peer-reviewed journal, 2023, by researchers at a university hospital, with methods, data and 60 references.<br><b>Verdict:</b> strong. Still check: sample size, whether it’s one study or a review, and who funded it."),
  nxEg("Source B","A blog post titled “Doctors HATE this one trick”, no author, no date, selling supplements at the bottom.<br><b>Verdict:</b> weak. No authority, no evidence, a clear financial motive."),
  nxEg("Source C","A national statistics office report on population, updated yearly.<br><b>Verdict:</b> strong for official figures, and a primary source of data. Check you are using the latest edition.")]],
 ["Reading an abstract in two minutes",[
  nxOl(["<b>What was asked?</b> (the aim — first one or two sentences)","<b>Who and how many?</b> (the sample)","<b>What was done?</b> (the method: experiment, survey, review?)","<b>What was found?</b> (the main result, with numbers)","<b>How sure are they?</b> (words like “suggests” vs “demonstrates”; stated limitations)"]),
  "If the abstract does not answer these, read the methods section before quoting the paper."]]],
 qs:[["A systematic review combines…",["the results of many studies on the same question, chosen by stated rules","one person’s opinions on a topic","news reports about a study","only studies that agree with the author"],0,"Systematic reviews search and combine evidence using pre-set criteria, which makes them strong evidence."]]});

nxDeep("rs-sources/l2",{
 sec:[["Practice: paraphrase honestly",[
  nxEg("Original","“Teenagers who slept fewer than seven hours a night were significantly more likely to report low mood than those who slept eight hours or more.” (Lee, 2022)"),
  nxEg("Plagiarism (patchwriting)","Teenagers sleeping fewer than seven hours a night were much more likely to report low mood than those who slept eight hours or more.<br>Only a few words changed and no citation — this is still plagiarism."),
  nxEg("Good paraphrase","Lee (2022) found a link between short sleep and low mood in teenagers: those getting under seven hours were more likely to feel low than those sleeping eight or more.<br>New sentence structure, own words, citation included."),
  nxEg("Good quotation","According to Lee (2022), teenagers sleeping under seven hours were “significantly more likely to report low mood”.<br>Exact words in quotation marks, with the source.")]],
 ["A results paragraph that reports numbers properly",[
  "“Students in the music condition recalled a mean of 14.2 word pairs (SD = 3.1, n = 20), compared with 15.8 (SD = 2.9, n = 20) in the silent condition.” — every number has its meaning, its spread (SD, standard deviation) and its sample size. Readers can judge the result for themselves."]]],
 qs:[["Which counts as plagiarism?",["Copying a sentence, changing a few words and giving no citation","Quoting a sentence in quotation marks with a citation","Summarising an idea in your own words with a citation","Using common knowledge such as “water boils at 100 °C at sea level”"],0,"Patchwriting without citation presents someone else’s work as your own."]]});

nxDeep("md-news/l1",{
 sec:[["Practice: analyse one headline",[
  nxEg("Headline","“Chocolate cuts heart attack risk by 40%, scientists say”"),
  nxEg("Five questions","1. <b>What was actually studied?</b> Often an observational study: people who reported eating chocolate had fewer heart attacks.<br>2. <b>Cause or correlation?</b> People who eat some chocolate may differ in other ways (age, wealth, health).<br>3. <b>40% of what?</b> A relative risk: if the risk fell from 5 in 1,000 to 3 in 1,000, that is a 40% relative drop, but only 2 fewer people per 1,000.<br>4. <b>Who funded it?</b> Check for food-industry funding.<br>5. <b>What do other studies say?</b> One study is rarely the final word."),
  nxKey("Headlines are written to be read; studies are written to be accurate. When they disagree, trust the study.")]],
 ["News, analysis, opinion, sponsored",[
  nxTab(["Label","What it is","What to expect"],[["News report","what happened, with sources","facts, quotations, no author opinion"],["Analysis","explains why and what it means","expert interpretation, still evidence-based"],["Opinion / column","one person’s argument","persuasion; may be one-sided by design"],["Sponsored / partner content","paid for by a company","advertising that looks like journalism"]],"Know what you are reading")]]],
 qs:[["A risk drops from 4 in 1,000 to 2 in 1,000. Which statement is accurate?",["A 50% relative reduction, or 2 fewer cases per 1,000","A 2% reduction","A 50% chance you won’t get ill","A 4% reduction"],0,"Relative change = (4 − 2) ÷ 4 = 50%; absolute change = 2 per 1,000."]]});

nxDeep("md-news/l2",{
 sec:[["Practice: SIFT on a viral post",[
  nxEg("The post","A photo of a flooded city street with the caption: “This is our capital RIGHT NOW. The government is hiding it!” Shared 80,000 times."),
  nxEg("Stop","Notice your reaction: alarm and anger are exactly what make people share without checking."),
  nxEg("Investigate the source","Who posted it? An account created last month with no real name and hundreds of similar posts → low trust."),
  nxEg("Find better coverage","Search the city name + “flood” + today’s date in news results. No reliable outlet reports a flood today."),
  nxEg("Trace to the original","A reverse image search shows the photo was first published years earlier — in a different country.<br><b>Verdict:</b> false context. The photo is real, but the claim about it is false.")]]],
 qs:[["A real photo shared with a false caption about where or when it was taken is called…",["false context","satire","a deepfake","a correction"],0,"The content is genuine; the context attached to it is false."]]});

nxDeep("md-ads/l1",{
 sec:[["Practice: decode an advert",[
  nxEg("The ad","A famous footballer drinks a bright energy drink in slow motion; text: “Fuel your greatness. Limited edition.”"),
  nxEg("The analysis","<b>Ethos:</b> the athlete’s fame lends credibility (but he is paid). <b>Pathos:</b> the dream of greatness. <b>Scarcity:</b> “limited edition” pushes you to buy now. <b>What’s missing:</b> no information about sugar or caffeine, nothing about why it would improve performance.<br><b>Target:</b> teenagers who play sport."),
  nxKey("For any advert ask: what are they selling, what feeling are they using, and what information is left out?")]],
 ["Price tricks with numbers",[
  nxEg("Anchoring","A jacket “was 1,200,000 so’m, now 600,000”. The first number anchors your sense of value — even if the jacket never really sold at the higher price."),
  nxEg("Per-unit maths","A 330 ml can costs 6,000 so’m; a 1.5 L bottle costs 15,000 so’m. Per litre: 6,000 ÷ 0.33 ≈ 18,200 so’m vs 15,000 ÷ 1.5 = 10,000 so’m. The big bottle is about 45% cheaper per litre — compare unit prices, not shelf prices.")]]],
 qs:[["An advert shows a doctor in a white coat recommending a product. Which appeal is this mainly?",["Ethos (credibility)","Logos (logic)","Pathos (emotion)","Kairos (timing)"],0,"Authority and credibility are ethos."]]});

nxDeep("md-ads/l2",{
 sec:[["Practice: audit your own feed",[
  nxOl(["Scroll your main feed for five minutes and note the first 20 posts.","For each, label it: friend, creator I chose to follow, recommended by the app, or advert.","Count how many made you feel better, worse, or nothing.","Look at the recommended ones: what did the app learn from you to show them?","Choose one action: unfollow, mute, turn off autoplay, or set a time limit — and check again in a week."]),
  "Most people are surprised by how much of their feed they never chose. The point is not to quit, but to decide."]],
 ["Why “engagement” isn’t the same as “good for you”",[
  "Recommendation systems are usually trained to predict what you will watch, click or comment on. Content that triggers strong emotions — outrage, fear, envy — often scores high on those measures. A system can therefore become very good at holding attention while showing you things that leave you feeling worse. Knowing this is the first step to using feeds on your own terms."]]],
 qs:[["A recommendation system optimised for watch time will tend to show you…",["content predicted to keep you watching, whether or not it is good for you","only content from your friends","content in random order","only educational content"],0,"It optimises the metric it was trained on."]]});

nxDeep("sf-acct/l1",{
 sec:[["Practice: rate these passwords",[
  nxTab(["Password","Verdict","Why"],[["<code>Tashkent2008!</code>","weak","a city + a year + a symbol: one of the first patterns attackers try"],["<code>P@ssw0rd</code>","very weak","on every leaked-password list despite the symbols"],["<code>violet-camel-river-lamp</code>","strong","four random words: long and easy to remember"],["<code>x7#Qp</code>","weak","too short; computers try every 5-character combination quickly"]],"Length and unpredictability win"),
  nxEg("The maths of length","Four words chosen at random from a list of 7,776 words give 7,776⁴ ≈ 3.7 × 10¹⁵ combinations (about 52 bits). An 8-character password using all 95 keyboard characters gives 95⁸ ≈ 6.6 × 10¹⁵ — similar strength, but much harder to remember. Five random words give about 2.8 × 10¹⁹ (about 65 bits).")]],
 ["A safe setup in 15 minutes",[
  nxOl(["Install a reputable password manager.","Create one strong passphrase for it — the only one you memorise.","Change the passwords of your email and main social account first (email resets everything else).","Turn on two-factor authentication for those accounts.","Check your email address on a breach-notification site and change any reused passwords it reveals."])]]],
 qs:[["Why is your email account the most important one to protect?",["Password resets for most other accounts are sent there","It contains the most photos","It is the oldest account","Email cannot be hacked"],0,"Whoever controls your email can reset almost everything else."]]});

nxDeep("sf-acct/l2",{
 sec:[["Practice: what would you do?",[
  nxEg("Scenario 1","You receive a text: “Your login code is 482913”, but you didn’t try to log in.<br><b>Do:</b> don’t share the code with anyone; change that account’s password now — someone knows it."),
  nxEg("Scenario 2","A caller says they’re from your bank and need the code just sent to you “to cancel a fraudulent payment”.<br><b>Do:</b> hang up. Banks never ask for codes. Call the number on the back of your card yourself."),
  nxEg("Scenario 3","Your phone shows an update notice for the operating system.<br><b>Do:</b> install it soon. Many updates fix security holes that attackers already know about."),
  nxEg("Scenario 4","Your laptop is stolen.<br><b>Did you prepare?</b> Backups (3-2-1 rule: 3 copies, 2 different media, 1 off-site or in the cloud) mean you lose a device, not your work.")]]],
 qs:[["The 3-2-1 backup rule means…",["3 copies, on 2 types of storage, with 1 kept off-site","3 passwords, 2 devices, 1 email","backing up 3 times a day","3 backups deleted every 2 weeks"],0,"Multiple copies in different places survive theft, fire and failure."]]});

nxDeep("sf-scam/l1",{
 sec:[["Practice: phishing or genuine?",[
  nxEg("Message 1","“Your parcel could not be delivered. Pay 3,000 so’m redelivery fee: dhl-delivery-help.com”<br><b>Phishing.</b> Unexpected, small urgent payment, look-alike web address. Check by going to the courier’s real website yourself."),
  nxEg("Message 2","An email from your school’s usual address reminding you about an exam on the date your teacher already announced, with no links or attachments.<br><b>Probably genuine.</b> Expected, consistent, asks for nothing."),
  nxEg("Message 3","“Congratulations! You were selected for a 2,000 USD scholarship. Send your card details to receive the funds.”<br><b>Scam.</b> You never applied; real scholarships never ask for card details to pay you."),
  nxEg("Message 4","A friend’s account messages: “Can you lend me money? I’m stuck, please send it to this card quickly, don’t tell anyone.”<br><b>Likely a hacked account.</b> Call your friend on a known number before doing anything.")]],
 ["Reading a web address correctly",[
  "Read the domain from the right: in <code>https://login.mybank.uz.secure-check.com</code> the real site is <b>secure-check.com</b>, not mybank.uz. Everything to the left of the main domain can be chosen freely by the scammer."]]],
 qs:[["In <code>https://paypal.com.account-verify.net/login</code>, which site are you really on?",["account-verify.net","paypal.com","login","paypal.com.account"],0,"The registered domain is the part just before the first single slash, read from the right."]]});

nxDeep("sf-scam/l2",{
 sec:[["Practice: what does this post reveal?",[
  nxEg("The post","A photo of you in a school uniform at a bus stop, captioned “Off to school! Same time every day 😅”, posted publicly with location on."),
  nxEg("What a stranger learns","Your school (uniform), your route (bus stop), your schedule (“same time every day”), and the exact location (GPS tag). Each piece seems harmless; together they map your daily movements."),
  nxEg("Safer version","Post after you’ve left the place, crop out the uniform badge, turn off location tagging, and share with friends only.")]],
 ["A privacy check-up in ten minutes",[
  nxOl(["Search your full name in a search engine and images — see what others see.","Set social accounts to private or friends-only where possible.","Review app permissions: does a torch app need your contacts and location?","Turn off location tags on your camera.","Remove old posts you would not want a future university or employer to see."])]]],
 qs:[["Why can several harmless-seeming posts together be risky?",["Combined, they can reveal your routine, school and location","Posts expire after a day","Only photos are risky","Platforms delete private information automatically"],0,"Small details add up to a detailed picture of your life."]]});
