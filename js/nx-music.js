/* =====================================================================
   AXIOM NEXUS — music (Web Audio, composed live, no files)
   · Battle: an adaptive score for boss fights in D minor. It starts with
     pads and hats, adds bass and drums once you strike, an arpeggio as
     the combo grows, and a heroic lead when the boss is nearly down.
     Hits, critical hits and hurts get their own accents; victory turns
     the key to D major, defeat slows to a soft minor cadence.
   · Cosmos: slow, wide space ambience for the universe screen.
   · Focus: gentle lo-fi chords and a soft beat for reading (optional).
   One lookahead scheduler, one reverb "space", its own volume and
   switches in Settings, separate from sound effects. It never starts on
   its own: browsers need a tap or click first, and it pauses when the
   tab is hidden.
   ===================================================================== */
var NXM=(function(){
  var ac=null,out=null,comp=null,rev=null,revIn=null,NB=null,timer=0,cur=null,next=0,step=0,inten=0,tgtInten=0,bpm=128,fadeT=0,ev=[];
  function ctx(){if(ac)return ac;try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return null}
    out=ac.createGain();out.gain.value=0;comp=ac.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=3.5;comp.attack.value=.01;comp.release.value=.25;out.connect(comp);comp.connect(ac.destination);
    rev=ac.createConvolver();rev.buffer=impulse(3.2,2.6);revIn=ac.createGain();revIn.gain.value=1;var rg=ac.createGain();rg.gain.value=.5;revIn.connect(rev);rev.connect(rg);rg.connect(out);
    document.addEventListener("visibilitychange",function(){if(!ac)return;if(document.hidden)ac.suspend();else if(cur)ac.resume()});return ac}
  function impulse(sec,dec){var n=Math.floor(ac.sampleRate*sec),b=ac.createBuffer(2,n,ac.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,dec)}return b}
  function noise(){if(NB)return NB;var n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return (NB=b)}
  function mf(m){return 440*Math.pow(2,(m-69)/12)}
  function vol(){return (S.nx.mvol===undefined?.55:S.nx.mvol)*.7}
  /* ---------- instruments ---------- */
  function env(g,t,a,peak,d,s,r,dur){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),t+a);if(s!==undefined){var hold=Math.max(t+a+d,t+(dur||0));g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak*s),t+a+d);g.gain.setValueAtTime(Math.max(.0002,peak*s),hold);g.gain.exponentialRampToValueAtTime(.0001,hold+r)}else g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
  function send(node,wet,pan){var g=ac.createGain();g.gain.value=1;var last=node;if(pan&&ac.createStereoPanner){var p=ac.createStereoPanner();p.pan.value=pan;node.connect(p);last=p}last.connect(g);g.connect(out);if(wet){var w=ac.createGain();w.gain.value=wet;last.connect(w);w.connect(revIn)}return g}
  function tone(t,m,dur,o){o=o||{};var f=o.f||mf(m),osc=ac.createOscillator(),g=ac.createGain();osc.type=o.type||"sawtooth";osc.frequency.setValueAtTime(f,t);if(o.det)osc.detune.value=o.det;if(o.slide)osc.frequency.exponentialRampToValueAtTime(o.slide,t+dur);
    var node=osc;if(o.lp){var fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(o.lp,t);if(o.lp2)fl.frequency.exponentialRampToValueAtTime(o.lp2,t+Math.min(dur,o.lpT||dur));fl.Q.value=o.q||1;osc.connect(fl);node=fl}
    node.connect(g);if(o.vib){var l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(o.vib,t+.25);l.connect(lg);lg.connect(osc.frequency);l.start(t);l.stop(t+dur+.4)}
    if(o.sus)env(g,t,o.a||.01,o.v||.1,o.d||.1,o.sus,o.r||.2,dur);else env(g,t,o.a||.005,o.v||.1,dur);send(g,o.wet,o.pan);osc.start(t);osc.stop(t+dur+(o.r||.2)+.3)}
  function hiss(t,dur,o){var s=ac.createBufferSource();s.buffer=noise();s.loop=true;var f=ac.createBiquadFilter();f.type=o.ft||"highpass";f.frequency.setValueAtTime(o.f||6000,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+dur);f.Q.value=o.q||.8;var g=ac.createGain();s.connect(f);f.connect(g);env(g,t,o.a||.002,o.v||.1,dur);send(g,o.wet,o.pan);s.start(t,Math.random()*1.5);s.stop(t+dur+.1)}
  function kick(t,v){var o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.setValueAtTime(155,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);env(g,t,.002,v||.9,.32);o.connect(g);send(g,0);o.start(t);o.stop(t+.4)}
  function snare(t,v){hiss(t,.18,{ft:"bandpass",f:1900,q:.7,v:(v||.45),wet:.25});tone(t,0,.1,{f:185,type:"triangle",v:(v||.45)*.6,slide:120})}
  function hat(t,v,open){hiss(t,open?.16:.035,{f:7600,v:v||.09,pan:.25})}
  function crash(t,v){hiss(t,1.6,{f:4200,v:v||.22,wet:.5,q:.4})}
  function tom(t,m,v){tone(t,0,.35,{f:mf(m),type:"sine",v:v||.5,slide:mf(m)*.55})}
  /* ---------- tracks ---------- */
  var BAT={prog:[[38,[62,65,69,74]],[34,[58,62,65,70]],[41,[65,69,72,77]],[36,[60,64,67,72]]],
    arp:[0,1,2,3,2,1,0,1,2,3,2,1,0,2,3,2],bass:[0,0,12,0,0,7,12,7],
    lead:[[0,74,3],[3,77,1],[4,79,2],[6,81,4],[10,79,2],[12,77,2],[14,74,2],[16,81,3],[19,84,1],[20,81,2],[22,79,2],[24,77,4],[28,79,2],[30,81,2]]};
  function battle(t,s){var st=s%16,bar=Math.floor(s/16)%4,P=BAT.prog[bar],root=P[0],ch=P[1],I=inten;
    /* drums */
    if(I>=1&&(st===0||st===8||(I>=3&&(st===10||st===14))))kick(t,.85);
    if(I>=2&&(st===4||st===12))snare(t,.42);if(I>=3&&st===15&&bar===3)snare(t,.3);
    if(st%2===0||I>=3)hat(t,st%4===2?.07:.045,I>=2&&st===14);
    if(st===0&&bar===0&&s>0&&I>=2)crash(t,.12);
    /* bass */
    if(I>=1&&st%2===0){var bo=BAT.bass[st/2];tone(t,root+bo,.2,{type:"sawtooth",lp:420+I*220,lp2:180,lpT:.18,q:7,v:.2})}
    /* arpeggio */
    if(I>=2){var n=ch[BAT.arp[st]];tone(t,n+(I>=3&&st%8>=4?12:0),.12,{type:"square",lp:1100+I*700+Math.sin(s/16*Math.PI/2)*500,q:3,v:.05,wet:.35,pan:st%2?.35:-.35})}
    /* pad */
    if(st===0){ch.slice(0,3).forEach(function(m,k){tone(t,m-12,60/bpm*4*.98,{type:"sawtooth",det:k*7-7,lp:700+I*250,q:.8,a:.25,d:.6,sus:.7,r:.6,v:I>=1?.035:.05,wet:.6,pan:(k-1)*.4})})}
    /* heroic lead when the boss is nearly down */
    if(I>=3){var ls=s%32;BAT.lead.forEach(function(L){if(L[0]===ls)tone(t,L[1],60/bpm/4*L[2]*.95,{type:"sawtooth",lp:2600,q:1,a:.02,d:.1,sus:.8,r:.15,v:.07,vib:5,wet:.4})})}}
  var COS={prog:[[45,[57,64,71,72,79]],[41,[53,60,64,69,71]],[48,[60,67,71,74,76]],[43,[55,62,64,71]]],pent:[69,72,74,76,79,81,84,86,88]};
  function cosmos(t,s){/* 1 step = 1/4 s here; a chord every 8 s */var st=s%32,bar=Math.floor(s/32)%4,P=COS.prog[bar];
    if(st===0){tone(t,P[0]-12,9,{type:"sine",a:2,d:2,sus:.8,r:3,v:.09,wet:.3});P[1].forEach(function(m,k){tone(t,m,8.6,{type:k%2?"triangle":"sine",det:k*4-6,a:2.4,d:2,sus:.75,r:3,v:.022,wet:.8,pan:(k/(P[1].length-1)-.5)*1.4})})}
    if(Math.random()<.11){var m=COS.pent[Math.floor(Math.random()*COS.pent.length)];tone(t,m,1.8,{type:"sine",a:.005,v:.03,wet:1,pan:Math.random()*1.6-.8});tone(t+.002,m+12,1.2,{type:"sine",a:.005,v:.008,wet:1})}
    if(st===16&&Math.random()<.5)hiss(t,5,{ft:"bandpass",f:400,f2:1800,q:2,a:2.2,v:.025,wet:.9})}
  var FOC={prog:[[50,[62,65,69,72,76]],[43,[59,64,65,69]],[48,[60,64,67,71,74]],[45,[57,60,64,67,71]]]};
  function focus(t,s){var st=s%16,bar=Math.floor(s/16)%4,P=FOC.prog[bar],sw=(st%2===1)?60/bpm/4*.33:0;t+=sw;
    if(st===0||st===10)kick(t,.32);if(st===4||st===12)hiss(t,.12,{ft:"bandpass",f:2200,v:.07,wet:.2});if(st%2===0)hat(t,.022);
    if(st===0)P[1].forEach(function(m,k){tone(t+k*.012,m,60/bpm*3.6,{type:"sine",a:.02,d:.5,sus:.5,r:.8,v:.03,wet:.45,pan:(k-2)*.15});tone(t+k*.012,m+12,60/bpm*1.2,{type:"triangle",v:.006,a:.01})});
    if(st===0||st===6||st===8)tone(t,P[0]-12+(st===6?7:0),.5,{type:"sine",v:.12,a:.01});
    if(st===0&&s%64===0)hiss(t,60/bpm*16,{ft:"bandpass",f:3000,q:.5,v:.006})}
  var TR={battle:{fn:battle,bpm:128,div:4},cosmos:{fn:cosmos,bpm:60,div:4},focus:{fn:focus,bpm:76,div:4}};
  /* ---------- scheduler ---------- */
  function tick(){if(!cur||!ac)return;var tr=TR[cur],dt=60/bpm/tr.div;if(inten!==tgtInten&&step%16===0)inten=tgtInten;
    while(next<ac.currentTime+.14){try{tr.fn(next,step)}catch(e){}while(ev.length){var e=ev.shift();try{e(next)}catch(x){}}next+=dt;step++}}
  function on(){return S.nx.music!==false}
  function allowed(name){return on()&&(name==="battle"?S.nx.mBattle!==false:name==="cosmos"?!!S.nx.mSpace:name==="focus"?!!S.nx.mFocus:true)}
  function play(name,o){o=o||{};if(!allowed(name)){stop();return false}if(!ctx())return false;if(ac.state==="suspended")ac.resume();if(cur===name){if(o.inten!==undefined)setI(o.inten);return true}
    var was=!!cur;cur=name;bpm=TR[name].bpm;step=0;inten=tgtInten=o.inten||0;next=ac.currentTime+(was?.35:.08);var g=out.gain;g.cancelScheduledValues(ac.currentTime);g.setValueAtTime(Math.max(.0001,g.value),ac.currentTime);
    if(was){g.linearRampToValueAtTime(.0001,ac.currentTime+.3)}g.linearRampToValueAtTime(vol()*(name==="battle"?1:name==="focus"?.55:.8),ac.currentTime+(was?1.1:1.4));clearInterval(timer);timer=setInterval(tick,25);NX.emit("music",name);return true}
  function stop(fade){if(!ac||!cur)return;var g=out.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(Math.max(.0001,g.value),t);g.linearRampToValueAtTime(.0001,t+(fade||1.2));var was=cur;cur=null;clearTimeout(fadeT);fadeT=setTimeout(function(){if(!cur)clearInterval(timer)},(fade||1.2)*1000+50);NX.emit("music",null)}
  function setI(n){tgtInten=Math.max(0,Math.min(3,n));if(cur==="battle")bpm=tgtInten>=3?138:128}
  function now(f){if(!ac||!cur)return;ev.push(f)}
  var api={play:play,stop:stop,intensity:setI,playing:function(){return cur},volume:function(v){S.nx.mvol=v;saveS();if(ac&&cur)out.gain.setTargetAtTime(vol()*(cur==="battle"?1:cur==="focus"?.55:.8),ac.currentTime,.1)},
    hit:function(){now(function(t){tone(t,86,.12,{type:"triangle",v:.05,wet:.4});tone(t+.06,93,.14,{type:"triangle",v:.04,wet:.5})})},
    crit:function(){now(function(t){crash(t,.2);[74,81,86,93].forEach(function(m,i){tone(t+i*.05,m,.35,{type:"sawtooth",lp:3200,v:.05,wet:.5})})})},
    hurt:function(){now(function(t){tom(t,45,.55);tone(t,49,.5,{type:"sawtooth",lp:500,v:.06});tone(t,50,.5,{type:"sawtooth",lp:500,v:.05})})},
    enrage:function(){now(function(t){crash(t,.25);tom(t,38,.7);tom(t+.15,36,.7)})},
    victory:function(){if(!ac||!cur)return;var t=ac.currentTime+.05;cur=null;clearInterval(timer);
      var seq=[[62,0,.18],[66,.18,.18],[69,.36,.18],[74,.54,.55],[70,1.1,.3],[72,1.4,.3],[74,1.7,1.4]];seq.forEach(function(x){tone(t+x[1],x[0],x[2],{type:"sawtooth",lp:2400,a:.01,d:.08,sus:.8,r:.3,v:.08,wet:.5});tone(t+x[1],x[0]-12,x[2],{type:"triangle",v:.06})});
      [[50,1.7],[57,1.7],[62,1.7],[66,1.7]].forEach(function(x){tone(t+x[1],x[0],2.2,{type:"sawtooth",lp:1500,a:.05,d:.4,sus:.7,r:1,v:.04,wet:.7})});kick(t+1.7,.9);crash(t+1.7,.3);
      out.gain.setValueAtTime(out.gain.value,t+3.2);out.gain.linearRampToValueAtTime(.0001,t+4.6);NX.emit("music",null)},
    defeat:function(){if(!ac||!cur)return;var t=ac.currentTime+.05;cur=null;clearInterval(timer);[[69,0],[65,.5],[64,1],[62,1.6]].forEach(function(x){tone(t+x[1],x[0],.9,{type:"triangle",a:.02,d:.2,sus:.6,r:.6,v:.06,wet:.7})});
      [50,53,57].forEach(function(m){tone(t+1.6,m,2.4,{type:"sine",a:.1,d:.5,sus:.6,r:1.2,v:.05,wet:.8})});out.gain.setValueAtTime(out.gain.value,t+3);out.gain.linearRampToValueAtTime(.0001,t+4.4);NX.emit("music",null)},
    unlock:function(){if(ctx()&&ac.state==="suspended")ac.resume()}};
  return api})();

