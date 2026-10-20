/* =====================================================================
   AXIOM NEXUS — Python playground
   Real Python 3 (Pyodide) running in a background worker, so a stuck
   loop can always be stopped without freezing the page. Downloaded
   once (about 10 MB) the first time someone presses Run, then cached
   by the browser. Every Python code block in lessons and the Textbook
   gets a Run button; the Python world's menu gets a Playground link.
   Program input for input() is typed in advance, one value per line.
   ===================================================================== */
var NXPY_URL="https://cdn.jsdelivr.net/pyodide/v0.29.5/full/";
var NXPY={w:null,ready:false,run:0,busy:false,t0:0,tm:0};
function nxPyWorker(){if(NXPY.w)return NXPY.w;
  var src='importScripts("'+NXPY_URL+'pyodide.js");var py=null,cur=0,lines=[];'+
   'async function boot(){if(py)return py;py=await loadPyodide({indexURL:"'+NXPY_URL+'"});'+
   'var dec=new TextDecoder();'+
   'py.setStdout({write:function(b){postMessage({id:cur,t:"out",s:dec.decode(b)});return b.length}});'+
   'py.setStderr({write:function(b){postMessage({id:cur,t:"err",s:dec.decode(b)});return b.length}});'+
   'py.setStdin({stdin:function(){var l=lines.length?lines.shift():undefined;if(l!==undefined)postMessage({id:cur,t:"echo",s:l+"\\n"});return l}});return py}'+
   'onmessage=async function(e){var d=e.data;cur=d.id;lines=String(d.stdin||"").split("\\n");if(lines.length&&lines[lines.length-1]==="")lines.pop();'+
   'try{postMessage({id:cur,t:"st",s:py?"run":"load"});await boot();postMessage({id:cur,t:"st",s:"run"});'+
   'try{await py.loadPackagesFromImports(d.code)}catch(x){}'+
   'await py.runPythonAsync(d.code);postMessage({id:cur,t:"done"})}'+
   'catch(err){postMessage({id:cur,t:"err",s:String(err&&err.message||err)});postMessage({id:cur,t:"done",fail:1})}}';
  NXPY.w=new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})));NXPY.w.onmessage=nxPyMsg;
  NXPY.w.onerror=function(e){var o=el("nxpyOut");if(o){var sp=document.createElement("span");sp.className="e";sp.textContent=T3("Python couldn't start. Check your internet connection and try again.","Не удалось запустить Python. Проверь подключение к интернету и попробуй снова.","Python ishga tushmadi. Internet aloqasini tekshirib, qayta urinib koʻr.")+"\n";o.appendChild(sp)}NXPY.busy=false;NXPY.w=null;nxPyBtns()};
  return NXPY.w}
/* keep only the part of a traceback that refers to the learner's code */
function nxPyClean(s,code){var L=String(s).split("\n"),i=-1;for(var k=0;k<L.length;k++)if(L[k].indexOf('"<exec>"')>-1){i=k;break}
  if(i<0)return String(s).trim();var src=String(code||"").split("\n"),out=["Traceback (most recent call last):"];
  L.slice(i).forEach(function(x){if(!x.trim())return;var m=/File "<exec>", line (\d+)/.exec(x);out.push(x.replace('File "<exec>"','File "main.py"'));if(m&&src[+m[1]-1]!=null)out.push("    "+src[+m[1]-1].trim())});
  var r=out.join("\n").trim();if(/EOFError/.test(r))r+="\n\n"+T3("Hint: this program uses input(). Type the values under “Program input”, one per line.","Подсказка: программа использует input(). Введи значения в поле «Ввод», по одному в строке.","Maslahat: dastur input() ishlatadi. Qiymatlarni «kiritish» maydoniga har qatorga bittadan yoz.");return r}
