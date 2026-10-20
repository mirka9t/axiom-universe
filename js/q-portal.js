/* =====================================================================
   AXIOM QUEST — portals and flights (the cinematic layer)
   QP.warp(o)  — a portal opens where you tapped, swallows the screen,
                 a warp tunnel of stars, a title card, then a flash and
                 the new world appears.
   QP.zoom(o)  — a short dive into a castle on the quest map.
   QP.fly(o)   — level-up journey: Axilotti flies from one floating
                 island to the next across a panorama, wind and fanfare.
   All of it is skippable (tap) and fades to a simple cross-fade when
   the device asks for reduced motion.
   ===================================================================== */
var QP=(function(){
  var busy=false;
  function RM(){return (window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)||S.qworld==="still"}
  function hexA(h,a){h=String(h||"#fff").replace("#","");if(h.length===3)h=h.split("").map(function(c){return c+c}).join("");var n=parseInt(h,16);return "rgba("+(n>>16&255)+","+(n>>8&255)+","+(n&255)+","+a+")"}
  function overlay(cls){var o=document.createElement("div");o.className="qp-ov "+(cls||"");document.body.appendChild(o);return o}

  /* ------------------------------------------------ warp ------------------------------------------------ */
  function warp(o){if(busy){o.go&&o.go();return}busy=true;o=o||{};var c1=o.c1||"#7f9cff",c2=o.c2||"#ff7ab6";
    if(RM()){var f=overlay("qp-fade");f.style.background=c1;requestAnimationFrame(function(){f.classList.add("on")});setTimeout(function(){o.go&&o.go();f.classList.remove("on");setTimeout(function(){f.remove();busy=false;o.done&&o.done()},350)},320);return}
    var ov=overlay("qp-warp"),cv=document.createElement("canvas"),W=cv.width=innerWidth,H=cv.height=innerHeight,x=cv.getContext("2d");ov.appendChild(cv);
    ov.insertAdjacentHTML("beforeend",'<div class="qp-card"><small>'+esc(o.eyebrow||T3("Entering","Вход в мир","Olamga kirish"))+'</small><b>'+esc(o.title||"")+'</b>'+(o.sub?'<span>'+esc(o.sub)+'</span>':'')+'</div><div class="qp-flash"></div><button class="qp-skip">'+T3("Skip","Пропустить","Oʻtkazish")+' ›</button>');
    var card=ov.querySelector(".qp-card"),flash=ov.querySelector(".qp-flash"),ox=o.x==null?W/2:o.x,oy=o.y==null?H/2:o.y,diag=Math.hypot(W,H),t0=performance.now(),went=false,ended=false;
    var P=[];for(var i=0;i<260;i++)P.push({a:Math.random()*6.283,d:Math.random()*diag*.6+20,s:Math.random()*.9+.3,z:Math.random(),c:Math.random()<.5?c1:c2});
    var ST=[];for(var k=0;k<340;k++)ST.push({a:Math.random()*6.283,z:Math.random(),v:Math.random()*.6+.4,c:Math.random()<.25?c2:(Math.random()<.3?c1:"#ffffff")});
    qsfx("portal",(ox/W)*2-1);setTimeout(function(){qsfx("warp")},850);
    function doGo(){if(went)return;went=true;try{o.go&&o.go()}catch(e){console.error(e)}}
    function end(){if(ended)return;ended=true;doGo();ov.classList.add("out");setTimeout(function(){ov.remove();busy=false;o.done&&o.done()},520)}
    ov.querySelector(".qp-skip").onclick=function(e){e.stopPropagation();end()};
    (function fr(now){if(ended)return;var t=(now-t0)/1000;x.clearRect(0,0,W,H);
      /* phase A: the portal opens where you tapped (0 → 0.95 s) */
      var pa=Math.min(1,t/.95),pb=Math.max(0,Math.min(1,(t-.85)/1.1)),ease=function(v){return v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2};
      var cxp=ox+(W/2-ox)*ease(pb),cyp=oy+(H/2-oy)*ease(pb),R=12+ease(pa)*Math.min(W,H)*.22+ease(pb)*diag*.9;
      /* darkening veil */
      x.fillStyle="rgba(6,8,22,"+(Math.min(.92,pa*.55+pb*.5))+")";x.fillRect(0,0,W,H);
      /* portal body */
      var fade=1-pb*.88,g=x.createRadialGradient(cxp,cyp,0,cxp,cyp,R);g.addColorStop(0,"rgba(255,255,255,"+(.95*fade)+")");g.addColorStop(.18,hexA(c2,.9*fade));g.addColorStop(.55,hexA(c1,.55*fade));g.addColorStop(1,hexA(c1,0));x.fillStyle=g;x.beginPath();x.arc(cxp,cyp,R,0,6.283);x.fill();
      /* spiral arms */
      x.save();x.translate(cxp,cyp);x.rotate(t*2.2);for(var arm=0;arm<6;arm++){x.rotate(6.283/6);x.beginPath();for(var s=0;s<1;s+=.02){var rr=s*R*1.05,an=s*5.2;x.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}x.strokeStyle=hexA(arm%2?c2:"#ffffff",.35*(1-pb*.6));x.lineWidth=2+R*.012;x.stroke()}x.restore();
      /* particles sucked in */
      P.forEach(function(p){p.d-=p.s*(4+pa*9);p.a+=.03*p.s;if(p.d<6)p.d=diag*.55+Math.random()*80;var px=cxp+Math.cos(p.a)*p.d,py=cyp+Math.sin(p.a)*p.d;x.fillStyle=hexA(p.c,.8*(1-pb));x.fillRect(px,py,2.2,2.2)});
      /* phase B: warp tunnel */
      if(t>.85){var sp=Math.min(1,(t-.85)/.6);ST.forEach(function(s){s.z-=.012*s.v*(1+sp*2.5);if(s.z<=.02)s.z=1;var d1=(1-s.z)*diag*.7,d0=Math.max(0,(1-s.z-.06*sp*s.v))*diag*.7;x.strokeStyle=s.c==="#ffffff"?"rgba(255,255,255,"+(.25+(1-s.z)*.75)+")":hexA(s.c,.3+(1-s.z)*.7);x.lineWidth=1+(1-s.z)*2.2;x.beginPath();x.moveTo(W/2+Math.cos(s.a)*d0,H/2+Math.sin(s.a)*d0);x.lineTo(W/2+Math.cos(s.a)*d1,H/2+Math.sin(s.a)*d1);x.stroke()});
        for(var ring=0;ring<5;ring++){var rz=((t*1.3+ring/5)%1),rad=Math.pow(rz,2.2)*diag*.75;x.strokeStyle=hexA(ring%2?c1:c2,(1-rz)*.35*sp);x.lineWidth=2+rz*8;x.beginPath();x.ellipse(W/2,H/2,rad,rad*.82,0,0,6.283);x.stroke()}}
      if(t>1.05)card.classList.add("on");
      if(t>2.05&&!went){doGo()}
      if(t>2.1){flash.classList.add("on");if(!fr.boomed){fr.boomed=1;qsfx("boom")}}
      if(t>2.45)return end();
      requestAnimationFrame(fr)})(t0)}

  /* ------------------------------------------------ zoom (quest map → unit) ------------------------------------------------ */
  function zoom(o){if(busy||RM()){o.go&&o.go();return}busy=true;var ov=overlay("qp-zoom");ov.style.setProperty("--x",o.x+"px");ov.style.setProperty("--y",o.y+"px");ov.style.setProperty("--c",o.c1||"#fff");
    qsfx("jump");requestAnimationFrame(function(){ov.classList.add("on")});setTimeout(function(){try{o.go&&o.go()}catch(e){}qsfx("land");ov.classList.add("out");setTimeout(function(){ov.remove();busy=false},450)},430)}

  /* ------------------------------------------------ fly (level journey) ------------------------------------------------ */
  var PLACES=[tri("Starting Meadow","Стартовый луг","Boshlangʻich oʻtloq"),tri("Whispering Bridge","Шепчущий мост","Shivirlovchi koʻprik"),tri("Lantern Tower","Башня фонарей","Fonuslar minorasi"),tri("Crystal Gate","Хрустальные врата","Billur darvoza"),tri("Sky Library","Небесная библиотека","Samoviy kutubxona"),tri("Turquoise Dome","Бирюзовый купол","Feruza gumbaz"),tri("Dragon Stairs","Драконья лестница","Ajdar zinapoyasi"),tri("Moon Observatory","Лунная обсерватория","Oy rasadxonasi"),tri("Floating Madrasa","Парящее медресе","Uchar madrasa"),tri("Cloud Citadel","Облачная цитадель","Bulut qalʼasi"),tri("Garden of Echoes","Сад эха","Aks-sado bogʻi"),tri("Star Forge","Звёздная кузница","Yulduz ustaxonasi"),tri("Silk Road Gate","Врата Шёлкового пути","Ipak yoʻli darvozasi"),tri("Mirror Lake","Зеркальное озеро","Koʻzgu koʻl"),tri("Owl Tower","Совиная башня","Boyqush minorasi"),tri("Aurora Peak","Пик Авроры","Shafaq choʻqqisi"),tri("Clockwork Bridge","Часовой мост","Soat koʻprigi"),tri("Hall of Riddles","Зал загадок","Topishmoqlar zali"),tri("Comet Harbor","Гавань комет","Kometalar bandargohi"),tri("Registan of Stars","Регистан звёзд","Yulduzlar Registoni"),tri("Ulugh Beg's Sextant","Секстант Улугбека","Ulugʻbek sekstanti"),tri("Thunder Spire","Громовой шпиль","Momaqaldiroq minorasi"),tri("Labyrinth of Light","Лабиринт света","Nur labirinti"),tri("Semurg's Nest","Гнездо Семурга","Semurgʻ uyasi"),tri("Crown of Axiom","Корона Аксиом","Aksioma toji")];
  function place(lv){var p=PLACES[(lv-1)%PLACES.length];return T(p)+(lv>PLACES.length?" "+["II","III","IV","V"][Math.min(3,Math.floor((lv-1)/PLACES.length)-1)]:"")}
  var BK=["tower","dome","keep","minaret","temple","crystal","tree"];
  function fly(o){o=o||{};if(busy){o.done&&o.done();return}if(RM()){o.done&&o.done();return}busy=true;var lv=o.lv||level(),from=lv-1;
    var ov=overlay("qp-fly"),isl=function(i,cls){var lvn=from+i,k=BK[(lvn)%BK.length];return '<div class="qf-isl '+cls+'" style="--i:'+i+'">'+(typeof qBuildingArt==="function"?qBuildingArt(k,["#7f9cff","#ff7ab6","#5fe0e6","#ffd36b","#7cf0c2"][lvn%5],i===0):'')+'<span><small>'+T3("Level","Уровень","Daraja")+' '+lvn+'</small>'+esc(place(lvn))+'</span></div>'};
    var far="";for(var fi=0;fi<9;fi++){var fk=BK[(fi*3+lv)%BK.length];far+='<i style="left:'+(8+fi*19)+'vw;top:'+(30+((fi*37)%34))+'vh;--fs:'+(.5+((fi*13)%5)/10)+'">'+(typeof qBuildingArt==="function"?qBuildingArt(fk,"#9aa8ff",false):'')+'</i>'}
    ov.innerHTML='<div class="qf-sky"></div><div class="qf-stars"></div><div class="qf-clouds c2"></div><div class="qf-far">'+far+'</div><div class="qf-streaks"></div><div class="qf-clouds c1"></div><div class="qf-track">'+isl(0,"from")+isl(1,"to")+'</div><div class="qf-axi">'+QW.AXO+'</div><div class="qf-title"><small>'+T3("LEVEL UP","НОВЫЙ УРОВЕНЬ","YANGI DARAJA")+'</small><b>'+T3("Level","Уровень","Daraja")+' '+lv+'</b><span>'+esc(place(lv))+'</span></div><button class="qp-skip">'+T3("Skip","Пропустить","Oʻtkazish")+' ›</button>';
    var ended=false;function end(){if(ended)return;ended=true;ov.classList.add("out");setTimeout(function(){ov.remove();busy=false;o.done&&o.done()},450)}
    ov.querySelector(".qp-skip").onclick=function(e){e.stopPropagation();end()};ov.onclick=end;
    requestAnimationFrame(function(){ov.classList.add("go")});qsfx("wind",3.2);setTimeout(function(){qsfx("fanfare")},2100);setTimeout(function(){qsfx("land")},2050);setTimeout(end,3900)}
  return {warp:warp,zoom:zoom,fly:fly,place:place,busy:function(){return busy}}})();

/* ---------------- hooks: level-up and unit-complete become journeys ---------------- */
(function(){var _celQ=celebrate;celebrate=function(kind,data){
  if(kind==="level"&&!S.axiOff&&!QP.busy()){QP.fly({lv:data&&data.lv,done:function(){_celQ(kind,data)}});return}
  if(kind==="unit"&&data&&data.u&&!QP.busy()){var u=data.u,i=UNITS.indexOf(u),nx=UNITS[i+1];QP.warp({c1:u.color,c2:qMeta().c2,eyebrow:T3("UNIT COMPLETE","РАЗДЕЛ ПРОЙДЕН","BOʻLIM TUGADI"),title:u.title,sub:nx?T3("The gate to “"+nx.title+"” is open","Открыты врата в «"+nx.title+"»","«"+nx.title+"» darvozasi ochildi"):T3("Every castle is lit!","Все замки зажжены!","Barcha qalʼalar yoqildi!"),done:function(){_celQ(kind,data)}});return}
  return _celQ(kind,data)}})();
