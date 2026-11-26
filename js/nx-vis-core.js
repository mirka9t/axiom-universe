/* =====================================================================
   AXIOM NEXUS — living illustrations (core)
   Lessons can now contain small interactive simulations: drag a slider
   and watch the physics, chemistry, biology or psychology respond.
   A lesson only needs <div class="nxv nxv-fig" data-v="ID"></div>;
   this file turns it into the widget, starts animation only while it's
   on screen, follows the light/dark theme and the motion settings, and
   counts it toward the "Lab explorer" achievement.
   Widgets live in nx-vis-sci.js, nx-vis-mind.js and nx-vis-tech.js;
   nx-lessons.js decides which lesson shows which widget.
   ===================================================================== */
var NXV={};
function nxvDef(id,o){NXV[id]=o}
function nxvCol(){var dark=document.documentElement.getAttribute("data-theme")!=="light";
  return {dark:dark,bg:dark?"#0a0f20":"#f3f5fc",panel:dark?"#121a33":"#ffffff",ink:dark?"#e8ecf8":"#1b2235",ink2:dark?"#9aa6c4":"#5a637b",grid:dark?"rgba(160,180,255,.13)":"rgba(40,60,120,.11)",axis:dark?"rgba(200,210,255,.45)":"rgba(30,40,80,.45)",
    a:"#7f9cff",b:"#ff7ab6",c:"#3fd6a0",d:"#ffc94d",e:"#ff8a4d",f:"#c58bff",red:"#ff5e72",blue:"#4fa8ff",grn:"#3fd68f"}}
/* a crisp, responsive canvas */
function nxvCanvas(host,ratio,maxH){var c=document.createElement("canvas");c.className="nxv-cv";host.appendChild(c);var o={cv:c,g:c.getContext("2d"),w:0,h:0};
  function rs(){var w=Math.max(260,host.clientWidth||600),h=Math.min(maxH||420,Math.round(w*(ratio||.5))),d=Math.min(window.devicePixelRatio||1,2);c.width=w*d;c.height=h*d;c.style.height=h+"px";o.w=w;o.h=h;o.g.setTransform(d,0,0,d,0,0);if(o.onresize)o.onresize()}
  rs();var lw=host.clientWidth,ro=window.ResizeObserver?new ResizeObserver(function(){var w=host.clientWidth;if(w===lw)return;lw=w;requestAnimationFrame(rs)}):null;if(ro)ro.observe(host);o.rs=rs;return o}
/* animation that runs only while visible (and never with reduced motion unless the widget asks) */
function nxvLoop(el,fn,always){var vis=false,raf=0,last=0;var io=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf){last=0;raf=requestAnimationFrame(tick)}},{threshold:.05});io.observe(el);
  function tick(t){raf=0;if(!el.isConnected){io.disconnect();return}if(!vis)return;var dt=last?Math.min(.05,(t-last)/1000):0;last=t;if(!(NX.rm()&&!always)||dt===0)fn(dt,t);else fn(0,t);raf=requestAnimationFrame(tick)}
  return {kick:function(){if(!raf&&vis){last=0;raf=requestAnimationFrame(tick)}}}}
function nxvRow(host,cls){var r=document.createElement("div");r.className="nxv-row "+(cls||"");host.appendChild(r);return r}
function nxvSlider(host,label,min,max,step,val,fmt,on){var w=document.createElement("label");w.className="nxv-sl";w.innerHTML='<span>'+label+' <b></b></span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'">';host.appendChild(w);
  var inp=w.querySelector("input"),b=w.querySelector("b");function upd(){var v=+inp.value;b.textContent=fmt?fmt(v):v;if(on)on(v)}inp.addEventListener("input",upd);b.textContent=fmt?fmt(val):val;return {get:function(){return +inp.value},set:function(v){inp.value=v;upd()},el:inp}}
function nxvBtn(host,label,icon,on,cls){var b=document.createElement("button");b.type="button";b.className="btn sm "+(cls||"");b.innerHTML=(icon?ic(icon):"")+'<span>'+label+'</span>';b.onclick=on;host.appendChild(b);return b}
function nxvSeg(host,opts,cur,on){var s=document.createElement("div");s.className="seg nxv-seg";s.innerHTML=opts.map(function(o){return '<button type="button" data-v="'+o[0]+'" class="'+(o[0]===cur?"on":"")+'">'+o[1]+'</button>'}).join("");host.appendChild(s);
  s.querySelectorAll("button").forEach(function(b){b.onclick=function(){s.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});on(b.getAttribute("data-v"))}});return s}
function nxvOut(host,cls){var d=document.createElement("div");d.className="nxv-out "+(cls||"");host.appendChild(d);return d}
function nxvArrow(g,x1,y1,x2,y2,col,w,label){var a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<2)return;g.strokeStyle=col;g.fillStyle=col;g.lineWidth=w||3;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2-Math.cos(a)*8,y2-Math.sin(a)*8);g.stroke();
  g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-Math.cos(a-.45)*12,y2-Math.sin(a-.45)*12);g.lineTo(x2-Math.cos(a+.45)*12,y2-Math.sin(a+.45)*12);g.closePath();g.fill();
  if(label){g.font="700 12px Figtree,system-ui,sans-serif";g.textAlign="center";g.fillText(label,x2+Math.cos(a)*14,y2+Math.sin(a)*14+4)}}
function nxvText(g,s,x,y,col,size,align,wt){g.fillStyle=col;g.font=(wt||600)+" "+(size||12)+"px Figtree,system-ui,sans-serif";g.textAlign=align||"left";g.fillText(s,x,y)}
function nxvRR(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function nxvFmt(v,d){return (Math.round(v*Math.pow(10,d||0))/Math.pow(10,d||0)).toString().replace("-","−")}
/* turning placeholders into widgets */
function nxvHydrate(root){if(!root||!root.querySelectorAll)return;var L=[].slice.call(root.querySelectorAll(".nxv[data-v]:not(.nxv-on)"));if(root.matches&&root.matches(".nxv[data-v]:not(.nxv-on)"))L.push(root);
  L.forEach(function(el){var id=el.getAttribute("data-v"),W=NXV[id];if(!W){el.style.display="none";return}el.classList.add("nxv-on");
    el.innerHTML='<div class="nxv-h"><span class="nxv-ic">'+ic(W.icon||"sparkles")+'</span><b>'+esc(T(W.t))+'</b><span class="nxv-tag">'+T3("Try it","Попробуй","Sinab koʻr")+'</span></div><div class="nxv-stage"></div>'+(W.d?'<p class="nxv-cap">'+ic("eye")+'<span>'+esc(T(W.d))+'</span></p>':'');
    var st=el.querySelector(".nxv-stage");try{W.init(st,el)}catch(e){console.error("nxv "+id,e);st.innerHTML='<p class="muted">'+T3("This illustration couldn't start on this device.","Иллюстрация не запустилась на этом устройстве.","Bu rasm ushbu qurilmada ishga tushmadi.")+'</p>'}
    el.addEventListener("pointerdown",function(){NX.emit("sim",id)},{once:true})})}
fastObserve(function(n){nxvHydrate(n)});
/* the theme changes → redraw static widgets */
new MutationObserver(function(){document.querySelectorAll(".nxv-on").forEach(function(el){if(el.__redraw)try{el.__redraw()}catch(e){}})}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
