/* =====================================================================
   AXIOM QUEST — the world map (new home page)
   Axilotti stands on a floating rock in the middle of the sky. The four
   worlds orbit around her as glowing portals. Hover one and the orbit
   slows while she turns to look at it; tap it and she crouches, jumps
   into it, and the portal swallows the screen.
   ===================================================================== */
var QH={on:false,ang:0,spd:1,tgt:1,raf:0,hover:null,busy:false,last:0};
function qHubHide(){if(!QH.on)return;QH.on=false;document.body.classList.remove("q-hubon");var h=el("qHub");if(h){h.classList.add("out");setTimeout(function(){if(!QH.on&&h.parentNode)h.remove()},450)}cancelAnimationFrame(QH.raf);QH.raf=0}
function qOrbArt(r){var m=QMETA[r];return '<svg viewBox="0 0 120 120" class="qo-svg"><defs><radialGradient id="qog_'+r+'" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="'+m.c1+'"/><stop offset="1" stop-color="'+m.c3+'"/></radialGradient></defs>'+
  '<circle cx="60" cy="60" r="44" fill="url(#qog_'+r+')"/><g class="qo-swirl"><path d="M60 22a38 38 0 0 1 0 76" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/><path d="M60 36a24 24 0 0 0 0 48" stroke="#fff" stroke-opacity=".3" stroke-width="2.5" fill="none"/></g>'+
  '<g transform="translate(20 22) scale(1)" class="qo-bld">'+(typeof qBuildingArt==="function"?qBuildingArt({math:"crystal",english:"tower",philo:"temple",psych:"tree"}[r],m.c2,false).replace('<svg viewBox="0 0 80 84"','<svg viewBox="0 0 80 84" width="80" height="84"'):"")+'</g></svg>'}
