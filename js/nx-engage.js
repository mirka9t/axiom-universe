/* =====================================================================
   AXIOM NEXUS — reasons to come back (the honest kind)
   Built on what actually helps people learn: visible progress, small
   wins, curiosity and a gentle routine — no fake leaderboards, no
   guilt, no countdown pressure.
   · Trophy Hall (#/trophies): 32 achievements across every subject,
     each with a Ganymede reward; three unlock skins that can't be bought
   · a daily gift that never punishes you for missing a day: the
     7-day calendar simply waits for you
   · a daily-minutes goal ring (set in the welcome / Settings), counted
     only while you're actually active on a lesson, quiz or boss
   · events other modules can use: NX.emit("sim"|"textbook"|"python"|
     "aiLocal"|"chat") to count toward achievements
   ===================================================================== */
if(!S.nx.ach)S.nx.ach={};if(!S.nx.cnt)S.nx.cnt={};if(!S.nx.min)S.nx.min={};if(!S.nx.gift)S.nx.gift={d:0,last:""};
var NXU2R=null;function nxRealmOfUid(uid){if(!NXU2R){NXU2R={};try{MATH_UNITS.forEach(function(u){NXU2R[u.id]="math"});for(var r in QRAW)QRAW[r].forEach(function(u){NXU2R[u.id]=r})}catch(e){}}return NXU2R[uid]||null}
function nxStats(){var L=Object.keys(S.lessons||{}),byR={},sys={};L.forEach(function(k){var r=nxRealmOfUid(k.split("/")[0]);if(!r)return;byR[r]=(byR[r]||0)+1;try{sys[uSysOf(r).id]=1}catch(e){}});
  var bosses=Object.keys(S.qboss||{}).filter(function(k){return S.qboss[k]&&S.qboss[k].win}).length,q=S.quiz||{},quizzes=Object.keys(q),acc=S.answered?S.correctN/S.answered:0,cos=Object.keys(S.own||{}).filter(function(k){var it=USHOPI[k];return it&&it.cat!=="boost"}).length;
  return {lessons:L.length,realms:Object.keys(byR).length,systems:Object.keys(sys).length,bosses:bosses,three:Object.keys(S.nx.bstars||{}).filter(function(k){return S.nx.bstars[k]>=3}).length,perfect:quizzes.filter(function(k){return q[k]>=100}).length,
    q80:quizzes.filter(function(k){return q[k]>=80}).length,streak:Math.max(S.bestStreak||0,(S.streak&&S.streak.c)||0),mastered:Object.keys(S.mastered||{}).length,answered:S.answered||0,acc:acc,lv:level(),gany:S.gany||0,cos:cos,
    reflect:Object.keys(S.reflect||{}).length,c:S.nx.cnt}}
