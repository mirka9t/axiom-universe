/* =====================================================================
   AXIOM NEXUS — Artificial intelligence, textbook chapters
   What ML is · Neural networks & LLMs · Studying with AI · Ethics
   ===================================================================== */
nxDeep("ai-ml/l1",{
 sec:[["A short history of AI",[
  nxTab(["Year","Milestone"],[
   ["1950","Alan Turing asks “Can machines think?” and proposes the imitation game"],
   ["1956","The Dartmouth workshop, organised by John McCarthy, Marvin Minsky, Claude Shannon and Nathaniel Rochester, names the field “artificial intelligence”"],
   ["1970s & late 1980s","“AI winters”: funding falls when early promises aren't met"],
   ["1997","IBM's Deep Blue defeats world chess champion Garry Kasparov"],
   ["2012","A deep neural network (AlexNet) wins the ImageNet image-recognition competition by a large margin, launching the deep-learning boom"],
   ["2016","DeepMind's AlphaGo defeats Go champion Lee Sedol 4–1"],
   ["2017","Google researchers introduce the Transformer architecture (“Attention Is All You Need”)"],
   ["2022","ChatGPT brings large language models to the general public"]],"Milestones in AI"),
  "Notice the pattern: periods of excitement, disappointment and then breakthroughs powered by three ingredients — <b>more data</b>, <b>more computing power</b> and <b>better algorithms</b>."]],
 ["A simple learning algorithm: nearest neighbours",[
  "One of the easiest machine-learning methods to understand is <b>k-nearest neighbours</b> (k-NN). To classify something new, find the k most similar examples in the training data and take a vote.",
  nxEg("Classifying fruit with k-NN","Training data (weight in grams, smoothness 1–10 → label): (150 g, 9) apple · (170 g, 8) apple · (120 g, 3) kiwi · (110 g, 2) kiwi · (160 g, 9) apple.<br>New fruit: (130 g, 4). Which examples are closest? The kiwis (120, 3) and (110, 2) are nearest, then an apple.<br>With k = 3, the votes are kiwi, kiwi, apple → predict <b>kiwi</b>.<br>No rules were written by hand; the decision comes from the data. Change the data and the predictions change.")]],
 ["Measuring a model properly",[
  "Suppose a spam filter is tested on 1,000 emails, of which 100 are really spam. It flags 120 emails as spam: 90 truly are spam and 30 are normal emails wrongly flagged.",
  nxTab(["","Really spam","Really not spam"],[["Flagged as spam","90 (true positives)","30 (false positives)"],["Not flagged","10 (false negatives)","870 (true negatives)"]],"A confusion matrix"),
  nxF("Accuracy = (90 + 870) ÷ 1000 = 96%<br>Precision = 90 ÷ (90 + 30) = 75% — of the flagged emails, how many were spam?<br>Recall = 90 ÷ (90 + 10) = 90% — of the real spam, how much was caught?"),
  nxMyth("“96% accuracy means the model is excellent.” A lazy model that labels <i>every</i> email “not spam” scores 90% accuracy here while catching no spam at all. When one class is rare, precision and recall tell you much more than accuracy."),
  "Which matters more depends on the job. For a cancer-screening tool, missing a real case (low recall) is dangerous. For a spam filter, sending an important email to spam (low precision) can be costly too."]],
 ["Training, validation and test data",[
  "Data is usually split three ways. The <b>training set</b> is used to learn; the <b>validation set</b> is used while building to compare versions and tune settings; the <b>test set</b> is kept untouched until the very end to give an honest final score. If you peek at the test set while building, your score becomes over-optimistic — like a student who saw the exam in advance.",
  nxKey("A model is only as good as its data. More examples, more varied examples and accurate labels usually improve a model more than a cleverer algorithm.")]],
 ["Features: what the model gets to see",[
  "<b>Features</b> are the measurable inputs a model uses. For predicting apartment prices: size, floor, district, age of the building, distance to a metro station. Choosing and preparing features — <b>feature engineering</b> — was once most of the work in machine learning; deep learning now learns many features automatically from raw data like pixels and text."]]],
 sum:["AI's history alternated between hype, “winters” and breakthroughs driven by data, computing power and algorithms.",
  "k-nearest neighbours classifies new items by a vote among the most similar training examples.",
  "A confusion matrix gives accuracy, precision and recall; accuracy can mislead when classes are rare.",
  "Training, validation and test sets keep evaluation honest.",
  "Features are the inputs a model sees; deep learning learns many features itself."],
 think:["For a model that detects forest fires from satellite images, which matters more: precision or recall? Why?","What features would you use to predict how long a student needs to learn a lesson?"],
 qs:[["A model flags 50 items: 40 are correct. There were 80 real cases. What is its recall?",["50%","80%","40%","62.5%"],0,"Recall = 40 ÷ 80 = 50%. (Precision would be 40 ÷ 50 = 80%.)"],
  ["Why keep a test set untouched until the end?",["To get an honest estimate of performance on new data","To make training faster","Because it contains errors","To save storage space"],0,"Peeking makes scores over-optimistic."],
  ["What happened in 2012 with AlexNet?",["A deep neural network won the ImageNet competition by a large margin","Computers beat humans at chess for the first time","The term AI was invented","ChatGPT was released"],0,"It launched the deep-learning boom."]]});

