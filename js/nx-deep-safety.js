/* =====================================================================
   AXIOM NEXUS — Online safety, textbook chapters
   Passwords · 2FA, updates & backups · Phishing & scams · Privacy
   ===================================================================== */
nxDeep("sf-acct/l1",{
 sec:[["How websites store your password",[
  "A responsible website never stores your actual password. It stores a <b>hash</b>: the result of a one-way mathematical function. When you log in, the site hashes what you typed and compares the hashes. Even the website's staff can't read your password from the hash.",
  "Good systems also add a <b>salt</b> — a random value unique to each user — before hashing, so two people with the same password get different hashes, and they use deliberately <b>slow</b> hash functions (such as bcrypt or Argon2) so that attackers who steal the database can test far fewer guesses per second.",
  nxKey("When a site is breached, attackers try to crack the stolen hashes by guessing. Common and short passwords fall first — which is why length and uniqueness matter so much.")]],
 ["How attackers guess",[
  nxTab(["Attack","How it works","What defeats it"],[
   ["Brute force","Try every combination of characters","Length — each extra character multiplies the work"],
   ["Dictionary attack","Try common passwords, words and known patterns (P@ssw0rd)","Random words or random characters, not predictable patterns"],
   ["Credential stuffing","Reuse email–password pairs leaked from other sites","A unique password for every account"],
   ["Phishing","Trick you into typing your password on a fake page","2FA, passkeys, checking web addresses"]],"Attacks and defences")]],
 ["Measuring strength in bits",[
  "Security experts measure randomness in <b>bits</b>: each bit doubles the number of possibilities. For truly random choices:",
  nxTab(["Password style","Possibilities","Approx. strength"],[
   ["8 random lowercase letters","26⁸ ≈ 2 × 10¹¹","≈ 38 bits"],
   ["8 random characters from 94 keyboard symbols","94⁸ ≈ 6 × 10¹⁵","≈ 52 bits"],
   ["4 random words from a 7,776-word list","7,776⁴ ≈ 3.7 × 10¹⁵","≈ 52 bits"],
   ["6 random words from a 7,776-word list","7,776⁶ ≈ 2.2 × 10²³","≈ 78 bits"]],"Strength depends on randomness and length"),
  "Four random words are about as strong as eight completely random keyboard characters — and far easier to remember. Six words are vastly stronger. The key word is <b>random</b>: words chosen by a person (“ilovemycat”) are much weaker than words picked by dice or a password manager.",
  nxEg("Why patterns are weak","“Samarkand2024!” looks complex: capital letter, number, symbol. But attackers' tools try city names, years and a trailing “!” early on. A random passphrase such as “lamp-orbit-melon-cactus” has no pattern to exploit.")]],
 ["Passkeys: logging in without passwords",[
  "<b>Passkeys</b> (based on standards called FIDO2/WebAuthn) replace passwords with a pair of cryptographic keys. The private key stays on your device and is unlocked with your fingerprint, face or PIN; the website only stores the public key. Passkeys can't be guessed or reused, and they refuse to work on a fake website — so they defeat most phishing. Many major services now support them; turn them on where available."]],
 ["Password managers and security questions",[
  "A password manager keeps an <b>encrypted vault</b> of your passwords, unlocked by one strong master passphrase. It generates long random passwords, fills them in only on the correct website (which also helps you notice fake sites), and syncs between devices. Protect the manager itself with 2FA.",
  nxMyth("“Security questions like ‘your mother's maiden name’ are a safe backup.” The answers are often public or guessable from social media. Treat them like passwords: give a random answer and store it in your password manager.")]]],
 sum:["Websites should store salted, slow hashes, not passwords; breaches expose weak passwords first.",
  "Brute force, dictionary attacks, credential stuffing and phishing each have specific defences.",
  "Strength grows with randomness and length: 4 random words ≈ 52 bits, 6 ≈ 78 bits.",
  "Passkeys replace passwords with keys that resist guessing and phishing.",
  "Password managers generate and store unique passwords; security-question answers should be random too."],
 think:["Which of your accounts would be in danger if one website leaked your password? What will you change?","Create a six-word passphrase with dice or a generator. How would you remember it?"],
 qs:[["Why do websites add a unique salt before hashing?",["So identical passwords produce different hashes","To make passwords shorter","To show passwords to staff","To speed up logins"],0,"Salts stop attackers cracking many identical passwords at once."],
  ["Which defeats credential stuffing?",["Using a unique password for every account","Adding “!” to your password","Changing the password font","Using your birthday"],0,"Stolen pairs from one site then won't work elsewhere."],
  ["Why do passkeys resist phishing?",["They refuse to work on a website that isn't the real one","They are very long passwords","They are sent by SMS","They change every day"],0,"The key is tied to the genuine site."]]});

