# AXIOM Universe — EdTech: Educational Technologies and Gamification

Pure HTML, CSS and JavaScript. No database, no build step. English, Russian and Uzbek.

## The universe
The first screen is space. Five star systems spell **SMART**; Axilotti is the star in the middle of each one and the subjects orbit her as planets:
- **S · Science** — Psychology, Physics, Chemistry, Biology, Biochemistry
- **M · Math** — SAT Math + the Mental Math Arena, Reasoning Gym, Concept Lab and Graph Lab
- **A · Academy** — SAT English, IELTS, Philosophy + the Study Room
- **R · Research** — Research Methods, Media Literacy + the Great Archive
- **T · Technology** — Python, Artificial Intelligence, Digital Safety + Axilotti's AI Lab

The other four systems glow in the background. Hover one to see what's inside; click it (or press S M A R T, the arrows, or swipe on a phone) and Axilotti flies there. **Star map** shows every planet with a filter. Click a planet and she jumps in.

Also new: Ganymedes (the coin that replaced XP; your level still grows), a shop with boosters, outfits and flight trails, streak milestones with rewards, mastery of a subject (every lesson + 80 % on every unit quiz) with a gold planet and a printable certificate, AXIOM Pro and a donation page. **Payments are card transfers:** the student sends money from their bank app to the card in `js/axiom-config.js`, uploads the receipt, and an admin approves it in the admin workspace — Pro then switches on by itself. AXIOM never asks for card details.

New files: `css/universe.css`, `js/u-meta.js` (systems and planets), `js/u-c-*.js` (the nine new courses), `js/u-core.js` (Ganymedes, streaks, mastery, routes), `js/u-universe.js` (the space screen), `js/u-shop.js`, `js/u-pay.js`, `js/u-lesson.js` (two extra pages in every lesson: Quick check and Go deeper), `js/u-ai.js` (Claude for Axilotti), `api/ask.js`.

## Biochemistry, Biology from zero, Chemistry from zero
Three new courses for students who start with nothing and want to reach real university-level understanding. They are written in plain, human language, and each idea is explained before it is used.

- **Biochemistry** (new planet, "The Molecular Garden", after Biology): 5 units and 18 lessons, now 7 units and 26 lessons with the two units described below. They cover atoms, water, pH and buffers, energy and ATP; proteins, carbohydrates, lipids and membranes, and nucleic acids; how enzymes work, their kinetics and inhibitors, and regulation; a map of metabolism, glycolysis, the Krebs cycle and oxidative phosphorylation, and fats, proteins and hormones; then replication and repair, gene to protein and the lac operon, PCR, sequencing and CRISPR. Each unit has practice, a quiz, flashcards, a boss and a library. The first lesson, "Start here", explains why the subject was created and gives a four-week study plan.
- **Biology from zero** (`bi-zero`, the first unit of Biology): what life is and how biologists know it, microscopes and scale, diffusion, osmosis and active transport, cell division, classification and homeostasis.
- **Chemistry from zero** (`ch-zero`, the first unit of Chemistry): matter, the atom, the periodic table (opens the interactive table), bonding, the mole and concentration, and equations with reacting masses and percentage yield.

Biochemistry lessons now run about 1,700–2,500 words in English, and the from-zero lessons about 1,350–1,750. Each lesson has worked examples, two built-in checks, a "trap" (a common misconception), a summary and an interactive illustration. Every number in the worked examples was checked by calculation. **Each lesson is fully written in English and Russian;** in Uzbek the lesson shows the English text with a short note, while titles and the interface are in Uzbek. There are four new interactive illustrations (`js/nx-vis-biochem.js`): Henderson–Hasselbalch buffers, Gibbs free energy, Michaelis–Menten kinetics with inhibitors, and glycolysis step by step.

The extended chapters add deeper mechanisms, exam-style problems with full solutions, real cases from medicine (for example cystic fibrosis drugs, statins, aspirin, imatinib, PARP inhibitors and mRNA vaccines), the history of each discovery, tables of real numbers and a "Mistakes that cost marks" list. Every number was checked by calculation.

Files: `js/u-c-bc1.js` … `u-c-bc9.js` (Biochemistry; `bc1` also defines the helpers `AXH`, `AXLESSON`, `AXEG`), `js/u-c-bio0a–c.js`, `js/u-c-chem0a–c.js`, `js/nx-vis-biochem.js`. Extended chapters: `js/u-c-bcx1.js` … `u-c-bcx9.js`, `js/u-c-bio0x1–2.js` and `js/u-c-chem0x1–2.js`. Practice chapters for other subjects: `js/nx-deep-eng7.js` (the 13 shortest SAT Reading & Writing lessons) and `js/nx-deep-tech2.js` (Python, Research, Media, Digital Safety — exercises with tested solutions, worked studies, case analyses and scenarios). `bcx1` defines `AXMORE(realm, unit, lesson, en, ru)`, which inserts new sections before a lesson's summary, and `AXTAB` for tables.

**Two new Biochemistry units (8 lessons, about 1,800–2,500 words each in English).** Both are in `js/u-c-bcn1.js` … `u-c-bcn8.js`.
- **The Body's Chemistry** (`bc-body`) covers:
  - blood: haemoglobin, the oxygen curve, CO poisoning, anaemia, bilirubin and jaundice;
  - vitamins and minerals, and the coenzymes they become;
  - muscle and exercise: the cross-bridge cycle, calcium, energy systems and lactate;
  - the chemistry of nerves: the Na⁺/K⁺ pump, synapses, transmitters, poisons, caffeine and alcohol.
- **Biochemistry in the Wider World** (`bc-world`) covers:
  - photosynthesis: the light reactions, the Calvin cycle, Rubisco, and C4 and CAM plants;
  - antibodies: classes, gene rearrangement, vaccines, blood groups, ELISA and rapid tests, and monoclonal antibodies;
  - medicines in the body: ADME, cytochrome P450, paracetamol and glutathione, half-life, and how drugs are tested;
  - fighting infection: antibiotic targets, antivirals and resistance.

Each unit has practice, a quiz, flashcards, a boss and library links, all in three languages. Every lesson is written in full in English and Russian. In Uzbek, each lesson opens with a native Uzbek summary box (`AXHU`, defined in `bcn1`), followed by the English text. `js/u-c-bcn9.js` adds three sections to earlier lessons: decoding biochemistry words, sugar in real food (with the glycaemic index), and where fat goes when you lose weight. `js/nx-mind4.js` gives Axi eight new curated biochemistry answers in all three languages. All numbers were checked by calculation.

## New units in Physics, Biology and Chemistry
Three new units, fully in English and Russian, each with practice, a quiz, flashcards, a boss and a library:
- **Physics · Pressure, Atoms and the Universe** (`ph-modern`, 5 lessons): pressure and fluids (hydraulics, Archimedes, Boyle), radioactivity and half-life, nuclear fission and fusion (E = mc²), the quantum idea (photons, energy levels), and stars, galaxies and the expanding universe.
- **Biology · How Bodies and Plants Work** (`bi-body`, 4 lessons): nerves, reflexes and the brain; hormones (thyroxine feedback, the menstrual cycle); the heart, blood and circulation (including CPR); how plants move water and respond (transpiration, auxin).
- **Chemistry · Chemistry in the Real World** (`ch-world`, 3 lessons): chemical analysis (tests for ions and gases, instruments), the atmosphere, pollution and climate, and clean water and resources.