nxDeep("ai-ml/l2",{
 sec:[["A neuron you can compute by hand",[
  "A single artificial neuron with a step function can already make simple decisions. Give it two inputs (0 or 1), weights w₁ = 1 and w₂ = 1, and bias b = −1.5. It outputs 1 if w₁x₁ + w₂x₂ + b > 0, otherwise 0.",
  nxTab(["x₁","x₂","Sum: x₁ + x₂ − 1.5","Output"],[["0","0","−1.5","0"],["0","1","−0.5","0"],["1","0","−0.5","0"],["1","1","0.5","1"]],"A neuron that computes AND"),
  "Change the bias to −0.5 and the same neuron computes OR (it fires if either input is 1). Learning means finding weights and biases like these automatically, from examples, for problems far too complex to solve by hand.",
  "@vis"]],
 ["Gradient descent: walking downhill in fog",[
  "Imagine standing on a hillside in thick fog, trying to reach the valley. You can't see far, but you can feel which way the ground slopes under your feet. Take a small step downhill, feel again, step again. That's <b>gradient descent</b>: the “height” is the model's error, and each step adjusts the weights in the direction that reduces the error most.",
  "The size of each step is the <b>learning rate</b>. Too small and training takes forever; too large and you overshoot the valley and bounce around. Choosing it well is part of the craft.",
  "To know which way each of millions of weights should move, networks use <b>backpropagation</b>, an efficient application of the chain rule from calculus that works backwards from the error through each layer. It was popularised by David Rumelhart, Geoffrey Hinton and Ronald Williams in 1986."]],
 ["How networks see: convolutional layers",[
  "Image networks use <b>convolutional layers</b>: small filters slide across the picture, each detecting a simple pattern such as an edge at a particular angle. Later layers combine these into textures and shapes, and deeper layers into parts like eyes or wheels, and finally whole objects. Nobody programs these filters — they are learned from labelled images."]],
 ["Transformers and attention",[
  "Modern language models are built on the <b>Transformer</b> (2017). Its key idea is <b>attention</b>: when processing each token, the model learns how much to “pay attention” to every other token in the text.",
  nxEg("Attention resolving “it”","Sentence: “The animal didn't cross the street because it was too tired.”<br>To understand “it”, the model must link it to “animal”, not “street”. Change the sentence to “…because it was too wide”, and “it” now refers to the street.<br>Attention lets every word look at every other word and weigh their relevance, which is how Transformers capture meaning across long passages."),
  "A model can only attend to text within its <b>context window</b> — the maximum number of tokens it can consider at once. Anything outside the window is invisible to it."]],
 ["How a chatbot is made",[
  nxOl(["<b>Pre-training</b>: predict the next token on a huge collection of text. The model learns language, facts and patterns of reasoning.","<b>Fine-tuning</b>: further training on carefully prepared examples of good answers to instructions.","<b>Learning from feedback</b>: people rank different answers, and the model is trained to prefer the better ones (often called reinforcement learning from human feedback).","<b>Safety testing</b>: the model is tested for harmful or misleading behaviour and adjusted."]),
  "When generating, the model produces a probability for every possible next token and picks one. A setting called <b>temperature</b> controls randomness: low temperature gives safe, predictable choices; higher temperature gives more varied, creative — and more error-prone — text.",
  nxMyth("“A language model looks up answers in a database of facts.” It doesn't store a list of facts to retrieve. It generates text from patterns in its weights, which is why it can be fluent and wrong at the same time — and why connecting models to search or to your own documents helps.")]],
 ["Known limitations",[
  nxUl(["<b>Hallucination</b>: confident but false statements, especially about rare facts, quotes, numbers and citations.","<b>Knowledge cutoff</b>: a model knows little about events after its training data ends, unless connected to search.","<b>Bias</b>: patterns in the training text, including stereotypes, can show up in outputs.","<b>Arithmetic and exact logic</b>: models can make careless calculation errors; good systems use tools like calculators or code."]),
  nxKey("Use AI as a powerful assistant whose work you check — especially facts that matter.")]]],
 sum:["A single neuron with weights and a bias can compute AND or OR; learning finds such weights automatically.",
  "Gradient descent steps downhill on the error; the learning rate sets step size; backpropagation computes the directions.",
  "Convolutional layers learn visual features from edges to objects.",
  "Transformers use attention to weigh every token against every other within a context window.",
  "Chatbots are pre-trained, fine-tuned and trained on human feedback; temperature controls randomness; hallucination and cutoffs remain limits."],
 think:["Find weights and a bias for a neuron that fires only when x₁ = 1 and x₂ = 0.","Why might a high temperature be useful for writing poems but risky for answering science questions?"],
 qs:[["With w₁ = w₂ = 1 and b = −0.5 (step function), the neuron computes…",["OR","AND","NOT","nothing useful"],0,"It fires when at least one input is 1 (sum ≥ 0.5)."],
  ["What does the learning rate control?",["How big each weight update step is","How many layers the network has","The size of the dataset","The number of tokens"],0,"Too big overshoots; too small is slow."],
  ["What is attention in a Transformer?",["A way for each token to weigh the relevance of other tokens","A memory of past users","A database of facts","A type of image filter"],0,"It's how the model links “it” to the right noun."]]});

