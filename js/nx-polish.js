/* =====================================================================
   AXIOM · interface polish (loaded last)
   · Russian plurals: "4 вопросов" → "4 вопроса", "1 уроков" → "1 урок"…
     The translation patterns always used the "many" form; this fixes
     every number + noun pair on screen.
   · Practice and unit-quiz start screens say what is inside: the
     lessons covered, the time it takes, the pass mark and your best
     score so far, plus a reminder that Axi can help.
   ===================================================================== */
(function(){
var X=function(en,ru,uz){return T3(en,ru,uz)};
function ui(){return (window.AXLANG&&AXLANG.ui)?AXLANG.ui():(typeof LANG==="function"?LANG():"en")}

/* ---------------- Russian plurals ---------------- */
var RP=[["вопрос","вопроса","вопросов"],["урок","урока","уроков"],["шаг","шага","шагов"],["день","дня","дней"],["предмет","предмета","предметов"],["раздел","раздела","разделов"],["карточка","карточки","карточек"],["ошибка","ошибки","ошибок"],["минута","минуты","минут"],["балл","балла","баллов"],["задача","задачи","задач"],["страница","страницы","страниц"],["слово","слова","слов"],["навык","навыка","навыков"],["запись","записи","записей"]];
var FORMS={};RP.forEach(function(f){f.forEach(function(w){FORMS[w]=f})});
function pf(n,f){n=Math.abs(n)%100;var d=n%10;if(n>10&&n<20)return f[2];if(d===1)return f[0];if(d>=2&&d<=4)return f[1];return f[2]}
var RX=new RegExp("(^|[^\\d.,])(из\\s+)?(\\d+)(\\s+)(новых\\s+|новый\\s+|новые\\s+)?("+Object.keys(FORMS).sort(function(a,b){return b.length-a.length}).join("|")+")(?![а-яё])","g");
function fixRu(s){return s.replace(RX,function(m,pre,iz,n,sp,adj,w){var f=FORMS[w],k=+n,d=k%10,h=k%100,out,a="";if(iz){out=(d===1&&h!==11)?f[1]:f[2];if(adj)a="новых "}else{out=pf(k,f);if(adj)a=(d===1&&h!==11)?"новый ":"новых "}return pre+(iz||"")+n+sp+a+out})}
window.axRuPlural=fixRu;
function scan(root){if(ui()!=="ru"||!root)return;var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;while(n=tw.nextNode()){var v=n.nodeValue;if(!v||!/\d/.test(v)||!/[а-я]/i.test(v))continue;var p=n.parentElement;if(!p||p.closest("script,style,textarea,pre,code"))continue;var f=fixRu(v);if(f!==v)n.nodeValue=f}}
var q=false;function later(){if(q)return;q=true;requestAnimationFrame(function(){q=false;scan(document.body)})}
function start(){scan(document.body);new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)if(ms[i].addedNodes.length||ms[i].type==="characterData"){later();return}}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.body)start();else document.addEventListener("DOMContentLoaded",start);

