/* =====================================================================
   AXIOM NEXUS — content enrichment pass (runs once, after all lessons load)
   1. Formula boxes: runs of 4+ spaces mean "new line" (as AXFB already
      does for biochemistry) — now applied to every subject, so boxes such
      as "v = d / t        d = v · t" no longer run together.
   2. Practice: every "Try it" check written inside a lesson is added to
      its unit's practice set (English and Russian paired by position;
      Uzbek uses the English text, as the lessons do).
   3. Flashcards: every two-column "terms" table in a lesson becomes cards
      for its unit (no duplicates, at most 60 per unit).
   ===================================================================== */
(function(){
var REALMS=Object.keys(QRAW);
function langs(l){var h=l.h;return h&&typeof h==="object"?h:null}
/* 1 — formula boxes */
var FB=/(<div class="fbox[^"]*">)([\s\S]*?)(<\/div>)/g;
function fixFb(s){return typeof s!=="string"?s:s.replace(FB,function(m,a,b,c){return / {4,}/.test(b)?a+b.replace(/ {4,}/g,"<br>")+c:m})}
REALMS.forEach(function(r){QRAW[r].forEach(function(u){u.lessons.forEach(function(l){if(typeof l.h==="string")l.h=fixFb(l.h);else if(l.h)["en","ru","uz"].forEach(function(k){if(typeof l.h[k]==="string")l.h[k]=fixFb(l.h[k])})})})});
try{(MATH_UNITS||[]).forEach(function(u){(u.lessons||[]).forEach(function(l){if(typeof l.h==="string")l.h=fixFb(l.h);else if(l.h)["en","ru","uz"].forEach(function(k){if(typeof l.h[k]==="string")l.h[k]=fixFb(l.h[k])})})})}catch(e){}
/* helpers */
function dec(s){return String(s).replace(/<sup>(.*?)<\/sup>/g,"^$1").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}
var CH=/<div class="qc qch" data-a="(\d+)"><div class="qc-q"><span class="qc-lab">[^<]*<\/span> ([\s\S]*?)<\/div><div class="qch-opts">([\s\S]*?)<\/div><div class="qch-out" data-s="([^"]*)"><\/div><\/div>/g,BT=/<button onclick="qchPick\(this,\d+\)">[A-D]\) ([\s\S]*?)<\/button>/g;
function checks(s){var out=[],m;if(typeof s!=="string")return out;CH.lastIndex=0;while((m=CH.exec(s))){var c=[],b;BT.lastIndex=0;while((b=BT.exec(m[3])))c.push(dec(b[1]));out.push({a:+m[1],q:dec(m[2]),c:c,s:dec(m[4])})}return out}
var CAP=/<div class="nxd-cap">([^<]*)<\/div><table class="nxd-tab"><thead><tr><th>[^<]*<\/th><th>[^<]*<\/th><\/tr><\/thead><tbody>([\s\S]*?)<\/tbody>/g,ROW=/<tr><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g,TERMCAP=/term|glossar|vocab|key word|word bank|словар|термин|ключев/i;
function terms(s){var out=[],m;if(typeof s!=="string")return out;CAP.lastIndex=0;while((m=CAP.exec(s))){if(!TERMCAP.test(m[1]))continue;var r;ROW.lastIndex=0;while((r=ROW.exec(m[2])))out.push([dec(r[1]),dec(r[2])])}return out}
function tri3(en,ru){return tri(en,ru||en,en)}
var added={prac:0,cards:0};
REALMS.forEach(function(r){QRAW[r].forEach(function(u){if(!u.lessons||!u.lessons.length)return;u.prac=u.prac||[];u.cards=u.cards||[];
  var seenQ={},seenT={};u.prac.forEach(function(p){try{seenQ[dec(typeof p.q==="object"?p.q.en:p.q).toLowerCase()]=1}catch(e){}});u.cards.forEach(function(c){try{seenT[dec(typeof c.f==="object"?c.f.en:c.f).toLowerCase()]=1}catch(e){}});
  var nCards=u.cards.length;
  u.lessons.forEach(function(l){var h=langs(l),en=h?h.en:l.h,ru=h?h.ru:null,E=checks(en),R=checks(ru),
      /* pair Russian with English only when the alignment is certain: one check each, or identical answer keys throughout */
      pair=R.length===E.length&&E.length>0&&(E.length===1?R[0].c.length===E[0].c.length:E.every(function(e,i){return R[i].a===e.a&&R[i].c.length===e.c.length}));
    E.forEach(function(e,i){if(e.c.length<2||e.a>=e.c.length)return;var k=e.q.toLowerCase();if(seenQ[k])return;seenQ[k]=1;var x=pair?R[i]:null;
      if(x&&x.a!==e.a){var c2=x.c.slice(),tmp=c2[e.a];c2[e.a]=c2[x.a];c2[x.a]=tmp;x={a:e.a,q:x.q,c:c2,s:x.s}}
      var item=QM(tri3(e.q,x&&x.q),e.c.map(function(c,j){return tri3(c,x&&x.c[j])}),e.a,tri3(e.s,x&&x.s));item.src="lesson";item.lid=l.id;if(!x)item.enOnly=1;u.prac.push(item);added.prac++});
    var TE=terms(en),TR=terms(ru),tp=TE.length===TR.length;
    TE.forEach(function(t,i){if(nCards>=60)return;var k=t[0].toLowerCase();if(!t[0]||!t[1]||seenT[k])return;seenT[k]=1;var y=tp?TR[i]:null;u.cards.push(QCARD(tri3(t[0],y&&y[0]),tri3(t[1],y&&y[1])));nCards++;added.cards++})})})});
window.NXENRICH=added;
/* Russian learners don't get untranslated questions; Uzbek lessons are English text with an Uzbek summary, so English practice matches them */
if(typeof qRealmUnits==="function"){var _qru=qRealmUnits;qRealmUnits=function(r){var res=_qru.apply(this,arguments);try{if(res&&!res.__enf&&typeof LANG==="function"&&LANG()==="ru"&&r!=="math"){res.forEach(function(u){if(u&&u.prac)u.prac=u.prac.filter(function(p){return !p.enOnly})});res.__enf=1}}catch(e){}return res}}
try{QCACHE={};LPC={}}catch(e){}
/* dictionary and course map belong to psychology: keep the sidebar and brand on that world */
["psydict","psypath"].forEach(function(k){var R=UROUTES[k];if(!R)return;var f=R[0];R[0]=function(a,p){try{if(typeof qUse==="function")qUse("psych")}catch(e){}return f(a,p)}});
})();
