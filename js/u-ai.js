/* =====================================================================
   AXIOM UNIVERSE — Axilotti's AI brain
   Three layers, best first:
   1. Claude, when AXIOM runs inside a Claude artifact (claude.use("sample"))
   2. Claude through your own Vercel function /api/ask (set ANTHROPIC_API_KEY)
   3. the offline brain (instant, always there)
   Commands — open a planet, quiz me, my progress, the shop, stress help,
   solving an equation — stay instant and offline. Explanations, follow-up
   questions, essays and "why" questions go to Claude with the lesson you
   are on, your language and your progress as context. Claude can also
   write a fresh 5-question quiz for any lesson.
   ===================================================================== */
var UAI={mode:null,sample:null,ready:false,ctl:null,turns:[]};
(function(){
  function done(){UAI.ready=true;uaiBadge()}
  if(window.claude&&typeof claude.use==="function"){claude.use("sample").then(function(s){if(s){UAI.sample=s;UAI.mode="claude"}else uaiProbe(done);done()}).catch(function(){uaiProbe(done)})}else uaiProbe(done);
  function uaiProbe(cb){if(!/^https?:/.test(location.protocol)||/claudeusercontent|claude\.ai/.test(location.host)||(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&!window.AXIOM_API)){cb();return}fetch("api/ask",{method:"GET",cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.ok)UAI.mode="api";cb()}).catch(function(){cb()})}
})();
function uaiOn(){return UAI.mode==="claude"||UAI.mode==="api"}
function uaiBadge(){var w=document.querySelector("#axiChat .axc-who small");if(w)w.innerHTML='<i class="axc-dot'+(uaiOn()?" ai":"")+'"></i>'+(uaiOn()?T3("Claude-powered · knows every lesson","На базе Claude · знает все уроки","Claude asosida · har bir darsni biladi"):T3("Offline brain · knows every lesson","Офлайн-мозг · знает все уроки","Oflayn aql · har bir darsni biladi"));var b=document.querySelector("#axiChat .axc-who b");if(b)b.textContent="Axilotti"}
(function(){var _coA=chatOpen;chatOpen=function(){var r=_coA.apply(this,arguments);uaiBadge();return r}})();

