/* =====================================================================
   AXIOM QUEST — the realms engine
   · each world has its own units; the app swaps UNITS when you enter
     a world, so every existing page (lessons, practice, quizzes,
     flashcards, search, Axi) works inside it unchanged
   · world home: hero, quest map of castles, library, boss arena
   · menus, brand and crowns follow the world you're in
   ===================================================================== */
var MATH_UNITS=UNITS,QCUR="math",QCACHE={},QBOOT=0;document.body.setAttribute("data-realm","math");
if(!S.qboss)S.qboss={};if(!S.qres)S.qres={};if(!S.qday)S.qday={};
(function(){for(var r in QRAW)QRAW[r].forEach(function(u){if(u.icon)UICON[u.id]=u.icon})})();

/* ---------------- language-resolved copies of the units ---------------- */
function qIsLang(v){if(!v||typeof v!=="object"||Array.isArray(v)||!("en" in v))return false;for(var k in v)if(k!=="en"&&k!=="ru"&&k!=="uz")return false;return true}
function qMat(v){if(v==null)return v;if(Array.isArray(v))return v.map(qMat);if(typeof v==="object"){if(qIsLang(v))return T(v);var o={};for(var k in v)o[k]=qMat(v[k]);return o}return v}
function qRealmUnits(r){if(r==="math")return MATH_UNITS;var k=r+"|"+LANG();if(!QCACHE[k])QCACHE[k]=(QRAW[r]||[]).map(function(u){var m=qMat(u);m.realm=r;return m});return QCACHE[k]}
function qRealmOf(uid){if(!uid)return null;for(var r in QRAW)for(var i=0;i<QRAW[r].length;i++)if(QRAW[r][i].id===uid)return r;for(var j=0;j<MATH_UNITS.length;j++)if(MATH_UNITS[j].id===uid)return "math";return null}
function qRealmsRelang(){QCACHE={};try{LPC={}}catch(e){}if(QCUR!=="math")UNITS=qRealmUnits(QCUR);try{qBrand()}catch(e){}}
function qUse(r){if(!QMETA[r])r="math";var want=qRealmUnits(r);if(QCUR===r&&UNITS===want)return;QCUR=r;S.realm=r;UNITS=want;document.body.setAttribute("data-realm",r);
  var d=S.qday[dayStr()]=S.qday[dayStr()]||{w:{},l:0,b:0};d.w[r]=1;saveS();try{navInit()}catch(e){}qBrand();try{QW.set(r)}catch(e){}}
function qMeta(r){return QMETA[r||QCUR]||QMETA.math}
function qStats(r){var us=qRealmUnits(r),lt=0,ld=0,qm=0,bw=0;us.forEach(function(u){lt+=u.lessons.length;u.lessons.forEach(function(l){if(S.lessons[u.id+"/"+l.id])ld++});if((S.quiz[u.id]||0)>=80)qm++;if(S.qboss[u.id]&&S.qboss[u.id].win)bw++});
  var n=us.length||1;return {lt:lt,ld:ld,qm:qm,bw:bw,n:us.length,pct:lt?Math.round(100*(ld/lt*.5+qm/n*.3+bw/n*.2)):0}}
function qNext(r){var us=qRealmUnits(r);for(var i=0;i<us.length;i++){var u=us[i];if(u.id==="words")continue;for(var j=0;j<u.lessons.length;j++)if(!S.lessons[u.id+"/"+u.lessons[j].id])return {u:u,l:u.lessons[j]}}return null}
function qUnitPct(u){var st=unitStats(u);return st.pct}

