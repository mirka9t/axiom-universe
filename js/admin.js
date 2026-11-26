/* =====================================================================
   AXIOM — admin workspace (#/admin)
   · Cloud mode (database connected through api/cloud.js): payments with
     receipts, every account on the server, Pro / suspend / roles /
     password resets. Only accounts with role 'admin' get in — the
     server checks this on every request.
   · Browser-only mode: the accounts and receipts saved in this browser.
     Opens for the account named in js/axiom-config.js (admin_axiom).
   The workspace opens by itself right after an admin signs in.
   ===================================================================== */
var AX_ADMIN={query:"",filter:"all",board:"week",tab:"payments",pay:"pending",users:null,pays:null,over:null,busy:false};
function axAdminAttr(value){return String(value).replace(/&/g,"&amp;").replace(/\"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function axDate(s){return s?String(s).slice(0,10):"—"}
function axAgo(s){if(!s)return "—";var d=(Date.now()-Date.parse(s))/864e5;return d<1/24?"just now":d<1?Math.round(d*24)+" h ago":d<60?Math.round(d)+" d ago":axDate(s)}
function axProTxt(until){var t=until?Date.parse(until):0;return t>Date.now()?'<span class="ax-pro on">'+ic("sparkle4")+'PRO · until '+new Date(t).toISOString().slice(0,10)+'</span>':'<span class="ax-pro">—</span>'}
function axRerender(){if(/^#\/admin/.test(location.hash))axAdminRender(el("app"))}

/* ---------------- browser-only data ---------------- */
function axAdminStats(user){var d={};try{var raw=localStorage.getItem("z800_u_"+user);d=raw?JSON.parse(raw)||{}:{}}catch(e){}
  return {data:d,xp:+d.xp||0,lessons:Object.keys(d.lessons||{}).length,answered:+d.answered||0,accuracy:d.answered?Math.round(100*(+d.correctN||0)/d.answered):0,hidden:!!d.hideBoard,pro:d.pro&&d.pro.until>Date.now()?new Date(d.pro.until).toISOString():null}}
function axAdminRows(){var users=accUsers();return Object.keys(users).map(function(id){var r=users[id]||{},s=axAdminStats(id);
  return {id:id,record:r,stats:s,name:(r.name||s.data.profile&&s.data.profile.name||id),created:r.created||"—",consent:r.consent||null,banned:!!r.banned,cloud:!!r.cloud}}).sort(function(a,b){return String(b.created).localeCompare(String(a.created))||a.id.localeCompare(b.id)})}
function axAdminProgressDetails(row){var d=row.stats.data||{},units=(typeof MATH_UNITS!=="undefined"?MATH_UNITS.slice():[]);
  if(typeof QRAW!=="undefined")Object.keys(QRAW).forEach(function(realm){(QRAW[realm]||[]).forEach(function(u){units.push(u)})});
  var done=d.lessons||{},scores=d.quiz||{},items=[];
  units.forEach(function(u){var lessons=u.lessons||[],n=lessons.filter(function(l){return !!done[u.id+"/"+l.id]}).length,hasScore=Object.prototype.hasOwnProperty.call(scores,u.id),score=hasScore?Number(scores[u.id]):NaN;if(n||hasScore){var title=typeof u.title==="string"?u.title:(u.title&&u.title.en)||u.id;items.push("<li><b>"+esc(title)+"</b> · "+n+"/"+lessons.length+" lessons"+(isFinite(score)?" · best quiz "+Math.round(score)+"%":"")+"</li>")}});
  return '<details class="ax-admin-detail"><summary>Progress details</summary>'+(items.length?'<ul>'+items.join("")+'</ul>':'<p>No completed lessons or quiz scores are saved yet.</p>')+'</details>'}

/* ---------------- the page ---------------- */
function axAdminRender(a){markNav("/admin");
  if(!AXCL.done){a.innerHTML='<section class="ax-admin"><div class="card pad"><span class="u-spin"></span> Checking the database connection…</div></section>';AXC_READY.then(axRerender);return}
  if(!axcIsAdmin())return axAdminAccess(a);
  var cloud=AXCL.on,tabs=[["payments","Payments",ic("receipt")],["users","Users",ic("users")]].concat(cloud?[]:[["leaderboard","Leaderboard",ic("trophy")]]).concat([["setup","Setup",ic("settings")],["data","Data & privacy",ic("lock")]]);
  if(!tabs.some(function(t){return t[0]===AX_ADMIN.tab}))AX_ADMIN.tab="payments";
  a.innerHTML='<section class="ax-admin"><div class="pg-h"><div><h1>Admin workspace</h1><p>'+(cloud?"Signed in as <b>@"+esc(window.Z800_USER)+"</b> · changes apply to every device.":"Browser-only mode · accounts and receipts saved in this browser.")+'</p></div><span class="ax-local-badge'+(cloud?" ok":"")+'">'+ic(cloud?"database":"lock")+(cloud?" Database connected":" This browser only")+'</span></div>'+
   '<div class="ax-admin-stats" id="axStats">'+axStatsHTML()+'</div>'+
   '<div class="seg ax-admin-tabs">'+tabs.map(function(t){return '<button data-view="'+t[0]+'" class="'+(AX_ADMIN.tab===t[0]?"on":"")+'">'+t[2]+t[1]+(t[0]==="payments"&&AXP_PENDING?' <em class="ax-cnt">'+AXP_PENDING+'</em>':'')+'</button>'}).join("")+'</div>'+
   '<div id="axBody"></div></section>';
  a.querySelectorAll("[data-view]").forEach(function(b){b.onclick=function(){AX_ADMIN.tab=b.getAttribute("data-view");axRerender()}});
  var body=el("axBody");
  ({payments:axPaymentsTab,users:cloud?axCloudUsersTab:axLocalUsersTab,leaderboard:axLeaderboardTab,setup:axSetupTab,data:axDataTab}[AX_ADMIN.tab]||axPaymentsTab)(body);
  axLoadStats()}
function axStatsHTML(){var o=AX_ADMIN.over;if(!o)return '<div class="card"><small>Loading…</small><b>…</b></div>';
  return [["Accounts",o.users],["Pro members",o.pro],["Receipts waiting",o.pending],[AXCL.on?"Confirmed this month":"Confirmed (this browser)",som(o.approved_month)]].map(function(x){return '<div class="card"><small>'+x[0]+'</small><b>'+x[1]+'</b></div>'}).join("")}
function axLoadStats(){var paint=function(){var s=el("axStats");if(s)s.innerHTML=axStatsHTML();AXP_PENDING=AX_ADMIN.over.pending;try{axcNavBadge()}catch(e){}};
  if(AXCL.on){axcApi("admin_overview").then(function(j){AX_ADMIN.over=j;paint()}).catch(function(){});return}
  var rows=axAdminRows(),pays=axpLocalAll(),month=new Date().toISOString().slice(0,7);
  AX_ADMIN.over={users:rows.length,pro:rows.filter(function(r){return r.stats.pro}).length,pending:pays.filter(function(p){return p.status==="pending"}).length,approved_month:pays.filter(function(p){return p.status==="approved"&&String(p.reviewed_at||"").slice(0,7)===month}).reduce(function(s,p){return s+p.amount},0)};paint()}

/* ---------------- who may enter ---------------- */
function axAdminAccess(a){var cloud=AXCL.on,name=axcAdminName(),signed=window.Z800_USER&&window.Z800_USER!=="__guest";
  var btn=signed?'<button class="btn pri" onclick="accLogout()">'+ic("repeat")+'Sign out and switch account</button>':'<button class="btn pri" onclick="accGate(\'in\')">'+ic("user")+'Sign in</button>';
  a.innerHTML='<section class="ax-admin"><div class="pg-h"><div><h1>Admin workspace</h1><p>'+(cloud?"Payments, accounts and Pro for everyone using AXIOM.":"Accounts and receipts saved in this browser.")+'</p></div></div>'+
   '<div class="card pad ax-admin-notice"><b>How to open the admin workspace</b><ol class="ax-admin-steps">'+(cloud?
     '<li>Create the account <code>'+esc(name)+'</code> on this site (Create account), if you haven’t yet.</li><li>In Supabase → SQL Editor, run once:<pre class="ax-code">update public.axiom_users set role = \'admin\'\nwhere username = \''+esc(name)+'\';</pre></li><li>Sign in as <code>'+esc(name)+'</code>. The workspace opens by itself.</li>':
     '<li>Sign in to (or create) the account <code>'+esc(name)+'</code> in this browser. Choose your own password, at least 8 characters.</li><li>The workspace opens by itself after you sign in. You can also open it from Account → Admin workspace or at <code>#/admin</code>.</li>')+
   '</ol>'+(cloud?'':'<p>Browser-only mode is for testing: anyone who uses this browser can create that name. Connect the database (see <code>SETUP-DATABASE.md</code>) to get a real, server-checked admin role.</p>')+
   (signed?'<p>You are signed in as <b>@'+esc(window.Z800_USER)+'</b>, which is not an admin account.</p>':'')+btn+'</div></section>'}

/* ---------------- payments ---------------- */
function axPaymentsTab(box){var st=AX_ADMIN.pay;
  box.innerHTML='<div class="ax-admin-tools"><div class="seg">'+[["pending","Waiting"],["approved","Approved"],["rejected","Not approved"],["all","All"]].map(function(x){return '<button data-pay="'+x[0]+'" class="'+(st===x[0]?"on":"")+'">'+x[1]+'</button>'}).join("")+'</div><button class="btn sm" id="axPayR">'+ic("refresh")+'Refresh</button></div><div id="axPays" class="ax-pays"><div class="card pad"><span class="u-spin"></span></div></div>';
  box.querySelectorAll("[data-pay]").forEach(function(b){b.onclick=function(){AX_ADMIN.pay=b.getAttribute("data-pay");axPaymentsTab(box)}});el("axPayR").onclick=function(){axPaymentsTab(box);axLoadStats()};
  var load=AXCL.on?axcApi("admin_payments",{query:"status="+st}).then(function(j){return j.payments}):Promise.resolve(axpLocalAll().filter(function(p){return st==="all"||p.status===st}).map(function(p){var u=accUsers()[p.user];return Object.assign({},p,{user_id:p.user,user:{username:p.user,name:u&&u.name||p.name,pro_until:axAdminStats(p.user).pro}})}));
  load.then(function(list){AX_ADMIN.pays=list;var c=el("axPays");if(!c)return;
    if(!list.length){c.innerHTML='<div class="card pad ax-admin-empty">'+ic("checkCircle")+(st==="pending"?" No receipts are waiting. ":" Nothing here yet.")+'</div>';return}
    c.innerHTML=list.map(axPayCard).join("");axPayBind(c)}).catch(function(e){var c=el("axPays");if(c)c.innerHTML='<div class="card pad">'+esc(axcMsg(e))+'</div>'})}
function axExpected(p){if(p.kind==="donate"||!UPLANS[p.kind])return null;var d=UPROMO[p.promo]||0;return Math.round(UPLANS[p.kind].price*(1-d/100))}
function axPayCard(p){var u=p.user||{},exp=axExpected(p),bad=exp!==null&&exp!==p.amount,thumb=AXCL.on?'<button class="ax-rc" data-receipt="'+p.id+'">'+ic(p.receipt_type==="application/pdf"?"fileText":"image")+'<span>View receipt</span></button>':(p.receipt?(p.receipt_type==="application/pdf"?'<button class="ax-rc" data-receipt="'+p.id+'">'+ic("fileText")+'<span>Open PDF</span></button>':'<button class="ax-rc img" data-receipt="'+axAdminAttr(p.id)+'"><img src="'+(/^data:image\/(jpeg|png|webp);base64,/.test(p.receipt)?axAdminAttr(p.receipt):"")+'" alt="Receipt"></button>'):'<span class="ax-rc">No file</span>');
  return '<div class="card ax-pay '+p.status+'">'+thumb+'<div class="ax-pay-m"><div class="ax-pay-top"><b>@'+esc(u.username||"?")+'</b><span>'+esc(u.name||"")+'</span>'+uPayStatusChip(p.status)+'</div>'+
   '<div class="ax-pay-kv"><span><small>Plan</small><b>'+esc(uPlanName(p.kind))+'</b></span><span><small>Amount</small><b>'+som(p.amount)+'</b></span>'+(p.promo?'<span><small>Promo</small><b>'+esc(p.promo)+'</b></span>':'')+'<span><small>Sent</small><b>'+esc(axAgo(p.created_at))+'</b></span><span><small>Pro now</small>'+axProTxt(u.pro_until)+'</span></div>'+
   (bad?'<p class="ax-warn">'+ic("alert")+'Expected '+som(exp)+' for this plan.</p>':'')+
   '<p class="ax-pay-ref"><small>Transfer comment</small> <code>'+esc(p.ref||"")+'</code></p>'+(p.note?'<p class="ax-pay-note">'+ic("note")+esc(p.note)+'</p>':'')+
   (p.status==="pending"?'<div class="ax-pay-act"><button class="btn sm pri ok" data-approve="'+p.id+'">'+ic("check")+(p.kind==="donate"?"Approve donation":"Approve · Pro "+(UPLANS[p.kind]?UPLANS[p.kind].days:"")+" days")+'</button><button class="btn sm warn" data-reject="'+p.id+'">'+ic("x")+'Reject</button></div>':
     '<p class="ax-pay-rev">'+(p.status==="approved"?"Approved":"Rejected")+' by @'+esc(p.reviewed_by||"?")+' · '+esc(axDate(p.reviewed_at))+(p.admin_note?' · “'+esc(p.admin_note)+'”':'')+'</p>')+'</div></div>'}
function axPayBind(c){
  c.querySelectorAll("[data-receipt]").forEach(function(b){b.onclick=function(){axShowReceipt(b.getAttribute("data-receipt"))}});
  c.querySelectorAll("[data-approve]").forEach(function(b){b.onclick=function(){var p=axFindPay(b.getAttribute("data-approve"));if(!p)return;
    if(!confirm("Approve this payment from @"+(p.user&&p.user.username)+"?\n\nCheck that "+som(p.amount)+" really arrived on the card before approving."))return;axReview(p,"approve","",b)}});
  c.querySelectorAll("[data-reject]").forEach(function(b){b.onclick=function(){var p=axFindPay(b.getAttribute("data-reject"));if(!p)return;
    var m=modal('<h2>Reject this receipt?</h2><p class="muted">@'+esc(p.user&&p.user.username)+' · '+som(p.amount)+'. The student sees your note.</p><label class="fl">Reason<textarea id="axRj" rows="3" maxlength="300">The transfer was not found. Please send a clearer receipt.</textarea></label><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-close>Cancel</button><button class="btn warn" id="axRjGo">Reject</button></div>',"auth");
    el("axRjGo").onclick=function(){var n=el("axRj").value;m.remove();axReview(p,"reject",n,b)}}})}
function axFindPay(id){return (AX_ADMIN.pays||[]).filter(function(p){return String(p.id)===String(id)})[0]}
function axReview(p,decision,note,btn){if(btn)btn.disabled=true;
  var done=function(){toast(decision==="approve"?"Approved — perks switch on for @"+(p.user&&p.user.username)+" automatically.":"Rejected — the student will see your note.");axLoadStats();axRerender()};
  if(AXCL.on){axcApi("admin_review",{body:{id:p.id,decision:decision,note:note}}).then(done).catch(function(e){if(btn)btn.disabled=false;toast(e.error==="already_reviewed"?"Someone already reviewed this payment.":axcMsg(e));axRerender()});return}
  var r=axpLocalReview(p.id,decision,note);if(r.error){if(btn)btn.disabled=false;toast(r.error==="no_user"?"That account no longer exists in this browser.":r.error==="local_full"?"Browser storage is full.":"Already reviewed.");return}
  if(p.user_id===window.Z800_USER)axpCheckUpdates();done()}
function axShowReceipt(id){var p=axFindPay(id);if(!p)return;
  var show=function(url,type){if(type==="application/pdf"){var w=window.open(url,"_blank","noopener");if(!w)toast("Allow pop-ups to open the PDF.");return}
    modal('<div class="ax-receipt"><img src="'+axAdminAttr(url)+'" alt="Receipt"></div><div class="row" style="justify-content:space-between;margin-top:10px"><a class="btn sm" href="'+axAdminAttr(url)+'" target="_blank" rel="noopener">'+ic("eye")+'Open full size</a><button class="btn sm pri" data-close>Close</button></div>',"ax-rcm")};
  if(AXCL.on){axcApi("admin_receipt",{query:"id="+encodeURIComponent(id)}).then(function(j){show(j.url,j.type)}).catch(function(e){toast(axcMsg(e))});return}
  if(p.receipt_type==="application/pdf"){try{var b64=p.receipt.split(",")[1],bin=atob(b64),arr=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);show(URL.createObjectURL(new Blob([arr],{type:"application/pdf"})),"application/pdf")}catch(e){toast("Could not open the PDF.")}return}
  if(/^data:image\/(jpeg|png|webp);base64,/.test(p.receipt))show(p.receipt,p.receipt_type)}

/* ---------------- users (cloud) ---------------- */
function axCloudUsersTab(box){
  box.innerHTML='<div class="ax-admin-tools"><input id="axAdminSearch" class="search" value="'+esc(AX_ADMIN.query)+'" placeholder="Find username or name" aria-label="Search accounts"><button class="btn sm" id="axUR">'+ic("refresh")+'Refresh</button></div><div class="card ax-admin-table" id="axUsers"><div class="ax-admin-empty"><span class="u-spin"></span></div></div>';
  var t=0,s=el("axAdminSearch");s.oninput=function(){AX_ADMIN.query=s.value;clearTimeout(t);t=setTimeout(axCloudUsersLoad,300)};el("axUR").onclick=axCloudUsersLoad;axCloudUsersLoad()}
function axCloudUsersLoad(){axcApi("admin_users",{query:"q="+encodeURIComponent(AX_ADMIN.query||"")}).then(function(j){AX_ADMIN.users=j.users;var c=el("axUsers");if(!c)return;
  c.innerHTML='<div class="ax-admin-row ax-admin-head ax-u"><span>Account</span><span>Joined · last seen</span><span>Pro</span><span>Learning</span><span>Actions</span></div>'+(j.users.length?j.users.map(function(u){var p=u.progress||{},acc=p.answered?Math.round(100*(+p.correct||0)/p.answered):0,me=u.username===window.Z800_USER;
    return '<div class="ax-admin-row ax-u"><div class="ax-admin-account"><span class="av">'+esc((u.name||u.username).charAt(0).toUpperCase())+'</span><span><b>'+esc(u.name)+(u.role==="admin"?' <em class="ax-role">admin</em>':'')+(u.supporter?' <em class="ax-role sup">supporter</em>':'')+'</b><small>@'+esc(u.username)+'</small><button class="ax-link" data-detail="'+u.id+'">Progress details</button><div class="ax-detail" id="axD'+u.id+'"></div></span></div>'+
     '<span>'+esc(axDate(u.created))+'<small>'+esc(axAgo(u.last_seen))+'</small></span><span>'+axProTxt(u.pro_until)+'</span><span>'+(p.xp!=null?(+p.xp||0)+' XP · '+(+p.answered||0)+' answers · '+acc+'%':'No progress yet')+'</span>'+
     '<div class="ax-admin-actions"><span class="ax-status '+(u.banned?"banned":"")+'">'+(u.banned?"Suspended":"Active")+'</span><button class="btn sm" data-op="pro" data-id="'+u.id+'">+ Pro</button>'+(u.pro_until&&Date.parse(u.pro_until)>Date.now()?'<button class="btn sm ghost" data-op="unpro" data-id="'+u.id+'">End Pro</button>':'')+'<button class="btn sm ghost" data-op="password" data-id="'+u.id+'">Reset password</button>'+(me?'<small>You</small>':'<button class="btn sm ghost" data-op="role" data-id="'+u.id+'">'+(u.role==="admin"?"Remove admin":"Make admin")+'</button><button class="btn sm '+(u.banned?"":"warn")+'" data-op="'+(u.banned?"unban":"ban")+'" data-id="'+u.id+'">'+(u.banned?"Restore":"Suspend")+'</button>')+'</div></div>'}).join(""):'<div class="ax-admin-empty">No accounts match.</div>');
  c.querySelectorAll("[data-op]").forEach(function(b){b.onclick=function(){axCloudUserOp(b.getAttribute("data-id"),b.getAttribute("data-op"),b)}});
  c.querySelectorAll("[data-detail]").forEach(function(b){b.onclick=function(){axCloudDetail(b.getAttribute("data-detail"))}})}).catch(function(e){var c=el("axUsers");if(c)c.innerHTML='<div class="ax-admin-empty">'+esc(axcMsg(e))+'</div>'})}
function axCloudDetail(id){var box=el("axD"+id);if(!box)return;if(box.innerHTML){box.innerHTML="";return}box.innerHTML='<span class="u-spin"></span>';
  axcApi("admin_user_detail",{query:"id="+id}).then(function(j){var s=j.summary;box.innerHTML='<ul><li>'+s.lessons+' lessons · '+s.quizzes+' unit quizzes · '+s.mastered+' subjects mastered</li><li>'+s.xp+' XP · '+s.gany+' Ganymedes · streak '+s.streak+'</li><li>'+s.answered+' answers, '+(s.answered?Math.round(100*s.correct/s.answered):0)+'% correct</li><li>Synced '+esc(axAgo(j.updated_at))+'</li>'+(j.payments.length?'<li>Payments: '+j.payments.map(function(p){return esc(uPlanName(p.kind))+' '+som(p.amount)+' ('+p.status+')'}).join(", ")+'</li>':'')+'</ul>'}).catch(function(e){box.textContent=axcMsg(e)})}
function axCloudUserOp(id,op,btn){var u=(AX_ADMIN.users||[]).filter(function(x){return x.id===id})[0];if(!u)return;var body={id:id,op:op};
  if(op==="pro"){var d=prompt("Add how many days of Pro for @"+u.username+"? (30 = a month, 365 = a year)","30");if(d===null)return;body.days=Math.round(+d);if(!(body.days>=1)){toast("Enter a number of days.");return}}
  else if(op==="unpro"){if(!confirm("End Pro for @"+u.username+" now?"))return}
  else if(op==="ban"){if(!confirm("Suspend @"+u.username+"? They can't sign in until restored."))return}
  else if(op==="role"){body.role=u.role==="admin"?"student":"admin";if(!confirm((body.role==="admin"?"Give @"+u.username+" full admin access (payments, accounts)?":"Remove admin access from @"+u.username+"?")))return}
  else if(op==="password"){var pw=prompt("New temporary password for @"+u.username+" (8+ characters). Tell it to them privately and ask them to change it.","");if(pw===null)return;if(pw.length<8){toast("Use at least 8 characters.");return}body.password=pw}
  if(btn)btn.disabled=true;axcApi("admin_user",{body:body}).then(function(){toast("Saved.");axCloudUsersLoad();axLoadStats()}).catch(function(e){if(btn)btn.disabled=false;toast(e.error==="cannot_change_self"?"You can't change your own role or suspend yourself.":axcMsg(e))})}

/* ---------------- users (this browser) ---------------- */
function axLocalUsersTab(box){var rows=axAdminRows(),shown=rows.filter(function(r){return (AX_ADMIN.filter==="all"||(AX_ADMIN.filter==="suspended"&&r.banned)||(AX_ADMIN.filter==="active"&&!r.banned))&&(!AX_ADMIN.query||(r.id+" "+r.name).toLowerCase().indexOf(AX_ADMIN.query.toLowerCase())>=0)});
  box.innerHTML='<div class="ax-admin-tools"><input id="axAdminSearch" class="search" value="'+esc(AX_ADMIN.query)+'" placeholder="Find username or display name" aria-label="Search accounts"><div class="seg">'+[["all","All"],["active","Active"],["suspended","Suspended"]].map(function(x){return '<button data-filter="'+x[0]+'" class="'+(AX_ADMIN.filter===x[0]?"on":"")+'">'+x[1]+'</button>'}).join("")+'</div></div>'+
   '<div class="card ax-admin-table"><div class="ax-admin-row ax-admin-head"><span>Account</span><span>Created</span><span>Pro</span><span>Learning summary</span><span>Status / action</span></div>'+
   (shown.length?shown.map(function(r){var summary=r.stats.hidden?'Hidden from leaderboard':r.stats.xp+' XP · '+r.stats.lessons+' lessons · '+r.stats.accuracy+'% accuracy';var adm=r.id===axcAdminName();
     return '<div class="ax-admin-row"><div class="ax-admin-account"><span class="av">'+esc((r.name||r.id).charAt(0).toUpperCase())+'</span><span><b>'+esc(r.name)+'</b><small>@'+esc(r.id)+(r.cloud?' · cloud account':'')+'</small>'+axAdminProgressDetails(r)+'</span></div><span>'+esc(r.created)+'<small class="ax-admin-consent">'+esc(r.consent?"Consent "+r.consent.version:"No consent receipt")+'</small></span><span>'+axProTxt(r.stats.pro)+'</span><span>'+esc(summary)+'</span>'+
      '<div class="ax-admin-actions"><span class="ax-status '+(r.banned?"banned":"")+'">'+(r.banned?"Suspended":"Active")+'</span><button class="btn sm" data-lpro="'+axAdminAttr(r.id)+'">+ Pro</button>'+(r.stats.pro?'<button class="btn sm ghost" data-lunpro="'+axAdminAttr(r.id)+'">End Pro</button>':'')+(adm?'<small>Administrator</small>':'<button class="btn sm '+(r.banned?"":"warn")+'" data-action="ban" data-user="'+axAdminAttr(r.id)+'">'+(r.banned?"Restore":"Suspend")+'</button><button class="btn sm ghost" data-action="delete" data-user="'+axAdminAttr(r.id)+'">Delete</button>')+'</div></div>'}).join(""):'<div class="ax-admin-empty">No accounts match this filter.</div>')+'</div>';
  var search=el("axAdminSearch");search.oninput=function(){AX_ADMIN.query=this.value;var pos=this.selectionStart;axLocalUsersTab(box);var n=el("axAdminSearch");if(n){n.focus();n.setSelectionRange(pos,pos)}};
  box.querySelectorAll("[data-filter]").forEach(function(b){b.onclick=function(){AX_ADMIN.filter=b.getAttribute("data-filter");axLocalUsersTab(box)}});
  box.querySelectorAll("[data-lpro]").forEach(function(b){b.onclick=function(){var id=b.getAttribute("data-lpro"),d=prompt("Add how many days of Pro for @"+id+"?","30");if(d===null)return;d=Math.round(+d);if(!(d>=1)){toast("Enter a number of days.");return}
    var r=axpLocalPatchUser(id,function(x){var now=Date.now(),base=Math.max(now,(x.pro&&x.pro.until)||0);x.pro={plan:(x.pro&&x.pro.plan)||"gift",since:(x.pro&&x.pro.until>now&&x.pro.since)||now,until:base+d*864e5,pack:x.pro&&x.pro.pack}});toast(r.error?"Could not save.":"Pro added for @"+id);axRerender()}});
  box.querySelectorAll("[data-lunpro]").forEach(function(b){b.onclick=function(){var id=b.getAttribute("data-lunpro");if(!confirm("End Pro for @"+id+" now?"))return;axpLocalPatchUser(id,function(x){if(x.pro)x.pro.until=Date.now()-1});axRerender()}});
  box.querySelectorAll("[data-action]").forEach(function(b){b.onclick=function(){var id=b.getAttribute("data-user"),action=b.getAttribute("data-action"),users=accUsers(),r=users[id];if(!r||id===axcAdminName())return;
    if(action==="ban"){var was=!!r.banned;r.banned=!was;if(!accSaveUsers(users)){r.banned=was;toast("Could not save this change. Check browser storage and try again.");return}toast(r.banned?"Account suspended in this browser":"Account restored in this browser");axRerender();return}
    if(action==="delete"&&confirm("Delete @"+id+" and its progress from this browser? This cannot be undone.")){delete users[id];if(!accSaveUsers(users)){toast("Could not save the deletion. Check browser storage and try again.");return}try{localStorage.removeItem("z800_u_"+id)}catch(e){}toast("Local account deleted");axRerender()}}})}

/* ---------------- leaderboard (this browser) ---------------- */
function axLeaderboardTab(box){var rows=typeof leagueRows==="function"?leagueRows():[],key=AX_ADMIN.board==="all"?"xp":AX_ADMIN.board==="streak"?"streak":"week";
  rows.sort(function(x,y){return (y[key]||0)-(x[key]||0)||x.u.localeCompare(y.u)});
  box.innerHTML='<div class="ax-board-intro card pad"><div><h2 class="ax-h">Device League</h2><p class="muted">The same opt-out leaderboard students see, for the accounts in this browser.</p></div><div class="seg">'+[["week","This week"],["all","All time"],["streak","Streaks"]].map(function(x){return '<button data-board="'+x[0]+'" class="'+(AX_ADMIN.board===x[0]?"on":"")+'">'+x[1]+'</button>'}).join("")+'</div></div>'+
   (rows.length?'<div class="card ax-board-list">'+rows.map(function(r,i){return '<div class="ax-board-row"><b class="ax-rank">'+(i+1)+'</b><div class="ax-admin-account"><span class="av">'+esc((r.name||r.u).charAt(0).toUpperCase())+'</span><span><b>'+esc(r.name)+'</b><small>@'+esc(r.u)+' · '+r.lessons+' lessons · '+r.acc+'% accuracy</small></span></div><b class="ax-board-score">'+(key==="streak"?(r.streak||0)+" days":(r[key]||0)+" XP")+'</b></div>'}).join("")+'</div>':'<div class="card pad">No accounts have opted into the local leaderboard yet.</div>');
  box.querySelectorAll("[data-board]").forEach(function(b){b.onclick=function(){AX_ADMIN.board=b.getAttribute("data-board");axLeaderboardTab(box)}})}

/* ---------------- setup checklist ---------------- */
function axSetupTab(box){var pay=AXCFG.payment||{},card=!!String(pay.cardNumber||"").trim(),miss=AXCL.missing||[];
  var item=function(ok,title,txt){return '<li class="'+(ok?"ok":"no")+'">'+ic(ok?"checkCircle":"alert")+'<div><b>'+title+'</b><small>'+txt+'</small></div></li>'};
  box.innerHTML='<div class="grid g2"><div class="card pad"><h2 class="ax-h">Checklist</h2><ul class="ax-check">'+
    item(AXCL.on,"Database",AXCL.on?"Connected — accounts, progress and receipts are stored in Supabase.":miss.length?"The server is running but these Vercel environment variables are missing: <code>"+miss.join("</code>, <code>")+"</code>. Add them and redeploy.":AXCL.err==="http_404"?"No server function found. Locally this is expected; on Vercel make sure the <code>api</code> folder was deployed.":"Not connected ("+esc(AXCL.err||"no answer")+"). See SETUP-DATABASE.md.")+
    item(card,"Payment card",card?"Students transfer to "+esc(pay.cardNumber)+(pay.cardHolder?" ("+esc(pay.cardHolder)+")":"")+".":"Add <code>cardNumber</code> and <code>cardHolder</code> in <code>js/axiom-config.js</code> and redeploy. Until then checkout says payments are not open.")+
    item(!!pay.contact,"Support contact",pay.contact?esc(pay.contact):"Optional: add <code>contact</code> in <code>js/axiom-config.js</code> so students know where to ask about a payment.")+
    item(AXCL.on?true:false,"Admin role",AXCL.on?"You are an admin on the server.":"Browser-only admin — anyone using this browser could create this name.")+
   '</ul><button class="btn sm" id="axRecheck">'+ic("refresh")+'Check again</button></div>'+
   '<div class="card pad"><h2 class="ax-h">Prices</h2><p class="muted">Set in <code>js/u-pay.js</code> (UPLANS, UPROMO) and, with the database, in <code>api/cloud.js</code> (PLANS, PROMO) — keep them equal. The server always recalculates the amount.</p><ul class="ax-admin-list">'+Object.keys(UPLANS).map(function(k){return '<li>'+esc(T(UPLANS[k].name))+': <b>'+som(UPLANS[k].price)+'</b> · '+UPLANS[k].days+' days</li>'}).join("")+Object.keys(UPROMO).map(function(k){return '<li>Promo <code>'+k+'</code>: −'+UPROMO[k]+'%</li>'}).join("")+'</ul></div></div>';
  el("axRecheck").onclick=function(){location.reload()}}

/* ---------------- data & privacy ---------------- */
function axDataTab(box){var cloud=AXCL.on;
  box.innerHTML='<div class="grid g2"><div class="card pad"><h2 class="ax-h">'+(cloud?"Stored in the database":"Stored in this browser")+'</h2><ul class="ax-admin-list"><li>Username and display name</li><li>Account creation date and policy-acceptance time</li><li>Learning progress (lessons, scores, Ganymedes, streaks)</li><li>Pro and supporter status, suspension status</li><li>Payment receipts that students upload, with the amount and their optional note — visible only to admins</li></ul></div>'+
   '<div class="card pad"><h2 class="ax-h">Never collected</h2><ul class="ax-admin-list"><li>Readable passwords — only salted hashes'+(cloud?" (scrypt, on the server)":" (PBKDF2, in the browser)")+'</li><li>Card numbers, PINs or SMS codes — never ask a student for them</li><li>Government ID, address or date of birth</li><li>GPS location or device fingerprints</li></ul><p class="muted">Receipts can show a payer’s name and part of a card number. Open them only to confirm payments, and delete rejected ones you no longer need. Deleting an account also deletes its receipts.</p></div></div>'}

/* ---------------- routing ---------------- */
var axRouterBase=router;
TITLES.admin="Admin workspace";
router=function(){var h=location.hash.replace(/^#/,"")||"/",p=h.split("?")[0].split("/").filter(Boolean),a=el("app");if(p[0]==="admin"){try{if(typeof qHubHide==="function")qHubHide()}catch(e){}a.classList.remove("fadein");void a.offsetWidth;a.classList.add("fadein");window.scrollTo(0,0);return axAdminRender(a)}return axRouterBase.apply(this,arguments)};
(function(){var s=document.createElement("style");s.textContent=`
.ax-admin{max-width:1180px;margin:0 auto}.ax-h{font:800 17px var(--disp);margin:0 0 10px}.ax-local-badge{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--line);border-radius:999px;padding:8px 12px;background:var(--paper);font-size:12px;font-weight:800;color:var(--ink2)}.ax-local-badge .ic{width:14px;height:14px}.ax-local-badge.ok{color:var(--grn,#29885b);border-color:color-mix(in srgb,var(--grn,#45c486) 45%,var(--line))}
.ax-admin-detail summary{cursor:pointer;font-weight:800}.ax-admin-notice code,.ax-admin code{padding:1px 5px;border-radius:5px;background:var(--soft)}.ax-admin-steps{padding-left:22px;color:var(--ink2);line-height:1.7}.ax-admin-detail{margin-top:5px;font-size:11px;color:var(--ink2)}.ax-admin-detail ul{max-height:190px;overflow:auto;margin:5px 0 0;padding-left:16px;line-height:1.55}.ax-admin-detail p{margin:5px 0;font-weight:500}
.ax-code{margin:6px 0;padding:10px 12px;border-radius:10px;background:#0d1022;color:#e6e9ff;font:12.5px/1.5 var(--mono,monospace);white-space:pre-wrap;user-select:all}
.ax-admin-notice{margin-bottom:14px;padding:14px 16px;border:1px solid color-mix(in srgb,var(--amber,#efad4e) 38%,var(--line));background:color-mix(in srgb,var(--amber,#efad4e) 8%,var(--paper));border-radius:16px}.ax-admin-notice p{margin:8px 0;color:var(--ink2);font-size:13px;line-height:1.55}
.ax-admin-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}.ax-admin-stats .card{padding:14px 16px;border:1px solid var(--line);border-radius:16px;background:var(--paper)}.ax-admin-stats small{display:block;color:var(--ink2);font-size:12px}.ax-admin-stats b{display:block;font:800 25px var(--disp);margin-top:4px}
.ax-admin-tabs{display:flex;flex-wrap:wrap;width:max-content;max-width:100%;margin:16px 0}.ax-admin-tabs button{padding-inline:14px;display:inline-flex;align-items:center;gap:6px}.ax-admin-tabs .ic{width:15px;height:15px}.ax-cnt{font-style:normal;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--red,#ef6378);color:#fff;font-size:11px;font-weight:800;display:inline-grid;place-items:center}
.ax-admin-tools{display:flex;justify-content:space-between;gap:12px;align-items:center;margin:12px 0;flex-wrap:wrap}.ax-admin-tools .search{max-width:360px;min-height:40px}.ax-admin-table,.ax-board-list{overflow:hidden;border:1px solid var(--line);border-radius:18px;background:var(--paper)}
.ax-admin-row{display:grid;grid-template-columns:1.25fr .7fr .9fr 1.1fr 1.3fr;gap:12px;align-items:center;padding:12px 14px;border-bottom:1px solid var(--line);font-size:12px}.ax-admin-row>span small{display:block;color:var(--ink2);font-size:11px;margin-top:2px}.ax-admin-row:last-child{border-bottom:0}.ax-admin-head{background:var(--soft);font-size:10px;font-weight:800;color:var(--ink2);text-transform:uppercase;letter-spacing:.06em}
.ax-admin-account{display:flex;align-items:flex-start;gap:9px;min-width:0}.ax-admin-account>span:last-child{min-width:0}.ax-admin-account b,.ax-admin-account small{display:block;overflow-wrap:anywhere}.ax-admin-account small{color:var(--ink2);font-size:11px;margin-top:2px}.ax-admin-consent{overflow-wrap:anywhere;color:var(--ink2);font-size:11px}
.ax-admin-actions{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.ax-status{display:inline-flex;border-radius:999px;background:color-mix(in srgb,var(--grn,#45c486) 12%,var(--paper));color:var(--grn,#29885b);padding:4px 8px;font-size:10px;font-weight:800}.ax-status.banned{background:color-mix(in srgb,var(--red,#ef6378) 12%,var(--paper));color:var(--red,#d64c61)}
.ax-role{font-style:normal;font-size:10px;font-weight:800;padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--violet) 16%,transparent);color:var(--violet);vertical-align:middle}.ax-role.sup{background:color-mix(in srgb,#ff7ab6 18%,transparent);color:#d94c8a}
.ax-pro{color:var(--ink2)}.ax-pro.on{display:inline-flex;align-items:center;gap:4px;font-weight:800;color:#7f5cff}.ax-pro .ic{width:13px;height:13px}
.ax-link{border:0;background:none;padding:0;margin-top:4px;color:var(--violet);font:inherit;font-size:11px;font-weight:700;cursor:pointer}.ax-detail ul{margin:6px 0 0;padding-left:16px;color:var(--ink2);font-size:11.5px;line-height:1.6}
.ax-admin-empty{padding:22px;text-align:center;color:var(--ink2)}.ax-board-intro{display:flex;justify-content:space-between;gap:12px;align-items:center;margin:12px 0}.ax-board-intro p{margin:4px 0 0}.ax-board-row{display:flex;align-items:center;gap:13px;padding:12px 16px;border-bottom:1px solid var(--line)}.ax-board-row:last-child{border-bottom:0}.ax-rank{width:24px;text-align:center;color:var(--ink2)}.ax-board-score{margin-left:auto;white-space:nowrap}.ax-admin-list{padding-left:20px;color:var(--ink2);line-height:1.8}
.ax-pays{display:grid;gap:10px}.ax-pay{display:grid;grid-template-columns:120px 1fr;gap:14px;padding:14px;border-radius:18px;border:1px solid var(--line);background:var(--paper)}.ax-pay.pending{border-color:color-mix(in srgb,#ffb020 45%,var(--line))}
.ax-rc{width:120px;height:120px;border-radius:12px;border:1px dashed var(--line);background:var(--soft);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--ink2);font:inherit;font-size:12px;font-weight:700;cursor:pointer;overflow:hidden;padding:0}.ax-rc .ic{width:26px;height:26px}.ax-rc.img img{width:100%;height:100%;object-fit:cover}
.ax-pay-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.ax-pay-top>span{color:var(--ink2);font-size:13px}.ax-pay-top .axp-st{margin-left:auto}
.ax-pay-kv{display:flex;flex-wrap:wrap;gap:8px 18px;margin:8px 0}.ax-pay-kv small{display:block;font-size:10.5px;color:var(--ink2);text-transform:uppercase;letter-spacing:.05em;font-weight:800}.ax-pay-kv b{font-size:14px}
.ax-pay-ref,.ax-pay-note,.ax-pay-rev,.ax-warn{margin:4px 0;font-size:12.5px;color:var(--ink2);display:flex;gap:6px;align-items:center}.ax-pay-note .ic,.ax-warn .ic{width:14px;height:14px;flex:none}.ax-warn{color:#c2410c;font-weight:700}
.ax-pay-act{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.ax-pay-act .ok{background:linear-gradient(135deg,#22c55e,#16a34a);border-color:transparent;color:#fff}
.ax-receipt{max-height:72vh;overflow:auto;border-radius:12px;background:#111}.ax-receipt img{display:block;width:100%;height:auto}
.ax-check{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:10px}.ax-check li{display:flex;gap:10px;align-items:flex-start}.ax-check li .ic{width:20px;height:20px;flex:none;margin-top:1px}.ax-check li.ok .ic{color:var(--grn,#22a06b)}.ax-check li.no .ic{color:#e8a21c}.ax-check small{display:block;color:var(--ink2);line-height:1.5;margin-top:2px}
@media(max-width:900px){.ax-admin-row{grid-template-columns:1fr 1fr;gap:8px}.ax-admin-head{display:none}.ax-admin-actions{grid-column:1/-1}.ax-admin-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.ax-admin-tools,.ax-board-intro{align-items:stretch;flex-direction:column}.ax-admin-tools .search{max-width:none;width:100%}.ax-admin-tabs{width:100%}.ax-admin-tabs button{flex:1;padding-inline:8px;font-size:12px}.ax-admin-row{grid-template-columns:1fr}.ax-admin-actions{grid-column:auto}.ax-admin-stats b{font-size:20px}.ax-pay{grid-template-columns:1fr}.ax-rc{width:100%;height:160px}}
`;document.head.appendChild(s)})();
