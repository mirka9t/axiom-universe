/* =====================================================================
   AXIOM QUEST — SAT ENGLISH (Reading & Writing) · part 2
   Units: command of evidence · boundaries (punctuation) · form,
   structure & sense (grammar) · expression of ideas
   ===================================================================== */
(function(){var t=tri,M=QM,C=QCARD;function H(en,ru,uz){return {en:en,ru:ru,uz:uz}}
function P(html){return '<div class="passage">'+html+'</div>'}var BL='<span class="bl"></span>';
var P_HYP=P('A biologist hypothesizes that urban sparrows sing at a higher pitch than rural sparrows because higher notes are easier to hear over the low rumble of traffic.');
var TBL='<table class="tbl" style="width:100%;border-collapse:collapse;margin:12px 0"><tr><td><b>City</b></td><td><b>Library visits 2015</b></td><td><b>Library visits 2024</b></td></tr><tr><td>Samarkand</td><td>120,000</td><td>210,000</td></tr><tr><td>Bukhara</td><td>95,000</td><td>101,000</td></tr><tr><td>Khiva</td><td>40,000</td><td>38,000</td></tr></table>';
var P_TBLQ=P('A student claims that library visits grew sharply in some cities but barely changed in others. '+BL);
var NOTES='<ul class="passage" style="list-style:disc;padding-left:34px"><li>Ulugh Beg (1394–1449) was a ruler and astronomer in Samarkand.</li><li>In the 1420s he built a large observatory there.</li><li>Its main instrument was a giant meridian arc about 40 metres in radius.</li><li>His astronomers compiled a catalogue of more than 1,000 stars.</li><li>Centuries later, European astronomers still used his tables.</li></ul>';

QUNITS("english",[
/* ===================================================================== 5 */
{id:"rw-evid",em:"🔎",color:"#7cf0c2",icon:"search",title:t("Command of Evidence","Работа с доказательствами","Dalillar bilan ishlash"),tag:t("Find the finding, quotation or data point that truly supports — or weakens — a claim.","Найди факт, цитату или данные, которые действительно подтверждают или ослабляют утверждение.","Daʼvoni haqiqatan tasdiqlaydigan yoki zaiflashtiradigan fakt, iqtibos yoki maʼlumotni top."),
 boss:t("The Data Basilisk","Василиск данных","Maʼlumotlar baziliski"),hue:160,
 lessons:[
 {id:"l1",t:t("Support or weaken a claim","Подтвердить или ослабить утверждение","Daʼvoni tasdiqlash yoki zaiflashtirish"),mins:8,h:H(
`<p>Evidence questions describe a <b>claim or hypothesis</b> and ask which finding would most directly <b>support</b> (or <b>weaken</b>) it. Turn the claim into a simple cause-and-effect sentence first.</p>
<h3>The method</h3>
<div class="fbox">Rewrite the claim as "X causes Y" → support = X happens and Y follows → weaken = X without Y, or Y without X</div>
${P_HYP}
<div class="eg"><div class="lab">EXAMPLE</div>Claim in simple form: <b>traffic noise → higher songs</b>.<br>Supports: "Sparrows living next to busy roads sang higher than sparrows in quiet parts of the same city."<br>Weakens: "Rural sparrows near loud waterfalls sang at the same low pitch as other rural sparrows."</div>
<h3>Quotation questions</h3>
<p>For literature, a question may state a claim about a character or poem and ask which <b>quotation</b> best illustrates it. Split the claim into parts — e.g. "she is proud <b>and</b> lonely" — and choose the quotation that shows <b>every part</b>.</p>
<div class="tip"><b>Key idea.</b> The right answer is about the exact <b>variables</b> in the claim. A choice about something nearby (other birds, other cities) is a trap.</div>
<div class="trap"><b>Watch out.</b> "Interesting and true" is not enough. Ask: does this finding make the claim <b>more likely</b> (or less likely)?</div>
`+QCH("en",P_HYP+"Which finding, if true, would most directly support the hypothesis?",["Urban sparrows have longer wings than rural sparrows.","When traffic was diverted from a street for a month, sparrows there began singing at a lower pitch.","Rural sparrows sing more often in the morning.","Sparrows eat more seeds in cities."],1,"Remove the noise (X) and the high pitch (Y) disappears — direct support."),
`<p>Вопросы на доказательства описывают <b>утверждение или гипотезу</b> и спрашивают, какой факт сильнее всего её <b>подтвердит</b> (или <b>ослабит</b>). Сначала перепиши утверждение как простую причинно-следственную связь.</p>
<h3>Метод</h3>
<div class="fbox">Перепиши: «X вызывает Y» → подтверждает = есть X и за ним Y → ослабляет = X без Y или Y без X</div>
${P_HYP}
<div class="eg"><div class="lab">ПРИМЕР</div>Простая форма: <b>шум транспорта → более высокое пение</b>.<br>Подтверждает: «Воробьи у оживлённых дорог пели выше, чем воробьи в тихих районах того же города».<br>Ослабляет: «Сельские воробьи у шумных водопадов пели так же низко, как другие сельские воробьи».</div>
<h3>Вопросы с цитатами</h3>
<p>В литературе дано утверждение о герое или стихотворении и нужно выбрать <b>цитату</b>, которая лучше всего его иллюстрирует. Раздели утверждение на части — например, «она гордая <b>и</b> одинокая» — и выбери цитату, где есть <b>каждая часть</b>.</p>
<div class="tip"><b>Главное.</b> Верный ответ — именно о <b>переменных</b> из утверждения. Вариант о чём-то соседнем (другие птицы, другие города) — ловушка.</div>
<div class="trap"><b>Осторожно.</b> «Интересно и верно» — недостаточно. Спроси: делает ли этот факт утверждение <b>более вероятным</b> (или менее)?</div>
`+QCH("ru",P_HYP+"Какой факт, если он верен, сильнее всего подтвердит гипотезу?",["У городских воробьёв крылья длиннее, чем у сельских.","Когда движение с улицы убрали на месяц, воробьи там стали петь ниже.","Сельские воробьи чаще поют утром.","В городах воробьи едят больше семян."],1,"Убрали шум (X) — исчезло высокое пение (Y): прямое подтверждение."),
`<p>Dalil savollari <b>daʼvo yoki farazni</b> tasvirlaydi va qaysi natija uni eng toʻgʻridan-toʻgʻri <b>tasdiqlashini</b> (yoki <b>zaiflashtirishini</b>) soʻraydi. Avval daʼvoni oddiy sabab-oqibat gapiga aylantir.</p>
<h3>Usul</h3>
<div class="fbox">Qayta yoz: «X Y ga sabab» → tasdiqlaydi = X bor va Y keladi → zaiflashtiradi = Y siz X yoki X siz Y</div>
${P_HYP}
<div class="eg"><div class="lab">MISOL</div>Oddiy shakl: <b>transport shovqini → balandroq sayrash</b>.<br>Tasdiqlaydi: «Gavjum yoʻllar yonidagi chumchuqlar oʻsha shaharning sokin qismidagilardan balandroq sayragan».<br>Zaiflashtiradi: «Shovqinli sharsharalar yonidagi qishloq chumchuqlari boshqa qishloq chumchuqlari kabi past sayragan».</div>
<h3>Iqtibos savollari</h3>
<p>Adabiyotda qahramon yoki sheʼr haqida daʼvo beriladi va uni eng yaxshi koʻrsatadigan <b>iqtibosni</b> tanlash kerak. Daʼvoni qismlarga ajrat — masalan, «u magʻrur <b>va</b> yolgʻiz» — va <b>har bir qismni</b> koʻrsatadigan iqtibosni tanla.</p>
<div class="tip"><b>Asosiy gʻoya.</b> Toʻgʻri javob aynan daʼvodagi <b>oʻzgaruvchilar</b> haqida. Yonidagi narsa haqidagi variant (boshqa qushlar, boshqa shaharlar) — tuzoq.</div>
<div class="trap"><b>Ehtiyot boʻl.</b> «Qiziq va rost» — yetarli emas. Soʻra: bu natija daʼvoni <b>ehtimolliroq</b> (yoki kamroq ehtimolli) qiladimi?</div>
`+QCH("uz",P_HYP+"Qaysi natija, agar rost boʻlsa, farazni eng toʻgʻridan-toʻgʻri tasdiqlaydi?",["Shahar chumchuqlarining qanotlari qishloqdagilarnikidan uzunroq.","Bir oyga koʻchadan transport olib tashlanganda, u yerdagi chumchuqlar pastroq sayray boshlagan.","Qishloq chumchuqlari ertalab koʻproq sayraydi.","Shaharlarda chumchuqlar koʻproq don yeydi."],1,"Shovqin (X) olib tashlandi — baland sayrash (Y) yoʻqoldi: bevosita tasdiq."))},
 {id:"l2",t:t("Tables and graphs","Таблицы и графики","Jadval va grafiklar"),mins:8,h:H(
`<p>Quantitative evidence questions pair a short text with a <b>table or graph</b>. The correct answer must be <b>accurate</b> (the data really show it) <b>and relevant</b> (it completes the claim in the text).</p>
<h3>The method</h3>
<div class="fbox">Read the text's claim first → find the exact rows/columns it needs → check every number in the choice</div>
${TBL}${P_TBLQ}
<div class="eg"><div class="lab">EXAMPLE</div>The claim needs two things: a city with <b>sharp growth</b> and a city with <b>little change</b>.<br>Samarkand: 120,000 → 210,000 (sharp growth). Bukhara: 95,000 → 101,000 (little change).<br>Best completion: "…visits in Samarkand rose by 90,000, while visits in Bukhara rose by only 6,000."</div>
<div class="tip"><b>Key idea.</b> Many wrong choices are <b>true</b> about the table but don't match the claim. Accuracy alone isn't enough.</div>
<div class="trap"><b>Watch out.</b> Check the units, the years and the direction (increase vs. decrease). Khiva actually <b>decreased</b> slightly.</div>
`+QCH("en",TBL+P_TBLQ+"Which choice most effectively uses data from the table to complete the claim?",["Khiva had the fewest visits in both years.","Visits in Samarkand rose from 120,000 to 210,000, while visits in Bukhara rose only from 95,000 to 101,000.","Bukhara had more visits than Khiva in 2024.","All three cities had more than 30,000 visits."],1,"It shows both a sharp rise and a small change — exactly what the claim needs."),
`<p>Вопросы на количественные данные объединяют короткий текст с <b>таблицей или графиком</b>. Верный ответ должен быть <b>точным</b> (данные это действительно показывают) <b>и уместным</b> (завершает утверждение в тексте).</p>
<h3>Метод</h3>
<div class="fbox">Сначала прочитай утверждение → найди нужные строки/столбцы → проверь каждое число в варианте</div>
${TBL}${P_TBLQ}
<div class="eg"><div class="lab">ПРИМЕР</div>Утверждению нужны две вещи: город с <b>резким ростом</b> и город с <b>малым изменением</b>.<br>Самарканд: 120 000 → 210 000 (резкий рост). Бухара: 95 000 → 101 000 (почти без изменений).<br>Лучшее завершение: «…в Самарканде посещения выросли на 90 000, а в Бухаре — лишь на 6 000».</div>
<div class="tip"><b>Главное.</b> Многие неверные варианты <b>верны</b> по таблице, но не соответствуют утверждению. Одной точности мало.</div>
<div class="trap"><b>Осторожно.</b> Проверь единицы, годы и направление (рост или спад). В Хиве посещения даже немного <b>уменьшились</b>.</div>
`+QCH("ru",TBL+P_TBLQ+"Какой вариант лучше всего использует данные таблицы, чтобы завершить утверждение?",["В Хиве было меньше всего посещений в оба года.","Посещения в Самарканде выросли со 120 000 до 210 000, а в Бухаре — лишь с 95 000 до 101 000.","В 2024 году в Бухаре было больше посещений, чем в Хиве.","Во всех трёх городах было больше 30 000 посещений."],1,"Показывает и резкий рост, и малое изменение — ровно то, что нужно утверждению."),
`<p>Miqdoriy dalil savollari qisqa matnni <b>jadval yoki grafik</b> bilan birlashtiradi. Toʻgʻri javob <b>aniq</b> (maʼlumot buni haqiqatan koʻrsatadi) <b>va mos</b> (matndagi daʼvoni yakunlaydi) boʻlishi kerak.</p>
<h3>Usul</h3>
<div class="fbox">Avval matndagi daʼvoni oʻqi → kerakli qator/ustunlarni top → variantdagi har bir sonni tekshir</div>
${TBL}${P_TBLQ}
<div class="eg"><div class="lab">MISOL</div>Daʼvoga ikki narsa kerak: <b>keskin oʻsgan</b> shahar va <b>deyarli oʻzgarmagan</b> shahar.<br>Samarqand: 120 000 → 210 000 (keskin oʻsish). Buxoro: 95 000 → 101 000 (oz oʻzgarish).<br>Eng yaxshi yakun: «…Samarqandda tashriflar 90 000 ga oshdi, Buxoroda esa atigi 6 000 ga».</div>
<div class="tip"><b>Asosiy gʻoya.</b> Koʻp notoʻgʻri variantlar jadvalga koʻra <b>rost</b>, lekin daʼvoga mos emas. Faqat aniqlik yetarli emas.</div>
<div class="trap"><b>Ehtiyot boʻl.</b> Birliklar, yillar va yoʻnalishni (oʻsish yoki kamayish) tekshir. Xivada tashriflar hatto biroz <b>kamaygan</b>.</div>
`+QCH("uz",TBL+P_TBLQ+"Qaysi variant daʼvoni yakunlash uchun jadval maʼlumotlaridan eng samarali foydalanadi?",["Ikkala yilda ham Xivada eng kam tashrif boʻlgan.","Samarqandda tashriflar 120 000 dan 210 000 ga oshgan, Buxoroda esa atigi 95 000 dan 101 000 ga.","2024-yilda Buxoroda Xivadan koʻproq tashrif boʻlgan.","Uchala shaharda ham 30 000 dan ortiq tashrif boʻlgan."],1,"Ham keskin oʻsishni, ham oz oʻzgarishni koʻrsatadi — daʼvoga aynan shu kerak."))}],
 prac:[
 M("A researcher claims that reading aloud to toddlers increases their vocabulary. Which finding would most directly WEAKEN the claim?",["Toddlers who were read to daily knew more words at age three.","Toddlers who were read to daily knew the same number of words as toddlers who were not.","Parents enjoy reading aloud.","Older children read silently."],1,t("Reading aloud (X) without more words (Y) weakens the claim.","Чтение вслух (X) без роста словаря (Y) ослабляет утверждение.","Ovoz chiqarib oʻqish (X) lugʻat oʻsishisiz (Y) daʼvoni zaiflashtiradi.")),
 M("A claim: \"The character is both generous and secretive.\" Which quotation best illustrates BOTH parts?",["\"She gave away half her savings and never told anyone.\"","\"She liked to travel.\"","\"She often argued with her brother.\"","\"She told everyone about her donation.\""],0,t("Giving savings = generous; telling no one = secretive.","Отдала сбережения — щедрая; никому не сказала — скрытная.","Jamgʻarmasini berdi — saxiy; hech kimga aytmadi — sirli.")),
 M("Hypothesis: green roofs cool buildings. Which finding most directly supports it?",["Buildings with green roofs used less air-conditioning than identical buildings without them.","Green roofs are popular in Europe.","Plants need water.","Some roofs are red."],0,t("Same buildings, only the roof differs, and the green-roof ones stay cooler.","Одинаковые здания, отличается только крыша — с зелёной прохладнее.","Bir xil binolar, faqat tomi farqli — yashil tomlilar salqinroq.")),
 M("A graph shows cotton harvest falling from 2010 to 2020 while fruit harvest rose. A text claims farmers shifted from cotton to fruit. Which choice best supports the claim?",["Fruit harvest rose as cotton harvest fell over the same period.","Cotton was harvested in 2010.","Fruit is healthy.","The graph has two lines."],0,t("Opposite trends over the same years match the shift.","Противоположные тренды за те же годы соответствуют переходу.","Bir xil yillardagi qarama-qarshi tendensiyalar oʻtishga mos.")),
 M("An answer choice describes the table accurately but does not relate to the claim. It is…",["correct","incorrect","partly correct","correct if it is longest"],1,t("It must be accurate AND relevant.","Нужно быть точным И уместным.","Aniq VA mos boʻlishi kerak.")),
 M("A scientist claims a new fertilizer increases wheat yield. Which finding would weaken this claim the most?",["Fields with the fertilizer produced no more wheat than fields without it.","The fertilizer is green.","Wheat is grown in Uzbekistan.","Some farmers liked the fertilizer."],0,t("No difference in yield = the fertilizer did not increase it.","Нет разницы в урожае — удобрение его не повысило.","Hosilda farq yoʻq — oʻgʻit uni oshirmagan."))],
 quiz:[
 M("Before choosing evidence, you should rewrite the claim as…",["a question","\"X causes Y\"","a list of words","a poem"],1,t("A simple cause-and-effect form shows exactly what to look for.","Простая форма «причина → следствие» показывает, что искать.","Oddiy «sabab → oqibat» shakli nimani qidirishni koʻrsatadi.")),
 M("Claim: \"Students who exercise in the morning focus better in class.\" Which finding supports it?",["Students who exercised before school scored higher on attention tests than those who did not.","Many students like sports.","Morning is cold in winter.","Teachers drink coffee."],0,t("Exercise (X) with better focus (Y).","Упражнения (X) и лучшая концентрация (Y).","Mashq (X) va yaxshiroq diqqat (Y).")),
 M("Which detail must you check in a graph question?",["The color of the bars","Units, years and the direction of change","The font","The title's length"],1,t("Units, time and direction decide accuracy.","Единицы, годы и направление определяют точность.","Birliklar, yillar va yoʻnalish aniqlikni belgilaydi.")),
 M("A claim has two parts joined by \"and.\" The best quotation shows…",["the first part only","both parts","neither part","the second part only"],1,t("Every part of the claim must be illustrated.","Нужно показать каждую часть утверждения.","Daʼvoning har bir qismi koʻrsatilishi kerak.")),
 M("Which finding would weaken \"Bees prefer blue flowers\"?",["Bees visited blue and yellow flowers equally often.","Bees visited blue flowers most.","Blue flowers are common.","Bees can fly."],0,t("Equal visits show no preference for blue.","Одинаковые посещения — нет предпочтения синего.","Teng tashriflar — koʻkka moyillik yoʻq."))],
 cards:[C("Support",t("X happens and Y follows","Есть X — и за ним Y","X boʻladi va Y keladi")),C("Weaken",t("X without Y, or Y without X","X без Y или Y без X","Y siz X yoki X siz Y")),C("Graph answers",t("Accurate AND relevant to the claim","Точный И уместный","Aniq VA daʼvoga mos")),C("Quotation with \"and\"",t("Show every part of the claim","Покажи каждую часть","Har bir qismni koʻrsat")),C("Check in tables",t("Units · years · direction of change","Единицы · годы · направление","Birliklar · yillar · yoʻnalish"))]},

/* ===================================================================== 6 */
{id:"rw-bound",em:"✒️",color:"#9fd6ff",icon:"pen",title:t("Boundaries: Punctuation","Границы: пунктуация","Chegaralar: tinish belgilari"),tag:t("Periods, commas, semicolons, colons, dashes and apostrophes — the rules the SAT actually tests.","Точки, запятые, точки с запятой, двоеточия, тире и апострофы — правила, которые реально проверяет SAT.","Nuqta, vergul, nuqtali vergul, ikki nuqta, tire va apostrof — SAT haqiqatan tekshiradigan qoidalar."),
 boss:t("The Comma Dragon","Дракон запятых","Vergul ajdari"),hue:205,
 lessons:[
 {id:"l1",t:t("Sentences and clauses","Предложения и части предложения","Gaplar va qismlar"),mins:9,h:H(
`<p>Most punctuation questions are really one question: <b>where does one complete sentence end and the next begin?</b> A complete sentence — an <b>independent clause</b> — has a subject and a verb and can stand alone.</p>
<h3>Independent vs. dependent</h3>
<ul><li>Independent: "The caravan reached Bukhara."</li><li>Dependent (cannot stand alone): "<b>Because</b> the caravan reached Bukhara" · "<b>which</b> was built of brick" · "<b>when</b> the sun rose".</li></ul>
<h3>Joining two independent clauses</h3>
<div class="fbox">.  &nbsp;|&nbsp;  ;  &nbsp;|&nbsp;  , + FANBOYS (for, and, nor, but, or, yet, so)  &nbsp;|&nbsp;  :  (if the second explains the first)</div>
<div class="eg"><div class="lab">EXAMPLE</div>❌ The museum opened in May, it welcomed 10,000 visitors. (comma splice)<br>✅ The museum opened in May. It welcomed 10,000 visitors.<br>✅ The museum opened in May; it welcomed 10,000 visitors.<br>✅ The museum opened in May, and it welcomed 10,000 visitors.</div>
<div class="tip"><b>Key idea.</b> A period and a semicolon are interchangeable on the SAT: if one is right, the other is too — so if both appear as choices, neither is the answer.</div>
<div class="trap"><b>Watch out.</b> A comma <b>alone</b> can never join two complete sentences. Words like "however" and "therefore" are not FANBOYS: "…in May; however, it…"</div>
`+QCH("en","The bridge was finished in 1903___ it is still used by thousands of people every day. Which choice is correct?",[",",";"," it",", which it"],1,"Two independent clauses: a semicolon joins them. A comma alone would create a comma splice."),
`<p>Большинство вопросов на пунктуацию — это один вопрос: <b>где заканчивается одно законченное предложение и начинается следующее?</b> Законченное предложение — <b>independent clause</b> — имеет подлежащее и сказуемое и может стоять отдельно.</p>
<h3>Независимое и зависимое</h3>
<ul><li>Независимое: «The caravan reached Bukhara.»</li><li>Зависимое (не может стоять одно): «<b>Because</b> the caravan reached Bukhara» · «<b>which</b> was built of brick» · «<b>when</b> the sun rose».</li></ul>
<h3>Как соединить два независимых предложения</h3>
<div class="fbox">.  &nbsp;|&nbsp;  ;  &nbsp;|&nbsp;  , + FANBOYS (for, and, nor, but, or, yet, so)  &nbsp;|&nbsp;  :  (если второе объясняет первое)</div>
<div class="eg"><div class="lab">ПРИМЕР</div>❌ The museum opened in May, it welcomed 10,000 visitors. (comma splice — «склейка запятой»)<br>✅ The museum opened in May. It welcomed 10,000 visitors.<br>✅ The museum opened in May; it welcomed 10,000 visitors.<br>✅ The museum opened in May, and it welcomed 10,000 visitors.</div>
<div class="tip"><b>Главное.</b> Точка и точка с запятой на SAT взаимозаменяемы: если верна одна, верна и другая — поэтому если обе есть среди вариантов, ни одна не является ответом.</div>
<div class="trap"><b>Осторожно.</b> Одна запятая <b>никогда</b> не соединяет два законченных предложения. Слова «however», «therefore» — не FANBOYS: «…in May; however, it…»</div>
`+QCH("ru","The bridge was finished in 1903___ it is still used by thousands of people every day. Какой вариант верен?",[",",";"," it",", which it"],1,"Два независимых предложения соединяет точка с запятой. Одна запятая дала бы comma splice."),
`<p>Tinish belgilari haqidagi savollarning aksariyati aslida bitta savol: <b>bir toʻliq gap qayerda tugab, keyingisi qayerda boshlanadi?</b> Toʻliq gap — <b>independent clause</b> — ega va kesimga ega va mustaqil tura oladi.</p>
<h3>Mustaqil va tobe</h3>
<ul><li>Mustaqil: «The caravan reached Bukhara.»</li><li>Tobe (yolgʻiz tura olmaydi): «<b>Because</b> the caravan reached Bukhara» · «<b>which</b> was built of brick» · «<b>when</b> the sun rose».</li></ul>
<h3>Ikki mustaqil gapni bogʻlash</h3>
<div class="fbox">.  &nbsp;|&nbsp;  ;  &nbsp;|&nbsp;  , + FANBOYS (for, and, nor, but, or, yet, so)  &nbsp;|&nbsp;  :  (ikkinchisi birinchisini tushuntirsa)</div>
<div class="eg"><div class="lab">MISOL</div>❌ The museum opened in May, it welcomed 10,000 visitors. (comma splice — vergul bilan yopishtirish)<br>✅ The museum opened in May. It welcomed 10,000 visitors.<br>✅ The museum opened in May; it welcomed 10,000 visitors.<br>✅ The museum opened in May, and it welcomed 10,000 visitors.</div>
<div class="tip"><b>Asosiy gʻoya.</b> SATda nuqta va nuqtali vergul oʻrin almashadi: biri toʻgʻri boʻlsa, ikkinchisi ham toʻgʻri — shuning uchun ikkalasi variantlarda boʻlsa, hech biri javob emas.</div>
<div class="trap"><b>Ehtiyot boʻl.</b> <b>Yolgʻiz</b> vergul hech qachon ikki toʻliq gapni bogʻlay olmaydi. «However», «therefore» — FANBOYS emas: «…in May; however, it…»</div>
`+QCH("uz","The bridge was finished in 1903___ it is still used by thousands of people every day. Qaysi variant toʻgʻri?",[",",";"," it",", which it"],1,"Ikki mustaqil gapni nuqtali vergul bogʻlaydi. Yolgʻiz vergul comma splice hosil qiladi."))},
 {id:"l2",t:t("Commas and extra information","Запятые и дополнительная информация","Vergul va qoʻshimcha maʼlumot"),mins:8,h:H(
`<p>The SAT's favourite comma rule: <b>extra information</b> (a nonessential element) is fenced off with a <b>matching pair</b> of punctuation marks — two commas, two dashes, or two parentheses.</p>
<h3>The removal test</h3>
<p>Delete the part. If the sentence still makes sense and keeps its main meaning, the part was extra — fence it off.</p>
<div class="eg"><div class="lab">EXAMPLE</div>✅ Al-Biruni, <b>a scholar from Khwarazm,</b> measured the radius of the Earth.<br>❌ Al-Biruni, a scholar from Khwarazm — measured… (mismatched pair)<br>✅ The scholar <b>who measured the Earth's radius</b> was born in Khwarazm. (essential: no commas — it tells us <i>which</i> scholar)</div>
<h3>Where commas must NOT go</h3>
<ul><li>between a <b>subject and its verb</b>: ❌ "The old caravanserai near the river, is now a museum."</li><li>between a <b>verb and its object</b>: ❌ "She explained, the rule."</li><li>before a list starts after "such as" or "including".</li></ul>
<h3>Where commas DO go</h3>
<ul><li>after an <b>introductory phrase</b>: "In 1417, construction began."</li><li>between items in a <b>list</b>: "paper, ink, and silk."</li></ul>
<div class="trap"><b>Watch out.</b> Long subjects tempt you to "breathe" with a comma. Find the main verb and make sure nothing separates it from its subject.</div>
`+QCH("en","The Registan___ a square surrounded by three madrasas___ is the heart of Samarkand. Which choice completes the text correctly?",[",  ,","— ,",",  —","(no punctuation in either blank)"],0,"\"A square surrounded by three madrasas\" is extra information, so it needs a matching pair: two commas."),
`<p>Любимое правило SAT про запятые: <b>дополнительная информация</b> (необязательная часть) выделяется <b>парой одинаковых знаков</b> — двумя запятыми, двумя тире или двумя скобками.</p>
<h3>Тест удаления</h3>
<p>Убери эту часть. Если предложение по-прежнему понятно и сохраняет главный смысл — часть была дополнительной, выдели её.</p>
<div class="eg"><div class="lab">ПРИМЕР</div>✅ Al-Biruni, <b>a scholar from Khwarazm,</b> measured the radius of the Earth.<br>❌ Al-Biruni, a scholar from Khwarazm — measured… (знаки не совпадают)<br>✅ The scholar <b>who measured the Earth's radius</b> was born in Khwarazm. (обязательная часть: без запятых — она говорит, <i>какой</i> учёный)</div>
<h3>Где запятой быть НЕ должно</h3>
<ul><li>между <b>подлежащим и сказуемым</b>: ❌ «The old caravanserai near the river, is now a museum.»</li><li>между <b>глаголом и дополнением</b>: ❌ «She explained, the rule.»</li><li>перед началом списка после «such as» или «including».</li></ul>
<h3>Где запятая НУЖНА</h3>
<ul><li>после <b>вводной фразы</b>: «In 1417, construction began.»</li><li>между элементами <b>списка</b>: «paper, ink, and silk.»</li></ul>
<div class="trap"><b>Осторожно.</b> Длинное подлежащее провоцирует «вдохнуть» запятой. Найди главный глагол и убедись, что его ничто не отделяет от подлежащего.</div>
`+QCH("ru","The Registan___ a square surrounded by three madrasas___ is the heart of Samarkand. Какой вариант верен?",[",  ,","— ,",",  —","(без знаков в обоих пропусках)"],0,"«A square surrounded by three madrasas» — дополнительная информация, нужна пара одинаковых знаков: две запятые."),
`<p>SATning vergul haqidagi sevimli qoidasi: <b>qoʻshimcha maʼlumot</b> (majburiy boʻlmagan qism) <b>bir xil juft belgi</b> bilan ajratiladi — ikki vergul, ikki tire yoki ikki qavs.</p>
<h3>Oʻchirish testi</h3>
<p>Oʻsha qismni oʻchir. Agar gap hamon tushunarli boʻlib, asosiy maʼnosi saqlansa — qism qoʻshimcha edi, uni ajrat.</p>
<div class="eg"><div class="lab">MISOL</div>✅ Al-Biruni, <b>a scholar from Khwarazm,</b> measured the radius of the Earth.<br>❌ Al-Biruni, a scholar from Khwarazm — measured… (belgilar mos emas)<br>✅ The scholar <b>who measured the Earth's radius</b> was born in Khwarazm. (majburiy qism: vergulsiz — u <i>qaysi</i> olimligini aytadi)</div>
<h3>Vergul qoʻyilMAYdigan joylar</h3>
<ul><li><b>ega va kesim</b> orasida: ❌ «The old caravanserai near the river, is now a museum.»</li><li><b>feʼl va toʻldiruvchi</b> orasida: ❌ «She explained, the rule.»</li><li>«such as» yoki «including»dan keyin roʻyxat boshlanishidan oldin.</li></ul>
<h3>Vergul KERAK boʻlgan joylar</h3>
<ul><li><b>kirish iborasidan</b> keyin: «In 1417, construction began.»</li><li><b>roʻyxat</b> elementlari orasida: «paper, ink, and silk.»</li></ul>
<div class="trap"><b>Ehtiyot boʻl.</b> Uzun ega vergul bilan «nafas olishga» undaydi. Asosiy feʼlni top va uni egadan hech narsa ajratmasligiga ishonch hosil qil.</div>
`+QCH("uz","The Registan___ a square surrounded by three madrasas___ is the heart of Samarkand. Qaysi variant toʻgʻri?",[",  ,","— ,",",  —","(ikkala joyda ham belgi yoʻq)"],0,"«A square surrounded by three madrasas» — qoʻshimcha maʼlumot, bir xil juft belgi kerak: ikki vergul."))},
 {id:"l3",t:t("Colons, dashes and apostrophes","Двоеточия, тире и апострофы","Ikki nuqta, tire va apostroflar"),mins:8,h:H(
`<p>Three more marks complete the punctuation toolkit.</p>
<h3>The colon</h3>
<p>A colon must follow a <b>complete sentence</b>. After it comes a list, an explanation or an example.</p>
<div class="eg"><div class="lab">EXAMPLE</div>✅ The recipe needs three things: rice, carrots, and lamb.<br>❌ The recipe needs: rice, carrots, and lamb. ("The recipe needs" is not complete)</div>
<h3>The dash</h3>
<p>One dash works like a colon (adds an explanation at the end). Two dashes work like a pair of commas (extra information in the middle). Never mix a dash with a comma for the same element.</p>
<h3>Apostrophes</h3>
<ul><li><b>its</b> = belonging to it · <b>it's</b> = it is</li><li><b>their</b> (belongs to them) · <b>they're</b> (they are) · <b>there</b> (place)</li><li>Singular possessive: the student<b>'s</b> book · Plural possessive: the students<b>'</b> books · Plural, no possession: the students</li></ul>
<div class="tip"><b>Key idea.</b> Test "it's" by reading "it is." "The school opened it's doors" → "it is doors"? Wrong — use <b>its</b>.</div>
<div class="trap"><b>Watch out.</b> An apostrophe never makes a simple plural: ❌ "The apple's were ripe."</div>
`+QCH("en","The committee announced ___ decision after three hours of debate. Which choice is correct?",["it's","its","its'","it is"],1,"Possession by the committee: its. \"It's\" means \"it is.\""),
`<p>Ещё три знака завершают набор пунктуации.</p>
<h3>Двоеточие</h3>
<p>Двоеточие ставится только после <b>законченного предложения</b>. После него идёт список, объяснение или пример.</p>
<div class="eg"><div class="lab">ПРИМЕР</div>✅ The recipe needs three things: rice, carrots, and lamb.<br>❌ The recipe needs: rice, carrots, and lamb. («The recipe needs» — не законченное предложение)</div>
<h3>Тире</h3>
<p>Одно тире работает как двоеточие (пояснение в конце). Два тире — как пара запятых (дополнительная информация в середине). Никогда не смешивай тире и запятую для одной вставки.</p>
<h3>Апострофы</h3>
<ul><li><b>its</b> — его/её (принадлежность) · <b>it's</b> = it is</li><li><b>their</b> (их) · <b>they're</b> (they are) · <b>there</b> (там)</li><li>Единственное число: the student<b>'s</b> book · Множественное: the students<b>'</b> books · Просто множественное: the students</li></ul>
<div class="tip"><b>Главное.</b> Проверяй «it's» заменой на «it is». «The school opened it's doors» → «it is doors»? Неверно — нужно <b>its</b>.</div>
<div class="trap"><b>Осторожно.</b> Апостроф никогда не образует простое множественное число: ❌ «The apple's were ripe.»</div>
`+QCH("ru","The committee announced ___ decision after three hours of debate. Какой вариант верен?",["it's","its","its'","it is"],1,"Принадлежность комитету — its. «It's» значит «it is»."),
`<p>Yana uch belgi tinish belgilari toʻplamini yakunlaydi.</p>
<h3>Ikki nuqta</h3>
<p>Ikki nuqta faqat <b>toʻliq gapdan</b> keyin qoʻyiladi. Undan keyin roʻyxat, izoh yoki misol keladi.</p>
<div class="eg"><div class="lab">MISOL</div>✅ The recipe needs three things: rice, carrots, and lamb.<br>❌ The recipe needs: rice, carrots, and lamb. («The recipe needs» — toʻliq gap emas)</div>
<h3>Tire</h3>
<p>Bitta tire ikki nuqtadek ishlaydi (oxirida izoh). Ikki tire juft vergul kabi (oʻrtadagi qoʻshimcha maʼlumot). Bitta qoʻshimcha uchun tire va vergulni aralashtirma.</p>
<h3>Apostroflar</h3>
<ul><li><b>its</b> — uning (tegishlilik) · <b>it's</b> = it is</li><li><b>their</b> (ularning) · <b>they're</b> (they are) · <b>there</b> (u yerda)</li><li>Birlik: the student<b>'s</b> book · Koʻplik: the students<b>'</b> books · Oddiy koʻplik: the students</li></ul>
<div class="tip"><b>Asosiy gʻoya.</b> «It's»ni «it is» bilan almashtirib tekshir. «The school opened it's doors» → «it is doors»? Notoʻgʻri — <b>its</b> kerak.</div>
<div class="trap"><b>Ehtiyot boʻl.</b> Apostrof hech qachon oddiy koʻplik yasamaydi: ❌ «The apple's were ripe.»</div>
`+QCH("uz","The committee announced ___ decision after three hours of debate. Qaysi variant toʻgʻri?",["it's","its","its'","it is"],1,"Qoʻmitaga tegishlilik — its. «It's» — «it is» degani."))}],
 prac:[
 M("Silk was once more valuable than gold___ merchants carried it thousands of kilometres along the Silk Road.<br>Which choice completes the text so that it conforms to the conventions of Standard English?",[",",";",", and so, ","—and,"],1,t("Two complete sentences: a semicolon joins them.","Два законченных предложения соединяет точка с запятой.","Ikki toʻliq gapni nuqtali vergul bogʻlaydi.")),
 M("The scientists who studied the ancient irrigation canals___ found that some were over 2,000 years old.<br>Which choice is correct?",[",",";","(no punctuation)",":"],2,t("No punctuation between the subject (\"The scientists who studied…\") and the verb \"found.\"","Нельзя ставить знак между подлежащим и сказуемым «found».","Ega va «found» kesimi orasiga belgi qoʻyilmaydi.")),
 M("Navoi's poems___ written in the Chagatai language___ are still read in schools today.<br>Which choice is correct?",[", ,","— ,",", —","; ;"],0,t("Extra information needs a matching pair: two commas.","Вставке нужна пара одинаковых знаков: две запятые.","Qoʻshimchaga juft bir xil belgi kerak: ikki vergul.")),
 M("The festival offered three kinds of food___ plov, samsa, and shashlik.<br>Which choice is correct?",[":",";",", and","(no punctuation)"],0,t("A complete clause introduces a list: colon.","Законченное предложение вводит список — двоеточие.","Toʻliq gap roʻyxatni kiritadi — ikki nuqta.")),
 M("Both ___ projects won awards at the science fair.<br>Which choice is correct?",["student's","students'","students","student"],1,t("The projects belong to both students (plural): students'.","Проекты принадлежат обоим ученикам (мн. ч.): students'.","Loyihalar ikkala oʻquvchiga tegishli (koʻplik): students'.")),
 M("The old caravanserai has been restored___ however, its original gate is missing.<br>Which choice is correct?",[",",";","(no punctuation)",", and"],1,t("\"However\" is not FANBOYS: use a semicolon before it.","«However» — не FANBOYS: перед ним точка с запятой.","«However» FANBOYS emas: undan oldin nuqtali vergul.")),
 M("___ been raining in Tashkent for three days.<br>Which choice is correct?",["Its","It's","Its'","It"],1,t("\"It has been raining\" → It's.","«It has been raining» → It's.","«It has been raining» → It's."))],
 quiz:[
 M("Which sentence is a comma splice?",["The bus was late, so we walked.","The bus was late, we walked.","The bus was late; we walked.","Because the bus was late, we walked."],1,t("Two complete sentences joined only by a comma.","Два законченных предложения соединены только запятой.","Ikki toʻliq gap faqat vergul bilan bogʻlangan.")),
 M("A colon must be preceded by…",["a complete sentence","a verb","the word \"and\"","a list"],0,t("Only an independent clause can come before a colon.","Перед двоеточием — только законченное предложение.","Ikki nuqtadan oldin faqat toʻliq gap.")),
 M("Ibn Sina___ the author of The Canon of Medicine___ was born near Bukhara.<br>Which choice is correct?",["— —",", —","— ,","; ;"],0,t("A matching pair of dashes fences off the extra information.","Пара тире выделяет дополнительную информацию.","Juft tire qoʻshimcha maʼlumotni ajratadi.")),
 M("Which choice correctly shows the plural possessive of \"child\"?",["childs'","children's","childrens'","child's"],1,t("Irregular plural \"children\" + 's.","Неправильное мн. ч. «children» + 's.","Notoʻgʻri koʻplik «children» + 's.")),
 M("In 1924___ the city opened its first public library.<br>Which choice is correct?",[",",";",":","—"],0,t("A comma after an introductory phrase.","Запятая после вводной фразы.","Kirish iborasidan keyin vergul."))],
 cards:[C("Comma splice",t("Two sentences joined by a comma alone — always wrong","Два предложения, склеенные одной запятой — всегда ошибка","Faqat vergul bilan bogʻlangan ikki gap — doim xato")),C("FANBOYS",t("for, and, nor, but, or, yet, so (comma + one of these joins sentences)","for, and, nor, but, or, yet, so (запятая + одно из них соединяет предложения)","for, and, nor, but, or, yet, so (vergul + biri gaplarni bogʻlaydi)")),C(". = ;",t("Interchangeable between two sentences","Взаимозаменяемы между двумя предложениями","Ikki gap orasida oʻrin almashadi")),C("Extra info",t("Matching pair: , , or — — or ( )","Пара одинаковых: , , или — — или ( )","Juft bir xil: , , yoki — — yoki ( )")),C("Subject | verb",t("Never separate them with punctuation","Никогда не разделяй их знаком","Ularni hech qachon belgi bilan ajratma")),C("its / it's",t("its = possession · it's = it is","its — принадлежность · it's = it is","its — tegishlilik · it's = it is")),C("Colon",t("After a complete sentence; introduces list/explanation","После законченного предложения; вводит список/пояснение","Toʻliq gapdan keyin; roʻyxat/izohni kiritadi"))]},

/* ===================================================================== 7 */
{id:"rw-form",em:"⚙️",color:"#c58bff",icon:"tool",title:t("Form, Structure & Sense: Grammar","Форма, структура и смысл: грамматика","Shakl, tuzilma va maʼno: grammatika"),tag:t("Agreement, pronouns, verb tense, modifiers and parallel structure.","Согласование, местоимения, времена, определения и параллельные конструкции.","Moslashuv, olmoshlar, zamonlar, aniqlovchilar va parallel tuzilma."),
 boss:t("The Grammar Golem","Голем грамматики","Grammatika golemi"),hue:270,
 lessons:[
 {id:"l1",t:t("Subject–verb agreement","Согласование подлежащего и сказуемого","Ega va kesim moslashuvi"),mins:8,h:H(
`<p>A singular subject takes a singular verb; a plural subject takes a plural verb. The SAT makes this hard by <b>hiding the subject</b>.</p>
<h3>Find the true subject</h3>
<ul><li>Cross out <b>prepositional phrases</b> (of…, in…, with…, near…): "The box <s>of old letters</s> <b>is</b> on the shelf."</li><li>Cross out <b>extra information</b> between commas: "The minaret, <s>together with its two towers,</s> <b>was</b> restored."</li><li>Watch <b>inverted sentences</b>: "Beyond the gates <b>stand</b> two ancient towers." (subject = towers)</li></ul>
<h3>Tricky subjects</h3>
<ul><li><b>each, every, everyone, neither, either</b> → singular: "Each of the students <b>has</b> a tablet."</li><li><b>Collective nouns</b> (team, committee, family, group) → usually singular: "The team <b>is</b> ready."</li><li><b>neither… nor / either… or</b> → the verb agrees with the <b>closer</b> subject: "Neither the teacher nor the students <b>were</b> late."</li></ul>
<div class="eg"><div class="lab">EXAMPLE</div>"The results of the survey of 500 students ___ surprising."<br>True subject: results (plural) → <b>were</b>.</div>
<div class="trap"><b>Watch out.</b> The noun right before the blank is often the decoy. In the example, "students" is closest — but "results" is the subject.</div>
`+QCH("en","The collection of manuscripts in the Khiva museum ___ more than 300 years old. Which choice is correct?",["are","is","were","have been"],1,"The subject is \"collection\" (singular); \"of manuscripts\" is a prepositional phrase."),
`<p>Подлежащее в единственном числе — глагол в единственном; во множественном — во множественном. SAT усложняет задачу, <b>пряча подлежащее</b>.</p>
<h3>Найди настоящее подлежащее</h3>
<ul><li>Вычеркни <b>предложные обороты</b> (of…, in…, with…, near…): «The box <s>of old letters</s> <b>is</b> on the shelf.»</li><li>Вычеркни <b>вставку</b> между запятыми: «The minaret, <s>together with its two towers,</s> <b>was</b> restored.»</li><li>Следи за <b>обратным порядком</b>: «Beyond the gates <b>stand</b> two ancient towers.» (подлежащее — towers)</li></ul>
<h3>Хитрые подлежащие</h3>
<ul><li><b>each, every, everyone, neither, either</b> → ед. ч.: «Each of the students <b>has</b> a tablet.»</li><li><b>Собирательные</b> (team, committee, family, group) → обычно ед. ч.: «The team <b>is</b> ready.»</li><li><b>neither… nor / either… or</b> → глагол согласуется с <b>ближайшим</b> подлежащим: «Neither the teacher nor the students <b>were</b> late.»</li></ul>
<div class="eg"><div class="lab">ПРИМЕР</div>«The results of the survey of 500 students ___ surprising.»<br>Настоящее подлежащее: results (мн. ч.) → <b>were</b>.</div>
<div class="trap"><b>Осторожно.</b> Существительное прямо перед пропуском часто — приманка. В примере ближе всех «students», но подлежащее — «results».</div>
`+QCH("ru","The collection of manuscripts in the Khiva museum ___ more than 300 years old. Какой вариант верен?",["are","is","were","have been"],1,"Подлежащее — «collection» (ед. ч.); «of manuscripts» — предложный оборот."),
`<p>Birlikdagi egaga birlikdagi feʼl, koʻplikdagiga koʻplikdagi feʼl. SAT buni <b>egani yashirib</b> qiyinlashtiradi.</p>
<h3>Haqiqiy egani top</h3>
<ul><li><b>Predlogli iboralarni</b> chiz (of…, in…, with…, near…): «The box <s>of old letters</s> <b>is</b> on the shelf.»</li><li>Vergullar orasidagi <b>qoʻshimchani</b> chiz: «The minaret, <s>together with its two towers,</s> <b>was</b> restored.»</li><li><b>Teskari tartibga</b> eʼtibor ber: «Beyond the gates <b>stand</b> two ancient towers.» (ega — towers)</li></ul>
<h3>Ayyor egalar</h3>
<ul><li><b>each, every, everyone, neither, either</b> → birlik: «Each of the students <b>has</b> a tablet.»</li><li><b>Jamlovchi otlar</b> (team, committee, family, group) → odatda birlik: «The team <b>is</b> ready.»</li><li><b>neither… nor / either… or</b> → feʼl <b>yaqinroq</b> egaga moslashadi: «Neither the teacher nor the students <b>were</b> late.»</li></ul>
<div class="eg"><div class="lab">MISOL</div>«The results of the survey of 500 students ___ surprising.»<br>Haqiqiy ega: results (koʻplik) → <b>were</b>.</div>
<div class="trap"><b>Ehtiyot boʻl.</b> Boʻsh joydan oldingi ot koʻpincha aldov. Misolda eng yaqini «students», lekin ega — «results».</div>
`+QCH("uz","The collection of manuscripts in the Khiva museum ___ more than 300 years old. Qaysi variant toʻgʻri?",["are","is","were","have been"],1,"Ega — «collection» (birlik); «of manuscripts» — predlogli ibora."))},
 {id:"l2",t:t("Pronouns and verb tense","Местоимения и времена глаголов","Olmoshlar va feʼl zamonlari"),mins:8,h:H(
`<p>Pronouns must <b>agree</b> with the noun they replace, and verbs must fit the <b>timeline</b> of the text.</p>
<h3>Pronoun agreement</h3>
<ul><li>Singular things → <b>it / its</b>: "The university updated <b>its</b> website." (not "their")</li><li>Plural → <b>they / their</b>: "The universities updated <b>their</b> websites."</li><li>People: <b>who</b>; things: <b>which / that</b>.</li></ul>
<h3>Verb tense</h3>
<ul><li>Look for <b>time words</b>: "in 1420" → past; "currently," "today" → present; "by next year" → future.</li><li><b>Past perfect</b> (had + past participle) = an action finished before another past action: "By the time the caravan arrived, the market <b>had closed</b>."</li><li>Keep the tense <b>consistent</b> with the surrounding sentences unless the time actually changes.</li></ul>
<div class="eg"><div class="lab">EXAMPLE</div>"In 1428, Ulugh Beg's astronomers ___ their observations."<br>Time word "1428" → past: <b>began</b> (not "begin," not "will begin").</div>
<div class="tip"><b>Key idea.</b> When describing what an author or a book <b>does</b>, the SAT uses the present: "In the novel, the hero <b>travels</b> to Khiva."</div>
<div class="trap"><b>Watch out.</b> Companies, teams and countries are singular: "The company announced <b>its</b> plan," never "their plan" on the SAT.</div>
`+QCH("en","The orchestra will perform ___ new program next week. Which choice is correct?",["their","its","it's","they're"],1,"\"The orchestra\" is a singular group: its."),
`<p>Местоимения должны <b>согласоваться</b> с существительным, которое заменяют, а глаголы — соответствовать <b>временной линии</b> текста.</p>
<h3>Согласование местоимений</h3>
<ul><li>Единственное число → <b>it / its</b>: «The university updated <b>its</b> website.» (не «their»)</li><li>Множественное → <b>they / their</b>: «The universities updated <b>their</b> websites.»</li><li>Люди — <b>who</b>; предметы — <b>which / that</b>.</li></ul>
<h3>Времена глаголов</h3>
<ul><li>Ищи <b>слова времени</b>: «in 1420» → прошедшее; «currently», «today» → настоящее; «by next year» → будущее.</li><li><b>Past perfect</b> (had + 3-я форма) — действие, завершённое до другого прошлого действия: «By the time the caravan arrived, the market <b>had closed</b>.»</li><li>Держи время <b>последовательным</b> с соседними предложениями, если время действительно не меняется.</li></ul>
<div class="eg"><div class="lab">ПРИМЕР</div>«In 1428, Ulugh Beg's astronomers ___ their observations.»<br>Слово времени «1428» → прошедшее: <b>began</b> (не «begin» и не «will begin»).</div>
<div class="tip"><b>Главное.</b> Когда описывают, что <b>делает</b> автор или книга, SAT использует настоящее время: «In the novel, the hero <b>travels</b> to Khiva.»</div>
<div class="trap"><b>Осторожно.</b> Компании, команды и страны — единственное число: «The company announced <b>its</b> plan», а не «their plan».</div>
`+QCH("ru","The orchestra will perform ___ new program next week. Какой вариант верен?",["their","its","it's","they're"],1,"«The orchestra» — коллектив в ед. ч.: its."),
`<p>Olmoshlar oʻzi almashtirgan otga <b>moslashishi</b>, feʼllar esa matnning <b>vaqt chizigʻiga</b> mos kelishi kerak.</p>
<h3>Olmosh moslashuvi</h3>
<ul><li>Birlik → <b>it / its</b>: «The university updated <b>its</b> website.» («their» emas)</li><li>Koʻplik → <b>they / their</b>: «The universities updated <b>their</b> websites.»</li><li>Odamlar — <b>who</b>; narsalar — <b>which / that</b>.</li></ul>
<h3>Feʼl zamonlari</h3>
<ul><li><b>Vaqt soʻzlarini</b> izla: «in 1420» → oʻtgan; «currently», «today» → hozirgi; «by next year» → kelasi.</li><li><b>Past perfect</b> (had + 3-shakl) — boshqa oʻtgan harakatdan oldin tugagan harakat: «By the time the caravan arrived, the market <b>had closed</b>.»</li><li>Vaqt haqiqatan oʻzgarmasa, zamonni qoʻshni gaplar bilan <b>izchil</b> saqla.</li></ul>
<div class="eg"><div class="lab">MISOL</div>«In 1428, Ulugh Beg's astronomers ___ their observations.»<br>Vaqt soʻzi «1428» → oʻtgan zamon: <b>began</b> («begin» ham, «will begin» ham emas).</div>
<div class="tip"><b>Asosiy gʻoya.</b> Muallif yoki kitob nima <b>qilishini</b> tasvirlashda SAT hozirgi zamonni ishlatadi: «In the novel, the hero <b>travels</b> to Khiva.»</div>
<div class="trap"><b>Ehtiyot boʻl.</b> Kompaniya, jamoa va davlatlar — birlik: «The company announced <b>its</b> plan», «their plan» emas.</div>
`+QCH("uz","The orchestra will perform ___ new program next week. Qaysi variant toʻgʻri?",["their","its","it's","they're"],1,"«The orchestra» — birlikdagi jamoa: its."))},
 {id:"l3",t:t("Modifiers and parallel structure","Определения и параллельные конструкции","Aniqlovchilar va parallel tuzilma"),mins:8,h:H(
`<p>Two last grammar rules make sentences logical: modifiers must sit next to what they describe, and lists must be built the same way.</p>
<h3>Dangling modifiers</h3>
<p>When a sentence starts with a descriptive phrase and a comma, the <b>first noun after the comma</b> must be the one doing that action.</p>
<div class="eg"><div class="lab">EXAMPLE</div>❌ Walking through the bazaar, the smell of fresh bread surprised me. (the smell was not walking)<br>✅ Walking through the bazaar, <b>I</b> was surprised by the smell of fresh bread.</div>
<h3>Parallel structure</h3>
<p>Items in a list or comparison must have the <b>same grammatical form</b>.</p>
<div class="eg"><div class="lab">EXAMPLE</div>❌ She likes reading, to paint, and dances.<br>✅ She likes <b>reading, painting, and dancing</b>.<br>❌ Bukhara's population is larger than Khiva.<br>✅ Bukhara's population is larger than <b>Khiva's</b> (or "than that of Khiva").</div>
<div class="tip"><b>Key idea.</b> On modifier questions, the four choices usually start with different nouns. Ask "who is doing the action?" and pick that noun.</div>
<div class="trap"><b>Watch out.</b> Compare like with like: a population with a population, not a population with a city.</div>
`+QCH("en","Having trained for months, ___ Which choice completes the sentence logically?",["the marathon was easy for Dilnoza.","Dilnoza finished the marathon easily.","the race went well.","it was easy to finish."],1,"Dilnoza did the training, so her name must come right after the comma."),
`<p>Два последних грамматических правила делают предложения логичными: определение стоит рядом с тем, что описывает, а элементы списка строятся одинаково.</p>
<h3>«Висящие» определения</h3>
<p>Если предложение начинается с описательного оборота и запятой, <b>первое существительное после запятой</b> должно быть тем, кто совершает это действие.</p>
<div class="eg"><div class="lab">ПРИМЕР</div>❌ Walking through the bazaar, the smell of fresh bread surprised me. (запах не гулял)<br>✅ Walking through the bazaar, <b>I</b> was surprised by the smell of fresh bread.</div>
<h3>Параллельная структура</h3>
<p>Элементы списка или сравнения должны иметь <b>одинаковую грамматическую форму</b>.</p>
<div class="eg"><div class="lab">ПРИМЕР</div>❌ She likes reading, to paint, and dances.<br>✅ She likes <b>reading, painting, and dancing</b>.<br>❌ Bukhara's population is larger than Khiva.<br>✅ Bukhara's population is larger than <b>Khiva's</b> (или «than that of Khiva»).</div>
<div class="tip"><b>Главное.</b> В вопросах на определения варианты обычно начинаются с разных существительных. Спроси «кто совершает действие?» и выбери это существительное.</div>
<div class="trap"><b>Осторожно.</b> Сравнивай сопоставимое: население с населением, а не население с городом.</div>
`+QCH("ru","Having trained for months, ___ Какой вариант логично завершает предложение?",["the marathon was easy for Dilnoza.","Dilnoza finished the marathon easily.","the race went well.","it was easy to finish."],1,"Тренировалась Дилноза — её имя должно стоять сразу после запятой."),
`<p>Oxirgi ikki grammatika qoidasi gaplarni mantiqiy qiladi: aniqlovchi tasvirlagan narsasi yonida turadi, roʻyxat elementlari esa bir xil tuziladi.</p>
<h3>«Osilib qolgan» aniqlovchilar</h3>
<p>Gap tasviriy ibora va vergul bilan boshlansa, <b>verguldan keyingi birinchi ot</b> aynan oʻsha harakatni bajaruvchi boʻlishi kerak.</p>
<div class="eg"><div class="lab">MISOL</div>❌ Walking through the bazaar, the smell of fresh bread surprised me. (hid sayr qilmagan)<br>✅ Walking through the bazaar, <b>I</b> was surprised by the smell of fresh bread.</div>
<h3>Parallel tuzilma</h3>
<p>Roʻyxat yoki taqqoslash elementlari <b>bir xil grammatik shaklda</b> boʻlishi kerak.</p>
<div class="eg"><div class="lab">MISOL</div>❌ She likes reading, to paint, and dances.<br>✅ She likes <b>reading, painting, and dancing</b>.<br>❌ Bukhara's population is larger than Khiva.<br>✅ Bukhara's population is larger than <b>Khiva's</b> (yoki «than that of Khiva»).</div>
<div class="tip"><b>Asosiy gʻoya.</b> Aniqlovchi savollarida variantlar odatda turli otlar bilan boshlanadi. «Harakatni kim bajaryapti?» deb soʻra va oʻsha otni tanla.</div>
<div class="trap"><b>Ehtiyot boʻl.</b> Taqqoslanadiganini taqqosla: aholini aholi bilan, shaharni emas.</div>
`+QCH("uz","Having trained for months, ___ Qaysi variant gapni mantiqiy yakunlaydi?",["the marathon was easy for Dilnoza.","Dilnoza finished the marathon easily.","the race went well.","it was easy to finish."],1,"Mashq qilgan — Dilnoza, shuning uchun uning ismi verguldan keyin darhol kelishi kerak."))}],
 prac:[
 M("The paintings in the new gallery ___ by artists from five countries.<br>Which choice conforms to the conventions of Standard English?",["was created","were created","is created","has been created"],1,t("Subject \"paintings\" is plural → were.","Подлежащее «paintings» во мн. ч. → were.","Ega «paintings» koʻplikda → were.")),
 M("Every one of the volunteers ___ a certificate at the ceremony.<br>Which choice is correct?",["receive","receives","were receiving","have received"],1,t("\"Every one\" is singular → receives.","«Every one» — ед. ч. → receives.","«Every one» — birlik → receives.")),
 M("By the time the rescue team reached the village, the floodwaters ___<br>Which choice is correct?",["recede","had receded","will recede","are receding"],1,t("Finished before another past event → past perfect.","Завершено до другого события в прошлом → past perfect.","Boshqa oʻtgan voqeadan oldin tugagan → past perfect.")),
 M("The city council voted to expand ___ public transport network.<br>Which choice is correct?",["their","its","it's","there"],1,t("\"The city council\" is singular → its.","«The city council» — ед. ч. → its.","«The city council» — birlik → its.")),
 M("Built in the fifteenth century, ___<br>Which choice completes the sentence logically?",["tourists still admire the madrasa.","the madrasa still attracts tourists.","many people visit it today.","we can still see the madrasa."],1,t("The madrasa was built, so it must follow the comma.","Построено медресе — оно должно стоять после запятой.","Madrasa qurilgan — u verguldan keyin kelishi kerak.")),
 M("The program teaches students to code, to design robots, and ___<br>Which choice is correct?",["presenting their ideas","to present their ideas","they present ideas","presentation"],1,t("Parallel list: to code, to design, to present.","Параллельный ряд: to code, to design, to present.","Parallel qator: to code, to design, to present.")),
 M("Neither the coach nor the players ___ happy with the referee's decision.<br>Which choice is correct?",["was","were","is","has been"],1,t("Agree with the closer subject \"players\" → were.","Согласуй с ближайшим «players» → were.","Yaqinroq «players» bilan moslash → were."))],
 quiz:[
 M("A list of three of the region's crafts ___ on the museum's wall.<br>Which choice is correct?",["hang","hangs","are hanging","have hung"],1,t("Subject \"list\" is singular.","Подлежащее «list» — ед. ч.","Ega «list» — birlik.")),
 M("In the novel, the narrator ___ how she learned to weave carpets.<br>Which choice is correct?",["describe","describes","had described","will describe"],1,t("Literary present: describes.","Литературное настоящее: describes.","Adabiy hozirgi zamon: describes.")),
 M("Which sentence has a dangling modifier?",["Tired after the trip, Sardor went to bed early.","Tired after the trip, the bed looked inviting.","Sardor, tired after the trip, slept.","After the trip, Sardor was tired."],1,t("The bed was not tired.","Кровать не уставала.","Karavot charchamagan.")),
 M("The climate of Tashkent is drier than ___<br>Which choice is correct?",["Batumi","that of Batumi","Batumi's city","in Batumi"],1,t("Compare climate with climate: \"that of Batumi.\"","Сравниваем климат с климатом: «that of Batumi».","Iqlimni iqlim bilan solishtir: «that of Batumi».")),
 M("The research team presented ___ findings at the conference.<br>Which choice is correct?",["its","their","it's","they're"],0,t("A team (singular) → its.","Команда (ед. ч.) → its.","Jamoa (birlik) → its."))],
 cards:[C("True subject",t("Cross out \"of…\" phrases and extra info","Вычеркни обороты «of…» и вставки","«of…» iboralari va qoʻshimchani chiz")),C("each / every / neither",t("Singular verb","Глагол в ед. ч.","Birlikdagi feʼl")),C("Collective nouns",t("team, committee, family → singular (its)","team, committee, family → ед. ч. (its)","team, committee, family → birlik (its)")),C("Past perfect",t("had + V3: finished before another past action","had + V3: раньше другого прошлого действия","had + V3: boshqa oʻtgan harakatdan oldin")),C("Dangling modifier",t("The noun after the comma must do the action","Существительное после запятой выполняет действие","Verguldan keyingi ot harakatni bajaradi")),C("Parallelism",t("Same form in lists and comparisons","Одинаковая форма в списках и сравнениях","Roʻyxat va taqqoslashda bir xil shakl"))]},

/* ===================================================================== 8 */
{id:"rw-expr",em:"🪄",color:"#5fe0e6",icon:"wand",title:t("Expression of Ideas","Выражение идей","Fikrni ifodalash"),tag:t("Transitions that fit the logic, and notes turned into sentences that meet a goal.","Связки, соответствующие логике, и заметки, превращённые в предложение под конкретную цель.","Mantiqqa mos bogʻlovchilar va maqsadga mos gapga aylantirilgan qaydlar."),
 boss:t("The Bridge Keeper","Хранитель мостов","Koʻprik qoʻriqchisi"),hue:185,
 lessons:[
 {id:"l1",t:t("Transitions","Связующие слова","Bogʻlovchi soʻzlar"),mins:8,h:H(
`<p>Transition questions ask for the word or phrase that shows the right <b>logical relationship</b> between two sentences. You don't need a dictionary — you need to name the relationship.</p>
<h3>The relationships</h3>
<table class="tbl" style="width:100%;border-collapse:collapse;margin:12px 0"><tr><td><b>Addition</b></td><td>moreover, furthermore, in addition, also</td></tr><tr><td><b>Contrast</b></td><td>however, nevertheless, by contrast, still, yet</td></tr><tr><td><b>Cause → effect</b></td><td>therefore, thus, consequently, as a result</td></tr><tr><td><b>Example</b></td><td>for example, for instance, specifically</td></tr><tr><td><b>Sequence</b></td><td>first, subsequently, then, finally, meanwhile</td></tr><tr><td><b>Similarity</b></td><td>likewise, similarly</td></tr><tr><td><b>Emphasis / restating</b></td><td>in fact, indeed, in other words, that is</td></tr><tr><td><b>Concession</b></td><td>granted, admittedly, of course</td></tr></table>
<h3>The method</h3>
<div class="fbox">Cover the choices → read the sentence before and the sentence with the blank → name the relationship → choose</div>
<div class="eg"><div class="lab">EXAMPLE</div>"The new metro line cost twice the planned budget. ___, it carries three times as many passengers as expected."<br>Relationship: a negative fact, then a positive one → <b>contrast</b>: "Nevertheless" or "Still."</div>
<div class="tip"><b>Key idea.</b> If two choices belong to the same category (e.g. "therefore" and "thus"), neither can be the single right answer.</div>
<div class="trap"><b>Watch out.</b> Read <b>both</b> sentences fully. The relationship depends on the whole idea, not on one word.</div>
`+QCH("en","Ancient Samarkand was a major trading city. ___, merchants from China, India and Persia met in its bazaars. Which choice completes the text with the most logical transition?",["However","For example","In contrast","Nevertheless"],1,"The second sentence gives an example of trade — \"For example.\""),
`<p>Вопросы на связки просят выбрать слово, которое показывает верную <b>логическую связь</b> между двумя предложениями. Словарь не нужен — нужно назвать тип связи.</p>
<h3>Типы связи</h3>
<table class="tbl" style="width:100%;border-collapse:collapse;margin:12px 0"><tr><td><b>Добавление</b></td><td>moreover, furthermore, in addition, also</td></tr><tr><td><b>Контраст</b></td><td>however, nevertheless, by contrast, still, yet</td></tr><tr><td><b>Причина → следствие</b></td><td>therefore, thus, consequently, as a result</td></tr><tr><td><b>Пример</b></td><td>for example, for instance, specifically</td></tr><tr><td><b>Последовательность</b></td><td>first, subsequently, then, finally, meanwhile</td></tr><tr><td><b>Сходство</b></td><td>likewise, similarly</td></tr><tr><td><b>Усиление / пояснение</b></td><td>in fact, indeed, in other words, that is</td></tr><tr><td><b>Уступка</b></td><td>granted, admittedly, of course</td></tr></table>
<h3>Метод</h3>
<div class="fbox">Закрой варианты → прочитай предыдущее предложение и предложение с пропуском → назови тип связи → выбери</div>
<div class="eg"><div class="lab">ПРИМЕР</div>«The new metro line cost twice the planned budget. ___, it carries three times as many passengers as expected.»<br>Связь: негативный факт, затем позитивный → <b>контраст</b>: «Nevertheless» или «Still».</div>
<div class="tip"><b>Главное.</b> Если два варианта из одной категории (например, «therefore» и «thus»), ни один не может быть единственно верным.</div>
<div class="trap"><b>Осторожно.</b> Читай <b>оба</b> предложения полностью. Связь зависит от всей мысли, а не от одного слова.</div>
`+QCH("ru","Ancient Samarkand was a major trading city. ___, merchants from China, India and Persia met in its bazaars. Какая связка логичнее всего?",["However","For example","In contrast","Nevertheless"],1,"Второе предложение — пример торговли: «For example»."),
`<p>Bogʻlovchi savollari ikki gap orasidagi toʻgʻri <b>mantiqiy munosabatni</b> koʻrsatadigan soʻzni soʻraydi. Lugʻat kerak emas — munosabat turini nomlash kerak.</p>
<h3>Munosabat turlari</h3>
<table class="tbl" style="width:100%;border-collapse:collapse;margin:12px 0"><tr><td><b>Qoʻshimcha</b></td><td>moreover, furthermore, in addition, also</td></tr><tr><td><b>Qarama-qarshilik</b></td><td>however, nevertheless, by contrast, still, yet</td></tr><tr><td><b>Sabab → oqibat</b></td><td>therefore, thus, consequently, as a result</td></tr><tr><td><b>Misol</b></td><td>for example, for instance, specifically</td></tr><tr><td><b>Ketma-ketlik</b></td><td>first, subsequently, then, finally, meanwhile</td></tr><tr><td><b>Oʻxshashlik</b></td><td>likewise, similarly</td></tr><tr><td><b>Kuchaytirish / izoh</b></td><td>in fact, indeed, in other words, that is</td></tr><tr><td><b>Yon berish</b></td><td>granted, admittedly, of course</td></tr></table>
<h3>Usul</h3>
<div class="fbox">Variantlarni yop → oldingi gapni va boʻsh joyli gapni oʻqi → munosabatni nomla → tanla</div>
<div class="eg"><div class="lab">MISOL</div>«The new metro line cost twice the planned budget. ___, it carries three times as many passengers as expected.»<br>Munosabat: salbiy fakt, keyin ijobiy → <b>qarama-qarshilik</b>: «Nevertheless» yoki «Still».</div>
<div class="tip"><b>Asosiy gʻoya.</b> Ikki variant bir toifadan boʻlsa (masalan, «therefore» va «thus»), hech biri yagona toʻgʻri javob boʻla olmaydi.</div>
<div class="trap"><b>Ehtiyot boʻl.</b> <b>Ikkala</b> gapni toʻliq oʻqi. Munosabat bitta soʻzga emas, butun fikrga bogʻliq.</div>
`+QCH("uz","Ancient Samarkand was a major trading city. ___, merchants from China, India and Persia met in its bazaars. Qaysi bogʻlovchi eng mantiqiy?",["However","For example","In contrast","Nevertheless"],1,"Ikkinchi gap savdoga misol: «For example»."))},
 {id:"l2",t:t("Using a student's notes","Работа с заметками ученика","Oʻquvchi qaydlari bilan ishlash"),mins:8,h:H(
`<p>Rhetorical synthesis questions show a student's <b>notes</b> and then state a <b>goal</b>: "The student wants to emphasize…", "…to introduce X to an audience unfamiliar with it", "…to compare…". Your job: pick the sentence that achieves <b>that exact goal</b>.</p>
<h3>The method</h3>
<div class="fbox">Skip the notes → read the goal → check each choice against the goal → use the notes only to confirm accuracy</div>
${NOTES}
<div class="eg"><div class="lab">EXAMPLE</div>Goal: <i>emphasize the lasting influence of Ulugh Beg's work.</i><br>✅ "Ulugh Beg's star tables were so accurate that European astronomers still used them centuries later."<br>❌ "Ulugh Beg built an observatory in Samarkand in the 1420s." — true, but says nothing about lasting influence.</div>
<h3>Common goals and what they need</h3>
<ul><li><b>Introduce to an unfamiliar audience</b> → explain who/what it is (name + description).</li><li><b>Emphasize a similarity / difference</b> → both items + a comparison word.</li><li><b>Present a finding / a method</b> → the result / how it was done.</li></ul>
<div class="trap"><b>Watch out.</b> Every choice is usually accurate. Accuracy is not the test — the goal is.</div>
`+QCH("en",NOTES+"The student wants to describe the size of the observatory's main instrument. Which choice most effectively uses relevant information from the notes?",["Ulugh Beg ruled Samarkand.","The observatory's main instrument, a meridian arc, had a radius of about 40 metres.","His astronomers catalogued more than 1,000 stars.","European astronomers used his tables."],1,"Only this choice gives the instrument's size."),
`<p>Вопросы rhetorical synthesis показывают <b>заметки</b> ученика и <b>цель</b>: «The student wants to emphasize…», «…to introduce X to an audience unfamiliar with it», «…to compare…». Твоя задача — выбрать предложение, которое выполняет <b>именно эту цель</b>.</p>
<h3>Метод</h3>
<div class="fbox">Пропусти заметки → прочитай цель → проверь каждый вариант по цели → заметки — только чтобы проверить точность</div>
${NOTES}
<div class="eg"><div class="lab">ПРИМЕР</div>Цель: <i>подчеркнуть долгое влияние работ Улугбека.</i><br>✅ «Ulugh Beg's star tables were so accurate that European astronomers still used them centuries later.»<br>❌ «Ulugh Beg built an observatory in Samarkand in the 1420s.» — верно, но ничего не говорит о долгом влиянии.</div>
<h3>Частые цели и что им нужно</h3>
<ul><li><b>Представить незнакомой аудитории</b> → объяснить, кто/что это (имя + описание).</li><li><b>Подчеркнуть сходство / различие</b> → оба предмета + слово сравнения.</li><li><b>Представить результат / метод</b> → итог / как это сделали.</li></ul>
<div class="trap"><b>Осторожно.</b> Обычно все варианты фактически верны. Проверяется не точность, а цель.</div>
`+QCH("ru",NOTES+"Ученик хочет описать размер главного инструмента обсерватории. Какой вариант лучше всего использует нужную информацию из заметок?",["Ulugh Beg ruled Samarkand.","The observatory's main instrument, a meridian arc, had a radius of about 40 metres.","His astronomers catalogued more than 1,000 stars.","European astronomers used his tables."],1,"Только этот вариант называет размер инструмента."),
`<p>Rhetorical synthesis savollari oʻquvchining <b>qaydlarini</b> va <b>maqsadni</b> koʻrsatadi: «The student wants to emphasize…», «…to introduce X to an audience unfamiliar with it», «…to compare…». Vazifang — <b>aynan shu maqsadni</b> bajaradigan gapni tanlash.</p>
<h3>Usul</h3>
<div class="fbox">Qaydlarni oʻtkazib yubor → maqsadni oʻqi → har bir variantni maqsad bilan tekshir → qaydlar faqat aniqlikni tasdiqlash uchun</div>
${NOTES}
<div class="eg"><div class="lab">MISOL</div>Maqsad: <i>Ulugʻbek ishining uzoq davom etgan taʼsirini taʼkidlash.</i><br>✅ «Ulugh Beg's star tables were so accurate that European astronomers still used them centuries later.»<br>❌ «Ulugh Beg built an observatory in Samarkand in the 1420s.» — rost, lekin uzoq taʼsir haqida hech narsa demaydi.</div>
<h3>Keng tarqalgan maqsadlar va ularga nima kerak</h3>
<ul><li><b>Notanish auditoriyaga tanishtirish</b> → kim/nima ekanini tushuntirish (nom + tavsif).</li><li><b>Oʻxshashlik / farqni taʼkidlash</b> → ikkala narsa + taqqoslash soʻzi.</li><li><b>Natija / usulni taqdim etish</b> → natija / qanday qilingani.</li></ul>
<div class="trap"><b>Ehtiyot boʻl.</b> Odatda barcha variantlar aniq. Aniqlik emas, maqsad tekshiriladi.</div>
`+QCH("uz",NOTES+"Oʻquvchi rasadxona asosiy asbobining oʻlchamini tasvirlamoqchi. Qaysi variant qaydlardagi kerakli maʼlumotdan eng samarali foydalanadi?",["Ulugh Beg ruled Samarkand.","The observatory's main instrument, a meridian arc, had a radius of about 40 metres.","His astronomers catalogued more than 1,000 stars.","European astronomers used his tables."],1,"Faqat shu variant asbob oʻlchamini aytadi."))}],
 prac:[
 M("Cotton needs a great deal of water. ___, farmers in dry regions are experimenting with less thirsty crops.<br>Which choice completes the text with the most logical transition?",["For instance","As a result","Similarly","In contrast"],1,t("High water need → farmers try other crops: cause → effect.","Большая потребность в воде → фермеры пробуют другие культуры: следствие.","Koʻp suv talabi → fermerlar boshqa ekinlarni sinaydi: oqibat.")),
 M("The first test of the rocket failed. ___, the engineers learned enough from the failure to succeed a month later.<br>Which choice completes the text with the most logical transition?",["Still","Therefore","For example","Similarly"],0,t("A failure, then success despite it: contrast.","Неудача, а затем успех вопреки ей: контраст.","Muvaffaqiyatsizlik, soʻng unga qaramay muvaffaqiyat: qarama-qarshilik.")),
 M("Fresh water covers only a small part of Earth's surface. ___, about 97% of all water on the planet is salty.<br>Which choice completes the text with the most logical transition?",["In fact","However","Meanwhile","For instance"],0,t("The second sentence strengthens the first: emphasis.","Второе предложение усиливает первое: усиление.","Ikkinchi gap birinchisini kuchaytiradi: taʼkid.")),
 M("Notes: • Afrosiyob is an ancient site in Samarkand. • Its 7th-century murals show ambassadors from many lands. • The murals are in the Afrosiyob Museum.<br>The student wants to introduce Afrosiyob to an audience unfamiliar with it. Which choice best achieves this goal?",["The murals are in a museum.","Afrosiyob, an ancient site in Samarkand, is famous for 7th-century murals showing ambassadors from many lands.","Ambassadors came from many lands.","Many museums have murals."],1,t("It names the site, says what and where it is, and why it matters.","Называет место, говорит, что это и где, и чем оно известно.","Joyni nomlaydi, nima va qayerdaligini, nimasi bilan mashhurligini aytadi.")),
 M("Notes: • Lake A is 20 km long. • Lake B is 60 km long. • Both are in the same valley.<br>The student wants to emphasize a difference between the lakes. Which choice best achieves this goal?",["Both lakes are in the same valley.","Lake B is three times as long as Lake A.","Lake A is 20 km long.","Lakes can be long."],1,t("Compares the two lakes directly.","Прямо сравнивает два озера.","Ikki koʻlni bevosita solishtiradi.")),
 M("Bukhara's old city has more than 140 protected monuments. ___, UNESCO added it to the World Heritage List in 1993.<br>Which choice completes the text with the most logical transition?",["Nevertheless","Fittingly","For example","Instead"],1,t("The listing is a natural, fitting consequence of the monuments.","Включение в список — закономерный итог: Fittingly.","Roʻyxatga kiritilish — tabiiy natija: Fittingly."))],
 quiz:[
 M("\"Moreover\" signals…",["contrast","addition","example","time"],1,t("Moreover = in addition.","Moreover = кроме того.","Moreover = bundan tashqari.")),
 M("If \"therefore\" and \"thus\" both appear as choices, then…",["both are correct","neither is the single correct answer","choose the shorter","choose therefore"],1,t("They mean the same thing, so neither can be the only answer.","Они означают одно и то же — ни одно не может быть единственным ответом.","Bir xil maʼnoda — hech biri yagona javob boʻla olmaydi.")),
 M("Many people think owls are wise. ___, owls are not more intelligent than many other birds.<br>Which choice is most logical?",["Similarly","In reality","For example","As a result"],1,t("Belief vs. fact: \"In reality.\"","Убеждение против факта: «In reality».","Eʼtiqod va haqiqat: «In reality».")),
 M("In a notes question, which matters most?",["The goal stated in the question","The longest note","The first note","How many notes there are"],0,t("The correct choice fulfils the stated goal.","Верный вариант выполняет заявленную цель.","Toʻgʻri variant belgilangan maqsadni bajaradi.")),
 M("The archaeologists first mapped the site. ___, they began digging in the most promising areas.<br>Which choice is most logical?",["Subsequently","However","For instance","Likewise"],0,t("A sequence of steps: \"Subsequently.\"","Последовательность шагов: «Subsequently».","Qadamlar ketma-ketligi: «Subsequently»."))],
 cards:[C("Contrast",t("however · nevertheless · by contrast · still · yet","however · nevertheless · by contrast · still · yet","however · nevertheless · by contrast · still · yet")),C("Cause → effect",t("therefore · thus · consequently · as a result","therefore · thus · consequently · as a result","therefore · thus · consequently · as a result")),C("Addition",t("moreover · furthermore · in addition","moreover · furthermore · in addition","moreover · furthermore · in addition")),C("Example",t("for example · for instance · specifically","for example · for instance · specifically","for example · for instance · specifically")),C("Notes questions",t("Read the GOAL; accuracy alone is not enough","Читай ЦЕЛЬ; одной точности мало","MAQSADni oʻqi; faqat aniqlik yetmaydi")),C("Same-category choices",t("If two mean the same, neither is the answer","Если два значат одно и то же — оба неверны","Ikkisi bir xil maʼnoda boʻlsa — ikkalasi ham notoʻgʻri"))]}
]);

var CB="College Board",OWL="Purdue OWL",UNC="UNC Writing Center";
QLINKS("rw-evid",[QL_("v",t("Video: Command of Evidence (textual)","Видео: доказательства в тексте","Video: matndagi dalillar"),"YouTube",ytSearch("SAT command of evidence textual strategy")),QL_("v",t("Video: Reading tables and graphs on the SAT","Видео: таблицы и графики на SAT","Video: SATda jadval va grafiklar"),"YouTube",ytSearch("SAT command of evidence quantitative graphs")),QL_("p",t("Official practice questions","Официальные практические вопросы","Rasmiy mashq savollari"),CB,"https://satsuiteeducatorquestionbank.collegeboard.org/")]);
QLINKS("rw-bound",[QL_("a",t("Run-ons, comma splices and fused sentences","Run-on, comma splice и слитные предложения","Run-on, comma splice va qoʻshilib ketgan gaplar"),OWL,"https://owl.purdue.edu/owl/general_writing/punctuation/independent_and_dependent_clauses/runonsentences.html"),QL_("a",t("Commas with nonessential elements","Запятые и необязательные элементы","Majburiy boʻlmagan qism va vergul"),OWL,"https://owl.purdue.edu/owl/general_writing/punctuation/commas/commas_with_nonessential_elements.html"),QL_("a",t("Commas vs. semicolons","Запятые и точки с запятой","Vergul va nuqtali vergul"),OWL,"https://owl.purdue.edu/owl/general_writing/punctuation/commas/commas_vs_semicolons.html"),QL_("a",t("The apostrophe","Апостроф","Apostrof"),OWL,"https://owl.purdue.edu/owl/general_writing/punctuation/apostrophe_introduction.html"),QL_("a",t("Fragments and run-ons","Фрагменты и run-on","Fragment va run-on"),UNC,"https://writingcenter.unc.edu/tips-and-tools/fragments-and-run-ons/"),QL_("v",t("Video: SAT punctuation rules","Видео: пунктуация на SAT","Video: SAT tinish belgilari"),"YouTube",ytSearch("SAT boundaries punctuation semicolon colon comma rules"))]);
QLINKS("rw-form",[QL_("a",t("Subject–verb agreement","Согласование подлежащего и сказуемого","Ega va kesim moslashuvi"),OWL,"https://owl.purdue.edu/owl/general_writing/grammar/subject_verb_agreement.html"),QL_("a",t("Sentence punctuation patterns","Схемы пунктуации предложений","Gap tinish belgilari sxemalari"),OWL,"https://owl.purdue.edu/owl/general_writing/punctuation/sentence_punctuation_patterns.html"),QL_("v",t("Video: Dangling modifiers","Видео: висящие определения","Video: osilib qolgan aniqlovchilar"),"YouTube",ytSearch("SAT dangling modifier grammar")),QL_("v",t("Video: SAT grammar — verbs and pronouns","Видео: грамматика SAT — глаголы и местоимения","Video: SAT grammatikasi — feʼl va olmoshlar"),"YouTube",ytSearch("SAT form structure sense subject verb agreement pronouns"))]);
QLINKS("rw-expr",[QL_("a",t("Transitions and transitional devices","Связки и переходы","Bogʻlovchilar va oʻtish vositalari"),OWL,"https://owl.purdue.edu/owl/general_writing/academic_writing/transitions_and_transitional_devices/index.html"),QL_("a",t("Transitions","Связки","Bogʻlovchilar"),UNC,"https://writingcenter.unc.edu/tips-and-tools/transitions/"),QL_("v",t("Video: Rhetorical synthesis (notes) questions","Видео: вопросы с заметками","Video: qaydli savollar"),"YouTube",ytSearch("SAT rhetorical synthesis student notes questions")),QL_("v",t("Video: SAT transitions","Видео: связки на SAT","Video: SAT bogʻlovchilari"),"YouTube",ytSearch("digital SAT transitions questions strategy"))]);

/* ---------------- word of the day (Library Citadel home) ---------------- */
var WD=[["ambiguous","open to more than one meaning","неоднозначный","koʻp maʼnoli","The ending was ambiguous: readers still argue about it."],["arbitrary","based on chance, not reason","произвольный","asossiz","The rule seemed arbitrary, so nobody followed it."],["bolster","to support or strengthen","подкреплять","mustahkamlamoq","New data bolster the theory."],["candid","honest and direct","откровенный","samimiy","She gave a candid review of her own mistakes."],["corroborate","to confirm with evidence","подтверждать","tasdiqlamoq","A second study corroborated the results."],["credible","believable","заслуживающий доверия","ishonchli","The witness gave a credible account."],["discern","to notice or recognize","различать","farqlamoq","It is hard to discern a pattern in so little data."],["disparate","very different","разнородный","keskin farqli","The book links disparate ideas from art and physics."],["elusive","hard to find or understand","неуловимый","qoʻlga ilinmas","A cure remains elusive."],["empirical","based on observation","эмпирический","tajribaga asoslangan","The claim lacks empirical support."],["exacerbate","to make worse","усугублять","yomonlashtirmoq","Dry winds exacerbated the fire."],["feasible","possible to do","осуществимый","amalga oshsa boʻladigan","Is the plan feasible on our budget?"],["hinder","to slow down or block","препятствовать","toʻsqinlik qilmoq","Fog hindered the search."],["inevitable","certain to happen","неизбежный","muqarrar","Some mistakes are inevitable when you learn."],["mitigate","to make less severe","смягчать","yumshatmoq","Trees mitigate summer heat in cities."],["novel","new and original","новый, оригинальный","yangi","She proposed a novel method."],["plausible","seeming reasonable","правдоподобный","ishonarli","That is a plausible explanation."],["pragmatic","practical","прагматичный","amaliy","They took a pragmatic approach."],["prevalent","widespread","распространённый","keng tarqalgan","The habit is prevalent among teenagers."],["scrutinize","to examine closely","тщательно изучать","sinchiklab tekshirmoq","Editors scrutinize every claim."],["undermine","to weaken","подрывать","zaiflashtirmoq","Errors undermined the whole report."],["conspicuous","easy to notice","бросающийся в глаза","koʻzga tashlanadigan","Her red coat was conspicuous in the crowd."],["meticulous","very careful about details","дотошный","sinchkov","He kept meticulous notes."],["skeptical","doubtful; wants proof","скептичный","shubhali","The judge was skeptical of the story."]];
QEXTRA.english=function(){var d=Math.floor(Date.now()/864e5),w=WD[d%WD.length],m=LANG()==="ru"?w[2]:LANG()==="uz"?w[3]:w[1];
  return '<div class="card pad q-wd"><h3>'+ic("quill")+' '+T3("Word of the day","Слово дня","Kun soʻzi")+'</h3><div class="q-wd-w">'+w[0]+'</div><div class="q-wd-p">'+esc(m)+(LANG()!=="en"?' · <i>'+esc(w[1])+'</i>':'')+'</div><p class="q-wd-e">“'+esc(w[4])+'”</p><div class="row" style="display:flex;gap:8px"><button class="btn sm" onclick="try{sayWord(\''+w[0]+'\')}catch(e){}">'+ic("speak")+T3("Hear it","Послушать","Tinglash")+'</button><button class="btn sm ghost" onclick="go(\'/cards/rw-words\')">'+ic("cards")+T3("Flashcards","Карточки","Kartochkalar")+'</button></div></div>'};
})();
