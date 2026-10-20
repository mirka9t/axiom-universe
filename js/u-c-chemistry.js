/* =====================================================================
   AXIOM UNIVERSE — CHEMISTRY · Science system
   Atoms, the periodic table, bonds, reactions, the mole and pH.
   English, Russian and Uzbek.
   ===================================================================== */
(function(){var t=tri,M=QM,N=QNUM,C=QCARD;function H(en,ru,uz){return {en:en,ru:ru,uz:uz}}
var WK="Wikipedia",KA="Khan Academy",OS="OpenStax",PH="PhET",RSC="Royal Society of Chemistry";
QUNITS("chemistry",[
/* ===================================================================== 1 */
{id:"ch-atoms",em:"⚛️",color:"#7cf0c2",icon:"atom",title:t("Atoms & the Periodic Table","Атомы и периодическая таблица","Atomlar va davriy jadval"),tag:t("What everything is made of, and the map chemists use to predict how elements behave.","Из чего состоит всё вокруг — и карта, по которой химики предсказывают свойства элементов.","Hamma narsa nimadan tuzilgan va kimyogarlar elementlar xossasini oldindan aytish uchun foydalanadigan xarita."),
 boss:t("The Isotope Hydra","Изотопная гидра","Izotop gidrasi"),hue:160,
 lessons:[
 {id:"l1",t:t("Inside the atom","Внутри атома","Atom ichida"),mins:11,h:H(
`<p>Everything you can touch — water, air, your own body — is made of tiny particles called <b>atoms</b>. They are so small that a single grain of sand contains more atoms than there are grains of sand on every beach on Earth. Chemistry is the science of how atoms combine and rearrange.</p>
<h3>Three particles</h3>
<p>An atom has a tiny, heavy <b>nucleus</b> in the centre, surrounded by a cloud of <b>electrons</b>.</p>
<ul><li><b>Protons</b> — in the nucleus, charge <b>+1</b>, mass about 1 unit.</li><li><b>Neutrons</b> — in the nucleus, charge <b>0</b>, mass about 1 unit.</li><li><b>Electrons</b> — around the nucleus, charge <b>−1</b>, almost no mass (about 1/1840 of a proton).</li></ul>
<p>In a neutral atom the number of electrons equals the number of protons, so the charges cancel. If the nucleus were the size of a football in the middle of a stadium, the electrons would be like specks of dust in the top seats — an atom is mostly empty space.</p>
<h3>Atomic number and mass number</h3>
<div class="fbox">atomic number (Z) = number of protons        mass number (A) = protons + neutrons        neutrons = A − Z</div>
<p>The <b>atomic number</b> is the atom's identity card: every atom with 6 protons is carbon, every atom with 8 is oxygen. Change the number of protons and you have a different element.</p>
<div class="eg"><div class="lab">EXAMPLE</div>Sodium: Z = 11, A = 23.<br>protons = 11, electrons = 11 (neutral), neutrons = 23 − 11 = <b>12</b>.</div>
<h3>Isotopes</h3>
<p><b>Isotopes</b> are atoms of the same element with <b>different numbers of neutrons</b>. Carbon-12 has 6 neutrons; carbon-14 has 8. They behave the same in reactions (the electrons are the same), but carbon-14 is radioactive and slowly decays — which lets scientists date ancient bones and wood.</p>
<h3>Electron shells and ions</h3>
<p>Electrons sit in <b>shells</b> (energy levels). The first shell holds up to 2 electrons, the second up to 8, and for the first 20 elements the third also fills to 8. The electrons in the outer shell — <b>valence electrons</b> — decide how an atom reacts. An atom that gains or loses electrons becomes an <b>ion</b>: losing electrons gives a positive ion (Na⁺), gaining gives a negative ion (Cl⁻).</p>
<div class="trap"><b>Trap.</b> Ions change the number of ELECTRONS, never protons. Na⁺ still has 11 protons — it is still sodium — but only 10 electrons.</div>
<div class="tip"><b>Key idea.</b> Protons decide WHICH element; neutrons decide WHICH isotope; electrons decide HOW it reacts.</div>
`+QCH("en","Chlorine has atomic number 17 and mass number 35. How many neutrons does it have?",["18","17","35","52"],0,"neutrons = 35 − 17 = 18."),
`<p>Всё, что можно потрогать, — вода, воздух, твоё тело — состоит из крошечных частиц — <b>атомов</b>. Они настолько малы, что в одной песчинке атомов больше, чем песчинок на всех пляжах Земли. Химия — наука о том, как атомы соединяются и перестраиваются.</p>
<h3>Три частицы</h3>
<p>В центре атома — крошечное тяжёлое <b>ядро</b>, вокруг него — облако <b>электронов</b>.</p>
<ul><li><b>Протоны</b> — в ядре, заряд <b>+1</b>, масса около 1 единицы.</li><li><b>Нейтроны</b> — в ядре, заряд <b>0</b>, масса около 1 единицы.</li><li><b>Электроны</b> — вокруг ядра, заряд <b>−1</b>, массы почти нет (около 1/1840 массы протона).</li></ul>
<p>В нейтральном атоме электронов столько же, сколько протонов, и заряды компенсируются. Если бы ядро было размером с футбольный мяч в центре стадиона, электроны были бы пылинками на верхних трибунах — атом почти полностью пуст.</p>
<h3>Порядковый номер и массовое число</h3>
<div class="fbox">порядковый номер (Z) = число протонов        массовое число (A) = протоны + нейтроны        нейтроны = A − Z</div>
<p><b>Порядковый номер</b> — паспорт атома: любой атом с 6 протонами — это углерод, с 8 — кислород. Измени число протонов — получится другой элемент.</p>
<div class="eg"><div class="lab">ПРИМЕР</div>Натрий: Z = 11, A = 23.<br>протонов = 11, электронов = 11 (атом нейтрален), нейтронов = 23 − 11 = <b>12</b>.</div>
<h3>Изотопы</h3>
<p><b>Изотопы</b> — атомы одного элемента с <b>разным числом нейтронов</b>. У углерода-12 6 нейтронов, у углерода-14 — 8. В реакциях они ведут себя одинаково (электроны те же), но углерод-14 радиоактивен и медленно распадается — это позволяет датировать древние кости и дерево.</p>
<h3>Электронные оболочки и ионы</h3>
<p>Электроны располагаются на <b>оболочках</b> (энергетических уровнях). Первая вмещает до 2 электронов, вторая — до 8, а у первых 20 элементов и третья заполняется до 8. Электроны внешней оболочки — <b>валентные</b> — определяют, как атом вступает в реакции. Атом, который отдал или принял электроны, становится <b>ионом</b>: отдал — положительный ион (Na⁺), принял — отрицательный (Cl⁻).</p>
<div class="trap"><b>Ловушка.</b> У иона меняется число ЭЛЕКТРОНОВ, а не протонов. В Na⁺ по-прежнему 11 протонов — это всё ещё натрий, — но только 10 электронов.</div>
<div class="tip"><b>Главное.</b> Протоны определяют, КАКОЙ это элемент; нейтроны — КАКОЙ изотоп; электроны — КАК он реагирует.</div>
`+QCH("ru","У хлора порядковый номер 17 и массовое число 35. Сколько у него нейтронов?",["18","17","35","52"],0,"нейтроны = 35 − 17 = 18."),
`<p>Qoʻl bilan ushlash mumkin boʻlgan hamma narsa — suv, havo, oʻz tanang — <b>atomlar</b> deb ataladigan mitti zarralardan tuzilgan. Ular shunchalik kichikki, bitta qum donasidagi atomlar Yerdagi barcha plyajlardagi qum donalaridan koʻp. Kimyo — atomlar qanday birikishi va qayta joylashishi haqidagi fan.</p>
<h3>Uchta zarra</h3>
<p>Atom markazida mitti, ogʻir <b>yadro</b>, uning atrofida <b>elektronlar</b> buluti bor.</p>
<ul><li><b>Protonlar</b> — yadroda, zaryadi <b>+1</b>, massasi taxminan 1 birlik.</li><li><b>Neytronlar</b> — yadroda, zaryadi <b>0</b>, massasi taxminan 1 birlik.</li><li><b>Elektronlar</b> — yadro atrofida, zaryadi <b>−1</b>, massasi deyarli yoʻq (proton massasining taxminan 1/1840 qismi).</li></ul>
<p>Neytral atomda elektronlar soni protonlar soniga teng, shuning uchun zaryadlar bir-birini yoʻqotadi. Agar yadro stadion markazidagi futbol toʻpidek boʻlsa, elektronlar yuqori tribunalardagi chang zarralariga oʻxshardi — atom deyarli butunlay boʻshliq.</p>
<h3>Tartib raqami va massa soni</h3>
<div class="fbox">tartib raqami (Z) = protonlar soni        massa soni (A) = protonlar + neytronlar        neytronlar = A − Z</div>
<p><b>Tartib raqami</b> — atomning pasporti: 6 protonli har qanday atom — uglerod, 8 protonli — kislorod. Protonlar sonini oʻzgartirsang, boshqa element hosil boʻladi.</p>
<div class="eg"><div class="lab">MISOL</div>Natriy: Z = 11, A = 23.<br>protonlar = 11, elektronlar = 11 (neytral atom), neytronlar = 23 − 11 = <b>12</b>.</div>
<h3>Izotoplar</h3>
<p><b>Izotoplar</b> — bir elementning <b>neytronlar soni har xil</b> boʻlgan atomlari. Uglerod-12 da 6 ta, uglerod-14 da 8 ta neytron bor. Reaksiyalarda ular bir xil oʻzini tutadi (elektronlari bir xil), lekin uglerod-14 radioaktiv va sekin parchalanadi — bu olimlarga qadimiy suyak va yogʻochlarning yoshini aniqlash imkonini beradi.</p>
<h3>Elektron qobiqlar va ionlar</h3>
<p>Elektronlar <b>qobiqlarda</b> (energetik pogʻonalarda) joylashadi. Birinchi qobiqqa 2 tagacha, ikkinchisiga 8 tagacha elektron sigʻadi; dastlabki 20 elementda uchinchisi ham 8 tagacha toʻladi. Tashqi qobiqdagi elektronlar — <b>valent elektronlar</b> — atom qanday reaksiyaga kirishini belgilaydi. Elektron bergan yoki olgan atom <b>ionga</b> aylanadi: bersa — musbat ion (Na⁺), olsa — manfiy ion (Cl⁻).</p>
<div class="trap"><b>Tuzoq.</b> Ionda ELEKTRONLAR soni oʻzgaradi, protonlar emas. Na⁺ da hamon 11 ta proton bor — u hamon natriy — lekin atigi 10 ta elektron.</div>
<div class="tip"><b>Asosiy gʻoya.</b> Protonlar QAYSI element ekanini; neytronlar QAYSI izotop ekanini; elektronlar QANDAY reaksiyaga kirishini belgilaydi.</div>
`+QCH("uz","Xlorning tartib raqami 17, massa soni 35. Unda nechta neytron bor?",["18","17","35","52"],0,"neytronlar = 35 − 17 = 18."))},
 {id:"l2",t:t("Reading the periodic table","Как читать периодическую таблицу","Davriy jadvalni oʻqish"),mins:11,h:H(
`<p>In 1869 the Russian chemist <b>Dmitri Mendeleev</b> arranged the known elements in a table and noticed that their properties repeat in a pattern. He was so confident that he left gaps for elements nobody had discovered yet — and predicted their properties. When gallium and germanium were found, they matched his predictions. That is the power of a good model.</p>
<h3>Rows and columns</h3>
<ul><li><b>Periods</b> are the horizontal rows (1–7). Moving along a period, each element has one more proton. The period number tells you <b>how many electron shells</b> the atom has.</li><li><b>Groups</b> are the vertical columns (1–18). Elements in the same group have the <b>same number of valence electrons</b>, so they react in similar ways.</li></ul>
<div class="eg"><div class="lab">EXAMPLE</div>Lithium, sodium and potassium are all in <b>Group 1</b>: each has 1 valence electron. They all react with water to make hydrogen gas — gently for lithium, quickly for sodium, violently for potassium.</div>
<h3>The famous families</h3>
<ul><li><b>Group 1 — alkali metals</b>: soft, very reactive, lose 1 electron to form +1 ions.</li><li><b>Group 17 — halogens</b> (fluorine, chlorine, bromine, iodine): very reactive non-metals that gain 1 electron to form −1 ions.</li><li><b>Group 18 — noble gases</b> (helium, neon, argon): a full outer shell, so they almost never react. Neon signs and party balloons use them because they are safe and stable.</li><li><b>Transition metals</b> in the middle block — iron, copper, gold — are strong, conduct electricity and often form coloured compounds.</li></ul>
<h3>Metals and non-metals</h3>
<p>A zig-zag "staircase" line divides the table. <b>Metals</b> (left, about three-quarters of all elements) are shiny, conduct heat and electricity, and tend to <b>lose</b> electrons. <b>Non-metals</b> (right) are often gases or brittle solids, poor conductors, and tend to <b>gain</b> or share electrons. Elements along the line, like silicon, are <b>metalloids</b> — the heart of computer chips.</p>
<h3>Trends you can predict</h3>
<div class="fbox">Group number (1–2, 13–18) → valence electrons        Period number → number of shells</div>
<p>Going <b>down</b> a group, atoms get bigger (more shells). For metals, reactivity <b>increases</b> down a group (the outer electron is further away and easier to lose); for halogens, reactivity <b>decreases</b> down the group.</p>
<div class="trap"><b>Trap.</b> Hydrogen sits above Group 1 but is NOT an alkali metal — it is a gas and a non-metal. Its position comes from having 1 electron, not from behaving like sodium.</div>
<div class="tip"><b>Key idea.</b> You don't need to memorise 118 elements. Learn the pattern — period = shells, group = valence electrons — and you can predict how an unfamiliar element behaves.</div>
`+QCH("en","An element is in Period 3 and Group 2. How many electron shells does it have?",["3","2","5","1"],0,"The period number gives the number of shells: Period 3 → 3 shells (this is magnesium)."),
`<p>В 1869 году русский химик <b>Дмитрий Менделеев</b> расположил известные элементы в таблицу и заметил, что их свойства повторяются. Он был настолько уверен, что оставил пустые клетки для ещё не открытых элементов — и предсказал их свойства. Когда открыли галлий и германий, они совпали с его предсказаниями. В этом сила хорошей модели.</p>
<h3>Строки и столбцы</h3>
<ul><li><b>Периоды</b> — горизонтальные строки (1–7). Вдоль периода у каждого следующего элемента на один протон больше. Номер периода показывает, <b>сколько электронных оболочек</b> у атома.</li><li><b>Группы</b> — вертикальные столбцы (1–18). У элементов одной группы <b>одинаковое число валентных электронов</b>, поэтому они реагируют похоже.</li></ul>
<div class="eg"><div class="lab">ПРИМЕР</div>Литий, натрий и калий — в <b>1-й группе</b>: у каждого 1 валентный электрон. Все они реагируют с водой с выделением водорода — литий спокойно, натрий быстро, калий бурно.</div>
<h3>Знаменитые семейства</h3>
<ul><li><b>1-я группа — щелочные металлы</b>: мягкие, очень активные, отдают 1 электрон и образуют ионы +1.</li><li><b>17-я группа — галогены</b> (фтор, хлор, бром, йод): очень активные неметаллы, принимают 1 электрон и образуют ионы −1.</li><li><b>18-я группа — благородные газы</b> (гелий, неон, аргон): внешняя оболочка заполнена, поэтому они почти не реагируют. Их используют в неоновых вывесках и воздушных шарах, потому что они безопасны и стабильны.</li><li><b>Переходные металлы</b> в средней части — железо, медь, золото — прочные, проводят ток и часто образуют окрашенные соединения.</li></ul>
<h3>Металлы и неметаллы</h3>
<p>Таблицу делит ломаная линия-«лесенка». <b>Металлы</b> (слева, около трёх четвертей всех элементов) блестят, проводят тепло и ток и склонны <b>отдавать</b> электроны. <b>Неметаллы</b> (справа) — часто газы или хрупкие вещества, плохие проводники; они склонны <b>принимать</b> электроны или делить их. Элементы вдоль линии, например кремний, — <b>полуметаллы</b>, основа компьютерных чипов.</p>
<h3>Закономерности, которые можно предсказать</h3>
<div class="fbox">номер группы (1–2, 13–18) → число валентных электронов        номер периода → число оболочек</div>
<p>Сверху <b>вниз</b> по группе атомы становятся больше (больше оболочек). У металлов активность вниз по группе <b>растёт</b> (внешний электрон дальше от ядра, его легче отдать), у галогенов — <b>падает</b>.</p>
<div class="trap"><b>Ловушка.</b> Водород стоит над 1-й группой, но он НЕ щелочной металл — это газ и неметалл. Его место связано с тем, что у него 1 электрон, а не с похожими на натрий свойствами.</div>
<div class="tip"><b>Главное.</b> Не нужно заучивать 118 элементов. Выучи закономерность — период = оболочки, группа = валентные электроны, — и сможешь предсказать поведение незнакомого элемента.</div>
`+QCH("ru","Элемент находится в 3-м периоде и 2-й группе. Сколько у него электронных оболочек?",["3","2","5","1"],0,"Номер периода — это число оболочек: 3-й период → 3 оболочки (это магний)."),
`<p>1869-yilda rus kimyogari <b>Dmitriy Mendeleyev</b> maʼlum elementlarni jadvalga joylashtirdi va ularning xossalari maʼlum tartibda takrorlanishini payqadi. U shunchalik ishonchli ediki, hali kashf etilmagan elementlar uchun boʻsh joylar qoldirdi va ularning xossalarini oldindan aytdi. Galliy va germaniy topilganda, ular uning bashoratiga mos keldi. Yaxshi modelning kuchi shunda.</p>
<h3>Qatorlar va ustunlar</h3>
<ul><li><b>Davrlar</b> — gorizontal qatorlar (1–7). Davr boʻylab har bir keyingi elementda bitta proton koʻp. Davr raqami atomda <b>nechta elektron qobiq</b> borligini bildiradi.</li><li><b>Guruhlar</b> — vertikal ustunlar (1–18). Bir guruhdagi elementlarning <b>valent elektronlari soni bir xil</b>, shuning uchun ular oʻxshash reaksiyaga kirishadi.</li></ul>
<div class="eg"><div class="lab">MISOL</div>Litiy, natriy va kaliy — <b>1-guruhda</b>: har birida 1 ta valent elektron bor. Ularning hammasi suv bilan reaksiyaga kirib vodorod ajratadi — litiy sekin, natriy tez, kaliy shiddat bilan.</div>
<h3>Mashhur oilalar</h3>
<ul><li><b>1-guruh — ishqoriy metallar</b>: yumshoq, juda faol, 1 ta elektron berib +1 ionlar hosil qiladi.</li><li><b>17-guruh — galogenlar</b> (ftor, xlor, brom, yod): juda faol metallmaslar, 1 ta elektron olib −1 ionlar hosil qiladi.</li><li><b>18-guruh — inert (asl) gazlar</b> (geliy, neon, argon): tashqi qobigʻi toʻla, shuning uchun deyarli reaksiyaga kirishmaydi. Xavfsiz va barqaror boʻlgani uchun neon yozuvlar va havo sharlarida ishlatiladi.</li><li>Oʻrta qismdagi <b>oʻtish metallari</b> — temir, mis, oltin — mustahkam, tok oʻtkazadi va koʻpincha rangli birikmalar hosil qiladi.</li></ul>
<h3>Metallar va metallmaslar</h3>
<p>Jadvalni zinapoyasimon siniq chiziq ajratadi. <b>Metallar</b> (chapda, barcha elementlarning taxminan toʻrtdan uch qismi) yaltiraydi, issiqlik va tok oʻtkazadi va elektron <b>berishga</b> moyil. <b>Metallmaslar</b> (oʻngda) koʻpincha gazlar yoki moʻrt moddalar, yomon oʻtkazgichlar; ular elektron <b>olishga</b> yoki baham koʻrishga moyil. Chiziq boʻyidagi elementlar, masalan kremniy, — <b>yarimmetallar</b>, kompyuter chiplarining asosi.</p>
<h3>Oldindan aytish mumkin boʻlgan qonuniyatlar</h3>
<div class="fbox">guruh raqami (1–2, 13–18) → valent elektronlar soni        davr raqami → qobiqlar soni</div>
<p>Guruh boʻylab <b>pastga</b> tushgan sari atomlar kattalashadi (qobiqlar koʻpayadi). Metallarda faollik guruh boʻylab pastga <b>ortadi</b> (tashqi elektron yadrodan uzoqroq, uni berish osonroq), galogenlarda esa <b>kamayadi</b>.</p>
<div class="trap"><b>Tuzoq.</b> Vodorod 1-guruh tepasida turadi, lekin u ishqoriy metall EMAS — u gaz va metallmas. Uning oʻrni natriyga oʻxshash xossalaridan emas, 1 ta elektroni borligidan kelib chiqadi.</div>
<div class="tip"><b>Asosiy gʻoya.</b> 118 ta elementni yodlash shart emas. Qonuniyatni oʻrgan — davr = qobiqlar, guruh = valent elektronlar — va notanish elementning xossasini oldindan ayta olasan.</div>
`+QCH("uz","Element 3-davr va 2-guruhda joylashgan. Unda nechta elektron qobiq bor?",["3","2","5","1"],0,"Davr raqami qobiqlar sonini beradi: 3-davr → 3 ta qobiq (bu magniy)."))}
 ],
 prac:[
 M(t("Which particle has no electric charge?","Какая частица не имеет заряда?","Qaysi zarraning zaryadi yoʻq?"),[t("neutron","нейтрон","neytron"),t("proton","протон","proton"),t("electron","электрон","elektron"),t("ion","ион","ion")],0,t("Neutrons are neutral.","Нейтроны нейтральны.","Neytronlar neytral.")),
 N(t("An atom has 8 protons and 9 neutrons. What is its mass number?","В атоме 8 протонов и 9 нейтронов. Каково массовое число?","Atomda 8 ta proton va 9 ta neytron bor. Massa soni nechaga teng?"),"17",t("A = 8 + 9 = 17 (this is oxygen-17).","A = 8 + 9 = 17 (это кислород-17).","A = 8 + 9 = 17 (bu kislorod-17).")),
 M(t("Carbon-12 and carbon-14 are…","Углерод-12 и углерод-14 —…","Uglerod-12 va uglerod-14 —…"),[t("isotopes","изотопы","izotoplar"),t("different elements","разные элементы","har xil elementlar"),t("ions","ионы","ionlar"),t("molecules","молекулы","molekulalar")],0,t("Same protons (6), different neutrons.","Протонов одинаково (6), нейтронов — разное число.","Protonlar bir xil (6), neytronlar har xil.")),
 M(t("Elements in the same GROUP have the same number of…","У элементов одной ГРУППЫ одинаковое число…","Bir GURUHdagi elementlarda bir xil son…"),[t("valence electrons","валентных электронов","valent elektronlar"),t("neutrons","нейтронов","neytronlar"),t("shells","оболочек","qobiqlar"),t("protons","протонов","protonlar")],0,t("That's why they react alike.","Поэтому они реагируют похоже.","Shuning uchun ular oʻxshash reaksiyaga kirishadi.")),
 M(t("Which group contains the noble gases?","В какой группе благородные газы?","Inert gazlar qaysi guruhda?"),[t("Group 18","18-я","18-guruh"),t("Group 1","1-я","1-guruh"),t("Group 17","17-я","17-guruh"),t("Group 2","2-я","2-guruh")],0,t("Full outer shell → unreactive.","Заполненная внешняя оболочка → не реагируют.","Tashqi qobiq toʻla → reaksiyaga kirishmaydi.")),
 N(t("Mg²⁺ has 12 protons. How many electrons does it have?","У Mg²⁺ 12 протонов. Сколько у него электронов?","Mg²⁺ da 12 ta proton bor. Unda nechta elektron bor?"),"10",t("It lost 2 electrons: 12 − 2 = 10.","Он отдал 2 электрона: 12 − 2 = 10.","U 2 ta elektron bergan: 12 − 2 = 10."))],
 quiz:[
 M(t("The atomic number of an element is the number of…","Порядковый номер элемента — это число…","Elementning tartib raqami — bu … soni"),[t("protons","протонов","protonlar"),t("neutrons","нейтронов","neytronlar"),t("protons + neutrons","протонов и нейтронов","protonlar + neytronlar"),t("shells","оболочек","qobiqlar")],0,t("It identifies the element.","Он определяет элемент.","U elementni belgilaydi.")),
 N(t("Potassium: Z = 19, A = 39. How many neutrons?","Калий: Z = 19, A = 39. Сколько нейтронов?","Kaliy: Z = 19, A = 39. Neytronlar nechta?"),"20",t("39 − 19 = 20.","39 − 19 = 20.","39 − 19 = 20.")),
 M(t("Who created the first periodic table that predicted missing elements?","Кто создал первую периодическую таблицу, предсказавшую неоткрытые элементы?","Kashf etilmagan elementlarni oldindan aytgan birinchi davriy jadvalni kim tuzgan?"),[t("Dmitri Mendeleev","Дмитрий Менделеев","Dmitriy Mendeleyev"),t("Isaac Newton","Исаак Ньютон","Isaak Nyuton"),t("Marie Curie","Мария Кюри","Mariya Kyuri"),t("Albert Einstein","Альберт Эйнштейн","Albert Eynshteyn")],0,t("In 1869.","В 1869 году.","1869-yilda.")),
 M(t("Going down Group 1 (Li → Na → K), reactivity…","Вниз по 1-й группе (Li → Na → K) активность…","1-guruh boʻylab pastga (Li → Na → K) faollik…"),[t("increases","растёт","ortadi"),t("decreases","падает","kamayadi"),t("stays the same","не меняется","oʻzgarmaydi"),t("drops to zero","падает до нуля","nolga tushadi")],0,t("The outer electron is further away and easier to lose.","Внешний электрон дальше и его легче отдать.","Tashqi elektron uzoqroq va uni berish osonroq.")),
 M(t("A chlorine atom gains one electron. It becomes…","Атом хлора принимает один электрон. Он становится…","Xlor atomi bitta elektron oladi. U … ga aylanadi"),[t("Cl⁻, a negative ion","Cl⁻, отрицательным ионом","Cl⁻, manfiy ion"),t("Cl⁺, a positive ion","Cl⁺, положительным ионом","Cl⁺, musbat ion"),t("argon","аргоном","argon"),t("an isotope","изотопом","izotop")],0,t("More electrons than protons → negative charge.","Электронов больше, чем протонов → отрицательный заряд.","Elektronlar protonlardan koʻp → manfiy zaryad."))],
 cards:[C(t("Proton","Протон","Proton"),t("+1 charge, in the nucleus","заряд +1, в ядре","zaryad +1, yadroda")),C(t("Neutron","Нейтрон","Neytron"),t("0 charge, in the nucleus","заряд 0, в ядре","zaryad 0, yadroda")),C(t("Electron","Электрон","Elektron"),t("−1 charge, around the nucleus","заряд −1, вокруг ядра","zaryad −1, yadro atrofida")),C(t("Isotopes","Изотопы","Izotoplar"),t("Same protons, different neutrons","Протоны те же, нейтроны разные","Protonlar bir xil, neytronlar har xil")),C(t("Group","Группа","Guruh"),t("Column → same valence electrons","Столбец → одинаковые валентные электроны","Ustun → bir xil valent elektronlar")),C(t("Period","Период","Davr"),t("Row → number of shells","Строка → число оболочек","Qator → qobiqlar soni"))]},
/* ===================================================================== 2 */
{id:"ch-react",em:"🧪",color:"#ff7ab6",icon:"flask",title:t("Bonds, Reactions & the Mole","Связи, реакции и моль","Bogʻlar, reaksiyalar va mol"),tag:t("How atoms join, how to balance an equation, how chemists count atoms, and what pH means.","Как соединяются атомы, как уравнивать реакции, как химики считают атомы и что такое pH.","Atomlar qanday birikadi, tenglamani qanday tenglashtirish, kimyogarlar atomlarni qanday sanaydi va pH nima."),
 boss:t("The Acid Wyrm","Кислотный змей","Kislota ajdari"),hue:320,
 lessons:[
 {id:"l1",t:t("Chemical bonds","Химические связи","Kimyoviy bogʻlar"),mins:11,h:H(
`<p>Atoms join together because it makes them more <b>stable</b>. Most atoms are most stable with a <b>full outer shell</b> — like the noble gases. To get there, they give away, take or share electrons. The "glue" that holds them together is a <b>chemical bond</b>.</p>
<h3>Ionic bonds: give and take</h3>
<p>When a <b>metal</b> meets a <b>non-metal</b>, the metal gives its outer electron(s) to the non-metal. Now one atom is a positive ion and the other is negative — and opposite charges attract strongly. That attraction is an <b>ionic bond</b>.</p>
<div class="eg"><div class="lab">EXAMPLE</div>Sodium (1 valence electron) meets chlorine (7 valence electrons).<br>Na gives 1 electron → Na⁺. Cl takes it → Cl⁻. Both now have full shells.<br>Na⁺ and Cl⁻ attract: <b>NaCl</b>, table salt. Millions of ions stack into a cube-shaped crystal.</div>
<p>Ionic compounds have <b>high melting points</b>, and they conduct electricity when melted or dissolved in water, because the ions can move.</p>
<h3>Covalent bonds: sharing</h3>
<p>When two <b>non-metals</b> meet, neither wants to give electrons away, so they <b>share</b> a pair. Each shared pair is a <b>covalent bond</b>, and the group of atoms joined this way is a <b>molecule</b>.</p>
<ul><li><b>H₂O</b> — oxygen shares one pair with each of two hydrogens.</li><li><b>CO₂</b> — carbon shares two pairs with each oxygen (double bonds).</li><li><b>O₂</b> — two oxygen atoms share two pairs.</li></ul>
<h3>Reading a formula</h3>
<div class="fbox">H₂O → 2 hydrogen atoms + 1 oxygen atom        3H₂O → 3 molecules = 6 H + 3 O</div>
<p>The small number after a symbol (the <b>subscript</b>) counts atoms <b>in one molecule</b>; the big number in front (the <b>coefficient</b>) counts <b>molecules</b>.</p>
<h3>Metallic bonds</h3>
<p>In a metal, atoms release their outer electrons into a shared "sea" that flows around the positive ions. That sea is why metals conduct electricity, and why they bend instead of shattering.</p>
<div class="trap"><b>Trap.</b> Never change a subscript to "fix" a formula. H₂O₂ is hydrogen peroxide, a bleach — not water. Changing subscripts changes the substance.</div>
<div class="tip"><b>Key idea.</b> Metal + non-metal → ionic (transfer). Non-metal + non-metal → covalent (sharing). Metal + metal → metallic (electron sea).</div>
`+QCH("en","Which compound is held together by covalent bonds?",["CO₂","NaCl","MgO","KBr"],0,"Carbon and oxygen are both non-metals, so they share electrons. The others are metal + non-metal (ionic)."),
`<p>Атомы соединяются, потому что так они становятся <b>устойчивее</b>. Большинство атомов наиболее устойчивы с <b>заполненной внешней оболочкой</b> — как у благородных газов. Чтобы этого добиться, они отдают, принимают или делят электроны. «Клей», который их удерживает, — <b>химическая связь</b>.</p>
<h3>Ионная связь: отдать и принять</h3>
<p>Когда встречаются <b>металл</b> и <b>неметалл</b>, металл отдаёт внешние электроны неметаллу. Теперь один атом — положительный ион, другой — отрицательный, а разноимённые заряды сильно притягиваются. Это притяжение — <b>ионная связь</b>.</p>
<div class="eg"><div class="lab">ПРИМЕР</div>Натрий (1 валентный электрон) встречает хлор (7 валентных электронов).<br>Na отдаёт 1 электрон → Na⁺. Cl принимает его → Cl⁻. У обоих теперь заполненные оболочки.<br>Na⁺ и Cl⁻ притягиваются: <b>NaCl</b>, поваренная соль. Миллионы ионов складываются в кубический кристалл.</div>
<p>Ионные соединения имеют <b>высокие температуры плавления</b> и проводят ток в расплаве или растворе, потому что ионы могут двигаться.</p>
<h3>Ковалентная связь: общие электроны</h3>
<p>Когда встречаются два <b>неметалла</b>, ни один не хочет отдавать электроны, и они <b>делят</b> пару. Каждая общая пара — <b>ковалентная связь</b>, а группа атомов, связанных так, — <b>молекула</b>.</p>
<ul><li><b>H₂O</b> — кислород делит по одной паре с каждым из двух атомов водорода.</li><li><b>CO₂</b> — углерод делит по две пары с каждым кислородом (двойные связи).</li><li><b>O₂</b> — два атома кислорода делят две пары.</li></ul>
<h3>Как читать формулу</h3>
<div class="fbox">H₂O → 2 атома водорода + 1 атом кислорода        3H₂O → 3 молекулы = 6 H + 3 O</div>
<p>Маленькая цифра после символа (<b>индекс</b>) считает атомы <b>в одной молекуле</b>; большая цифра впереди (<b>коэффициент</b>) считает <b>молекулы</b>.</p>
<h3>Металлическая связь</h3>
<p>В металле атомы отпускают внешние электроны в общее «море», которое течёт между положительными ионами. Поэтому металлы проводят ток и гнутся, а не раскалываются.</p>
<div class="trap"><b>Ловушка.</b> Никогда не меняй индекс, чтобы «исправить» формулу. H₂O₂ — пероксид водорода, отбеливатель, а не вода. Изменить индекс — значит изменить вещество.</div>
<div class="tip"><b>Главное.</b> Металл + неметалл → ионная связь (передача). Неметалл + неметалл → ковалентная (общие пары). Металл + металл → металлическая («море» электронов).</div>
`+QCH("ru","Какое соединение удерживается ковалентными связями?",["CO₂","NaCl","MgO","KBr"],0,"Углерод и кислород — неметаллы, они делят электроны. Остальные — металл + неметалл (ионная связь)."),
`<p>Atomlar birikadi, chunki shunda ular <b>barqarorroq</b> boʻladi. Koʻpchilik atomlar <b>tashqi qobigʻi toʻla</b> boʻlganda eng barqaror — xuddi inert gazlar kabi. Bunga erishish uchun ular elektron beradi, oladi yoki baham koʻradi. Ularni ushlab turadigan «yelim» — <b>kimyoviy bogʻ</b>.</p>
<h3>Ion bogʻ: berish va olish</h3>
<p><b>Metall</b> va <b>metallmas</b> uchrashganda, metall tashqi elektron(lar)ini metallmasga beradi. Endi bir atom musbat ion, ikkinchisi manfiy — qarama-qarshi zaryadlar esa kuchli tortishadi. Bu tortishish — <b>ion bogʻ</b>.</p>
<div class="eg"><div class="lab">MISOL</div>Natriy (1 ta valent elektron) xlor (7 ta valent elektron) bilan uchrashadi.<br>Na 1 ta elektron beradi → Na⁺. Cl uni oladi → Cl⁻. Endi ikkalasining qobigʻi toʻla.<br>Na⁺ va Cl⁻ tortishadi: <b>NaCl</b>, osh tuzi. Millionlab ionlar kub shaklidagi kristallga joylashadi.</div>
<p>Ion birikmalarning <b>suyuqlanish harorati yuqori</b>, ular suyuqlantirilganda yoki suvda eritilganda tok oʻtkazadi, chunki ionlar harakatlana oladi.</p>
<h3>Kovalent bogʻ: baham koʻrish</h3>
<p>Ikki <b>metallmas</b> uchrashganda hech biri elektron berishni xohlamaydi, shuning uchun ular bir juftni <b>baham koʻradi</b>. Har bir umumiy juft — <b>kovalent bogʻ</b>, shu tarzda bogʻlangan atomlar guruhi esa <b>molekula</b>.</p>
<ul><li><b>H₂O</b> — kislorod ikki vodorodning har biri bilan bittadan juftni baham koʻradi.</li><li><b>CO₂</b> — uglerod har bir kislorod bilan ikkitadan juftni baham koʻradi (qoʻsh bogʻlar).</li><li><b>O₂</b> — ikki kislorod atomi ikki juftni baham koʻradi.</li></ul>
<h3>Formulani oʻqish</h3>
<div class="fbox">H₂O → 2 ta vodorod atomi + 1 ta kislorod atomi        3H₂O → 3 ta molekula = 6 H + 3 O</div>
<p>Belgidan keyingi kichik raqam (<b>indeks</b>) <b>bitta molekuladagi</b> atomlarni sanaydi; oldidagi katta raqam (<b>koeffitsiyent</b>) <b>molekulalarni</b> sanaydi.</p>
<h3>Metall bogʻ</h3>
<p>Metallda atomlar tashqi elektronlarini musbat ionlar orasida oqib yuradigan umumiy «dengiz»ga qoʻyib yuboradi. Shuning uchun metallar tok oʻtkazadi va sinmasdan egiladi.</p>
<div class="trap"><b>Tuzoq.</b> Formulani «tuzatish» uchun hech qachon indeksni oʻzgartirma. H₂O₂ — vodorod peroksid, oqartiruvchi modda, suv emas. Indeksni oʻzgartirish moddani oʻzgartirish demak.</div>
<div class="tip"><b>Asosiy gʻoya.</b> Metall + metallmas → ion bogʻ (uzatish). Metallmas + metallmas → kovalent bogʻ (baham koʻrish). Metall + metall → metall bogʻ (elektron «dengizi»).</div>
`+QCH("uz","Qaysi birikma kovalent bogʻlar bilan ushlab turiladi?",["CO₂","NaCl","MgO","KBr"],0,"Uglerod ham, kislorod ham metallmas, shuning uchun ular elektronlarni baham koʻradi. Qolganlari metall + metallmas (ion bogʻ)."))},
 {id:"l2",t:t("Equations, the mole and pH","Уравнения, моль и pH","Tenglamalar, mol va pH"),mins:12,h:H(
`<p>In a <b>chemical reaction</b>, bonds break and new bonds form, turning <b>reactants</b> into <b>products</b>. Signs that a reaction happened: a gas is given off, the colour changes, a solid (precipitate) appears, or heat and light are released.</p>
<h3>Conservation of mass</h3>
<p>Atoms are never created or destroyed in a reaction — they are only rearranged. So the <b>total mass of the products equals the total mass of the reactants</b> (Antoine Lavoisier, 1789). A chemical equation must show the same number of each kind of atom on both sides: it must be <b>balanced</b>.</p>
<h3>Balancing an equation, step by step</h3>
<div class="eg"><div class="lab">EXAMPLE</div>Hydrogen burns in oxygen to make water: H₂ + O₂ → H₂O<br>Count: left H = 2, O = 2; right H = 2, O = 1. Oxygen doesn't match.<br>Put 2 in front of water: H₂ + O₂ → 2H₂O. Now right H = 4, O = 2.<br>Put 2 in front of hydrogen: <b>2H₂ + O₂ → 2H₂O</b>. Left H = 4, O = 2 — balanced.</div>
<ul><li>Change only the <b>coefficients</b> (big numbers in front), never the subscripts.</li><li>Balance the element that appears in the fewest formulas last — often H or O.</li><li>Check by counting every element on both sides at the end.</li></ul>
<h3>The mole: a chemist's dozen</h3>
<p>Atoms are far too small to count one by one, so chemists count them in packs. One <b>mole</b> is <b>6.02 × 10²³</b> particles (Avogadro's number) — just as a dozen is 12 eggs. The useful part: the mass of one mole of a substance in grams equals its <b>relative formula mass</b>.</p>
<div class="fbox">moles = mass ÷ molar mass        n = m / M        e.g. M(H₂O) = 2·1 + 16 = 18 g/mol</div>
<div class="eg"><div class="lab">EXAMPLE</div>How many moles are in 36 g of water? n = 36 ÷ 18 = <b>2 mol</b> — that's 2 × 6.02 × 10²³ ≈ 1.2 × 10²⁴ molecules in about two tablespoons.</div>
<h3>Acids, bases and pH</h3>
<p><b>Acids</b> (lemon juice, vinegar, stomach acid) release H⁺ ions in water. <b>Bases</b> (soap, baking soda) react with acids; soluble bases are called <b>alkalis</b>. The <b>pH scale</b> runs from 0 to 14: below 7 is acidic, 7 is neutral (pure water), above 7 is alkaline. Each step is a <b>10×</b> change, so pH 3 is ten times more acidic than pH 4.</p>
<div class="fbox">acid + base → salt + water        HCl + NaOH → NaCl + H₂O        (neutralisation)</div>
<div class="trap"><b>Trap.</b> pH 2 is not "twice as acidic" as pH 4 — it is 100 times more acidic, because the scale is logarithmic (10 × 10).</div>
<div class="tip"><b>Key idea.</b> The mole connects the invisible world of atoms to grams you can weigh on a scale — it is the bridge chemists use for every recipe in a lab or factory.</div>
`+QCH("en","Which equation is balanced?",["2H₂ + O₂ → 2H₂O","H₂ + O₂ → H₂O","H₂ + O₂ → 2H₂O","2H₂ + 2O₂ → H₂O"],0,"2H₂ + O₂ → 2H₂O has 4 H and 2 O on each side."),
`<p>В <b>химической реакции</b> одни связи рвутся, другие образуются, и <b>реагенты</b> превращаются в <b>продукты</b>. Признаки реакции: выделяется газ, меняется цвет, выпадает осадок, выделяются тепло и свет.</p>
<h3>Закон сохранения массы</h3>
<p>В реакции атомы не создаются и не исчезают — они только перегруппировываются. Поэтому <b>масса продуктов равна массе реагентов</b> (Ломоносов, 1748; Лавуазье, 1789). В уравнении реакции число атомов каждого вида слева и справа должно совпадать — уравнение должно быть <b>уравнено</b>.</p>
<h3>Как уравнивать — по шагам</h3>
<div class="eg"><div class="lab">ПРИМЕР</div>Водород горит в кислороде, образуя воду: H₂ + O₂ → H₂O<br>Считаем: слева H = 2, O = 2; справа H = 2, O = 1. Кислород не сходится.<br>Ставим 2 перед водой: H₂ + O₂ → 2H₂O. Теперь справа H = 4, O = 2.<br>Ставим 2 перед водородом: <b>2H₂ + O₂ → 2H₂O</b>. Слева H = 4, O = 2 — уравнено.</div>
<ul><li>Меняй только <b>коэффициенты</b> (большие числа впереди), но никогда — индексы.</li><li>Элемент, который входит в меньше всего формул, уравнивай последним — часто это H или O.</li><li>В конце проверь, пересчитав каждый элемент слева и справа.</li></ul>
<h3>Моль — «дюжина» химика</h3>
<p>Атомы слишком малы, чтобы считать их по одному, поэтому химики считают их «пачками». Один <b>моль</b> — это <b>6,02 × 10²³</b> частиц (число Авогадро), как дюжина — это 12 яиц. Самое полезное: масса одного моля вещества в граммах равна его <b>относительной молекулярной массе</b>.</p>
<div class="fbox">количество вещества = масса ÷ молярная масса        n = m / M        напр. M(H₂O) = 2·1 + 16 = 18 г/моль</div>
<div class="eg"><div class="lab">ПРИМЕР</div>Сколько молей в 36 г воды? n = 36 ÷ 18 = <b>2 моль</b> — это 2 × 6,02 × 10²³ ≈ 1,2 × 10²⁴ молекул, примерно две столовые ложки.</div>
<h3>Кислоты, основания и pH</h3>
<p><b>Кислоты</b> (лимонный сок, уксус, желудочный сок) выделяют в воде ионы H⁺. <b>Основания</b> (мыло, пищевая сода) реагируют с кислотами; растворимые основания называют <b>щелочами</b>. <b>Шкала pH</b> — от 0 до 14: ниже 7 — кислая среда, 7 — нейтральная (чистая вода), выше 7 — щелочная. Каждый шаг — это изменение в <b>10 раз</b>: pH 3 в десять раз кислее, чем pH 4.</p>
<div class="fbox">кислота + основание → соль + вода        HCl + NaOH → NaCl + H₂O        (нейтрализация)</div>
<div class="trap"><b>Ловушка.</b> pH 2 не «в два раза кислее», чем pH 4, а в 100 раз, потому что шкала логарифмическая (10 × 10).</div>
<div class="tip"><b>Главное.</b> Моль соединяет невидимый мир атомов с граммами, которые можно взвесить, — это мост, по которому химики рассчитывают любой «рецепт» в лаборатории и на заводе.</div>
`+QCH("ru","Какое уравнение уравнено?",["2H₂ + O₂ → 2H₂O","H₂ + O₂ → H₂O","H₂ + O₂ → 2H₂O","2H₂ + 2O₂ → H₂O"],0,"В 2H₂ + O₂ → 2H₂O по 4 H и 2 O с каждой стороны."),
`<p><b>Kimyoviy reaksiyada</b> baʼzi bogʻlar uziladi, yangilari hosil boʻladi va <b>reagentlar</b> <b>mahsulotlarga</b> aylanadi. Reaksiya belgilari: gaz ajraladi, rang oʻzgaradi, choʻkma tushadi, issiqlik va yorugʻlik chiqadi.</p>
<h3>Massaning saqlanish qonuni</h3>
<p>Reaksiyada atomlar yaratilmaydi va yoʻqolmaydi — ular faqat qayta joylashadi. Shuning uchun <b>mahsulotlar massasi reagentlar massasiga teng</b> (Lavuazye, 1789). Kimyoviy tenglamada har bir turdagi atomlar soni ikki tomonda bir xil boʻlishi kerak — tenglama <b>tenglashtirilgan</b> boʻlishi kerak.</p>
<h3>Tenglamani qadam-baqadam tenglashtirish</h3>
<div class="eg"><div class="lab">MISOL</div>Vodorod kislorodda yonib suv hosil qiladi: H₂ + O₂ → H₂O<br>Sanaymiz: chapda H = 2, O = 2; oʻngda H = 2, O = 1. Kislorod mos emas.<br>Suv oldiga 2 qoʻyamiz: H₂ + O₂ → 2H₂O. Endi oʻngda H = 4, O = 2.<br>Vodorod oldiga 2 qoʻyamiz: <b>2H₂ + O₂ → 2H₂O</b>. Chapda H = 4, O = 2 — tenglashtirildi.</div>
<ul><li>Faqat <b>koeffitsiyentlarni</b> (oldidagi katta raqamlarni) oʻzgartir, indekslarni hech qachon.</li><li>Eng kam formulada uchraydigan elementni oxirida tenglashtir — koʻpincha H yoki O.</li><li>Oxirida har bir elementni ikki tomonda sanab tekshir.</li></ul>
<h3>Mol — kimyogarning «dyujinasi»</h3>
<p>Atomlar bittalab sanash uchun juda kichik, shuning uchun kimyogarlar ularni «toʻplam» qilib sanaydi. Bir <b>mol</b> — <b>6,02 × 10²³</b> ta zarra (Avogadro soni), xuddi bir dyujina 12 ta tuxum boʻlgani kabi. Eng foydali tomoni: moddaning bir mol massasi grammda uning <b>nisbiy molekulyar massasiga</b> teng.</p>
<div class="fbox">modda miqdori = massa ÷ molyar massa        n = m / M        masalan, M(H₂O) = 2·1 + 16 = 18 g/mol</div>
<div class="eg"><div class="lab">MISOL</div>36 g suvda necha mol bor? n = 36 ÷ 18 = <b>2 mol</b> — bu 2 × 6,02 × 10²³ ≈ 1,2 × 10²⁴ ta molekula, taxminan ikki osh qoshiq.</div>
<h3>Kislotalar, asoslar va pH</h3>
<p><b>Kislotalar</b> (limon sharbati, sirka, oshqozon shirasi) suvda H⁺ ionlarini ajratadi. <b>Asoslar</b> (sovun, ichimlik sodasi) kislotalar bilan reaksiyaga kirishadi; eriydigan asoslar <b>ishqorlar</b> deyiladi. <b>pH shkalasi</b> 0 dan 14 gacha: 7 dan past — kislotali, 7 — neytral (toza suv), 7 dan yuqori — ishqoriy. Har bir qadam <b>10 baravar</b> oʻzgarish: pH 3 pH 4 dan oʻn baravar kislotaliroq.</p>
<div class="fbox">kislota + asos → tuz + suv        HCl + NaOH → NaCl + H₂O        (neytrallanish)</div>
<div class="trap"><b>Tuzoq.</b> pH 2 pH 4 dan «ikki baravar» emas, 100 baravar kislotaliroq, chunki shkala logarifmik (10 × 10).</div>
<div class="tip"><b>Asosiy gʻoya.</b> Mol atomlarning koʻrinmas olamini tarozida tortsa boʻladigan grammlar bilan bogʻlaydi — kimyogarlar laboratoriya va zavoddagi har bir «retsept»ni shu koʻprik orqali hisoblaydi.</div>
`+QCH("uz","Qaysi tenglama tenglashtirilgan?",["2H₂ + O₂ → 2H₂O","H₂ + O₂ → H₂O","H₂ + O₂ → 2H₂O","2H₂ + 2O₂ → H₂O"],0,"2H₂ + O₂ → 2H₂O da har tomonda 4 ta H va 2 ta O bor."))}
 ],
 prac:[
 M(t("Sodium and chlorine form an…","Натрий и хлор образуют…","Natriy va xlor … hosil qiladi"),[t("ionic bond","ионную связь","ion bogʻ"),t("covalent bond","ковалентную связь","kovalent bogʻ"),t("metallic bond","металлическую связь","metall bogʻ"),t("no bond","никакой связи","bogʻ hosil qilmaydi")],0,t("Metal + non-metal → electron transfer.","Металл + неметалл → передача электрона.","Metall + metallmas → elektron uzatish.")),
 N(t("How many atoms in total are in one molecule of H₂SO₄?","Сколько всего атомов в одной молекуле H₂SO₄?","Bitta H₂SO₄ molekulasida jami nechta atom bor?"),"7",t("2 H + 1 S + 4 O = 7.","2 H + 1 S + 4 O = 7.","2 H + 1 S + 4 O = 7.")),
 M(t("To balance an equation you may change only the…","Чтобы уравнять реакцию, можно менять только…","Tenglamani tenglashtirish uchun faqat … ni oʻzgartirish mumkin"),[t("coefficients","коэффициенты","koeffitsiyentlar"),t("subscripts","индексы","indekslar"),t("element symbols","символы элементов","element belgilari"),t("arrow direction","направление стрелки","strelka yoʻnalishi")],0,t("Subscripts would change the substance.","Индексы меняют само вещество.","Indekslar moddaning oʻzini oʻzgartiradi.")),
 N(t("Molar mass of CO₂ in g/mol? (C = 12, O = 16)","Молярная масса CO₂ в г/моль? (C = 12, O = 16)","CO₂ ning molyar massasi g/mol da? (C = 12, O = 16)"),"44",t("12 + 2·16 = 44.","12 + 2·16 = 44.","12 + 2·16 = 44.")),
 N(t("How many moles are in 88 g of CO₂? (M = 44 g/mol)","Сколько молей в 88 г CO₂? (M = 44 г/моль)","88 g CO₂ da necha mol bor? (M = 44 g/mol)"),"2",t("n = 88 ÷ 44 = 2 mol.","n = 88 ÷ 44 = 2 моль.","n = 88 ÷ 44 = 2 mol.")),
 M(t("A solution with pH 11 is…","Раствор с pH 11 —…","pH 11 boʻlgan eritma —…"),[t("alkaline (basic)","щелочной","ishqoriy"),t("acidic","кислый","kislotali"),t("neutral","нейтральный","neytral"),t("pure water","чистая вода","toza suv")],0,t("Above 7 is alkaline.","Выше 7 — щелочная среда.","7 dan yuqori — ishqoriy.")),
 ],
 quiz:[
 M(t("The law of conservation of mass says that in a reaction…","Закон сохранения массы гласит, что в реакции…","Massaning saqlanish qonuniga koʻra reaksiyada…"),[t("total mass stays the same","общая масса не меняется","umumiy massa oʻzgarmaydi"),t("mass always increases","масса всегда растёт","massa doim ortadi"),t("atoms are destroyed","атомы разрушаются","atomlar yoʻqoladi"),t("only gases have mass","массу имеют только газы","faqat gazlarning massasi bor")],0,t("Atoms are only rearranged.","Атомы только перегруппировываются.","Atomlar faqat qayta joylashadi.")),
 N(t("Balance: _N₂ + 3H₂ → 2NH₃. What coefficient goes before N₂?","Уравняй: _N₂ + 3H₂ → 2NH₃. Какой коэффициент перед N₂?","Tenglashtir: _N₂ + 3H₂ → 2NH₃. N₂ oldiga qanday koeffitsiyent qoʻyiladi?"),"1",t("Right side has 2 N, so 1 N₂ is enough.","Справа 2 N, значит хватает 1 N₂.","Oʻngda 2 ta N bor, demak 1 ta N₂ yetarli.")),
 M(t("Water molecules are held together by…","Атомы в молекуле воды связаны…","Suv molekulasidagi atomlar … bilan bogʻlangan"),[t("covalent bonds","ковалентными связями","kovalent bogʻlar"),t("ionic bonds","ионными связями","ion bogʻlar"),t("metallic bonds","металлическими связями","metall bogʻlar"),t("magnetism","магнетизмом","magnetizm")],0,t("H and O are non-metals that share electrons.","H и O — неметаллы, они делят электроны.","H va O metallmaslar, elektronlarni baham koʻradi.")),
 M(t("How many times more acidic is pH 3 than pH 5?","Во сколько раз раствор с pH 3 кислее, чем с pH 5?","pH 3 pH 5 dan necha baravar kislotaliroq?"),[t("100","в 100","100"),t("2","в 2","2"),t("10","в 10","10"),t("1000","в 1000","1000")],0,t("Two steps on a ×10 scale: 10 × 10 = 100.","Два шага по ×10: 10 × 10 = 100.","×10 shkalada ikki qadam: 10 × 10 = 100.")),
 M(t("Acid + base → ?","Кислота + основание → ?","Kislota + asos → ?"),[t("salt + water","соль + вода","tuz + suv"),t("only gas","только газ","faqat gaz"),t("metal + oxygen","металл + кислород","metall + kislorod"),t("a stronger acid","более сильная кислота","kuchliroq kislota")],0,t("Neutralisation.","Нейтрализация.","Neytrallanish."))],
 cards:[C(t("Ionic bond","Ионная связь","Ion bogʻ"),t("Metal gives electrons to a non-metal","Металл отдаёт электроны неметаллу","Metall metallmasga elektron beradi")),C(t("Covalent bond","Ковалентная связь","Kovalent bogʻ"),t("Non-metals share electron pairs","Неметаллы делят пары электронов","Metallmaslar elektron juftlarini baham koʻradi")),C(t("Balanced equation","Уравненная реакция","Tenglashtirilgan tenglama"),t("Same atoms on both sides; change coefficients only","Одинаковые атомы с обеих сторон; меняем только коэффициенты","Ikki tomonda bir xil atomlar; faqat koeffitsiyent oʻzgaradi")),C(t("Mole","Моль","Mol"),t("6.02 × 10²³ particles","6,02 × 10²³ частиц","6,02 × 10²³ ta zarra")),C(t("n = m / M","n = m / M","n = m / M"),t("moles = mass ÷ molar mass","моли = масса ÷ молярная масса","mol = massa ÷ molyar massa")),C(t("pH","pH","pH"),t("<7 acid · 7 neutral · >7 alkali; each step ×10","<7 кислая · 7 нейтральная · >7 щелочная; шаг ×10","<7 kislota · 7 neytral · >7 ishqor; har qadam ×10"))]}
]);
QLINKS("ch-atoms",[QL_("p",t("Interactive periodic table","Интерактивная таблица Менделеева","Interaktiv davriy jadval"),RSC,"https://www.rsc.org/periodic-table"),QL_("a",t("Periodic table","Периодическая система","Davriy jadval"),WK,"https://en.wikipedia.org/wiki/Periodic_table"),QL_("p",t("PhET: Build an Atom","PhET: собери атом","PhET: atom yasa"),PH,"https://phet.colorado.edu/en/simulations/build-an-atom"),QL_("v",t("Video: Atoms and isotopes","Видео: атомы и изотопы","Video: atomlar va izotoplar"),"YouTube",ytSearch("atomic structure isotopes explained"))]);
QLINKS("ch-react",[QL_("p",t("PhET: Balancing Chemical Equations","PhET: уравнивание реакций","PhET: tenglamalarni tenglashtirish"),PH,"https://phet.colorado.edu/en/simulations/balancing-chemical-equations"),QL_("p",t("Khan Academy: Chemistry","Khan Academy: химия","Khan Academy: kimyo"),KA,"https://www.khanacademy.org/science/chemistry"),QL_("b",t("OpenStax: Chemistry 2e (free book)","OpenStax: Chemistry 2e (бесплатно)","OpenStax: Chemistry 2e (bepul)"),OS,"https://openstax.org/details/books/chemistry-2e"),QL_("a",t("The mole","Моль","Mol"),WK,"https://en.wikipedia.org/wiki/Mole_(unit)"),QL_("v",t("Video: The mole explained","Видео: что такое моль","Video: mol nima"),"YouTube",ytSearch("the mole Avogadro's number explained"))]);
})();
