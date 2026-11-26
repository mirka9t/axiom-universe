/* =====================================================================
   AXIOM · Strategy and Glossary pages in Russian and Uzbek
   · Strategy: the whole study-and-test-day guide, translated.
   · Glossary: the English SAT word stays (with its speaker button, since
     the test is in English); its translation and the definition follow
     the interface language, and search works in all three languages.
   ===================================================================== */
(function(){
function ui(){var l=(window.AXLANG&&AXLANG.ui)?AXLANG.ui():(typeof LANG==="function"?LANG():"en");return l==="ru"||l==="uz"?l:"en"}

/* ---------------- Strategy ---------------- */
var ST={ru:`
<h2>Как с этим курсом дойти до 800</h2>
<p>800 баллов — это не про гениальность. Нужно (1) твёрдо знать каждую идею курса и (2) не терять баллы на невнимательных ошибках. Курс помогает и с тем, и с другим. Вот план.</p>
<h2>Твой режим занятий</h2>
<div class="acc" open><summary>Цикл для каждого урока<span>▾</span></summary><div class="body">
<ol>
<li><b>Прочитай</b> урок медленно. Не пробегай глазами.</li>
<li><b>Реши примеры сам(а)</b> на бумаге, закрыв ответ.</li>
<li><b>Сделай практику.</b> Если ошибся(лась), читай разбор, пока не станет ясно.</li>
<li><b>Пройди тест раздела</b> и целься в 80%+. Если меньше — раздел ещё не закончен: повтори и пересдай.</li>
<li><b>Прогони карточки</b>, пока каждая не будет «знаю».</li>
<li><b>Вернись через несколько дней.</b> Снова пролистай карточки — так знания закрепляются.</li>
</ol></div></div>
<div class="acc"><summary>Реалистичное расписание на неделю<span>▾</span></summary><div class="body">
<ul>
<li><b>Пн–Чт:</b> один урок и его практика (30–45 мин).</li>
<li><b>Пт:</b> тест раздела и карточки за неделю.</li>
<li><b>Сб:</b> вкладка «Работа над ошибками» — перерешай всё, где ошибся(лась).</li>
<li><b>Вс:</b> отдых или лёгкий просмотр карточек старых разделов.</li>
</ul>
<p>Планируй занятия, исходя из того, сколько уроков осталось и сколько времени до экзамена. Выбери ровный темп, который сможешь держать, и меняй его, когда меняется расписание.</p>
</div></div>
<h2>Стратегия в день экзамена</h2>
<div class="acc"><summary>Темп — не дай времени закончиться<span>▾</span></summary><div class="body">
<p>В цифровом SAT по математике два модуля, в каждом 22 вопроса и 35 минут — примерно <b>90 секунд на вопрос</b>. Если вопрос съедает время, <b>отметь его флажком и иди дальше</b>. Лёгкий вопрос потом стоит столько же, сколько трудный сейчас. Вернись к нему, если останется время.</p>
</div></div>
<div class="acc"><summary>Пользуйся встроенным калькулятором Desmos<span>▾</span></summary><div class="body">
<p>На цифровом SAT весь раздел математики можно пользоваться графическим калькулятором Desmos. Научись работать с ним до экзамена:</p>
<ul>
<li><b>Решай уравнения</b>: введи его и посмотри, где график пересекает ноль.</li>
<li><b>Решай системы</b>: построй обе прямые и найди точку пересечения.</li>
<li><b>Находи вершину</b> параболы: построй график и нажми на точку поворота.</li>
<li><b>Мгновенно проверяй</b> разложение на множители и вычисления.</li>
</ul>
<p>Но не полагайся на него во всём: для простых шагов знать математику быстрее.</p>
</div></div>
<div class="acc"><summary>Ответы, которые вводишь сам(а)<span>▾</span></summary><div class="body">
<p>В некоторых вопросах нет вариантов ответа — число нужно ввести. Что запомнить:</p>
<ul>
<li>Можно вводить дроби (3/4) или десятичные (0.75) — подходит и то, и другое.</li>
<li>Если ответ — длинная десятичная дробь, введи столько цифр, сколько помещается; не округляй слишком рано.</li>
<li>Отрицательные ответы и дроби разрешены. Смешанные числа — нет: пиши 5/4, а не 1¼.</li>
</ul>
</div></div>
<div class="acc"><summary>Как убить невнимательные ошибки<span>▾</span></summary><div class="body">
<ul>
<li><b>Отвечай на заданный вопрос.</b> Обведи, что именно спрашивают. Могут просить x + 1, а не x.</li>
<li><b>Следи за знаками.</b> Потерянный минус — главная причина потерянных баллов.</li>
<li><b>Проверяй единицы.</b> Минуты или часы, см или м, площадь или объём.</li>
<li><b>Подставь ответ обратно</b>, если есть свободная минута.</li>
<li><b>Сначала прикинь.</b> Ждёшь около 50, а получилось 5000 — где-то ошибка.</li>
</ul>
</div></div>
<div class="acc"><summary>Умное угадывание (не оставляй пустых)<span>▾</span></summary><div class="body">
<p><b>Штрафа за неверные ответы нет.</b> Всегда что-нибудь отвечай. Если застрял(а) на вопросе с вариантами:</p>
<ul>
<li><b>Подставляй варианты ответа</b> — проверь, какой делает уравнение верным.</li>
<li><b>Бери свои числа</b> для переменных в вопросах вида «какое выражение равно…».</li>
<li><b>Отбрасывай</b> явно неверные варианты, чтобы повысить шансы.</li>
</ul>
</div></div>
<h2>Два мощных приёма, которые стоит освоить</h2>
<div class="acc"><summary>Подстановка чисел<span>▾</span></summary><div class="body">
<p>Когда в задаче одни буквы («если a = 2b и b = 3c, то a = ? c»), возьми простые числа. Пусть c = 1, тогда b = 3, a = 6 → a = 6c. Работает всегда и спасает от ошибок в алгебре.</p>
</div></div>
<div class="acc"><summary>Решение от вариантов ответа<span>▾</span></summary><div class="body">
<p>В вопросах «найди x» с вариантами подставь в уравнение средний вариант. Слишком много? Бери меньше. Так трудная алгебра превращается в простую проверку. Начинай с B или C: варианты обычно упорядочены.</p>
</div></div>
`,uz:`
<h2>Bu kurs bilan 800 ga qanday yetish mumkin</h2>
<p>800 ball — bu daho boʻlish haqida emas. Kerakli narsa: (1) kursdagi har bir gʻoyani mustahkam bilish va (2) eʼtiborsizlik xatolari tufayli ball yoʻqotmaslik. Kurs ikkalasida ham yordam beradi. Mana reja.</p>
<h2>Mashgʻulot tartibing</h2>
<div class="acc" open><summary>Har bir dars uchun sikl<span>▾</span></summary><div class="body">
<ol>
<li>Darsni sekin <b>oʻqi</b>. Shunchaki koʻz yugurtirma.</li>
<li><b>Misollarni oʻzing qayta yech</b> — qogʻozda, javobni yopib.</li>
<li><b>Mashqni bajar.</b> Xato qilsang, tushunmaguningcha yechimni oʻqi.</li>
<li><b>Boʻlim testini topshir</b> va 80%+ ni maqsad qil. Undan kam boʻlsa, boʻlim hali tugamagan: takrorla va qayta topshir.</li>
<li><b>Kartochkalarni aylantir</b>, toki har biri «bilaman» boʻlmaguncha.</li>
<li><b>Bir necha kundan keyin qayt.</b> Kartochkalarni yana koʻrib chiq — bilim shunday mustahkamlanadi.</li>
</ol></div></div>
<div class="acc"><summary>Haftalik realistik jadval<span>▾</span></summary><div class="body">
<ul>
<li><b>Du–Pa:</b> bitta dars va uning mashqi (30–45 daq).</li>
<li><b>Ju:</b> boʻlim testi va haftaning kartochkalari.</li>
<li><b>Sh:</b> «Xatolar ustida ishlash» boʻlimi — xato qilgan hamma narsani qayta yech.</li>
<li><b>Ya:</b> dam olish yoki eski boʻlimlar kartochkalarini yengil koʻrib chiqish.</li>
</ul>
<p>Mashgʻulotlarni qolgan darslar soni va imtihongacha qolgan vaqtga qarab rejalashtir. Ushlab tura oladigan barqaror surʼatni tanla va jadvaling oʻzgarsa, uni moslashtir.</p>
</div></div>
<h2>Imtihon kuni strategiyasi</h2>
<div class="acc"><summary>Surʼat — vaqt tugab qolmasin<span>▾</span></summary><div class="body">
<p>Raqamli SAT matematikasida ikki modul bor, har birida 22 ta savol va 35 daqiqa — taxminan <b>har savolga 90 soniya</b>. Agar savol vaqtingni yeb qoʻyayotgan boʻlsa, <b>uni belgilab, keyingisiga oʻt</b>. Keyingi oson savol hozirgi qiyin savol bilan bir xil ball beradi. Vaqt qolsa, unga qayt.</p>
</div></div>
<div class="acc"><summary>Ichki Desmos kalkulyatoridan foydalan<span>▾</span></summary><div class="body">
<p>Raqamli SATda butun matematika boʻlimi davomida Desmos grafik kalkulyatoridan foydalanish mumkin. Imtihondan oldin u bilan ishlashni oʻrgan:</p>
<ul>
<li><b>Tenglamalarni yech</b>: uni yoz va grafik nolni qayerda kesishini koʻr.</li>
<li><b>Sistemalarni yech</b>: ikkala chiziqni chiz va kesishish nuqtasini top.</li>
<li>Parabolaning <b>uchini top</b>: grafikni chiz va burilish nuqtasini bos.</li>
<li>Koʻpaytuvchilarga ajratish va hisoblarni <b>bir zumda tekshir</b>.</li>
</ul>
<p>Lekin hamma narsada unga tayanma: oddiy qadamlar uchun matematikani bilish tezroq.</p>
</div></div>
<div class="acc"><summary>Oʻzing kiritadigan javoblar<span>▾</span></summary><div class="body">
<p>Baʼzi savollarda javob variantlari yoʻq — sonni oʻzing yozasan. Eslab qol:</p>
<ul>
<li>Kasr (3/4) yoki oʻnli kasr (0.75) kiritish mumkin — ikkalasi ham toʻgʻri.</li>
<li>Javob uzun oʻnli kasr boʻlsa, sigʻadigan barcha raqamlarni kirit; erta yaxlitlama.</li>
<li>Manfiy javoblar va kasrlar mumkin. Aralash sonlar mumkin emas: 1¼ emas, 5/4 deb yoz.</li>
</ul>
</div></div>
<div class="acc"><summary>Eʼtiborsizlik xatolariga qarshi<span>▾</span></summary><div class="body">
<ul>
<li><b>Soʻralgan narsaga javob ber.</b> Aynan nima soʻralayotganini belgilab ol. x emas, x + 1 soʻralishi mumkin.</li>
<li><b>Ishoralarga eʼtibor ber.</b> Tushib qolgan minus — ball yoʻqotishning birinchi sababi.</li>
<li><b>Birliklarni tekshir.</b> Daqiqa yoki soat, sm yoki m, yuza yoki hajm.</li>
<li>Boʻsh daqiqa boʻlsa, <b>javobingni qaytadan qoʻyib tekshir</b>.</li>
<li><b>Avval taxmin qil.</b> Taxminan 50 kutib, 5000 chiqsa — qayerdadir xato bor.</li>
</ul>
</div></div>
<div class="acc"><summary>Aqlli taxmin (boʻsh qoldirma)<span>▾</span></summary><div class="body">
<p><b>Notoʻgʻri javob uchun jarima yoʻq.</b> Har doim biror javob ber. Variantli savolda qotib qolsang:</p>
<ul>
<li><b>Javob variantlarini qoʻyib koʻr</b> — qaysi biri tenglamani toʻgʻri qilishini tekshir.</li>
<li>«Qaysi ifoda teng…» savollarida oʻzgaruvchilar uchun <b>oʻz sonlaringni tanla</b>.</li>
<li>Imkoniyatni oshirish uchun aniq notoʻgʻri variantlarni <b>chiqarib tashla</b>.</li>
</ul>
</div></div>
<h2>Oʻzlashtirishga arziydigan ikki kuchli usul</h2>
<div class="acc"><summary>Son qoʻyish<span>▾</span></summary><div class="body">
<p>Masalada faqat harflar boʻlsa («agar a = 2b va b = 3c boʻlsa, a = ? c»), oson sonlarni tanla. c = 1 boʻlsin, unda b = 3, a = 6 → a = 6c. Har doim ishlaydi va algebra xatolaridan saqlaydi.</p>
</div></div>
<div class="acc"><summary>Javob variantlaridan yechish<span>▾</span></summary><div class="body">
<p>«x ni toping» variantli savollarida tenglamaga oʻrtadagi variantni qoʻyib koʻr. Juda katta? Kichigini ol. Shunda qiyin algebra oddiy tekshirishga aylanadi. B yoki C dan boshla: variantlar odatda tartiblangan boʻladi.</p>
</div></div>
`};
if(typeof viewStrategy==="function"&&typeof STRATEGY!=="undefined"){var _vs=viewStrategy;viewStrategy=function(a){var l=ui();if(!ST[l])return _vs.apply(this,arguments);
  var en=STRATEGY;STRATEGY=ST[l];try{return _vs.apply(this,arguments)}finally{STRATEGY=en}}}

/* ---------------- Glossary ---------------- */
var GL={
"Variable":["Переменная","Буква, которая заменяет число, например x.","Oʻzgaruvchi","Son oʻrnida turgan harf, masalan x."],
"Coefficient":["Коэффициент","Число, на которое умножается переменная. В 5x это 5.","Koeffitsiyent","Oʻzgaruvchini koʻpaytiruvchi son. 5x da bu 5."],
"Term":["Слагаемое (член)","Одна часть выражения, отделённая знаком + или −.","Had","Ifodaning + yoki − bilan ajratilgan bitta qismi."],
"Expression":["Выражение","Математическая запись без знака равенства, например 3x + 2.","Ifoda","Tenglik belgisi boʻlmagan matematik yozuv, masalan 3x + 2."],
"Equation":["Уравнение","Два выражения, соединённые знаком равенства, например 3x + 2 = 11.","Tenglama","Tenglik belgisi bilan bogʻlangan ikki ifoda, masalan 3x + 2 = 11."],
"Slope":["Наклон (угловой коэффициент)","Насколько крута прямая: подъём, делённый на сдвиг по x.","Qiyalik","Toʻgʻri chiziq qanchalik tikligi: koʻtarilish boʻlingan x boʻyicha siljish."],
"Intercept":["Точка пересечения с осью","Место, где график пересекает ось.","Oʻq bilan kesishish nuqtasi","Grafik oʻqni kesib oʻtadigan joy."],
"Function":["Функция","Правило, которое каждому входу даёт ровно один выход, f(x).","Funksiya","Har bir kirishga aynan bitta chiqish beradigan qoida, f(x)."],
"Domain":["Область определения","Все допустимые входы (значения x) функции.","Aniqlanish sohasi","Funksiyaning barcha ruxsat etilgan kirishlari (x qiymatlari)."],
"Range":["Область значений","Все возможные выходы (значения y) функции.","Qiymatlar sohasi","Funksiyaning barcha mumkin boʻlgan chiqishlari (y qiymatlari)."],
"Quadratic":["Квадратное уравнение","Уравнение с членом x²; его график — парабола.","Kvadrat tenglama","x² hadi bor tenglama; grafigi parabola boʻladi."],
"Parabola":["Парабола","U-образный график квадратичной функции.","Parabola","Kvadrat funksiyaning U shaklidagi grafigi."],
"Vertex":["Вершина","Точка поворота параболы (самая верхняя или самая нижняя).","Uchi","Parabolaning burilish nuqtasi (eng yuqori yoki eng past)."],
"Root / Zero":["Корень / ноль функции","Значение x, при котором функция равна 0 (график пересекает ось x).","Ildiz / nol","Funksiya 0 ga teng boʻladigan x qiymati (grafik x oʻqini kesadi)."],
"Discriminant":["Дискриминант","b²−4ac; показывает, сколько действительных решений у квадратного уравнения.","Diskriminant","b²−4ac; kvadrat tenglamaning nechta haqiqiy yechimi borligini koʻrsatadi."],
"Exponent":["Показатель степени","Маленькое число сверху: сколько раз число умножается само на себя.","Daraja koʻrsatkichi","Yuqoridagi kichik son: son oʻziga necha marta koʻpaytirilishini bildiradi."],
"Radical":["Корень (радикал)","Знак корня, например √.","Ildiz (radikal)","Ildiz belgisi, masalan √."],
"Ratio":["Отношение","Сравнение двух величин, например 3:2.","Nisbat","Ikki miqdorni taqqoslash, masalan 3:2."],
"Proportion":["Пропорция","Утверждение, что два отношения равны.","Proporsiya","Ikki nisbat teng degan tasdiq."],
"Mean":["Среднее арифметическое","Среднее: сумма, делённая на количество.","Oʻrta arifmetik","Oʻrtacha qiymat: yigʻindi boʻlingan soniga."],
"Median":["Медиана","Среднее по положению значение упорядоченного списка.","Mediana","Tartiblangan roʻyxatning oʻrtadagi qiymati."],
"Mode":["Мода","Значение, которое встречается в списке чаще всего.","Moda","Roʻyxatda eng koʻp uchraydigan qiymat."],
"Probability":["Вероятность","Насколько вероятно событие, от 0 до 1.","Ehtimollik","Hodisa qanchalik ehtimolli, 0 dan 1 gacha."],
"Hypotenuse":["Гипотенуза","Самая длинная сторона прямоугольного треугольника, напротив угла 90°.","Gipotenuza","Toʻgʻri burchakli uchburchakning eng uzun tomoni, 90° burchak qarshisida."],
"Radian":["Радиан","Единица измерения углов; 180° = π радиан.","Radian","Burchak oʻlchov birligi; 180° = π radian."],
"Absolute value":["Модуль (абсолютная величина)","Расстояние от нуля; никогда не бывает отрицательным. |−4| = 4 и |0| = 0.","Modul (absolyut qiymat)","Noldan masofa; hech qachon manfiy boʻlmaydi. |−4| = 4 va |0| = 0."],
"Reciprocal":["Обратное число","«Перевёрнутое» число: обратное к 3 — это 1/3.","Teskari son","Sonni «agʻdarish»: 3 ning teskarisi 1/3."],
"Integer":["Целое число","Положительное, отрицательное целое число или ноль (…−2, −1, 0, 1, 2…).","Butun son","Musbat, manfiy butun son yoki nol (…−2, −1, 0, 1, 2…)."],
"Prime number":["Простое число","Целое число больше 1, у которого только два делителя: 1 и оно само.","Tub son","1 dan katta, faqat ikkita boʻluvchisi bor butun son: 1 va oʻzi."],
"Outlier":["Выброс","Значение, которое сильно отличается от остальных данных.","Chetga chiqqan qiymat","Qolgan maʼlumotlardan ancha uzoq turgan qiymat."]};
function glRows(list,l){var k=l==="ru"?0:2;return list.map(function(g){var t=GL[g[0]];
  return '<dt translate="no">'+esc(g[0])+(t?'<small class="gl-tr">'+esc(t[k])+'</small>':'')+'</dt><dd>'+esc(t?t[k+1]:g[1])+'</dd>'}).join("")}
if(typeof viewGlossary==="function"&&typeof GLOSS!=="undefined"){var _vg=viewGlossary;viewGlossary=function(a){var r=_vg.apply(this,arguments),l=ui();if(l==="en")return r;try{
  var gl=a.querySelector("#gl"),inp=a.querySelector("#gsearch");if(!gl)return r;
  function draw(list){gl.innerHTML=list.length?glRows(list,l):'<dd>'+esc(T3("No match.","Ничего не найдено.","Hech narsa topilmadi."))+'</dd>';if(typeof addSpeakers==="function")addSpeakers(a)}
  draw(GLOSS);
  if(inp){var n=inp.cloneNode(true);inp.parentNode.replaceChild(n,inp);
    n.addEventListener("input",function(){var v=this.value.toLowerCase().trim(),k=l==="ru"?0:2;
      draw(GLOSS.filter(function(g){var t=GL[g[0]]||[];return (g[0]+" "+g[1]+" "+(t[k]||"")+" "+(t[k+1]||"")).toLowerCase().indexOf(v)>-1}))})}
}catch(e){console.error("glossary:",e)}return r}}
})();
