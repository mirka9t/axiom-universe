/* =====================================================================
   AXIOM UNIVERSE — the home screen
   You float in deep space. In the middle of the current star system
   Axilotti shines like a sun and the subjects circle her as planets on
   their own orbits (inner ones faster, like real planets). Far away the
   other four systems turn slowly with dozens of small planets; hover one
   to read its name, click it and Axilotti flies there while the camera
   follows her across the galaxy. The Star map shows every system and
   planet at once.
   One canvas draws the deep sky; the current system is real buttons, so
   it stays crisp, clickable and keyboard-friendly.
   ===================================================================== */
var QH={on:false,introOk:0};
var UV={sys:1,raf:0,T:0,last:0,ts:1,tsT:1,hover:null,sel:null,busy:false,cv:null,cx:null,dpr:1,G:null,P:[],mx:0,my:0,pmx:0,pmy:0,bgHover:-1,fly:null,stars:null,neb:null,nebPrev:null,nebA:1,micro:null,shoot:null,sph:{},glow:{},alphaSys:{},rm:false,ptr:"mouse"};
function uvRM(){return (window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)||S.qworld==="still"}
function qHubHide(){if(!QH.on)return;QH.on=false;document.body.classList.remove("q-hubon","u-on");var h=el("qHub");if(h){h.classList.add("out");setTimeout(function(){if(!QH.on&&h.parentNode)h.remove()},380)}cancelAnimationFrame(UV.raf);UV.raf=0;window.removeEventListener("resize",uvResize)}

/* ---------------- geometry & layout ---------------- */
function uvGeom(){var W=innerWidth,H=innerHeight,mob=W<720;return {W:W,H:H,mob:mob,cx:W/2,cy:mob?H*.53:H*.57,R:mob?Math.min(W*.44,H*.29):Math.min(W*.33,H*.5,540),tilt:mob?.74:.46,pb:mob?54:Math.max(68,Math.min(108,W*.068)),bg:mob?.19:.2}}
var USLOT={d:[[.86,.27],[.88,.81],[.12,.81],[.14,.27]],m:[[.83,.17],[.84,.83],[.16,.83],[.17,.17]]};
function uvSlot(off,G){var s=(G.mob?USLOT.m:USLOT.d)[off-1];return [s[0]*G.W,s[1]*G.H]}
function uvLay(si){var sys=USYS[si],ps=uPlanets(sys),n=ps.length,nc=ps.filter(function(p){return !ULABS[p]}).length,cs=nc>=4?.84:nc===3?.92:1;return ps.map(function(p,i){var f=n===1?1:.56+.44*i/(n-1),lab=!!ULABS[p];return {p:p,f:f,ph:i*6.28318/n+si*.9,w:.075*(1.06-.06*(n>1?i/(n-1):0)),sz:lab?.6:cs,lab:lab}})}
/* where every system sits on screen when system `cur` is the focus */
function uvPlace(cur,G){var out=[];for(var j=0;j<USYS.length;j++){var off=(j-cur+USYS.length)%USYS.length;if(!off)out.push({x:G.cx,y:G.cy,s:1});else{var p=uvSlot(off,G);out.push({x:p[0],y:p[1],s:G.bg})}}return out}
function uvTheta(o){return o.ph+o.w*UV.T}

/* ---------------- sprites (drawn once, reused every frame) ---------------- */
function uvHex(h,a){h=String(h).replace("#","");var n=parseInt(h,16);return "rgba("+(n>>16&255)+","+(n>>8&255)+","+(n&255)+","+a+")"}
function uvMix(h1,h2,t){var a=parseInt(h1.slice(1),16),b=parseInt(h2.slice(1),16),r=Math.round((a>>16&255)*(1-t)+(b>>16&255)*t),g=Math.round((a>>8&255)*(1-t)+(b>>8&255)*t),bl=Math.round((a&255)*(1-t)+(b&255)*t);return "#"+((1<<24)+(r<<16)+(g<<8)+bl).toString(16).slice(1)}
function uvSph(c1,c3){var k=c1+c3;if(UV.sph[k])return UV.sph[k];var cv=document.createElement("canvas");cv.width=cv.height=96;var g=cv.getContext("2d");
  var gr=g.createRadialGradient(34,38,4,48,48,46);gr.addColorStop(0,uvMix(c1,"#ffffff",.55));gr.addColorStop(.45,c1);gr.addColorStop(1,c3);g.fillStyle=gr;g.beginPath();g.arc(48,48,44,0,6.2832);g.fill();
  g.globalAlpha=.18;g.fillStyle="#fff";for(var i=0;i<5;i++){g.beginPath();g.ellipse(48,24+i*12,40,3,0,0,6.2832);g.fill()}g.globalAlpha=1;
  var sh=g.createLinearGradient(28,0,96,0);sh.addColorStop(0,"rgba(0,0,0,0)");sh.addColorStop(.45,"rgba(0,0,0,.18)");sh.addColorStop(1,"rgba(0,0,0,.82)");g.fillStyle=sh;g.beginPath();g.arc(48,48,44,0,6.2832);g.fill();
  g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=2;g.beginPath();g.arc(48,48,43,2.3,4.0);g.stroke();return (UV.sph[k]=cv)}
function uvGlow(c){if(UV.glow[c])return UV.glow[c];var cv=document.createElement("canvas");cv.width=cv.height=160;var g=cv.getContext("2d"),gr=g.createRadialGradient(80,80,0,80,80,80);
  gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.12,uvHex(c,.95));gr.addColorStop(.35,uvHex(c,.35));gr.addColorStop(1,uvHex(c,0));g.fillStyle=gr;g.fillRect(0,0,160,160);return (UV.glow[c]=cv)}
function uvStars(G){var L=[];for(var k=0;k<3;k++){var cv=document.createElement("canvas"),w=Math.ceil(G.W+160),h=Math.ceil(G.H+160);cv.width=w*UV.dpr;cv.height=h*UV.dpr;var g=cv.getContext("2d");g.scale(UV.dpr,UV.dpr);
    var n=Math.round(w*h/(k===0?2600:k===1?6500:16000));for(var i=0;i<n;i++){var x=Math.random()*w,y=Math.random()*h,r=k===0?Math.random()*.8+.3:k===1?Math.random()*1+.6:Math.random()*1.4+1;
      /* a soft milky band across the sky */
      var band=Math.abs((y/h-.15)-(x/w)*.55);if(k===0&&band>.18&&Math.random()<.55)continue;
      var col=Math.random()<.12?"#ffd9b0":Math.random()<.18?"#b9d4ff":"#ffffff";g.globalAlpha=k===0?.35+Math.random()*.5:.55+Math.random()*.45;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,6.2832);g.fill();
      if(k===2&&Math.random()<.4){g.globalAlpha=.25;g.fillRect(x-r*3,y-.3,r*6,.6);g.fillRect(x-.3,y-r*3,.6,r*6)}}L.push(cv)}return L}
