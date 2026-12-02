/* =====================================================================
   AXIOM NEXUS — living illustrations for the round-4 units
   gas (particles in a box), circuit (series / parallel bulbs), galvanic
   (two-metal cell), sir (epidemic model), lotka (predator and prey),
   twins (twin-study simulator), chunk (memory chunking test), matrix
   (2 × 2 transformations), galton (bean machine).
   Values: E° from the standard table (Mg −2.37 … Ag +0.80 V); SIR with an
   infectious period of 7 days; Lotka–Volterra δ = 0.1, γ = 0.4.
   ===================================================================== */
(function(){var t=tri;
function fmt(x,d){return x.toFixed(d).replace(".",T3(".",",",",")).replace("-","−")}
function gauss(){var u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v)}
function axes(g,c,x0,y0,x1,y1){g.strokeStyle=c.axis;g.lineWidth=1;g.beginPath();g.moveTo(x0,y1);g.lineTo(x0,y0);g.lineTo(x1,y0);g.stroke()}

/* ---------------- gas: particles in a box with a piston ---------------- */
nxvDef("gas",{icon:"flame",t:t("A box of gas","Ящик с газом","Gazli quti"),
 d:t("Every dot is a particle. Temperature sets how fast they move; the piston sets the volume; the slider adds particles. The pressure is measured by counting the push of every hit on the piston — and it matches the ideal-gas law pV = nRT (scaled so 80 particles at 300 K in the full box give 101 kPa).","Каждая точка — частица. Температура задаёт их скорость, поршень — объём, ползунок добавляет частицы. Давление измеряется по ударам частиц о поршень — и совпадает с уравнением pV = nRT (масштаб: 80 частиц при 300 К в полном ящике дают 101 кПа).","Har bir nuqta — zarracha. Harorat tezlikni, porshen hajmni belgilaydi. Bosim porshenga urilishlardan oʻlchanadi va pV = nRT ga mos keladi."),
 init:function(st,el){var C=nxvCanvas(st,.52,340),T=300,V=1,N=80,P=[],aI=0,aT=0,bx,by,bw,bh;var row=nxvRow(st,"nxv-sls");
  nxvSlider(row,T3("Temperature (K)","Температура (К)","Harorat (K)"),100,600,10,300,null,function(v){var k=Math.sqrt(v/T);P.forEach(function(p){p.vx*=k;p.vy*=k});T=v;tick0()});
  nxvSlider(row,T3("Volume (% of box)","Объём (% ящика)","Hajm (%)"),30,100,1,100,null,function(v){V=v/100;tick0()});
  nxvSlider(row,T3("Number of particles","Число частиц","Zarrachalar soni"),20,160,1,80,null,function(v){N=v;fill();tick0()});
  var out=nxvOut(st);
  function geo(){bx=14;by=14;bw=C.w-28;bh=C.h-28}
  function s0(){return .8*bw*Math.sqrt(T/300)}
  function mk(){var a=Math.random()*6.2832,s=s0()*(.5+Math.random()),xp=bx+bw*V;return {x:bx+6+Math.random()*(xp-bx-12),y:by+6+Math.random()*(bh-12),vx:Math.cos(a)*s,vy:Math.sin(a)*s}}
  function norm(){var s2=0;P.forEach(function(p){s2+=p.vx*p.vx+p.vy*p.vy});var want=1.0833*s0()*s0()*P.length;if(s2>0){var k=Math.sqrt(want/s2);P.forEach(function(p){p.vx*=k;p.vy*=k})}}
  function fill(){while(P.length<N)P.push(mk());if(P.length>N)P.length=N;norm()}
  function theory(){return 101*(N/80)*(T/300)/V}
  function tick0(){aI=0;aT=0}
  var lastW=0;C.onresize=function(){var ow=bw,oh=bh;geo();if(lastW&&ow){P.forEach(function(p){p.x=bx+(p.x-14)*bw/ow;p.y=by+(p.y-14)*bh/oh;p.vx*=bw/ow;p.vy*=bw/ow});norm()}lastW=C.w;draw()};
  geo();fill();
  function step(dt){var xp=bx+bw*V,r=3.5,imp=0;for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.x<bx+r){p.x=Math.min(2*(bx+r)-p.x,xp-r);if(p.vx<0){imp+=-2*p.vx;p.vx=-p.vx}}if(p.x>xp-r){p.x=Math.max(2*(xp-r)-p.x,bx+r);if(p.vx>0){imp+=2*p.vx;p.vx=-p.vx}}
    if(p.y<by+r){p.y=Math.min(2*(by+r)-p.y,by+bh-r);if(p.vy<0){imp+=-2*p.vy;p.vy=-p.vy}}if(p.y>by+bh-r){p.y=Math.max(2*(by+bh-r)-p.y,by+r);if(p.vy>0){imp+=2*p.vy;p.vy=-p.vy}}}
   var k=Math.exp(-dt/5);aI=aI*k+imp/(2*((bx+bw*V-bx-7)+(bh-7)));aT=aT*k+dt;imp=0}
  function meas(){if(aT<.6)return theory();var sref=.8*bw,ref=80*(sref*sref*1.0833/2)/((bw-7)*(bh-7));return (aI/aT)*101/ref}
  function draw(){var g=C.g,c=nxvCol(),w=C.w,h=C.h,xp=bx+bw*V;g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   g.fillStyle=c.panel;g.fillRect(bx,by,xp-bx,bh);g.strokeStyle=c.axis;g.lineWidth=2;g.strokeRect(bx,by,bw,bh);
   g.fillStyle=c.dark?"#3a4366":"#c9cfe3";g.fillRect(xp,by,8,bh);g.fillRect(xp+8,by+bh/2-5,bx+bw-xp-8+10,10);
   var sm=s0();P.forEach(function(p){var sp=Math.hypot(p.vx,p.vy)/sm,f=Math.max(0,Math.min(1,(sp-.5)/1));g.fillStyle="rgb("+Math.round(79+f*176)+","+Math.round(168-f*74)+","+Math.round(255-f*141)+")";g.beginPath();g.arc(p.x,p.y,3.5,0,6.3);g.fill()});
   out.innerHTML=T3("Pressure from collisions: ","Давление по ударам: ","Urilishlardan bosim: ")+"<b>"+Math.round(meas())+" "+T3("kPa","кПа","kPa")+"</b> · "+T3("ideal-gas law predicts ","уравнение газа даёт ","ideal gaz qonuni: ")+"<b>"+Math.round(theory())+" "+T3("kPa","кПа","kPa")+"</b> · pV/(NT) = "+T3("constant","const","doimiy")}
  var L=nxvLoop(el,function(dt){if(dt)step(dt);draw()});el.__redraw=draw;draw()}});

