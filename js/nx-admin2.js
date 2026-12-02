/* =====================================================================
   AXIOM — admin workspace, round 2
   · Overview (the first tab): the numbers that matter, sign-ups over the
     last 14 days, what needs your attention, top learners and the latest
     payments.
   · Content: how big each subject is (units, lessons, practice, quiz,
     flashcards, words) and how many lessons are fully in Uzbek.
   · Users: readable dates, sorting and a CSV export. Payments: CSV export.
   · The floating Axi stays out of the way on admin pages.
   Works the same in browser-only mode and with the database
   (api/cloud.js → admin_overview returns days, signups, top, recent).
   ===================================================================== */
(function(){
if(typeof axAdminRender!=="function"||typeof AX_ADMIN==="undefined")return;
if(AX_ADMIN.tab==="payments")AX_ADMIN.tab="overview";
AX_ADMIN.sort=AX_ADMIN.sort||"new";
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function fmt(s){if(!s)return "—";var d=new Date(s);if(isNaN(d))return String(s);return d.getDate()+" "+MON[d.getMonth()]+" "+d.getFullYear()}
function ago(s){try{return axAgo(s)}catch(e){return ""}}
function esc2(s){return esc(String(s==null?"":s))}
function money(n){try{return som(n||0)}catch(e){return String(n||0)}}

/* ---------- CSV ---------- */
function csv(rows){return rows.map(function(r){return r.map(function(v){v=v==null?"":String(v);return /[",;\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(",")}).join("\r\n")}
function download(name,text){var b=new Blob(["﻿"+text],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800)}
function stamp(){return new Date().toISOString().slice(0,10)}

/* ---------- the page: same frame, two more tabs ---------- */
axAdminRender=function(a){markNav("/admin");document.body.classList.add("ax-admin-on");
  if(!AXCL.done){a.innerHTML='<section class="ax-admin"><div class="card pad"><span class="u-spin"></span> Checking the database connection…</div></section>';AXC_READY.then(axRerender);return}
  if(!axcIsAdmin())return axAdminAccess(a);
  var cloud=AXCL.on,tabs=[["overview","Overview",ic("barChart")],["payments","Payments",ic("receipt")],["users","Users",ic("users")]].concat(cloud?[]:[["leaderboard","Leaderboard",ic("trophy")]]).concat([["content","Content",ic("layers")],["setup","Setup",ic("settings")],["data","Data & privacy",ic("lock")]]);
  if(!tabs.some(function(t){return t[0]===AX_ADMIN.tab}))AX_ADMIN.tab="overview";
  a.innerHTML='<section class="ax-admin"><div class="pg-h"><div><h1>Admin workspace</h1><p>'+(cloud?"Signed in as <b>@"+esc(window.Z800_USER)+"</b> · changes apply to every device.":"Browser-only mode · accounts and receipts saved in this browser.")+'</p></div><span class="ax-local-badge'+(cloud?" ok":"")+'">'+ic(cloud?"database":"lock")+(cloud?" Database connected":" This browser only")+'</span></div>'+
   '<div class="ax-admin-stats" id="axStats">'+axStatsHTML()+'</div>'+
   '<div class="seg ax-admin-tabs" role="tablist">'+tabs.map(function(t){return '<button role="tab" aria-selected="'+(AX_ADMIN.tab===t[0])+'" data-view="'+t[0]+'" class="'+(AX_ADMIN.tab===t[0]?"on":"")+'">'+t[2]+'<span>'+t[1]+'</span>'+(t[0]==="payments"&&AXP_PENDING?' <em class="ax-cnt">'+AXP_PENDING+'</em>':'')+'</button>'}).join("")+'</div>'+
   '<div id="axBody"></div></section>';
  a.querySelectorAll("[data-view]").forEach(function(b){b.onclick=function(){AX_ADMIN.tab=b.getAttribute("data-view");axRerender()}});
  var body=el("axBody");
  ({overview:axOverviewTab,payments:axPaymentsTab,users:cloud?axCloudUsersTab:axLocalUsersTab,leaderboard:axLeaderboardTab,content:axContentTab,setup:axSetupTab,data:axDataTab}[AX_ADMIN.tab]||axOverviewTab)(body);
  axLoadStats()};
window.addEventListener("hashchange",function(){if(!/^#\/admin/.test(location.hash))document.body.classList.remove("ax-admin-on")});

/* ---------- overview data: from the server, or computed from this browser ---------- */
function localOverview(){var rows=axAdminRows(),pays=axpLocalAll(),now=Date.now(),days=[],i;for(i=13;i>=0;i--)days.push(new Date(now-i*864e5).toISOString().slice(0,10));
  var month=new Date().toISOString().slice(0,7),pend=pays.filter(function(p){return p.status==="pending"});
  var lastDay=function(r){var st=r.stats.data.streak;return st&&st.last?st.last:""};
  return {users:rows.length,pro:rows.filter(function(r){return r.stats.pro}).length,suspended:rows.filter(function(r){return r.banned}).length,
    new7:rows.filter(function(r){return Date.parse(r.record.created||"")>now-7*864e5}).length,
    active7:rows.filter(function(r){var d=lastDay(r);return d&&Date.parse(d)>now-7*864e5}).length,
    pending:pend.length,pending_amount:pend.reduce(function(s,p){return s+(+p.amount||0)},0),
    approved_month:pays.filter(function(p){return p.status==="approved"&&String(p.reviewed_at||"").slice(0,7)===month}).reduce(function(s,p){return s+(+p.amount||0)},0),
    approved_total:pays.filter(function(p){return p.status==="approved"}).reduce(function(s,p){return s+(+p.amount||0)},0),
    days:days,signups:days.map(function(d){return rows.filter(function(r){return String(r.record.created||"").slice(0,10)===d}).length}),
    top:rows.filter(function(r){return r.stats.xp>0&&!r.stats.hidden}).sort(function(x,y){return y.stats.xp-x.stats.xp}).slice(0,5).map(function(r){return {username:r.id,name:r.name,xp:r.stats.xp}}),
    recent:pays.slice(0,6).map(function(p){return {kind:p.kind,amount:p.amount,status:p.status,created_at:p.created_at,username:p.user}})}}
function getOverview(){if(!AXCL.on)return Promise.resolve(localOverview());return axcApi("admin_overview").then(function(j){AX_ADMIN.over=j;return j})}

function chart(days,vals){var max=Math.max(1,Math.max.apply(null,vals));
  return '<div class="axo-bars" role="img" aria-label="New accounts per day for the last 14 days">'+vals.map(function(v,i){return '<div class="axo-bar'+(v?"":" z")+'" style="--v:'+(v/max).toFixed(3)+'" title="'+days[i]+': '+v+'"><b>'+(v||"")+'</b><i></i></div>'}).join("")+'</div>'+
    '<div class="axo-axis">'+[0,7,13].map(function(i){var d=new Date(days[i]);return '<span>'+d.getDate()+' '+MON[d.getMonth()]+'</span>'}).join("")+'</div>'}
function axOverviewTab(box){box.innerHTML='<div class="card pad"><span class="u-spin"></span> Loading…</div>';
  getOverview().then(function(o){var pay=(AXCFG&&AXCFG.payment)||{},todo=[];
    if(o.pending)todo.push(['receipt',o.pending+' receipt'+(o.pending>1?"s":"")+' waiting · '+money(o.pending_amount),'Check each transfer and approve or reject it.','payments']);
    if(!AXCL.on)todo.push(['database','Browser-only mode','Accounts and receipts stay in this browser. Connect the database (SETUP-DATABASE.md) before real students pay.','setup']);
    if(!String(pay.cardNumber||"").trim())todo.push(['alert','No payment card set','Checkout says payments are closed until you add the card in js/axiom-config.js.','setup']);
    if(o.suspended)todo.push(['lock',o.suspended+' suspended account'+(o.suspended>1?"s":""),'Review them in Users when you have a moment.','users']);
    var kpi=[["New accounts · 7 days",o.new7||0],["Active · 7 days",o.active7==null?"—":o.active7],["Pro members",o.pro||0],["Suspended",o.suspended||0],["Confirmed this month",money(o.approved_month)],["Confirmed in total",money(o.approved_total)]];
    box.innerHTML='<div class="axo-grid">'+
      '<div class="card pad axo-wide"><div class="axo-h"><h2 class="ax-h">New accounts · last 14 days</h2><small>'+(o.signups||[]).reduce(function(s,v){return s+v},0)+' in total</small></div>'+(o.days?chart(o.days,o.signups):'<p class="muted">Not available.</p>')+'</div>'+
      '<div class="card pad"><h2 class="ax-h">Needs your attention</h2>'+(todo.length?'<ul class="axo-todo">'+todo.map(function(t){return '<li><span class="axo-ic">'+ic(t[0])+'</span><div><b>'+esc2(t[1])+'</b><small>'+esc2(t[2])+'</small></div><button class="btn sm ghost" data-go="'+t[3]+'">Open</button></li>'}).join("")+'</ul>':'<p class="axo-ok">'+ic("check")+' All clear — nothing is waiting.</p>')+'</div>'+
      '<div class="card pad"><h2 class="ax-h">At a glance</h2><div class="axo-kpi">'+kpi.map(function(k){return '<div><b>'+k[1]+'</b><small>'+k[0]+'</small></div>'}).join("")+'</div></div>'+
      '<div class="card pad"><h2 class="ax-h">Top learners</h2>'+((o.top||[]).length?'<ol class="axo-list">'+o.top.map(function(u){return '<li><span class="av">'+esc2((u.name||u.username||"?").charAt(0).toUpperCase())+'</span><span><b>'+esc2(u.name||u.username)+'</b><small>@'+esc2(u.username)+'</small></span><em>'+u.xp+' XP</em></li>'}).join("")+'</ol>':'<p class="muted">No progress saved yet.</p>')+'</div>'+
      '<div class="card pad"><h2 class="ax-h">Latest payments</h2>'+((o.recent||[]).length?'<ul class="axo-list">'+o.recent.map(function(p){return '<li><span class="axo-st '+esc2(p.status)+'">'+esc2(p.status==="pending"?"waiting":p.status)+'</span><span><b>'+money(p.amount)+'</b><small>'+(p.username?'@'+esc2(p.username)+' · ':'')+esc2(fmt(p.created_at))+'</small></span><em>'+esc2(typeof uPlanName==="function"?uPlanName(p.kind):p.kind)+'</em></li>'}).join("")+'</ul>':'<p class="muted">No payments yet.</p>')+'</div>'+
    '</div>';
    box.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){AX_ADMIN.tab=b.getAttribute("data-go");axRerender()}})
  }).catch(function(e){box.innerHTML='<div class="card pad">'+esc2(typeof axcMsg==="function"?axcMsg(e):"Could not load the overview.")+'</div>'})}

/* ---------- content report ---------- */
function words(h){return String(h||"").replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length}
function axContentData(){var out=[],realms=[];
  if(typeof MATH_UNITS!=="undefined")realms.push(["math",MATH_UNITS]);
  if(typeof QRAW!=="undefined")Object.keys(QRAW).forEach(function(r){if(r!=="math"&&(QRAW[r]||[]).length)realms.push([r,QRAW[r]])});
  realms.forEach(function(rr){var r=rr[0],us=rr[1],row={id:r,name:(typeof QMETA!=="undefined"&&QMETA[r]&&QMETA[r].name)?T(QMETA[r].name):r,units:us.length,lessons:0,prac:0,quiz:0,cards:0,words:0,uzFull:0,uzKnown:r!=="math"};
    us.forEach(function(u){var ls=u.lessons||[];row.lessons+=ls.length;row.prac+=(u.prac||[]).length;row.quiz+=(u.quiz||[]).length;row.cards+=(u.cards||[]).length;
      ls.forEach(function(l){var h=null;try{h=l.h}catch(e){}var en=typeof h==="string"?h:(h&&h.en)||"";row.words+=words(en);
        if(row.uzKnown&&h&&typeof h==="object"&&h.uz&&h.uz!==h.en&&String(h.uz).indexOf("Toʻliq matn quyida ingliz tilida")<0&&words(h.uz)>words(en)*.5)row.uzFull++})});
    out.push(row)});
  return out}
function axContentTab(box){box.innerHTML='<div class="card pad"><span class="u-spin"></span> Counting every lesson…</div>';
  setTimeout(function(){var rows=axContentData(),T0={units:0,lessons:0,prac:0,quiz:0,cards:0,words:0,uzFull:0,uzLessons:0};
    rows.forEach(function(r){["units","lessons","prac","quiz","cards","words","uzFull"].forEach(function(k){T0[k]+=r[k]});if(r.uzKnown)T0.uzLessons+=r.lessons});
    var arts=typeof AXREADS!=="undefined"?AXREADS.length:0,n=function(x){return String(x).replace(/\B(?=(\d{3})+(?!\d))/g," ")};
    box.innerHTML='<div class="axo-kpi axo-kpi-c card pad">'+[[n(T0.lessons),"lessons"],[n(T0.units),"units"],[n(T0.prac+T0.quiz),"practice & quiz questions"],[n(T0.cards),"flashcards"],[arts,"long articles"],[n(Math.round(T0.words/1000))+"k","words of lessons (English)"]].map(function(k){return '<div><b>'+k[0]+'</b><small>'+k[1]+'</small></div>'}).join("")+'</div>'+
      '<div class="ax-admin-tools"><p class="muted" style="margin:0">Uzbek "full" counts lessons whose Uzbek text is a complete translation (the rest show an Uzbek summary above the English). Maths lessons use their own translation layer and are not counted here.</p><button class="btn sm" id="axCsvC">'+ic("download")+'Export CSV</button></div>'+
      '<div class="card ax-admin-table axo-ctable"><div class="ax-admin-row ax-admin-head axo-c"><span>Subject</span><span>Units</span><span>Lessons</span><span>Practice</span><span>Quiz</span><span>Cards</span><span>Words</span><span>Uzbek full</span></div>'+
      rows.map(function(r){return '<div class="ax-admin-row axo-c"><span><b>'+esc2(r.name)+'</b></span><span>'+r.units+'</span><span>'+r.lessons+'</span><span>'+r.prac+'</span><span>'+r.quiz+'</span><span>'+r.cards+'</span><span>'+n(r.words)+'</span><span>'+(r.uzKnown?r.uzFull+' / '+r.lessons:"—")+'</span></div>'}).join("")+
      '<div class="ax-admin-row axo-c axo-total"><span><b>Total</b></span><span>'+T0.units+'</span><span>'+T0.lessons+'</span><span>'+T0.prac+'</span><span>'+T0.quiz+'</span><span>'+T0.cards+'</span><span>'+n(T0.words)+'</span><span>'+T0.uzFull+' / '+T0.uzLessons+'</span></div></div>';
    el("axCsvC").onclick=function(){download("axiom-content-"+stamp()+".csv",csv([["subject","units","lessons","practice","quiz","flashcards","words_en","uzbek_full_lessons"]].concat(rows.map(function(r){return [r.name,r.units,r.lessons,r.prac,r.quiz,r.cards,r.words,r.uzKnown?r.uzFull:""]}))))}},30)}

/* ---------- users: readable dates, sorting, export ---------- */
var SORTS=[["new","Newest first"],["xp","Most XP"],["active","Last active"],["name","Name A–Z"]];
var _rows=axAdminRows;axAdminRows=function(){var rows=_rows.apply(this,arguments),k=AX_ADMIN.sort;
  var last=function(r){var st=r.stats.data.streak;return st&&st.last?st.last:""};
  rows.sort(function(a,b){return k==="xp"?b.stats.xp-a.stats.xp:k==="active"?String(last(b)).localeCompare(String(last(a))):k==="name"?String(a.name).localeCompare(String(b.name)):String(b.record.created||"").localeCompare(String(a.record.created||""))});
  rows.forEach(function(r){if(r.created&&r.created!=="—"&&!r._f){r.createdRaw=r.created;r.created=fmt(r.created)+" · "+ago(r.created);r._f=1}});return rows};
if(typeof axcApi==="function"){var _api=axcApi;axcApi=function(action){var p=_api.apply(this,arguments);if(action!=="admin_users")return p;return p.then(function(j){var k=AX_ADMIN.sort,xp=function(u){return +(u.progress&&u.progress.xp)||0};
  (j.users||[]).sort(function(a,b){return k==="xp"?xp(b)-xp(a):k==="active"?String(b.last_seen||"").localeCompare(String(a.last_seen||"")):k==="name"?String(a.name||a.username).localeCompare(String(b.name||b.username)):String(b.created||"").localeCompare(String(a.created||""))});return j})}}
function usersCSV(){if(AXCL.on){var us=AX_ADMIN.users||[];return csv([["username","name","role","joined","last_seen","pro_until","suspended","xp","answers","correct"]].concat(us.map(function(u){var p=u.progress||{};return [u.username,u.name,u.role,u.created,u.last_seen,u.pro_until||"",u.banned?"yes":"no",p.xp||0,p.answered||0,p.correct||0]})))}
  return csv([["username","name","created","suspended","pro_until","xp","lessons","answers","accuracy_percent"]].concat(axAdminRows().map(function(r){return [r.id,r.name,r.createdRaw||r.created,r.banned?"yes":"no",r.stats.pro||"",r.stats.xp,r.stats.lessons,r.stats.answered,r.stats.accuracy]})))}
function userTools(box,rerender){var t=box.querySelector(".ax-admin-tools");if(!t||t.querySelector(".axo-sort"))return;
  t.insertAdjacentHTML("beforeend",'<div class="axo-tools"><label class="axo-sort">'+ic("list")+'<select aria-label="Sort accounts">'+SORTS.map(function(s){return '<option value="'+s[0]+'"'+(AX_ADMIN.sort===s[0]?" selected":"")+'>'+s[1]+'</option>'}).join("")+'</select></label><button class="btn sm" data-csv="users">'+ic("download")+'Export CSV</button></div>');
  t.querySelector(".axo-sort select").onchange=function(){AX_ADMIN.sort=this.value;rerender()};
  t.querySelector('[data-csv="users"]').onclick=function(){download("axiom-users-"+stamp()+".csv",usersCSV())}}
var _lu=axLocalUsersTab;axLocalUsersTab=function(box){var r=_lu.apply(this,arguments);userTools(box,function(){axLocalUsersTab(box)});return r};
var _cu=axCloudUsersTab;axCloudUsersTab=function(box){var r=_cu.apply(this,arguments);userTools(box,function(){axCloudUsersLoad()});return r};

/* ---------- payments: export ---------- */
var _pt=axPaymentsTab;axPaymentsTab=function(box){var r=_pt.apply(this,arguments);
  setTimeout(function(){var tools=box.querySelector(".ax-admin-tools")||box.firstElementChild;if(!tools||box.querySelector('[data-csv="pays"]'))return;
    tools.insertAdjacentHTML("beforeend",'<button class="btn sm" data-csv="pays">'+ic("download")+'Export CSV</button>');
    box.querySelector('[data-csv="pays"]').onclick=function(){var ps=AX_ADMIN.pays||[];if(!ps.length){toast("Nothing to export in this list.");return}
      download("axiom-payments-"+stamp()+".csv",csv([["reference","user","plan","amount","promo","status","sent","reviewed","reviewed_by","note"]].concat(ps.map(function(p){var u=p.user&&typeof p.user==="object"?p.user.username:p.user;return [p.ref||p.id,u||"",p.kind,p.amount,p.promo||"",p.status,p.created_at,p.reviewed_at||"",p.reviewed_by||"",p.note||""]}))))}},60);
  return r};
})();
