/* =====================================================================
   PYTHON · Unit 3 "Dictionaries, Errors & Files" — two new lessons.
   Every program's output was checked by running it. English and Russian
   in full; Uzbek gets a native summary box (AXHU).
   ===================================================================== */
(function(){var t=tri,M=QM,C=QCARD;
function P(c){return '<pre class="code q-noTr">'+c.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+'</pre>'}
function O(c){return '<pre class="code q-noTr py-out">'+c.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+'</pre>'}
function q(en,ru,uz,ch,a,s){return M(t(en,ru,uz),ch.map(function(c){return t(c[0],c[1],c[2])}),a,t(s[0],s[1],s[2]))}
QRAW.python.push({id:"py-files",em:"🗂️",color:"#7ee0b5",icon:"code",title:t("Dictionaries, Errors & Files","Словари, ошибки и файлы","Lugʻatlar, xatolar va fayllar"),
 tag:t("Store data by name, count things, handle mistakes gracefully and read and write real files — then build a small grade report.","Храни данные по имени, считай, спокойно обрабатывай ошибки, читай и записывай файлы — и собери небольшой отчёт об оценках.","Maʼlumotni nom bilan saqla, sanoq qil, xatolarni toʻgʻri ushla, fayllarni oʻqi va yoz — soʻng kichik baholar hisobotini yarat."),
 boss:t("The KeyError Kraken","Кракен KeyError","KeyError krakeni"),hue:160,lessons:[],
 prac:[
  q("What does this print?  d = {\"a\": 1}; print(d.get(\"b\", 0))","Что выведет?  d = {\"a\": 1}; print(d.get(\"b\", 0))","Nima chiqadi?  d = {\"a\": 1}; print(d.get(\"b\", 0))",[["0","0","0"],["None","None","None"],["KeyError","KeyError","KeyError"],["1","1","1"]],0,["get returns the default (0) when the key is missing.","get возвращает значение по умолчанию (0), если ключа нет.","Kalit boʻlmasa, get standart qiymatni (0) qaytaradi."]),
  q("Which line counts how many times each word appears?","Какая строка считает, сколько раз встречается каждое слово?","Qaysi qator har bir soʻz necha marta uchrashini sanaydi?",[["counts[w] = counts.get(w, 0) + 1","counts[w] = counts.get(w, 0) + 1","counts[w] = counts.get(w, 0) + 1"],["counts[w] = counts[w] + 1","counts[w] = counts[w] + 1","counts[w] = counts[w] + 1"],["counts.append(w)","counts.append(w)","counts.append(w)"],["counts = w + 1","counts = w + 1","counts = w + 1"]],0,["The second option raises KeyError the first time a word appears.","Второй вариант вызовет KeyError при первом появлении слова.","Ikkinchi variant soʻz birinchi marta uchraganda KeyError beradi."]),
  q("int(\"4.5\") raises which error?","Какую ошибку вызывает int(\"4.5\")?","int(\"4.5\") qaysi xatoni beradi?",[["ValueError","ValueError","ValueError"],["TypeError","TypeError","TypeError"],["KeyError","KeyError","KeyError"],["No error: it gives 4","Никакой: получится 4","Xato yoʻq: 4 chiqadi"]],0,["The text is a string, but not one that int() can turn into a whole number.","Это строка, но int() не может превратить её в целое число.","Bu satr, lekin int() uni butun songa aylantira olmaydi."]),
  q("Why use  with open(...) as f:  instead of just f = open(...)?","Зачем писать  with open(...) as f:  вместо f = open(...)?","Nega f = open(...) oʻrniga  with open(...) as f:  yoziladi?",[["The file is closed automatically, even if an error happens","Файл закроется автоматически, даже при ошибке","Xato boʻlsa ham fayl avtomatik yopiladi"],["It makes the file smaller","Файл становится меньше","Fayl kichrayadi"],["It is the only way to read text","Это единственный способ читать текст","Matnni oʻqishning yagona yoʻli"],["It deletes the file afterwards","Потом файл удаляется","Keyin fayl oʻchiriladi"]],0,["A with block always closes the file at its end.","Блок with всегда закрывает файл в конце.","with bloki oxirida faylni doim yopadi."])],
 quiz:[
  q("ages = {\"Ali\": 15}; ages[\"Ali\"] = 16. What is ages now?","ages = {\"Ali\": 15}; ages[\"Ali\"] = 16. Что теперь в ages?","ages = {\"Ali\": 15}; ages[\"Ali\"] = 16. Endi ages qanday?",[["{'Ali': 16}","{'Ali': 16}","{'Ali': 16}"],["{'Ali': 15, 'Ali': 16}","{'Ali': 15, 'Ali': 16}","{'Ali': 15, 'Ali': 16}"],["{'Ali': 31}","{'Ali': 31}","{'Ali': 31}"],["an error","ошибка","xato"]],0,["Keys are unique: assigning to an existing key replaces its value.","Ключи уникальны: присваивание существующему ключу заменяет значение.","Kalitlar takrorlanmaydi: mavjud kalitga berish qiymatni almashtiradi."]),
  q("Which can NOT be a dictionary key?","Что НЕ может быть ключом словаря?","Qaysi biri lugʻat kaliti boʻla OLMAYDI?",[["a list, such as [1, 2]","список, например [1, 2]","roʻyxat, masalan [1, 2]"],["a string","строка","satr"],["a whole number","целое число","butun son"],["a tuple, such as (1, 2)","кортеж, например (1, 2)","kortej, masalan (1, 2)"]],0,["Keys must be unchangeable (hashable); lists can change.","Ключи должны быть неизменяемыми (хешируемыми); список можно менять.","Kalitlar oʻzgarmas boʻlishi kerak; roʻyxat oʻzgaradi."]),
  q("What does  for k, v in d.items():  give you each time?","Что даёт  for k, v in d.items():  на каждом шаге?","for k, v in d.items():  har safar nima beradi?",[["one key and its value","один ключ и его значение","bitta kalit va uning qiymati"],["only the values","только значения","faqat qiymatlar"],["the index and the key","индекс и ключ","indeks va kalit"],["the whole dictionary","весь словарь","butun lugʻat"]],0,["items() gives (key, value) pairs.","items() даёт пары (ключ, значение).","items() (kalit, qiymat) juftlarini beradi."]),
  q("In try / except ValueError, when does the except block run?","Когда выполняется блок except в try / except ValueError?","try / except ValueError da except bloki qachon ishlaydi?",[["Only if a ValueError happens inside try","Только если внутри try возникла ValueError","Faqat try ichida ValueError boʻlsa"],["Always, after try","Всегда после try","Har doim, try dan keyin"],["Never","Никогда","Hech qachon"],["Only if there is no error","Только если ошибки нет","Faqat xato boʻlmasa"]],0,["except catches only the named error type.","except ловит только указанный тип ошибки.","except faqat koʻrsatilgan xato turini ushlaydi."]),
  q("Opening a file with mode \"w\" does what to an existing file?","Что делает режим \"w\" с существующим файлом?","\"w\" rejimi mavjud fayl bilan nima qiladi?",[["Erases it and starts empty","Стирает его и начинает с пустого","Uni oʻchirib, boʻsh holdan boshlaydi"],["Adds to the end","Дописывает в конец","Oxiriga qoʻshadi"],["Only reads it","Только читает","Faqat oʻqiydi"],["Makes a copy","Делает копию","Nusxa yaratadi"]],0,["Use \"a\" (append) to add to the end instead.","Чтобы дописывать в конец, используй \"a\" (append).","Oxiriga qoʻshish uchun \"a\" (append) dan foydalan."])],
 cards:[C(t("Dictionary","Словарь","Lugʻat"),t("Pairs of key → value, e.g. {\"Aziza\": 16}; look up by key, not by position","Пары ключ → значение, например {\"Aziza\": 16}; поиск по ключу, а не по позиции","Kalit → qiymat juftlari, masalan {\"Aziza\": 16}; joy boʻyicha emas, kalit boʻyicha topiladi")),
  C(t("d.get(key, default)","d.get(ключ, по_умолчанию)","d.get(kalit, standart)"),t("Value for key, or the default if the key is missing — no KeyError","Значение по ключу или значение по умолчанию, если ключа нет, — без KeyError","Kalit qiymati yoki kalit boʻlmasa standart qiymat — KeyError siz")),
  C(t("try / except","try / except","try / except"),t("Run risky code in try; handle a named error in except instead of crashing","Рискованный код — в try; указанная ошибка обрабатывается в except, а не роняет программу","Xavfli kod try ichida; nomlangan xato except da ushlanadi, dastur toʻxtamaydi")),
  C(t("with open(...) as f","with open(...) as f","with open(...) as f"),t("Opens a file and always closes it; modes \"r\" read, \"w\" write (erase), \"a\" append","Открывает файл и всегда закрывает его; режимы \"r\" чтение, \"w\" запись (стирает), \"a\" дописывание","Faylni ochadi va doim yopadi; \"r\" oʻqish, \"w\" yozish (oʻchiradi), \"a\" qoʻshish"))]});
QLINKS("py-files",[QL_("a",t("Python docs: dictionaries","Документация Python: словари","Python hujjatlari: lugʻatlar"),"python.org","https://docs.python.org/3/tutorial/datastructures.html#dictionaries"),QL_("a",t("Python docs: errors and exceptions","Документация Python: ошибки и исключения","Python hujjatlari: xatolar va istisnolar"),"python.org","https://docs.python.org/3/tutorial/errors.html"),QL_("a",t("Python docs: reading and writing files","Документация Python: чтение и запись файлов","Python hujjatlari: fayllarni oʻqish va yozish"),"python.org","https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files")]);

AXLESSON("python","py-files",{id:"l1",t:t("Dictionaries: data with names","Словари: данные с именами","Lugʻatlar: nomli maʼlumotlar"),mins:25,h:AXHU(
`<p>A list keeps things in order and finds them by position: item 0, item 1, item 2. But much real data is better found by <b>name</b>: a student's age, a word's translation, a product's price. For that Python has the <b>dictionary</b> — probably the data structure you will use most after the list.</p>
<h3>Making and reading a dictionary</h3>
<p>A dictionary stores <b>key → value</b> pairs inside curly brackets. You look a value up by its key, in square brackets:</p>
${P(`ages = {"Aziza": 16, "Timur": 17, "Lola": 15}
print(ages["Timur"])`)}
${O(`17`)}
<p>Think of a real dictionary: you don't read it from page 1; you jump straight to the word you want. Python does the same, and it stays fast even with millions of entries.</p>
<h3>Adding and changing</h3>
<p>Assigning to a key adds it if it's new and replaces the value if it already exists. Keys are always unique.</p>
${P(`ages["Bekzod"] = 16   # new key: added
ages["Lola"] = 16     # existing key: value replaced
print(len(ages))
print(ages)`)}
${O(`4
{'Aziza': 16, 'Timur': 17, 'Lola': 16, 'Bekzod': 16}`)}
<h3>Asking safely: in and get()</h3>
<p>Looking up a key that isn't there stops the program with a <b>KeyError</b>. Two tools avoid that:</p>
${P(`print("Aziza" in ages)          # is the key there?
print(ages.get("Dilnoza"))      # missing → None
print(ages.get("Dilnoza", 0))   # missing → the default you give`)}
${O(`True
None
0`)}
${QCH("en","d = {\"x\": 5}. Which expression does NOT crash?",["d.get(\"y\", 0)","d[\"y\"]","d[\"y\"] + 1","print(d[\"y\"])"],0,"get returns the default when the key is missing; square brackets raise KeyError.")}
<h3>Looping over a dictionary</h3>
<p><code>.items()</code> gives each key together with its value. (<code>.keys()</code> gives only keys, <code>.values()</code> only values.)</p>
${P(`for name, age in ages.items():
    print(name, "is", age)`)}
${O(`Aziza is 16
Timur is 17
Lola is 16
Bekzod is 16`)}
<p>Since Python 3.7, a dictionary remembers the order in which keys were added, so loops go in that order.</p>
<h3>The counting pattern</h3>
<p>One of the most useful patterns in all of programming: count how often each thing appears.</p>
${P(`text = "to be or not to be"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)`)}
${O(`{'to': 2, 'be': 2, 'or': 1, 'not': 1}`)}
${AXEG("WORKED EXAMPLE · TRACE THE COUNTING LOOP","word = \"to\": counts.get(\"to\", 0) is 0 → counts[\"to\"] = 1.<br>word = \"be\": not there yet → counts[\"be\"] = 1.<br>word = \"or\" → 1; word = \"not\" → 1.<br>word = \"to\" again: get gives 1 → counts[\"to\"] = <b>2</b>.<br>word = \"be\" again → counts[\"be\"] = <b>2</b>.<br>The <b>get(word, 0)</b> is the key idea: it means \"how many so far, or 0 if this is the first time\".")}
<p>To find the most common word, ask <code>max</code> to compare keys by their values:</p>
${P(`best = max(counts, key=counts.get)
print(best, counts[best])`)}
${O(`to 2`)}
<p>("to" and "be" both appear twice; <code>max</code> returns the first one it meets.) The same pattern counts votes, letters in a word, answers in a survey or visits to a web page.</p>
<h3>Values can be anything — even lists</h3>
${P(`grades = {"Aziza": [85, 92, 78], "Timur": [70, 88, 95]}
for name, marks in grades.items():
    avg = sum(marks) / len(marks)
    print(f"{name}: {avg:.1f}")`)}
${O(`Aziza: 85.0
Timur: 84.3`)}
<p>Keys, however, must be values that cannot change — strings, numbers or tuples. A list cannot be a key:</p>
${P(`d = {[1, 2]: "x"}`)}
${O(`TypeError: unhashable type: 'list'`)}
${AXTAB(["You need…","Use","Example"],[["items in order, found by position","list","marks = [85, 92, 78]"],["values found by a name","dictionary","ages[\"Aziza\"]"],["unique items, order not needed","set","set(\"mississippi\") → 4 letters"],["a fixed group that won't change","tuple","point = (3, 4)"]],"Choosing a data structure")}
<h3>Mini project: a pocket translator</h3>
${P(`en_uz = {"water": "suv", "book": "kitob", "sun": "quyosh"}
word = input("English word: ").strip().lower()
if word in en_uz:
    print(word, "→", en_uz[word])
else:
    print("Not in the dictionary yet.")`)}
<p>Notice <code>.strip().lower()</code>: it removes extra spaces and capital letters, so "  Water " still matches. Try extending it: let the user add a new word when it is missing, or build the reverse dictionary (Uzbek → English) with a loop:</p>
${P(`uz_en = {}
for en, uz in en_uz.items():
    uz_en[uz] = en
print(uz_en)`)}
${O(`{'suv': 'water', 'kitob': 'book', 'quyosh': 'sun'}`)}
<h3>Practice with solutions</h3>
<ol><li><b>Count the letters</b> in "banana". <i>Solution:</i> the counting pattern with <code>for ch in "banana"</code> gives <code>{'b': 1, 'a': 3, 'n': 2}</code>.</li><li><b>Phone book.</b> Store three names and numbers; ask for a name and print the number, or "unknown" if missing. <i>Hint:</i> <code>book.get(name, "unknown")</code>.</li><li><b>Sort by count.</b> Print the words of <code>counts</code> from most to least common. <i>Solution:</i> <code>sorted(counts.items(), key=lambda p: p[1], reverse=True)</code>.</li></ol>
${QCH("en","After  d = {}  and  d[\"a\"] = d.get(\"a\", 0) + 1  run three times, what is d?",["{'a': 3}","{'a': 1}","{'a': 0}","KeyError"],0,"Each run adds 1 to the previous count: 1, 2, 3.")}
<h3>Mistakes that cost marks</h3>
<ul><li>Using a missing key with square brackets. Use <code>in</code> or <code>.get()</code> first.</li><li>Expecting duplicate keys. Assigning to an existing key replaces the old value.</li><li>Looping with <code>for x in d:</code> and expecting values — that loop gives <b>keys</b>. Use <code>.items()</code> for both.</li><li>Using a list as a key. Use a tuple instead.</li></ul>
<h3>Summary</h3>
<ul><li>A dictionary maps keys to values: <code>{"Aziza": 16}</code>; look up with <code>d[key]</code>.</li><li>Assigning adds a new key or replaces an existing value; keys are unique and must be unchangeable.</li><li><code>key in d</code> and <code>d.get(key, default)</code> avoid KeyError.</li><li><code>.items()</code> loops over key–value pairs.</li><li>The counting pattern: <code>counts[x] = counts.get(x, 0) + 1</code>.</li></ul>`,
`<p>Список хранит элементы по порядку и находит их по позиции: элемент 0, элемент 1, элемент 2. Но многие реальные данные удобнее искать по <b>имени</b>: возраст ученика, перевод слова, цену товара. Для этого в Python есть <b>словарь</b> — пожалуй, самая используемая структура данных после списка.</p>
<h3>Создаём и читаем словарь</h3>
<p>Словарь хранит пары <b>ключ → значение</b> в фигурных скобках. Значение находят по ключу в квадратных скобках:</p>
${P(`ages = {"Aziza": 16, "Timur": 17, "Lola": 15}
print(ages["Timur"])`)}
${O(`17`)}
<p>Вспомни настоящий словарь: его не читают с первой страницы, а сразу открывают нужное слово. Python делает так же и остаётся быстрым даже на миллионах записей.</p>
<h3>Добавляем и меняем</h3>
<p>Присваивание по ключу добавляет его, если ключ новый, и заменяет значение, если он уже есть. Ключи всегда уникальны.</p>
${P(`ages["Bekzod"] = 16   # новый ключ: добавлен
ages["Lola"] = 16     # существующий ключ: значение заменено
print(len(ages))
print(ages)`)}
${O(`4
{'Aziza': 16, 'Timur': 17, 'Lola': 16, 'Bekzod': 16}`)}
<h3>Спрашиваем безопасно: in и get()</h3>
<p>Обращение к несуществующему ключу останавливает программу с ошибкой <b>KeyError</b>. Избежать этого помогают два инструмента:</p>
${P(`print("Aziza" in ages)          # есть ли такой ключ?
print(ages.get("Dilnoza"))      # нет → None
print(ages.get("Dilnoza", 0))   # нет → значение по умолчанию`)}
${O(`True
None
0`)}
${QCH("ru","d = {\"x\": 5}. Какое выражение НЕ вызовет ошибку?",["d.get(\"y\", 0)","d[\"y\"]","d[\"y\"] + 1","print(d[\"y\"])"],0,"get возвращает значение по умолчанию, если ключа нет; квадратные скобки вызывают KeyError.")}
<h3>Цикл по словарю</h3>
<p><code>.items()</code> даёт каждый ключ вместе с его значением. (<code>.keys()</code> — только ключи, <code>.values()</code> — только значения.)</p>
${P(`for name, age in ages.items():
    print(name, "is", age)`)}
${O(`Aziza is 16
Timur is 17
Lola is 16
Bekzod is 16`)}
<p>Начиная с Python 3.7 словарь помнит порядок добавления ключей, и цикл идёт в этом порядке.</p>
<h3>Шаблон подсчёта</h3>
<p>Один из самых полезных шаблонов во всём программировании — посчитать, сколько раз встречается каждая вещь.</p>
${P(`text = "to be or not to be"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)`)}
${O(`{'to': 2, 'be': 2, 'or': 1, 'not': 1}`)}
${AXEG("РАЗБОР · ПРОСЛЕДИМ ЦИКЛ ПОДСЧЁТА","word = \"to\": counts.get(\"to\", 0) равно 0 → counts[\"to\"] = 1.<br>word = \"be\": ещё нет → counts[\"be\"] = 1.<br>word = \"or\" → 1; word = \"not\" → 1.<br>Снова word = \"to\": get даёт 1 → counts[\"to\"] = <b>2</b>.<br>Снова word = \"be\" → counts[\"be\"] = <b>2</b>.<br>Главное — <b>get(word, 0)</b>: «сколько уже насчитано, или 0, если слово встретилось впервые».")}
<p>Чтобы найти самое частое слово, попросим <code>max</code> сравнивать ключи по их значениям:</p>
${P(`best = max(counts, key=counts.get)
print(best, counts[best])`)}
${O(`to 2`)}
<p>(«to» и «be» встречаются по два раза; <code>max</code> возвращает первое, что встретит.) Тот же шаблон считает голоса, буквы в слове, ответы в опросе или посещения сайта.</p>
<h3>Значением может быть что угодно — даже список</h3>
${P(`grades = {"Aziza": [85, 92, 78], "Timur": [70, 88, 95]}
for name, marks in grades.items():
    avg = sum(marks) / len(marks)
    print(f"{name}: {avg:.1f}")`)}
${O(`Aziza: 85.0
Timur: 84.3`)}
<p>А вот ключи должны быть неизменяемыми — строки, числа или кортежи. Список ключом быть не может:</p>
${P(`d = {[1, 2]: "x"}`)}
${O(`TypeError: unhashable type: 'list'`)}
${AXTAB(["Тебе нужно…","Используй","Пример"],[["элементы по порядку, поиск по позиции","список","marks = [85, 92, 78]"],["значения, которые ищут по имени","словарь","ages[\"Aziza\"]"],["уникальные элементы, порядок не важен","множество (set)","set(\"mississippi\") → 4 буквы"],["неизменная группа значений","кортеж","point = (3, 4)"]],"Как выбрать структуру данных")}
<h3>Мини-проект: карманный переводчик</h3>
${P(`en_uz = {"water": "suv", "book": "kitob", "sun": "quyosh"}
word = input("English word: ").strip().lower()
if word in en_uz:
    print(word, "→", en_uz[word])
else:
    print("Not in the dictionary yet.")`)}
<p>Обрати внимание на <code>.strip().lower()</code>: убираются лишние пробелы и заглавные буквы, и «  Water » всё равно найдётся. Попробуй расширить программу: пусть пользователь добавляет новое слово, если его нет, или построй обратный словарь (узбекский → английский) циклом:</p>
${P(`uz_en = {}
for en, uz in en_uz.items():
    uz_en[uz] = en
print(uz_en)`)}
${O(`{'suv': 'water', 'kitob': 'book', 'quyosh': 'sun'}`)}
<h3>Задачи с решениями</h3>
<ol><li><b>Посчитай буквы</b> в слове "banana". <i>Решение:</i> шаблон подсчёта с <code>for ch in "banana"</code> даёт <code>{'b': 1, 'a': 3, 'n': 2}</code>.</li><li><b>Телефонная книга.</b> Сохрани три имени и номера; спроси имя и выведи номер или "unknown", если его нет. <i>Подсказка:</i> <code>book.get(name, "unknown")</code>.</li><li><b>Сортировка по частоте.</b> Выведи слова из <code>counts</code> от самых частых к редким. <i>Решение:</i> <code>sorted(counts.items(), key=lambda p: p[1], reverse=True)</code>.</li></ol>
${QCH("ru","После  d = {}  и трёхкратного выполнения  d[\"a\"] = d.get(\"a\", 0) + 1  чему равно d?",["{'a': 3}","{'a': 1}","{'a': 0}","KeyError"],0,"Каждый раз к прошлому счёту прибавляется 1: 1, 2, 3.")}
<h3>Ошибки, которые стоят баллов</h3>
<ul><li>Обращаться к несуществующему ключу через квадратные скобки. Сначала используй <code>in</code> или <code>.get()</code>.</li><li>Ждать повторяющихся ключей. Присваивание существующему ключу заменяет старое значение.</li><li>Писать <code>for x in d:</code> и ждать значений — такой цикл даёт <b>ключи</b>. Для пар используй <code>.items()</code>.</li><li>Делать ключом список. Используй кортеж.</li></ul>
<h3>Итоги</h3>
<ul><li>Словарь сопоставляет ключи значениям: <code>{"Aziza": 16}</code>; поиск — <code>d[ключ]</code>.</li><li>Присваивание добавляет новый ключ или заменяет значение; ключи уникальны и неизменяемы.</li><li><code>ключ in d</code> и <code>d.get(ключ, по_умолчанию)</code> защищают от KeyError.</li><li><code>.items()</code> перебирает пары ключ–значение.</li><li>Шаблон подсчёта: <code>counts[x] = counts.get(x, 0) + 1</code>.</li></ul>`,
`<p><b>Bu darsda:</b> lugʻat (dictionary) — maʼlumotni joy boʻyicha emas, <b>nom</b> boʻyicha saqlash.</p>
<ul><li>Lugʻat <b>kalit → qiymat</b> juftlarini saqlaydi: <code>ages = {"Aziza": 16}</code>; qiymat <code>ages["Aziza"]</code> bilan topiladi.</li>
<li>Yangi kalitga qiymat berish uni qoʻshadi, mavjud kalitga berish esa qiymatni almashtiradi. Kalitlar takrorlanmaydi.</li>
<li>Yoʻq kalit <b>KeyError</b> beradi. Undan saqlanish: <code>"Aziza" in ages</code> yoki <code>ages.get("Dilnoza", 0)</code>.</li>
<li><code>for name, age in ages.items():</code> — har bir kalit va qiymat ustidan sikl.</li>
<li><b>Sanash andozasi</b>: <code>counts[w] = counts.get(w, 0) + 1</code> — soʻzlar, harflar, ovozlarni sanaydi.</li>
<li>Qiymat istalgan narsa boʻlishi mumkin (hatto roʻyxat), lekin kalit oʻzgarmas boʻlishi kerak: roʻyxat kalit boʻla olmaydi.</li>
<li>Mini loyiha: inglizcha → oʻzbekcha choʻntak tarjimon.</li></ul>
<p>Kod va toʻliq matn quyida ingliz tilida. Rus tilini tanlasangiz, butun dars ruscha boʻladi.</p>`)});

AXLESSON("python","py-files",{id:"l2",t:t("Errors, files and a real program","Ошибки, файлы и настоящая программа","Xatolar, fayllar va haqiqiy dastur"),mins:25,h:AXHU(
`<p>Real programs meet real problems: a user types "sixteen" instead of 16, a file is missing, a number is zero when you need to divide by it. A beginner's program crashes. A good program <b>expects</b> these problems and handles them politely. In this lesson you learn to catch errors, to save and load data in files, and then you put everything together in a small grade-report program.</p>
<h3>Errors are messages, not disasters</h3>
<p>When Python can't run a line, it raises an <b>exception</b> and prints a traceback ending with the error type and a message. You met the common ones in the first lesson: <code>ValueError</code>, <code>TypeError</code>, <code>NameError</code>, <code>ZeroDivisionError</code>, and now <code>KeyError</code> and <code>FileNotFoundError</code>. Instead of letting the program stop, you can <b>catch</b> an exception.</p>
<h3>try and except</h3>
${P(`text = input("Your age: ")
try:
    age = int(text)
    print("Next year you will be", age + 1)
except ValueError:
    print("Please type a whole number, like 16.")`)}
<p>Python runs the <code>try</code> block. If a <code>ValueError</code> happens anywhere inside it, Python jumps straight to the <code>except</code> block. If nothing goes wrong, the <code>except</code> block is skipped.</p>
${AXEG("WORKED EXAMPLE · THREE DIFFERENT INPUTS","\"16\" → int(\"16\") = 16 → prints <b>Next year you will be 17</b>.<br>\"sixteen\" → int() raises ValueError → prints <b>Please type a whole number, like 16.</b><br>\"4.5\" → also a ValueError: int() accepts only whole-number text. (float(\"4.5\") would work.)")}
<p>Always name the error you expect. A bare <code>except:</code> catches everything — including your own typos — and hides bugs.</p>
<h3>Ask again until the answer is valid</h3>
${P(`while True:
    try:
        n = int(input("Number of students: "))
        break
    except ValueError:
        print("That wasn't a whole number — try again.")`)}
<p><code>break</code> leaves the loop only after <code>int()</code> succeeds. This small pattern makes any program feel much more professional.</p>
${QCH("en","In the loop above, the user types \"abc\" and then \"25\". How many times is the error message printed?",["Once","Never","Twice","Forever — the loop never ends"],0,"\"abc\" fails once; \"25\" succeeds and break ends the loop.")}
<h3>Raising your own errors</h3>
<p>Sometimes the data has the right type but makes no sense. You can raise an error yourself, with a clear message:</p>
${P(`def set_age(n):
    if n < 0:
        raise ValueError("age cannot be negative")
    return n

try:
    set_age(-3)
except ValueError as e:
    print("Error:", e)`)}
${O(`Error: age cannot be negative`)}
<p>A function that returns "nothing sensible" can also signal it with <code>None</code>:</p>
${P(`def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_div(10, 4), safe_div(1, 0))`)}
${O(`2.5 None`)}
<h3>Writing and reading files</h3>
<p>Variables disappear when the program ends. To keep data, write it to a <b>file</b>. Use <code>with</code>: it closes the file automatically, even if an error happens.</p>
${P(`with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Salom\\n")
    f.write("Привет\\n")

with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip())`)}
${O(`Salom
Привет`)}
${AXTAB(["Mode","Meaning","Careful"],[["\"r\"","read (the default)","the file must exist"],["\"w\"","write","erases the file first if it exists"],["\"a\"","append","adds to the end; creates the file if needed"]],"File modes")}
<p><code>\\n</code> is the "new line" character. <code>encoding="utf-8"</code> makes sure letters like oʻ, gʻ and Russian text are saved correctly on every computer. <code>.strip()</code> removes the new-line character at the end of each line you read.</p>
<p>Files go wrong too. Catch the missing-file case:</p>
${P(`try:
    with open("missing.txt", encoding="utf-8") as f:
        print(f.read())
except FileNotFoundError:
    print("No file called missing.txt — check the name and folder.")`)}
<h3>Project: a grade report from a spreadsheet file</h3>
<p>Spreadsheets can be saved as <b>CSV</b> (comma-separated values) — plain text with one row per line. Suppose <code>marks.csv</code> contains:</p>
${P(`name,maths,physics
Aziza,85,92
Timur,70,88
Lola,95,79`)}
<p>Python's built-in <code>csv</code> module reads each row as a dictionary, using the first line as keys — so everything from the previous lesson applies:</p>
${P(`import csv

with open("marks.csv", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

for r in rows:
    avg = (int(r["maths"]) + int(r["physics"])) / 2
    print(f'{r["name"]:<6} {avg:5.1f}')

best = max(rows, key=lambda r: int(r["maths"]))
print("Top in maths:", best["name"])`)}
${O(`Aziza   88.5
Timur   79.0
Lola    87.0
Top in maths: Lola`)}
${AXEG("WORKED EXAMPLE · READING THE PROJECT LINE BY LINE","<b>csv.DictReader(f)</b> turns each line after the header into a dictionary, e.g. {'name': 'Aziza', 'maths': '85', 'physics': '92'}.<br>Values from a file are always <b>text</b>, so <b>int(...)</b> is needed before adding: '85' + '92' would give '8592'.<br><b>{r[\"name\"]:&lt;6}</b> pads the name to 6 characters, left-aligned; <b>{avg:5.1f}</b> prints the average 5 characters wide with 1 decimal place — that is what lines the columns up.<br><b>max(rows, key=...)</b> compares rows by their maths mark and returns the whole best row.")}
<p>Ideas to extend it: write the report to a new file with mode <code>"w"</code>; add a column for the grade letter (A for 85+, B for 70+…); skip and report rows with a missing or non-numeric mark using <code>try/except ValueError</code>.</p>
<h3>Practice with solutions</h3>
<ol><li><b>Safe average.</b> Write <code>average(nums)</code> that returns <code>None</code> for an empty list instead of crashing. <i>Hint:</i> check <code>if not nums</code>, or catch <code>ZeroDivisionError</code>.</li><li><b>Diary.</b> Ask for one sentence and append it to <code>diary.txt</code> with mode <code>"a"</code>; run the program three times and read the file.</li><li><b>Clean the data.</b> For each text in ["16", "sixteen", "4.5"], print the value plus 1, or "not a whole number". <i>Output:</i> 17, then "not a whole number: sixteen", then "not a whole number: 4.5".</li></ol>
<h3>Mistakes that cost marks</h3>
<ul><li>A bare <code>except:</code> that hides every error. Catch the specific type you expect.</li><li>Opening with <code>"w"</code> when you meant to add: the old contents are erased. Use <code>"a"</code>.</li><li>Forgetting that file data is text: convert with <code>int()</code> or <code>float()</code> before doing maths.</li><li>Leaving out <code>encoding="utf-8"</code>, so Uzbek or Russian letters come out garbled on some computers.</li><li>Putting too much code inside <code>try</code>. Keep it to the lines that can fail, so other bugs still show.</li></ul>
<h3>Summary</h3>
<ul><li><code>try / except ErrorType</code> catches a named error and lets the program continue.</li><li>A loop with <code>try</code> and <code>break</code> keeps asking until the input is valid.</li><li><code>raise ValueError("message")</code> reports data that makes no sense.</li><li><code>with open(name, mode, encoding="utf-8") as f</code> reads or writes a file and always closes it; modes "r", "w" (erases), "a" (appends).</li><li><code>csv.DictReader</code> turns each spreadsheet row into a dictionary; file values are text until converted.</li></ul>`,
`<p>Настоящие программы сталкиваются с настоящими проблемами: пользователь вводит «sixteen» вместо 16, файла нет, число оказалось нулём, а на него надо делить. Программа новичка падает. Хорошая программа <b>ожидает</b> такие проблемы и вежливо с ними справляется. В этом уроке ты научишься перехватывать ошибки, сохранять и загружать данные в файлах, а потом соберёшь всё в небольшую программу-отчёт об оценках.</p>
<h3>Ошибки — это сообщения, а не катастрофы</h3>
<p>Когда Python не может выполнить строку, он вызывает <b>исключение</b> и печатает трассировку, которая заканчивается типом ошибки и сообщением. Частые ошибки ты видел в первом уроке: <code>ValueError</code>, <code>TypeError</code>, <code>NameError</code>, <code>ZeroDivisionError</code>, а теперь ещё <code>KeyError</code> и <code>FileNotFoundError</code>. Вместо того чтобы дать программе остановиться, исключение можно <b>перехватить</b>.</p>
<h3>try и except</h3>
${P(`text = input("Your age: ")
try:
    age = int(text)
    print("Next year you will be", age + 1)
except ValueError:
    print("Please type a whole number, like 16.")`)}
<p>Python выполняет блок <code>try</code>. Если где-то внутри возникает <code>ValueError</code>, Python сразу переходит к блоку <code>except</code>. Если всё хорошо, блок <code>except</code> пропускается.</p>
${AXEG("РАЗБОР · ТРИ РАЗНЫХ ВВОДА","\"16\" → int(\"16\") = 16 → выводит <b>Next year you will be 17</b>.<br>\"sixteen\" → int() вызывает ValueError → выводит <b>Please type a whole number, like 16.</b><br>\"4.5\" → тоже ValueError: int() принимает только запись целого числа. (float(\"4.5\") сработал бы.)")}
<p>Всегда указывай ожидаемую ошибку. Голый <code>except:</code> ловит всё — даже твои опечатки — и прячет баги.</p>
<h3>Спрашиваем, пока ответ не станет правильным</h3>
${P(`while True:
    try:
        n = int(input("Number of students: "))
        break
    except ValueError:
        print("That wasn't a whole number — try again.")`)}
<p><code>break</code> выходит из цикла только после успешного <code>int()</code>. Этот маленький шаблон делает любую программу заметно профессиональнее.</p>
${QCH("ru","В цикле выше пользователь вводит \"abc\", а затем \"25\". Сколько раз выведется сообщение об ошибке?",["Один раз","Ни разу","Дважды","Бесконечно — цикл не закончится"],0,"\"abc\" не проходит один раз; \"25\" проходит, и break завершает цикл.")}
<h3>Вызываем свои ошибки</h3>
<p>Бывает, что тип данных правильный, но смысла в них нет. Можно вызвать ошибку самому — с понятным сообщением:</p>
${P(`def set_age(n):
    if n < 0:
        raise ValueError("age cannot be negative")
    return n

try:
    set_age(-3)
except ValueError as e:
    print("Error:", e)`)}
${O(`Error: age cannot be negative`)}
<p>Функция, которой нечего разумного вернуть, может сообщить об этом через <code>None</code>:</p>
${P(`def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_div(10, 4), safe_div(1, 0))`)}
${O(`2.5 None`)}
<h3>Запись и чтение файлов</h3>
<p>Переменные исчезают, когда программа заканчивается. Чтобы сохранить данные, запиши их в <b>файл</b>. Используй <code>with</code>: он автоматически закрывает файл, даже если случилась ошибка.</p>
${P(`with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Salom\\n")
    f.write("Привет\\n")

with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip())`)}
${O(`Salom
Привет`)}
${AXTAB(["Режим","Значение","Осторожно"],[["\"r\"","чтение (по умолчанию)","файл должен существовать"],["\"w\"","запись","сначала стирает файл, если он есть"],["\"a\"","дописывание","добавляет в конец; создаёт файл при необходимости"]],"Режимы открытия файла")}
<p><code>\\n</code> — символ «новая строка». <code>encoding="utf-8"</code> гарантирует, что буквы вроде oʻ, gʻ и русский текст сохранятся правильно на любом компьютере. <code>.strip()</code> убирает символ новой строки в конце каждой прочитанной строки.</p>
<p>С файлами тоже бывают проблемы. Перехвати случай, когда файла нет:</p>
${P(`try:
    with open("missing.txt", encoding="utf-8") as f:
        print(f.read())
except FileNotFoundError:
    print("No file called missing.txt — check the name and folder.")`)}
<h3>Проект: отчёт об оценках из файла таблицы</h3>
<p>Таблицы можно сохранить в формате <b>CSV</b> (значения через запятую) — простой текст, по строке на запись. Пусть в <code>marks.csv</code> лежит:</p>
${P(`name,maths,physics
Aziza,85,92
Timur,70,88
Lola,95,79`)}
<p>Встроенный модуль <code>csv</code> читает каждую строку как словарь, беря ключи из первой строки, — так что всё из прошлого урока здесь работает:</p>
${P(`import csv

with open("marks.csv", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

for r in rows:
    avg = (int(r["maths"]) + int(r["physics"])) / 2
    print(f'{r["name"]:<6} {avg:5.1f}')

best = max(rows, key=lambda r: int(r["maths"]))
print("Top in maths:", best["name"])`)}
${O(`Aziza   88.5
Timur   79.0
Lola    87.0
Top in maths: Lola`)}
${AXEG("РАЗБОР · ЧИТАЕМ ПРОЕКТ ПОСТРОЧНО","<b>csv.DictReader(f)</b> превращает каждую строку после заголовка в словарь, например {'name': 'Aziza', 'maths': '85', 'physics': '92'}.<br>Значения из файла — всегда <b>текст</b>, поэтому перед сложением нужен <b>int(...)</b>: '85' + '92' дало бы '8592'.<br><b>{r[\"name\"]:&lt;6}</b> дополняет имя до 6 символов с выравниванием влево; <b>{avg:5.1f}</b> печатает среднее шириной 5 символов с одним знаком после запятой — так столбцы выравниваются.<br><b>max(rows, key=...)</b> сравнивает строки по оценке по математике и возвращает всю лучшую строку.")}
<p>Как развить проект: записать отчёт в новый файл в режиме <code>"w"</code>; добавить столбец с буквенной оценкой (A от 85, B от 70…); пропускать и сообщать о строках с пустой или нечисловой оценкой через <code>try/except ValueError</code>.</p>
<h3>Задачи с решениями</h3>
<ol><li><b>Безопасное среднее.</b> Напиши <code>average(nums)</code>, которая для пустого списка возвращает <code>None</code>, а не падает. <i>Подсказка:</i> проверь <code>if not nums</code> или перехвати <code>ZeroDivisionError</code>.</li><li><b>Дневник.</b> Спроси одно предложение и допиши его в <code>diary.txt</code> в режиме <code>"a"</code>; запусти программу трижды и прочитай файл.</li><li><b>Очистка данных.</b> Для каждого текста из ["16", "sixteen", "4.5"] выведи значение плюс 1 или "not a whole number". <i>Вывод:</i> 17, затем "not a whole number: sixteen", затем "not a whole number: 4.5".</li></ol>
<h3>Ошибки, которые стоят баллов</h3>
<ul><li>Голый <code>except:</code>, который прячет все ошибки. Перехватывай конкретный ожидаемый тип.</li><li>Открывать в режиме <code>"w"</code>, когда хотел дописать: старое содержимое сотрётся. Используй <code>"a"</code>.</li><li>Забывать, что данные из файла — текст: переводи их через <code>int()</code> или <code>float()</code> перед вычислениями.</li><li>Пропускать <code>encoding="utf-8"</code> — тогда узбекские или русские буквы на некоторых компьютерах превращаются в «кракозябры».</li><li>Класть в <code>try</code> слишком много кода. Оставляй там только строки, которые могут упасть, чтобы другие баги оставались видны.</li></ul>
<h3>Итоги</h3>
<ul><li><code>try / except ТипОшибки</code> перехватывает указанную ошибку, и программа продолжает работу.</li><li>Цикл с <code>try</code> и <code>break</code> спрашивает, пока ввод не станет правильным.</li><li><code>raise ValueError("сообщение")</code> сообщает о бессмысленных данных.</li><li><code>with open(имя, режим, encoding="utf-8") as f</code> читает или пишет файл и всегда его закрывает; режимы "r", "w" (стирает), "a" (дописывает).</li><li><code>csv.DictReader</code> превращает каждую строку таблицы в словарь; значения из файла — текст, пока их не преобразуешь.</li></ul>`,
`<p><b>Bu darsda:</b> xatolarni ushlash, fayllar bilan ishlash va kichik haqiqiy dastur.</p>
<ul><li><b>try / except</b>: xavfli kod try ichida; masalan, <code>int("sixteen")</code> ValueError beradi va except bloki ishlaydi — dastur toʻxtamaydi.</li>
<li>Har doim kutilgan xato turini yoz (<code>except ValueError:</code>); yalangʻoch <code>except:</code> xatolarni yashiradi.</li>
<li><code>while True</code> + <code>try</code> + <code>break</code> — toʻgʻri javob kiritilguncha qayta soʻraydi.</li>
<li><code>raise ValueError("...")</code> — maʼnosiz maʼlumot haqida oʻzing xabar berasan.</li>
<li><code>with open("fayl.txt", "w", encoding="utf-8") as f:</code> — faylga yozish; "r" oʻqish, "w" oʻchirib yozish, "a" oxiriga qoʻshish. <code>encoding="utf-8"</code> oʻ, gʻ harflarini toʻgʻri saqlaydi.</li>
<li>Loyiha: <code>csv.DictReader</code> jadval faylining har bir qatorini lugʻatga aylantiradi; fayldagi qiymatlar matn, shuning uchun <code>int()</code> kerak.</li></ul>
<p>Kod va toʻliq matn quyida ingliz tilida. Rus tilini tanlasangiz, butun dars ruscha boʻladi.</p>`)});
})();
