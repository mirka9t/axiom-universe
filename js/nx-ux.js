/* =====================================================================
   AXIOM NEXUS — small layout fixes
   On phones the universe's top bar wraps onto several rows, so the
   system title is placed just below it instead of under the S·M·A·R·T
   switcher. Re-measured whenever the title is redrawn or the window
   changes size.
   ===================================================================== */
function nxUvHead(){var t=document.querySelector(".uv-top"),h=document.querySelector(".uv-head");if(!t||!h)return;
  if(window.innerWidth<=720){var b=t.getBoundingClientRect().bottom;if(b>0)h.style.top=Math.round(b+8)+"px"}else h.style.top=""}
fastObserve(function(n){if(!n.querySelector)return;if((n.matches&&n.matches(".uv-head,.uv-top"))||n.querySelector(".uv-head,.uv-top"))nxUvHead()});
NX.on("route",function(p){if(p[0]==="world")[60,400,1200].forEach(function(ms){setTimeout(nxUvHead,ms)})});
window.addEventListener("resize",function(){clearTimeout(nxUvHead._t);nxUvHead._t=setTimeout(nxUvHead,120)});

/* Unit pages: subtopic chips show what a lesson teaches, so the generic
   textbook headings (Summary, Think it through…) are left out, and long
   lists show the first six plus "+N more". */
(function(){var GEN=/^(See it in action|Посмотри в действии|Amalda koʻr|Summary|Итоги|Xulosa|Think it through|Подумай|Oʻylab koʻr|Check your understanding|Проверь себя|Oʻzingni tekshir|Key terms|Ключевые термины|Asosiy atamalar|Solved problems|Copybook notes|Copybook: worked examples)$/;
  var _st=subtopics;subtopics=function(l){return _st(l).filter(function(s){return !GEN.test(s.trim())})};
  function cap(box){if(box.dataset.cap)return;box.dataset.cap=1;var sp=box.children,n=sp.length-6;if(n<2)return;
    for(var i=6;i<sp.length;i++)sp[i].hidden=true;box.insertAdjacentHTML("beforeend",'<span class="pn-more">+'+n+" "+T3("more","ещё","yana")+"</span>")}
  fastObserve(function(n){if(!n.querySelectorAll)return;if(n.matches&&n.matches(".pn-sub"))cap(n);n.querySelectorAll(".pn-sub").forEach(cap)})})();
