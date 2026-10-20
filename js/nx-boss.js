/* =====================================================================
   AXIOM NEXUS — boss battles, cinematic
   The rules stay the same (right answer = attack, wrong = lose a heart,
   fast answers in a combo are critical hits). What's new:
   · the adaptive battle score (nx-music.js) starts when you press Fight
     and follows the fight: more layers as your combo grows, a heroic
     lead and faster drums once the boss is nearly down
   · an arena in deep space: the boss's nebula, twinkling stars, glowing
     platforms, sparks and starbursts on every hit, a flash on criticals
   · a 12-second ring shows the critical-hit window for each question
   · Supernova meter: three right answers in a row charge Axilotti; the
     next right answer is a Supernova (+5 Ganymedes)
   · bosses talk back, and enrage at half health
   · victories earn 1–3 stars (hearts left); stars show in the arena
   ===================================================================== */
if(!S.nx.bstars)S.nx.bstars={};
var NXB={raf:0,cv:null,g:null,parts:[],stars:[],t:0,hue:0,run:false,flash:0};
var NXBT={hello:[tri("Another student? My questions have broken stronger minds than yours.","Ещё один ученик? Мои вопросы ломали умы и посильнее.","Yana bir oʻquvchimi? Mening savollarim bundan kuchli aqllarni ham sindirgan."),tri("Let's see if you actually read the lesson.","Посмотрим, читал ли ты урок на самом деле.","Koʻramiz, darsni rostdan oʻqiganmisan."),tri("Knowledge is power. Do you have enough?","Знание — сила. А у тебя его достаточно?","Bilim — kuch. Senda yetarlimi?")],
  hit:[tri("Lucky guess!","Случайно угадал!","Tasodifan topding!"),tri("Hmph. You've been practising.","Хм. Ты тренировался.","Hm. Mashq qilibsan."),tri("That… actually hurt.","Это… было больно.","Bu… ogʻriqli boʻldi.")],
  miss:[tri("Ha! Read the question again.","Ха! Перечитай вопрос.","Ha! Savolni qayta oʻqi."),tri("Too fast, too careless!","Слишком быстро, слишком небрежно!","Juda tez, juda beparvo!"),tri("Your notes won't save you now.","Конспекты тебя не спасут.","Endi konspekt ham qutqarmaydi.")],
  rage:[tri("ENOUGH! Now I'm angry!","ХВАТИТ! Теперь я в ярости!","YETAR! Endi jahlim chiqdi!"),tri("You'll regret every right answer!","Ты пожалеешь о каждом верном ответе!","Har bir toʻgʻri javobing uchun afsuslanasan!")],
  lose:[tri("I… can't believe it. You understood it all.","Не… может быть. Ты всё понял.","Bu… boʻlishi mumkin emas. Hammasini tushunding."),tri("Defeated by a student who did the reading…","Повержен учеником, который прочитал урок…","Darsni oʻqigan oʻquvchiga yutqazdim…")],
  win:[tri("Come back when you've studied!","Возвращайся, когда подготовишься!","Tayyorlanib qaytib kel!"),tri("Review, then try again — if you dare.","Повтори урок и попробуй снова — если осмелишься.","Takrorla va yana urinib koʻr — jur'ating boʻlsa.")]};
function nxbPick(a){return T(a[Math.floor(Math.random()*a.length)])}
function nxbSay(txt,who){var host=document.querySelector(".qbb-stage");if(!host)return;var old=host.querySelector(".nxb-say."+(who==="hero"?"hero":"boss"));if(old)old.remove();var b=document.createElement("div");b.className="nxb-say "+(who==="hero"?"hero":"boss");b.textContent=txt;host.appendChild(b);setTimeout(function(){b.classList.add("out")},2600);setTimeout(function(){b.remove()},3100)}