nxDeep("sf-acct/l2",{
 sec:[["How authenticator codes work",[
  "When you set up an authenticator app, the website shows a QR code containing a <b>shared secret</b>. Your app and the website both store it. Every 30 seconds, each side combines the secret with the current time using a standard algorithm (TOTP) to produce the same 6-digit code. Nothing is sent over the network to your phone, which is why the codes work even in airplane mode — and why an attacker who only has your password can't produce them.",
  "When you enable 2FA, most services also give you <b>recovery codes</b>. Print them or store them in your password manager: they're your way back in if you lose your phone."]],
 ["SIM swapping explained",[
  "In a <b>SIM swap</b>, a criminal persuades or bribes someone at a mobile operator to move your phone number to a SIM card they control — often using personal details gathered online. From then on, SMS codes go to the criminal. Warning signs: your phone suddenly loses service for no reason. Defences: use an authenticator app or passkey instead of SMS for important accounts, and ask your operator about extra account protection such as a PIN."]],
 ["Why updates matter: a real example",[
  "In March 2017, Microsoft released a security update fixing a serious flaw in Windows. In May 2017 the <b>WannaCry</b> ransomware spread around the world through exactly that flaw, encrypting files on hundreds of thousands of computers in about 150 countries and disrupting hospitals, companies and public services. Most victims had simply not installed the update released two months earlier.",
  nxKey("Once a fix is published, attackers study it to find unpatched systems. The window between a patch and an attack can be days. Automatic updates close it for you."),
  "A <b>zero-day</b> is a flaw that attackers use before the developer knows about it — you can't patch those in advance, but they're rare and expensive for attackers. Most real attacks use old, already-fixed flaws."]],
 ["Backups that actually work",[
  "The <b>3-2-1 rule</b>: three copies of important files, on two different types of storage, with one copy kept off-site (for example, in the cloud). Two further habits matter:",
  nxUl(["<b>Keep one backup disconnected</b> or versioned, so ransomware can't encrypt your backup too.","<b>Test a restore</b> occasionally — a backup you've never restored is only a hope."]),
  nxEg("A student backup plan","Important: school projects, photos, certificates.<br>Copy 1: the laptop itself.<br>Copy 2: an external drive, updated every Sunday and then unplugged.<br>Copy 3: a cloud folder that keeps previous versions.<br>Test: once a month, restore one file from each backup.")]],
 ["Securing the device itself",[
  nxUl(["Use a <b>screen lock</b> (PIN, fingerprint or face) and short auto-lock time.","Turn on <b>Find my device</b> so a lost phone can be located, locked or wiped.","Make sure <b>storage encryption</b> is on (most modern phones do this automatically with a screen lock).","Install apps only from official stores, and check reviews and permissions.","Avoid entering passwords on public Wi-Fi without HTTPS; a reputable VPN can add protection on untrusted networks."]),
  nxMyth("“My phone is new, so it's secure.” Every device needs updates, a screen lock and sensible app choices. Security is a set of habits, not a product feature.")]]],
 sum:["Authenticator apps generate time-based codes from a shared secret; save recovery codes.",
  "SIM swapping lets criminals receive SMS codes; prefer authenticator apps or passkeys.",
  "WannaCry (2017) exploited a flaw patched two months earlier — automatic updates matter.",
  "Backups: 3-2-1, one disconnected or versioned copy, and regular restore tests.",
  "Protect devices with screen locks, Find my device, encryption and official app stores."],
 think:["Where are your recovery codes for your most important account? If you lost your phone today, could you get back in?","Which of your files would you miss most? Are they backed up in three places?"],
 qs:[["Why do authenticator codes work without internet?",["Phone and website compute the same code from a shared secret and the current time","The code is sent by SMS","The code never changes","The website calls the phone"],0,"That's how TOTP works."],
  ["What made WannaCry spread so widely in 2017?",["Many computers hadn't installed a security update released two months earlier","Nobody used antivirus","Passwords were too long","It was a zero-day no one could fix"],0,"The patch existed; it wasn't installed."],
  ["What does the “1” in the 3-2-1 backup rule mean?",["One copy kept off-site","One password","One device only","One backup per year"],0,"An off-site copy survives fire, theft or ransomware at home."]]});

