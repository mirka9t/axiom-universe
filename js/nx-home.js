/* =====================================================================
   AXIOM · "Your subjects" on the home page
   The home page used to talk only about SAT Maths. This section shows
   every subject with its progress and one clear button: Continue (with
   the next lesson's name) or Start. Started subjects come first, the
   most recently used at the top. Six are shown; the rest open on tap.
   ===================================================================== */
(function(){if(typeof viewHome!=="function")return;
var X=function(en,ru,uz){return T3(en,ru,uz)};
function recent(){var out=[];Object.keys(S.qday||{}).sort().reverse().forEach(function(d){Object.keys((S.qday[d]||{}).w||{}).forEach(function(r){if(out.indexOf(r)<0)out.push(r)})});return out}
function home(r){return r==="math"?"/units":"/realm/"+r}
function card(r){var m=QMETA[r],st=qStats(r),nx=qNext(r),pct=st.lt?Math.round(100*st.ld/st.lt):0,started=st.ld>0;
  var act=nx?"go('/lesson/"+nx.u.id+"/"+nx.l.id+"')":"go('"+home(r)+"')";
  return '<article class="axh-c'+(started?" on":"")+'" style="--c1:'+m.c1+';--c2:'+(m.c2||m.c1)+'">'+
    '<a class="axh-top" href="#'+home(r)+'"><span class="axh-ic">'+ic(m.icon||"book")+'</span><span class="axh-t"><b>'+esc(T(m.name))+'</b><small>'+(started?st.ld+" / "+st.lt+" "+X("lessons","уроков","dars"):st.lt+" "+X("lessons","уроков","dars"))+'</small></span></a>'+
    '<p class="axh-tag">'+esc(T(m.tag))+'</p>'+
    (started?'<div class="axh-bar" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+Math.max(3,pct)+'%"></i></div>':'')+
    '<button class="axh-go" onclick="'+act+'">'+ic("play")+'<span data-s="'+qEsc(X("Start","Начать","Boshlash"))+'">'+(started&&nx?'<small>'+X("Continue","Продолжить","Davom etish")+'</small>'+esc(T(nx.l.t||"")):(nx?X("Start from lesson 1","Начать с урока 1","1-darsdan boshlash"):X("Review this subject","Повторить предмет","Fanni takrorlash")))+'</span></button></article>'}
function section(){if(typeof QORDER==="undefined"||typeof qStats!=="function")return "";
  var rs=QORDER.filter(function(r){return QMETA[r]}),rec=recent(),cur=(typeof S.realm==="string"&&QMETA[S.realm])?S.realm:null;
  rs.sort(function(a,b){var sa=qStats(a).ld>0,sb=qStats(b).ld>0;if(sa!==sb)return sa?-1:1;var ia=rec.indexOf(a),ib=rec.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)});
  if(cur&&rs.indexOf(cur)>0&&qStats(cur).ld>0){rs.splice(rs.indexOf(cur),1);rs.unshift(cur)}
  var startedN=rs.filter(function(r){return qStats(r).ld>0}).length;
  return '<section class="axh" aria-labelledby="axhH"><div class="axh-head"><div><h2 id="axhH">'+X("Your subjects","Твои предметы","Fanlaring")+'</h2><p>'+(startedN?X("Pick up where you left off — or start something new. Every subject begins from zero.","Продолжи с того места, где остановился, — или начни новое. Каждый предмет начинается с нуля.","Toʻxtagan joyingdan davom et — yoki yangisini boshla. Har bir fan noldan boshlanadi."):X(rs.length+" subjects, each starting from zero. Choose one to begin — you can switch at any time.",rs.length+" предметов, каждый с нуля. Выбери любой — переключаться можно когда угодно.",rs.length+" ta fan, har biri noldan. Birini tanla — istalgan vaqtda almashtirish mumkin."))+'</p></div>'+
    '<a class="btn ghost sm" href="#/world">'+ic("orbit")+X("Star map","Звёздная карта","Yulduz xaritasi")+'</a></div>'+
    revisit()+'<div class="axh-grid">'+rs.map(function(r,i){return i<6?card(r):card(r).replace('<article class="axh-c','<article hidden class="axh-more axh-c')}).join("")+'</div>'+
    (rs.length>6?'<button class="btn axh-all" onclick="var s=this.closest(\'.axh\');s.querySelectorAll(\'.axh-more\').forEach(function(e){e.hidden=false});this.remove()">'+ic("chevD")+X("Show all "+rs.length+" subjects","Показать все предметы ("+rs.length+")","Barcha "+rs.length+" fanni koʻrsatish")+'</button>':'')+'</section>'}
/* lessons the student marked "Not yet" or "Mostly" at the end (nx-learn.js) */
function revisit(){var c=S.lconf||{},ks=Object.keys(c).filter(function(k){return c[k]&&c[k].v<2}).sort(function(a,b){return c[a].v-c[b].v||c[b].t-c[a].t}).slice(0,4);if(!ks.length)return "";
  return '<div class="axh-rev"><div class="axh-rev-h">'+ic("repeat")+'<b>'+X("Revisit","Повторить","Takrorlash")+'</b><span>'+X("Lessons you said you haven't fully got yet","Уроки, которые ты отметил(а) как не до конца понятые","Toʻliq tushunmadim deb belgilagan darslaring")+'</span></div><div class="axh-rev-l">'+
    ks.map(function(k){var it=c[k];return '<button class="axh-rev-i" onclick="go(\'/lesson/'+k+'\')"><span class="axh-rev-d" data-v="'+it.v+'"></span><span>'+esc(String(it.title||k))+'</span>'+ic("chevR")+'</button>'}).join("")+'</div></div>'}
var _vh=viewHome;viewHome=function(a){_vh.apply(this,arguments);try{if(!a||a.querySelector(".axh"))return;var h=section();if(!h)return;
  var anchor=a.querySelector(".axi-greet")||a.querySelector(".t-head")||a.firstElementChild;if(anchor)anchor.insertAdjacentHTML("afterend",h);else a.insertAdjacentHTML("afterbegin",h)}catch(e){console.error("home subjects:",e)}};
/* Progress page: every subject at a glance */
if(typeof viewProgress==="function"){var _vp=viewProgress;viewProgress=function(a){_vp.apply(this,arguments);try{if(!a||a.querySelector(".axp-subj"))return;
  var rs=QORDER.filter(function(r){return QMETA[r]}),rows=rs.map(function(r){return {r:r,st:qStats(r)}});rows.sort(function(x,y){return y.st.ld-x.st.ld});
  var started=rows.filter(function(x){return x.st.ld>0}),done=rows.reduce(function(n,x){return n+x.st.ld},0),total=rows.reduce(function(n,x){return n+x.st.lt},0);
  var list=(started.length?started:rows.slice(0,5));
  var h='<section class="card pad axp-subj"><div class="axp-h"><div><h3>'+X("Progress by subject","Прогресс по предметам","Fanlar boʻyicha natija")+'</h3><p>'+X(done+" of "+total+" lessons finished across all subjects.","Пройдено "+done+" из "+total+" уроков по всем предметам.","Barcha fanlar boʻyicha "+total+" ta darsdan "+done+" tasi oʻtildi.")+'</p></div></div>'+
   (started.length?'':'<p class="axp-empty">'+X("You haven't finished a lesson yet. Here are some places to start:","Ты ещё не прошёл ни одного урока. С чего можно начать:","Hali birorta dars oʻtmading. Shulardan boshlash mumkin:")+'</p>')+
   '<ul class="ax-subj axp-list">'+list.map(function(x){var m=QMETA[x.r],pct=x.st.lt?Math.round(100*x.st.ld/x.st.lt):0;return '<li><a class="ax-subj-n" href="#'+home(x.r)+'">'+ic(m.icon||"book")+'<b>'+esc(T(m.name))+'</b></a><span class="ax-subj-bar"><i style="width:'+pct+'%;background:linear-gradient(90deg,'+m.c1+','+(m.c2||m.c1)+')"></i></span><small>'+x.st.ld+'/'+x.st.lt+(x.st.qm?' · '+X(x.st.qm+" quiz"+(x.st.qm>1?"zes":"")+" passed",x.st.qm+" тест. сдано",x.st.qm+" test")+'':'')+'</small></li>'}).join("")+'</ul></section>';
  var anchor=a.querySelector(".pstats")||a.querySelector(".card");if(anchor)anchor.insertAdjacentHTML("afterend",h);else a.insertAdjacentHTML("beforeend",h)}catch(e){console.error("progress subjects:",e)}}}
})();