function uvNebula(G,si){var s=USYS[si],cv=document.createElement("canvas"),w=Math.ceil(G.W/3),h=Math.ceil(G.H/3);cv.width=w;cv.height=h;var g=cv.getContext("2d");
  g.fillStyle="#04050f";g.fillRect(0,0,w,h);var blobs=[[.2,.25,.55,s.c1,.20],[.82,.3,.5,s.c2,.16],[.55,.85,.65,"#5b3cc4",.14],[.1,.9,.45,s.c3,.35],[.95,.95,.5,"#c0397a",.10],[.5,.5,.35,s.c1,.07]];
  blobs.forEach(function(b){var gr=g.createRadialGradient(b[0]*w,b[1]*h,0,b[0]*w,b[1]*h,b[2]*Math.max(w,h));gr.addColorStop(0,uvHex(b[3],b[4]));gr.addColorStop(1,uvHex(b[3],0));g.fillStyle=gr;g.fillRect(0,0,w,h)});
  return cv}
function uvMicro(){var M=[],pal=["#ffd36b","#9fd6ff","#ff9ec7","#b8ffde","#c9b6ff","#ffb38a"];for(var i=0;i<16;i++){var n=2+Math.floor(Math.random()*3),pl=[];for(var k=0;k<n;k++)pl.push({f:.45+k*.32,ph:Math.random()*6.28,w:(.25+Math.random()*.35)/(1+k*.6),c:pal[(i+k*2)%pal.length],r:1.2+Math.random()*1.8});
    var x,y,ok=false,tries=0;while(!ok&&tries<20){x=Math.random();y=.1+Math.random()*.85;ok=Math.hypot(x-.5,(y-.56)*1.4)>.36;tries++}M.push({x:x,y:y,R:14+Math.random()*22,t:.3+Math.random()*.25,c:pal[i%pal.length],pl:pl,d:.4+Math.random()*.6})}return M}

/* ---------------- drawing ---------------- */
function uvDrawSys(g,si,X,Y,s,alpha,hl){if(alpha<=.01)return;var G=UV.G,sys=USYS[si],lay=uvLay(si),R=G.R*s,ry=G.tilt,ps=[];
  g.save();g.globalAlpha=alpha;
  lay.forEach(function(o){var th=uvTheta(o),rx=R*o.f;ps.push({o:o,th:th,x:X+Math.cos(th)*rx,y:Y+Math.sin(th)*rx*ry,d:(Math.sin(th)+1)/2});g.strokeStyle=uvHex(sys.c1,hl?.32:.16);g.lineWidth=Math.max(.6,1.2*s);g.beginPath();g.ellipse(X,Y,rx,rx*ry,0,0,6.2832);g.stroke()});
  if(s<.5){for(var k=0;k<7;k++){var f=1.12+k*.05,th2=k*1.7+UV.T*(.35/(f*f))+si,rx2=R*f;ps.push({moon:1,x:X+Math.cos(th2)*rx2,y:Y+Math.sin(th2)*rx2*ry,d:(Math.sin(th2)+1)/2,c:k%2?sys.c2:"#cfd6ff",r:Math.max(1,R*.03)})}}
  var back=ps.filter(function(p){return p.d<.5}),front=ps.filter(function(p){return p.d>=.5});
  function planet(p){if(p.moon){g.fillStyle=p.c;g.globalAlpha=alpha*(.5+p.d*.5);g.beginPath();g.arc(p.x,p.y,p.r*(.7+p.d*.6),0,6.2832);g.fill();g.globalAlpha=alpha;return}
    var m=uPlanetMeta(p.o.p),sz=G.pb*s*p.o.sz*(.74+.36*p.d)*(s<.5?1.15:1),sp=uvSph(m.c1,m.c3||"#111833"),a=Math.atan2(Y-p.y,X-p.x);
    if(s<.5){g.globalAlpha=alpha*.35;g.drawImage(uvGlow(m.c1),p.x-sz*.9,p.y-sz*.9,sz*1.8,sz*1.8);g.globalAlpha=alpha}
    g.save();g.translate(p.x,p.y);g.rotate(a+Math.PI);g.drawImage(sp,-sz/2,-sz/2,sz,sz);g.restore();
    if(URING[p.o.p]){g.strokeStyle=uvHex(m.c2,.7);g.lineWidth=Math.max(1,sz*.06);g.beginPath();g.ellipse(p.x,p.y,sz*.85,sz*.24,-.35,0,6.2832);g.stroke()}
    if(S.mastered[p.o.p]){g.strokeStyle="rgba(255,211,107,.9)";g.lineWidth=Math.max(1,sz*.05);g.beginPath();g.arc(p.x,p.y,sz*.62,0,6.2832);g.stroke()}}
  back.forEach(planet);
  var gl=R*(s<.5?.62:.5);g.globalAlpha=alpha*(hl?1:.9);g.drawImage(uvGlow(sys.star),X-gl,Y-gl,gl*2,gl*2);g.globalAlpha=alpha;
  front.forEach(planet);
  if(s<.5){var ly=Y+R*ry*1.25+16;g.font="800 "+Math.round(Math.max(12,R*.16))+"px Inter,system-ui,sans-serif";g.textAlign="center";g.fillStyle=uvHex(sys.c1,hl?1:.75);g.shadowColor=sys.c1;g.shadowBlur=hl?14:6;g.fillText(sys.id+(sys.name?"  "+T(sys.name):""),X,ly);g.shadowBlur=0;
    if(hl){g.strokeStyle=uvHex(sys.c1,.55+.35*Math.sin(UV.T*4));g.lineWidth=1.5;g.beginPath();g.ellipse(X,Y,R*1.3,R*1.3*ry+12,0,0,6.2832);g.stroke()}}
  g.restore()}
