/* =====================================================================
   AXIOM NEXUS — core
   The Nexus files (nx-*.js) sit on top of everything else and make the
   universe clearer, deeper and more alive. This one is shared by all:
   · NX — a tiny event bus ("route" after every page draw) + settings
     stored with your progress (S.nx)
   · more icons, and every emoji in the interface becomes an icon
     (the old map in ui1.js only knew ~75 of the ~170 emoji in use)
   · one identity everywhere: AXIOM Universe — no leftover
     "SAT Math · 0 → 800" or "4 worlds" from earlier versions
   · a universe-aware welcome (goals, daily minutes, SAT details only
     if you want SAT) instead of SAT-only questions for everyone
   · page tips that never cover what you're reading
   ===================================================================== */
var NX=(function(){var H={};
  function rm(){return (window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)||S.qworld==="still"}
  function parts(){return (location.hash.replace(/^#/,"")||"/").split("?")[0].split("/").filter(Boolean)}
  return {v:"5.0",
    on:function(e,f){(H[e]=H[e]||[]).push(f)},
    emit:function(e,a){(H[e]||[]).forEach(function(f){try{f(a)}catch(x){if(window.console)console.error(x)}})},
    rm:rm,parts:parts,
    realm:function(){return typeof QCUR!=="undefined"?QCUR:"math"},
    sys:function(){try{return uSysOf(NX.realm())}catch(e){return null}},
    lang:function(){try{return LANG()}catch(e){return "en"}},
    /* run once per element */
    once:function(n,k){if(!n||n["__nx_"+k])return false;n["__nx_"+k]=1;return true},
    idle:function(f,t){(window.requestIdleCallback||function(g){return setTimeout(g,t||400)})(f,{timeout:t||1500})},
    hash:function(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
  }})();
if(!S.nx||typeof S.nx!=="object")S.nx={};
(function(){var D={bg:"cosmos",music:true,mvol:.55,mBattle:true,mSpace:false,mFocus:false,brain:"auto",llm:"",tipsSeen:0,obDone:0};for(var k in D)if(S.nx[k]===undefined)S.nx[k]=D[k]})();

/* every finished page draw tells the Nexus modules where we are */
(function(){var _rNX=router;router=function(){var out=_rNX.apply(this,arguments);try{NX.emit("route",NX.parts())}catch(e){}return out}})();

/* ---------------- more icons (same 24-grid stroke style as ICONS) ---------------- */
Object.assign(ICONS,{
  checkCircle:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M8 12.5l2.8 2.8L16 9.5",
  xCircle:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M9 9l6 6 M15 9l-6 6",
  info:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M12 11v6 M12 7.5h.01",
  smile:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M8.5 14.5c1.8 2 5.2 2 7 0 M9 9.5h.01 M15 9.5h.01",
  handWave:"M7 11V6.5a1.5 1.5 0 0 1 3 0V11 M10 10V4.5a1.5 1.5 0 0 1 3 0V10 M13 10V5.5a1.5 1.5 0 0 1 3 0V12 M16 10.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.4 14a1.5 1.5 0 0 1 2.5-1.6L7 14",
  party:"M4 20l4.5-12L16 15.5z M8.5 8l7.5 7.5 M14 3v2 M19 5l-1.5 1.5 M21 10h-2 M12 8c1-1.5 1-3 0-4.5",
  dumbbell:"M6 7v10 M18 7v10 M3 9.5v5 M21 9.5v5 M6 12h12",
  leaf:"M5 19c0-8 5-14 15-15-1 10-7 15-15 15z M5 19l8-8",
  magnet:"M5 4h4v8a3 3 0 0 0 6 0V4h4v8a7 7 0 0 1-14 0z M5 8h4 M15 8h4",
  microscope:"M6 21h12 M10 3h4 M11 3v7 M13 3v7 M10 10h4l-1 3h-2z M16 11a6 6 0 0 1-2 10 M8 17a5 5 0 0 0 4 1",
  virus:"M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 2v4 M12 18v4 M2 12h4 M18 12h4 M4.9 4.9l2.8 2.8 M16.3 16.3l2.8 2.8 M4.9 19.1l2.8-2.8 M16.3 7.7l2.8-2.8",
  sunrise:"M3 18h18 M6 18a6 6 0 0 1 12 0 M12 3v4 M4.2 9.2l1.4 1.4 M19.8 9.2l-1.4 1.4 M9 21h6",
  trendDown:"M3 7l6 6 4-4 8 8 M15 17h6v-6",
  image:"M3 5h18v14H3z M3 15l5-5 4 4 3-3 6 6 M15.5 9h.01",
  link:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  candle:"M10 9h4v12h-4z M12 9V6 M12 2c1 1.3 1.5 2.3 1.5 3a1.5 1.5 0 0 1-3 0c0-.7.5-1.7 1.5-3z",
  vase:"M9 3h6 M10 3v3c-3 1.5-5 4-5 7.5A6.5 6.5 0 0 0 12 21a6.5 6.5 0 0 0 7-7.5c0-3.5-2-6-5-7.5V3 M7 11h10",
  hook:"M14 3v11a5 5 0 0 1-10 0v-3l3 3 M14 3l-2 2 M14 3l2 2",
  megaphone:"M3 11v2a2 2 0 0 0 2 2h1l2 5h2l-1-5 9 4V5L9 9H5a2 2 0 0 0-2 2z M21 10v4",
  masks:"M3 4h8v6a4 4 0 0 1-8 0z M13 9h8v6a4 4 0 0 1-8 0z M5.5 7h.01 M8.5 7h.01 M5.5 11c.8.7 2.2.7 3 0 M15.5 12h.01 M18.5 12h.01 M15.5 17c.8-.7 2.2-.7 3 0",
  handshake:"M2 11l4-4 3 1.5L12 7l3 1.5L18 7l4 4 M6 7l-2 7 5 5 1.5-1 2 1 2-1.2 1.8 1L21 14l-3-7 M9 13l2 2 M11.5 11.5l2 2",
  gem:"M6 3h12l3 6-9 12L3 9z M3 9h18 M9 3l3 6 3-6 M12 9v12",
  comet:"M21 3L11 13 M15 3l-6 6 M21 9l-6 6 M8 21a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
  run:"M13 4.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z M7 21l3-6 3 2v5 M9 12l2-4 4 2 3 3 M6 9l3-2",
  sliders:"M4 21v-7 M4 10V3 M12 21v-9 M12 8V3 M20 21v-5 M20 12V3 M2 14h4 M10 8h4 M18 16h4",
  axo:"M6 12.5a6 5 0 1 0 12 0 6 5 0 0 0-12 0z M5.5 9.5L3 7.5 M5 12.5H2 M5.5 15.5L3 17.5 M18.5 9.5l2.5-2 M19 12.5h3 M18.5 15.5l2.5 2 M10 11.5h.01 M14 11.5h.01 M10.5 14.5c.8.6 2.2.6 3 0",
  cpu:"M7 7h10v10H7z M10 10h4v4h-4z M9 3v4 M15 3v4 M9 17v4 M15 17v4 M3 9h4 M3 15h4 M17 9h4 M17 15h4",
  dome:"M4 21h16 M6 21v-7 M18 21v-7 M5 14h14 M6 14a6 6 0 0 1 12 0 M12 8V4 M10 21v-3a2 2 0 0 1 4 0v3",
  shirt:"M8 3l4 2 4-2 5 3-2 4-3-1v12H8V9L5 10 3 6z",
  calCheck:"M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M9 15l2 2 4-4",
  note:"M9 18V5l11-2v13 M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  share:"M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M21 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M8.6 13.5l6.8 4 M15.4 6.5l-6.8 4",
  listCheck:"M10 6h11 M10 12h11 M10 18h11 M3 6l1.5 1.5L7 5 M3 12l1.5 1.5L7 11 M3 18l1.5 1.5L7 17",
  terminal:"M3 5h18v14H3z M7 9l3 3-3 3 M12 15h5",
  cube:"M12 2l9 5v10l-9 5-9-5V7z M12 12l9-5 M12 12v10 M12 12L3 7",
  orbit:"M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0z M3 12a9 3.6 0 1 0 18 0 9 3.6 0 1 0-18 0z M19 6.5a2 2 0 1 0 0-.01",
  bell:"M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4",
  lightbulbOn:"M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z M2 9h1 M21 9h1 M4.6 3.6l.8.8 M19.4 3.6l-.8.8",
  hearts:"M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z",
  wardrobe:"M5 3h14v18H5z M12 3v18 M9.5 11v2 M14.5 11v2 M5 21v1 M19 21v1",
  sparkleRing:"M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z M4 18c2 2 5 3 8 3s6-1 8-3"
});

/* ---------------- every emoji → an icon ---------------- */
if(typeof EMO!=="undefined"){Object.assign(EMO,{
  "✅":"checkCircle","❌":"xCircle","✓":"check","✗":"x","✕":"x","☰":"menu","✨":"sparkles","💜":"heartf","💛":"heartf","❤":"heartf","🩷":"heartf",
  "🃏":"cards","👑":"crownf","🔢":"hash","❄":"snow","⛶":"focus","🏛":"column","🪄":"wand","⏱":"stopwatch","🕯":"candle","📜":"scroll","🌍":"globe","🌎":"globe","🌏":"globe",
  "🔭":"telescope","👋":"handWave","📉":"trendDown","🏺":"vase","🕰":"clock","🌀":"portal","🗽":"column","🎼":"note","🎵":"note","🎶":"note","🩺":"heartbeat","🪶":"feather","🤖":"robot",
  "🪐":"planet","🦎":"axo","🙏":"heartf","🌑":"moon","🏃":"run","🧒":"user","🛡":"shield","🎉":"party","🎊":"party","🧪":"flask","🔗":"link","🦠":"virus","🧬":"dna","😉":"smile","😄":"smile","😊":"smile","🙂":"smile",
  "✧":"sparkle4","✦":"sparkle4","🐍":"code","🧰":"toolkit","🦉":"owl","🕌":"dome","🌅":"sunrise","✒":"quill","📍":"pin","📌":"pin","🌌":"galaxy","🧣":"sparkles","🎛":"sliders",
  "🔐":"lock","🔒":"lock","🔑":"key","🎣":"hook","🔺":"triangle","🏗":"tool","⚛":"atom","📒":"notebook","📓":"notebook","📰":"news","📣":"megaphone","📢":"megaphone","🎭":"masks","👥":"users","👤":"user",
  "📏":"ruler","🧲":"magnet","💎":"gem","⚗":"flask","🧫":"beaker","🤝":"handshake","🌠":"comet","☄":"comet","🎁":"gift","🎧":"headphones","🏅":"medal","🥇":"medal","💪":"dumbbell","🧹":"sparkles",
  "💯":"award","🔎":"search","🔍":"search","🌐":"globe","📋":"fileText","📄":"fileText","📃":"fileText","🗂":"layers","✋":"handWave","👀":"eye","👁":"eye","🔔":"bell","📷":"image","🖼":"image","🎬":"video","📹":"video",
  "💻":"monitor","📱":"monitor","⌚":"clock","⏰":"clock","⏳":"hourglass","⌛":"hourglass","🧘":"lotus","🪷":"lotus","🌸":"lotus","🌺":"lotus","🍀":"leaf","🍃":"leaf","🌲":"tree","🌴":"tree","🔬":"microscope",
  "🦋":"sparkles","🐉":"dragon","🏰":"castle","🗺":"mapq","🧭":"compass","📦":"chest","💰":"wallet","💳":"card","💵":"wallet","🎟":"ticket","✉":"mail","📧":"mail","💬":"chat","🗨":"chat","🧑‍💻":"code","👨‍💻":"code","👩‍💻":"code",
  "🧑‍🎓":"cap","👨‍🎓":"cap","👩‍🎓":"cap","👨‍🏫":"cap","👩‍🏫":"cap","🏁":"flag","🎮":"puzzle","🕹":"puzzle","🤔":"brain","🥳":"party","😎":"smile","😃":"smile","😀":"smile","🤩":"sparkles","😴":"moon","🌟":"star","💫":"sparkles",
  "⚡":"zap","🔋":"zap","🌈":"sparkles","🔮":"sparkle4","🧿":"eye","🫀":"heartbeat","🫁":"breath","🦴":"bone","🧑‍🔬":"microscope","🔧":"tool","🔨":"tool","⚙":"settings","🛰":"satellite","🚀":"rocket","🪨":"mountain"});
  ICONS.bone=ICONS.bone||"M7 4a2 2 0 1 0-2 3l9.5 9.5a2 2 0 1 0 3 2 2 2 0 1 0 2-3L10 6a2 2 0 1 0-3-2z";
  EMO_RE=new RegExp("("+Object.keys(EMO).sort(function(a,b){return b.length-a.length}).map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}).join("|")+")\\uFE0F?","g");}
/* any other pictographic emoji we didn't map gets a neutral sparkle instead of an OS emoji */
var NXEMO_ANY=/(?:\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF])(?:️|‍(?:\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF]|[☀-➿])️?)*/g;
function nxEmoSweep(root){if(!root||!root.querySelectorAll)return;
  /* text that can't hold an icon (attributes, form options, SVG text, the page title): emoji are removed */
  [].forEach.call(root.querySelectorAll("[title],[placeholder],[aria-label]"),function(e){["title","placeholder","aria-label"].forEach(function(a){var v=e.getAttribute(a);if(v&&(EMO_RE.lastIndex=0,EMO_RE.test(v)||(NXEMO_ANY.lastIndex=0,NXEMO_ANY.test(v)))){EMO_RE.lastIndex=0;NXEMO_ANY.lastIndex=0;e.setAttribute(a,v.replace(EMO_RE,"").replace(NXEMO_ANY,"").replace(/\s{2,}/g," ").trim())}})});
  [].forEach.call(root.querySelectorAll("option,svg text,svg tspan"),function(o){var v=o.textContent;if(!v)return;EMO_RE.lastIndex=0;NXEMO_ANY.lastIndex=0;if(EMO_RE.test(v)||NXEMO_ANY.test(v)){EMO_RE.lastIndex=0;NXEMO_ANY.lastIndex=0;if(o.children.length===0)o.textContent=v.replace(EMO_RE,"").replace(NXEMO_ANY,"").trim()}});
  /* leftovers the old map didn't know */
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
  while((n=w.nextNode())){NXEMO_ANY.lastIndex=0;if(NXEMO_ANY.test(n.nodeValue)){var p=n.parentElement;if(p&&!p.closest("svg,script,style,textarea,input,code,pre,.noicon,.axm.me"))list.push(n)}}
  list.forEach(function(t){var s=t.nodeValue,f=document.createDocumentFragment(),last=0,m;NXEMO_ANY.lastIndex=0;
    while((m=NXEMO_ANY.exec(s))){if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));var sp=document.createElement("span");sp.className="emi";sp.innerHTML=ic("sparkle4");f.appendChild(sp);last=m.index+m[0].length}
    if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));if(t.parentNode)t.parentNode.replaceChild(f,t)})}