Files: `js/u-c-phx1–3.js`, `js/u-c-biox1–2.js`, `js/u-c-chx1–2.js`. Every number in the worked examples was checked by calculation.

## Axilotti with Claude (optional)
Inside a Claude artifact Axilotti answers with Claude automatically. On your own site, `api/ask.js` (a Vercel function using the official `@anthropic-ai/sdk`) gives Axi the same brain. Add these environment variables in Vercel (Settings → Environment Variables) and redeploy so the SDK is installed:

| Variable | Needed? | What it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | yes, for online answers | your Claude API key; it stays on the server and never reaches the browser |
| `ANTHROPIC_MODEL` | no | model id; default `claude-opus-5-5`. `claude-haiku-5-5` is far cheaper and still good for short tutoring answers |
| `ANTHROPIC_EFFORT` | no | `low`, `medium` (default) or `high` — how hard the model thinks before answering |
| `AXI_RATE_LIMIT` | no | questions allowed per visitor (IP) per 10 minutes; default 30 |

The server adds Axi's teaching instructions (persona, step-by-step teaching, answering in the student's language, how to use AXIOM, safety rules) and caches them, so each question costs less. The browser checks `api/ask` once on any http(s) address, custom domains included; on `localhost` set `window.AXIOM_API=true` to test it. Without a key everything still works with the offline brain.

## AXIOM Nexus layer
A frontend-only layer loaded after `platform-focus.js` and before `start.js`. It changes no existing file's behaviour except by wrapping functions, so it can be removed by deleting its script tags.

**Lessons that read like a textbook.** Every lesson in the 12 non-math subjects, and the 139 shortest math lessons, continue as a full chapter: more explanation in several headed sections, worked examples, tables, a real-life connection, the misconception to avoid, a summary, "think it through" questions and three or more checks with feedback. 99 interactive illustrations ("See it in action") sit inside the lessons where they belong. Every lesson also gets a **Key terms** page built from its own bold words. Short neighbouring sections now share a page in the player. Long sections are in English; in Russian and Uzbek a note says so.

**The Textbook.** `#/textbooks` is a library of 3D book covers; `#/textbook/<subject>` reads every subject as a book: chapters, sections, search, key terms, self-checks, progress.

**Also:** a procedural cosmic background with real planets (`nx-cosmos`), music for space, focus and boss fights (`nx-music`), cinematic boss fights with stars and a Supernova combo (`nx-boss`), 16 Axilotti skins and a wardrobe (`nx-skins`), 32 achievements, a Trophy Hall, a daily gift calendar and a daily-minutes goal (`nx-engage`), an offline search-and-answer brain for all subjects in EN/RU/UZ (`nx-mind`), optional on-device AI with WebLLM (`nx-neural`, `nx-llm-worker`), and a real Python playground with Pyodide plus Run buttons on Python code (`nx-python`).

Files:
- css/nexus.css — all Nexus styles
- js/nx-core.js — events, settings, icons instead of emoji, onboarding, branding
- js/nx-vis-core.js + nx-vis-sci / bio / mind / tech.js — 50 interactive illustrations
- js/nx-lessons.js — the lesson engine: `nxDeep(key, entry)`, `nxVis(key, [ids])`, block helpers (`nxEg`, `nxKey`, `nxTab`, `nxCode`…), Key terms page, fuller pages, formula-box fix
- js/nx-deep-*.js — the lesson content (sci, philo, psych, eng, ielts, research, media, python, ai, safety, math1–21; math16–21 deepen 58 of the shortest maths lessons); js/nx-deep-vis.js — where each illustration appears
- js/nx-textbook.js — library and reader; js/nx-python.js — Python playground; js/nx-ux.js — small layout fixes
- js/nx-apply.js — weaves everything into the lessons; it must load after every nx-deep file

To add material to a lesson, add an `nxDeep("unit-id/lesson-id", { sec:[[heading,[blocks…]]], sum:[…], qs:[[question,[4 choices],answer index,explanation]] })` call in an nx-deep file. The "@vis" block marks where its illustrations go. WebLLM and Pyodide are downloaded from cdn.jsdelivr.net only when someone turns them on, and the browser caches them.

## Languages: English, Russian, Uzbek
**The interface.** Every screen switches with the language buttons. `js/nx-i18n-ui.js` fills the gaps that were left in English: the SAT Maths unit and lesson names (all 42 units and 254 lessons, from `js/nx-i18n-math.js`), empty states, boss names and the quotes of the day. Maths names are switched in the data, so every place that shows them follows the language.

**Axi answers in the language you write in.** `js/nx-lang.js` detects the language of each question: English, Russian, or Uzbek (Latin or Cyrillic script). The whole answer comes back in that language, headings and buttons included, whatever the interface language is. Short follow-ups such as "why?" or "a" keep the language of the conversation. The same rule is sent to Claude and to the on-device model. When only English material exists for a topic, Axi says so in the student's language. `js/nx-mind3.js` adds 16 curated answers (osmosis, diffusion, pressure, the heart, radioactivity, half-life, photosynthesis, respiration, mitosis and meiosis, the mole, pH, bonds, current and voltage, energy, homeostasis, glycolysis) written in all three languages.

**Lesson text that exists only in English.** The long "deep" sections, the SAT Maths lessons, and the Uzbek versions of the new science lessons are written in English. `js/nx-translate.js` translates such pages automatically when the interface is Russian or Uzbek and an engine is available:
1. Claude: automatic inside Claude, or on Vercel when `ANTHROPIC_API_KEY` is set.
2. Chrome's built-in on-device translator, for Russian, where the browser supports it.
3. The on-device AI model, if the student has switched it on.

Translations are cached on the device, and a "Show original" button switches back. In SAT English and IELTS lessons only the explanations are translated; example sentences stay in English. With no engine available, the page stays in English with a note. On Vercel each newly translated page uses the API key once per device, so watch usage if you have many Russian- or Uzbek-speaking students.

## Design layer
`css/design.css` (loaded last) and `js/nx-design.js` (loaded after `nx-apply.js`) refine the reading experience without changing any other file's behaviour:
- **Tables** become labelled cards on phones instead of being cut off; on larger screens they get clearer headers, zebra rows and tabular numbers.
- **"Try it" questions** get letter badges, hover states and clear green/red results.
- **Formula boxes** show one formula per line (runs of 4+ spaces in a formula box become line breaks, via `AXFB` in `u-c-bc1.js`).
- **Text** is limited to a comfortable line length (about 70 characters), worked-example steps appear faster, the lesson cover is centred, and the subject page breadcrumb sits on its own line.
- There are visible keyboard focus rings, and motion is reduced for people who ask for it in their system settings.

