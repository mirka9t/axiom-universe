/* =====================================================================
   AXIOM cloud — connects the app to the database when the site runs on
   Vercel with api/cloud.js configured (see SETUP-DATABASE.md).

   · Mode: on load it asks api/cloud for its status. If the database is
     connected, accounts live on the server (sign in on any device) and
     progress syncs automatically. Otherwise everything keeps working in
     the browser exactly as before ("browser-only mode").
   · Payments: card transfer + receipt upload, reviewed by an admin
     (server in cloud mode; this browser's admin in browser-only mode).
   · Admins: the admin workspace opens by itself after signing in.
   ===================================================================== */
(function(){if(typeof ICONS==="undefined")return;Object.assign(ICONS,{
  copy:"M9 9h11v11H9z M5 15H4V4h11v1",upload:"M12 16V4 M7 9l5-5 5 5 M4 16v4h16v-4",
  receipt:"M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6",snowflake:"M12 2v20 M4 7l16 10 M20 7L4 17"})})();
var AXCFG=window.AXIOM_CONFIG||{};AXCFG.payment=AXCFG.payment||{};
var AXCL={on:false,done:false,user:null,missing:null,plans:null,err:null};

/* ---------------- talking to api/cloud ---------------- */
function axcApi(action,o){o=o||{};var url="api/cloud?action="+encodeURIComponent(action)+(o.query?"&"+o.query:"");
  var init={method:o.body?"POST":"GET",credentials:"same-origin",cache:"no-store",headers:{}};
  if(o.body){init.headers["Content-Type"]="application/json";init.body=JSON.stringify(o.body);if(o.keepalive&&init.body.length<60000)init.keepalive=true}
  return fetch(url,init).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok){var e=new Error(j.error||("http_"+r.status));e.status=r.status;e.error=j.error||"http_"+r.status;e.data=j;throw e}return j})})}
function axcMsg(e){var c=e&&(e.error||e.message)||"";return ({
  invalid_credentials:T3("Wrong username or password.","Неверное имя пользователя или пароль.","Foydalanuvchi nomi yoki parol notoʻgʻri."),
  username_taken:T3("That username is already taken. Choose another one.","Это имя уже занято. Выбери другое.","Bu nom band. Boshqasini tanla."),
  suspended:T3("This account is suspended. Contact the site owner if you think this is a mistake.","Аккаунт заблокирован. Напиши владельцу сайта, если это ошибка.","Hisob toʻxtatilgan. Xato deb hisoblasang, sayt egasiga yoz."),
  try_later:T3("Too many attempts. Wait 15 minutes and try again.","Слишком много попыток. Подожди 15 минут.","Urinishlar juda koʻp. 15 daqiqa kutib, qayta urinib koʻr."),
  weak_password:T3("Use a password with at least 8 characters.","Пароль — минимум 8 символов.","Parol kamida 8 belgidan iborat boʻlsin."),
  bad_username:T3("Username: 3–20 letters, numbers, dots or underscores.","Имя: 3–20 латинских букв, цифр, точек или подчёркиваний.","Nom: 3–20 ta lotin harfi, raqam, nuqta yoki pastki chiziq."),
  too_many_pending:T3("You already have 3 receipts waiting for review. Please wait for the admin.","У тебя уже 3 чека на проверке. Подожди ответа администратора.","Tekshiruvda allaqachon 3 ta chek bor. Admin javobini kut."),
  receipt_too_large:T3("The file is too large (max 3 MB).","Файл слишком большой (до 3 МБ).","Fayl juda katta (3 MB gacha)."),
  bad_receipt:T3("Upload a photo (JPG, PNG, WebP) or a PDF of the receipt.","Загрузи фото (JPG, PNG, WebP) или PDF чека.","Chekning rasmi (JPG, PNG, WebP) yoki PDF faylini yukla."),
  bad_promo:T3("That promo code doesn't exist.","Такого промокода нет.","Bunday promokod yoʻq."),
  signed_out:T3("Your session has ended. Please sign in again.","Сессия закончилась. Войди снова.","Seans tugadi. Qayta kir."),
  schema_missing:T3("The database tables are missing. The owner needs to run supabase/schema.sql.","В базе нет таблиц. Владельцу нужно запустить supabase/schema.sql.","Bazada jadvallar yoʻq. Egasi supabase/schema.sql ni ishga tushirishi kerak."),
  storage_error:T3("The receipt could not be stored. Try again in a minute.","Не удалось сохранить чек. Попробуй через минуту.","Chekni saqlab boʻlmadi. Bir daqiqadan soʻng urinib koʻr."),
  not_configured:T3("The database is not connected.","База данных не подключена.","Maʼlumotlar bazasi ulanmagan.")
}[c])||T3("Something went wrong. Check your connection and try again.","Что-то пошло не так. Проверь интернет и попробуй снова.","Nimadir xato ketdi. Internetni tekshirib, qayta urinib koʻr.")}