/* ---------------- the arena ---------------- */
function nxbDress(a){var B=a.querySelector(".q-boss");if(!B||B.__nx)return;B.__nx=1;B.classList.add("nxb");var st=B.querySelector(".qbb-stage"),top=B.querySelector(".qbb-top");
  NXB.hue=QBT&&QBT.B?QBT.B.hue:260;
  if(top&&!top.querySelector(".nx-mbtn"))top.insertAdjacentHTML("beforeend",'<div class="nxb-tools">'+nxMusicBtnHTML("battle")+'</div>');
  if(st){st.insertAdjacentHTML("afterbegin",'<canvas class="nxb-fx" aria-hidden="true"></canvas><div class="nxb-plat a"></div><div class="nxb-plat b"></div>');
    var hero=st.querySelector(".qbb-hero");if(hero&&!hero.querySelector(".nxb-charge"))hero.insertAdjacentHTML("beforeend",'<div class="nxb-charge" title="'+qEsc(T3("Supernova: 3 right answers in a row charge Axilotti","Сверхновая: 3 верных ответа подряд заряжают Аксилотти","Oʻta yangi yulduz: ketma-ket 3 toʻgʻri javob Aksilottini quvvatlaydi"))+'"><i></i><i></i><i></i></div>')}
  var intro=B.querySelector(".qbb-intro");if(intro){var bt=(QBT&&QBT.items)?QBT.items.length:0;intro.insertAdjacentHTML("afterbegin",'<div class="nxb-vs"><span class="nxb-vsl">'+AXI("cheer",64,"")+'</span><b>VS</b><span class="nxb-vsr" style="--bh:'+NXB.hue+'">'+qBossSVG(QBT.B,64)+'</span></div>');
    var p=intro.querySelector("p");if(p)p.insertAdjacentHTML("afterend",'<ul class="nxb-rules"><li>'+ic("sword")+T3("Right answer → attack","Верный ответ → удар","Toʻgʻri javob → zarba")+'</li><li>'+ic("timer")+T3("Answer within 12 s in a combo → critical hit","Ответ за 12 с в комбо → критический удар","Kombo ichida 12 s da javob → kritik zarba")+'</li><li>'+ic("sparkle4")+T3("3 in a row → Supernova (+5)","3 подряд → Сверхновая (+5)","Ketma-ket 3 ta → Oʻta yangi yulduz (+5)")+'</li><li>'+ic("heartf")+T3("A wrong answer costs a heart","Ошибка стоит сердца","Xato javob bitta yurakni oladi")+'</li></ul>')}
  nxbStart();setTimeout(function(){if(QBT&&!QBT.started)nxbSay(nxbPick(NXBT.hello),"boss")},900)}
function nxbStart(){var c=document.querySelector(".nxb-fx");if(!c)return;NXB.cv=c;NXB.g=c.getContext("2d");NXB.parts=[];NXB.stars=[];for(var i=0;i<70;i++)NXB.stars.push({x:Math.random(),y:Math.random(),r:Math.random()*1.3+.3,p:Math.random()*6.3,s:Math.random()*.6+.2});
  nxbSize();if(!NXB.run){NXB.run=true;NXB.last=0;NXB.raf=requestAnimationFrame(nxbFrame)}}
function nxbSize(){var c=NXB.cv;if(!c)return;var r=c.parentNode.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,1.5);c.width=Math.max(1,r.width*d|0);c.height=Math.max(1,r.height*d|0);NXB.d=d;NXB.w=r.width;NXB.h=r.height}
window.addEventListener("resize",function(){if(NXB.run)nxbSize()});
function nxbFrame(now){if(!NXB.run)return;NXB.raf=requestAnimationFrame(nxbFrame);var c=NXB.cv;if(!c||!c.isConnected){NXB.run=false;return}var dt=Math.min(.05,(now-(NXB.last||now))/1000);NXB.last=now;NXB.t+=dt;
  var g=NXB.g,w=NXB.w,h=NXB.h,rm=NX.rm();g.setTransform(NXB.d,0,0,NXB.d,0,0);g.clearRect(0,0,w,h);
  /* nebula in the boss's colour, deeper when it's enraged */
  var rage=QBT&&QBT.rage?1:0,hu=NXB.hue,gr=g.createRadialGradient(w*.72,h*.55,0,w*.72,h*.55,Math.max(w,h)*.7);gr.addColorStop(0,"hsla("+(rage?355:hu)+",80%,55%,"+(rage?.34:.26)+")");gr.addColorStop(1,"hsla("+hu+",70%,30%,0)");g.fillStyle=gr;g.fillRect(0,0,w,h);
  var g2=g.createRadialGradient(w*.22,h*.65,0,w*.22,h*.65,Math.max(w,h)*.5);g2.addColorStop(0,"rgba(255,140,200,.18)");g2.addColorStop(1,"rgba(255,140,200,0)");g.fillStyle=g2;g.fillRect(0,0,w,h);
  NXB.stars.forEach(function(s){var a=.35+.65*Math.abs(Math.sin(s.p+NXB.t*s.s*(rm?0:1)));g.globalAlpha=a;g.fillStyle="#fff";g.beginPath();g.arc(s.x*w,s.y*h,s.r,0,6.2832);g.fill()});g.globalAlpha=1;
  /* particles */
  for(var i=NXB.parts.length-1;i>=0;i--){var p=NXB.parts[i];p.l-=dt;if(p.l<=0){NXB.parts.splice(i,1);continue}p.vy+=(p.gr||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-dt*1.6;p.vy*=1-dt*1.6;var k=p.l/p.L;g.globalAlpha=Math.min(1,k*1.4);
    if(p.ring){g.strokeStyle=p.c;g.lineWidth=3*k+.5;g.beginPath();g.arc(p.x,p.y,(1-k)*p.R+4,0,6.2832);g.stroke()}
    else{g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r*(.4+k*.6),0,6.2832);g.fill()}}g.globalAlpha=1;
  if(NXB.flash>0){NXB.flash=Math.max(0,NXB.flash-dt*2.5);g.fillStyle="rgba(255,240,200,"+(NXB.flash*.5)+")";g.fillRect(0,0,w,h)}}