/* ---------- where music plays ---------- */
function nxMusicRoute(p){var hub=p[0]==="world",lesson=p[0]==="lesson",boss=p[0]==="boss";
  if(boss)return;/* the boss arena starts the battle score when you press Fight */
  if(NXM.playing()==="battle"&&!boss)NXM.stop(.8);
  if(hub&&S.nx.mSpace&&NXGEST.ok)NXM.play("cosmos");else if(lesson&&S.nx.mFocus&&NXGEST.ok)NXM.play("focus");else if(NXM.playing()==="cosmos"&&!hub||NXM.playing()==="focus"&&!lesson)NXM.stop(1.5)}
var NXGEST={ok:false};
["pointerdown","keydown"].forEach(function(t){document.addEventListener(t,function(){if(NXGEST.ok)return;NXGEST.ok=true;setTimeout(function(){try{nxMusicRoute(NX.parts())}catch(e){}},60)},{capture:true,passive:true})});
NX.on("route",function(p){try{nxMusicRoute(p)}catch(e){}});

/* a music button wherever music can play */
function nxMusicBtnHTML(kind){var on=kind==="battle"?S.nx.mBattle!==false&&S.nx.music!==false:kind==="cosmos"?!!S.nx.mSpace&&S.nx.music!==false:!!S.nx.mFocus&&S.nx.music!==false;
  return '<button class="nx-mbtn'+(on?" on":"")+'" data-kind="'+kind+'" onclick="nxMusicToggle(this)" title="'+qEsc(T3("Music","Музыка","Musiqa"))+'" aria-label="'+qEsc(T3("Music","Музыка","Musiqa"))+'" aria-pressed="'+on+'">'+ic("note")+'<span class="nx-eq"><i></i><i></i><i></i></span></button>'}
