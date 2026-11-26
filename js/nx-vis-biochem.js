/* =====================================================================
   AXIOM NEXUS — living illustrations: biochemistry
   hh       buffers & Henderson–Hasselbalch
   gibbs    ΔG = ΔH − TΔS, with ATP coupling
   mm       Michaelis–Menten kinetics and the three kinds of inhibitor
   glyco    glycolysis, one step at a time, with the ATP/NADH ledger
   ===================================================================== */
(function(){var t=tri;
function axes(g,c,x0,y0,x1,y1){g.strokeStyle=c.axis;g.lineWidth=1.5;g.beginPath();g.moveTo(x0,y1);g.lineTo(x0,y0);g.lineTo(x1,y0);g.stroke()}
function grid(g,c,x0,y0,x1,y1,nx,ny){g.strokeStyle=c.grid;g.lineWidth=1;for(var i=1;i<nx;i++){var x=x0+(x1-x0)*i/nx;g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.stroke()}for(var j=1;j<ny;j++){var y=y0+(y1-y0)*j/ny;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke()}}

/* ---------------- buffers ---------------- */
var ACIDS=[["4.76",t("Acetic acid","Уксусная кислота","Sirka kislotasi")],["6.1",t("Bicarbonate (blood)","Бикарбонат (кровь)","Bikarbonat (qon)")],["6.0",t("Histidine side chain","Боковая цепь гистидина","Gistidin yon zanjiri")],["7.2",t("Phosphate","Фосфат","Fosfat")],["9.25",t("Ammonium","Аммоний","Ammoniy")]];
nxvDef("hh",{icon:"flask",t:t("Buffer explorer: Henderson–Hasselbalch","Исследуй буфер: Хендерсон — Хассельбах","Bufer tadqiqoti: Xenderson — Xasselbalx"),
 d:t("The curve shows what fraction of a weak acid has lost its H⁺ at each pH. In the shaded zone (pKa ± 1) both forms are plentiful, so the buffer resists pH change best. Move the pH and read the ratio [A⁻]/[HA] = 10^(pH − pKa).","Кривая показывает, какая доля слабой кислоты потеряла H⁺ при каждом pH. В закрашенной зоне (pKa ± 1) много обеих форм, поэтому буфер лучше всего сопротивляется изменению pH. Двигай pH и смотри отношение [A⁻]/[HA] = 10^(pH − pKa).","Egri chiziq har bir pH da kuchsiz kislotaning qancha qismi H⁺ yoʻqotganini koʻrsatadi. Boʻyalgan zonada (pKa ± 1) ikkala shakl ham koʻp, shuning uchun bufer pH oʻzgarishiga eng yaxshi qarshilik qiladi."),
 init:function(st){var C=nxvCanvas(st,.5,340),pKa=6.1,pH=7.4,out;
  nxvSeg(nxvRow(st),ACIDS.map(function(a){return [a[0],T(a[1])]}),"6.1",function(v){pKa=+v;s1.set(pKa)});
  var row=nxvRow(st),s1=nxvSlider(row,"pKa",2,12,.05,pKa,function(v){return nxvFmt(v,2)},function(v){pKa=v;draw()}),s2=nxvSlider(row,"pH",0,14,.05,pH,function(v){return nxvFmt(v,2)},function(v){pH=v;draw()});out=nxvOut(st);
  function f(p){return 1/(1+Math.pow(10,pKa-p))}
  function draw(){var g=C.g,w=C.w,h=C.h,c=nxvCol(),x0=46,x1=w-16,y1=14,y0=h-34,X=function(p){return x0+p/14*(x1-x0)},Y=function(v){return y0-v*(y0-y1)};g.fillStyle=c.bg;g.fillRect(0,0,w,h);
   g.fillStyle=c.dark?"rgba(63,214,160,.12)":"rgba(63,214,160,.18)";g.fillRect(X(Math.max(0,pKa-1)),y1,X(Math.min(14,pKa+1))-X(Math.max(0,pKa-1)),y0-y1);
   grid(g,c,x0,y1,x1,y0,14,4);axes(g,c,x0,y0,x1,y1);for(var k=0;k<=14;k+=2)nxvText(g,k+"",X(k),y0+16,c.ink2,11,"center");nxvText(g,"pH",x1,y0+28,c.ink2,11,"right");
   ["0%","50%","100%"].forEach(function(s,i){nxvText(g,s,x0-6,Y(i/2)+4,c.ink2,10,"right")});
   g.strokeStyle=c.c;g.lineWidth=3;g.beginPath();for(var i=0;i<=200;i++){var p=i/200*14;i?g.lineTo(X(p),Y(f(p))):g.moveTo(X(p),Y(f(p)))}g.stroke();
   g.setLineDash([4,4]);g.strokeStyle=c.ink2;g.lineWidth=1;g.beginPath();g.moveTo(X(pKa),y0);g.lineTo(X(pKa),Y(.5));g.lineTo(x0,Y(.5));g.stroke();g.setLineDash([]);nxvText(g,"pKa",X(pKa)+4,y0-6,c.ink2,10,"left");
   var fx=f(pH);g.fillStyle=c.b;g.beginPath();g.arc(X(pH),Y(fx),7,0,7);g.fill();
   var ratio=Math.pow(10,pH-pKa),rs=ratio>=100||ratio<0.01?ratio.toExponential(1):nxvFmt(ratio,ratio<1?3:2),good=Math.abs(pH-pKa)<=1;
   out.innerHTML='<b>'+Math.round((1-fx)*100)+'% HA</b> · <b>'+Math.round(fx*100)+'% A⁻</b> · [A⁻]/[HA] = <b>'+rs+'</b><br>'+(good?T3("Inside pKa ± 1: a good buffer here.","В пределах pKa ± 1: здесь буфер работает хорошо.","pKa ± 1 ichida: bu yerda bufer yaxshi ishlaydi."):T3("Outside pKa ± 1: almost all one form — a weak buffer here.","За пределами pKa ± 1: почти всё в одной форме — буфер здесь слабый.","pKa ± 1 dan tashqarida: deyarli hammasi bitta shaklda — bufer kuchsiz."))}
  draw();C.onresize=draw}});

/* ---------------- Gibbs free energy ---------------- */
nxvDef("gibbs",{icon:"flame",t:t("Will it happen? ΔG = ΔH − TΔS","Пойдёт ли реакция? ΔG = ΔH − TΔS","Reaksiya boradimi? ΔG = ΔH − TΔS"),
 d:t("The line is ΔG at every temperature. Below zero (green) the reaction can go on its own; above zero (red) it can't. Where the line crosses zero, T = ΔH/ΔS: the reaction is at equilibrium. Couple it to ATP to see how a cell pays for an uphill reaction.","Линия — это ΔG при каждой температуре. Ниже нуля (зелёное) реакция может идти сама; выше нуля (красное) — нет. Там, где линия пересекает ноль, T = ΔH/ΔS — равновесие. Сопряги реакцию с АТФ и посмотри, как клетка «платит» за невыгодную реакцию.","Chiziq — har bir haroratdagi ΔG. Noldan past (yashil) — reaksiya oʻzi boradi; noldan yuqori (qizil) — yoʻq. ATF bilan bogʻlab, hujayra noqulay reaksiyaga qanday «toʻlashini» koʻr."),
 init:function(st){var C=nxvCanvas(st,.48,320),dH=6.01,dS=22,T0=283,atp=false,out;
  nxvSeg(nxvRow(st),[["ice",T3("Ice melting","Таяние льда","Muz erishi")],["g6p",T3("Glucose → glucose-6-P","Глюкоза → глюкозо-6-Ф","Glyukoza → glyukoza-6-F")],["own",T3("Your own","Свои значения","Oʻz qiymatlaring")]],"ice",function(v){if(v==="ice"){s1.set(6.01);s2.set(22);s3.set(283)}else if(v==="g6p"){s1.set(13.8);s2.set(0);s3.set(310)}});
  var row=nxvRow(st),s1=nxvSlider(row,"ΔH (kJ/mol)",-60,60,.01,dH,function(v){return nxvFmt(v,2)},function(v){dH=v;draw()}),s2=nxvSlider(row,"ΔS (J/mol·K)",-150,150,1,dS,function(v){return nxvFmt(v,0)},function(v){dS=v;draw()}),s3=nxvSlider(row,"T (K)",200,400,1,T0,function(v){return v+" K ("+Math.round(v-273)+" °C)"},function(v){T0=v;draw()});
  var r2=nxvRow(st,"nxv-btns"),cb=nxvBtn(r2,T3("Couple to ATP hydrolysis (−30.5 kJ/mol)","Сопрячь с гидролизом АТФ (−30,5 кДж/моль)","ATF gidrolizi bilan bogʻlash (−30,5 kJ/mol)"),"zap",function(){atp=!atp;cb.classList.toggle("pri",atp);draw()});out=nxvOut(st);
  function G(T){return dH-T*dS/1000+(atp?-30.5:0)}
  function draw(){var g=C.g,w=C.w,h=C.h,c=nxvCol(),x0=50,x1=w-16,y1=14,y0=h-34,lim=Math.max(20,Math.ceil(Math.max(Math.abs(G(200)),Math.abs(G(400)))/10)*10),X=function(T){return x0+(T-200)/200*(x1-x0)},Y=function(v){return y1+(lim-v)/(2*lim)*(y0-y1)};
   g.fillStyle=c.bg;g.fillRect(0,0,w,h);g.fillStyle=c.dark?"rgba(255,94,114,.08)":"rgba(255,94,114,.1)";g.fillRect(x0,y1,x1-x0,Y(0)-y1);g.fillStyle=c.dark?"rgba(63,214,143,.08)":"rgba(63,214,143,.12)";g.fillRect(x0,Y(0),x1-x0,y0-Y(0));
   grid(g,c,x0,y1,x1,y0,8,4);axes(g,c,x0,y0,x1,y1);g.strokeStyle=c.axis;g.beginPath();g.moveTo(x0,Y(0));g.lineTo(x1,Y(0));g.stroke();
   for(var T=200;T<=400;T+=50)nxvText(g,T+" K",X(T),y0+16,c.ink2,10,"center");nxvText(g,"+"+lim,x0-6,y1+8,c.ink2,10,"right");nxvText(g,"0",x0-6,Y(0)+4,c.ink2,10,"right");nxvText(g,"−"+lim,x0-6,y0,c.ink2,10,"right");nxvText(g,"ΔG",x0+4,y1+12,c.ink2,11,"left");
   g.strokeStyle=c.a;g.lineWidth=3;g.beginPath();g.moveTo(X(200),Y(G(200)));g.lineTo(X(400),Y(G(400)));g.stroke();
   var v=G(T0);g.fillStyle=v<0?c.grn:v>0?c.red:c.d;g.beginPath();g.arc(X(T0),Y(v),7,0,7);g.fill();
   var eq=dS!==0?(dH+(atp?-30.5:0))*1000/dS:null,eqs=eq&&eq>0&&eq<2000?T3(" Equilibrium at T = "," Равновесие при T = "," Muvozanat T = ")+Math.round(eq)+" K ("+Math.round(eq-273)+" °C).":"";
   out.innerHTML='ΔG = '+nxvFmt(dH,2)+(atp?' − 30.5':'')+' − '+T0+' × '+nxvFmt(dS/1000,3)+' = <b>'+nxvFmt(v,2)+' kJ/mol</b> → '+(Math.abs(v)<0.05?T3("at equilibrium","равновесие","muvozanatda"):v<0?T3("can happen on its own","может идти сама","oʻzi bora oladi"):T3("won't happen on its own","сама не пойдёт","oʻzi bormaydi"))+'.'+eqs}
  draw();C.onresize=draw}});

/* ---------------- Michaelis–Menten ---------------- */
nxvDef("mm",{icon:"zap",t:t("Enzyme kinetics and inhibitors","Кинетика ферментов и ингибиторы","Ferment kinetikasi va ingibitorlar"),
 d:t("v = Vmax[S]/(Km + [S]). The faint curve is the enzyme alone. A competitive inhibitor stretches the curve sideways (higher apparent Km, same Vmax); a non-competitive one squashes it down (lower Vmax, same Km); an uncompetitive one lowers both. Switch to the double-reciprocal view to see the lines meet in different places.","v = Vmax[S]/(Km + [S]). Бледная кривая — фермент без ингибитора. Конкурентный ингибитор растягивает кривую вбок (выше кажущийся Km, тот же Vmax); неконкурентный сплющивает её (ниже Vmax, тот же Km); бесконкурентный снижает оба. В двойных обратных координатах видно, где пересекаются прямые.","v = Vmax[S]/(Km + [S]). Xira egri chiziq — ingibitorsiz ferment. Raqobatli ingibitor egri chiziqni yonga choʻzadi (Km oshadi, Vmax oʻsha); noraqobatli — pastga bosadi (Vmax kamayadi, Km oʻsha)."),
 init:function(st){var C=nxvCanvas(st,.55,360),Vm=100,Km=5,type="none",a=2,lb=false,out;
  var row=nxvRow(st),s1=nxvSlider(row,"Vmax",20,150,1,Vm,function(v){return v+" µmol/min"},function(v){Vm=v;draw()}),s2=nxvSlider(row,"Km",.5,20,.5,Km,function(v){return nxvFmt(v,1)+" mM"},function(v){Km=v;draw()});
  nxvSeg(nxvRow(st),[["none",T3("No inhibitor","Без ингибитора","Ingibitorsiz")],["comp",T3("Competitive","Конкурентный","Raqobatli")],["non",T3("Non-competitive","Неконкурентный","Noraqobatli")],["unc",T3("Uncompetitive","Бесконкурентный","Raqobatsiz")]],"none",function(v){type=v;draw()});
  var r3=nxvRow(st),s3=nxvSlider(r3,T3("Inhibitor strength 1 + [I]/Ki","Сила ингибитора 1 + [I]/Ki","Ingibitor kuchi 1 + [I]/Ki"),1,6,.1,a,function(v){return nxvFmt(v,1)},function(v){a=v;draw()});
  var lbb=nxvBtn(nxvRow(st,"nxv-btns"),T3("Double-reciprocal (Lineweaver–Burk) view","Двойные обратные координаты (Лайнуивер — Бэрк)","Ikki marta teskari koʻrinish (Lainuiver — Berk)"),"layers",function(){lb=!lb;lbb.classList.toggle("pri",lb);draw()});out=nxvOut(st);
  function app(){var al=type==="none"?1:a;return type==="comp"?{V:Vm,K:Km*al}:type==="non"?{V:Vm/al,K:Km}:type==="unc"?{V:Vm/al,K:Km/al}:{V:Vm,K:Km}}
  function draw(){var g=C.g,w=C.w,h=C.h,c=nxvCol(),x0=50,x1=w-16,y1=14,y0=h-34,P=app();g.fillStyle=c.bg;g.fillRect(0,0,w,h);grid(g,c,x0,y1,x1,y0,5,4);axes(g,c,x0,y0,x1,y1);
   if(!lb){var Sm=50,X=function(s){return x0+s/Sm*(x1-x0)},Y=function(v){return y0-v/160*(y0-y1)};for(var k=0;k<=Sm;k+=10)nxvText(g,k+"",X(k),y0+16,c.ink2,10,"center");nxvText(g,"[S] (mM)",x1,y0+28,c.ink2,10,"right");nxvText(g,"v",x0+4,y1+10,c.ink2,11,"left");
    function curve(V,K,col,wd,dash){g.strokeStyle=col;g.lineWidth=wd;g.setLineDash(dash||[]);g.beginPath();for(var i=0;i<=200;i++){var s=i/200*Sm,v=V*s/(K+s);i?g.lineTo(X(s),Y(v)):g.moveTo(X(s),Y(v))}g.stroke();g.setLineDash([])}
    curve(Vm,Km,c.ink2,1.5,[5,4]);curve(P.V,P.K,c.a,3);
    g.setLineDash([3,4]);g.strokeStyle=c.b;g.lineWidth=1.2;g.beginPath();g.moveTo(x0,Y(P.V));g.lineTo(x1,Y(P.V));g.moveTo(x0,Y(P.V/2));g.lineTo(X(Math.min(P.K,Sm)),Y(P.V/2));g.lineTo(X(Math.min(P.K,Sm)),y0);g.stroke();g.setLineDash([]);
    nxvText(g,"Vmax",x1-4,Y(P.V)-5,c.b,10,"right");nxvText(g,"Vmax/2",x0+4,Y(P.V/2)-5,c.b,10,"left");if(P.K<=Sm)nxvText(g,"Km",X(P.K),y0-5,c.b,10,"center")}
   else{var xm=2.5,ym=Math.max(.06,1/Math.max(P.V,1)*6),X2=function(x){return x0+(x+.6)/(xm+.6)*(x1-x0)},Y2=function(y){return y0-(y+0)/(ym)*(y0-y1)};g.strokeStyle=c.axis;g.beginPath();g.moveTo(X2(0),y0);g.lineTo(X2(0),y1);g.stroke();
    nxvText(g,"1/[S]",x1,y0+28,c.ink2,10,"right");nxvText(g,"1/v",X2(0)+4,y1+10,c.ink2,11,"left");
    function line(V,K,col,wd,dash){g.strokeStyle=col;g.lineWidth=wd;g.setLineDash(dash||[]);g.beginPath();var xa=-1/K,xb=xm;g.moveTo(X2(Math.max(xa,-.6)),Y2(K/V*Math.max(xa,-.6)+1/V));g.lineTo(X2(xb),Y2(K/V*xb+1/V));g.stroke();g.setLineDash([])}
    line(Vm,Km,c.ink2,1.5,[5,4]);line(P.V,P.K,c.a,3);g.fillStyle=c.b;g.beginPath();g.arc(X2(0),Y2(1/P.V),5,0,7);g.fill();if(-1/P.K>-.6){g.beginPath();g.arc(X2(-1/P.K),Y2(0),5,0,7);g.fill()}
    nxvText(g,"1/Vmax",X2(0)+8,Y2(1/P.V)-6,c.b,10,"left");if(-1/P.K>-.6)nxvText(g,"−1/Km",X2(-1/P.K),Y2(0)+14,c.b,10,"center")}
   out.innerHTML=T3("Apparent","Кажущиеся","Koʻrinadigan")+' Vmax = <b>'+nxvFmt(P.V,1)+'</b> · '+T3("apparent","кажущийся","koʻrinadigan")+' Km = <b>'+nxvFmt(P.K,2)+' mM</b>'+(type==="comp"?' — '+T3("enough substrate still reaches full speed.","при избытке субстрата скорость всё равно максимальна.","yetarli substrat bilan tezlik baribir maksimal."):type==="non"?' — '+T3("no amount of substrate restores full speed.","никакой избыток субстрата не вернёт полную скорость.","hech qancha substrat toʻliq tezlikni qaytarmaydi."):type==="unc"?' — '+T3("binds only the enzyme–substrate complex.","связывается только с комплексом фермент–субстрат.","faqat ferment–substrat kompleksiga bogʻlanadi."):"")}
  draw();C.onresize=draw}});

/* ---------------- glycolysis ---------------- */
var GLY=[
 [t("Glucose → glucose-6-phosphate","Глюкоза → глюкозо-6-фосфат"),t("Hexokinase","Гексокиназа"),-1,0,6,t("Spends 1 ATP. The added phosphate traps glucose inside the cell — charged sugars can't cross the membrane.","Тратится 1 АТФ. Фосфат «запирает» глюкозу в клетке — заряженные сахара не проходят через мембрану.")],
 [t("Glucose-6-P → fructose-6-phosphate","Глюкозо-6-Ф → фруктозо-6-фосфат"),t("Phosphoglucose isomerase","Фосфоглюкоизомераза"),0,0,6,t("Rearranges the ring so the sugar can later be split into two equal halves.","Перестраивает кольцо, чтобы позже сахар можно было разделить на две равные половины.")],
 [t("Fructose-6-P → fructose-1,6-bisphosphate","Фруктозо-6-Ф → фруктозо-1,6-бисфосфат"),t("Phosphofructokinase-1 (PFK-1)","Фосфофруктокиназа-1 (ФФК-1)"),-1,0,6,t("Spends the second ATP. This is the commitment step and the main control point: high ATP slows PFK-1, high AMP speeds it up.","Тратится вторая АТФ. Это необратимый «шаг решения» и главная точка регуляции: много АТФ тормозит ФФК-1, много АМФ ускоряет.")],
 [t("Fructose-1,6-bisP → DHAP + G3P","Фруктозо-1,6-бисФ → ДГАФ + Г3Ф"),t("Aldolase","Альдолаза"),0,0,3,t("The six-carbon sugar splits into two three-carbon pieces.","Шестиуглеродный сахар распадается на два трёхуглеродных фрагмента.")],
 [t("DHAP → glyceraldehyde-3-phosphate","ДГАФ → глицеральдегид-3-фосфат"),t("Triose phosphate isomerase","Триозофосфатизомераза"),0,0,3,t("Now there are two identical G3P molecules: every step below happens twice per glucose.","Теперь есть две одинаковые молекулы Г3Ф: каждый следующий шаг идёт дважды на одну глюкозу.")],
 [t("2 G3P → 2 1,3-bisphosphoglycerate","2 Г3Ф → 2 1,3-бисфосфоглицерата"),t("Glyceraldehyde-3-P dehydrogenase","Глицеральдегид-3-Ф-дегидрогеназа"),0,2,3,t("Oxidation: each G3P gives two electrons (with H⁺) to NAD⁺ → 2 NADH. A free phosphate is attached. Without NAD⁺ this step stops — that's why cells ferment.","Окисление: каждая Г3Ф отдаёт два электрона NAD⁺ → 2 НАДН. Присоединяется свободный фосфат. Без NAD⁺ этот шаг останавливается — поэтому клетки сбраживают.")],
 [t("2 1,3-BPG → 2 3-phosphoglycerate","2 1,3-БФГ → 2 3-фосфоглицерата"),t("Phosphoglycerate kinase","Фосфоглицераткиназа"),2,0,3,t("The first ATP made: 2 (one per half). Substrate-level phosphorylation. The ATP balance is now back to zero.","Первые АТФ: 2 (по одной на половину). Субстратное фосфорилирование. Баланс АТФ снова ноль.")],
 [t("2 3-PG → 2 2-phosphoglycerate","2 3-ФГ → 2 2-фосфоглицерата"),t("Phosphoglycerate mutase","Фосфоглицератмутаза"),0,0,3,t("Moves the phosphate from carbon 3 to carbon 2, setting up the next step.","Переносит фосфат с 3-го атома углерода на 2-й, подготавливая следующий шаг.")],
 [t("2 2-PG → 2 phosphoenolpyruvate + 2 H₂O","2 2-ФГ → 2 фосфоенолпирувата + 2 H₂O"),t("Enolase","Енолаза"),0,0,3,t("Removing water turns the phosphate into a very high-energy one.","Отщепление воды превращает фосфат в очень богатый энергией.")],
 [t("2 PEP → 2 pyruvate","2 ФЕП → 2 пирувата"),t("Pyruvate kinase","Пируваткиназа"),2,0,3,t("Two more ATP. Net result per glucose: 2 ATP, 2 NADH, 2 pyruvate.","Ещё 2 АТФ. Итог на одну глюкозу: 2 АТФ, 2 НАДН, 2 пирувата.")]];
nxvDef("glyco",{icon:"flame",t:t("Glycolysis, step by step","Гликолиз шаг за шагом","Glikoliz qadamma-qadam"),
 d:t("Step through the ten reactions. Watch the six-carbon glucose split into two three-carbon pieces, and keep the ledger: 2 ATP spent, 4 made, 2 NADH — net 2 ATP and 2 NADH per glucose.","Пройди десять реакций. Смотри, как шестиуглеродная глюкоза делится на два трёхуглеродных фрагмента, и следи за балансом: 2 АТФ потрачено, 4 получено, 2 НАДН — итого 2 АТФ и 2 НАДН на глюкозу.","Oʻnta reaksiyani bosib oʻt. Olti uglerodli glyukoza ikki uch uglerodli boʻlakka boʻlinishini kuzat va balansni yurit: 2 ATF sarflanadi, 4 hosil boʻladi, 2 NADH."),
 init:function(st){var i=0,C=nxvCanvas(st,.22,150),out=nxvOut(st),r=nxvRow(st,"nxv-btns");
  nxvBtn(r,T3("Back","Назад","Orqaga"),"chevL",function(){if(i>0){i--;draw()}});var nb=nxvBtn(r,T3("Next step","Следующий шаг","Keyingi qadam"),"chevR",function(){if(i<GLY.length){i++;draw()}},"pri");nxvBtn(r,T3("Restart","Сначала","Qaytadan"),"refresh",function(){i=0;draw()});
  function draw(){var g=C.g,w=C.w,h=C.h,c=nxvCol();g.fillStyle=c.bg;g.fillRect(0,0,w,h);var atp=0,nadh=0;for(var k=0;k<i;k++){atp+=GLY[k][2];nadh+=GLY[k][3]}
   var split=i>=4,n=split?2:1,len=split?3:6,cy=h*.42,R=Math.min(14,w/40);for(var m=0;m<n;m++){var cx0=split?(m===0?w*.18:w*.56):w*.3;for(var j=0;j<len;j++){var x=cx0+j*R*2.4;g.fillStyle=c.d;g.beginPath();g.arc(x,cy,R,0,7);g.fill();nxvText(g,"C",x,cy+4,"#3a2400",11,"center",800);if(j<len-1){g.strokeStyle=c.d;g.lineWidth=3;g.beginPath();g.moveTo(x+R,cy);g.lineTo(x+R*1.4,cy);g.stroke()}}}
   for(var s=0;s<10;s++){var bx=16+s*(w-32)/10;nxvRR(g,bx+2,h-22,(w-32)/10-4,10,5);g.fillStyle=s<i?c.a:c.grid;g.fill()}
   nxvText(g,"ATP "+(atp>0?"+":"")+atp,w-16,22,atp<0?c.red:c.grn,13,"right",800);nxvText(g,"NADH +"+nadh,w-16,42,c.f,13,"right",800);
   if(i===0)out.innerHTML='<b>'+T3("Start: one glucose (6 carbons). Press “Next step”.","Начало: одна глюкоза (6 атомов углерода). Нажми «Следующий шаг».","Boshlanish: bitta glyukoza (6 uglerod). «Keyingi qadam»ni bos.")+'</b>';
   else{var G=GLY[i-1];out.innerHTML='<b>'+T3("Step ","Шаг ","Qadam ")+i+' · '+esc(T(G[0]))+'</b><br><small>'+T3("Enzyme: ","Фермент: ","Ferment: ")+esc(T(G[1]))+(i<=5?' · '+T3("investment phase","фаза вложения","sarflash bosqichi"):' · '+T3("payoff phase","фаза отдачи","daromad bosqichi"))+'</small><br>'+esc(T(G[5]))}
   nb.disabled=i>=GLY.length}
  draw();C.onresize=draw}});
})();