/* ---------------- practice / quiz start screens ---------------- */
if(typeof renderRun==="function"){var _rr=renderRun;renderRun=function(a,uid,mode){var r=_rr.apply(this,arguments);try{
  var card=a&&a.querySelector(".q-wrap .q-card[style*='text-align:center']");if(!card||card.querySelector(".axq-info"))return r;
  var u=typeof findUnit==="function"?findUnit(uid):null;if(!u)return r;
  var n=(mode==="quiz"?u.quiz:u.prac).length,mins=Math.max(2,Math.round(n*1.2)),best=(S.quiz&&S.quiz[uid])||0;
  var ls=(u.lessons||[]).map(function(l){return T(l.t||l.title||"")}).filter(Boolean);
  var done=(u.lessons||[]).filter(function(l){return S.lessons&&S.lessons[u.id+"/"+l.id]}).length;
  var facts='<div class="axq-facts"><span>'+ic("clock")+X("about "+mins+" min","около "+mins+" мин","taxminan "+mins+" daq")+'</span>'+
    (mode==="quiz"?'<span>'+ic("target")+X("pass mark 80%","проходной балл 80%","oʻtish bali 80%")+'</span><span>'+ic("trophy")+(best?X("your best: "+best+"%","твой лучший: "+best+"%","eng yaxshi natijang: "+best+"%"):X("not taken yet","ещё не сдавал(а)","hali topshirilmagan"))+'</span>'
      :'<span>'+ic("bulb")+X("hints and full explanations","подсказки и полные разборы","maslahat va toʻliq yechimlar")+'</span><span>'+ic("repeat")+X("mistakes go to Review","ошибки попадут в «Повторение»","xatolar «Takrorlash»ga tushadi")+'</span>')+'</div>';
  /* the lesson list sits under the Start button; long lists start folded */
  var cover=ls.length?'<details class="axq-cover"'+(ls.length<=5?' open':'')+'><summary><b>'+X("Covers","Охватывает","Qamrab oladi")+'</b><span>'+X(done+" of "+ls.length+" read",done+" из "+ls.length+" прочитано",ls.length+" tadan "+done+" tasi oʻqilgan")+'</span>'+ic("chevD")+'</summary><ul>'+ls.map(function(t,i){var ok=S.lessons&&S.lessons[u.id+"/"+u.lessons[i].id];return '<li class="'+(ok?"done":"")+'">'+(ok?ic("check"):'<span class="axq-dot"></span>')+esc(t)+'</li>'}).join("")+'</ul></details>':'';
  var tip=(mode==="quiz"&&done<ls.length)?'<p class="axq-tip">'+ic("info")+X("You've read "+done+" of "+ls.length+" lessons in this unit. Reading them first usually raises the score.","Ты прочитал(а) "+done+" из "+ls.length+" уроков раздела. Если сначала их прочитать, результат обычно выше.","Bu boʻlimdagi "+ls.length+" ta darsdan "+done+" tasini oʻqiding. Avval ularni oʻqish odatda natijani oshiradi.")+'</p>':'';
  var help='<p class="axq-help">'+X("Stuck on a question? Ask Axi to explain the idea behind it.","Застрял(а) на вопросе? Попроси Акси объяснить идею, которая за ним стоит.","Savolda qotib qoldingmi? Aksidan uning ortidagi gʻoyani tushuntirib berishni soʻra.")+'</p>';
  var btn=card.querySelector("button.btn.pri");var box=document.createElement("div");box.className="axq-info";box.innerHTML=facts+tip;
  if(btn){btn.parentNode.insertBefore(box,btn);btn.insertAdjacentHTML("afterend",help+cover)}else{box.insertAdjacentHTML("beforeend",cover);card.appendChild(box)}
}catch(e){console.error("run start:",e)}return r}}
/* ---------------- Axi's chat: listen to any answer ---------------- */
if(typeof msgHTML==="function"){var _mh=msgHTML;msgHTML=function(f,h,old){var r=_mh.apply(this,arguments);if(f!=="ai")return r;
  return r.replace(/<\/div><\/div>$/,'<button type="button" class="axm-say" title="'+qEsc(X("Listen","Послушать","Tinglash"))+'" aria-label="'+qEsc(X("Listen to this answer","Послушать этот ответ","Bu javobni tinglash"))+'">'+ic("speak")+'</button></div></div>')}}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest(".axm-say");if(!b)return;e.preventDefault();
  var m=b.closest(".axm"),body=m&&m.querySelector(".axm-b");if(!body)return;var c=body.cloneNode(true);c.querySelectorAll("button,.ax-acts,.axm-say,svg,.nxm-src,script,style").forEach(function(x){x.remove()});
  c.querySelectorAll("li,p,div,h3,h4").forEach(function(x){x.appendChild(document.createTextNode(" "))});var t=c.textContent.replace(/\s+/g," ").trim();if(!t)return;
  if(typeof RD!=="undefined"&&RD){readerStop();if(b.classList.contains("on")){b.classList.remove("on");return}}
  document.querySelectorAll(".axm-say.on").forEach(function(x){x.classList.remove("on")});b.classList.add("on");
  if(typeof readerText==="function")readerText(t,{label:X("Axi is reading the answer","Акси читает ответ","Aksi javobni oʻqiyapti"),onDone:function(){b.classList.remove("on");return false}})});

/* ---------------- settings: sections, jump bar, close button ----------------
   Every module appends its own row, so Settings had grown into one long
   list. Rows are sorted into labelled sections here; the rows themselves
   (and their handlers) are moved, never rebuilt. */