nxDeep("sf-scam/l1",{
 sec:[["The psychology of scams",[
  "Scams succeed by switching off careful thinking. They use the same influence principles you met in Psychology and Media — turned against you:",
  nxTab(["Principle","Scam version"],[["Urgency and scarcity","“Your account will be deleted in 30 minutes.” “Only 3 prizes left!”"],["Authority","Fake police, bank officers, tax inspectors or “Telegram support”"],["Fear","“Suspicious activity detected — confirm your card now.”"],["Reciprocity","“We sent you a gift — just pay delivery.”"],["Social proof","Fake reviews and screenshots of “happy winners”"],["Liking and trust","A hacked friend's account, or a friendly stranger who builds a relationship over weeks"]],"How scams exploit psychology"),
  nxKey("The emotion is the alarm bell. When a message makes you feel panicked, greedy or flattered, slow down — that feeling is the tool being used on you.")]],
 ["Anatomy of a phishing message",[
  nxQuote("From: StarBank Security &lt;support@starbank-secure-verify.com&gt; — “Dear Customer, we detected unusual activity on your card ending in 4421. To avoid permanent blocking, verify your details within 2 hours: https://starbank.uz.account-verify.top/login. StarBank Security Team.”"),
  nxEg("Spotting every sign","1. <b>Sender domain</b>: starbank-secure-verify.com — not the bank's real domain.<br>2. <b>Generic greeting</b>: “Dear Customer”.<br>3. <b>Partial real data</b>: “card ending in 4421” may come from a leaked database — it doesn't prove legitimacy.<br>4. <b>Urgency and threat</b>: “within 2 hours”, “permanent blocking”.<br>5. <b>The link</b>: read right to left — the real domain is <b>account-verify.top</b>; “starbank.uz” is just a decoration on the left.<br>Action: don't click; open the bank's official app or call the number on your card. (StarBank is a fictional bank used for practice.)")]],
 ["Scams to know by name",[
  nxTab(["Scam","How it works","Defence"],[
   ["Parcel / delivery","SMS asks for a small “delivery fee” via a link","Check tracking only on the courier's official app or site"],
   ["Investment / crypto","Promises guaranteed high returns; shows fake profits","No legitimate investment guarantees high returns; never transfer to strangers"],
   ["Romance or friendship","Builds trust for weeks, then asks for money or intimate photos","Never send money or private images to someone you haven't met; tell a trusted adult"],
   ["Fake support","“Your account will be deleted — send the code to verify”","Real support never asks for codes or passwords"],
   ["Job or task scams","Easy money for “liking videos”, then a deposit to unlock earnings","Real employers don't ask you to pay to work"],
   ["Sextortion","Threatens to share images unless you pay","Don't pay; stop contact; save evidence; tell a trusted adult and report — help is available and you are not to blame"]],"Common scams")]],
 ["If it happens to you",[
  nxOl(["<b>Stop</b> all contact; don't send more money hoping to recover the first.","<b>Secure accounts</b>: change passwords from a safe device; enable 2FA; log out of other sessions.","<b>Call your bank</b> immediately if card details or money were involved — speed can stop transfers.","<b>Save evidence</b>: screenshots, phone numbers, usernames, transaction details.","<b>Report</b> the account on the platform and to the police or the relevant authority.","<b>Warn</b> your contacts if your account was used to scam others.","<b>Talk to someone you trust.</b> Scammers are professionals; being targeted is not your fault."]),
  nxMyth("“Only naïve or elderly people get scammed.” Scams are designed by professionals and adapted to every age group; young people are frequent targets of gaming, job, investment and sextortion scams. Habits protect you better than confidence.")]]],
 sum:["Scams exploit urgency, authority, fear, reciprocity, social proof and trust — strong emotion is the warning.",
  "Phishing signs: wrong sender domain, generic greeting, partial real data, urgency, and a link whose real domain is on the right.",
  "Know common scams: delivery, investment, romance, fake support, job/task and sextortion.",
  "If scammed: stop, secure accounts, call the bank fast, save evidence, report, warn others, get support.",
  "Anyone can be targeted; habits beat confidence."],
 think:["Which scam from the table would be most convincing to people your age? Why?","Write a calm message to a friend whose account is sending scam links."],
 qs:[["In https://starbank.uz.account-verify.top/login, what is the real domain?",["account-verify.top","starbank.uz","login","https"],0,"Read right to left before the first single slash."],
  ["A message includes the last four digits of your card. Does that prove it's from your bank?",["No — the data may come from a leak","Yes, always","Only if it has a logo","Only on weekends"],0,"Partial real data is a common trick."],
  ["What is the first thing to do if you sent card details to a scammer?",["Call your bank immediately to block the card","Wait to see what happens","Send more money to recover it","Delete the message and forget it"],0,"Speed can stop fraudulent transactions."]]});

