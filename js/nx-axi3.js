/* =====================================================================
   AXIOM · Axi in Russian and Uzbek, part 3 (loaded just before nx-lang.js,
   so nx-lang still sees the student's own words and picks the reply
   language from them)
   · Common Uzbek questions are rewritten into a form the offline brain
     already understands: "2x + 7 = 3x − 4 ni yech", "80 ning 15% i
     qancha?", "Meni sina", "Keyin nimani oʻrganay?".
   · Step-by-step solutions: the explanation under each step and the
     headings are translated for the most common problem types. A step
     that can't be fully translated stays in English rather than mixed.
   · Chat suggestion chips are shown and sent in the interface language.
   ===================================================================== */
(function(){
if(typeof BRAIN==="undefined"||!BRAIN.respond)return;
function lang(){var l=(window.AXLANG&&AXLANG.reply)||(typeof LANG==="function"?LANG():"en");return l==="ru"||l==="uz"?l:"en"}
function uiLang(){var l=(window.AXLANG&&AXLANG.ui)?AXLANG.ui():(typeof LANG==="function"?LANG():"en");return l==="ru"||l==="uz"?l:"en"}
function nrm(s){return String(s||"").toLowerCase().replace(/[ʼ‘’`']/g,"ʻ").replace(/[?!.]+$/,"").replace(/\s+/g," ").trim()}

/* ---------------- chips: label and question in the interface language ---------------- */
var CHIP={"Help with this question":["Помоги с задачей","Savolda yordam ber"],"Give me a hint":["Дай подсказку","Maslahat ber"],
  "Explain this lesson simply":["Объясни урок просто","Darsni oddiy tushuntir"],"Quiz me on this lesson":["Проверь меня по уроку","Shu dars boʻyicha meni sina"],
  "Another example":["Ещё пример","Yana bir misol"],"What should I study?":["Что мне учить?","Nimani oʻrganay?"],
  "Solve 2x + 7 = 3x − 4":["Реши 2x + 7 = 3x − 4","2x + 7 = 3x − 4 ni yech"],"Explain the quadratic formula":["Объясни формулу корней квадратного уравнения","Kvadrat tenglama formulasini tushuntir"],
  "Quiz me":["Проверь меня","Meni sina"],"What is 15% of 80?":["Сколько будет 15% от 80?","80 ning 15% i qancha?"],
  "Explain the idea":["Объясни идею","Gʻoyani tushuntir"],"Give me a similar one":["Дай похожую задачу","Shunga oʻxshash masala ber"]};
var CHIPQ={};   /* localized chip text → the English question the brain understands */
function chipsFor(list){var l=uiLang();if(l==="en"||!list)return list;var i=l==="ru"?0:1;
  return list.map(function(x){if(!x||!x.t||!x.q)return x;var t=CHIP[x.t]?CHIP[x.t][i]:x.t;
    if(typeof axDetectLang==="function"&&axDetectLang(t)==="en")return x;
    CHIPQ[nrm(t)]=x.q;return {t:t,q:t}})}
if(typeof chatChips==="function"){var _cc=chatChips;chatChips=function(list){try{list=chipsFor(list||BRAIN.suggestions())}catch(e){}return _cc.call(this,list)}}

/* ---------------- Uzbek questions → what the brain understands ---------------- */
var FN=/^(sin|cos|tan|log|ln|sqrt|abs)$/i;
function mathOnly(t){return t.replace(/[?!]+$/,"").split(/\s+/).map(function(w){
    if(/\d/.test(w))return w.replace(/([\d)²³])(ni|ning|dan|ga|da|si)$/i,"$1");
    return /^[a-zʻʼ‘’']{2,}[:,.]?$/i.test(w)&&!FN.test(w.replace(/[:,.]$/,""))?"":w}).join(" ").replace(/\s+/g," ").trim().replace(/[:,]$/,"")}
function rewrite(raw){var t=String(raw||"").trim(),low=nrm(t);
  if(CHIPQ[low])return CHIPQ[low];
  /* short maths questions carry few words, so also trust the language of the conversation */
  var d=typeof axDetectLang==="function"?axDetectLang(t):null;if(d!=="uz"&&!(d==null&&lang()==="uz"))return null;
  if(/^(keyin |endi |bugun )?(nima(ni)?|qaysi (mavzu|dars)(ni)?) (oʻrganay|oʻqiy|qilay|oʻrganishim kerak|oʻqishim kerak|oʻrganaman|oʻqiyman)$/.test(low))return "what should I study next";
  if(/^(meni )?(sina|sinab koʻr|tekshir)$|^(menga )?(savol|test) (ber|bering)$/.test(low))return "quiz me";
  var m=low.match(/(\d+(?:[.,]\d+)?) ?(?:ning|dan) (\d+(?:[.,]\d+)?) ?(?:%|foiz) ?(?:i|si|ini|ni)?(?: qancha| nechchi| necha| nima)?$/);
  if(m)return "what is "+m[2].replace(",",".")+"% of "+m[1].replace(",",".");
  m=low.match(/^(\d+(?:[.,]\d+)?) ?(?:%|foiz) ?(?:i|si)? (\d+(?:[.,]\d+)?) ?(?:dan|ning)(?: qancha| nechchi| necha)?$/);
  if(m)return "what is "+m[1].replace(",",".")+"% of "+m[2].replace(",",".");
  if(/\b(koʻpaytuvchilarga )?ajrat\w*\b/.test(low)&&!/=/.test(t)){var f=mathOnly(t);if(f&&/\d|[a-z]/i.test(f))return "factor "+f}
  if(/\bsoddalashtir\w*\b/.test(low)){var sm=mathOnly(t);if(sm&&/\d|[a-z]/i.test(sm))return "simplify "+sm}
  if(/=|<|>|≤|≥/.test(t)&&/\b(yech\w*|top\w*|hisobla\w*)\b/.test(low)){var e=mathOnly(t);if(e&&/\d|[a-z]/i.test(e))return "solve "+e}
  if(/\b(qancha|nechchi|necha|hisobla\w*)\b/.test(low)){var e2=mathOnly(t);if(/\d/.test(e2)&&/^[\d\s+\-−×÷*/^().,%²³√]+$/.test(e2)&&/[+\-−×÷*/^%]/.test(e2))return "evaluate "+e2}
  return null}

/* ---------------- solution steps in Russian and Uzbek ---------------- */
var STEP=[
[/^Subtract <b>(.+?)<\/b> from both sides/,"Вычти <b>$1</b> из обеих частей","Ikkala tomondan <b>$1</b> ni ayir"],
[/^Add <b>(.+?)<\/b> to both sides/,"Прибавь <b>$1</b> к обеим частям","Ikkala tomonga <b>$1</b> ni qoʻsh"],
[/ so the (\w+)'s gather on the right \(where there are more of them\)\.$/,", чтобы все $1 собрались справа (там их больше)."," — barcha $1 lar oʻngda yigʻilsin (u yerda ular koʻproq)."],
[/, so all the (\w+)'s are on the left\.$/,", чтобы все $1 оказались слева."," — barcha $1 lar chapda boʻlsin."],
[/ to leave the (\w+)-term alone\.$/,", чтобы член с $1 остался один."," — $1 qatnashgan had yolgʻiz qolsin."],
[/^Keep both sides — the (\w+)'s are already on the right\.$/,"Оставь обе части как есть — все $1 уже справа.","Ikkala tomonni oʻzgartirma — barcha $1 lar allaqachon oʻngda."],
[/^Swap the sides so (\w+) is on the left \(that's allowed\)\.$/,"Поменяй части местами, чтобы $1 было слева (так можно).","Tomonlarni almashtir, $1 chapda boʻlsin (bunga ruxsat bor)."],
[/^Divide both sides by <b>(.+?)<\/b> \(positive, so the sign stays\)\.$/,"Раздели обе части на <b>$1</b> (число положительное, знак не меняется).","Ikkala tomonni <b>$1</b> ga boʻl (musbat son, belgi oʻzgarmaydi)."],
[/^Divide both sides by <b>(.+?)<\/b> \(a negative number — fine in an equation\)\.$/,"Раздели обе части на <b>$1</b> (отрицательное число — в уравнении так можно).","Ikkala tomonni <b>$1</b> ga boʻl (manfiy son — tenglamada bunga ruxsat bor)."],
[/^Divide both sides by <b>(.+?)<\/b>\.$/,"Раздели обе части на <b>$1</b>.","Ikkala tomonni <b>$1</b> ga boʻl."],
[/^Divide by <b>(.+?)<\/b>\. It's negative, so <b>flip the inequality sign<\/b>!$/,"Раздели на <b>$1</b>. Число отрицательное, поэтому <b>поменяй знак неравенства</b>!","<b>$1</b> ga boʻl. Bu manfiy son, shuning uchun <b>tengsizlik belgisini almashtir</b>!"],
[/^Divide all three parts by <b>(.+?)<\/b>\.$/,"Раздели все три части на <b>$1</b>.","Uchala qismni <b>$1</b> ga boʻl."],
[/^Subtract <b>(.+?)<\/b> from <b>all three parts<\/b>\.$/,"Вычти <b>$1</b> из <b>всех трёх частей</b>.","<b>Uchala qism</b>dan <b>$1</b> ni ayir."],
[/^Add <b>(.+?)<\/b> to <b>all three parts<\/b>\.$/,"Прибавь <b>$1</b> ко <b>всем трём частям</b>.","<b>Uchala qism</b>ga <b>$1</b> ni qoʻsh."],
[/^Divide by ([^\s<]+)\.$/,"Раздели на $1.","$1 ga boʻl."],
[/^Expand any brackets and combine like terms on each side\./,"Раскрой скобки и приведи подобные слагаемые в каждой части.","Qavslarni och va har bir tomonda oʻxshash hadlarni ixchamla."],
[/ Now both sides are <b>exactly the same<\/b>\.$/," Теперь обе части <b>совершенно одинаковы</b>."," Endi ikkala tomon <b>aynan bir xil</b>."],
[/^Multiply <b>both sides by (.+?)<\/b> to clear the fractions\.$/,"Умножь <b>обе части на $1</b>, чтобы избавиться от дробей.","Kasrlardan qutulish uchun <b>ikkala tomonni $1 ga</b> koʻpaytir."],
[/^Take (\w+)-terms away from both sides: they cancel — and what's left is <b>false<\/b>\.$/,"Убери члены с $1 из обеих частей: они сокращаются — и остаётся <b>неверное</b> равенство.","Ikkala tomondan $1 qatnashgan hadlarni olib tashla: ular qisqaradi — qolgani esa <b>notoʻgʻri</b>."],
[/^Check the <b>discriminant<\/b> first: it tells us how many solutions there are \(positive → two\)\.$/,"Сначала проверь <b>дискриминант</b>: он показывает, сколько решений (положительный → два).","Avval <b>diskriminant</b>ni tekshir: u nechta yechim borligini koʻrsatadi (musbat → ikkita)."],
[/^Check the <b>discriminant<\/b> first: it tells us how many solutions there are \(negative → none\)\.$/,"Сначала проверь <b>дискриминант</b>: он показывает, сколько решений (отрицательный → ни одного).","Avval <b>diskriminant</b>ni tekshir: u nechta yechim borligini koʻrsatadi (manfiy → yoʻq)."],
[/^Check the <b>discriminant<\/b> first: it tells us how many solutions there are \(zero → exactly one\)\.$/,"Сначала проверь <b>дискриминант</b>: он показывает, сколько решений (ноль → ровно одно).","Avval <b>diskriminant</b>ni tekshir: u nechta yechim borligini koʻrsatadi (nol → aynan bitta)."],
[/^Factor: find two numbers that <b>multiply to (.+?)<\/b> and <b>add to (.+?)<\/b> → (.+?) and (.+?)\.$/,"Разложи на множители: найди два числа с <b>произведением $1</b> и <b>суммой $2</b> → $3 и $4.","Koʻpaytuvchilarga ajrat: <b>koʻpaytmasi $1</b>, <b>yigʻindisi $2</b> boʻlgan ikki sonni top → $3 va $4."],
[/^Find two numbers that <b>multiply to (.+?)<\/b> and <b>add to (.+?)<\/b>: (.+?) and (.+?)\.$/,"Найди два числа с <b>произведением $1</b> и <b>суммой $2</b>: $3 и $4.","<b>Koʻpaytmasi $1</b>, <b>yigʻindisi $2</b> boʻlgan ikki sonni top: $3 va $4."],
[/^Set <b>each factor equal to 0<\/b> and solve\.$/,"Приравняй <b>каждый множитель к 0</b> и реши.","<b>Har bir koʻpaytuvchini 0 ga</b> tenglab, yech."],
[/^Take the square root — and remember <b>both<\/b> the positive and the negative root\.$/,"Извлеки корень — и помни про <b>оба</b> корня: положительный и отрицательный.","Ildiz chiqar — va <b>ikkala</b> ildizni esla: musbat va manfiy."],
[/^Take the square root of both sides \(± because both signs work\)\.$/,"Извлеки корень из обеих частей (± — подходят оба знака).","Ikkala tomondan ildiz chiqar (± — ikkala belgi ham mos)."],
[/^Factor the trinomial \(the discriminant is a perfect square, so it factors nicely\)\.$/,"Разложи трёхчлен на множители (дискриминант — полный квадрат, поэтому он хорошо раскладывается).","Uchhadni koʻpaytuvchilarga ajrat (diskriminant toʻliq kvadrat, shuning uchun oson ajraladi)."],
[/^It doesn't factor nicely, so use the <b>quadratic formula<\/b>\.$/,"Удобно разложить не получается, поэтому используй <b>формулу корней</b>.","Oson ajralmaydi, shuning uchun <b>ildizlar formulasi</b>dan foydalan."],
[/^Simplify: (.+)\.$/,"Упрости: $1.","Soddalashtir: $1."],
[/^Both factors are the same: one \(double\) solution\.$/,"Оба множителя одинаковы: одно (двойное) решение.","Ikkala koʻpaytuvchi bir xil: bitta (karrali) yechim."],
[/^Every term has a <b>(.+?)<\/b>, so take it out as a common factor\.$/,"В каждом члене есть <b>$1</b>, поэтому вынеси его за скобки.","Har bir hadda <b>$1</b> bor, shuning uchun uni qavsdan tashqariga chiqar."],
[/^If two things multiply to 0, <b>one of them must be 0<\/b>\.$/,"Если произведение равно 0, то <b>один из множителей равен 0</b>.","Agar koʻpaytma 0 ga teng boʻlsa, <b>koʻpaytuvchilardan biri 0 ga teng</b>."],
[/^Collect the (\w+)-terms on the left and the numbers on the right \(same moves as an equation\)\.$/,"Собери члены с $1 слева, а числа справа (те же действия, что и в уравнении).","$1 qatnashgan hadlarni chapga, sonlarni oʻngga yigʻ (tenglamadagi kabi)."],
[/^Write equation \(1\) neatly: (\w+)'s, then (\w+)'s, then = number\.$/,"Аккуратно запиши уравнение (1): сначала $1, потом $2, потом = число.","(1) tenglamani tartib bilan yoz: avval $1, keyin $2, keyin = son."],
[/^Same for equation \(2\)\.$/,"То же для уравнения (2).","(2) tenglama uchun ham shunday."],
[/^<b>Add<\/b> the equations: the <b>(\w+)<\/b>'s cancel\.$/,"<b>Сложи</b> уравнения: <b>$1</b> сокращаются.","Tenglamalarni <b>qoʻsh</b>: <b>$1</b> lar qisqaradi."],
[/^<b>Subtract<\/b> the equations: the <b>(\w+)<\/b>'s cancel\.$/,"<b>Вычти</b> одно уравнение из другого: <b>$1</b> сокращаются.","Tenglamalarni <b>ayir</b>: <b>$1</b> lar qisqaradi."],
[/^Multiply \((\d)\) by <b>(.+?)<\/b> so the (\w+)'s will cancel\.$/,"Умножь ($1) на <b>$2</b>, чтобы $3 сократились.","($1) ni <b>$2</b> ga koʻpaytir — $3 lar qisqarsin."],
[/^Multiply \((\d)\) by <b>(.+?)<\/b>\.$/,"Умножь ($1) на <b>$2</b>.","($1) ni <b>$2</b> ga koʻpaytir."],
[/^Put (.+?) back into equation \((\d)\) and solve for (\w+)\.$/,"Подставь $1 обратно в уравнение ($2) и найди $3.","$1 ni ($2) tenglamaga qoʻyib, $3 ni top."],
[/^Turn the percent into a decimal: divide by 100 \(move the point two places left\)\.$/,"Переведи проценты в десятичную дробь: раздели на 100 (сдвинь запятую на два знака влево).","Foizni oʻnli kasrga aylantir: 100 ga boʻl (vergulni ikki xona chapga sur)."],
[/^“Of” means <b>multiply<\/b>\.$/,"«Процент от числа» — это <b>умножение</b>.","«Sonning foizi» — bu <b>koʻpaytirish</b>."],
[/^Going up (.+?) means you keep 100% <b>and add<\/b> (.+?)\.$/,"Рост на $1 означает: остаётся 100% <b>и добавляется</b> $2.","$1 ga oshish: 100% qoladi <b>va yana</b> $2 qoʻshiladi."],
[/^Going down (.+?) means you keep <b>(.+?)<\/b>\.$/,"Снижение на $1 означает, что остаётся <b>$2</b>.","$1 ga kamayish — <b>$2</b> qoladi degani."],
[/^Multiply once by the multiplier\.$/,"Умножь один раз на множитель.","Koʻpaytuvchiga bir marta koʻpaytir."],
[/^Expand the brackets and <b>combine like terms<\/b> \(same letter, same power\)\.$/,"Раскрой скобки и <b>приведи подобные</b> (та же буква, та же степень).","Qavslarni och va <b>oʻxshash hadlarni ixchamla</b> (bir xil harf, bir xil daraja)."],
[/^It's a <b>difference of squares<\/b>: (.+?)\.$/,"Это <b>разность квадратов</b>: $1.","Bu <b>kvadratlar ayirmasi</b>: $1."],
[/^Find the <b>biggest perfect square<\/b> that divides (.+?): (.+)\.$/,"Найди <b>наибольший полный квадрат</b>, на который делится $1: $2.","$1 boʻlinadigan <b>eng katta toʻliq kvadrat</b>ni top: $2."],
[/^Split the root and take the square root of the perfect square\.$/,"Раздели корень на два и извлеки корень из полного квадрата.","Ildizni ikkiga ajrat va toʻliq kvadratdan ildiz chiqar."],
[/^Follow the order of operations \(brackets → powers → × ÷ → \+ −\), one piece at a time\.$/,"Соблюдай порядок действий (скобки → степени → × ÷ → + −), по одному шагу.","Amallar tartibiga rioya qil (qavslar → darajalar → × ÷ → + −), birma-bir."],
[/^Dividing by a fraction = <b>multiplying by its reciprocal<\/b> \(flip it\)\.$/,"Делить на дробь = <b>умножать на обратную</b> (переверни её).","Kasrga boʻlish = <b>teskarisiga koʻpaytirish</b> (uni agʻdar)."],
[/^Rewrite the fractions over a <b>common denominator<\/b>\.$/,"Приведи дроби к <b>общему знаменателю</b>.","Kasrlarni <b>umumiy maxrajga</b> keltir."],
[/^<b>Square both sides<\/b> to remove the square root\.$/,"<b>Возведи обе части в квадрат</b>, чтобы убрать корень.","Ildizdan qutulish uchun <b>ikkala tomonni kvadratga oshir</b>."],
[/^<b>Check in the original<\/b> \(always do this after squaring\) — it works\.$/,"<b>Проверь в исходном уравнении</b> (после возведения в квадрат — обязательно) — подходит.","<b>Dastlabki tenglamada tekshir</b> (kvadratga oshirgandan keyin albatta) — mos keladi."],
[/^Put the (\d+) numbers <b>in order<\/b> first\.$/,"Сначала упорядочи все числа ($1 шт.).","Avval $1 ta sonni <b>tartib bilan</b> joylashtir."],
[/^Add them all \((.+?)\) and divide by how many there are \((.+?)\)\.$/,"Сложи все ($1) и раздели на их количество ($2).","Hammasini qoʻsh ($1) va ularning soniga boʻl ($2)."]];
var HEAD={"Solving step by step":["Решаю по шагам","Bosqichma-bosqich yechyapman"],"System of equations":["Система уравнений","Tenglamalar sistemasi"],"Inequality":["Неравенство","Tengsizlik"],
  "Working it out":["Считаю","Hisoblayapman"],"Simplifying":["Упрощаю","Soddalashtiryapman"],"Factoring":["Раскладываю на множители","Koʻpaytuvchilarga ajratyapman"],
  "What this graph looks like":["Как выглядит график","Grafik qanday koʻrinadi"],"Percent":["Проценты","Foizlar"],"Probability & counting":["Вероятность","Ehtimollik va sanash"],
  "Statistics":["Статистика","Statistika"],"Number facts":["Числа","Sonlar haqida"],"Two points":["Две точки","Ikki nuqta"],"Geometry":["Геометрия","Geometriya"],
  "Trigonometry":["Тригонометрия","Trigonometriya"],"Unit conversion":["Перевод единиц","Birliklarni oʻtkazish"],"Evaluating a function":["Значение функции","Funksiya qiymati"],
  "Checking":["Проверяю","Tekshiryapman"],"Check":["Проверка","Tekshirish"],"Related lesson: ":["Урок по теме: ","Mavzuga oid dars: "]};
/* small words inside formulas, the check line, tips and the quiz frame */
var MW={"discriminant":["дискриминант","diskriminant"],"or":["или","yoki"],"and":["и","va"],"both values make the two sides equal":["оба значения уравнивают обе части","ikkala qiymat ham tomonlarni tenglashtiradi"],"works in both equations":["подходит к обоим уравнениям","ikkala tenglamaga ham mos keladi"]};
var TIP=[[/^SAT shortcut: the two solutions <b>add up to (.+?)<\/b> \(that's (.+?)\) and <b>multiply to (.+?)<\/b> \(that's c\/a\)\.$/,"Приём для SAT: сумма двух решений <b>равна $1</b> (это $2), а произведение <b>равно $3</b> (это c/a).","SAT uchun usul: ikki yechimning <b>yigʻindisi $1</b> (bu $2), <b>koʻpaytmasi esa $3</b> (bu c/a)."],
  [/^On a number line: an <b>open<\/b> dot at (.+?), shading to the <b>left<\/b>\.$/,"На числовой прямой: <b>пустая</b> точка в $1, штриховка <b>влево</b>.","Son oʻqida: $1 da <b>boʻsh</b> nuqta, <b>chapga</b> boʻyaladi."],
  [/^On a number line: an <b>open<\/b> dot at (.+?), shading to the <b>right<\/b>\.$/,"На числовой прямой: <b>пустая</b> точка в $1, штриховка <b>вправо</b>.","Son oʻqida: $1 da <b>boʻsh</b> nuqta, <b>oʻngga</b> boʻyaladi."],
  [/^On a number line: a <b>filled<\/b> dot at (.+?), shading to the <b>left<\/b>\.$/,"На числовой прямой: <b>закрашенная</b> точка в $1, штриховка <b>влево</b>.","Son oʻqida: $1 da <b>toʻla</b> nuqta, <b>chapga</b> boʻyaladi."],
  [/^On a number line: a <b>filled<\/b> dot at (.+?), shading to the <b>right<\/b>\.$/,"На числовой прямой: <b>закрашенная</b> точка в $1, штриховка <b>вправо</b>.","Son oʻqida: $1 da <b>toʻla</b> nuqta, <b>oʻngga</b> boʻyaladi."],
  [/^Interval notation: /,"Интервал: ","Oraliq koʻrinishida: "],
  [/^On a graph, the two lines <b>cross at \((.+?)\)<\/b>\.$/,"На графике две прямые <b>пересекаются в точке ($1)</b>.","Grafikda ikki toʻgʻri chiziq <b>($1) nuqtada kesishadi</b>."]];
var HINT={"Type your answer in the box below (fractions like 3/4 are fine).":["Напиши ответ в поле ниже (дроби вроде 3/4 подойдут).","Javobingni pastdagi maydonga yoz (3/4 kabi kasrlar ham boʻladi)."]};
var LEFT=/\b(the|both|sides|and|so|to|of|by|is|it|are|from|that|with|first|each|there|then|this|one)\b/i;
function stepTr(h,i){var o=h;STEP.forEach(function(p){o=o.replace(p[0],p[i+1])});
  var plain=o.replace(/<[^>]+>/g," ");return LEFT.test(plain)?h:o}
function localize(r,l){if(!r||typeof r!=="object"||l==="en")return r;var i=l==="ru"?0:1;
  try{if(r.html&&/ax-sol/.test(r.html)){var d=document.createElement("div");d.innerHTML=r.html;
      d.querySelectorAll(".ax-t").forEach(function(t){t.innerHTML=stepTr(t.innerHTML,i)});
      d.querySelectorAll(".ax-k").forEach(function(k){var v=HEAD[k.textContent.trim()];if(v)k.textContent=v[i]});
      d.querySelectorAll(".ax-q").forEach(function(q){var m=/^\s*([\d.,]+%)\s*of\s*([\d.,]+)\s*$/.exec(q.textContent);if(m)q.textContent=i?m[2]+" ning "+m[1]:m[1]+" от "+m[2]});
      d.querySelectorAll(".ax-q .mw,.ax-m .mw,.ax-ans .mw,.ax-chk .mw").forEach(function(w){var k=w.textContent.trim(),v=MW[k];
        if(v)w.textContent=w.textContent.replace(k,v[i]);else{var m=/^(.*) works in both equations$/.exec(k);if(m)w.textContent=i?m[1]+" ikkala tenglamaga ham mos keladi":m[1]+" подходит к обоим уравнениям"}});
      d.querySelectorAll(".ax-tip > span,.ax-p").forEach(function(t){var h=t.innerHTML,o=h;TIP.forEach(function(p){o=o.replace(p[0],p[i+1])});if(o!==h)t.innerHTML=o});
      d.querySelectorAll(".ax-chk b").forEach(function(b){var m=/^(Check|Проверка)(:?)$/.exec(b.textContent.trim());if(m)b.textContent=HEAD.Check[i]+m[2]});
      r.html=d.innerHTML}
    else if(r.html&&/ax-note/.test(r.html)){var dn=document.createElement("div");dn.innerHTML=r.html;
      dn.querySelectorAll(".ax-note > .ax-k").forEach(function(k){var n=[].slice.call(k.childNodes).filter(function(x){return x.nodeType===3})[0];if(n&&/^From your Copybook/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/^From your Copybook/,i?"Daftaringdan":"Из твоей тетради")});r.html=dn.innerHTML}
    else if(r.html&&/ax-quiz/.test(r.html)){var dq=document.createElement("div");dq.innerHTML=r.html;
      dq.querySelectorAll(".ax-quiz > .ax-k").forEach(function(k){var n=[].slice.call(k.childNodes).filter(function(x){return x.nodeType===3})[0];if(n&&/^Your turn/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/^Your turn/,i?"Navbat senga":"Твоя очередь")});
      dq.querySelectorAll(".ax-hint").forEach(function(h){var v=HINT[h.textContent.trim()];if(v)h.textContent=v[i]});r.html=dq.innerHTML}
    if(r.foot)r.foot=r.foot.replace("Related lesson: ",HEAD["Related lesson: "][i]);
  }catch(e){console.error("axi steps:",e)}return r}

var _br3=BRAIN.respond;BRAIN.respond=function(raw){var q=rewrite(raw),out=_br3.call(this,q||raw),l=lang();
  if(out&&typeof out.then==="function")return out.then(function(v){return localize(v,l)});return localize(out,l)};
})();