/* ---------------- brand + world switcher in the menu ---------------- */
function qBrand(){var b=document.querySelector(".brand");if(!b)return;b.onclick=function(){go("/world")};b.title=T3("Back to the world map","К карте миров","Olamlar xaritasiga");var sm=b.querySelector(".brand-t small");if(sm)sm.textContent=T(qMeta().brand)}
function qWorldLinks(){return '<a href="#/world" data-q="/world" class="q-wl hub">'+ic("portal")+'<span>'+T3("World map","Карта миров","Olamlar xaritasi")+'</span></a>'+QORDER.map(function(r){var m=QMETA[r];return '<a href="#'+(r==="math"?"/":"/realm/"+r)+'" data-q="'+(r==="math"?"/":"/realm/"+r)+'" class="q-wl'+(QCUR===r?" cur":"")+'" style="--rc:'+m.c1+'">'+ic(m.icon)+'<span>'+esc(T(m.name))+'</span><i class="q-wdot"></i></a>'}).join("")}
var _niQ=navInit;navInit=function(){_niQ();var sn=el("snav");if(!sn)return;
  var grp=function(id,title,body){return '<div class="ngrp'+(S.ui.gc[id]?" closed":"")+'" data-g="'+id+'"><button class="ngrp-h" onclick="navGroup(\''+id+'\')"><span>'+title+'</span>'+ic("chevD")+'</button><div class="ngrp-b">'+body+'</div></div>'};
  if(QCUR==="math"){var cont=sn.querySelector(".nav-cont"),h=grp("qworlds",T3("Worlds","Миры","Olamlar"),qWorldLinks()+'<a href="#/realm/math/bosses" data-q="/realm/math/bosses">'+ic("dragon")+'<span>'+T3("Boss arena","Арена боссов","Boss maydoni")+'</span></a>');
    if(cont)cont.insertAdjacentHTML("afterend",h);else sn.insertAdjacentHTML("afterbegin",h)}
  else{var r=QCUR,m=qMeta(r),n=qNext(r),base="/realm/"+r;
    var mine=[[base,T3("World home","Дом мира","Olam uyi"),"orbit"],[base+"/map",T3("Quest map","Карта квеста","Kvest xaritasi"),"mapq"],[base+"/library",T3("Library: articles & videos","Библиотека: статьи и видео","Kutubxona: maqola va videolar"),"video"],[base+"/bosses",T3("Boss arena","Арена боссов","Boss maydoni"),"dragon"],["/revise",T3("Review","Повторение","Takrorlash"),"repeat"]];
    sn.innerHTML=(n?'<a class="nav-cont" href="#/lesson/'+n.u.id+'/'+n.l.id+'">'+ic("play")+'<span><small>'+T3("Continue","Продолжить","Davom etish")+'</small>'+esc(n.l.t)+'</span></a>':'')+
      grp("q_"+r,esc(T(m.place)),mine.map(function(x){return '<a href="#'+x[0]+'" data-q="'+x[0]+'">'+ic(x[2])+'<span>'+x[1]+'</span></a>'}).join("")+'<a href="javascript:void 0" onclick="chatOpen()" data-q="chat">'+ic("chat")+'<span>'+T3("Ask Axilotti","Спроси Аксилотти","Aksilottidan soʻra")+'</span></a>')+
      grp("q_units_"+r,T3("Units","Разделы","Boʻlimlar"),UNITS.map(function(u){return '<a href="#/unit/'+u.id+'" data-q="/unit/'+u.id+'">'+ic(UICON[u.id]||"book")+'<span>'+esc(u.title)+'</span></a>'}).join(""))+
      grp("qworlds",T3("Worlds","Миры","Olamlar"),qWorldLinks())+
      '<div class="nav-foot"><button onclick="helpOpen()">'+ic("help")+'<span>'+T3("Help","Помощь","Yordam")+'</span></button><button onclick="settingsOpen()">'+ic("settings")+'<span>'+T3("Settings","Настройки","Sozlamalar")+'</span></button><button onclick="go(\'/world\')">'+ic("portal")+'<span>'+T3("Worlds","Миры","Olamlar")+'</span></button></div>';
    var tb=el("tabbar");if(tb)tb.innerHTML=[[base,T3("Home","Дом","Uy"),"orbit"],[base+"/library",T3("Library","Библиотека","Kutubxona"),"video"],[base+"/bosses",T3("Bosses","Боссы","Bosslar"),"dragon"],["/world",T3("Worlds","Миры","Olamlar"),"portal"]].map(function(x){return '<a href="#'+x[0]+'" data-q="'+x[0]+'">'+ic(x[2])+'<span>'+x[1]+'</span></a>'}).join("")+'<button onclick="moreSheet()">'+ic("grid")+'<span>'+T3("More","Ещё","Yana")+'</span></button>'}
  qMark();if(S.uiLang!=="en")trUI(sn)};
