/* =====================================================================
   AXIOM — Axi in 3D, depth and parallax
   · Axi gains volume: soft light from the top left, shade underneath,
     glossy eyes, a highlight on her head and a shadow on the ground.
     These are overlay layers, so skins and shop accessories (which
     recolour the base shapes) keep working.
   · Her eyes follow your pointer (or your last tap), and she tilts a
     little toward it.
   · Cards tilt in 3D under the mouse; subject pages get layered
     parallax as you scroll.
   Everything respects "reduce motion" and is skipped on touch-only
   screens where it would only cost battery.
   ===================================================================== */
(function(){
if(typeof AXI!=="function")return;
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,
    FINE=window.matchMedia&&matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------------- volumetric Axi ---------------- */
var DEFS='<radialGradient id="ax3dHead" cx="38%" cy="28%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".82" stop-color="#5a1f3f" stop-opacity=".12"/><stop offset="1" stop-color="#3a0f2a" stop-opacity=".26"/></radialGradient>'+
 '<radialGradient id="ax3dBody" cx="40%" cy="22%" r="85%"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a0f2a" stop-opacity=".28"/></radialGradient>'+
 '<radialGradient id="ax3dGround" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#1a0d2a" stop-opacity=".34"/><stop offset="1" stop-color="#1a0d2a" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="ax3dIris" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#8f7dff" stop-opacity=".75"/><stop offset="1" stop-color="#8f7dff" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="ax3dRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#ffd6ea" stop-opacity=".55"/></linearGradient>';
var HEAD='<ellipse cx="100" cy="90" rx="62" ry="50" fill="#ffc4dc"/>',BODY='<ellipse cx="100" cy="150" rx="46" ry="36" fill="#ffb3d1"/>';
function deepen(svg){if(typeof svg!=="string"||svg.indexOf('class="axi ')<0||svg.indexOf("ax3d-on")>-1)return svg;
  svg=svg.replace('<svg class="axi ','<svg class="axi ax3d-on ').replace("</defs>",DEFS+"</defs>");
  svg=svg.replace('<path class="axi-tail"','<ellipse class="ax3d" cx="100" cy="192" rx="54" ry="7" fill="url(#ax3dGround)"/><path class="axi-tail"');
  svg=svg.replace(BODY,BODY+'<ellipse class="ax3d" cx="100" cy="150" rx="46" ry="36" fill="url(#ax3dBody)"/>');
  svg=svg.replace(HEAD,HEAD+'<ellipse class="ax3d" cx="100" cy="90" rx="62" ry="50" fill="url(#ax3dHead)"/><ellipse class="ax3d" cx="100" cy="90" rx="62" ry="50" fill="url(#ax3dRim)"/><ellipse class="ax3d" cx="76" cy="60" rx="24" ry="10" fill="#fff" opacity=".34" transform="rotate(-16 76 60)"/><ellipse class="ax3d" cx="120" cy="56" rx="9" ry="4" fill="#fff" opacity=".22" transform="rotate(12 120 56)"/>');
  /* glossy eyes: a soft violet glow low in each eye and a second sparkle */
  svg=svg.replace(/<ellipse cx="(78|122)" cy="(\d+)" rx="9" ry="10" fill="#2b2340"\/>/g,function(m,x,y){x=+x;y=+y;return m+'<ellipse class="ax3d" cx="'+x+'" cy="'+(y+3)+'" rx="7" ry="6" fill="url(#ax3dIris)"/><circle class="ax3d" cx="'+(x-3.5)+'" cy="'+(y+5)+'" r="1.4" fill="#fff" opacity=".8"/>'});
  return svg}
var _AXI3=AXI;AXI=function(){return deepen(_AXI3.apply(this,arguments))};window.AXI=AXI;
/* Axi pictures already on the page when this file loads */
function upgradeAll(root){(root||document).querySelectorAll&&(root||document).querySelectorAll("svg.axi:not(.ax3d-on)").forEach(function(s){try{var h=deepen(s.outerHTML);if(h!==s.outerHTML){var t=document.createElement("div");t.innerHTML=h;var n=t.firstChild;if(n){n.style.cssText=s.style.cssText;s.replaceWith(n)}}}catch(e){}})}
if(document.readyState!=="loading")upgradeAll();else document.addEventListener("DOMContentLoaded",function(){upgradeAll()});

/* ---------------- eyes follow the pointer ---------------- */
var P={x:innerWidth/2,y:innerHeight*.35,raf:0,moved:false};
function track(){P.raf=0;var list=document.querySelectorAll("svg.axi"),n=0;
  for(var i=0;i<list.length&&n<12;i++){var s=list[i],r=s.getBoundingClientRect();if(r.width<16||r.bottom<0||r.top>innerHeight)continue;n++;
    var cx=r.left+r.width/2,cy=r.top+r.height*.42,dx=P.x-cx,dy=P.y-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/260),ex=dx/d*k,ey=dy/d*k,eyes=s.querySelector(".axi-eyes");
    if(eyes)eyes.style.translate=(ex*3.4).toFixed(2)+"px "+(ey*2.6).toFixed(2)+"px";
    if(FINE&&!s.closest(".axc-msgs,.axm-av"))s.style.rotate=(ex*3).toFixed(2)+"deg"}}
function onMove(x,y){P.x=x;P.y=y;if(!P.raf)P.raf=requestAnimationFrame(track)}
if(!RM){window.addEventListener("pointermove",function(e){onMove(e.clientX,e.clientY)},{passive:true});
  window.addEventListener("pointerdown",function(e){onMove(e.clientX,e.clientY)},{passive:true});
  window.addEventListener("scroll",function(){if(!P.raf)P.raf=requestAnimationFrame(track)},{passive:true})}

/* ---------------- 3D tilt for cards (mouse only) ---------------- */
var TILT=".rd-card,.q-bcard,.q-res,.uv-card,.nxh-card,.hm-card,.pp-st,.ush-item,.tb-book";
if(FINE&&!RM){var cur=null;
  document.addEventListener("pointermove",function(e){var c=e.target&&e.target.closest?e.target.closest(TILT):null;
    if(cur&&cur!==c){cur.style.removeProperty("--tx");cur.style.removeProperty("--ty");cur.classList.remove("ax-tilting");cur=null}
    if(!c)return;cur=c;var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    c.classList.add("ax-tilting");c.style.setProperty("--tx",(px*7).toFixed(2)+"deg");c.style.setProperty("--ty",(-py*7).toFixed(2)+"deg");c.style.setProperty("--gx",((px+.5)*100).toFixed(1)+"%");c.style.setProperty("--gy",((py+.5)*100).toFixed(1)+"%")},{passive:true});
  document.addEventListener("pointerleave",function(){if(cur){cur.classList.remove("ax-tilting");cur=null}},{passive:true})}

/* ---------------- scroll parallax on hero areas ---------------- */
var SY={raf:0};
function para(){SY.raf=0;var y=window.scrollY||document.documentElement.scrollTop||0;document.documentElement.style.setProperty("--ax-sy",Math.min(y,900).toFixed(0))}
/* phones: nothing slides while you scroll — parallax is for desktop mice only */
if(!RM&&FINE){window.addEventListener("scroll",function(){if(!SY.raf)SY.raf=requestAnimationFrame(para)},{passive:true});para()}
})();