var NXACH=[
 ["first","play","Liftoff","Первый старт","Uchish","Finish your first lesson","Пройди первый урок","Birinchi darsni tugat",20,function(s){return s.lessons>=1}],
 ["l10","bookOpen","Bookworm","Книжный червь","Kitobxon","Finish 10 lessons","Пройди 10 уроков","10 ta darsni tugat",50,function(s){return s.lessons>=10}],
 ["l50","book","Deep reader","Глубокое чтение","Chuqur oʻquvchi","Finish 50 lessons","Пройди 50 уроков","50 ta darsni tugat",150,function(s){return s.lessons>=50}],
 ["l100","library","Living library","Живая библиотека","Tirik kutubxona","Finish 100 lessons","Пройди 100 уроков","100 ta darsni tugat",300,function(s){return s.lessons>=100}],
 ["realms3","planet","Planet hopper","Путешественник по планетам","Sayyoralararo sayyoh","Learn in 3 different subjects","Учись в 3 разных предметах","3 xil fanda oʻqi",60,function(s){return s.realms>=3}],
 ["smart","galaxy","Polymath","Эрудит","Qomusiy olim","Finish a lesson in all five SMART systems","Пройди урок во всех пяти системах SMART","Beshala SMART tizimida dars tugat",200,function(s){return s.systems>=5}],
 ["boss1","sword","First victory","Первая победа","Birinchi gʻalaba","Defeat a boss","Победи босса","Bossni yeng",40,function(s){return s.bosses>=1}],
 ["boss5","swords","Boss hunter","Охотник на боссов","Boss ovchisi","Defeat 5 bosses","Победи 5 боссов","5 ta bossni yeng",100,function(s){return s.bosses>=5}],
 ["boss10","crownf","Champion","Чемпион","Chempion","Defeat 10 bosses","Победи 10 боссов","10 ta bossni yeng",250,function(s){return s.bosses>=10},"champion"],
 ["flawless","star","Flawless","Безупречно","Benuqson","Win a boss battle with 3 stars","Победи босса на 3 звезды","Boss jangida 3 yulduz bilan yut",80,function(s){return s.three>=1}],
 ["ace","target","Quiz ace","Ас тестов","Test ustasi","Score 100% on a unit quiz","Набери 100% в тесте раздела","Boʻlim testida 100% ol",60,function(s){return s.perfect>=1}],
 ["q5","award","Proven","Проверено","Isbotlangan","Score 80%+ on 5 unit quizzes","Набери 80%+ в 5 тестах разделов","5 ta boʻlim testida 80%+ ol",120,function(s){return s.q80>=5}],
 ["s3","flame","Spark","Искра","Uchqun","Reach a 3-day streak","Серия 3 дня","3 kunlik seriya",30,function(s){return s.streak>=3}],
 ["s7","flame","On fire","В ударе","Olovli","Reach a 7-day streak","Серия 7 дней","7 kunlik seriya",80,function(s){return s.streak>=7},"starlight"],
 ["s30","sun","Supernova habit","Привычка-сверхновая","Oʻta yangi odat","Reach a 30-day streak","Серия 30 дней","30 kunlik seriya",400,function(s){return s.streak>=30}],
 ["master","crownf","Master","Мастер","Usta","Master a whole subject","Освой целый предмет","Butun bir fanni oʻzlashtir",100,function(s){return s.mastered>=1},"scholar"],
 ["q100","check","Hundred answers","Сто ответов","Yuzta javob","Answer 100 practice questions","Ответь на 100 вопросов","100 ta savolga javob ber",60,function(s){return s.answered>=100}],
 ["sharp","eye","Sharp mind","Острый ум","Oʻtkir aql","Keep 80%+ accuracy over 50+ questions","Держи 80%+ точности на 50+ вопросах","50+ savolda 80%+ aniqlik",100,function(s){return s.answered>=50&&s.acc>=.8}],
 ["owl","moon","Night owl","Сова","Tungi boyqush","Finish a lesson after 10 pm","Пройди урок после 22:00","Soat 22:00 dan keyin dars tugat",25,function(s){return !!s.c.owl}],
 ["lark","sunrise","Early bird","Жаворонок","Erta qush","Finish a lesson before 7 am","Пройди урок до 7:00","Soat 7:00 dan oldin dars tugat",25,function(s){return !!s.c.lark}],
 ["reflect","pen","Explainer","Объясняющий","Tushuntiruvchi","Explain 5 lessons back in your own words","Объясни 5 уроков своими словами","5 ta darsni oʻz soʻzlaring bilan tushuntir",60,function(s){return s.reflect>=5}],
 ["curious","chat","Curious mind","Любознательный","Qiziquvchan","Ask Axilotti 10 questions","Задай Аксилотти 10 вопросов","Aksilottiga 10 ta savol ber",40,function(s){return (s.c.chat||0)>=10}],
 ["neural","cpu","Neural link","Нейросвязь","Neyron aloqa","Talk to Axilotti's on-device AI","Поговори с ИИ Аксилотти на устройстве","Aksilottining qurilmadagi SIsi bilan gaplash",50,function(s){return !!s.c.aiLocal}],
 ["lab","beaker","Lab explorer","Исследователь лабораторий","Laboratoriya kashfiyotchisi","Play with 5 simulations in lessons","Поиграй с 5 симуляциями в уроках","Darslardagi 5 ta simulyatsiya bilan oʻyna",60,function(s){return (s.c.sim||0)>=5}],
 ["coder","terminal","Hello, world","Привет, мир","Salom, dunyo","Run a Python program","Запусти программу на Python","Python dasturini ishga tushir",40,function(s){return !!s.c.python}],
 ["book","bookOpen","Textbook reader","Читатель учебника","Darslik oʻquvchisi","Open the Textbook in 3 subjects","Открой учебник в 3 предметах","3 ta fanda darslikni och",40,function(s){return Object.keys(s.c.tb||{}).length>=3}],
 ["style","shirt","Stylish","Стильно","Zamonaviy","Get your first outfit or skin","Получи первый наряд или окрас","Birinchi kiyim yoki rangni ol",30,function(s){return s.cos>=1}],
 ["closet","wardrobe","Collector","Коллекционер","Kolleksioner","Own 5 outfits or skins","Собери 5 нарядов или окрасов","5 ta kiyim yoki rangga ega boʻl",100,function(s){return s.cos>=5}],
 ["rich","gem","Star saver","Звёздная копилка","Yulduz jamgʻaruvchi","Hold 1,000 Ganymedes at once","Накопи 1000 ганимедов","Bir vaqtda 1000 ganimed jamla",50,function(s){return s.gany>=1000}],
 ["lv5","trendUp","Rising star","Восходящая звезда","Koʻtarilayotgan yulduz","Reach level 5","Достигни 5-го уровня","5-darajaga yet",50,function(s){return s.lv>=5}],
 ["lv10","rocket","Orbit","Орбита","Orbita","Reach level 10","Достигни 10-го уровня","10-darajaga yet",120,function(s){return s.lv>=10}],
 ["lv20","galaxy","Escape velocity","Вторая космическая","Ikkinchi kosmik tezlik","Reach level 20","Достигни 20-го уровня","20-darajaga yet",300,function(s){return s.lv>=20}]];