function nxbAt(sel){var c=NXB.cv,e=document.querySelector(sel);if(!c||!e)return [NXB.w/2,NXB.h/2];var a=c.getBoundingClientRect(),b=e.getBoundingClientRect();return [b.left-a.left+b.width/2,b.top-a.top+b.height/2]}
function nxbBurst(sel,n,cols,sp,o){if(NX.rm()||!NXB.cv)return;o=o||{};var p=nxbAt(sel);for(var i=0;i<n;i++){var a=Math.random()*6.2832,v=(Math.random()*.8+.4)*sp;NXB.parts.push({x:p[0],y:p[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),r:Math.random()*3+1.5,c:cols[i%cols.length],l:o.life||.9,L:o.life||.9,gr:o.gr||160})}
  if(o.ring)NXB.parts.push({x:p[0],y:p[1],vx:0,vy:0,ring:1,R:o.ring,c:cols[0],l:.6,L:.6})}

/* ---------------- the fight ---------------- */
(function(){if(typeof viewBoss!=="function")return;
  var _vbNX=viewBoss;viewBoss=function(a,uid){NXB.run=false;cancelAnimationFrame(NXB.raf);var r=_vbNX.apply(this,arguments);try{if(QBT){QBT.charge=0;QBT.rage=0;QBT.mi=1}nxbDress(a)}catch(e){console.error(e)}return r};
  var _qsNX=qbStart;qbStart=function(){var r=_qsNX.apply(this,arguments);try{QBT.started=1;NXGEST.ok=true;NXM.play("battle",{inten:1});nxbBurst(".qbb-mon",18,["hsl("+NXB.hue+",90%,70%)","#fff"],220,{ring:90})}catch(e){}return r};
  var _qdNX=qbDraw;qbDraw=function(){var r=_qdNX.apply(this,arguments);try{var n=document.querySelector("#qbQ .qbb-n");if(n&&!n.querySelector(".nxb-ring")){n.insertAdjacentHTML("afterbegin",'<span class="nxb-ring" title="'+qEsc(T3("Critical-hit window","Окно критического удара","Kritik zarba oynasi"))+'"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle class="t" cx="12" cy="12" r="10"/></svg></span>')}}catch(e){}return r};
  var _qaNX=qbAnswer;qbAnswer=function(i){if(!QBT||QBT.answered||QBT.done)return _qaNX.apply(this,arguments);var t0=QBT.t0,rt=QBT.right,he=QBT.hearts;var r=_qaNX.apply(this,arguments);if(!QBT.answered)return r;
    try{var ok=QBT.right>rt,fast=Date.now()-t0<12000,crit=ok&&fast&&QBT.combo>=2,ring=document.querySelector("#qbQ .nxb-ring");if(ring)ring.classList.add("stop");
      if(ok){NXM.hit();if(crit){NXM.crit();NXB.flash=1}
        setTimeout(function(){nxbBurst(".qbb-mon",crit?34:20,crit?["#ffd36b","#fff","#ff9a4d"]:["hsl("+NXB.hue+",90%,72%)","#fff","#ff9ad5"],crit?340:240,{ring:crit?120:70})},240);
        QBT.charge=(QBT.charge||0)+1;if(QBT.charge>3){QBT.charge=0;setTimeout(function(){nxbSupernova()},420)}
        if(Math.random()<.35&&QBT.hp>0)setTimeout(function(){nxbSay(nxbPick(NXBT.hit),"boss")},700)}
      else{NXM.hurt();QBT.charge=0;setTimeout(function(){nxbBurst(".qbb-hero",16,["#ff4d6a","#ff9a9a"],200,{})},280);if(QBT.hearts>0)setTimeout(function(){nxbSay(nxbPick(NXBT.miss),"boss")},500)}
      nxbCharge();var f=QBT.hp/QBT.max;if(!QBT.rage&&f<=.5&&QBT.hp>0){QBT.rage=1;var B=document.querySelector(".q-boss");if(B)B.classList.add("nxb-rage");setTimeout(function(){NXM.enrage();nxbSay(nxbPick(NXBT.rage),"boss")},900)}
      QBT.mi=f<=.35?3:(QBT.combo>=2||f<=.7)?2:1;NXM.intensity(QBT.mi)}catch(e){console.error(e)}return r};
  var _qeNX=qbEnd;qbEnd=function(){var was=QBT&&QBT.done;var r=_qeNX.apply(this,arguments);if(was||!QBT||!QBT.done)return r;
    try{var win=QBT.hearts>0&&QBT.right>=Math.ceil(QBT.max*.6),u=QBT.u;if(win){var max=QBT.shielded?4:3,stars=QBT.hearts>=max&&QBT.right===QBT.max?3:QBT.hearts>=2?2:1;S.nx.bstars[u.id]=Math.max(S.nx.bstars[u.id]||0,stars);saveS();NXM.victory();
        var w=document.querySelector(".qbb-win");if(w&&!w.querySelector(".nxb-stars"))w.querySelector("h2").insertAdjacentHTML("afterend",'<div class="nxb-stars" aria-label="'+stars+' / 3">'+[1,2,3].map(function(k){return '<span class="'+(k<=stars?"on":"")+'" style="--k:'+k+'">'+ic("star")+'</span>'}).join("")+'</div>'+(stars<3?'<p class="nxb-more">'+T3("Win without losing a heart for 3 stars.","Победи, не потеряв ни одного сердца, — получишь 3 звезды.","3 yulduz uchun birorta yurak yoʻqotmay yeng.")+'</p>':''));
        setTimeout(function(){nxbSay(nxbPick(NXBT.lose),"boss")},300);setTimeout(function(){nxbBurst(".qbb-mon",60,["#ffd36b","#fff","#7cf0c2","#ff9ad5"],420,{ring:160,life:1.4})},450);try{NX.emit("bossWin",{uid:u.id,stars:stars})}catch(e){}}
      else{NXM.defeat();setTimeout(function(){nxbSay(nxbPick(NXBT.win),"boss")},300)}}catch(e){console.error(e)}return r}})();
