/* =====================================================================
   AXIOM · clearer lessons, for every subject (loaded after the player)
   · Cover: "In this lesson you will learn" lists real topics only —
     no "Summary", "Mistakes that cost marks" or practice headings.
   · Recap: when a lesson has a written summary, its points become the
     "Key ideas" of the recap page (it used to show only a warning).
   · Confidence check at the end: "Not yet / Mostly / Got it". "Not yet"
     offers a simpler explanation from Axi or a restart; lessons rated
     "Not yet" or "Mostly" appear on the home page under "Revisit".
   · "Up next" becomes a real button to the next lesson.
   · The page counter shows roughly how many minutes are left.
   ===================================================================== */
(function(){if(typeof lpShow!=="function")return;
var X=function(en,ru,uz){return T3(en,ru,uz)};
var NOT_TOPIC=/^(summary|итоги|итог|xulosa|mistakes that cost marks|ошибки, которые стоят баллов|ballarni yoʻqotadigan xatolar|try it|попробуй|sinab koʻr|see it in action|посмотри в действии|amalda koʻr|think it through|подумай|oʻylab koʻr|practice set with full explanations|key terms|ключевые термины|check yourself|проверь себя|oʻzingni tekshir|can you explain it back\??|сможешь объяснить сам\??|more worked examples)$/i;
var SUMMARY=/^(summary|итоги|итог|xulosa)$/i;
function txt(h){var d=document.createElement("div");d.innerHTML=h;return d}
function key(){return LP&&LP.u&&LP.l?LP.u.id+"/"+LP.l.id:null}
function conf(){S.lconf=S.lconf||{};return S.lconf}

/* the lesson's own summary points, in the language being shown */
function summaryPoints(){if(!LP||!LP.seq)return [];for(var i=0;i<LP.seq.length;i++){var p=LP.seq[i];if(p&&p.kind==="read"&&SUMMARY.test(String(p.t||"").trim())){var d=txt([].concat(p.html||[]).join(""));
  return [].slice.call(d.querySelectorAll("li")).map(function(li){return li.textContent.replace(/\s+/g," ").trim()}).filter(function(t){return t.length>3}).slice(0,8)}}return []}
/* words still to read, from this page on */
function minsLeft(){if(!LP||!LP.seq)return 0;var w=0;for(var i=LP.i;i<LP.seq.length;i++){var p=LP.seq[i];if(!p||p.kind==="cover")continue;if(p._axw==null)p._axw=txt([].concat(p.html||[]).join("")).textContent.split(/\s+/).filter(Boolean).length;w+=p._axw}return Math.round(w/170)}

function fixCover(st){var cl=st.querySelector(".cv-list");if(!cl||cl.dataset.axl)return;cl.dataset.axl=1;var n=0;
  cl.querySelectorAll(".cv-i:not(.cv-more)").forEach(function(r){var s=r.querySelector("span"),t=r.textContent.replace(s?s.textContent:"","").trim();if(NOT_TOPIC.test(t)){r.remove();return}n++;if(s)s.textContent=n})}

function fixRecap(st){var pg=st.querySelector(".pg.recap");if(!pg||pg.dataset.axl)return;pg.dataset.axl=1;
  /* key ideas from the lesson's summary */
  if(!pg.querySelector(".rc:not(.warn) ul")){var pts=summaryPoints();if(pts.length){var h='<div class="rc axl-key"><div class="rc-h">'+ic("bulb")+X("Key ideas","Главные идеи","Asosiy gʻoyalar")+'</div><ul>'+pts.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ul></div>';
    var w=pg.querySelector(".rc.warn"),t=pg.querySelector(".pg-t"),f0=pg.querySelector(".rc:not(.warn)");if(f0)f0.insertAdjacentHTML("afterend",h);else if(w)w.insertAdjacentHTML("beforebegin",h);else if(t)t.insertAdjacentHTML("afterend",h)}}
  /* confidence check */
  var k=key(),c=k?conf()[k]:null;
  var opts=[[0,"",X("Not yet","Пока нет","Hali yoʻq")],[1,"",X("Mostly","В основном","Asosan")],[2,"",X("Got it","Понял(а)","Tushundim")]];
  var box='<div class="axl-conf" role="group" aria-label="'+qEsc(X("How well did you understand this lesson?","Насколько хорошо ты понял(а) урок?","Darsni qanchalik tushunding?"))+'"><b>'+X("How well did you understand this lesson?","Насколько хорошо ты понял(а) этот урок?","Bu darsni qanchalik yaxshi tushunding?")+'</b><div class="axl-opts">'+
    opts.map(function(o){return '<button type="button" data-v="'+o[0]+'" class="'+(c&&c.v===o[0]?"on":"")+'" aria-pressed="'+(c&&c.v===o[0]?"true":"false")+'"><span class="axl-dot" aria-hidden="true"></span>'+o[2]+'</button>'}).join("")+'</div><div class="axl-out"></div></div>';
  var nx=pg.querySelector(".rc-next");if(nx)nx.insertAdjacentHTML("beforebegin",box);else pg.insertAdjacentHTML("beforeend",box);
  var cb=pg.querySelector(".axl-conf");
  function out(v){var o=cb.querySelector(".axl-out"),t=LP&&LP.l?String(LP.l.t||""):"";
    if(v===0)o.innerHTML='<p>'+X("That's completely normal — most people need two passes. Try one of these:","Это нормально — большинству нужно пройти тему дважды. Попробуй одно из этого:","Bu tabiiy — koʻpchilikka mavzuni ikki marta oʻtish kerak. Mana bulardan birini sinab koʻr:")+'</p><div class="row"><button class="btn sm" data-a="simple">'+ic("chat")+X("Axi: explain it simply","Акси: объясни проще","Aksi: oddiyroq tushuntir")+'</button><button class="btn sm" data-a="again">'+ic("repeat")+X("Read it again from the start","Прочитать заново","Boshidan qayta oʻqish")+'</button></div><p class="axl-note">'+X("I'll also remind you on the home page under “Revisit”.","Я напомню о нём на главной в разделе «Повторить».","Bosh sahifada «Takrorlash» boʻlimida eslataman.")+'</p>';
    else if(v===1)o.innerHTML='<p>'+X("Good. A quick quiz will show what's still shaky.","Хорошо. Короткий тест покажет, что ещё не закрепилось.","Yaxshi. Qisqa test hali mustahkam boʻlmagan joylarni koʻrsatadi.")+'</p><div class="row"><button class="btn sm" data-a="quiz">'+ic("target")+X("Quiz me on this lesson","Проверь меня по уроку","Shu dars boʻyicha meni sina")+'</button></div>';
    else o.innerHTML='<p>'+X("Great! Explaining it to someone else in one sentence will lock it in.","Отлично! Объясни это кому-нибудь одним предложением — и знание закрепится.","Ajoyib! Buni kimgadir bir gap bilan tushuntirsang, bilim mustahkamlanadi.")+'</p>';
    o.querySelectorAll("[data-a]").forEach(function(bn){bn.onclick=function(){var a=bn.getAttribute("data-a");
      if(a==="simple"&&typeof chatOpen==="function")chatOpen(X("Explain simply: ","Объясни проще: ","Oddiyroq tushuntir: ")+t,true);
      else if(a==="quiz"&&typeof chatOpen==="function")chatOpen(X("quiz me on ","проверь меня по теме ","meni sina: ")+t,true);
      else if(a==="again"){LP.i=0;lpShow(0)}}})}
  cb.querySelectorAll(".axl-opts button").forEach(function(bn){bn.onclick=function(){var v=+bn.getAttribute("data-v");if(k){conf()[k]={v:v,t:Date.now(),title:LP.l.t};saveS()}
    cb.querySelectorAll(".axl-opts button").forEach(function(x){x.classList.toggle("on",x===bn);x.setAttribute("aria-pressed",x===bn?"true":"false")});out(v)}});
  if(c)out(c.v);
  /* "Up next" as a button */
  if(nx&&LP&&LP.u&&LP.u.lessons){var nl=LP.u.lessons[LP.li+1];if(nl&&!nx.querySelector("button")){nx.insertAdjacentHTML("beforeend",'<button class="btn sm pri axl-next" onclick="go(\'/lesson/'+LP.u.id+'/'+nl.id+'\')">'+X("Open next lesson","Открыть следующий урок","Keyingi darsni ochish")+ic("chevR")+'</button>')}}}

function timeLeft(){var c=el("plCount");if(!c)return;var m=minsLeft(),s=c.querySelector(".axl-left");
  if(!s){s=document.createElement("span");s.className="axl-left";c.appendChild(s)}
  s.textContent=m>=1?" · "+X("≈"+m+" min left","≈"+m+" мин осталось","≈"+m+" daq qoldi"):""}

var _ls=lpShow;lpShow=function(){var r=_ls.apply(this,arguments);try{var st=el("plStage");if(st){fixCover(st);fixRecap(st)}timeLeft()}catch(e){console.error("learn:",e)}return r};
})();