ICONS.library=ICONS.library||"M4 4h4v16H4z M10 4h4v16h-4z M16 5l4 1-3 14-4-1z";
var NXAQ=[],NXAB=0;
function nxAchCheck(quiet){var s=nxStats(),got=[];NXACH.forEach(function(a){if(S.nx.ach[a[0]])return;var ok=false;try{ok=a[9](s)}catch(e){}if(ok){S.nx.ach[a[0]]=Date.now();got.push(a)}});if(!got.length)return;
  got.forEach(function(a){try{gAdd(a[8],"ach:"+a[0])}catch(e){}if(a[10]){S.own[a[10]]=1}});saveS();
  if(quiet&&got.length>2){nxAchBanner(null,got);return}got.forEach(function(a){NXAQ.push(a)});if(!NXAB)nxAchNext()}
function nxAchNext(){var a=NXAQ.shift();if(!a){NXAB=0;return}NXAB=1;nxAchBanner(a);setTimeout(nxAchNext,3600)}
function nxAchBanner(a,many){var d=document.createElement("div");d.className="nx-ach";
  if(many){var sum=many.reduce(function(x,y){return x+y[8]},0);d.innerHTML='<span class="nxa-ic">'+ic("trophy")+'</span><div><small>'+T3("Achievements unlocked","Получены достижения","Yutuqlar ochildi")+'</small><b>'+many.length+' · '+esc(many.slice(0,3).map(function(x){return T3(x[2],x[3],x[4])}).join(", "))+(many.length>3?"…":"")+'</b></div><span class="nxa-r">'+GEM(16)+'+'+sum+'</span>'}
  else{d.innerHTML='<span class="nxa-ic">'+ic(a[1])+'</span><div><small>'+T3("Achievement unlocked","Достижение получено","Yutuq ochildi")+'</small><b>'+esc(T3(a[2],a[3],a[4]))+'</b>'+(a[10]?'<em>'+ic("sparkles")+T3("New skin: ","Новый окрас: ","Yangi rang: ")+esc(T(USHOPI[a[10]].name))+'</em>':'')+'</div><span class="nxa-r">'+GEM(16)+'+'+a[8]+'</span>'}
  d.onclick=function(){d.remove();go("/trophies")};document.body.appendChild(d);try{qsfx("chest")}catch(e){}try{if(!NX.rm())confetti(many?90:50)}catch(e){}setTimeout(function(){d.classList.add("out")},3200);setTimeout(function(){d.remove()},3700)}
