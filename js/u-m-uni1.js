/* =====================================================================
   MATHS · "Beyond the SAT" — university-track units (part 1)
   Logarithms · Sequences & series. Maths units are plain objects (not
   QRAW), so language-dependent fields are getters that follow LANG():
   English and Russian in full, Uzbek gets a native summary on top.
   Numbers checked in Python: log₂50 = 5.644; doubling at 5% = 14.2 years;
   1000·e^0.5 = 1648.72 vs 1000·1.05¹⁰ = 1628.89; 10^1.5 = 31.6;
   1+…+100 = 5050; aₙ = 3 + 4(n−1): a₂₀ = 79, S₂₀ = 820; 3·2⁹ = 1536,
   S₁₀ = 3069; 2⁶⁴ − 1 = 1.845 × 10¹⁹; H₁₀₀ = 5.19; π²/6 = 1.6449.
   ===================================================================== */
(function(){
var LG=function(){var l=typeof LANG==="function"?LANG():"en";return l==="ru"||l==="uz"?l:"en"};
function pick(o){return o[LG()]||o.en}
function lz(o,k,tr){Object.defineProperty(o,k,{get:function(){return pick(tr)},set:function(){},enumerable:true,configurable:true})}
function tr(en,ru,uz){return {en:en,ru:ru,uz:uz||en}}
/* lesson, practice items and cards that follow the interface language */
window.AXM={
 tr:tr,
 lesson:function(id,t,mins,en,ru,uz){var o={id:id,mins:mins},h=AXHU(en,ru,uz);lz(o,"t",t);lz(o,"h",h);return o},
 N:function(q,a,s){var o={t:"num",a:a};lz(o,"q",q);lz(o,"s",s);return o},
 P:function(q,c,a,s){var o={t:"mc",a:a};lz(o,"q",q);lz(o,"s",s);Object.defineProperty(o,"c",{get:function(){return c.map(pick)},enumerable:true});return o},
 C:function(f,b){var o={};lz(o,"f",f);lz(o,"b",b);return o},
 unit:function(id,em,color,title,tag,lessons,prac,quiz,cards,after){var u={id:id,em:em,color:color,lessons:lessons,prac:prac,quiz:quiz,cards:cards,uni:1};lz(u,"title",title);lz(u,"tag",tag);return NEWUNIT(u,after)},
 /* numeric "try it" box with labels in the lesson's language */
 QC:function(lg,q,a,s){var L={en:["✍️ Try it yourself","your answer","Check","Show me"],ru:["✍️ Попробуй сам","твой ответ","Проверить","Показать"],uz:["✍️ Oʻzing sinab koʻr","javobing","Tekshirish","Koʻrsat"]}[lg]||["✍️ Try it yourself","your answer","Check","Show me"];
  return '<div class="qc" data-a="'+esc(Array.isArray(a)?a.join("|"):a)+'" data-s="'+esc(s)+'"><div class="qc-q"><span class="qc-lab">'+L[0]+'</span>'+q+'</div><div class="qc-row"><input placeholder="'+L[1]+'" onkeydown="if(event.key===\'Enter\')qcCheck(this.nextElementSibling)"><button class="btn pri" onclick="qcCheck(this)">'+L[2]+'</button><button class="btn ghost" onclick="qcShow(this)">'+L[3]+'</button></div><div class="qc-out"></div></div>'}};
/* feedback of every numeric "try it" box in the user's language */
if(typeof qcCheck==="function"){window.qcCheck=function(btn){var box=btn.closest(".qc"),inp=box.querySelector("input"),v=inp.value;if(!v.trim()){toast(T3("Type an answer first","Сначала введи ответ","Avval javob yozing"));return}
  var ok=checkNum(box.getAttribute("data-a").split("|"),v),out=box.querySelector(".qc-out");
  out.innerHTML='<div class="explain '+(ok?"ok":"no")+' rise"><div class="v">'+(ok?T3("Correct! ✓","Верно! ✓","Toʻgʻri! ✓"):T3("Not quite — try again, or tap “Show me”.","Пока нет — попробуй ещё раз или нажми «Показать».","Hali emas — yana urinib koʻr yoki «Koʻrsat»ni bos."))+'</div>'+(ok?esc(box.getAttribute("data-s")):"")+'</div>';
  box.classList.remove("pop","shake");void box.offsetWidth;box.classList.add(ok?"pop":"shake");if(ok&&!box._x){box._x=1;addXp(2)}};
 window.qcShow=function(btn){var box=btn.closest(".qc");box.querySelector(".qc-out").innerHTML='<div class="explain rise"><div class="v">'+T3("Answer: ","Ответ: ","Javob: ")+esc(box.getAttribute("data-a").split("|")[0])+'</div>'+esc(box.getAttribute("data-s"))+'</div>'}}
/* the new section on the maths map */
if(typeof DOMAINS!=="undefined"&&!DOMAINS.some(function(d){return d.id==="uni"}))DOMAINS.push({id:"uni",name:"Beyond the SAT · university maths",em:"∞",units:["logs","seq","calc1","calc2"],w:"Logarithms, series and calculus — for university and olympiad-minded students"});
if(typeof DICON==="object"&&DICON)DICON.uni="infinity";
if(window.AXI18N_MATH){AXI18N_MATH["Beyond the SAT · university maths"]=["За пределами SAT · университетская математика","SAT dan tashqari · universitet matematikasi"];AXI18N_MATH["Logarithms, series and calculus — for university and olympiad-minded students"]=["Логарифмы, ряды и математический анализ — для будущих студентов и олимпиадников","Logarifmlar, qatorlar va matematik tahlil — universitet va olimpiadaga tayyorlanuvchilar uchun"]}

var t=tr,M=AXM,QC=M.QC;
/* ============================ LOGARITHMS ============================ */
var LOGSVG=function(cap){var p1="",p2="";for(var i=0;i<=100;i++){var x=-2+i*0.045;var y=Math.pow(2,x);p1+=(i?"L":"M")+(120+x*36).toFixed(1)+" "+(190-y*36).toFixed(1)}for(var j=1;j<=100;j++){var xx=0.06+j*0.0475;p2+=(j>1?"L":"M")+(120+xx*36).toFixed(1)+" "+(190-Math.log2(xx)*36).toFixed(1)}
 return AXSVG("0 0 340 260",'<line x1="20" y1="190" x2="330" y2="190" stroke="currentColor" stroke-opacity=".6"/><line x1="120" y1="10" x2="120" y2="250" stroke="currentColor" stroke-opacity=".6"/><line x1="30" y1="280" x2="320" y2="-10" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".4"/><path d="'+p1+'" fill="none" stroke="#7f9cff" stroke-width="3"/><path d="'+p2+'" fill="none" stroke="#ff7ab6" stroke-width="3"/><text x="236" y="40" font-size="12" font-weight="800" fill="#7f9cff">y = 2ˣ</text><text x="270" y="120" font-size="12" font-weight="800" fill="#ff7ab6">y = log₂x</text><text x="282" y="22" font-size="11" fill="currentColor">y = x</text><circle cx="156" cy="190" r="3.5" fill="#ff7ab6"/><circle cx="120" cy="154" r="3.5" fill="#7f9cff"/>',cap,360)};
M.unit("logs","🧮","#e3e8ff",t("Logarithms","Логарифмы","Logarifmlar"),t("The inverse of exponents: what a logarithm asks, the three laws, solving exponential equations, e and ln — and the log scales of sound, earthquakes and pH.","Обратная операция к степени: что спрашивает логарифм, три закона, решение показательных уравнений, число e и ln — и логарифмические шкалы звука, землетрясений и pH.","Darajaga teskari amal: logarifm nimani soʻraydi, uch qonun, koʻrsatkichli tenglamalar, e va ln — tovush, zilzila va pH shkalalari."),[
M.lesson("l1",t("What a logarithm asks — and its three laws","Что спрашивает логарифм — и три его закона","Logarifm nimani soʻraydi va uning uch qonuni"),14,
`<div class="ax-story"><p><b>Why this section exists.</b> The SAT units take you to the edge of high-school algebra. The next steps — logarithms, sequences and series, and calculus — are the start of every university course in science, engineering, economics and computing. These units are written for anyone who wants to keep going.</p></div>
<h3>The question a logarithm asks</h3>
<p>An exponent asks: "2 to the power 5 is what?" — answer 32. A <b>logarithm</b> asks the reverse: "2 to <i>what</i> power gives 32?" — answer 5. We write it log₂32 = 5 and read it "log base 2 of 32".</p>
<div class="fbox">log_b(x) = y   means   b^y = x      (b > 0, b ≠ 1, x > 0)</div>
${AXTAB(["Exponent form","Log form"],[["10³ = 1000","log₁₀1000 = 3"],["2¹⁰ = 1024","log₂1024 = 10"],["5⁰ = 1","log₅1 = 0"],["10⁻² = 0.01","log₁₀0.01 = −2"],["9^(1/2) = 3","log₉3 = 1/2"]],"Two ways to say the same fact")}
<p>A logarithm is an exponent. That one sentence explains everything that follows. Base 10 is the <b>common log</b> (often written just "log"); base e ≈ 2.718 is the <b>natural log</b>, "ln" (next lesson).</p>
${LOGSVG("y = 2ˣ and y = log₂x are mirror images in the line y = x: each undoes the other. The log curve exists only for x > 0, passes through (1, 0) and grows very slowly.")}
${QC("en","Find log₃81.","4","3⁴ = 81.")}
<h3>The three laws</h3>
<p>Because logs are exponents, the exponent laws turn into log laws:</p>
<div class="fbox">log(xy) = log x + log y      log(x/y) = log x − log y      log(xⁿ) = n · log x</div>
<p>Multiplication becomes addition — the reason logarithms were invented. In 1614 <b>John Napier</b> published tables of logarithms so astronomers could replace long multiplications by additions; the slide rule, used by engineers until the 1970s, is two log scales sliding past each other.</p>
${AXEG("WORKED EXAMPLE · USING THE LAWS","log₂8 + log₂4 = log₂32 = 5 (check: 3 + 2).<br>log 500 − log 5 = log 100 = 2.<br>log₂(8⁵) = 5 · log₂8 = 15.<br>Change of base: log₂50 = log 50 / log 2 ≈ 1.699 / 0.301 ≈ <b>5.64</b>.")}
<div class="fbox">change of base: log_b x = log x / log b</div>
<div class="trap"><b>Traps.</b> log(x + y) is <b>not</b> log x + log y. log(x)·log(y) is <b>not</b> log(xy). You cannot take the log of zero or a negative number (no power of a positive base gives 0 or a negative).</div>
${QC("en","Simplify log 4 + log 25 (base 10).","2","log(4·25) = log 100 = 2.")}`,
`<div class="ax-story"><p><b>Зачем этот раздел.</b> Разделы SAT доводят до края школьной алгебры. Следующие шаги — логарифмы, последовательности и ряды, математический анализ — начало любого университетского курса в науке, инженерии, экономике и информатике. Эти разделы для всех, кто хочет идти дальше.</p></div>
<h3>Вопрос, который задаёт логарифм</h3>
<p>Степень спрашивает: «2 в пятой степени — это сколько?» — ответ 32. <b>Логарифм</b> спрашивает обратное: «в <i>какую</i> степень надо возвести 2, чтобы получить 32?» — ответ 5. Пишут log₂32 = 5 и читают «логарифм 32 по основанию 2».</p>
<div class="fbox">log_b(x) = y   означает   b^y = x      (b > 0, b ≠ 1, x > 0)</div>
${AXTAB(["Степенная форма","Логарифмическая форма"],[["10³ = 1000","lg 1000 = 3"],["2¹⁰ = 1024","log₂1024 = 10"],["5⁰ = 1","log₅1 = 0"],["10⁻² = 0,01","lg 0,01 = −2"],["9^(1/2) = 3","log₉3 = 1/2"]],"Два способа сказать одно и то же")}
<p>Логарифм — это показатель степени. Одно это предложение объясняет всё дальнейшее. Основание 10 — <b>десятичный логарифм</b> (lg); основание e ≈ 2,718 — <b>натуральный логарифм</b>, ln (следующий урок).</p>
${LOGSVG("y = 2ˣ и y = log₂x — зеркальные отражения относительно прямой y = x: каждая функция отменяет другую. Логарифм определён только при x > 0, проходит через (1; 0) и растёт очень медленно.")}
${QC("ru","Найди log₃81.","4","3⁴ = 81.")}
<h3>Три закона</h3>
<p>Раз логарифмы — это показатели, законы степеней превращаются в законы логарифмов:</p>
<div class="fbox">log(xy) = log x + log y      log(x/y) = log x − log y      log(xⁿ) = n · log x</div>
<p>Умножение превращается в сложение — ради этого логарифмы и придумали. В 1614 году <b>Джон Непер</b> опубликовал таблицы логарифмов, чтобы астрономы заменяли долгие умножения сложениями; логарифмическая линейка, которой инженеры пользовались до 1970-х, — это две логарифмические шкалы, скользящие одна вдоль другой.</p>
${AXEG("РАЗБОР · ПРИМЕНЯЕМ ЗАКОНЫ","log₂8 + log₂4 = log₂32 = 5 (проверка: 3 + 2).<br>lg 500 − lg 5 = lg 100 = 2.<br>log₂(8⁵) = 5 · log₂8 = 15.<br>Переход к другому основанию: log₂50 = lg 50 / lg 2 ≈ 1,699 / 0,301 ≈ <b>5,64</b>.")}
<div class="fbox">переход к основанию: log_b x = lg x / lg b</div>
<div class="trap"><b>Ловушки.</b> log(x + y) <b>не равен</b> log x + log y. log x · log y <b>не равен</b> log(xy). Логарифм нуля или отрицательного числа не существует (никакая степень положительного основания не даёт 0 или минус).</div>
${QC("ru","Упрости lg 4 + lg 25.","2","lg(4·25) = lg 100 = 2.")}`,
`<ul><li>Logarifm — daraja koʻrsatkichi: log₂32 = 5, chunki 2⁵ = 32.</li><li>Qonunlar: log(xy) = log x + log y; log(x/y) = log x − log y; log(xⁿ) = n·log x.</li><li>Asosni almashtirish: log_b x = lg x / lg b (log₂50 ≈ 5,64).</li><li>log(x + y) ≠ log x + log y; nol va manfiy sonning logarifmi yoʻq.</li></ul>`),
M.lesson("l2",t("Solving exponential equations; e and the natural log","Показательные уравнения; число e и натуральный логарифм","Koʻrsatkichli tenglamalar; e soni va natural logarifm"),15,
`<h3>Taking logs to bring the exponent down</h3>
<p>When the unknown is in the exponent, take the log of both sides and use log(aˣ) = x·log a:</p>
${AXEG("WORKED EXAMPLE · DOUBLING MONEY","$1000 at 5% a year: when does it reach $2000?<br>1000 · 1.05ᵗ = 2000 → 1.05ᵗ = 2.<br>t · log 1.05 = log 2 → t = log 2 / log 1.05 ≈ 0.3010 / 0.02119 ≈ <b>14.2 years</b>.<br>The 'rule of 72' gives 72 ÷ 5 = 14.4 — a handy shortcut.")}
${QC("en","Solve 2ˣ = 50 to two decimal places.","5.64","x = log 50 / log 2 ≈ 5.64.")}
<h3>The number e</h3>
<p>Imagine a bank paying 100% interest per year. Paid once, $1 becomes $2. Paid twice (50% each half-year), $1 becomes 1.5² = $2.25. Paid monthly: (1 + 1/12)¹² ≈ $2.61. Paid every moment, the amount approaches a limit:</p>
<div class="fbox">e = lim (1 + 1/n)ⁿ as n → ∞ ≈ 2.71828</div>
<p>Jacob Bernoulli found this in 1683; Leonhard Euler named it <b>e</b>. It appears wherever something grows or decays in proportion to its own size: populations, radioactive decay, cooling coffee, compound interest, and (in calculus) because the function eˣ is its own derivative.</p>
<div class="fbox">continuous growth: A = P · e^(rt)      ln x = log_e x      ln(eˣ) = x</div>
${AXEG("WORKED EXAMPLE · CONTINUOUS VS ANNUAL","$1000 for 10 years at 5%.<br>Annual compounding: 1000 · 1.05¹⁰ ≈ <b>$1628.89</b>.<br>Continuous compounding: 1000 · e^(0.05·10) = 1000 · e^0.5 ≈ <b>$1648.72</b> — a little more, but not unlimited.")}
<h3>Decay and half-life</h3>
<p>Carbon-14 has a half-life of 5730 years. After t years, the fraction left is (1/2)^(t/5730). If a bone has 25% of its original carbon-14, then (1/2)^(t/5730) = 1/4 = (1/2)², so t = 2 × 5730 = <b>11 460 years</b>. For other fractions, take logs: t = 5730 · log(fraction) / log(0.5).</p>
${QC("en","A sample keeps 10% of its carbon-14. How many years old is it, to the nearest hundred? (Use t = 5730 · log 0.1 / log 0.5.)",["19000","19 000","19035"],"5730 × (−1)/(−0.30103) ≈ 19 035 years.")}
<div class="trap"><b>Traps.</b> Don't 'cancel' the base: 3ˣ = 5 does not give x = 5/3. Use logs. And ln is just log with base e — all three laws still hold.</div>`,
`<h3>Логарифмируем, чтобы «спустить» показатель</h3>
<p>Когда неизвестное в показателе, возьмите логарифм обеих частей и используйте log(aˣ) = x·log a:</p>
${AXEG("РАЗБОР · УДВОЕНИЕ ВКЛАДА","1000 долларов под 5% годовых: когда станет 2000?<br>1000 · 1,05ᵗ = 2000 → 1,05ᵗ = 2.<br>t · lg 1,05 = lg 2 → t = lg 2 / lg 1,05 ≈ 0,3010 / 0,02119 ≈ <b>14,2 года</b>.<br>«Правило 72» даёт 72 ÷ 5 = 14,4 — удобная прикидка.")}
${QC("ru","Реши 2ˣ = 50 с точностью до сотых.","5,64|5.64","x = lg 50 / lg 2 ≈ 5,64.")}
<h3>Число e</h3>
<p>Представьте банк, платящий 100% годовых. Если платить раз в год, 1 доллар станет 2. Если дважды (по 50% за полгода) — 1,5² = 2,25. Ежемесячно — (1 + 1/12)¹² ≈ 2,61. Если начислять каждое мгновение, сумма стремится к пределу:</p>
<div class="fbox">e = lim (1 + 1/n)ⁿ при n → ∞ ≈ 2,71828</div>
<p>Якоб Бернулли нашёл это в 1683 году, Леонард Эйлер назвал число <b>e</b>. Оно появляется везде, где что-то растёт или убывает пропорционально самому себе: популяции, радиоактивный распад, остывающий кофе, сложные проценты — и (в анализе) потому, что функция eˣ равна своей производной.</p>
<div class="fbox">непрерывный рост: A = P · e^(rt)      ln x = log_e x      ln(eˣ) = x</div>
${AXEG("РАЗБОР · НЕПРЕРЫВНО ПРОТИВ ЕЖЕГОДНО","1000 долларов на 10 лет под 5%.<br>Ежегодная капитализация: 1000 · 1,05¹⁰ ≈ <b>1628,89</b>.<br>Непрерывная: 1000 · e^(0,05·10) = 1000 · e^0,5 ≈ <b>1648,72</b> — немного больше, но не бесконечно.")}
<h3>Распад и период полураспада</h3>
<p>Период полураспада углерода-14 — 5730 лет. Через t лет остаётся доля (1/2)^(t/5730). Если в кости осталось 25% исходного углерода-14, то (1/2)^(t/5730) = 1/4 = (1/2)², значит t = 2 × 5730 = <b>11 460 лет</b>. Для других долей логарифмируйте: t = 5730 · lg(доля) / lg 0,5.</p>
${QC("ru","В образце осталось 10% углерода-14. Сколько ему лет с точностью до сотен? (t = 5730 · lg 0,1 / lg 0,5)",["19000","19 000","19035"],"5730 × (−1)/(−0,30103) ≈ 19 035 лет.")}
<div class="trap"><b>Ловушки.</b> Основание нельзя «сократить»: из 3ˣ = 5 не следует x = 5/3 — нужны логарифмы. А ln — это просто логарифм по основанию e; все три закона для него верны.</div>`,
`<ul><li>Nomaʼlum darajada boʻlsa, ikkala tomonni logarifmlang: 1000·1,05ᵗ = 2000 → t ≈ 14,2 yil.</li><li>e = lim (1 + 1/n)ⁿ ≈ 2,71828; uzluksiz oʻsish A = P·e^(rt).</li><li>ln — e asosli logarifm.</li><li>Yarim yemirilish: C-14 uchun 25% qolsa 11 460 yil.</li></ul>`),
M.lesson("l3",t("Log scales in the real world: decibels, earthquakes and pH","Логарифмические шкалы в жизни: децибелы, землетрясения и pH","Hayotdagi logarifmik shkalalar: detsibel, zilzila va pH"),12,
`<h3>Why nature needs log scales</h3>
<p>Some quantities span huge ranges. The loudest sound you can bear is about a <b>trillion</b> times more intense than the faintest you can hear. A logarithmic scale squeezes such ranges into small, friendly numbers: each step means "multiply by the same factor".</p>
${AXTAB(["Scale","Formula","One step means"],[["sound level (decibels)","L = 10 · log(I / I₀)","+10 dB = 10 × the intensity"],["earthquake magnitude","energy grows ≈ 10^(1.5·M)","+1 magnitude ≈ 32 × the energy"],["acidity (pH)","pH = −log[H⁺]","−1 pH = 10 × the H⁺ concentration"],["star brightness (magnitude)","5 magnitudes = 100 × brightness","+1 magnitude ≈ 2.5 × dimmer"],["musical pitch (octaves)","each octave doubles the frequency","+1 octave = 2 × the frequency"]],"Logarithmic scales")}
${AXEG("WORKED EXAMPLE · HOW MUCH LOUDER?","A busy street is 70 dB, a rock concert 100 dB.<br>Difference 30 dB = three steps of 10 → 10³ = <b>1000 times</b> the intensity.<br>Hearing damage risk starts with long exposure above about 85 dB — which is why concert staff wear ear protection.")}
${AXEG("WORKED EXAMPLE · EARTHQUAKES","A magnitude-8 earthquake versus a magnitude-6: 2 steps → energy ratio ≈ 10^(1.5 × 2) = 10³ = <b>1000 times</b>.<br>One step alone: 10^1.5 ≈ 31.6 — so 'magnitude 7 is a bit worse than 6' badly underestimates it.")}
${QC("en","Lemon juice has pH 2, tomato juice pH 4. How many times more H⁺ does lemon juice have?","100","10^(4 − 2) = 100.")}
<h3>Seeing growth on a log scale</h3>
<p>On an ordinary graph, exponential growth looks like a sudden explosion. On a graph whose vertical axis is logarithmic, steady exponential growth becomes a <b>straight line</b>, and its slope shows the growth rate. That is why epidemic curves, Moore's law (transistors per chip roughly doubling every two years for decades) and long-run stock indexes are often drawn on log axes. A line that bends downward on a log plot means growth is slowing.</p>
<div class="trap"><b>Trap.</b> On a log axis, equal distances mean equal <i>ratios</i>, not equal differences. Going from 10 to 100 takes the same space as going from 100 to 1000.</div>`,
`<h3>Зачем природе логарифмические шкалы</h3>
<p>Некоторые величины меняются в огромных пределах. Самый громкий звук, который можно вытерпеть, примерно в <b>триллион</b> раз интенсивнее самого тихого слышимого. Логарифмическая шкала сжимает такие диапазоны в небольшие удобные числа: каждый шаг означает «умножить на один и тот же множитель».</p>
${AXTAB(["Шкала","Формула","Один шаг означает"],[["уровень звука (децибелы)","L = 10 · lg(I / I₀)","+10 дБ = интенсивность × 10"],["магнитуда землетрясения","энергия растёт ≈ 10^(1,5·M)","+1 магнитуда ≈ энергия × 32"],["кислотность (pH)","pH = −lg[H⁺]","−1 pH = концентрация H⁺ × 10"],["блеск звёзд (звёздная величина)","5 величин = яркость × 100","+1 величина ≈ в 2,5 раза тусклее"],["высота звука (октавы)","каждая октава удваивает частоту","+1 октава = частота × 2"]],"Логарифмические шкалы")}
${AXEG("РАЗБОР · НАСКОЛЬКО ГРОМЧЕ?","Оживлённая улица — 70 дБ, рок-концерт — 100 дБ.<br>Разница 30 дБ = три шага по 10 → 10³ = в <b>1000 раз</b> большая интенсивность.<br>Риск повреждения слуха появляется при долгом шуме выше примерно 85 дБ — поэтому персонал концертов носит защиту.")}
${AXEG("РАЗБОР · ЗЕМЛЕТРЯСЕНИЯ","Землетрясение магнитудой 8 против магнитуды 6: 2 шага → отношение энергий ≈ 10^(1,5 × 2) = 10³ = в <b>1000 раз</b>.<br>Один шаг: 10^1,5 ≈ 31,6 — поэтому «семёрка чуть хуже шестёрки» — сильная недооценка.")}
${QC("ru","У лимонного сока pH 2, у томатного — pH 4. Во сколько раз больше H⁺ в лимонном соке?","100","10^(4 − 2) = 100.")}
<h3>Как выглядит рост на логарифмической шкале</h3>
<p>На обычном графике экспоненциальный рост выглядит как внезапный взрыв. На графике с логарифмической вертикальной осью постоянный экспоненциальный рост становится <b>прямой</b>, а её наклон показывает темп роста. Поэтому кривые эпидемий, закон Мура (число транзисторов на чипе десятилетиями удваивалось примерно каждые два года) и долгосрочные фондовые индексы часто рисуют в логарифмическом масштабе. Линия, загибающаяся вниз на таком графике, означает замедление роста.</p>
<div class="trap"><b>Ловушка.</b> На логарифмической оси равные расстояния означают равные <i>отношения</i>, а не равные разности. От 10 до 100 — столько же места, сколько от 100 до 1000.</div>`,
`<ul><li>Logarifmik shkala juda katta oraliqlarni qisqartiradi: har qadam — bir xil koʻpaytuvchi.</li><li>Detsibel: +10 dB = 10 marta intensivlik (70 → 100 dB = 1000 marta).</li><li>Zilzila: +1 magnituda ≈ 32 marta energiya.</li><li>pH: 1 birlik = 10 marta H⁺.</li><li>Log oʻqida eksponensial oʻsish toʻgʻri chiziq boʻladi.</li></ul>`)],
[M.N(t("Compute log₂64.","Вычисли log₂64.","log₂64 ni hisoblang."),"6",t("2⁶ = 64.","2⁶ = 64.","2⁶ = 64.")),
 M.N(t("Compute log 0.001 (base 10).","Вычисли lg 0,001.","lg 0,001 ni hisoblang."),"-3",t("10⁻³ = 0.001.","10⁻³ = 0,001.","10⁻³ = 0,001.")),
 M.N(t("Simplify log₃27 + log₃3.","Упрости log₃27 + log₃3.","log₃27 + log₃3 ni soddalashtiring."),"4",t("3 + 1 = 4 (or log₃81).","3 + 1 = 4 (или log₃81).","3 + 1 = 4.")),
 M.P(t("Which expression equals log(x²y)?","Какое выражение равно log(x²y)?","Qaysi ifoda log(x²y) ga teng?"),[t("2 log x + log y","2 log x + log y"),t("log 2x + log y","log 2x + log y"),t("2 log(xy)","2 log(xy)"),t("(log x)² · log y","(log x)² · log y")],0,t("Product law, then power law.","Закон произведения, затем закон степени.","Koʻpaytma, soʻng daraja qonuni.")),
 M.N(t("A sound goes from 60 dB to 90 dB. By what factor does its intensity grow?","Звук вырос с 60 до 90 дБ. Во сколько раз выросла интенсивность?","Tovush 60 dan 90 dB ga oshdi. Intensivlik necha marta oshdi?"),"1000",t("30 dB = 3 steps of ×10.","30 дБ = 3 шага по ×10.","30 dB = 3 × 10 marta."))],
[M.N(t("Solve 10ˣ = 10 000.","Реши 10ˣ = 10 000.","10ˣ = 10 000 ni yeching."),"4",t("log 10 000 = 4.","lg 10 000 = 4.","lg 10 000 = 4.")),
 M.N(t("Solve 3ˣ = 20 to two decimal places.","Реши 3ˣ = 20 с точностью до сотых.","3ˣ = 20 ni yuzdan birgacha yeching."),["2.73","2,73"],t("log 20 / log 3 ≈ 2.73.","lg 20 / lg 3 ≈ 2,73.","≈ 2,73.")),
 M.P(t("ln(e⁵) equals…","ln(e⁵) равно…","ln(e⁵) =…"),[t("5","5"),t("e⁵","e⁵"),t("1","1"),t("5e","5e")],0,t("ln and eˣ undo each other.","ln и eˣ взаимно обратны.","ln va eˣ bir-birini bekor qiladi.")),
 M.N(t("Using the rule of 72, about how many years does money take to double at 8% a year?","По «правилу 72» примерно за сколько лет удвоятся деньги при 8% годовых?","«72 qoidasi» boʻyicha 8% da pul necha yilda ikki baravar boʻladi?"),"9",t("72 ÷ 8 = 9 (exact: 9.01).","72 ÷ 8 = 9 (точно: 9,01).","72 ÷ 8 = 9.")),
 M.P(t("A magnitude-7 earthquake releases about how many times the energy of a magnitude-5?","Во сколько раз примерно больше энергии у землетрясения магнитудой 7, чем у магнитуды 5?","7 magnitudali zilzila 5 magnitudalidan necha marta koʻp energiya chiqaradi?"),[t("about 1000","около 1000"),t("2","2"),t("100","100"),t("20","20")],0,t("10^(1.5×2) = 10³.","10^(1,5×2) = 10³.","10³.")),
 M.P(t("For which x is log x NOT defined?","При каком x логарифм log x НЕ определён?","Qaysi x da log x aniqlanmagan?"),[t("x = −5","x = −5"),t("x = 0.5","x = 0,5"),t("x = 1","x = 1"),t("x = 1000","x = 1000")],0,t("Logs need positive inputs.","Логарифм определён только для положительных чисел.","Faqat musbat sonlar."))],
[M.C(t("Logarithm","Логарифм","Logarifm"),t("log_b x = y ⇔ bʸ = x. A logarithm is an exponent.","log_b x = y ⇔ bʸ = x. Логарифм — это показатель степени.","log_b x = y ⇔ bʸ = x.")),
 M.C(t("Log laws","Законы логарифмов","Logarifm qonunlari"),t("log(xy) = log x + log y · log(x/y) = log x − log y · log(xⁿ) = n log x","log(xy) = log x + log y · log(x/y) = log x − log y · log(xⁿ) = n log x","log(xy) = log x + log y …")),
 M.C(t("Change of base","Переход к другому основанию","Asosni almashtirish"),t("log_b x = log x / log b","log_b x = lg x / lg b","log_b x = lg x / lg b")),
 M.C(t("The number e","Число e","e soni"),t("lim (1 + 1/n)ⁿ ≈ 2.71828; continuous growth A = P·e^(rt)","lim (1 + 1/n)ⁿ ≈ 2,71828; непрерывный рост A = P·e^(rt)","≈ 2,71828; A = P·e^(rt)")),
 M.C(t("Decibels","Децибелы","Detsibel"),t("+10 dB = 10 × intensity; +20 dB = 100 ×","+10 дБ = интенсивность × 10; +20 дБ = × 100","+10 dB = 10 marta"))],"trig");

/* ======================= SEQUENCES AND SERIES ======================= */
var STAIR=function(cap){var s="",x=20;[0.5,0.25,0.125,0.0625,0.03125,0.015625].forEach(function(v,i){var w=v*360;s+='<rect x="'+x+'" y="30" width="'+w+'" height="40" fill="'+["#7f9cff","#ff7ab6","#3fd6a0","#ffc94d","#c58bff","#ff8a4d"][i]+'" fill-opacity=".75" stroke="currentColor" stroke-opacity=".3"/>';if(i<4)s+='<text x="'+(x+w/2)+'" y="55" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">1/'+Math.pow(2,i+1)+'</text>';x+=w});
 return AXSVG("0 0 400 100",s+'<rect x="20" y="30" width="360" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="200" y="90" text-anchor="middle" font-size="11" fill="currentColor">1/2 + 1/4 + 1/8 + … = 1</text>',cap,420)};
M.unit("seq","🔁","#ffe6f0",t("Sequences & Series","Последовательности и ряды","Ketma-ketliklar va qatorlar"),t("Patterns that go on forever: arithmetic and geometric sequences, how to add them up fast, why some infinite sums are finite — and proof by induction.","Закономерности, идущие бесконечно: арифметические и геометрические прогрессии, как быстро их суммировать, почему некоторые бесконечные суммы конечны, — и доказательство по индукции.","Cheksiz davom etadigan qonuniyatlar: arifmetik va geometrik progressiyalar, ularni tez yigʻish, nega baʼzi cheksiz yigʻindilar chekli — va induksiya."),[
M.lesson("l1",t("Arithmetic sequences and the young Gauss's trick","Арифметическая прогрессия и трюк юного Гаусса","Arifmetik progressiya va yosh Gaussning usuli"),13,
`<h3>Adding the same amount each time</h3>
<p>A <b>sequence</b> is an ordered list of numbers: a₁, a₂, a₃, … In an <b>arithmetic sequence</b> you add the same <b>common difference d</b> each time: 3, 7, 11, 15, … (d = 4). Saving the same amount each month, seats in rows of a theatre that grow by two, or a taxi fare per kilometre are arithmetic.</p>
<div class="fbox">aₙ = a₁ + (n − 1)·d</div>
${QC("en","Find the 20th term of 3, 7, 11, 15, …","79","a₂₀ = 3 + 19 × 4 = 79.")}
<h3>Gauss adds 1 to 100</h3>
<p>The story goes that the schoolteacher of young <b>Carl Friedrich Gauss</b> set the class to add 1 + 2 + … + 100. Gauss answered almost at once: write the sum forwards and backwards and add the columns. Each pair makes 101, and there are 100 pairs — that is twice the sum. So the sum is 100 × 101 ÷ 2 = <b>5050</b>.</p>
${AXTAB(["","","","",""],[["1","2","3","…","100"],["100","99","98","…","1"],["101","101","101","…","101"]],"Pair the first and last terms")}
<div class="fbox">Sₙ = n · (a₁ + aₙ) / 2</div>
${AXEG("WORKED EXAMPLE · A STAIR OF SEATS","A theatre has 20 rows. The first row has 3 seats and each row has 4 more than the one before.<br>Last row: a₂₀ = 79. Total seats: S₂₀ = 20 × (3 + 79) ÷ 2 = <b>820</b>.")}
${QC("en","Find 2 + 4 + 6 + … + 200 (the first 100 even numbers).","10100","100 × (2 + 200) ÷ 2 = 10 100.")}
<div class="trap"><b>Trap.</b> The number of terms from a to b in steps of d is (b − a)/d + 1, not (b − a)/d — count the fence posts, not the gaps.</div>`,
`<h3>Каждый раз прибавляем одно и то же</h3>
<p><b>Последовательность</b> — упорядоченный список чисел: a₁, a₂, a₃, … В <b>арифметической прогрессии</b> каждый раз прибавляется одна и та же <b>разность d</b>: 3, 7, 11, 15, … (d = 4). Ежемесячные одинаковые сбережения, ряды кресел в театре, растущие на два, плата за такси за километр — всё это арифметические прогрессии.</p>
<div class="fbox">aₙ = a₁ + (n − 1)·d</div>
${QC("ru","Найди 20-й член последовательности 3, 7, 11, 15, …","79","a₂₀ = 3 + 19 × 4 = 79.")}
<h3>Гаусс складывает от 1 до 100</h3>
<p>Рассказывают, что учитель юного <b>Карла Фридриха Гаусса</b> велел классу сложить 1 + 2 + … + 100. Гаусс ответил почти сразу: запишите сумму в прямом и обратном порядке и сложите столбцы. Каждая пара даёт 101, а пар 100 — это удвоенная сумма. Значит, сумма равна 100 × 101 ÷ 2 = <b>5050</b>.</p>
${AXTAB(["","","","",""],[["1","2","3","…","100"],["100","99","98","…","1"],["101","101","101","…","101"]],"Соединяем первый и последний члены")}
<div class="fbox">Sₙ = n · (a₁ + aₙ) / 2</div>
${AXEG("РАЗБОР · ЛЕСЕНКА КРЕСЕЛ","В театре 20 рядов. В первом 3 кресла, в каждом следующем на 4 больше.<br>Последний ряд: a₂₀ = 79. Всего кресел: S₂₀ = 20 × (3 + 79) ÷ 2 = <b>820</b>.")}
${QC("ru","Найди 2 + 4 + 6 + … + 200 (первые 100 чётных чисел).","10100","100 × (2 + 200) ÷ 2 = 10 100.")}
<div class="trap"><b>Ловушка.</b> Число членов от a до b с шагом d равно (b − a)/d + 1, а не (b − a)/d: считайте столбы забора, а не промежутки.</div>`,
`<ul><li>Arifmetik progressiyada har safar bir xil d qoʻshiladi: aₙ = a₁ + (n − 1)d.</li><li>Gauss usuli: 1 + … + 100 = 100 × 101 ÷ 2 = 5050.</li><li>Yigʻindi: Sₙ = n(a₁ + aₙ)/2.</li><li>Hadlar soni: (b − a)/d + 1.</li></ul>`),
M.lesson("l2",t("Geometric sequences and infinite sums that stay finite","Геометрическая прогрессия и бесконечные суммы, которые конечны","Geometrik progressiya va chekli boʻlib qoladigan cheksiz yigʻindilar"),15,
`<h3>Multiplying by the same factor</h3>
<p>In a <b>geometric sequence</b> each term is the previous one times a <b>common ratio r</b>: 3, 6, 12, 24, … (r = 2). Compound interest, bacteria doubling, a bouncing ball losing a third of its height each bounce, and the halving of a radioactive sample are geometric.</p>
<div class="fbox">aₙ = a₁ · rⁿ⁻¹      Sₙ = a₁ · (rⁿ − 1)/(r − 1)   (r ≠ 1)</div>
${AXEG("WORKED EXAMPLE · THE CHESSBOARD","A legend says the inventor of chess asked for 1 grain of rice on the first square, 2 on the second, 4 on the third, doubling to the 64th.<br>Total = 1 + 2 + 4 + … + 2⁶³ = 2⁶⁴ − 1 ≈ <b>1.8 × 10¹⁹ grains</b> — more rice than the world has ever grown.")}
${QC("en","Find the sum of the first 10 terms of 3, 6, 12, …","3069","S₁₀ = 3(2¹⁰ − 1)/(2 − 1) = 3 × 1023 = 3069.")}
<h3>Zeno and the infinite sum</h3>
<p>Around 450 BC <b>Zeno of Elea</b> argued that you can never cross a room: first you must cover half, then half of the rest, then half of what remains, forever. Mathematics answers him: an infinite sum can have a finite total.</p>
${STAIR("Each piece is half of the remaining gap. The pieces never stop, but they never pass the end: the total is exactly 1.")}
<p>If |r| &lt; 1, the terms shrink so fast that the partial sums approach a <b>limit</b>:</p>
<div class="fbox">S∞ = a₁ / (1 − r)      only when −1 &lt; r &lt; 1</div>
${AXEG("WORKED EXAMPLE · 0.999… = 1","0.999… = 0.9 + 0.09 + 0.009 + …, a geometric series with a₁ = 0.9 and r = 0.1.<br>S∞ = 0.9 / (1 − 0.1) = 0.9 / 0.9 = <b>1</b>. Not 'almost 1' — exactly 1, two names for the same number.")}
${AXFIG("series","Try it yourself: watch partial sums")}
<h3>When infinite sums blow up</h3>
<p>Shrinking terms are not enough. The <b>harmonic series</b> 1 + 1/2 + 1/3 + 1/4 + … has terms going to zero, yet its sum grows without limit (slowly: the first 100 terms add to only about 5.19). Nicole Oresme proved this around 1350 by grouping: 1/3 + 1/4 > 1/2, 1/5 + … + 1/8 > 1/2, and so on — infinitely many halves. By contrast, 1 + 1/4 + 1/9 + 1/16 + … converges to π²/6 ≈ 1.645, a famous result found by Euler in 1734 (the 'Basel problem').</p>
<div class="trap"><b>Traps.</b> The formula a₁/(1 − r) is meaningless when |r| ≥ 1: 1 + 2 + 4 + … has no finite sum. And "terms tend to 0" does not guarantee a finite sum (harmonic series).</div>`,
`<h3>Каждый раз умножаем на одно и то же</h3>
<p>В <b>геометрической прогрессии</b> каждый член равен предыдущему, умноженному на <b>знаменатель q</b> (в английских учебниках — r): 3, 6, 12, 24, … (q = 2). Сложные проценты, удвоение бактерий, мяч, теряющий треть высоты при каждом отскоке, и уменьшение радиоактивного образца вдвое — геометрические прогрессии.</p>
<div class="fbox">aₙ = a₁ · rⁿ⁻¹      Sₙ = a₁ · (rⁿ − 1)/(r − 1)   (r ≠ 1)</div>
${AXEG("РАЗБОР · ШАХМАТНАЯ ДОСКА","По легенде, изобретатель шахмат попросил 1 зерно риса на первую клетку, 2 на вторую, 4 на третью — и так удваивать до 64-й.<br>Всего = 1 + 2 + 4 + … + 2⁶³ = 2⁶⁴ − 1 ≈ <b>1,8 × 10¹⁹ зёрен</b> — больше риса, чем человечество когда-либо вырастило.")}
${QC("ru","Найди сумму первых 10 членов 3, 6, 12, …","3069","S₁₀ = 3(2¹⁰ − 1)/(2 − 1) = 3 × 1023 = 3069.")}
<h3>Зенон и бесконечная сумма</h3>
<p>Около 450 года до н. э. <b>Зенон Элейский</b> утверждал, что комнату невозможно пересечь: сначала нужно пройти половину, потом половину остатка, потом половину оставшегося — и так без конца. Математика отвечает: бесконечная сумма может иметь конечный итог.</p>
${STAIR("Каждый кусок — половина оставшегося промежутка. Куски не кончаются, но и за край не выходят: сумма ровно 1.")}
<p>Если |r| &lt; 1, члены убывают так быстро, что частичные суммы стремятся к <b>пределу</b>:</p>
<div class="fbox">S∞ = a₁ / (1 − r)      только при −1 &lt; r &lt; 1</div>
${AXEG("РАЗБОР · 0,999… = 1","0,999… = 0,9 + 0,09 + 0,009 + …, геометрический ряд с a₁ = 0,9 и r = 0,1.<br>S∞ = 0,9 / (1 − 0,1) = 0,9 / 0,9 = <b>1</b>. Не «почти 1», а ровно 1 — два имени одного числа.")}
${AXFIG("series","Попробуй сам: частичные суммы")}
<h3>Когда бесконечные суммы взрываются</h3>
<p>Убывания членов мало. У <b>гармонического ряда</b> 1 + 1/2 + 1/3 + 1/4 + … члены стремятся к нулю, а сумма растёт без предела (медленно: первые 100 членов дают лишь около 5,19). Николай Орем доказал это около 1350 года группировкой: 1/3 + 1/4 > 1/2, 1/5 + … + 1/8 > 1/2 и так далее — бесконечно много половинок. Зато 1 + 1/4 + 1/9 + 1/16 + … сходится к π²/6 ≈ 1,645 — знаменитый результат Эйлера 1734 года («Базельская задача»).</p>
<div class="trap"><b>Ловушки.</b> Формула a₁/(1 − r) бессмысленна при |r| ≥ 1: у 1 + 2 + 4 + … нет конечной суммы. И то, что члены стремятся к 0, не гарантирует конечной суммы (гармонический ряд).</div>`,
`<ul><li>Geometrik progressiya: aₙ = a₁·rⁿ⁻¹; Sₙ = a₁(rⁿ − 1)/(r − 1).</li><li>Shaxmat taxtasi: 2⁶⁴ − 1 ≈ 1,8 × 10¹⁹ guruch doni.</li><li>|r| &lt; 1 boʻlsa cheksiz yigʻindi chekli: S∞ = a₁/(1 − r); 0,999… = 1.</li><li>Garmonik qator 1 + 1/2 + 1/3 + … cheksiz oʻsadi; 1 + 1/4 + 1/9 + … = π²/6 (Eyler).</li></ul>`),
M.lesson("l3",t("Proof by induction: climbing an infinite ladder","Доказательство по индукции: бесконечная лестница","Induksiya bilan isbot: cheksiz narvon"),13,
`<h3>How to prove something for every n</h3>
<p>Checking a formula for n = 1, 2, 3, … 1000 proves nothing about n = 1001. <b>Mathematical induction</b> proves a statement for <i>every</i> natural number in two steps, like knocking over an infinite line of dominoes:</p>
<ol><li><b>Base case:</b> show the statement is true for n = 1 (the first domino falls).</li><li><b>Inductive step:</b> show that <i>if</i> it is true for some n = k, <i>then</i> it is also true for n = k + 1 (each domino knocks over the next).</li></ol>
<p>Together they cover 1, then 2, then 3, … with no end.</p>
${AXEG("WORKED EXAMPLE · PROVING GAUSS'S FORMULA","Claim: 1 + 2 + … + n = n(n + 1)/2.<br><b>Base:</b> n = 1: left side 1, right side 1·2/2 = 1. ✓<br><b>Step:</b> assume 1 + … + k = k(k + 1)/2. Add the next term, k + 1:<br>1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2.<br>That is exactly the formula with n = k + 1. ✓ So it holds for all n.")}
${QC("en","Using 1 + 3 + 5 + … + (2n − 1) = n², find the sum of the first 30 odd numbers.","900","30² = 900.")}
<h3>Where induction is used</h3>
<ul><li><b>Formulas for sums</b> (like the ones in this unit).</li><li><b>Divisibility:</b> for example, 4ⁿ − 1 is always divisible by 3.</li><li><b>Computer science:</b> proving that a loop or a recursive program gives the right answer for every input size.</li><li><b>Inequalities:</b> for example, 2ⁿ &gt; n for every n ≥ 1.</li></ul>
<div class="trap"><b>Classic false proof.</b> "All horses are the same colour": the step from n to n + 1 secretly needs two overlapping groups, which fails when going from 1 horse to 2. A missing link at a single step breaks the whole chain — both steps must really work for every k.</div>
${QC("en","Is 4⁵ − 1 divisible by 3? Enter the quotient (4⁵ − 1) ÷ 3.","341","4⁵ − 1 = 1023 = 3 × 341.")}`,
`<h3>Как доказать что-то для любого n</h3>
<p>Проверка формулы для n = 1, 2, 3, … 1000 ничего не доказывает про n = 1001. <b>Математическая индукция</b> доказывает утверждение для <i>каждого</i> натурального числа в два шага — как падение бесконечного ряда домино:</p>
<ol><li><b>База:</b> показать, что утверждение верно при n = 1 (падает первая костяшка).</li><li><b>Шаг индукции:</b> показать, что <i>если</i> оно верно для некоторого n = k, <i>то</i> верно и для n = k + 1 (каждая костяшка роняет следующую).</li></ol>
<p>Вместе они покрывают 1, затем 2, затем 3, … без конца.</p>
${AXEG("РАЗБОР · ДОКАЗЫВАЕМ ФОРМУЛУ ГАУССА","Утверждение: 1 + 2 + … + n = n(n + 1)/2.<br><b>База:</b> n = 1: слева 1, справа 1·2/2 = 1. ✓<br><b>Шаг:</b> пусть 1 + … + k = k(k + 1)/2. Прибавим следующий член k + 1:<br>1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2.<br>Это ровно формула при n = k + 1. ✓ Значит, она верна для всех n.")}
${QC("ru","Зная, что 1 + 3 + 5 + … + (2n − 1) = n², найди сумму первых 30 нечётных чисел.","900","30² = 900.")}
<h3>Где применяют индукцию</h3>
<ul><li><b>Формулы сумм</b> (как в этом разделе).</li><li><b>Делимость:</b> например, 4ⁿ − 1 всегда делится на 3.</li><li><b>Информатика:</b> доказательство того, что цикл или рекурсивная программа дают верный ответ при любом размере входа.</li><li><b>Неравенства:</b> например, 2ⁿ &gt; n при всех n ≥ 1.</li></ul>
<div class="trap"><b>Классическое ложное доказательство.</b> «Все лошади одной масти»: шаг от n к n + 1 тайно требует двух пересекающихся групп, а при переходе от 1 лошади к 2 это не так. Одно пропущенное звено ломает всю цепь — оба шага должны действительно работать для каждого k.</div>
${QC("ru","Делится ли 4⁵ − 1 на 3? Введи частное (4⁵ − 1) ÷ 3.","341","4⁵ − 1 = 1023 = 3 × 341.")}`,
`<ul><li>Induksiya: asos (n = 1 uchun toʻgʻri) + qadam (k uchun toʻgʻri boʻlsa, k + 1 uchun ham).</li><li>Domino kabi: birinchisi yiqiladi va har biri keyingisini yiqitadi.</li><li>Misol: 1 + … + n = n(n + 1)/2 isboti; 1 + 3 + … + (2n − 1) = n².</li><li>Har bir qadam haqiqatan ishlashi kerak («barcha otlar bir rangda» — notoʻgʻri isbot).</li></ul>`)],
[M.N(t("Find the 15th term of 5, 8, 11, …","Найди 15-й член 5, 8, 11, …","5, 8, 11, … ning 15-hadi."),"47",t("5 + 14 × 3 = 47.","5 + 14 × 3 = 47.","5 + 14 × 3 = 47.")),
 M.N(t("Find 1 + 2 + … + 50.","Найди 1 + 2 + … + 50.","1 + 2 + … + 50."),"1275",t("50 × 51 ÷ 2.","50 × 51 ÷ 2.","50 × 51 ÷ 2.")),
 M.N(t("Find the 8th term of 2, 6, 18, …","Найди 8-й член 2, 6, 18, …","2, 6, 18, … ning 8-hadi."),"4374",t("2 × 3⁷ = 4374.","2 × 3⁷ = 4374.","2 × 3⁷.")),
 M.N(t("Find 8 + 4 + 2 + 1 + … (forever).","Найди 8 + 4 + 2 + 1 + … (бесконечно).","8 + 4 + 2 + 1 + … (cheksiz)."),"16",t("8 / (1 − 1/2) = 16.","8 / (1 − 1/2) = 16.","8/(1 − 1/2) = 16.")),
 M.P(t("Which infinite series has a finite sum?","У какого бесконечного ряда конечная сумма?","Qaysi cheksiz qatorning yigʻindisi chekli?"),[t("1 + 1/3 + 1/9 + 1/27 + …","1 + 1/3 + 1/9 + 1/27 + …"),t("1 + 1/2 + 1/3 + 1/4 + …","1 + 1/2 + 1/3 + 1/4 + …"),t("1 + 2 + 3 + …","1 + 2 + 3 + …"),t("1 − 1 + 1 − 1 + …","1 − 1 + 1 − 1 + …")],0,t("Geometric with r = 1/3: sum 1.5.","Геометрический с r = 1/3: сумма 1,5.","r = 1/3: 1,5."))],
[M.N(t("How many terms are in 7, 11, 15, …, 107?","Сколько членов в 7, 11, 15, …, 107?","7, 11, 15, …, 107 da nechta had bor?"),"26",t("(107 − 7)/4 + 1 = 26.","(107 − 7)/4 + 1 = 26.","26.")),
 M.N(t("A ball dropped from 10 m bounces back to half its height each time. Total distance travelled (up and down) until it stops?","Мяч падает с 10 м и каждый раз отскакивает на половину высоты. Какой общий путь (вверх и вниз) он пройдёт?","Toʻp 10 m dan tushib, har safar yarim balandlikka sakraydi. Umumiy yoʻl?"),"30",t("10 + 2 × (5 + 2.5 + …) = 10 + 2 × 10 = 30 m.","10 + 2 × (5 + 2,5 + …) = 10 + 2 × 10 = 30 м.","30 m.")),
 M.P(t("0.333… as a fraction is…","0,333… в виде дроби —…","0,333… kasr shaklida…"),[t("1/3","1/3"),t("3/10","3/10"),t("33/100","33/100"),t("3/9.9","3/9,9")],0,t("0.3/(1 − 0.1) = 1/3.","0,3/(1 − 0,1) = 1/3.","1/3.")),
 M.P(t("In a proof by induction, the inductive step shows…","Шаг индукции показывает, что…","Induksiya qadami nimani koʻrsatadi?"),[t("true for k ⇒ true for k + 1","верно для k ⇒ верно для k + 1"),t("true for n = 1","верно при n = 1"),t("true for n = 100","верно при n = 100"),t("false for some n","ложно для некоторого n")],0,t("Together with the base case it covers every n.","Вместе с базой это покрывает все n.","Asos bilan birga barcha n.")),
 M.N(t("Sum of the first 10 terms of 1, 2, 4, 8, …","Сумма первых 10 членов 1, 2, 4, 8, …","1, 2, 4, 8, … ning dastlabki 10 hadi yigʻindisi."),"1023",t("2¹⁰ − 1.","2¹⁰ − 1.","2¹⁰ − 1.")),
 M.N(t("Find the sum of the first 20 odd numbers.","Найди сумму первых 20 нечётных чисел.","Dastlabki 20 toq son yigʻindisi."),"400",t("n² = 400.","n² = 400.","400."))],
[M.C(t("Arithmetic sequence","Арифметическая прогрессия","Arifmetik progressiya"),t("aₙ = a₁ + (n − 1)d; Sₙ = n(a₁ + aₙ)/2","aₙ = a₁ + (n − 1)d; Sₙ = n(a₁ + aₙ)/2","aₙ = a₁ + (n − 1)d")),
 M.C(t("Geometric sequence","Геометрическая прогрессия","Geometrik progressiya"),t("aₙ = a₁rⁿ⁻¹; Sₙ = a₁(rⁿ − 1)/(r − 1)","aₙ = a₁rⁿ⁻¹; Sₙ = a₁(rⁿ − 1)/(r − 1)","aₙ = a₁rⁿ⁻¹")),
 M.C(t("Infinite geometric sum","Сумма бесконечной геометрической прогрессии","Cheksiz geometrik yigʻindi"),t("S∞ = a₁/(1 − r), only if |r| < 1","S∞ = a₁/(1 − r), только при |r| < 1","faqat |r| < 1")),
 M.C(t("Harmonic series","Гармонический ряд","Garmonik qator"),t("1 + 1/2 + 1/3 + … diverges, though the terms → 0","1 + 1/2 + 1/3 + … расходится, хотя члены → 0","uzoqlashadi")),
 M.C(t("Induction","Индукция","Induksiya"),t("base case + (true for k ⇒ true for k + 1) ⇒ true for all n","база + (верно для k ⇒ верно для k + 1) ⇒ верно для всех n","asos + qadam"))],"logs");
})();
