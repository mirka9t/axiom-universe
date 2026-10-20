/* =====================================================================
   AXIOM QUEST — the living world behind every page
   A painted, animated landscape that changes with each subject:
   castles, Samarkand domes and minarets, a crystal observatory, a
   library citadel, the House of Wisdom, floating islands with
   waterfalls, a stone portal ring — and creatures: flying axolotls,
   pterosaurs, a long-necked dinosaur walking the horizon, flying
   books, owls, butterflies and lanterns. Stars, shooting stars and
   fireflies are drawn on one light canvas.
   Calm on lesson pages, full on the hub. Respects reduced motion and
   the "World" setting (full · calm · still).
   ===================================================================== */
var QW=(function(){
  if(!S.qworld)S.qworld="full";
  var root=null,cur=null,mode="content",cv=null,cx=null,stars=[],flies=[],shoot=null,raf=0,lastT=0,running=true;
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var R=Math.random;function rr(a,b){return a+R()*(b-a)}function ri(a,b){return Math.round(rr(a,b))}
  function f1(n){return Math.round(n*10)/10}

  /* ---------------- building kit (viewBox 1600 × 900, ground ≈ 760) ---------------- */
  function wins(x,y0,y1,w,cols){var s="",ww=Math.min(w*0.34,8),wh=Math.min(w*0.5,12),dy=Math.max(20,wh*2.1),gx=Math.min(w*0.9,22);for(var y=y0;y<y1-10;y+=dy){for(var c=0;c<cols;c++){if(R()<.35)continue;var wx=x+(c-(cols-1)/2)*gx-ww/2;s+='<rect class="qw-win" x="'+f1(wx)+'" y="'+f1(y)+'" width="'+f1(ww)+'" height="'+f1(wh)+'" rx="'+f1(ww/2)+'" style="animation-delay:-'+f1(rr(0,9))+'s"/>'}}return s}
  function flag(x,y,h){return '<path class="qw-pole" d="M'+f1(x)+' '+f1(y)+'v-'+h+'"/><path class="qw-flag" d="M'+f1(x)+' '+f1(y-h)+'q8 -3 16 1 q-8 4 -16 9z" style="transform-origin:'+f1(x)+'px '+f1(y-h)+'px;animation-delay:-'+f1(rr(0,3))+'s"/>'}
  function spire(x,b,w,h){var top=b-h;return '<g><rect x="'+f1(x-w/2)+'" y="'+f1(top)+'" width="'+f1(w)+'" height="'+f1(h)+'"/><polygon points="'+f1(x-w/2-w*.2)+','+f1(top)+' '+f1(x)+','+f1(top-w*1.7)+' '+f1(x+w/2+w*.2)+','+f1(top)+'"/>'+flag(x,top-w*1.7,16)+wins(x,top+10,b,w*.42,w>40?2:1)+'</g>'}
  function keep(x,b,w,h){var top=b-h,s='<g><rect x="'+f1(x-w/2)+'" y="'+f1(top)+'" width="'+f1(w)+'" height="'+f1(h)+'"/>',n=Math.max(3,Math.round(w/12)),cw=w/(n*2-1);for(var i=0;i<n;i++)s+='<rect x="'+f1(x-w/2+i*2*cw)+'" y="'+f1(top-cw*1.1)+'" width="'+f1(cw)+'" height="'+f1(cw*1.15)+'"/>';return s+wins(x,top+12,b,w*.3,Math.max(1,Math.round(w/34)))+'</g>'}
  function dome(x,b,w,dh){var top=b-dh;var d='M'+f1(x-w/2)+' '+f1(top)+'C'+f1(x-w/2)+' '+f1(top-w*.56)+' '+f1(x-w*.07)+' '+f1(top-w*.64)+' '+f1(x)+' '+f1(top-w*1.02)+'C'+f1(x+w*.07)+' '+f1(top-w*.64)+' '+f1(x+w/2)+' '+f1(top-w*.56)+' '+f1(x+w/2)+' '+f1(top)+'Z',ribs="";
    for(var k=1;k<6;k++){var fx=x-w/2+w*k/6;ribs+='<path class="qw-rib" d="M'+f1(x)+' '+f1(top-w*1.0)+'Q'+f1(fx+(fx-x)*.25)+' '+f1(top-w*.42)+' '+f1(fx)+' '+f1(top)+'"/>'}
    return '<g><rect x="'+f1(x-w*.42)+'" y="'+f1(top)+'" width="'+f1(w*.84)+'" height="'+f1(dh)+'"/><rect class="qw-tile" x="'+f1(x-w*.42)+'" y="'+f1(top+4)+'" width="'+f1(w*.84)+'" height="5"/><path class="qw-dome" d="'+d+'"/>'+ribs+'<path class="qw-gold" d="M'+f1(x)+' '+f1(top-w*1.02)+'v-14"/><circle class="qw-goldf" cx="'+f1(x)+'" cy="'+f1(top-w*1.02-15)+'" r="3.4"/>'+wins(x,top+16,b,w*.2,3)+'</g>'}
  function minaret(x,b,w,h){var top=b-h;return '<g><polygon points="'+f1(x-w/2)+','+b+' '+f1(x-w*.36)+','+f1(top)+' '+f1(x+w*.36)+','+f1(top)+' '+f1(x+w/2)+','+b+'"/>'+
    [.25,.5,.75].map(function(p){return '<rect class="qw-tile" x="'+f1(x-w*.44+w*.08*p)+'" y="'+f1(b-h*p)+'" width="'+f1(w*.88-w*.16*p)+'" height="4"/>'}).join("")+
    '<rect x="'+f1(x-w*.62)+'" y="'+f1(top+h*.04)+'" width="'+f1(w*1.24)+'" height="6" rx="2"/><path class="qw-dome" d="M'+f1(x-w*.38)+' '+f1(top)+'Q'+f1(x)+' '+f1(top-w*1.4)+' '+f1(x+w*.38)+' '+f1(top)+'Z"/><rect class="qw-win" x="'+f1(x-2)+'" y="'+f1(top+h*.15)+'" width="4" height="9" rx="2" style="animation-delay:-'+f1(rr(0,8))+'s"/></g>'}
  function pishtaq(x,b,w,h){var top=b-h;var arch='M'+f1(x-w*.3)+' '+b+'V'+f1(b-h*.55)+'Q'+f1(x-w*.3)+' '+f1(b-h*.8)+' '+f1(x)+' '+f1(b-h*.9)+'Q'+f1(x+w*.3)+' '+f1(b-h*.8)+' '+f1(x+w*.3)+' '+f1(b-h*.55)+'V'+b+'Z';
    return '<g><rect x="'+f1(x-w/2)+'" y="'+f1(top)+'" width="'+f1(w)+'" height="'+h+'"/><rect class="qw-tile" x="'+f1(x-w/2+6)+'" y="'+f1(top+6)+'" width="'+f1(w-12)+'" height="6"/><path class="qw-arch" d="'+arch+'"/><path class="qw-archglow" d="'+arch+'"/>'+wins(x-w*.4,top+30,b,w*.16,1)+wins(x+w*.4,top+30,b,w*.16,1)+'</g>'}
  function temple(x,b,w,h){var s='<g><rect x="'+f1(x-w/2-14)+'" y="'+f1(b-10)+'" width="'+f1(w+28)+'" height="10"/><rect x="'+f1(x-w/2-7)+'" y="'+f1(b-18)+'" width="'+f1(w+14)+'" height="9"/>',n=6,cw=w/(n*2-1);
    for(var i=0;i<n;i++)s+='<rect x="'+f1(x-w/2+i*2*cw)+'" y="'+f1(b-h)+'" width="'+f1(cw)+'" height="'+f1(h-18)+'"/>';
    return s+'<rect x="'+f1(x-w/2-8)+'" y="'+f1(b-h-14)+'" width="'+f1(w+16)+'" height="15"/><polygon points="'+f1(x-w/2-12)+','+f1(b-h-14)+' '+f1(x)+','+f1(b-h-14-w*.28)+' '+f1(x+w/2+12)+','+f1(b-h-14)+'"/><circle class="qw-win" cx="'+f1(x)+'" cy="'+f1(b-h-14-w*.11)+'" r="5" style="animation-delay:-2s"/></g>'}
  function observatory(x,b,s){var w=120*s,h=90*s,top=b-h;return '<g><rect x="'+f1(x-w/2)+'" y="'+f1(top)+'" width="'+f1(w)+'" height="'+f1(h)+'"/><rect class="qw-tile" x="'+f1(x-w/2)+'" y="'+f1(top+8*s)+'" width="'+f1(w)+'" height="'+f1(6*s)+'"/><path class="qw-obs" d="M'+f1(x-w*.45)+' '+f1(top)+'A'+f1(w*.45)+' '+f1(w*.45)+' 0 0 1 '+f1(x+w*.45)+' '+f1(top)+'Z"/><rect class="qw-slit" x="'+f1(x-w*.06)+'" y="'+f1(top-w*.44)+'" width="'+f1(w*.12)+'" height="'+f1(w*.44)+'"/>'+
    '<g class="qw-scope" style="transform-origin:'+f1(x)+'px '+f1(top-w*.2)+'px"><rect class="qw-tube" x="'+f1(x-6*s)+'" y="'+f1(top-w*.2-70*s)+'" width="'+f1(12*s)+'" height="'+f1(78*s)+'" rx="'+f1(5*s)+'"/></g>'+wins(x,top+24*s,b,22*s,4)+'</g>'}
  function crystal(x,b,w,h,cls){return '<g class="qw-crys '+(cls||"")+'" style="animation-delay:-'+f1(rr(0,6))+'s"><polygon points="'+f1(x-w/2)+','+b+' '+f1(x-w/2)+','+f1(b-h*.78)+' '+f1(x)+','+f1(b-h)+' '+f1(x+w/2)+','+f1(b-h*.78)+' '+f1(x+w/2)+','+b+'"/><path d="M'+f1(x)+' '+f1(b-h)+'V'+b+'M'+f1(x-w/2)+' '+f1(b-h*.78)+'L'+f1(x)+' '+f1(b-h*.6)+'L'+f1(x+w/2)+' '+f1(b-h*.78)+'"/></g>'}
  function citadel(x,b,s){var o='<g>';o+=keep(x,b,150*s,260*s);o+=spire(x,b-260*s,46*s,120*s);o+=spire(x-110*s,b,52*s,300*s);o+=spire(x+110*s,b,52*s,280*s);o+=spire(x-190*s,b,36*s,170*s);o+=spire(x+185*s,b,38*s,190*s);
    o+='<path class="qw-bridge" d="M'+f1(x-84*s)+' '+f1(b-170*s)+'Q'+f1(x-60*s)+' '+f1(b-150*s)+' '+f1(x-75*s)+' '+f1(b-150*s)+'"/>';return o+'</g>'}
  function castle(x,b,s){var o='<g>';o+='<rect x="'+f1(x-150*s)+'" y="'+f1(b-90*s)+'" width="'+f1(300*s)+'" height="'+f1(90*s)+'"/>';for(var i=0;i<12;i++)o+='<rect x="'+f1(x-150*s+i*25.5*s)+'" y="'+f1(b-102*s)+'" width="'+f1(13*s)+'" height="'+f1(14*s)+'"/>';
    o+='<path class="qw-arch" d="M'+f1(x-24*s)+' '+b+'V'+f1(b-40*s)+'A'+f1(24*s)+' '+f1(24*s)+' 0 0 1 '+f1(x+24*s)+' '+f1(b-40*s)+'V'+b+'Z"/>';
    o+=keep(x-150*s,b,58*s,170*s)+keep(x+150*s,b,58*s,160*s)+keep(x,b-90*s,80*s,120*s)+spire(x,b-210*s,40*s,70*s)+spire(x-150*s,b-170*s,34*s,40*s)+spire(x+150*s,b-160*s,34*s,40*s);return o+'</g>'}
  function madrasa(x,b,s){return '<g>'+minaret(x-150*s,b,30*s,300*s)+minaret(x+150*s,b,30*s,300*s)+'<rect x="'+f1(x-140*s)+'" y="'+f1(b-120*s)+'" width="'+f1(280*s)+'" height="'+f1(120*s)+'"/>'+dome(x+70*s,b-120*s,110*s,40*s)+pishtaq(x-10*s,b,170*s,230*s)+'</g>'}
  function tree(x,b,s,cls){return '<g class="qw-tree '+(cls||"")+'"><rect x="'+f1(x-3*s)+'" y="'+f1(b-26*s)+'" width="'+f1(6*s)+'" height="'+f1(26*s)+'"/><circle class="qw-leaf" cx="'+f1(x)+'" cy="'+f1(b-36*s)+'" r="'+f1(18*s)+'"/><circle class="qw-leaf" cx="'+f1(x-12*s)+'" cy="'+f1(b-26*s)+'" r="'+f1(12*s)+'"/><circle class="qw-leaf" cx="'+f1(x+13*s)+'" cy="'+f1(b-27*s)+'" r="'+f1(13*s)+'"/></g>'}
  function ring(x,y,r){return '<g class="qw-ring"><circle class="qw-ringglow" cx="'+x+'" cy="'+y+'" r="'+f1(r*.78)+'"/><g class="qw-swirl" style="transform-origin:'+x+'px '+y+'px"><path d="M'+f1(x-r*.6)+' '+y+'A'+f1(r*.6)+' '+f1(r*.6)+' 0 0 1 '+f1(x+r*.6)+' '+y+'" /><path d="M'+f1(x+r*.4)+' '+y+'A'+f1(r*.4)+' '+f1(r*.4)+' 0 0 1 '+f1(x-r*.4)+' '+y+'"/></g><circle class="qw-stone" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'+[0,1,2,3,4,5,6,7].map(function(k){var a=k/8*Math.PI*2;return '<circle class="qw-rune" cx="'+f1(x+Math.cos(a)*r)+'" cy="'+f1(y+Math.sin(a)*r)+'" r="3" style="animation-delay:-'+k*.4+'s"/>'}).join("")+'</g>'}
  function island(x,y,w,top,fall){var d='M'+f1(x-w/2)+' '+y+'Q'+f1(x-w*.32)+' '+f1(y+w*.22)+' '+f1(x-w*.06)+' '+f1(y+w*.62)+'L'+f1(x)+' '+f1(y+w*.7)+'L'+f1(x+w*.08)+' '+f1(y+w*.5)+'Q'+f1(x+w*.34)+' '+f1(y+w*.2)+' '+f1(x+w/2)+' '+y+'Z';
    return '<g class="qw-bob" style="animation-duration:'+f1(rr(6,10))+'s;animation-delay:-'+f1(rr(0,8))+'s"><path class="qw-rock" d="'+d+'"/><ellipse class="qw-grass" cx="'+x+'" cy="'+y+'" rx="'+f1(w/2)+'" ry="'+f1(w*.07)+'"/>'+(fall?'<path class="qw-fall" d="M'+f1(x+w*.22)+' '+f1(y+4)+'v'+f1(w*.9)+'"/>':'')+(top||"")+'</g>'}
  function ridge(seed,y0,amp,cls,step){var r=rng(seed),d='M-20 900L-20 '+y0,x=-20;while(x<1640){x+=step*(.6+r()*.8);var y=y0-r()*amp;d+='L'+f1(x)+' '+f1(y)}return '<path class="'+cls+'" d="'+d+'L1640 900Z"/>'}
  /* the long-necked dinosaur that walks the horizon */
  function dino(y,s,dur,delay){return '<g class="qw-dinowalk" style="animation-duration:'+dur+'s;animation-delay:-'+delay+'s"><g transform="translate(0 '+y+') scale('+s+')"><g class="qw-dino">'+
    '<path d="M60 70 C40 72 18 80 0 96 C22 86 44 84 64 84Z"/><ellipse cx="96" cy="74" rx="44" ry="24"/><path class="qw-neck" d="M126 64 C140 40 146 10 150 -26 L162 -24 C160 12 152 46 138 72Z"/><ellipse class="qw-dhead" cx="160" cy="-28" rx="15" ry="8"/>'+
    '<rect class="qw-leg l1" x="70" y="88" width="13" height="30" rx="5"/><rect class="qw-leg l2" x="86" y="88" width="13" height="30" rx="5"/><rect class="qw-leg l1" x="112" y="86" width="13" height="32" rx="5"/><rect class="qw-leg l2" x="126" y="86" width="13" height="32" rx="5"/></g></g></g>'}

  /* ---------------- flying creatures (DOM, crisp at any size) ---------------- */
  var AXO='<svg viewBox="0 0 130 80" class="qa"><g class="qa-wing qa-w2"><path d="M70 30 C60 6 40 2 30 8 C44 14 54 22 62 34Z"/></g>'+
    '<g class="qa-tail"><path d="M40 44 C22 40 8 30 2 38 C10 46 22 56 42 54Z" fill="#ff9ec7"/><path d="M8 37 C16 33 26 36 36 42" stroke="#ffd3e6" stroke-width="2" fill="none" opacity=".7"/></g>'+
    '<ellipse cx="62" cy="48" rx="30" ry="13" fill="#ffb3d1"/><ellipse cx="64" cy="54" rx="18" ry="6" fill="#ffd3e6"/>'+
    '<rect x="48" y="56" width="6" height="10" rx="3" fill="#ff9ec7" class="qa-leg"/><rect x="72" y="56" width="6" height="10" rx="3" fill="#ff9ec7" class="qa-leg qa-leg2"/>'+
    '<g class="qa-gills"><ellipse cx="88" cy="22" rx="9" ry="3.5" transform="rotate(-60 88 22)" fill="#ff7ab6"/><ellipse cx="96" cy="20" rx="9" ry="3.5" transform="rotate(-85 96 20)" fill="#c58bff"/><ellipse cx="104" cy="22" rx="9" ry="3.5" transform="rotate(-110 104 22)" fill="#ff7ab6"/></g>'+
    '<ellipse cx="98" cy="40" rx="22" ry="18" fill="#ffc4dc"/><circle cx="106" cy="37" r="4.2" fill="#2b2340"/><circle cx="107.5" cy="35.5" r="1.4" fill="#fff"/><ellipse cx="104" cy="47" rx="5" ry="3" fill="#ff8fb8" opacity=".7"/><path d="M110 46 q4 3 8 0" stroke="#7a2a4a" stroke-width="2" fill="none" stroke-linecap="round"/>'+
    '<g class="qa-wing"><path d="M70 32 C58 4 34 -2 22 6 C38 12 52 22 60 36Z" fill="url(#qaWing)"/></g>'+
    '<defs><linearGradient id="qaWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset="1" stop-color="#9fd6ff" stop-opacity=".55"/></linearGradient></defs></svg>';
  var PTERO='<svg viewBox="0 0 160 70" class="qp"><g class="qp-body"><path d="M58 36 C70 30 92 30 104 34 L128 28 L112 38 C98 42 74 44 58 40Z"/><path d="M128 28 L150 22 L132 32Z"/><path d="M110 30 L118 18 L116 31Z"/></g><g class="qp-wing"><path d="M64 36 C50 14 24 6 2 10 C26 18 42 30 54 40Z M90 34 C96 12 118 4 140 6 C120 14 106 26 98 38Z"/></g></svg>';
  var BOOK='<svg viewBox="0 0 80 56" class="qb"><g class="qb-l"><path d="M40 30 L6 18 L8 46 L40 52Z"/><path class="qb-pg" d="M40 30 L12 21 L13 43 L40 48Z"/></g><g class="qb-r"><path d="M40 30 L74 18 L72 46 L40 52Z"/><path class="qb-pg" d="M40 30 L68 21 L67 43 L40 48Z"/></g></svg>';
  var OWL='<svg viewBox="0 0 110 70" class="qo"><g class="qo-wing"><path d="M50 34 C34 10 14 8 2 14 C18 20 30 30 42 42Z M60 34 C76 10 96 8 108 14 C92 20 80 30 68 42Z"/></g><ellipse cx="55" cy="40" rx="15" ry="18"/><circle cx="49" cy="32" r="4.6" class="qo-eye"/><circle cx="61" cy="32" r="4.6" class="qo-eye"/><path d="M42 22 L46 28 L50 24Z M68 22 L64 28 L60 24Z"/></svg>';
  var BFLY='<svg viewBox="0 0 60 50" class="qf"><g class="qf-l"><path d="M30 26 C18 4 2 6 4 20 C6 30 20 30 30 28Z M30 28 C20 32 10 44 18 46 C26 46 30 36 30 30Z"/></g><g class="qf-r"><path d="M30 26 C42 4 58 6 56 20 C54 30 40 30 30 28Z M30 28 C40 32 50 44 42 46 C34 46 30 36 30 30Z"/></g><rect x="28.6" y="18" width="2.8" height="22" rx="1.4" fill="#2b2340"/></svg>';
  var LANT='<svg viewBox="0 0 30 44" class="ql"><path d="M8 8h14l4 22a11 11 0 0 1-22 0z" fill="#ffb347"/><path d="M8 8h14l4 22a11 11 0 0 1-22 0z" fill="url(#qlG)"/><rect x="11" y="3" width="8" height="5" rx="2" fill="#7a3d12"/><defs><radialGradient id="qlG" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient></defs></svg>';
  var SHAPE=['<svg viewBox="0 0 60 60" class="qg"><polygon points="30,4 56,20 56,44 30,58 4,44 4,20"/><path d="M30 4V58M4 20L56 44M56 20L4 44"/></svg>','<svg viewBox="0 0 60 60" class="qg"><polygon points="30,4 56,52 4,52"/><path d="M30 4L30 36L4 52M30 36L56 52"/></svg>','<svg viewBox="0 0 60 60" class="qg"><rect x="10" y="10" width="40" height="40"/><path d="M10 10L22 2H58L50 10M50 10V50L58 42V2"/></svg>','<svg viewBox="0 0 60 60" class="qg"><circle cx="30" cy="30" r="24"/><ellipse cx="30" cy="30" rx="24" ry="9"/><ellipse cx="30" cy="30" rx="9" ry="24"/></svg>'];

  /* ---------------- the five scenes ---------------- */
  var SCN={
    hub:function(){return {far:ridge(11,600,120,"qw-m1",70)+ridge(12,660,90,"qw-m2",55),
      build:castle(250,762,.82)+crystal(470,760,34,170,"c1")+crystal(505,760,22,110,"c2")+madrasa(1090,762,.78)+temple(1420,760,170,110)+spire(700,760,40,190)+dome(800,760,90,46),
      isl:island(390,250,170,spire(390,250,26,60),1)+island(1240,190,220,ring(1240,118,62),1)+island(760,380,110,tree(760,380,1.1))+island(1500,330,120,keep(1500,330,40,46),0)+island(110,420,100,tree(110,420,.9),1),
      dino:dino(706,.62,140,30),fly:{axo:4,ptero:2,book:1,owl:0,bfly:0,lant:0,shape:0}}},
    math:function(){return {far:ridge(21,610,120,"qw-m1",64)+ridge(22,670,80,"qw-m2",50),
      build:crystal(160,760,40,220,"c1")+crystal(210,760,26,150,"c2")+crystal(270,760,30,120,"c1")+observatory(800,762,1.5)+crystal(1290,760,48,260,"c1")+crystal(1350,760,28,160,"c2")+crystal(1240,760,24,120,"c2")+spire(560,760,34,150)+spire(1040,760,36,170),
      isl:island(420,230,160,crystal(420,230,26,80,"c1"),1)+island(1150,200,200,crystal(1130,200,30,100,"c1")+crystal(1180,200,20,70,"c2"),1)+island(1480,380,110,observatory(1480,380,.35),0)+island(640,420,90,"",1),
      dino:dino(708,.6,150,60),fly:{axo:3,ptero:1,book:0,owl:0,bfly:0,lant:0,shape:5}}},
    english:function(){return {far:ridge(31,600,130,"qw-m1",70)+ridge(32,665,90,"qw-m2",56),
      build:citadel(800,762,1.25)+keep(330,760,90,150)+spire(330,610,40,90)+spire(1300,760,60,260)+keep(1420,760,80,120)+spire(150,760,36,180),
      isl:island(380,220,170,spire(380,220,30,70),1)+island(1260,240,190,keep(1260,240,60,60)+spire(1260,180,22,40),1)+island(560,400,90,tree(560,400,.9))+island(1520,420,90,"",1),
      dino:dino(708,.56,170,90),fly:{axo:3,ptero:1,book:6,owl:0,bfly:0,lant:3,shape:0}}},
    philo:function(){return {far:ridge(41,600,120,"qw-m1",68)+ridge(42,668,86,"qw-m2",54),
      build:temple(300,760,230,140)+madrasa(900,762,1)+dome(1340,760,120,60)+minaret(1450,760,26,230)+minaret(1230,760,26,210)+spire(560,760,30,120),
      isl:island(520,240,170,temple(520,240,90,50),1)+island(1260,200,200,ring(1260,130,58),1)+island(160,380,110,minaret(160,380,14,90))+island(1500,400,100,tree(1500,400,.9),1),
      dino:dino(708,.6,150,10),fly:{axo:3,ptero:1,book:0,owl:3,bfly:0,lant:5,shape:0}}},
    psych:function(){return {far:ridge(51,620,100,"qw-m1",80)+ridge(52,680,70,"qw-m2",60),
      build:tree(200,760,2.4,"big")+tree(320,760,1.8)+keep(800,760,110,140)+spire(800,620,60,130)+dome(980,760,110,50)+tree(1180,760,2.2,"big")+tree(1360,760,1.6)+tree(1480,760,2.6,"big"),
      isl:island(360,230,190,tree(330,230,1.3,"big")+tree(400,230,1,""),1)+island(1220,190,230,tree(1190,190,1.4,"big")+tree(1260,190,1.1,"")+ring(1300,150,34),1)+island(700,420,100,tree(700,420,.9))+island(1500,380,110,tree(1500,380,1),1),
      dino:dino(708,.58,160,40),fly:{axo:5,ptero:0,book:0,owl:0,bfly:7,lant:2,shape:0}}}
  };

  function flyHTML(k,i,n){var dir=R()<.5?1:-1,y=rr(6,58),dur=rr(26,52),del=rr(0,dur),s=rr(.6,1.15),art={axo:AXO,ptero:PTERO,book:BOOK,owl:OWL,bfly:BFLY,lant:LANT}[k];
    if(k==="shape"){art=SHAPE[i%SHAPE.length];return '<div class="qwc qwc-shape" style="--x:'+f1(rr(4,92))+'vw;--y:'+f1(rr(8,62))+'vh;--s:'+f1(rr(.5,1.2))+';--dur:'+f1(rr(18,40))+'s;--del:-'+f1(rr(0,20))+'s">'+art+'</div>'}
    if(k==="lant")return '<div class="qwc qwc-lant" style="--x:'+f1(rr(4,94))+'vw;--s:'+f1(rr(.6,1.1))+';--dur:'+f1(rr(30,60))+'s;--del:-'+f1(rr(0,60))+'s">'+art+'</div>';
    if(k==="ptero"){y=rr(8,30);s=rr(.5,.85)}if(k==="axo"){y=rr(10,64)}if(k==="bfly"){y=rr(40,75);s=rr(.4,.7);dur=rr(30,55)}if(k==="book"){s=rr(.45,.8)}
    return '<div class="qwc qwc-'+k+(dir<0?" rev":"")+'" style="--y:'+f1(y)+'vh;--dur:'+f1(dur)+'s;--del:-'+f1(del)+'s;--s:'+f1(s)+'"><div class="qwc-bob" style="animation-duration:'+f1(rr(2.4,4.2))+'s">'+art+'</div></div>'}

  function build(id){var s=(SCN[id]||SCN.hub)();var fl="";for(var k in s.fly)for(var i=0;i<s.fly[k];i++)fl+=flyHTML(k,i,s.fly[k]);
    return '<div class="qw-scene-wrap" data-scene="'+id+'"><div class="qw-sky"></div><div class="qw-aur"><i></i><i></i><i></i></div><div class="qw-moon"><i></i></div>'+
      '<svg class="qw-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="qwDomeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fe0e6"/><stop offset=".55" stop-color="#1f9fb0"/><stop offset="1" stop-color="#0f5f73"/></linearGradient><radialGradient id="qwRingG"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="var(--qw-glow)" stop-opacity=".7"/><stop offset="1" stop-color="var(--qw-glow)" stop-opacity="0"/></radialGradient><linearGradient id="qwFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--qw-fog)" stop-opacity="0"/><stop offset="1" stop-color="var(--qw-fog)" stop-opacity=".9"/></linearGradient></defs>'+
      '<g class="qw-l qw-far">'+s.far+'</g><g class="qw-l qw-dinos">'+s.dino+'</g><g class="qw-l qw-build">'+s.build+'</g><g class="qw-l qw-isl">'+s.isl+'</g>'+
      '<g class="qw-l qw-near">'+ridge(id.length*7+3,800,50,"qw-m3",90)+'<rect x="-20" y="560" width="1640" height="340" fill="url(#qwFog)"/></g></svg>'+
      '<div class="qw-fly">'+fl+'</div></div>'}

  /* ---------------- canvas: stars, shooting stars, fireflies ---------------- */
  function cvInit(){cv=document.createElement("canvas");cv.className="qw-cv";root.appendChild(cv);cx=cv.getContext("2d");resize();window.addEventListener("resize",resize);
    stars=[];for(var i=0;i<150;i++)stars.push({x:R(),y:R()*.62,r:R()*1.3+.25,p:R()*6.28,s:R()*1.6+.4});
    flies=[];for(var j=0;j<34;j++)flies.push({x:R(),y:.55+R()*.42,vx:(R()-.5)*.00025,vy:(R()-.5)*.0002,p:R()*6.28,r:R()*1.8+1})}
  var DPR=1;function resize(){if(!cv)return;DPR=Math.min(1.5,window.devicePixelRatio||1);cv.width=innerWidth*DPR;cv.height=innerHeight*DPR}
  function frame(t){raf=requestAnimationFrame(frame);if(!running||document.hidden)return;if(t-lastT<33)return;var dt=Math.min(100,t-lastT);lastT=t;
    var W=cv.width,H=cv.height,dark=document.documentElement.getAttribute("data-theme")!=="light";cx.clearRect(0,0,W,H);
    if(dark){for(var i=0;i<stars.length;i++){var st=stars[i],a=.35+.65*Math.abs(Math.sin(st.p+t/1000*st.s*.6));cx.globalAlpha=a*.85;cx.fillStyle="#fff";cx.beginPath();cx.arc(st.x*W,st.y*H,st.r*DPR,0,6.283);cx.fill()}
      if(!shoot&&R()<.004)shoot={x:R()*.7+.2,y:R()*.3,l:0,vx:-.012-R()*.01,vy:.006+R()*.004};
      if(shoot){shoot.l+=dt/16;var hx=shoot.x*W,hy=shoot.y*H,tx=hx-shoot.vx*W*7,ty=hy-shoot.vy*H*7,g=cx.createLinearGradient(hx,hy,tx,ty);g.addColorStop(0,"rgba(255,255,255,.95)");g.addColorStop(1,"rgba(255,255,255,0)");cx.globalAlpha=Math.max(0,1-shoot.l/50);cx.strokeStyle=g;cx.lineWidth=2*DPR;cx.beginPath();cx.moveTo(hx,hy);cx.lineTo(tx,ty);cx.stroke();shoot.x+=shoot.vx*dt/16;shoot.y+=shoot.vy*dt/16;if(shoot.l>50)shoot=null}}
    var fc=getComputedStyle(root).getPropertyValue("--qw-ffly").trim()||"#ffe9a8";
    for(var j=0;j<flies.length;j++){var f=flies[j];f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx+=(R()-.5)*.00002;f.vy+=(R()-.5)*.00002;f.vx=Math.max(-.0004,Math.min(.0004,f.vx));f.vy=Math.max(-.0003,Math.min(.0003,f.vy));if(f.x<-.02)f.x=1.02;if(f.x>1.02)f.x=-.02;if(f.y<.45)f.vy=Math.abs(f.vy);if(f.y>1)f.vy=-Math.abs(f.vy);
      var al=.25+.75*Math.pow(Math.abs(Math.sin(f.p+t/1400)),3),X=f.x*W,Y=f.y*H,rg=cx.createRadialGradient(X,Y,0,X,Y,f.r*6*DPR);rg.addColorStop(0,fc);rg.addColorStop(1,"rgba(0,0,0,0)");cx.globalAlpha=al*(mode==="focus"?.4:.9);cx.fillStyle=rg;cx.beginPath();cx.arc(X,Y,f.r*6*DPR,0,6.283);cx.fill()}
    cx.globalAlpha=1}

  /* ---------------- parallax ---------------- */
  var px=0,py=0,tx2=0,ty2=0,pr=0;
  function onMove(e){if(mode!=="hub"&&mode!=="home")return;var w=innerWidth,h=innerHeight;tx2=(e.clientX/w-.5)*2;ty2=(e.clientY/h-.5)*2;if(!pr)pr=requestAnimationFrame(par)}
  function par(){pr=0;px+=(tx2-px)*.12;py+=(ty2-py)*.12;root.style.setProperty("--px",px.toFixed(3));root.style.setProperty("--py",py.toFixed(3));if(Math.abs(tx2-px)>.002||Math.abs(ty2-py)>.002)pr=requestAnimationFrame(par)}

  /* ---------------- public ---------------- */
  function ensure(){if(root)return;root=document.createElement("div");root.id="qworld";root.setAttribute("aria-hidden","true");document.body.insertBefore(root,document.body.firstChild);
    var amb=document.querySelector(".ambient");if(amb)amb.classList.add("q-off");cvInit();var veil=document.createElement("div");veil.className="qw-veil";root.appendChild(veil);raf=requestAnimationFrame(frame);window.addEventListener("pointermove",onMove,{passive:true});apply()}
  function set(id){ensure();if(!SCN[id])id="hub";if(cur===id)return;cur=id;root.setAttribute("data-realm",id);
    var old=root.querySelector(".qw-scene-wrap"),tmp=document.createElement("div");tmp.innerHTML=build(id);var nw=tmp.firstChild;nw.classList.add("qw-in");root.insertBefore(nw,cv);
    requestAnimationFrame(function(){requestAnimationFrame(function(){nw.classList.remove("qw-in")})});
    if(old){old.classList.add("qw-out");setTimeout(function(){old.remove()},1300)}}
  function setMode(m){ensure();mode=m;root.setAttribute("data-mode",m)}
  function apply(){if(!root)return;var v=S.qworld||"full",rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;root.setAttribute("data-anim",rm&&v==="full"?"calm":v);running=v!=="still"}
  document.addEventListener("visibilitychange",function(){if(root)root.classList.toggle("q-paused",document.hidden)});
  return {set:set,mode:setMode,apply:apply,ensure:ensure,cur:function(){return cur},AXO:AXO}})();

/* settings: World animations */
(function(){var _soW=settingsOpen;settingsOpen=function(){_soW();var set=document.querySelector(".modal.settings .set");if(!set)return;
  set.insertAdjacentHTML("afterbegin",'<div class="setrow"><div><b>'+T3("Quest world","Мир квеста","Kvest olami")+'</b><small>'+T3("Castles, axolotls and dinosaurs in the background","Замки, аксолотли и динозавры на фоне","Orqa fonda qalʼalar, aksolotllar va dinozavrlar")+'</small></div><div class="seg">'+[["full",T3("Alive","Живой","Jonli")],["calm",T3("Calm","Спокойный","Sokin")],["still",T3("Still","Без движения","Harakatsiz")]].map(function(x){return '<button class="'+((S.qworld||"full")===x[0]?"on":"")+'" data-qw="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div></div>');
  set.querySelectorAll("[data-qw]").forEach(function(b){b.onclick=function(){S.qworld=b.getAttribute("data-qw");saveS();QW.apply();set.querySelectorAll("[data-qw]").forEach(function(x){x.classList.toggle("on",x===b)})}})}})();
