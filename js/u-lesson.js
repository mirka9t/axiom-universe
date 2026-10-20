/* =====================================================================
   AXIOM UNIVERSE — bigger, richer lessons
   · the reader is wider with larger type, and fits more on each page
   · every lesson (all planets, maths included) gains two pages before
     the recap:
       Quick check — 3 questions picked from the unit for this lesson
       Go deeper — explain it back, AI help, videos and articles
   · the cover shows what you'll earn and how far the unit has come
   ===================================================================== */
function uLessonQs(u,l,n){var pool=[].concat(u.prac||[],u.quiz||[]).filter(function(q){return q&&(q.t==="mc"&&q.c&&q.c.length>1||q.t==="num")&&typeof q.q==="string"});if(!pool.length)return [];
  var words={};uaiPlain(l.h+" "+l.t).toLowerCase().split(/[^a-zа-яёʻ0-9]+/i).forEach(function(w){if(w.length>4)words[w]=1});
  var sc=pool.map(function(q){var s=0,seen={};uaiPlain(q.q+" "+(q.s||"")).toLowerCase().split(/[^a-zа-яёʻ0-9]+/i).forEach(function(w){if(w.length>4&&words[w]&&!seen[w]){seen[w]=1;s++}});return [s+Math.random()*1.5,q]});
  sc.sort(function(a,b){return b[0]-a[0]});var out=[],sig={};sc.forEach(function(x){var k=String(x[1].q).slice(0,60);if(out.length<n&&!sig[k]){sig[k]=1;out.push(x[1])}});return out}
function uQNum(q,i){var id="uqn"+i+"_"+Math.floor(Math.random()*1e6);return '<div class="qc qch uqn" id="'+id+'" data-ans="'+qEsc(JSON.stringify(q.a))+'" data-s="'+qEsc(uaiPlain(q.s||""))+'"><div class="qc-q"><span class="qc-lab">✍️ '+T3("Try it","Попробуй","Sinab koʻr")+'</span> '+q.q+'</div><div class="qbb-num"><input class="search" placeholder="'+qEsc(T3("your answer","твой ответ","javobing"))+'" onkeydown="if(event.key===\'Enter\')uQNumCheck(\''+id+'\')"><button class="btn pri" onclick="uQNumCheck(\''+id+'\')">'+T3("Check","Проверить","Tekshirish")+'</button></div><div class="qch-out"></div></div>'}
function uQNumCheck(id){var b=el(id);if(!b||b._done)return;var inp=b.querySelector("input"),v=(inp.value||"").trim();if(!v)return;var a=JSON.parse(b.getAttribute("data-ans")),ok=false;try{ok=checkNum(a,v)}catch(e){ok=String(a)===v}
  b._done=1;inp.disabled=true;b.querySelector(".qch-out").innerHTML='<div class="explain rise '+(ok?"good":"bad")+'"><div class="v">'+(ok?T3("Correct!","Верно!","Toʻgʻri!"):T3("Not quite — the answer is ","Не совсем — ответ: ","Unchalik emas — javob: ")+esc(Array.isArray(a)?a[0]:a))+'</div>'+esc(b.getAttribute("data-s"))+'</div>';qsfx(ok?"select":"hurt");if(ok)addXp(1)}
function uCheckPage(u,l){var qs=uLessonQs(u,l,3);if(!qs.length)return null;var lang=LANG();
  return '<p class="muted">'+T3("Three questions from this unit, chosen for this lesson. Answer before you look back — remembering is what makes it stick.","Три вопроса из этого раздела, подобранные к уроку. Отвечай, не подглядывая — именно вспоминание закрепляет знания.","Bu boʻlimdan shu darsga mos uchta savol. Orqaga qaramay javob ber — eslash bilimni mustahkamlaydi.")+'</p>'+
    qs.map(function(q,i){return q.t==="mc"?QCH(lang,(i+1)+". "+q.q,q.c,q.a,uaiPlain(q.s||"")):uQNum(q,i)}).join("")}
