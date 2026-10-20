/* =====================================================================
   AXIOM UNIVERSE — PYTHON · Technology system
   Variables, decisions, loops, lists, strings and functions — real
   code you can run in any free online Python editor. EN / RU / UZ.
   ===================================================================== */
(function(){var t=tri,M=QM,N=QNUM,C=QCARD;function H(en,ru,uz){return {en:en,ru:ru,uz:uz}}
function P(code){return '<pre class="code q-noTr">'+code+'</pre>'}
var WK="Wikipedia",PY="python.org",W3="W3Schools",KA="Khan Academy";
QUNITS("python",[
/* ===================================================================== 1 */
{id:"py-basics",em:"🐍",color:"#5fb3ff",icon:"code",title:t("Python Basics","Основы Python","Python asoslari"),tag:t("Variables, types, input and output, decisions and loops — the building blocks of every program.","Переменные, типы, ввод и вывод, условия и циклы — кирпичики любой программы.","Oʻzgaruvchilar, turlar, kiritish va chiqarish, shartlar va sikllar — har qanday dasturning gʻishtlari."),
 boss:t("The Syntax Serpent","Змей синтаксиса","Sintaksis iloni"),hue:205,
 lessons:[
 {id:"l1",t:t("Variables, types and operators","Переменные, типы и операторы","Oʻzgaruvchilar, turlar va operatorlar"),mins:12,h:H(
`<p><b>Python</b> is one of the most popular programming languages in the world. It is used for websites, data science, artificial intelligence, games and robots — and it reads almost like English. You can try every example below for free in an online editor such as the one on python.org or any "online Python" site.</p>
<h3>Your first program</h3>
`+P(`print("Salom, AXIOM!")
print(2 + 3)`)+`
<p><code>print()</code> shows something on the screen. Text goes inside quotes; numbers don't. This program prints <b>Salom, AXIOM!</b> and then <b>5</b>.</p>
<h3>Variables: labelled boxes</h3>
<p>A <b>variable</b> stores a value under a name. The <b>=</b> sign means "store", not "is equal to".</p>
`+P(`name = "Aziza"
age = 16
height = 1.62
likes_maths = True
print(name, "is", age)`)+`
<p>Names can contain letters, digits and underscores, can't start with a digit, and are case-sensitive: <code>Age</code> and <code>age</code> are different variables.</p>
<h3>The four basic types</h3>
<div class="fbox">int → 16        float → 1.62        str → "Aziza"        bool → True / False</div>
<p>Use <code>type(x)</code> to check. Python decides the type from the value you store.</p>
<h3>Arithmetic operators</h3>
<div class="fbox">+  −  *  /        //  floor division        %  remainder        **  power</div>
`+P(`print(17 / 5)    # 3.4
print(17 // 5)   # 3   (whole part)
print(17 % 5)    # 2   (remainder)
print(2 ** 10)   # 1024`)+`
<p>Everything after <code>#</code> is a <b>comment</b> — a note for humans that Python ignores. <code>%</code> is surprisingly useful: <code>n % 2 == 0</code> tells you whether n is even.</p>
<h3>Input from the user</h3>
`+P(`year = input("Which year were you born? ")
age = 2026 - int(year)
print("You turn", age, "this year")`)+`
<div class="eg"><div class="lab">EXAMPLE</div><code>input()</code> always gives back a <b>string</b>. "2010" is text, not a number, so we convert it with <code>int()</code> before subtracting. Without <code>int()</code>, Python stops with a <b>TypeError</b>.</div>
<h3>f-strings: neat output</h3>
`+P(`name = "Timur"
score = 92.5
print(f"{name} scored {score} points")`)+`
<div class="trap"><b>Trap.</b> <code>"5" + "3"</code> gives <code>"53"</code> — joining two strings — not 8. Convert first: <code>int("5") + int("3")</code> → 8.</div>
<div class="tip"><b>Key idea.</b> Most beginner errors are type errors: a number stored as text. When something strange happens, print the variable's <code>type()</code>.</div>
`+QCH("en","What does print(23 % 4) show?",["3","5","5.75","92"],0,"23 = 4 × 5 + 3, so the remainder is 3."),
`<p><b>Python</b> — один из самых популярных языков программирования в мире. На нём делают сайты, анализ данных, искусственный интеллект, игры и роботов, а читается он почти как английский. Любой пример ниже можно бесплатно запустить в онлайн-редакторе — например, на python.org или на любом сайте «online Python».</p>
<h3>Первая программа</h3>
`+P(`print("Salom, AXIOM!")
print(2 + 3)`)+`
<p><code>print()</code> выводит что-то на экран. Текст пишут в кавычках, числа — без. Программа выведет <b>Salom, AXIOM!</b>, а затем <b>5</b>.</p>
<h3>Переменные: подписанные коробки</h3>
<p><b>Переменная</b> хранит значение под именем. Знак <b>=</b> означает «сохранить», а не «равно».</p>
`+P(`name = "Aziza"
age = 16
height = 1.62
likes_maths = True
print(name, "is", age)`)+`
<p>Имена могут содержать буквы, цифры и подчёркивания, не могут начинаться с цифры и чувствительны к регистру: <code>Age</code> и <code>age</code> — разные переменные.</p>
<h3>Четыре базовых типа</h3>
<div class="fbox">int → 16        float → 1.62        str → "Aziza"        bool → True / False</div>
<p>Проверить тип можно через <code>type(x)</code>. Python сам определяет тип по значению.</p>
<h3>Арифметические операторы</h3>
<div class="fbox">+  −  *  /        //  целочисленное деление        %  остаток        **  степень</div>
`+P(`print(17 / 5)    # 3.4
print(17 // 5)   # 3   (целая часть)
print(17 % 5)    # 2   (остаток)
print(2 ** 10)   # 1024`)+`
<p>Всё после <code>#</code> — <b>комментарий</b>, заметка для людей, которую Python пропускает. <code>%</code> на удивление полезен: <code>n % 2 == 0</code> говорит, чётное ли n.</p>
<h3>Ввод от пользователя</h3>
`+P(`year = input("Which year were you born? ")
age = 2026 - int(year)
print("You turn", age, "this year")`)+`
<div class="eg"><div class="lab">ПРИМЕР</div><code>input()</code> всегда возвращает <b>строку</b>. «2010» — это текст, а не число, поэтому перед вычитанием переводим его через <code>int()</code>. Без <code>int()</code> Python остановится с ошибкой <b>TypeError</b>.</div>
<h3>f-строки: аккуратный вывод</h3>
`+P(`name = "Timur"
score = 92.5
print(f"{name} scored {score} points")`)+`
<div class="trap"><b>Ловушка.</b> <code>"5" + "3"</code> даёт <code>"53"</code> — склеивание строк, а не 8. Сначала преобразуй: <code>int("5") + int("3")</code> → 8.</div>
<div class="tip"><b>Главное.</b> Большинство ошибок новичков — ошибки типов: число, сохранённое как текст. Если происходит что-то странное, выведи <code>type()</code> переменной.</div>
`+QCH("ru","Что выведет print(23 % 4)?",["3","5","5.75","92"],0,"23 = 4 × 5 + 3, остаток 3."),
`<p><b>Python</b> — dunyodagi eng mashhur dasturlash tillaridan biri. Unda saytlar, maʼlumotlar tahlili, sunʼiy intellekt, oʻyinlar va robotlar yaratiladi, oʻqilishi esa deyarli ingliz tilidek. Quyidagi har bir misolni onlayn muharrirda bepul ishga tushirish mumkin — masalan, python.org da yoki istalgan «online Python» saytida.</p>
<h3>Birinchi dastur</h3>
`+P(`print("Salom, AXIOM!")
print(2 + 3)`)+`
<p><code>print()</code> ekranga nimadir chiqaradi. Matn qoʻshtirnoqda, sonlar qoʻshtirnoqsiz yoziladi. Dastur <b>Salom, AXIOM!</b> va keyin <b>5</b> ni chiqaradi.</p>
<h3>Oʻzgaruvchilar: yorliqli qutilar</h3>
<p><b>Oʻzgaruvchi</b> qiymatni nom ostida saqlaydi. <b>=</b> belgisi «teng» emas, «saqla» degani.</p>
`+P(`name = "Aziza"
age = 16
height = 1.62
likes_maths = True
print(name, "is", age)`)+`
<p>Nomlarda harf, raqam va pastki chiziq boʻlishi mumkin, raqam bilan boshlanmaydi va katta-kichik harfni farqlaydi: <code>Age</code> va <code>age</code> — har xil oʻzgaruvchilar.</p>
<h3>Toʻrt asosiy tur</h3>
<div class="fbox">int → 16        float → 1.62        str → "Aziza"        bool → True / False</div>
<p>Turni <code>type(x)</code> bilan tekshirish mumkin. Python turini saqlangan qiymatdan oʻzi aniqlaydi.</p>
<h3>Arifmetik operatorlar</h3>
<div class="fbox">+  −  *  /        //  butun boʻlish        %  qoldiq        **  daraja</div>
`+P(`print(17 / 5)    # 3.4
print(17 // 5)   # 3   (butun qismi)
print(17 % 5)    # 2   (qoldiq)
print(2 ** 10)   # 1024`)+`
<p><code>#</code> dan keyingi hamma narsa — <b>izoh</b>, odamlar uchun eslatma, Python uni oʻtkazib yuboradi. <code>%</code> juda foydali: <code>n % 2 == 0</code> n juft ekanini bildiradi.</p>
<h3>Foydalanuvchidan kiritish</h3>
`+P(`year = input("Which year were you born? ")
age = 2026 - int(year)
print("You turn", age, "this year")`)+`
<div class="eg"><div class="lab">MISOL</div><code>input()</code> doim <b>satr</b> qaytaradi. «2010» — son emas, matn, shuning uchun ayirishdan oldin uni <code>int()</code> bilan aylantiramiz. <code>int()</code> siz Python <b>TypeError</b> xatosi bilan toʻxtaydi.</div>
<h3>f-satrlar: chiroyli chiqarish</h3>
`+P(`name = "Timur"
score = 92.5
print(f"{name} scored {score} points")`)+`
<div class="trap"><b>Tuzoq.</b> <code>"5" + "3"</code> 8 emas, <code>"53"</code> beradi — satrlarni ulash. Avval aylantir: <code>int("5") + int("3")</code> → 8.</div>
<div class="tip"><b>Asosiy gʻoya.</b> Yangi boshlovchilarning koʻp xatosi — tur xatolari: matn sifatida saqlangan son. Gʻalati narsa yuz bersa, oʻzgaruvchining <code>type()</code> ini chiqar.</div>
`+QCH("uz","print(23 % 4) nimani chiqaradi?",["3","5","5.75","92"],0,"23 = 4 × 5 + 3, qoldiq 3."))},
 {id:"l2",t:t("Decisions and loops","Условия и циклы","Shartlar va sikllar"),mins:13,h:H(
`<p>Programs become powerful when they can <b>make decisions</b> and <b>repeat</b> work thousands of times without getting tired. That's what <code>if</code>, <code>for</code> and <code>while</code> do.</p>
<h3>Comparisons give True or False</h3>
<div class="fbox">==  equal        !=  not equal        &lt;  &gt;  &lt;=  &gt;=        and · or · not</div>
<h3>if / elif / else</h3>
`+P(`score = int(input("Your score: "))
if score &gt;= 90:
    print("Excellent!")
elif score &gt;= 60:
    print("Passed")
else:
    print("Let's practise more")`)+`
<p>Python checks the conditions from top to bottom and runs the <b>first</b> block that is True. The colon <code>:</code> and the <b>indentation</b> (4 spaces) show which lines belong to which block — in Python, indentation is not decoration, it is the grammar.</p>
<h3>for loops: repeat a known number of times</h3>
`+P(`for i in range(5):
    print(i)        # 0 1 2 3 4

for i in range(1, 11, 2):
    print(i)        # 1 3 5 7 9`)+`
<div class="fbox">range(stop) → 0 … stop−1        range(start, stop) → start … stop−1        range(start, stop, step)</div>
<p>The stop value is <b>never included</b>. <code>range(5)</code> gives five numbers, 0 to 4.</p>
<div class="eg"><div class="lab">EXAMPLE</div>Add up the numbers 1 to 100 (the problem young Gauss solved in his head):<br><code>total = 0</code><br><code>for n in range(1, 101):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;total = total + n</code><br><code>print(total)</code> → <b>5050</b>. The variable <code>total</code> is an <b>accumulator</b>: it grows a little each time round the loop.</div>
<h3>while loops: repeat until something changes</h3>
`+P(`password = ""
while password != "axiom":
    password = input("Password: ")
print("Welcome!")`)+`
<p>A <code>while</code> loop keeps going <b>as long as</b> its condition is True. Use it when you don't know in advance how many repeats you need. <code>break</code> leaves a loop immediately; <code>continue</code> skips to the next round.</p>
<h3>Putting it together: FizzBuzz</h3>
`+P(`for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`)+`
<p>This classic interview question checks <code>% 15</code> first — try moving it last and see what goes wrong.</p>
<div class="trap"><b>Trap.</b> <code>=</code> stores, <code>==</code> compares. <code>if x = 5:</code> is a syntax error. And a <code>while</code> loop whose condition never becomes False runs forever — make sure something inside the loop changes it.</div>
<div class="tip"><b>Key idea.</b> Before writing a loop, say in words: what repeats, what changes each time, and when it stops. Then the code almost writes itself.</div>
`+QCH("en","How many times does the loop body run in: for i in range(3, 10)?",["7","10","6","3"],0,"It runs for 3, 4, 5, 6, 7, 8, 9 — seven values (10 is not included)."),
`<p>Программы становятся мощными, когда умеют <b>принимать решения</b> и <b>повторять</b> работу тысячи раз без устали. Этим занимаются <code>if</code>, <code>for</code> и <code>while</code>.</p>
<h3>Сравнения дают True или False</h3>
<div class="fbox">==  равно        !=  не равно        &lt;  &gt;  &lt;=  &gt;=        and · or · not</div>
<h3>if / elif / else</h3>
`+P(`score = int(input("Your score: "))
if score &gt;= 90:
    print("Excellent!")
elif score &gt;= 60:
    print("Passed")
else:
    print("Let's practise more")`)+`
<p>Python проверяет условия сверху вниз и выполняет <b>первый</b> блок, где условие истинно. Двоеточие <code>:</code> и <b>отступ</b> (4 пробела) показывают, какие строки к какому блоку относятся: в Python отступ — не украшение, а грамматика.</p>
<h3>Цикл for: повторить известное число раз</h3>
`+P(`for i in range(5):
    print(i)        # 0 1 2 3 4

for i in range(1, 11, 2):
    print(i)        # 1 3 5 7 9`)+`
<div class="fbox">range(stop) → 0 … stop−1        range(start, stop) → start … stop−1        range(start, stop, step)</div>
<p>Значение stop <b>никогда не включается</b>. <code>range(5)</code> даёт пять чисел — от 0 до 4.</p>
<div class="eg"><div class="lab">ПРИМЕР</div>Сложим числа от 1 до 100 (задача, которую юный Гаусс решил в уме):<br><code>total = 0</code><br><code>for n in range(1, 101):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;total = total + n</code><br><code>print(total)</code> → <b>5050</b>. Переменная <code>total</code> — <b>накопитель</b>: она немного растёт на каждом шаге цикла.</div>
<h3>Цикл while: повторять, пока что-то не изменится</h3>
`+P(`password = ""
while password != "axiom":
    password = input("Password: ")
print("Welcome!")`)+`
<p>Цикл <code>while</code> работает, <b>пока</b> условие истинно. Используй его, когда заранее неизвестно, сколько нужно повторов. <code>break</code> сразу выходит из цикла, <code>continue</code> переходит к следующему шагу.</p>
<h3>Всё вместе: FizzBuzz</h3>
`+P(`for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`)+`
<p>В этой классической задаче с собеседований сначала проверяют <code>% 15</code> — попробуй перенести эту проверку в конец и посмотри, что сломается.</p>
<div class="trap"><b>Ловушка.</b> <code>=</code> сохраняет, <code>==</code> сравнивает. <code>if x = 5:</code> — синтаксическая ошибка. А цикл <code>while</code>, условие которого никогда не станет ложным, работает вечно: следи, чтобы внутри цикла что-то его меняло.</div>
<div class="tip"><b>Главное.</b> Прежде чем писать цикл, скажи словами: что повторяется, что меняется каждый раз и когда остановиться. Тогда код почти пишется сам.</div>
`+QCH("ru","Сколько раз выполнится тело цикла for i in range(3, 10)?",["7","10","6","3"],0,"Для 3, 4, 5, 6, 7, 8, 9 — семь значений (10 не включается)."),
`<p>Dasturlar <b>qaror qabul qila</b> olganda va ishni charchamasdan minglab marta <b>takrorlay</b> olganda kuchli boʻladi. Buni <code>if</code>, <code>for</code> va <code>while</code> bajaradi.</p>
<h3>Taqqoslashlar True yoki False beradi</h3>
<div class="fbox">==  teng        !=  teng emas        &lt;  &gt;  &lt;=  &gt;=        and · or · not</div>
<h3>if / elif / else</h3>
`+P(`score = int(input("Your score: "))
if score &gt;= 90:
    print("Excellent!")
elif score &gt;= 60:
    print("Passed")
else:
    print("Let's practise more")`)+`
<p>Python shartlarni yuqoridan pastga tekshiradi va shart True boʻlgan <b>birinchi</b> blokni bajaradi. Ikki nuqta <code>:</code> va <b>chekinish</b> (4 ta boʻsh joy) qaysi qatorlar qaysi blokka tegishli ekanini koʻrsatadi: Pythonda chekinish bezak emas, grammatika.</p>
<h3>for sikli: maʼlum marta takrorlash</h3>
`+P(`for i in range(5):
    print(i)        # 0 1 2 3 4

for i in range(1, 11, 2):
    print(i)        # 1 3 5 7 9`)+`
<div class="fbox">range(stop) → 0 … stop−1        range(start, stop) → start … stop−1        range(start, stop, step)</div>
<p>stop qiymati <b>hech qachon kirmaydi</b>. <code>range(5)</code> 0 dan 4 gacha beshta son beradi.</p>
<div class="eg"><div class="lab">MISOL</div>1 dan 100 gacha sonlarni qoʻshamiz (yosh Gauss xayolan yechgan masala):<br><code>total = 0</code><br><code>for n in range(1, 101):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;total = total + n</code><br><code>print(total)</code> → <b>5050</b>. <code>total</code> oʻzgaruvchisi — <b>jamlagich</b>: sikl har aylanganda biroz oʻsadi.</div>
<h3>while sikli: nimadir oʻzgarguncha takrorlash</h3>
`+P(`password = ""
while password != "axiom":
    password = input("Password: ")
print("Welcome!")`)+`
<p><code>while</code> sikli sharti True <b>boʻlib turguncha</b> ishlaydi. Nechta takror kerakligi oldindan nomaʼlum boʻlsa, undan foydalan. <code>break</code> sikldan darhol chiqaradi, <code>continue</code> keyingi aylanishga oʻtkazadi.</p>
<h3>Hammasi birga: FizzBuzz</h3>
`+P(`for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`)+`
<p>Bu klassik suhbat masalasida avval <code>% 15</code> tekshiriladi — uni oxiriga koʻchirib koʻr va nima buzilishini kuzat.</p>
<div class="trap"><b>Tuzoq.</b> <code>=</code> saqlaydi, <code>==</code> taqqoslaydi. <code>if x = 5:</code> — sintaksis xatosi. Sharti hech qachon False boʻlmaydigan <code>while</code> sikli esa abadiy ishlaydi: sikl ichida uni nimadir oʻzgartirishiga ishonch hosil qil.</div>
<div class="tip"><b>Asosiy gʻoya.</b> Sikl yozishdan oldin soʻz bilan ayt: nima takrorlanadi, har safar nima oʻzgaradi va qachon toʻxtaydi. Shunda kod deyarli oʻzi yoziladi.</div>
`+QCH("uz","for i in range(3, 10) siklining tanasi necha marta bajariladi?",["7","10","6","3"],0,"3, 4, 5, 6, 7, 8, 9 uchun — yettita qiymat (10 kirmaydi)."))}
 ],
 prac:[
 N(t("What does print(7 // 2) show?","Что выведет print(7 // 2)?","print(7 // 2) nimani chiqaradi?"),"3",t("Floor division keeps the whole part.","Целочисленное деление оставляет целую часть.","Butun boʻlish butun qismini qoldiradi.")),
 N(t("What does print(2 ** 5) show?","Что выведет print(2 ** 5)?","print(2 ** 5) nimani chiqaradi?"),"32",t("2 to the power 5.","2 в степени 5.","2 ning 5-darajasi.")),
 M(t("What type is the value returned by input()?","Какой тип у значения, которое возвращает input()?","input() qaytaradigan qiymat qanday turda?"),[t("str","str","str"),t("int","int","int"),t("float","float","float"),t("bool","bool","bool")],0,t("Always text — convert with int() or float().","Всегда текст — преобразуй через int() или float().","Doim matn — int() yoki float() bilan aylantir.")),
 M(t("What does print(\"4\" + \"4\") show?","Что выведет print(\"4\" + \"4\")?","print(\"4\" + \"4\") nimani chiqaradi?"),[t("44","44","44"),t("8","8","8"),t("an error","ошибку","xato"),t("4 4","4 4","4 4")],0,t("Strings are joined.","Строки склеиваются.","Satrlar ulanadi.")),
 N(t("How many numbers does range(10) produce?","Сколько чисел даёт range(10)?","range(10) nechta son beradi?"),"10",t("0 to 9.","От 0 до 9.","0 dan 9 gacha.")),
 M(t("Which line correctly checks whether x equals 5?","Какая строка правильно проверяет, равно ли x пяти?","Qaysi qator x 5 ga tengligini toʻgʻri tekshiradi?"),[t("if x == 5:","if x == 5:","if x == 5:"),t("if x = 5:","if x = 5:","if x = 5:"),t("if x === 5","if x === 5","if x === 5"),t("if (x is 5) then","if (x is 5) then","if (x is 5) then")],0,t("== compares; = stores.","== сравнивает, = сохраняет.","== taqqoslaydi, = saqlaydi."))],
 quiz:[
 N(t("What does print(29 % 6) show?","Что выведет print(29 % 6)?","print(29 % 6) nimani chiqaradi?"),"5",t("29 = 6 × 4 + 5.","29 = 6 × 4 + 5.","29 = 6 × 4 + 5.")),
 M(t("In Python, what defines which lines belong to an if block?","Что в Python определяет, какие строки относятся к блоку if?","Pythonda qaysi qatorlar if blokiga tegishli ekanini nima belgilaydi?"),[t("indentation","отступ","chekinish"),t("curly braces { }","фигурные скобки { }","jingalak qavslar { }"),t("semicolons","точки с запятой","nuqtali vergullar"),t("capital letters","заглавные буквы","bosh harflar")],0,t("4 spaces is the convention.","Обычно 4 пробела.","Odatda 4 ta boʻsh joy.")),
 N(t("total = 0; for n in range(1, 5): total = total + n. What is total?","total = 0; for n in range(1, 5): total = total + n. Чему равен total?","total = 0; for n in range(1, 5): total = total + n. total nechaga teng?"),"10",t("1 + 2 + 3 + 4 = 10.","1 + 2 + 3 + 4 = 10.","1 + 2 + 3 + 4 = 10.")),
 M(t("Which loop is best when you don't know how many repeats you need?","Какой цикл лучше, если неизвестно, сколько повторов нужно?","Nechta takror kerakligi nomaʼlum boʻlsa, qaysi sikl yaxshi?"),[t("while","while","while"),t("for i in range(10)","for i in range(10)","for i in range(10)"),t("if","if","if"),t("print","print","print")],0,t("It repeats while a condition stays True.","Повторяет, пока условие истинно.","Shart True boʻlguncha takrorlaydi.")),
 M(t("x = 7. What does this print? if x > 10: print(\"A\") elif x > 5: print(\"B\") else: print(\"C\")","x = 7. Что выведет? if x > 10: print(\"A\") elif x > 5: print(\"B\") else: print(\"C\")","x = 7. Nima chiqadi? if x > 10: print(\"A\") elif x > 5: print(\"B\") else: print(\"C\")"),[t("B","B","B"),t("A","A","A"),t("C","C","C"),t("B and C","B и C","B va C")],0,t("The first True condition is x > 5.","Первое истинное условие — x > 5.","Birinchi True shart — x > 5."))],
 cards:[C(t("print()","print()","print()"),t("Show a value on the screen","Вывести значение на экран","Qiymatni ekranga chiqarish")),C(t("int · float · str · bool","int · float · str · bool","int · float · str · bool"),t("16 · 1.62 · \"text\" · True","16 · 1.62 · \"текст\" · True","16 · 1.62 · \"matn\" · True")),C(t("// and %","// и %","// va %"),t("Floor division and remainder","Целочисленное деление и остаток","Butun boʻlish va qoldiq")),C(t("input()","input()","input()"),t("Always returns a string","Всегда возвращает строку","Doim satr qaytaradi")),C(t("range(a, b)","range(a, b)","range(a, b)"),t("a, a+1, … b−1 (b not included)","a, a+1, … b−1 (b не входит)","a, a+1, … b−1 (b kirmaydi)")),C(t("= vs ==","= и ==","= va =="),t("Store vs compare","Сохранить и сравнить","Saqlash va taqqoslash"))]},
/* ===================================================================== 2 */
{id:"py-data",em:"🧰",color:"#ffd84d",icon:"layers",title:t("Lists, Strings & Functions","Списки, строки и функции","Roʻyxatlar, satrlar va funksiyalar"),tag:t("Store many values, work with text, and package code into reusable functions.","Храни много значений, работай с текстом и упаковывай код в функции.","Koʻp qiymatni saqla, matn bilan ishla va kodni qayta ishlatiladigan funksiyalarga joyla."),
 boss:t("The Index Golem","Голем индексов","Indeks golemi"),hue:50,
 lessons:[
 {id:"l1",t:t("Lists and strings","Списки и строки","Roʻyxatlar va satrlar"),mins:12,h:H(
`<p>One variable holds one value. But a class has 30 test scores, a playlist has 200 songs, a word has many letters. A <b>list</b> stores many values in order under one name.</p>
<h3>Making a list</h3>
`+P(`scores = [78, 92, 65, 88, 95]
cities = ["Tashkent", "Samarkand", "Bukhara"]
print(len(scores))     # 5`)+`
<h3>Indexing starts at 0</h3>
<div class="fbox">scores[0] → 78        scores[1] → 92        scores[-1] → 95 (last)        scores[-2] → 88</div>
<p>The first item is at <b>index 0</b>. Negative indexes count from the end, which is a quick way to get the last item without knowing the length.</p>
<h3>Slicing</h3>
`+P(`print(scores[1:4])    # [92, 65, 88]
print(scores[:2])     # [78, 92]
print(scores[2:])     # [65, 88, 95]`)+`
<p><code>[start:stop]</code> works like <code>range</code>: the stop index is <b>not included</b>.</p>
<h3>Changing a list</h3>
`+P(`scores.append(70)       # add to the end
scores[0] = 80          # replace the first item
scores.remove(65)       # remove a value
scores.sort()           # smallest to largest
print(scores)`)+`
<h3>Looping over a list</h3>
`+P(`total = 0
for s in scores:
    total += s
print("Average:", total / len(scores))
print(max(scores), min(scores), sum(scores))`)+`
<div class="eg"><div class="lab">EXAMPLE</div>Count how many students passed (60 or more):<br><code>passed = 0</code><br><code>for s in [78, 92, 45, 88, 59]:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;if s &gt;= 60:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;passed += 1</code><br>Result: <b>3</b>. The pattern "loop + if + counter" solves a huge number of problems.</div>
<h3>Strings are sequences too</h3>
`+P(`word = "AXIOM"
print(word[0])          # A
print(word[-1])         # M
print(len(word))        # 5
print(word.lower())     # axiom
print("Salom dunyo".split())   # ['Salom', 'dunyo']
print("x" in word)      # False — capital X only`)+`
<p>You can index, slice and loop over strings exactly like lists. One difference: strings are <b>immutable</b> — you can't change a letter in place; you build a new string instead.</p>
<div class="trap"><b>Trap.</b> <code>scores[5]</code> on a 5-item list causes an <b>IndexError</b>: the valid indexes are 0–4. The last index is always <code>len(list) − 1</code>.</div>
<div class="tip"><b>Key idea.</b> Most data problems are "go through the list and keep track of something" — a total, a count, a maximum. Decide what to track before you write the loop.</div>
`+QCH("en","nums = [4, 8, 15, 16, 23, 42]. What is nums[2:4]?",["[15, 16]","[8, 15, 16]","[15, 16, 23]","[8, 15]"],0,"Indexes 2 and 3 — the stop index 4 is not included."),
`<p>Одна переменная хранит одно значение. Но в классе 30 оценок, в плейлисте 200 песен, в слове много букв. <b>Список</b> хранит много значений по порядку под одним именем.</p>
<h3>Создаём список</h3>
`+P(`scores = [78, 92, 65, 88, 95]
cities = ["Tashkent", "Samarkand", "Bukhara"]
print(len(scores))     # 5`)+`
<h3>Индексация начинается с 0</h3>
<div class="fbox">scores[0] → 78        scores[1] → 92        scores[-1] → 95 (последний)        scores[-2] → 88</div>
<p>Первый элемент имеет <b>индекс 0</b>. Отрицательные индексы считают с конца — быстрый способ взять последний элемент, не зная длины.</p>
<h3>Срезы</h3>
`+P(`print(scores[1:4])    # [92, 65, 88]
print(scores[:2])     # [78, 92]
print(scores[2:])     # [65, 88, 95]`)+`
<p><code>[start:stop]</code> работает как <code>range</code>: индекс stop <b>не включается</b>.</p>
<h3>Изменяем список</h3>
`+P(`scores.append(70)       # добавить в конец
scores[0] = 80          # заменить первый
scores.remove(65)       # удалить значение
scores.sort()           # по возрастанию
print(scores)`)+`
<h3>Перебор списка</h3>
`+P(`total = 0
for s in scores:
    total += s
print("Average:", total / len(scores))
print(max(scores), min(scores), sum(scores))`)+`
<div class="eg"><div class="lab">ПРИМЕР</div>Сколько учеников сдали (60 и больше):<br><code>passed = 0</code><br><code>for s in [78, 92, 45, 88, 59]:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;if s &gt;= 60:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;passed += 1</code><br>Результат: <b>3</b>. Схема «цикл + условие + счётчик» решает огромное число задач.</div>
<h3>Строки — тоже последовательности</h3>
`+P(`word = "AXIOM"
print(word[0])          # A
print(word[-1])         # M
print(len(word))        # 5
print(word.lower())     # axiom
print("Salom dunyo".split())   # ['Salom', 'dunyo']
print("x" in word)      # False — есть только заглавная X`)+`
<p>Строки можно индексировать, резать и перебирать точно как списки. Одно отличие: строки <b>неизменяемы</b> — нельзя заменить букву на месте, нужно собрать новую строку.</p>
<div class="trap"><b>Ловушка.</b> <code>scores[5]</code> у списка из 5 элементов даёт <b>IndexError</b>: допустимые индексы — 0–4. Последний индекс всегда <code>len(list) − 1</code>.</div>
<div class="tip"><b>Главное.</b> Большинство задач с данными — «пройди по списку и что-то отслеживай»: сумму, количество, максимум. Реши, что отслеживать, до того как писать цикл.</div>
`+QCH("ru","nums = [4, 8, 15, 16, 23, 42]. Чему равно nums[2:4]?",["[15, 16]","[8, 15, 16]","[15, 16, 23]","[8, 15]"],0,"Индексы 2 и 3 — индекс 4 не включается."),
`<p>Bitta oʻzgaruvchi bitta qiymatni saqlaydi. Lekin sinfda 30 ta baho, pleylistda 200 ta qoʻshiq, soʻzda koʻp harf bor. <b>Roʻyxat</b> koʻp qiymatni tartib bilan bitta nom ostida saqlaydi.</p>
<h3>Roʻyxat yaratish</h3>
`+P(`scores = [78, 92, 65, 88, 95]
cities = ["Tashkent", "Samarkand", "Bukhara"]
print(len(scores))     # 5`)+`
<h3>Indekslash 0 dan boshlanadi</h3>
<div class="fbox">scores[0] → 78        scores[1] → 92        scores[-1] → 95 (oxirgisi)        scores[-2] → 88</div>
<p>Birinchi element <b>0-indeksda</b>. Manfiy indekslar oxiridan sanaydi — uzunlikni bilmasdan oxirgi elementni olishning tez yoʻli.</p>
<h3>Kesmalar</h3>
`+P(`print(scores[1:4])    # [92, 65, 88]
print(scores[:2])     # [78, 92]
print(scores[2:])     # [65, 88, 95]`)+`
<p><code>[start:stop]</code> <code>range</code> kabi ishlaydi: stop indeksi <b>kirmaydi</b>.</p>
<h3>Roʻyxatni oʻzgartirish</h3>
`+P(`scores.append(70)       # oxiriga qoʻshish
scores[0] = 80          # birinchisini almashtirish
scores.remove(65)       # qiymatni oʻchirish
scores.sort()           # oʻsish tartibida
print(scores)`)+`
<h3>Roʻyxat boʻylab aylanish</h3>
`+P(`total = 0
for s in scores:
    total += s
print("Average:", total / len(scores))
print(max(scores), min(scores), sum(scores))`)+`
<div class="eg"><div class="lab">MISOL</div>Nechta oʻquvchi oʻtganini sanaymiz (60 va undan koʻp):<br><code>passed = 0</code><br><code>for s in [78, 92, 45, 88, 59]:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;if s &gt;= 60:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;passed += 1</code><br>Natija: <b>3</b>. «Sikl + shart + hisoblagich» sxemasi juda koʻp masalani yechadi.</div>
<h3>Satrlar ham ketma-ketlik</h3>
`+P(`word = "AXIOM"
print(word[0])          # A
print(word[-1])         # M
print(len(word))        # 5
print(word.lower())     # axiom
print("Salom dunyo".split())   # ['Salom', 'dunyo']
print("x" in word)      # False — faqat katta X bor`)+`
<p>Satrlarni xuddi roʻyxatlar kabi indekslash, kesish va aylanib chiqish mumkin. Bitta farq: satrlar <b>oʻzgarmas</b> — harfni joyida almashtirib boʻlmaydi, yangi satr tuziladi.</p>
<div class="trap"><b>Tuzoq.</b> 5 elementli roʻyxatda <code>scores[5]</code> <b>IndexError</b> beradi: toʻgʻri indekslar 0–4. Oxirgi indeks doim <code>len(list) − 1</code>.</div>
<div class="tip"><b>Asosiy gʻoya.</b> Maʼlumotlar bilan bogʻliq masalalarning koʻpi — «roʻyxat boʻylab yur va nimanidir kuzat»: yigʻindi, son, maksimum. Sikl yozishdan oldin nimani kuzatishni hal qil.</div>
`+QCH("uz","nums = [4, 8, 15, 16, 23, 42]. nums[2:4] nimaga teng?",["[15, 16]","[8, 15, 16]","[15, 16, 23]","[8, 15]"],0,"2- va 3-indekslar — 4-indeks kirmaydi."))},
 {id:"l2",t:t("Functions: reusable code","Функции: код для многократного использования","Funksiyalar: qayta ishlatiladigan kod"),mins:12,h:H(
`<p>You already use functions: <code>print()</code>, <code>len()</code>, <code>input()</code>. Now you'll write your own. A <b>function</b> is a named block of code that does one job — write it once, use it everywhere.</p>
<h3>Defining and calling</h3>
`+P(`def greet(name):
    print(f"Salom, {name}!")

greet("Dilnoza")
greet("Bekzod")`)+`
<p><code>def</code> starts the definition; <code>name</code> is a <b>parameter</b> — a placeholder. When you call <code>greet("Dilnoza")</code>, the <b>argument</b> "Dilnoza" goes into it.</p>
<h3>return gives a value back</h3>
`+P(`def area(width, height):
    return width * height

a = area(4, 5)
print(a)             # 20
print(area(3, 3) + 1) # 10`)+`
<p><code>print</code> only shows a value on the screen. <code>return</code> hands the value back to the code that called the function, so you can store it, add to it or pass it on. A function stops as soon as it reaches <code>return</code>.</p>
<h3>A function that uses a list</h3>
`+P(`def average(nums):
    if len(nums) == 0:
        return 0
    return sum(nums) / len(nums)

print(average([80, 90, 100]))   # 90.0`)+`
<div class="eg"><div class="lab">EXAMPLE</div>Write <code>is_even(n)</code> that returns True or False:<br><code>def is_even(n):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;return n % 2 == 0</code><br><code>is_even(10)</code> → True, <code>is_even(7)</code> → False. The comparison itself is already True or False, so we can return it directly.</div>
<h3>Default values and scope</h3>
`+P(`def power(base, exp=2):
    return base ** exp

print(power(5))      # 25
print(power(2, 10))  # 1024`)+`
<p>Variables created <b>inside</b> a function are <b>local</b>: they exist only while the function runs and can't be seen outside. This keeps functions independent, like sealed boxes.</p>
<h3>Why functions matter</h3>
<ul><li><b>Decomposition</b> — break a big problem into small named steps: <code>read_scores()</code>, <code>average()</code>, <code>print_report()</code>.</li><li><b>No repetition</b> — fix a bug once, not in ten copies.</li><li><b>Testing</b> — check each function on its own: <code>average([2, 4])</code> should be 3.</li></ul>
<div class="trap"><b>Trap.</b> A function that <code>print</code>s but doesn't <code>return</code> gives back <code>None</code>. <code>x = greet("Ali")</code> stores None in x. If you need the result later, use <code>return</code>.</div>
<div class="tip"><b>Key idea.</b> A good function has a clear name that says what it does (a verb), takes what it needs as parameters, and returns one result. If you can't name it, it's probably doing two jobs.</div>
`+QCH("en","def f(x): return x * 3. What is f(f(2))?",["18","6","12","9"],0,"f(2) = 6, then f(6) = 18."),
`<p>Ты уже пользуешься функциями: <code>print()</code>, <code>len()</code>, <code>input()</code>. Теперь напишешь свои. <b>Функция</b> — именованный блок кода, который делает одну работу: написал один раз — используешь везде.</p>
<h3>Определение и вызов</h3>
`+P(`def greet(name):
    print(f"Salom, {name}!")

greet("Dilnoza")
greet("Bekzod")`)+`
<p><code>def</code> начинает определение; <code>name</code> — <b>параметр</b>, место для значения. При вызове <code>greet("Dilnoza")</code> туда попадает <b>аргумент</b> "Dilnoza".</p>
<h3>return возвращает значение</h3>
`+P(`def area(width, height):
    return width * height

a = area(4, 5)
print(a)             # 20
print(area(3, 3) + 1) # 10`)+`
<p><code>print</code> только показывает значение на экране. <code>return</code> отдаёт значение тому коду, который вызвал функцию, — его можно сохранить, прибавить к чему-то или передать дальше. Функция останавливается, как только доходит до <code>return</code>.</p>
<h3>Функция, работающая со списком</h3>
`+P(`def average(nums):
    if len(nums) == 0:
        return 0
    return sum(nums) / len(nums)

print(average([80, 90, 100]))   # 90.0`)+`
<div class="eg"><div class="lab">ПРИМЕР</div>Напиши <code>is_even(n)</code>, возвращающую True или False:<br><code>def is_even(n):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;return n % 2 == 0</code><br><code>is_even(10)</code> → True, <code>is_even(7)</code> → False. Сравнение само по себе уже True или False, поэтому его можно сразу вернуть.</div>
<h3>Значения по умолчанию и область видимости</h3>
`+P(`def power(base, exp=2):
    return base ** exp

print(power(5))      # 25
print(power(2, 10))  # 1024`)+`
<p>Переменные, созданные <b>внутри</b> функции, — <b>локальные</b>: они существуют, только пока функция работает, и не видны снаружи. Так функции остаются независимыми, как запечатанные коробки.</p>
<h3>Зачем нужны функции</h3>
<ul><li><b>Декомпозиция</b> — разбей большую задачу на маленькие шаги с именами: <code>read_scores()</code>, <code>average()</code>, <code>print_report()</code>.</li><li><b>Без повторов</b> — исправляешь ошибку один раз, а не в десяти копиях.</li><li><b>Тестирование</b> — проверяй каждую функцию отдельно: <code>average([2, 4])</code> должно быть 3.</li></ul>
<div class="trap"><b>Ловушка.</b> Функция, которая делает <code>print</code>, но не <code>return</code>, возвращает <code>None</code>. <code>x = greet("Ali")</code> сохранит в x значение None. Если результат нужен дальше — используй <code>return</code>.</div>
<div class="tip"><b>Главное.</b> У хорошей функции понятное имя-глагол, говорящее, что она делает; она получает нужное через параметры и возвращает один результат. Если не можешь придумать имя — скорее всего, она делает две работы.</div>
`+QCH("ru","def f(x): return x * 3. Чему равно f(f(2))?",["18","6","12","9"],0,"f(2) = 6, затем f(6) = 18."),
`<p>Sen allaqachon funksiyalardan foydalanasan: <code>print()</code>, <code>len()</code>, <code>input()</code>. Endi oʻzingnikini yozasan. <b>Funksiya</b> — bitta ishni bajaradigan nomli kod bloki: bir marta yoz — hamma joyda ishlat.</p>
<h3>Aniqlash va chaqirish</h3>
`+P(`def greet(name):
    print(f"Salom, {name}!")

greet("Dilnoza")
greet("Bekzod")`)+`
<p><code>def</code> taʼrifni boshlaydi; <code>name</code> — <b>parametr</b>, qiymat uchun joy. <code>greet("Dilnoza")</code> chaqirilganda unga "Dilnoza" <b>argumenti</b> tushadi.</p>
<h3>return qiymatni qaytaradi</h3>
`+P(`def area(width, height):
    return width * height

a = area(4, 5)
print(a)             # 20
print(area(3, 3) + 1) # 10`)+`
<p><code>print</code> qiymatni faqat ekranga chiqaradi. <code>return</code> qiymatni funksiyani chaqirgan kodga qaytaradi — uni saqlash, biror narsaga qoʻshish yoki uzatish mumkin. Funksiya <code>return</code> ga yetishi bilan toʻxtaydi.</p>
<h3>Roʻyxat bilan ishlaydigan funksiya</h3>
`+P(`def average(nums):
    if len(nums) == 0:
        return 0
    return sum(nums) / len(nums)

print(average([80, 90, 100]))   # 90.0`)+`
<div class="eg"><div class="lab">MISOL</div>True yoki False qaytaradigan <code>is_even(n)</code> yoz:<br><code>def is_even(n):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;return n % 2 == 0</code><br><code>is_even(10)</code> → True, <code>is_even(7)</code> → False. Taqqoslashning oʻzi True yoki False, shuning uchun uni toʻgʻridan-toʻgʻri qaytarish mumkin.</div>
<h3>Standart qiymatlar va koʻrinish sohasi</h3>
`+P(`def power(base, exp=2):
    return base ** exp

print(power(5))      # 25
print(power(2, 10))  # 1024`)+`
<p>Funksiya <b>ichida</b> yaratilgan oʻzgaruvchilar <b>lokal</b>: ular faqat funksiya ishlayotganda mavjud va tashqaridan koʻrinmaydi. Shunday qilib funksiyalar muhrlangan qutilardek mustaqil qoladi.</p>
<h3>Funksiyalar nega muhim</h3>
<ul><li><b>Dekompozitsiya</b> — katta masalani nomli kichik qadamlarga ajrat: <code>read_scores()</code>, <code>average()</code>, <code>print_report()</code>.</li><li><b>Takrorsiz</b> — xatoni oʻnta nusxada emas, bir marta tuzatasan.</li><li><b>Sinash</b> — har bir funksiyani alohida tekshir: <code>average([2, 4])</code> 3 boʻlishi kerak.</li></ul>
<div class="trap"><b>Tuzoq.</b> <code>print</code> qiladigan, lekin <code>return</code> qilmaydigan funksiya <code>None</code> qaytaradi. <code>x = greet("Ali")</code> x ga None ni saqlaydi. Natija keyin kerak boʻlsa, <code>return</code> ishlat.</div>
<div class="tip"><b>Asosiy gʻoya.</b> Yaxshi funksiyaning nima qilishini aytadigan aniq nomi (feʼl) bor, keraklisini parametr orqali oladi va bitta natija qaytaradi. Nom topa olmasang, ehtimol u ikki ish qilyapti.</div>
`+QCH("uz","def f(x): return x * 3. f(f(2)) nimaga teng?",["18","6","12","9"],0,"f(2) = 6, keyin f(6) = 18."))}
 ],
 prac:[
 N(t("colors = [\"red\", \"green\", \"blue\"]. What is the index of \"blue\"?","colors = [\"red\", \"green\", \"blue\"]. Какой индекс у \"blue\"?","colors = [\"red\", \"green\", \"blue\"]. \"blue\" ning indeksi qancha?"),"2",t("Counting from 0: red 0, green 1, blue 2.","С нуля: red 0, green 1, blue 2.","0 dan: red 0, green 1, blue 2.")),
 M(t("nums = [3, 6, 9]. What is nums[-1]?","nums = [3, 6, 9]. Чему равно nums[-1]?","nums = [3, 6, 9]. nums[-1] nimaga teng?"),[t("9","9","9"),t("3","3","3"),t("an error","ошибка","xato"),t("-1","-1","-1")],0,t("-1 is the last item.","-1 — последний элемент.","-1 — oxirgi element.")),
 N(t("What does len(\"Samarkand\") return?","Что вернёт len(\"Samarkand\")?","len(\"Samarkand\") nimani qaytaradi?"),"9",t("S-a-m-a-r-k-a-n-d: 9 letters.","9 букв.","9 ta harf.")),
 M(t("Which adds 7 to the end of list a?","Как добавить 7 в конец списка a?","a roʻyxati oxiriga 7 ni qanday qoʻshish mumkin?"),[t("a.append(7)","a.append(7)","a.append(7)"),t("a.add(7)","a.add(7)","a.add(7)"),t("a + 7","a + 7","a + 7"),t("append(a, 7)","append(a, 7)","append(a, 7)")],0,t("append is a list method.","append — метод списка.","append — roʻyxat metodi.")),
 M(t("A function without a return statement returns…","Функция без return возвращает…","return siz funksiya … qaytaradi"),[t("None","None","None"),t("0","0","0"),t("an error","ошибку","xato"),t("its last print","последний print","oxirgi print")],0,t("None means 'no value'.","None — «нет значения».","None — «qiymat yoʻq».")),
 N(t("def sq(n): return n * n. What is sq(7)?","def sq(n): return n * n. Чему равно sq(7)?","def sq(n): return n * n. sq(7) nimaga teng?"),"49",t("7 × 7.","7 × 7.","7 × 7."))],
 quiz:[
 M(t("a = [10, 20, 30, 40, 50]. What is a[1:3]?","a = [10, 20, 30, 40, 50]. Чему равно a[1:3]?","a = [10, 20, 30, 40, 50]. a[1:3] nimaga teng?"),[t("[20, 30]","[20, 30]","[20, 30]"),t("[10, 20, 30]","[10, 20, 30]","[10, 20, 30]"),t("[20, 30, 40]","[20, 30, 40]","[20, 30, 40]"),t("[30]","[30]","[30]")],0,t("Indexes 1 and 2.","Индексы 1 и 2.","1- va 2-indekslar.")),
 N(t("sum([4, 5, 6]) / len([4, 5, 6]) = ?","sum([4, 5, 6]) / len([4, 5, 6]) = ?","sum([4, 5, 6]) / len([4, 5, 6]) = ?"),"5",t("15 ÷ 3 = 5.0.","15 ÷ 3 = 5.0.","15 ÷ 3 = 5.0.")),
 M(t("What is the difference between print and return?","Чем print отличается от return?","print va return farqi nimada?"),[t("print shows; return gives the value back to the caller","print показывает; return отдаёт значение вызывающему коду","print koʻrsatadi; return qiymatni chaqiruvchiga qaytaradi"),t("They are the same","Ничем","Farqi yoʻq"),t("return shows on screen","return выводит на экран","return ekranga chiqaradi"),t("print ends the program","print завершает программу","print dasturni tugatadi")],0,t("Use return when the result is needed later.","return — когда результат нужен дальше.","Natija keyin kerak boʻlsa, return.")),
 M(t("A 4-item list. Which index causes IndexError?","Список из 4 элементов. Какой индекс вызовет IndexError?","4 elementli roʻyxat. Qaysi indeks IndexError beradi?"),[t("4","4","4"),t("3","3","3"),t("0","0","0"),t("-1","-1","-1")],0,t("Valid indexes are 0–3.","Допустимые индексы 0–3.","Toʻgʻri indekslar 0–3.")),
 M(t("\"hello\".upper() returns…","\"hello\".upper() возвращает…","\"hello\".upper() … qaytaradi"),[t("\"HELLO\"","\"HELLO\"","\"HELLO\""),t("\"Hello\"","\"Hello\"","\"Hello\""),t("\"hello\"","\"hello\"","\"hello\""),t("5","5","5")],0,t("All letters become capitals.","Все буквы заглавные.","Barcha harflar katta.")),
 ],
 cards:[C(t("List","Список","Roʻyxat"),t("[78, 92, 65] — many values, in order","[78, 92, 65] — много значений по порядку","[78, 92, 65] — tartibli koʻp qiymat")),C(t("Index 0","Индекс 0","0-indeks"),t("First item; −1 is the last","Первый элемент; −1 — последний","Birinchi element; −1 — oxirgisi")),C(t("Slice a[1:3]","Срез a[1:3]","Kesma a[1:3]"),t("Items at 1 and 2 (stop not included)","Элементы 1 и 2 (stop не входит)","1 va 2 elementlar (stop kirmaydi)")),C(t("def","def","def"),t("Define a function","Определить функцию","Funksiya aniqlash")),C(t("return","return","return"),t("Send a value back to the caller","Вернуть значение вызвавшему коду","Qiymatni chaqiruvchiga qaytarish")),C(t("Local variable","Локальная переменная","Lokal oʻzgaruvchi"),t("Exists only inside its function","Существует только внутри функции","Faqat funksiya ichida mavjud"))]}
]);
QLINKS("py-basics",[QL_("a",t("The official Python tutorial","Официальный учебник Python","Pythonning rasmiy qoʻllanmasi"),PY,"https://docs.python.org/3/tutorial/"),QL_("p",t("W3Schools Python (try it yourself)","W3Schools Python (с примерами)","W3Schools Python (oʻzing sinab koʻr)"),W3,"https://www.w3schools.com/python/"),QL_("a",t("Python (programming language)","Python (язык программирования)","Python (dasturlash tili)"),WK,"https://en.wikipedia.org/wiki/Python_(programming_language)"),QL_("v",t("Video: Python for beginners","Видео: Python для начинающих","Video: yangi boshlovchilar uchun Python"),"YouTube",ytSearch("python for beginners full course"))]);
QLINKS("py-data",[QL_("a",t("Python docs: data structures","Документация Python: структуры данных","Python hujjatlari: maʼlumot tuzilmalari"),PY,"https://docs.python.org/3/tutorial/datastructures.html"),QL_("a",t("Python docs: defining functions","Документация Python: функции","Python hujjatlari: funksiyalar"),PY,"https://docs.python.org/3/tutorial/controlflow.html#defining-functions"),QL_("p",t("Khan Academy: Computing","Khan Academy: информатика","Khan Academy: informatika"),KA,"https://www.khanacademy.org/computing"),QL_("v",t("Video: Python lists and functions","Видео: списки и функции Python","Video: Python roʻyxatlari va funksiyalari"),"YouTube",ytSearch("python lists and functions tutorial beginners"))]);
})();