- On phones, the lesson top bar fits the screen (the Focus button becomes an icon), the progress bar is one continuous strip, and on a subject's home page Axi's speech bubble no longer covers the progress ring.
- Inside lessons, page labels ("Concept", "Worked example", "Check yourself", "Recap", "Up next", "Flag this page") and textbook headings are translated into Russian and Uzbek.
To remove the design layer, delete its two tags in index.html.

## Sign in, home page and Axi
- **Sign in and create account** (`js/nx-auth.js`, loaded last):
  - On desktop, the screen has two columns: what AXIOM is (subjects, languages, Axi, adaptive practice) and the form. On phones it is a single compact column.
  - Each password field has a show/hide button and a Caps Lock warning.
  - When creating an account, the username is checked as you type, there is a password-strength meter that warns about common passwords, and a "passwords match" check.
  - While the password is being checked (about a second), the button says "Signing in…", so people don't press it twice.
  - "Forgot password?" explains what to do. Cloud accounts: an administrator can set a temporary password. Browser-only accounts: create a new account and restore progress with a backup code.
  - Field ids are unchanged, so `ux.js` and `nx-cloud.js` work as before.
  - It also fixes a start-up race: the screen was sometimes drawn before the layers that improve it had loaded, so the side panel and subtitle could be missing.
- **Home page: "Your subjects"** (`js/nx-home.js`): every subject, with progress and one button. "Continue" shows the next lesson's name; "Start" opens lesson 1. Started subjects come first, most recent at the top. Six are shown, and the rest open on tap.
- **Axi** (`js/nx-axi2.js`, loaded just before `nx-lang.js`):
  - "How am I doing?" and "What should I study next?" now give one clear next step and a report across all subjects, in English, Russian and Uzbek. The SAT score details are kept for SAT Maths students.
  - Everyday questions outside AXIOM's subjects (recipes, sport results, films, prices) get an honest answer instead of an unrelated lesson sentence.
  - The chat greeting now covers every subject and mentions the three languages. Duplicate suggestion buttons are removed, and the input placeholder is shorter.
  - Uzbek detection knows more everyday words.
- **Lessons and map:**
  - Lesson page labels are translated.
  - On phones, the lesson top bar fits the screen.
  - The universe map names the star systems (Science, Math, Academy, Research, Technology), not only their letters.

## Clearer lessons, new lessons and fixes
- **Every lesson** (`js/nx-learn.js`):
  - The cover's "In this lesson you will learn" lists real topics only, without "Summary" or "Mistakes that cost marks".
  - The recap page shows the lesson's own summary points as "Key ideas"; before, it often showed only a warning.
  - A confidence check at the end asks "Not yet / Mostly / Got it". "Not yet" offers a simpler explanation from Axi or a restart. Lessons rated "Not yet" or "Mostly" appear on the home page under "Revisit".
  - "Up next" is a button, and the page counter shows about how many minutes are left.
- **New lessons** (English and Russian in full, with a native Uzbek summary box):
  - Python unit "Dictionaries, Errors & Files" (`js/u-c-py3.js`): dictionaries and the counting pattern; `try/except`, files and a CSV grade-report project. Every program's output was checked by running it.
  - IELTS unit "Vocabulary & Grammar for Band 7" (`js/u-c-ie3.js`): collocations, paraphrasing, topic words and the translation errors Russian and Uzbek speakers make; complex sentences, articles, agreement and comma splices.
- **Longer lessons** (`js/u-c-more1.js`, `js/u-c-more2.js`): nine of the shortest Biology, Chemistry and Physics lessons each get a worked example, a "Try it" question and "Mistakes that cost marks". Topics: reaction time, blood sugar, cardiac output, the potometer, chromatography, CO₂ from petrol, desalination energy, radiocarbon dating and the photoelectric effect.
- **Progress page:** a new "Progress by subject" panel covers every subject, not only SAT Maths.
- **Fixes:**
  - The study-calendar colour classes (`.h1`–`.h4`) also painted every `.h3` heading bright green; they are now scoped to `.heat`.
  - The Progress chart repeated y-axis labels and overlapped its last date labels.
  - The streak said "1 days".
  - Option buttons in Settings wrapped into broken rows.
  - Python program output has its own "Output" style.

## Axi's voice and interface polish
- **Voice** (`js/nx-voice2.js`, on top of `voice.js` and `q-voice.js`):
  - The language of each sentence is detected from the text itself, so an Uzbek answer is read as Uzbek even in the English interface. Uzbek Cyrillic is read by a Russian voice using the nearest letters.
  - Maths, units and symbols are read in the language being spoken (x² = 9 → "x squared equals 9" / "x в квадрате равно 9" / "x kvadrat teng 9").
  - Multi-digit powers work ("10²³" → "10 to the power 23"; before, it was "10 squared cubed").
  - Chemical formulas are read as "CO2", units by name ("5 mmol/L" → "5 millimoles per litre").
  - Emoji and bullets are never read aloud, and abbreviations such as DNA and ATP are left for the voice to spell.
  - Settings lists the voice used for each language, with a "Listen" button and a tip for getting natural voices (Microsoft Edge includes Uzbek voices).
- **Chat:** every answer from Axi has a small "Listen" button that reads it with captions.
- **Polish** (`js/nx-polish.js`):
  - Russian plurals are corrected everywhere on screen ("4 вопроса", "1 урок", "из 21 урока").
  - Practice and quiz start screens list the lessons covered, the time needed, the pass mark and your best score, and remind you to read the lessons first when you haven't.
  - The lesson navigation buttons no longer wrap on small phones.
- **Recap:** "Key ideas" now also appear when the recap page already has a formulas box.

## Settings, translations and small fixes
- **Settings** (`js/nx-polish.js`): the rows that each module adds are sorted into sections (Account, Language, Axi, Look, Universe & music, Sound, Learning, Accessibility). A sticky header has a close button and a jump bar that highlights the section you are in. Settings that redraw the window keep your scroll position. The version line says where progress is saved: on this device for guests, synced to the account when signed in to the cloud.
- **Page not found:** an unknown link shows a translated page with buttons to Today, the course and search instead of a bare English line. `#/settings` opens Settings; `#/home`, `#/course` and `#/stats` go to the right pages.
- **Russian and Uzbek:**
  - Settings, Progress (chart tabs, badges), Question bank, Mock test, Journey, Maths map and the home streak card are now translated.
  - The notebook header, buttons and all 171 note titles are translated, and searching in Russian or Uzbek finds notes. The note bodies are still in English, and the page says so.
  - Strategy (`js/nx-i18n-pages.js`) is fully translated. In the Glossary the English SAT word stays, with its speaker button, and the translation and definition follow the interface language. Search works in every language.
- **Phones:** Axi's floating button slides away while you scroll down and comes back when you scroll up, so it no longer covers card buttons.
- **Small fixes:** the sidebar subtitle stays on one line without pushing out the logo; "Звёздная копилка" grammar.