nxDeep("ai-use/l1",{
 sec:[["Prompt patterns for real studying",[
  nxTab(["Pattern","Prompt you can copy","Why it works"],[
   ["Feynman check","“I'll explain photosynthesis in my own words. Point out anything missing or wrong, but don't rewrite it for me.”","Retrieval plus targeted feedback"],
   ["Socratic tutor","“Teach me systems of equations by asking me one question at a time. Don't give the answer until I've tried.”","Keeps you thinking, not copying"],
   ["Error analysis","“Here's my solution. Find my first mistake and explain why it's wrong.”","Fixes the exact misunderstanding"],
   ["Spaced quiz","“Quiz me on yesterday's vocabulary: 10 questions, mixed directions, harder if I'm right.”","Retrieval practice and interleaving"],
   ["Analogy","“Explain electric current using an analogy from football.”","Connects new ideas to known ones"],
   ["Exam simulation","“Write 3 IELTS Task 2 questions on technology. After I write, score me against the four criteria.”","Practice with criteria-based feedback"]],"Prompts that make you learn"),
  nxKey("The best study prompts make you do the thinking. If the AI does all the work, you'll feel productive and learn little — the illusion of competence from Psychology, in a new form.")]],
 ["Show, don't just tell: examples in prompts",[
  "Giving one or two examples of what you want — called <b>few-shot prompting</b> — often improves results more than long instructions.",
  nxEg("Few-shot vocabulary cards","Prompt: “Make vocabulary cards in this format.<br>Word: mitigate — Meaning: make less severe — Example: Trees mitigate summer heat. — Opposite: worsen<br>Now do the same for: undermine, foster, negligible.”<br>The example fixes the format, length and level better than a paragraph of instructions.")]],
 ["Ask for reasoning — then check it",[
  "For problems with steps, ask the AI to show its working. That makes errors visible. Then verify: estimate the answer yourself (is 37 × 52 roughly 2,000? Then 19,240 is clearly wrong), test code by running it, and check facts in a textbook or reliable website.",
  nxUl(["<b>Estimate</b> numerical answers before trusting them.","<b>Cross-check</b> facts with a second reliable source.","<b>Run</b> code and test it with known inputs.","<b>Ask for sources</b> — then open them; AI can invent references.","<b>Notice agreement bias</b>: models sometimes agree with whatever you suggest. Ask “What would someone who disagrees say?”"])]],
 ["A tutoring session that works",[
  nxEg("Learning, not copying","<b>Student</b>: I don't understand why we flip the inequality sign when multiplying by a negative. Don't tell me the rule — help me see it.<br><b>AI</b>: Is 2 < 5 true? What happens if you multiply both sides by −1?<br><b>Student</b>: −2 and −5… so −2 < −5? That's false!<br><b>AI</b>: Exactly. Which way should the sign point to make it true?<br><b>Student</b>: −2 > −5. So multiplying by a negative reverses the order of the numbers on the number line.<br><b>AI</b>: Great. Try: solve −3x < 12.<br><b>Student</b>: x > −4.<br>The student built the rule themselves — and will remember it far longer than a copied explanation.")]],
 ["What AI can't know about you",[
  "An AI doesn't know your syllabus, your teacher's expectations or what you already understand unless you tell it. It also may not know recent changes, such as new exam formats. Give context (“I'm preparing for the digital SAT”), paste the actual question, and check advice about rules and deadlines against official sources.",
  nxMyth("“If I use AI every day, I'll learn faster automatically.” AI accelerates learning only when it makes you retrieve, explain and practise. Used to skip those steps, it can slow learning down.")]]],
 sum:["Use prompts that make you think: Feynman checks, Socratic tutoring, error analysis, spaced quizzes, analogies.",
  "Few-shot examples define the format and level you want.",
  "Ask for steps, then verify: estimate, cross-check, run code, open sources.",
  "Watch for agreement bias; ask for the opposing view.",
  "Give context; check rules and deadlines with official sources."],
 think:["Rewrite a prompt you used recently so it makes you do more of the thinking.","Which verification habit will you use next time an AI gives you a number?"],
 qs:[["Which prompt best supports learning?",["“Ask me one question at a time and don't give the answer until I try.”","“Write the whole essay.”","“Give me all the answers.”","“Summarise so I don't need to read.”"],0,"It keeps the student doing the thinking."],
  ["What is few-shot prompting?",["Including a few examples of the desired output in the prompt","Asking only a few questions","Using a short prompt","Taking photos of homework"],0,"Examples define format and level."],
  ["An AI calculates 37 × 52 = 19,240. What's the quickest check?",["Estimate: about 40 × 50 = 2,000, so it's clearly wrong","Ask the AI again","Trust it","Search the internet"],0,"37 × 52 = 1,924; estimation catches the error."]]});