function uvFrame(now){UV.raf=requestAnimationFrame(uvFrame);if(!QH.on||document.hidden)return;var dt=Math.min(.05,(now-(UV.last||now))/1000);UV.last=now;
  UV.ts+=(UV.tsT-UV.ts)*Math.min(1,dt*5);if(!UV.rm)UV.T+=dt*UV.ts;
  var G=UV.G,g=UV.cx;if(!g)return;UV.pmx+=(UV.mx-UV.pmx)*Math.min(1,dt*3);UV.pmy+=(UV.my-UV.pmy)*Math.min(1,dt*3);
  g.setTransform(UV.dpr,0,0,UV.dpr,0,0);
  /* sky */
  if(UV.neb){g.globalAlpha=1;g.drawImage(UV.neb,0,0,G.W,G.H);if(UV.nebPrev&&UV.nebA<1){g.globalAlpha=1-UV.nebA;g.drawImage(UV.nebPrev,0,0,G.W,G.H);g.globalAlpha=1}}
  var F=UV.fly,ft=F?F.e:0,vx=F?F.vx:0,vy=F?F.vy:0;
  if(UV.stars)UV.stars.forEach(function(L,k){var f=(k+1)*(k+1)*3,ox=-80-UV.pmx*f-(F?F.cam[0]*(k+1)*.06:0),oy=-80-UV.pmy*f-(F?F.cam[1]*(k+1)*.06:0);ox=((ox%160)-160)%160;oy=((oy%160)-160)%160;g.globalAlpha=k===2?.75+.25*Math.sin(UV.T*1.3):1;g.drawImage(L,ox,oy,L.width/UV.dpr,L.height/UV.dpr)});
  g.globalAlpha=1;
  if(F&&F.sp>.05){g.strokeStyle="rgba(210,225,255,"+Math.min(.7,F.sp)+")";g.lineWidth=1.2;g.beginPath();for(var i=0;i<F.st.length;i++){var q=F.st[i],x=q[0]*G.W,y=q[1]*G.H,l=F.sp*q[2]*90;g.moveTo(x,y);g.lineTo(x-vx*l,y-vy*l)}g.stroke()}
  /* far-away little systems */
  UV.micro.forEach(function(m){var X=m.x*G.W-UV.pmx*m.d*14-(F?F.cam[0]*m.d*.08:0),Y=m.y*G.H-UV.pmy*m.d*10-(F?F.cam[1]*m.d*.08:0);g.globalAlpha=m.t;var gl=m.R*.55;g.drawImage(uvGlow(m.c),X-gl,Y-gl,gl*2,gl*2);
    m.pl.forEach(function(p){var th=p.ph+p.w*UV.T,rx=m.R*p.f,x=X+Math.cos(th)*rx,y=Y+Math.sin(th)*rx*.35,d=(Math.sin(th)+1)/2;g.globalAlpha=m.t*(.45+d*.55);g.fillStyle=p.c;g.beginPath();g.arc(x,y,p.r*(.7+d*.5),0,6.2832);g.fill()})});
  g.globalAlpha=1;
  /* shooting star */
  if(!UV.shoot&&Math.random()<.003)UV.shoot={x:Math.random()*.6+.3,y:Math.random()*.3,l:0};
  if(UV.shoot){var s0=UV.shoot;s0.l+=dt*60;var hx=s0.x*G.W-s0.l*9,hy=s0.y*G.H+s0.l*4,gr=g.createLinearGradient(hx,hy,hx+90,hy-40);gr.addColorStop(0,"rgba(255,255,255,.9)");gr.addColorStop(1,"rgba(255,255,255,0)");g.globalAlpha=Math.max(0,1-s0.l/45);g.strokeStyle=gr;g.lineWidth=1.6;g.beginPath();g.moveTo(hx,hy);g.lineTo(hx+90,hy-40);g.stroke();g.globalAlpha=1;if(s0.l>45)UV.shoot=null}
  /* the five systems */
  var pos=F?F.now:uvPlace(UV.sys,G);
  for(var j=0;j<USYS.length;j++){var P=pos[j],a=UV.alphaSys[j]===undefined?1:UV.alphaSys[j];if(!F&&j===UV.sys)continue;
    var px=P.x-(P.s<.5?UV.pmx*10:0),py=P.y-(P.s<.5?UV.pmy*8:0);P.sx=px;P.sy=py;uvDrawSys(g,j,px,py,P.s,a,j===UV.bgHover)}
  if(F&&F.trail){g.globalCompositeOperation="lighter";F.trail.forEach(function(t){t[2]-=dt*1.6;if(t[2]>0){g.globalAlpha=t[2]*.8;var r=4+t[2]*7;g.drawImage(uvGlow(F.tc),t[0]-r,t[1]-r,r*2,r*2)}});g.globalCompositeOperation="source-over";g.globalAlpha=1}
  /* the DOM planets of the current system */
  if(!F||F.landed)uvPlaceDom()}
function uvPlaceDom(){var G=UV.G;UV.P.forEach(function(e){var th=uvTheta(e.o),rx=G.R*e.o.f,x=G.cx+Math.cos(th)*rx,y=G.cy+Math.sin(th)*rx*G.tilt,d=(Math.sin(th)+1)/2,k=(.74+.36*d);
  e.x=x;e.y=y;e.b.style.transform="translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+k.toFixed(3)+")";var z=d>=.5?30:10;if(e.z!==z){e.z=z;e.b.style.zIndex=z}
  var la=Math.atan2(G.cy-y,G.cx-x)*57.2958-180;if(e.la===undefined||Math.abs(la-e.la)>2.5){e.la=la;e.sh.style.transform="rotate("+la.toFixed(1)+"deg)"}e.b.classList.toggle("back",d<.42)})}

/* ---------------- the screen ---------------- */
function uvPlanetHTML(p){var m=uPlanetMeta(p),lab=!!ULABS[p],M=lab?null:uMastery(p),look=lab?(m.kind||"moon"):(UPLOOK[p]||"rock"),done=!lab&&S.mastered[p];
  return '<button class="uv-p k-'+look+(lab?" lab":"")+(done?" gold":"")+'" data-p="'+p+'" style="--c1:'+m.c1+';--c2:'+m.c2+';--c3:'+(m.c3||"#1a1f4a")+'" aria-label="'+qEsc(T(m.name))+'">'+
    '<span class="uv-orb">'+(URING[p]?'<i class="uv-ring b"></i>':'')+'<span class="uv-sph"><i class="uv-tex"></i><i class="uv-sh"></i></span>'+(URING[p]?'<i class="uv-ring f"></i>':'')+
    (lab?'':'<svg class="uv-pr" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="47" class="on" style="stroke-dasharray:'+(295.3*M.pct/100).toFixed(1)+' 400"/></svg>')+
    '<span class="uv-ic">'+ic(m.icon)+'</span>'+(done?'<span class="uv-crown">'+ic("crownf")+'</span>':'')+'</span>'+
    '<span class="uv-lab"><b>'+esc(T(m.name))+'</b><small>'+(lab?T3("LAB","ЛАБ","LAB"):M.pct+"%")+'</small></span></button>'}
