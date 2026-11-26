/* =====================================================================
   AXIOM NEXUS — living illustrations for biochemistry (part 2)
   oxygen binding (haemoglobin vs myoglobin, Bohr effect, BPG, fetal Hb),
   glycine titration with species shares, the ATP ledger of one glucose.
   Numbers checked in Python: Hb (Hill n = 2.8, P50 = 26.8 mmHg at pH 7.4)
   is 97.6% saturated at 100 mmHg and 75.4% at 40 mmHg; at pH 7.2 P50 rises
   to 33.4 mmHg; glycine pI = (2.34 + 9.60) / 2 = 5.97; one glucose gives
   about 32 ATP (malate–aspartate shuttle) or 30 (glycerol-phosphate).
   ===================================================================== */
(function(){var t=tri;
function axes(g,c,ox,gy,gw,gh){g.strokeStyle=c.axis;g.lineWidth=1;g.beginPath();g.moveTo(ox,gy);g.lineTo(ox,gy+gh);g.lineTo(ox+gw,gy+gh);g.stroke()}

/* ---------------- oxygen binding ---------------- */
nxvDef("o2bind",{icon:"activity",t:t("Oxygen binding: haemoglobin vs myoglobin","Связывание кислорода: гемоглобин и миоглобин","Kislorod bogʻlanishi: gemoglobin va mioglobin"),d:t("Myoglobin (one subunit) binds oxygen tightly: a hyperbolic curve, half-saturated at about 2.8 mmHg. Haemoglobin (four subunits) binds cooperatively: an S-shaped curve with P50 ≈ 26.8 mmHg, so it loads in the lungs (~98% at 100 mmHg) and unloads in tissues (~75% at 40 mmHg at rest). Lower pH and more 2,3-BPG shift the curve right (the Bohr effect), releasing more oxygen where it is needed; fetal haemoglobin sits to the left so it can take oxygen from the mother's blood. (Hill model with n = 2.8; BPG shift approximate.)","Миоглобин (одна субъединица) прочно связывает кислород: гипербола, полунасыщение примерно при 2,8 мм рт. ст. Гемоглобин (четыре субъединицы) связывает кооперативно: S-образная кривая с P50 ≈ 26,8 мм рт. ст., поэтому он насыщается в лёгких (~98% при 100 мм рт. ст.) и отдаёт кислород в тканях (~75% при 40 мм рт. ст. в покое). Снижение pH и рост 2,3-БФГ сдвигают кривую вправо (эффект Бора) и освобождают больше кислорода там, где он нужен; фетальный гемоглобин сдвинут влево, чтобы забирать кислород из крови матери. (Модель Хилла с n = 2,8; сдвиг от БФГ приблизительный.)","Mioglobin kislorodni mahkam bogʻlaydi (giperbola). Gemoglobin kooperativ bogʻlaydi (S-shakl, P50 ≈ 26,8 mm sim. ust.): oʻpkada ~98%, toʻqimada ~75%. pH pasayishi va 2,3-BFG egri chiziqni oʻngga suradi (Bor effekti)."),
 init:function(st,el){var C=nxvCanvas(st,.5,320),pH=7.4,bpg=5,fetal=false,tis=40;var row=nxvRow(st,"nxv-sls");
  nxvSlider(row,"pH",7.0,7.6,.01,7.4,function(v){return v.toFixed(2)},function(v){pH=v;draw()});nxvSlider(row,"2,3-BPG (mM)",3,9,.5,5,function(v){return v.toFixed(1)},function(v){bpg=v;draw()});
  nxvSlider(row,T3("Tissue pO₂ (mmHg)","pO₂ в тканях (мм рт. ст.)","Toʻqima pO₂ (mm)"),10,60,1,40,null,function(v){tis=v;draw()});
  nxvSeg(nxvRow(st,"nxv-btns"),[["a",T3("Adult Hb","Взрослый Hb","Katta yoshli Hb")],["f",T3("Fetal Hb","Фетальный Hb","Homila Hb")]],"a",function(v){fetal=v==="f";draw()});
  function S(P,P50,n){return Math.pow(P,n)/(Math.pow(P50,n)+Math.pow(P,n))}
  function draw(){var g=C.g,w=C.w,h=C.h,c=nxvCol(),nar=w<520,ox=46,gw=w-66,gy=16,gh=h-(nar?74:58),X=function(p){return ox+p/120*gw},Y=function(s){return gy+gh-s*gh},
    P50=(fetal?19:26.8)*Math.pow(10,-0.48*(pH-7.4))*(1+0.035*(bpg-5));g.fillStyle=c.bg;g.fillRect(0,0,w,h);axes(g,c,ox,gy,gw,gh);
    [0,.25,.5,.75,1].forEach(function(s){g.strokeStyle=c.grid;g.beginPath();g.moveTo(ox,Y(s));g.lineTo(ox+gw,Y(s));g.stroke();nxvText(g,Math.round(s*100)+"%",ox-6,Y(s)+4,c.ink2,10,"right")});
    [0,20,40,60,80,100,120].forEach(function(p){nxvText(g,p,X(p),gy+gh+14,c.ink2,10,"center")});nxvText(g,"pO₂ (mmHg) →",ox+gw,gy+gh+28,c.ink2,10.5,"right");
    g.fillStyle=c.dark?"rgba(255,94,114,.09)":"rgba(255,94,114,.12)";g.fillRect(X(Math.min(tis,100)),gy,X(100)-X(Math.min(tis,100)),gh);
    [[2.8,1,c.e,T3("myoglobin","миоглобин","mioglobin")],[P50,2.8,c.b,fetal?T3("fetal haemoglobin","фетальный гемоглобин","homila gemoglobini"):T3("haemoglobin","гемоглобин","gemoglobin")]].forEach(function(L){g.strokeStyle=L[2];g.lineWidth=3;g.beginPath();for(var p=0;p<=120;p+=.5){p?g.lineTo(X(p),Y(S(p,L[0],L[1]))):g.moveTo(X(p),Y(0))}g.stroke();nxvText(g,L[3],X(L[0]===2.8?14:70),Y(S(L[0]===2.8?14:70,L[0],L[1]))-8,L[2],12,"left",800)});
    var sL=S(100,P50,2.8),sT=S(tis,P50,2.8);[[100,sL],[tis,sT]].forEach(function(p){g.fillStyle=c.b;g.beginPath();g.arc(X(p[0]),Y(p[1]),6,0,6.3);g.fill()});
    g.strokeStyle=c.d;g.setLineDash([4,4]);g.beginPath();g.moveTo(X(26.8*Math.pow(10,-0.48*(pH-7.4))*(fetal?19/26.8:1)*(1+0.035*(bpg-5))),Y(.5));g.lineTo(ox,Y(.5));g.stroke();g.setLineDash([]);
    var s1="P50 ≈ "+P50.toFixed(1)+" mmHg   ·   "+T3("lungs ","лёгкие ","oʻpka ")+Math.round(sL*100)+"%   →   "+T3("tissue ","ткани ","toʻqima ")+Math.round(sT*100)+"%",s2=T3("delivered ","отдано ","yetkazildi ")+Math.round((sL-sT)*100)+"%";
    if(nar){nxvText(g,s1,14,h-22,c.ink,11.5,"left",800);nxvText(g,s2,14,h-6,c.c,12,"left",800)}else nxvText(g,s1+"   ·   "+s2,ox,h-6,c.ink,12,"left",800)}
  C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- glycine titration ---------------- */
nxvDef("titration",{icon:"flask",t:t("Titrating glycine: pKa and the isoelectric point","Титрование глицина: pKa и изоэлектрическая точка","Glitsinni titrlash: pKa va izoelektrik nuqta"),d:t("Add base to fully protonated glycine. The pH rises slowly near each pKa — these flat regions are buffering zones (pKa₁ = 2.34 for –COOH, pKa₂ = 9.60 for –NH₃⁺). Halfway between them, at pH 5.97, almost every molecule is a zwitterion with no net charge: the isoelectric point (pI). The bars show the share of each form.","Добавляй основание к полностью протонированному глицину. Около каждого pKa pH растёт медленно — эти пологие участки и есть буферные зоны (pKa₁ = 2,34 для –COOH, pKa₂ = 9,60 для –NH₃⁺). Посередине, при pH 5,97, почти каждая молекула — цвиттер-ион без суммарного заряда: изоэлектрическая точка (pI). Столбики показывают долю каждой формы.","Asos qoʻshib boring. Har pKa yaqinida pH sekin oshadi — bufer zonalari (pKa₁ = 2,34, pKa₂ = 9,60). pH 5,97 da deyarli har bir molekula — zaryadsiz sviter-ion: izoelektrik nuqta."),
 init:function(st,el){var narrow=(st.clientWidth||window.innerWidth||600)<520,C=nxvCanvas(st,narrow?1.2:.5,narrow?470:320),eq=1,p1=2.34,p2=9.6;nxvSlider(nxvRow(st,"nxv-sls"),T3("Equivalents of OH⁻ added","Эквивалентов OH⁻ добавлено","Qoʻshilgan OH⁻ ekvivalenti"),0,2,.01,1,function(v){return v.toFixed(2)},function(v){eq=v;draw()});
  function E(pH){return 1/(1+Math.pow(10,p1-pH))+1/(1+Math.pow(10,p2-pH))}
  function pHof(e){var lo=0,hi=14;for(var i=0;i<60;i++){var m=(lo+hi)/2;if(E(m)<e)lo=m;else hi=m}return (lo+hi)/2}
  function draw(){var g=C.g,w=C.w,h=C.h,c=nxvCol(),nar=w<520,ox=40,gw=nar?w-60:w*.6-50,gy=14,gh=nar?h*.5:h-50,X=function(e){return ox+e/2*gw},Y=function(p){return gy+gh-p/14*gh};g.fillStyle=c.bg;g.fillRect(0,0,w,h);axes(g,c,ox,gy,gw,gh);
    [0,2,4,6,8,10,12,14].forEach(function(p){nxvText(g,p,ox-6,Y(p)+4,c.ink2,10,"right")});[0,.5,1,1.5,2].forEach(function(e){nxvText(g,e,X(e),gy+gh+14,c.ink2,10,"center")});nxvText(g,T3("OH⁻ equivalents →","эквиваленты OH⁻ →","OH⁻ ekv. →"),ox+gw,gy+gh+28,c.ink2,10.5,"right");nxvText(g,"pH",ox+4,gy+10,c.ink2,10.5);
    [[.5,p1,"pKa₁ 2.34"],[1.5,p2,"pKa₂ 9.60"],[1,5.97,"pI 5.97"]].forEach(function(m,i){g.strokeStyle=i===2?c.c:c.d;g.setLineDash([4,4]);g.beginPath();g.moveTo(ox,Y(m[1]));g.lineTo(X(m[0]),Y(m[1]));g.lineTo(X(m[0]),gy+gh);g.stroke();g.setLineDash([]);nxvText(g,m[2],X(m[0])+5,Y(m[1])-6,i===2?c.c:c.d,11,"left",800)});
    g.strokeStyle=c.b;g.lineWidth=3;g.beginPath();for(var p=.4;p<=13.2;p+=.05){var x=X(E(p)),y=Y(p);p>.4?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
    var pH=pHof(eq);g.fillStyle=c.ink;g.beginPath();g.arc(X(eq),Y(pH),6,0,6.3);g.fill();
    var a1=1/(1+Math.pow(10,pH-p1)),a2=1/(1+Math.pow(10,pH-p2)),cat=a1*a2,zw=(1-a1)*a2,an=(1-a1)*(1-a2),bx=nar?16:w*.64,bw=nar?w-32:w-bx-14,by0=nar?gy+gh+50:gy,bh0=nar?h-(gy+gh+50)-4:gh,rows=[[cat,"⁺H₃N–CH₂–COOH",T3("cation (+1)","катион (+1)","kation (+1)"),c.blue],[zw,"⁺H₃N–CH₂–COO⁻",T3("zwitterion (0)","цвиттер-ион (0)","sviter-ion (0)"),c.c],[an,"H₂N–CH₂–COO⁻",T3("anion (−1)","анион (−1)","anion (−1)"),c.red]];
    nxvText(g,"pH = "+pH.toFixed(2),nar?16:bx,nar?gy+gh+34:gy+14,c.ink,15,"left",900);rows.forEach(function(r,i){var y=nar?by0+i*(bh0/3):gy+40+i*((gh-40)/3);nxvText(g,r[2],bx,y,c.ink,12,"left",800);nxvText(g,r[1],bx,y+16,c.ink2,11);g.fillStyle=c.dark?"rgba(255,255,255,.08)":"rgba(0,0,0,.06)";nxvRR(g,bx,y+22,bw,12,6);g.fill();g.fillStyle=r[3];nxvRR(g,bx,y+22,Math.max(2,bw*r[0]),12,6);g.fill();nxvText(g,Math.round(r[0]*100)+"%",bx+bw,y,c.ink,12,"right",800)})}
  C.onresize=draw;el.__redraw=draw;draw()}});

/* ---------------- ATP ledger ---------------- */
nxvDef("atpyield",{icon:"zap",t:t("How much ATP does one glucose make?","Сколько АТФ даёт одна глюкоза?","Bitta glyukoza qancha ATF beradi?"),d:t("Step through cellular respiration. Glycolysis nets 2 ATP and 2 NADH; pyruvate oxidation gives 2 NADH; the citric acid cycle gives 2 ATP (as GTP), 6 NADH and 2 FADH₂. The electron transport chain then makes about 2.5 ATP per NADH and 1.5 per FADH₂. Cytosolic NADH from glycolysis is worth 2.5 (malate–aspartate shuttle) or 1.5 (glycerol-phosphate shuttle), so the modern estimate is about 30–32 ATP — not the older textbook figure of 36–38.","Пройди клеточное дыхание по шагам. Гликолиз даёт чистыми 2 АТФ и 2 НАДН; окисление пирувата — 2 НАДН; цикл лимонной кислоты — 2 АТФ (в виде ГТФ), 6 НАДН и 2 ФАДН₂. Затем дыхательная цепь даёт около 2,5 АТФ на НАДН и 1,5 на ФАДН₂. Цитозольный НАДН гликолиза стоит 2,5 (малат-аспартатный челнок) или 1,5 (глицерофосфатный челнок), поэтому современная оценка — около 30–32 АТФ, а не прежние учебниковые 36–38.","Glikoliz: 2 ATF va 2 NADH; piruvat oksidlanishi: 2 NADH; limon kislota sikli: 2 ATF, 6 NADH, 2 FADH₂. Nafas zanjiri: NADH ~2,5, FADH₂ ~1,5 ATF. Jami ~30–32 ATF."),
 init:function(st,el){var C=nxvCanvas(st,.48,300),step=0,mal=true,ph=0;var row=nxvRow(st,"nxv-btns");nxvBtn(row,T3("Next step","Следующий шаг","Keyingi qadam"),"play",function(){step=Math.min(4,step+1);ph=0;try{qsfx("tap")}catch(e){}},"pri");nxvBtn(row,T3("Reset","Сброс","Qayta"),"refresh",function(){step=0;ph=0});
  nxvSeg(row,[["m",T3("Malate–aspartate shuttle","Малат-аспартатный челнок","Malat-aspartat")],["g",T3("Glycerol-phosphate shuttle","Глицерофосфатный челнок","Glitserofosfat")]],"m",function(v){mal=v==="m"});
  var ST=[[T3("Glycolysis (cytosol)","Гликолиз (цитозоль)","Glikoliz"),2,2,0,true],[T3("Pyruvate → acetyl-CoA","Пируват → ацетил-КоА","Piruvat → asetil-KoA"),0,2,0],[T3("Citric acid cycle","Цикл лимонной кислоты","Limon kislota sikli"),2,6,2],[T3("Electron transport chain","Дыхательная цепь","Nafas zanjiri"),0,0,0]];
  nxvLoop(st,function(dt){ph=Math.min(1,ph+dt*1.5);var g=C.g,w=C.w,h=C.h,c=nxvCol(),cytV=mal?2.5:1.5,sub=0,nadh=0,fad=0,ox=0;g.fillStyle=c.bg;g.fillRect(0,0,w,h);
    var rh=(h-70)/4;ST.forEach(function(s,i){var on=i<step,y=10+i*rh;g.globalAlpha=on?1:.35;g.fillStyle=c.panel;nxvRR(g,10,y,w*.46,rh-8,10);g.fill();nxvText(g,s[0],20,y+18,c.ink,12.5,"left",800);
      if(i<3)nxvText(g,"ATP "+s[1]+"  ·  NADH "+s[2]+(s[3]?"  ·  FADH₂ "+s[3]:""),20,y+36,c.ink2,11.5);else nxvText(g,T3("NADH → ~2.5 ATP, FADH₂ → ~1.5 ATP","НАДН → ~2,5 АТФ, ФАДН₂ → ~1,5 АТФ","NADH → ~2,5, FADH₂ → ~1,5"),20,y+36,c.ink2,11.5);g.globalAlpha=1;
      if(on&&i<3){sub+=s[1];nadh+=s[2];fad+=s[3]}});
    if(step>=4)ox=(step===4?ph:1)*(2*cytV+8*2.5+2*1.5);
    var tot=sub+ox,bx=w*.52,bw=w-bx-16,by=h-50,bh=h-80,maxT=36;g.strokeStyle=c.axis;g.beginPath();g.moveTo(bx,10);g.lineTo(bx,by);g.lineTo(bx+bw,by);g.stroke();
    var b1=sub/maxT*bh,b2=ox/maxT*bh;g.fillStyle=c.d;g.fillRect(bx+bw*.3,by-b1,bw*.4,b1);g.fillStyle=c.c;g.fillRect(bx+bw*.3,by-b1-b2,bw*.4,b2);
    [10,20,30].forEach(function(v){var y=by-v/maxT*bh;g.strokeStyle=c.grid;g.beginPath();g.moveTo(bx,y);g.lineTo(bx+bw,y);g.stroke();nxvText(g,v,bx-4,y+4,c.ink2,10,"right")});
    nxvText(g,"ATP ≈ "+(Math.round(tot*10)/10),bx+bw*.5,Math.max(24,by-b1-b2-8),c.ink,15,"center",900);
    nxvText(g,"■ "+T3("substrate-level","субстратное","substrat darajasida"),bx,h-30,c.d,11,"left",700);nxvText(g,"■ "+T3("oxidative phosphorylation","окислительное фосфорилирование","oksidlovchi fosforlanish"),bx,h-14,c.c,11,"left",700);
    nxvText(g,"NADH "+nadh+"  ·  FADH₂ "+fad+(step>=4?"  ·  "+T3("total ≈ ","итого ≈ ","jami ≈ ")+(mal?32:30):""),14,h-12,c.ink,12,"left",800)},true);el.__redraw=function(){ph=1}}});
/* placement in biochemistry lessons: [unit, lesson, heading starts with…, [figures]] — after that section, in every language */
var PLACE=[["bc-found","l2","Acids, bases and pKa",["titration"]],["bc-mol","l1","The building block: an amino acid",["titration"]],["bc-mol","l1","Case study: haemoglobin",["o2bind"]],
 ["bc-met","l3","Step D",["atpyield"]],["bc-body","l1","A baby's haemoglobin",["o2bind"]]];
var HEAD={en:"See it in action",ru:"Посмотри в действии",uz:"Amalda koʻr"};
function h3s(s){var a=[],re=/<h3>([\s\S]*?)<\/h3>/g,m;while((m=re.exec(s)))a.push({i:m.index,t:m[1].replace(/<[^>]+>/g,"")});return a}
var placed=0;PLACE.forEach(function(p){var u=(QRAW.biochem||[]).filter(function(x){return x.id===p[0]})[0],l=u&&u.lessons.filter(function(x){return x.id===p[1]})[0];if(!l||!l.h||typeof l.h.en!=="string")return;
  var en=h3s(l.h.en),k=-1;en.forEach(function(x,i){if(k<0&&x.t.indexOf(p[2])===0)k=i});if(k<0){console.warn("biochem figure: no section",p[0],p[1],p[2]);return}
  ["en","ru","uz"].forEach(function(lg){var s=l.h[lg];if(typeof s!=="string")return;var hs=h3s(s),off=hs.length-en.length,next=hs[k+off+1],ids=p[3].filter(function(id){return NXV[id]&&s.indexOf('data-v="'+id+'"')<0});if(!ids.length)return;
    var html=ids.map(function(id){return '<h3>'+HEAD[lg]+'</h3><div class="nxv nxv-fig" data-v="'+id+'"></div>'}).join("");l.h[lg]=next?s.slice(0,next.i)+html+s.slice(next.i):s+html;if(lg==="en")placed+=ids.length})});
window.NXBCFIG=placed;
})();