/* ---------------- mode detection ---------------- */
var AXC_READY=new Promise(function(done){
  if(!/^https?:$/.test(location.protocol)||/claudeusercontent|claude\.ai/.test(location.host)){AXCL.done=true;done(AXCL);return}
  var t=setTimeout(function(){AXCL.done=true;AXCL.err="timeout";done(AXCL)},7000);
  axcApi("status").then(function(j){clearTimeout(t);AXCL.on=!!j.configured;AXCL.user=j.user||null;AXCL.missing=j.missing||null;AXCL.plans=j.plans||null;AXCL.progressAt=j.progress_at||null;AXCL.done=true;done(AXCL)})
    .catch(function(e){clearTimeout(t);AXCL.err=e&&e.error||"offline";AXCL.done=true;done(AXCL)})});
function axcLocalUsers(){return typeof accUsers==="function"?accUsers():{}}
function axcIsCloudUser(){var u=window.Z800_USER;if(!u||u==="__guest")return false;var r=axcLocalUsers()[u];return !!(r&&r.cloud)}
function axcAdminName(){return String(AXCFG.adminUsername||"admin_axiom").toLowerCase()}
/* Is the person using this page an administrator? (server role in cloud mode) */
function axcIsAdmin(){var u=window.Z800_USER;if(!u||u==="__guest")return false;
  if(axcIsCloudUser())return !!(AXCL.user&&AXCL.user.username===u&&AXCL.user.role==="admin");
  return !AXCL.on&&u===axcAdminName()}

/* ---------------- accounts in cloud mode ---------------- */
function axcAdopt(j,rem,opts){opts=opts||{};var u=j.user,un=u.username,users=axcLocalUsers(),rec=users[un]||{};
  users[un]={name:u.name,created:u.created||rec.created||new Date().toISOString().slice(0,10),cloud:true,consent:rec.consent||{version:typeof AXIOM_POLICY_VERSION!=="undefined"?AXIOM_POLICY_VERSION:"",acceptedAt:new Date().toISOString()}};
  var key="z800_u_"+un,local=null;try{local=JSON.parse(localStorage.getItem(key)||"null")}catch(e){}
  var srv=j.progress&&j.progress.data,keep=local;
  if(srv&&(!local||(+srv.xp||0)>=(+local.xp||0)))keep=srv;
  if(!keep)keep={profile:{name:u.name,date:"",target:800,fresh:true}};
  keep._cloudAt=(j.progress&&j.progress.updated_at)||null;if(keep!==srv)keep._cloudAt=null;
  try{localStorage.setItem(key,JSON.stringify(keep))}catch(e){}
  if(!accSaveUsers(users))return false;
  accSession(un,rem);try{sessionStorage.removeItem("axc_admin_opened")}catch(e){}
  return true}
