/* =====================================================================
   AXIOM · automatic translation of lesson text that exists only in English
   When the interface is Russian or Uzbek and a lesson page still contains
   English paragraphs, they are translated with the best engine available:
     1. Claude (inside Claude, or on Vercel with ANTHROPIC_API_KEY)
     2. Chrome's built-in on-device translator (Russian)
     3. the on-device model, if the student has switched it on
   Results are cached on this device. "Show original" switches back.
   With no engine, the page stays in English with the usual note.
   ===================================================================== */
(function(){
var SEL="p,li,h1,h2,h3,h4,td,th,figcaption,dd,dt,blockquote,.lab,.qc-q,.explain,.nxd-cap,.eg-steps li>div,.qch-opts button>span:last-child,summary";
var SKIP=".nxv,pre,code,.code,.fbox,.q-noTr,[translate=no],.axtr-bar,.nxd-lang,svg,math,.katex";
var NAME={ru:"Russian",uz:"Uzbek (Latin script; write oʻ and gʻ with the ʻ sign)"};
var TXT={ru:{done:"Переведено автоматически",orig:"Показать оригинал",back:"Показать перевод",busy:"Перевожу страницу…",fail:"Не удалось перевести — показан английский текст."},
         uz:{done:"Avtomatik tarjima qilindi",orig:"Aslini koʻrsatish",back:"Tarjimani koʻrsatish",busy:"Sahifa tarjima qilinmoqda…",fail:"Tarjima qilib boʻlmadi — inglizcha matn koʻrsatildi."}};
function ui(){var l=(window.AXLANG&&AXLANG.ui)?AXLANG.ui():(typeof LANG==="function"?LANG():"en");return l==="ru"||l==="uz"?l:null}
function isEn(t){t=t.replace(/\s+/g," ").trim();if((t.match(/[A-Za-z]/g)||[]).length<12)return false;return window.axDetectLang?axDetectLang(t)==="en":/\b(the|and|is|of)\b/i.test(t)}

/* cache */
var CK="axtr2",cache={};try{cache=JSON.parse(localStorage.getItem(CK)||"{}")}catch(e){cache={}}
function h(s){var x=5381;for(var i=0;i<s.length;i++)x=((x<<5)+x+s.charCodeAt(i))|0;return (x>>>0).toString(36)+s.length}
function save(){try{var s=JSON.stringify(cache);if(s.length>2000000){cache={};s="{}"}localStorage.setItem(CK,s)}catch(e){}}

/* engines */
var chromeTr={};
function engine(l){
  if(typeof UAI!=="undefined"&&(UAI.mode==="claude"||UAI.mode==="api"))return "ai";
  if(window.Translator&&l==="ru"&&!engRealm())return "chrome";
  if(typeof UAI!=="undefined"&&UAI.mode==="local"&&window.NXL&&NXL.state==="ready")return "ai";
  return null}
function engRealm(){var r=typeof QCUR!=="undefined"?QCUR:"";var u=(typeof LP!=="undefined"&&LP&&LP.u&&LP.u.id)||"";return r==="english"||r==="ielts"||/^(rw-|ie-)/.test(u)}
function askAI(list,l){
  var extra=engRealm()?" This is a lesson about the English language itself: keep every example sentence, every quoted phrase (in quotation marks), and every English word being studied exactly in English. Translate only the explanations around them.":"";
  var prompt="Translate each HTML fragment below from English into "+NAME[l]+" for a learning app used by high-school students. Keep every HTML tag and attribute exactly as it is and translate only the visible text. Do not change numbers, units, chemical formulas, mathematical expressions, code, or the names of people and places. Use clear, natural, friendly language."+extra+" Reply with ONLY a JSON array of "+list.length+" strings, in the same order.\n\n"+JSON.stringify(list);
  var turns=[{role:"user",content:prompt}];
  var p=UAI.mode==="claude"?UAI.sample(turns,{modelTier:"quick",cache:true}).then(function(r){return r.text}):uaiAsk(turns,{max:4000});
  return p.then(function(t){var m=/\[[\s\S]*\]/.exec(t||"");var a=m?JSON.parse(m[0]):null;if(!Array.isArray(a)||a.length!==list.length)throw new Error("bad translation");return a})}
function chromeFor(l){if(chromeTr[l])return chromeTr[l];chromeTr[l]=Translator.availability({sourceLanguage:"en",targetLanguage:l}).then(function(a){if(a==="unavailable")throw new Error("unavailable");return Translator.create({sourceLanguage:"en",targetLanguage:l})});return chromeTr[l]}
function translateChrome(blocks,l){return chromeFor(l).then(function(t){
  return blocks.reduce(function(p,b){return p.then(function(){var tw=document.createTreeWalker(b,NodeFilter.SHOW_TEXT),n,ns=[];while(n=tw.nextNode())if(/[A-Za-z]{2}/.test(n.nodeValue))ns.push(n);
    return ns.reduce(function(q,n){return q.then(function(){var k=l+"|t|"+h(n.nodeValue);if(cache[k]){n.nodeValue=cache[k];return}return t.translate(n.nodeValue).then(function(r){cache[k]=r;n.nodeValue=r})})},Promise.resolve())})},Promise.resolve())})}

/* the page */
var busy=false,stage=null;
function blocksIn(root){var all=[].slice.call(root.querySelectorAll(SEL)),out=[];
  all.forEach(function(e){if(e.closest(SKIP)||e.hasAttribute("data-axtr"))return;if(e.querySelector(SEL))return;if(isEn(e.textContent))out.push(e)});return out}
function bar(root,l,state){var b=root.querySelector(".axtr-bar");if(!b){b=document.createElement("div");b.className="axtr-bar";root.insertBefore(b,root.firstChild)}
  var T=TXT[l];if(state==="busy"){b.innerHTML='<span class="axtr-dot"></span>'+T.busy;return}
  if(state==="fail"){b.innerHTML=T.fail;return}
  b.innerHTML='<span>🌐 '+T.done+'</span><button type="button" class="axtr-tg">'+T.orig+'</button>';
  b.querySelector(".axtr-tg").onclick=function(){var showOrig=!root.classList.contains("axtr-orig");root.classList.toggle("axtr-orig",showOrig);
    root.querySelectorAll("[data-axtr]").forEach(function(e){if(e.__axo==null)return;var cur=e.innerHTML;e.innerHTML=e.__axalt||cur;e.__axalt=cur});
    this.textContent=showOrig?T.back:T.orig}}
function run(){var l=ui();if(!l||busy)return;stage=document.getElementById("plStage");if(!stage)return;var pg=stage.querySelector(".pg")||stage;
  var bl=blocksIn(pg);if(!bl.length)return;var eng=engine(l);if(!eng)return;
  busy=true;bar(pg,l,"busy");
  var todo=[],html=bl.map(function(e){return e.innerHTML.trim()});
  bl.forEach(function(e,i){e.setAttribute("data-axtr","1");e.__axo=html[i];var k=l+"|"+h(html[i]);if(cache[k]){e.__axalt=html[i];e.innerHTML=cache[k]}else todo.push(i)});
  var p;
  if(!todo.length)p=Promise.resolve();
  else if(eng==="chrome")p=translateChrome(todo.map(function(i){return bl[i]}),l).then(function(){todo.forEach(function(i){bl[i].__axalt=html[i];cache[l+"|"+h(html[i])]=bl[i].innerHTML})});
  else{var batches=[],cur=[],len=0;todo.forEach(function(i){if(cur.length&&(len+html[i].length>5000||cur.length>=30)){batches.push(cur);cur=[];len=0}cur.push(i);len+=html[i].length});if(cur.length)batches.push(cur);
    p=batches.reduce(function(q,b){return q.then(function(){return askAI(b.map(function(i){return html[i]}),l).then(function(a){b.forEach(function(i,j){if(!bl[i].isConnected)return;bl[i].__axalt=html[i];bl[i].innerHTML=a[j];cache[l+"|"+h(html[i])]=a[j]})})})},Promise.resolve())}
  p.then(function(){save();pg.querySelectorAll(".nxd-lang").forEach(function(n){n.style.display="none"});bar(pg,l,"done")},function(e){console.warn("translate:",e&&e.message);bl.forEach(function(e){e.removeAttribute("data-axtr")});bar(pg,l,"fail")})
   .then(function(){busy=false})}
var t=null;function later(){clearTimeout(t);t=setTimeout(run,250)}
function start(){new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var n=ms[i].target;if(n&&n.closest&&n.closest("#plStage")&&!(n.closest(".axtr-bar"))){later();return}}}).observe(document.body,{childList:true,subtree:true});later()}
if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
window.axTranslateNow=run;
})();