function viewWorld(){qUse(QCUR);QW.set("hub");QW.mode("hub");document.body.classList.add("q-hubon");QH.on=true;try{markNav("/world")}catch(e){}
  var h=el("qHub");if(h)h.remove();h=document.createElement("div");h.id="qHub";h.className="qh";document.body.appendChild(h);
  var nm=(S.profile&&S.profile.name)||"",lv=level(),place=QP.place(lv);
  var stat=function(ic_,v,l){return '<span class="qh-chip" title="'+qEsc(l)+'">'+ic(ic_)+'<b>'+v+'</b></span>'};
  h.innerHTML='<header class="qh-top"><div class="qh-brand">'+AXLOGO+'<div><b>AXIOM</b><small>'+T3("Quest of knowledge","Квест знаний","Bilimlar kvesti")+'</small></div></div><div class="qh-sp"></div>'+
    '<div class="qh-stats">'+stat("sparkles",S.xp,"XP")+stat("zap",(S.streak&&S.streak.c)||0,T3("day streak","дней подряд","kun ketma-ket"))+'<span class="qh-chip lv" title="'+qEsc(place)+'"><small>Lv</small><b>'+lv+'</b></span></div>'+
    '<div class="qh-lang">'+QLANGS.map(function(x){return '<button data-qlang="'+x[0]+'" class="'+(LANG()===x[0]?"on":"")+'" onclick="qLangPick(\''+x[0]+'\')" title="'+x[2]+'">'+x[1]+'</button>'}).join("")+'</div>'+
    '<button class="qh-ib" id="qhSnd" title="'+T3("Sound","Звук","Ovoz")+'" onclick="qHubSound()">'+ic(S.sfx===false?"vMute":"speak")+'</button><button class="qh-ib" title="'+T3("Settings","Настройки","Sozlamalar")+'" onclick="settingsOpen()">'+ic("settings")+'</button></header>'+
    '<div class="qh-stage" id="qhStage"><div class="qh-title"><span class="qh-eyebrow">'+ic("portal")+' '+T3("EdTech · learning as a quest","EdTech · учёба как квест","EdTech · oʻqish — bu kvest")+'</span><h1>'+T3("Choose your world","Выбери свой мир","Oʻz olamingni tanla")+'</h1><p>'+T3("Tap a portal — Axilotti will jump in with you.","Нажми на портал — Аксилотти прыгнет туда вместе с тобой.","Portalni bos — Aksilotti sen bilan birga sakraydi.")+'</p></div>'+
    '<div class="qh-orbit" id="qhOrbit"><div class="qh-ring r1"></div><div class="qh-ring r2"></div>'+
      '<div class="qh-axi" id="qhAxi"><div class="qh-bub" id="qhBub"></div><div class="qh-body">'+AXI("happy",210,"axi-live qh-axisvg")+'</div><div class="qh-rock"><svg viewBox="0 0 240 90"><path d="M10 18Q120 -8 230 18Q200 50 150 70L120 88L96 70Q40 50 10 18Z" class="qh-rk"/><ellipse cx="120" cy="18" rx="112" ry="13" class="qh-gr"/><path d="M60 22v26M178 24v20" class="qh-fall"/></svg></div></div>'+
      QORDER.map(function(r){var m=QMETA[r],st=qStats(r);return '<button class="qh-p" data-r="'+r+'" style="--c1:'+m.c1+';--c2:'+m.c2+'" aria-label="'+qEsc(T(m.name)+" — "+T(m.place))+'"><span class="qh-orb">'+qOrbArt(r)+'<svg class="qh-pr" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="56" class="on" style="stroke-dasharray:'+(352*st.pct/100).toFixed(1)+' 400"/></svg><span class="qh-ic">'+ic(m.icon)+'</span></span><span class="qh-lab"><b>'+esc(T(m.name))+'</b><small>'+esc(T(m.place))+'</small><em>'+st.pct+'%</em></span></button>'}).join("")+
    '</div><div class="qh-tip" id="qhTip"></div>'+
    '<div class="qh-foot">'+qHubContinue()+'<div class="qh-quests">'+qQuestCard()+'</div></div></div>';
  QH.ang=QH.ang||0;QH.spd=1;QH.tgt=1;QH.busy=false;QH.hover=null;
  h.querySelectorAll(".qh-p").forEach(function(b){var r=b.getAttribute("data-r");
    b.addEventListener("pointerenter",function(){if(QH.busy)return;QH.hover=r;QH.tgt=0;qsfx("hover",qPan(b));qHubTip(r,b);qHubLook(b)});
    b.addEventListener("pointerleave",function(){if(QH.busy)return;if(QH.hover===r){QH.hover=null;QH.tgt=1;qHubTip(null)}});
    b.addEventListener("focus",function(){QH.tgt=0;qHubTip(r,b)});b.addEventListener("blur",function(){QH.tgt=1;qHubTip(null)});
    b.addEventListener("click",function(e){e.preventDefault();qHubEnter(r,b)})});
  if(S.uiLang!=="en")trUI(h);
  if(!QH.raf)QH.raf=requestAnimationFrame(qHubTick);
  setTimeout(function(){qHubGreet()},420);
  /* the old maths intro would cover the hub on a first visit — the hub greets instead */
  try{if(!localStorage.getItem(INTRO_KEY))localStorage.setItem(INTRO_KEY,"1")}catch(e){}var io=el("intro");if(io)io.remove()}
function qHubContinue(){var best=null;QORDER.forEach(function(r){var n=qNext(r);if(n&&(r===S.realm||!best))best={r:r,n:n}});if(!best)return "";
  return '<button class="btn pri qh-cont" onclick="qHubEnter(\''+best.r+'\',document.querySelector(\'.qh-p[data-r='+best.r+']\'),\'/lesson/'+best.n.u.id+'/'+best.n.l.id+'\')">'+ic("play")+'<span><small>'+T3("Continue","Продолжить","Davom etish")+' · '+esc(T(QMETA[best.r].name))+'</small>'+esc(best.n.l.t)+'</span></button>'}
