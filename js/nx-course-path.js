/* =====================================================================
   AXIOM NEXUS — course path for every subject (psychology has its own,
   richer version in nx-psy-path.js; maths has its own Course page)
   · a "where you are" card at the top of every lesson: unit and lesson
     position, progress through the subject, previous / next lesson and,
     on a unit's first lesson, what the unit is about
   · a course map per subject: #/coursemap/<realm>, with a button on the
     world page
   Reuses the .pp-* styles from nx-psy-path.js.
   ===================================================================== */
(function(){
function ui(){var l=(window.AXLANG&&AXLANG.ui)?AXLANG.ui():(typeof LANG==="function"?LANG():"en");return l==="ru"||l==="uz"?l:"en"}
function tr(o,lg){return o&&typeof o==="object"?(o[lg]||o.en||""):String(o||"")}
function esc2(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var W={en:{u:"Unit",l:"Lesson",of:"of",about:"This unit",before:"Just before",next:"Next",start:"This is the first lesson of the subject.",end:"This is the last lesson of the subject.",map:"Course map"},
 ru:{u:"Раздел",l:"Урок",of:"из",about:"Этот раздел",before:"Перед этим",next:"Дальше",start:"Это первый урок предмета.",end:"Это последний урок предмета.",map:"Карта курса"},
 uz:{u:"Boʻlim",l:"Dars",of:"/",about:"Bu boʻlim",before:"Bundan oldin",next:"Keyingisi",start:"Bu fanning birinchi darsi.",end:"Bu fanning soʻnggi darsi.",map:"Kurs xaritasi"}};
var FLATS={},KEYS={};
Object.keys(QRAW).forEach(function(r){if(r==="psych")return;var us=QRAW[r];if(!us||!us.length)return;var F=[];us.forEach(function(u,ui2){(u.lessons||[]).forEach(function(l,i){F.push({u:u,l:l,i:i,ui:ui2})})});FLATS[r]=F;
  F.forEach(function(f,k){KEYS[f.u.id+"/"+f.l.id]={r:r,k:k}})});
function cardFor(uid,lid,lg){var K=KEYS[uid+"/"+lid];if(!K)return "";var r=K.r,F=FLATS[r],k=K.k,f=F[k],us=QRAW[r],w=W[lg],prev=F[k-1],next=F[k+1],about=f.i===0?tr(f.u.tag,lg):"";
  return '<div class="pp-card" translate="no"><div class="pp-top"><span class="pp-stage">'+esc2(tr(QMETA[r]?QMETA[r].name:r,lg))+' · '+w.u+' '+(f.ui+1)+' '+w.of+' '+us.length+'</span><span class="pp-pos">'+w.l+' '+(f.i+1)+' '+w.of+' '+f.u.lessons.length+'</span></div>'+
    '<div class="pp-bar"><i style="width:'+Math.max(2,Math.round((k+1)/F.length*100))+'%"></i></div>'+(about?'<p class="pp-why"><b>'+w.about+':</b> '+esc2(about)+'</p>':'')+
    '<div class="pp-nav"><span><small>'+w.before+'</small>'+(prev?esc2(tr(prev.l.t,lg)):w.start)+'</span><span><small>'+w.next+'</small>'+(next?esc2(tr(next.l.t,lg)):w.end)+'</span></div></div>'}
/* draw the card on the lesson cover, between the title and "In this lesson you will learn" */
if(typeof lpShow==="function"){var _lsPP=lpShow;lpShow=function(){var res=_lsPP.apply(this,arguments);try{var P=LP,pg=P&&P.seq&&P.seq[P.i],st=el("plStage"),cv=st&&st.querySelector(".pg.cover");
  if(pg&&pg.kind==="cover"&&cv&&!cv.querySelector(".pp-card")&&P.u&&P.l){var lg=ui(),html=(window.PSYPATH&&PSYPATH.cardFor(P.u.id,P.l.id,lg))||cardFor(P.u.id,P.l.id,lg);
    if(html){var anchor=cv.querySelector(".cv-list");if(anchor)anchor.insertAdjacentHTML("beforebegin",html.replace('class="pp-card"','class="pp-card pp-cv"'));else cv.insertAdjacentHTML("beforeend",html.replace('class="pp-card"','class="pp-card pp-cv"'))}}}catch(e){console.error("path card",e)}return res}}
try{QCACHE={};LPC={}}catch(e){}
function done(u,l){try{return !!S.lessons[u.id+"/"+l.id]}catch(e){return false}}
function viewCourseMap(a,p){var r=p&&p[1],F=FLATS[r];if(!F){go("/");return}try{if(typeof qUse==="function")qUse(r)}catch(e){}
  var lg=ui(),w=W[lg],us=QRAW[r],dn=F.filter(function(f){return done(f.u,f.l)}).length,nx=F.filter(function(f){return !done(f.u,f.l)})[0],m=QMETA[r]||{};
  try{el("tbTitle").textContent=w.map+" · "+tr(m.name,lg)}catch(e){}
  a.innerHTML='<div class="crumb"><a href="#/realm/'+r+'">'+esc2(tr(m.place||m.name,lg))+'</a> › '+w.map+'</div>'+
   '<section class="pp-hero"><div><span class="eyebrow">'+ic(m.icon||"mapq")+' '+esc2(tr(m.name,lg))+'</span><h1>'+w.map+'</h1><p>'+esc2(tr(m.tag,lg))+'</p>'+
   '<div class="pp-stats"><span><b>'+us.length+'</b>'+T3("units","разделов","boʻlim")+'</span><span><b>'+F.length+'</b>'+T3("lessons","уроков","dars")+'</span><span><b>'+dn+'</b>'+T3("done","пройдено","oʻtildi")+'</span></div>'+
   (nx?'<button class="btn pri" onclick="go(\'/lesson/'+nx.u.id+'/'+nx.l.id+'\')">'+ic("play")+(dn?T3("Continue: ","Продолжить: ","Davom etish: "):T3("Start: ","Начать: ","Boshlash: "))+esc2(tr(nx.l.t,lg))+'</button>':'')+'</div></section>'+
   '<ol class="pp-stages">'+us.map(function(u,i){var ld=u.lessons.filter(function(l){return done(u,l)}).length;
     return '<li class="pp-st"><div class="pp-st-h"><span class="pp-num">'+(i+1)+'</span><div><h2>'+esc2(tr(u.title,lg))+'</h2><p>'+esc2(tr(u.tag,lg))+'</p></div><span class="pp-st-p">'+ld+' / '+u.lessons.length+'</span></div>'+
      '<div class="pp-units"><div class="pp-u" style="padding:6px 0"><ol class="pp-ls">'+u.lessons.map(function(l){return '<li class="'+(done(u,l)?"on":"")+'"><a href="#/lesson/'+u.id+'/'+l.id+'">'+(done(u,l)?ic("check"):'<i></i>')+'<span>'+esc2(tr(l.t,lg))+'</span></a></li>'}).join("")+'</ol><a class="btn sm" href="#/unit/'+u.id+'">'+T3("Open unit","Открыть раздел","Boʻlimni ochish")+'</a></div></div></li>'}).join("")+'</ol>'}
window.viewCourseMap=viewCourseMap;
UROUTES.coursemap=[function(a,p){viewCourseMap(a,p)},tri("Course map","Карта курса","Kurs xaritasi")];if(typeof QGENERIC!=="undefined")QGENERIC.coursemap=1;
if(typeof viewRealm==="function"){var _vrCM=viewRealm;viewRealm=function(a,r){var res=_vrCM.apply(this,arguments);if(FLATS[r]){try{var row=a.querySelector(".q-rh-txt .row");if(row&&!row.querySelector(".pp-open")){var b=document.createElement("button");b.className="btn pp-open";b.innerHTML=ic("mapq")+T3("Course map","Карта курса","Kurs xaritasi");b.onclick=function(){go("/coursemap/"+r)};row.insertBefore(b,row.children[1]||null)}}catch(e){console.error("coursemap",e)}}return res}}
})();
