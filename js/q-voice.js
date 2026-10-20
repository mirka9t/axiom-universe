/* =====================================================================
   AXIOM QUEST — Axilotti's human voice
   · picks the most natural voice the device has (Natural / Neural /
     Premium / Enhanced first) in English, Russian and Uzbek
   · Uzbek: a real Uzbek voice if present; otherwise a Turkish voice
     with Turkish spelling, or a Russian voice reading Uzbek Cyrillic
   · speaks sentence by sentence with emotion: excited, curious,
     gentle, thoughtful or warm — each with its own speed, pitch and
     loudness, a little natural wobble, and pitch that settles as a
     thought ends
   · breathes: a soft inhale before longer sentences, pauses that
     follow the punctuation, and her chest rises when she breathes in
   ===================================================================== */
var QVX={mood:null};
(function(v){if(!v.hv2){v.hv2=1;if(v.pitch===1.25||v.pitch===undefined)v.pitch=1.08;if(v.rate===1)v.rate=.98;if(v.breath===undefined)v.breath=true;if(v.emo===undefined)v.emo=true;if(v.vnameUz===undefined)v.vnameUz="";saveS()}})(S.voice);

/* ---------------- choosing the voice ---------------- */
var QVPREF={en:["Ava Online (Natural)","Emma Online (Natural)","Jenny Online (Natural)","Aria Online (Natural)","Michelle Online (Natural)","Ana Online (Natural)","Ava (Premium)","Zoe (Premium)","Samantha (Enhanced)","Allison (Enhanced)","Google US English","Samantha","Microsoft Aria","Microsoft Jenny","Karen","Moira","Tessa","Google UK English Female","Zira"],
  ru:["Svetlana Online (Natural)","Dariya Online (Natural)","Milena (Enhanced)","Katya (Enhanced)","Google русский","Milena","Microsoft Irina","Katya","Svetlana"],
  uz:["Madina Online (Natural)","Sardor Online (Natural)","Madina","Sardor"],tr:["Emel Online (Natural)","Yelda (Enhanced)","Yelda","Google Türkçe","Microsoft Tolga","Filiz"]};
function qvScore(v,pre){var n=v.name||"",s=0;if(/natural|neural/i.test(n))s+=40;if(/premium/i.test(n))s+=34;if(/enhanced/i.test(n))s+=26;if(/online/i.test(n))s+=8;if(/google/i.test(n))s+=12;if(v.localService===false)s+=2;
  var P=QVPREF[pre]||[];for(var i=0;i<P.length;i++)if(n.indexOf(P[i])>-1){s+=30-i;break}if(pre==="en"&&/en[-_]us/i.test(v.lang))s+=6;if(/male|guy|david|mark|george|daniel|alex\b|fred|tolga|sardor/i.test(n)&&!/female/i.test(n))s-=12;return s}
function qvFind(pre){var L=vLoad(),c=L.filter(function(v){return (v.lang||"").toLowerCase().replace("_","-").indexOf(pre)===0});if(!c.length)return null;
  var want=pre==="ru"?S.voice.vnameRu:pre==="uz"?S.voice.vnameUz:pre==="en"?S.voice.vname:"";if(want){var w=c.filter(function(v){return v.name===want})[0];if(w)return w}
  return c.sort(function(a,b){return qvScore(b,pre)-qvScore(a,pre)})[0]}
/* returns {voice, lang, conv} — conv rewrites the text for the voice that will read it */
function qvRoute(lang){if(lang==="uz"){var u=qvFind("uz");if(u)return {voice:u,lang:"uz"};var t=qvFind("tr");if(t)return {voice:t,lang:"tr",conv:uzToTr};var r=qvFind("ru");if(r)return {voice:r,lang:"ru",conv:uzToCyr};return {voice:qvFind("en"),lang:"en"}}
  return {voice:qvFind(lang==="ru"?"ru":"en"),lang:lang==="ru"?"ru":"en"}}
