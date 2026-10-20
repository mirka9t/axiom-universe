/* =====================================================================
   AXIOM UNIVERSE — PHYSICS · Science system
   Motion, forces, energy, waves and electricity — with the formulas
   the SAT and school exams expect. English, Russian and Uzbek.
   ===================================================================== */
(function(){var t=tri,M=QM,N=QNUM,C=QCARD;function H(en,ru,uz){return {en:en,ru:ru,uz:uz}}
var WK="Wikipedia",KA="Khan Academy",OS="OpenStax",PH="PhET";
QUNITS("physics",[
/* ===================================================================== 1 */
{id:"ph-motion",em:"🚀",color:"#6fb6ff",icon:"rocket",title:t("Motion & Forces","Движение и силы","Harakat va kuchlar"),tag:t("Speed, velocity, acceleration and Newton's three laws — the rules every moving thing obeys.","Скорость, ускорение и три закона Ньютона — правила, которым подчиняется всё движущееся.","Tezlik, tezlanish va Nyutonning uch qonuni — har qanday harakatlanuvchi jism boʻysunadigan qoidalar."),
 boss:t("The Inertia Golem","Голем инерции","Inersiya golemi"),hue:210,
 lessons:[
 {id:"l1",t:t("Speed, velocity and acceleration","Скорость и ускорение","Tezlik va tezlanish"),mins:11,h:H(
`<p>Physics starts with a simple question: <b>how does something move?</b> To answer it we need three ideas — <b>distance</b>, <b>time</b> and the rate at which they change. Once you can describe motion with numbers, you can predict it: when a bus arrives, how far a ball flies, how long a rocket takes to reach orbit.</p>
<h3>Speed: how fast</h3>
<p><b>Speed</b> is the distance travelled per unit of time. In science we measure distance in <b>metres (m)</b> and time in <b>seconds (s)</b>, so speed is in <b>metres per second (m/s)</b>.</p>
<div class="fbox">speed = distance ÷ time        v = d / t        d = v · t        t = d / v</div>
<div class="eg"><div class="lab">EXAMPLE</div>A runner covers 400 m in 80 s.<br>v = 400 ÷ 80 = <b>5 m/s</b>.<br>At that speed, 1 km (1000 m) takes t = 1000 ÷ 5 = 200 s, a little over 3 minutes.</div>
<h3>Velocity: how fast, and which way</h3>
<p><b>Velocity</b> is speed <b>with a direction</b>: "20 m/s north". Quantities with a direction are called <b>vectors</b>; quantities without one (mass, time, speed) are <b>scalars</b>. A car driving round a circular track at a steady 20 m/s has a constant speed, but its velocity keeps changing because its direction changes.</p>
<h3>Acceleration: how quickly velocity changes</h3>
<p><b>Acceleration</b> is the change in velocity divided by the time it took. Its unit is <b>m/s²</b> — "metres per second, every second".</p>
<div class="fbox">a = (v − u) / t        u = starting velocity, v = final velocity</div>
<div class="eg"><div class="lab">EXAMPLE</div>A car goes from 0 to 24 m/s in 6 s.<br>a = (24 − 0) ÷ 6 = <b>4 m/s²</b>: every second it gains another 4 m/s.<br>Braking is negative acceleration: from 24 m/s to 0 in 3 s gives a = −8 m/s².</div>
<h3>Reading motion graphs</h3>
<ul><li>On a <b>distance–time graph</b>, the <b>slope</b> is the speed. A flat line means the object is standing still; a steeper line means faster.</li><li>On a <b>velocity–time graph</b>, the slope is the <b>acceleration</b> and the <b>signed area under the line</b> is displacement. When velocity stays non-negative, that area also equals distance travelled.</li></ul>
<div class="trap"><b>Trap.</b> A flat line on a velocity–time graph does NOT mean "stopped" — it means constant velocity. Only a flat line at v = 0 means stopped. Always read the axis labels first.</div>
<div class="tip"><b>Key idea.</b> The same "slope = rate of change" idea is in SAT Math linear functions. A distance–time graph is just a line y = mx + b where m is the speed.</div>
`+QCH("en","A cyclist speeds up from 2 m/s to 10 m/s in 4 s. What is the acceleration?",["2 m/s²","3 m/s²","8 m/s²","40 m/s²"],0,"a = (10 − 2) ÷ 4 = 8 ÷ 4 = 2 m/s²."),
`<p>Физика начинается с простого вопроса: <b>как движется тело?</b> Чтобы ответить, нужны три идеи — <b>расстояние</b>, <b>время</b> и то, насколько быстро они меняются. Когда движение описано числами, его можно предсказать: когда придёт автобус, как далеко улетит мяч, сколько ракете лететь до орбиты.</p>
<h3>Скорость: насколько быстро</h3>
<p><b>Скорость</b> — это расстояние, пройденное за единицу времени. В науке расстояние измеряют в <b>метрах (м)</b>, время — в <b>секундах (с)</b>, поэтому скорость — в <b>метрах в секунду (м/с)</b>.</p>
<div class="fbox">скорость = расстояние ÷ время        v = s / t        s = v · t        t = s / v</div>
<div class="eg"><div class="lab">ПРИМЕР</div>Бегун пробегает 400 м за 80 с.<br>v = 400 ÷ 80 = <b>5 м/с</b>.<br>С такой скоростью 1 км (1000 м) займёт t = 1000 ÷ 5 = 200 с — чуть больше 3 минут.</div>
<h3>Скорость как вектор: насколько быстро и куда</h3>
<p>В физике различают <b>путевую скорость</b> (только число) и <b>скорость-вектор</b> — с направлением: «20 м/с на север». Величины с направлением называют <b>векторами</b>, без направления (масса, время) — <b>скалярами</b>. Машина, которая едет по круговой трассе с постоянными 20 м/с, сохраняет величину скорости, но вектор скорости всё время меняется, потому что меняется направление.</p>
<h3>Ускорение: как быстро меняется скорость</h3>
<p><b>Ускорение</b> — изменение скорости, делённое на время, за которое оно произошло. Единица — <b>м/с²</b>: «метры в секунду за каждую секунду».</p>
<div class="fbox">a = (v − v₀) / t        v₀ — начальная скорость, v — конечная</div>
<div class="eg"><div class="lab">ПРИМЕР</div>Машина разгоняется с 0 до 24 м/с за 6 с.<br>a = (24 − 0) ÷ 6 = <b>4 м/с²</b>: каждую секунду она прибавляет ещё 4 м/с.<br>Торможение — это отрицательное ускорение: с 24 м/с до 0 за 3 с даёт a = −8 м/с².</div>
<h3>Как читать графики движения</h3>
<ul><li>На графике <b>расстояние–время</b> <b>наклон</b> — это скорость. Горизонтальная линия — тело стоит; чем круче линия, тем быстрее.</li><li>На графике <b>скорость–время</b> наклон — это <b>ускорение</b>, а <b>знаковая площадь под линией</b> — перемещение. Если скорость не становится отрицательной, эта площадь равна и пройденному пути.</li></ul>
<div class="trap"><b>Ловушка.</b> Горизонтальная линия на графике скорость–время НЕ значит «стоит» — это постоянная скорость. Тело стоит, только если линия лежит на v = 0. Всегда сначала читай подписи осей.</div>
<div class="tip"><b>Главное.</b> Та же идея «наклон = скорость изменения» есть в линейных функциях SAT Math. График расстояние–время — это прямая y = mx + b, где m — скорость.</div>
`+QCH("ru","Велосипедист разгоняется с 2 м/с до 10 м/с за 4 с. Каково ускорение?",["2 м/с²","3 м/с²","8 м/с²","40 м/с²"],0,"a = (10 − 2) ÷ 4 = 8 ÷ 4 = 2 м/с²."),
`<p>Fizika oddiy savoldan boshlanadi: <b>jism qanday harakatlanadi?</b> Javob berish uchun uchta gʻoya kerak — <b>masofa</b>, <b>vaqt</b> va ular qanchalik tez oʻzgarishi. Harakatni sonlar bilan tasvirlay olsang, uni oldindan aytib bera olasan: avtobus qachon keladi, toʻp qancha uzoqqa uchadi, raketa orbitaga qancha vaqtda chiqadi.</p>
<h3>Tezlik: qanchalik tez</h3>
<p><b>Tezlik</b> — vaqt birligida bosib oʻtilgan masofa. Fanda masofa <b>metrda (m)</b>, vaqt <b>sekundda (s)</b> oʻlchanadi, shuning uchun tezlik <b>metr sekundiga (m/s)</b> boʻladi.</p>
<div class="fbox">tezlik = masofa ÷ vaqt        v = s / t        s = v · t        t = s / v</div>
<div class="eg"><div class="lab">MISOL</div>Yuguruvchi 400 m ni 80 s da bosib oʻtadi.<br>v = 400 ÷ 80 = <b>5 m/s</b>.<br>Shu tezlikda 1 km (1000 m) uchun t = 1000 ÷ 5 = 200 s kerak — 3 daqiqadan sal koʻproq.</div>
<h3>Tezlik vektori: qanchalik tez va qaysi tomonga</h3>
<p>Fizikada <b>tezlik vektori</b> — yoʻnalishli tezlik: «shimolga 20 m/s». Yoʻnalishi bor kattaliklar <b>vektorlar</b>, yoʻnalishsizlari (massa, vaqt) <b>skalyarlar</b> deyiladi. Aylana trassada doimiy 20 m/s bilan yurayotgan mashinaning tezlik kattaligi oʻzgarmaydi, lekin yoʻnalishi oʻzgargani uchun tezlik vektori doim oʻzgarib turadi.</p>
<h3>Tezlanish: tezlik qanchalik tez oʻzgaradi</h3>
<p><b>Tezlanish</b> — tezlik oʻzgarishining shu oʻzgarish uchun ketgan vaqtga nisbati. Birligi — <b>m/s²</b>: «har sekundda metr sekundiga».</p>
<div class="fbox">a = (v − v₀) / t        v₀ — boshlangʻich tezlik, v — oxirgi tezlik</div>
<div class="eg"><div class="lab">MISOL</div>Mashina 6 s da 0 dan 24 m/s gacha tezlashadi.<br>a = (24 − 0) ÷ 6 = <b>4 m/s²</b>: har sekundda yana 4 m/s qoʻshiladi.<br>Tormozlash — manfiy tezlanish: 3 s da 24 m/s dan 0 gacha boʻlsa, a = −8 m/s².</div>
<h3>Harakat grafiklarini oʻqish</h3>
<ul><li><b>Masofa–vaqt</b> grafigida <b>qiyalik</b> — bu tezlik. Gorizontal chiziq — jism turibdi; chiziq qanchalik tik boʻlsa, shuncha tez.</li><li><b>Tezlik–vaqt</b> grafigida qiyalik — <b>tezlanish</b>, <b>chiziq ostidagi ishorali yuza</b> esa siljish. Tezlik manfiy boʻlmasa, bu yuza bosib oʻtilgan masofaga ham teng.</li></ul>
<div class="trap"><b>Tuzoq.</b> Tezlik–vaqt grafigidagi gorizontal chiziq «turibdi» degani EMAS — bu doimiy tezlik. Faqat v = 0 dagi gorizontal chiziq jism turganini bildiradi. Avval doim oʻqlar nomini oʻqi.</div>
<div class="tip"><b>Asosiy gʻoya.</b> «Qiyalik = oʻzgarish tezligi» gʻoyasi SAT Math chiziqli funksiyalarida ham bor. Masofa–vaqt grafigi — bu y = mx + b toʻgʻri chizigʻi, bu yerda m — tezlik.</div>
`+QCH("uz","Velosipedchi 4 s da 2 m/s dan 10 m/s gacha tezlashdi. Tezlanish qancha?",["2 m/s²","3 m/s²","8 m/s²","40 m/s²"],0,"a = (10 − 2) ÷ 4 = 8 ÷ 4 = 2 m/s²."))},
 {id:"l2",t:t("Newton's three laws of motion","Три закона Ньютона","Nyutonning uch qonuni"),mins:12,h:H(
`<p>In 1687 Isaac Newton published three short laws that explain almost every motion you will ever see — from a football to the Moon. They link motion to <b>forces</b>: pushes and pulls, measured in <b>newtons (N)</b>.</p>
<h3>First law — inertia</h3>
<p>An object stays at rest, or keeps moving at a constant velocity, <b>unless a net force acts on it</b>. Objects "want" to keep doing what they are already doing; this resistance to change is called <b>inertia</b>, and more mass means more inertia.</p>
<div class="eg"><div class="lab">EXAMPLE</div>When a bus brakes suddenly, passengers lurch forward. No force pushed them forward — their bodies simply kept moving while the bus slowed down. Seat belts supply the force that stops you.</div>
<h3>Second law — F = ma</h3>
<p>The <b>net force</b> on an object equals its mass times its acceleration. A bigger force gives a bigger acceleration; a bigger mass gives a smaller one.</p>
<div class="fbox">F = m · a        a = F / m        1 N = 1 kg · m/s²</div>
<div class="eg"><div class="lab">EXAMPLE</div>You push a 20 kg box with a net force of 60 N.<br>a = 60 ÷ 20 = <b>3 m/s²</b>.<br>Push the same way on a 60 kg box and a = 1 m/s² — three times the mass, one third of the acceleration.</div>
<p><b>Weight</b> is the force of gravity on a mass: <b>W = m · g</b>, where g ≈ 9.8 m/s² on Earth (often rounded to 10). A 50 kg student weighs about 490 N. Mass is the same on the Moon; weight is about six times smaller there.</p>
<h3>Third law — action and reaction</h3>
<p>When object A pushes on object B, <b>B pushes back on A with an equal force in the opposite direction</b>. Forces always come in pairs, acting on <b>two different objects</b>.</p>
<ul><li>A swimmer pushes water backwards; the water pushes the swimmer forwards.</li><li>A rocket pushes hot gas down; the gas pushes the rocket up — no air needed, which is why rockets work in space.</li></ul>
<h3>Net force, balance and friction</h3>
<p>Add the forces with their directions. If they cancel (net force = 0) the object is in <b>equilibrium</b>: still, or cruising at constant velocity. <b>Friction</b> opposes sliding; <b>air resistance</b> grows with speed. A skydiver stops accelerating when air resistance equals weight — this steady speed is <b>terminal velocity</b>.</p>
<div class="trap"><b>Trap.</b> "Action and reaction cancel, so nothing can move" is wrong. The pair acts on DIFFERENT objects, so they never cancel each other. To find whether one object accelerates, add only the forces acting on THAT object.</div>
<div class="tip"><b>Key idea.</b> Moving at constant speed needs no net force — only changing speed or direction does. A car cruising on the motorway has engine force exactly balanced by friction and air resistance.</div>
`+QCH("en","A net force of 30 N acts on a 6 kg trolley. What is its acceleration?",["5 m/s²","24 m/s²","36 m/s²","180 m/s²"],0,"a = F ÷ m = 30 ÷ 6 = 5 m/s²."),
`<p>В 1687 году Исаак Ньютон опубликовал три коротких закона, которые объясняют почти любое движение — от футбольного мяча до Луны. Они связывают движение с <b>силами</b> — толчками и тягой, которые измеряют в <b>ньютонах (Н)</b>.</p>
<h3>Первый закон — инерция</h3>
<p>Тело покоится или движется с постоянной скоростью, <b>пока на него не подействует равнодействующая сила</b>. Тела «хотят» продолжать то, что уже делают; это сопротивление изменениям называют <b>инерцией</b>, и чем больше масса, тем больше инерция.</p>
<div class="eg"><div class="lab">ПРИМЕР</div>Когда автобус резко тормозит, пассажиров бросает вперёд. Вперёд их никто не толкал — их тела просто продолжали движение, пока автобус замедлялся. Ремень безопасности даёт силу, которая тебя останавливает.</div>
<h3>Второй закон — F = ma</h3>
<p><b>Равнодействующая сила</b>, действующая на тело, равна массе, умноженной на ускорение. Больше сила — больше ускорение; больше масса — меньше ускорение.</p>
<div class="fbox">F = m · a        a = F / m        1 Н = 1 кг · м/с²</div>
<div class="eg"><div class="lab">ПРИМЕР</div>Ты толкаешь ящик массой 20 кг с равнодействующей силой 60 Н.<br>a = 60 ÷ 20 = <b>3 м/с²</b>.<br>Толкни так же ящик массой 60 кг — и a = 1 м/с²: масса в три раза больше, ускорение в три раза меньше.</div>
<p><b>Вес</b> — сила, с которой тело притягивается Землёй: <b>P = m · g</b>, где g ≈ 9,8 м/с² (часто округляют до 10). Ученик массой 50 кг весит около 490 Н. Масса на Луне та же, а вес там примерно в шесть раз меньше.</p>
<h3>Третий закон — действие и противодействие</h3>
<p>Когда тело A давит на тело B, <b>B давит на A с такой же силой в противоположную сторону</b>. Силы всегда возникают парами и приложены к <b>двум разным телам</b>.</p>
<ul><li>Пловец отталкивает воду назад — вода толкает пловца вперёд.</li><li>Ракета выбрасывает горячий газ вниз — газ толкает ракету вверх. Воздух не нужен, поэтому ракеты летают в космосе.</li></ul>
<h3>Равнодействующая, равновесие и трение</h3>
<p>Складывай силы с учётом направлений. Если они компенсируют друг друга (равнодействующая = 0), тело в <b>равновесии</b>: стоит или движется с постоянной скоростью. <b>Трение</b> мешает скольжению, <b>сопротивление воздуха</b> растёт со скоростью. Парашютист перестаёт ускоряться, когда сопротивление воздуха равно весу, — эта постоянная скорость называется <b>предельной</b>.</p>
<div class="trap"><b>Ловушка.</b> «Действие и противодействие компенсируются, значит, ничего не может двигаться» — неверно. Пара сил приложена к РАЗНЫМ телам, поэтому они друг друга не компенсируют. Чтобы понять, ускоряется ли тело, складывай только силы, действующие на ЭТО тело.</div>
<div class="tip"><b>Главное.</b> Для движения с постоянной скоростью равнодействующая сила не нужна — она нужна только для изменения скорости или направления. У машины на трассе сила двигателя точно уравновешена трением и сопротивлением воздуха.</div>
`+QCH("ru","На тележку массой 6 кг действует равнодействующая сила 30 Н. Каково её ускорение?",["5 м/с²","24 м/с²","36 м/с²","180 м/с²"],0,"a = F ÷ m = 30 ÷ 6 = 5 м/с²."),
`<p>1687-yilda Isaak Nyuton uchta qisqa qonunni eʼlon qildi. Ular futbol toʻpidan tortib Oygacha deyarli har qanday harakatni tushuntiradi. Qonunlar harakatni <b>kuchlar</b> — itarish va tortish bilan bogʻlaydi; kuch <b>nyutonlarda (N)</b> oʻlchanadi.</p>
<h3>Birinchi qonun — inersiya</h3>
<p>Jism tinch turadi yoki doimiy tezlik bilan harakatlanadi, <b>toki unga teng taʼsir etuvchi kuch taʼsir qilmaguncha</b>. Jismlar qilayotgan ishini davom ettirishga «intiladi»; oʻzgarishga bu qarshilik <b>inersiya</b> deyiladi, massa qancha katta boʻlsa, inersiya shuncha katta.</p>
<div class="eg"><div class="lab">MISOL</div>Avtobus keskin tormozlaganda yoʻlovchilar oldinga otiladi. Ularni hech kim oldinga itarmadi — avtobus sekinlashayotganda tanalari shunchaki harakatni davom ettirdi. Xavfsizlik kamari seni toʻxtatadigan kuchni beradi.</div>
<h3>Ikkinchi qonun — F = ma</h3>
<p>Jismga taʼsir etuvchi <b>teng taʼsir etuvchi kuch</b> uning massasi va tezlanishi koʻpaytmasiga teng. Kuch kattaroq — tezlanish kattaroq; massa kattaroq — tezlanish kichikroq.</p>
<div class="fbox">F = m · a        a = F / m        1 N = 1 kg · m/s²</div>
<div class="eg"><div class="lab">MISOL</div>20 kg li qutini 60 N teng taʼsir etuvchi kuch bilan itarasan.<br>a = 60 ÷ 20 = <b>3 m/s²</b>.<br>60 kg li qutini xuddi shunday itarsang, a = 1 m/s²: massa uch marta katta — tezlanish uch marta kichik.</div>
<p><b>Ogʻirlik</b> — jismning Yerga tortilish kuchi: <b>P = m · g</b>, bu yerda g ≈ 9,8 m/s² (koʻpincha 10 gacha yaxlitlanadi). 50 kg li oʻquvchining ogʻirligi taxminan 490 N. Oyda massa oʻzgarmaydi, ogʻirlik esa taxminan olti marta kam.</p>
<h3>Uchinchi qonun — taʼsir va aks taʼsir</h3>
<p>A jism B jismga taʼsir qilsa, <b>B ham A ga teng kuch bilan qarama-qarshi tomonga taʼsir qiladi</b>. Kuchlar doim juft boʻlib paydo boʻladi va <b>ikki xil jismga</b> qoʻyiladi.</p>
<ul><li>Suzuvchi suvni orqaga itaradi — suv suzuvchini oldinga itaradi.</li><li>Raketa issiq gazni pastga chiqaradi — gaz raketani yuqoriga itaradi. Havo kerak emas, shuning uchun raketalar koinotda ucha oladi.</li></ul>
<h3>Teng taʼsir etuvchi kuch, muvozanat va ishqalanish</h3>
<p>Kuchlarni yoʻnalishini hisobga olib qoʻsh. Agar ular bir-birini yoʻqotsa (teng taʼsir etuvchi = 0), jism <b>muvozanatda</b>: turibdi yoki doimiy tezlikda harakatlanmoqda. <b>Ishqalanish</b> sirpanishga qarshilik qiladi, <b>havo qarshiligi</b> tezlik bilan ortadi. Parashyutchi havo qarshiligi ogʻirlikka tenglashganda tezlanishni toʻxtatadi — bu doimiy tezlik <b>chegaraviy tezlik</b> deyiladi.</p>
<div class="trap"><b>Tuzoq.</b> «Taʼsir va aks taʼsir bir-birini yoʻqotadi, demak, hech narsa harakatlana olmaydi» — notoʻgʻri. Juft kuchlar TURLI jismlarga qoʻyilgan, shuning uchun bir-birini yoʻqotmaydi. Jism tezlanadimi yoki yoʻqligini bilish uchun faqat SHU jismga taʼsir etuvchi kuchlarni qoʻsh.</div>
<div class="tip"><b>Asosiy gʻoya.</b> Doimiy tezlikda harakatlanish uchun teng taʼsir etuvchi kuch kerak emas — u faqat tezlik yoki yoʻnalishni oʻzgartirish uchun kerak. Trassadagi mashinaning dvigatel kuchi ishqalanish va havo qarshiligi bilan aniq muvozanatlashgan.</div>
`+QCH("uz","6 kg li aravachaga 30 N teng taʼsir etuvchi kuch taʼsir qilmoqda. Uning tezlanishi qancha?",["5 m/s²","24 m/s²","36 m/s²","180 m/s²"],0,"a = F ÷ m = 30 ÷ 6 = 5 m/s²."))}
 ],
 prac:[
 N(t("A car travels 150 m in 10 s. What is its speed in m/s?","Машина проезжает 150 м за 10 с. Какова её скорость в м/с?","Mashina 150 m ni 10 s da bosib oʻtadi. Uning tezligi necha m/s?"),"15",t("v = d ÷ t = 150 ÷ 10 = 15 m/s.","v = s ÷ t = 150 ÷ 10 = 15 м/с.","v = s ÷ t = 150 ÷ 10 = 15 m/s.")),
 M(t("Which quantity is a vector?","Какая величина — вектор?","Qaysi kattalik vektor?"),[t("velocity","скорость (вектор)","tezlik vektori"),t("mass","масса","massa"),t("time","время","vaqt"),t("temperature","температура","harorat")],0,t("Velocity has a size and a direction.","У вектора скорости есть величина и направление.","Tezlik vektorining kattaligi va yoʻnalishi bor.")),
 N(t("A bike goes from 0 to 12 m/s in 4 s. Acceleration in m/s²?","Велосипед разгоняется с 0 до 12 м/с за 4 с. Ускорение в м/с²?","Velosiped 4 s da 0 dan 12 m/s gacha tezlashdi. Tezlanish necha m/s²?"),"3",t("a = (12 − 0) ÷ 4 = 3 m/s².","a = (12 − 0) ÷ 4 = 3 м/с².","a = (12 − 0) ÷ 4 = 3 m/s².")),
 M(t("On a distance–time graph, a horizontal line means the object is…","Горизонтальная линия на графике расстояние–время означает, что тело…","Masofa–vaqt grafigidagi gorizontal chiziq jism … ekanini bildiradi"),[t("not moving","не движется","harakatlanmayapti"),t("accelerating","ускоряется","tezlanmoqda"),t("moving at top speed","движется с максимальной скоростью","eng katta tezlikda"),t("falling","падает","tushmoqda")],0,t("Distance isn't changing, so speed is zero.","Расстояние не меняется — скорость равна нулю.","Masofa oʻzgarmayapti — tezlik nolga teng.")),
 N(t("What net force (in N) gives a 4 kg ball an acceleration of 5 m/s²?","Какая сила (в Н) сообщит мячу массой 4 кг ускорение 5 м/с²?","4 kg li toʻpga 5 m/s² tezlanish berish uchun qancha kuch (N) kerak?"),"20",t("F = m · a = 4 · 5 = 20 N.","F = m · a = 4 · 5 = 20 Н.","F = m · a = 4 · 5 = 20 N.")),
 M(t("A rocket can accelerate in empty space because…","Ракета может ускоряться в пустом космосе, потому что…","Raketa boʻsh koinotda tezlana oladi, chunki…"),[t("the gas it pushes out pushes back on it","выброшенный газ толкает её в обратную сторону","chiqargan gazi uni qarama-qarshi tomonga itaradi"),t("it pushes against the air","она отталкивается от воздуха","u havoga tayanadi"),t("gravity is zero in space","в космосе нет гравитации","koinotda tortishish yoʻq"),t("it has no mass","у неё нет массы","uning massasi yoʻq")],0,t("Newton's third law — action and reaction.","Третий закон Ньютона — действие и противодействие.","Nyutonning uchinchi qonuni — taʼsir va aks taʼsir."))],
 quiz:[
 N(t("A train moves at 25 m/s for 40 s. How many metres does it travel?","Поезд едет 40 с со скоростью 25 м/с. Сколько метров он проедет?","Poyezd 40 s davomida 25 m/s tezlikda yurdi. U necha metr yoʻl bosdi?"),"1000",t("d = v · t = 25 · 40 = 1000 m.","s = v · t = 25 · 40 = 1000 м.","s = v · t = 25 · 40 = 1000 m.")),
 M(t("Passengers lurch forward when a bus brakes. This is explained by…","Пассажиров бросает вперёд при торможении автобуса. Это объясняет…","Avtobus tormozlaganda yoʻlovchilar oldinga otiladi. Buni nima tushuntiradi?"),[t("inertia (Newton's first law)","инерция (первый закон Ньютона)","inersiya (Nyutonning birinchi qonuni)"),t("Newton's third law","третий закон Ньютона","Nyutonning uchinchi qonuni"),t("friction pushing them","трение толкает их","ishqalanish ularni itaradi"),t("gravity","гравитация","tortishish")],0,t("Their bodies keep moving while the bus slows.","Тела продолжают движение, пока автобус замедляется.","Avtobus sekinlashganda tanalari harakatni davom ettiradi.")),
 N(t("What is the weight in newtons of a 30 kg bag? Use g = 10 m/s².","Каков вес сумки массой 30 кг в ньютонах? g = 10 м/с².","30 kg li sumkaning ogʻirligi necha nyuton? g = 10 m/s²."),"300",t("W = m · g = 30 · 10 = 300 N.","P = m · g = 30 · 10 = 300 Н.","P = m · g = 30 · 10 = 300 N.")),
 M(t("A skydiver falls at a constant speed. The net force on her is…","Парашютист падает с постоянной скоростью. Равнодействующая сила на него…","Parashyutchi doimiy tezlikda tushmoqda. Unga taʼsir etuvchi teng taʼsir etuvchi kuch…"),[t("zero","равна нулю","nolga teng"),t("equal to her weight, downward","равна весу, вниз","ogʻirlikka teng, pastga"),t("upward and growing","направлена вверх и растёт","yuqoriga va ortib bormoqda"),t("impossible to know","узнать невозможно","bilib boʻlmaydi")],0,t("Constant velocity means balanced forces (terminal velocity).","Постоянная скорость — силы уравновешены (предельная скорость).","Doimiy tezlik — kuchlar muvozanatda (chegaraviy tezlik).")),
 M(t("The same force pushes a 2 kg cart and an 8 kg cart. The 2 kg cart's acceleration is…","Одна и та же сила толкает тележки 2 кг и 8 кг. Ускорение тележки 2 кг…","Bir xil kuch 2 kg va 8 kg li aravachalarni itaradi. 2 kg li aravacha tezlanishi…"),[t("4 times larger","в 4 раза больше","4 marta katta"),t("4 times smaller","в 4 раза меньше","4 marta kichik"),t("the same","такое же","bir xil"),t("2 times larger","в 2 раза больше","2 marta katta")],0,t("a = F/m: a quarter of the mass, four times the acceleration.","a = F/m: масса в 4 раза меньше — ускорение в 4 раза больше.","a = F/m: massa 4 marta kichik — tezlanish 4 marta katta."))],
 cards:[C(t("Speed","Скорость","Tezlik"),t("v = d / t, in m/s","v = s / t, в м/с","v = s / t, m/s da")),C(t("Acceleration","Ускорение","Tezlanish"),t("a = (v − u) / t, in m/s²","a = (v − v₀) / t, в м/с²","a = (v − v₀) / t, m/s² da")),C(t("Newton's 1st law","1-й закон Ньютона","Nyutonning 1-qonuni"),t("No net force → no change in motion (inertia)","Нет равнодействующей → движение не меняется (инерция)","Teng taʼsir etuvchi yoʻq → harakat oʻzgarmaydi (inersiya)")),C(t("Newton's 2nd law","2-й закон Ньютона","Nyutonning 2-qonuni"),t("F = m · a","F = m · a","F = m · a")),C(t("Newton's 3rd law","3-й закон Ньютона","Nyutonning 3-qonuni"),t("Equal and opposite forces on two different objects","Равные и противоположные силы на два разных тела","Ikki xil jismga teng va qarama-qarshi kuchlar")),C(t("Weight","Вес","Ogʻirlik"),t("W = m · g, g ≈ 9.8 m/s²","P = m · g, g ≈ 9,8 м/с²","P = m · g, g ≈ 9,8 m/s²"))]},
/* ===================================================================== 2 */
{id:"ph-energy",em:"⚡",color:"#ffd36b",icon:"zap",title:t("Energy, Waves & Electricity","Энергия, волны и электричество","Energiya, toʻlqinlar va elektr"),tag:t("Work, kinetic and potential energy, power, waves and simple circuits.","Работа, кинетическая и потенциальная энергия, мощность, волны и простые цепи.","Ish, kinetik va potensial energiya, quvvat, toʻlqinlar va oddiy zanjirlar."),
 boss:t("The Storm Dynamo","Грозовое динамо","Boʻron dinamosi"),hue:48,
 lessons:[
 {id:"l1",t:t("Work, energy and power","Работа, энергия и мощность","Ish, energiya va quvvat"),mins:12,h:H(
`<p><b>Energy</b> is the ability to make things happen — to move, heat, light up or change. It is measured in <b>joules (J)</b>. The most important rule in all of physics is about energy: <b>it is never created or destroyed, only transferred from one form to another</b>.</p>
<h3>Work: energy transferred by a force</h3>
<p>When a force moves something along its direction, it does <b>work</b>. Lifting a bag, pushing a cart, pulling a sled — all are work. Holding a heavy box perfectly still is tiring, but in physics it does <b>no work</b>, because the box doesn't move.</p>
<div class="fbox">W = F · d        work (J) = force (N) × distance (m)</div>
<div class="eg"><div class="lab">EXAMPLE</div>You push a cart with 50 N for 8 m. W = 50 · 8 = <b>400 J</b> of energy transferred to the cart.</div>
<h3>Kinetic and potential energy</h3>
<ul><li><b>Kinetic energy</b> — the energy of motion. It grows with the <b>square</b> of speed: double the speed, four times the energy. That is why car crashes at high speed are so much more dangerous.</li><li><b>Gravitational potential energy</b> — energy stored by height. Lift something higher and it can do more work when it falls.</li></ul>
<div class="fbox">KE = ½ · m · v²        PE = m · g · h</div>
<div class="eg"><div class="lab">EXAMPLE</div>A 2 kg ball is held 5 m above the ground (g = 10).<br>PE = 2 · 10 · 5 = <b>100 J</b>.<br>Just before it lands, almost all of that has become KE: 100 = ½ · 2 · v², so v² = 100 and v = <b>10 m/s</b>.</div>
<h3>Conservation of energy</h3>
<p>A swinging pendulum trades potential energy (at the top) for kinetic energy (at the bottom) and back again. It slowly stops because some energy is transferred to <b>heat and sound</b> by friction and air resistance — the energy isn't lost, it is spread out where it is less useful. <b>Efficiency</b> measures how much input energy ends up as useful output.</p>
<div class="fbox">efficiency = useful output ÷ total input × 100%</div>
<h3>Power: how fast energy is transferred</h3>
<p><b>Power</b> is energy (or work) per second, measured in <b>watts (W)</b>: 1 W = 1 J/s. Two students climb the same stairs; the one who does it faster has more power, even though both did the same work.</p>
<div class="fbox">P = W / t        1 kW = 1000 W</div>
<div class="trap"><b>Trap.</b> Doubling speed does NOT double kinetic energy — it multiplies it by four, because v is squared. Tripling speed gives nine times the KE.</div>
<div class="tip"><b>Key idea.</b> Most energy questions are "follow the energy" stories: where does it start, what form does it change into, and where does the "lost" part go (usually heat)?</div>
`+QCH("en","A 1000 W kettle runs for 120 s. How much energy does it transfer?",["120 000 J","8.3 J","1120 J","12 000 J"],0,"W = P · t = 1000 · 120 = 120 000 J (120 kJ)."),
`<p><b>Энергия</b> — способность вызывать изменения: двигать, нагревать, освещать. Её измеряют в <b>джоулях (Дж)</b>. Самое важное правило всей физики касается энергии: <b>она не создаётся и не исчезает, а только переходит из одной формы в другую</b>.</p>
<h3>Работа: энергия, переданная силой</h3>
<p>Когда сила перемещает тело в своём направлении, она совершает <b>работу</b>. Поднять сумку, толкнуть тележку, тянуть санки — всё это работа. Держать тяжёлый ящик неподвижно утомительно, но в физике это <b>не работа</b>: ящик не перемещается.</p>
<div class="fbox">A = F · s        работа (Дж) = сила (Н) × путь (м)</div>
<div class="eg"><div class="lab">ПРИМЕР</div>Ты толкаешь тележку силой 50 Н на 8 м. A = 50 · 8 = <b>400 Дж</b> энергии передано тележке.</div>
<h3>Кинетическая и потенциальная энергия</h3>
<ul><li><b>Кинетическая энергия</b> — энергия движения. Она растёт пропорционально <b>квадрату</b> скорости: вдвое быстрее — вчетверо больше энергии. Поэтому аварии на высокой скорости гораздо опаснее.</li><li><b>Потенциальная энергия</b> в поле тяжести — энергия, запасённая высотой. Подними тело выше — и при падении оно сможет совершить больше работы.</li></ul>
<div class="fbox">Eк = ½ · m · v²        Eп = m · g · h</div>
<div class="eg"><div class="lab">ПРИМЕР</div>Мяч массой 2 кг держат на высоте 5 м (g = 10).<br>Eп = 2 · 10 · 5 = <b>100 Дж</b>.<br>Перед ударом о землю почти вся она становится кинетической: 100 = ½ · 2 · v², значит v² = 100 и v = <b>10 м/с</b>.</div>
<h3>Закон сохранения энергии</h3>
<p>Маятник меняет потенциальную энергию (вверху) на кинетическую (внизу) и обратно. Он постепенно останавливается, потому что часть энергии из-за трения и сопротивления воздуха переходит в <b>тепло и звук</b>. Энергия не исчезла — она рассеялась там, где от неё меньше пользы. <b>КПД</b> показывает, какая часть затраченной энергии стала полезной.</p>
<div class="fbox">КПД = полезная энергия ÷ затраченная энергия × 100%</div>
<h3>Мощность: как быстро передаётся энергия</h3>
<p><b>Мощность</b> — работа (энергия) за секунду, измеряется в <b>ваттах (Вт)</b>: 1 Вт = 1 Дж/с. Двое учеников поднимаются по одной лестнице; у того, кто быстрее, мощность больше, хотя работа у обоих одинаковая.</p>
<div class="fbox">N = A / t        1 кВт = 1000 Вт</div>
<div class="trap"><b>Ловушка.</b> Удвоение скорости НЕ удваивает кинетическую энергию — оно увеличивает её в четыре раза, ведь скорость в квадрате. Втрое быстрее — в девять раз больше энергии.</div>
<div class="tip"><b>Главное.</b> Большинство задач на энергию — это истории «проследи за энергией»: где она в начале, во что превращается и куда уходит «потерянная» часть (обычно в тепло).</div>
`+QCH("ru","Чайник мощностью 1000 Вт работает 120 с. Сколько энергии он передаёт?",["120 000 Дж","8,3 Дж","1120 Дж","12 000 Дж"],0,"A = N · t = 1000 · 120 = 120 000 Дж (120 кДж)."),
`<p><b>Energiya</b> — oʻzgarish yuzaga keltirish qobiliyati: harakatlantirish, isitish, yoritish. U <b>joullarda (J)</b> oʻlchanadi. Butun fizikaning eng muhim qoidasi energiya haqida: <b>u yaratilmaydi va yoʻqolmaydi, faqat bir turdan boshqasiga oʻtadi</b>.</p>
<h3>Ish: kuch orqali uzatilgan energiya</h3>
<p>Kuch jismni oʻz yoʻnalishida siljitsa, u <b>ish</b> bajaradi. Sumkani koʻtarish, aravachani itarish, chanani tortish — hammasi ish. Ogʻir qutini qimirlatmay ushlab turish charchatadi, lekin fizikada bu <b>ish emas</b>, chunki quti siljimaydi.</p>
<div class="fbox">A = F · s        ish (J) = kuch (N) × masofa (m)</div>
<div class="eg"><div class="lab">MISOL</div>Aravachani 50 N kuch bilan 8 m itarasan. A = 50 · 8 = <b>400 J</b> energiya aravachaga uzatildi.</div>
<h3>Kinetik va potensial energiya</h3>
<ul><li><b>Kinetik energiya</b> — harakat energiyasi. U tezlikning <b>kvadratiga</b> mos ortadi: ikki baravar tez — toʻrt baravar koʻp energiya. Shuning uchun katta tezlikdagi avariyalar ancha xavfli.</li><li><b>Potensial energiya</b> (tortishish maydonida) — balandlik bilan toʻplangan energiya. Jismni qanchalik baland koʻtarsang, tushganda shuncha koʻp ish bajara oladi.</li></ul>
<div class="fbox">Ek = ½ · m · v²        Ep = m · g · h</div>
<div class="eg"><div class="lab">MISOL</div>2 kg li toʻp yerdan 5 m balandda ushlab turilibdi (g = 10).<br>Ep = 2 · 10 · 5 = <b>100 J</b>.<br>Yerga tegishidan oldin uning deyarli hammasi kinetik energiyaga aylanadi: 100 = ½ · 2 · v², demak v² = 100 va v = <b>10 m/s</b>.</div>
<h3>Energiyaning saqlanish qonuni</h3>
<p>Mayatnik potensial energiyani (yuqorida) kinetik energiyaga (pastda) va yana orqaga almashtiradi. U asta-sekin toʻxtaydi, chunki ishqalanish va havo qarshiligi tufayli energiyaning bir qismi <b>issiqlik va tovushga</b> oʻtadi. Energiya yoʻqolmadi — u foydasi kamroq joylarga tarqaldi. <b>FIK</b> (foydali ish koeffitsiyenti) sarflangan energiyaning qancha qismi foydali boʻlganini koʻrsatadi.</p>
<div class="fbox">FIK = foydali energiya ÷ sarflangan energiya × 100%</div>
<h3>Quvvat: energiya qanchalik tez uzatiladi</h3>
<p><b>Quvvat</b> — bir sekunddagi ish (energiya), <b>vattlarda (W)</b> oʻlchanadi: 1 W = 1 J/s. Ikki oʻquvchi bir xil zinadan chiqadi; tezroq chiqqanining quvvati kattaroq, garchi ikkalasi bir xil ish bajargan boʻlsa ham.</p>
<div class="fbox">N = A / t        1 kW = 1000 W</div>
<div class="trap"><b>Tuzoq.</b> Tezlikni ikki baravar oshirish kinetik energiyani ikki baravar EMAS, toʻrt baravar oshiradi, chunki tezlik kvadratda. Uch baravar tez — toʻqqiz baravar koʻp energiya.</div>
<div class="tip"><b>Asosiy gʻoya.</b> Energiya masalalarining koʻpi «energiyani kuzat» hikoyalari: u boshida qayerda, qanday turga aylanadi va «yoʻqolgan» qismi qayerga ketadi (odatda issiqlikka)?</div>
`+QCH("uz","1000 W li choynak 120 s ishladi. U qancha energiya uzatdi?",["120 000 J","8,3 J","1120 J","12 000 J"],0,"A = N · t = 1000 · 120 = 120 000 J (120 kJ)."))},
 {id:"l2",t:t("Waves, sound, light and circuits","Волны, звук, свет и цепи","Toʻlqinlar, tovush, yorugʻlik va zanjirlar"),mins:12,h:H(
`<p>A <b>wave</b> carries energy from place to place <b>without carrying matter</b>. When a stadium does "the wave", each fan only stands up and sits down — but the wave travels all the way round. Sound, light, Wi-Fi and earthquakes are all waves.</p>
<h3>Describing a wave</h3>
<ul><li><b>Amplitude</b> — the height of the wave from the middle; bigger amplitude = more energy (a louder sound, a brighter light).</li><li><b>Wavelength (λ)</b> — the distance from one crest to the next, in metres.</li><li><b>Frequency (f)</b> — how many waves pass each second, in <b>hertz (Hz)</b>.</li></ul>
<div class="fbox">wave speed = frequency × wavelength        v = f · λ</div>
<div class="eg"><div class="lab">EXAMPLE</div>A sound wave has f = 340 Hz and λ = 1 m. v = 340 · 1 = <b>340 m/s</b> — the speed of sound in air.<br>If a note has twice the frequency (680 Hz), its wavelength halves to 0.5 m, because the speed in air stays the same.</div>
<h3>Sound and light</h3>
<p><b>Sound</b> is a <b>longitudinal</b> wave: air molecules squeeze together and spread apart along the direction of travel. It needs a material to travel through — there is no sound in space. Higher frequency means a higher <b>pitch</b>.</p>
<p><b>Light</b> is a <b>transverse</b> electromagnetic wave and can travel through empty space at about <b>300 000 km/s</b>. Visible light is a tiny part of the electromagnetic spectrum, which runs from radio waves (long λ) through microwaves, infrared, visible, ultraviolet and X-rays to gamma rays (short λ, high energy). That's why you see lightning before you hear thunder.</p>
<h3>Electric circuits</h3>
<p>An electric <b>current (I)</b> is a flow of charge, measured in <b>amperes (A)</b>. It needs a complete loop — a <b>circuit</b> — and a push, the <b>voltage (V)</b>, measured in <b>volts</b>. Every component slows the current down a little; this is its <b>resistance (R)</b>, in <b>ohms (Ω)</b>.</p>
<div class="fbox">Ohm's law: V = I · R        I = V / R        power: P = V · I</div>
<div class="eg"><div class="lab">EXAMPLE</div>A 12 V battery is connected to a 4 Ω lamp. I = 12 ÷ 4 = <b>3 A</b>. The lamp's power is P = 12 · 3 = <b>36 W</b>.</div>
<h3>Series and parallel</h3>
<ul><li><b>Series</b> — one single path. The same current flows through everything; resistances add up (R = R₁ + R₂). If one bulb breaks, they all go out.</li><li><b>Parallel</b> — several branches. Each branch gets the full battery voltage, and if one bulb breaks the others stay on. That is how the lights in your home are wired.</li></ul>
<div class="trap"><b>Trap.</b> Adding more bulbs in parallel makes the battery supply MORE total current, not less — each new branch is an extra path. In series, adding bulbs makes the current smaller and every bulb dimmer.</div>
<div class="tip"><b>Key idea.</b> v = f · λ and V = I · R are both "one quantity equals the product of two others" — exactly like d = v · t. Learn one pattern and you can rearrange all three.</div>
`+QCH("en","A 9 V battery drives a current through a 3 Ω resistor. What is the current?",["3 A","27 A","6 A","0.33 A"],0,"I = V ÷ R = 9 ÷ 3 = 3 A."),
`<p><b>Волна</b> переносит энергию из одного места в другое, <b>не перенося вещество</b>. Когда стадион делает «волну», каждый болельщик только встаёт и садится, а волна обходит весь стадион. Звук, свет, Wi-Fi и землетрясения — всё это волны.</p>
<h3>Как описать волну</h3>
<ul><li><b>Амплитуда</b> — наибольшее отклонение от среднего положения; больше амплитуда — больше энергии (громче звук, ярче свет).</li><li><b>Длина волны (λ)</b> — расстояние от одного гребня до следующего, в метрах.</li><li><b>Частота (ν или f)</b> — сколько волн проходит за секунду, в <b>герцах (Гц)</b>.</li></ul>
<div class="fbox">скорость волны = частота × длина волны        v = f · λ</div>
<div class="eg"><div class="lab">ПРИМЕР</div>У звуковой волны f = 340 Гц и λ = 1 м. v = 340 · 1 = <b>340 м/с</b> — скорость звука в воздухе.<br>Если частота ноты вдвое больше (680 Гц), длина волны вдвое меньше — 0,5 м, потому что скорость в воздухе та же.</div>
<h3>Звук и свет</h3>
<p><b>Звук</b> — <b>продольная</b> волна: молекулы воздуха сжимаются и расходятся вдоль направления движения. Ему нужна среда — в космосе звука нет. Чем выше частота, тем выше <b>тон</b>.</p>
<p><b>Свет</b> — <b>поперечная</b> электромагнитная волна; он может распространяться в пустоте со скоростью около <b>300 000 км/с</b>. Видимый свет — крошечная часть электромагнитного спектра: от радиоволн (большая λ) через микроволны, инфракрасное, видимое, ультрафиолетовое и рентгеновское излучение до гамма-лучей (малая λ, большая энергия). Поэтому молнию мы видим раньше, чем слышим гром.</p>
<h3>Электрические цепи</h3>
<p><b>Сила тока (I)</b> — поток заряда, измеряется в <b>амперах (А)</b>. Для тока нужна замкнутая петля — <b>цепь</b> — и «напор», <b>напряжение (U)</b>, в <b>вольтах</b>. Каждый элемент немного мешает току — это его <b>сопротивление (R)</b>, в <b>омах (Ом)</b>.</p>
<div class="fbox">закон Ома: U = I · R        I = U / R        мощность: P = U · I</div>
<div class="eg"><div class="lab">ПРИМЕР</div>Батарейка 12 В подключена к лампе 4 Ом. I = 12 ÷ 4 = <b>3 А</b>. Мощность лампы P = 12 · 3 = <b>36 Вт</b>.</div>
<h3>Последовательное и параллельное соединение</h3>
<ul><li><b>Последовательное</b> — один путь. Через всё течёт одинаковый ток, сопротивления складываются (R = R₁ + R₂). Если одна лампа перегорит, погаснут все.</li><li><b>Параллельное</b> — несколько ветвей. Каждая ветвь получает полное напряжение батареи, и если одна лампа перегорит, остальные горят. Так подключены лампы у тебя дома.</li></ul>
<div class="trap"><b>Ловушка.</b> Если добавлять лампы параллельно, общий ток от батареи БОЛЬШЕ, а не меньше: каждая новая ветвь — дополнительный путь. При последовательном соединении новые лампы уменьшают ток, и все светят тусклее.</div>
<div class="tip"><b>Главное.</b> v = f · λ и U = I · R устроены одинаково: «одна величина — произведение двух других», точно как s = v · t. Выучи одну схему — и сможешь выражать любую величину во всех трёх.</div>
`+QCH("ru","Батарейка 9 В создаёт ток через резистор 3 Ом. Какова сила тока?",["3 А","27 А","6 А","0,33 А"],0,"I = U ÷ R = 9 ÷ 3 = 3 А."),
`<p><b>Toʻlqin</b> energiyani bir joydan boshqasiga <b>moddani olib oʻtmasdan</b> uzatadi. Stadion «toʻlqin» qilganda har bir muxlis faqat turadi va oʻtiradi, toʻlqin esa butun stadionni aylanib chiqadi. Tovush, yorugʻlik, Wi-Fi va zilzilalar — bularning hammasi toʻlqinlar.</p>
<h3>Toʻlqinni tasvirlash</h3>
<ul><li><b>Amplituda</b> — oʻrta holatdan eng katta ogʻish; amplituda katta — energiya koʻp (tovush balandroq, yorugʻlik yorqinroq).</li><li><b>Toʻlqin uzunligi (λ)</b> — bir choʻqqidan keyingisigacha masofa, metrda.</li><li><b>Chastota (f)</b> — bir sekundda nechta toʻlqin oʻtadi, <b>gerslarda (Hz)</b>.</li></ul>
<div class="fbox">toʻlqin tezligi = chastota × toʻlqin uzunligi        v = f · λ</div>
<div class="eg"><div class="lab">MISOL</div>Tovush toʻlqinida f = 340 Hz va λ = 1 m. v = 340 · 1 = <b>340 m/s</b> — havodagi tovush tezligi.<br>Agar notaning chastotasi ikki baravar katta (680 Hz) boʻlsa, toʻlqin uzunligi ikki baravar kichrayib 0,5 m boʻladi, chunki havodagi tezlik oʻzgarmaydi.</div>
<h3>Tovush va yorugʻlik</h3>
<p><b>Tovush</b> — <b>boʻylama</b> toʻlqin: havo molekulalari harakat yoʻnalishi boʻylab siqiladi va kengayadi. Unga muhit kerak — koinotda tovush yoʻq. Chastota qancha yuqori boʻlsa, <b>ohang</b> shuncha baland.</p>
<p><b>Yorugʻlik</b> — <b>koʻndalang</b> elektromagnit toʻlqin; u boʻshliqda taxminan <b>300 000 km/s</b> tezlikda tarqaladi. Koʻrinadigan yorugʻlik elektromagnit spektrning juda kichik qismi: radiotoʻlqinlardan (katta λ) mikrotoʻlqinlar, infraqizil, koʻrinadigan, ultrabinafsha va rentgen nurlari orqali gamma nurlarigacha (kichik λ, katta energiya). Shuning uchun chaqmoqni momaqaldiroqdan oldin koʻramiz.</p>
<h3>Elektr zanjirlari</h3>
<p><b>Tok kuchi (I)</b> — zaryad oqimi, <b>amperlarda (A)</b> oʻlchanadi. Tok uchun yopiq halqa — <b>zanjir</b> — va «bosim», yaʼni <b>kuchlanish (U)</b> kerak, u <b>voltlarda</b> oʻlchanadi. Har bir element tokka biroz qarshilik qiladi — bu uning <b>qarshiligi (R)</b>, <b>omlarda (Ω)</b>.</p>
<div class="fbox">Om qonuni: U = I · R        I = U / R        quvvat: P = U · I</div>
<div class="eg"><div class="lab">MISOL</div>12 V li batareya 4 Ω li lampaga ulangan. I = 12 ÷ 4 = <b>3 A</b>. Lampaning quvvati P = 12 · 3 = <b>36 W</b>.</div>
<h3>Ketma-ket va parallel ulanish</h3>
<ul><li><b>Ketma-ket</b> — bitta yoʻl. Hammasidan bir xil tok oʻtadi, qarshiliklar qoʻshiladi (R = R₁ + R₂). Bitta lampa kuysa, hammasi oʻchadi.</li><li><b>Parallel</b> — bir nechta tarmoq. Har bir tarmoq batareyaning toʻliq kuchlanishini oladi, bitta lampa kuysa, qolganlari yonib turadi. Uyingdagi chiroqlar shunday ulangan.</li></ul>
<div class="trap"><b>Tuzoq.</b> Lampalarni parallel qoʻshganda batareyadan olinadigan umumiy tok KAMAYMAYDI, aksincha ORTADI — har bir yangi tarmoq qoʻshimcha yoʻl. Ketma-ket ulanishda esa yangi lampalar tokni kamaytiradi va hammasi xiraroq yonadi.</div>
<div class="tip"><b>Asosiy gʻoya.</b> v = f · λ va U = I · R bir xil tuzilgan: «bir kattalik — qolgan ikkitasining koʻpaytmasi», xuddi s = v · t kabi. Bitta sxemani oʻrgansang, uchala formulada ham istalgan kattalikni topa olasan.</div>
`+QCH("uz","9 V li batareya 3 Ω li rezistor orqali tok hosil qiladi. Tok kuchi qancha?",["3 A","27 A","6 A","0,33 A"],0,"I = U ÷ R = 9 ÷ 3 = 3 A."))}
 ],
 prac:[
 N(t("A force of 20 N pushes a box 5 m. How much work is done (J)?","Сила 20 Н перемещает ящик на 5 м. Какая работа совершена (Дж)?","20 N kuch qutini 5 m ga siljitdi. Qancha ish bajarildi (J)?"),"100",t("W = F · d = 20 · 5 = 100 J.","A = F · s = 20 · 5 = 100 Дж.","A = F · s = 20 · 5 = 100 J.")),
 N(t("Kinetic energy (J) of a 4 kg ball moving at 3 m/s?","Кинетическая энергия (Дж) мяча 4 кг при скорости 3 м/с?","3 m/s tezlikdagi 4 kg li toʻpning kinetik energiyasi (J)?"),"18",t("KE = ½ · 4 · 3² = 2 · 9 = 18 J.","Eк = ½ · 4 · 3² = 2 · 9 = 18 Дж.","Ek = ½ · 4 · 3² = 2 · 9 = 18 J.")),
 M(t("If a car's speed doubles, its kinetic energy…","Если скорость машины удвоится, её кинетическая энергия…","Mashina tezligi ikki baravar oshsa, kinetik energiyasi…"),[t("becomes 4 times larger","станет в 4 раза больше","4 baravar ortadi"),t("doubles","удвоится","2 baravar ortadi"),t("stays the same","не изменится","oʻzgarmaydi"),t("halves","уменьшится вдвое","2 baravar kamayadi")],0,t("KE depends on v².","Eк зависит от v².","Ek v² ga bogʻliq.")),
 N(t("A wave has frequency 50 Hz and wavelength 4 m. Its speed (m/s)?","Частота волны 50 Гц, длина 4 м. Скорость (м/с)?","Toʻlqin chastotasi 50 Hz, uzunligi 4 m. Tezligi (m/s)?"),"200",t("v = f · λ = 50 · 4 = 200 m/s.","v = f · λ = 50 · 4 = 200 м/с.","v = f · λ = 50 · 4 = 200 m/s.")),
 M(t("Why can't sound travel through space?","Почему звук не распространяется в космосе?","Nega tovush koinotda tarqalmaydi?"),[t("It needs a material (medium) to travel through","Ему нужна среда","Unga muhit kerak"),t("Space is too cold","В космосе слишком холодно","Koinot juda sovuq"),t("Sound is too fast","Звук слишком быстрый","Tovush juda tez"),t("Light blocks it","Свет его блокирует","Yorugʻlik uni toʻsadi")],0,t("Sound is a vibration of particles; a vacuum has none.","Звук — колебания частиц, а в вакууме их нет.","Tovush — zarralar tebranishi, vakuumda esa zarralar yoʻq.")),
 N(t("A lamp has resistance 6 Ω and current 2 A. What is the voltage (V)?","Сопротивление лампы 6 Ом, ток 2 А. Какое напряжение (В)?","Lampa qarshiligi 6 Ω, toki 2 A. Kuchlanish necha volt?"),"12",t("V = I · R = 2 · 6 = 12 V.","U = I · R = 2 · 6 = 12 В.","U = I · R = 2 · 6 = 12 V."))],
 quiz:[
 N(t("A 3 kg rock sits on a 10 m cliff. Its potential energy (J)? Use g = 10.","Камень 3 кг лежит на обрыве высотой 10 м. Его потенциальная энергия (Дж)? g = 10.","3 kg li tosh 10 m balandlikdagi jarlikda turibdi. Potensial energiyasi (J)? g = 10."),"300",t("PE = m · g · h = 3 · 10 · 10 = 300 J.","Eп = m · g · h = 3 · 10 · 10 = 300 Дж.","Ep = m · g · h = 3 · 10 · 10 = 300 J.")),
 N(t("A motor does 6000 J of work in 30 s. Its power (W)?","Двигатель совершает 6000 Дж работы за 30 с. Его мощность (Вт)?","Dvigatel 30 s da 6000 J ish bajardi. Quvvati (W)?"),"200",t("P = W ÷ t = 6000 ÷ 30 = 200 W.","N = A ÷ t = 6000 ÷ 30 = 200 Вт.","N = A ÷ t = 6000 ÷ 30 = 200 W.")),
 M(t("In a series circuit, one bulb breaks. The other bulbs…","В последовательной цепи перегорела одна лампа. Остальные…","Ketma-ket zanjirda bitta lampa kuydi. Qolganlari…"),[t("go out","гаснут","oʻchadi"),t("get brighter","горят ярче","yorqinroq yonadi"),t("stay the same","не меняются","oʻzgarmaydi"),t("flash","мигают","miltillaydi")],0,t("There is only one path, so the circuit is broken.","Путь только один — цепь разомкнута.","Yoʻl bitta — zanjir uzildi.")),
 M(t("Which has the shortest wavelength?","У чего самая короткая длина волны?","Qaysi birining toʻlqin uzunligi eng qisqa?"),[t("gamma rays","гамма-лучи","gamma nurlari"),t("radio waves","радиоволны","radiotoʻlqinlar"),t("visible light","видимый свет","koʻrinadigan yorugʻlik"),t("microwaves","микроволны","mikrotoʻlqinlar")],0,t("Gamma rays are at the high-energy end of the spectrum.","Гамма-лучи — на высокоэнергетическом краю спектра.","Gamma nurlari spektrning yuqori energiyali chekkasida.")),
 M(t("A pendulum slowly stops swinging. Its energy has mostly become…","Маятник постепенно останавливается. Его энергия в основном стала…","Mayatnik asta-sekin toʻxtaydi. Uning energiyasi asosan … ga aylandi"),[t("heat (thermal energy)","теплом","issiqlik"),t("nothing — it was destroyed","ничем — исчезла","hech narsa — yoʻqoldi"),t("mass","массой","massa"),t("light","светом","yorugʻlik")],0,t("Energy is conserved; friction spreads it as heat.","Энергия сохраняется; трение рассеивает её в тепло.","Energiya saqlanadi; ishqalanish uni issiqlikka aylantiradi."))],
 cards:[C(t("Work","Работа","Ish"),t("W = F · d, in joules","A = F · s, в джоулях","A = F · s, joullarda")),C(t("Kinetic energy","Кинетическая энергия","Kinetik energiya"),t("KE = ½ m v²","Eк = ½ m v²","Ek = ½ m v²")),C(t("Potential energy","Потенциальная энергия","Potensial energiya"),t("PE = m g h","Eп = m g h","Ep = m g h")),C(t("Power","Мощность","Quvvat"),t("P = W / t, in watts","N = A / t, в ваттах","N = A / t, vattlarda")),C(t("Wave equation","Уравнение волны","Toʻlqin tenglamasi"),t("v = f · λ","v = f · λ","v = f · λ")),C(t("Ohm's law","Закон Ома","Om qonuni"),t("V = I · R","U = I · R","U = I · R"))]}
]);
QLINKS("ph-motion",[QL_("a",t("Newton's laws of motion","Законы Ньютона","Nyuton qonunlari"),WK,"https://en.wikipedia.org/wiki/Newton%27s_laws_of_motion"),QL_("p",t("Khan Academy: Physics","Khan Academy: физика","Khan Academy: fizika"),KA,"https://www.khanacademy.org/science/physics"),QL_("p",t("PhET: Forces and Motion simulation","PhET: симуляция сил и движения","PhET: kuch va harakat simulyatsiyasi"),PH,"https://phet.colorado.edu/en/simulations/forces-and-motion-basics"),QL_("v",t("Video: Newton's laws explained","Видео: законы Ньютона","Video: Nyuton qonunlari"),"YouTube",ytSearch("Newton's three laws of motion explained"))]);
QLINKS("ph-energy",[QL_("a",t("Conservation of energy","Закон сохранения энергии","Energiyaning saqlanishi"),WK,"https://en.wikipedia.org/wiki/Conservation_of_energy"),QL_("a",t("Ohm's law","Закон Ома","Om qonuni"),WK,"https://en.wikipedia.org/wiki/Ohm%27s_law"),QL_("b",t("OpenStax: College Physics (free book)","OpenStax: College Physics (бесплатно)","OpenStax: College Physics (bepul)"),OS,"https://openstax.org/details/books/college-physics-2e"),QL_("p",t("PhET: Circuit Construction Kit","PhET: конструктор цепей","PhET: zanjir konstruktori"),PH,"https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc"),QL_("v",t("Video: Waves and the electromagnetic spectrum","Видео: волны и спектр","Video: toʻlqinlar va spektr"),"YouTube",ytSearch("electromagnetic spectrum explained"))]);
})();
