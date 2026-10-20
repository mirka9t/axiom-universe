/* =====================================================================
   AXIOM QUEST — core: the four worlds, content helpers, icons
   Content files call QUNITS(realm,[units]) and QLINKS(unit,[links]).
   A unit has exactly the same shape as a maths unit, so the existing
   lesson player, practice, quizzes and flashcards run it unchanged:
   {id,em,color,icon,title,tag,lessons:[{id,t,mins,h}],prac,quiz,cards}
   Any text can be {en,ru,uz}; it is resolved for the chosen language.
   ===================================================================== */
var QRAW={},QRES={},QBOSS={},QEXTRA={};
function QUNITS(realm,arr){(QRAW[realm]=QRAW[realm]||[]).push.apply(QRAW[realm],arr)}
function QLINKS(uid,arr){QRES[uid]=(QRES[uid]||[]).concat(arr)}
function QM(q,c,a,s){return {t:"mc",q:q,c:c,a:a,s:s}}
function QNUM(q,a,s){return {t:"num",q:q,a:a,s:s}}
function QCARD(f,b){return {f:f,b:b}}
/* tri(en,ru,uz) — a short way to write a trilingual string */
function tri(en,ru,uz){return {en:en,ru:ru||en,uz:uz||en}}
/* links: v = video, a = article, p = practice, b = book/longer read */
function QL_(k,t,src,u){return {k:k,t:t,src:src,u:u}}
function ytSearch(q){return "https://www.youtube.com/results?search_query="+encodeURIComponent(q)}

/* ---------------- the worlds ---------------- */
var QMETA={
  math:{id:"math",icon:"sigma",art:"observatory",c1:"#4fd6ff",c2:"#7f9cff",c3:"#1b6a78",home:"/",
    name:tri("Mathematics","Математика","Matematika"),place:tri("The Crystal Observatory","Хрустальная обсерватория","Billur rasadxona"),
    tag:tri("SAT Math from zero to 800 — step-by-step lessons, endless practice and a solver brain.","SAT Math с нуля до 800 — пошаговые уроки, бесконечная практика и решатель.","SAT Math noldan 800 gacha — qadam-baqadam darslar, cheksiz mashq va yechuvchi aql."),
    say:tri("To the Crystal Observatory! Ulugh Beg measured the stars here in Samarkand — let's measure some numbers.","В Хрустальную обсерваторию! Улугбек измерял звёзды здесь, в Самарканде, — а мы измерим числа.","Billur rasadxonaga! Ulugʻbek bu yerda, Samarqandda, yulduzlarni oʻlchagan — biz esa sonlarni oʻlchaymiz."),brand:tri("SAT Math · 0 → 800","SAT Math · 0 → 800","SAT Math · 0 → 800")},
  english:{id:"english",icon:"quill",art:"citadel",c1:"#ffb36b",c2:"#ff7aa8",c3:"#8a3f3a",home:"/realm/english",
    name:tri("SAT English","SAT English","SAT ingliz tili"),place:tri("The Library Citadel","Цитадель-библиотека","Kutubxona qalʼasi"),
    tag:tri("Reading & Writing: words in context, evidence, structure, grammar and punctuation.","Reading & Writing: слова в контексте, доказательства, структура, грамматика и пунктуация.","Reading & Writing: kontekstdagi soʻzlar, dalillar, tuzilma, grammatika va tinish belgilari."),
    say:tri("To the Library Citadel! Every book in there wants to be understood — let's read like detectives.","В Цитадель-библиотеку! Каждая книга там хочет быть понятой — читаем как детективы.","Kutubxona qalʼasiga! U yerdagi har bir kitob tushunilishni xohlaydi — keling, detektivlardek oʻqiymiz."),brand:tri("SAT Reading & Writing","SAT Reading & Writing","SAT Reading & Writing")},
  philo:{id:"philo",icon:"column",art:"temple",c1:"#ffd36b",c2:"#5fe0e6",c3:"#23306a",home:"/realm/philo",
    name:tri("Philosophy","Философия","Falsafa"),place:tri("The House of Wisdom","Дом мудрости","Hikmat uyi"),
    tag:tri("Big questions, clear thinking: logic, ethics, knowledge, mind — from Socrates to Ibn Sina.","Большие вопросы, ясное мышление: логика, этика, знание, разум — от Сократа до Ибн Сины.","Katta savollar, aniq fikrlash: mantiq, axloq, bilim, ong — Suqrotdan Ibn Sinogacha."),
    say:tri("To the House of Wisdom! Al-Khwarizmi worked in a place like this. Bring your questions — the bigger, the better.","В Дом мудрости! В таком месте работал аль-Хорезми. Бери с собой вопросы — чем больше, тем лучше.","Hikmat uyiga! Al-Xorazmiy shunday joyda ishlagan. Savollaringni olib kel — qancha katta boʻlsa, shuncha yaxshi."),brand:tri("Philosophy · think clearly","Философия · ясное мышление","Falsafa · aniq fikrlash")},
  psych:{id:"psych",icon:"lotus",art:"garden",c1:"#7cf0c2",c2:"#c58bff",c3:"#12434a",home:"/realm/psych",
    name:tri("Psychology","Психология","Psixologiya"),place:tri("The Dream Gardens","Сады снов","Orzular bogʻi"),
    tag:tri("How your mind learns, remembers, feels and decides — and how to study smarter.","Как твой разум учится, запоминает, чувствует и решает — и как учиться умнее.","Ongimiz qanday oʻrganadi, eslab qoladi, his qiladi va qaror qiladi — va qanday aqlliroq oʻqish mumkin."),
    say:tri("To the Dream Gardens! Here we learn how your own brain works — the best study tool you'll ever own.","В Сады снов! Здесь мы узнаем, как работает твой мозг — лучший инструмент для учёбы.","Orzular bogʻiga! Bu yerda oʻz miyang qanday ishlashini bilib olamiz — bu eng zoʻr oʻquv quroli."),brand:tri("Psychology · mind & learning","Психология · разум и учёба","Psixologiya · ong va oʻrganish")}
};
var QORDER=["math","english","philo","psych"];

