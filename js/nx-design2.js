/* =====================================================================
   AXIOM NEXUS — design pass 2
   · Flashcards rebuilt: progress bar and counters, cards you miss come
     back at the end of the deck (you finish when you know every card),
     keyboard (Space flips, ← again, → knew it), shuffle, a results screen
     with "practise the missed cards", EN/RU/UZ labels, and a proper flip.
   · Calmer world-page buttons: the main action stays large, the rest
     become a tidy row of smaller buttons.
   ===================================================================== */
(function(){
function txt(v){return v&&typeof v==="object"?T(v):String(v==null?"":v)}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
window.viewCards=function(a,uid,only){var u=findUnit(uid);if(!u)return go("/units");
  var cards=(only||u.cards||[]).slice();DECK={u:u,all:u.cards||[],cards:cards,queue:cards.map(function(_,i){return i}),i:0,flipped:false,known:0,again:0,missed:{},first:{},total:cards.length};
  a.innerHTML='<div class="crumb"><a href="#/">'+T3("Home","Главная","Bosh sahifa")+'</a> › <a href="#/unit/'+uid+'">'+esc(txt(u.title))+'</a> › '+T3("Flashcards","Карточки","Kartochkalar")+'</div><div class="fc2" id="deckwrap"></div>';
  drawCard()};
window.drawCard=function(){var D=DECK,w=el("deckwrap");if(!D||!w)return;
  if(!D.total){w.innerHTML='<div class="fc2-empty">'+T3("This unit has no flashcards yet.","В этом разделе пока нет карточек.","Bu boʻlimda hali kartochka yoʻq.")+'</div>';return}
  if(!D.queue.length){var miss=Object.keys(D.missed).length,pct=Math.round((D.total-miss)/D.total*100);
    w.innerHTML='<div class="fc2-done"><div class="fc2-ring" style="--p:'+pct+'"><b>'+pct+'%</b><small>'+T3("first try","с первого раза","birinchi urinishda")+'</small></div><h2>'+(miss?T3("Deck finished","Колода пройдена","Toʻplam tugadi"):T3("Perfect deck!","Идеально!","Mukammal!"))+'</h2>'+
      '<p>'+T3("You knew ","Ты знал(а) ","Bilganing: ")+(D.total-miss)+' / '+D.total+T3(" cards on the first try."," карточек с первого раза."," ta kartochka birinchi urinishda.")+'</p><div class="fc2-row">'+
      (miss?'<button class="btn pri" id="fcMiss">'+ic("repeat")+T3("Practise the ","Повторить ","Qayta mashq: ")+miss+T3(" missed cards"," пропущенных","ta xato")+'</button>':'')+
      '<button class="btn" id="fcAgain">'+ic("dice")+T3("Shuffle all again","Перемешать заново","Hammasini aralashtirish")+'</button><button class="btn ghost" onclick="go(\'/unit/'+D.u.id+'\')">'+T3("Back to unit","К разделу","Boʻlimga qaytish")+'</button></div></div>';
    if(!miss){try{addXp(10);toast(T3("Deck cleared! +10 XP","Колода пройдена! +10 XP","Toʻplam tugadi! +10 XP"))}catch(e){}}
    var mb=el("fcMiss");if(mb)mb.onclick=function(){var only=Object.keys(D.missed).map(function(k){return D.cards[+k]});viewCards(el("app")||w.parentNode,D.u.id,only)};
    el("fcAgain").onclick=function(){viewCards(el("app")||w.parentNode,D.u.id,shuffle((D.all||D.cards).slice()))};return}
  var idx=D.queue[0],c=D.cards[idx],done=D.total-new Set(D.queue).size,isAgain=!!D.missed[idx]&&D.first[idx];
  w.innerHTML='<div class="fc2-top"><span>'+T3("Card ","Карточка ","Kartochka ")+(done+1)+' / '+D.total+(isAgain?' · <em>'+T3("again","повтор","takror")+'</em>':'')+'</span><span class="fc2-k"><b class="ok">'+ic("check")+D.known+'</b><b class="no">'+ic("repeat")+D.again+'</b></span></div>'+
    '<div class="fc2-bar"><i style="width:'+Math.round(done/D.total*100)+'%"></i></div>'+
    '<div class="flip fc2-card" id="flip" tabindex="0" role="button" aria-label="'+esc(T3("Flip card","Перевернуть","Aylantirish"))+'"><div class="inner">'+
      '<div class="face front"><span class="tag">'+T3("Term","Термин","Atama")+'</span><div class="txt">'+esc(txt(c.f))+'</div><span class="fc2-hint">'+ic("eye")+T3("Tap or press Space to flip","Нажми или пробел, чтобы перевернуть","Aylantirish uchun bos yoki Space")+'</span></div>'+
      '<div class="face back"><span class="tag">'+T3("Meaning","Значение","Maʼnosi")+'</span><div class="txt">'+esc(txt(c.b))+'</div></div></div></div>'+
    '<div class="ctl fc2-ctl"><button class="btn warn" id="fcNo">'+ic("repeat")+T3("Again","Ещё раз","Yana")+' <kbd>←</kbd></button><button class="btn gd" id="fcYes">'+ic("check")+T3("I knew it","Знал(а)","Bilardim")+' <kbd>→</kbd></button></div>'+
    '<div class="fc2-foot"><button class="btn sm ghost" id="fcShuf">'+ic("dice")+T3("Shuffle","Перемешать","Aralashtirish")+'</button><span>'+T3("Cards you miss come back at the end.","Пропущенные карточки вернутся в конце.","Xato kartochkalar oxirida qaytadi.")+'</span></div>';
  var f=el("flip");f.onclick=flipCard;f.onkeydown=function(e){if(e.key===" "||e.key==="Enter"){e.preventDefault();flipCard()}};
  el("fcNo").onclick=function(){cardMark(false)};el("fcYes").onclick=function(){cardMark(true)};el("fcShuf").onclick=function(){var q=D.queue;D.queue=shuffle(q.slice());D.flipped=false;drawCard()}};
window.flipCard=function(){if(!DECK)return;DECK.flipped=!DECK.flipped;var f=el("flip");if(f)f.classList.toggle("flipped",DECK.flipped)};
window.cardMark=function(known){var D=DECK;if(!D||!D.queue.length)return;var idx=D.queue.shift();if(!(idx in D.first))D.first[idx]=known;
  if(known)D.known++;else{D.again++;D.missed[idx]=1;D.queue.push(idx)}D.flipped=false;drawCard()};
document.addEventListener("keydown",function(e){if(!el("deckwrap")||!el("flip")||/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||""))return;
  if(e.key===" "&&e.target===document.body){e.preventDefault();flipCard()}else if(e.key==="ArrowRight"){e.preventDefault();cardMark(true)}else if(e.key==="ArrowLeft"){e.preventDefault();cardMark(false)}});
/* practice sessions: at most 12 questions each, rotating through the unit's whole pool
   (hand-picked questions first, then the checks gathered from lessons) */
var CAP=12;
function rotKey(uid){return "axiom_prot_"+uid}
if(typeof startSet==="function"){var _ss2=startSet;window.startSet=startSet=function(uid,mode){var r=_ss2.apply(this,arguments);try{if(mode==="prac"&&RUN&&RUN.items&&RUN.items.length>CAP){var all=RUN.items,start=0;try{start=+(localStorage.getItem(rotKey(uid))||0)}catch(e){}
    var hand=all.filter(function(q){return q.src!=="lesson"}),les=all.filter(function(q){return q.src==="lesson"}),order=hand.concat(les),pick=[];start=start%order.length;
    for(var i=0;i<CAP;i++)pick.push(order[(start+i)%order.length]);try{localStorage.setItem(rotKey(uid),String((start+CAP)%order.length))}catch(e){}
    RUN.items=shuffle(pick);RUN.pool=all.length;if(typeof drawQuestion==="function"&&location.hash.indexOf("/practice/"+uid)>-1)drawQuestion()}}catch(e){console.error("practice cap",e)}return r}}
/* the practice landing tells the truth about session length */
if(typeof renderRun==="function"){var _rr2=renderRun;window.renderRun=renderRun=function(a,uid,mode){var r=_rr2.apply(this,arguments);try{if(mode==="prac"){var u=findUnit(uid),n=u&&u.prac?u.prac.length:0;if(n>CAP){var card=a.querySelector(".q-card");if(card){card.querySelectorAll("p").forEach(function(p){if(/\d+/.test(p.textContent)&&p.textContent.indexOf(String(n))>-1&&!p.querySelector("button")){p.textContent=T3(CAP+" questions per session, chosen from "+n+" — each session brings new ones.",CAP+" вопросов за занятие из "+n+" — каждый раз новые.","Har mashgʻulotda "+n+" tadan "+CAP+" ta savol — har safar yangilari.")}});
      var tw=document.createTreeWalker(card,NodeFilter.SHOW_TEXT),nd,mins=String(Math.max(5,Math.round(CAP*1.2)));while((nd=tw.nextNode())){if(/\d+\s*(min|мин|daq)/.test(nd.nodeValue))nd.nodeValue=nd.nodeValue.replace(/\d+(?=\s*(min|мин|daq))/,mins)}}}}}catch(e){}return r}}
var css=document.createElement("style");css.textContent=
'.fc2{max-width:640px;margin:8px auto 0}.fc2-top{display:flex;justify-content:space-between;align-items:center;font-weight:700;color:var(--ink2);margin-bottom:8px}.fc2-top em{color:var(--warn,#ff9f43);font-style:normal}'+
'.fc2-k{display:flex;gap:10px}.fc2-k b{display:inline-flex;align-items:center;gap:4px;font-size:13px;padding:3px 9px;border-radius:99px}.fc2-k .ic{width:13px;height:13px}.fc2-k .ok{background:color-mix(in srgb,var(--grn,#3fd68f) 16%,transparent);color:var(--grn,#3fd68f)}.fc2-k .no{background:color-mix(in srgb,#ff8a4d 16%,transparent);color:#ff8a4d}'+
'.fc2-bar{height:6px;border-radius:99px;background:color-mix(in srgb,var(--ink) 9%,transparent);overflow:hidden;margin-bottom:6px}.fc2-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--violet),var(--blue));transition:width .35s}'+
'.fc2-card{outline:none}.fc2-card .inner{min-height:300px}.fc2-card .face{padding:34px 28px;text-align:center}.fc2-card .face .txt{font-size:clamp(20px,3.4vw,28px);line-height:1.35;overflow-wrap:anywhere;max-height:100%;overflow:auto}'+
'.fc2-card .face.back{background:linear-gradient(160deg,color-mix(in srgb,var(--violet) 12%,var(--paper)),var(--paper));border-color:color-mix(in srgb,var(--violet) 35%,var(--line))}.fc2-card .face.back .txt{font-size:clamp(17px,2.6vw,21px);font-weight:500}'+
'.fc2-card .face .tag{position:absolute;top:16px;left:18px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2)}.fc2-hint{position:absolute;bottom:14px;left:0;right:0;display:flex;gap:6px;justify-content:center;align-items:center;font-size:12.5px;color:var(--ink2)}.fc2-hint .ic{width:14px;height:14px}'+
'.fc2-card:focus-visible .face{box-shadow:0 0 0 3px var(--violet)}.fc2-ctl{display:flex;gap:12px;justify-content:center}.fc2-ctl .btn{min-width:150px;justify-content:center}.fc2-ctl kbd{font-size:11px;opacity:.7;margin-left:4px;font-family:inherit}'+
'.fc2-foot{display:flex;gap:12px;align-items:center;justify-content:center;margin-top:12px;color:var(--ink2);font-size:13px;flex-wrap:wrap}'+
'.fc2-done{text-align:center;padding:30px 20px;border:1px solid var(--line);border-radius:24px;background:var(--paper)}.fc2-done h2{font-family:var(--disp);margin:14px 0 6px}.fc2-done p{color:var(--ink2);margin:0 0 18px}.fc2-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}'+
'.fc2-ring{width:132px;height:132px;margin:0 auto;border-radius:50%;display:grid;place-items:center;align-content:center;background:conic-gradient(var(--grn,#3fd68f) calc(var(--p)*1%),color-mix(in srgb,var(--ink) 10%,transparent) 0);position:relative}.fc2-ring:before{content:"";position:absolute;inset:10px;border-radius:50%;background:var(--paper)}.fc2-ring b,.fc2-ring small{position:relative}.fc2-ring b{font-size:28px;font-family:var(--disp)}.fc2-ring small{color:var(--ink2);font-size:11px}'+
'.fc2-empty{padding:40px;text-align:center;color:var(--ink2)}'+
'@media(max-width:600px){.fc2-card .inner{min-height:320px}.fc2-ctl .btn{min-width:0;flex:1}.fc2-ctl kbd{display:none}}'+
/* world page: one big action, the rest compact */
'.q-rh-txt .row{gap:8px}.q-rh-txt .row .btn:not(.pri){height:36px;padding:0 12px;font-size:13.5px}.q-rh-txt .row .btn:not(.pri) .ic{width:15px;height:15px}';
document.head.appendChild(css);
})();