/* when things happen */
(function(){var _ml=markLesson;markLesson=function(uid,lid){var was=S.lessons[uid+"/"+lid];var r=_ml.apply(this,arguments);if(!was){var h=new Date().getHours();if(h>=22||h<4)S.nx.cnt.owl=1;if(h>=4&&h<7)S.nx.cnt.lark=1;saveS();NX.emit("lesson",{uid:uid,lid:lid})}setTimeout(nxAchCheck,1200);return r}})();
["sim","python","aiLocal","chat","textbook"].forEach(function(k){NX.on(k,function(v){if(k==="textbook"){S.nx.cnt.tb=S.nx.cnt.tb||{};S.nx.cnt.tb[v||"x"]=1}else if(k==="sim"){S.nx.cnt.simIds=S.nx.cnt.simIds||{};if(v&&!S.nx.cnt.simIds[v]){S.nx.cnt.simIds[v]=1;S.nx.cnt.sim=(S.nx.cnt.sim||0)+1}}else if(k==="chat"){S.nx.cnt.chat=(S.nx.cnt.chat||0)+1}else S.nx.cnt[k]=1;saveS();clearTimeout(nxAchCheck._t);nxAchCheck._t=setTimeout(nxAchCheck,900)})});
NX.on("bossWin",function(){setTimeout(nxAchCheck,3800)});
NX.on("route",function(){clearTimeout(nxAchCheck._r);nxAchCheck._r=setTimeout(function(){nxAchCheck(!nxAchCheck._first);nxAchCheck._first=1},1600)});
(function(){var _cs=chatSend;chatSend=function(t){var inp=el("axcIn"),raw=String(t!==undefined?t:(inp?inp.value:"")).trim();if(raw&&!/^__/.test(raw))NX.emit("chat");return _cs.apply(this,arguments)}})();

/* ---------------- Trophy Hall ---------------- */
function viewTrophies(a){var s=nxStats(),n=Object.keys(S.nx.ach).length,tot=NXACH.length;
  a.innerHTML='<section class="u-page nx-tro"><div class="u-hero2 nx-hero"><div class="uh2-ic" style="--c:#ffd36b">'+ic("trophy")+'</div><div><span class="eyebrow">'+T3("Trophy Hall","Зал трофеев","Kuboklar zali")+'</span><h1>'+n+' / '+tot+' '+T3("achievements","достижений","yutuq")+'</h1><p>'+T3("Each one is a real step: lessons finished, bosses beaten, habits kept. Rewards go straight to your wallet — and three of them unlock skins you can't buy.","Каждое — настоящий шаг: пройденные уроки, побеждённые боссы, сохранённые привычки. Награды идут прямо в кошелёк, а три открывают окрасы, которые нельзя купить.","Har biri — haqiqiy qadam: tugatilgan darslar, yengilgan bosslar, saqlangan odatlar. Mukofotlar toʻgʻridan-toʻgʻri hamyoningga tushadi, uchtasi esa sotib boʻlmaydigan ranglarni ochadi.")+'</p>'+
   '<div class="nxt-bar"><i style="width:'+Math.round(100*n/tot)+'%"></i></div></div></div>'+
   '<div class="nxt-grid">'+NXACH.map(function(x){var got=S.nx.ach[x[0]],pr=nxAchProgress(x[0],s);return '<div class="nxt-c'+(got?" got":"")+'"><span class="nxt-ic">'+ic(x[1])+'</span><div class="nxt-t"><b>'+esc(T3(x[2],x[3],x[4]))+'</b><small>'+esc(T3(x[5],x[6],x[7]))+'</small>'+(x[10]?'<em>'+ic("sparkles")+T3("Unlocks: ","Открывает: ","Ochadi: ")+esc(T(USHOPI[x[10]].name))+'</em>':'')+(!got&&pr?'<span class="nxt-p"><i style="width:'+pr[0]+'%"></i></span><small class="nxt-pn">'+pr[1]+'</small>':'')+'</div><span class="nxt-r">'+(got?ic("checkCircle"):GEM(14)+'+'+x[8])+'</span></div>'}).join("")+'</div></section>'}