function uvBuildSys(){var G=UV.G,sys=USYS[UV.sys],box=el("uvSys");if(!box)return;var lay=uvLay(UV.sys);
  box.innerHTML='<svg class="uv-orbits" width="'+G.W+'" height="'+G.H+'">'+lay.map(function(o){var rx=G.R*o.f;return '<ellipse cx="'+G.cx+'" cy="'+G.cy+'" rx="'+rx.toFixed(1)+'" ry="'+(rx*G.tilt).toFixed(1)+'"/>'}).join("")+'</svg><div class="uv-sun" style="left:'+G.cx+'px;top:'+G.cy+'px;--sc:'+sys.star+';--c1:'+sys.c1+'"><i class="r1"></i><i class="r2"></i><i class="core"></i></div>'+lay.map(function(o){return uvPlanetHTML(o.p)}).join("");
  box.style.setProperty("--pb",G.pb+"px");UV.P=[];
  box.querySelectorAll(".uv-p").forEach(function(b,i){var e={b:b,o:lay[i],sh:b.querySelector(".uv-sh"),z:0};UV.P.push(e);b.style.setProperty("--sz",(G.pb*lay[i].sz)+"px");
    b.addEventListener("pointerenter",function(ev){UV.ptr=ev.pointerType||"mouse";if(UV.busy||UV.ptr==="touch")return;uvHover(e)});
    b.addEventListener("pointerleave",function(){if(UV.busy||UV.ptr==="touch")return;if(UV.hover===e)uvUnhover()});
    b.addEventListener("pointerdown",function(ev){UV.ptr=ev.pointerType||"mouse"});
    b.addEventListener("focus",function(){if(!UV.busy)uvHover(e)});b.addEventListener("blur",function(){if(UV.hover===e)uvUnhover()});
    b.addEventListener("click",function(ev){ev.preventDefault();if(UV.busy)return;if(UV.ptr==="touch"&&UV.sel!==e){UV.sel=e;uvHover(e,1);return}uvLand(e)})});
  var star=el("uvStar");if(star){star.style.left=G.cx+"px";star.style.top=G.cy+"px";star.style.setProperty("--sc",sys.star)}
  uvPlaceDom();uvHead()}
function uvHead(){var sys=USYS[UV.sys],h=el("uvHead"),ps=uPlanets(sys);if(h){h.style.setProperty("--c1",sys.c1);h.innerHTML='<span class="uvh-l">'+sys.id+'</span><div><b>'+esc(T(sys.full))+'</b><small>'+esc(T(sys.tag))+'</small></div>';h.classList.remove("in");void h.offsetWidth;h.classList.add("in")}
  document.querySelectorAll(".uv-smart button").forEach(function(b,i){b.classList.toggle("on",i===UV.sys)});document.body.style.setProperty("--usys",sys.c1)}
function uvTopHTML(){var lv=level();return '<header class="uv-top"><div class="uv-brand" onclick="uvTour(1)" title="'+qEsc(T3("What is this?","Что это?","Bu nima?"))+'">'+AXLOGO+'<div><b>AXIOM</b><small>'+T3("Universe of knowledge","Вселенная знаний","Bilimlar koinoti")+'</small></div></div>'+
  '<nav class="uv-smart" aria-label="'+qEsc(T3("Star systems","Звёздные системы","Yulduz tizimlari"))+'">'+USYS.map(function(s,i){return '<button style="--c:'+s.c1+'" onclick="uvFly('+i+')" title="'+qEsc(T(s.full))+'"><b>'+s.id+'</b><span>'+esc(T(s.name))+'</span></button>'}).join("")+'</nav><div class="uv-sp"></div>'+
  '<a class="uv-chip fire" id="uStreak" href="#/streak" title="'+qEsc(T3("Day streak","Серия дней","Kunlik seriya"))+'">'+ic("flame")+'<b>'+uStreak()+'</b></a>'+
  '<a class="uv-chip gem" id="uWallet" href="#/shop" title="'+qEsc(T3("Ganymedes · open the shop","Ганимеды · открыть магазин","Ganimedlar · doʻkonni ochish"))+'">'+GEM(18)+'<b data-gany>'+fmtN(S.gany)+'</b>'+(gMult()>1?'<em>×'+gMult()+'</em>':'')+'</a>'+
  '<span class="uv-chip lv" title="'+qEsc(QP.place(lv))+'"><small>Lv</small><b>'+lv+'</b></span>'+
  (uPro()?'<a class="uv-chip pro" href="#/pro">'+ic("sparkle4")+'<b>PRO</b></a>':'<a class="uv-chip gopro" href="#/pro">'+ic("sparkle4")+'<b>'+T3("Go Pro","Pro","Pro")+'</b></a>')+
  '<div class="qh-lang">'+QLANGS.map(function(x){return '<button data-qlang="'+x[0]+'" class="'+(LANG()===x[0]?"on":"")+'" onclick="qLangPick(\''+x[0]+'\')" title="'+x[2]+'">'+x[1]+'</button>'}).join("")+'</div>'+
  '<button class="qh-ib" id="qhSnd" title="'+T3("Sound","Звук","Ovoz")+'" onclick="qHubSound()">'+ic(S.sfx===false?"vMute":"speak")+'</button><button class="qh-ib" title="'+T3("Settings","Настройки","Sozlamalar")+'" onclick="settingsOpen()">'+ic("settings")+'</button></header>'}
