/* =====================================================================
   AXIOM NEXUS — bigger, deeper, textbook-quality lessons
   Content files (nx-deep-*.js) register material with nxDeep(key, …)
   and simulations with nxVis(key, [ids]). Before the first page is
   drawn, this file weaves them into the lessons themselves, so every
   existing feature (paged player, reader, Listen, Axilotti's memory,
   the Textbook) sees the longer lessons:
   · "Going deeper" — more explanation in plain words
   · a worked example, a real-life connection and the misconception to
     avoid
   · "See it in action" — an interactive illustration
   · "Check your understanding" — a retrieval question with feedback
   Every lesson in every subject also gets a "Key terms" page built from
   its own bold words and the sentences that define them.
   Long sections are written in English; in Russian and Uzbek a short
   note says so (headings, buttons and the rest stay translated).
   ===================================================================== */
var NXDEEP={},NXVMAP={},NXUVMAP={};
/* nxDeep(key, entry) — entry fields (all optional):
     h, p        first "going deeper" section: heading + blocks
     sec         [[heading, [blocks…]], …] further textbook sections
     ex          [title, html] or [[title, html], …] worked examples
     life, trap  a real-life connection and the misconception to avoid
     sum         summary bullets;  think  open questions to reflect on
     q / qs      [question, [4 choices], answer index, explanation] (one or many)
   A block is plain text (becomes a paragraph) or ready HTML from the
   helpers below; the block "@vis" marks where the simulations go.
   Calling nxDeep again for the same key adds to the entry. */
function nxDeep(key,o){var D=NXDEEP[key];if(!D){NXDEEP[key]=o;return}
  ["sec","more","qs","sum","think"].forEach(function(k){if(o[k])D[k]=(D[k]||[]).concat(o[k])});
  if(o.ex){var a=D.ex?(Array.isArray(D.ex[0])?D.ex:[D.ex]):[];D.ex=a.concat(Array.isArray(o.ex[0])?o.ex:[o.ex])}
  if(o.q){D.qs=(D.qs||[]).concat(Array.isArray(o.q[0])?o.q:[o.q])}
  ["h","p","life","trap"].forEach(function(k){if(o[k]&&!D[k])D[k]=o[k]})}