fastObserve(function(n){nxEmoSweep(n)},true);
(function(){try{iconify(document.body);nxEmoSweep(document.body)}catch(e){}})();

/* ---------------- one identity: AXIOM Universe ---------------- */
QMETA.math.brand=tri("Mathematics · SAT & beyond","Математика · SAT и не только","Matematika · SAT va undan ham koʻproq");
QMETA.math.tag=tri("Numbers, algebra, geometry and data — step-by-step lessons from the basics to SAT 800, endless practice and a step-by-step solver.","Числа, алгебра, геометрия и данные — пошаговые уроки от основ до SAT 800, бесконечная практика и пошаговый решатель.","Sonlar, algebra, geometriya va maʼlumotlar — asoslardan SAT 800 gacha qadamma-qadam darslar, cheksiz mashq va yechuvchi.");
function nxTitle(){var t=el("tbTitle"),p=NX.parts(),s="AXIOM Universe";
  if(p[0]==="world"||!p.length&&false)s="AXIOM Universe";else if(t&&t.textContent.trim())s=t.textContent.trim()+" · AXIOM";
  if(document.title!==s)document.title=s}
NX.on("route",function(){nxTitle();var bs=document.querySelector(".brand small,.brand-t small");if(bs&&/0\s*→\s*800|SAT Math ·/.test(bs.textContent))bs.textContent=T(qMeta().brand)});
(function(){var bs=document.querySelector(".brand small");if(bs)bs.textContent=T3("Universe of knowledge","Вселенная знаний","Bilimlar koinoti")})();
/* the sign-in gate: say what AXIOM really is, and show it */
(function(){if(typeof accGate!=="function")return;var _gNX=accGate;accGate=function(){var r=_gNX.apply(this,arguments);try{nxGate()}catch(e){}return r}})();
function nxGate(){var g=el("gate");if(!g)return;var gm=g.querySelector(".gate-brand small");if(gm)gm.textContent=T3("Universe of knowledge · 13 subjects","Вселенная знаний · 13 предметов","Bilimlar koinoti · 13 fan");
  var gb=g.querySelector(".gate-brand b");if(gb&&/Zero to 800/.test(gb.textContent))gb.textContent="AXIOM";
  if(g.querySelector(".nx-gate-side"))return;var card=g.querySelector(".gate-card");if(!card)return;
  var sys=(typeof USYS!=="undefined"?USYS:[]);
  g.classList.add("nx-gate");
  card.insertAdjacentHTML("beforebegin",'<aside class="nx-gate-side" aria-hidden="true"><div class="ngs-orbit">'+sys.map(function(s,i){return '<span class="ngs-p" style="--c:'+s.c1+';--i:'+i+'"><b>'+s.id+'</b></span>'}).join("")+'<div class="ngs-axi">'+AXI("cheer",120,"axi-bob")+'</div></div>'+
    '<h2>'+T3("Learning as a journey through space","Учёба как путешествие по космосу","Bilim — koinot boʻylab sayohat")+'</h2><ul>'+
    [["planet",T3("13 subjects in 5 star systems — from SAT Math and IELTS to Python and AI","13 предметов в 5 звёздных системах — от SAT Math и IELTS до Python и ИИ","5 yulduz tizimida 13 fan — SAT Math va IELTSdan Python va SIgacha")],
     ["bookOpen",T3("Deep, illustrated lessons with simulations you can play with","Глубокие уроки с иллюстрациями и симуляциями","Rasmlar va simulyatsiyalar bilan chuqur darslar")],
     ["axo",T3("Axilotti — a tutor that explains, quizzes and coaches you","Аксилотти — наставник, который объясняет, проверяет и помогает","Aksilotti — tushuntiradigan, sinaydigan va yoʻl koʻrsatadigan ustoz")],
     ["globe",T3("English, Russian and Uzbek · free · works offline","Английский, русский и узбекский · бесплатно · работает офлайн","Ingliz, rus va oʻzbek tillarida · bepul · oflayn ishlaydi")]].map(function(x){return '<li>'+ic(x[0])+'<span>'+x[1]+'</span></li>'}).join("")+'</ul></aside>')}

