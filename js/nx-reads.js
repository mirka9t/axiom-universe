/* =====================================================================
   AXIOM NEXUS — Reading room (#/reads, #/read/<id>)
   Long illustrated articles that connect the subjects to everyday life
   and to Central Asia. Each article: AXREAD(id,{subj,em,title,dek,body,
   units}) where title/dek are tri() and body is AXHU(en,ru,uz).
   Read marks are kept in S.reads, so they are saved and synced with the
   rest of the learner's progress.
   ===================================================================== */
(function(){
var SUBJ={physics:{n:tri("Physics","Физика","Fizika"),c:"#7f9cff",em:"⚛️"},chemistry:{n:tri("Chemistry","Химия","Kimyo"),c:"#3fd6a0",em:"⚗️"},biology:{n:tri("Biology","Биология","Biologiya"),c:"#9be564",em:"🧬"},biochem:{n:tri("Biochemistry","Биохимия","Biokimyo"),c:"#ffc94d",em:"🧪"},psych:{n:tri("Psychology","Психология","Psixologiya"),c:"#c58cff",em:"🧠"},math:{n:tri("Maths","Математика","Matematika"),c:"#ff7ab6",em:"📐"}};
var ORDER=["physics","chemistry","biology","biochem","psych","math"];
window.AXREADS=window.AXREADS||[];
window.AXREAD=function(id,o){o.id=id;AXREADS.push(o)};
function L(){var l=typeof LANG==="function"?LANG():"en";return l==="ru"||l==="uz"?l:"en"}
function tx(o){return o==null?"":typeof o==="object"?(o[L()]||o.en||""):String(o)}
/* read marks live in the saved state (S.reads), so they sync with the account like all progress */
function done(){if(!S.reads){var old=[];try{old=JSON.parse(localStorage.getItem("axReads")||"[]")}catch(e){}S.reads=Array.isArray(old)?old:[]}return S.reads}
function mark(id){var d=done();if(d.indexOf(id)<0){d.push(id);saveS();return true}return false}
function mins(a){if(a._m)return a._m;var w=String(a.body.en||"").replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length;a._m=Math.max(3,Math.round(w/190));return a._m}
function byId(id){for(var i=0;i<AXREADS.length;i++)if(AXREADS[i].id===id)return AXREADS[i];return null}
function cardHTML(a,rd){var S=SUBJ[a.subj]||SUBJ.physics;return '<a class="rd-card'+(rd?" rd-done":"")+'" href="#/read/'+a.id+'" style="--rc:'+S.c+'"><span class="rd-cov"><span class="rd-em">'+a.em+'</span><span class="rd-sub">'+esc(tx(S.n))+'</span></span><span class="rd-cb"><b>'+esc(tx(a.title))+'</b><small>'+esc(tx(a.dek))+'</small><span class="rd-meta">'+ic("clock")+mins(a)+' '+T3("min read","мин чтения","daq. oʻqish")+(rd?' · <span class="rd-ok">'+ic("check")+T3("Read","Прочитано","Oʻqildi")+'</span>':'')+'</span></span></a>'}
window.AXREADCARDS=function(subj,n){var d=done(),list=AXREADS.filter(function(a){return !subj||a.subj===subj});if(!list.length)return "";return '<section class="rd-strip"><div class="rd-strip-h"><b>'+ic("bookOpen")+T3("From the reading room","Из читального зала","Oʻqish zalidan")+'</b><a href="#/reads'+(subj?"?s="+subj:"")+'">'+T3("All articles","Все статьи","Barcha maqolalar")+' →</a></div><div class="rd-grid">'+list.slice(0,n||3).map(function(a){return cardHTML(a,d.indexOf(a.id)>-1)}).join("")+'</div></section>'};

function viewReads(a){var d=done(),q=(location.hash.split("?")[1]||""),m=/s=([a-z]+)/.exec(q),cur=m&&SUBJ[m[1]]?m[1]:"all";
 var chips='<div class="rd-chips" role="tablist">'+[["all",T3("All","Все","Hammasi")]].concat(ORDER.filter(function(s){return AXREADS.some(function(a){return a.subj===s})}).map(function(s){return [s,SUBJ[s].em+" "+tx(SUBJ[s].n)]})).map(function(c){return '<button class="rd-chip'+(c[0]===cur?" on":"")+'" data-s="'+c[0]+'">'+c[1]+'</button>'}).join("")+'</div>';
 var list=AXREADS.filter(function(x){return cur==="all"||x.subj===cur});
 a.innerHTML='<section class="rd-hero"><span class="eyebrow">'+ic("bookOpen")+' '+T3("Reading room","Читальный зал","Oʻqish zali")+'</span><h1>'+T3("Stories behind the science","Истории за наукой","Fan ortidagi hikoyalar")+'</h1><p>'+T3("Long reads that connect what you learn to the world around you — from the chemistry of plov to how GPS uses relativity. Each one has a diagram, a few questions to check yourself, and links to the lessons that go deeper.","Большие статьи, связывающие изученное с миром вокруг, — от химии плова до того, как GPS использует теорию относительности. В каждой есть схема, несколько вопросов для самопроверки и ссылки на уроки, где тема разобрана глубже.","Oʻrganganlaringizni atrofdagi dunyo bilan bogʻlaydigan katta maqolalar — palov kimyosidan tortib GPS nisbiylik nazariyasidan qanday foydalanishigacha. Har birida diagramma, oʻzingizni tekshirish uchun bir nechta savol va mavzuni chuqurroq ochadigan darslarga havolalar bor.")+'</p><div class="pp-stats"><span><b>'+AXREADS.length+'</b>'+T3("articles","статей","maqola")+'</span><span><b>'+d.filter(function(id){return byId(id)}).length+'</b>'+T3("read","прочитано","oʻqildi")+'</span><span><b>'+AXREADS.reduce(function(s,x){return s+mins(x)},0)+'</b>'+T3("minutes of reading","минут чтения","daqiqalik oʻqish")+'</span></div></section>'+chips+'<div class="rd-grid rd-all">'+list.map(function(x){return cardHTML(x,d.indexOf(x.id)>-1)}).join("")+'</div>';
 a.querySelectorAll(".rd-chip").forEach(function(b){b.onclick=function(){var s=b.getAttribute("data-s");history.replaceState(null,"","#/reads"+(s==="all"?"":"?s="+s));viewReads(a)}})}

function viewRead(a,id){var ar=byId(id);if(!ar){a.innerHTML='<p class="rd-miss">'+T3("Article not found.","Статья не найдена.","Maqola topilmadi.")+' <a href="#/reads">'+T3("Back to the reading room","Вернуться в читальный зал","Oʻqish zaliga qaytish")+'</a></p>';return}
 var S=SUBJ[ar.subj]||SUBJ.physics,lg=L(),idx=AXREADS.indexOf(ar),nx=AXREADS[(idx+1)%AXREADS.length],rd=done().indexOf(id)>-1;
 var rel=(ar.units||[]).map(function(u){var r=u.split(":"),realm=r[0],uid=r[1],list=realm==="math"?(window.MATH_UNITS||[]):(window.QRAW&&QRAW[realm]||[]),un=null;for(var i=0;i<list.length;i++)if(list[i].id===uid)un=list[i];if(!un)return "";return '<button class="btn rd-rel" data-r="'+realm+'" data-u="'+uid+'">'+(un.em||"")+" "+esc(tx(un.title))+'</button>'}).join("");
 a.innerHTML='<div class="rd-prog"><i></i></div><div class="crumb"><a href="#/reads">'+T3("Reading room","Читальный зал","Oʻqish zali")+'</a> › <a href="#/reads?s='+ar.subj+'">'+esc(tx(S.n))+'</a></div>'+
  '<header class="rd-head" style="--rc:'+S.c+'"><span class="rd-hem">'+ar.em+'</span><div><span class="eyebrow">'+S.em+' '+esc(tx(S.n))+' · '+mins(ar)+' '+T3("min read","мин чтения","daq. oʻqish")+'</span><h1>'+esc(tx(ar.title))+'</h1><p>'+esc(tx(ar.dek))+'</p></div></header>'+
  '<article class="lesson rd-body">'+tx(ar.body)+'</article>'+
  '<section class="rd-foot">'+(rel?'<h3>'+T3("Go deeper in the lessons","Подробнее в уроках","Darslarda chuqurroq")+'</h3><div class="rd-rels">'+rel+'</div>':'')+
  '<div class="rd-acts"><button class="btn pri rd-mark"'+(rd?" disabled":"")+'>'+ic("check")+'<span>'+(rd?T3("Read","Прочитано","Oʻqildi"):T3("Mark as read","Отметить как прочитанное","Oʻqildi deb belgilash"))+'</span></button>'+(nx&&nx!==ar?'<a class="btn" href="#/read/'+nx.id+'">'+T3("Next: ","Далее: ","Keyingisi: ")+esc(tx(nx.title))+' →</a>':'')+'</div></section>';
 var mb=a.querySelector(".rd-mark");if(mb)mb.onclick=function(){if(mark(id)){try{addXp(5)}catch(e){}try{toast(T3("Nice — article read (+5 XP)","Отлично — статья прочитана (+5 XP)","Zoʻr — maqola oʻqildi (+5 XP)"))}catch(e){}}mb.disabled=true;mb.querySelector("span").textContent=T3("Read","Прочитано","Oʻqildi")};
 a.querySelectorAll(".rd-rel").forEach(function(b){b.onclick=function(){try{qUse(b.getAttribute("data-r"))}catch(e){}go("/unit/"+b.getAttribute("data-u"))}});
 var bar=a.querySelector(".rd-prog i"),body=a.querySelector(".rd-body");function prog(){if(!bar.isConnected){window.removeEventListener("scroll",prog);return}var r=body.getBoundingClientRect(),tot=r.height-window.innerHeight*.6,f=tot>0?Math.min(1,Math.max(0,-r.top/tot)):1;bar.style.width=(f*100).toFixed(1)+"%"}
 window.addEventListener("scroll",prog,{passive:true});prog();window.scrollTo(0,0)}

UROUTES.reads=[function(a){viewReads(a)},tri("Reading room","Читальный зал","Oʻqish zali")];UROUTES.read=[function(a,p){viewRead(a,p[1])},tri("Article","Статья","Maqola")];
if(typeof QGENERIC!=="undefined"){QGENERIC.reads=1;QGENERIC.read=1}
/* doors into the reading room: sidebar, subject pages, the world page */
if(typeof navInit==="function"){var _ni=navInit;navInit=function(){_ni.apply(this,arguments);try{var sn=el("snav");if(!sn)return;var g=sn.querySelector('.ngrp[data-g="ujour"] .ngrp-b');if(g&&!g.querySelector('[data-q="/reads"]')){var tb=g.querySelector('[data-q="/textbooks"]'),h='<a href="#/reads" data-q="/reads">'+ic("bookOpen")+'<span>'+T3("Reading room","Читальный зал","Oʻqish zali")+'</span></a>';if(tb)tb.insertAdjacentHTML("afterend",h);else g.insertAdjacentHTML("afterbegin",h)}}catch(e){}}}
if(typeof viewRealm==="function"){var _vr=viewRealm;viewRealm=function(a,r,tab){var res=_vr.apply(this,arguments);if(!tab&&SUBJ[r]){try{if(!a.querySelector(".rd-strip")){var html=AXREADCARDS(r,3),anchor=a.querySelector(".pp-track")||a.querySelector(".q-rh-hero");if(html&&anchor)anchor.insertAdjacentHTML("afterend",html)}}catch(e){console.error("reads strip",e)}}return res}}
})();