function nxVis(key,ids){NXVMAP[key]=(NXVMAP[key]||[]).concat(ids)}
function nxUnitVis(uid,ids,every){NXUVMAP[uid]={ids:ids,every:!!every}}
function nxL(o,lg){return o==null?"":typeof o==="object"&&!Array.isArray(o)?(o[lg]||o.en||""):String(o)}
/* block helpers for content files */
function nxEg(t,b){return '<div class="eg nxd-ex"><div class="lab">'+("Worked example"+(t?" · "+t:"")).toUpperCase()+'</div>'+b+'</div>'}
function nxKey(b){return '<div class="tip nxd-key"><b>Key idea.</b> '+b+'</div>'}
function nxLife(b,lab){return '<div class="note nxd-life"><b>'+(lab||"In real life.")+'</b> '+b+'</div>'}
function nxMyth(b,lab){return '<div class="trap nxd-myth"><b>'+(lab||"Common misconception.")+'</b> '+b+'</div>'}
function nxDef(t,b){return '<div class="note nxd-def"><b>'+t+'</b> — '+b+'</div>'}
function nxF(s){return '<div class="fbox">'+s+'</div>'}
function nxUl(a){return '<ul class="nxd-ul">'+a.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>'}
function nxOl(a){return '<ol class="nxd-ol">'+a.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ol>'}
function nxTab(hd,rows,cap){return '<div class="nxd-tabfig">'+(cap?'<div class="nxd-cap">'+cap+'</div>':'')+'<table class="nxd-tab"><thead><tr>'+hd.map(function(x){return '<th>'+x+'</th>'}).join("")+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>'}
function nxQuote(t,who){return '<blockquote class="nxd-quote">'+t+(who?'<cite>'+who+'</cite>':'')+'</blockquote>'}
function nxCode(src){return '<pre class="code q-noTr nxfig">'+String(src).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+'</pre>'}
/* questions may use a few inline tags (code, bold, sub/superscripts); everything else stays escaped */
function nxQs(x){return esc(x).replace(/&lt;(\/?)(code|b|i|em|strong|sub|sup)&gt;/g,"<$1$2>")}
function nxQ(q,ch,a,s){return QCH("en",nxQs(q),ch.map(function(c){return nxQs(c)}),a,s)}
function nxDeepHTML(D,V,lg,lid){var h="<!--nxd-->",note=lg!=="en"?'<p class="nxd nxd-lang">'+ic("globe")+' '+(lg==="ru"?"Этот раздел пока на английском — переводы скоро будут.":"Bu boʻlim hozircha ingliz tilida — tarjimalar tez orada.")+'</p>':"",H=function(en,ru,uz){return lg==="ru"?ru:lg==="uz"?uz:en},
    vdone=false,first=true,
    vis=function(){if(vdone||!V||!V.length)return "";vdone=true;return V.map(function(id,i){var m=/^([a-z0-9]+)(?:#(\d+))?$/.exec(id)||[0,id];return '<h3>'+H("See it in action","Посмотри в действии","Amalda koʻr")+(V.length>1?" · "+(i+1):"")+'</h3><div class="nxv nxv-fig" data-v="'+m[1]+'"'+(m[2]?' data-p="'+m[2]+'"':'')+'></div>'}).join("")},
    block=function(x){if(x==="@vis")return vis();var v=nxL(x,lg);return /^\s*</.test(v)?v:'<p class="nxd">'+v+'</p>'},
    section=function(head,blocks){var r='<h3>'+esc(nxL(head,lg))+'</h3>'+(first?note:"")+blocks.map(block).join("");first=false;return r},
    hasTok=function(){var all=[].concat(D&&D.p||[]);((D&&D.sec)||[]).concat((D&&D.more)||[]).forEach(function(sc){all=all.concat(sc[1]||[])});return all.indexOf("@vis")>-1};
  if(D){var tok=hasTok();
    if(D.p&&D.p.length)h+=section(D.h||H("Going deeper","Глубже","Chuqurroq"),D.p);
    if(D.ex){var exs=Array.isArray(D.ex[0])?D.ex:[D.ex];h+=exs.map(function(e){return nxEg(esc(nxL(e[0],lg)),nxL(e[1],lg))}).join("")}
    if(D.life)h+=nxLife(nxL(D.life,lg),H("In real life.","В жизни.","Hayotda."));
    if(D.trap)h+=nxMyth(nxL(D.trap,lg),H("Common misconception.","Частое заблуждение.","Keng tarqalgan xato."));
    (D.sec||[]).concat(D.more||[]).forEach(function(sc,i){h+=section(sc[0],sc[1]);if(i===0&&!tok)h+=vis()});
    if(D.sum&&D.sum.length)h+='<h3>'+H("Summary","Итоги","Xulosa")+'</h3>'+(first?note:"")+'<ul class="nxd-sum">'+D.sum.map(function(x){return '<li>'+nxL(x,lg)+'</li>'}).join("")+'</ul>';
    if(D.think&&D.think.length)h+='<h3>'+H("Think it through","Подумай","Oʻylab koʻr")+'</h3><ol class="nxd-think">'+D.think.map(function(x){return '<li>'+nxL(x,lg)+'</li>'}).join("")+'</ol>'}
  h+=vis();
  var Q=D?[].concat(D.q?(Array.isArray(D.q[0])?D.q:[D.q]):[]).concat(D.qs||[]):[];
  if(Q.length)h+='<h3>'+H("Check your understanding","Проверь себя","Oʻzingni tekshir")+'</h3>'+Q.map(function(q){return QCH("en",esc(q[0]),q[1].map(function(c){return esc(c)}),q[2],nxExpl(q))}).join("");
  return h}
/* short explanations (“90 − 37.”) finish with the answer they lead to */
function nxExpl(q){var e=String(q[3]||""),a=String((q[1]||[])[q[2]]||"");if(a&&e.length<32&&e.indexOf(a)<0)e=e.replace(/[.\s]+$/,"")+" → "+a;return e}
function nxWords(h){return String(h||"").replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length}
function nxApplyDeep(){var n=0;
  function grow(l,key,uid,lg1){var D=NXDEEP[key],V=(NXVMAP[key]||[]).slice(),UV=NXUVMAP[uid];if(UV&&(UV.every||l===UV.first))UV.ids.forEach(function(x){if(V.indexOf(x)<0)V.push(x)});if(!D&&!V.length)return;
    var add=0;if(l.h&&typeof l.h==="object"){["en","ru","uz"].forEach(function(lg){if(typeof l.h[lg]==="string"&&l.h[lg].indexOf("<!--nxd-->")<0){var x=nxDeepHTML(D,V,lg,l.id);l.h[lg]+=x;if(lg==="en")add=nxWords(x)}})}
    else if(typeof l.h==="string"&&l.h.indexOf("<!--nxd-->")<0){var y=nxDeepHTML(D,V,lg1||"en",l.id);l.h+=y;add=nxWords(y)}
    l.mins=Math.round((l.mins||8)+add/170+V.length*1.5);n++}
  for(var r in QRAW)QRAW[r].forEach(function(u){if(NXUVMAP[u.id])NXUVMAP[u.id].first=u.lessons[0];u.lessons.forEach(function(l){grow(l,u.id+"/"+l.id,u.id)})});
  (typeof MATH_UNITS!=="undefined"?MATH_UNITS:[]).forEach(function(u){if(NXUVMAP[u.id])NXUVMAP[u.id].first=u.lessons[0];u.lessons.forEach(function(l){grow(l,u.id+"/"+l.id,u.id,"en")})});
  try{qRealmsRelang()}catch(e){try{QCACHE={};LPC={}}catch(x){}}return n}

/* ---------------- fuller pages ----------------
   Many original sections are a single short paragraph, which made a
   page feel like two or three lines. Short neighbouring sections now
   share a page (each keeps its heading) until the page is full. */
(function(){if(typeof lpBuild!=="function")return;var _lb=lpBuild;lpBuild=function(l,u){var key=u.id+"/"+l.id,had=!!LPC[key],r=_lb.apply(this,arguments);if(had||!r||r._nxm)return r;r._nxm=1;
  var out=[],lim=LPW();r.pages.forEach(function(p){var last=out[out.length-1];
    if(last&&last.kind==="read"&&p.kind==="read"&&!p.cont&&typeof last.w==="number"&&typeof p.w==="number"&&last.w+p.w+.7<=lim&&last.t!==p.t&&!/^(key terms|ключевые термины|asosiy atamalar|summary|итоги|xulosa|see it in action|посмотри в действии|amalda koʻr)/i.test(p.t)&&!/^(see it in action|посмотри в действии|amalda koʻr)/i.test(last.t)){
      last.html.push('<h3 class="pg-sub">'+esc(p.t)+'</h3>');last.html=last.html.concat(p.html);last.w+=p.w+.7;(last.subs=last.subs||[]).push(p.t)}else out.push(p)});
  r.pages=out;return r}})();

/* ---------------- every lesson gets a "Key terms" page ---------------- */
function nxTerms(html){var t=document.createElement("template");t.innerHTML=String(html||"");var seen={},used={},out=[],CUE=/^[^.]{0,40}?\b(is|are|was|means?|refers? to|is called|are called|measures?|describes?|tells you|happens when)\b|^\s*(=|—|:|\()/i;
  t.content.querySelectorAll("p,li,.tip,.fbox,dd,.nxd-def").forEach(function(n){if(n.closest(".qc,.eg,.nxd-lang,.tb-terms,.nxk,.nxd-sum,.nxd-think"))return;
    n.querySelectorAll("b,strong").forEach(function(b){var term=b.textContent.trim().replace(/[.:,;]+$/,""),tl=term.toLowerCase();if(term.length<3||term.length>40||/[?!=<>]/.test(term)||/^(key idea|trap|tip|example|in real life|common misconception|note|careful|important|remember|why|how)\b/i.test(term)||/^[\d−-]/.test(term)||seen[tl])return;
      var sent=(n.textContent||"").replace(/\s+/g," ").trim(),parts=sent.replace(/([.!?])\s+(?=[A-ZА-ЯЁ"“(])/g,"$1\u0001").split("\u0001"),best=null;
      parts.forEach(function(x){var i=x.toLowerCase().indexOf(tl);if(i<0||best)return;var after=x.slice(i+term.length);if(i<=30&&CUE.test(after))best=x});
      if(!best||best.length<term.length+15||best.length>240||used[best])return;seen[tl]=1;used[best]=1;out.push([term,best])})});
  return out.slice(0,8)}
(function(){if(typeof viewLesson!=="function")return;var _vlT=viewLesson;viewLesson=function(a,uid,lid){var r=_vlT.apply(this,arguments);try{if(LP&&LP.seq&&!LP._nxt){LP._nxt=1;var T2=nxTerms(LP.l.h);if(T2.length>=3&&!LP.seq.some(function(p){return p.kind==="terms"||p.u==="nxterms"||/^(key terms|ключевые термины|asosiy atamalar)/i.test(p.t||"")})){var ri=LP.seq.length-1;
      LP.seq.splice(ri,0,{kind:"read",cont:true,u:"nxterms",t:T3("Key terms","Ключевые термины","Asosiy atamalar"),html:['<p class="muted">'+T3("Every term below appears in this lesson. Cover the right side and explain each one out loud — then check.","Каждый термин ниже встречается в уроке. Закрой правую часть и объясни каждый вслух — потом проверь.","Quyidagi har bir atama shu darsda uchraydi. Oʻng tomonni yopib, har birini ovoz chiqarib tushuntir — keyin tekshir.")+'</p><dl class="nxk">'+T2.map(function(x){return '<div><dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd></div>'}).join("")+'</dl>']});
      var seg=el("plSeg");if(seg)seg.innerHTML=LP.seq.map(function(){return "<i></i>"}).join("");lpShow(0)}}}catch(e){console.error(e)}return r}})();

/* ---------------- the lesson cover: textbook entry and what's inside ---------------- */
(function(){if(typeof lpShow!=="function")return;var _ls=lpShow;lpShow=function(dir){var r=_ls.apply(this,arguments);try{var P=LP,pg=P&&P.seq[P.i],st=el("plStage");if(pg&&pg.kind==="cover"&&st&&!st.querySelector(".nx-cv-x")){var cv=st.querySelector(".pg.cover");if(!cv)return r;
    var cl=cv.querySelector(".cv-list");if(cl){var subs=[];P.b.pages.forEach(function(p){if(p.kind==="read"&&!p.cont){[p.t].concat(p.subs||[]).forEach(function(t){if(subs.indexOf(t)<0)subs.push(t)})}});var more=subs.length>12?subs.length-11:0;cl.innerHTML='<b>'+T3("In this lesson you will learn","В этом уроке ты узнаешь","Bu darsda oʻrganasan")+'</b>'+subs.slice(0,more?11:12).map(function(t,i){return '<div class="cv-i"><span>'+(i+1)+'</span>'+esc(t)+'</div>'}).join("")+(more?'<div class="cv-i cv-more"><span>+'+more+'</span>'+T3("more sections","ещё разделов","yana boʻlim")+'</div>':'')}
    var html=P.l.h,nv=(html.match(/class="nxv /g)||[]).length,nd=/<p class="nxd"/.test(html),nq=(html.match(/class="qc qch"/g)||[]).length,realm=qRealmOf(P.u.id)||"math";
    cv.insertAdjacentHTML("beforeend",'<div class="nx-cv-x">'+(nv?'<span>'+ic("sparkles")+nv+' '+T3(nv>1?"interactive illustrations":"interactive illustration",nv>1?"интерактивные иллюстрации":"интерактивная иллюстрация","interaktiv rasm")+'</span>':'')+'<a class="btn sm" href="#/textbook/'+realm+'/'+P.u.id+'/'+P.l.id+'">'+ic("book")+T3("Read it as a textbook","Читать как учебник","Darslik sifatida oʻqish")+'</a></div>')}}catch(e){}return r}})();

/* ---------------- formula boxes ----------------
   Many lessons separate several formulas in one box with runs of spaces,
   which browsers collapse into a single space, so the formulas ran
   together. Each part becomes its own unbreakable segment with a gap. */
function nxFbox(f){if(f.__fs)return;f.__fs=1;var kids=[].slice.call(f.childNodes);if(!kids.some(function(n){return n.nodeType===3&&/ {3,}/.test(n.nodeValue)}))return;
  var segs=[[]];kids.forEach(function(n){if(n.nodeType===3){n.nodeValue.split(/ {3,}/).forEach(function(p,i){if(i>0)segs.push([]);if(p.trim())segs[segs.length-1].push(document.createTextNode(p.trim()))})}else segs[segs.length-1].push(n)});
  f.textContent="";segs.forEach(function(sg){if(!sg.length)return;var sp=document.createElement("span");sp.className="fseg";sg.forEach(function(n){sp.appendChild(n)});f.appendChild(sp)})}
fastObserve(function(n){if(!n.querySelectorAll)return;if(n.matches&&n.matches(".fbox"))nxFbox(n);n.querySelectorAll(".fbox").forEach(nxFbox)});