nxDeep("ai-use/l2",{
 sec:[["Where bias comes from",[
  nxTab(["Type of bias","What happens","Example"],[
   ["Historical bias","Data reflects past unfairness","A hiring model trained on years of decisions that favoured one group"],
   ["Representation bias","Some groups are under-represented in the data","Face datasets with few images of darker-skinned women"],
   ["Measurement bias","The thing measured is a poor proxy for what matters","Using arrests as a proxy for crime, when policing differs between neighbourhoods"],
   ["Deployment bias","A model is used in a different context than it was built for","A medical model trained in one country used in another with different patients"]],"Sources of bias in AI"),
  "Fixing bias isn't only a technical task. Different definitions of fairness — equal error rates across groups, equal selection rates, equal accuracy — can conflict mathematically, so people must decide which kind of fairness matters for a given decision."]],
 ["Privacy by design",[
  "Good AI systems collect as little personal data as possible (<b>data minimisation</b>), explain what they collect, and let users control it. Some AI now runs <b>on-device</b>: the model runs on your phone or computer, so your text never leaves it. AXIOM's offline brain and optional on-device model work this way — your questions stay on your device.",
  nxLife("Before using any AI service for something personal, check three settings: whether your chats are stored, whether they're used for training, and how to delete them.")]],
 ["Deepfakes and provenance",[
  "Detecting AI-generated media by eye is getting harder, and automated detectors are imperfect. So the industry is also building <b>provenance</b> systems: standards such as <b>C2PA</b> (“content credentials”) attach a tamper-evident record of how an image or video was created and edited. Combined with the SIFT habits from Media, provenance helps you decide what to trust.",
  nxMyth("“I can always spot a fake by looking for weird hands.” Early AI images often had mistakes in hands and text, but newer models make far fewer. Check the source and context rather than relying on visual glitches.")]],
 ["Copyright, credit and creativity",[
  "Questions about AI and copyright are still being decided in courts and parliaments, and rules differ between countries: Can models be trained on copyrighted works without permission? Who owns AI-generated content? In many places, purely AI-generated works may not receive the same copyright protection as human creations. Practically, for school: credit sources, label AI-generated images, and never pass off AI work as your own."]],
 ["The environmental and social cost",[
  "Training and running large models requires large data centres that use significant electricity, and many use water for cooling. Researchers and companies are working on more efficient models and cleaner energy; using a smaller model when it's good enough is one practical step.",
  "AI also changes work: automating some tasks, changing many jobs and creating new ones. Skills that complement AI — judgement, communication, creativity, checking and responsibility — are becoming more valuable."]],
 ["How governments are responding",[
  "In 2024 the European Union adopted the <b>AI Act</b>, a risk-based law: some uses (such as social scoring by governments) are banned; “high-risk” uses (in hiring, education, credit, policing) face strict requirements for data quality, transparency and human oversight; low-risk uses face lighter rules. Other countries are developing their own approaches.",
  nxEg("Applying the three questions","Your school plans to use an AI system to recommend which students join an advanced class.<br><b>Accurate?</b> Was it tested on students like ours? How often is it wrong?<br><b>Fair?</b> Does it work equally well for students from different schools, regions and backgrounds? Was it trained on past decisions that may have been biased?<br><b>Honest and accountable?</b> Will students know AI was used? Can a teacher review and override each recommendation? Who answers for mistakes?<br>This is “high-risk” use under the EU's approach — exactly the kind of decision that needs human oversight.")]]],
 sum:["Bias arises from historical data, under-representation, poor proxies and misuse in new contexts; fairness definitions can conflict.",
  "Privacy by design: data minimisation, transparency, user control and on-device processing.",
  "Provenance standards such as C2PA complement detection of deepfakes.",
  "Copyright rules for AI are unsettled and vary; credit sources and label AI content.",
  "AI has environmental and social costs; the EU AI Act regulates by level of risk."],
 think:["Which type of bias could affect an AI that grades essays?","Would you accept an AI deciding your university admission? What safeguards would you require?"],
 qs:[["A model uses arrests to predict crime, but some areas are policed more heavily. This is…",["measurement bias","representation bias","deployment bias","no bias"],0,"Arrests are an imperfect proxy for crime."],
  ["What does an on-device AI model mean for privacy?",["Your input can be processed without leaving your device","All data is shared publicly","It needs no electricity","It can't make mistakes"],0,"Processing stays local."],
  ["How does the EU AI Act regulate AI?",["By risk level: banned, high-risk with strict rules, lighter rules for low risk","By banning all AI","By requiring every AI to be open source","Only for video games"],0,"It's a risk-based framework."]]});
