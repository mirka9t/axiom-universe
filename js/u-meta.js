/* =====================================================================
   AXIOM UNIVERSE — the map of everything
   Five star systems spell S·M·A·R·T. Axilotti is the star in the middle
   of each one; every planet that circles her is a subject (a full
   course) or a lab (one of AXIOM's interactive tools).
   ===================================================================== */
Object.assign(ICONS,{
  atom:"M12 12m-1.2 0a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0 M3 12a9 3.5 0 1 0 18 0a9 3.5 0 1 0-18 0 M7.5 4.21a9 3.5 60 1 0 9 15.58a9 3.5 60 1 0-9-15.58 M16.5 4.21a9 3.5-60 1 0-9 15.58a9 3.5-60 1 0 9-15.58",
  flask:"M9 3h6 M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3 M7 15h10",
  dna:"M6 3c0 5 12 5 12 9s-12 4-12 9 M18 3c0 5-12 5-12 9s12 4 12 9 M8 6h8 M8 18h8",
  code:"M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 4l-4 16",
  robot:"M12 3v3 M6 8h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z M9 13h.01 M15 13h.01 M9 16h6 M2 12v3 M22 12v3",
  lock:"M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4 M12 15v2",
  news:"M4 5h13v14H6a2 2 0 0 1-2-2z M17 9h3v8a2 2 0 0 1-2 2 M7 9h7 M7 13h7 M7 16h4",
  mic:"M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3",
  telescope:"M3 14l12-6 2 4-12 6z M15 8l3-1.5 2 4-3 1.5 M9 17l-2 5 M11 16l2 6",
  archive:"M3 4h18v4H3z M5 8v12h14V8 M10 12h4",
  bag:"M5 8h14l-1 12H6z M9 8V6a3 3 0 0 1 6 0v2",
  gift:"M3 9h18v4H3z M5 13v8h14v-8 M12 9v12 M12 9c-2-4-6-4-6-1.5S9 9 12 9z M12 9c2-4 6-4 6-1.5S15 9 12 9z",
  stopwatch:"M12 8v5l3 2 M9 2h6 M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16z",
  puzzle:"M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4z",
  beaker:"M6 3h12 M7 3v14a4 4 0 0 0 4 4h2a4 4 0 0 0 4-4V3 M7 11h10",
  galaxy:"M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M12 4c5 0 8 3 8 6 M12 20c-5 0-8-3-8-6 M20 14c0 3-3 6-8 6 M4 10c0-3 3-6 8-6",
  card:"M3 6h18v12H3z M3 10h18 M7 15h4",
  shieldOk:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4",
  planet:"M12 12m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M3.5 15.5c-1.5 2.2 2.6 2.6 7 1.3s8.5-4.4 10-6.8c1.2-1.9-.6-2.7-3.2-2.4",
  satellite:"M13 7l3-3 4 4-3 3z M8 12l-3 3 4 4 3-3z M9.5 14.5l5-5 M15 16a3 3 0 0 0 3 3 M15 20a7 7 0 0 0 5-5",
  medal:"M8 3h8l-2 6h-4z M12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z",
  certificate:"M4 4h16v12H4z M8 8h8 M8 11h5 M15 16l-1.5 5 2.5-1.5 2.5 1.5L17 16",
  wallet:"M4 7h15a1 1 0 0 1 1 1v11H5a1 1 0 0 1-1-1z M4 7l11-3v3 M16 13h.01",
  sparkle4:"M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  ticket:"M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 0 0-4V4H3z M13 4v16"
});