function uDeepPage(u,l,key){var L=qResFor(u.id).slice(0,4),ai=uaiOn(),prev=(S.reflect&&S.reflect[key])||"";
  return '<div class="ud-ex"><b>'+ic("pen")+' '+T3("Explain it back","Объясни своими словами","Oʻz soʻzlaring bilan tushuntir")+'</b><p class="muted">'+T3("In one or two sentences: what is the big idea of this lesson? Explaining it is the fastest way to own it.","Одним-двумя предложениями: в чём главная мысль урока? Объяснить — самый быстрый способ усвоить.","Bir-ikki gapda: bu darsning asosiy gʻoyasi nima? Tushuntirish — oʻzlashtirishning eng tez yoʻli.")+'</p><textarea id="uReflect" rows="3" placeholder="'+qEsc(T3("The main idea is…","Главная мысль в том, что…","Asosiy gʻoya shundaki…"))+'">'+esc(prev)+'</textarea><button class="btn '+(ai?"pri":"")+'" onclick="uaiCheckSummary()">'+(ai?"✨ "+T3("Check my summary with Axilotti AI","Проверить с ИИ Аксилотти","Aksilotti SI bilan tekshirish"):ic("save")+T3("Save to my notes","Сохранить в заметки","Eslatmaga saqlash"))+'</button></div>'+
   '<div class="ud-ai"><b>'+(ai?"✨ "+T3("Ask Axilotti AI","Спроси ИИ Аксилотти","Aksilotti SIdan soʻra"):ic("chat")+" "+T3("Ask Axilotti","Спроси Аксилотти","Aksilottidan soʻra"))+'</b><div class="ud-ab">'+
    [["simple","bulb",T3("Explain it more simply","Объясни проще","Oddiyroq tushuntir")],["example","pen",T3("Give me a new example","Новый пример","Yangi misol")],["quiz","target",ai?T3("Write me a 5-question quiz","Составь тест из 5 вопросов","5 savollik test tuz"):T3("Quiz me on this","Проверь меня","Meni sina")],["life","globe",T3("Where is this used in real life?","Где это в жизни?","Bu hayotda qayerda?")]].map(function(x){return '<button class="btn" onclick="uaiLesson(\''+x[0]+'\')">'+ic(x[1])+x[2]+'</button>'}).join("")+'</div>'+(ai?'':'<small class="muted">'+T3("In the Claude app, Axilotti answers with Claude AI.","В приложении Claude Аксилотти отвечает с помощью ИИ Claude.","Claude ilovasida Aksilotti Claude SI yordamida javob beradi.")+'</small>')+'</div>'+
   (L.length?'<div class="ud-lib"><b>'+ic("video")+' '+T3("Watch and read more","Смотри и читай ещё","Yana koʻr va oʻqi")+'</b><div class="q-resgrid">'+L.map(function(x){return qResCard(x,u.id)}).join("")+'</div></div>':'')}
(function(){var _vlU=viewLesson;viewLesson=function(a,uid,lid){_vlU(a,uid,lid);if(!LP||!LP.seq||LP._u)return;LP._u=1;var u=LP.u,l=LP.l,ri=LP.seq.length-1;
  var ck=uCheckPage(u,l),pages=[];if(ck)pages.push({kind:"read",cont:true,t:T3("Quick check","Быстрая проверка","Tezkor tekshiruv"),html:[ck],u:"check"});
  pages.push({kind:"read",cont:true,t:T3("Go deeper","Глубже","Chuqurroq"),html:[uDeepPage(u,l,LP.key)],u:"deep"});
  LP.seq.splice.apply(LP.seq,[ri,0].concat(pages));var seg=el("plSeg");if(seg)seg.innerHTML=LP.seq.map(function(){return "<i></i>"}).join("");if(LP.i>=ri)LP.i=Math.min(LP.i,LP.seq.length-1);lpShow(0)}})();
/* the cover: what you'll earn and how far the unit has come */
(function(){var _lsU=lpShow;lpShow=function(dir){_lsU.apply(this,arguments);var P=LP;if(!P)return;var pg=P.seq[P.i],st=el("plStage");if(!st)return;
  if(pg&&pg.kind==="cover"){var cv=st.querySelector(".cv-meta");if(cv&&!cv.querySelector(".u-earn")){var us=unitStats(P.u);cv.insertAdjacentHTML("beforeend",'<span class="u-earn">'+GEM(15)+'+'+Math.round(10*gMult())+'</span><span>'+ic("trendUp")+T3("Unit ","Раздел ","Boʻlim ")+us.pct+'%</span>')}}
  if(pg&&pg.u==="deep"&&S.uiLang!=="en")trUI(st);uXP(st)}})();
/* worked-example stepper: keep it for maths & physics; prose subjects keep their examples whole
   (chemical arrows, code lines and quotes shouldn't be split into "steps") */
(function(){if(typeof egSteps!=="function")return;var _eg=egSteps,NOST={chemistry:1,biology:1,ielts:1,research:1,media:1,python:1,ai:1,safety:1};
  egSteps=function(eg){try{var r=(typeof LP!=="undefined"&&LP&&LP.u&&LP.u.realm)||QCUR;if(NOST[r]){eg.setAttribute("data-st","1");return}}catch(e){}return _eg.apply(this,arguments)}})();
