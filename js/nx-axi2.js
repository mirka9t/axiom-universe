/* =====================================================================
   AXI · smarter coaching and clearer limits (loaded just before
   nx-lang.js, so every answer here follows the question's language)
   · "How am I doing?" / "What should I study next?" now cover every
     subject, not only SAT Maths, in English, Russian and Uzbek. The
     SAT score report is kept for students who study SAT Maths.
   · Everyday questions outside AXIOM's subjects (recipes, sport
     results, films, prices…) get an honest "not my subject" answer
     instead of a random sentence from a lesson that happens to share
     a word.
   ===================================================================== */
(function(){if(typeof BRAIN==="undefined"||typeof BRAIN.respond!=="function")return;
var X=function(en,ru,uz){return T3(en,ru,uz)};
function b(label,act,icn,pri){return '<button class="ax-btn'+(pri?" pri":"")+'" data-act="'+esc(act)+'">'+(icn?ic(icn):"")+'<span>'+esc(label)+'</span></button>'}
function ch(t,q){return {t:t,q:q}}
function realms(){return (typeof QORDER!=="undefined"?QORDER:[]).filter(function(r){return QMETA[r]})}
/* subjects visited recently, newest first */
function recent(){var out=[],days=Object.keys(S.qday||{}).sort().reverse();days.forEach(function(d){Object.keys((S.qday[d]||{}).w||{}).forEach(function(r){if(QMETA[r]&&out.indexOf(r)<0)out.push(r)})});return out}
function rows(){return realms().map(function(r){var st=qStats(r),n=qNext(r);return {r:r,st:st,n:n,name:T(QMETA[r].name)}})}

var _coach=typeof coach==="function"?coach:null;
function coachAll(focusNext){var all=rows(),started=all.filter(function(x){return x.st.ld>0}),rec=recent(),cur=(typeof QCUR!=="undefined"&&QCUR)||null,nm=(S.profile&&S.profile.name)||"";
  started.sort(function(a,c){var ia=rec.indexOf(a.r),ic2=rec.indexOf(c.r);return (ia<0?99:ia)-(ic2<0?99:ic2)||c.st.ld-a.st.ld});
  var done=all.reduce(function(s,x){return s+x.st.ld},0),total=all.reduce(function(s,x){return s+x.st.lt},0);
  /* the single best next step */
  var pickR=(cur&&cur!=="math"&&qNext(cur))?cur:(started[0]&&started[0].n?started[0].r:(cur||"math")),nx=qNext(pickR),pm=QMETA[pickR];
  var h='<div class="ax-coach">';
  if(nx)h+='<div class="ax-k">'+ic("play")+X("Your next step","Твой следующий шаг","Keyingi qadaming")+'</div><p class="ax-p"><b>'+esc(T(pm.name))+'</b> · '+esc(T(nx.l.t||nx.l.title||""))+'</p><div class="ax-acts">'+b(X("Start this lesson","Начать этот урок","Shu darsni boshlash"),"go('/lesson/"+nx.u.id+"/"+nx.l.id+"')","play",1)+b(X("Open the subject","Открыть предмет","Fanni ochish"),"go('"+(pickR==="math"?"/":"/realm/"+pickR)+"')","orbit")+'</div>';
  h+='<div class="ax-k">'+ic("target")+X("Your study report","Твой отчёт об учёбе","Oʻqish hisoboting")+'</div><div class="ax-stats">'+
     '<div><b>'+done+'</b><small>'+X("lessons done","уроков пройдено","dars oʻtildi")+'</small></div>'+
     '<div><b>'+started.length+'</b><small>'+X("subjects started","предметов начато","fan boshlangan")+'</small></div>'+
     '<div><b>'+((S.streak&&S.streak.c)||0)+'</b><small>'+X("day streak","дней подряд","kun ketma-ket")+'</small></div>'+
     '<div><b>'+(typeof level==="function"?level():1)+'</b><small>'+X("level","уровень","daraja")+'</small></div></div>';
  if(started.length){h+='<ul class="ax-subj">'+started.slice(0,6).map(function(x){var pct=x.st.lt?Math.round(100*x.st.ld/x.st.lt):0;return '<li><span class="ax-subj-n">'+ic(QMETA[x.r].icon||"book")+'<b>'+esc(x.name)+'</b></span><span class="ax-subj-bar"><i style="width:'+pct+'%"></i></span><small>'+x.st.ld+'/'+x.st.lt+'</small></li>'}).join("")+'</ul>'}
  else h+='<p class="ax-p">'+X("You haven't finished a lesson yet. Pick any subject below — each one starts from zero.","Ты ещё не прошёл ни одного урока. Выбери любой предмет ниже — каждый начинается с нуля.","Hali birorta dars oʻtmading. Quyidagi istalgan fanni tanla — har biri noldan boshlanadi.")+'</p><div class="ax-acts">'+["math","biology","english","python"].filter(function(r){return QMETA[r]}).map(function(r){return b(T(QMETA[r].name),"go('"+(r==="math"?"/":"/realm/"+r)+"')",QMETA[r].icon||"book")}).join("")+'</div>';
  var due=typeof dueCards==="function"?dueCards():0,mis=(S.mistakes||[]).length;
  if(due||mis)h+='<div class="ax-acts">'+(due?b(X("Review "+due+" flashcards","Повторить карточки: "+due,"Kartochkalarni takrorlash: "+due),"go('/revise')","repeat"):"")+(mis?b(X("Fix "+mis+" mistakes","Разобрать ошибки: "+mis,"Xatolarni tuzatish: "+mis),"go('/review')","refresh"):"")+'</div>';
  h+='</div>';
  /* students of SAT Maths still get the detailed score report */
  var mathRow=all.filter(function(x){return x.r==="math"})[0],extra=null;
  if(_coach&&(cur==="math"||(mathRow&&mathRow.st.ld>0))&&!focusNext){try{extra=_coach()}catch(e){extra=null}}
  if(extra&&extra.html)h+='<details class="ax-more"><summary>'+X("SAT Maths details","Подробно: SAT по математике","SAT matematika tafsilotlari")+'</summary>'+extra.html+'</details>';
  var say=(nm?nm+", ":"")+(done?X("you've finished "+done+" lessons in "+started.length+" subjects. ","пройдено "+done+" уроков по "+started.length+" предметам. ",started.length+" ta fan boʻyicha "+done+" ta dars oʻtding. "):"")+(nx?X("Next: "+T(nx.l.t||"")+".","Дальше: "+T(nx.l.t||"")+".","Keyingisi: "+T(nx.l.t||"")+"."):"");
  return {html:h,say:say,mood:"happy",chips:[ch(X("Make me a study plan","Составь план учёбы","Oʻquv reja tuz"),"make me a study plan"),ch(X("Quiz me","Проверь меня","Meni sina"),"quiz me")]}}
window.coach=function(){return coachAll(false)};

/* questions about progress, in all three languages */
var PROG=/\b(how am i doing|my progress|my stats|what should i (do|study|learn|practi[cs]e)( next| now| today)?|what next|what'?s next|where should i start)\b|как (у меня )?(дела|успехи)|мой прогресс|мои успехи|что (мне )?(учить|изучать|делать|повторить) (дальше|сейчас|сегодня)|с чего начать|natijalarim|qanday ketyapman|holatim qanday|keyin nima (oʻqiy|o'qiy|qil)|nimadan boshlay|nimani oʻqishim kerak/i;
var NEXTQ=/next|дальше|сейчас|сегодня|начать|keyin|boshlay|oʻqishim/i;
/* everyday topics AXIOM does not teach */
var OFF=/\b(cook|cooking|recipe|recipes|bake|baking|plov|pilaf|lagman|samsa|weather forecast|horoscope|zodiac|world cup|premier league|champions league|football score|match result|movie|movies|film recommendation|tv series|netflix|song lyrics|lyrics|celebrity|girlfriend|boyfriend|bitcoin price|stock price|exchange rate|lottery|restaurant|hotel|flight ticket|cheap flights)\b|рецепт|приготовить|сварить плов|плов|погода на|гороскоп|чемпионат мира|фильм посоветуй|сериал|текст песни|курс доллара|ресторан|авиабилет|retsept|pishir|osh qanday|palov|ob-havo|munajjim|jahon chempionati|kim yutdi|serial|qoʻshiq matni|dollar kursi|restoran|aviachipta/i;
var ACAD=/\b(protein|enzyme|chemistry|chemical|physics|reaction|heat|temperature|energy|molecule|bacteria|denatur|maillard|ielts|essay|grammar|vocabulary|word|translate|python|code|math|percent|statistics|probability|graph|psychology|bias|ethic|philosoph|media|source|misinformation|ai\b|model)|белок|фермент|химия|физика|реакци|энерги|бактери|эссе|граммат|слово|перевод|оқсил|oqsil|ferment|kimyo|fizika|energiya|bakteriya|insho|grammatika|soʻz|tarjima/i;
function offTopic(){return {html:'<p>'+X("That's outside the subjects AXIOM teaches, so I won't guess — a confident wrong answer is worse than none.","Это вне предметов AXIOM, поэтому гадать не буду — уверенный неверный ответ хуже, чем никакой.","Bu AXIOM oʻrgatadigan fanlardan tashqarida, shuning uchun taxmin qilmayman — ishonch bilan aytilgan notoʻgʻri javob javobsizlikdan yomonroq.")+'</p><p class="ax-p">'+X("I can help with maths, the sciences, biochemistry, psychology, philosophy, SAT English and IELTS, research and media literacy, Python, AI and digital safety. For example: “explain osmosis”, “solve 2x + 5 = 17” or “quiz me on photosynthesis”.","Я помогаю с математикой, естественными науками, биохимией, психологией, философией, английским для SAT и IELTS, исследованиями и медиаграмотностью, Python, ИИ и цифровой безопасностью. Например: «объясни осмос», «реши 2x + 5 = 17» или «проверь меня по фотосинтезу».","Men matematika, tabiiy fanlar, bioximiya, psixologiya, falsafa, SAT ingliz tili va IELTS, tadqiqot va media savodxonligi, Python, SI va raqamli xavfsizlik boʻyicha yordam beraman. Masalan: «osmosni tushuntir», «2x + 5 = 17 ni yech» yoki «fotosintez boʻyicha meni sina».")+'</p>',
  say:X("That's outside the subjects AXIOM teaches, so I won't guess.","Это вне предметов AXIOM, поэтому гадать не буду.","Bu AXIOM fanlaridan tashqarida, taxmin qilmayman."),mood:"think",
  chips:[ch(X("What can you do?","Что ты умеешь?","Nimalar qila olasan?"),"what can you do?"),ch(X("What should I study next?","Что учить дальше?","Keyin nima oʻqiy?"),"what should I study next")]}}

var _r=BRAIN.respond;
BRAIN.respond=function(raw){var q=String(raw||"").trim();
  if(q&&q.length<160){
    if(PROG.test(q))return coachAll(NEXTQ.test(q));
    if(OFF.test(q)&&!ACAD.test(q))return offTopic()}
  return _r.apply(this,arguments)};
})();