function nxAchProgress(id,s){var P={l10:[s.lessons,10],l50:[s.lessons,50],l100:[s.lessons,100],realms3:[s.realms,3],smart:[s.systems,5],boss5:[s.bosses,5],boss10:[s.bosses,10],q5:[s.q80,5],s3:[s.streak,3],s7:[s.streak,7],s30:[s.streak,30],q100:[s.answered,100],reflect:[s.reflect,5],curious:[s.c.chat||0,10],lab:[s.c.sim||0,5],book:[Object.keys(s.c.tb||{}).length,3],closet:[s.cos,5],rich:[s.gany,1000],lv5:[s.lv,5],lv10:[s.lv,10],lv20:[s.lv,20]}[id];if(!P)return null;var v=Math.min(P[0],P[1]);return [Math.round(100*v/P[1]),fmtN(v)+" / "+fmtN(P[1])]}
UROUTES.trophies=[viewTrophies,tri("Trophy Hall","Зал трофеев","Kuboklar zali")];QGENERIC.trophies=1;QGENERIC.gift=1;
(function(){var _ni=navInit;navInit=function(){_ni.apply(this,arguments);var g=document.querySelector('#snav .ngrp[data-g="ujour"] .ngrp-b');if(g&&!g.querySelector('[data-q="/trophies"]')){var n=Object.keys(S.nx.ach).length;var st=g.querySelector('[data-q="/streak"]');var h='<a href="#/trophies" data-q="/trophies">'+ic("trophy")+'<span>'+T3("Trophy Hall","Зал трофеев","Kuboklar zali")+'</span><em class="u-nb">'+n+'</em></a><a href="javascript:void 0" onclick="nxGiftOpen()" data-q="/gift">'+ic("gift")+'<span>'+T3("Daily gift","Подарок дня","Kunlik sovgʻa")+'</span>'+(nxGiftReady()?'<em class="u-nb nx-dot">1</em>':'')+'</a>';if(st)st.insertAdjacentHTML("afterend",h);else g.insertAdjacentHTML("afterbegin",h)}}})();

/* ---------------- the daily gift ---------------- */
var NXGIFT=[10,15,20,25,30,40,"chest"];
function nxGiftReady(){return S.nx.gift.last!==dayStr()}
function nxGiftOpen(){var G=S.nx.gift,ready=nxGiftReady(),day=G.d%7;var m=modal('<div class="nx-gift"><div class="nxg-top">'+AXI("cheer",80,"axi-bob")+'<div><span class="eyebrow">'+ic("gift")+' '+T3("Daily gift","Подарок дня","Kunlik sovgʻa")+'</span><h2>'+(ready?T3("A gift is waiting","Тебя ждёт подарок","Seni sovgʻa kutmoqda"):T3("See you tomorrow","До завтра","Ertagacha"))+'</h2><p class="muted">'+T3("Come back any day for the next gift. Missing a day never resets your calendar — it just waits for you.","Возвращайся в любой день за следующим подарком. Пропуск дня не сбрасывает календарь — он просто ждёт тебя.","Keyingi sovgʻa uchun istalgan kuni qayt. Kunni oʻtkazib yuborish kalendarni nolga tushirmaydi — u seni kutadi.")+'</p></div></div>'+
   '<div class="nxg-row">'+NXGIFT.map(function(g,i){var done=i<day,now=i===day&&ready;return '<div class="nxg-d'+(done?" done":"")+(now?" now":"")+'"><small>'+T3("Day","День","Kun")+' '+(i+1)+'</small><span>'+(g==="chest"?ic("chest"):GEM(22))+'</span><b>'+(g==="chest"?T3("Chest","Сундук","Sandiq"):"+"+(g*(uPro()?2:1)))+'</b>'+(done?'<i>'+ic("check")+'</i>':'')+'</div>'}).join("")+'</div>'+
   '<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-close>'+T3("Close","Закрыть","Yopish")+'</button>'+(ready?'<button class="btn pri" id="nxgClaim">'+ic("gift")+T3("Claim","Забрать","Olish")+'</button>':'')+'</div></div>',"nx-giftm");
  var b=el("nxgClaim");if(b)b.onclick=function(){var g=NXGIFT[day],msg;if(g==="chest"){msg=uChest()}else{g=g*(uPro()?2:1);gAdd(g,"gift");msg="+"+g+" "+gName(g)+(uPro()?" · Pro ×2":"")}G.d=(G.d+1);G.last=dayStr();saveS();try{qsfx("chest")}catch(e){}try{confetti(70)}catch(e){}m.remove();toast(T3("Daily gift: ","Подарок дня: ","Kunlik sovgʻa: ")+msg);try{navInit()}catch(e){}var t=document.querySelector(".nx-giftchip");if(t)t.remove()};trUI(m)}
