/* =====================================================================
   AXIOM · sign in / create account, final layer (loaded last)
   · a clear two-column screen on desktop: what AXIOM is + the form
   · show/hide password, Caps Lock warning, live username and password
     checks, a password-strength meter and a "passwords match" check
   · the button shows that the password is being checked (it takes
     about a second), so people don't press it twice
   · "Forgot password?" explains what can be done, for cloud and
     browser-only accounts
   · fixes a start-up race: the screen was sometimes drawn before the
     scripts that improve it had loaded
   Field ids are unchanged, so ux.js and nx-cloud.js keep working.
   ===================================================================== */
(function(){if(typeof accGate!=="function")return;
var X=function(en,ru,uz){return T3(en,ru,uz)};
var COMMON=/^(password|passw0rd|12345678|123456789|1234567890|qwerty\w*|11111111|00000000|abcd1234|iloveyou|letmein\w*|admin\w*|parol\w*|пароль\w*)$/i;
function strength(pw){if(!pw)return {s:0,t:""};if(pw.length<8)return {s:1,t:X("Too short — use at least 8 characters","Слишком короткий — минимум 8 символов","Juda qisqa — kamida 8 ta belgi")};
  if(COMMON.test(pw))return {s:1,t:X("Too common — easy to guess","Слишком распространённый — легко угадать","Juda keng tarqalgan — topish oson")};
  var v=0;if(pw.length>=12)v++;if(pw.length>=16)v++;if(/[a-z]/.test(pw)&&/[A-Z]/.test(pw))v++;if(/\d/.test(pw))v++;if(/[^A-Za-z0-9]/.test(pw))v++;
  if(v<=1)return {s:2,t:X("Fair — a longer password or a few words together is stronger","Средний — длиннее или из нескольких слов будет надёжнее","Oʻrtacha — uzunroq yoki bir necha soʻzdan iborat parol ishonchliroq")};
  if(v<=3)return {s:3,t:X("Strong","Надёжный","Ishonchli")};return {s:4,t:X("Very strong","Очень надёжный","Juda ishonchli")}}
/* strings the older layers leave in English */
var MSG={"at least 8 characters":["минимум 8 символов","kamida 8 ta belgi"],"your password":["твой пароль","parolingiz"],
 "For a new account, use a password with at least 8 characters.":["Для нового аккаунта нужен пароль минимум из 8 символов.","Yangi hisob uchun kamida 8 ta belgidan iborat parol kerak."],
 "Please agree to the Terms of Use and acknowledge the Privacy Notice to create an account.":["Чтобы создать аккаунт, прими Условия использования и ознакомься с Политикой конфиденциальности.","Hisob yaratish uchun Foydalanish shartlariga rozilik bildir va Maxfiylik siyosati bilan tanish."],
 "This browser could not save the account. Free up browser storage and try again.":["Браузер не смог сохранить аккаунт. Освободи место и попробуй снова.","Brauzer hisobni saqlay olmadi. Joy boʻshatib, qayta urin."],
 "This browser could not save the account’s progress. Free up browser storage and try again.":["Браузер не смог сохранить прогресс аккаунта. Освободи место и попробуй снова.","Brauzer hisob natijalarini saqlay olmadi. Joy boʻshatib, qayta urin."],
 "This account is suspended in this browser. Contact the site owner if you believe this is an error.":["Этот аккаунт заблокирован в этом браузере. Если это ошибка, свяжись с владельцем сайта.","Bu hisob shu brauzerda bloklangan. Xato deb hisoblasang, sayt egasiga murojaat qil."]};
function trm(v){var l=AXLANG&&AXLANG.ui?AXLANG.ui():LANG(),m=MSG[v];return l==="en"||!m?v:m[l==="ru"?0:1]}
function cloudOn(){return typeof AXCL!=="undefined"&&AXCL.on}

function side(){var subj=(typeof QORDER!=="undefined"?QORDER:[]).filter(function(r){return QMETA[r]}).map(function(r){return '<span>'+esc(T(QMETA[r].name))+'</span>'}).join("");
  var n=(typeof QORDER!=="undefined"?QORDER.length:14);
  var row=function(i,a,b){return '<li><span class="axa-ic">'+ic(i)+'</span><span><b>'+a+'</b><small>'+b+'</small></span></li>'};
  return '<aside class="axa-side"><div class="axa-brand"><span class="axa-logo">A</span><span><b>AXIOM</b><small>'+X("Universe of knowledge","Вселенная знаний","Bilimlar koinoti")+'</small></span></div>'+
    '<h2>'+X("Learn any subject from zero, one clear step at a time.","Любой предмет с нуля — шаг за шагом, понятно.","Istalgan fanni noldan — qadamma-qadam, tushunarli.")+'</h2>'+
    '<p class="axa-lead">'+X("Lessons that explain the why, practice with full explanations, and a tutor that answers in your language.","Уроки, объясняющие «почему», практика с полными разборами и наставник, который отвечает на твоём языке.","“Nega”sini tushuntiradigan darslar, toʻliq yechimli mashqlar va sening tilingda javob beradigan ustoz.")+'</p>'+
    '<ul class="axa-feats">'+
      row("bookOpen",X(n+" subjects","Предметов: "+n,n+" ta fan"),X("SAT Maths and English, IELTS, sciences, biochemistry, Python, AI and more","SAT по математике и английскому, IELTS, естественные науки, биохимия, Python, ИИ и другое","SAT matematika va ingliz tili, IELTS, tabiiy fanlar, bioximiya, Python, SI va boshqalar"))+
      row("globe",X("English, Russian and Uzbek","Английский, русский и узбекский","Ingliz, rus va oʻzbek tillari"),X("Switch the language at any time","Язык можно сменить в любой момент","Tilni istalgan vaqtda almashtirish mumkin"))+
      row("chat",X("Axi, your study tutor","Акси — твой наставник","Aksi — sening ustozing"),X("Explains, gives examples, quizzes you and tracks what you find hard","Объясняет, приводит примеры, проверяет и замечает, что даётся трудно","Tushuntiradi, misol keltiradi, sinaydi va qiyin joylaringni kuzatadi"))+
      row("target",X("Practice that adapts","Практика, которая подстраивается","Moslashadigan mashq"),X("Quizzes, flashcards and reviews focus on your weak spots","Тесты, карточки и повторения сосредоточены на слабых местах","Testlar, kartochkalar va takrorlash zaif joylaringga qaratilgan"))+
    '</ul><div class="axa-subj" aria-label="'+X("Subjects","Предметы","Fanlar")+'">'+subj+'</div>'+
    '<p class="axa-free">'+ic("check")+X("Free to start. No card needed.","Начать можно бесплатно. Карта не нужна.","Bepul boshlash mumkin. Karta kerak emas.")+'</p></aside>'}

function forgot(){var cl=cloudOn();
  var m=modal('<h2>'+X("Forgot your password?","Забыл пароль?","Parolni unutdingmi?")+'</h2>'+
    (cl?'<p>'+X("Your account is stored on the AXIOM server. Ask your teacher or the site administrator to set a temporary password for you. Then sign in with it and choose a new one in Account → Change password.","Аккаунт хранится на сервере AXIOM. Попроси учителя или администратора сайта задать тебе временный пароль. Затем войди с ним и выбери новый в разделе «Аккаунт → Сменить пароль».","Hisobing AXIOM serverida saqlanadi. Oʻqituvching yoki sayt administratoridan vaqtinchalik parol oʻrnatishni soʻra. Keyin u bilan kirib, «Hisob → Parolni oʻzgartirish»da yangisini tanla.")+'</p>'
       :'<p>'+X("Accounts on this device are stored only in this browser, and passwords are never kept in readable form — so a forgotten password cannot be recovered.","Аккаунты на этом устройстве хранятся только в этом браузере, а пароли нигде не сохраняются в читаемом виде, поэтому забытый пароль восстановить нельзя.","Bu qurilmadagi hisoblar faqat shu brauzerda saqlanadi, parollar esa hech qayerda oʻqiladigan koʻrinishda saqlanmaydi — shuning uchun unutilgan parolni tiklab boʻlmaydi.")+'</p>'+
        '<ol class="axa-steps"><li>'+X("Create a new account.","Создай новый аккаунт.","Yangi hisob yarat.")+'</li><li>'+X("If you saved a backup code earlier (Progress → Backup), open Progress and paste it to restore your lessons, XP and streak.","Если раньше ты сохранил код резервной копии («Прогресс → Резервная копия»), открой «Прогресс» и вставь его — уроки, опыт и серия восстановятся.","Agar oldin zaxira kodini saqlagan boʻlsang («Natijalar → Zaxira»), «Natijalar»ni ochib, uni joylashtir — darslar, XP va ketma-ketlik tiklanadi.")+'</li></ol>')+
    '<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn pri" data-close>'+X("Got it","Понятно","Tushunarli")+'</button></div>',"auth axa-forgot");
  return m}

function hint(after,cls){var d=document.createElement("div");d.className="axa-hint "+(cls||"");after.insertAdjacentElement("afterend",d);return d}
function setHint(h,state,txt){h.className="axa-hint "+(state||"");h.innerHTML=(state==="ok"?ic("check"):state==="bad"?ic("alert"):"")+'<span>'+txt+'</span>'}

function enhance(mode){var g=el("gate");if(!g)return;var card=g.querySelector(".gate-card");if(!card||card.dataset.axa)return;card.dataset.axa=1;
  var up=!!el("gName");g.classList.add("ax-auth");g.classList.toggle("is-up",up);
  if(!g.querySelector(".axa-side")){card.insertAdjacentHTML("beforebegin",side());var lm=card.querySelector(".gate-brand .logo-m"),sl=g.querySelector(".axa-logo");if(lm&&sl&&lm.querySelector("svg,img")){sl.innerHTML=lm.innerHTML;sl.classList.add("has-mark")}}
  /* one consistent subtitle */
  var gm=card.querySelector(".gate-brand small");if(gm)gm.textContent=X("Universe of knowledge","Вселенная знаний","Bilimlar koinoti");
  var gb=card.querySelector(".gate-brand b");if(gb&&/Zero to 800/.test(gb.textContent))gb.textContent="AXIOM";
  /* translate what the older layers missed */
  card.querySelectorAll("input[placeholder]").forEach(function(i){var v=i.getAttribute("placeholder");if(MSG[v])i.setAttribute("placeholder",trm(v))});
  var pol=card.querySelector(".policy-check span");if(pol&&!pol.dataset.axa){pol.dataset.axa=1;var tl='<a href="legal/terms.html" target="_blank" rel="noopener">',pl2='<a href="legal/privacy.html" target="_blank" rel="noopener">';
    pol.innerHTML=X("I agree to the "+tl+"Terms of Use</a> and acknowledge the "+pl2+"Privacy Notice</a>.","Я принимаю "+tl+"Условия использования</a> и ознакомлен(а) с "+pl2+"Политикой конфиденциальности</a>.",tl+"Foydalanish shartlari</a>ga roziman va "+pl2+"Maxfiylik siyosati</a> bilan tanishdim.")}
  var imp=el("gImport");if(imp&&imp.parentNode&&!imp.dataset.axa){imp.dataset.axa=1;var mt=/level (\d+), (\d+) XP/.exec(imp.parentNode.textContent);if(mt){[].slice.call(imp.parentNode.childNodes).forEach(function(n){if(n.nodeType===3)n.remove()});imp.insertAdjacentText("afterend"," "+X("Bring my existing progress into this account (level "+mt[1]+", "+mt[2]+" XP)","Перенести мой прогресс в этот аккаунт (уровень "+mt[1]+", "+mt[2]+" XP)","Mavjud natijalarimni shu hisobga oʻtkazish ("+mt[1]+"-daraja, "+mt[2]+" XP)"))}}
  /* password fields: show/hide + Caps Lock */
  ["gPass","gPass2"].forEach(function(id){var i=el(id);if(!i||i.dataset.axa)return;i.dataset.axa=1;var w=document.createElement("span");w.className="axa-pw";i.parentNode.insertBefore(w,i);w.appendChild(i);
    var b=document.createElement("button");b.type="button";b.className="axa-eye";b.setAttribute("aria-label",X("Show password","Показать пароль","Parolni koʻrsatish"));b.innerHTML=ic("eye");w.appendChild(b);
    b.addEventListener("mousedown",function(e){e.preventDefault()});
    b.onclick=function(e){e.preventDefault();var show=i.type==="password";i.type=show?"text":"password";b.innerHTML=ic(show?"eyeOff":"eye");b.setAttribute("aria-label",show?X("Hide password","Скрыть пароль","Parolni yashirish"):X("Show password","Показать пароль","Parolni koʻrsatish"));i.focus()};
    var cap=document.createElement("div");cap.className="axa-caps";cap.hidden=true;cap.innerHTML=ic("alert")+'<span>'+X("Caps Lock is on","Включён Caps Lock","Caps Lock yoqilgan")+'</span>';w.insertAdjacentElement("afterend",cap);
    var chk=function(e){if(e.getModifierState)cap.hidden=!e.getModifierState("CapsLock")};i.addEventListener("keydown",chk);i.addEventListener("keyup",chk);i.addEventListener("blur",function(){cap.hidden=true})});
  /* forgot password (sign in only) */
  var pl=el("gPass")&&el("gPass").closest("label");
  if(!up&&pl&&!card.querySelector(".axa-forgot-l")){var f=document.createElement("button");f.type="button";f.className="axa-forgot-l";f.textContent=X("Forgot password?","Забыл пароль?","Parolni unutdingmi?");f.onclick=forgot;pl.insertAdjacentElement("afterend",f)}
  /* live checks when creating an account */
  if(up){var u=el("gUser"),p=el("gPass"),p2=el("gPass2");
    if(u){var hu=hint(u.closest("label"));var cu=function(){var v=(u.value||"").trim();if(!v){setHint(hu,"",X("3–20 characters: letters, numbers, dots, dashes or underscores. You'll use it to sign in.","3–20 символов: латинские буквы, цифры, точки, дефисы или подчёркивания. С ним ты будешь входить.","3–20 belgi: lotin harflari, raqamlar, nuqta, chiziqcha yoki pastki chiziq. U bilan kirasan."));return}
        var low=v.toLowerCase();if(!/^[a-z0-9_.-]{3,20}$/.test(low)){setHint(hu,"bad",/[^a-z0-9_.-]/i.test(v)?X("Use only Latin letters, numbers, dots, dashes or underscores.","Только латинские буквы, цифры, точки, дефисы или подчёркивания.","Faqat lotin harflari, raqamlar, nuqta, chiziqcha yoki pastki chiziq."):X("Use 3–20 characters.","Нужно 3–20 символов.","3–20 ta belgi boʻlsin."));return}
        if(!cloudOn()&&accUsers()[low]){setHint(hu,"bad",X("That username is already used on this device.","Это имя пользователя уже занято на этом устройстве.","Bu foydalanuvchi nomi bu qurilmada band."));return}
        setHint(hu,"ok",X("Looks good. You'll sign in as @","Отлично. Ты будешь входить как @","Yaxshi. Sen @")+esc(low)+X("",""," sifatida kirasan"))};u.addEventListener("input",cu);cu()}
    if(p){var w=p.closest(".axa-pw")||p,meter=document.createElement("div");meter.className="axa-meter";meter.innerHTML='<div class="axa-bars"><i></i><i></i><i></i><i></i></div><span></span>';(w.nextElementSibling&&w.nextElementSibling.classList.contains("axa-caps")?w.nextElementSibling:w).insertAdjacentElement("afterend",meter);
      var cp=function(){var r=strength(p.value);meter.setAttribute("data-s",r.s);meter.querySelector("span").textContent=r.t||X("At least 8 characters. A short phrase of several words is easy to remember and hard to guess.","Минимум 8 символов. Короткая фраза из нескольких слов легко запоминается и трудно угадывается.","Kamida 8 ta belgi. Bir necha soʻzdan iborat qisqa ibora eslab qolishga oson, topishga qiyin.");if(p2&&cm)cm()};p.addEventListener("input",cp);cp()}
    if(p2){var hm=hint(p2.closest("label"));var cm=function(){if(!p2.value){hm.className="axa-hint";hm.innerHTML="";return}setHint(hm,p2.value===p.value?"ok":"bad",p2.value===p.value?X("Passwords match","Пароли совпадают","Parollar mos"):X("Passwords don't match yet","Пароли пока не совпадают","Parollar hali mos emas"))};p2.addEventListener("input",cm)}}
  /* guest: say what it means */
  var gg=el("gGuest");if(gg&&!card.querySelector(".axa-guest-note")){gg.insertAdjacentHTML("afterend",'<p class="axa-guest-note">'+X("As a guest, progress is saved only in this browser.","В гостевом режиме прогресс сохраняется только в этом браузере.","Mehmon sifatida natijalar faqat shu brauzerda saqlanadi.")+'</p>')}
  /* busy state while the password is checked */
  var go=el("gGo"),msg=el("gMsg");
  if(go&&!go.dataset.axa){go.dataset.axa=1;go.dataset.label=go.textContent;
    var busy=function(on){if(on){go.classList.add("is-busy");go.setAttribute("aria-busy","true");go.innerHTML='<span class="axa-spin" aria-hidden="true"></span>'+(up?X("Creating your account…","Создаём аккаунт…","Hisob yaratilmoqda…"):X("Signing in…","Входим…","Kirilmoqda…"));clearTimeout(go._t);go._t=setTimeout(function(){busy(false)},15000)}
      else{go.classList.remove("is-busy");go.removeAttribute("aria-busy");go.textContent=go.dataset.label;clearTimeout(go._t)}};
    var start=function(){if(go.classList.contains("is-busy"))return;setTimeout(function(){if(msg&&msg.textContent.trim()&&/no/.test(msg.className)&&Date.now()-(msg._at||0)<50)return;busy(true)},0)};
    go.addEventListener("click",start);card.querySelectorAll("input").forEach(function(i){i.addEventListener("keydown",function(e){if(e.key==="Enter")start()})});
    if(msg)new MutationObserver(function(){msg._at=Date.now();var mv=msg.textContent.trim();if(MSG[mv]&&trm(mv)!==mv){msg.textContent=trm(mv);return}if(/\bno\b/.test(msg.className)||msg.textContent.trim())busy(false);var bad=/\bno\b/.test(msg.className)&&msg.textContent.trim();msg.setAttribute("role",bad?"alert":"status")}).observe(msg,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:["class"]})}
  /* focus the first empty field on larger screens */
  if(window.innerWidth>760){var first=[el("gName"),el("gUser"),el("gPass")].filter(function(x){return x&&!x.value})[0];if(first)setTimeout(function(){try{first.focus({preventScroll:true})}catch(e){}},60)}
}
var _ag=accGate;accGate=function(mode){var r=_ag.apply(this,arguments);try{enhance(mode)}catch(e){console.error("auth:",e)}return r};
/* the first screen may have been drawn before every layer loaded: draw it again, keeping anything typed */
if(el("gate")){var keep={};el("gate").querySelectorAll("input[id]").forEach(function(i){keep[i.id]=i.type==="checkbox"?i.checked:i.value});
  accGate(el("gName")?"up":"in");Object.keys(keep).forEach(function(id){var i=el(id);if(!i)return;if(i.type==="checkbox")i.checked=keep[id];else{i.value=keep[id];i.dispatchEvent(new Event("input"))}})}
})();