/* ---------------- the Ganymede coin ---------------- */
var GANY_N=0;
function GEM(size,cls){var id="gm"+(GANY_N++);size=size||18;return '<svg class="gem '+(cls||"")+'" viewBox="0 0 32 32" width="'+size+'" height="'+size+'" aria-hidden="true"><defs><radialGradient id="'+id+'" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#e9edff"/><stop offset=".45" stop-color="#9aa8e8"/><stop offset="1" stop-color="#4a4f9a"/></radialGradient></defs><ellipse cx="16" cy="16" rx="15" ry="5.2" fill="none" stroke="#ffd36b" stroke-width="1.6" opacity=".9" transform="rotate(-22 16 16)"/><circle cx="16" cy="16" r="10.5" fill="url(#'+id+')"/><circle cx="12.5" cy="13" r="2.1" fill="#6d73b8" opacity=".55"/><circle cx="19" cy="18.5" r="2.8" fill="#6d73b8" opacity=".45"/><circle cx="17.5" cy="11.5" r="1.2" fill="#fff" opacity=".6"/><path d="M5.2 20.4 A15 5.2 -22 0 0 26.8 11.6" fill="none" stroke="#ffd36b" stroke-width="1.6" transform="rotate(0)"/></svg>'}
function gName(n){var one=n===1;return T3(one?"Ganymede":"Ganymedes",n%10===1&&n%100!==11?"ганимед":(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?"ганимеда":"ганимедов","ganimed")}

/* ---------------- new course worlds (their lessons live in u-c-*.js) ---------------- */
Object.assign(QMETA,{
  physics:{id:"physics",icon:"atom",art:"crystal",scene:"math",c1:"#6fb6ff",c2:"#ffd36b",c3:"#1b3a78",home:"/realm/physics",
    name:tri("Physics","Физика","Fizika"),place:tri("The Quantum Forge","Квантовая кузница","Kvant ustaxonasi"),
    tag:tri("Motion, forces, energy, waves and electricity — the rules the whole universe plays by.","Движение, силы, энергия, волны и электричество — правила, по которым живёт вселенная.","Harakat, kuchlar, energiya, toʻlqinlar va elektr — butun koinot amal qiladigan qoidalar."),
    say:tri("To the Quantum Forge! Here we find out why apples fall and planets don't.","В Квантовую кузницу! Узнаем, почему яблоки падают, а планеты — нет.","Kvant ustaxonasiga! Nega olma tushadi-yu, sayyoralar tushmasligini bilib olamiz."),brand:tri("Physics · how the universe moves","Физика · как движется вселенная","Fizika · koinot qanday harakatlanadi")},
  chemistry:{id:"chemistry",icon:"flask",art:"tower",scene:"english",c1:"#7cf0c2",c2:"#ff7ab6",c3:"#0f4a46",home:"/realm/chemistry",
    name:tri("Chemistry","Химия","Kimyo"),place:tri("The Alchemy Tower","Башня алхимии","Alkimyo minorasi"),
    tag:tri("Atoms, the periodic table, bonds and reactions — what everything is made of.","Атомы, таблица Менделеева, связи и реакции — из чего сделано всё вокруг.","Atomlar, davriy jadval, bogʻlar va reaksiyalar — hamma narsa nimadan yasalgan."),
    say:tri("To the Alchemy Tower! Old alchemists dreamed of gold — we'll learn what really changes in a reaction.","В Башню алхимии! Алхимики мечтали о золоте, а мы узнаем, что на самом деле меняется в реакции.","Alkimyo minorasiga! Qadimgi alkimyogarlar oltin orzu qilgan — biz reaksiyada aslida nima oʻzgarishini bilamiz."),brand:tri("Chemistry · what things are made of","Химия · из чего всё состоит","Kimyo · narsalar nimadan iborat")},
  biology:{id:"biology",icon:"dna",art:"tree",scene:"psych",c1:"#8ee07a",c2:"#ffd36b",c3:"#1d4d2a",home:"/realm/biology",
    name:tri("Biology","Биология","Biologiya"),place:tri("The Living Jungle","Живые джунгли","Jonli changalzor"),
    tag:tri("Cells, DNA, evolution and the human body — the science of life.","Клетки, ДНК, эволюция и тело человека — наука о жизни.","Hujayralar, DNK, evolyutsiya va inson tanasi — hayot haqidagi fan."),
    say:tri("To the Living Jungle! Every leaf here is a factory and every cell a tiny city.","В Живые джунгли! Каждый лист здесь — фабрика, а каждая клетка — маленький город.","Jonli changalzorga! Bu yerdagi har bir barg — zavod, har bir hujayra — kichik shahar."),brand:tri("Biology · the science of life","Биология · наука о жизни","Biologiya · hayot ilmi")},
  ielts:{id:"ielts",icon:"mic",art:"tower",scene:"english",c1:"#ff9a6b",c2:"#ffd36b",c3:"#6a2c2c",home:"/realm/ielts",
    name:tri("IELTS","IELTS","IELTS"),place:tri("The Band 9 Gate","Врата Band 9","Band 9 darvozasi"),
    tag:tri("Listening, Reading, Writing and Speaking — strategies, band descriptors and model answers.","Listening, Reading, Writing и Speaking — стратегии, критерии оценки и образцы ответов.","Listening, Reading, Writing va Speaking — strategiyalar, baholash mezonlari va namunaviy javoblar."),
    say:tri("To the Band 9 Gate! Four skills, one clear plan — let's open it together.","К Вратам Band 9! Четыре навыка, один ясный план — откроем их вместе.","Band 9 darvozasiga! Toʻrt koʻnikma, bitta aniq reja — uni birga ochamiz."),brand:tri("IELTS · four skills to Band 9","IELTS · четыре навыка до Band 9","IELTS · Band 9 sari toʻrt koʻnikma")},
  research:{id:"research",icon:"telescope",art:"temple",scene:"philo",c1:"#c58bff",c2:"#5fe0e6",c3:"#2e1a5e",home:"/realm/research",
    name:tri("Research Methods","Методы исследования","Tadqiqot usullari"),place:tri("The Observatory of Questions","Обсерватория вопросов","Savollar rasadxonasi"),
    tag:tri("From a good question to a finished paper: sources, data, citations and honest conclusions.","От хорошего вопроса до готовой работы: источники, данные, ссылки и честные выводы.","Yaxshi savoldan tayyor ishgacha: manbalar, maʼlumotlar, iqtiboslar va halol xulosalar."),
    say:tri("To the Observatory of Questions! Every discovery starts with a question nobody has answered yet.","В Обсерваторию вопросов! Любое открытие начинается с вопроса, на который ещё никто не ответил.","Savollar rasadxonasiga! Har bir kashfiyot hali hech kim javob bermagan savoldan boshlanadi."),brand:tri("Research · ask, test, explain","Исследование · спроси, проверь, объясни","Tadqiqot · soʻra, sina, tushuntir")},
  media:{id:"media",icon:"news",art:"keep",scene:"english",c1:"#ffcf5a",c2:"#ff6f91",c3:"#4a2a10",home:"/realm/media",
    name:tri("Media Literacy","Медиаграмотность","Media savodxonlik"),place:tri("The Hall of Mirrors","Зал зеркал","Koʻzgular zali"),
    tag:tri("Fake news, misleading graphs, ads and algorithms — how to check what you see online.","Фейки, обманчивые графики, реклама и алгоритмы — как проверять то, что видишь в сети.","Soxta xabarlar, aldovchi grafiklar, reklama va algoritmlar — internetda koʻrganingni qanday tekshirish kerak."),
    say:tri("To the Hall of Mirrors! Some reflections tell the truth, some don't. Let's learn to tell them apart.","В Зал зеркал! Одни отражения говорят правду, другие — нет. Научимся их различать.","Koʻzgular zaliga! Baʼzi aks rost gapiradi, baʼzisi yoʻq. Ularni farqlashni oʻrganamiz."),brand:tri("Media literacy · check before you share","Медиаграмотность · проверь, прежде чем делиться","Media savodxonlik · ulashishdan oldin tekshir")},
  python:{id:"python",icon:"code",art:"crystal",scene:"math",c1:"#5fb3ff",c2:"#ffd84d",c3:"#12305e",home:"/realm/python",
    name:tri("Python Programming","Программирование на Python","Python dasturlash"),place:tri("The Code Nebula","Кодовая туманность","Kod tumanligi"),
    tag:tri("Variables, decisions, loops, functions and lists — write real programs step by step.","Переменные, условия, циклы, функции и списки — пиши настоящие программы шаг за шагом.","Oʻzgaruvchilar, shartlar, sikllar, funksiyalar va roʻyxatlar — haqiqiy dasturlarni qadamma-qadam yoz."),
    say:tri("To the Code Nebula! Computers do exactly what you tell them — let's learn to tell them well.","В Кодовую туманность! Компьютер делает ровно то, что ему скажешь, — научимся говорить ему правильно.","Kod tumanligiga! Kompyuter aynan aytganingni qiladi — unga toʻgʻri aytishni oʻrganamiz."),brand:tri("Python · think like a programmer","Python · думай как программист","Python · dasturchidek fikrla")},
  ai:{id:"ai",icon:"robot",art:"crystal",scene:"math",c1:"#ff6fae",c2:"#7f9cff",c3:"#3a1050",home:"/realm/ai",
    name:tri("Artificial Intelligence","Искусственный интеллект","Sunʼiy intellekt"),place:tri("The Neural City","Нейрогород","Neyron shahar"),
    tag:tri("How machines learn from data, how chatbots work, and how to use AI wisely and fairly.","Как машины учатся на данных, как устроены чат-боты и как пользоваться ИИ мудро и честно.","Mashinalar maʼlumotlardan qanday oʻrganadi, chatbotlar qanday ishlaydi va SIdan qanday oqilona foydalanish kerak."),
    say:tri("To the Neural City! I'm a bit of AI myself — let me show you what happens inside.","В Нейрогород! Я и сама немного ИИ — покажу, что происходит внутри.","Neyron shaharga! Men ham biroz sunʼiy intellektman — ichkarida nima boʻlishini koʻrsataman."),brand:tri("AI · how machines learn","ИИ · как учатся машины","SI · mashinalar qanday oʻrganadi")},
  safety:{id:"safety",icon:"lock",art:"keep",scene:"english",c1:"#5fe0a0",c2:"#4fd6ff",c3:"#0c3b30",home:"/realm/safety",
    name:tri("Digital Safety","Цифровая безопасность","Raqamli xavfsizlik"),place:tri("The Firewall Citadel","Цитадель-файрвол","Himoya qalʼasi"),
    tag:tri("Passwords, phishing, privacy and a healthy digital life — protect yourself and others online.","Пароли, фишинг, приватность и здоровая цифровая жизнь — защищай себя и других в сети.","Parollar, fishing, maxfiylik va sogʻlom raqamli hayot — internetda oʻzingni va boshqalarni himoya qil."),
    say:tri("To the Firewall Citadel! Its walls are only as strong as its passwords.","В Цитадель-файрвол! Её стены крепки ровно настолько, насколько крепки пароли.","Himoya qalʼasiga! Uning devorlari parollari qanchalik kuchli boʻlsa, shunchalik mustahkam."),brand:tri("Digital safety · stay safe online","Цифровая безопасность · защищайся в сети","Raqamli xavfsizlik · internetda xavfsiz boʻl")}
});
QMETA.math.scene="math";QMETA.english.scene="english";QMETA.philo.scene="philo";QMETA.psych.scene="psych";

/* ---------------- labs: planets that open one of AXIOM's tools ---------------- */
var ULABS={
  "lab-drill":{icon:"stopwatch",c1:"#ffd36b",c2:"#ff9a4d",c3:"#6a3a10",kind:"moon",go:"/drill",realm:"math",
    name:tri("Mental Math Arena","Арена устного счёта","Ogʻzaki hisob maydoni"),tag:tri("60-second speed rounds: times tables, fractions, percents.","60-секундные раунды: таблица умножения, дроби, проценты.","60 soniyalik raundlar: karra jadvali, kasrlar, foizlar.")},
  "lab-think":{icon:"puzzle",c1:"#c58bff",c2:"#ff7ab6",c3:"#3a1a5e",kind:"station",go:"/think",realm:"math",
    name:tri("Reasoning Gym","Зал мышления","Fikrlash zali"),tag:tri("Destroy the claim, find what's wrong, build the formula — train how you think.","Опровергни утверждение, найди ошибку, собери формулу — тренируй мышление.","Daʼvoni rad et, xatoni top, formulani tuz — fikrlashni charxla.")},
  "lab-concept":{icon:"beaker",c1:"#5fe0e6",c2:"#7f9cff",c3:"#123a50",kind:"moon",go:"/lab",realm:"math",
    name:tri("Concept Lab","Лаборатория понятий","Tushunchalar laboratoriyasi"),tag:tri("Play with sliders and see why each maths rule works.","Двигай ползунки и смотри, почему работает каждое правило.","Slayderlarni sur va har bir qoida nega ishlashini koʻr.")},
  "lab-graph":{icon:"trendUp",c1:"#7cf0c2",c2:"#4fd6ff",c3:"#0f4a46",kind:"station",act:function(){try{graphOpen()}catch(e){go("/")}},realm:"math",
    name:tri("Graph Lab","Графическая лаборатория","Grafik laboratoriyasi"),tag:tri("A Desmos-style graphing calculator with sliders and tracing.","Графический калькулятор в стиле Desmos с ползунками и трассировкой.","Desmos uslubidagi grafik kalkulyator: slayderlar va kuzatuv bilan.")},
  "lab-study":{icon:"timer",c1:"#ffb36b",c2:"#ff7aa8",c3:"#5a2a2a",kind:"moon",go:"/study",realm:"english",
    name:tri("Study Room","Учебная комната","Oʻquv xonasi"),tag:tri("A calm room with a focus timer and rain sounds.","Тихая комната с таймером фокуса и шумом дождя.","Diqqat taymeri va yomgʻir ovozi bor sokin xona.")},
  "lab-archive":{icon:"archive",c1:"#9fd6ff",c2:"#c58bff",c3:"#1e2a5e",kind:"station",go:"/archive",realm:"research",
    name:tri("The Great Archive","Великий архив","Buyuk arxiv"),tag:tri("Every article, video and practice link from all planets, in one place.","Все статьи, видео и практика со всех планет в одном месте.","Barcha sayyoralardagi maqola, video va mashqlar bir joyda.")},
  "lab-ai":{icon:"sparkle4",c1:"#ff6fae",c2:"#ffd36b",c3:"#4a1040",kind:"station",act:function(){try{chatOpen()}catch(e){}},realm:"ai",
    name:tri("Axilotti AI Lab","ИИ-лаборатория Аксилотти","Aksilotti SI laboratoriyasi"),tag:tri("Ask anything, get AI-made quizzes and step-by-step explanations.","Спроси что угодно, получи ИИ-тесты и пошаговые объяснения.","Istalgan narsani soʻra, SI tuzgan testlar va qadamma-qadam tushuntirishlar ol.")}
};

/* ---------------- the five systems: S · M · A · R · T ---------------- */
var USYS=[
  {id:"S",c1:"#5fe0a0",c2:"#4fd6ff",c3:"#0b3b33",star:"#9dffcf",name:tri("Science","Наука","Fan"),full:tri("Science System","Система «Наука»","«Fan» tizimi"),
    tag:tri("How nature works — from atoms and cells to the human mind.","Как устроена природа — от атомов и клеток до человеческого разума.","Tabiat qanday ishlaydi — atom va hujayralardan inson ongigacha."),planets:["psych","physics","chemistry","biology"]},
  {id:"M",c1:"#4fd6ff",c2:"#7f9cff",c3:"#0b2a4a",star:"#a9eaff",name:tri("Math","Математика","Matematika"),full:tri("Math System","Система «Математика»","«Matematika» tizimi"),
    tag:tri("Numbers, patterns and proof — SAT Math and the labs that train your mathematical mind.","Числа, закономерности и доказательства — SAT Math и лаборатории для математического мышления.","Sonlar, qonuniyatlar va isbot — SAT Math va matematik tafakkurni charxlaydigan laboratoriyalar."),planets:["math","lab-drill","lab-think","lab-concept","lab-graph"]},
  {id:"A",c1:"#ffb36b",c2:"#ff7aa8",c3:"#4a1f1a",star:"#ffe0a8",name:tri("Academy","Академия","Akademiya"),full:tri("Academy System","Система «Академия»","«Akademiya» tizimi"),
    tag:tri("Language, ideas and exams — SAT English, IELTS and Philosophy.","Язык, идеи и экзамены — SAT English, IELTS и философия.","Til, gʻoyalar va imtihonlar — SAT English, IELTS va falsafa."),planets:["english","ielts","philo","lab-study"]},
  {id:"R",c1:"#c58bff",c2:"#5fe0e6",c3:"#24124a",star:"#e6ccff",name:tri("Research","Исследования","Tadqiqot"),full:tri("Research System","Система «Исследования»","«Tadqiqot» tizimi"),
    tag:tri("Ask great questions and check the answers — research methods and media literacy.","Задавай хорошие вопросы и проверяй ответы — методы исследования и медиаграмотность.","Yaxshi savol ber va javoblarni tekshir — tadqiqot usullari va media savodxonlik."),planets:["research","media","lab-archive"]},
  {id:"T",c1:"#ff6fae",c2:"#7f9cff",c3:"#3a0f3a",star:"#ffc2e0",name:tri("Technology","Технологии","Texnologiya"),full:tri("Technology System","Система «Технологии»","«Texnologiya» tizimi"),
    tag:tri("Build and protect the digital world — Python, artificial intelligence and online safety.","Создавай и защищай цифровой мир — Python, искусственный интеллект и безопасность в сети.","Raqamli dunyoni yarat va himoya qil — Python, sunʼiy intellekt va internet xavfsizligi."),planets:["python","ai","safety","lab-ai"]}
];
var USYSI={};USYS.forEach(function(s,i){USYSI[s.id]=i});
/* planet look: sphere style per planet */
/* answer positions: inline "Try it" questions and course quizzes get a stable shuffle,
   so the right answer isn't always in the same place */
function uShufIdx(key,n){var h=2166136261,i;key=String(key);for(i=0;i<key.length;i++){h^=key.charCodeAt(i);h=Math.imul(h,16777619)}var idx=[];for(i=0;i<n;i++)idx.push(i);for(i=n-1;i>0;i--){h=(Math.imul(h,1103515245)+12345)>>>0;var j=h%(i+1),x=idx[i];idx[i]=idx[j];idx[j]=x}return idx}
var UNOSHUF=/\b(all|none|both) of|above|below|\bA and B\b|все (из )?(перечисленн|вышеуказ)|оба |ни один из|hammasi|ikkalasi|hech biri/i;
function uShufOk(ch){return Array.isArray(ch)&&ch.length>1&&!ch.some(function(c){return UNOSHUF.test(typeof c==="string"?c:(c&&c.en)||"")})}
(function(){var _qch=QCH;QCH=function(lang,q,ch,a,s){if(!uShufOk(ch))return _qch.apply(this,arguments);var idx=uShufIdx(q,ch.length);return _qch(lang,q,idx.map(function(i){return ch[i]}),idx.indexOf(a),s)}})();
var UPLOOK={math:"ice",english:"desert",philo:"gold",psych:"ocean",physics:"gas",chemistry:"toxic",biology:"jungle",ielts:"lava",research:"nebula",media:"ringed",python:"tech",ai:"neural",safety:"forest"};
var URING={math:1,media:1,physics:1,ai:1};
function uIsCourse(p){return !!QMETA[p]&&!ULABS[p]}
function uPlanetMeta(p){if(ULABS[p])return ULABS[p];return QMETA[p]}
function uSysOf(p){for(var i=0;i<USYS.length;i++)if(USYS[i].planets.indexOf(p)>-1)return USYS[i];return USYS[1]}
/* a course planet appears only when its lessons have arrived */
function uPlanets(sys){return sys.planets.filter(function(p){return ULABS[p]||p==="math"||(QRAW[p]&&QRAW[p].length)})}
QORDER=["math"].concat(USYS.reduce(function(a,s){return a.concat(s.planets.filter(function(p){return p!=="math"&&QMETA[p]}))},[]));

/* the quest-map buildings and the world scene of each new planet */
if(typeof QART!=="undefined")Object.assign(QART,{physics:["crystal","dome","tower","crystal"],chemistry:["tower","minaret","dome","keep"],biology:["tree","tree","dome","tree"],ielts:["tower","keep","minaret","tower"],research:["temple","dome","tower","minaret"],media:["keep","tower","dome","keep"],python:["crystal","tower","crystal","keep"],ai:["crystal","dome","crystal","tower"],safety:["keep","tower","keep","minaret"]});
(function(){if(typeof QW==="undefined")return;var _set=QW.set;QW.set=function(id){var m=QMETA[id];_set(m&&m.scene?m.scene:id);var r=el("qworld");if(r)r.setAttribute("data-pal",id)}})();