function nxbCharge(){var c=document.querySelector(".nxb-charge");if(!c)return;var n=Math.min(3,QBT.charge||0);c.querySelectorAll("i").forEach(function(x,k){x.classList.toggle("on",k<n)});c.classList.toggle("full",n>=3)}
function nxbSupernova(){if(!QBT)return;try{gAdd(5,"boss")}catch(e){}NXB.flash=1.2;NXM.crit();nxbBurst(".qbb-hero",50,["#ffd36b","#fff","#ff9ad5","#9fd6ff"],460,{ring:200,life:1.3,gr:60});var h=document.querySelector(".qbb-hero");if(h){h.classList.remove("nova");void h.offsetWidth;h.classList.add("nova")}
  nxbSay(T3("Supernova! +5","Сверхновая! +5","Oʻta yangi yulduz! +5"),"hero");nxbCharge()}
/* stars in the arena list */
(function(){if(typeof qArenaHTML!=="function")return;var _qaH=qArenaHTML;qArenaHTML=function(r){var h=_qaH.apply(this,arguments);try{var us=qRealmUnits(r);us.forEach(function(u){var s=S.nx.bstars[u.id];if(!s)return;h=h.replace('href="#/boss/'+u.id+'"','href="#/boss/'+u.id+'" data-stars="'+s+'"')})}catch(e){}return h}})();
NX.on("route",function(p){if(p[0]!=="boss"){NXB.run=false;cancelAnimationFrame(NXB.raf)}
  if(p[0]==="realm"&&p[2]==="bosses"||p[0]==="realm"&&!p[2])setTimeout(function(){document.querySelectorAll(".q-bcard[data-stars]").forEach(function(c){if(c.querySelector(".nxb-cstars"))return;var s=+c.getAttribute("data-stars");c.insertAdjacentHTML("beforeend",'<span class="nxb-cstars">'+[1,2,3].map(function(k){return '<i class="'+(k<=s?"on":"")+'">'+ic("star")+'</i>'}).join("")+'</span>')})},30)});