function qPan(b){var r=b.getBoundingClientRect();return Math.max(-1,Math.min(1,((r.left+r.width/2)/innerWidth)*2-1))}
function qHubSound(){S.sfx=S.sfx===false;saveS();var b=el("qhSnd");if(b)b.innerHTML=ic(S.sfx===false?"vMute":"speak");if(S.sfx)qsfx("select")}
function qHubTick(now){QH.raf=requestAnimationFrame(qHubTick);if(!QH.on)return;var dt=Math.min(50,now-(QH.last||now));QH.last=now;
  QH.spd+=(QH.tgt-QH.spd)*Math.min(1,dt/260);var rm=S.qworld==="still"||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);if(!rm)QH.ang+=dt/1000*(Math.PI*2/56)*QH.spd;
  var orbit=el("qhOrbit");if(!orbit)return;var W=orbit.clientWidth,H=orbit.clientHeight,mob=W<620,cx=W/2,cy=H*(mob?.5:.54),rx=Math.min(W*(mob?.4:.42),560),ry=rx*(mob?.62:.34);
  var ps=orbit.querySelectorAll(".qh-p"),n=ps.length;
  ps.forEach(function(p,i){var a=QH.ang+i*Math.PI*2/n+Math.PI/2,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,d=(Math.sin(a)+1)/2,sc=(mob?.62:.7)+d*(mob?.38:.42);
    if(p._fly)return;p.style.transform="translate("+(x).toFixed(1)+"px,"+(y).toFixed(1)+"px) translate(-50%,-50%) scale("+sc.toFixed(3)+")";p.style.zIndex=d>.5?30:5;p.style.setProperty("--d",d.toFixed(2));p.classList.toggle("back",d<.5)});
  var rings=orbit.querySelectorAll(".qh-ring");rings.forEach(function(r,k){var f=k?1.12:1;r.style.width=(rx*2*f)+"px";r.style.height=(ry*2*f)+"px";r.style.left=(cx-rx*f)+"px";r.style.top=(cy-ry*f)+"px"});
  var ax=el("qhAxi");if(ax){ax.style.left=cx+"px";ax.style.top=cy+"px"}}
function qHubLook(b){var ax=document.querySelector("#qhAxi .axi");if(!ax||!b)return;var a=ax.getBoundingClientRect(),r=b.getBoundingClientRect(),dx=(r.left+r.width/2)-(a.left+a.width/2),dy=(r.top+r.height/2)-(a.top+a.height*.42),d=Math.hypot(dx,dy)||1;
  ax.style.setProperty("--ex",(dx/d*7).toFixed(2)+"px");ax.style.setProperty("--ey",(dy/d*5).toFixed(2)+"px");var body=document.querySelector("#qhAxi .qh-body");if(body){body.style.setProperty("--tilt",(dx/d*9).toFixed(1)+"deg");body.classList.add("looking");clearTimeout(body._t);body._t=setTimeout(function(){body.classList.remove("looking")},1800)}qsfx("look",qPan(b))}
function qHubTip(r,b){var t=el("qhTip");if(!t)return;if(!r){t.classList.remove("on");return}var m=QMETA[r],st=qStats(r);
  t.innerHTML='<b>'+esc(T(m.place))+'</b><p>'+esc(T(m.tag))+'</p><small>'+st.ld+'/'+st.lt+' '+T3("lessons","уроков","dars")+' · '+st.bw+' '+T3("bosses defeated","боссов побеждено","boss yengildi")+'</small>';t.style.setProperty("--c1",m.c1);t.classList.add("on")}
function qHubGreet(){var b=el("qhBub"),ax=document.querySelector("#qhAxi .axi");if(!b||!QH.on)return;var nm=(S.profile&&S.profile.name)||"",hr=new Date().getHours();
  var hi=hr<12?T3("Good morning","Доброе утро","Xayrli tong"):hr<18?T3("Good afternoon","Добрый день","Xayrli kun"):T3("Good evening","Добрый вечер","Xayrli kech");
  var txt=hi+(nm?", "+nm:"")+"! "+(S.xp?T3("I'm Axilotti. Which world shall we explore today?","Я Аксилотти. Какой мир исследуем сегодня?","Men Aksilottiman. Bugun qaysi olamni kashf etamiz?"):T3("I'm Axilotti, your guide. Four worlds are waiting — pick one and we'll jump in together!","Я Аксилотти, твой проводник. Нас ждут четыре мира — выбери любой, и мы прыгнем туда вместе!","Men Aksilottiman, yoʻlboshchingman. Toʻrtta olam kutmoqda — birini tanla, birga sakraymiz!"));
  b.textContent=txt;b.classList.add("on");try{if(ax)axiAuto(txt,{axi:ax,bubble:b,lang:LANG()})}catch(e){}}