function nxMusicToggle(b){var k=b.getAttribute("data-kind"),key=k==="battle"?"mBattle":k==="cosmos"?"mSpace":"mFocus",v=!(k==="battle"?S.nx.mBattle!==false:!!S.nx[key]);if(v)S.nx.music=true;S.nx[key]=v;saveS();NXGEST.ok=true;
  document.querySelectorAll('.nx-mbtn[data-kind="'+k+'"]').forEach(function(x){x.classList.toggle("on",v);x.setAttribute("aria-pressed",v)});
  if(!v){if(NXM.playing()===k||k==="battle"&&NXM.playing()==="battle")NXM.stop(.6)}else{if(k==="battle"){if(typeof QBT!=="undefined"&&QBT&&QBT.started&&!QBT.done)NXM.play("battle",{inten:QBT.mi||1})}else NXM.play(k)}
  toast(v?T3("Music on","Музыка включена","Musiqa yoqildi"):T3("Music off","Музыка выключена","Musiqa oʻchirildi"))}
NX.on("music",function(n){document.querySelectorAll(".nx-mbtn").forEach(function(b){b.classList.toggle("playing",!!n&&b.getAttribute("data-kind")===n)})});
/* the universe gets a music button next to its sound button; lessons get one in the player bar */
NX.on("route",function(p){setTimeout(function(){if(p[0]==="world"){var t=document.querySelector(".uv-top .uv-tools,.uv-top");if(t&&!t.querySelector(".nx-mbtn")){var snd=t.querySelector('[onclick*="Sound"],[onclick*="sound"],[onclick*="sfx"]');var h=nxMusicBtnHTML("cosmos");if(snd)snd.insertAdjacentHTML("afterend",h);else t.insertAdjacentHTML("beforeend",h)}}
  if(p[0]==="lesson"){var pt=document.querySelector(".pl-top");if(pt&&!pt.querySelector(".nx-mbtn")){var f=pt.querySelector(".lesson-focus");if(f)f.insertAdjacentHTML("beforebegin",nxMusicBtnHTML("focus"));else pt.insertAdjacentHTML("beforeend",nxMusicBtnHTML("focus"))}}},80)});