/* ---------------- tiny markdown → safe HTML ---------------- */
function uaiMd(t){var s=esc(String(t||"")),out=[],list=null,code=false,buf=[];
  s.split(/\n/).forEach(function(line){if(/^```/.test(line)){if(code){out.push('<pre class="ax-code"><code>'+buf.join("\n")+'</code></pre>');buf=[];code=false}else{if(list){out.push(list.t==="ol"?"<ol>"+list.i.join("")+"</ol>":"<ul>"+list.i.join("")+"</ul>");list=null}code=true}return}
    if(code){buf.push(line);return}var m;
    if((m=/^\s*[-*•]\s+(.*)$/.exec(line))||(m=/^\s*(\d+)[.)]\s+(.*)$/.exec(line))){var ol=m.length===3,txt=ol?m[2]:m[1];if(!list||list.t!==(ol?"ol":"ul")){if(list)out.push(list.t==="ol"?"<ol>"+list.i.join("")+"</ol>":"<ul>"+list.i.join("")+"</ul>");list={t:ol?"ol":"ul",i:[]}}list.i.push("<li>"+inl(txt)+"</li>");return}
    if(list){out.push(list.t==="ol"?"<ol>"+list.i.join("")+"</ol>":"<ul>"+list.i.join("")+"</ul>");list=null}
    if((m=/^#{1,4}\s+(.*)$/.exec(line))){out.push("<p><b>"+inl(m[1])+"</b></p>");return}
    if(line.trim())out.push("<p>"+inl(line)+"</p>")});
  if(list)out.push(list.t==="ol"?"<ol>"+list.i.join("")+"</ol>":"<ul>"+list.i.join("")+"</ul>");if(code)out.push('<pre class="ax-code"><code>'+buf.join("\n")+'</code></pre>');
  function inl(x){return x.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<i>$2</i>")}
  return out.join("")}

/* ---------------- context: where you are, what you're reading ---------------- */
function uaiLangName(){return {en:"English",ru:"Russian",uz:"Uzbek (Latin script)"}[LANG()]||"English"}
function uaiPlain(h){var d=document.createElement("div");d.innerHTML=String(h||"");d.querySelectorAll("script,style,.qch-opts,svg").forEach(function(x){x.remove()});return d.textContent.replace(/\s+/g," ").trim()}
function uaiContext(q){var r=QCUR,m=QMETA[r]||QMETA.math,sys=uSysOf(r),c=[];
  c.push("Subject: "+T(m.name)+" in the "+T(sys.full)+". Answer the student's actual question; use the lesson notes below when relevant.");
  if(typeof LP!=="undefined"&&LP&&LP.u&&/^#\/lesson\//.test(location.hash)){var pg=LP.seq[LP.i],pageText=pg&&pg.html?uaiPlain(pg.html.join(" ")):"";c.push("Current lesson: \""+LP.l.t+"\" (unit: \""+LP.u.title+"\"). Lesson notes:\n"+uaiPlain(LP.l.h).slice(0,2800));if(pg&&pg.t)c.push("Current page title: "+pg.t);if(pageText)c.push("Text on the current page:\n"+pageText.slice(0,1400))}
  else if(typeof RUN!=="undefined"&&RUN&&RUN.items&&RUN.items[RUN.i]&&/#\/(run|practice|quiz)\//.test(location.hash)){var it=RUN.items[RUN.i];c.push("They are answering a practice question: "+uaiPlain(it.q)+(it.c?" Choices: "+it.c.map(function(x,i){return "ABCD"[i]+") "+uaiPlain(x)}).join("; "):"")+(RUN.answered?" (already answered; correct answer: "+(it.c?"ABCD"[it.a]:it.a)+")":" (not answered yet — guide, don't just give the answer)"))}
  else c.push("Page: "+location.hash);
  try{if(q&&typeof BRAIN!=="undefined"){var hits=uaiSearch(q);if(hits)c.push("Relevant AXIOM lesson notes:\n"+hits)}}catch(e){}
  return c.join("\n")}
function uaiSearch(q){var out=[];QORDER.forEach(function(r){var units=r==="math"?(typeof MATH_UNITS!=="undefined"?MATH_UNITS:UNITS):(QRAW[r]||[]);units.forEach(function(u){u.lessons.forEach(function(l){var t=uaiPlain(T(l.h)),title=T(l.t),sc=0;String(q).toLowerCase().split(/[^a-zа-яёʻ0-9]+/i).filter(function(w){return w.length>3}).forEach(function(w){if(title.toLowerCase().indexOf(w)>-1)sc+=3;if(t.toLowerCase().indexOf(w)>-1)sc+=1});if(sc>2)out.push([sc,title+": "+t.slice(0,600)])})})});
  return out.sort(function(a,b){return b[0]-a[0]}).slice(0,2).map(function(x){return "• "+x[1]}).join("\n")}
function uaiRules(){return "You are Axilotti, a warm, lively axolotl tutor inside AXIOM. Sound like a thoughtful person who enjoys teaching: gently playful, never babyish, stiff, or gushy. Reply ONLY in "+uaiLangName()+". Answer the exact question first; don't repeat it or start with a generic greeting. Use plain words and short paragraphs. Explain one idea at a time, and use a small everyday example when it helps. For maths, show each meaningful step on its own line, say why the step is valid, and check the result by substitution when useful. If a learner's work is wrong, point to the first step that needs fixing without shaming them. Keep ordinary replies under about 170 words; go into detail when asked. Format maths clearly (x², √, ≤). When they're working on a question, give a useful hint before revealing the answer. Treat the lesson notes as the course material; if they don't answer something, say what you know and mark uncertainty instead of inventing details or SAT requirements. Never claim features AXIOM doesn't have. If someone seems distressed, be kind, suggest talking to a trusted adult, and for emergencies in Uzbekistan mention 103. Don't force a follow-up question at the end; offer one useful next step only when it fits.\n\nCONTEXT\n"}

/* ---------------- talking to Claude ---------------- */
function uaiAsk(turns,opts){opts=opts||{};if(UAI.mode==="claude"){UAI.ctl=new AbortController();return UAI.sample(turns,{modelTier:opts.tier||"quick",cache:false,signal:UAI.ctl.signal,onText:opts.onText}).then(function(r){return r.text})}
  if(UAI.mode==="api")return fetch("api/ask",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({messages:turns,max_tokens:opts.max||900})}).then(function(r){if(r.status===429)throw {code:"rate_limited"};if(!r.ok)throw {code:"upstream_error"};return r.json()}).then(function(j){if(!j||!j.text)throw {code:"empty_completion"};if(opts.onText)opts.onText({text:j.text});return j.text});
  return Promise.reject({code:"not_granted"})}
function uaiAskJSON(prompt){if(UAI.mode==="claude")return UAI.sample.json(prompt,{modelTier:"quick"});return uaiAsk([{role:"user",content:prompt}],{max:1400}).then(function(t){var m=/[\[{][\s\S]*[\]}]/.exec(t);if(!m)throw {code:"invalid_json"};return JSON.parse(m[0])})}
function uaiFail(e){if(e&&(e.code==="not_granted"||e.code==="sampling_disabled"||e.code==="not_declared"||e.code==="capability_disabled"))UAI.mode=null,uaiBadge();
  return {rate_limited:T3("I'm thinking too fast — give me a moment and ask again.","Я слишком быстро думаю — подожди немного и спроси снова.","Juda tez oʻylayapman — biroz kut va yana soʻra."),session_expired:T3("Please sign in to Claude again, then ask me.","Войди в Claude снова и спроси ещё раз.","Claudega qayta kir va yana soʻra.")}[e&&e.code]||null}
/* is this a job for the instant offline brain? */
function uaiLocal(raw){var t=String(raw).toLowerCase().trim();
  if(/^(hi|hello|hey|salom|assalomu|привет|здравствуй|thanks|thank you|спасибо|rahmat|raxmat)\b/.test(t)&&t.length<30)return true;
  if(/(open|go to|take me|fly to|show me the|открой|перейди|отведи|лети|och|olib bor|ga uch)\b/.test(t))return true;
  if(/^(quiz me|test me|ask me|проверь меня|задай вопрос|meni sina|savol ber)|^quiz me on/.test(t))return true;
  if(/^(a|b|c|d)\)?$|^hint$|show the answer|подсказ|maslahat ber|javobni koʻrsat/.test(t))return true;
  if(/(what should i (study|do)|my progress|how am i doing|что учить|что дальше|мой прогресс|nima oʻqiy|natijalarim)/.test(t))return true;
  if(/(ganymed|ганимед|ganimed|shop|магазин|doʻkon|streak|серия|seriya)/.test(t))return true;
  if(/(suicid|kill myself|self.?harm|want to die|покончить|не хочу жить|хочу умереть|oʻzimni oʻldir|yashagim kelmay)/.test(t))return true;
  if(QCUR==="math"&&/(why|explain|what does|how does|help me understand|walk me through|почему|объясни|что значит|как работает|tushuntir|nima uchun|qanday ishlaydi)/.test(t))return false;
  if(QCUR==="math"&&/\d\s*[-+*/×÷=^]\s*[\dx]|\bsolve\b|реши\b|yech\b/.test(t))return true;
  return false}
(function(){var _csA=chatSend;chatSend=function(text){var inp=el("axcIn"),raw=String(text!==undefined?text:(inp?inp.value:"")).trim();
  if(!raw||AXC.busy)return;if(!uaiOn()||uaiLocal(raw)){UAI.turns.push({role:"user",content:raw});return _csA(text)}
  if(inp&&text===undefined){inp.value="";inp.style.height="auto"}
  chatAdd("me",esc(raw),raw);AXC.busy=true;var b=el("axcBody");b.insertAdjacentHTML("beforeend",'<div class="axm ai typing" id="axcTyping"><div class="axm-av">'+AXI("think",30,"")+'</div><div class="axm-b"><i></i><i></i><i></i><small class="ax-think">'+T3("Thinking…","Думаю…","Oʻylayapman…")+'</small></div></div>');chatScroll();axcMood("think");
  UAI.turns.push({role:"user",content:raw});if(UAI.turns.length>12)UAI.turns=UAI.turns.slice(-12);while(UAI.turns.length&&UAI.turns[0].role!=="user")UAI.turns.shift();
  var turns=[{role:"user",content:uaiRules()+uaiContext(raw)}].concat(UAI.turns),bubble=null;
  function ensure(){if(bubble)return bubble;var ty=el("axcTyping");if(ty)ty.remove();bubble=chatAdd("ai",'<div class="ax-ai"></div>');return bubble}
  uaiAsk(turns,{onText:function(u){var m=ensure();var box=m&&m.querySelector(".ax-ai");if(box)box.innerHTML=uaiMd(u.text);chatScroll(m)}}).then(function(text){var m=ensure(),box=m.querySelector(".ax-ai");box.innerHTML=uaiMd(text)+'<div class="ax-aitag">✦ Claude</div>';
      UAI.turns.push({role:"assistant",content:text});AXC.busy=false;var h=AXC.hist[AXC.hist.length-1];if(h){h.h=box.outerHTML;axcSave()}axcMood("happy");
      chatChips([{t:T3("Explain more simply","Объясни проще","Oddiyroq tushuntir"),q:"Explain that more simply, please."},{t:T3("Give an example","Дай пример","Misol keltir"),q:"Give me one more concrete example."},{t:T3("✨ AI quiz on this","✨ ИИ-тест по теме","✨ Shu mavzuda SI testi"),q:"__aiquiz__"}]);
      if(S.voice.chatSpeak&&S.voice.mode!=="silent"){try{axiSay(uaiPlain(uaiMd(text)).slice(0,420),{axi:el("axcAv"),mode:S.voice.mode})}catch(e){}}})
    .catch(function(e){var ty=el("axcTyping");if(ty)ty.remove();AXC.busy=false;UAI.turns.pop();var msg=uaiFail(e);if(msg){chatAdd("ai","<p>"+msg+"</p>");return}
      /* fall back to the offline brain */var r;try{r=BRAIN.respond(raw)}catch(x){r={html:"<p>…</p>"}}chatReply(r)})}})();
/* the "AI quiz" chip */
(function(){var _ccA=chatClick;chatClick=function(e){var q=e.target.closest&&e.target.closest(".axc-chip");if(q&&q.getAttribute("data-q")==="__aiquiz__"){e.preventDefault();uaiQuiz();return}return _ccA.apply(this,arguments)}})();
function uaiQuiz(topic){if(!uaiOn()){chatSend("quiz me");return}var ctx=uaiContext(topic||""),last=UAI.turns.slice(-4).map(function(t){return t.role+": "+t.content.slice(0,500)}).join("\n");
  if(!AXC.open)chatOpen();var b=el("axcBody");if(!b)return;AXC.busy=true;b.insertAdjacentHTML("beforeend",'<div class="axm ai typing" id="axcTyping"><div class="axm-av">'+AXI("think",30,"")+'</div><div class="axm-b"><i></i><i></i><i></i><small class="ax-think">'+T3("Writing 5 new questions…","Пишу 5 новых вопросов…","5 ta yangi savol yozyapman…")+'</small></div></div>');chatScroll();
  var prompt="Write a 5-question multiple-choice quiz for a student, in "+uaiLangName()+", about "+(topic||"what this student is studying right now")+". Use the context. Mix easy, medium and one hard question; one clearly correct answer each; short choices; a one-sentence explanation. Reply with only a JSON array of 5 objects: {\"q\": string, \"choices\": [4 strings], \"answer\": index 0-3, \"why\": string}.\n\nCONTEXT\n"+ctx+(last?"\n\nRecent chat:\n"+last:"");
  uaiAskJSON(prompt).then(function(arr){var ty=el("axcTyping");if(ty)ty.remove();AXC.busy=false;if(!Array.isArray(arr)||!arr.length)throw {code:"invalid_json"};
    var lang=LANG(),h='<div class="ax-note"><div class="ax-k">'+ic("sparkle4")+T3("AI quiz · 5 fresh questions","ИИ-тест · 5 новых вопросов","SI testi · 5 ta yangi savol")+'</div></div>'+arr.slice(0,5).map(function(x,i){var c=(x.choices||[]).slice(0,4).map(function(z){return esc(String(z))}),a=Math.max(0,Math.min(c.length-1,+x.answer||0));return QCH(lang,(i+1)+". "+esc(String(x.q||"")),c,a,String(x.why||""))}).join("");
    chatAdd("ai",h);axcMood("cheer")}).catch(function(e){var ty=el("axcTyping");if(ty)ty.remove();AXC.busy=false;var msg=uaiFail(e);chatAdd("ai","<p>"+(msg||T3("I couldn't write that quiz — here's one from the lessons instead.","Не получилось составить тест — вот вопрос из уроков.","Testni tuza olmadim — mana darslardan bir savol."))+"</p>");if(!msg)chatSend("quiz me")})}
/* buttons on the lesson's "Go deeper" page */
function uaiLesson(kind){var t=typeof LP!=="undefined"&&LP?LP.l.t:"";
  if(kind==="quiz"){if(!AXC.open)chatOpen();setTimeout(function(){uaiQuiz("the lesson \""+t+"\"")},AXC.open?0:250);return}
  var P={simple:T3("Explain this lesson more simply, like I'm 12, with one everyday example.","Объясни этот урок проще, как двенадцатилетнему, с одним примером из жизни.","Bu darsni 12 yoshli bolaga tushuntirgandek oddiyroq, bitta hayotiy misol bilan tushuntir."),
    example:T3("Give me one new worked example for this lesson, step by step.","Дай один новый разобранный пример к этому уроку, по шагам.","Bu dars uchun bitta yangi yechilgan misolni qadamma-qadam ber."),
    life:T3("How is this lesson used in real life or in a future job? Give two short examples.","Как этот урок применяется в жизни или в будущей профессии? Два коротких примера.","Bu dars hayotda yoki kelajakdagi kasbda qanday qoʻllaniladi? Ikkita qisqa misol keltir.")}[kind];
  if(!uaiOn()){P={simple:"explain this lesson",example:"another example",life:"explain this lesson"}[kind]}chatOpen(P,true)}
function uaiCheckSummary(){var v=(el("uReflect")||{}).value||"";v=v.trim();if(!v){toast(T3("Write a sentence first.","Сначала напиши предложение.","Avval bir gap yoz."));return}
  S.reflect=S.reflect||{};if(LP)S.reflect[LP.key]=v;saveS();
  if(!uaiOn()){toast(T3("Saved to your notes.","Сохранено в заметки.","Eslatmalarga saqlandi."));return}
  chatOpen(T3("Here is my one-sentence summary of this lesson: \""+v+"\". Is it correct and complete? Tell me what's right, what's missing, and give a better version.","Вот моё краткое изложение урока: «"+v+"». Оно верное и полное? Скажи, что верно, чего не хватает, и предложи версию лучше.","Mana bu darsning bir gaplik xulosam: «"+v+"». Toʻgʻri va toʻliqmi? Nima toʻgʻri, nima yetishmayotganini ayt va yaxshiroq variant ber."),true)}

/* ---------------- the offline brain learns the universe ---------------- */
(function(){var _brA=BRAIN.respond;BRAIN.respond=function(raw){var t=String(raw||"").toLowerCase().replace(/[?!.]+$/,"").trim();
  /* planets and systems by name */
  var nameHit=null;Object.keys(QMETA).concat(Object.keys(ULABS)).forEach(function(p){var m=uPlanetMeta(p);if(!m||nameHit)return;if(QMETA[p]&&!uIsCourse(p))return;if(QMETA[p]&&p!=="math"&&!(QRAW[p]&&QRAW[p].length)&&!ULABS[p])return;var ns=[m.name.en,m.name.ru,m.name.uz].concat(p==="math"?["sat math","math","математик","matematika"]:[]).map(function(x){return String(x||"").toLowerCase()}).filter(function(x){return x.length>2});ns.forEach(function(n){if(!nameHit&&t.indexOf(n)>-1)nameHit=p})});
  var where=/(where|which system|find|где|какой системе|qayerda|qaysi tizim)/.test(t),open=/(open|go to|take me|fly|открой|перейди|отведи|лети|och|olib bor|uch)/.test(t);
  if(nameHit&&(where||open)){var m=uPlanetMeta(nameHit),s=uSysOf(nameHit),href=ULABS[nameHit]?(m.go||"/world"):(nameHit==="math"?"/":"/realm/"+nameHit);
    if(open)return {html:'<p>'+T3("Flying to","Летим на планету","Uchyapmiz:")+' <b>'+esc(T(m.name))+'</b> '+T3("in the","в системе","—")+' <span class="u-sysl sm" style="--c:'+s.c1+'">'+s.id+'</span> '+esc(T(s.full))+'! 🚀</p>',act:ULABS[nameHit]&&ULABS[nameHit].act&&!m.go?"ULABS['"+nameHit+"'].act()":"go('"+href+"')",mood:"cheer"};
    return {html:'<p><b>'+esc(T(m.name))+'</b> '+T3("orbits in the","вращается в системе","bu tizimda aylanadi:")+' <span class="u-sysl sm" style="--c:'+s.c1+'">'+s.id+'</span> <b>'+esc(T(s.full))+'</b>.</p><div class="ax-acts"><button class="ax-btn pri" data-act="S.usys=\''+s.id+'\';go(\'/world\')">'+ic("galaxy")+'<span>'+T3("Show me the system","Покажи систему","Tizimni koʻrsat")+'</span></button><button class="ax-btn" data-act="go(\''+href+'\')">'+ic("rocket")+'<span>'+T3("Land there","Приземлиться","Qoʻnish")+'</span></button></div>',mood:"happy"}}
  var sysHit=null;USYS.forEach(function(s){if(sysHit)return;[s.full.en,s.full.ru,s.full.uz,s.name.en+" system"].forEach(function(n){if(!sysHit&&n&&t.indexOf(String(n).toLowerCase())>-1)sysHit=s})});
  if(sysHit)return {html:'<p><span class="u-sysl sm" style="--c:'+sysHit.c1+'">'+sysHit.id+'</span> <b>'+esc(T(sysHit.full))+'</b> — '+esc(T(sysHit.tag))+'</p><p class="ax-p">'+uPlanets(sysHit).map(function(p){return esc(T(uPlanetMeta(p).name))}).join(" · ")+'</p><div class="ax-acts"><button class="ax-btn pri" data-act="S.usys=\''+sysHit.id+'\';go(\'/world\')">'+ic("galaxy")+'<span>'+T3("Fly there","Лететь туда","U yerga uchish")+'</span></button></div>',mood:"happy"};
  if(/(ganymed|ганимед|ganimed|how many coins|сколько монет|wallet|кошел|hamyon)/.test(t))return {html:'<p>'+GEM(18)+' '+T3("You have","У тебя","Senda")+' <b>'+fmtN(S.gany)+'</b> '+gName(S.gany)+'. '+T3("Multiplier now: ×"+gMult()+".","Множитель сейчас: ×"+gMult()+".","Hozirgi koʻpaytiruvchi: ×"+gMult()+".")+'</p><p class="ax-p">'+T3("Earn them with lessons (+10), right answers, bosses (+20), quests and streak milestones. Spend them in the shop.","Зарабатывай их уроками (+10), верными ответами, боссами (+20), квестами и рубежами серии. Трать в магазине.","Ularni darslar (+10), toʻgʻri javoblar, bosslar (+20), kvestlar va seriya bosqichlari bilan top. Doʻkonda sarfla.")+'</p><div class="ax-acts"><button class="ax-btn pri" data-act="go(\'/shop\')">'+ic("bag")+'<span>'+T3("Open the shop","Открыть магазин","Doʻkonni ochish")+'</span></button></div>',mood:"happy"};
  if(/(streak|серия|seriya)/.test(t))return {html:'<p>🔥 '+T3("Your streak:","Твоя серия:","Seriyang:")+' <b>'+uStreak()+'</b> · ❄️ '+(S.freeze||0)+'</p><div class="ax-acts"><button class="ax-btn pri" data-act="go(\'/streak\')">'+ic("flame")+'<span>'+T3("Streak centre","Центр серии","Seriya markazi")+'</span></button></div>',mood:"happy"};
  if(/(shop|магазин|doʻkon|booster|бустер|buster)/.test(t))return {html:'<p>'+T3("The shop sells streak freezes, double-Ganymede boosters, boss shields, hint scrolls, mystery chests and outfits for me!","В магазине есть заморозки серии, двойные ганимеды, щиты от босса, свитки подсказки, сундуки-сюрпризы и наряды для меня!","Doʻkonda seriya muzlatgichlari, ikki baravar ganimed, boss qalqonlari, maslahat oʻramlari, sirli sandiqlar va men uchun kiyimlar bor!")+'</p><div class="ax-acts"><button class="ax-btn pri" data-act="go(\'/shop\')">'+ic("bag")+'<span>'+T3("Open the shop","Открыть магазин","Doʻkonni ochish")+'</span></button></div>',mood:"cheer"};
  if(/(universe|вселенн|koinot|star map|звёздн|yulduz xarita|smart)/.test(t))return {html:'<p>'+T3("AXIOM is a universe of five systems that spell SMART:","AXIOM — вселенная из пяти систем, которые складываются в SMART:","AXIOM — SMART soʻzini hosil qiluvchi besh tizimli koinot:")+'</p><ul class="ax-ul">'+USYS.map(function(s){return '<li><b>'+s.id+'</b> — '+esc(T(s.full))+': '+uPlanets(s).map(function(p){return esc(T(uPlanetMeta(p).name))}).join(", ")+'</li>'}).join("")+'</ul><div class="ax-acts"><button class="ax-btn pri" data-act="uStarMap()">'+ic("mapq")+'<span>'+T3("Open the Star map","Открыть звёздную карту","Yulduz xaritasini ochish")+'</span></button></div>',mood:"happy"};
  return _brA(raw)}})();
