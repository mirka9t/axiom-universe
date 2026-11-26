/* =====================================================================
   MATHS · "Beyond the SAT" — university-track units (part 2)
   Calculus I: limits and derivatives · Calculus II: integrals.
   Numbers checked in Python: secant slopes of x² at 3 with h = 1, 0.1,
   0.01 are 7, 6.1, 6.01; h(t) = 20t − 4.9t² peaks at t = 2.04 s, 20.4 m;
   fence with a wall: x = 25, y = 50, area 1250 m²; Riemann sums of x² on
   [0, 3] with 6 strips: left 6.875, right 11.375, midpoint 8.9375, exact 9;
   ∫₀² (20 − 9.8t) dt = 20.4; mean of x² on [0, 3] = 3.
   ===================================================================== */
(function(){var t=AXM.tr,M=AXM,QC=M.QC;
/* ============================ CALCULUS I ============================ */
var SEC=function(cap,lab){var p="";for(var i=0;i<=60;i++){var x=i*0.059;p+=(i?"L":"M")+(40+x*70).toFixed(1)+" "+(210-x*x*16).toFixed(1)}
 return AXSVG("0 0 380 230",'<line x1="30" y1="210" x2="370" y2="210" stroke="currentColor" stroke-opacity=".6"/><line x1="40" y1="10" x2="40" y2="220" stroke="currentColor" stroke-opacity=".6"/><path d="'+p+'" fill="none" stroke="#7f9cff" stroke-width="3"/>'+
  (function(){var x0=1.5,y0=x0*x0,s="";[[1.3,"#ffc94d"],[0.6,"#ff8a4d"]].forEach(function(H){var x1=x0+H[0],m=(x1*x1-y0)/H[0],xa=0.9,xb=3.6;s+='<line x1="'+(40+xa*70)+'" y1="'+(210-(y0+m*(xa-x0))*16)+'" x2="'+(40+xb*70)+'" y2="'+(210-(y0+m*(xb-x0))*16)+'" stroke="'+H[1]+'" stroke-width="2" stroke-dasharray="5 4"/><circle cx="'+(40+x1*70)+'" cy="'+(210-x1*x1*16)+'" r="4.5" fill="'+H[1]+'"/>'});var m=2*x0,xa=0.4,xb=3.4;s+='<line x1="'+(40+xa*70)+'" y1="'+(210-(y0+m*(xa-x0))*16)+'" x2="'+(40+xb*70)+'" y2="'+(210-(y0+m*(xb-x0))*16)+'" stroke="#ff5e72" stroke-width="3"/><circle cx="'+(40+x0*70)+'" cy="'+(210-y0*16)+'" r="5" fill="#ff5e72"/>';return s})()+
 '<text x="300" y="60" font-size="11.5" font-weight="700" fill="#ffc94d">'+lab[0]+'</text><text x="300" y="78" font-size="11.5" font-weight="700" fill="#ff8a4d">'+lab[1]+'</text><text x="300" y="96" font-size="11.5" font-weight="800" fill="#ff5e72">'+lab[2]+'</text>',cap,400)};
M.unit("calc1","📉","#e0fff4",t("Calculus I: Limits and Derivatives","Математический анализ I: пределы и производные","Matematik tahlil I: limitlar va hosilalar"),t("The mathematics of change: what it means to get infinitely close, the derivative as an instantaneous rate, the rules for finding it, and how to find maxima and minima.","Математика изменений: что значит «бесконечно приблизиться», производная как мгновенная скорость, правила её нахождения и поиск максимумов и минимумов.","Oʻzgarish matematikasi: cheksiz yaqinlashish, hosila — oniy tezlik, uni topish qoidalari va maksimum-minimumlar."),[
M.lesson("l1",t("Limits: getting as close as you like","Пределы: подойти сколь угодно близко","Limitlar: istalgancha yaqinlashish"),14,
`<div class="ax-story"><p><b>Why calculus?</b> Algebra handles things that stay the same or change steadily. The world is full of things that change all the time: a falling stone's speed, a growing population, a cooling cup, a moving market. In the 1660s–80s <b>Isaac Newton</b> and <b>Gottfried Leibniz</b> independently invented calculus to handle change. Its foundation is one idea: the <b>limit</b>.</p></div>
<h3>What a limit is</h3>
<p>Consider f(x) = (x² − 9)/(x − 3). At x = 3 it is 0/0 — undefined. But what happens <i>near</i> 3?</p>
${AXTAB(["x","2.9","2.99","2.999","3.001","3.01","3.1"],[["f(x)","5.9","5.99","5.999","6.001","6.01","6.1"]],"Values approach 6 from both sides")}
<p>As x gets closer to 3 from either side, f(x) gets as close to 6 as we like. We write:</p>
<div class="fbox">lim_(x→3) (x² − 9)/(x − 3) = 6</div>
<p>Algebra confirms it: (x² − 9)/(x − 3) = (x − 3)(x + 3)/(x − 3) = x + 3 for every x ≠ 3, and x + 3 → 6. The limit describes where the function is <b>heading</b>, not what happens exactly at the point.</p>
${QC("en","Find lim (x² − 4)/(x − 2) as x → 2.","4","Factor: (x − 2)(x + 2)/(x − 2) = x + 2 → 4.")}
<h3>Three famous limits</h3>
${AXTAB(["Limit","Value","Why it matters"],[["sin x / x as x → 0 (radians)","1","gives the derivative of sin x"],["(1 + 1/n)ⁿ as n → ∞","e ≈ 2.718","continuous growth (see Logarithms)"],["1/x as x → ∞","0","the curve approaches an asymptote"]],"Limits you will meet again")}
<h3>One-sided limits and continuity</h3>
<p>Sometimes the left and right approaches disagree. For a taxi fare that jumps at each kilometre, the limit from the left differs from the limit from the right, so the two-sided limit <b>does not exist</b>. A function is <b>continuous</b> at a point when the limit exists and equals the function's value — informally, you can draw it without lifting your pen.</p>
<div class="trap"><b>Traps.</b> "0/0 means the answer is 0" or "undefined, end of story" — no: 0/0 is a signal to simplify and find the limit. And a limit can exist even if the function has no value at that point.</div>
${QC("en","Find lim (3x + 1) as x → 4.","13","A polynomial is continuous: just substitute, 3·4 + 1 = 13.")}`,
`<div class="ax-story"><p><b>Зачем анализ?</b> Алгебра справляется с тем, что не меняется или меняется равномерно. А мир полон того, что меняется непрерывно: скорость падающего камня, растущая популяция, остывающая чашка, движущийся рынок. В 1660–80-х <b>Исаак Ньютон</b> и <b>Готфрид Лейбниц</b> независимо изобрели математический анализ, чтобы описывать изменения. В его основе одна идея — <b>предел</b>.</p></div>
<h3>Что такое предел</h3>
<p>Рассмотрим f(x) = (x² − 9)/(x − 3). При x = 3 получается 0/0 — не определено. Но что происходит <i>около</i> 3?</p>
${AXTAB(["x","2,9","2,99","2,999","3,001","3,01","3,1"],[["f(x)","5,9","5,99","5,999","6,001","6,01","6,1"]],"Значения приближаются к 6 с обеих сторон")}
<p>Когда x приближается к 3 с любой стороны, f(x) становится сколь угодно близким к 6. Пишут:</p>
<div class="fbox">lim_(x→3) (x² − 9)/(x − 3) = 6</div>
<p>Алгебра подтверждает: (x² − 9)/(x − 3) = (x − 3)(x + 3)/(x − 3) = x + 3 при всех x ≠ 3, а x + 3 → 6. Предел описывает, <b>куда стремится</b> функция, а не то, что происходит ровно в точке.</p>
${QC("ru","Найди lim (x² − 4)/(x − 2) при x → 2.","4","Разложим: (x − 2)(x + 2)/(x − 2) = x + 2 → 4.")}
<h3>Три знаменитых предела</h3>
${AXTAB(["Предел","Значение","Зачем нужен"],[["sin x / x при x → 0 (радианы)","1","даёт производную sin x («первый замечательный предел»)"],["(1 + 1/n)ⁿ при n → ∞","e ≈ 2,718","непрерывный рост (см. «Логарифмы»; «второй замечательный предел»)"],["1/x при x → ∞","0","кривая приближается к асимптоте"]],"Пределы, которые встретятся снова")}
<h3>Односторонние пределы и непрерывность</h3>
<p>Иногда пределы слева и справа не совпадают. У тарифа такси, прыгающего на каждом километре, предел слева отличается от предела справа, и двусторонний предел <b>не существует</b>. Функция <b>непрерывна</b> в точке, если предел существует и равен значению функции, — проще говоря, её можно нарисовать, не отрывая ручки.</p>
<div class="trap"><b>Ловушки.</b> «0/0 значит ответ 0» или «не определено, и всё» — нет: 0/0 — сигнал упростить и искать предел. И предел может существовать, даже если в самой точке у функции нет значения.</div>
${QC("ru","Найди lim (3x + 1) при x → 4.","13","Многочлен непрерывен: просто подставь, 3·4 + 1 = 13.")}`,
`<ul><li>Limit — funksiya nuqtaga yaqinlashganda qayerga intilishi: lim (x² − 9)/(x − 3) = 6 (x → 3).</li><li>0/0 — soddalashtirish signali.</li><li>Mashhur limitlar: sin x / x → 1; (1 + 1/n)ⁿ → e; 1/x → 0.</li><li>Uzluksizlik: limit mavjud va funksiya qiymatiga teng.</li></ul>`),
M.lesson("l2",t("The derivative: slope at a single point","Производная: наклон в одной точке","Hosila: bitta nuqtadagi qiyalik"),16,
`<h3>From average speed to instant speed</h3>
<p>A car covers 120 km in 2 hours: its <b>average</b> speed is 60 km/h. But the speedometer shows the speed at each <b>instant</b>. How can a speed exist "at one moment", when in one moment no distance is covered? Calculus answers: take the average speed over shorter and shorter time intervals, and find the <b>limit</b>.</p>
<h3>Secant lines become a tangent line</h3>
<p>Take f(x) = x². The slope between x = 3 and x = 3 + h (a <b>secant line</b>) is ((3 + h)² − 9)/h = 6 + h.</p>
${AXTAB(["h","1","0.1","0.01","0.001","→ 0"],[["secant slope","7","6.1","6.01","6.001","6"]],"Secant slopes of y = x² at x = 3")}
${SEC("As the second point slides toward the first, the secant lines (dashed) turn into the tangent line (solid). Its slope is the derivative.",["secant, large h","secant, smaller h","tangent: slope f′(x)"])}
<div class="fbox">f′(x) = lim_(h→0) [f(x + h) − f(x)] / h</div>
<p>This limit is the <b>derivative</b>: the slope of the curve at a point, or the <b>instantaneous rate of change</b>. Leibniz wrote it dy/dx — "a tiny change in y over a tiny change in x"; Newton wrote ẏ. Both notations survive.</p>
${AXFIG("tangent","Try it yourself: from secant to tangent")}
<h3>Rules that save work</h3>
<div class="fbox">(xⁿ)′ = n·xⁿ⁻¹      (c)′ = 0      (c·f)′ = c·f′      (f + g)′ = f′ + g′<br>(sin x)′ = cos x      (eˣ)′ = eˣ      (ln x)′ = 1/x</div>
${AXEG("WORKED EXAMPLE · DIFFERENTIATING A POLYNOMIAL","f(x) = 5x⁴ − 2x + 7.<br>Term by term: (5x⁴)′ = 20x³, (−2x)′ = −2, (7)′ = 0.<br>f′(x) = <b>20x³ − 2</b>. At x = 1 the curve's slope is 18.")}
${QC("en","f(x) = x³. Find f′(2).","12","f′(x) = 3x², so f′(2) = 12.")}
<p>The function eˣ is special: it is its own derivative — at every point, its slope equals its height. That is why e appears in every natural process where growth is proportional to size.</p>
<div class="trap"><b>Traps.</b> The derivative of a constant is 0, not the constant. And the derivative of x² is 2x, not x³/3 (that goes the other way — integration, next unit).</div>`,
`<h3>От средней скорости к мгновенной</h3>
<p>Машина проехала 120 км за 2 часа: её <b>средняя</b> скорость 60 км/ч. Но спидометр показывает скорость в каждый <b>момент</b>. Как может существовать скорость «в одно мгновение», если за мгновение не пройдено никакого расстояния? Анализ отвечает: берите среднюю скорость за всё более короткие промежутки и найдите <b>предел</b>.</p>
<h3>Секущие превращаются в касательную</h3>
<p>Возьмём f(x) = x². Наклон между x = 3 и x = 3 + h (<b>секущая</b>) равен ((3 + h)² − 9)/h = 6 + h.</p>
${AXTAB(["h","1","0,1","0,01","0,001","→ 0"],[["наклон секущей","7","6,1","6,01","6,001","6"]],"Наклоны секущих y = x² в точке x = 3")}
${SEC("Когда вторая точка скользит к первой, секущие (пунктир) превращаются в касательную (сплошная). Её наклон — производная.",["секущая, большое h","секущая, меньше h","касательная: наклон f′(x)"])}
<div class="fbox">f′(x) = lim_(h→0) [f(x + h) − f(x)] / h</div>
<p>Этот предел — <b>производная</b>: наклон кривой в точке, или <b>мгновенная скорость изменения</b>. Лейбниц писал dy/dx — «крошечное изменение y на крошечное изменение x»; Ньютон писал ẏ. Обе записи живы.</p>
${AXFIG("tangent","Попробуй сам: от секущей к касательной")}
<h3>Правила, экономящие труд</h3>
<div class="fbox">(xⁿ)′ = n·xⁿ⁻¹      (c)′ = 0      (c·f)′ = c·f′      (f + g)′ = f′ + g′<br>(sin x)′ = cos x      (eˣ)′ = eˣ      (ln x)′ = 1/x</div>
${AXEG("РАЗБОР · ДИФФЕРЕНЦИРУЕМ МНОГОЧЛЕН","f(x) = 5x⁴ − 2x + 7.<br>По членам: (5x⁴)′ = 20x³, (−2x)′ = −2, (7)′ = 0.<br>f′(x) = <b>20x³ − 2</b>. При x = 1 наклон кривой равен 18.")}
${QC("ru","f(x) = x³. Найди f′(2).","12","f′(x) = 3x², значит f′(2) = 12.")}
<p>Функция eˣ особенная: она равна своей производной — в каждой точке её наклон равен её высоте. Поэтому e появляется во всех природных процессах, где рост пропорционален размеру.</p>
<div class="trap"><b>Ловушки.</b> Производная константы равна 0, а не самой константе. И производная x² — это 2x, а не x³/3 (это обратная операция — интегрирование, следующий раздел).</div>`,
`<ul><li>Hosila — nuqtadagi qiyalik yoki oniy oʻzgarish tezligi: f′(x) = lim [f(x + h) − f(x)]/h.</li><li>x² uchun x = 3 da kesuvchi qiyaliklar 7, 6,1, 6,01 → 6.</li><li>Qoidalar: (xⁿ)′ = nxⁿ⁻¹; (c)′ = 0; (sin x)′ = cos x; (eˣ)′ = eˣ.</li><li>Nyuton va Leybnits; dy/dx belgisi.</li></ul>`),
M.lesson("l3",t("Using derivatives: motion, maxima and minima","Применение производной: движение, максимумы и минимумы","Hosila qoʻllanishi: harakat, maksimum va minimum"),16,
`<h3>Position, velocity, acceleration</h3>
<p>If h(t) is an object's height at time t, then h′(t) is its <b>velocity</b> and the derivative of velocity, h″(t), is its <b>acceleration</b>.</p>
${AXEG("WORKED EXAMPLE · A BALL THROWN UP","h(t) = 20t − 4.9t² metres (thrown up at 20 m/s).<br>Velocity: h′(t) = 20 − 9.8t. Acceleration: h″(t) = −9.8 m/s² — gravity, as expected.<br>At the top the ball stops rising: h′(t) = 0 → t = 20/9.8 ≈ <b>2.04 s</b>.<br>Maximum height: h(2.04) ≈ <b>20.4 m</b>.")}
<h3>Finding the best: optimisation</h3>
<p>At a smooth maximum or minimum, the tangent is horizontal, so <b>f′(x) = 0</b>. To find the best design, the cheapest cost or the biggest profit:</p>
<ol><li>Write the quantity to optimise as a function of one variable.</li><li>Differentiate and solve f′(x) = 0.</li><li>Check it is a maximum or minimum (sign of f′ on each side, or of f″), and check the ends of the allowed range.</li></ol>
${AXEG("WORKED EXAMPLE · THE BIGGEST FIELD","A farmer has 100 m of fence to make a rectangular pen against a long wall (no fence needed along the wall).<br>Let the two sides perpendicular to the wall be x; the side parallel is 100 − 2x.<br>Area A(x) = x(100 − 2x) = 100x − 2x². A′(x) = 100 − 4x = 0 → x = 25.<br>The pen is 25 m × 50 m, area <b>1250 m²</b>. (A′ changes from + to −, so this is a maximum.)")}
${QC("en","Find the x where f(x) = x² − 6x + 1 has its minimum.","3","f′(x) = 2x − 6 = 0 → x = 3.")}
<h3>Two more rules</h3>
<div class="fbox">product rule: (f·g)′ = f′·g + f·g′      chain rule: [f(g(x))]′ = f′(g(x))·g′(x)</div>
${AXEG("WORKED EXAMPLE · THE CHAIN RULE","y = (3x + 1)⁵. Outer function u⁵, inner u = 3x + 1.<br>y′ = 5(3x + 1)⁴ · 3 = <b>15(3x + 1)⁴</b>. 'Differentiate the outside, keep the inside, times the derivative of the inside.'")}
<h3>Derivatives everywhere</h3>
${AXTAB(["Field","Derivative means…"],[["physics","velocity, acceleration, current (rate of flow of charge)"],["economics","marginal cost and marginal revenue — the cost of one more unit"],["biology","growth rate of a population or a tumour"],["machine learning","gradients: the direction that reduces error fastest — how neural networks learn"]],"The same idea in every science")}
${QC("en","h(t) = 30t − 5t². At what time t is the height greatest?","3","h′(t) = 30 − 10t = 0 → t = 3.")}
<div class="trap"><b>Trap.</b> f′(x) = 0 does not always mean a maximum or minimum: f(x) = x³ has f′(0) = 0 but keeps rising (a stationary point of inflection). Always check.</div>`,
`<h3>Положение, скорость, ускорение</h3>
<p>Если h(t) — высота тела в момент t, то h′(t) — его <b>скорость</b>, а производная скорости h″(t) — <b>ускорение</b>.</p>
${AXEG("РАЗБОР · МЯЧ, БРОШЕННЫЙ ВВЕРХ","h(t) = 20t − 4,9t² метров (брошен вверх со скоростью 20 м/с).<br>Скорость: h′(t) = 20 − 9,8t. Ускорение: h″(t) = −9,8 м/с² — как и ожидалось, это тяжесть.<br>В верхней точке мяч перестаёт подниматься: h′(t) = 0 → t = 20/9,8 ≈ <b>2,04 с</b>.<br>Наибольшая высота: h(2,04) ≈ <b>20,4 м</b>.")}
<h3>Поиск лучшего: оптимизация</h3>
<p>В гладком максимуме или минимуме касательная горизонтальна, значит <b>f′(x) = 0</b>. Чтобы найти лучшую конструкцию, наименьшие затраты или наибольшую прибыль:</p>
<ol><li>Запишите оптимизируемую величину как функцию одной переменной.</li><li>Продифференцируйте и решите f′(x) = 0.</li><li>Проверьте, что это максимум или минимум (знак f′ по обе стороны или знак f″), и проверьте концы допустимого промежутка.</li></ol>
${AXEG("РАЗБОР · САМЫЙ БОЛЬШОЙ ЗАГОН","У фермера 100 м забора, чтобы сделать прямоугольный загон у длинной стены (вдоль стены забор не нужен).<br>Пусть две стороны, перпендикулярные стене, равны x; сторона вдоль стены — 100 − 2x.<br>Площадь A(x) = x(100 − 2x) = 100x − 2x². A′(x) = 100 − 4x = 0 → x = 25.<br>Загон 25 м × 50 м, площадь <b>1250 м²</b>. (A′ меняет знак с + на −, значит, это максимум.)")}
${QC("ru","Найди x, при котором f(x) = x² − 6x + 1 принимает наименьшее значение.","3","f′(x) = 2x − 6 = 0 → x = 3.")}
<h3>Ещё два правила</h3>
<div class="fbox">производная произведения: (f·g)′ = f′·g + f·g′      сложная функция: [f(g(x))]′ = f′(g(x))·g′(x)</div>
${AXEG("РАЗБОР · ПРОИЗВОДНАЯ СЛОЖНОЙ ФУНКЦИИ","y = (3x + 1)⁵. Внешняя функция u⁵, внутренняя u = 3x + 1.<br>y′ = 5(3x + 1)⁴ · 3 = <b>15(3x + 1)⁴</b>. «Дифференцируй внешнюю, внутреннюю оставь, умножь на производную внутренней».")}
<h3>Производные повсюду</h3>
${AXTAB(["Область","Производная означает…"],[["физика","скорость, ускорение, сила тока (скорость протекания заряда)"],["экономика","предельные издержки и предельный доход — цена ещё одной единицы"],["биология","скорость роста популяции или опухоли"],["машинное обучение","градиенты: направление быстрейшего уменьшения ошибки — так учатся нейросети"]],"Одна идея во всех науках")}
${QC("ru","h(t) = 30t − 5t². В какой момент t высота наибольшая?","3","h′(t) = 30 − 10t = 0 → t = 3.")}
<div class="trap"><b>Ловушка.</b> f′(x) = 0 не всегда означает максимум или минимум: у f(x) = x³ f′(0) = 0, но функция продолжает расти (точка перегиба). Всегда проверяйте.</div>`,
`<ul><li>h′(t) — tezlik, h″(t) — tezlanish; toʻp: h = 20t − 4,9t², eng baland 2,04 s da 20,4 m.</li><li>Optimallashtirish: f′(x) = 0 ni yeching va tekshiring (devor yonidagi qoʻra: 25 × 50 m, 1250 m²).</li><li>Koʻpaytma va murakkab funksiya qoidalari: [(3x + 1)⁵]′ = 15(3x + 1)⁴.</li><li>Hosila fizikada, iqtisodda, biologiyada va neyron tarmoqlarda.</li></ul>`)],
[M.N(t("lim (x² − 25)/(x − 5) as x → 5?","lim (x² − 25)/(x − 5) при x → 5?","x → 5 da lim (x² − 25)/(x − 5)?"),"10",t("x + 5 → 10.","x + 5 → 10.","x + 5 → 10.")),
 M.N(t("f(x) = 4x³. Find f′(1).","f(x) = 4x³. Найди f′(1).","f(x) = 4x³. f′(1) = ?"),"12",t("12x² at x = 1.","12x² при x = 1.","12x².")),
 M.P(t("The derivative of 7 is…","Производная числа 7 равна…","7 ning hosilasi…"),[t("0","0"),t("7","7"),t("1","1"),t("7x","7x")],0,t("Constants don't change.","Константа не меняется.","Doimiy oʻzgarmaydi.")),
 M.N(t("Slope of y = x² + 3x at x = 2?","Наклон y = x² + 3x при x = 2?","x = 2 da y = x² + 3x qiyaligi?"),"7",t("2x + 3 = 7.","2x + 3 = 7.","7.")),
 M.P(t("At the top of its flight, a ball's velocity is…","В верхней точке полёта скорость мяча…","Parvoz choʻqqisida toʻp tezligi…"),[t("0","0"),t("maximum","максимальна"),t("−9.8 m/s","−9,8 м/с"),t("equal to its height","равна высоте")],0,t("h′(t) = 0 at the maximum.","В максимуме h′(t) = 0.","Maksimumda h′ = 0."))],
[M.N(t("Differentiate (2x + 1)³ and evaluate at x = 0.","Продифференцируй (2x + 1)³ и вычисли при x = 0.","(2x + 1)³ hosilasi x = 0 da?"),"6",t("3(2x + 1)²·2 = 6 at x = 0.","3(2x + 1)²·2 = 6 при x = 0.","6.")),
 M.N(t("Maximise A = x(40 − x). What is the maximum area?","Найди наибольшее A = x(40 − x).","A = x(40 − x) ning maksimumi?"),"400",t("A′ = 40 − 2x = 0 → x = 20, A = 400.","A′ = 40 − 2x = 0 → x = 20, A = 400.","400.")),
 M.P(t("Which function is its own derivative?","Какая функция равна своей производной?","Qaysi funksiya oʻz hosilasiga teng?"),[t("eˣ","eˣ"),t("x²","x²"),t("ln x","ln x"),t("sin x","sin x")],0,t("(eˣ)′ = eˣ.","(eˣ)′ = eˣ.","(eˣ)′ = eˣ.")),
 M.N(t("lim sin x / x as x → 0 (radians)?","lim sin x / x при x → 0 (радианы)?","x → 0 da lim sin x / x?"),"1",t("A famous limit.","Первый замечательный предел.","Mashhur limit.")),
 M.N(t("s(t) = t³ − 2t metres. Velocity at t = 2 s (m/s)?","s(t) = t³ − 2t м. Скорость при t = 2 с (м/с)?","s(t) = t³ − 2t. t = 2 da tezlik?"),"10",t("3t² − 2 = 10.","3t² − 2 = 10.","10.")),
 M.P(t("f′(x) = 0 at a point means the point is…","f′(x) = 0 в точке означает, что это…","Nuqtada f′(x) = 0 boʻlsa…"),[t("stationary — check whether max, min or inflection","стационарная точка — проверь: максимум, минимум или перегиб","statsionar nuqta — tekshiring"),t("always a maximum","всегда максимум","doim maksimum"),t("always a minimum","всегда минимум","doim minimum"),t("a point where f = 0","точка, где f = 0","f = 0 nuqta")],0,t("x³ at 0 is neither max nor min.","x³ в нуле — ни максимум, ни минимум.","x³ da 0 — hech biri."))],
[M.C(t("Limit","Предел","Limit"),t("the value f(x) approaches as x approaches a; 0/0 → simplify","значение, к которому стремится f(x) при x → a; 0/0 → упрощай","x → a da f(x) intiladigan qiymat")),
 M.C(t("Derivative","Производная","Hosila"),t("f′(x) = lim_(h→0) [f(x + h) − f(x)]/h — slope of the tangent, instantaneous rate","f′(x) = lim_(h→0) [f(x + h) − f(x)]/h — наклон касательной, мгновенная скорость","urinma qiyaligi")),
 M.C(t("Power rule","Степенное правило","Daraja qoidasi"),t("(xⁿ)′ = n·xⁿ⁻¹","(xⁿ)′ = n·xⁿ⁻¹","(xⁿ)′ = n·xⁿ⁻¹")),
 M.C(t("Chain rule","Правило сложной функции","Murakkab funksiya qoidasi"),t("[f(g(x))]′ = f′(g(x))·g′(x)","[f(g(x))]′ = f′(g(x))·g′(x)","[f(g(x))]′ = f′(g(x))·g′(x)")),
 M.C(t("Optimisation","Оптимизация","Optimallashtirish"),t("set f′(x) = 0, solve, check the sign change and the endpoints","приравняй f′(x) = 0, реши, проверь смену знака и концы","f′(x) = 0, yeching, tekshiring"))],"seq");

/* ============================ CALCULUS II ============================ */
M.unit("calc2","∫","#fff3d6",t("Calculus II: Integrals","Математический анализ II: интегралы","Matematik tahlil II: integrallar"),t("Adding up infinitely many tiny pieces: area under a curve, antiderivatives, the Fundamental Theorem that links integrals to derivatives, and how integrals turn speed into distance and rates into totals.","Сложение бесконечно многих крошечных частей: площадь под кривой, первообразные, основная теорема, связывающая интегралы с производными, и как интеграл превращает скорость в путь, а темпы — в итоги.","Cheksiz koʻp kichik boʻlaklarni qoʻshish: egri chiziq ostidagi yuza, boshlangʻich funksiyalar, asosiy teorema va integral tezlikni masofaga qanday aylantiradi."),[
M.lesson("l1",t("Area under a curve: Riemann sums","Площадь под кривой: суммы Римана","Egri chiziq ostidagi yuza: Riman yigʻindilari"),15,
`<h3>The second big question of calculus</h3>
<p>Derivatives answer "how fast is it changing?" Integrals answer the reverse question: "how much has built up?" If a car's speed changes all the time, how far does it go? If water flows into a tank at a changing rate, how much is in it? Geometrically, both become: <b>what is the area under a curve?</b></p>
<h3>Approximating with rectangles</h3>
<p>Take y = x² from x = 0 to x = 3. Cut the interval into n strips of width Δx = 3/n and stand a rectangle on each. Its height can come from the left end, the right end or the midpoint of the strip.</p>
${AXTAB(["Method (n = 6, Δx = 0.5)","Sum","Error"],[["left endpoints","6.875","too small (x² is increasing)"],["right endpoints","11.375","too large"],["midpoints","8.9375","very close"],["exact area","9","—"]],"Riemann sums for y = x² on [0, 3]")}
${AXFIG("riemann","Try it yourself: more and thinner rectangles")}
<p>As n grows, all three sums approach the same number. <b>Bernhard Riemann</b> made this precise in 1854: the <b>definite integral</b> is the limit of these sums as the strips become infinitely thin.</p>
<div class="fbox">∫_a^b f(x) dx = lim_(n→∞) Σ f(xᵢ)·Δx</div>
<p>The tall S, ∫, is Leibniz's stretched letter for "summa"; dx reminds us of the tiny width Δx. Archimedes used a similar 'method of exhaustion' to find the area of a parabolic segment more than 2000 years ago.</p>
${QC("en","Using 3 right-endpoint rectangles, estimate the area under y = x from 0 to 3. (Exact area is 4.5.)","6","Heights 1, 2, 3 × width 1 = 6 — an overestimate.")}
<div class="trap"><b>Trap.</b> Area below the x-axis counts as <b>negative</b> in an integral. ∫ from 0 to 2π of sin x dx = 0, because the positive and negative halves cancel.</div>`,
`<h3>Второй большой вопрос анализа</h3>
<p>Производные отвечают на вопрос «как быстро меняется?». Интегралы — на обратный: «сколько накопилось?». Если скорость машины всё время меняется, какой путь она проедет? Если вода течёт в бак с меняющейся скоростью, сколько в нём воды? Геометрически оба вопроса превращаются в один: <b>какова площадь под кривой?</b></p>
<h3>Приближаем прямоугольниками</h3>
<p>Возьмём y = x² от x = 0 до x = 3. Разрежем отрезок на n полос ширины Δx = 3/n и поставим на каждую прямоугольник. Его высоту можно брать в левом конце, в правом конце или в середине полосы.</p>
${AXTAB(["Способ (n = 6, Δx = 0,5)","Сумма","Ошибка"],[["левые концы","6,875","мало (x² возрастает)"],["правые концы","11,375","много"],["середины","8,9375","очень близко"],["точная площадь","9","—"]],"Суммы Римана для y = x² на [0; 3]")}
${AXFIG("riemann","Попробуй сам: больше тонких прямоугольников")}
<p>С ростом n все три суммы приближаются к одному числу. <b>Бернхард Риман</b> строго определил это в 1854 году: <b>определённый интеграл</b> — предел этих сумм, когда полосы становятся бесконечно тонкими.</p>
<div class="fbox">∫_a^b f(x) dx = lim_(n→∞) Σ f(xᵢ)·Δx</div>
<p>Высокая S, ∫, — растянутая буква Лейбница от слова «summa»; dx напоминает о крошечной ширине Δx. Архимед более 2000 лет назад похожим «методом исчерпывания» нашёл площадь параболического сегмента.</p>
${QC("ru","С помощью 3 прямоугольников по правым концам оцени площадь под y = x от 0 до 3. (Точная площадь 4,5.)","6","Высоты 1, 2, 3 × ширина 1 = 6 — завышено.")}
<div class="trap"><b>Ловушка.</b> Площадь под осью x в интеграле считается <b>отрицательной</b>. Интеграл от 0 до 2π от sin x dx равен 0: положительная и отрицательная половины взаимно уничтожаются.</div>`,
`<ul><li>Integral savoli: «qancha toʻplandi?» — egri chiziq ostidagi yuza.</li><li>Riman yigʻindilari: chap 6,875, oʻng 11,375, oʻrta 8,9375, aniq 9 (y = x², [0; 3]).</li><li>Aniq integral — yoʻlakchalar cheksiz ingichkalashgandagi limit (Riman, 1854).</li><li>x oʻqi ostidagi yuza manfiy hisoblanadi.</li></ul>`),
M.lesson("l2",t("Antiderivatives and the Fundamental Theorem","Первообразные и основная теорема","Boshlangʻich funksiyalar va asosiy teorema"),16,
`<h3>Going backwards</h3>
<p>An <b>antiderivative</b> of f is a function F whose derivative is f. Since (x³)′ = 3x², x³ is an antiderivative of 3x². So is x³ + 5, or x³ − 100 — constants vanish when differentiated — so we write the general antiderivative with a <b>+ C</b>:</p>
<div class="fbox">∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C   (n ≠ −1)      ∫ 1/x dx = ln|x| + C<br>∫ eˣ dx = eˣ + C      ∫ cos x dx = sin x + C</div>
${QC("en","Find the antiderivative of 6x² (enter it without + C, as 2x^3).",["2x^3","2x³","2x3"],"6x³/3 = 2x³.")}
<h3>The Fundamental Theorem of Calculus</h3>
<p>Here is the surprise that made calculus powerful. Areas (sums of infinitely many strips) and slopes (derivatives) look unrelated. Newton and Leibniz discovered that they are <b>inverse operations</b>. If F is any antiderivative of f, then:</p>
<div class="fbox">∫_a^b f(x) dx = F(b) − F(a)</div>
<p>To find an area, you no longer add rectangles: find an antiderivative and subtract its values at the ends. (Their teacher and predecessor <b>Isaac Barrow</b> had seen a geometric form of the idea; the dispute over who invented calculus first divided British and continental mathematicians for a century.)</p>
${AXEG("WORKED EXAMPLE · THE AREA FROM LESSON 1","∫₀³ x² dx: an antiderivative is x³/3.<br>F(3) − F(0) = 27/3 − 0 = <b>9</b> — exactly the limit the Riemann sums were approaching.<br>Another: ∫₀² 3x² dx = [x³]₀² = 8 − 0 = <b>8</b>.")}
${QC("en","Compute ∫ from 1 to 3 of 2x dx.","8","[x²] from 1 to 3 = 9 − 1 = 8.")}
<h3>Why it works — intuitively</h3>
<p>Let A(x) be the area under f from a up to x. Moving x a tiny step dx to the right adds a thin strip of area ≈ f(x)·dx. So the area grows at rate f(x): A′(x) = f(x). The area function is an antiderivative of f — which is exactly the theorem.</p>
<div class="trap"><b>Traps.</b> Forgetting + C in indefinite integrals; using the antiderivative rule for n = −1 (that gives division by zero — the answer is ln|x|); subtracting in the wrong order (it is F(top) − F(bottom)).</div>`,
`<h3>Идём назад</h3>
<p><b>Первообразная</b> функции f — функция F, производная которой равна f. Поскольку (x³)′ = 3x², x³ — первообразная для 3x². Так же и x³ + 5, и x³ − 100 — константы при дифференцировании исчезают, — поэтому общую первообразную пишут с <b>+ C</b>:</p>
<div class="fbox">∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C   (n ≠ −1)      ∫ 1/x dx = ln|x| + C<br>∫ eˣ dx = eˣ + C      ∫ cos x dx = sin x + C</div>
${QC("ru","Найди первообразную 6x² (без + C, в виде 2x^3).",["2x^3","2x³","2x3"],"6x³/3 = 2x³.")}
<h3>Основная теорема анализа</h3>
<p>Вот сюрприз, сделавший анализ могучим. Площади (суммы бесконечно многих полос) и наклоны (производные) кажутся не связанными. Ньютон и Лейбниц обнаружили, что это <b>взаимно обратные операции</b>. Если F — любая первообразная f, то:</p>
<div class="fbox">∫_a^b f(x) dx = F(b) − F(a)   (формула Ньютона — Лейбница)</div>
<p>Чтобы найти площадь, больше не нужно складывать прямоугольники: найдите первообразную и вычтите её значения на концах. (Учитель и предшественник Ньютона <b>Исаак Барроу</b> видел геометрическую форму этой идеи; спор о том, кто первым изобрёл анализ, на век разделил британских и континентальных математиков.)</p>
${AXEG("РАЗБОР · ПЛОЩАДЬ ИЗ УРОКА 1","∫₀³ x² dx: первообразная — x³/3.<br>F(3) − F(0) = 27/3 − 0 = <b>9</b> — ровно тот предел, к которому стремились суммы Римана.<br>Ещё: ∫₀² 3x² dx = [x³]₀² = 8 − 0 = <b>8</b>.")}
${QC("ru","Вычисли интеграл от 1 до 3 от 2x dx.","8","[x²] от 1 до 3 = 9 − 1 = 8.")}
<h3>Почему это работает — наглядно</h3>
<p>Пусть A(x) — площадь под f от a до x. Сдвиг x на крошечный шаг dx вправо добавляет тонкую полоску площадью ≈ f(x)·dx. Значит, площадь растёт со скоростью f(x): A′(x) = f(x). Функция площади — первообразная f, а это и есть теорема.</p>
<div class="trap"><b>Ловушки.</b> Забыть + C в неопределённом интеграле; применить правило для n = −1 (получится деление на ноль — ответ ln|x|); вычитать в неправильном порядке (F(верх) − F(низ)).</div>`,
`<ul><li>Boshlangʻich funksiya: F′ = f; ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C.</li><li>Asosiy teorema (Nyuton–Leybnits): ∫ₐᵇ f dx = F(b) − F(a).</li><li>∫₀³ x² dx = 9 — Riman yigʻindilari intilgan son.</li><li>Yuza funksiyasi A′(x) = f(x).</li><li>+ C ni unutmang; n = −1 uchun ln|x|.</li></ul>`),
M.lesson("l3",t("Integrals at work: distance, averages and growth equations","Интегралы в деле: путь, средние значения и уравнения роста","Integrallar ishda: masofa, oʻrtacha va oʻsish tenglamalari"),15,
`<h3>From velocity to distance</h3>
<p>If v(t) is velocity, the distance travelled between times a and b is the area under the velocity curve: ∫ₐᵇ v(t) dt. Integration turns any <b>rate</b> into a <b>total</b>.</p>
${AXEG("WORKED EXAMPLE · THE BALL AGAIN","A ball thrown up at 20 m/s has v(t) = 20 − 9.8t.<br>Height gained in the first 2 s: ∫₀² (20 − 9.8t) dt = [20t − 4.9t²]₀² = 40 − 19.6 = <b>20.4 m</b> — matching the derivative lesson, read backwards.")}
${AXTAB(["Rate","Integral gives"],[["velocity (m/s)","distance (m)"],["flow into a tank (L/min)","volume (L)"],["power (W)","energy (J)"],["births per year","total births"],["marginal cost (per unit)","total cost"]],"Rates and totals")}
${QC("en","Water flows into a tank at r(t) = 4t litres per minute. How many litres enter in the first 5 minutes?","50","∫₀⁵ 4t dt = [2t²]₀⁵ = 50.")}
<h3>The average value of a function</h3>
<div class="fbox">average of f on [a, b] = (1/(b − a)) · ∫ₐᵇ f(x) dx</div>
<p>The average of x² on [0, 3] is 9/3 = <b>3</b>: a rectangle of height 3 and width 3 has the same area as the region under the curve. Climate scientists use the same idea to find average temperatures over a day or a century.</p>
<h3>Differential equations: laws of change</h3>
<p>Many laws of nature say how something <b>changes</b>, not what it is. "A population grows in proportion to its size" is the <b>differential equation</b> dP/dt = kP. Its solution is P(t) = P₀·e^(kt) — the exponential function from the Logarithms unit, now explained.</p>
${AXEG("WORKED EXAMPLE · BACTERIA","Bacteria double every 20 minutes. After 2 hours there have been 120/20 = 6 doublings: 2⁶ = <b>64 times</b> as many.<br>As a differential equation: k = ln 2 / 20 ≈ 0.0347 per minute, and P(120) = P₀·e^(0.0347·120) = P₀·e^4.16 ≈ 64·P₀.")}
<p>Newton's law of cooling, radioactive decay, the spread of epidemics (the SIR model), the swing of a pendulum and the orbits from the physics course are all differential equations. Solving them — exactly or with computers — is a large part of modern science and engineering.</p>
${QC("en","Find the average value of f(x) = 2x on [0, 4].","4","∫₀⁴ 2x dx = 16; 16 ÷ 4 = 4.")}
<div class="trap"><b>Trap.</b> Distance and displacement differ: if velocity becomes negative (moving backwards), ∫v dt gives net displacement. For total distance, integrate |v|.</div>`,
`<h3>От скорости к пути</h3>
<p>Если v(t) — скорость, то путь между моментами a и b — это площадь под графиком скорости: ∫ₐᵇ v(t) dt. Интегрирование превращает любую <b>скорость изменения</b> в <b>итог</b>.</p>
${AXEG("РАЗБОР · СНОВА МЯЧ","Мяч, брошенный вверх со скоростью 20 м/с: v(t) = 20 − 9,8t.<br>Подъём за первые 2 с: ∫₀² (20 − 9,8t) dt = [20t − 4,9t²]₀² = 40 − 19,6 = <b>20,4 м</b> — совпадает с уроком о производной, прочитанным наоборот.")}
${AXTAB(["Скорость изменения","Интеграл даёт"],[["скорость (м/с)","путь (м)"],["приток в бак (л/мин)","объём (л)"],["мощность (Вт)","энергию (Дж)"],["рождений в год","всего рождений"],["предельные издержки (на единицу)","общие издержки"]],"Скорости и итоги")}
${QC("ru","Вода втекает в бак со скоростью r(t) = 4t литров в минуту. Сколько литров втечёт за первые 5 минут?","50","∫₀⁵ 4t dt = [2t²]₀⁵ = 50.")}
<h3>Среднее значение функции</h3>
<div class="fbox">среднее f на [a, b] = (1/(b − a)) · ∫ₐᵇ f(x) dx</div>
<p>Среднее значение x² на [0; 3] равно 9/3 = <b>3</b>: прямоугольник высотой 3 и шириной 3 имеет ту же площадь, что и область под кривой. Климатологи так же находят средние температуры за сутки или за век.</p>
<h3>Дифференциальные уравнения: законы изменения</h3>
<p>Многие законы природы говорят, как что-то <b>меняется</b>, а не чему оно равно. «Популяция растёт пропорционально своей численности» — это <b>дифференциальное уравнение</b> dP/dt = kP. Его решение P(t) = P₀·e^(kt) — показательная функция из раздела «Логарифмы», теперь объяснённая.</p>
${AXEG("РАЗБОР · БАКТЕРИИ","Бактерии удваиваются каждые 20 минут. За 2 часа — 120/20 = 6 удвоений: 2⁶ = в <b>64 раза</b> больше.<br>Как дифференциальное уравнение: k = ln 2 / 20 ≈ 0,0347 в минуту, и P(120) = P₀·e^(0,0347·120) = P₀·e^4,16 ≈ 64·P₀.")}
<p>Закон охлаждения Ньютона, радиоактивный распад, распространение эпидемий (модель SIR), колебания маятника и орбиты из курса физики — всё это дифференциальные уравнения. Их решение — точное или на компьютере — большая часть современной науки и техники.</p>
${QC("ru","Найди среднее значение f(x) = 2x на [0; 4].","4","∫₀⁴ 2x dx = 16; 16 ÷ 4 = 4.")}
<div class="trap"><b>Ловушка.</b> Путь и перемещение различаются: если скорость становится отрицательной (движение назад), ∫v dt даёт итоговое перемещение. Для полного пути интегрируйте |v|.</div>`,
`<ul><li>Integral tezlikni jami miqdorga aylantiradi: ∫₀² (20 − 9,8t) dt = 20,4 m.</li><li>Oʻrtacha qiymat: (1/(b − a))∫ₐᵇ f dx; x² uchun [0; 3] da 3.</li><li>Differensial tenglama dP/dt = kP → P = P₀e^(kt); bakteriyalar 2 soatda 64 marta.</li><li>Yoʻl va koʻchish farqi: toʻliq yoʻl uchun |v| ni integrallang.</li></ul>`)],
[M.N(t("Compute ∫ from 0 to 2 of x³ dx.","Вычисли ∫ от 0 до 2 x³ dx.","∫₀² x³ dx = ?"),"4",t("[x⁴/4] = 16/4 = 4.","[x⁴/4] = 16/4 = 4.","4.")),
 M.N(t("Compute ∫ from 0 to 1 of (6x + 1) dx.","Вычисли ∫ от 0 до 1 (6x + 1) dx.","∫₀¹ (6x + 1) dx = ?"),"4",t("[3x² + x] = 4.","[3x² + x] = 4.","4.")),
 M.P(t("The antiderivative of cos x is…","Первообразная cos x —…","cos x ning boshlangʻichi…"),[t("sin x + C","sin x + C"),t("−sin x + C","−sin x + C"),t("cos x + C","cos x + C"),t("tan x + C","tg x + C")],0,t("(sin x)′ = cos x.","(sin x)′ = cos x.","(sin x)′ = cos x.")),
 M.N(t("A car's speed is v(t) = 3t m/s. Distance in the first 4 s (m)?","Скорость машины v(t) = 3t м/с. Путь за первые 4 с (м)?","v(t) = 3t. Dastlabki 4 s dagi masofa?"),"24",t("[1.5t²] = 24.","[1,5t²] = 24.","24.")),
 M.P(t("As the number of Riemann rectangles grows, the sum…","С ростом числа прямоугольников сумма Римана…","Riman toʻrtburchaklari koʻpaysa yigʻindi…"),[t("approaches the exact area","приближается к точной площади","aniq yuzaga yaqinlashadi"),t("grows without limit","растёт без предела","cheksiz oʻsadi"),t("goes to zero","стремится к нулю","nolga intiladi"),t("stays the same","не меняется","oʻzgarmaydi")],0,t("That limit is the integral.","Этот предел и есть интеграл.","Bu limit — integral."))],
[M.N(t("Average value of x² on [0, 6]?","Среднее значение x² на [0; 6]?","[0; 6] da x² ning oʻrtachasi?"),"12",t("∫ = 72; 72 ÷ 6 = 12.","∫ = 72; 72 ÷ 6 = 12.","12.")),
 M.N(t("∫ from 1 to e of (1/x) dx?","∫ от 1 до e (1/x) dx?","∫₁ᵉ (1/x) dx = ?"),"1",t("ln e − ln 1 = 1.","ln e − ln 1 = 1.","1.")),
 M.P(t("The Fundamental Theorem of Calculus says integration and differentiation are…","Основная теорема анализа утверждает, что интегрирование и дифференцирование…","Asosiy teorema: integrallash va differensiallash…"),[t("inverse operations","взаимно обратные операции","teskari amallar"),t("the same operation","одна и та же операция","bir xil amal"),t("unrelated","не связаны","bogʻliq emas"),t("only for polynomials","только для многочленов","faqat koʻphadlar uchun")],0,t("∫ₐᵇ f = F(b) − F(a).","∫ₐᵇ f = F(b) − F(a).","∫ₐᵇ f = F(b) − F(a).")),
 M.N(t("Bacteria double every 30 minutes. How many times more after 3 hours?","Бактерии удваиваются каждые 30 минут. Во сколько раз их станет больше через 3 часа?","Bakteriyalar har 30 daqiqada ikki baravar. 3 soatdan keyin necha marta koʻp?"),"64",t("6 doublings: 2⁶.","6 удвоений: 2⁶.","2⁶ = 64.")),
 M.N(t("∫ from 0 to π of sin x dx?","∫ от 0 до π sin x dx?","∫₀^π sin x dx = ?"),"2",t("[−cos x] = 1 − (−1) = 2.","[−cos x] = 1 − (−1) = 2.","2.")),
 M.P(t("Left-endpoint rectangles under an increasing curve give…","Прямоугольники по левым концам под возрастающей кривой дают…","Oʻsuvchi egri ostidagi chap toʻrtburchaklar…"),[t("an underestimate","заниженную оценку","kam baho"),t("an overestimate","завышенную оценку","oshirilgan baho"),t("the exact area","точную площадь","aniq yuza"),t("zero","ноль","nol")],0,t("Each rectangle sits below the curve.","Каждый прямоугольник лежит под кривой.","Har biri egri ostida."))],
[M.C(t("Definite integral","Определённый интеграл","Aniq integral"),t("∫ₐᵇ f dx = limit of Riemann sums = signed area under f","∫ₐᵇ f dx = предел сумм Римана = площадь со знаком","Riman yigʻindilari limiti")),
 M.C(t("Antiderivative","Первообразная","Boshlangʻich funksiya"),t("F′ = f; ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C","F′ = f; ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C","F′ = f")),
 M.C(t("Fundamental Theorem","Основная теорема","Asosiy teorema"),t("∫ₐᵇ f(x) dx = F(b) − F(a)","∫ₐᵇ f(x) dx = F(b) − F(a) (Ньютон — Лейбниц)","F(b) − F(a)")),
 M.C(t("Average value","Среднее значение","Oʻrtacha qiymat"),t("(1/(b − a)) ∫ₐᵇ f dx","(1/(b − a)) ∫ₐᵇ f dx","(1/(b − a)) ∫ₐᵇ f dx")),
 M.C(t("Exponential growth law","Закон экспоненциального роста","Eksponensial oʻsish"),t("dP/dt = kP ⇒ P = P₀e^(kt)","dP/dt = kP ⇒ P = P₀e^(kt)","P = P₀e^(kt)"))],"calc1");
})();