## Axi in Russian and Uzbek, quiz start and command palette
- **Axi** (`js/nx-axi3.js`, loaded just before `nx-lang.js` so the reply language still comes from the student's own words):
  - Common Uzbek requests now work: "2x + 7 = 3x − 4 ni yech", "80 ning 15% i qancha?", "x^2 + 5x + 6 ni koʻpaytuvchilarga ajrat", "… ni soddalashtir", "Meni sina", "Keyin nimani oʻrganay?". Before, "ni" was read as part of the equation and the others got unrelated notes or an English "not sure".
  - Step-by-step solutions for linear and quadratic equations, inequalities, systems, percentages, factoring, roots and arithmetic are explained in Russian and Uzbek, including headings, the check line, the number-line note and the SAT shortcut tip. A step that can't be fully translated stays in English instead of mixing languages.
  - Chat suggestion chips are shown and sent in the interface language. Before, tapping one in Russian sent an English question and got an English answer.
  - The language detector knows Uzbek maths verbs (yech, ajrat, soddalashtir, hisobla…), so a short Uzbek maths question after a Russian one is answered in Uzbek.
- **Quiz and practice start:** the Start button sits right under the key facts; the list of lessons covered is below it, folded when there are more than five, with a "read" count.
- **Command palette:** the placeholder, result types, commands and "nothing found" text are translated, and commands can be searched in Russian or Uzbek.
- **Lessons and flashcards:** the toolkit's question count, the notebook headings, "WHY?" and "Tap to flip" are translated.

## Psychology: the full professional course
Psychology grew from 10 units / 25 lessons to **23 units / 66 lessons** (files `js/u-c-psy01.js` … `js/u-c-psy13.js`, with `b` files holding later lessons of the same unit). Same format as biochemistry: English and Russian in full, an Uzbek summary box on top of the English text, a term table, worked examples, a check question in every lesson, plus practice, a unit quiz and flashcards per unit (100 practice questions, 120 quiz questions, 178 cards in the subject).
- **New units:** Foundations and history · Statistics and research quality · Biological psychology · Sensation and perception · Consciousness, sleep and drugs · Learning · Cognition, language and intelligence · Lifespan development · Motivation, emotion and personality · Social psychology · Psychological disorders · Treatment and professional practice (therapies, medication, assessment, case formulation, ethics and law) · Applied psychology (health, positive, work, human factors, forensic).
- **Accuracy:** classic figures were checked (Milgram 26/40, Asch ~1/3 of critical trials, Darley & Latané 85% vs 31%, Loftus & Palmer 40.8 vs 34.0 mph, WHO prevalence figures, PHQ-9/GAD-7 bands, normal-curve percentages computed in Python). Studies with known problems (Stanford Prison Experiment, Rosenhan, the Genovese story, some priming and ego-depletion findings) are presented with their criticisms.
- **Safety:** the disorders unit warns against self-diagnosis; the suicide-prevention section gives concrete steps and emergency numbers; drug lessons give effects and risks only.
- **Honesty:** the course says plainly that it gives a strong graduate's knowledge base but not a licence; practising as a psychologist needs supervised training and registration.
- Helpers for new psychology files: `PSQ` (three-language question), `PSL` (add a lesson), `PSTERMS` (term table) in `u-c-psy01.js`.

## Phone app, admin v2 and a bigger Chemistry and Biology (latest round)
**On a phone AXIOM now behaves like an app, not a shrunken website** (`js/nx-mobile.js`, styles at the end of `css/design.css`):
- it opens on **Today** instead of the star map, and one bottom bar is used everywhere: **Today · Learn · Axi · Practice · More**. Axi sits in the middle of the bar and opens the chat, so no floating button covers the text;
- the star map is still one tap away (More → "All subjects · star map"), and the bar stays visible on it;
- form fields use 16 px text, so iPhones no longer zoom in when you tap one;
- titles are no longer cut off, page tips no longer cover the content, and parallax only runs with a mouse;
- measured at 390 px: no sideways scrolling and almost no layout shift on the main pages.

**Admin v2** (`js/nx-admin2.js`, plus a richer `admin_overview` in `api/cloud.js`). The workspace now has seven tabs, and all of them work on a phone:
- **Overview:** users, users active in the last 7 days, Pro, pending payments and the amount waiting, sign-ups over 14 days, top learners and the latest payments;
- **Payments:** CSV export;
- **Users:** sorting and CSV export;
- **Leaderboard:** in browser-only mode;
- **Content:** units, lessons, practice, quiz and cards per subject, words, and how many lessons are fully in Uzbek;
- **Setup** and **Data.**

**8 new units, 32 lessons, each in full English, Russian and Uzbek.** Each lesson has a short story to open it, plain explanations, two checks, a "common mistakes" box, key terms and at least one diagram drawn for phones. Each unit has 10 practice questions, 6 quiz questions, 8 flashcards and free sources. The facts and numbers checked are listed at the top of each file.

| Subject | Unit | Lessons | Files |
|---|---|---|---|
| Chemistry | Valency, Formulas & Names | valency; writing formulas from valency (crisscross); oxidation states; naming compounds | `u-c-ch7a–b.js` |
| Chemistry | Oxides, Bases, Acids & Salts | oxides; bases and alkalis; acids; salts and the links between the classes | `u-c-ch8a–b.js` |
| Chemistry | Chemical Equations in Depth | reading, balancing and types; ionic equations; redox by electron balance; calculations from equations | `u-c-ch9a–d.js` |
| Chemistry | Organic Chemistry I | structure, isomers and shapes; alkanes; alkenes and alkynes; benzene | `u-c-ch10a–d.js` |
| Chemistry | Organic Chemistry II | alcohols and phenol; aldehydes and ketones; acids, esters, fats and soap; amines, proteins and sugars | `u-c-ch11a–d.js` |
| Biology | Genetics Problems | Mendel and Punnett squares; 9 : 3 : 3 : 1; blood groups and sex-linked traits; pedigrees | `u-c-bi7a–d.js` |
| Biology | Animal Diversity | sponges, jellyfish and worms; molluscs, arthropods and starfish; fish, amphibians and reptiles; birds, mammals and conservation | `u-c-bi8a–d.js` |
| Biology | Human Body II | bones, joints and muscles; the eye; hearing, balance, smell, taste and touch; reproduction, development and growing up | `u-c-bi9a–d.js` |

Each unit is placed next to the unit it builds on (for example, Valency comes right after "Bonds, Reactions & the Mole", and Human Body II right after the first human-body unit).

**Smaller fixes:**
- the next-step coach speaks Uzbek;
- large first letters work with Oʻ and Gʻ;
- the FAQ about Pro and Ganymedes is accurate;
- the terms describe both browser-only and server mode.

**Production:**
- `@anthropic-ai/sdk` is now in `package.json` and `package-lock.json`, so Vercel installs it for `api/ask.js`;
- `vercel.json` stops any caching of `/api/*` and adds HSTS;
- cache: axiom-universe-v42.

**Checked:**
- every page of the 8 units was opened in all three languages with no errors;
- every diagram was looked at on a 390 px phone screen in all three languages;
- a whole-app crawl covered every route, subject, unit and lesson.

## A guide to the app, Axi in 3D and everything in Uzbek
- **"How AXIOM works"** (`#/howto`, `js/nx-howto.js`): a guide page with four steps to start, twelve places in the app (each one opens it), "ask Axi" chips and answers to six common questions (is it free, where progress is saved, installing on a phone, changing the language, XP and Ganymedes, what to do when stuck). "Show me around" starts the guided tour. It is reachable from the **?** button in the top bar, the Tools menu, the sidebar, and a one-time welcome card on the home page.
- **Axi in 3D** (`js/nx-axi3d.js`): soft light and shade, glossy eyes, a highlight on the head and a shadow on the ground, added as overlays so skins and shop items still work. Axi's eyes follow the pointer (or the last tap), cards tilt in 3D under the mouse, and subject pages get layered parallax while scrolling. Turned off with "reduce motion"; tilt is skipped on touch screens.
- **Text size in lessons** (`js/nx-clarity.js`): an **Aa** button next to the "Ask Axi" chips cycles 100% → 112% → 125%. The choice is saved with the progress.
- **Uzbek in full:** all 40 lessons of the previous round, the 12 reading-room articles (with their subtitles) and the reading-room intro are now full Uzbek texts instead of summaries, with Uzbek check questions, glossaries and diagram labels. Diagrams in Russian and Uzbek use decimal commas (0,62; 98,5 °C).
- **Smarter Axi online:** `api/ask.js` was rewritten on the official SDK, with Axi's teaching instructions on the server, prompt caching, a per-visitor limit, clear error messages and a polite answer when a request is declined (see "Axilotti with Claude" above).
- **Saved and synced:** reading-room marks, text size and the guide's "seen" flags live in the saved progress, so accounts sync them with everything else.
- **Fixes:**
  - the gas simulation now matches pV = nRT to about 1% (it read about 14% low);
  - diagrams no longer clip or overlap labels in Russian and Uzbek (onion, caffeine, procrastination loop, al-Khwarizmi, Ulugh Beg, GPS);
  - the Russian caffeine title calls caffeine a stimulant ("стимулятор") rather than "наркотик".
- Cache: axiom-universe-v41 (now v42, see above).

## Reading room, ten bigger units and nine simulations
40 new lessons in 10 units, 4 lessons each. They are longer than earlier rounds: about 400–1100 words of English running text each, plus tables, worked examples and diagrams. Each has a full English, Russian and Uzbek text. Every unit has 10 practice questions (11 in the statistics unit), 6 quiz questions, 8 flashcards and links to free sources. The numbers and facts checked are listed at the top of each file.

| Subject | New units (4 lessons each) | File |
|---|---|---|
| Physics | Gases, heat engines & entropy · Electric circuits in depth | `u-c-ph6a.js`, `u-c-ph6b.js` |
| Chemistry | Electrochemistry: batteries, electrolysis & corrosion | `u-c-ch6a.js` |
| Biology | Pathogens, vaccines & epidemics · Ecology & conservation (with the Aral Sea case study) | `u-c-bi6a.js`, `u-c-bi6b.js` |
| Biochemistry | Nutrition biochemistry: fuel, hunger & health | `u-c-bc12.js` |
| Psychology | Culture, evolution and human nature (including Luria's 1931 Uzbek expedition) · Expertise, creativity and talent | `u-c-psy28.js`, `u-c-psy29.js` |
| Maths | Vectors and matrices · Probability and statistics beyond the basics | `u-m-uni3.js` |

- **Reading room** (`#/reads`, `#/read/<id>`; engine `js/nx-reads.js`, articles `js/lib-a1.js`–`lib-a3.js`). 12 long illustrated articles, two per subject:
  - physics: how GPS uses relativity; why the sky is blue;
  - chemistry: the chemistry of plov; fireworks;
  - biology: the gut microbiome; the silkworm and the Silk Road;
  - biochemistry: why onions make you cry; caffeine;
  - psychology: procrastination; the learning-styles myth;
  - maths: al-Khwarizmi; Ulugh Beg's observatory.

  Each article has a diagram, two or three check questions and links to the lessons that go deeper. Pages have a reading-progress bar, subject filters and a "mark as read" button (+5 XP). Read marks are saved with the rest of the progress (`S.reads`), so they sync with the account. The reading room is linked from the sidebar, and each science and psychology subject page shows its three latest articles.
- **9 new simulations** (`js/nx-vis-sci4.js`):
  - physics: a box of gas whose pressure is measured from collisions; series and parallel bulbs;
  - chemistry: a two-metal galvanic cell;
  - biology: an SIR epidemic with vaccination and measures; hares and lynx (Lotka–Volterra);
  - psychology: a twin-study simulator (Falconer's formula); a chunking memory test;
  - maths: a 2 × 2 matrix transformer; a Galton board.
- **27 new inline diagrams** in the units and 12 in the articles, all theme-aware.
- **Decimal commas:** numeric answers now accept "0,3" as well as "0.3" (Russian and Uzbek habit). Thousands like "1,000" behave as before.
- **Course paths:** the psychology course map gains "Expertise, creativity and talent" (stage 4) and "Culture, evolution and human nature" (stage 6). The maths "Beyond the SAT" section gains the two new maths units.
- Cache: axiom-universe-v39 (now v41, see above).

## Seventeen new units in six subjects
51 new lessons, each with a full English and Russian text and an Uzbek summary on top. Every unit has 6 practice questions, 6 quiz questions, 8 flashcards and links to free sources. All numbers were checked in Python; the checks are listed at the top of each file.

| Subject | New units (3 lessons each) | Files |
|---|---|---|
| Physics | Circular motion, gravity & orbits · Magnetism & electromagnetism · Relativity & the quantum world | `u-c-ph5a/b/c.js` |
| Chemistry | Energy, entropy & equilibrium · Acids, bases & solutions · Organic chemistry: names, reactions & polymers | `u-c-ch5a/b/c.js` |
| Biology | Human physiology: food, air and filters · Plant biology · Evolution in depth: species, human origins & biotechnology | `u-c-bi5a/b/c.js` |
| Biochemistry | Cell signalling & hormones · Clinical biochemistry | `u-c-bc10.js`, `u-c-bc11.js` |
| Psychology | The self, identity and morality · Addiction, habits and the digital mind | `u-c-psy26.js`, `u-c-psy27.js` |
| Maths | Logarithms · Sequences & series · Calculus I: limits and derivatives · Calculus II: integrals | `u-m-uni1.js`, `u-m-uni2.js` |

- **12 new simulations** (`js/nx-vis-sci3.js`):
  - physics: launch a satellite, a magnet and a coil, light clocks;
  - chemistry: disturb an equilibrium (N₂O₄ ⇌ 2NO₂), buffer versus water;
  - biology: selection and drift, CRISPR targeting;
  - biochemistry: blood glucose after a meal;
  - psychology: now-or-later discounting;
  - maths: secant to tangent, Riemann sums, partial sums of series.
- **Inline diagrams:** 23 theme-aware SVG figures (`AXSVG` in `u-c-ph5a.js`, styled by `.axf` in `css/design.css`).
- **Maths "Beyond the SAT" section:** a new domain on the maths map. Maths units are plain objects, so the new ones use language getters (`AXM` in `u-m-uni1.js`). The numeric "Try it" boxes now answer in Russian and Uzbek too.
- **Course paths:** the psychology course map gains "The self" (stage 5) and "Addiction" (stage 7). The other subjects pick up new units automatically.
- **Phone layout:** simulation toggle groups now sit in one even row.
- Cache: axiom-universe-v38.

## Whole-app pass: every subject, practice, flashcards, design
- **A course path in every subject** (`js/nx-course-path.js`). Each of the 267 lessons outside psychology and maths opens with a "where you are" card: the subject, the unit and lesson position, a progress bar, the previous and next lesson, and the unit's aim on its first lesson. Each subject also has a course map (`#/coursemap/<realm>`, button on its world page). It reuses the psychology path styles.
- **Much bigger practice and flashcards** (`js/nx-enrich.js`):
  - **Practice:** 802 "Try it" checks written inside lessons are now also unit practice questions; biochemistry, for example, went from 4 to about 20 per unit. English and Russian are paired only when the alignment is certain; otherwise the question is English-only and hidden from Russian learners.
  - **Flashcards:** 907 cards were added from lesson term tables, at most 60 per unit.
- **Formula boxes fixed everywhere:** 37 boxes in physics, chemistry, biology and Python ran several formulas together; runs of spaces now become line breaks, as biochemistry already did.
- **Deep-lesson questions** may use inline `code`, bold and sub/superscript tags. Six questions used to show raw `<code>`.
- **Flashcards redesigned** (`js/nx-design2.js`):
  - a progress bar and known/again counters;
  - missed cards come back at the end;
  - keyboard: Space flips, ← again, → knew it;
  - shuffle;
  - a results ring with "practise the missed cards";
  - EN, RU and UZ labels throughout.
- **Biochemistry: three new interactive figures** (`js/nx-vis-bc2.js`), placed in five lessons:
  - oxygen binding: haemoglobin vs myoglobin, the Bohr effect, 2,3-BPG and fetal haemoglobin;
  - glycine titration: pKa values, pI 5.97 and species shares;
  - the ATP ledger of one glucose: 30 or 32 ATP depending on the shuttle.

  Numbers checked in Python: 97.6% and 75.4% saturation at 100 and 40 mmHg, and P50 33.4 mmHg at pH 7.2.
- **Smaller design fixes:**
  - world-page secondary buttons are now compact;
  - the dictionary and course map keep the psychology sidebar.
- **48 lessons now in Russian** (`js/tb-ru1.js`, `js/tb-ru3.js` hold the translations; `js/tb-ru2.js` builds the HTML). The generated textbook-curriculum lessons in physics, chemistry, biology and the four psychology textbook units used to be English-only.
  - **What's translated:** every lesson's four topic paragraphs (about 8,000 words), the shared templates, the method tables, key terms, check questions, and the diagram labels and captions.
  - **How it's built:** only exact English strings are replaced, so anything unlisted falls back to English rather than breaking.
  - **Still English:** the "Going deeper" sections stay English and labelled (about 1.2 MB across all subjects).
- **The "where you are" card moved to the lesson cover**, under the title, instead of being written into the lesson text. Search snippets, Axi's offline knowledge and the textbook view now see only the real lesson.
- **Biochemistry glossary flashcards** (`js/u-c-bcgloss.js`): 76 key terms in EN, RU and UZ. Each unit now has 12–15 cards instead of about 4.
- **Phone layouts** fixed for the titration and oxygen-binding figures.
- Cache: axiom-universe-v37.

## Psychology as one coherent course: zero → master's level
Psychology is now one path of **9 stages, 36 units and 104 lessons**, in teaching order (`js/nx-psy-path.js`).
- **The stages:**
  1. Starting from zero
  2. The science toolkit
  3. Brain and body
  4. Learning, memory and thinking
  5. Growing up and becoming yourself
  6. People together
  7. Mental health and helping
  8. Great psychologists and schools of thought
  9. Master's level

  `QRAW.psych` is reordered once at load, so "Continue", the quest map, practice and the unit list all follow this order. Units not listed are kept at the end.
- **Every lesson opens with a "where you are" card.** It shows the stage, the unit and lesson position, a progress bar, the previous and next lesson, and, on a unit's first lesson, why the unit comes at this point. Cards exist in EN, RU and UZ. The four textbook-generated units (string lesson HTML) are converted to per-language objects so they get cards too.
- **Course map** (`#/psypath`, button on the psychology world page): all stages with descriptions, units with their "why now" text, lessons with completion ticks, and a Start/Continue button. The world page also shows a 9-stage tracker.
- **New beginner unit "Start Here: Psychology from Zero"** (`u-c-psy00.js`, `u-c-psy00b.js`): what psychology is, how psychology knows things (one question followed step by step), and **nature and nurture**. That last lesson covers history, twin and adoption studies, heritability and its three misunderstandings, PKU, gene–environment correlation and epigenetics.
- **New unit "The Map of Psychology: Every Field"** (`u-c-psy25.js`):
  - applied fields: school, sport, health, neuropsychology, I-O, human factors, forensic, environmental, community;
  - society fields: culture, evolution, sex and gender, animal minds, religion, politics and peace, cyberpsychology, positive psychology.
- **Design:**
  - styled path cards, course map and tracker;
  - wide tables (4+ columns) scroll sideways on phones instead of squeezing.

## Psychology round 3: interactive figures, dictionary and four new units
Psychology now has **34 units / 99 lessons** (144 practice questions, 186 quiz questions, 288 cards).
- **22 new interactive, animated figures** in `js/nx-vis-psy.js` and `js/nx-vis-psy2.js`. They cover:
  - neuroscience: synapse and drug action; dopamine prediction error; the stress (HPA) axis; the two visual streams;
  - perception and attention: perception as prior × evidence; visual search; signal detection;
  - psychoanalysis and development: Freud's iceberg; Vygotsky's ZPD;
  - dark psychology: the Dark Triad; intermittent reinforcement and trauma bonding;
  - statistics and psychometrics: the normal curve with a measurement-error band; IRT curves; statistical power; base rates (1,000 dots); a "dead salmon" multiple-comparisons demo;
  - learning and decisions: Rescorla–Wagner; drift diffusion; schedules of reinforcement; the prospect-theory value curve;
  - social psychology: the bystander study; Milgram's data.
- **Placement:** the table at the end of `nx-vis-psy2.js` inserts 54 figures (new ones plus existing widgets) right after the section each explains, in EN, RU and UZ.
- **Psychology dictionary** (`js/nx-psydict.js`, route `#/psydict`, button on the psychology world page). It collects every lesson's term table and every unit flashcard into one A–Z list, with search, a unit filter, links back to the lesson, and a flip-card drill mode.
- **New units:**
  - *Judgement, decisions and reasoning*: heuristics and biases, prospect theory and behavioural economics, logic and fallacies.
  - *Love, attachment and relationships*: attraction, adult attachment, Gottman's research, loneliness, breakups, boundaries.
  - *Trauma, grief and recovery*: PTSD and ACEs, what helps and what doesn't, grief and prolonged grief disorder.
  - *Studying the brain*: methods; statistical traps and neuromyths.
- **Accuracy:** numbers checked in Python, including:
  - prospect values +57.5 / −129.5 and the bet at −23.6;
  - hyperbolic discounting 91.7 vs 100 and 15.3 vs 14.3;
  - PPV 9 of 98;
  - 130 false-positive voxels;
  - power 26 / 64 / 394 per group;
  - Rescorla–Wagner 0.30 → 0.51 → 0.66.

  A belief-bias example was rewritten after checking its logic. Known limits are stated in the lessons: Gottman's 90% prediction claim, ACE scores, EMDR's eye movements, the five stages of grief, nudge effect sizes.
- **Design fixes:**
  - the search pill never wraps;
  - on phones the realm tab strip leaves room for Axi's button;
  - phone layouts were fixed for the Dark Triad and screening figures.

## Psychology round 2: psychoanalysis, Russian psychology, dark psychology, the predictive brain
Psychology grew again from 23 units / 66 lessons to **30 units / 88 lessons** (files `js/u-c-psy14.js` … `js/u-c-psy20b.js`), in the same three-language format. That adds 28 practice questions, 42 quiz questions and 70 cards, for a total of 128 practice questions, 162 quiz questions and 248 cards.
- **Psychoanalysis:** Freud's life and works, technique, dreams and defences; his heirs (Jung, Adler, Klein, Winnicott, Kohut); and what modern research supports and rejects.
- **Russian and Soviet psychology:** Sechenov, Pavlov, Bekhterev, Ukhtomsky and Bernstein; Vygotsky, Luria (including his 1931–32 Uzbekistan expeditions) and Leontiev; Rubinstein, Uznadze, Zeigarnik, Galperin, Elkonin–Davydov and Teplov; and ideology's effect on the field (the 1936 decree, the 1950 "Pavlovian session", punitive psychiatry).
- **Dark psychology, taught for recognition and protection:** the Dark Triad and Tetrad and the PCL-R; gaslighting, love bombing, trauma bonding, coercive control and DARVO, with help numbers; Cialdini's principles, dark patterns, scams and cults; and "brainwashing", MKUltra and the Vicary hoax, separating myth from evidence.
- **Attention, perception and the predictive brain:** attention theories, Helmholtz to Marr, the two visual streams, blindsight, predictive coding, the free-energy principle and reward prediction error, with their criticisms.
- **Neurotransmitters:** receptors, pathways and LTP; myths such as "dopamine = pleasure", serotonin and depression (the 2022 umbrella review), "oxytocin = love hormone"; ketamine and psychedelics research.
- **Great psychologists, and persuasion as a business:** Ebbinghaus to Lewin; a table of modern giants; Scott, Bernays, Dichter, Münsterberg, the Hawthorne studies, nudge theory and Philip Kotler. The course states that Kotler is a marketing professor, not a psychologist.
- **Advanced (master's and doctoral) level:** factorial designs, mediation and moderation, longitudinal and multilevel models, SEM, power analysis and Bayesian statistics; psychometrics (classical test theory, factor analysis, item response theory, measurement invariance); and philosophy of science (Popper, Kuhn, Lakatos, Meehl), computational models (Rescorla–Wagner, reinforcement learning, drift diffusion) and how to read papers and write a thesis.
- **Checked numbers (Python):** SEM = 15·√(1−.91) = 4.5; 2PL IRT P(θ=1, a=1, b=0) = 0.731; the sample needed for 80% power at α = .05 is 26, 64 and 394 per group for d = 0.8, 0.5 and 0.2; a screening test with 1% prevalence, 90% sensitivity and 9% false positives has a positive predictive value of about 9%; Rescorla–Wagner with αβ = 0.3 gives 0.30 → 0.51 → 0.66.

## Structure
- index.html — the page
- css/app.css — styles
- js/ — the app (load order is set in index.html; acct-pre.js must stay first)
- manifest.webmanifest, sw.js, icon.svg, icon-*.png, apple-touch-icon.png — install on phones + offline use
- og.png — the picture shown when you share the link
- vercel.json — hosting settings (security headers, caching); 404.html sends lost visitors home; robots.txt
- js/mascot.js — Axi the axolotl (moods, looks, celebrations, jingles)
- js/intro.js — Axi's opening tour, daily quests, level journey
- js/graph2.js — graphing calculator with math keypad, sliders, trace, table; movable tool windows
- js/visual5.js — the newest set of visual lesson sections
- js/voice.js — Axi's voice: talking mouth, real voice / chirps / silent, read-aloud dock
- js/guide.js — Ask-Axi button, next-step coach, page tips, Simple / Everything menu
- js/axi-talk.js — connects Axi's voice to the intro, tour, celebrations, practice, Today and Settings
- js/copybook.js — the Copybook: notebook-style notes, real maths typesetting (fractions, roots, powers, coloured pens) and animated pictures
- js/cb-1.js … js/cb-5.js — 171 Copybook notes, one for every core lesson: the rule, the rule in human words, a picture, words to know, a memory trick, a warning and worked examples
- js/copybook-ui.js — puts the notes into lessons, typesets the maths inside examples, My Copybook page, formula of the day, Copybook flashcards
- js/brain-math.js — Axi's maths engine: exact fractions, equations, systems, inequalities, factoring, percents, statistics, probability, geometry, trig, unit conversions — every answer as steps
- js/brain.js — Axi's brain: understands English and Russian questions, searches all lessons/notes/formulas/glossary, quizzes, coaching, conversation memory
- js/axi-chat.js — the chat window (typing, voice input, read-aloud answers) and "Ask Axi" on selected text
- js/axi-life.js — Axi's eyes follow the pointer, idle moves, naps, and help when you're stuck
- js/lessons-plus.js — "Try it first" examples, a fresh "Your turn" question on every examples page, Ask-Axi chips on lesson pages
- js/fx.js — hover light, tilt, ripples, scroll reveal, page-change bar, smooth theme switch
- js/start.js — draws the page once all scripts have loaded (keep it last)

When you add or rename a file in js/, also add it to index.html and to FILES in sw.js,
and raise the CACHE number in sw.js so phones pick up the new version. (Current: axiom-universe-v42.)

## Publish with VS Code + GitHub + Vercel
Copy everything inside the `axiom` folder (including `vercel.json`, `404.html`, `.gitignore` and the PNG icons) into your repository folder, replacing the old files.
    git add .
    git commit -m "AXIOM update"
    git push
(First time: git init, git branch -M main, git remote add origin https://github.com/mirka9t/axiom-universe.git, git push -u origin main.)
Vercel redeploys automatically after every push. Framework Preset: "Other". Build command: none. Output directory: leave empty (the root).
Vercel installs the npm packages in `package.json` (only `api/ask.js` needs one, the Anthropic SDK); the site itself has no build step. Environment variables (all optional — without them the site runs in browser-only mode with the offline Axi): `ANTHROPIC_API_KEY` (+ `ANTHROPIC_MODEL`, `ANTHROPIC_EFFORT`, `AXI_RATE_LIMIT`) for Axi online, and the Supabase variables from SETUP-DATABASE.md for accounts, sync, payments and the admin workspace. After changing a variable, redeploy.

After the first deploy: open your site once online so the service worker saves it for offline use.
Optional — sharing previews: in index.html change `og.png` in the two `og:image` / `twitter:image` lines to the full address, e.g. `https://your-site.vercel.app/og.png` (some apps only show previews with a full URL).

## Axi's brain
**What's new in the offline brain (`js/nx-mind.js` + `js/nx-mind2.js`):**
- curated answers in EN/RU/UZ for the questions students ask most (derivative, function, circle area, slope, discriminant, Pythagoras, quadratic formula, mean/median/mode, Newton's second law, Ohm's law, atom, enzyme, natural selection, p-value, Python lists/functions/dictionaries, strong passwords, spotting fake news, IELTS band 7 and essay introductions)
- Russian and Uzbek questions about maths and science find the English lessons (e.g. «теорема Пифагора», «Pifagor teoremasi», «производная»)
- better answers: no table rows or wrong-ordinal sentences as the lead, the subject you name (“in Python”, “in maths”) steers the search, examples stay in the same subject
- `balance CH4 + O2 -> CO2 + H2O` balances chemical equations and shows the atom count
- “quiz me on <any topic>” asks real multiple-choice questions from that topic's lessons, in every subject, with feedback
- kind, practical coaching for “I failed my test”, “I'm stupid at maths”, “no motivation”
- honest about what it doesn't know: questions outside AXIOM's subjects get a clear answer instead of random lessons

Axi runs entirely in the browser — no API key, no server, nothing leaves the device. Try:
`solve 3(x − 2) = 2x + 5` · `x^2 − 5x + 6 = 0` · `2x + 3y = 12 and x − y = 1` · `what is 15% of 80` · `probability of at least one 6 in 4 rolls` ·
`explain the discriminant` · `quiz me on percents` · `how am I doing?` · `open the graphing calculator`.
A link like `https://your-site.vercel.app/?ask=explain%20slope` opens the chat with that question.

## Free and Pro — what is in each

**Free, for everyone, forever (Pro changes none of this):**
- every planet, lesson, textbook, illustration and Key-terms page in every subject
- practice, unit quizzes, boss battles, exams, the diagnostic test and the question bank
- Axilotti's AI tutor (offline brain, optional on-device AI) and the Python playground
- mastery certificates, trophies, the Hall of Mastery
- Ganymedes, streaks, the daily gift, the shop, outfits, skins and flight trails (bought with Ganymedes)
- the Copybook, flashcards, review, progress, backups and every language (EN/RU/UZ)

**Pro adds (39 000 so'm for 30 days, or 299 000 so'm for 365 days):**

| Perk | Free | Pro |
|---|---|---|
| Ganymedes for learning | ×1 | ×1.5 (×3 with a Double booster) |
| Monthly supply drop: 2 streak freezes, 2 h Double Ganymedes, 2 boss shields, 1 mystery chest | — | every month |
| Shop prices | full | −20% |
| Streak freezes you can hold | 5 | 10 |
| Daily gift | ×1 | ×2 |
| Galaxy skin and PRO badge | — | ✓ |
| Welcome gift per confirmed payment | — | +300 Ganymedes |

**Pro does not:** unlock any lesson, quiz, subject or AI answer (nothing is locked); raise your level, mastery or certificates (they come only from learning); remove ads (there are none); renew automatically (each payment adds 30 or 365 days); or ask for card details. When Pro ends you keep everything you earned and bought; only the perks pause.

**How students pay:** transfer the price to the card in `js/axiom-config.js` (currently a Visa ending 9897), upload the receipt on the checkout page, and an admin approves it in the admin workspace (`#/admin` → Payments). Pro then switches on by itself with a celebration. Promo codes: STUDENT −30%, SAMARKAND −20%, AXIOM50 −50% (change them in `js/u-pay.js` and `api/cloud.js`).

## Database, accounts, payments and admin — see SETUP-DATABASE.md
`SETUP-DATABASE.md` is a step-by-step guide (about 15 minutes) for connecting Supabase through Vercel.
- `api/cloud.js` — the only server code: accounts (scrypt password hashes, signed HttpOnly session cookies), progress sync, receipt uploads to a private bucket, and admin actions. No npm packages.
- `supabase/schema.sql` — run once in Supabase → SQL Editor. Tables are locked (RLS on, no policies); only the server function can use them.
- `js/axiom-config.js` — the card students pay to and a support contact. Public information only; never put keys here.
- `js/nx-cloud.js` — detects the server, signs in/up through it, syncs progress, moves browser accounts to the server, payment helpers, opens the admin workspace after an admin signs in.
- `js/u-pay.js` — Pro page, card-transfer checkout with receipt upload, My payments, donations, what happens on approval.
- `js/admin.js` — the admin workspace (#/admin): Payments (view receipt, approve/reject), Users (Pro, suspend, password reset, admin role), Setup checklist, Data & privacy.
- `js/nx-admin2.js` — admin v2 on top of it: the Overview dashboard, Content statistics, the local Leaderboard, sorting and CSV export for payments and users.
Without the server (or on a static host) everything keeps working in browser-only mode, exactly as before. `api/admin.js` is no longer used.

## Accounts (browser-only mode)
Sign-up and login are stored in the browser (localStorage), not in a shared database. New and changed passwords use a salted PBKDF2-SHA-256 verifier; old accounts are upgraded after a successful sign-in where secure browser crypto is available. Passwords are never stored in readable form. Each account has its own progress. To move progress to another device: Progress -> Backup file. Axi's chat history is saved per account in the browser too.

Registration requires agreement to `legal/terms.html` and acknowledgement of `legal/privacy.html`. Before public launch, add the operator's legal name and privacy contact to both notices and review them for the service's audience and deployment jurisdictions.

## Local admin workspace
On the browser where you want to manage local accounts, create or sign in to the account with username `admin_axiom`. Choose your own password (at least 8 characters); there is no administrator password in the code. The workspace opens by itself after the admin signs in. With the database connected, the admin is whoever has role = 'admin' on the server (see SETUP-DATABASE.md, step 5). After signing in, open Account -> Admin workspace (on a phone: More -> Account), or go directly to `#/admin`. If another account is signed in, switch accounts first.

The workspace can show local account and consent records, per-unit lesson and quiz progress, the opt-in Device League, suspend an account in this browser, or delete a local account and its progress. It never shows password verifiers. If browser storage is full, account creation, password changes, or admin actions now report that the change could not be saved instead of claiming it worked.

This is a browser-local utility, not a secure production admin system. `admin_axiom` is a convenience gate, not a verified administrator role; someone using the browser can create that name if available or change local storage. It cannot manage another device. AXIOM does not collect precise location, device fingerprints, IP addresses in its app data, or government identity records. A shared, remotely enforceable user service requires server-side authentication, roles, and a persistent database configured for applicable privacy and data-residency rules.
# axiom-universe