function axcGateMsg(t,ok){var m=el("gMsg");if(m){m.textContent=t;m.className="auth-msg "+(ok?"ok":"no")}}
var AXC_BUSY=false;
async function axcGateGo(){if(AXC_BUSY)return;var up=!!el("gPass2"),un=(el("gUser").value||"").trim().toLowerCase(),pw=el("gPass").value||"",rem=!el("gRem")||el("gRem").checked,btn=el("gGo");
  if(!/^[a-z0-9_.-]{3,20}$/.test(un)){axcGateMsg(axcMsg({error:"bad_username"}));return}
  if(pw.length<(up?8:4)){axcGateMsg(axcMsg({error:"weak_password"}));return}
  var body;
  if(up){if(!el("gPolicy")||!el("gPolicy").checked){axcGateMsg(T3("Please agree to the Terms of Use and acknowledge the Privacy Notice to create an account.","Чтобы создать аккаунт, прими Условия и ознакомься с Политикой конфиденциальности.","Hisob yaratish uchun Foydalanish shartlariga rozilik bildir va Maxfiylik siyosati bilan tanish."));return}
    if(pw!==el("gPass2").value){axcGateMsg(T3("The two passwords don't match.","Пароли не совпадают.","Parollar mos emas."));return}
    var nm=((el("gName")||{}).value||"").trim()||un,imp=el("gImport")&&el("gImport").checked&&typeof legacyInfo==="function"&&legacyInfo(),data=null;
    try{data=imp?JSON.parse(imp.raw):null}catch(e){}
    body={username:un,name:nm,password:pw,consent:true,consent_version:typeof AXIOM_POLICY_VERSION!=="undefined"?AXIOM_POLICY_VERSION:"",remember:rem,data:data}}
  AXC_BUSY=true;if(btn){btn.disabled=true;btn.dataset.t=btn.innerHTML;btn.innerHTML='<span class="u-spin"></span>'+T3("Connecting…","Подключаемся…","Ulanmoqda…")}
  function end(){AXC_BUSY=false;if(btn){btn.disabled=false;if(btn.dataset.t)btn.innerHTML=btn.dataset.t}}
  try{var j;
    if(up)j=await axcApi("signup",{body:body});
    else{try{j=await axcApi("login",{body:{username:un,password:pw,remember:rem}})}
      catch(e){var rec=axcLocalUsers()[un];
        /* an account made before the database was connected: move it to the server */
        if(e.error==="invalid_credentials"&&rec&&!rec.cloud&&rec.hash&&await accPasswordValid(rec,pw)){var d=null;try{d=JSON.parse(localStorage.getItem("z800_u_"+un)||"null")}catch(x){}
          axcGateMsg(T3("Moving your account to the cloud…","Переносим аккаунт в облако…","Hisob bulutga koʻchirilmoqda…"),true);
          j=await axcApi("signup",{body:{username:un,name:rec.name||un,password:pw,consent:true,consent_version:(rec.consent&&rec.consent.version)||"",remember:rem,data:d}})}
        else throw e}}
    if(!axcAdopt(j,rem)){end();axcGateMsg(T3("This browser could not save the account. Free up browser storage and try again.","Браузер не смог сохранить аккаунт. Освободи место и попробуй снова.","Brauzer hisobni saqlay olmadi. Joy boʻshatib, qayta urin."));return}
    location.reload()}
  catch(e){end();axcGateMsg(axcMsg(e))}}
/* the sign-in form: in cloud mode its button and Enter key go to the server */
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("#gGo");if(!b||b.dataset.axcPass)return;
  if(AXCL.done&&!AXCL.on)return;e.preventDefault();e.stopImmediatePropagation();
  AXC_READY.then(function(){if(AXCL.on)axcGateGo();else{b.dataset.axcPass=1;b.click();delete b.dataset.axcPass}})},true);
document.addEventListener("keydown",function(e){if(e.key!=="Enter"||!e.target||!e.target.closest||!e.target.closest("#gate")||e.target.tagName!=="INPUT")return;
  if(AXCL.done&&!AXCL.on)return;e.preventDefault();e.stopImmediatePropagation();var b=el("gGo");if(b)b.click()},true);
