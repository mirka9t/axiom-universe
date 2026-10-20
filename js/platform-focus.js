/* AXIOM — install guidance, bounded focus sessions, and practice review navigation. */
(function(){
  var currentPlatform=detectPlatform();
  var FOCUS={active:false};
  var installTimer=0;

  var PLATFORMS={
    mac:{name:"MacBook",install:"In Safari on macOS Sonoma or later, choose File → Add to Dock. In Chrome, choose the install icon in the address bar or More → Cast, save and share → Install page as app. In Edge, choose More → Apps → Install this site as an app.",focus:"Open Control Center and turn on a Focus profile such as Do Not Disturb.",help:"https://support.apple.com/en-au/104996",dnd:"https://support.apple.com/guide/mac-help/turn-a-focus-on-or-off-mchl999b7c1a/mac"},
    iphone:{name:"iPhone",install:"Open AXIOM in Safari, tap Share, choose Add to Home Screen, turn on Open as Web App if shown, then tap Add.",focus:"Open Control Center and turn on Focus or Do Not Disturb.",help:"https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios",dnd:"https://support.apple.com/en-us/guide/iphone/iphd6288a67f/ios"},
    android:{name:"Android",install:"Open AXIOM in Chrome, tap More (⋮) → Install app (or Add to Home screen), then follow the prompts.",focus:"Swipe down to Quick Settings and turn on Do Not Disturb. Menu names vary by phone.",help:"https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid",dnd:"https://support.google.com/android/answer/9069335"},
    windows:{name:"Windows",install:"In Edge, choose More → Apps → Install this site as an app. In Chrome, use the install icon in the address bar or More → Cast, save and share → Install page as app.",focus:"Turn on Do Not Disturb or a Focus session in Windows Settings / Quick Settings.",help:"https://support.microsoft.com/en-US/edge/install-manage-or-uninstall-apps-in-microsoft-edge",dnd:"https://support.microsoft.com/en-us/windows/focus-sessions-in-windows-11-6d59e3d4-49ab-4f6a-a24e-f1b9be8c7b4d"}
  };

  function detectPlatform(){
    var ua=navigator.userAgent||"",p=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||"";
    if(/iPhone|iPad|iPod/i.test(ua)||(/Mac/i.test(p)&&navigator.maxTouchPoints>1))return "iphone";
    if(/Android/i.test(ua))return "android";
    if(/Win/i.test(p)||/Windows/i.test(ua))return "windows";
    if(/Mac/i.test(p)||/Macintosh/i.test(ua))return "mac";
    return "windows";
  }
  function isInstalled(){return !!(navigator.standalone||window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)}
  function canPromptInstall(key){return key!=="iphone"&&!!window.INSTALL&&!isInstalled()}
  function syncGuideInstall(){var g=document.getElementById("platformGuide"),b=g&&g.querySelector(".platform-install-row button"),n=g&&g.querySelector(".platform-install-row .muted");if(b){b.hidden=!canPromptInstall(currentPlatform);b.style.display=canPromptInstall(currentPlatform)?"inline-flex":"none"}if(n)n.textContent=isInstalled()?"AXIOM is open as an installed app.":canPromptInstall(currentPlatform)?"Your browser can install AXIOM now.":"Use the browser instructions above; no separate installer is needed."}
  function platformPanel(){return document.getElementById("platformPanel")}
  function paintPlatform(key){
    if(!PLATFORMS[key])return;currentPlatform=key;
    var panel=platformPanel();if(!panel){syncGuideInstall();return}
    panel.querySelectorAll("[data-platform]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-platform")===key?"true":"false")});
    var d=PLATFORMS[key],steps=panel.querySelector("#platformSteps");
    if(steps)steps.innerHTML='<div class="pf-how"><div><b>Install on '+d.name+'</b><p>'+d.install+'</p><a href="'+d.help+'" target="_blank" rel="noopener">Official install instructions ↗</a></div><div><b>Silence interruptions</b><p>'+d.focus+'</p><a href="'+d.dnd+'" target="_blank" rel="noopener">Device Focus / Do Not Disturb help ↗</a></div></div>';
    var btn=panel.querySelector("#platformInstallNow"),note=panel.querySelector("#platformInstallNote");
    if(btn){btn.hidden=!canPromptInstall(currentPlatform);btn.style.display=canPromptInstall(currentPlatform)?"inline-flex":"none"}
    if(note)note.textContent=isInstalled()?"AXIOM is open as an installed app.":canPromptInstall(currentPlatform)?"Your browser can install AXIOM now.":"Follow your browser's steps above; installation is provided by the browser.";syncGuideInstall();
  }
  window.platformPick=paintPlatform;
  window.installAxiomNow=function(){if(window.INSTALL&&typeof installApp==="function")installApp();else toast("Use the browser install steps for this device.");setTimeout(function(){paintPlatform(currentPlatform)},400)};
  function guidePlatformHTML(key){var d=PLATFORMS[key]||PLATFORMS[currentPlatform];return '<div class="platform-guide-card" role="dialog" aria-modal="true" aria-labelledby="platformGuideTitle"><button class="platform-guide-close" type="button" aria-label="Close" onclick="closeInstallGuide()">×</button><span class="eyebrow">INSTALL & FOCUS</span><h2 id="platformGuideTitle">Use AXIOM like an app</h2><p class="platform-guide-intro">Choose your device for installation steps and its Focus / Do Not Disturb setting. AXIOM is a web app installed through your browser.</p><div class="platform-tabs" role="group" aria-label="Choose your device">'+[["mac","MacBook"],["iphone","iPhone"],["android","Android"],["windows","Windows"]].map(function(x){return '<button class="tog" type="button" data-platform="'+x[0]+'" aria-pressed="'+(x[0]===key?'true':'false')+'" onclick="platformGuidePick(\''+x[0]+'\')">'+x[1]+'</button>'}).join("")+'</div><div class="pf-how"><div><b>Install on '+d.name+'</b><p>'+d.install+'</p><a href="'+d.help+'" target="_blank" rel="noopener">Official install instructions ↗</a></div><div><b>Silence interruptions</b><p>'+d.focus+'</p><a href="'+d.dnd+'" target="_blank" rel="noopener">Device Focus / Do Not Disturb help ↗</a></div></div><div class="platform-install-row"><button class="btn gd" type="button" onclick="installAxiomNow()">Install AXIOM now</button><span class="muted"></span></div><div class="focus-limit"><b>What Focus mode can do:</b> hide the site’s menus, request browser full screen, keep your current AXIOM page in place, and offer a resume prompt if you switch away. A website cannot disable OS notifications, app switching, browser shortcuts, or the browser’s exit-full-screen controls. Use your device’s Focus / Do Not Disturb setting for notifications.</div><div class="platform-guide-actions"><button class="btn pri" type="button" onclick="startFocusFromGuide()">⛶ Focus the current page</button><button class="btn ghost" type="button" onclick="closeInstallGuide()">Close</button></div></div>'}
  window.platformGuidePick=function(key){if(!PLATFORMS[key])return;currentPlatform=key;var g=document.getElementById("platformGuide");if(g){g.innerHTML=guidePlatformHTML(key);syncGuideInstall();if(S.uiLang!=="en")setTimeout(function(){trUI(g)},0)}};
  window.openInstallGuide=function(){var old=document.getElementById("platformGuide");if(old)old.remove();var g=document.createElement("div");g.id="platformGuide";g.className="platform-guide";g.innerHTML=guidePlatformHTML(currentPlatform);g.addEventListener("click",function(e){if(e.target===g)closeInstallGuide()});document.body.appendChild(g);syncGuideInstall();if(S.uiLang!=="en")setTimeout(function(){trUI(g)},0)};
  window.closeInstallGuide=function(){var g=document.getElementById("platformGuide");if(g)g.remove()};
  window.startFocusFromGuide=function(){closeInstallGuide();startFocusCurrentPage()};
  function addHomePanel(a){
    if(!a||!a.querySelector||!a.querySelector(".hero")||a.querySelector("#platformPanel"))return;
    var html='<section class="platform-panel card pad" id="platformPanel" aria-labelledby="platformTitle">'+
      '<div class="platform-head"><div><span class="eyebrow">INSTALL & FOCUS</span><h2 id="platformTitle">Use AXIOM like an app</h2><p>Install from your browser on MacBook, iPhone, Android, or Windows. AXIOM is a web app; this site does not provide separate .dmg, .exe, or .apk installers.</p></div><div class="platform-focus-launch"><label class="focus-length-label" for="focusMinutes">Focus length</label><select id="focusMinutes" aria-label="Choose focus length"><option value="15">15 minutes</option><option value="25" selected>25 minutes</option><option value="45">45 minutes</option><option value="60">60 minutes</option></select><button class="btn pri" onclick="startFocusCurrentPage()">Focus this page ⛶</button></div></div>'+ 
      '<div class="platform-tabs" role="group" aria-label="Choose your device">'+[["mac","MacBook"],["iphone","iPhone"],["android","Android"],["windows","Windows"]].map(function(x){return '<button class="tog" type="button" data-platform="'+x[0]+'" aria-pressed="false" onclick="platformPick(\''+x[0]+'\')">'+x[1]+'</button>'}).join("")+'</div>'+
      '<div id="platformSteps" aria-live="polite"></div><div class="platform-install-row"><button class="btn gd" id="platformInstallNow" hidden onclick="installAxiomNow()">Install AXIOM now</button><span id="platformInstallNote" class="muted"></span></div>'+
      '<div class="focus-limit"><b>Focus mode limits:</b> Full screen hides the browser controls while it remains active, and an installed app opens in its own window. A website cannot block operating-system notifications or prevent switching apps/tabs and using browser shortcuts. Turn on your device’s Focus / Do Not Disturb mode first. The session detects interruptions and lets you resume.</div>'+
      '</section>';
    a.querySelector(".hero").insertAdjacentHTML("afterend",html);paintPlatform(currentPlatform);
  }
  var oldHome=viewHome;viewHome=function(a){oldHome(a);addHomePanel(a)};
  var oldWorld=viewWorld;viewWorld=function(){var out=oldWorld.apply(this,arguments),hub=document.getElementById("qHub"),head=hub&&hub.querySelector(".uv-top,.qh-top");if(head&&!head.querySelector(".platform-world-actions")){var actions=document.createElement("div");actions.className="platform-world-actions";actions.innerHTML='<button class="btn sm ghost" type="button" onclick="openInstallGuide()">↓ Install</button><button class="btn sm ghost" type="button" onclick="startFocusCurrentPage()">⛶ Focus</button>';var settings=head.querySelector('[title*="Settings"], [title*="Настройки"], [title*="Sozlamalar"]');if(settings&&settings.parentNode===head)head.insertBefore(actions,settings);else head.appendChild(actions);if(S.uiLang!=="en")setTimeout(function(){trUI(actions)},0)}return out};
  window.addEventListener("beforeinstallprompt",function(){clearTimeout(installTimer);installTimer=setTimeout(function(){paintPlatform(currentPlatform)},0)});
  window.addEventListener("appinstalled",function(){setTimeout(function(){paintPlatform(currentPlatform)},0)});
  if(window.matchMedia){var dm=window.matchMedia("(display-mode: standalone)");if(dm.addEventListener)dm.addEventListener("change",function(){paintPlatform(currentPlatform)})}

  function routeHash(path){if(!path)return location.hash||"#/";if(path.charAt(0)==="#")return path;return "#/"+path.replace(/^\/+/,"")}
  function focusStatus(message){var s=document.getElementById("focusStatus");if(s&&message)s.textContent=message}
  function addFocusRail(){
    if(document.getElementById("focusRail"))return;
    document.body.insertAdjacentHTML("beforeend",'<div id="focusRail" role="region" aria-label="Focus session"><span class="focus-live"><i></i><span id="focusKind">Focus</span></span><span id="focusStatus">Full screen requested</span><span class="focus-clock" id="focusClock" aria-live="off">25:00</span><button class="btn sm ghost" id="focusPause" type="button" onclick="toggleFocusClock()">Pause</button><button class="btn sm ghost" id="focusBreak" type="button" onclick="startFocusBreak()">Take 5</button><button class="btn sm ghost" type="button" onclick="askLeaveFocus()">Leave</button></div><div id="focusOverlay" hidden></div>');
  }
  function focusClockPaint(){
    var clock=document.getElementById("focusClock"),kind=document.getElementById("focusKind"),pause=document.getElementById("focusPause");
    if(clock){var left=Math.max(0,FOCUS.remaining||0);clock.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0")}
    if(kind)kind.textContent=FOCUS.clockKind==="break"?"Break":"Focus";
    if(pause){pause.textContent=FOCUS.clockPaused?"Resume":"Pause";pause.setAttribute("aria-pressed",FOCUS.clockPaused?"true":"false")}
  }
  function focusClockStop(){if(FOCUS.clock){clearInterval(FOCUS.clock);FOCUS.clock=null}}
  function focusClockStart(seconds,kind){
    focusClockStop();FOCUS.remaining=seconds;FOCUS.clockKind=kind||"focus";FOCUS.clockPaused=false;focusClockPaint();
    FOCUS.clock=setInterval(function(){
      if(!FOCUS.active||FOCUS.paused||FOCUS.clockPaused)return;
      FOCUS.remaining=Math.max(0,FOCUS.remaining-1);focusClockPaint();
      if(FOCUS.remaining>0)return;
      focusClockStop();
      if(FOCUS.clockKind==="focus")focusDialog("Focus block complete","You finished this timed block. Take a short reset, or finish the session now.",[
        {label:"Take a 5-minute break",run:function(){clearFocusDialog();focusClockStart(5*60,"break");focusStatus("Break underway — return when you’re ready")}},
        {label:"Finish session",run:endFocusSession}
      ]);
      else focusDialog("Break complete","Your break is done. Start another focus block or end the session.",[
        {label:"Start another "+Math.round((FOCUS.blockSeconds||25*60)/60)+"-minute block",run:function(){clearFocusDialog();focusClockStart(FOCUS.blockSeconds||25*60,"focus");focusStatus("Focus block underway")}},
        {label:"Finish session",run:endFocusSession}
      ]);
    },1000);
  }
  window.toggleFocusClock=function(){if(!FOCUS.active)return;FOCUS.clockPaused=!FOCUS.clockPaused;focusClockPaint();focusStatus(FOCUS.clockPaused?"Timer paused — your page stays open":"Timer running")};
  window.startFocusBreak=function(){if(!FOCUS.active)return;focusClockStart(5*60,"break");focusStatus("Break underway — return when you’re ready")};
  function focusDialog(title,copy,actions){
    addFocusRail();var o=document.getElementById("focusOverlay");if(!o)return;
    document.body.classList.add("focus-paused");o.hidden=false;
    o.innerHTML='<div class="focus-dialog" role="dialog" aria-modal="true" aria-labelledby="focusDialogTitle"><span class="eyebrow">FOCUS SESSION</span><h2 id="focusDialogTitle">'+title+'</h2><p>'+copy+'</p><div class="focus-dialog-actions">'+actions.map(function(x,i){return '<button class="btn '+(i===0?"pri":"ghost")+'" type="button" data-focus-action="'+i+'">'+x.label+'</button>'}).join("")+'</div></div>';
    o.querySelectorAll("[data-focus-action]").forEach(function(b){b.onclick=function(){var action=actions[+b.getAttribute("data-focus-action")];action.run()}});
  }
  function clearFocusDialog(){var o=document.getElementById("focusOverlay");if(o){o.hidden=true;o.innerHTML=""}document.body.classList.remove("focus-paused")}
  function acquireWakeLock(){try{if(navigator.wakeLock&&FOCUS.active)navigator.wakeLock.request("screen").then(function(lock){if(FOCUS.active)FOCUS.wake=lock;else lock.release()}).catch(function(){})}catch(e){}}
  function requestFullScreen(){
    if(document.fullscreenElement){FOCUS.everFullScreen=true;FOCUS.paused=false;clearFocusDialog();focusStatus("Full screen is on");acquireWakeLock();return Promise.resolve(true)}
    if(!document.documentElement.requestFullscreen){focusStatus("Focus layout is on; full screen is unavailable in this browser");return Promise.resolve(false)}
    try{return document.documentElement.requestFullscreen().then(function(){FOCUS.everFullScreen=true;FOCUS.paused=false;clearFocusDialog();focusStatus("Full screen is on");acquireWakeLock();return true}).catch(function(){focusStatus("Focus layout is on; use an installed app window for a tab-free view");return false})}
    catch(e){focusStatus("Focus layout is on; full screen is unavailable here");return Promise.resolve(false)}
  }
  window.startFocusSession=function(target,minutes){
    if(FOCUS.active)return;
    var dest=routeHash(target),duration=Math.max(1,Math.min(120,parseInt(minutes,10)||25));FOCUS={active:true,pinnedHash:dest,allowedHash:null,everFullScreen:false,paused:false,wake:null,hadZen:document.body.classList.contains("zen"),interrupted:false,lesson:/^#\/lesson\//.test(dest),clock:null,clockPaused:false,clockKind:"focus",remaining:duration*60,blockSeconds:duration*60,breaks:0};
    document.body.classList.add("zen","focus-session");if(FOCUS.lesson)document.body.classList.add("lesson-focus-session");var z=document.getElementById("zenExit");if(z)z.remove();addFocusRail();
    focusClockStart(duration*60,"focus");
    if(dest!==(location.hash||"#/")){FOCUS.allowedHash=dest;go(dest.slice(1))}
    focusStatus("Starting full screen…");requestFullScreen();
  };
  window.startFocusCurrentPage=function(){var chooser=document.getElementById("focusMinutes"),minutes=chooser?chooser.value:25;startFocusSession(undefined,minutes)};window.startFocusStudy=window.startFocusCurrentPage;
  window.askLeaveFocus=function(){
    if(!FOCUS.active)return;
    focusDialog("Leave this session?","Your answers and saved progress stay on this device. Leaving returns AXIOM to its normal layout.",[
      {label:"Keep studying",run:clearFocusDialog},
      {label:"Leave session",run:endFocusSession}
    ]);
  };
  function endFocusSession(){
    if(!FOCUS.active)return;
    focusClockStop();
    FOCUS.active=false;clearFocusDialog();document.body.classList.remove("focus-session","focus-paused","lesson-focus-session","zen");
    var rail=document.getElementById("focusRail");if(rail)rail.remove();var overlay=document.getElementById("focusOverlay");if(overlay)overlay.remove();
    if(FOCUS.wake)try{FOCUS.wake.release()}catch(e){}
    if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(function(){});
    focusStatus("");toast("Focus session ended");
  }
  function pauseFocus(message){
    if(!FOCUS.active||FOCUS.paused)return;FOCUS.paused=true;focusStatus("Interrupted — resume to continue");
    focusDialog("Session paused",message,[
      {label:"Return to full screen",run:function(){requestFullScreen().then(function(ok){if(!ok)focusStatus("Choose Continue in focus layout to resume")})}},
      {label:"Continue in focus layout",run:function(){FOCUS.paused=false;clearFocusDialog();focusStatus("Focus layout is on")}},
      {label:"Leave session",run:askLeaveFocus}
    ]);
  }
  window.zenToggle=function(){if(FOCUS.active)askLeaveFocus();else startFocusSession()};
  document.addEventListener("fullscreenchange",function(){if(FOCUS.active&&FOCUS.everFullScreen&&!document.fullscreenElement)pauseFocus("Full screen ended. You can try again or continue with AXIOM’s focused layout.")});
  document.addEventListener("visibilitychange",function(){if(!FOCUS.active)return;if(document.hidden){FOCUS.interrupted=true;FOCUS.hiddenClockWasPaused=FOCUS.clockPaused;FOCUS.clockPaused=true;focusClockPaint();return}if(FOCUS.interrupted){FOCUS.interrupted=false;if(!FOCUS.hiddenClockWasPaused)FOCUS.clockPaused=false;FOCUS.hiddenClockWasPaused=false;focusClockPaint();pauseFocus("You switched away from AXIOM. The session is still here; resume when ready.")}});

  var oldGo=go;go=function(path){
    if(FOCUS.active){var dest=routeHash(path);if(dest!==FOCUS.pinnedHash){focusStatus("This session stays on its current page. Choose Leave session to navigate.");return}}
    return oldGo(path)
  };
  window.addEventListener("hashchange",function(){
    if(!FOCUS.active)return;
    if(location.hash!==FOCUS.pinnedHash){history.replaceState(null,"",FOCUS.pinnedHash);if(typeof router==="function")router();focusStatus("This session stays on its current page. Choose Leave session to navigate.")}
  },true);
  document.addEventListener("click",function(e){
    if(!FOCUS.active)return;var a=e.target&&e.target.closest&&e.target.closest('a[href^="#/"]');
    if(a&&routeHash(a.getAttribute("href"))!==FOCUS.pinnedHash){e.preventDefault();e.stopImmediatePropagation();focusStatus("Choose Leave session before opening another page")}
  },true);

  /* Save one result per question so review navigation never scores an answer twice. */
  window.previousQuestion=function(){if(!RUN||RUN.i<=0)return;RUN.i--;drawQuestion();window.scrollTo({top:0,behavior:"smooth"})};
  function addPreviousButton(){var nav=document.getElementById("nextrow");if(!nav||!RUN||RUN.i<=0||nav.querySelector("[data-previous-question]"))return;nav.insertAdjacentHTML("afterbegin",'<button class="btn ghost prev-question" data-previous-question type="button" onclick="previousQuestion()">← Previous</button>')}
  var oldDrawQuestion=drawQuestion;drawQuestion=function(){
    oldDrawQuestion.apply(this,arguments);var R=RUN;if(!R||!R.items||!document.querySelector(".q-card .q-q"))return;
    R._pfAnswers=R._pfAnswers||[];var saved=R._pfAnswers[R.i],it=R.items[R.i];
    if(saved){
      R.answered=true;R.picked=saved.picked;
      if(it.t==="mc")document.querySelectorAll(".q-card .opt").forEach(function(b,i){b.disabled=true;if(i===it.a)b.classList.add("correct");if(i===saved.picked&&!saved.ok)b.classList.add("wrong")});
      else{var input=document.getElementById("nin");if(input){input.value=saved.value||"";input.disabled=true}var check=document.querySelector(".numin .btn");if(check)check.disabled=true}
      var ex=document.getElementById("exbox");if(ex)ex.innerHTML='<div class="explain '+(saved.ok?"ok":"no")+'"><div class="v">'+(saved.ok?"Correct! ✓":"Not quite — answer: "+esc(String(saved.correctText)))+'</div>'+esc(it.s||"")+'</div>';
      var nav=document.getElementById("nextrow");if(nav)nav.innerHTML=(R.i>0?'<button class="btn ghost prev-question" data-previous-question type="button" onclick="previousQuestion()">← Previous</button>':'<span></span>')+'<button class="btn pri" type="button" onclick="nextQ()">'+(R.i>=R.items.length-1&&!R.endless?"See results →":"Next question →")+'</button>';
    }else addPreviousButton();
    if(/^#\/(practice|quiz)\//.test(location.hash)){
      var head=document.querySelector(".q-head");if(head&&!head.querySelector("[data-start-focus]"))head.insertAdjacentHTML("beforeend",'<button class="btn sm ghost q-focus" data-start-focus type="button" onclick="startFocusSession()">⛶ Focus mode</button>');
    }
  };
  var oldFinishQ=finishQ;finishQ=function(ok,it,correctText){
    var R=RUN;if(R&&R.items&&R.i>=0){R._pfAnswers=R._pfAnswers||[];R._pfAnswers[R.i]={ok:!!ok,picked:R.picked,value:(document.getElementById("nin")||{}).value||"",correctText:correctText}}
    oldFinishQ.apply(this,arguments);addPreviousButton();
  };

  (function addStyles(){var s=document.createElement("style");s.textContent=`
.platform-panel{margin:18px 0 24px;padding:22px 24px}.platform-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;flex-wrap:wrap}.platform-head h2{font-family:var(--disp);margin:5px 0 7px;font-size:25px}.platform-head p{color:var(--ink2);max-width:680px;margin:0}.platform-focus-launch{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(120deg,color-mix(in srgb,var(--blue) 8%,var(--paper)),color-mix(in srgb,var(--violet) 7%,var(--paper)))}.focus-length-label{font-size:12px;font-weight:800;color:var(--ink2)}.platform-focus-launch select{height:42px;padding:0 11px;border:1px solid var(--line);border-radius:11px;background:var(--paper);color:var(--ink);font:700 14px var(--ui)}.platform-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0 12px}.platform-tabs .tog[aria-pressed="true"]{border-color:var(--blue);color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,var(--paper))}.pf-how{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pf-how>div{padding:14px 16px;border:1px solid var(--line);background:var(--soft);border-radius:14px}.pf-how b{display:block}.pf-how p{color:var(--ink2);margin:5px 0 7px;font-size:14px}.pf-how a{font-size:13px;font-weight:700;color:var(--blue)}.platform-install-row{display:flex;align-items:center;gap:12px;min-height:42px;margin-top:12px}.platform-install-row [hidden]{display:none}.focus-limit{border-top:1px solid var(--line);padding-top:13px;margin-top:14px;color:var(--ink2);font-size:13px;line-height:1.55}.focus-limit b{color:var(--ink)}
body.focus-session{background:radial-gradient(ellipse at 12% 8%,color-mix(in srgb,var(--blue) 11%,transparent),transparent 34%),radial-gradient(ellipse at 90% 90%,color-mix(in srgb,var(--violet) 9%,transparent),transparent 33%),var(--bg)}body.focus-session .side,body.focus-session .topbar,body.focus-session .tabbar,body.focus-session .q-focus,body.focus-session #axiBuddy{display:none!important}body.focus-session .shell{grid-template-columns:1fr!important;width:100%;min-height:100dvh}body.focus-session .mainc{width:100%;height:100dvh;overflow-y:auto}body.focus-session #app.view{width:100%;max-width:none;min-height:100dvh;margin:0;padding:82px clamp(18px,4vw,64px) 48px}body.focus-session .q-wrap{width:min(100%,1180px);max-width:1180px;margin:0 auto}body.focus-session .q-head{padding-top:4px}body.focus-session #pomoPill{display:none!important}
body.focus-session.lesson-focus-session #app.view{max-width:none;padding:54px 0 0}body.focus-session.lesson-focus-session .player{height:calc(100dvh - 54px)}body.focus-session .player .lesson-close,body.focus-session .player .lesson-reader-toggle,body.focus-session .player .lesson-focus,body.focus-session .lesson-reader-actions{display:none!important}
.platform-world-actions{display:flex;align-items:center;gap:6px;flex:0 0 auto}.platform-world-actions .btn{white-space:nowrap;min-height:34px;padding:0 10px}.platform-guide{position:fixed;inset:0;z-index:220;display:grid;place-items:center;padding:18px;background:rgba(5,8,18,.72);backdrop-filter:blur(12px);overflow:auto}.platform-guide-card{position:relative;width:min(760px,100%);max-height:calc(100dvh - 36px);overflow:auto;padding:26px;border:1px solid var(--line);border-radius:22px;background:var(--paper);box-shadow:var(--sh);color:var(--ink)}.platform-guide-close{position:absolute;right:16px;top:14px;border:0;background:transparent;color:var(--ink);font-size:28px;cursor:pointer}.platform-guide-card h2{font-family:var(--disp);margin:7px 0}.platform-guide-intro{color:var(--ink2);max-width:650px}.platform-guide-card .platform-tabs{padding-right:30px}.platform-guide-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:16px}
#focusRail{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:150;display:flex;align-items:center;gap:9px;padding:7px 9px 7px 14px;border:1px solid color-mix(in srgb,var(--blue) 24%,var(--line));border-radius:999px;background:color-mix(in srgb,var(--paper) 88%,transparent);backdrop-filter:blur(18px) saturate(1.25);box-shadow:0 12px 40px color-mix(in srgb,var(--blue) 12%,transparent),var(--sh);color:var(--ink);font-size:12px;white-space:nowrap;animation:focus-rail-in .28s ease-out both}#focusRail .btn{min-height:32px;padding:0 11px;border-radius:999px;font-size:12px}.focus-live{display:inline-flex;align-items:center;gap:8px;font-weight:850}.focus-live i{width:8px;height:8px;border-radius:50%;background:var(--grn);box-shadow:0 0 0 4px color-mix(in srgb,var(--grn) 16%,transparent);animation:focus-pulse 2s ease-in-out infinite}.focus-clock{font:800 13px var(--mono);font-variant-numeric:tabular-nums;padding:6px 9px;border-radius:999px;background:color-mix(in srgb,var(--blue) 10%,var(--paper));color:var(--blue)}#focusStatus{color:var(--ink2);max-width:min(34vw,360px);overflow:hidden;text-overflow:ellipsis}@keyframes focus-rail-in{from{opacity:0;transform:translate(-50%,-8px)}to{opacity:1;transform:translate(-50%,0)}}@keyframes focus-pulse{50%{box-shadow:0 0 0 7px color-mix(in srgb,var(--grn) 5%,transparent)}}
#focusOverlay[hidden]{display:none}#focusOverlay{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(10px)}.focus-dialog{width:min(100%,500px);padding:26px;border:1px solid var(--line);border-radius:22px;background:var(--paper);box-shadow:var(--sh);text-align:center}.focus-dialog h2{font-family:var(--disp);margin:8px 0}.focus-dialog p{color:var(--ink2);line-height:1.55}.focus-dialog-actions{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:18px}.q-focus{margin-left:auto}.prev-question{margin-right:auto}
@media(max-width:700px){.platform-panel{padding:18px 16px}.pf-how{grid-template-columns:1fr}.platform-focus-launch{width:100%}.platform-focus-launch select{flex:1}.platform-focus-launch .btn{width:100%}body.focus-session #app.view{padding:70px 14px 28px}#focusRail{gap:5px;max-width:calc(100vw - 14px);padding:6px 7px;font-size:11px}#focusRail .btn{padding:0 8px;font-size:11px}.focus-live{gap:5px}.focus-clock{padding:5px 6px;font-size:12px}#focusStatus{display:none}.q-focus{padding:0 9px}.platform-world-actions{order:4;margin-left:auto}.platform-world-actions .btn{padding:0 8px;font-size:11px}.platform-guide-card{padding:22px 17px}}
@media(max-width:390px){#focusRail{gap:4px}.focus-live{display:none}#focusRail .btn{padding:0 6px}}
@media(prefers-reduced-motion:reduce){#focusRail,#focusRail *{scroll-behavior:auto;animation:none!important;transition:none!important}}
`;
    document.head.appendChild(s)})();
})();