function nxPyBtns(){var r=el("nxpyRun"),s=el("nxpyStop");if(r)r.disabled=NXPY.busy;if(s)s.disabled=!NXPY.busy}
function nxPyMsg(e){var d=e.data;if(d.id!==NXPY.run)return;var o=el("nxpyOut"),st=el("nxpySt");if(!o||!st)return;
  if(d.t==="st"){st.textContent=d.s==="load"?T3("Loading Python… (about 10 MB the first time, then cached)","Загружаю Python… (около 10 МБ в первый раз, потом из кэша)","Python yuklanmoqda… (birinchi marta ~10 MB, keyin keshdan)"):T3("Running…","Выполняется…","Bajarilmoqda…");if(d.s==="run")NXPY.ready=true;return}
  if(d.t==="out"||d.t==="err"||d.t==="echo"){if(NXPY.len>200000)return;var txt=d.t==="err"&&/Traceback|Error/.test(d.s)?nxPyClean(d.s,NXPY.code)+"\n":d.s;NXPY.len+=txt.length;
    if(NXPY.len>200000)txt+="\n… "+T3("output truncated","вывод обрезан","chiqish qisqartirildi")+"\n";
    var last=o.lastChild,cls=d.t==="out"?"":d.t==="err"?"e":"i";if(last&&last.nodeType===1&&last.className===cls)last.textContent+=txt;else{var sp=document.createElement("span");sp.className=cls;sp.textContent=txt;o.appendChild(sp)}
    if(!NXPY.sc){NXPY.sc=1;requestAnimationFrame(function(){NXPY.sc=0;o.scrollTop=o.scrollHeight})}return}
  if(d.t==="done"){NXPY.busy=false;clearTimeout(NXPY.tm);st.textContent=(d.fail?T3("Stopped with an error — read the last line first","Остановлено с ошибкой — читай сначала последнюю строку","Xato bilan toʻxtadi — avval oxirgi qatorni oʻqi"):T3("Finished","Готово","Tugadi"))+" · "+((Date.now()-NXPY.t0)/1000).toFixed(2)+" s";
    if(!o.textContent)o.textContent=T3("(no output — add print() to see results)","(нет вывода — добавь print(), чтобы увидеть результат)","(chiqish yoʻq — natijani koʻrish uchun print() qoʻsh)");nxPyBtns();if(!d.fail)try{NX.emit("python",1)}catch(x){}}}
function nxPyRun(){if(NXPY.busy)return;var c=el("nxpyCode"),inp=el("nxpyIn"),o=el("nxpyOut");if(!c||!o)return;o.textContent="";NXPY.len=0;NXPY.code=c.value;NXPY.run++;NXPY.busy=true;NXPY.t0=Date.now();nxPyBtns();
  clearTimeout(NXPY.tm);NXPY.tm=setTimeout(function(){var st=el("nxpySt");if(NXPY.busy&&st&&NXPY.ready)st.textContent=T3("Still running… if it's stuck in a loop, press Stop","Всё ещё выполняется… если застряло в цикле, нажми «Стоп»","Hali bajarilmoqda… siklda qolib ketgan boʻlsa, «Toʻxtat»ni bos")},8000);
  nxPyWorker().postMessage({id:NXPY.run,code:c.value,stdin:inp?inp.value:""})}