function viewWorld(){qUse(QCUR);try{QW.mode("hub")}catch(e){}document.body.classList.add("q-hubon","u-on");QH.on=true;try{markNav("/world")}catch(e){}
  UV.rm=uvRM();var want=S.usys&&USYSI[S.usys]!==undefined?USYSI[S.usys]:USYSI[uSysOf(S.realm||QCUR).id];UV.sys=want===undefined?1:want;S.usys=USYS[UV.sys].id;
  var h=el("qHub");if(h)h.remove();h=document.createElement("div");h.id="qHub";h.className="uv";document.body.appendChild(h);
  var nx=uLastNext();
  h.innerHTML='<canvas id="uvCv" aria-hidden="true"></canvas>'+uvTopHTML()+'<div class="uv-head" id="uvHead"></div><div class="uv-sys" id="uvSys"></div>'+
    '<div class="uv-star" id="uvStar"><div class="uv-bub" id="qhBub"></div><div class="uv-axi" id="uvAxi">'+AXI("happy",200,"axi-live uv-axisvg")+'</div></div><div class="uv-tip" id="uvTip"></div>'+
    '<div class="uv-bot"><button class="uv-arr" onclick="uvStep(-1)" aria-label="'+qEsc(T3("Previous system","Предыдущая система","Oldingi tizim"))+'">'+ic("chevL")+'</button>'+
    '<button class="btn uv-map-b" onclick="uStarMap()">'+ic("mapq")+'<span>'+T3("Star map","Звёздная карта","Yulduz xaritasi")+'</span></button>'+
    (nx?'<button class="btn pri uv-cont" onclick="uvGoLesson()">'+ic("play")+'<span><small>'+T3("Continue","Продолжить","Davom etish")+' · '+esc(T(QMETA[nx.r].name))+'</small>'+esc(nx.n.l.t)+'</span></button>':'')+
    '<a class="btn uv-q" href="#/mastery">'+ic("crownf")+'<span>'+esc(uRank())+'</span></a>'+
    '<button class="uv-arr" onclick="uvStep(1)" aria-label="'+qEsc(T3("Next system","Следующая система","Keyingi tizim"))+'">'+ic("chevR")+'</button></div>';
  if(S.uiLang!=="en")trUI(h);
  UV.cv=el("uvCv");UV.cx=UV.cv.getContext("2d");UV.busy=false;UV.fly=null;UV.hover=null;UV.sel=null;UV.bgHover=-1;UV.alphaSys={};UV.tsT=1;
  uvResize();uvBuildSys();
  h.addEventListener("pointermove",uvMove,{passive:true});UV.cv.addEventListener("click",uvBgClick);h.addEventListener("pointerdown",function(e){UV.ptr=e.pointerType||"mouse";if(UV.sel&&!e.target.closest(".uv-p,.uv-tip")){UV.sel=null;uvUnhover()}});
  /* swipe left / right anywhere in space to change system */
  var sw=null;h.addEventListener("pointerdown",function(e){if(e.target.closest(".uv-p,.uv-top,.uv-bot,.uv-tip,.uv-map,.uv-bub"))return;sw={x:e.clientX,y:e.clientY,t:Date.now()}},{passive:true});
  h.addEventListener("pointerup",function(e){if(!sw)return;var dx=e.clientX-sw.x,dy=e.clientY-sw.y,dt=Date.now()-sw.t;sw=null;if(Math.abs(dx)>60&&Math.abs(dy)<70&&dt<800&&!UV.busy)uvStep(dx<0?1:-1)},{passive:true});
  window.addEventListener("resize",uvResize);
  if(!UV.raf)UV.raf=requestAnimationFrame(uvFrame);
  setTimeout(function(){if(!QH.on)return;if(!S.uvTour)uvTour(0);else uvGreet()},500);
  try{if(!localStorage.getItem(INTRO_KEY))localStorage.setItem(INTRO_KEY,"1")}catch(e){}var io=el("intro");if(io)io.remove()}
function uvResize(){if(!QH.on||!UV.cv)return;UV.dpr=Math.min(1.5,window.devicePixelRatio||1);var G=UV.G=uvGeom();UV.cv.width=G.W*UV.dpr;UV.cv.height=G.H*UV.dpr;UV.cv.style.width=G.W+"px";UV.cv.style.height=G.H+"px";
  UV.stars=uvStars(G);UV.neb=uvNebula(G,UV.sys);UV.nebPrev=null;UV.nebA=1;if(!UV.micro)UV.micro=uvMicro();if(!UV.busy&&el("uvSys"))uvBuildSys()}
function uvMove(e){var G=UV.G;if(!G)return;UV.mx=(e.clientX/G.W-.5)*2;UV.my=(e.clientY/G.H-.5)*2;if(UV.busy)return;
  if(e.target!==UV.cv){if(UV.bgHover>-1){UV.bgHover=-1;if(!UV.hover)uvTipOff()}return}
  var pos=uvPlace(UV.sys,G),hit=-1;for(var j=0;j<USYS.length;j++){if(j===UV.sys)continue;var P=pos[j],x=P.sx||P.x,y=P.sy||P.y,R=G.R*P.s*1.25;if(Math.hypot(e.clientX-x,(e.clientY-y)/Math.max(.45,G.tilt))<R+24){hit=j;break}}
  if(hit!==UV.bgHover){UV.bgHover=hit;UV.cv.style.cursor=hit>-1?"pointer":"";if(hit>-1){qsfx("hover");uvTipSys(hit,e.clientX,e.clientY);uvLookAt(pos[hit].x,pos[hit].y)}else uvTipOff()}else if(hit>-1)uvTipMove(e.clientX,e.clientY)}
function uvBgClick(e){if(UV.busy)return;var G=UV.G,pos=uvPlace(UV.sys,G);for(var j=0;j<USYS.length;j++){if(j===UV.sys)continue;var P=pos[j],x=P.sx||P.x,y=P.sy||P.y,R=G.R*P.s*1.25;if(Math.hypot(e.clientX-x,(e.clientY-y)/Math.max(.45,G.tilt))<R+24){uvFly(j);return}}}
function uvTipSys(j,x,y){var t=el("uvTip"),s=USYS[j],ps=uPlanets(s);if(!t)return;t.style.setProperty("--c1",s.c1);
  t.innerHTML='<div class="uvt-h"><span class="uvh-l sm">'+s.id+'</span><b>'+esc(T(s.full))+'</b></div><p>'+esc(T(s.tag))+'</p><div class="uvt-ps">'+ps.map(function(p){var m=uPlanetMeta(p);return '<span style="--c:'+m.c1+'">'+ic(m.icon)+esc(T(m.name))+'</span>'}).join("")+'</div><small>'+T3("Click to fly there","Нажми, чтобы полететь","Uchish uchun bos")+' ✦</small>';
  t.classList.add("on","sys");uvTipMove(x,y)}
function uvTipMove(x,y){var t=el("uvTip");if(!t)return;var w=t.offsetWidth||300,h=t.offsetHeight||140,G=UV.G;t.style.left=Math.max(10,Math.min(G.W-w-10,x+18))+"px";t.style.top=Math.max(70,Math.min(G.H-h-90,y+18))+"px"}
function uvTipOff(){var t=el("uvTip");if(t)t.classList.remove("on","sys")}
function uvHover(e,touch){UV.hover=e;UV.tsT=.12;qsfx("hover");uvLookAt(e.x,e.y);var p=e.o.p,m=uPlanetMeta(p),lab=!!ULABS[p],M=lab?null:uMastery(p),t=el("uvTip");if(!t)return;t.style.setProperty("--c1",m.c1);
  t.innerHTML='<div class="uvt-h"><span class="uvt-ic">'+ic(m.icon)+'</span><b>'+esc(T(m.name))+'</b>'+(S.mastered[p]?'<em class="uvt-m">'+ic("crownf")+T3("Master","Мастер","Usta")+'</em>':'')+'</div>'+(lab?'':'<small class="uvt-pl">'+esc(T(m.place))+'</small>')+'<p>'+esc(T(m.tag))+'</p>'+
   (lab?'<small>'+T3("Interactive lab","Интерактивная лаборатория","Interaktiv laboratoriya")+'</small>':'<div class="uvt-bar"><i style="width:'+M.pct+'%"></i></div><small>'+M.ld+'/'+M.lt+' '+T3("lessons","уроков","dars")+' · '+M.qm+'/'+M.n+' '+T3("quizzes mastered","тестов освоено","test")+'</small>')+
   (touch?'<button class="btn pri sm uvt-go" onclick="uvLand(UV.sel)">'+ic("rocket")+T3("Land here","Приземлиться","Qoʻnish")+'</button>':'<small class="uvt-k">'+T3("Click to land","Нажми, чтобы приземлиться","Qoʻnish uchun bos")+' ↵</small>');
  t.classList.remove("sys");t.classList.add("on");var r=e.b.getBoundingClientRect(),w=t.offsetWidth||280,G=UV.G,x=r.left+r.width/2-w/2,y=r.top-(t.offsetHeight||150)-8;if(y<70)y=r.bottom+8;t.style.left=Math.max(10,Math.min(G.W-w-10,x))+"px";t.style.top=Math.min(G.H-(t.offsetHeight||150)-80,y)+"px"}
