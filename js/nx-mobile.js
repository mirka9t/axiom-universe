/* =====================================================================
   AXIOM — the phone app shell
   On phones (≤ 900 px wide) AXIOM should feel like an app, not a web page:
   · it opens on Today; the star map is one tap away (More → AXIOM Universe);
   · the same bottom bar on every page — Today · Learn · Practice · Axi ·
     More. (Each subject used to swap in its own bar, which was confusing.)
   · Axi lives in that bar instead of floating over the content;
   · the top bar keeps back, the page title, help and tools; the menu
     button and the theme switch move to More and Settings;
   · nothing slides while you scroll and the page doesn't bounce;
   · text fields use 16 px text, so iPhone Safari doesn't zoom in on tap.
   Loaded just before start.js, so it can choose the first page.
   ===================================================================== */
(function(){
var MQ=window.matchMedia?matchMedia("(max-width:900px)"):null;
function phone(){return !!(MQ&&MQ.matches)}
var root=document.documentElement;root.classList.toggle("ax-phone",phone());

/* 1 — phones start on Today (the router would otherwise jump to the star map) */
if(phone()&&typeof QBOOT!=="undefined"&&!QBOOT&&(!location.hash||location.hash==="#"||location.hash==="#/"))QBOOT=1;

/* 2 — one bottom bar for every page */
var TAB={
 today:[T3("Today","Сегодня","Bugun"),"home"],
 learn:[T3("Learn","Учёба","Oʻqish"),"bookOpen"],
 practice:[T3("Practice","Практика","Mashq"),"target"],
 axi:["Axi",""],
 more:[T3("More","Ещё","Yana"),"grid"]};
function realm(){return typeof QCUR!=="undefined"&&QCUR?QCUR:"math"}
function learnHref(){var r=realm();return r!=="math"?"#/realm/"+r:"#/units"}
function current(){var h=(location.hash||"#/").replace(/^#/,"")||"/",p=h.split("/")[1]||"";
  if(document.body.classList.contains("chat-on"))return "axi";
  if(h==="/")return "today";
  if(/^(units|unit|lesson|realm|textbook|textbooks|coursemap|cards|quiz|boss|cert|reads|read|journey|plan|study|psypath|psydict|formulas|sheet|notebook)$/.test(p))return "learn";
  if(/^(revise|review|review-run|srs|forever|qb|bank|mock|drill|daily|run|practice|diagnostic|week)$/.test(p))return "practice";
  return "";}
function bar(){var tb=el("tabbar");if(!tb||!phone())return;var cur=current();
  /* labels follow the interface language each time */
  TAB.today[0]=T3("Today","Сегодня","Bugun");TAB.learn[0]=T3("Learn","Учёба","Oʻqish");TAB.practice[0]=T3("Practice","Практика","Mashq");TAB.more[0]=T3("More","Ещё","Yana");
  var face=typeof AXI==="function"?AXI(cur==="axi"?"cheer":"happy",30,""):"";
  tb.innerHTML=
    '<a href="#/" data-t="today"'+(cur==="today"?' class="on" aria-current="page"':'')+'>'+ic(TAB.today[1])+'<span>'+TAB.today[0]+'</span></a>'+
    '<a href="'+learnHref()+'" data-t="learn"'+(cur==="learn"?' class="on" aria-current="page"':'')+'>'+ic(TAB.learn[1])+'<span>'+TAB.learn[0]+'</span></a>'+
    '<button type="button" data-t="axi" class="mt-axi'+(cur==="axi"?" on":"")+'" aria-label="'+T3("Ask Axi","Спросить Акси","Axidan soʻrash")+'"><span class="mt-face">'+face+'</span><span>Axi</span></button>'+
    '<a href="#/revise" data-t="practice"'+(cur==="practice"?' class="on" aria-current="page"':'')+'>'+ic(TAB.practice[1])+'<span>'+TAB.practice[0]+'</span></a>'+
    '<button type="button" data-t="more">'+ic(TAB.more[1])+'<span>'+TAB.more[0]+'</span></button>';
  tb.classList.add("mt-bar");
  tb.querySelector('[data-t="axi"]').onclick=function(){try{if(window.AXC&&AXC.open)chatClose();else chatOpen()}catch(e){}setTimeout(bar,260)};
  tb.querySelector('[data-t="more"]').onclick=function(){var b=document.body;
    /* the star map hides the page shell (and the menu inside it): go to Today first, then open the menu */
    if(b.classList.contains("q-hubon")||b.classList.contains("u-on")){try{go("/")}catch(e){}setTimeout(function(){try{moreSheet()}catch(e){}},420)}
    else{try{moreSheet()}catch(e){}}};}
/* the bar sits outside the page shell, so it can also show above the full-screen star map */
(function(){var tb=el("tabbar");if(tb&&tb.parentNode!==document.body)document.body.appendChild(tb)})();
window.axMobileBar=bar;
/* 3 — the star map (every subject) is listed in the menu, so phones can always get back to it */
try{var WL="All subjects · star map";if(typeof RU!=="undefined")RU[WL]="Все предметы · карта звёзд";if(typeof UZ!=="undefined")UZ[WL]="Barcha fanlar · yulduz xaritasi";
  if(typeof NAV!=="undefined"&&!NAV.some(function(x){return x[0]==="/world"}))NAV.splice(1,0,["/world",WL,"orbit"]);
  if(typeof SIMPLE_NAV!=="undefined"&&SIMPLE_NAV.indexOf("/world")<0)SIMPLE_NAV.splice(1,0,"/world");if(typeof navInit==="function")navInit()}catch(e){}
if(typeof navInit==="function"){var _ni=navInit;navInit=function(){var r=_ni.apply(this,arguments);try{bar()}catch(e){}return r}}
window.addEventListener("hashchange",function(){setTimeout(bar,0)});
if(typeof chatOpen==="function"){var _co=chatOpen;chatOpen=function(){var r=_co.apply(this,arguments);setTimeout(bar,30);return r}}
if(typeof chatClose==="function"){var _cc=chatClose;chatClose=function(){var r=_cc.apply(this,arguments);setTimeout(bar,240);return r}}
if(MQ){var onMQ=function(){root.classList.toggle("ax-phone",phone());if(phone())bar();else try{navInit()}catch(e){}};if(MQ.addEventListener)MQ.addEventListener("change",onMQ);else if(MQ.addListener)MQ.addListener(onMQ)}
setTimeout(bar,0);
})();