function nxPyStop(){if(NXPY.w){NXPY.w.terminate();NXPY.w=null;NXPY.ready=false}NXPY.busy=false;NXPY.run++;clearTimeout(NXPY.tm);var st=el("nxpySt");if(st)st.textContent=T3("Stopped. (Python will reload on the next run.)","Остановлено. (Python перезагрузится при следующем запуске.)","Toʻxtatildi. (Keyingi ishga tushirishda Python qayta yuklanadi.)");nxPyBtns()}
function nxPyOpen(code){var old=document.querySelector(".modal.nxpy-m");if(old)old.remove();
  var m=modal('<div class="nxpy"><div class="nxpy-h">'+ic("terminal")+'<div><b>'+T3("Python playground","Песочница Python","Python maydonchasi")+'</b><small>'+T3("Real Python 3, running right in your browser","Настоящий Python 3 прямо в браузере","Brauzeringizda ishlaydigan haqiqiy Python 3")+'</small></div><button class="tb-btn nxpy-x" data-close aria-label="'+T3("Close","Закрыть","Yopish")+'">'+ic("x")+'</button></div>'+
   '<textarea id="nxpyCode" class="nxpy-code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="'+T3("Python code","Код на Python","Python kodi")+'"></textarea>'+
   '<details class="nxpy-in"><summary>'+T3("Program input for input() — one value per line","Ввод для input() — по одному значению в строке","input() uchun kiritish — har qatorga bitta qiymat")+'</summary><textarea id="nxpyIn" rows="3" spellcheck="false" placeholder="'+T3("One value per line","По одному значению в строке","Har qatorga bitta qiymat")+'"></textarea></details>'+
   '<div class="nxpy-bar"><button class="btn pri" id="nxpyRun">'+ic("play")+'<span>'+T3("Run","Запустить","Ishga tushir")+'</span></button><button class="btn ghost" id="nxpyStop" disabled>'+ic("x")+'<span>'+T3("Stop","Стоп","Toʻxtat")+'</span></button><button class="btn ghost" id="nxpyReset">'+T3("Reset","Сброс","Asl holiga")+'</button><span id="nxpySt" class="nxpy-st">'+T3("Ctrl + Enter runs the code","Ctrl + Enter — запуск","Ctrl + Enter — ishga tushirish")+'</span></div>'+
   '<pre id="nxpyOut" class="nxpy-out" aria-live="polite"></pre></div>',"nxpy-m");
  m.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-close]"))m.remove()});
  var ta=el("nxpyCode"),orig=code||'name = input("Your name: ")\nprint(f"Salom, {name}! Welcome to Python.")\nfor i in range(1, 4):\n    print(i, "×", 7, "=", i * 7)';ta.value=orig;
  if(/input\s*\(/.test(orig)){var dd=m.querySelector(".nxpy-in");dd.open=true;el("nxpyIn").value=code?"":"Aziza"}
  ta.addEventListener("keydown",function(e){if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();var s=ta.selectionStart,en=ta.selectionEnd;ta.value=ta.value.slice(0,s)+"    "+ta.value.slice(en);ta.selectionStart=ta.selectionEnd=s+4}
    else if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();nxPyRun()}
    else if(e.key==="Enter"){var s2=ta.selectionStart,before=ta.value.slice(0,s2),line=before.slice(before.lastIndexOf("\n")+1),ind=(line.match(/^\s*/)||[""])[0];if(/:\s*$/.test(line))ind+="    ";if(ind){e.preventDefault();ta.value=before+"\n"+ind+ta.value.slice(ta.selectionEnd);ta.selectionStart=ta.selectionEnd=s2+1+ind.length}}});
  el("nxpyRun").onclick=nxPyRun;el("nxpyStop").onclick=nxPyStop;el("nxpyReset").onclick=function(){ta.value=orig;el("nxpyOut").textContent="";var st=el("nxpySt");if(st)st.textContent=""};
  nxPyBtns();setTimeout(function(){try{ta.focus()}catch(e){}},60);return m}

/* Run buttons on Python code blocks (Python world only) */
function nxPyLike(t){t=String(t||"");return /\b(print|def|import|for|while|if|input|range|len|return)\b/.test(t)&&!/^\s*Traceback/.test(t)}
fastObserve(function(n){if(!n.querySelectorAll||document.body.getAttribute("data-realm")!=="python")return;var L=[].slice.call(n.querySelectorAll("pre.code"));if(n.matches&&n.matches("pre.code"))L.push(n);
  L.forEach(function(p){if(p.__py)return;p.__py=1;var src=p.textContent;if(!nxPyLike(src))return;p.classList.add("nxpy-has");var b=document.createElement("button");b.type="button";b.className="nxpy-run";b.innerHTML=ic("play")+'<span>'+T3("Run","Запустить","Ishga tushir")+'</span>';b.title=T3("Open this code in the Python playground","Открыть код в песочнице Python","Kodni Python maydonchasida ochish");
    b.onclick=function(e){e.preventDefault();e.stopPropagation();nxPyOpen(src.replace(/\s+$/,""))};p.appendChild(b)})});

/* a Playground link in the Python world's menu */
(function(){var _ni=navInit;navInit=function(){_ni.apply(this,arguments);try{if(QCUR!=="python")return;var sn=el("snav");if(!sn||sn.querySelector(".nxpy-nav"))return;var tb=sn.querySelector('[data-q="/textbook/python"]');
  var h='<a href="javascript:void(0)" class="nxpy-nav" onclick="nxPyOpen();return false">'+ic("terminal")+'<span>'+T3("Python playground","Песочница Python","Python maydonchasi")+'</span></a>';if(tb)tb.insertAdjacentHTML("afterend",h)}catch(e){}}})();