function uvUnhover(){UV.hover=null;UV.tsT=1;uvTipOff()}
function uvLookAt(x,y){var ax=document.querySelector("#uvAxi .axi");if(!ax)return;var a=ax.getBoundingClientRect(),dx=x-(a.left+a.width/2),dy=y-(a.top+a.height*.42),d=Math.hypot(dx,dy)||1;ax.style.setProperty("--ex",(dx/d*7).toFixed(2)+"px");ax.style.setProperty("--ey",(dy/d*5).toFixed(2)+"px");
  var w=el("uvAxi");if(w){w.style.setProperty("--tilt",(dx/d*8).toFixed(1)+"deg");w.classList.add("looking");clearTimeout(w._t);w._t=setTimeout(function(){w.classList.remove("looking")},1600)}}
function uvSay(txt,mood){var b=el("qhBub"),ax=document.querySelector("#uvAxi .axi");if(!b)return;b.textContent=txt;b.classList.add("on");clearTimeout(b._t);b._t=setTimeout(function(){b.classList.remove("on")},Math.max(4500,txt.length*70));try{if(ax)axiAuto(txt,{axi:ax,bubble:b,lang:LANG(),mood:mood})}catch(e){}}
function uvGreet(){var s=USYS[UV.sys],nm=(S.profile&&S.profile.name)||"",hr=new Date().getHours(),hi=hr<12?T3("Good morning","Доброе утро","Xayrli tong"):hr<18?T3("Good afternoon","Добрый день","Xayrli kun"):T3("Good evening","Добрый вечер","Xayrli kech");
  uvSay(hi+(nm?", "+nm:"")+"! "+T3("We're in the "+T(s.full)+". Tap a planet to land, or a distant system to fly there.","Мы в системе «"+T(s.name)+"». Нажми на планету, чтобы приземлиться, или на далёкую систему, чтобы полететь туда.","Biz "+T(s.full)+"damiz. Qoʻnish uchun sayyorani, uchish uchun uzoqdagi tizimni bos."))}
function uvGoLesson(){var b=uLastNext();if(!b)return;var e=UV.P.filter(function(x){return x.o.p===b.r})[0];if(e)uvLand(e,"/lesson/"+b.n.u.id+"/"+b.n.l.id);else{var si=USYSI[uSysOf(b.r).id];if(si!==UV.sys)uvFly(si,function(){var e2=UV.P.filter(function(x){return x.o.p===b.r})[0];if(e2)uvLand(e2,"/lesson/"+b.n.u.id+"/"+b.n.l.id)});else go("/lesson/"+b.n.u.id+"/"+b.n.l.id)}}
function uvStep(d){uvFly((UV.sys+d+USYS.length)%USYS.length)}