function qHubEnter(r,b,dest){if(QH.busy)return;QH.busy=true;var m=QMETA[r],ax=el("qhAxi"),body=ax&&ax.querySelector(".qh-body"),bub=el("qhBub");dest=dest||m.home;
  QH.tgt=0;QH.spd=0;qHubTip(null);if(!b)b=document.querySelector('.qh-p[data-r="'+r+'"]');
  var reduce=S.qworld==="still"||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
  var go_=function(){QH.busy=false;go(dest)};
  if(!b||!ax||reduce){QP.warp({c1:m.c1,c2:m.c2,title:T(m.place),sub:T(m.name),go:go_});return}
  qHubLook(b);var line=T(m.say);if(bub){bub.textContent=line;bub.classList.add("on")}try{axiAuto(line,{axi:ax.querySelector(".axi"),bubble:bub,lang:LANG(),mood:"excited"})}catch(e){}
  var axSvg=ax.querySelector(".axi");if(axSvg){axSvg.classList.remove("m-happy");axSvg.classList.add("m-cheer")}
  b.classList.add("chosen");document.querySelectorAll(".qh-p").forEach(function(x){if(x!==b)x.classList.add("dim")});
  setTimeout(function(){if(body)body.classList.add("crouch");qsfx("crouch")},650);
  setTimeout(function(){var a=ax.getBoundingClientRect(),t=b.querySelector(".qh-orb").getBoundingClientRect(),dx=(t.left+t.width/2)-(a.left+a.width/2),dy=(t.top+t.height/2)-(a.top+a.height/2);
    if(body)body.classList.remove("crouch");qsfx("jump",qPan(b));
    var anim=ax.animate([{transform:"translate(-50%,-50%) translate(0,0) scale(1) rotate(0)"},{transform:"translate(-50%,-50%) translate("+(dx*.45)+"px,"+(dy*.45-170)+"px) scale(.92) rotate("+(dx>0?14:-14)+"deg)",offset:.5},{transform:"translate(-50%,-50%) translate("+dx+"px,"+dy+"px) scale(.18) rotate("+(dx>0?40:-40)+"deg)",opacity:.2}],{duration:720,easing:"cubic-bezier(.45,.05,.55,.95)",fill:"forwards"});
    if(bub)bub.classList.remove("on");
    anim.onfinish=function(){b.classList.add("gulp");var t2=b.querySelector(".qh-orb").getBoundingClientRect();
      QP.warp({x:t2.left+t2.width/2,y:t2.top+t2.height/2,c1:m.c1,c2:m.c2,title:T(m.place),sub:T(m.name),go:go_})}},1050)}

/* the side brand and the "Today" link lead to the world map */
(function(){qBrand();var _hoW=typeof helpOpen==="function"?helpOpen:null;
  document.addEventListener("keydown",function(e){if(!QH.on||e.target.closest&&e.target.closest("input,textarea"))return;var k={"1":"math","2":"english","3":"philo","4":"psych"}[e.key];if(k)qHubEnter(k)})})();
/* the old first-visit intro opens on top of the world map only if asked for */
(function(){var _ioQ=introOpen,_idQ=introDraw;introOpen=function(){IN.lang=LANG();if(QH.on&&!introOpen._ask){try{localStorage.setItem(INTRO_KEY,"1")}catch(e){}return}QH.introOk=1;return _ioQ.apply(this,arguments)};
  /* intro.js schedules the old first-visit intro with a direct reference; the world map is the new first screen, so that call is dropped */
  introDraw=function(d){if(!QH.introOk){var o=el("intro");if(o)o.remove();try{localStorage.setItem(INTRO_KEY,"1")}catch(e){}return}return _idQ.apply(this,arguments)};
  window.qIntroAsk=function(){introOpen._ask=1;QH.introOk=1;IN.lang=LANG();_ioQ();introOpen._ask=0}})();
