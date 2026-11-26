/* =====================================================================
   AXIOM NEXUS — living illustrations for the new science and maths units
   Physics: orbit (launch a satellite), induction (magnet and coil),
   timedil (light clocks). Physics uses real constants: GM(Earth) =
   3.986 × 10¹⁴ m³/s², R = 6371 km; circular speed at 420 km = 7.66 km/s.
   ===================================================================== */
(function(){var t=tri;
function fmt(x,d){return x.toFixed(d).replace(".",T3(".",",",","))}

/* ---------------- orbit ---------------- */
nxvDef("orbit",{icon:"satellite",t:t("Launch a satellite","Запусти спутник","Yoʻldosh uchiring"),
 d:t("Fire a satellite sideways from a chosen height. Too slow and it falls back; at the circular speed √(GM/r) it circles; faster gives an ellipse; at √2 times the circular speed it escapes for good. Real Earth values: at 420 km the circular speed is 7.66 km/s and one lap takes about 93 minutes.","Запусти спутник горизонтально с выбранной высоты. Слишком медленно — упадёт; на круговой скорости √(GM/r) — летит по окружности; быстрее — по эллипсу; при скорости в √2 раза больше круговой — улетает навсегда. Реальные данные Земли: на высоте 420 км круговая скорость 7,66 км/с, виток — около 93 минут.","Yoʻldoshni tanlangan balandlikdan gorizontal uchiring. Sekin — qulaydi; aylana tezligida √(GM/r) — aylanadi; tezroq — ellips; √2 baravar tezroq — butunlay ketadi."),
 init:function(st,el){var C=nxvCanvas(st,.62,420),GM=3.986e14,R=6.371e6,alt=420,v=7.66,S=null;var row=nxvRow(st,"nxv-sls");
  nxvSlider(row,T3("Height (km)","Высота (км)","Balandlik (km)"),200,36000,10,420,function(x){return Math.round(x)},function(x){alt=x;reset()});
  nxvSlider(row,T3("Launch speed (km/s)","Скорость запуска (км/с)","Tezlik (km/s)"),2,12,.01,7.66,function(x){return fmt(x,2)},function(x){v=x;reset()});
  var br=nxvRow(st,"nxv-btns");nxvBtn(br,T3("Circular speed","Круговая скорость","Aylana tezligi"),"orbit",function(){var r0=R+alt*1e3,vc=Math.sqrt(GM/r0)/1e3;var inp=st.querySelectorAll("input[type=range]")[1];inp.value=vc.toFixed(2);inp.dispatchEvent(new Event("input"))});
  nxvBtn(br,T3("Launch again","Запустить снова","Qayta uchirish"),"refresh",function(){reset()});
  function info(){var r0=R+alt*1e3,V=v*1e3,e=V*V/2-GM/r0,vc=Math.sqrt(GM/r0),ve=Math.sqrt(2)*vc,k,a=0,r2=0,T=0;
   if(e>=0)k="esc";else{a=-GM/(2*e);r2=2*a-r0;T=2*Math.PI*Math.sqrt(a*a*a/GM);k=Math.min(r0,r2)<R?"crash":Math.abs(V-vc)/vc<.006?"circ":"ell"}
   return {r0:r0,vc:vc,ve:ve,k:k,a:a,r2:r2,T:T}}
  function reset(){var I=info();S={x:I.r0,y:0,vx:0,vy:v*1e3,tr:[],t:0,done:0,I:I}}
  reset();
  nxvLoop(st,function(dt){var g=C.g,w=C.w,h=C.h,c=nxvCol(),I=S.I,view=I.k==="esc"?I.r0*4:I.k==="crash"?I.r0*1.15:Math.min(Math.max(I.r0,I.r2)*1.12,I.r0*6),cx=w*.5,cy=h*.5-6,sc=Math.min(w,h-40)*.48/view;
   if(!S.done&&dt>0){var Tref=2*Math.PI*Math.sqrt(I.r0*I.r0*I.r0/GM),sim=dt*Tref/7,n=Math.max(20,Math.ceil(sim/5)),hh=sim/n;
    for(var i=0;i<n;i++){var r=Math.hypot(S.x,S.y),ax=-GM*S.x/(r*r*r),ay=-GM*S.y/(r*r*r);S.vx+=ax*hh*.5;S.vy+=ay*hh*.5;S.x+=S.vx*hh;S.y+=S.vy*hh;r=Math.hypot(S.x,S.y);ax=-GM*S.x/(r*r*r);ay=-GM*S.y/(r*r*r);S.vx+=ax*hh*.5;S.vy+=ay*hh*.5;S.t+=hh;
     if(r<R){S.done=1;break}if(r>view*1.6){S.done=2;break}}
    S.tr.push([S.x,S.y]);if(S.tr.length>900)S.tr.shift();if(I.k!=="esc"&&I.k!=="crash"&&S.t>I.T*1.02&&S.tr.length>600)S.tr.shift()}
   g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   for(var s=0;s<40;s++){var sx=(s*97%w),sy=(s*53%h);g.fillStyle=c.dark?"rgba(255,255,255,.35)":"rgba(40,60,120,.18)";g.fillRect(sx,sy,1.5,1.5)}
   var Rp=R*sc;var grd=g.createRadialGradient(cx-Rp*.3,cy-Rp*.3,Rp*.1,cx,cy,Rp);grd.addColorStop(0,"#7fc3ff");grd.addColorStop(1,"#1f5fae");g.fillStyle=grd;g.beginPath();g.arc(cx,cy,Math.max(3,Rp),0,6.3);g.fill();
   if(S.tr.length>1){g.strokeStyle=c.d;g.lineWidth=2;g.beginPath();S.tr.forEach(function(p,i){var X=cx+p[0]*sc,Y=cy-p[1]*sc;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke()}
   var px=cx+S.x*sc,py=cy-S.y*sc;if(S.done!==2){g.fillStyle=S.done===1?c.red:"#fff";g.strokeStyle=c.ink;g.lineWidth=1.5;g.beginPath();g.arc(px,py,5,0,6.3);g.fill();g.stroke();if(!S.done){var sp=Math.hypot(S.vx,S.vy);nxvArrow(g,px,py,px+S.vx/sp*30,py-S.vy/sp*30,c.c,2)}}
   var K={crash:T3("falls back to Earth","падает на Землю","Yerga qulaydi"),circ:T3("circular orbit","круговая орбита","aylana orbita"),ell:T3("elliptical orbit","эллиптическая орбита","elliptik orbita"),esc:T3("escapes Earth","улетает от Земли","Yerdan ketadi")}[I.k],col={crash:c.red,circ:c.c,ell:c.d,esc:c.f}[I.k];
   var l1=T3("circular ","круговая ","aylana ")+fmt(I.vc/1e3,2)+T3(" km/s · escape "," км/с · вторая космич. "," km/s · qochish ")+fmt(I.ve/1e3,2)+T3(" km/s"," км/с"," km/s");
   var l2=K+(I.T&&I.k!=="crash"?" · "+T3("period ","период ","davr ")+(I.T<7200?Math.round(I.T/60)+T3(" min"," мин"," daq"):fmt(I.T/3600,1)+T3(" h"," ч"," soat")):"");
   nxvText(g,l1,12,h-26,c.ink2,11.5,"left",700);nxvText(g,l2,12,h-8,col,13,"left",800)},true);
  el.__redraw=function(){}}});

/* ---------------- induction ---------------- */
nxvDef("induction",{icon:"magnet",t:t("A magnet and a coil: Faraday's law","Магнит и катушка: закон Фарадея","Magnit va gʻaltak: Faradey qonuni"),
 d:t("The magnet moves back and forth through the coil. The meter shows the induced voltage, emf = −N ΔΦ/Δt: it is large when the magnet moves fast near the coil, it reverses when the motion reverses, and it is zero when the magnet stops — however strong the magnet.","Магнит движется туда-сюда сквозь катушку. Прибор показывает ЭДС индукции, ЭДС = −N ΔΦ/Δt: она велика, когда магнит быстро движется у катушки, меняет знак при смене направления и равна нулю, когда магнит стоит, — каким бы сильным он ни был.","Magnit gʻaltak ichida u yoq-bu yoqqa harakatlanadi. Asbob EYuK = −N ΔΦ/Δt ni koʻrsatadi: tez harakatda katta, yoʻnalish oʻzgarsa ishorasi oʻzgaradi, magnit toʻxtasa nol."),
 init:function(st,el){var C=nxvCanvas(st,.55,360),sp=1,N=200,flip=1,ph=0,hist=[];var row=nxvRow(st,"nxv-sls");
  nxvSlider(row,T3("Magnet speed","Скорость магнита","Magnit tezligi"),0,3,.05,1,function(x){return x?fmt(x,2)+"×":T3("still","стоит","turibdi")},function(x){sp=x});
  nxvSlider(row,T3("Turns of wire, N","Число витков, N","Oʻramlar soni, N"),50,400,10,200,null,function(x){N=x});
  nxvSeg(nxvRow(st,"nxv-btns"),[["n",T3("N pole first","N полюсом вперёд","N qutb oldinda")],["s",T3("S pole first","S полюсом вперёд","S qutb oldinda")]],"n",function(x){flip=x==="n"?1:-1});
  function phi(x){return 1/Math.pow(1+x*x,1.5)}
  nxvLoop(st,function(dt){ph+=dt*sp*1.6;var x=1.9*Math.sin(ph),vx=1.9*Math.cos(ph)*sp*1.6,d=-3*x/Math.pow(1+x*x,2.5),emf=-flip*N/200*d*vx*1.25;
   hist.push(emf);if(hist.length>240)hist.shift();
   var g=C.g,w=C.w,h=C.h,c=nxvCol(),nar=w<520,midY=nar?h*.3:h*.38,cx=w*(nar?.5:.36),U=nar?w*.16:w*.11;g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   var turns=Math.round(N/40)+3;for(var i=0;i<turns;i++){var xx=cx-U*.8+i*(U*1.6/(turns-1));g.strokeStyle="#e0913a";g.lineWidth=3;g.beginPath();g.ellipse(xx,midY,7,U*.55,0,0,6.3);g.stroke()}
   var mx=cx+x*U,mw=U*1.3,mh=U*.42;g.fillStyle=flip>0?"#ff5e72":"#4fa8ff";g.fillRect(mx-mw/2,midY-mh/2,mw/2,mh);g.fillStyle=flip>0?"#4fa8ff":"#ff5e72";g.fillRect(mx,midY-mh/2,mw/2,mh);
   nxvText(g,flip>0?"N":"S",mx-mw/4,midY+5,"#fff",14,"center",800);nxvText(g,flip>0?"S":"N",mx+mw/4,midY+5,"#fff",14,"center",800);
   var gx=nar?w*.5:w*.78,gy=nar?h*.58:midY+20,gr=nar?U*.75:U*.9;g.strokeStyle=c.ink2;g.lineWidth=2;g.beginPath();g.arc(gx,gy,gr,Math.PI*1.15,Math.PI*1.85);g.stroke();
   var ang=-Math.PI/2+Math.max(-1,Math.min(1,emf/5))*Math.PI*.33;g.strokeStyle=c.red;g.lineWidth=3;g.beginPath();g.moveTo(gx,gy);g.lineTo(gx+Math.cos(ang)*gr*.95,gy+Math.sin(ang)*gr*.95);g.stroke();g.fillStyle=c.ink;g.beginPath();g.arc(gx,gy,4,0,6.3);g.fill();
   nxvText(g,"emf "+(emf>=0?"+":"−")+fmt(Math.abs(emf),2)+T3(" V"," В"," V"),gx,gy+18,c.ink,12.5,"center",800);
   var py=nar?h*.86:h*.86,ph2=nar?h*.11:h*.1;g.strokeStyle=c.grid;g.beginPath();g.moveTo(12,py);g.lineTo(w-12,py);g.stroke();g.strokeStyle=c.c;g.lineWidth=2;g.beginPath();hist.forEach(function(v,i){var X=12+i*(w-24)/240,Y=py-Math.max(-1.2,Math.min(1.2,v/5))*ph2;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke();
   nxvText(g,T3("emf over time","ЭДС во времени","EYuK vaqt boʻyicha"),14,py-ph2-6,c.ink2,10.5,"left",700)},true);
  el.__redraw=function(){}}});

/* ---------------- light clocks ---------------- */
nxvDef("timedil",{icon:"clock",t:t("Light clocks and time dilation","Световые часы и замедление времени","Yorugʻlik soatlari va vaqt sekinlashuvi"),
 d:t("Both clocks tick each time light makes a round trip between the mirrors. Seen from here, the light in the moving clock follows a longer zig-zag at the same speed c, so it ticks more slowly, by γ = 1/√(1 − v²/c²). At 0.8c the moving clock makes 3 ticks for every 5 of yours.","Обе пары часов «тикают», когда свет делает круг между зеркалами. Отсюда свет в движущихся часах идёт по более длинному зигзагу с той же скоростью c, поэтому они тикают реже — в γ = 1/√(1 − v²/c²) раз. При 0,8c движущиеся часы делают 3 тика на каждые 5 ваших.","Yorugʻlik koʻzgular orasida borib kelganda soat «chiqillaydi». Harakatlanuvchi soatda yorugʻlik uzunroq zigzag boʻylab yuradi, shuning uchun u γ marta sekin."),
 init:function(st,el){var C=nxvCanvas(st,.5,330),b=.8,tt=0,tr=0,tm=0,x=0;
  nxvSlider(nxvRow(st,"nxv-sls"),T3("Speed of the moving clock (v/c)","Скорость движущихся часов (v/c)","Harakatlanuvchi soat tezligi (v/c)"),0,.99,.01,.8,function(v){return fmt(v,2)+"c"},function(v){b=v;tt=0;tr=0;tm=0});
  nxvLoop(st,function(dt){var g=C.g,w=C.w,h=C.h,c=nxvCol(),gam=1/Math.sqrt(1-b*b),P=1.2;tt+=dt;var top=34,bot=h-64,H=bot-top;
   g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   function clock(cx,phase,lab,ticks,col){g.fillStyle=c.ink2;g.fillRect(cx-24,top-6,48,5);g.fillRect(cx-24,bot+1,48,5);var u=phase%1,y=u<.5?bot-u*2*H:top+(u-.5)*2*H;g.fillStyle=col;g.beginPath();g.arc(cx,y,6,0,6.3);g.fill();nxvText(g,lab,cx,h-38,c.ink,12,"center",800);nxvText(g,ticks+T3(" ticks"," тиков"," marta"),cx,h-20,col,12.5,"center",800);return y}
   var rp=tt/P,mp=tt/(P*gam);var restX=w*.16;clock(restX,rp,T3("at rest","в покое","tinch"),Math.floor(rp),c.c);
   var span=w*.64,x0=w*.3,mx=x0+((tt*b*.35*span/P)%span);var y=clock(mx,mp,T3("moving","движутся","harakatda"),Math.floor(mp),c.b);
   g.strokeStyle=c.b;g.globalAlpha=.35;g.lineWidth=1.5;g.beginPath();var steps=60;for(var i=0;i<=steps;i++){var tb=tt-i*.02;if(tb<0)break;var xb=x0+((tb*b*.35*span/P)%span),u=(tb/(P*gam))%1,yb=u<.5?bot-u*2*H:top+(u-.5)*2*H;if(i&&Math.abs(xb-px)>span/2){g.stroke();g.beginPath();g.moveTo(xb,yb)}else i?g.lineTo(xb,yb):g.moveTo(xb,yb);var px=xb}g.stroke();g.globalAlpha=1;
   nxvText(g,"γ = "+fmt(gam,3)+" · "+T3("1 tick on the moving clock = ","1 тик движущихся часов = ","harakatdagi 1 marta = ")+fmt(gam,2)+T3(" of yours"," ваших"," sizniki"),12,18,c.ink,12.5,"left",800)},true);
  el.__redraw=function(){}}});

/* ---------------- equilibrium: N2O4 ⇌ 2NO2 ---------------- */
var UIC=["#e0303a","#ef4a2a","#f4762a","#f6a02a","#f3c933","#cfd93a","#94d24a","#4cc26a","#33b39a","#2f97c6","#3a6fd0","#4b52c4","#5b3fb0","#6a2f9a","#72247f"];
function uic(pH){var x=Math.max(0,Math.min(14,pH));return UIC[Math.round(x)]}
nxvDef("equil",{icon:"scale",t:t("Disturb an equilibrium: N₂O₄ ⇌ 2NO₂","Потревожь равновесие: N₂O₄ ⇌ 2NO₂","Muvozanatni buzing: N₂O₄ ⇌ 2NO₂"),
 d:t("Colourless N₂O₄ splits into brown NO₂; the forward reaction is endothermic (ΔH = +57 kJ/mol), Kc ≈ 4.6 × 10⁻³ mol/L at 25 °C. Change something and watch the system shift until Q = K again: adding N₂O₄ or removing NO₂ pushes it forward, compressing favours the side with fewer gas molecules (N₂O₄), heating favours the endothermic direction and raises K. A catalyst only gets there faster.","Бесцветный N₂O₄ распадается на бурый NO₂; прямая реакция эндотермична (ΔH = +57 кДж/моль), Kc ≈ 4,6 × 10⁻³ моль/л при 25 °C. Измени что-нибудь и смотри, как система смещается, пока Q снова не станет равно K: добавление N₂O₄ или удаление NO₂ сдвигает её вперёд, сжатие — к стороне с меньшим числом молекул газа (N₂O₄), нагрев — в эндотермическую сторону и увеличивает K. Катализатор лишь ускоряет приход к равновесию.","Rangsiz N₂O₄ jigarrang NO₂ ga parchalanadi (ΔH = +57 kJ/mol). Biror narsani oʻzgartiring va Q yana K ga teng boʻlguncha tizim siljishini kuzating."),
 init:function(st,el){var C=nxvCanvas(st,.52,340),T=298,cat=1,a,b,hist=[],tt=0,msg="";
  function K(){return 4.6e-3*Math.exp(-57200/8.314*(1/T-1/298))}
  function eq(){var k=K(),tot=.04;b=(-k/2+Math.sqrt(k*k/4+4*tot*k))/2;a=tot-b/2}eq();
  var br=nxvRow(st,"nxv-btns"),L=function(e,r,u){return T3(e,r,u)};
  nxvBtn(br,L("Add N₂O₄","Добавить N₂O₄","N₂O₄ qoʻshish"),"plus",function(){a+=.02;msg=L("→ forward","→ вперёд","→ oldinga")});
  nxvBtn(br,L("Remove NO₂","Убрать NO₂","NO₂ ni olish"),"minus",function(){b*=.4;msg=L("→ forward","→ вперёд","→ oldinga")});
  nxvBtn(br,L("Compress ×2","Сжать ×2","Siqish ×2"),"collapse",function(){a*=2;b*=2;msg=L("← toward N₂O₄","← к N₂O₄","← N₂O₄ tomon")});
  nxvBtn(br,L("Heat +25 K","Нагреть +25 K","Qizdirish +25 K"),"flame",function(){T=Math.min(373,T+25);msg=L("→ endothermic way","→ в эндотермическую сторону","→ endotermik tomon")});
  nxvBtn(br,L("Cool −25 K","Охладить −25 K","Sovutish −25 K"),"snow",function(){T=Math.max(248,T-25);msg=L("← exothermic way","← в экзотермическую сторону","← ekzotermik tomon")});
  nxvBtn(br,L("Reset","Сброс","Qayta"),"refresh",function(){T=298;eq();hist=[];msg=""});
  nxvSeg(nxvRow(st,"nxv-btns"),[["1",L("No catalyst","Без катализатора","Katalizatorsiz")],["5",L("Catalyst ×5 rate","Катализатор: ×5 скорость","Katalizator ×5")]],"1",function(v){cat=+v});
  nxvLoop(st,function(dt){var k=K(),kf=.8*cat,kr=kf/k;for(var i=0;i<10;i++){var h=dt/10,r=kf*a-kr*b*b;a-=r*h;b+=2*r*h;if(a<0)a=0}
   tt+=dt;if(hist.length===0||tt-hist[hist.length-1][0]>.1){hist.push([tt,a,b]);if(hist.length>300)hist.shift()}
   var g=C.g,w=C.w,h2=C.h,c=nxvCol(),nar=w<520,bx=14,by=16,bw=nar?w*.34:w*.26,bh=h2-60;g.fillStyle=c.bg;g.fillRect(0,0,w,h2);
   g.fillStyle="rgba(150,75,20,"+Math.min(.9,b/.05).toFixed(3)+")";g.strokeStyle=c.ink2;g.lineWidth=2;nxvRR(g,bx,by,bw,bh,12);g.fill();g.stroke();
   var nA=Math.round(a*600),nB=Math.round(b*600);for(var j=0;j<Math.min(60,nA);j++){var x=bx+10+((j*37+Math.floor(tt*9)*3)%(bw-26)),y=by+10+((j*53+Math.floor(tt*7)*5)%(bh-20));g.fillStyle=c.dark?"#e8ecf8":"#5a637b";g.beginPath();g.arc(x,y,3.4,0,6.3);g.arc(x+6,y,3.4,0,6.3);g.fill()}
   for(var m=0;m<Math.min(80,nB);m++){var x2=bx+10+((m*71+Math.floor(tt*13)*7)%(bw-20)),y2=by+10+((m*29+Math.floor(tt*11)*11)%(bh-20));g.fillStyle="#e0782f";g.beginPath();g.arc(x2,y2,3.4,0,6.3);g.fill()}
   var px=bx+bw+20,pw=w-px-14,py=by,ph=bh,mx=.09;g.strokeStyle=c.axis;g.lineWidth=1;g.beginPath();g.moveTo(px,py);g.lineTo(px,py+ph);g.lineTo(px+pw,py+ph);g.stroke();
   nxvText(g,T3("concentration (mol/L), last 30 s","концентрация (моль/л), 30 с","konsentratsiya, 30 s"),px+6,py+10,c.ink2,10.5,"left",600);
   [[1,c.ink2,"N₂O₄"],[2,"#e0782f","NO₂"]].forEach(function(S){g.strokeStyle=S[1];g.lineWidth=2.5;g.beginPath();hist.forEach(function(p,i){var X=px+(p[0]-hist[0][0])/30*pw,Y=py+ph-Math.min(1,p[S[0]]/mx)*ph;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke();var last=hist[hist.length-1];nxvText(g,S[2],Math.min(px+pw-34,px+(last[0]-hist[0][0])/30*pw+4),py+ph-Math.min(1,last[S[0]]/mx)*ph-6,S[1],11.5,"left",800)});
   var Q=b*b/Math.max(a,1e-9),ok=Math.abs(Q/k-1)<.02,st2=ok?L("at equilibrium (Q = K)","равновесие (Q = K)","muvozanat (Q = K)"):Q<k?L("Q < K → forward","Q < K → вперёд","Q < K → oldinga"):L("Q > K → reverse","Q > K → назад","Q > K → orqaga");
   nxvText(g,"T = "+Math.round(T)+" K ("+Math.round(T-273)+" °C) · K = "+fmt(k*1000,2)+"×10⁻³ · Q = "+fmt(Q*1000,2)+"×10⁻³",14,h2-26,c.ink2,11.5,"left",700);
   nxvText(g,st2+(msg&&!ok?"   ·   "+msg:""),14,h2-8,ok?c.c:c.d,12.5,"left",800)},true);
  el.__redraw=function(){}}});

/* ---------------- buffer vs water ---------------- */
nxvDef("buffer",{icon:"beaker",t:t("Buffer versus water","Буфер против воды","Bufer va suv"),
 d:t("Left: 1 L of pure water. Right: 1 L of buffer (0.10 mol ethanoic acid + 0.10 mol sodium ethanoate, pH 4.74). Each press adds 0.005 mol of HCl or NaOH to both. Water's pH jumps at once; the buffer's barely moves until its acid or base is used up — its buffer capacity. pH is computed exactly from the charge balance (Ka = 1.8 × 10⁻⁵).","Слева 1 л чистой воды, справа 1 л буфера (0,10 моль уксусной кислоты + 0,10 моль ацетата натрия, pH 4,74). Каждое нажатие добавляет в оба сосуда 0,005 моль HCl или NaOH. pH воды прыгает сразу; pH буфера почти не меняется, пока не кончится его кислота или основание — буферная ёмкость. pH рассчитан точно из баланса зарядов (Ka = 1,8 × 10⁻⁵).","Chapda 1 L toza suv, oʻngda 1 L bufer (pH 4,74). Har bosishda ikkalasiga 0,005 mol HCl yoki NaOH qoʻshiladi. Suv pH i darhol sakraydi; buferniki deyarli oʻzgarmaydi."),
 init:function(st,el){var C=nxvCanvas(st,.5,320),nA=0,nB=0,hist=[],Ka=1.8e-5,Kw=1e-14;
  function pH(Ct,Na,Cl){var lo=-1,hi=15;for(var i=0;i<80;i++){var m=(lo+hi)/2,H=Math.pow(10,-m),f=Na+H-(Ct*Ka/(Ka+H))-Kw/H-Cl;if(f>0)lo=m;else hi=m}return (lo+hi)/2}
  function cur(){return [pH(0,nB,nA),pH(.2,.1+nB,nA)]}
  function push(){var p=cur();hist.push([nB-nA,p[0],p[1]]);draw()}
  var br=nxvRow(st,"nxv-btns");nxvBtn(br,T3("Add acid (0.005 mol HCl)","Добавить кислоту (0,005 моль HCl)","Kislota qoʻshish (0,005 mol HCl)"),"plus",function(){nA+=.005;push()});
  nxvBtn(br,T3("Add base (0.005 mol NaOH)","Добавить щёлочь (0,005 моль NaOH)","Ishqor qoʻshish (0,005 mol NaOH)"),"plus",function(){nB+=.005;push()});
  nxvBtn(br,T3("Reset","Сброс","Qayta"),"refresh",function(){nA=nB=0;hist=[];push()});
  function draw(){var g=C.g,w=C.w,h=C.h,c=nxvCol(),nar=w<520,p=cur();g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   var bw=nar?w*.2:w*.13,bh=h*.5,y0=26;[[0,T3("water","вода","suv")],[1,T3("buffer","буфер","bufer")]].forEach(function(B,i){var x=14+i*(bw+14);g.fillStyle=uic(p[i]);g.globalAlpha=.85;g.fillRect(x,y0+bh*.25,bw,bh*.75);g.globalAlpha=1;g.strokeStyle=c.ink2;g.lineWidth=2;g.beginPath();g.moveTo(x,y0);g.lineTo(x,y0+bh);g.lineTo(x+bw,y0+bh);g.lineTo(x+bw,y0);g.stroke();
    nxvText(g,B[1],x+bw/2,y0-8,c.ink,12,"center",800);nxvText(g,"pH "+fmt(p[i],2),x+bw/2,y0+bh+18,i?c.c:c.b,13,"center",800)});
   var px=14+2*(bw+14)+30,pw=w-px-14,py=y0,ph=h-y0-40,X=function(n){return px+(n+.2)/.4*pw},Y=function(v){return py+ph-v/14*ph};g.strokeStyle=c.axis;g.lineWidth=1;g.beginPath();g.moveTo(px,py);g.lineTo(px,py+ph);g.lineTo(px+pw,py+ph);g.stroke();
   [0,7,14].forEach(function(v){nxvText(g,v,px-6,Y(v)+4,c.ink2,10,"right")});g.strokeStyle=c.grid;g.beginPath();g.moveTo(X(0),py);g.lineTo(X(0),py+ph);g.stroke();
   nxvText(g,T3("← acid added    base added →","← кислота    щёлочь →","← kislota    ishqor →"),px+pw/2,py+ph+16,c.ink2,10.5,"center");
   var pts=hist.slice().sort(function(a,b){return a[0]-b[0]});[[1,c.b],[2,c.c]].forEach(function(S){g.strokeStyle=S[1];g.lineWidth=2.5;g.beginPath();pts.forEach(function(q,i){var x=X(Math.max(-.2,Math.min(.2,q[0]))),y=Y(q[S[0]]);i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();pts.forEach(function(q){g.fillStyle=S[1];g.beginPath();g.arc(X(Math.max(-.2,Math.min(.2,q[0]))),Y(q[S[0]]),3,0,6.3);g.fill()})});
   nxvText(g,T3("added: ","добавлено: ","qoʻshildi: ")+fmt(nA,3)+" HCl · "+fmt(nB,3)+" NaOH (mol)",px,h-6,c.ink2,11,"left",700)}
  hist.push([0].concat(cur()));C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- selection and drift (Wright–Fisher) ---------------- */
nxvDef("selection",{icon:"dna",t:t("Natural selection and genetic drift","Естественный отбор и дрейф генов","Tabiiy tanlanish va genetik dreyf"),
 d:t("Eight separate populations start with the same frequency p of allele A. Each generation, N individuals are drawn at random, weighted by fitness (A has advantage s). In small populations chance dominates: lines wander and many end fixed (p = 1) or lost (p = 0) whatever s is. In large populations selection wins: with s > 0 the lines rise together.","Восемь отдельных популяций начинают с одной частоты p аллеля A. В каждом поколении N особей выбираются случайно с учётом приспособленности (у A преимущество s). В малых популяциях правит случай: линии блуждают, и многие заканчиваются фиксацией (p = 1) или потерей (p = 0) при любом s. В больших побеждает отбор: при s > 0 линии растут дружно.","Sakkizta populyatsiya bir xil p bilan boshlanadi. Kichik populyatsiyada tasodif ustun: chiziqlar adashadi. Kattada tanlanish yutadi."),
 init:function(st,el){var C=nxvCanvas(st,.5,330),N=50,s=.02,p0=.3,G=200,L=[],gen=0,seed=7;var row=nxvRow(st,"nxv-sls");
  nxvSlider(row,T3("Population size N","Размер популяции N","Populyatsiya N"),1,3,.05,Math.log10(50),function(v){return Math.round(Math.pow(10,v))},function(v){N=Math.round(Math.pow(10,v));reset()});
  nxvSlider(row,T3("Selection advantage s","Преимущество отбора s","Tanlanish ustunligi s"),-.1,.1,.005,.02,function(v){return (v>0?"+":"")+fmt(v,3)},function(v){s=v;reset()});
  nxvSlider(row,T3("Starting frequency p","Начальная частота p","Boshlangʻich p"),.05,.95,.05,.3,function(v){return fmt(v,2)},function(v){p0=v;reset()});
  nxvBtn(nxvRow(st,"nxv-btns"),T3("Run again","Запустить снова","Qayta"),"refresh",function(){seed+=13;reset()});
  function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
  function binom(n,p){if(n<=60){var k=0;for(var i=0;i<n;i++)if(rnd()<p)k++;return k}var m=n*p,sd=Math.sqrt(n*p*(1-p)),u=1-rnd(),v=rnd(),z=Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v);return Math.max(0,Math.min(n,Math.round(m+sd*z)))}
  function reset(){L=[];for(var i=0;i<8;i++)L.push([p0]);gen=0}reset();
  nxvLoop(st,function(dt){if(gen<G&&dt>0){var steps=Math.max(1,Math.round(dt*60));for(var k=0;k<steps&&gen<G;k++){L.forEach(function(l){var p=l[l.length-1],w=p*(1+s)/(p*(1+s)+(1-p));l.push(p<=0||p>=1?p:binom(2*N,w)/(2*N))});gen++}}
   var g=C.g,w=C.w,h=C.h,c=nxvCol(),ox=40,gw=w-56,gy=12,gh=h-48,X=function(i){return ox+i/G*gw},Y=function(p){return gy+gh-p*gh},cols=[c.a,c.b,c.c,c.d,c.e,c.f,c.blue,c.red];g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   g.strokeStyle=c.axis;g.lineWidth=1;g.beginPath();g.moveTo(ox,gy);g.lineTo(ox,gy+gh);g.lineTo(ox+gw,gy+gh);g.stroke();[0,.5,1].forEach(function(v){nxvText(g,fmt(v,1),ox-6,Y(v)+4,c.ink2,10,"right")});nxvText(g,T3("generations →","поколения →","avlodlar →"),ox+gw,gy+gh+14,c.ink2,10.5,"right");nxvText(g,"p(A)",ox+4,gy+10,c.ink2,10.5);
   L.forEach(function(l,j){g.strokeStyle=cols[j];g.lineWidth=2;g.beginPath();l.forEach(function(p,i){i?g.lineTo(X(i),Y(p)):g.moveTo(X(i),Y(p))});g.stroke()});
   var fx=L.filter(function(l){return l[l.length-1]>=1}).length,lo=L.filter(function(l){return l[l.length-1]<=0}).length;
   nxvText(g,"N = "+N+" · s = "+(s>0?"+":"")+fmt(s,3)+" · "+T3("generation ","поколение ","avlod ")+gen+" · "+T3("fixed ","зафиксирован ","qaror topgan ")+fx+" · "+T3("lost ","потерян ","yoʻqolgan ")+lo,ox,h-8,c.ink,11.5,"left",700)},true);
  el.__redraw=function(){}}});

/* ---------------- CRISPR targeting ---------------- */
nxvDef("crispr",{icon:"dna",t:t("Guide CRISPR–Cas9 to its target","Наведи CRISPR–Cas9 на цель","CRISPR–Cas9 ni nishonga yoʻnaltiring"),
 d:t("The strand shown is the start of the human β-globin gene carrying the sickle-cell mutation (GAG → GTG, highlighted). Cas9 scans the DNA; it cuts only where the 20-letter guide matches exactly AND the next three letters are a PAM (NGG). Guide A works; guide B has two mismatches; guide C matches perfectly but has no PAM after it. The cut is then repaired: joining the ends usually leaves a small error that switches the gene off, while supplying a template lets researchers rewrite the letters. (The approved therapy, Casgevy, edits a different gene to switch fetal haemoglobin back on.)","Показано начало гена β-глобина человека с мутацией серповидноклеточной анемии (GAG → GTG, выделено). Cas9 сканирует ДНК и режет только там, где 20-буквенная направляющая совпадает точно И следующие три буквы — PAM (NGG). Направляющая A работает; у B два несовпадения; C совпадает идеально, но после неё нет PAM. Затем разрез чинится: сшивание концов обычно оставляет мелкую ошибку, выключающую ген, а с матрицей исследователи могут переписать буквы. (Одобренная терапия Casgevy правит другой ген, чтобы снова включить фетальный гемоглобин.)","Inson β-globin geni boshlanishi, oʻroqsimon mutatsiya bilan. Cas9 faqat 20 harfli yoʻnaltiruvchi aniq mos kelsa VA keyin PAM (NGG) boʻlsa kesadi."),
 init:function(st,el){var C=nxvCanvas(st,.42,300),S="ATGGTGCACCTGACTCCTGTGGAGAAGTCTGCCGTTACTGCCCTGTGGGGC",GU={a:["AGTCTGCCGTTACTGCCCTG",25],b:["AGTCTGCAGTTACTGCCATG",25],c:["GGTGCACCTGACTCCTGTGG",2]},cur="a",rep="nhej",pos=0,tt=0,done=0;
  nxvSeg(nxvRow(st,"nxv-btns"),[["a",T3("Guide A","Направляющая A","Yoʻnaltiruvchi A")],["b","B"],["c","C"]],"a",function(v){cur=v;pos=0;done=0;tt=0});
  nxvSeg(nxvRow(st,"nxv-btns"),[["nhej",T3("Repair: join the ends","Ремонт: сшить концы","Tuzatish: uchlarini ulash")],["hdr",T3("Repair: use a template","Ремонт: по матрице","Tuzatish: andoza bilan")]],"nhej",function(v){rep=v;pos=0;done=0;tt=0});
  function mm(gs,i){var n=0;for(var k=0;k<20;k++)if(gs[k]!==S[i+k])n++;return n}
  nxvLoop(st,function(dt){var g=C.g,w=C.w,h=C.h,c=nxvCol(),n=S.length,nar=w<520,cw=nar?15:Math.min(16,(w-24)/n),win=nar?Math.floor((w-24)/cw):n,off=0,x0=nar?12:(w-cw*n)/2,y=h*.45,G=GU[cur],tgt=G[1],hasPam=S.substr(tgt+21,2)==="GG",match=mm(G[0],tgt)===0&&hasPam;
   tt+=dt;pos=Math.min(tgt,tt*8);if(tt>tgt/8+.6)done=1;
   g.fillStyle=c.bg;g.fillRect(0,0,w,h);var cut=done&&match,showFix=cut&&tt>tgt/8+1.6;if(nar){off=Math.max(0,Math.min(n-win,Math.round(pos)-2));x0=12-off*cw}
   var seq=S;if(showFix){seq=rep==="nhej"?S.slice(0,tgt+17)+S.slice(tgt+18):S.slice(0,19)+"A"+S.slice(20)}
   for(var i=0;i<seq.length;i++){if(nar&&(i<off||i>=off+win))continue;var ch=seq[i],x=x0+i*cw+(cut&&!showFix&&i>=tgt+17?8:0),mut=(i>=18&&i<=20&&(!showFix||rep==="nhej")),fix=showFix&&rep==="hdr"&&i>=18&&i<=20,pam=i>=tgt+20&&i<tgt+23&&!showFix;
    if(mut||fix||pam){g.fillStyle=fix?"rgba(63,214,160,.35)":pam?"rgba(255,201,77,.35)":"rgba(255,94,114,.3)";g.fillRect(x-1,y-14,cw,20)}
    nxvText(g,ch,x+cw/2-1,y,{A:c.c,T:c.red,G:c.d,C:c.blue}[ch]||c.ink,Math.max(9,cw*.9),"center",800)}
   var gx=x0+pos*cw;g.fillStyle=c.dark?"rgba(197,139,255,.25)":"rgba(197,139,255,.3)";g.strokeStyle=c.f;g.lineWidth=2;nxvRR(g,gx-4,y-34,cw*23+8,52,12);g.fill();g.stroke();
   nxvText(g,"Cas9",gx+4,y-22,c.f,11,"left",800);for(var k2=0;k2<20;k2++){var gc=G[0][k2],ok=done?gc===S[tgt+k2]:true;nxvText(g,gc,gx+k2*cw+cw/2-1,y+30,ok?c.ink2:c.red,Math.max(8,cw*.75),"center",700)}
   nxvText(g,hasPam?"PAM":T3("no PAM","нет PAM","PAM yoʻq"),x0+(tgt+21.5)*cw,y+30,hasPam?c.d:c.red,10,"center",800);
   var msg=!done?T3("scanning…","сканирует…","skanerlaydi…"):!match?(mm(G[0],tgt)>0?T3("No cut: the guide has mismatches.","Разреза нет: в направляющей несовпадения.","Kesilmadi: mos kelmaslik bor."):T3("No cut: no PAM (NGG) after the match.","Разреза нет: после совпадения нет PAM (NGG).","Kesilmadi: PAM yoʻq.")):!showFix?T3("Match + PAM → Cas9 cuts both strands!","Совпадение + PAM → Cas9 режет обе цепи!","Mos + PAM → Cas9 kesdi!"):rep==="nhej"?T3("Ends joined with one letter lost → frameshift: the gene is switched off.","Концы сшиты с потерей одной буквы → сдвиг рамки: ген выключен.","Bir harf yoʻqoldi → gen oʻchdi."):T3("Template copied: GTG → GAG, the normal β-globin sequence is restored.","Скопирована матрица: GTG → GAG, нормальная последовательность β-глобина восстановлена.","Andoza: GTG → GAG, normal ketma-ketlik tiklandi.");
   nxvText(g,msg,14,h-10,!done?c.ink2:match?c.c:c.red,12,"left",800);
   nxvText(g,T3("sickle mutation","мутация","mutatsiya"),x0+19.5*cw,y-40,c.red,10,"center",700)},true);
  el.__redraw=function(){}}});

/* ---------------- blood glucose after a meal ---------------- */
nxvDef("glucose",{icon:"activity",t:t("Blood glucose after a meal","Сахар крови после еды","Ovqatdan keyingi qon qandi"),
 d:t("A simple model of a meal (like a 75 g glucose drink) over five hours. In a healthy person insulin rises quickly and glucose peaks near 7 mmol/L, back to normal by two hours. In type 2 diabetes the cells respond weakly to insulin and secretion lags, so glucose stays high. In type 1 there is no insulin at all — unless it is injected. Dashed lines: the 2-hour OGTT thresholds 7.8 and 11.1 mmol/L. Curves are illustrative, not for diagnosis.","Простая модель приёма пищи (как 75 г глюкозы) на пять часов. У здорового человека инсулин быстро растёт, глюкоза достигает пика около 7 ммоль/л и возвращается к норме за два часа. При диабете 2-го типа клетки слабо отвечают на инсулин, а выброс запаздывает, и глюкоза остаётся высокой. При 1-м типе инсулина нет совсем — если его не ввести. Пунктир — пороги ОГТТ через 2 ч: 7,8 и 11,1 ммоль/л. Кривые иллюстративные, не для диагностики.","Ovqatdan keyingi 5 soatlik oddiy model. Sogʻlom odamda qand ~7 mmol/L ga chiqib, 2 soatda meʼyorga qaytadi; 2-tur diabetda yuqori qoladi; 1-turda insulin yoʻq — agar ukol qilinmasa."),
 init:function(st,el){var C=nxvCanvas(st,.5,330),mode="h",inj=false;
  nxvSeg(nxvRow(st,"nxv-btns"),[["h",T3("Healthy","Здоров","Sogʻlom")],["t2",T3("Type 2","2-й тип","2-tur")],["t1",T3("Type 1","1-й тип","1-tur")]],"h",function(v){mode=v;draw()});
  nxvSeg(nxvRow(st,"nxv-btns"),[["0",T3("No injection","Без укола","Ukolsiz")],["1",T3("Inject insulin at the meal","Укол инсулина к еде","Ovqatda insulin ukoli")]],"0",function(v){inj=v==="1";draw()});
  function sim(){var Gb={h:5,t2:7.8,t1:8.5}[mode],sec={h:1,t2:.4,t1:0}[mode],sens={h:1,t2:.15,t1:1}[mode],G=Gb,X=0,I=0,dt=.5,out=[];
   for(var k=0;k<600;k++){var tm=k*dt,Ra=11*tm/1225*Math.exp(-tm/35),ir=inj?3.2*(tm/30)*Math.exp(1-tm/30):0;
    var dG=Ra-(.006+.0022*sens*X)*(mode==="h"?G-Gb:G-Gb*.95),dX=-.03*X+.03*I,dI=-.09*I+sec*2*Math.max(0,G-4.5)+ir;G+=dG*dt;X+=dX*dt;I+=dI*dt;out.push([tm,G,I])}return out}
  function draw(){var g=C.g,w=C.w,h=C.h,c=nxvCol(),ox=42,gw=w-60,gy=14,gh=h-58,X=function(m){return ox+m/300*gw},Y=function(v){return gy+gh-v/16*gh},YI=function(v){return gy+gh-Math.min(1,v/70)*gh*.45},o=sim();g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   g.strokeStyle=c.axis;g.lineWidth=1;g.beginPath();g.moveTo(ox,gy);g.lineTo(ox,gy+gh);g.lineTo(ox+gw,gy+gh);g.stroke();
   [0,4,8,12,16].forEach(function(v){nxvText(g,v,ox-6,Y(v)+4,c.ink2,10,"right")});[0,60,120,180,240,300].forEach(function(m){nxvText(g,m/60+T3(" h"," ч"," s"),X(m),gy+gh+14,c.ink2,10,"center")});
   g.fillStyle=c.dark?"rgba(63,214,160,.08)":"rgba(63,214,160,.12)";g.fillRect(ox,Y(5.5),gw,Y(3.9)-Y(5.5));
   [[7.8,c.d],[11.1,c.red]].forEach(function(L){g.strokeStyle=L[1];g.setLineDash([4,4]);g.beginPath();g.moveTo(ox,Y(L[0]));g.lineTo(ox+gw,Y(L[0]));g.stroke();g.setLineDash([]);nxvText(g,String(L[0]).replace(".",T3(".",",",",")),ox+gw-2,Y(L[0])-4,L[1],10,"right",700)});
   g.strokeStyle=c.a;g.globalAlpha=.6;g.lineWidth=2;g.beginPath();o.forEach(function(p,i){i?g.lineTo(X(p[0]),YI(p[2])):g.moveTo(X(p[0]),YI(p[2]))});g.stroke();g.globalAlpha=1;
   g.strokeStyle=c.b;g.lineWidth=3;g.beginPath();o.forEach(function(p,i){i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1]))});g.stroke();
   var pk=o.reduce(function(a,b){return b[1]>a[1]?b:a}),g2=o[240];g.fillStyle=c.b;g.beginPath();g.arc(X(120),Y(g2[1]),5,0,6.3);g.fill();
   nxvText(g,T3("glucose (mmol/L)","глюкоза (ммоль/л)","glyukoza (mmol/L)"),ox+6,gy+10,c.b,11,"left",800);nxvText(g,T3("insulin (relative)","инсулин (усл. ед.)","insulin (nisbiy)"),ox+6,gy+24,c.a,11,"left",800);
   var v2=g2[1],cls=v2<7.8?[T3("normal","норма","meʼyor"),c.c]:v2<11.1?[T3("impaired tolerance","нарушенная толерантность","buzilgan tolerantlik"),c.d]:[T3("diabetes range","диапазон диабета","diabet oraligʻi"),c.red];
   nxvText(g,T3("peak ","пик ","choʻqqi ")+fmt(pk[1],1)+" · "+T3("at 2 h ","через 2 ч ","2 soatda ")+fmt(v2,1)+T3(" mmol/L → "," ммоль/л → "," mmol/L → ")+cls[0],ox,h-8,cls[1],12,"left",800)}
  C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- delay discounting: preference reversal ---------------- */
nxvDef("discount",{icon:"hourglass",t:t("Now or later? Hyperbolic discounting","Сейчас или потом? Гиперболическое обесценивание","Hozirmi yoki keyinmi? Giperbolik qadrsizlantirish"),
 d:t("A smaller reward (100) comes on day 30; a larger one comes a few days later. Each curve shows how much that reward feels worth as time passes, using V = A / (1 + k·delay). Seen from far away, the larger-later reward is preferred. As the small reward gets close, its curve shoots up and overtakes the other — a preference reversal. A larger k (more impulsive, common in addiction) makes the switch happen earlier.","Меньшая награда (100) будет в 30-й день, большая — на несколько дней позже. Каждая кривая показывает, насколько ценной кажется награда с течением времени: V = A / (1 + k·задержка). Издалека предпочтительна большая и поздняя награда. Когда малая приближается, её кривая взлетает и обгоняет другую — смена предпочтения. Большее k (импульсивность, частая при зависимостях) приближает момент переключения.","Kichik mukofot (100) 30-kuni, kattasi bir necha kun keyin. Uzoqdan katta mukofot afzal; kichigi yaqinlashganda uning egri chizigʻi oshib ketadi — afzallik almashadi. Katta k (impulsivlik) buni ertaroq qiladi."),
 init:function(st,el){var C=nxvCanvas(st,.5,320),k=.2,gap=5,LL=150;var row=nxvRow(st,"nxv-sls");
  nxvSlider(row,T3("Impulsivity k (per day)","Импульсивность k (в день)","Impulsivlik k"),.01,.6,.01,.2,function(v){return fmt(v,2)},function(v){k=v;draw()});
  nxvSlider(row,T3("Extra wait for the larger reward (days)","Доп. ожидание большей награды (дни)","Katta mukofot uchun qoʻshimcha kutish"),1,30,1,5,null,function(v){gap=v;draw()});
  nxvSlider(row,T3("Larger reward","Большая награда","Katta mukofot"),110,300,10,150,null,function(v){LL=v;draw()});
  function draw(){var g=C.g,w=C.w,h=C.h,c=nxvCol(),T1=30,T2=30+gap,ox=44,gw=w-62,gy=14,gh=h-58,tmax=T2+2,X=function(d){return ox+d/tmax*gw},vmax=Math.max(LL,100)*1.05,Y=function(v){return gy+gh-Math.min(1,v/vmax)*gh};
   g.fillStyle=c.bg;g.fillRect(0,0,w,h);g.strokeStyle=c.axis;g.lineWidth=1;g.beginPath();g.moveTo(ox,gy);g.lineTo(ox,gy+gh);g.lineTo(ox+gw,gy+gh);g.stroke();
   [0,10,20,30,40,50,60].filter(function(d){return d<=tmax}).forEach(function(d){nxvText(g,d,X(d),gy+gh+14,c.ink2,10,"center")});nxvText(g,T3("day →","день →","kun →"),ox+gw,gy+gh+28,c.ink2,10.5,"right");
   var cross=-1;for(var d=0;d<T1;d+=.05){var a=100/(1+k*(T1-d)),b=LL/(1+k*(T2-d));if(a>b){cross=d;break}}
   if(cross>=0){g.fillStyle=c.dark?"rgba(255,94,114,.1)":"rgba(255,94,114,.12)";g.fillRect(X(cross),gy,X(T1)-X(cross),gh)}
   [[100,T1,c.b,T3("smaller-sooner","меньше и раньше","kichik-erta")],[LL,T2,c.c,T3("larger-later","больше и позже","katta-kech")]].forEach(function(R){g.strokeStyle=R[2];g.lineWidth=3;g.beginPath();for(var d=0;d<=R[1];d+=.25){var v=R[0]/(1+k*(R[1]-d));d?g.lineTo(X(d),Y(v)):g.moveTo(X(d),Y(v))}g.stroke();g.fillStyle=R[2];g.beginPath();g.arc(X(R[1]),Y(R[0]),5,0,6.3);g.fill();nxvText(g,R[3]+" ("+R[0]+")",X(R[1])-6,Y(R[0])-8,R[2],11,"right",800)});
   var msg=cross<0?T3("The larger-later reward is preferred all the way — no reversal.","Большая поздняя награда предпочтительна всё время — смены нет.","Katta-kech mukofot doim afzal."):T3("Preference switches to the smaller reward from day ","Предпочтение переходит к меньшей награде с дня ","Kichik mukofotga oʻtish kuni: ")+fmt(cross,1)+T3(" (shaded)."," (заштриховано)."," (boʻyalgan).");
   nxvText(g,msg,ox,h-6,cross<0?c.c:c.red,12,"left",800)}
  C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- calculus: secant → tangent ---------------- */
var FNS={sq:{f:function(x){return x*x},d:function(x){return 2*x},lab:"x²",x0:-1,x1:3.5,y0:-1,y1:10},cu:{f:function(x){return x*x*x-3*x},d:function(x){return 3*x*x-3},lab:"x³ − 3x",x0:-2.5,x1:2.5,y0:-5,y1:5},sn:{f:Math.sin,d:Math.cos,lab:"sin x",x0:-.5,x1:6.8,y0:-1.6,y1:1.6}};
function plotAxes(g,c,F,X,Y,ox,oy,w,h){g.strokeStyle=c.grid;g.lineWidth=1;g.beginPath();if(F.y0<0&&F.y1>0){g.moveTo(ox,Y(0));g.lineTo(ox+w,Y(0))}if(F.x0<0&&F.x1>0){g.moveTo(X(0),oy);g.lineTo(X(0),oy+h)}g.stroke();g.strokeStyle=c.axis;g.strokeRect(ox,oy,w,h)}
nxvDef("tangent",{icon:"trendUp",t:t("From secant to tangent: the derivative","От секущей к касательной: производная","Kesuvchidan urinmaga: hosila"),
 d:t("Pick a function and a point x. The dashed secant joins (x, f(x)) and (x + h, f(x + h)); its slope is [f(x + h) − f(x)]/h. Shrink h toward 0 and the secant swings onto the red tangent line — its slope is the derivative f′(x).","Выбери функцию и точку x. Пунктирная секущая соединяет (x, f(x)) и (x + h, f(x + h)); её наклон [f(x + h) − f(x)]/h. Уменьшай h к нулю — секущая ляжет на красную касательную, её наклон — производная f′(x).","Funksiya va x nuqtani tanlang. h ni nolga kamaytiring — kesuvchi urinmaga aylanadi; uning qiyaligi — hosila f′(x)."),
 init:function(st,el){var C=nxvCanvas(st,.55,340),key="sq",x=1.5,h=1;
  nxvSeg(nxvRow(st,"nxv-btns"),[["sq","y = x²"],["cu","y = x³ − 3x"],["sn","y = sin x"]],"sq",function(v){key=v;draw()});
  var row=nxvRow(st,"nxv-sls");nxvSlider(row,"x",-2,6,.05,1.5,function(v){return fmt(v,2)},function(v){x=v;draw()});nxvSlider(row,"h",.001,2,.001,1,function(v){return fmt(v,3)},function(v){h=v;draw()});
  function draw(){var g=C.g,w=C.w,H=C.h,c=nxvCol(),F=FNS[key],xx=Math.max(F.x0+.1,Math.min(F.x1-.1-h,x)),ox=14,oy=10,gw=w-28,gh=H-52,X=function(v){return ox+(v-F.x0)/(F.x1-F.x0)*gw},Y=function(v){return oy+gh-(v-F.y0)/(F.y1-F.y0)*gh};
   g.fillStyle=c.bg;g.fillRect(0,0,w,H);plotAxes(g,c,F,X,Y,ox,oy,gw,gh);g.save();g.beginPath();g.rect(ox,oy,gw,gh);g.clip();
   g.strokeStyle=c.a;g.lineWidth=3;g.beginPath();for(var i=0;i<=300;i++){var v=F.x0+i*(F.x1-F.x0)/300;i?g.lineTo(X(v),Y(F.f(v))):g.moveTo(X(v),Y(F.f(v)))}g.stroke();
   var y0=F.f(xx),ms=(F.f(xx+h)-y0)/h,mt=F.d(xx),L=function(m,col,dash){g.strokeStyle=col;g.lineWidth=dash?2:2.5;g.setLineDash(dash?[6,4]:[]);g.beginPath();g.moveTo(X(F.x0),Y(y0+m*(F.x0-xx)));g.lineTo(X(F.x1),Y(y0+m*(F.x1-xx)));g.stroke();g.setLineDash([])};
   L(ms,c.d,1);L(mt,c.red,0);[[xx,c.red],[xx+h,c.d]].forEach(function(p){g.fillStyle=p[1];g.beginPath();g.arc(X(p[0]),Y(F.f(p[0])),5.5,0,6.3);g.fill()});g.restore();
   nxvText(g,"y = "+F.lab,ox+8,oy+16,c.a,12,"left",800);
   nxvText(g,T3("secant slope ","наклон секущей ","kesuvchi qiyaligi ")+fmt(ms,3),ox,H-24,c.d,12,"left",800);nxvText(g,"f′("+fmt(xx,2)+") = "+fmt(mt,3)+T3("  (tangent)","  (касательная)","  (urinma)"),ox,H-7,c.red,12.5,"left",800)}
  C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- Riemann sums ---------------- */
var RF={sq:{f:function(x){return x*x},a:0,b:3,ex:9,lab:"x²  [0, 3]"},sn:{f:Math.sin,a:0,b:Math.PI,ex:2,lab:"sin x  [0, π]"},rt:{f:Math.sqrt,a:0,b:4,ex:16/3,lab:"√x  [0, 4]"}};
nxvDef("riemann",{icon:"barChart",t:t("Riemann sums: area with rectangles","Суммы Римана: площадь прямоугольниками","Riman yigʻindilari: toʻrtburchaklar bilan yuza"),
 d:t("Cover the area under the curve with n rectangles, using the left end, right end or midpoint of each strip for the height. As n grows the sum closes in on the exact integral; midpoints get there fastest.","Покрой площадь под кривой n прямоугольниками, беря высоту в левом конце, правом конце или середине каждой полосы. С ростом n сумма приближается к точному интегралу; середины — быстрее всего.","Egri ostidagi yuzani n ta toʻrtburchak bilan qoplang. n oshgani sari yigʻindi aniq integralga yaqinlashadi."),
 init:function(st,el){var C=nxvCanvas(st,.55,340),key="sq",n=6,m="L";
  nxvSeg(nxvRow(st,"nxv-btns"),[["sq","x²"],["sn","sin x"],["rt","√x"]],"sq",function(v){key=v;draw()});
  nxvSeg(nxvRow(st,"nxv-btns"),[["L",T3("Left","Левые","Chap")],["R",T3("Right","Правые","Oʻng")],["M",T3("Midpoint","Середины","Oʻrta")]],"L",function(v){m=v;draw()});
  nxvSlider(nxvRow(st,"nxv-sls"),T3("Number of rectangles n","Число прямоугольников n","Toʻrtburchaklar soni n"),1,80,1,6,null,function(v){n=v;draw()});
  function draw(){var g=C.g,w=C.w,H=C.h,c=nxvCol(),F=RF[key],ymax=key==="sq"?9.5:key==="sn"?1.15:2.2,ox=30,oy=12,gw=w-46,gh=H-56,X=function(v){return ox+(v-F.a)/(F.b-F.a)*gw},Y=function(v){return oy+gh-v/ymax*gh},dx=(F.b-F.a)/n,S=0;
   g.fillStyle=c.bg;g.fillRect(0,0,w,H);g.strokeStyle=c.axis;g.lineWidth=1;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox,oy+gh);g.lineTo(ox+gw,oy+gh);g.stroke();
   for(var i=0;i<n;i++){var xl=F.a+i*dx,xs=m==="L"?xl:m==="R"?xl+dx:xl+dx/2,hh=F.f(xs);S+=hh*dx;g.fillStyle=c.dark?"rgba(255,201,77,.35)":"rgba(255,180,40,.35)";g.strokeStyle=c.d;g.lineWidth=n>40?.5:1.2;g.fillRect(X(xl),Y(hh),X(xl+dx)-X(xl),Y(0)-Y(hh));g.strokeRect(X(xl),Y(hh),X(xl+dx)-X(xl),Y(0)-Y(hh))}
   g.strokeStyle=c.a;g.lineWidth=3;g.beginPath();for(var k=0;k<=200;k++){var v=F.a+k*(F.b-F.a)/200;k?g.lineTo(X(v),Y(F.f(v))):g.moveTo(X(v),Y(F.f(v)))}g.stroke();
   nxvText(g,"y = "+F.lab,ox+8,oy+14,c.a,12,"left",800);
   var err=S-F.ex;nxvText(g,"n = "+n+" · "+T3("sum ","сумма ","yigʻindi ")+fmt(S,4)+" · "+T3("exact ","точно ","aniq ")+fmt(F.ex,4)+" · "+T3("error ","ошибка ","xato ")+(err>=0?"+":"−")+fmt(Math.abs(err),4),ox,H-10,Math.abs(err)<.01?c.c:c.ink,12,"left",800)}
  C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- partial sums of series ---------------- */
var SER={g:{t:function(k){return Math.pow(.5,k)},lim:1,lab:"1/2 + 1/4 + 1/8 + …",lim_t:"→ 1"},b:{t:function(k){return 1/(k*k)},lim:Math.PI*Math.PI/6,lab:"1 + 1/4 + 1/9 + …",lim_t:"→ π²/6 ≈ 1.645"},al:{t:function(k){return (k%2?1:-1)/k},lim:Math.LN2,lab:"1 − 1/2 + 1/3 − …",lim_t:"→ ln 2 ≈ 0.693"},h:{t:function(k){return 1/k},lim:null,lab:"1 + 1/2 + 1/3 + …",lim_t:"→ ∞"}};
nxvDef("series",{icon:"infinity",t:t("Partial sums: does the series converge?","Частичные суммы: сходится ли ряд?","Qisman yigʻindilar: qator yaqinlashadimi?"),
 d:t("Each bar is a partial sum Sₙ = a₁ + … + aₙ. A convergent series settles on a limit (dashed line); the harmonic series keeps creeping up forever — slowly, but without bound — even though its terms shrink to zero.","Каждый столбик — частичная сумма Sₙ = a₁ + … + aₙ. Сходящийся ряд успокаивается на пределе (пунктир); гармонический ряд ползёт вверх вечно — медленно, но без ограничения, — хотя его члены стремятся к нулю.","Har ustun — qisman yigʻindi Sₙ. Yaqinlashuvchi qator chegaraga oʻrnashadi; garmonik qator cheksiz oʻsadi."),
 init:function(st,el){var C=nxvCanvas(st,.5,320),key="g",N=20;
  nxvSeg(nxvRow(st,"nxv-btns"),[["g","Σ 1/2ⁿ"],["b","Σ 1/n²"],["al","Σ (−1)ⁿ⁺¹/n"],["h","Σ 1/n"]],"g",function(v){key=v;draw()});
  nxvSlider(nxvRow(st,"nxv-sls"),T3("Number of terms n","Число членов n","Hadlar soni n"),1,200,1,20,null,function(v){N=v;draw()});
  function draw(){var g=C.g,w=C.w,H=C.h,c=nxvCol(),Sx=SER[key],ps=[],s=0;for(var k=1;k<=N;k++){s+=Sx.t(k);ps.push(s)}var top=key==="h"?Math.max(6.5,s*1.1):Sx.lim*1.25,ox=36,oy=12,gw=w-50,gh=H-54,Y=function(v){return oy+gh-v/top*gh},bw=gw/N;
   g.fillStyle=c.bg;g.fillRect(0,0,w,H);g.strokeStyle=c.axis;g.lineWidth=1;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox,oy+gh);g.lineTo(ox+gw,oy+gh);g.stroke();
   ps.forEach(function(v,i){g.fillStyle=i===N-1?c.b:c.a;g.globalAlpha=i===N-1?1:.7;g.fillRect(ox+i*bw+bw*.12,Y(Math.max(0,v)),Math.max(1,bw*.76),Y(0)-Y(Math.max(0,v)));g.globalAlpha=1});
   if(Sx.lim){g.strokeStyle=c.red;g.setLineDash([5,4]);g.beginPath();g.moveTo(ox,Y(Sx.lim));g.lineTo(ox+gw,Y(Sx.lim));g.stroke();g.setLineDash([])}
   [0,top/2,top].forEach(function(v){nxvText(g,fmt(v,1),ox-6,Y(v)+4,c.ink2,10,"right")});
   nxvText(g,Sx.lab+"  "+Sx.lim_t.replace(".",T3(".",",",",")),ox+8,oy+14,c.ink,12,"left",800);
   nxvText(g,"S"+N+" = "+fmt(s,4)+(Sx.lim?" · "+T3("gap to the limit ","до предела ","chegaragacha ")+fmt(Math.abs(Sx.lim-s),4):""),ox,H-10,key==="h"?c.red:c.c,12.5,"left",800)}
  C.onresize=draw;el.__redraw=draw;draw()}});
})();