/* a quiet chip on the universe, once a day — never a pop-up in your face */
NX.on("route",function(p){if(p[0]!=="world")return;setTimeout(function(){var top=document.querySelector(".uv-top");if(!top)return;var old=top.querySelector(".nx-giftchip");if(!nxGiftReady()){if(old)old.remove();return}if(old)return;var st=top.querySelector("#uStreak");var h='<button class="uv-chip nx-giftchip" onclick="nxGiftOpen()" title="'+qEsc(T3("Daily gift","Подарок дня","Kunlik sovgʻa"))+'">'+ic("gift")+'<i class="nx-dot"></i></button>';if(st)st.insertAdjacentHTML("beforebegin",h);else top.insertAdjacentHTML("beforeend",h)},120)});

/* ---------------- daily minutes ---------------- */
var NXACT={last:0};["pointerdown","keydown","scroll","pointermove"].forEach(function(t){document.addEventListener(t,function(){NXACT.last=Date.now()},{passive:true,capture:true})});
setInterval(function(){if(document.hidden)return;var p=NX.parts()[0];if(!/^(lesson|practice|quiz|boss|run|cards|srs|daily|bank|review-run|drill|think|textbook)$/.test(p||""))return;if(Date.now()-NXACT.last>60000)return;
  var k=dayStr();S.nx.min[k]=(S.nx.min[k]||0)+.25;var goal=(S.profile&&S.profile.daily)||10;if(S.nx.min[k]>=goal&&!S.nx.min[k+"!"]){S.nx.min[k+"!"]=1;saveS();nxGoalDone(goal)}else if(Math.round(S.nx.min[k]*4)%8===0)saveS();nxGoalPaint()},15000);
function nxMinToday(){return Math.floor(S.nx.min[dayStr()]||0)}
function nxGoalPaint(){var goal=(S.profile&&S.profile.daily)||10,m=nxMinToday(),p=Math.min(1,m/goal);document.querySelectorAll(".nx-goalring").forEach(function(r){r.style.setProperty("--p",p);var b=r.querySelector("b");if(b)b.textContent=m;r.classList.toggle("done",p>=1);r.title=T3(m+" of "+goal+" minutes today",m+" из "+goal+" минут сегодня","Bugun "+goal+" daqiqadan "+m+" tasi")})}
function nxGoalRingHTML(){return '<a class="uv-chip nx-goalring" href="#/streak" style="--p:0"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"/><circle class="v" cx="18" cy="18" r="15"/></svg><b>0</b><small>'+T3("min","мин","daq")+'</small></a>'}
function nxGoalDone(goal){try{qsfx("fanfare")}catch(e){}var d=document.createElement("div");d.className="nx-ach";d.innerHTML='<span class="nxa-ic">'+ic("target")+'</span><div><small>'+T3("Daily goal reached","Цель дня выполнена","Kunlik maqsad bajarildi")+'</small><b>'+T3(goal+" focused minutes — well done.",goal+" минут сосредоточенной учёбы — отлично.",goal+" daqiqa diqqat bilan oʻqish — barakalla.")+'</b></div><span class="nxa-r">'+GEM(16)+'+15</span>';try{gAdd(15,"goal")}catch(e){}document.body.appendChild(d);setTimeout(function(){d.classList.add("out")},3600);setTimeout(function(){d.remove()},4100)}
NX.on("route",function(p){setTimeout(function(){if(p[0]==="world"){var top=document.querySelector(".uv-top");if(top&&!top.querySelector(".nx-goalring")){var st=top.querySelector("#uStreak");if(st)st.insertAdjacentHTML("afterend",nxGoalRingHTML())}}
  var sf=document.querySelector(".sf-card");if(sf&&!sf.querySelector(".nx-goalring"))sf.insertAdjacentHTML("afterbegin",nxGoalRingHTML());nxGoalPaint()},140)});