vPick=function(lang){return qvRoute(lang).voice};
function uzNorm(s){return String(s).replace(/[ʻʼ‘’`']/g,"ʻ")}
function uzToTr(s){return uzNorm(s).replace(/oʻ/gi,function(m){return m[0]==="O"?"O":"o"}).replace(/gʻ/gi,function(m){return m[0]==="G"?"Ğ":"ğ"}).replace(/sh/g,"ş").replace(/Sh|SH/g,"Ş").replace(/ch/g,"ç").replace(/Ch|CH/g,"Ç").replace(/q/g,"k").replace(/Q/g,"K").replace(/x/g,"h").replace(/X/g,"H").replace(/j/g,"c").replace(/J/g,"C").replace(/ʻ/g,"")}
function uzToCyr(s){s=uzNorm(s);var M=[["oʻ","ў"],["Oʻ","Ў"],["gʻ","ғ"],["Gʻ","Ғ"],["sh","ш"],["Sh","Ш"],["SH","Ш"],["ch","ч"],["Ch","Ч"],["ya","я"],["Ya","Я"],["yo","ё"],["Yo","Ё"],["yu","ю"],["Yu","Ю"],["ye","е"],["Ye","Е"],["ʻ","ъ"]];M.forEach(function(p){s=s.split(p[0]).join(p[1])});
  var A={a:"а",b:"б",d:"д",e:"е",f:"ф",g:"г",h:"ҳ",i:"и",j:"ж",k:"к",l:"л",m:"м",n:"н",o:"о",p:"п",q:"қ",r:"р",s:"с",t:"т",u:"у",v:"в",x:"х",y:"й",z:"з",c:"с",w:"в"};
  s=s.replace(/(^|[\s(«"—-])e/g,"$1э").replace(/(^|[\s(«"—-])E/g,"$1Э");
  s=s.replace(/[a-zA-Z]/g,function(ch){var lo=ch.toLowerCase(),r=A[lo]||ch;return ch===lo?r:r.toUpperCase()});
  /* a Russian voice has no ў ғ қ ҳ — use the nearest Russian letters */
  return s.replace(/ў/g,"у").replace(/Ў/g,"У").replace(/ғ/g,"г").replace(/Ғ/g,"Г").replace(/қ/g,"к").replace(/Қ/g,"К").replace(/ҳ/g,"х").replace(/Ҳ/g,"Х")}
var _vLangQ=vLang;
function qLooksEnglish(t){var w=String(t).toLowerCase().match(/[a-z']+/g)||[];if(!w.length)return false;var E={the:1,and:1,is:1,of:1,to:1,you:1,that:1,it:1,in:1,for:1,a:1,are:1,this:1,with:1,on:1,was:1,be:1,not:1,or:1,which:1,what:1,its:1,can:1,they:1,their:1,he:1,she:1,we:1,i:1},n=0;w.forEach(function(x){if(E[x])n++});return n/w.length>.12}
vLang=function(t){if(/[а-яё]/i.test(t))return "ru";if(LANG()==="uz"&&!qLooksEnglish(t))return "uz";return "en"};

/* ---------------- emotion → prosody ---------------- */
var QMOODS={excited:[1.06,1.12,1],curious:[1,1.07,1],gentle:[.91,.95,.88],thoughtful:[.9,.97,.94],warm:[.98,1.02,1],calm:[.93,.99,.92]};
function qvMood(text,given){if(given&&QMOODS[given])return given;var t=String(text).toLowerCase();
  if(/\b(oops|oof|sorry|don'?t worry|tough|mistake|hard one|survived)\b|не переживай|ошиб|ох\b|xato|qiyin|voy\b/.test(t))return "gentle";
  if(/!\s*["»”)]?$/.test(t)||/\b(great|awesome|amazing|yes|victory|nailed|we did it|let'?s go|wow)\b|отлично|ура|победа|barakalla|zoʻr|ajoyib|gʻalaba|ketdik/.test(t))return "excited";
  if(/\?\s*["»”)]?$/.test(t))return "curious";
  if(/\b(hmm|let'?s think|imagine|notice|why)\b|представь|подумаем|почему|tasavvur|oʻylab|nega/.test(t))return "thoughtful";
  return "warm"}
function qvProsody(text,i,n,mood){var m=S.voice.emo===false?"warm":qvMood(text,i===0?mood:null),M=QMOODS[m],r=M[0],p=M[1],v=M[2];
  p*=1+(i===0?.03:0)-Math.min(.05,i*.012);r*=1+(Math.random()-.5)*.05;p*=1+(Math.random()-.5)*.06;if(String(text).length<26)r*=1.04;if(String(text).length>150)r*=.97;return {r:r,p:p,v:v,m:m}}
function qvGap(text){var t=String(text).trim();return /\?["»”)]?$/.test(t)?420:/!["»”)]?$/.test(t)?320:/[.…]["»”)]?$/.test(t)?300:/[:;]$/.test(t)?220:/,$/.test(t)?160:140}
function qvInhale(svgs,len){if(S.voice.breath===false)return;try{QS.breath(true,len||.34,.032)}catch(e){}(svgs||MOUTH.svgs||[]).forEach(function(s){s.classList.remove("q-inhale");void s.getBoundingClientRect();s.classList.add("q-inhale");setTimeout(function(){s.classList.remove("q-inhale")},620)})}

/* ---------------- the speaking engine (replaces the old one) ---------------- */
ttsPlay=function(chunks,cb,o){o=o||{};var ss=window.speechSynthesis,me={dead:false},i=0,first=true,wd=null,est=null,gapT=null,mood=QVX.mood;QVX.mood=null;
  me.stop=function(){me.dead=true;clearTimeout(wd);clearTimeout(est);clearTimeout(gapT);MOUTH.osc=false;try{ss&&ss.cancel()}catch(e){}};
  if(!ss||!window.SpeechSynthesisUtterance){setTimeout(function(){cb.fail&&cb.fail()},0);me.dead=true;return me}
  function estimate(ci,rate){var c=chunks[ci],k=0,per=60000/(170*(rate||1));
    (function step(){if(me.dead||c.gotB||k>=c.starts.length)return;cb.word&&cb.word(ci,c.starts[k]/Math.max(1,c.show.length));var nn=sylN(c.words[k]);k++;est=setTimeout(step,per*Math.max(.55,nn*.6))})()}
  function speakChunk(){if(me.dead)return;if(i>=chunks.length){MOUTH.osc=false;cb.done&&cb.done();return}
    var c=chunks[i],ci=i,started=false,lg=vLang(c.say);if(o.lang==="ru"&&lg==="en"&&/[а-я]/i.test(c.say))lg="ru";var rt=qvRoute(lg),txt=rt.conv?rt.conv(c.say):c.say,pr=qvProsody(c.say,ci,chunks.length,mood);
    var u=new SpeechSynthesisUtterance(txt);if(rt.voice){u.voice=rt.voice;u.lang=rt.voice.lang}else u.lang={ru:"ru-RU",uz:"uz-UZ",tr:"tr-TR"}[rt.lang]||"en-US";
    var baseR=o.rate||1,baseP=o.pitch||1;u.rate=Math.max(.5,Math.min(2,baseR*pr.r));u.pitch=Math.max(.1,Math.min(2,baseP*pr.p));u.volume=Math.max(.2,Math.min(1,pr.v));
    u.onstart=function(){if(me.dead)return;started=true;first=false;clearTimeout(wd);MOUTH.osc=true;cb.chunk&&cb.chunk(ci);estimate(ci,u.rate)};
    u.onboundary=function(e){if(me.dead||(e.name&&e.name!=="word"))return;c.gotB=true;clearTimeout(est);MOUTH.kick();if(!rt.conv)cb.word&&cb.word(ci,(e.charIndex||0)/Math.max(1,txt.length));else cb.word&&cb.word(ci,(e.charIndex||0)/Math.max(1,txt.length))};
    u.onend=function(){if(me.dead)return;clearTimeout(est);clearTimeout(wd);MOUTH.osc=false;i++;var g=qvGap(c.show)*(o.gap?o.gap/110:1)/Math.max(.7,baseR),nx=chunks[i];
      if(nx&&nx.say.length>48&&S.voice.breath!==false&&Math.random()<.75){g=Math.max(g,380);gapT=setTimeout(function(){qvInhale()},Math.max(0,g-380))}gapT=setTimeout(speakChunk,g)};
    u.onerror=function(e){if(me.dead)return;clearTimeout(est);clearTimeout(wd);MOUTH.osc=false;if(first&&!started){me.dead=true;cb.fail&&cb.fail()}else{i++;gapT=setTimeout(speakChunk,60)}};
    try{ss.speak(u)}catch(err){me.dead=true;cb.fail&&cb.fail();return}
    var slow=rt.voice&&/online|natural/i.test(rt.voice.name||"");
    wd=setTimeout(function(){if(started||me.dead)return;try{ss.cancel()}catch(e){}if(first){me.dead=true;cb.fail&&cb.fail()}else{i++;speakChunk()}},first?(slow?4200:2800):5000)}
  try{if(ss.speaking||ss.pending)ss.cancel()}catch(e){}
  var total=chunks.reduce(function(s,c){return s+c.say.length},0);
  if(total>70&&S.voice.breath!==false){setTimeout(function(){if(!me.dead)qvInhale()},40);gapT=setTimeout(speakChunk,360)}else gapT=setTimeout(speakChunk,70);
  return me};

/* moods reach the engine through axiSay(text,{mood}) */
(function(){var _asQ=axiSay;axiSay=function(text,o){o=o||{};QVX.mood=o.mood||null;if(!o.lang)o.lang=vLang(String(text||""));return _asQ(text,o)}})();
/* chirps follow the mood too: higher and bouncier when excited, lower and slower when gentle */
(function(){var _vb=vBlip;vBlip=function(v,ms){var p=S.voice.pitch;var m=QVX._chirpMood;if(m==="excited")S.voice.pitch=p*1.12;else if(m==="gentle")S.voice.pitch=p*.92;_vb(v,ms);S.voice.pitch=p}})();

/* ---------------- settings: Uzbek voice + breathing + emotions ---------------- */
(function(){var _soV=settingsOpen;settingsOpen=function(){_soV();var set=document.querySelector(".modal.settings .set");if(!set)return;
  var vs=set.querySelector('[id^="vName_"]'),anchor=vs?vs.closest(".setrow"):null;
  var uzVoices=vLoad().filter(function(v){return /^(uz|tr)/i.test(v.lang||"")});
  var html='<div class="setrow"><div><b>'+T3("Human voice","Живой голос","Jonli ovoz")+'</b><small>'+T3("Axilotti breathes between sentences and changes her tone with emotion","Аксилотти дышит между фразами и меняет интонацию по эмоциям","Aksilotti gaplar orasida nafas oladi va ohangini his-tuygʻuga qarab oʻzgartiradi")+'</small></div><div class="seg"><button class="'+(S.voice.breath!==false?"on":"")+'" data-qv="breath">'+T3("Breathing","Дыхание","Nafas")+'</button><button class="'+(S.voice.emo!==false?"on":"")+'" data-qv="emo">'+T3("Emotions","Эмоции","Hissiyot")+'</button></div></div>'+
    '<div class="setrow"><div><b>'+T3("Uzbek voice","Узбекский голос","Oʻzbekcha ovoz")+'</b><small>'+(qvFind("uz")?T3("An Uzbek voice was found on this device","На устройстве найден узбекский голос","Bu qurilmada oʻzbekcha ovoz bor"):T3("No Uzbek voice here — I read Uzbek with the closest voice (Turkish or Russian)","Узбекского голоса нет — читаю ближайшим голосом (турецким или русским)","Oʻzbekcha ovoz yoʻq — eng yaqin ovoz bilan oʻqiyman (turkcha yoki ruscha)"))+'</small></div>'+(uzVoices.length?'<select class="search" id="vName_uz" style="max-width:220px"><option value="">'+T3("Automatic","Автоматически","Avtomatik")+'</option>'+uzVoices.map(function(v){return '<option'+(S.voice.vnameUz===v.name?" selected":"")+'>'+esc(v.name)+'</option>'}).join("")+'</select>':'')+'</div>';
  if(anchor)anchor.insertAdjacentHTML("afterend",html);else set.insertAdjacentHTML("beforeend",html);
  set.querySelectorAll("[data-qv]").forEach(function(b){b.onclick=function(){var k=b.getAttribute("data-qv");S.voice[k]=S.voice[k]===false;saveS();b.classList.toggle("on",S.voice[k]!==false);if(k==="breath"&&S.voice.breath!==false)qvInhale()}});
  var su=el("vName_uz");if(su)su.onchange=function(){S.voice.vnameUz=this.value;saveS()}}})();
/* the test line in settings speaks the current language */
axiTest=function(){VG=true;var d=document.querySelector(".modal.settings .vtest .axi")||document.querySelector("#axiBuddy .axi");
  axiSay(T3("Hi! I'm Axilotti. Listen — I can breathe, and I can sound excited! Or calm… and curious, too?","Привет! Я Аксилотти. Послушай — я умею дышать и звучать радостно! Или спокойно… и даже с любопытством?","Salom! Men Aksilottiman. Eshit — men nafas olaman va xursand ovozda gapira olaman! Yoki sokin… hatto qiziquvchan ham?"),{axi:d,bubble:document.querySelector(".modal.settings .vtest-t"),force:1})};