/* ---------------- flying between systems ---------------- */
function uvEase(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function uvFly(j,then){if(UV.busy||!QH.on)return;if(j===UV.sys){if(then)then();return}var G=UV.G,from=UV.sys,A=uvPlace(from,G),B=uvPlace(j,G),sys=USYS[j];
  UV.busy=true;uvUnhover();UV.bgHover=-1;UV.cv.style.cursor="";S.usys=sys.id;saveS();qsfx("select");
  var box=el("uvSys"),ax=el("uvAxi"),star=el("uvStar"),bub=el("qhBub");if(bub)bub.classList.remove("on");uvLookAt(A[j].x,A[j].y);
  var trailC={gold:"#ffd36b",mint:"#7cf0c2",rose:"#ff7ab6",ice:"#9fd6ff",violet:"#c58bff"}[S.eq.trail]||sys.c1;
  if(UV.rm){/* calm mode: a quick cross-fade */UV.sys=j;UV.nebPrev=UV.neb;UV.neb=uvNebula(G,j);UV.nebA=1;UV.nebPrev=null;uvBuildSys();UV.busy=false;uvArriveSay();if(then)then();return}
  if(ax)ax.classList.add("crouch");qsfx("crouch");
  var st=[];for(var i=0;i<140;i++)st.push([Math.random(),Math.random(),.4+Math.random()*.8]);
  var dx=A[j].x-G.cx,dy=A[j].y-G.cy,dl=Math.hypot(dx,dy)||1;
  UV.fly={e:0,sp:0,vx:dx/dl,vy:dy/dl,cam:[0,0],now:A.map(function(p){return {x:p.x,y:p.y,s:p.s}}),st:st,trail:[],tc:trailC};UV.alphaSys={};UV.alphaSys[from]=0;
  UV.nebPrev=UV.neb;UV.neb=uvNebula(G,j);UV.nebA=0;
  var t0=0,DUR=1550,PRE=330;
  setTimeout(function(){if(ax)ax.classList.remove("crouch");qsfx("jump");try{QS.wind(1.5)}catch(e){};t0=performance.now();
    (function step(now){if(!QH.on){UV.busy=false;UV.fly=null;return}var t=Math.min(1,(now-t0)/DUR),e=uvEase(t),F=UV.fly;F.e=e;F.sp=Math.sin(Math.PI*t);F.cam=[dx*e,dy*e];UV.nebA=e;
      for(var k=0;k<USYS.length;k++){var a=A[k],b=B[k],arc=Math.sin(Math.PI*e)*(k===j?-60:40);F.now[k]={x:a.x+(b.x-a.x)*e+(-F.vy)*arc,y:a.y+(b.y-a.y)*e+(F.vx)*arc,s:a.s*Math.pow(b.s/a.s,e)}}
      /* the old system shrinks away as real DOM, the canvas takes over halfway */
      var o=F.now[from],sc=o.s;if(box){box.style.transformOrigin=G.cx+"px "+G.cy+"px";box.style.transform="translate("+(o.x-G.cx).toFixed(1)+"px,"+(o.y-G.cy).toFixed(1)+"px) scale("+sc.toFixed(3)+")";box.style.opacity=Math.max(0,1-e*1.6).toFixed(3)}
      UV.alphaSys[from]=Math.min(1,Math.max(0,(e-.25)*2.2));
      /* Axilotti leads the camera toward the target */
      var tg=F.now[j],bump=Math.sin(Math.PI*t),px=G.cx+(tg.x-G.cx)*bump*.55+(-F.vy)*bump*70,py=G.cy+(tg.y-G.cy)*bump*.55+(F.vx)*bump*70-bump*30;
      if(star){star.style.transform="translate("+(px-G.cx).toFixed(1)+"px,"+(py-G.cy).toFixed(1)+"px) scale("+(1-.38*bump).toFixed(3)+") rotate("+((F.vx>0?1:-1)*bump*14).toFixed(1)+"deg)"}
      F.trail.push([px,py-10,1]);if(F.trail.length>46)F.trail.shift();
      if(t<1)requestAnimationFrame(step);else uvLand2(from,j,then)})(t0)},PRE)}
function uvLand2(from,j,then){var box=el("uvSys"),star=el("uvStar"),G=UV.G;UV.sys=j;UV.nebA=1;UV.nebPrev=null;if(UV.fly){UV.fly.landed=true;UV.fly.sp=0}
  if(box){box.style.transform="";box.style.opacity="0";uvBuildSys();box.style.transition="opacity .45s ease";requestAnimationFrame(function(){box.style.opacity="1"});setTimeout(function(){box.style.transition="";box.style.opacity=""},520)}
  if(star){star.style.transform="";star.classList.remove("land");void star.offsetWidth;star.classList.add("land")}
  UV.alphaSys={};UV.alphaSys[j]=1;var t0=performance.now();(function fade(now){var k=Math.min(1,(now-t0)/450);UV.alphaSys[j]=1-k;if(k<1&&UV.fly)requestAnimationFrame(fade);else{UV.fly=null;UV.alphaSys={};UV.busy=false;if(then)then()}})(t0);
  qsfx("land");setTimeout(function(){qsfx("select")},120);uvArriveSay()}
function uvArriveSay(){var s=USYS[UV.sys],ps=uPlanets(s).map(function(p){return T(uPlanetMeta(p).name)});uvSay(T3("Welcome to the "+T(s.full)+"! "+ps.join(", ")+" orbit here.","Добро пожаловать в систему «"+T(s.name)+"»! Здесь вращаются: "+ps.join(", ")+".",T(s.full)+"ga xush kelibsan! Bu yerda "+ps.join(", ")+" aylanadi."),"excited")}

/* ---------------- landing on a planet ---------------- */
function uvLand(e,dest){if(!e||UV.busy)return;var p=e.o.p,m=uPlanetMeta(p),lab=ULABS[p],b=e.b;UV.busy=true;UV.tsT=0;uvTipOff();S.usys=USYS[UV.sys].id;saveS();
  dest=dest||(lab?(lab.go||null):(p==="math"?"/":m.home));
  var go_=function(){UV.busy=false;if(lab&&lab.act&&!lab.go){go(lab.realm==="math"?"/":"/realm/"+lab.realm);setTimeout(function(){try{lab.act()}catch(x){}},700)}else go(dest)};
  if(UV.rm){QP.warp({c1:m.c1,c2:m.c2,title:T(m.name),sub:lab?T3("Lab","Лаборатория","Laboratoriya"):T(m.place),go:go_});return}
  uvLookAt(e.x,e.y);uvSay(lab?T3("Opening the "+T(m.name)+"!","Открываю: "+T(m.name)+"!",T(m.name)+" ochilmoqda!"):T(m.say),"excited");
  b.classList.add("chosen");UV.P.forEach(function(x){if(x!==e)x.b.classList.add("dim")});var ax=el("uvAxi"),star=el("uvStar");
  setTimeout(function(){if(ax)ax.classList.add("crouch");qsfx("crouch")},520);
  setTimeout(function(){if(ax)ax.classList.remove("crouch");var a=star.getBoundingClientRect(),t=b.querySelector(".uv-orb").getBoundingClientRect(),dx=(t.left+t.width/2)-(a.left+a.width/2),dy=(t.top+t.height/2)-(a.top+a.height/2);qsfx("jump");
    var an=star.animate([{transform:"translate(0,0) scale(1) rotate(0)"},{transform:"translate("+(dx*.45)+"px,"+(dy*.45-150)+"px) scale(.85) rotate("+(dx>0?14:-14)+"deg)",offset:.5},{transform:"translate("+dx+"px,"+dy+"px) scale(.15) rotate("+(dx>0?40:-40)+"deg)",opacity:.2}],{duration:700,easing:"cubic-bezier(.45,.05,.55,.95)",fill:"forwards"});
    an.onfinish=function(){b.classList.add("gulp");var t2=b.querySelector(".uv-orb").getBoundingClientRect();QP.warp({x:t2.left+t2.width/2,y:t2.top+t2.height/2,c1:m.c1,c2:m.c2,title:T(m.name),sub:lab?T3("Lab","Лаборатория","Laboratoriya"):T(m.place),go:go_})}},880)}

/* ---------------- the Star map ---------------- */
function uStarMap(focus){var old=el("uvMap");if(old)old.remove();var o=document.createElement("div");o.id="uvMap";o.className="uv-map";
  o.innerHTML='<div class="uvm-card"><div class="uvm-h"><div><span class="eyebrow">'+ic("galaxy")+' AXIOM</span><h2>'+T3("Star map","Звёздная карта","Yulduz xaritasi")+'</h2><p>'+T3("Five systems spell SMART. Pick a planet — Axilotti will fly you there.","Пять систем складываются в слово SMART. Выбери планету — Аксилотти доставит тебя туда.","Besh tizim SMART soʻzini hosil qiladi. Sayyorani tanla — Aksilotti seni u yerga olib boradi.")+'</p></div><button class="qh-ib" onclick="el(\'uvMap\').remove()" aria-label="Close">'+ic("x")+'</button></div>'+
   '<input class="search uvm-q" id="uvmQ" placeholder="'+qEsc(T3("Type a subject: python, IELTS, cells…","Введи предмет: python, IELTS, клетки…","Fan nomini yoz: python, IELTS, hujayra…"))+'" oninput="uvMapFilter(this.value)">'+
   '<div class="uvm-grid">'+USYS.map(function(s,i){var ps=uPlanets(s);return '<div class="uvm-s'+(QH.on&&i===UV.sys?" cur":"")+'" style="--c1:'+s.c1+';--c2:'+s.c2+'"><button class="uvm-sh" onclick="uvMapGo('+i+')"><span class="uvh-l">'+s.id+'</span><span><b>'+esc(T(s.full))+'</b><small>'+esc(T(s.tag))+'</small></span></button><div class="uvm-ps">'+
     ps.map(function(p){var m=uPlanetMeta(p),lab=!!ULABS[p],M=lab?null:uMastery(p),kw=(T(m.name)+" "+(m.name.en||"")+" "+(lab?"":T(m.place))+" "+T(m.tag)+" "+(m.name.ru||"")+" "+(m.name.uz||"")+" "+p).toLowerCase();
       return '<button class="uvm-p" data-kw="'+qEsc(kw)+'" style="--c:'+m.c1+'" onclick="uvMapGo('+i+',\''+p+'\')"><span class="uvm-pi">'+ic(m.icon)+'</span><span class="uvm-pt"><b>'+esc(T(m.name))+'</b><small>'+(lab?T3("Lab","Лаборатория","Laboratoriya"):(S.mastered[p]?"👑 ":"")+M.pct+"% · "+esc(T(m.place)))+'</small></span>'+ic("chevR")+'</button>'}).join("")+'</div></div>'}).join("")+'</div></div>';
  o.addEventListener("click",function(e){if(e.target===o)o.remove()});document.body.appendChild(o);if(S.uiLang!=="en")trUI(o);setTimeout(function(){var q=el("uvmQ");if(q&&UV.ptr!=="touch")q.focus()},60);if(focus)uvMapFilter(focus)}
function uvMapFilter(v){v=String(v||"").toLowerCase().trim();document.querySelectorAll("#uvMap .uvm-s").forEach(function(s){var any=0;s.querySelectorAll(".uvm-p").forEach(function(b){var ok=!v||b.getAttribute("data-kw").indexOf(v)>-1;b.classList.toggle("hit",!!v&&ok);b.classList.toggle("dim",!ok);if(ok)any=1});s.classList.toggle("dim",!!v&&!any)})}
function uvMapGo(i,p){var m=el("uvMap");if(m)m.remove();var land=function(){if(!p)return;var e=UV.P.filter(function(x){return x.o.p===p})[0];if(e){e.b.classList.add("ping");setTimeout(function(){e.b.classList.remove("ping")},1600);uvHover(e,UV.ptr==="touch");UV.sel=e}};
  if(!QH.on){S.usys=USYS[i].id;saveS();go("/world");setTimeout(land,900);return}if(i===UV.sys)land();else uvFly(i,land)}

/* ---------------- first visit: a short guided tour ---------------- */
function uvTour(step){if(!QH.on)return;var b=el("qhBub");if(!b)return;var s=USYS[UV.sys];
  var steps=[T3("Hi! I'm Axilotti, the star of this system. Welcome to the AXIOM Universe!","Привет! Я Аксилотти, звезда этой системы. Добро пожаловать во вселенную AXIOM!","Salom! Men Aksilottiman, bu tizimning yulduzi. AXIOM koinotiga xush kelibsan!"),
    T3("The planets around me are subjects. Hover to read about one, click to land on it.","Планеты вокруг меня — это предметы. Наведи, чтобы прочитать о планете, нажми, чтобы приземлиться.","Atrofimdagi sayyoralar — fanlar. Oʻqish uchun ustiga olib bor, qoʻnish uchun bos."),
    T3("Far away are four more systems: Science, Math, Academy, Research, Technology — S·M·A·R·T. Click one and we fly!","Вдали ещё четыре системы: Наука, Математика, Академия, Исследования, Технологии — S·M·A·R·T. Нажми — и полетим!","Uzoqda yana toʻrtta tizim bor: Fan, Matematika, Akademiya, Tadqiqot, Texnologiya — S·M·A·R·T. Bossang, uchamiz!"),
    T3("Lost? The Star map shows every planet. Earn Ganymedes 🌑 as you learn and spend them in the shop.","Заблудился? Звёздная карта показывает все планеты. Зарабатывай ганимеды 🌑 и трать их в магазине.","Adashdingmi? Yulduz xaritasi barcha sayyoralarni koʻrsatadi. Oʻqib ganimed 🌑 yigʻ va doʻkonda sarfla.")];
  step=step||0;if(step>=steps.length){S.uvTour=1;saveS();b.classList.remove("on");return}
  b.innerHTML=esc(steps[step])+'<div class="uvb-nav"><small>'+(step+1)+'/'+steps.length+'</small><button class="btn sm pri" onclick="event.stopPropagation();uvTour('+(step+1)+')">'+(step<steps.length-1?T3("Next","Далее","Keyingi"):T3("Let's go!","Поехали!","Ketdik!"))+'</button></div>';b.classList.add("on");clearTimeout(b._t);
  if(step===1&&UV.P[0])uvLookAt(UV.P[0].x,UV.P[0].y);if(step===2){var pos=uvPlace(UV.sys,UV.G),k=(UV.sys+1)%USYS.length;UV.bgHover=k;setTimeout(function(){if(UV.bgHover===k)UV.bgHover=-1},2600)}
  try{var ax=document.querySelector("#uvAxi .axi");axiAuto(steps[step],{axi:ax,lang:LANG(),mood:step===2?"excited":"warm"})}catch(e){}}

function qHubSound(){S.sfx=S.sfx===false;saveS();var b=el("qhSnd");if(b)b.innerHTML=ic(S.sfx===false?"vMute":"speak");if(S.sfx)qsfx("select")}
(function(){qBrand();document.addEventListener("keydown",function(e){if(!QH.on||UV.busy||(e.target.closest&&e.target.closest("input,textarea")))return;var k=e.key.toUpperCase();
  if(USYSI[k]!==undefined&&!e.ctrlKey&&!e.metaKey){uvFly(USYSI[k]);return}if(/^[1-5]$/.test(e.key)){uvFly(+e.key-1);return}
  if(e.key==="ArrowRight"){uvStep(1);return}if(e.key==="ArrowLeft"){uvStep(-1);return}if(e.key==="Enter"&&UV.hover){uvLand(UV.hover);return}if(e.key==="Escape"){var m=el("uvMap");if(m)m.remove()}})})();
/* the old first-visit intro opens on top of the universe only if asked for */
(function(){var _ioQ=introOpen,_idQ=introDraw;introOpen=function(){IN.lang=LANG();if(QH.on&&!introOpen._ask){try{localStorage.setItem(INTRO_KEY,"1")}catch(e){}return}QH.introOk=1;return _ioQ.apply(this,arguments)};
  introDraw=function(d){if(!QH.introOk){var o=el("intro");if(o)o.remove();try{localStorage.setItem(INTRO_KEY,"1")}catch(e){}return}return _idQ.apply(this,arguments)};
  window.qIntroAsk=function(){introOpen._ask=1;QH.introOk=1;IN.lang=LANG();_ioQ();introOpen._ask=0}})();
/* keep the top-bar numbers fresh */
setInterval(function(){if(!QH.on)return;var s=el("uStreak");if(s){var b=s.querySelector("b");if(b)b.textContent=uStreak()}},4000);
