/* =====================================================================
   AXIOM NEXUS — psychology dictionary  (#/psydict)
   Collects every "Terms in this lesson" table and every unit flashcard
   in psychology into one searchable A–Z dictionary: filter by unit, jump
   by letter, open the lesson a term comes from, or drill the terms as
   flip cards. English and Russian come from the lessons themselves;
   Uzbek readers see the English terms (as the lessons do).
   ===================================================================== */
(function(){
function ui(){var l=(window.AXLANG&&AXLANG.ui)?AXLANG.ui():(typeof LANG==="function"?LANG():"en");return l==="ru"||l==="uz"?l:"en"}
var CACHE={};
function strip(s){return String(s).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim()}
function build(lg){if(CACHE[lg])return CACHE[lg];var src=lg==="ru"?"ru":"en",map={},out=[],
    cap=/<div class="nxd-cap">(Terms in this lesson|Словарь урока)<\/div><table[^>]*>[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/g,row=/<tr><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g;
  function add(term,mean,u,l){term=strip(term);mean=strip(mean);if(!term||!mean)return;var k=term.toLowerCase();var e=map[k];if(!e){e=map[k]={t:term,m:mean,src:[]};out.push(e)}
    if(e.src.length<3&&!e.src.some(function(x){return x.u===u.id&&x.l===(l&&l.id)}))e.src.push({u:u.id,l:l&&l.id,ut:u.title,lt:l&&l.t})}
  (QRAW.psych||[]).forEach(function(u){(u.lessons||[]).forEach(function(l){var h=l.h&&typeof l.h==="object"?l.h[src]:null;if(typeof h!=="string")return;var m;cap.lastIndex=0;
      while((m=cap.exec(h))){var r;row.lastIndex=0;while((r=row.exec(m[2])))add(r[1],r[2],u,l)}});
    (u.cards||[]).forEach(function(c){var f=c&&c.f,b=c&&c.b;if(!f||!b)return;add(typeof f==="object"?(f[src]||f.en):f,typeof b==="object"?(b[src]||b.en):b,u,null)})});
  out.sort(function(a,b){return a.t.localeCompare(b.t,src==="ru"?"ru":"en",{sensitivity:"base"})});return CACHE[lg]=out}
function letter(t){var c=t.replace(/^[^A-Za-zА-Яа-яЁё0-9]+/,"").charAt(0).toUpperCase();return /[0-9]/.test(c)?"#":c||"#"}
var D={q:"",u:"",mode:"list",i:0,order:null,seen:0,known:0};
function units(){return (QRAW.psych||[]).filter(function(u){return u.lessons&&u.lessons.length})}
function filtered(){var lg=ui(),all=build(lg),q=D.q.toLowerCase();return all.filter(function(e){return (!D.u||e.src.some(function(s){return s.u===D.u}))&&(!q||(e.t+" "+e.m).toLowerCase().indexOf(q)>-1)})}
function srcLinks(e){return e.src.map(function(s){var href=s.l?"#/lesson/"+s.u+"/"+s.l:"#/unit/"+s.u;return '<a class="pd-src" href="'+href+'">'+ic("book")+'<span>'+esc(T(s.lt||s.ut))+'</span></a>'}).join("")}
function listHTML(){var L=filtered(),groups={},keys=[];L.forEach(function(e){var k=letter(e.t);if(!groups[k]){groups[k]=[];keys.push(k)}groups[k].push(e)});
  if(!L.length)return '<p class="pd-empty">'+T3("No term matches. Try a shorter word.","Ничего не найдено. Попробуй слово короче.","Hech narsa topilmadi. Qisqaroq soʻz yozib koʻr.")+'</p>';
  return '<nav class="pd-az" aria-label="A–Z">'+keys.map(function(k){return '<a href="javascript:void 0" data-k="'+esc(k)+'">'+esc(k)+'</a>'}).join("")+'</nav>'+
    keys.map(function(k){return '<section class="pd-grp" id="pd-'+esc(k)+'"><h3>'+esc(k)+'</h3><dl>'+groups[k].map(function(e){return '<div class="pd-it"><dt>'+esc(e.t)+'</dt><dd><p>'+esc(e.m)+'</p><div class="pd-srcs">'+srcLinks(e)+'</div></dd></div>'}).join("")+'</dl></section>'}).join("")}
function cardHTML(){var L=filtered();if(!L.length)return '<p class="pd-empty">'+T3("No terms to practise with this filter.","С этим фильтром нет терминов.","Bu filtrda atama yoʻq.")+'</p>';
  if(!D.order||D.order.length!==L.length){D.order=L.map(function(_,i){return i});for(var j=D.order.length-1;j>0;j--){var k=Math.floor(Math.random()*(j+1)),x=D.order[j];D.order[j]=D.order[k];D.order[k]=x}D.i=0}
  var e=L[D.order[D.i%L.length]];return '<div class="pd-card" id="pdCard" tabindex="0" role="button" aria-label="'+esc(T3("Show meaning","Показать значение","Maʼnosini koʻrsat"))+'"><div class="pd-face pd-front"><small>'+T3("What does this mean?","Что это значит?","Bu nimani anglatadi?")+'</small><b>'+esc(e.t)+'</b><span class="pd-hint">'+ic("eye")+T3("Tap to reveal","Нажми, чтобы открыть","Ochish uchun bos")+'</span></div><div class="pd-face pd-back"><b>'+esc(e.t)+'</b><p>'+esc(e.m)+'</p><div class="pd-srcs">'+srcLinks(e)+'</div></div></div>'+
    '<div class="pd-cbar"><button class="btn" id="pdAgain">'+ic("repeat")+T3("Again","Ещё раз","Yana")+'</button><span>'+(D.i%L.length+1)+' / '+L.length+(D.seen?' · '+T3("known ","знаю ","bilaman ")+D.known+'/'+D.seen:'')+'</span><button class="btn pri" id="pdKnow">'+ic("check")+T3("I knew it","Знал(а)","Bilardim")+'</button></div>'}
function paint(){var b=el("pdBody");if(!b)return;b.innerHTML=D.mode==="cards"?cardHTML():listHTML();var n=el("pdCount");if(n)n.textContent=filtered().length;
  b.querySelectorAll(".pd-az a").forEach(function(x){x.onclick=function(){var t=el("pd-"+x.getAttribute("data-k"));if(t)t.scrollIntoView({behavior:NX&&NX.rm&&NX.rm()?"auto":"smooth",block:"start"})}});
  var c=el("pdCard");if(c){var flip=function(){c.classList.toggle("on")};c.onclick=function(ev){if(ev.target.closest("a"))return;flip()};c.onkeydown=function(ev){if(ev.key===" "||ev.key==="Enter"){ev.preventDefault();flip()}};
    el("pdKnow").onclick=function(){D.seen++;D.known++;D.i++;paint()};el("pdAgain").onclick=function(){D.seen++;D.i++;paint()}}}
function viewPsyDict(a){var lg=ui(),all=build(lg);try{el("tbTitle").textContent=T3("Psychology dictionary","Словарь психологии","Psixologiya lugʻati")}catch(e){}
  a.innerHTML='<div class="crumb"><a href="#/realm/psych">'+esc(T(QMETA.psych?QMETA.psych.place:{en:"Psychology"}))+'</a> › '+T3("Dictionary","Словарь","Lugʻat")+'</div>'+
    '<section class="pd-hero"><div class="pd-hero-ic">'+ic("book")+'</div><div><h1>'+T3("Psychology dictionary","Словарь психологии","Psixologiya lugʻati")+'</h1><p>'+T3("Every term from every psychology lesson and flashcard, in one place. Search, filter by unit, jump to the lesson where it is explained, or drill the words as flip cards.","Все термины из всех уроков и карточек по психологии в одном месте. Ищи, фильтруй по разделам, переходи к уроку, где термин объяснён, или тренируй слова на карточках.","Psixologiyaning barcha dars va kartochkalaridagi atamalar bir joyda. Qidiring, boʻlim boʻyicha saralang yoki kartochkalarda mashq qiling.")+(lg==="uz"?' <i>'+"Atamalar darslar kabi ingliz tilida."+'</i>':'')+'</p><div class="pd-stat"><b id="pdCount">'+all.length+'</b> '+T3("terms","терминов","atama")+'</div></div></section>'+
    '<div class="pd-tools"><label class="pd-search">'+ic("search")+'<input type="search" id="pdQ" placeholder="'+esc(T3("Search a term or meaning…","Найди термин или значение…","Atama yoki maʼnoni qidiring…"))+'" value="'+esc(D.q)+'"></label>'+
    '<select id="pdU" aria-label="'+esc(T3("Unit","Раздел","Boʻlim"))+'"><option value="">'+T3("All units","Все разделы","Barcha boʻlimlar")+'</option>'+units().map(function(u){return '<option value="'+u.id+'"'+(D.u===u.id?" selected":"")+'>'+esc(T(u.title))+'</option>'}).join("")+'</select>'+
    '<div class="seg pd-mode"><button type="button" data-m="list" class="'+(D.mode==="list"?"on":"")+'">'+ic("list")+T3("List","Список","Roʻyxat")+'</button><button type="button" data-m="cards" class="'+(D.mode==="cards"?"on":"")+'">'+ic("cards")+T3("Flip cards","Карточки","Kartochkalar")+'</button></div></div>'+
    '<div id="pdBody" class="pd-body"></div>';
  el("pdQ").addEventListener("input",function(){D.q=this.value;D.order=null;paint()});el("pdU").addEventListener("change",function(){D.u=this.value;D.order=null;paint()});
  a.querySelectorAll(".pd-mode button").forEach(function(b){b.onclick=function(){D.mode=b.getAttribute("data-m");D.order=null;D.seen=D.known=0;a.querySelectorAll(".pd-mode button").forEach(function(x){x.classList.toggle("on",x===b)});paint()}});paint()}
window.viewPsyDict=viewPsyDict;window.psyDictCount=function(){return build(ui()).length};
UROUTES.psydict=[function(a){viewPsyDict(a)},tri("Psychology dictionary","Словарь психологии","Psixologiya lugʻati")];if(typeof QGENERIC!=="undefined")QGENERIC.psydict=1;
if(typeof viewRealm==="function"){var _vrPD=viewRealm;viewRealm=function(a,r){var res=_vrPD.apply(this,arguments);if(r==="psych"){try{var row=a.querySelector(".q-rh-txt .row");if(row&&!row.querySelector(".pd-open")){var b=document.createElement("button");b.className="btn pd-open";b.innerHTML=ic("book")+T3("Dictionary","Словарь","Lugʻat")+' <small>'+psyDictCount()+'</small>';b.onclick=function(){go("/psydict")};row.appendChild(b)}}catch(e){console.error("psydict",e)}}return res}}
var css=document.createElement("style");css.textContent=
'.pd-hero{display:flex;gap:18px;align-items:flex-start;padding:22px;border:1px solid var(--line);border-radius:22px;background:linear-gradient(135deg,color-mix(in srgb,var(--violet) 14%,var(--paper)),var(--paper));margin:6px 0 16px}'+
'.pd-hero h1{font-family:var(--disp);font-size:clamp(26px,4vw,38px);margin:0 0 6px}.pd-hero p{margin:0;color:var(--ink2);max-width:62ch;line-height:1.55}'+
'.pd-hero-ic{flex:none;width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:color-mix(in srgb,var(--violet) 22%,transparent);color:var(--violet)}.pd-hero-ic .ic{width:28px;height:28px}'+
'.pd-stat{margin-top:12px;font-size:13px;color:var(--ink2)}.pd-stat b{font-size:22px;color:var(--ink);font-family:var(--disp);margin-right:4px}'+
'.pd-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:14px;position:sticky;top:0;z-index:3;padding:8px 0;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(8px)}'+
'.pd-search{flex:1 1 260px;display:flex;align-items:center;gap:8px;padding:0 12px;height:42px;border:1px solid var(--line);border-radius:12px;background:var(--paper)}.pd-search input{flex:1;border:0;background:none;color:var(--ink);font:inherit;outline:none;min-width:0}'+
'.pd-tools select{height:42px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink);padding:0 10px;font:inherit;max-width:100%;flex:1 1 200px}'+
'.pd-az{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 12px}.pd-az a{min-width:30px;height:30px;display:grid;place-items:center;border-radius:8px;border:1px solid var(--line);font-weight:700;font-size:13px;color:var(--ink2);text-decoration:none}.pd-az a:hover{color:var(--ink);border-color:var(--violet)}'+
'.pd-grp h3{font-family:var(--disp);font-size:22px;margin:18px 0 8px;color:var(--violet);scroll-margin-top:70px}.pd-grp dl{margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:10px}'+
'.pd-it{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--paper)}.pd-it dt{font-weight:800;margin-bottom:4px}.pd-it dd{margin:0;color:var(--ink2);line-height:1.5}.pd-it dd p{margin:0 0 8px}'+
'.pd-srcs{display:flex;flex-wrap:wrap;gap:6px}.pd-src{display:inline-flex;align-items:center;gap:5px;font-size:12px;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--violet) 12%,transparent);color:var(--ink2);text-decoration:none;max-width:100%}.pd-src span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pd-src .ic{width:12px;height:12px;flex:none}.pd-src:hover{color:var(--ink)}'+
'.pd-empty{padding:30px;text-align:center;color:var(--ink2)}'+
'.pd-card{position:relative;max-width:620px;min-height:260px;margin:10px auto;perspective:1200px;cursor:pointer;outline:none}.pd-face{position:absolute;inset:0;border-radius:22px;border:1px solid var(--line);background:var(--paper);padding:26px;display:flex;flex-direction:column;justify-content:center;gap:10px;backface-visibility:hidden;overflow:auto;transition:transform .5s cubic-bezier(.2,.7,.2,1);box-shadow:0 18px 40px -24px rgba(0,0,0,.5)}'+
'.pd-front{align-items:center;text-align:center}.pd-front small{color:var(--ink2)}.pd-front b{font-family:var(--disp);font-size:clamp(22px,4vw,34px);overflow-wrap:anywhere}.pd-hint{display:inline-flex;gap:6px;align-items:center;color:var(--ink2);font-size:13px}.pd-hint .ic{width:14px;height:14px}'+
'.pd-back{transform:rotateY(180deg)}.pd-back b{font-size:20px}.pd-back p{margin:0;line-height:1.55;color:var(--ink)}.pd-card.on .pd-front{transform:rotateY(-180deg)}.pd-card.on .pd-back{transform:rotateY(0)}.pd-card:focus-visible .pd-face{box-shadow:0 0 0 3px var(--violet)}'+
'.pd-cbar{display:flex;align-items:center;justify-content:space-between;gap:10px;max-width:620px;margin:14px auto 0}.pd-cbar span{color:var(--ink2);font-size:13px;text-align:center}'+
'.pd-open small{opacity:.7;font-weight:700;margin-left:2px}'+
'@media(max-width:600px){.pd-hero{padding:16px;gap:12px}.pd-hero-ic{width:44px;height:44px}.pd-card{min-height:300px}.pd-face{padding:18px}}'+
'@media(prefers-reduced-motion:reduce){.pd-face{transition:none}}';
document.head.appendChild(css);
})();