nxSetting(function(box){nxSwitch(box,T3("Music","Музыка","Musiqa"),T3("Battle score in boss fights, space ambience, focus beats","Музыка в битвах с боссами, космический эмбиент, музыка для фокуса","Boss janglarida musiqa, koinot ambienti, diqqat uchun musiqa"),S.nx.music!==false,function(v){S.nx.music=v;saveS();if(!v)NXM.stop(.5);else nxMusicRoute(NX.parts())});
  nxSeg(box,T3("Where music plays","Где играет музыка","Musiqa qayerda chalinadi"),T3("Tap to switch each one","Нажми, чтобы включить или выключить","Har birini yoqish yoki oʻchirish uchun bos"),[],"",function(){});
  var r=box.lastChild,sg=r.querySelector(".seg");[["mBattle",T3("Boss battles","Битвы с боссами","Boss janglari")],["mSpace",T3("Universe","Вселенная","Koinot")],["mFocus",T3("Lessons","Уроки","Darslar")]].forEach(function(x){var on=x[0]==="mBattle"?S.nx.mBattle!==false:!!S.nx[x[0]];var b=document.createElement("button");b.textContent=x[1];b.className=on?"on":"";b.onclick=function(){var v=!b.classList.contains("on");S.nx[x[0]]=v;saveS();b.classList.toggle("on",v);NXGEST.ok=true;nxMusicRoute(NX.parts())};sg.appendChild(b)});
  var vr=document.createElement("div");vr.className="setrow";vr.innerHTML='<div><b>'+T3("Music volume","Громкость музыки","Musiqa balandligi")+'</b><small>'+T3("Separate from sound effects","Отдельно от звуковых эффектов","Ovoz effektlaridan alohida")+'</small></div><input type="range" min="0" max="1" step="0.05" value="'+(S.nx.mvol===undefined?.55:S.nx.mvol)+'" class="nx-range">';vr.querySelector("input").oninput=function(){NXM.volume(+this.value)};box.appendChild(vr)});
