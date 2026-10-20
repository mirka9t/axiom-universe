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