var SG=[["acc","user",["Account","Аккаунт","Hisob"]],["lang","globe",["Language","Язык","Til"]],["axi","axo",["Axi","Акси","Aksi"]],
  ["look","palette",["Look","Внешний вид","Koʻrinish"]],["uni","planet",["Universe & music","Вселенная и музыка","Koinot va musiqa"]],
  ["snd","volume",["Sound","Звук","Ovoz"]],["learn","brain",["Learning","Учёба","Oʻqish"]],["a11y","eye",["Accessibility","Доступность","Qulayliklar"]],["etc","dots",["More","Ещё","Boshqa"]]];
function sgOf(r){var c=r.classList;
  if(c.contains("nx-set"))return "uni";
  if(c.contains("vset")||c.contains("axv")||r.querySelector("#swAxi"))return "axi";
  if(r.querySelector("#swSfx,#sfxVol"))return "snd";
  if(r.querySelector("[data-a11y]"))return "a11y";
  if(r.querySelector("#swConf"))return "learn";
  if(r.querySelector("#setProf"))return "acc";
  var b=r.querySelector("b"),t=b?b.textContent.trim():"";
  if(/^(Account|Аккаунт|Hisob)$|Daily goal|Цель на день|Kunlik maqsad|Backup|Копия|Nusxa/i.test(t))return "acc";
  if(/language|Язык|tili|Translation|перевод|Tarjima/i.test(t))return "lang";
  if(/Ambient|Фоновый|Fon ovozi/i.test(t))return "snd";
  if(/Quest|квест|Kvest|Appearance|Оформление|Koʻrinish|Accent|акцент|Asosiy rang|Menu|меню|Menyu|Text size|Размер текста|Matn oʻlchami/i.test(t))return "look";
  return "etc"}
function verText(){var v=typeof AXV!=="undefined"?AXV:"",sync=typeof AXCL!=="undefined"&&AXCL.on&&AXCL.user;
  return "AXIOM "+v+" · "+(sync?X("works offline once installed · progress syncs to your account","работает офлайн после установки · прогресс синхронизируется с аккаунтом","oʻrnatilgach oflayn ishlaydi · natijalar hisobing bilan sinxronlanadi")
    :X("works offline once installed · progress is saved on this device","работает офлайн после установки · прогресс хранится на этом устройстве","oʻrnatilgach oflayn ishlaydi · natijalar shu qurilmada saqlanadi"))}
function setPlace(m){var set=m.querySelector(".set");if(!set)return;var ver=null;
  [].slice.call(set.children).forEach(function(r){
    if(r.classList.contains("axs-g"))return;
    if(r.classList.contains("set-h")){r.remove();return}
    if(r.classList.contains("ver")){ver=r;return}
    var g=sgOf(r),sec=set.querySelector("#axs-"+g);
    if(!sec){sec=document.createElement("section");sec.className="axs-g";sec.id="axs-"+g;var d=SG.filter(function(x){return x[0]===g})[0];
      sec.innerHTML='<h3 class="axs-h">'+ic(d[1])+esc(X(d[2][0],d[2][1],d[2][2]))+'</h3>';
      var order=SG.map(function(x){return x[0]}),after=null;[].slice.call(set.querySelectorAll(":scope > .axs-g")).forEach(function(s){if(order.indexOf(s.id.slice(4))<order.indexOf(g))after=s});
      if(after)after.after(sec);else set.insertBefore(sec,set.firstChild)}
    sec.appendChild(r)});
  if(ver){ver.textContent=verText();set.appendChild(ver)}
  var nav=m.querySelector(".axs-nav");if(nav)nav.innerHTML=[].slice.call(set.querySelectorAll(":scope > .axs-g")).map(function(s){var d=SG.filter(function(x){return "axs-"+x[0]===s.id})[0];
    return '<button type="button" data-axs="'+s.id+'">'+esc(X(d[2][0],d[2][1],d[2][2]))+'</button>'}).join("")}
