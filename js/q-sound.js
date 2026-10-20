/* =====================================================================
   AXIOM QUEST — cinematic sound (Web Audio, no files)
   a shared reverb "space", stereo placement, and the sounds of the
   quest: hover glints, Axilotti's look / crouch / jump, the portal
   opening, the warp tunnel, the landing boom, wind for flights,
   boss hits, and a level-up fanfare.
   Respects the existing "Sound effects" switch and volume.
   ===================================================================== */
var QS=(function(){
  var bus=null,rev=null,ctxRef=null;
  function C(){var c=audio();if(!c)return null;if(c!==ctxRef){ctxRef=c;bus=null}if(!bus){bus=c.createGain();bus.gain.value=1;var comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;bus.connect(comp);comp.connect(c.destination);
      rev=c.createConvolver();rev.buffer=impulse(c,2.6,2.2);var rg=c.createGain();rg.gain.value=.42;rev.connect(rg);rg.connect(comp)}return c}
  function vol(){return S.sfxVol===undefined?1:S.sfxVol}
  function impulse(c,sec,decay){var n=Math.floor(c.sampleRate*sec),b=c.createBuffer(2,n,c.sampleRate);for(var ch=0;ch<2;ch++){var d=b.getChannelData(ch);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,decay)}return b}
  var NB=null;function noise(c){if(NB&&NB.sampleRate===c.sampleRate)return NB;var n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0),last=0;for(var i=0;i<n;i++){var w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=w*.55+last*3.2}NB=b;return b}
  /* route a node to the dry bus + reverb, with stereo position p (-1..1) */
  function out(c,node,p,wet){var g=c.createGain();g.gain.value=1;var last=node;if(c.createStereoPanner&&p){var pn=c.createStereoPanner();pn.pan.value=Math.max(-1,Math.min(1,p));node.connect(pn);last=pn}last.connect(g);g.connect(bus);if(wet!==0){var s=c.createGain();s.gain.value=wet===undefined?.6:wet;last.connect(s);s.connect(rev)}return g}
  function env(c,g,t,a,peak,d,end){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak*vol()),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);if(end)g.gain.setValueAtTime(0,t+a+d+.01)}
  function tone(c,o){var t=(o.t||c.currentTime)+(o.at||0),osc=c.createOscillator(),g=c.createGain();osc.type=o.type||"sine";osc.frequency.setValueAtTime(o.f,t);if(o.f2)osc.frequency.exponentialRampToValueAtTime(o.f2,t+(o.glide||o.d));if(o.det)osc.detune.value=o.det;
    var node=osc;if(o.lp){var f=c.createBiquadFilter();f.type="lowpass";f.frequency.setValueAtTime(o.lp,t);if(o.lp2)f.frequency.exponentialRampToValueAtTime(o.lp2,t+o.d);f.Q.value=o.q||1;osc.connect(f);node=f}
    node.connect(g);env(c,g,t,o.a||.01,o.v||.1,o.d);out(c,g,o.p,o.wet);osc.start(t);osc.stop(t+(o.a||.01)+o.d+.1)}
  function hiss(c,o){var t=(o.t||c.currentTime)+(o.at||0),s=c.createBufferSource();s.buffer=noise(c);s.loop=true;var f=c.createBiquadFilter();f.type=o.ft||"bandpass";f.frequency.setValueAtTime(o.f,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+(o.glide||o.d));f.Q.value=o.q||1.2;
    var g=c.createGain();s.connect(f);f.connect(g);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,(o.v||.1)*vol()),t+(o.a||.05));g.gain.exponentialRampToValueAtTime(.0001,t+(o.a||.05)+o.d);out(c,g,o.p,o.wet);s.start(t);s.stop(t+(o.a||.05)+o.d+.1);return {f:f,g:g,s:s}}
  var PENTA=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5,1567.98,1760];
  var lastHover=0;
  var api={
    hover:function(p){var now=Date.now();if(now-lastHover<70)return;lastHover=now;var c=C();if(!c)return;tone(c,{f:1760+Math.random()*400,type:"sine",a:.004,d:.12,v:.025,p:p,wet:.8})},
    tap:function(p){var c=C();if(!c)return;tone(c,{f:880,f2:1320,glide:.05,type:"triangle",a:.004,d:.09,v:.05,p:p})},
    select:function(p){var c=C();if(!c)return;[0,2,4,7].forEach(function(k,i){tone(c,{f:PENTA[k],type:"triangle",at:i*.055,a:.005,d:.32,v:.06,p:p,wet:.9})})},
    look:function(p){var c=C();if(!c)return;tone(c,{f:520,f2:780,glide:.12,type:"sine",a:.01,d:.18,v:.07,p:p});tone(c,{f:1040,f2:1560,glide:.12,type:"sine",a:.01,d:.14,v:.025,p:p})},
    crouch:function(){var c=C();if(!c)return;tone(c,{f:220,f2:110,glide:.25,type:"sine",a:.02,d:.28,v:.09,wet:.2})},
    jump:function(p){var c=C();if(!c)return;tone(c,{f:260,f2:980,glide:.32,type:"sine",a:.01,d:.38,v:.11,p:p,wet:.5});tone(c,{f:520,f2:1960,glide:.32,type:"triangle",a:.01,d:.3,v:.03,p:p});hiss(c,{f:500,f2:4200,glide:.5,d:.55,v:.06,q:.9,p:p})},
    portal:function(p){var c=C();if(!c)return;var t=c.currentTime;
      /* deep swelling drone */
      [55,82.4,110].forEach(function(f,i){tone(c,{f:f,type:"sawtooth",a:.6,d:1.7,v:.045,lp:180,lp2:2400,q:6,p:p*(i-1)*.5,wet:.7,det:i*7})});
      /* shimmering bells rising */
      for(var k=0;k<14;k++)tone(c,{f:PENTA[k%PENTA.length]*(k>9?2:1),type:"sine",at:.15+k*.07,a:.005,d:.6,v:.035,p:Math.sin(k)*.8,wet:1});
      /* reversed-cymbal swell */
      hiss(c,{ft:"highpass",f:2000,f2:9000,glide:1.6,a:1.5,d:.25,v:.09,q:.5,wet:.9})},
    warp:function(){var c=C();if(!c)return;var h=hiss(c,{f:300,f2:5200,glide:1.4,a:.25,d:1.4,v:.16,q:2.4,wet:.6});
      var t=c.currentTime,l=c.createOscillator(),lg=c.createGain();l.frequency.value=7;lg.gain.value=900;l.connect(lg);lg.connect(h.f.frequency);l.start(t);l.stop(t+1.8);
      tone(c,{f:80,f2:640,glide:1.4,type:"sawtooth",a:.2,d:1.3,v:.05,lp:400,lp2:3000,q:3,wet:.5});
      tone(c,{f:160,f2:1280,glide:1.4,type:"sine",a:.2,d:1.3,v:.04})},
    boom:function(){var c=C();if(!c)return;tone(c,{f:95,f2:38,glide:.6,type:"sine",a:.005,d:.9,v:.32,wet:.5});hiss(c,{ft:"lowpass",f:900,f2:120,glide:.6,a:.005,d:.7,v:.22,q:.7,wet:.6});
      [523.25,659.25,783.99,1046.5,1318.5].forEach(function(f,i){tone(c,{f:f,type:"triangle",at:.05+i*.03,a:.01,d:1.6,v:.045,p:(i-2)*.3,wet:1})})},
    land:function(){var c=C();if(!c)return;tone(c,{f:180,f2:70,glide:.18,type:"sine",a:.004,d:.25,v:.16,wet:.3});hiss(c,{ft:"lowpass",f:600,d:.2,a:.004,v:.08,wet:.2})},
    wind:function(sec){var c=C();if(!c)return;sec=sec||3;var h=hiss(c,{ft:"bandpass",f:500,f2:900,glide:sec,a:.7,d:sec,v:.14,q:.6,wet:.4});var t=c.currentTime,l=c.createOscillator(),lg=c.createGain();l.frequency.value=.35;lg.gain.value=380;l.connect(lg);lg.connect(h.f.frequency);l.start(t);l.stop(t+sec+1);
      tone(c,{f:196,type:"sine",a:.8,d:sec,v:.03,wet:1});tone(c,{f:293.66,type:"sine",a:1,d:sec,v:.025,wet:1});tone(c,{f:392,type:"sine",at:.6,a:1,d:sec-.4,v:.02,wet:1})},
    fanfare:function(){var c=C();if(!c)return;var seq=[[392,0,.14],[523.25,.14,.14],[659.25,.28,.14],[783.99,.42,.5],[659.25,.95,.14],[783.99,1.09,.9]];
      seq.forEach(function(s){tone(c,{f:s[0],type:"sawtooth",at:s[1],a:.02,d:s[2]+.2,v:.05,lp:900,lp2:3200,q:2,wet:.7});tone(c,{f:s[0]/2,type:"triangle",at:s[1],a:.02,d:s[2]+.2,v:.05})});
      [523.25,659.25,783.99].forEach(function(f){tone(c,{f:f,type:"triangle",at:1.09,a:.05,d:1.4,v:.04,wet:1})});
      for(var k=0;k<8;k++)tone(c,{f:2000+Math.random()*2200,type:"sine",at:1.15+k*.06,a:.004,d:.15,v:.02,p:Math.random()*2-1,wet:1})},
    hit:function(p){var c=C();if(!c)return;tone(c,{f:880,f2:220,glide:.2,type:"square",a:.003,d:.2,v:.05,lp:3000,p:p});hiss(c,{f:2400,f2:600,glide:.2,a:.003,d:.22,v:.12,q:1,p:p})},
    crit:function(p){var c=C();if(!c)return;api.hit(p);[1046.5,1318.5,1567.98,2093].forEach(function(f,i){tone(c,{f:f,type:"triangle",at:.05+i*.05,a:.004,d:.3,v:.05,p:p,wet:1})})},
    hurt:function(){var c=C();if(!c)return;tone(c,{f:300,f2:90,glide:.35,type:"sawtooth",a:.005,d:.4,v:.08,lp:1200});hiss(c,{ft:"lowpass",f:700,a:.003,d:.3,v:.12})},
    roar:function(){var c=C();if(!c)return;tone(c,{f:90,f2:60,glide:.9,type:"sawtooth",a:.08,d:.9,v:.08,lp:500,lp2:900,q:4,wet:.6});hiss(c,{f:350,f2:200,glide:.9,a:.08,d:.9,v:.1,q:3,wet:.6})},
    chest:function(){var c=C();if(!c)return;tone(c,{f:140,f2:90,glide:.15,type:"square",a:.003,d:.15,v:.04,lp:800});PENTA.forEach(function(f,i){tone(c,{f:f*1.0,type:"sine",at:.18+i*.045,a:.004,d:.5,v:.03,p:(i%2?.5:-.5),wet:1})})},
    breath:function(inhale,len,v){var c=C();if(!c)return;len=len||.38;hiss(c,{ft:"bandpass",f:inhale?900:700,f2:inhale?1500:500,glide:len,a:len*.55,d:len*.45,v:(v||.035),q:.7,wet:.15})}
  };
  return api})();
function qsfx(k,p){try{if(S.sfx===false)return;QS[k]&&QS[k](p)}catch(e){}}