/* ---------------- a welcome that knows the whole universe ---------------- */
var NXGOALS=[["sat","target",tri("SAT preparation","Подготовка к SAT","SAT tayyorgarligi"),["math","english"]],
  ["ielts","mic",tri("IELTS","IELTS","IELTS"),["ielts"]],
  ["science","atom",tri("School science","Школьные науки","Maktab fanlari"),["physics","chemistry","biology","biochem"]],
  ["mind","lotus",tri("Mind & big ideas","Разум и большие идеи","Ong va katta gʻoyalar"),["psych","philo"]],
  ["tech","code",tri("Coding & AI","Код и ИИ","Dasturlash va SI"),["python","ai","safety"]],
  ["research","telescope",tri("Research & media","Исследования и медиа","Tadqiqot va media"),["research","media"]],
  ["curious","sparkles",tri("Just exploring","Просто исследую","Shunchaki qiziqaman"),[]]];
function nxFirstPlanet(goals){var order=[];(goals||[]).forEach(function(g){NXGOALS.forEach(function(x){if(x[0]===g)order=order.concat(x[3])})});
  order=order.filter(function(p){return p==="math"||(QRAW[p]&&QRAW[p].length)});return order[0]||"math"}
onboard=function(edit){if(document.querySelector(".modal.ob"))return;var p=S.profile||{},goals=(p.goals||[]).slice(),daily=p.daily||10;
  var m=modal('<div class="nx-ob"><div class="nx-ob-top">'+AXI("cheer",86,"axi-bob")+'<div><span class="eyebrow">'+ic("rocket")+' '+(edit?T3("Your flight plan","Твой план полёта","Parvoz rejang"):T3("Welcome aboard","Добро пожаловать на борт","Xush kelibsan"))+'</span><h2>'+(edit?T3("Your details","Твои данные","Maʼlumotlaring"):T3("Let's plan your journey","Спланируем твой путь","Sayohatingni rejalashtiramiz"))+'</h2><p class="muted">'+T3("Three quick choices so Axilotti can guide you. You can change them any time in Settings.","Три быстрых выбора, чтобы Аксилотти мог вести тебя. Их можно изменить в настройках.","Aksilotti yoʻl koʻrsata olishi uchun uchta tez tanlov. Ularni istalgan vaqt sozlamalarda oʻzgartirasan.")+'</p></div></div>'+
   '<label class="fl">'+T3("What should I call you?","Как тебя называть?","Seni qanday chaqiray?")+'<input id="obName" value="'+esc(p.name||"")+'" placeholder="'+qEsc(T3("your name","твоё имя","isming"))+'" maxlength="40"></label>'+
   '<div class="fl">'+T3("What brings you to AXIOM? (pick any)","Что привело тебя в AXIOM? (выбери любые)","Seni AXIOMga nima olib keldi? (istalganini tanla)")+'<div class="nx-goals">'+NXGOALS.map(function(g){return '<button type="button" class="nx-goal'+(goals.indexOf(g[0])>-1?" on":"")+'" data-g="'+g[0]+'">'+ic(g[1])+'<span>'+esc(T(g[2]))+'</span></button>'}).join("")+'</div></div>'+
   '<div class="fl">'+T3("Daily goal","Цель на день","Kunlik maqsad")+'<div class="seg nx-daily">'+[[5,T3("5 min · light","5 мин · легко","5 daq · yengil")],[10,T3("10 min · steady","10 мин · ровно","10 daq · barqaror")],[20,T3("20 min · serious","20 мин · серьёзно","20 daq · jiddiy")],[30,T3("30 min · intense","30 мин · интенсивно","30 daq · jadal")]].map(function(d){return '<button type="button" data-d="'+d[0]+'" class="'+(daily===d[0]?"on":"")+'">'+d[1]+'</button>'}).join("")+'</div></div>'+
   '<div class="nx-sat'+(goals.indexOf("sat")>-1?" on":"")+'"><div class="nx-sat-g"><label class="fl">'+T3("SAT date (optional)","Дата SAT (необязательно)","SAT sanasi (ixtiyoriy)")+'<input id="obDate" type="date" value="'+esc(p.date||"")+'"></label><label class="fl">'+T3("Target math score","Цель по математике","Matematika boʻyicha maqsad")+'<select id="obTarget">'+[600,650,700,750,800].map(function(v){return '<option'+((p.target||750)===v?" selected":"")+'>'+v+'</option>'}).join("")+'</select></label></div></div>'+
   '<div class="row nx-ob-act"><button class="btn ghost" data-close>'+(edit?T3("Cancel","Отмена","Bekor qilish"):T3("Skip for now","Пропустить","Hozircha oʻtkazib yuborish"))+'</button><button class="btn pri" id="obSave">'+ic("rocket")+(edit?T3("Save","Сохранить","Saqlash"):T3("Start my journey","Начать путь","Sayohatni boshlash"))+'</button></div></div>',"ob nx-obm");
  m.querySelectorAll(".nx-goal").forEach(function(b){b.onclick=function(){var g=b.getAttribute("data-g"),i=goals.indexOf(g);if(i>-1)goals.splice(i,1);else goals.push(g);b.classList.toggle("on",i<0);m.querySelector(".nx-sat").classList.toggle("on",goals.indexOf("sat")>-1);try{qsfx("tap")}catch(e){}}});
  m.querySelectorAll(".nx-daily button").forEach(function(b){b.onclick=function(){daily=+b.getAttribute("data-d");m.querySelectorAll(".nx-daily button").forEach(function(x){x.classList.toggle("on",x===b)})}});
  el("obSave").onclick=function(){var was=!!S.profile&&!!S.profile.goals;S.profile=Object.assign({},p,{name:el("obName").value.trim(),date:el("obDate").value,target:+el("obTarget").value,goals:goals,daily:daily});
    S.goalQ=daily>=30?50:daily>=20?30:daily>=10?20:10;S.started=1;S.nx.obDone=1;if(typeof AXV!=="undefined")S.seenVer=AXV;saveS();m.remove();try{qsfx("select")}catch(e){}
    if(edit&&was){router();return}
    var first=nxFirstPlanet(goals),sys=uSysOf(first);S.usys=sys.id;saveS();
    toast(T3("Flight plan saved — first stop: ","План сохранён — первая остановка: ","Reja saqlandi — birinchi bekat: ")+T(QMETA[first].name));
    if(/^#\/world/.test(location.hash)&&typeof QH!=="undefined"&&QH.on&&typeof uvFly==="function"){try{uvFly(USYSI[sys.id])}catch(e){router()}}else router()};
  m.addEventListener("click",function(e){var x=e.target===m||(e.target.closest&&e.target.closest("[data-close]"));if(!x)return;if(!edit&&!S.profile){S.profile={name:"",date:"",target:750,goals:[],daily:10};S.nx.obDone=1;saveS()}if(e.target!==m)m.remove()});
  trUI(m);return m};
/* a brand-new explorer sees the welcome on the universe itself (it used to wait for the SAT page) */
NX.on("route",function(p){if(p[0]==="world"&&!S.profile&&!S.nx.obDone&&!el("gate"))setTimeout(function(){if(!S.profile&&!el("gate")&&!document.querySelector(".modal")&&/^#\/world/.test(location.hash))onboard(false)},1400)});

/* ---------------- page tips: helpful, never in the way ---------------- */
(function(){if(typeof pageTip!=="function")return;var _ptNX=pageTip,shown=0;
  pageTip=function(tries){if(shown>=2&&!tries)return;var r=_ptNX.apply(this,arguments);var t=el("axiTip");if(t&&!t.__nx){t.__nx=1;shown++;t.classList.add("nx-tip");clearTimeout(t._nxT);t._nxT=setTimeout(function(){if(t.isConnected)tipClose()},14000)}return r}})();

/* ---------------- small fixes ---------------- */
/* close any open celebration / modal with Escape */
document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;var c=document.querySelector(".celeb");if(c){c.click();return}var ms=document.querySelectorAll(".modal");if(ms.length){var m=ms[ms.length-1];var x=m.querySelector("[data-close]");if(x)x.click();else m.remove()}});
/* when the window is resized while the universe is open, the sky is rebuilt by u-universe.js; a lesson's page cache
   was built for the old width — clear it so pages re-split nicely */
(function(){var w0=innerWidth,t=0;window.addEventListener("resize",function(){clearTimeout(t);t=setTimeout(function(){var a=w0>1100?2:w0>760?1:0,b=innerWidth>1100?2:innerWidth>760?1:0;w0=innerWidth;if(a!==b){try{LPC={}}catch(e){}}},300)})})();

/* settings: the Nexus section lives at the top of Settings */
var NXSET=[];function nxSetting(fn){NXSET.push(fn)}
(function(){var _soNX=settingsOpen;settingsOpen=function(){_soNX.apply(this,arguments);var set=document.querySelector(".modal.settings .set");if(!set||set.querySelector(".nx-set"))return;
  var box=document.createElement("div");box.className="nx-set";set.insertBefore(box,set.firstChild);
  box.innerHTML='<div class="nx-set-h">'+ic("sparkle4")+'<b>'+T3("Your universe","Твоя вселенная","Sening koinoting")+'</b><button class="btn sm" onclick="this.closest(\'.modal\').remove();onboard(true)">'+ic("rocket")+T3("Goals & daily plan","Цели и план","Maqsadlar va reja")+'</button></div>';
  NXSET.forEach(function(f){try{f(box)}catch(e){console.error(e)}});if(S.uiLang!=="en")trUI(box)}})();
function nxSeg(box,title,sub,opts,cur,on){var r=document.createElement("div");r.className="setrow";r.innerHTML='<div><b>'+title+'</b><small>'+sub+'</small></div><div class="seg">'+opts.map(function(o){return '<button data-v="'+o[0]+'" class="'+(String(cur)===String(o[0])?"on":"")+'">'+o[1]+'</button>'}).join("")+'</div>';
  r.querySelectorAll("button").forEach(function(b){b.onclick=function(){r.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});on(b.getAttribute("data-v"))}});box.appendChild(r);return r}
function nxSwitch(box,title,sub,cur,on){var r=document.createElement("div");r.className="setrow";r.innerHTML='<div><b>'+title+'</b><small>'+sub+'</small></div><button class="sw'+(cur?" on":"")+'"><i></i></button>';
  var b=r.querySelector(".sw");b.onclick=function(){var v=!b.classList.contains("on");b.classList.toggle("on",v);on(v)};box.appendChild(r);return r}

/* the universe's top bar: compact install / focus buttons with clear icons (labels hide on narrower screens) */
NX.on("route",function(p){if(p[0]!=="world")return;setTimeout(function(){var a=document.querySelector(".uv-top .platform-world-actions");if(!a||a.__nx)return;a.__nx=1;var b=a.querySelectorAll("button");
  if(b[0]){b[0].innerHTML=ic("download")+'<span>'+T3("Install","Установить","Oʻrnatish")+'</span>';b[0].title=T3("Install AXIOM as an app","Установить AXIOM как приложение","AXIOMni ilova sifatida oʻrnatish")}
  if(b[1]){b[1].innerHTML=ic("focus")+'<span>'+T3("Focus","Фокус","Diqqat")+'</span>';b[1].title=T3("Start a focus session","Начать сеанс фокуса","Diqqat seansini boshlash")}},60)});