var SETPOS={t:0,y:0};
if(typeof settingsOpen==="function"){var _so5=settingsOpen;settingsOpen=function(){var r=_so5.apply(this,arguments);try{
  var m=document.querySelector(".modal.settings"),box=m&&m.querySelector(".mbox");if(!box||box.querySelector(".axs-top"))return r;
  var h2=box.querySelector(":scope > h2");if(h2)h2.remove();
  var top=document.createElement("div");top.className="axs-top";
  top.innerHTML='<div class="axs-t"><h2>'+esc(X("Settings","Настройки","Sozlamalar"))+'</h2><button type="button" class="axs-x" aria-label="'+qEsc(X("Close","Закрыть","Yopish"))+'">'+ic("x")+'</button></div><nav class="axs-nav" aria-label="'+qEsc(X("Settings sections","Разделы настроек","Sozlamalar boʻlimlari"))+'"></nav>';
  box.insertBefore(top,box.firstChild);m.classList.add("axs");
  setPlace(m);setTimeout(function(){if(m.isConnected)setPlace(m)},0);setTimeout(function(){if(m.isConnected)setPlace(m)},400);
  top.querySelector(".axs-x").onclick=function(){m.remove()};
  top.querySelector(".axs-nav").addEventListener("click",function(e){var b=e.target.closest("[data-axs]");if(!b)return;var s=box.querySelector("#"+b.getAttribute("data-axs"));
    if(s)box.scrollTo({top:yOf(s)-top.offsetHeight-6,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});
  function yOf(s){return box.scrollTop+s.getBoundingClientRect().top-box.getBoundingClientRect().top}
  function spy(){var cur=null,y=box.scrollTop+top.offsetHeight+24;box.querySelectorAll(".axs-g").forEach(function(s){if(yOf(s)<=y)cur=s.id});
    if(box.scrollTop+box.clientHeight>=box.scrollHeight-4){var all=box.querySelectorAll(".axs-g");if(all.length)cur=all[all.length-1].id}
    top.querySelectorAll("[data-axs]").forEach(function(b){var on=b.getAttribute("data-axs")===cur;if(on&&!b.classList.contains("on")){var n=b.parentNode;n.scrollTo({left:b.offsetLeft-n.clientWidth/2+b.offsetWidth/2,behavior:"auto"})}b.classList.toggle("on",on)});
    SETPOS={t:Date.now(),y:box.scrollTop}}
  box.addEventListener("scroll",function(){requestAnimationFrame(spy)},{passive:true});
  /* many settings re-open the window to redraw; keep the reader where they were */
  if(Date.now()-SETPOS.t<1500)box.scrollTop=SETPOS.y;spy();
}catch(e){console.error("settings sections:",e)}return r}}

/* ---------------- phones: Axi's button steps aside while you scroll down ---------------- */
var lastY=0,mq=matchMedia("(max-width:760px)");
/* the page scrolls inside .mainc (or the window on some layouts); scroll events don't bubble, so listen in the capture phase */
document.addEventListener("scroll",function(e){var t=e.target,y;
  if(t===document||t===document.documentElement)y=window.scrollY||0;else if(t.classList&&t.classList.contains("mainc"))y=t.scrollTop;else return;
  var d=y-lastY;if(Math.abs(d)<8)return;document.body.classList.toggle("axb-away",mq.matches&&d>0&&y>120);lastY=y},{capture:true,passive:true});
window.addEventListener("hashchange",function(){document.body.classList.remove("axb-away");lastY=0});

/* ---------------- command palette: commands in the interface language (shown and searched) ---------------- */
var PA={"My Copybook — every rule in plain words":["Моя тетрадь — все правила простыми словами","Daftarim — har bir qoida oddiy soʻzlar bilan"],
  "Light / dark mode — switch to light":["Светлая / тёмная тема — включить светлую","Yorugʻ / qorongʻi rejim — yorugʻiga oʻtish"],
  "Light / dark mode — switch to dark":["Светлая / тёмная тема — включить тёмную","Yorugʻ / qorongʻi rejim — qorongʻisiga oʻtish"],
  "AXIOM Mirror — my mathematical mind":["Зеркало AXIOM — моё математическое мышление","AXIOM oynasi — matematik tafakkurim"],
  "Smart practice — weakest skills":["Умная практика — самые слабые навыки","Aqlli mashq — eng zaif koʻnikmalar"],
  "Random practice question":["Случайная задача для практики","Tasodifiy mashq savoli"],"Open study plan":["Открыть план занятий","Oʻquv rejasini ochish"],
  "Start a practice test":["Начать пробный тест","Sinov testini boshlash"],"Take the diagnostic test":["Пройти диагностический тест","Diagnostik testni topshirish"],
  "Collapse menu to icons":["Свернуть меню до значков","Menyuni belgilargacha yigʻish"],"Move menu left / right":["Переместить меню влево / вправо","Menyuni chapga / oʻngga surish"],
  "Change accent colour":["Сменить цвет акцента","Asosiy rangni almashtirish"],"Tuck menu into ☰ / open it":["Спрятать меню в ☰ / открыть","Menyuni ☰ ga yashirish / ochish"],
  "Calculator":["Калькулятор","Kalkulyator"],"Graphing calculator":["Графический калькулятор","Grafik kalkulyator"],"Scratchpad":["Черновик","Qoralama"],
  "Focus mode":["Режим фокуса","Diqqat rejimi"],"Weekly report":["Отчёт за неделю","Haftalik hisobot"],"Keyboard shortcuts":["Горячие клавиши","Klaviatura tugmalari"],"Settings":["Настройки","Sozlamalar"]};
if(typeof paletteActions==="function"){var _pa5=paletteActions;paletteActions=function(){var l=_pa5.apply(this,arguments),u=ui();if(u!=="ru"&&u!=="uz")return l;var i=u==="ru"?0:1;
  return l.map(function(x){var v=x&&PA[x[1]];if(!v)return x;var y=x.slice();y[1]=v[i];return y})}}

/* ---------------- ladder names follow the language ---------------- */
if(typeof LADDER!=="undefined"&&LADDER.length){var LDR={Recognition:["Узнавание","Tanib olish"],Understanding:["Понимание","Tushunish"],Fluency:["Беглость","Ravonlik"],Application:["Применение","Qoʻllash"],Transfer:["Перенос","Koʻchirish"],Reasoning:["Рассуждение","Mulohaza"],Proof:["Доказательство","Isbot"],Creation:["Творчество","Ijod"]};
  LADDER=LADDER.map(function(n){var en=String(n),v=LDR[en];return v?{toString:function(){return X(en,v[0],v[1])}}:n})}

/* ---------------- a real "page not found" + friendly aliases ---------------- */
var ALIAS={settings:"settings",home:"/",course:"/units",lessons:"/units",stats:"/progress",profile:"/progress"};
if(typeof router==="function"){var _ro5=router;router=function(){var h=location.hash.replace(/^#\/?/,"").split("?")[0],k=h.split("/")[0];
  if(!h.split("/")[1]&&ALIAS[k]){var to=ALIAS[k];history.replaceState(null,"",to==="settings"?"#/":"#"+to);var r0=_ro5.apply(this,arguments);if(to==="settings"&&typeof settingsOpen==="function")settingsOpen();return r0}
  var r=_ro5.apply(this,arguments);try{var a=el("app"),e=a&&a.firstElementChild;
    if(a&&a.children.length===1&&e.classList.contains("empty")&&/Page not found|Страница не найдена|Sahifa topilmadi/.test(e.textContent)){
      a.innerHTML='<section class="ax404"><div class="ax404-ic">'+ic("compass")+'</div><h1>'+esc(X("This page doesn't exist","Такой страницы нет","Bunday sahifa yoʻq"))+'</h1>'+
        '<p>'+esc(X("The link may be old or mistyped. Everything you've learned is still saved.","Возможно, ссылка устарела или в ней опечатка. Всё, что ты выучил(а), сохранено.","Havola eskirgan yoki xato yozilgan boʻlishi mumkin. Oʻrganganlaring saqlanib qolgan."))+'</p>'+
        '<code class="ax404-path">#/'+esc(h)+'</code><div class="ax404-b"><a class="btn pri" href="#/">'+ic("home")+esc(X("Go to Today","На главную","Bosh sahifaga"))+'</a><a class="btn" href="#/units">'+ic("bookOpen")+esc(X("Open the course","Открыть курс","Kursni ochish"))+'</a>'+
        (typeof searchOpen==="function"?'<button type="button" class="btn" onclick="searchOpen()">'+ic("search")+esc(X("Search","Поиск","Qidirish"))+'</button>':'')+'</div></section>'}
  }catch(x){console.error("404:",x)}return r}}
})();
