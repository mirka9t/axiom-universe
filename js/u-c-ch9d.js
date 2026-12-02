/* =====================================================================
   CHEMISTRY · "Chemical Equations in Depth" — lesson 4: calculations from
   equations. English, Russian and Uzbek in full.
   Checked in Python: M(CaCO₃) = 100, M(CaO) = 56, M(H₂O) = 18, M(Zn) = 65;
   200 g CaCO₃ = 2 mol → 112 g CaO + 2 mol CO₂ = 44.8 L; 13 g Zn = 0.2 mol
   → 4.48 L H₂; 2 mol H₂ → 36 g H₂O; 4 g H₂ (2 mol) + 16 g O₂ (0.5 mol) →
   O₂ limiting → 1 mol = 18 g H₂O, 1 mol (2 g) H₂ left; 100.8 / 112 = 90 %;
   250 g limestone × 0.80 = 200 g CaCO₃ → 44.8 L CO₂; 20 g in 180 g water
   → 10 %; Nₐ = 6.02 × 10²³ mol⁻¹; 22.4 L/mol at 0 °C and 1 atm.
   ===================================================================== */
(function(){var t=tri,A=AXARW;
window.AXW2=window.AXW2||function(s,max){s=String(s);if(s.length<=max)return [s];var w=s.split(" "),best=0,bd=1e9;for(var i=1;i<w.length;i++){var d=Math.abs(w.slice(0,i).join(" ").length-w.slice(i).join(" ").length);if(d<bd){bd=d;best=i}}return best?[w.slice(0,best).join(" "),w.slice(best).join(" ")]:[s]};
window.AXTX=window.AXTX||function(x,y,s,size,max,bold,anchor){return AXW2(s,max||60).map(function(z,i){return '<text x="'+x+'" y="'+(y+i*(size+3))+'" text-anchor="'+(anchor||"middle")+'" font-size="'+size+'"'+(bold?' font-weight="800"':'')+' fill="currentColor">'+z+'</text>'}).join("")};
/* the mole bridge: mass, gas volume and particles all pass through moles */
window.AXMOLE=function(L,cap){var bx=function(x,y,w,col,s,big){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="62" rx="13" fill="'+col+'" fill-opacity=".17" stroke="'+col+'" stroke-width="2"/>'+(big?'<text x="'+(x+w/2)+'" y="'+(y+28)+'" text-anchor="middle" font-size="22" font-weight="800" fill="currentColor">'+big+'</text>'+AXTX(x+w/2,y+50,s,12.5,22,false):AXTX(x+w/2,y+(AXW2(s,18).length>1?26:36),s,13,18,true))},
  ar=function(x1,y1,x2,y2){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="currentColor" stroke-opacity=".7" stroke-width="2.2" marker-end="url(#axa)"/>'},
  lb=function(x,y,s,anc){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anc||"middle")+'" font-size="13" font-weight="800" fill="#ff9a4d">'+s+'</text>'};
  return AXSVG("0 0 420 300",A+bx(140,6,140,"#ffd36b",L[0])+bx(140,118,140,"#7f9cff",L[1],"n")+bx(6,230,150,"#3fd6a0",L[2])+bx(264,230,150,"#c58cff",L[3])+
   ar(200,70,200,114)+ar(220,114,220,70)+lb(192,96,"÷ M","end")+lb(228,96,"× M","start")+
   ar(150,182,96,226)+ar(112,230,166,186)+lb(104,196,"÷ 22.4","end")+lb(150,226,"× 22.4","start")+
   ar(270,182,324,226)+ar(308,230,254,186)+lb(316,196,"÷ Nₐ","start")+lb(268,226,"× Nₐ","end"),cap,420)};

AXLESSON("chemistry","ch-equations",{id:"l4",t:t("Calculations from equations: grams, litres and moles","Расчёты по уравнениям: граммы, литры и моли","Tenglamalar boʻyicha hisoblar: grammlar, litrlar va mollar"),mins:30,h:AXHU(
`<div class="ax-story"><p><b>A pharmacist needs exactly the right mass of a reactant. A cement plant must know how much carbon dioxide its kilns give off. A farmer wants to know how much fertiliser a field needs.</b> They all use the same bridge from an equation to real grams and litres. Once you can cross it, almost every school chemistry problem becomes a calm three-step routine.</p></div>
<h3>The mole bridge</h3>
<p>Equations count particles, but balances weigh grams. The <b>mole</b> connects the two: one mole is 6.02 × 10²³ particles (Avogadro's number, Nₐ), and its mass in grams equals the formula's relative mass, the <b>molar mass M</b>. For gases there is a shortcut: at standard conditions (0 °C, 1 atm) one mole of <i>any</i> gas fills <b>22.4 L</b>.</p>
${AXMOLE(["mass m, g","amount, mol","gas volume V, L (STP)","particles N"],"Every conversion goes through moles: divide to get into moles, multiply to get out.")}
<div class="formula">n = m / M &nbsp;&nbsp;&nbsp; n = V / 22.4 &nbsp;&nbsp;&nbsp; n = N / Nₐ</div>
<h3>Three steps for any problem</h3>
<ol><li><b>Into moles:</b> convert what you are given (grams, litres) into moles.</li><li><b>Across the equation:</b> use the coefficients of the balanced equation as a ratio.</li><li><b>Out of moles:</b> convert the moles you want back into grams, litres or particles.</li></ol>
${AXEG("WORKED EXAMPLE · LIME FROM LIMESTONE","Lime is made by heating limestone: CaCO₃ → CaO + CO₂. How much lime and how much gas come from 200 g of CaCO₃?<br>1) M(CaCO₃) = 40 + 12 + 3 × 16 = 100 g/mol → n = 200 ÷ 100 = <b>2 mol</b>.<br>2) The coefficients are all 1, so 2 mol CaCO₃ → 2 mol CaO and 2 mol CO₂.<br>3) m(CaO) = 2 × 56 = <b>112 g</b>; V(CO₂) = 2 × 22.4 = <b>44.8 L</b>.")}
${AXEG("WORKED EXAMPLE · HYDROGEN FROM ZINC","Zn + 2HCl → ZnCl₂ + H₂↑. What volume of hydrogen comes from 13 g of zinc?<br>n(Zn) = 13 ÷ 65 = 0.2 mol → n(H₂) = 0.2 mol (ratio 1 : 1) → V = 0.2 × 22.4 = <b>4.48 L</b>.")}
${QCH("en","How many grams of water form when 2 mol of H₂ burn in excess oxygen (2H₂ + O₂ → 2H₂O)?",["36 g","18 g","4 g","72 g"],0,"2 mol H₂ → 2 mol H₂O → 2 × 18 = 36 g.")}
<h3>Excess and limiting reactants</h3>
<p>When you are given amounts of <i>both</i> reactants, one usually runs out first. That one — the <b>limiting reactant</b> — decides how much product forms; the other is left over in excess.</p>
${AXEG("WORKED EXAMPLE · WHICH ONE RUNS OUT?","4 g of H₂ and 16 g of O₂ are exploded together: 2H₂ + O₂ → 2H₂O.<br>n(H₂) = 4 ÷ 2 = 2 mol; n(O₂) = 16 ÷ 32 = 0.5 mol.<br>2 mol of H₂ would need 1 mol of O₂, but there is only 0.5 mol → <b>oxygen is limiting</b>.<br>n(H₂O) = 2 × 0.5 = 1 mol → <b>18 g</b> of water. 1 mol (2 g) of hydrogen is left unused.")}
<h3>Real life: yield and impurities</h3>
<p>Real reactions rarely give everything the equation promises: some product is lost or some reactant doesn't react. The <b>yield</b> compares what you got with what theory allows:</p>
<div class="formula">yield = actual mass ÷ theoretical mass × 100 %</div>
<p>If the limestone above should give 112 g of lime but you collect 100.8 g, the yield is 100.8 ÷ 112 = <b>90 %</b>. And real raw materials are not pure: 250 g of limestone that is 80 % CaCO₃ contains 250 × 0.80 = 200 g of CaCO₃ — exactly our first example, so it gives 44.8 L of CO₂. For solutions, the same idea is the <b>mass fraction</b>: w = mass of solute ÷ mass of solution. Dissolve 20 g of salt in 180 g of water and w = 20 ÷ 200 = 10 %.</p>
${QCH("en","20 g of salt are dissolved in 180 g of water. What is the mass fraction of salt?",["10 %","11 %","20 %","9 %"],0,"The solution weighs 20 + 180 = 200 g, and 20 ÷ 200 = 0.10.")}
<div class="trap"><b>Common mistakes.</b> Using the equation's coefficients with grams instead of moles — ratios work only with moles. Using 22.4 L for a liquid or a solid, or at room temperature. Calculating the product from the reactant in excess. Forgetting to remove the impurity before converting to moles. And dividing by the mass of water instead of the mass of the whole solution.</div>
${AXTERMS([["Mole","6.02 × 10²³ particles (Avogadro's number)"],["Molar mass M","the mass of one mole in grams; n = m / M"],["Molar volume","22.4 L for one mole of any gas at 0 °C and 1 atm"],["Limiting reactant","the reactant that runs out first and decides the amount of product"],["Yield / mass fraction","actual ÷ theoretical × 100 % / mass of solute ÷ mass of solution"]],"en")}`,
`<div class="ax-story"><p><b>Фармацевту нужна точная масса вещества. Цементному заводу нужно знать, сколько углекислого газа выделяют его печи. Фермер хочет знать, сколько удобрения нужно полю.</b> Все они пользуются одним и тем же мостиком от уравнения к настоящим граммам и литрам. Научись переходить по нему — и почти любая школьная задача по химии станет спокойной процедурой из трёх шагов.</p></div>
<h3>Мостик через моль</h3>
<p>Уравнения считают частицы, а весы взвешивают граммы. Их связывает <b>моль</b>: один моль — это 6,02 × 10²³ частиц (число Авогадро, Nₐ), а его масса в граммах равна относительной массе формулы — <b>молярной массе M</b>. Для газов есть короткий путь: при нормальных условиях (0 °C, 1 атм) один моль <i>любого</i> газа занимает <b>22,4 л</b>.</p>
${AXMOLE(["масса m, г","количество, моль","объём газа V, л (н. у.)","число частиц N"],"Любой переход идёт через моли: делим, чтобы попасть в моли, умножаем, чтобы выйти из них.")}
<div class="formula">n = m / M &nbsp;&nbsp;&nbsp; n = V / 22,4 &nbsp;&nbsp;&nbsp; n = N / Nₐ</div>
<h3>Три шага для любой задачи</h3>
<ol><li><b>В моли:</b> переведи то, что дано (граммы, литры), в моли.</li><li><b>Через уравнение:</b> используй коэффициенты уравнения как соотношение.</li><li><b>Из молей:</b> переведи искомые моли обратно в граммы, литры или число частиц.</li></ol>
${AXEG("РАЗБОР ПРИМЕРА · ИЗВЕСТЬ ИЗ ИЗВЕСТНЯКА","Известь получают нагреванием известняка: CaCO₃ → CaO + CO₂. Сколько извести и газа получится из 200 г CaCO₃?<br>1) M(CaCO₃) = 40 + 12 + 3 × 16 = 100 г/моль → n = 200 : 100 = <b>2 моль</b>.<br>2) Все коэффициенты равны 1, значит 2 моль CaCO₃ → 2 моль CaO и 2 моль CO₂.<br>3) m(CaO) = 2 × 56 = <b>112 г</b>; V(CO₂) = 2 × 22,4 = <b>44,8 л</b>.")}
${AXEG("РАЗБОР ПРИМЕРА · ВОДОРОД ИЗ ЦИНКА","Zn + 2HCl → ZnCl₂ + H₂↑. Какой объём водорода получится из 13 г цинка?<br>n(Zn) = 13 : 65 = 0,2 моль → n(H₂) = 0,2 моль (соотношение 1 : 1) → V = 0,2 × 22,4 = <b>4,48 л</b>.")}
${QCH("ru","Сколько граммов воды образуется при сгорании 2 моль H₂ в избытке кислорода (2H₂ + O₂ → 2H₂O)?",["36 г","18 г","4 г","72 г"],0,"2 моль H₂ → 2 моль H₂O → 2 × 18 = 36 г.")}
<h3>Избыток и недостаток</h3>
<p>Если даны количества <i>обоих</i> реагентов, один обычно заканчивается первым. Именно он — вещество <b>в недостатке</b> — определяет, сколько получится продукта; второе остаётся в избытке.</p>
${AXEG("РАЗБОР ПРИМЕРА · ЧТО ЗАКОНЧИТСЯ РАНЬШЕ?","Взорвали смесь 4 г H₂ и 16 г O₂: 2H₂ + O₂ → 2H₂O.<br>n(H₂) = 4 : 2 = 2 моль; n(O₂) = 16 : 32 = 0,5 моль.<br>Для 2 моль H₂ нужен 1 моль O₂, а есть только 0,5 моль → <b>кислород в недостатке</b>.<br>n(H₂O) = 2 × 0,5 = 1 моль → <b>18 г</b> воды. 1 моль (2 г) водорода остаётся неизрасходованным.")}
<h3>В жизни: выход и примеси</h3>
<p>Настоящие реакции редко дают всё, что обещает уравнение: часть продукта теряется или часть реагента не реагирует. <b>Выход</b> сравнивает полученное с теоретически возможным:</p>
<div class="formula">выход = практическая масса : теоретическая масса × 100 %</div>
<p>Если из известняка выше должно получиться 112 г извести, а собрали 100,8 г, выход равен 100,8 : 112 = <b>90 %</b>. А настоящее сырьё не бывает чистым: в 250 г известняка, содержащего 80 % CaCO₃, есть 250 × 0,80 = 200 г CaCO₃ — ровно как в нашем первом примере, поэтому получится 44,8 л CO₂. Для растворов та же идея называется <b>массовой долей</b>: w = масса вещества : масса раствора. Раствори 20 г соли в 180 г воды — и w = 20 : 200 = 10 %.</p>
${QCH("ru","20 г соли растворили в 180 г воды. Какова массовая доля соли?",["10 %","11 %","20 %","9 %"],0,"Раствор весит 20 + 180 = 200 г, а 20 : 200 = 0,10.")}
<div class="trap"><b>Частые ошибки.</b> Применять коэффициенты уравнения к граммам, а не к молям — соотношения работают только с молями. Брать 22,4 л для жидкости или твёрдого вещества либо при комнатной температуре. Считать продукт по веществу в избытке. Забывать убрать примеси, прежде чем переводить в моли. И делить на массу воды вместо массы всего раствора.</div>
${AXTERMS([["Моль","6,02 × 10²³ частиц (число Авогадро)"],["Молярная масса M","масса одного моля в граммах; n = m / M"],["Молярный объём","22,4 л — один моль любого газа при 0 °C и 1 атм"],["Вещество в недостатке","реагент, который заканчивается первым и определяет количество продукта"],["Выход / массовая доля","практическое : теоретическое × 100 % / масса вещества : масса раствора"]],"ru")}`,
`<!--uzfull--><div class="ax-story"><p><b>Farmatsevtga moddaning aniq massasi kerak. Sement zavodi oʻz pechlari qancha karbonat angidrid chiqarishini bilishi kerak. Fermer dalaga qancha oʻgʻit kerakligini bilmoqchi.</b> Ularning hammasi tenglamadan haqiqiy gramm va litrlarga oʻtadigan bitta koʻprikdan foydalanadi. Undan oʻtishni oʻrgansangiz, maktabdagi deyarli har qanday kimyo masalasi uch qadamlik xotirjam ishga aylanadi.</p></div>
<h3>Mol orqali koʻprik</h3>
<p>Tenglamalar zarrachalarni sanaydi, tarozilar esa grammlarni tortadi. Ularni <b>mol</b> bogʻlaydi: bir mol — 6,02 × 10²³ ta zarracha (Avogadro soni, Nₐ), uning grammdagi massasi esa formulaning nisbiy massasiga — <b>molyar massa M</b> ga teng. Gazlar uchun qisqa yoʻl bor: normal sharoitda (0 °C, 1 atm) <i>istalgan</i> gazning bir moli <b>22,4 L</b> ni egallaydi.</p>
${AXMOLE(["massa m, g","miqdor, mol","gaz hajmi V, L (n. sh.)","zarrachalar soni N"],"Har qanday oʻtish mol orqali boradi: molga oʻtish uchun boʻlamiz, moldan chiqish uchun koʻpaytiramiz.")}
<div class="formula">n = m / M &nbsp;&nbsp;&nbsp; n = V / 22,4 &nbsp;&nbsp;&nbsp; n = N / Nₐ</div>
<h3>Har qanday masala uchun uch qadam</h3>
<ol><li><b>Molga:</b> berilganini (gramm, litr) molga aylantiring.</li><li><b>Tenglama orqali:</b> tenglama koeffitsiyentlarini nisbat sifatida ishlating.</li><li><b>Moldan:</b> topilishi kerak boʻlgan mollarni yana gramm, litr yoki zarrachalar soniga aylantiring.</li></ol>
${AXEG("ISHLANGAN MISOL · OHAKTOSHDAN OHAK","Ohak ohaktoshni qizdirib olinadi: CaCO₃ → CaO + CO₂. 200 g CaCO₃ dan qancha ohak va qancha gaz olinadi?<br>1) M(CaCO₃) = 40 + 12 + 3 × 16 = 100 g/mol → n = 200 : 100 = <b>2 mol</b>.<br>2) Barcha koeffitsiyentlar 1 ga teng, demak 2 mol CaCO₃ → 2 mol CaO va 2 mol CO₂.<br>3) m(CaO) = 2 × 56 = <b>112 g</b>; V(CO₂) = 2 × 22,4 = <b>44,8 L</b>.")}
${AXEG("ISHLANGAN MISOL · RUXDAN VODOROD","Zn + 2HCl → ZnCl₂ + H₂↑. 13 g ruxdan qancha hajm vodorod olinadi?<br>n(Zn) = 13 : 65 = 0,2 mol → n(H₂) = 0,2 mol (nisbat 1 : 1) → V = 0,2 × 22,4 = <b>4,48 L</b>.")}
${QCH("uz","2 mol H₂ ortiqcha kislorodda yonganda (2H₂ + O₂ → 2H₂O) necha gramm suv hosil boʻladi?",["36 g","18 g","4 g","72 g"],0,"2 mol H₂ → 2 mol H₂O → 2 × 18 = 36 g.")}
<h3>Ortiqcha va yetishmaydigan modda</h3>
<p><i>Ikkala</i> reagentning miqdori berilganda, odatda bittasi birinchi tugaydi. Aynan u — <b>yetishmaydigan</b> modda — qancha mahsulot hosil boʻlishini belgilaydi; ikkinchisi ortiqcha qoladi.</p>
${AXEG("ISHLANGAN MISOL · QAYSI BIRI OLDIN TUGAYDI?","4 g H₂ va 16 g O₂ aralashmasi portlatildi: 2H₂ + O₂ → 2H₂O.<br>n(H₂) = 4 : 2 = 2 mol; n(O₂) = 16 : 32 = 0,5 mol.<br>2 mol H₂ uchun 1 mol O₂ kerak, bor-yoʻgʻi 0,5 mol bor → <b>kislorod yetishmaydi</b>.<br>n(H₂O) = 2 × 0,5 = 1 mol → <b>18 g</b> suv. 1 mol (2 g) vodorod sarflanmay qoladi.")}
<h3>Hayotda: unum va aralashmalar</h3>
<p>Haqiqiy reaksiyalar tenglama vaʼda qilgan hamma narsani kamdan-kam beradi: mahsulotning bir qismi yoʻqoladi yoki reagentning bir qismi reaksiyaga kirishmaydi. <b>Unum</b> olinganini nazariy mumkin boʻlgani bilan solishtiradi:</p>
<div class="formula">unum = amaliy massa : nazariy massa × 100 %</div>
<p>Yuqoridagi ohaktoshdan 112 g ohak olinishi kerak boʻlsa-yu, 100,8 g yigʻilgan boʻlsa, unum 100,8 : 112 = <b>90 %</b>. Haqiqiy xomashyo ham toza boʻlmaydi: tarkibida 80 % CaCO₃ boʻlgan 250 g ohaktoshda 250 × 0,80 = 200 g CaCO₃ bor — xuddi birinchi misolimizdagidek, shuning uchun 44,8 L CO₂ olinadi. Eritmalar uchun xuddi shu gʻoya <b>massa ulushi</b> deyiladi: w = modda massasi : eritma massasi. 20 g tuzni 180 g suvda eriting — w = 20 : 200 = 10 %.</p>
${QCH("uz","20 g tuz 180 g suvda eritildi. Tuzning massa ulushi qancha?",["10 %","11 %","20 %","9 %"],0,"Eritma 20 + 180 = 200 g, 20 : 200 = 0,10.")}
<div class="trap"><b>Koʻp uchraydigan xatolar.</b> Tenglama koeffitsiyentlarini mollarga emas, grammlarga qoʻllash — nisbatlar faqat mollar bilan ishlaydi. 22,4 L ni suyuqlik yoki qattiq modda uchun, yoki xona haroratida olish. Mahsulotni ortiqcha modda boʻyicha hisoblash. Molga aylantirishdan oldin aralashmani chiqarib tashlashni unutish. Butun eritma massasi oʻrniga suv massasiga boʻlish.</div>
${AXTERMS([["Mol","6,02 × 10²³ ta zarracha (Avogadro soni)"],["Molyar massa M","bir molning grammdagi massasi; n = m / M"],["Molyar hajm","0 °C va 1 atm da istalgan gaz bir molining hajmi — 22,4 L"],["Yetishmaydigan modda","birinchi tugaydigan va mahsulot miqdorini belgilaydigan reagent"],["Unum / massa ulushi","amaliy : nazariy × 100 % / modda massasi : eritma massasi"]],"uz")}`)});
})();