function axcGateNote(){var g=el("gate");if(!g||!AXCL.on)return;var n=g.querySelector(".gate-note");if(n&&!n.dataset.axc){n.dataset.axc=1;n.innerHTML=ic("lock")+" "+T3("Your account is saved on the AXIOM server, so you can sign in on any device. Passwords are stored only as secure hashes.","Аккаунт хранится на сервере AXIOM — входи с любого устройства. Пароли хранятся только в виде защищённых хешей.","Hisobing AXIOM serverida saqlanadi — istalgan qurilmadan kir. Parollar faqat xavfsiz xesh koʻrinishida saqlanadi.")}}
if(typeof fastObserve==="function")fastObserve(function(n){if(n.id==="gate"||(n.querySelector&&n.querySelector(".gate-note")))AXC_READY.then(axcGateNote)});

/* ---------------- progress sync ---------------- */
var AXS={t:0,busy:false,again:false,warned:false};
(function(){var _s=saveS;window.axcSaveLocal=_s;saveS=function(){var r=_s.apply(this,arguments);if(AXCL.on&&axcIsCloudUser()&&AXCL.user){clearTimeout(AXS.t);AXS.t=setTimeout(axcPush,6000)}return r}})();
function axcPush(force,keepalive){if(!AXCL.on||!AXCL.user||!axcIsCloudUser())return Promise.resolve();if(AXS.busy){AXS.again=true;return Promise.resolve()}
  AXS.busy=true;clearTimeout(AXS.t);
  return axcApi("save",{body:{data:S,base:S._cloudAt||null,force:!!force},keepalive:keepalive}).then(function(j){S._cloudAt=j.updated_at;axcSaveLocal()})
    .catch(function(e){if(e.error==="conflict"){var sx=(e.data&&e.data.server_xp)||0;if(sx>(+S.xp||0))return axcPull(T3("Newer progress from another device was loaded.","Загружен более новый прогресс с другого устройства.","Boshqa qurilmadagi yangiroq natija yuklandi."));AXS.busy=false;return axcPush(true)}
      if(e.error==="signed_out"){AXCL.user=null;if(!AXS.warned){AXS.warned=true;toast(axcMsg(e))}}})
    .then(function(){AXS.busy=false;if(AXS.again){AXS.again=false;AXS.t=setTimeout(axcPush,3000)}},function(){AXS.busy=false})}
function axcPull(note){return axcApi("progress").then(function(p){if(!p||!p.data)return;var d=p.data;d._cloudAt=p.updated_at;
  try{sessionStorage.setItem("axc_pulled",p.updated_at);localStorage.setItem("z800",JSON.stringify(d))}catch(e){return}
  if(note)try{sessionStorage.setItem("axc_note",note)}catch(e){}location.reload()})}
function axcFlush(){if(AXCL.on&&AXCL.user&&axcIsCloudUser())axcPush(false,true)}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")axcFlush()});
window.addEventListener("pagehide",axcFlush);

/* server-side Pro / supporter status is the source of truth in cloud mode */
function axcApplyServerStatus(u){if(!u)return;var now=Date.now(),until=u.pro_until?Date.parse(u.pro_until):0,ch=false;
  if(until>now){if(!S.pro||S.pro.until!==until||!S.pro.cloud){S.pro={plan:u.pro_plan||"m",since:(S.pro&&S.pro.since)||now,until:until,cloud:1,pack:S.pro&&S.pro.pack};ch=true}}
  else if(S.pro&&S.pro.until>now){S.pro.until=now-1;ch=true}
  if(u.supporter&&!S.supporter){S.supporter=1;S.own=S.own||{};S.own.scarf=1;ch=true}
  if(ch){axcSaveLocal();try{uSkinApply()}catch(e){}try{renderAcct()}catch(e){}}}