nxDeep("sf-scam/l2",{
 sec:[["Hidden data in your photos",[
  "Photos taken with phones often contain <b>metadata</b> (EXIF data): the date, time, camera model — and, if location services are on, the exact GPS coordinates where the photo was taken. Many social networks strip this data when you upload, but messaging apps sending files and some websites may not.",
  nxUl(["Turn off location tagging in your camera app unless you need it.","Check and remove location data before sending original files.","Look at the background: house numbers, school logos, car plates, reflections in windows."])]],
 ["Who collects data about you?",[
  "Apps and websites collect data to provide services, show adverts and improve products. Some companies, called <b>data brokers</b>, buy and combine data from many sources to build detailed profiles — interests, location patterns, income estimates — and sell them. You rarely see these companies, but their profiles can shape the adverts and offers you receive.",
  nxTab(["Data type","Example","Ask yourself"],[["Location","Where you go each day","Does this app need my location all the time, only while open, or never?"],["Contacts","Your friends' names and numbers","Am I sharing other people's data without asking them?"],["Microphone / camera","Access to sound and images","Does this function genuinely need it?"],["Activity","What you watch, click and search","Can I turn off personalised ads or history?"]],"Permissions worth checking")]],
 ["Doxxing and safety",[
  "<b>Doxxing</b> is collecting and publishing someone's private information — address, school, phone number, family details — usually to harass or intimidate them. Small details posted at different times can be pieced together. Protect yourself by keeping profiles private, avoiding sharing your school and daily routine publicly, and reporting doxxing to the platform and trusted adults immediately."]],
 ["Your rights over your data",[
  "Many countries now have <b>data protection laws</b>. The European Union's General Data Protection Regulation (2018) gives people rights to see the data companies hold about them, correct it and ask for deletion in many cases. In 2014 the EU's highest court established a “right to be forgotten”, allowing people to ask search engines to remove certain outdated or irrelevant results about them. Uzbekistan adopted its own Law on Personal Data in 2019. The details differ by country, but the principle is spreading: your data is not just the company's property.",
  nxLife("Most large platforms let you download a copy of everything they store about you. Try it once — many people are surprised by how much is there.")]],
 ["Supporting someone who is bullied online",[
  nxOl(["<b>Reach out privately</b>: “I saw what happened. Are you okay?”","<b>Don't spread it</b>: don't like, share or comment on the harmful content.","<b>Help save evidence</b> and report the content.","<b>Encourage telling a trusted adult</b>, or go with them.","<b>Keep including them</b> — isolation makes bullying worse."]),
  "Research on bullying consistently finds that peers who step in, even quietly, can make a real difference to the person targeted."]],
 ["Building a positive footprint",[
  nxEg("A footprint plan for university applications","Search your own name in a private browser window — what appears?<br>Clean up: make old accounts private or delete posts you wouldn't want an admissions officer to see.<br>Build: create a simple portfolio page with projects (a science fair entry, a Python program, a research poster), volunteering and achievements.<br>Maintain: post occasionally about what you're learning.<br>Result: when someone searches for you, they find evidence of who you're becoming."),
  nxMyth("“If I delete a post, it's gone.” Screenshots, archives, copies on other people's devices and backups can keep content alive. Deleting reduces visibility — it doesn't guarantee disappearance.")]]],
 sum:["Photos can carry EXIF data, including location; backgrounds reveal details too.",
  "Apps and data brokers collect and combine data; review permissions for location, contacts, microphone and activity.",
  "Doxxing pieces together scattered details; keep routines and school private.",
  "Data protection laws (GDPR, the right to be forgotten, Uzbekistan's 2019 law) give people rights over their data.",
  "Support targets of cyberbullying privately and practically; build a positive footprint deliberately."],
 think:["Search your name in a private window. Are you happy with what you find?","Open your phone's permissions settings. Which app has access it doesn't need?"],
 qs:[["What can EXIF metadata in a photo reveal?",["The time, the camera and possibly the exact GPS location","Only the photo's colours","Nothing at all","Your password"],0,"Location services can embed coordinates."],
  ["What is doxxing?",["Publishing someone's private information to harass or intimidate them","Backing up documents","Encrypting files","Sharing a public news article"],0,"It often combines small public details."],
  ["What did the EU's 2014 “right to be forgotten” ruling allow?",["Asking search engines to remove certain outdated or irrelevant results","Deleting the entire internet","Hiding crimes from police","Removing all photos of public figures"],0,"It applies to specific results under certain conditions."]]});