function qMark(){var h=location.hash.replace(/^#/,"")||"/";document.querySelectorAll("#snav a[data-q],#tabbar a[data-q]").forEach(function(a){var q=a.getAttribute("data-q");a.classList.toggle("on",q===h||(q!=="/"&&q.length>8&&h.indexOf(q+"/")===0&&!/\/(map|library|bosses)$/.test(h)))})}

/* ---------------- maths helpers that should know about worlds ---------------- */
var _domQ=domainOf;domainOf=function(uid){var r=qRealmOf(uid);if(r&&r!=="math"){DICON["q_"+r]=QMETA[r].icon;return {id:"q_"+r,name:T(QMETA[r].place),em:"",units:[],w:""}}return _domQ(uid)};
var _clQ=crownList;crownList=function(u){var r=qRealmOf(u.id);if(!r||r==="math"||!u.lessons)return _clQ(u);var st=unitStats(u),a=S.stats&&S.stats[u.id],b=S.qboss[u.id];
  return [[T3("Read every lesson","Прочитай все уроки","Har bir darsni oʻqi"),st.ld>=st.lt],[T3("Score 80%+ on the unit quiz","Набери 80%+ в тесте раздела","Boʻlim testida 80%+ ol"),(S.quiz[u.id]||0)>=80],[T3("70%+ accuracy on 10+ questions","70%+ точности на 10+ вопросах","10+ savolda 70%+ aniqlik"),!!(a&&a.a>=10&&a.c/a.a>=.7)],[T3("Defeat the unit boss","Победи босса раздела","Boʻlim bossini yeng"),!!(b&&b.win)],[T3("Open 2 library links","Открой 2 материала из библиотеки","Kutubxonadan 2 ta manbani och"),(S.qres[u.id]||0)>=2]]};
var _lpbQ=lpBuild;lpBuild=function(l,u){var b=_lpbQ(l,u);if(u&&qRealmOf(u.id)!=="math"&&qRealmOf(u.id))b.terms=[];return b};
if(typeof PAGEHELP!=="undefined"){PAGEHELP.world=["This is the world map. Each glowing portal is a subject. Tap one and I'll jump in with you!","Это карта миров. Каждый светящийся портал — предмет. Нажми на любой, и я прыгну туда вместе с тобой!"];
  PAGEHELP.realm=["This is a world's home. Follow the quest map from beacon to beacon, open the library for articles and videos, and fight the bosses to earn crowns.","Это дом мира. Иди по карте квеста от маяка к маяку, открывай библиотеку со статьями и видео и побеждай боссов, чтобы получить короны."];
  PAGEHELP.boss=["A boss battle! Each right answer is an attack. Three wrong answers and the boss wins — but you can always try again.","Битва с боссом! Каждый верный ответ — удар. Три ошибки — и босс победил, но можно попробовать снова."];
  Object.assign(UZ,{"This is the world map. Each glowing portal is a subject. Tap one and I'll jump in with you!":"Bu olamlar xaritasi. Har bir porlayotgan portal — bir fan. Birini bos, men sen bilan birga sakrayman!","This is a world's home. Follow the quest map from beacon to beacon, open the library for articles and videos, and fight the bosses to earn crowns.":"Bu olamning uyi. Kvest xaritasi boʻylab mayoqdan mayoqqa yur, maqola va videolar uchun kutubxonani och va toj olish uchun bosslarni yeng.","A boss battle! Each right answer is an attack. Three wrong answers and the boss wins — but you can always try again.":"Boss jangi! Har bir toʻgʻri javob — zarba. Uchta xato — va boss yutadi, lekin har doim qayta urinish mumkin."})}

/* ---------------- router ---------------- */
var QGENERIC={run:1,study:1,league:1,saved:1,notes:1,revise:1,review:1,"review-run":1,srs:1,forever:1,progress:0,cert:1};
var QUNITR={unit:1,lesson:1,practice:1,quiz:1,cards:1,boss:1,cert:1};
function qPrep(h,title){var a=el("app");a.classList.remove("fadein");void a.offsetWidth;a.classList.add("fadein");tickStreak();paintMini();try{markNav(h)}catch(e){}var m=document.querySelector(".mainc");if(m)m.scrollTop=0;var t=el("tbTitle");if(t&&title)t.textContent=title;var bb=el("backBtn");if(bb)bb.hidden=false;return a}
var _rQ=router;router=function(){var h=location.hash.replace(/^#/,"")||"/",p=h.split("/").filter(Boolean);
  if(!QBOOT){QBOOT=1;if(!location.hash||location.hash==="#"||location.hash==="#/"){try{history.replaceState(null,"","#/world")}catch(e){}h="/world";p=["world"]}}
  if(p[0]!=="world"&&typeof qHubHide==="function")qHubHide();
  if(p[0]==="world")return viewWorld();
  if(p[0]==="realm"){var r=QMETA[p[1]]?p[1]:"english";if(r==="math"&&p[2]!=="bosses"){go("/");return}qUse(r);QW.mode("home");var a=qPrep(h,T(QMETA[r].place));viewRealm(a,r,p[2]);qMark();if(S.uiLang!=="en")setTimeout(function(){trUI(a)},20);return}
  if(QUNITR[p[0]]&&p[1]){var rr=qRealmOf(p[1]);if(rr)qUse(rr)}else if(!(p[0] in QGENERIC))qUse("math");
  try{QW.set(QCUR)}catch(e){}
  if(p[0]==="boss"){QW.mode("content");return viewBoss(qPrep(h,T3("Boss battle","Битва с боссом","Boss jangi")),p[1])}
  if(p[0]==="units"&&QCUR!=="math"){go("/realm/"+QCUR+"/map");return}
  QW.mode(p[0]==="lesson"?"focus":(h==="/"?"home":"content"));
  var out=_rQ.apply(this,arguments);qMark();return out};

/* ---------------- world home ---------------- */
/* QEXTRA (in q-core.js): content files may add a widget per world */
function qBuildingArt(kind,c,done){var w='<rect class="qb-win" x="27" y="40" width="6" height="9" rx="3"/><rect class="qb-win" x="47" y="40" width="6" height="9" rx="3"/>';
  var A={tower:'<rect x="24" y="30" width="32" height="44"/><polygon points="20,30 40,6 60,30"/><rect class="qb-door" x="34" y="56" width="12" height="18" rx="6"/>'+w,
    keep:'<rect x="14" y="34" width="52" height="40"/><rect x="14" y="26" width="8" height="10"/><rect x="29" y="26" width="8" height="10"/><rect x="44" y="26" width="8" height="10"/><rect x="58" y="26" width="8" height="10"/><rect class="qb-door" x="33" y="54" width="14" height="20" rx="7"/>'+w,
    dome:'<rect x="18" y="40" width="44" height="34"/><path class="qb-dome" d="M18 40C18 20 34 18 40 6C46 18 62 20 62 40Z"/><rect class="qb-door" x="34" y="54" width="12" height="20" rx="6"/>',
    temple:'<rect x="10" y="68" width="60" height="6"/><rect x="16" y="34" width="6" height="34"/><rect x="29" y="34" width="6" height="34"/><rect x="45" y="34" width="6" height="34"/><rect x="58" y="34" width="6" height="34"/><polygon points="10,34 40,14 70,34"/>',
    crystal:'<polygon class="qb-crys" points="28,74 28,30 40,10 52,30 52,74"/><polygon class="qb-crys" points="14,74 14,46 21,36 28,46 28,74" opacity=".8"/><polygon class="qb-crys" points="52,74 52,50 59,40 66,50 66,74" opacity=".8"/>',
    tree:'<rect x="36" y="48" width="8" height="26"/><circle class="qb-leaf" cx="40" cy="34" r="20"/><circle class="qb-leaf" cx="26" cy="44" r="12"/><circle class="qb-leaf" cx="54" cy="44" r="12"/>',
    minaret:'<polygon points="30,74 33,18 47,18 50,74"/><rect x="27" y="26" width="26" height="5" rx="2"/><path class="qb-dome" d="M33 18Q40 2 47 18Z"/><rect class="qb-win" x="37" y="38" width="6" height="9" rx="3"/>'};
  return '<svg viewBox="0 0 80 84" class="qbld'+(done?" done":"")+'" style="--bc:'+c+'"><ellipse class="qb-isl" cx="40" cy="78" rx="34" ry="6"/>'+(A[kind]||A.tower)+(done?'<path class="qb-flag" d="M40 6V-6l12 4-12 4"/>':'')+'</svg>'}
var QART={math:["crystal","dome","tower","keep","crystal","minaret"],english:["tower","keep","tower","minaret","keep","dome"],philo:["temple","dome","minaret","temple","keep","dome"],psych:["tree","dome","tree","tower","tree","keep"]};
function qMapHTML(r,big){var us=qRealmUnits(r),n=qNext(r),curId=n?n.u.id:null,arts=QART[r]||QART.english;
  var H=0,pts=us.map(function(u,i){var x=50+Math.sin(i*1.25)*30,y=90+i*150;H=y+90;return [x,y]});
  var path=pts.map(function(p,i){if(!i)return "M"+p[0]+" "+p[1];var q=pts[i-1],my=(q[1]+p[1])/2;return "C"+q[0]+" "+my+" "+p[0]+" "+my+" "+p[0]+" "+p[1]}).join(" ");
  var doneUpto=0;us.forEach(function(u,i){if(qUnitPct(u)>=50)doneUpto=i});
  return '<div class="q-map" style="height:'+H+'px"><svg class="q-mapline" viewBox="0 0 100 '+H+'" preserveAspectRatio="none"><path d="'+path+'" class="qml-bg" vector-effect="non-scaling-stroke"/><path d="'+path+'" class="qml-fg" vector-effect="non-scaling-stroke"/></svg>'+
    us.map(function(u,i){var pct=qUnitPct(u),done=pct>=100,cur=u.id===curId,b=S.qboss[u.id],side=pts[i][0]>50?"l":"r";
      return '<a class="q-node'+(done?" done":"")+(cur?" cur":"")+' side-'+side+'" href="#/unit/'+u.id+'" style="left:'+pts[i][0]+'%;top:'+pts[i][1]+'px;--uc:'+u.color+'" onmouseenter="qsfx(\'hover\')" onclick="return qNodeGo(event,this,\''+u.id+'\')">'+
        '<span class="qn-art">'+qBuildingArt(arts[i%arts.length],u.color,done)+(cur?'<span class="qn-axi">'+AXI("cheer",54,"axi-bob")+'</span>':'')+'</span>'+
        '<span class="qn-card"><small>'+T3("Unit","Раздел","Boʻlim")+' '+(i+1)+(b&&b.win?' · '+ic("dragon")+'':'')+'</small><b>'+esc(u.title)+'</b><span class="qn-bar"><i style="width:'+pct+'%"></i></span><em>'+pct+'%'+(cur?' · '+T3("you are here","ты здесь","sen shu yerdasan"):'')+'</em></span></a>'}).join("")+'</div>'}
function qNodeGo(e,a,uid){e.preventDefault();var r=a.querySelector(".qn-art").getBoundingClientRect(),u=findUnit(uid);qsfx("select");
  if(typeof QP!=="undefined")QP.zoom({x:r.left+r.width/2,y:r.top+r.height/2,c1:u?u.color:"#fff",go:function(){go("/unit/"+uid)}});else go("/unit/"+uid);return false}
function qResCard(x,uid){var kind={v:["video",T3("Video","Видео","Video")],a:["article",T3("Article","Статья","Maqola")],p:["target",T3("Practice","Практика","Mashq")],b:["bookOpen",T3("Read","Чтение","Oʻqish")]}[x.k]||["article","Link"];
  return '<a class="q-res k-'+x.k+'" href="'+qEsc(x.u)+'" target="_blank" rel="noopener noreferrer" onclick="qResOpen(\''+uid+'\')"><span class="qr-ic">'+ic(kind[0])+'</span><span class="qr-b"><small>'+kind[1]+' · '+esc(x.src||"")+'</small><b>'+esc(T(x.t))+'</b></span>'+ic("extq","qr-go")+'</a>'}
function qResOpen(uid){S.qres[uid]=(S.qres[uid]||0)+1;saveS();qsfx("tap")}
function qResFor(uid){return QRES[uid]||[]}
function viewRealm(a,r,tab){var m=QMETA[r],st=qStats(r),n=qNext(r),us=qRealmUnits(r);
  document.querySelectorAll(".q-rh").forEach(function(x){x.remove()});
  var hero='<div class="q-rh-hero" style="--rc:'+m.c1+';--rc2:'+m.c2+'"><div class="q-rh-glow"></div><div class="q-rh-axi">'+AXI("cheer",132,"axi-bob axi-live")+'<div class="q-rh-bub" id="qRhBub">'+esc(qRealmHello(r,st,n))+'</div></div>'+
    '<div class="q-rh-txt"><span class="eyebrow">'+ic(m.icon)+' '+esc(T(m.name))+'</span><h1>'+esc(T(m.place))+'</h1><p>'+esc(T(m.tag))+'</p>'+
    '<div class="row">'+(n?'<button class="btn pri" onclick="go(\'/lesson/'+n.u.id+'/'+n.l.id+'\')">'+ic("play")+(st.ld?T3("Continue","Продолжить","Davom etish"):T3("Start the quest","Начать квест","Kvestni boshlash"))+'</button>':'')+
      '<button class="btn" onclick="go(\'/realm/'+r+'/bosses\')">'+ic("dragon")+T3("Boss arena","Арена боссов","Boss maydoni")+'</button><button class="btn" onclick="go(\'/realm/'+r+'/library\')">'+ic("video")+T3("Library","Библиотека","Kutubxona")+'</button><button class="btn ghost" onclick="chatOpen()">'+ic("chat")+T3("Ask Axilotti","Спроси Аксилотти","Aksilottidan soʻra")+'</button></div>'+
    '<div class="q-rh-stats"><span><b>'+st.ld+'/'+st.lt+'</b>'+T3("lessons","уроков","dars")+'</span><span><b>'+st.qm+'/'+st.n+'</b>'+T3("quizzes mastered","тестов освоено","test oʻzlashtirildi")+'</span><span><b>'+st.bw+'/'+st.n+'</b>'+T3("bosses defeated","боссов побеждено","boss yengildi")+'</span><span><b>'+level()+'</b>'+T3("your level","твой уровень","darajang")+'</span></div></div>'+
    '<div class="q-rh-ring">'+ringSVG(st.pct/100,118,10,"b")+'<b>'+st.pct+'%</b><small>'+T3("world mastery","освоение мира","olam oʻzlashtirildi")+'</small></div></div>';
  var tabs='<div class="q-tabs">'+[["",T3("Home","Дом","Uy"),"orbit"],["map",T3("Quest map","Карта квеста","Kvest xaritasi"),"mapq"],["library",T3("Library","Библиотека","Kutubxona"),"video"],["bosses",T3("Boss arena","Арена боссов","Boss maydoni"),"dragon"]].map(function(t){return '<a class="'+((tab||"")===t[0]?"on":"")+'" href="#/realm/'+r+(t[0]?"/"+t[0]:"")+'">'+ic(t[2])+t[1]+'</a>'}).join("")+'</div>';
  var body="";
  if(tab==="library"){body=qLibraryHTML(r,us)}
  else if(tab==="bosses"){body=qArenaHTML(r)}
  else if(tab==="map"){body='<div class="q-sec-h"><h2>'+T3("Quest map","Карта квеста","Kvest xaritasi")+'</h2><p>'+T3("Each beacon is a unit. Light them all up.","Каждый маяк — раздел. Зажги их все.","Har bir mayoq — boʻlim. Hammasini yoqib chiq.")+'</p></div>'+qMapHTML(r,1)}
  else{var ex=QEXTRA[r]?QEXTRA[r]():"",lib=[];us.forEach(function(u){qResFor(u.id).forEach(function(x){if(lib.length<4&&!lib.some(function(y){return y.k===x.k&&lib.length>1}))lib.push([x,u.id])})});
    body='<div class="q-home-grid"><div><div class="q-sec-h"><h2>'+T3("Quest map","Карта квеста","Kvest xaritasi")+'</h2><p>'+T3("Follow the route from beacon to beacon.","Иди по маршруту от маяка к маяку.","Yoʻl boʻylab mayoqdan mayoqqa yur.")+'</p></div>'+qMapHTML(r)+'</div><div class="q-side">'+ex+
      '<div class="card pad q-libprev"><h3>'+ic("video")+' '+T3("From the library","Из библиотеки","Kutubxonadan")+'</h3>'+lib.map(function(x){return qResCard(x[0],x[1])}).join("")+'<button class="btn block" onclick="go(\'/realm/'+r+'/library\')">'+T3("Open the library","Открыть библиотеку","Kutubxonani ochish")+ic("chevR")+'</button></div>'+qQuestCard()+'</div></div>'}
  a.innerHTML='<section class="q-realm" data-r="'+r+'">'+hero+tabs+body+'</section>';
  if(typeof fxBind==="function")try{fxBind(a)}catch(e){}
  setTimeout(function(){var b=el("qRhBub"),ax=a.querySelector(".q-rh-axi .axi");if(b&&ax&&!S.qhello)try{axiAuto(b.textContent,{axi:ax,bubble:b,lang:LANG()})}catch(e){}},500)}
function qRealmHello(r,st,n){var nm=(S.profile&&S.profile.name)||"";var hi=T3("Hi","Привет","Salom")+(nm?", "+nm:"")+"! ";
  if(!st.ld)return hi+T3("Welcome to "+T(QMETA[r].place)+". Let's light the first beacon together.","Добро пожаловать в «"+T(QMETA[r].place)+"». Зажжём первый маяк вместе.",T(QMETA[r].place)+"ga xush kelibsan. Birinchi mayoqni birga yoqamiz.");
  if(!n)return hi+T3("You finished every lesson here! Now beat the bosses for all the crowns.","Ты прошёл все уроки! Теперь победи боссов и собери все короны.","Bu yerdagi barcha darslarni tugatding! Endi barcha tojlar uchun bosslarni yeng.");
  return hi+T3("Next stop: “"+n.l.t+"”. Ready?","Следующая остановка: «"+n.l.t+"». Готов?","Keyingi bekat: «"+n.l.t+"». Tayyormisan?")}
function qLibraryHTML(r,us){var kinds=[["",T3("All","Все","Hammasi")],["v",T3("Videos","Видео","Videolar")],["a",T3("Articles","Статьи","Maqolalar")],["p",T3("Practice","Практика","Mashq")]];
  return '<div class="q-sec-h"><h2>'+T3("Library","Библиотека","Kutubxona")+'</h2><p>'+T3("Hand-picked articles, video lessons and official practice for every unit. Links open in a new tab.","Подобранные статьи, видеоуроки и официальная практика для каждого раздела. Ссылки открываются в новой вкладке.","Har bir boʻlim uchun tanlangan maqolalar, video darslar va rasmiy mashqlar. Havolalar yangi oynada ochiladi.")+'</p></div>'+
   '<div class="q-chips" id="qLibK">'+kinds.map(function(k,i){return '<button class="tog'+(i?"":" on")+'" onclick="qLibFilter(this,\''+k[0]+'\')">'+k[1]+'</button>'}).join("")+'</div>'+
   us.map(function(u){var L=qResFor(u.id);if(!L.length)return "";return '<div class="q-libu"><h3>'+uic(u)+' '+esc(u.title)+'</h3><div class="q-resgrid">'+L.map(function(x){return qResCard(x,u.id)}).join("")+'</div></div>'}).join("")}
function qLibFilter(b,k){document.querySelectorAll("#qLibK .tog").forEach(function(x){x.classList.toggle("on",x===b)});document.querySelectorAll(".q-libu .q-res").forEach(function(x){x.style.display=!k||x.classList.contains("k-"+k)?"":"none"});document.querySelectorAll(".q-libu").forEach(function(s){s.style.display=[].some.call(s.querySelectorAll(".q-res"),function(x){return x.style.display!=="none"})?"":"none"})}
function qArenaHTML(r){var us=qRealmUnits(r);return '<div class="q-sec-h"><h2>'+T3("Boss arena","Арена боссов","Boss maydoni")+'</h2><p>'+T3("Every unit guards a boss. Answer right to attack — three mistakes and the boss wins. Victory gives XP, a crown and a relic.","Каждый раздел охраняет босс. Отвечай верно, чтобы атаковать — три ошибки, и босс победил. Победа даёт XP, корону и реликвию.","Har bir boʻlimni boss qoʻriqlaydi. Hujum qilish uchun toʻgʻri javob ber — uchta xato va boss yutadi. Gʻalaba XP, toj va yodgorlik beradi.")+'</p></div>'+
  '<div class="q-arena">'+us.map(function(u){var B=qBossOf(u),b=S.qboss[u.id];return '<a class="q-bcard'+(b&&b.win?" won":"")+'" href="#/boss/'+u.id+'" style="--bh:'+B.hue+'" onmouseenter="qsfx(\'hover\')"><span class="qbc-art">'+qBossSVG(B,90)+'</span><b>'+esc(B.name)+'</b><small>'+esc(u.title)+'</small><em>'+(b&&b.win?ic("check")+T3("Defeated","Побеждён","Yengildi")+(b.best?" · "+b.best+"%":""):ic("sword")+T3("Fight","В бой","Jangga"))+'</em></a>'}).join("")+'</div>'}
function qQuestCard(){var d=S.qday[dayStr()]||{w:{},l:0,b:0},wn=Object.keys(d.w||{}).length,q=[[T3("Visit 2 worlds","Посети 2 мира","2 ta olamga kir"),Math.min(2,wn),2],[T3("Finish 2 lessons in any world","Пройди 2 урока в любом мире","Istalgan olamda 2 ta dars tugat"),Math.min(2,d.l||0),2],[T3("Defeat a boss","Победи босса","Bossni yeng"),Math.min(1,d.b||0),1]];
  return '<div class="card pad q-quests"><h3>'+ic("chest")+' '+T3("World quests today","Квесты дня","Bugungi kvestlar")+'</h3>'+q.map(function(x){var ok=x[1]>=x[2];return '<div class="qq'+(ok?" ok":"")+'"><span class="qq-c">'+(ok?ic("check"):x[1]+"/"+x[2])+'</span><span>'+x[0]+'</span></div>'}).join("")+'</div>'}
/* count lessons for the world quests */
(function(){var _lfQ=lpFinish;lpFinish=function(){var key=LP&&LP.key,was=key&&S.lessons[key];_lfQ.apply(this,arguments);if(key&&!was&&S.lessons[key]){var d=S.qday[dayStr()]=S.qday[dayStr()]||{w:{},l:0,b:0};d.l=(d.l||0)+1;saveS()}}})();

/* ---------------- unit page: boss + library inside the unit ---------------- */
var _vuQ=viewUnit;viewUnit=function(a,id,tab){_vuQ(a,id,tab);var u=findUnit(id);if(!u)return;var r=qRealmOf(id),pc=a.querySelector(".pcards");
  if(pc){var B=qBossOf(u),b=S.qboss[id];pc.insertAdjacentHTML("afterbegin",'<a class="pc q-bosspc" href="#/boss/'+id+'" style="--bh:'+B.hue+'"><span class="pc-ic q-bic">'+qBossSVG(B,40)+'</span><div><b>'+T3("Boss battle","Битва с боссом","Boss jangi")+': '+esc(B.name)+'</b><small>'+(b&&b.win?T3("Defeated","Побеждён","Yengildi")+" · "+T3("best","лучший","eng yaxshi")+" "+(b.best||0)+"%":T3("Answer to attack · 3 hearts","Отвечай, чтобы атаковать · 3 сердца","Hujum uchun javob ber · 3 ta yurak"))+'</small></div>'+ic("chevR")+'</a>')}
  var L=qResFor(id);if(L.length){var host=a.querySelector(".unitv")||a;host.insertAdjacentHTML("beforeend",'<div class="q-unitlib"><h2 class="sec">'+ic("video")+' '+T3("Library: articles & video lessons","Библиотека: статьи и видеоуроки","Kutubxona: maqolalar va video darslar")+'</h2><div class="q-resgrid">'+L.map(function(x){return qResCard(x,id)}).join("")+'</div></div>')}
  if(r&&r!=="math"){var hero=a.querySelector(".uhero");if(hero)hero.insertAdjacentHTML("afterbegin",'<a class="q-back" href="#/realm/'+r+'/map">'+ic("chevL")+esc(T(QMETA[r].place))+'</a>')}};

/* ---------------- caches that must not depend on the world you're in ---------------- */
/* the maths question bank is always built from the maths units */
(function(){if(typeof qbBuild!=="function")return;var _qbbQ=qbBuild;qbBuild=function(){if(QB)return QB;var u=UNITS;UNITS=MATH_UNITS;try{return _qbbQ()}finally{UNITS=u}}})();
/* search (Ctrl K) covers every world, in the current language */
(function(){if(typeof searchIndex!=="function")return;var _siQ=searchIndex,lang=null;searchIndex=function(){if(SIDX&&lang===LANG())return SIDX;SIDX=null;lang=LANG();var u=UNITS,all=MATH_UNITS.slice();QORDER.forEach(function(r){if(r!=="math")all=all.concat(qRealmUnits(r))});UNITS=all;try{return _siQ()}finally{UNITS=u}}})();

/* lesson toolkit in the other worlds: practice, quick quiz and flashcards come from the unit itself */
(function(){var _liQ=lessonItems;lessonItems=function(uid,lid,n){var u=findUnit(uid);if(!u||!u.realm)return _liQ.apply(this,arguments);
    var pool=(u.prac||[]).concat(u.quiz||[]).map(function(it){return Object.assign({},it,{uid:uid})});for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=pool[i];pool[i]=pool[j];pool[j]=t}return pool.slice(0,n)};
  var _lcQ=lessonCards;lessonCards=function(uid,lid){var L=lessonOf(uid,lid);if(!L.l||!L.u.realm)return _lcQ.apply(this,arguments);
    var cards=(L.u.cards||[]).map(function(c,i){return Object.assign({k:uid+"#"+i},c,{uid:uid})});
    DECK={u:{id:"__srs",title:T3("Flashcards: ","Карточки: ","Kartochkalar: ")+L.l.t},cards:cards,i:0,flipped:false,known:0};go("/srs/run")}})();
/* "how to approach questions like this" speaks the language of each world, not maths */
(function(){var QDEEP={
  english:[tri("Read the question first, then the text — know what you are looking for.","Сначала прочитай вопрос, потом текст — знай, что ищешь.","Avval savolni, keyin matnni oʻqi — nimani qidirayotganingni bil."),tri("Predict the answer in your own words before you look at the choices.","Предскажи ответ своими словами, прежде чем смотреть на варианты.","Variantlarga qarashdan oldin javobni oʻz soʻzlaring bilan taxmin qil."),tri("Cross out choices that are too broad, off-topic or contradicted by the text.","Вычеркни слишком широкие, не по теме или противоречащие тексту варианты.","Juda keng, mavzudan tashqari yoki matnga zid variantlarni chiz."),tri("Pick the choice you can point to in the passage — evidence beats feeling.","Выбери вариант, который можно показать в тексте: доказательство важнее ощущения.","Matnda koʻrsata oladigan variantni tanla — dalil hissiyotdan ustun.")],
  philo:[tri("Find the conclusion, then the reasons given for it.","Найди вывод, а затем причины, которые его поддерживают.","Xulosani, keyin unga keltirilgan sabablarni top."),tri("Ask: if the reasons were true, would the conclusion have to be true?","Спроси себя: если причины верны, обязательно ли верен вывод?","Oʻzingdan soʻra: sabablar toʻgʻri boʻlsa, xulosa ham albatta toʻgʻrimi?"),tri("Look for hidden assumptions and a counterexample.","Ищи скрытые допущения и контрпример.","Yashirin farazlar va qarshi misolni izla."),tri("Choose the answer that matches the structure of the idea, not just its topic.","Выбирай ответ по структуре идеи, а не только по теме.","Faqat mavzuga emas, gʻoyaning tuzilishiga mos javobni tanla.")],
  psych:[tri("Name the concept the question is really testing.","Назови понятие, которое на самом деле проверяет вопрос.","Savol aslida qaysi tushunchani tekshirayotganini ayt."),tri("Recall what the research shows — not what simply feels true.","Вспомни, что показывают исследования, а не то, что просто кажется верным.","Tadqiqotlar nimani koʻrsatganini esla — shunchaki toʻgʻridek tuyulganini emas."),tri("Beware of popular myths that sound plausible.","Остерегайся популярных мифов, которые звучат правдоподобно.","Ishonarli eshitiladigan mashhur afsonalardan ehtiyot boʻl."),tri("Pick the answer you could back with evidence or an example.","Выбери ответ, который можно подкрепить данными или примером.","Dalil yoki misol bilan asoslay oladigan javobni tanla.")]};
  function words(s){return String(s||"").replace(/<[^>]+>/g," ").toLowerCase().match(/[a-zа-яёʻʼ']{4,}/gi)||[]}
  var _dhQ=deepHTML;deepHTML=function(it){var u=it&&findUnit(it.uid);if(!u||!u.realm||!QDEEP[u.realm])return _dhQ.apply(this,arguments);
    var qw={};words((it.q||"")+" "+(it.s||"")).forEach(function(w){qw[w]=1});var best=u.lessons[0],bs=-1;
    u.lessons.forEach(function(l){var sc=0,seen={};words(l.t+" "+l.h).forEach(function(w){if(qw[w]&&!seen[w]){seen[w]=1;sc++}});if(sc>bs){bs=sc;best=l}});
    var h='<div class="deep rise"><div class="dp"><span class="dpl">🧭 '+T3("How to think about questions like this","Как думать над такими вопросами","Bunday savollar ustida qanday oʻylash kerak")+'</span><ol>'+QDEEP[u.realm].map(function(x){return '<li>'+esc(T(x))+'</li>'}).join("")+'</ol></div>';
    if(best)h+='<a class="dplink" href="#/lesson/'+u.id+'/'+best.id+'">📖 '+T3("Re-read the lesson: ","Перечитай урок: ","Darsni qayta oʻqi: ")+esc(best.t)+' →</a>';
    return h+'</div>'};
  var _fqQ=finishQ;finishQ=function(ok,it,ct){_fqQ.apply(this,arguments);if(QCUR==="math")return;var s=document.querySelector("#exbox .deepwrap>summary");if(s)s.textContent=T3("Show how to think about it","Показать ход мысли","Fikrlash yoʻlini koʻrsatish");
    var pc=document.querySelector("#exbox .pace"),sp=pc&&pc.querySelector("span"),sec=pc?parseInt((pc.querySelector("b")||{}).textContent,10)||0:0;if(!sp)return;
    if(QCUR==="english"){pc.className="pace "+(sec<=71?"good":sec<=110?"warn":"over");sp.textContent=sec<=71?T3("Good pace — Reading & Writing gives about 71 seconds per question.","Хороший темп — в Reading & Writing около 71 секунды на вопрос.","Yaxshi sur'at — Reading & Writingda har savolga taxminan 71 soniya beriladi."):T3("A bit slow — aim for about 71 seconds per question on test day.","Медленновато — на экзамене старайся укладываться в ~71 секунду.","Biroz sekin — imtihonda har savolga ~71 soniya sarflashga harakat qil.")}
    else{pc.className="pace good";sp.textContent=T3("Take your time — here understanding matters more than speed.","Не спеши — здесь понимание важнее скорости.","Shoshilma — bu yerda tezlikdan koʻra tushunish muhimroq.")}}})();
/* results: the pace line fits the world */
(function(){var _srQ=showResults;showResults=function(){var r=_srQ.apply(this,arguments);if(QCUR!=="math"){var sp=document.querySelector("#app .result .pace span");if(sp)sp.textContent=QCUR==="english"?T3("average per question · Reading & Writing pace ≈ 71 s","в среднем на вопрос · темп Reading & Writing ≈ 71 с","har savolga oʻrtacha · Reading & Writing surʼati ≈ 71 s"):T3("average per question — take the time you need","в среднем на вопрос — не торопись","har savolga oʻrtacha — shoshilmasdan oʻyla")}return r}})();