/* ---------------- icons used by the quest ---------------- */
Object.assign(ICONS,{
  quill:"M20 3c-6 1-11 6-13 13l-1 5 5-1c7-2 12-7 13-13 M7 16l5-5 M14 4l6 6",
  column:"M4 21h16 M5 18h14 M6 8h12 M4 8l8-5 8 5 M7 8v10 M10 8v10 M14 8v10 M17 8v10",
  lotus:"M12 20c-4 0-8-2-9-6 3 0 6 1 9 4 3-3 6-4 9-4-1 4-5 6-9 6z M12 18c-2-3-3-6-2-10 1 1 2 3 2 5 0-2 1-4 2-5 1 4 0 7-2 10z",
  portal:"M12 2a7 10 0 1 0 0 20 7 10 0 1 0 0-20z M12 6a3.5 6 0 1 0 0 12 3.5 6 0 1 0 0-12z",
  globeQ:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  sword:"M14 4h6v6L9 21l-3-3z M5 14l5 5 M3 21l3-3",
  shield:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  heartf:"M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z",
  video:"M3 6h12v12H3z M15 10l6-3v10l-6-3z",
  article:"M5 3h10l4 4v14H5z M15 3v4h4 M8 11h8 M8 15h8 M8 7h4",
  extq:"M14 4h6v6 M20 4l-9 9 M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  mapq:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15",
  owl:"M5 5l3 3h8l3-3v9a7 7 0 0 1-14 0z M9 12a1.5 1.5 0 1 0 0 .1 M15 12a1.5 1.5 0 1 0 0 .1 M11 15h2",
  scroll:"M6 4h11a2 2 0 0 1 0 4H8 M6 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h11V8 M9 12h5 M9 16h5",
  castle:"M4 21V9h3V6h3v3h4V6h3v3h3v12z M10 21v-5h4v5 M4 9V5 M20 9V5",
  breath:"M3 12h4l2-5 3 10 3-8 2 3h4",
  dragon:"M3 17c3-1 5-4 6-8 2 3 5 4 9 3-1 3-4 5-8 5l-2 3-1-3H3z M15 6l2-3 1 4",
  key:"M8 14a4 4 0 1 1 3-6.7L21 7v4h-3v3h-3v-2.6A4 4 0 0 1 8 14z",
  brainq:"M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0V4z M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z",
  feather:"M20 4C12 4 6 10 6 18l-2 2 M6 18c6 0 12-4 14-14 M10 14h6",
  eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  moon:"M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z",
  users:"M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-1a6 6 0 0 1 12 0v1 M16 3.1a4 4 0 0 1 0 7.8 M22 21v-1a6 6 0 0 0-4-5.6",
  heartbeat:"M3 12h4l2-5 3 10 3-8 2 3h4",
  hourglass:"M6 3h12 M6 21h12 M7 3c0 6 10 6 10 9s-10 3-10 9 M17 3c0 6-10 6-10 9s10 3 10 9"
});

/* an inline "Try it" with answer buttons (its own "Your turn" page in the lesson player) */
function QCH(lang,q,choices,a,s){var lab={en:"Try it",ru:"Попробуй",uz:"Sinab koʻr"}[lang]||"Try it";
  return '<div class="qc qch" data-a="'+a+'"><div class="qc-q"><span class="qc-lab">✍️ '+lab+'</span> '+q+'</div><div class="qch-opts">'+choices.map(function(c,i){return '<button onclick="qchPick(this,'+i+')">'+"ABCD"[i]+') '+c+'</button>'}).join("")+'</div><div class="qch-out" data-s="'+String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")+'"></div></div>'}
function qchPick(b,i){var box=b.closest(".qch"),a=+box.getAttribute("data-a"),ok=i===a;box.querySelectorAll(".qch-opts button").forEach(function(x,k){x.disabled=true;if(k===a)x.classList.add("ok");else if(k===i)x.classList.add("bad")});
  var out=box.querySelector(".qch-out"),d=document.createElement("div");d.textContent=out.getAttribute("data-s");out.innerHTML='<div class="explain rise '+(ok?"good":"bad")+'"><div class="v">'+(ok?T3("Correct!","Верно!","Toʻgʻri!"):T3("Not quite — the answer is ","Не совсем — ответ ","Unchalik emas — javob ")+"ABCD"[a]+".")+'</div>'+esc(d.textContent)+'</div>';try{qsfx(ok?"select":"hurt")}catch(e){}if(ok&&!box._xp){box._xp=1;addXp(1)}}

/* shared gradients: Chrome won't paint a gradient whose <defs> live inside a hidden element,
   so the ones every Axi / logo uses are defined once, first in the page, always rendered */
(function(){var d=document.createElement("div");d.id="qDefs";d.setAttribute("aria-hidden","true");d.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
  d.innerHTML='<svg width="0" height="0"><defs><linearGradient id="axg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7ab6"/><stop offset="1" stop-color="#a87bff"/></linearGradient><linearGradient id="axg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--blue)"/><stop offset="1" stop-color="var(--violet)"/></linearGradient><linearGradient id="qwDomeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fe0e6"/><stop offset=".55" stop-color="#1f9fb0"/><stop offset="1" stop-color="#0f5f73"/></linearGradient><linearGradient id="qaWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset="1" stop-color="#9fd6ff" stop-opacity=".55"/></linearGradient></defs></svg>';
  document.body.insertBefore(d,document.body.firstChild)})();