/* ---------------- circuit: two bulbs, series or parallel ---------------- */
nxvDef("circuit",{icon:"zap",t:t("Series or parallel?","Последовательно или параллельно?","Ketma-ket yoki parallel?"),
 d:t("Two bulbs on one battery. In series the same current flows through both and they share the voltage; in parallel each gets the full voltage and the battery supplies the sum of the branch currents. Moving dots show the current; glow shows the power P = I²R.","Две лампы на одной батарее. Последовательно через обе идёт один ток, и они делят напряжение; параллельно каждая получает полное напряжение, а батарея отдаёт сумму токов ветвей. Точки показывают ток, свечение — мощность P = I²R.","Bitta batareyada ikki lampa. Ketma-ket — tok bir xil, kuchlanish boʻlinadi; parallel — har biri toʻliq kuchlanish oladi."),
 init:function(st,el){var C=nxvCanvas(st,.55,330),mode="s",R1=6,R2=3,V=6,ph=0;
  var sr=nxvRow(st);nxvSeg(sr,[["s",T3("Series","Последовательно","Ketma-ket")],["p",T3("Parallel","Параллельно","Parallel")]],"s",function(v){mode=v;draw()});
  var row=nxvRow(st,"nxv-sls");nxvSlider(row,T3("Battery voltage (V)","Напряжение батареи (В)","Kuchlanish (V)"),1,12,1,6,null,function(v){V=v;draw()});
  nxvSlider(row,"R₁ (Ω)",1,20,1,6,null,function(v){R1=v;draw()});nxvSlider(row,"R₂ (Ω)",1,20,1,3,null,function(v){R2=v;draw()});
  var out=nxvOut(st);
  function calc(){if(mode==="s"){var R=R1+R2,I=V/R;return {R:R,I:I,I1:I,I2:I,V1:I*R1,V2:I*R2}}var I1=V/R1,I2=V/R2;return {R:1/(1/R1+1/R2),I:I1+I2,I1:I1,I2:I2,V1:V,V2:V}}
  function along(pts,s){var tot=0,seg=[];for(var i=1;i<pts.length;i++){var l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(l);tot+=l}s=((s%tot)+tot)%tot;for(var j=0;j<seg.length;j++){if(s<=seg[j]){var f=s/seg[j];return [pts[j][0]+(pts[j+1][0]-pts[j][0])*f,pts[j][1]+(pts[j+1][1]-pts[j][1])*f]}s-=seg[j]}return pts[0]}
  function bulb(g,c,x,y,P,lab){var b=Math.min(1,P/18);var gr=g.createRadialGradient(x,y,2,x,y,34);gr.addColorStop(0,"rgba(255,214,90,"+(.25+.75*b)+")");gr.addColorStop(1,"rgba(255,214,90,0)");g.fillStyle=gr;g.beginPath();g.arc(x,y,34,0,6.3);g.fill();
   g.fillStyle=c.panel;g.strokeStyle=c.ink2;g.lineWidth=2;g.beginPath();g.arc(x,y,13,0,6.3);g.fill();g.stroke();g.fillStyle="rgba(255,200,60,"+(.15+.85*b)+")";g.beginPath();g.arc(x,y,10,0,6.3);g.fill();nxvText(g,lab,x,y+30,c.ink,11.5,"center",800)}
  function draw(){var g=C.g,c=nxvCol(),w=C.w,h=C.h,L=40,Rr=w-40,T=40,B=h-44,r=calc();g.fillStyle=c.bg;g.fillRect(0,0,w,h);g.strokeStyle=c.ink2;g.lineWidth=3;
   var paths,bulbs;if(mode==="s"){paths=[[[L,B],[L,T],[Rr,T],[Rr,B],[L,B]]];g.strokeRect(L,T,Rr-L,B-T);bulbs=[[L+(Rr-L)*.38,T,r.I1*r.I1*R1,"R₁"],[L+(Rr-L)*.72,T,r.I2*r.I2*R2,"R₂"]]}
   else{var x1=L+(Rr-L)*.55;paths=[[[L,B],[L,T],[x1,T],[x1,B],[L,B]],[[L,B],[L,T],[Rr,T],[Rr,B],[L,B]]];g.beginPath();g.moveTo(L,B);g.lineTo(L,T);g.lineTo(Rr,T);g.lineTo(Rr,B);g.lineTo(L,B);g.moveTo(x1,T);g.lineTo(x1,B);g.stroke();bulbs=[[x1,(T+B)/2,r.I1*r.I1*R1,"R₁"],[Rr,(T+B)/2,r.I2*r.I2*R2,"R₂"]]}
   var my=(T+B)/2;g.fillStyle=c.bg;g.fillRect(L-14,my-12,28,24);g.strokeStyle=c.ink;g.lineWidth=3;g.beginPath();g.moveTo(L-14,my-8);g.lineTo(L+14,my-8);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(L-7,my+6);g.lineTo(L+7,my+6);g.stroke();nxvText(g,"+",L-22,my-4,c.red,14,"center",800);nxvText(g,V+" V",L+20,my+5,c.ink,12,"left",800);
   var cur=mode==="s"?[r.I]:[r.I1,r.I2];paths.forEach(function(pts,k){g.fillStyle=k?c.b:c.a;for(var i=0;i<16;i++){var q=along(pts,ph*cur[k]*30+i*((2*(Rr-L)+2*(B-T))/16));g.beginPath();g.arc(q[0],q[1],3,0,6.3);g.fill()}});
   bulbs.forEach(function(b){bulb(g,c,b[0],b[1],b[2],b[3])});
   out.innerHTML=T3("Total resistance ","Общее сопротивление ","Umumiy qarshilik ")+"<b>"+fmt(r.R,2)+" Ω</b> · "+T3("battery current ","ток батареи ","batareya toki ")+"<b>"+fmt(r.I,2)+" A</b><br>R₁: "+fmt(r.V1,2)+" V, "+fmt(r.I1,2)+" A, "+fmt(r.I1*r.I1*R1,1)+" W · R₂: "+fmt(r.V2,2)+" V, "+fmt(r.I2,2)+" A, "+fmt(r.I2*r.I2*R2,1)+" W"}
  C.onresize=draw;nxvLoop(el,function(dt){ph+=dt;draw()});el.__redraw=draw;draw()}});

