/* =====================================================================
   AXIOM — easier reading in lessons
   An "Aa" button next to the existing "Ask Axi" chips on every lesson
   page cycles three reading sizes (100%, 112%, 125%). The choice is saved
   with the learner's progress (S.ui.lpZoom), so it follows them to other
   devices when accounts are switched on.
   ===================================================================== */
(function(){
if(typeof lpShow!=="function")return;
var ZOOMS=[1,1.12,1.25];
function zoom(){var z=(S.ui&&S.ui.lpZoom)||1;var st=el("plStage");if(st)st.style.setProperty("--lp-zoom",z)}
function btn(){var lab=T3("Text size","Размер текста","Matn oʻlchami");return '<button type="button" class="axc-chip lp-zoom" title="'+lab+'" aria-label="'+lab+'">Aa</button>'}
var _ls=lpShow;lpShow=function(){var r=_ls.apply(this,arguments);try{zoom();var st=el("plStage");if(!st||st.querySelector(".lp-zoom"))return r;
  var rowEl=st.querySelector(".lx-ask-row");if(rowEl)rowEl.insertAdjacentHTML("beforeend",btn());else return r;
  var z=st.querySelector(".lp-zoom");z.onclick=function(){S.ui=S.ui||{};var i=ZOOMS.indexOf((S.ui.lpZoom)||1);S.ui.lpZoom=ZOOMS[(i+1)%ZOOMS.length];saveS();zoom();
    try{toast(T3("Text size: ","Размер текста: ","Matn oʻlchami: ")+Math.round(S.ui.lpZoom*100)+"%")}catch(e){}}}catch(e){console.error("clarity",e)}return r};
/* Uzbek words like "Oʻzbekiston" begin with a letter + ʻ. A CSS drop cap takes only the "O", which splits the word,
   so the pair is wrapped in a span that is styled as the drop cap instead. */
function dropCaps(root){var r=root&&root.querySelectorAll?root:document;r.querySelectorAll(".rd-body>p:first-of-type:not(.dcx),.lesson>p:first-of-type:not(.dcx)").forEach(function(p){p.classList.add("dcx");var n=p.firstChild;if(!n||n.nodeType!==3)return;var m=/^(\s*)([A-Za-z][\u02BB\u02BC])/.exec(n.nodeValue);if(!m)return;var sp=document.createElement("span");sp.className="dcap";sp.textContent=m[2];n.nodeValue=n.nodeValue.slice(m[0].length);p.insertBefore(sp,n);p.classList.add("dc2")})}
if(typeof fastObserve==="function")fastObserve(function(n){if(n.querySelector&&(n.matches(".rd-body,.lesson")||n.querySelector(".rd-body,.lesson")))dropCaps(n.parentNode||n)});
})();