/* ---------------- start-up ---------------- */
AXC_READY.then(function(){
  try{var n=sessionStorage.getItem("axc_note");if(n){sessionStorage.removeItem("axc_note");setTimeout(function(){toast(n)},900)}}catch(e){}
  if(AXCL.on&&axcIsCloudUser()){var me=window.Z800_USER;
    if(!AXCL.user||AXCL.user.username!==me){
      /* signed in here but the server session ended: progress stays, sign in again */
      setTimeout(function(){if(el("gate"))return;accGate("in");var u=el("gUser");if(u)u.value=me;axcGateMsg(axcMsg({error:"signed_out"}))},400);return}
    axcApplyServerStatus(AXCL.user);
    var at=AXCL.progressAt,mine=S._cloudAt,pulled=null;try{pulled=sessionStorage.getItem("axc_pulled")}catch(e){}
    if(at&&(!mine||Date.parse(at)>Date.parse(mine))&&pulled!==at){
      axcApi("progress").then(function(p){if(p&&p.data&&(+p.data.xp||0)>=(+S.xp||0))return axcPull(T3("Your progress from another device was loaded.","Загружен прогресс с другого устройства.","Boshqa qurilmadagi natijang yuklandi."));return axcPush(true)}).catch(function(){})}
    else if(!at)axcPush(true)}
  axpCheckUpdates();
  if(axcIsAdmin()){axcAdminNav();var opened=null;try{opened=sessionStorage.getItem("axc_admin_opened")}catch(e){}
    if(!opened){try{sessionStorage.setItem("axc_admin_opened","1")}catch(e){}if(!/^#\/admin/.test(location.hash))go("/admin")}}
});

/* ---------------- account window additions ---------------- */
(function(){if(typeof authOpen!=="function")return;var _ao=authOpen;authOpen=function(){var r=_ao.apply(this,arguments);try{axcAuthExtras()}catch(e){console.error(e)}return r}})();
function axcAuthExtras(){var m=document.querySelector(".modal.auth");if(!m||!AUTH.user)return;var acts=m.querySelector(".acct-acts");if(!acts)return;
  var info=m.querySelector(".acct-info span");
  if(AXCL.on&&axcIsCloudUser()&&info)info.textContent=T3("Your account and progress are saved on the AXIOM server and sync between your devices.","Аккаунт и прогресс хранятся на сервере AXIOM и синхронизируются между устройствами.","Hisob va natijalar AXIOM serverida saqlanadi va qurilmalar orasida sinxronlanadi.");
  if(!m.querySelector("#axcPays"))acts.insertAdjacentHTML("afterbegin",'<button class="btn" id="axcPays">'+ic("receipt")+T3("My payments","Мои платежи","Toʻlovlarim")+'</button>');
  el("axcPays").onclick=function(){m.remove();go("/payments")};
  if(axcIsAdmin()&&!m.querySelector("#axAdminOpen")){acts.insertAdjacentHTML("afterbegin",'<button class="btn pri" id="axAdminOpen">'+ic("shieldOk")+T3("Admin workspace","Панель администратора","Admin paneli")+'</button>')}
  var ad=el("axAdminOpen");if(ad)ad.onclick=function(){m.remove();go("/admin")};
  if(AXCL.on&&!axcIsCloudUser()){acts.insertAdjacentHTML("beforeend",'<button class="btn" id="axcMove">'+ic("upload")+T3("Save this account online","Сохранить аккаунт в облаке","Hisobni bulutga saqlash")+'</button>');
    el("axcMove").onclick=function(){m.remove();try{localStorage.removeItem("z800_session");sessionStorage.removeItem("z800_session")}catch(e){}window.Z800_USER=null;accGate("in");var u=el("gUser");if(u)u.value=AUTH.user.id;axcGateMsg(T3("Sign in with your password once — your account and progress will move to the server.","Войди один раз с паролем — аккаунт и прогресс перейдут на сервер.","Bir marta parol bilan kir — hisob va natijalar serverga koʻchadi."),true)}}
  if(!(AXCL.on&&axcIsCloudUser()))return;
  el("aPw").onclick=function(){m.remove();var m2=modal('<h2>'+T3("Change password","Сменить пароль","Parolni oʻzgartirish")+'</h2><label class="fl">'+T3("Current password","Текущий пароль","Joriy parol")+'<input id="pOld" type="password" autocomplete="current-password"></label><label class="fl">'+T3("New password (8+ characters)","Новый пароль (от 8 символов)","Yangi parol (8+ belgi)")+'<input id="pNew" type="password" autocomplete="new-password"></label><div id="pMsg" class="auth-msg"></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-close>'+T3("Cancel","Отмена","Bekor")+'</button><button class="btn pri" id="pGo">'+T3("Save","Сохранить","Saqlash")+'</button></div>',"auth");
    el("pGo").onclick=function(){var b=this;b.disabled=true;axcApi("password",{body:{old:el("pOld").value,new:el("pNew").value}}).then(function(){m2.remove();toast(T3("Password changed","Пароль изменён","Parol oʻzgartirildi"))}).catch(function(e){b.disabled=false;el("pMsg").textContent=axcMsg(e);el("pMsg").className="auth-msg no"})}};
  el("aDel").onclick=function(){m.remove();var m3=modal('<h2>'+T3("Delete account","Удалить аккаунт","Hisobni oʻchirish")+'</h2><p class="muted">'+T3("This permanently deletes your account, progress and payment receipts from the server. It cannot be undone.","Аккаунт, прогресс и чеки будут удалены с сервера навсегда. Это нельзя отменить.","Hisob, natijalar va cheklar serverdan butunlay oʻchiriladi. Buni qaytarib boʻlmaydi.")+'</p><label class="fl">'+T3("Password","Пароль","Parol")+'<input id="dPw" type="password" autocomplete="current-password"></label><div id="dMsg" class="auth-msg"></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-close>'+T3("Cancel","Отмена","Bekor")+'</button><button class="btn warn" id="dGo">'+T3("Delete forever","Удалить навсегда","Butunlay oʻchirish")+'</button></div>',"auth");
    el("dGo").onclick=function(){var b=this;b.disabled=true;var id=AUTH.user.id;axcApi("delete_account",{body:{password:el("dPw").value}}).then(function(){var us=accUsers();delete us[id];accSaveUsers(us);try{localStorage.removeItem("z800_u_"+id)}catch(e){}AXCL.user=null;accLogout()}).catch(function(e){b.disabled=false;el("dMsg").textContent=e.error==="admin_cannot_delete"?T3("An admin account can't delete itself. Make another account admin first.","Администратор не может удалить себя. Сначала назначь другого администратора.","Admin oʻzini oʻchira olmaydi. Avval boshqa adminni tayinla."):axcMsg(e);el("dMsg").className="auth-msg no"})}}}
(function(){var _lo=accLogout;accLogout=function(){var args=arguments,self=this;try{if(/^#\/(admin|payments|checkout)/.test(location.hash))history.replaceState(null,"",location.pathname+location.search+"#/")}catch(e){}if(AXCL.on&&axcIsCloudUser()&&AXCL.user){var done=false,fin=function(){if(done)return;done=true;try{sessionStorage.removeItem("axc_admin_opened")}catch(e){}_lo.apply(self,args)};
    axcPush(false).catch(function(){}).then(function(){return axcApi("logout",{body:{}})}).catch(function(){}).then(fin);setTimeout(fin,2500);return}
  try{sessionStorage.removeItem("axc_admin_opened")}catch(e){}return _lo.apply(this,arguments)}})();

/* ---------------- admin link in the menu ---------------- */
function axcAdminNav(){var g=document.querySelector('#snav .ngrp[data-g="ujour"] .ngrp-b')||document.querySelector("#snav .ngrp-b");if(!g||g.querySelector('[data-q="/admin"]'))return;
  g.insertAdjacentHTML("afterbegin",'<a href="#/admin" data-q="/admin">'+ic("shieldOk")+'<span>'+T3("Admin workspace","Панель администратора","Admin paneli")+'</span>'+(AXP_PENDING?'<em class="u-nb nx-dot">'+AXP_PENDING+'</em>':'')+'</a>')}
(function(){if(typeof navInit!=="function")return;var _ni=navInit;navInit=function(){var r=_ni.apply(this,arguments);try{if(AXCL.done&&axcIsAdmin())axcAdminNav()}catch(e){}return r}})();

/* =====================================================================
   PAYMENTS — one interface for both modes
   ===================================================================== */
var AXP_KEY="axiom_payreq",AXP_PENDING=0;
function axpLocalAll(){try{return JSON.parse(localStorage.getItem(AXP_KEY)||"[]")||[]}catch(e){return []}}
function axpLocalSave(list){try{localStorage.setItem(AXP_KEY,JSON.stringify(list));return true}catch(e){return false}}
function axpRef(){var u=window.Z800_USER;return "AXIOM @"+(u&&u!=="__guest"?u:T3("your-username","твой-логин","foydalanuvchi-nomi"))}
function axpSignedIn(){var u=window.Z800_USER;return !!(u&&u!=="__guest")}
/* Read a receipt: photos are resized to a sharp but small JPEG; PDFs are kept as they are. */
function axpReadFile(file){var local=!AXCL.on;return new Promise(function(ok,bad){if(!file){bad({error:"bad_receipt"});return}
  var isPdf=file.type==="application/pdf"||/\.pdf$/i.test(file.name||"");
  if(isPdf){var lim=local?1024*1024:3*1024*1024;if(file.size>lim){bad({error:"receipt_too_large",limit:lim});return}var fr=new FileReader();fr.onload=function(){ok({type:"application/pdf",dataUrl:fr.result,name:file.name})};fr.onerror=function(){bad({error:"bad_receipt"})};fr.readAsDataURL(file);return}
  if(!/^image\//.test(file.type)&&!/\.(jpe?g|png|webp|heic)$/i.test(file.name||"")){bad({error:"bad_receipt"});return}
  if(file.size>25*1024*1024){bad({error:"receipt_too_large"});return}
  var url=URL.createObjectURL(file),img=new Image();img.onload=function(){var max=local?1200:1800,w=img.naturalWidth,h=img.naturalHeight,k=Math.min(1,max/Math.max(w,h)),cv=document.createElement("canvas");cv.width=Math.round(w*k);cv.height=Math.round(h*k);var g=cv.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,cv.width,cv.height);g.drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);
    var q=local?.72:.85,d=cv.toDataURL("image/jpeg",q);while(d.length>(local?600000:2600000)&&q>.4){q-=.12;d=cv.toDataURL("image/jpeg",q)}ok({type:"image/jpeg",dataUrl:d,name:file.name})};
  img.onerror=function(){URL.revokeObjectURL(url);bad({error:"bad_receipt"})};img.src=url})}
/* o: {kind:"m"|"y"|"donate", amount, promo, note, file:{type,dataUrl}} */
function axpSubmit(o){if(!axpSignedIn())return Promise.reject({error:"need_account"});
  if(AXCL.on)return axcApi("pay",{body:{kind:o.kind,amount:o.amount,promo:o.promo||"",note:o.note||"",file:{type:o.file.type,b64:String(o.file.dataUrl).split(",")[1]||""}}}).then(function(j){S.payPend=1;saveS();return j.payment});
  var list=axpLocalAll(),mine=list.filter(function(p){return p.user===window.Z800_USER&&p.status==="pending"});if(mine.length>=3)return Promise.reject({error:"too_many_pending"});
  var p={id:"L"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),user:window.Z800_USER,name:(AUTH.user&&AUTH.user.user_metadata&&AUTH.user.user_metadata.name)||window.Z800_USER,kind:o.kind,amount:o.amount,promo:o.promo||null,ref:axpRef(),note:o.note||null,receipt:o.file.dataUrl,receipt_type:o.file.type,status:"pending",created_at:new Date().toISOString()};
  list.unshift(p);if(!axpLocalSave(list))return Promise.reject({error:"local_full"});S.payPend=1;saveS();return Promise.resolve(p)}
function axpMine(){if(!axpSignedIn())return Promise.resolve([]);if(AXCL.on&&axcIsCloudUser())return axcApi("my_payments").then(function(j){if(j.user){AXCL.user=j.user;axcApplyServerStatus(j.user)}return j.payments||[]});
  return Promise.resolve(axpLocalAll().filter(function(p){return p.user===window.Z800_USER}).map(function(p){var c=Object.assign({},p);delete c.receipt;return c}))}
/* Celebrate a payment the admin has just approved (or explain a rejection). */
function axpCheckUpdates(){if(!axpSignedIn())return;if(AXCL.on&&!axcIsCloudUser())return;if(AXCL.on&&!AXCL.user)return;
  if(axcIsAdmin())axpAdminPending();
  if(!S.payPend)return;S.paySeen=S.paySeen||{};
  axpMine().then(function(list){var fresh=list.filter(function(p){return p.status!=="pending"&&!S.paySeen[p.id]}),pend=list.some(function(p){return p.status==="pending"});
    fresh.forEach(function(p){S.paySeen[p.id]=p.status;if(p.status==="approved")uPaymentApproved(p);else uPaymentRejected(p)});
    if(!pend)delete S.payPend;saveS()}).catch(function(){})}
function axpAdminPending(){var n=0;if(AXCL.on){axcApi("admin_overview").then(function(j){AXP_PENDING=j.pending||0;axcNavBadge()}).catch(function(){});return}
  n=axpLocalAll().filter(function(p){return p.status==="pending"}).length;AXP_PENDING=n;axcNavBadge()}
function axcNavBadge(){var a=document.querySelector('#snav [data-q="/admin"]');if(!a)return;var em=a.querySelector("em");if(AXP_PENDING){if(!em)a.insertAdjacentHTML("beforeend",'<em class="u-nb nx-dot">'+AXP_PENDING+'</em>');else em.textContent=AXP_PENDING}else if(em)em.remove()}
/* Browser-only admin: apply a decision to the account saved in this browser. */
function axpLocalReview(id,decision,note){var list=axpLocalAll(),p=list.filter(function(x){return x.id===id})[0];if(!p||p.status!=="pending")return {error:"already_reviewed"};
  p.status=decision==="approve"?"approved":"rejected";p.admin_note=note||null;p.reviewed_at=new Date().toISOString();p.reviewed_by=window.Z800_USER;
  if(p.status==="approved"){var r=axpLocalPatchUser(p.user,function(d){if(p.kind==="donate"){d.supporter=1;d.own=d.own||{};d.own.scarf=1}else{var days=UPLANS[p.kind]?UPLANS[p.kind].days:30,now=Date.now(),base=Math.max(now,(d.pro&&d.pro.until)||0);d.pro={plan:p.kind,since:(d.pro&&d.pro.until>now&&d.pro.since)||now,until:base+days*864e5,pack:d.pro&&d.pro.pack}}d.payPend=1});if(r&&r.error)return r}
  else axpLocalPatchUser(p.user,function(d){d.payPend=1});
  if(!axpLocalSave(list))return {error:"local_full"};return {ok:true,payment:p}}
function axpLocalPatchUser(user,fn){var key="z800_u_"+user,d=null;
  if(user===window.Z800_USER){fn(S);saveS();return {ok:true}}
  try{d=JSON.parse(localStorage.getItem(key)||"null")}catch(e){}if(!d)return {error:"no_user"};fn(d);try{localStorage.setItem(key,JSON.stringify(d))}catch(e){return {error:"local_full"}}return {ok:true}}