/* ---------------- galvanic cell from two metals ---------------- */
var METALS=[["Mg",-2.37],["Al",-1.66],["Zn",-0.76],["Fe",-0.44],["Pb",-0.13],["Cu",0.34],["Ag",0.80]];
nxvDef("galvanic",{icon:"flask",t:t("Build a cell from two metals","Собери элемент из двух металлов","Ikki metalldan element yasang"),
 d:t("Pick a metal for each beaker. The metal with the more negative standard potential E° is oxidised and becomes the anode; electrons flow through the wire to the other metal (the cathode). Voltage = E°(cathode) − E°(anode).","Выбери металл для каждого стакана. Металл с более отрицательным E° окисляется и становится анодом; электроны текут по проводу к другому металлу (катоду). Напряжение = E°(катод) − E°(анод).","Har bir stakan uchun metall tanlang. E° manfiyroq metall oksidlanadi (anod); elektronlar katodga oqadi. Kuchlanish = E°(katod) − E°(anod)."),
 init:function(st,el){var C=nxvCanvas(st,.55,320),A=2,B=5,ph=0;
  var row=nxvRow(st,"nxv-sels");function sel(lab,v,on){var w=document.createElement("label");w.className="nxv-sl";w.innerHTML='<span>'+lab+'</span><select class="nxv-select">'+METALS.map(function(m,i){return '<option value="'+i+'"'+(i===v?" selected":"")+'>'+m[0]+' ('+(m[1]>0?"+":"")+fmt(m[1],2)+' V)</option>'}).join("")+'</select>';row.appendChild(w);w.querySelector("select").onchange=function(){on(+this.value)}}
  sel(T3("Left beaker","Левый стакан","Chap stakan"),A,function(v){A=v;draw()});sel(T3("Right beaker","Правый стакан","Oʻng stakan"),B,function(v){B=v;draw()});
  var out=nxvOut(st);
  function draw(){var g=C.g,c=nxvCol(),w=C.w,h=C.h,ea=METALS[A][1],eb=METALS[B][1],E=Math.abs(eb-ea),left=ea<eb,same=A===B;g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   var bw=Math.min(130,w*.3),y0=h*.38,bh=h*.44,xl=w*.25,xr=w*.75;
   [[xl,A],[xr,B]].forEach(function(o,i){var x=o[0];g.strokeStyle=c.ink2;g.lineWidth=2;g.beginPath();g.moveTo(x-bw/2,y0);g.lineTo(x-bw/2,y0+bh);g.lineTo(x+bw/2,y0+bh);g.lineTo(x+bw/2,y0);g.stroke();g.fillStyle=i?"rgba(79,168,255,.16)":"rgba(154,167,184,.2)";g.fillRect(x-bw/2+2,y0+bh*.25,bw-4,bh*.75-2);
    g.fillStyle=METALS[o[1]][0]==="Cu"?"#d9824a":METALS[o[1]][0]==="Ag"?"#c9d1dc":METALS[o[1]][0]==="Pb"?"#7c8597":"#a7b1c2";g.fillRect(x-9,y0-30,18,bh*.85);nxvText(g,METALS[o[1]][0],x,y0-36,c.ink,13,"center",800);
    var role=same?"":((i===0)===left?T3("anode (−): oxidation","анод (−): окисление","anod (−): oksidlanish"):T3("cathode (+): reduction","катод (+): восстановление","katod (+): qaytarilish"));nxvText(g,role,x,y0+bh+16,(i===0)===left?c.red:c.c,11,"center",800)});
   g.strokeStyle="rgba(255,201,77,.55)";g.lineWidth=10;g.beginPath();g.moveTo(xl+bw*.3,y0+bh*.45);g.lineTo(xl+bw*.3,y0-8);g.lineTo(xr-bw*.3,y0-8);g.lineTo(xr-bw*.3,y0+bh*.45);g.stroke();
   var wy=24;g.strokeStyle=c.ink2;g.lineWidth=2.5;g.beginPath();g.moveTo(xl,y0-30);g.lineTo(xl,wy);g.lineTo(xr,wy);g.lineTo(xr,y0-30);g.stroke();
   g.fillStyle=c.panel;g.beginPath();g.arc(w/2,wy,18,0,6.3);g.fill();g.strokeStyle=c.ink;g.stroke();nxvText(g,fmt(E,2)+" V",w/2,wy+36,c.ink,13,"center",800);nxvText(g,"V",w/2,wy+5,c.ink,13,"center",800);
   if(!same&&E>0){var dir=left?1:-1;g.fillStyle=c.red;for(var i=0;i<7;i++){var f=((ph*(.25+E*.15)+i/7)%1),x=dir>0?xl+f*(xr-xl):xr-f*(xr-xl);if(Math.abs(x-w/2)<22)continue;g.beginPath();g.arc(x,wy,3.5,0,6.3);g.fill()}nxvText(g,"e⁻ "+(dir>0?"→":"←"),w/2+(dir>0?60:-60),wy-8,c.red,12,"center",800)}
   var an=left?METALS[A][0]:METALS[B][0],ca=left?METALS[B][0]:METALS[A][0];
   out.innerHTML=same?T3("Same metal on both sides: no difference in E°, so no voltage.","Одинаковый металл с обеих сторон: разницы E° нет, напряжения нет.","Ikkala tomonda bir xil metall: kuchlanish yoʻq."):T3("Anode: ","Анод: ","Anod: ")+"<b>"+an+"</b> → "+an+"ⁿ⁺ + ne⁻ · "+T3("cathode: ","катод: ","katod: ")+"<b>"+ca+"</b>ⁿ⁺ + ne⁻ → "+ca+" · E = "+fmt(Math.max(ea,eb),2)+" − ("+fmt(Math.min(ea,eb),2)+") = <b>"+fmt(E,2)+" V</b>"}
  C.onresize=draw;nxvLoop(el,function(dt){ph+=dt;draw()});el.__redraw=draw;draw()}});

/* ---------------- SIR epidemic ---------------- */
nxvDef("sir",{icon:"shield",t:t("An epidemic in a town of 10 000","Эпидемия в городе на 10 000 человек","10 000 kishilik shaharda epidemiya"),
 d:t("A simple SIR model: susceptible people catch the disease from infected ones, who recover after about a week. R₀ is the number each case infects in a fully susceptible town; vaccination removes people from the susceptible group; measures cut contacts. When the effective R at the start is below 1, the outbreak fizzles out.","Простая модель SIR: восприимчивые заражаются от больных, которые выздоравливают примерно через неделю. R₀ — сколько заражает один больной в полностью восприимчивом городе; прививки выводят людей из восприимчивых; меры сокращают контакты. Если эффективное R в начале меньше 1, вспышка затухает.","Oddiy SIR modeli: moyillar kasallardan yuqtiradi, kasallar ~1 haftada tuzaladi. Boshlangʻich samarali R 1 dan kichik boʻlsa, epidemiya soʻnadi."),
 init:function(st,el){var C=nxvCanvas(st,.55,330),R0=2.5,vac=0,mes=0;var row=nxvRow(st,"nxv-sls");
  nxvSlider(row,"R₀",.8,6,.1,2.5,function(v){return fmt(v,1)},function(v){R0=v;draw()});
  nxvSlider(row,T3("Vaccinated before (%)","Привиты заранее (%)","Oldindan emlangan (%)"),0,95,1,0,null,function(v){vac=v/100;draw()});
  nxvSlider(row,T3("Contacts cut by measures (%)","Контакты сокращены мерами (%)","Choralar bilan kamaytirilgan aloqalar (%)"),0,70,1,0,null,function(v){mes=v/100;draw()});
  var out=nxvOut(st);
  function sim(){var N=1e4,g=1/7,b=R0*g*(1-mes),S=N*(1-vac)-10,I=10,R=N*vac,res=[],pk=0,pd=0;if(S<0){S=0}for(var d=0;d<=300;d++){res.push([S,I,R]);if(I>pk){pk=I;pd=d}for(var k=0;k<10;k++){var inf=b*S*I/N*.1,rec=g*I*.1;S-=inf;I+=inf-rec;R+=rec}}return {res:res,pk:pk,pd:pd,tot:(res[300][2]-N*vac+res[300][1])}}
  function draw(){var g=C.g,c=nxvCol(),w=C.w,h=C.h,s=sim(),ox=46,oy=h-30,gw=w-60,gh=h-74,X=function(d){return ox+d/300*gw},Y=function(v){return oy-v/1e4*gh};g.fillStyle=c.bg;g.fillRect(0,0,w,h);axes(g,c,ox,oy,ox+gw,oy-gh);
   [0,.25,.5,.75,1].forEach(function(f){nxvText(g,Math.round(f*100)+"%",ox-6,Y(f*1e4)+4,c.ink2,10,"right")});[0,100,200,300].forEach(function(d){nxvText(g,d,X(d),oy+14,c.ink2,10,"center")});nxvText(g,T3("days →","дни →","kunlar →"),ox+gw,oy+26,c.ink2,10,"right");
   [[0,c.a,T3("susceptible","восприимчивые","moyil")],[2,c.c,T3("recovered / immune","выздоровевшие / привитые","tuzalgan / immun")],[1,c.red,T3("infected","заражённые","kasal")]].forEach(function(k){g.strokeStyle=k[1];g.lineWidth=k[0]===1?3.5:2.5;g.beginPath();s.res.forEach(function(r,d){var y=Y(r[k[0]]);d?g.lineTo(X(d),y):g.moveTo(X(d),y)});g.stroke()});
   var lx=ox,ly=13;g.font="600 10.5px Figtree,system-ui,sans-serif";[[c.a,T3("susceptible","восприимчивые","moyil")],[c.red,T3("infected","заражённые","kasal")],[c.c,T3("recovered / immune","выздоровевшие / привитые","tuzalgan / immun")]].forEach(function(k){var tw=g.measureText(k[1]).width;if(lx+tw+16>w-6){lx=ox;ly+=15}g.fillStyle=k[0];g.fillRect(lx,ly-5,10,4);nxvText(g,k[1],lx+14,ly,c.ink2,10.5);g.font="600 10.5px Figtree,system-ui,sans-serif";lx+=tw+28});
   var Re=R0*(1-mes)*(1-vac);out.innerHTML=T3("Effective R at the start: ","Эффективное R в начале: ","Boshlangʻich samarali R: ")+"<b style='color:"+(Re<1?c.c:c.red)+"'>"+fmt(Re,2)+"</b> · "+T3("peak: ","пик: ","choʻqqi: ")+"<b>"+Math.round(s.pk)+"</b> "+T3("ill at once, day ","больных одновременно, день ","bir vaqtda, kun ")+s.pd+" · "+T3("ever infected: ","переболели: ","jami kasallangan: ")+"<b>"+Math.round(Math.max(0,s.tot)/100)+"%</b> "+T3("of the town","города","shahar")+" · "+T3("herd-immunity threshold 1 − 1/R₀ = ","порог коллективного иммунитета 1 − 1/R₀ = ","jamoaviy immunitet chegarasi = ")+(R0>1?Math.round((1-1/R0)*100)+"%":"—")}
  C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- Lotka–Volterra predator and prey ---------------- */
nxvDef("lotka",{icon:"tree",t:t("Hares and lynx","Зайцы и рыси","Quyonlar va silovsinlar"),
 d:t("The Lotka–Volterra model: hares breed at rate α and are eaten at a rate set by β; lynx grow by eating hares and die off without them. The populations cycle, and each lynx peak comes a little after a hare peak.","Модель Лотки — Вольтерры: зайцы размножаются со скоростью α и поедаются со скоростью, заданной β; рыси растут, поедая зайцев, и вымирают без них. Численности колеблются, и каждый пик рысей наступает чуть позже пика зайцев.","Lotka–Volterra modeli: populyatsiyalar tebranadi, silovsin choʻqqisi quyon choʻqqisidan biroz keyin keladi."),
 init:function(st,el){var C=nxvCanvas(st,.55,320),al=1.1,be=.4;var row=nxvRow(st,"nxv-sls");
  nxvSlider(row,T3("Hare birth rate α","Рождаемость зайцев α","Quyon tugʻilishi α"),.6,1.6,.05,1.1,function(v){return fmt(v,2)},function(v){al=v;draw()});
  nxvSlider(row,T3("Hunting success β","Успешность охоты β","Ov muvaffaqiyati β"),.2,.7,.01,.4,function(v){return fmt(v,2)},function(v){be=v;draw()});
  var out=nxvOut(st);
  function sim(){var x=7,y=4,de=.1,ga=.4,h=.01,res=[];function f(x,y){return [al*x-be*x*y,de*x*y-ga*y]}for(var i=0;i<=5000;i++){if(i%10===0)res.push([x,y]);var k1=f(x,y),k2=f(x+h/2*k1[0],y+h/2*k1[1]),k3=f(x+h/2*k2[0],y+h/2*k2[1]),k4=f(x+h*k3[0],y+h*k3[1]);x+=h/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);y+=h/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])}return res}
  function draw(){var g=C.g,c=nxvCol(),w=C.w,h=C.h,r=sim(),mx=0;r.forEach(function(p){mx=Math.max(mx,p[0],p[1])});mx*=1.08;var ox=40,oy=h-28,gw=w-54,gh=h-52,X=function(i){return ox+i/(r.length-1)*gw},Y=function(v){return oy-v/mx*gh};
   g.fillStyle=c.bg;g.fillRect(0,0,w,h);axes(g,c,ox,oy,ox+gw,oy-gh);nxvText(g,T3("time →","время →","vaqt →"),ox+gw,oy+20,c.ink2,10,"right");
   [[0,c.c,T3("hares","зайцы","quyonlar")],[1,c.red,T3("lynx","рыси","silovsinlar")]].forEach(function(k,j){g.strokeStyle=k[1];g.lineWidth=3;g.beginPath();r.forEach(function(p,i){var y=Y(p[k[0]]);i?g.lineTo(X(i),y):g.moveTo(X(i),y)});g.stroke();g.fillStyle=k[1];g.fillRect(ox+10,12+j*15,10,4);nxvText(g,k[2],ox+25,17+j*15,c.ink2,10.5)});
   var pk=function(k){var out=[];for(var i=1;i<r.length-1;i++)if(r[i][k]>r[i-1][k]&&r[i][k]>=r[i+1][k])out.push(i);return out},ph=pk(0),pl=pk(1),lag=null;if(ph.length&&pl.length){for(var j=0;j<pl.length;j++)if(pl[j]>ph[0]){lag=(pl[j]-ph[0])*.1;break}}
   var period=ph.length>1?(ph[1]-ph[0])*.1:null;
   out.innerHTML=T3("Peak hares: ","Пик зайцев: ","Quyonlar choʻqqisi: ")+"<b>"+fmt(Math.max.apply(null,r.map(function(p){return p[0]})),0)+"</b> · "+T3("peak lynx: ","пик рысей: ","silovsinlar choʻqqisi: ")+"<b>"+fmt(Math.max.apply(null,r.map(function(p){return p[1]})),0)+"</b>"+(period?" · "+T3("cycle length ","длина цикла ","sikl uzunligi ")+"<b>"+fmt(period,1)+"</b>":"")+(lag?" · "+T3("lynx peak lags by ","пик рысей отстаёт на ","silovsin choʻqqisi kechikishi ")+"<b>"+fmt(lag,1)+"</b>":"")+" "+T3("time units","ед. времени","vaqt birligi")}
  C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- twin-study simulator ---------------- */
nxvDef("twins",{icon:"user",t:t("A twin study simulator","Симулятор исследования близнецов","Egizaklar tadqiqoti simulyatori"),
 d:t("Set how much a trait depends on genes (A), the family environment twins share (C) and each person's unique experiences (E). The simulator creates 500 identical and 500 non-identical twin pairs, plots each pair, and recovers your settings with Falconer's formula h² = 2(r_MZ − r_DZ). Samples are random, so estimates wobble — just as in real research.","Задай, насколько признак зависит от генов (A), общей семейной среды близнецов (C) и уникального опыта каждого (E). Симулятор создаёт по 500 пар однояйцевых и разнояйцевых близнецов, рисует каждую пару и восстанавливает настройки по формуле Фальконера h² = 2(r_МЗ − r_ДЗ). Выборки случайны, поэтому оценки «гуляют» — как в настоящих исследованиях.","Genlar (A), umumiy muhit (C) va shaxsiy tajriba (E) ulushini belgilang. Simulyator 500 tadan egizak juftini yaratib, Falkoner formulasi bilan baholaydi."),
 init:function(st,el){var C=nxvCanvas(st,.5,300),Aa=.5,Cc=.2,data=null;var row=nxvRow(st,"nxv-sls");
  var sa=nxvSlider(row,T3("Genes A","Гены A","Genlar A"),0,1,.05,.5,function(v){return Math.round(v*100)+"%"},function(v){Aa=v;if(Aa+Cc>1){sc.set(1-Aa);return}gen();draw()});
  var sc=nxvSlider(row,T3("Shared environment C","Общая среда C","Umumiy muhit C"),0,1,.05,.2,function(v){return Math.round(v*100)+"%"},function(v){Cc=Math.min(v,1-Aa);gen();draw()});
  var hist=[];var br=nxvRow(st,"nxv-btns");nxvBtn(br,T3("Recruit a new sample","Набрать новую выборку","Yangi tanlama yigʻish"),"refresh",function(){gen();draw()});nxvBtn(br,T3("Run 20 studies","Провести 20 исследований","20 ta tadqiqot oʻtkazish"),"play",function(){for(var i=0;i<19;i++)gen();gen();draw()});
  var out=nxvOut(st);
  function corr(p){var n=p.length,mx=0,my=0;p.forEach(function(q){mx+=q[0];my+=q[1]});mx/=n;my/=n;var sxy=0,sx=0,sy=0;p.forEach(function(q){sxy+=(q[0]-mx)*(q[1]-my);sx+=(q[0]-mx)*(q[0]-mx);sy+=(q[1]-my)*(q[1]-my)});return sxy/Math.sqrt(sx*sy)}
  function gen(){var E=Math.max(0,1-Aa-Cc),mz=[],dz=[];for(var i=0;i<500;i++){var g=gauss(),cc=gauss();mz.push([Math.sqrt(Aa)*g+Math.sqrt(Cc)*cc+Math.sqrt(E)*gauss(),Math.sqrt(Aa)*g+Math.sqrt(Cc)*cc+Math.sqrt(E)*gauss()]);
    var g1=gauss(),g2=.5*g1+Math.sqrt(.75)*gauss(),c2=gauss();dz.push([Math.sqrt(Aa)*g1+Math.sqrt(Cc)*c2+Math.sqrt(E)*gauss(),Math.sqrt(Aa)*g2+Math.sqrt(Cc)*c2+Math.sqrt(E)*gauss()])}data={mz:mz,dz:dz,rm:corr(mz),rd:corr(dz)};var key=Aa.toFixed(2)+"|"+Cc.toFixed(2);if(hist.key!==key){hist=[];hist.key=key}hist.push(2*(data.rm-data.rd))}
  function plot(g,c,p,x0,y0,s,col,lab,r){g.strokeStyle=c.grid;g.lineWidth=1;g.strokeRect(x0,y0,s,s);g.fillStyle=col;p.forEach(function(q){var x=x0+s/2+Math.max(-3,Math.min(3,q[0]))*s/6.4,y=y0+s/2-Math.max(-3,Math.min(3,q[1]))*s/6.4;g.globalAlpha=.45;g.beginPath();g.arc(x,y,2.2,0,6.3);g.fill()});g.globalAlpha=1;nxvText(g,lab,x0+s/2,y0-8,c.ink,11.5,"center",800);nxvText(g,"r = "+fmt(r,2),x0+s/2,y0+s+16,col,12,"center",800)}
  function draw(){if(!data)gen();var g=C.g,c=nxvCol(),w=C.w,h=C.h,s=Math.min(h-50,(w-60)/2);g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   plot(g,c,data.mz,w/2-s-15,26,s,c.a,T3("identical twins (MZ)","однояйцевые (МЗ)","bir tuxumli (MZ)"),data.rm);plot(g,c,data.dz,w/2+15,26,s,c.b,T3("non-identical twins (DZ)","разнояйцевые (ДЗ)","ikki tuxumli (DZ)"),data.rd);
   var h2=2*(data.rm-data.rd),c2=2*data.rd-data.rm,e2=1-data.rm;out.innerHTML=T3("Your settings: ","Твои настройки: ","Sozlamalar: ")+"A "+Math.round(Aa*100)+"%, C "+Math.round(Cc*100)+"%, E "+Math.round(Math.max(0,1-Aa-Cc)*100)+"% · "+T3("estimated from the twins: ","оценка по близнецам: ","egizaklardan baho: ")+"<b>h² = "+fmt(h2,2)+"</b>, c² = "+fmt(c2,2)+", e² = "+fmt(e2,2)+(hist.length>1?"<br>"+T3("Average h² over your ","Среднее h² по твоим ","Tadqiqotlaringiz boʻyicha oʻrtacha h² (")+hist.length+T3(" studies: "," исследованиям: "," ta): ")+"<b>"+fmt(hist.reduce(function(a,b){return a+b},0)/hist.length,2)+"</b> · "+T3("range ","разброс ","oraliq ")+fmt(Math.min.apply(null,hist),2)+"–"+fmt(Math.max.apply(null,hist),2)+T3(" — single studies wobble; the average homes in on the truth."," — отдельные исследования «гуляют», а среднее приближается к истине."," — alohida tadqiqotlar tebranadi, oʻrtacha esa haqiqatga yaqinlashadi."):"")}
  C.onresize=draw;el.__redraw=draw;gen();draw()}});

/* ---------------- chunking memory test ---------------- */
var CHUNKS=["FBI","USA","NBA","BBC","CIA","DNA","SMS","PDF","CEO","GPS","VIP","ATM","UFO","WWW","USB","FAQ"];
nxvDef("chunk",{icon:"brain",t:t("Chunking in your own memory","Чанкинг в твоей памяти","Xotirangizda chanklash"),
 d:t("You'll see 12 letters for 4 seconds. Then type as many as you can, in order. Try both kinds: random letters, and letters that happen to form familiar abbreviations. Same number of letters — very different load on working memory.","Ты увидишь 12 букв на 4 секунды. Потом введи по порядку столько, сколько запомнил. Попробуй оба вида: случайные буквы и буквы, складывающиеся в знакомые сокращения. Число букв то же — нагрузка на рабочую память совсем разная.","12 ta harfni 4 soniya koʻrasiz, keyin eslaganingizni yozing. Tasodifiy harflar va tanish qisqartmalarni solishtiring."),
 init:function(st,el){var mode="r",target="",score={r:[],c:[]},timer=0;
  var sr=nxvRow(st);nxvSeg(sr,[["r",T3("Random letters","Случайные буквы","Tasodifiy harflar")],["c",T3("Familiar chunks","Знакомые блоки","Tanish bloklar")]],"r",function(v){mode=v;reset()});
  var box=document.createElement("div");box.className="nxv-chunk";st.appendChild(box);
  var out=nxvOut(st);
  function rnd(){var L="BCDFGHJKLMNPQRSTVWXZAEIOU",s="";for(var i=0;i<12;i++)s+=L[Math.floor(Math.random()*L.length)];return s}
  function chk(){var pool=CHUNKS.slice(),s="";for(var i=0;i<4;i++){var k=Math.floor(Math.random()*pool.length);s+=pool.splice(k,1)[0]}return s}
  function reset(){clearTimeout(timer);box.innerHTML='<button type="button" class="btn pri nxv-chunk-go">'+ic("play")+'<span>'+T3("Show me the letters","Показать буквы","Harflarni koʻrsat")+'</span></button>';box.querySelector("button").onclick=show;summ()}
  function show(){target=mode==="r"?rnd():chk();box.innerHTML='<div class="nxv-chunk-l" aria-live="polite">'+target+'</div><div class="nxv-chunk-bar"><i></i></div>';var bar=box.querySelector(".nxv-chunk-bar i");requestAnimationFrame(function(){bar.style.transition="width 4s linear";bar.style.width="0%"});timer=setTimeout(ask,4000)}
  function ask(){box.innerHTML='<input class="nxv-chunk-in" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="'+T3("type the letters in order","введи буквы по порядку","harflarni tartib bilan yozing")+'"><button type="button" class="btn pri">'+T3("Check","Проверить","Tekshirish")+'</button>';var inp=box.querySelector("input");inp.focus({preventScroll:true});var go=function(){check(inp.value)};box.querySelector("button").onclick=go;inp.onkeydown=function(e){if(e.key==="Enter")go()}}
  function check(v){v=(v||"").toUpperCase().replace(/[^A-Z]/g,"");var n=0;for(var i=0;i<12;i++)if(v[i]===target[i])n++;score[mode].push(n);
   var html="";for(var j=0;j<12;j++)html+='<span class="'+(v[j]===target[j]?"ok":"no")+'">'+target[j]+'</span>';box.innerHTML='<div class="nxv-chunk-l nxv-chunk-res">'+html+'</div><div class="nxv-chunk-n"><b>'+n+' / 12</b> '+T3("in the right place","на своих местах","toʻgʻri joyda")+'</div><button type="button" class="btn">'+ic("refresh")+'<span>'+T3("Try again","Ещё раз","Yana")+'</span></button>';box.querySelector("button").onclick=show;summ()}
  function avg(a){return a.length?fmt(a.reduce(function(x,y){return x+y},0)/a.length,1):"—"}
  function summ(){out.innerHTML=T3("Your average — random letters: ","Твой средний результат — случайные буквы: ","Oʻrtacha — tasodifiy: ")+"<b>"+avg(score.r)+"</b> "+T3("("+score.r.length+" tries)","("+score.r.length+" попыт.)","("+score.r.length+")")+" · "+T3("familiar chunks: ","знакомые блоки: ","tanish bloklar: ")+"<b>"+avg(score.c)+"</b> "+T3("("+score.c.length+" tries)","("+score.c.length+" попыт.)","("+score.c.length+")")}
  reset()}});

/* ---------------- 2 × 2 matrix transformations ---------------- */
nxvDef("matrix",{icon:"grid",t:t("A matrix moves the whole grid","Матрица двигает всю сетку","Matritsa butun toʻrni siljitadi"),
 d:t("The matrix [a b; c d] sends i = (1, 0) to the first column (a, c) and j = (0, 1) to the second column (b, d); the rest of the grid follows. The shaded unit square becomes a parallelogram whose area is |det| = |ad − bc|. A negative determinant means the plane has been flipped.","Матрица [a b; c d] переводит i = (1, 0) в первый столбец (a, c), а j = (0, 1) — во второй (b, d); вся сетка следует за ними. Закрашенный единичный квадрат становится параллелограммом площадью |det| = |ad − bc|. Отрицательный определитель значит, что плоскость перевёрнута.","[a b; c d] matritsasi i ni (a, c) ga, j ni (b, d) ga oʻtkazadi; yuzasi |ad − bc|."),
 init:function(st,el){var C=nxvCanvas(st,.62,380),M=[1,0,0,1],S=[];var row=nxvRow(st,"nxv-sls");
  ["a","b","c","d"].forEach(function(n,i){S.push(nxvSlider(row,n,-2,2,.1,M[i],function(v){return fmt(v,1)},function(v){M[i]=v;draw()}))});
  var br=nxvRow(st,"nxv-btns");[[T3("Identity","Единичная","Birlik"),[1,0,0,1]],[T3("Rotate 90°","Поворот 90°","90° burish"),[0,-1,1,0]],[T3("Shear","Сдвиг","Siljitish"),[1,1,0,1]],[T3("Reflect","Отражение","Aks"),[1,0,0,-1]],[T3("Squash (det 0)","Сплющить (det 0)","Siqish (det 0)"),[1,2,.5,1]]].forEach(function(p){nxvBtn(br,p[0],"",function(){p[1].forEach(function(v,i){S[i].set(v)})})});
  var out=nxvOut(st);
  function draw(){var g=C.g,c=nxvCol(),w=C.w,h=C.h,u=Math.min(w,h)/7.2,cx=w/2,cy=h/2,P=function(x,y){return [cx+(M[0]*x+M[1]*y)*u,cy-(M[2]*x+M[3]*y)*u]};g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   g.strokeStyle=c.grid;g.lineWidth=1;for(var k=-8;k<=8;k++){g.beginPath();g.moveTo(cx+k*u,0);g.lineTo(cx+k*u,h);g.moveTo(0,cy+k*u);g.lineTo(w,cy+k*u);g.stroke()}
   g.strokeStyle=c.dark?"rgba(127,156,255,.45)":"rgba(60,90,200,.35)";g.lineWidth=1.3;for(var j=-6;j<=6;j++){var a=P(j,-6),b=P(j,6);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();a=P(-6,j);b=P(6,j);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
   var q=[P(0,0),P(1,0),P(1,1),P(0,1)],det=M[0]*M[3]-M[1]*M[2];g.fillStyle=det<0?"rgba(255,94,114,.3)":"rgba(255,201,77,.35)";g.beginPath();q.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.fill();
   var i1=P(1,0),j1=P(0,1);nxvArrow(g,cx,cy,i1[0],i1[1],c.a,3.5,"i′");nxvArrow(g,cx,cy,j1[0],j1[1],c.b,3.5,"j′");
   var sp=T3(", ","; ","; ");out.innerHTML="i → ("+fmt(M[0],1)+sp+fmt(M[2],1)+") · j → ("+fmt(M[1],1)+sp+fmt(M[3],1)+") · det = "+fmt(M[0],1)+"·"+fmt(M[3],1)+" − "+fmt(M[1],1)+"·"+fmt(M[2],1)+" = <b>"+fmt(det,2)+"</b>"+(Math.abs(det)<1e-9?" — "+T3("the plane is squashed onto a line; no inverse","плоскость сплющена в прямую; обратной нет","tekislik chiziqqa siqildi; teskari yoʻq"):det<0?" — "+T3("flipped (mirror image)","перевёрнута (зеркально)","aks ettirilgan"):"")}
  C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- Galton board ---------------- */
nxvDef("galton",{icon:"dice",t:t("Galton's bean machine","Доска Гальтона","Galton taxtasi"),
 d:t("Each ball bounces right with probability p at every row of pins, so the bin it lands in follows a binomial distribution. One ball is unpredictable; thousands make a bell shape. The dashed line is the theoretical binomial curve.","На каждом ряду гвоздиков шарик отскакивает вправо с вероятностью p, поэтому ячейка, куда он попадает, подчиняется биномиальному распределению. Один шарик непредсказуем; тысячи складываются в колокол. Пунктир — теоретическая биномиальная кривая.","Har bir qatorda toʻp p ehtimol bilan oʻngga sakraydi; minglab toʻplar qoʻngʻiroq shaklini hosil qiladi."),
 init:function(st,el){var C=nxvCanvas(st,.7,420),n=10,p=.5,bins=[],queue=0,balls=[],tot=0;var row=nxvRow(st,"nxv-sls");
  nxvSlider(row,T3("Rows of pins","Рядов гвоздиков","Qatorlar"),4,14,1,10,null,function(v){n=v;clear()});
  nxvSlider(row,T3("Chance of bouncing right p","Вероятность отскока вправо p","Oʻngga sakrash ehtimoli p"),.2,.8,.05,.5,function(v){return fmt(v,2)},function(v){p=v;clear()});
  var br=nxvRow(st,"nxv-btns");nxvBtn(br,T3("Drop 1","Бросить 1","1 ta"),"play",function(){add(1)});nxvBtn(br,T3("Drop 100","Бросить 100","100 ta"),"play",function(){add(100)});nxvBtn(br,T3("Drop 1000","Бросить 1000","1000 ta"),"play",function(){add(1000)});nxvBtn(br,T3("Clear","Очистить","Tozalash"),"refresh",clear);
  var out=nxvOut(st);
  function clear(){bins=[];for(var i=0;i<=n;i++)bins.push(0);balls=[];queue=0;tot=0;draw()}
  function path(){var k=[],r=0;for(var i=0;i<n;i++){var right=Math.random()<p;k.push(right);if(right)r++}return {k:k,r:r,t:0}}
  function add(m){if(NX.rm()||m>=1000){var direct=NX.rm()?m:m-40;for(var i=0;i<direct;i++){bins[path().r]++;tot++}m-=direct}queue+=m;L.kick();draw()}
  function geom(){var w=C.w,h=C.h,top=18,pinH=h*.5,dy=pinH/n,dx=Math.min(dy*1.1,(w-30)/(n+2));return {w:w,h:h,top:top,dy:dy,dx:dx,cx:w/2,binTop:top+pinH+10}}
  function pos(b,G){var f=b.t,row=Math.min(n,Math.floor(f)),fr=f-row,x=0;for(var i=0;i<row;i++)x+=b.k[i]?.5:-.5;if(row<n)x+=(b.k[row]?.5:-.5)*fr;var y=G.top+f*G.dy;return [G.cx+x*G.dx,y]}
  function step(dt){var rel=Math.min(queue,Math.max(1,Math.round(dt*120)));for(var i=0;i<rel;i++){balls.push(path());queue--}for(var j=balls.length-1;j>=0;j--){var b=balls[j];b.t+=dt*n*1.4;if(b.t>=n){bins[b.r]++;tot++;balls.splice(j,1)}}}
  function binom(k){var c=1;for(var i=0;i<k;i++)c=c*(n-i)/(i+1);return c*Math.pow(p,k)*Math.pow(1-p,n-k)}
  function draw(){var g=C.g,c=nxvCol(),G=geom();g.fillStyle=c.bg;g.fillRect(0,0,G.w,G.h);g.fillStyle=c.ink2;
   for(var r=0;r<n;r++)for(var k=0;k<=r;k++){g.beginPath();g.arc(G.cx+(k-r/2)*G.dx,G.top+(r+.5)*G.dy,2.2,0,6.3);g.fill()}
   var bh=G.h-G.binTop-22,mx=Math.max(1,Math.max.apply(null,bins),tot*binom(Math.round(n*p))*1.05),bw=G.dx*.8;
   for(var i=0;i<=n;i++){var x=G.cx+(i-n/2)*G.dx,hh=bins[i]/mx*bh;g.fillStyle=c.a;g.globalAlpha=.75;g.fillRect(x-bw/2,G.binTop+bh-hh,bw,hh);g.globalAlpha=1;if(G.dx>16)nxvText(g,i,x,G.binTop+bh+14,c.ink2,9.5,"center")}
   if(tot>20){g.strokeStyle=c.red;g.setLineDash([5,4]);g.lineWidth=2;g.beginPath();for(var q=0;q<=n;q++){var xx=G.cx+(q-n/2)*G.dx,yy=G.binTop+bh-tot*binom(q)/mx*bh;q?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();g.setLineDash([])}
   g.fillStyle=c.b;balls.forEach(function(b){var pp=pos(b,G);g.beginPath();g.arc(pp[0],pp[1],3.2,0,6.3);g.fill()});
   var mean=0;bins.forEach(function(v,i){mean+=v*i});out.innerHTML=T3("Balls: ","Шариков: ","Toʻplar: ")+"<b>"+tot+"</b> · "+T3("average bin ","средняя ячейка ","oʻrtacha ")+"<b>"+(tot?fmt(mean/tot,2):"—")+"</b> · "+T3("theory np = ","теория np = ","nazariya np = ")+"<b>"+fmt(n*p,2)+"</b>, σ = √(np(1 − p)) = "+fmt(Math.sqrt(n*p*(1-p)),2)}
  var L=nxvLoop(el,function(dt){if(dt&&(balls.length||queue))step(dt);draw()});C.onresize=draw;el.__redraw=draw;clear();for(var z=0;z<300;z++){bins[path().r]++;tot++}draw()}});
})();
