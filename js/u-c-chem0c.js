/* =====================================================================
   CHEMISTRY FROM ZERO · lessons 5–6 (the mole; equations and reactions)
   ===================================================================== */
(function(){var t=tri;
AXLESSON("chemistry","ch-zero",{id:"l5",t:t("Counting atoms: the mole","Как считать атомы: моль","Atomlarni sanash: mol"),mins:18,h:AXH(
`<p>A recipe says "2 eggs and 200 g of flour". Chemistry needs recipes too — but its ingredients are atoms, far too small and numerous to count one by one. Chemists solved this the way a shop sells rice: by weighing. The bridge between "how many particles" and "how many grams" is the <b>mole</b>.</p>
<h3>A chemist's dozen</h3>
<p>A dozen means 12 of anything. A <b>mole</b> means <b>6.022 × 10²³</b> of anything — a number called <b>Avogadro's constant</b>. That number is chosen for one beautiful reason: one mole of atoms of any element weighs, in grams, the same as its relative atomic mass. One mole of carbon atoms weighs 12 g; one mole of magnesium atoms, 24 g.</p>
<div class="tip"><b>How big is 6 × 10²³?</b> If you had a mole of grains of sand, it would cover a large country in a layer many metres deep. Yet a mole of water molecules is just 18 g — a large sip.</div>
<h3>Molar mass</h3>
<p>The <b>molar mass (M)</b> of a substance is the mass of one mole of it, in g/mol. For a compound, add up the relative atomic masses (Ar) of all the atoms in the formula:</p>
<div class="fbox">H = 1    C = 12    N = 14    O = 16    Na = 23    Mg = 24    Cl = 35.5    Ca = 40<br>H₂O = 2(1) + 16 = 18 g/mol    CO₂ = 12 + 2(16) = 44 g/mol    NaCl = 23 + 35.5 = 58.5 g/mol    CaCO₃ = 40 + 12 + 3(16) = 100 g/mol</div>
<h3>The key equation</h3>
<div class="fbox">n = m ÷ M        amount (mol) = mass (g) ÷ molar mass (g/mol)        number of particles = n × 6.022 × 10²³</div>
${AXEG("WORKED EXAMPLE 1","How many moles and molecules are in 36 g of water?<br>n = 36 ÷ 18 = <b>2 mol</b>. Molecules = 2 × 6.022 × 10²³ = <b>1.2 × 10²⁴</b>.")}
${AXEG("WORKED EXAMPLE 2","What is the mass of 0.25 mol of carbon dioxide?<br>m = n × M = 0.25 × 44 = <b>11 g</b>.")}
${QCH("en","How many moles are in 117 g of sodium chloride (M = 58.5 g/mol)?",["2 mol","0.5 mol","6,844 mol","58.5 mol"],0,"117 ÷ 58.5 = 2.")}
<h3>Concentration of solutions</h3>
<p>Most chemistry — and almost all of biochemistry — happens in solution. <b>Concentration</b> tells you how much solute is dissolved in a given volume:</p>
<div class="fbox">c = n ÷ V        concentration (mol/L) = amount (mol) ÷ volume (L)        remember: 1 L = 1,000 mL = 1 dm³</div>
${AXEG("WORKED EXAMPLE 3","4.0 g of sodium hydroxide (NaOH, M = 23 + 16 + 1 = 40 g/mol) is dissolved to make 500 mL of solution.<br>n = 4.0 ÷ 40 = 0.10 mol;  V = 0.500 L;  c = 0.10 ÷ 0.500 = <b>0.20 mol/L</b>.")}
<p>Blood glucose of 5 mmol/L (from Biology and Biochemistry) is exactly this kind of concentration: 0.005 moles of glucose in every litre of blood.</p>
<h3>Gases</h3>
<p>For gases there's a shortcut: at room temperature and pressure (about 20–25 °C and 1 atmosphere), one mole of <b>any</b> gas takes up about <b>24 litres</b>, whatever the gas. So 0.5 mol of oxygen or 0.5 mol of carbon dioxide each fill about 12 L. This works because gas particles are so far apart that their own size hardly matters.</p>
<div class="trap"><b>Trap.</b> "One mole of every substance has the same mass." One mole has the same <b>number of particles</b>; the mass depends on how heavy each particle is. A mole of hydrogen gas (H₂) weighs 2 g; a mole of sugar (C₁₂H₂₂O₁₁) weighs 342 g.</div>
${QCH("en","0.5 mol of solute is dissolved to make 250 mL of solution. What is the concentration?",["2 mol/L","0.125 mol/L","125 mol/L","0.5 mol/L"],0,"250 mL = 0.25 L; 0.5 ÷ 0.25 = 2.")}
<h3>Summary</h3>
<ul><li>1 mole = 6.022 × 10²³ particles (Avogadro's constant).</li><li>Molar mass M = sum of Ar values, in g/mol (H₂O 18, CO₂ 44, NaCl 58.5).</li><li>n = m ÷ M; particles = n × 6.022 × 10²³.</li><li>Concentration c = n ÷ V (mol/L), with V in litres.</li><li>At room temperature and pressure, 1 mol of any gas ≈ 24 L.</li></ul>`,
`<p>В рецепте написано: «2 яйца и 200 г муки». Химии тоже нужны рецепты — но её ингредиенты — атомы, слишком мелкие и многочисленные, чтобы считать их поштучно. Химики решили задачу так же, как магазин продаёт рис: взвешиванием. Мост между «сколько частиц» и «сколько граммов» — это <b>моль</b>.</p>
<h3>Химическая «дюжина»</h3>
<p>Дюжина — это 12 чего угодно. <b>Моль</b> — это <b>6,022 × 10²³</b> чего угодно; это число называется <b>постоянной Авогадро</b>. Оно выбрано по одной красивой причине: моль атомов любого элемента весит в граммах столько же, какова его относительная атомная масса. Моль атомов углерода весит 12 г; моль атомов магния — 24 г.</p>
<div class="tip"><b>Насколько велико 6 × 10²³?</b> Моль песчинок покрыл бы крупную страну слоем во много метров. А моль молекул воды — всего 18 г, большой глоток.</div>
<h3>Молярная масса</h3>
<p><b>Молярная масса (M)</b> вещества — масса одного моля, в г/моль. Для соединения складывают относительные атомные массы (Ar) всех атомов формулы:</p>
<div class="fbox">H = 1    C = 12    N = 14    O = 16    Na = 23    Mg = 24    Cl = 35,5    Ca = 40<br>H₂O = 2(1) + 16 = 18 г/моль    CO₂ = 12 + 2(16) = 44 г/моль    NaCl = 23 + 35,5 = 58,5 г/моль    CaCO₃ = 40 + 12 + 3(16) = 100 г/моль</div>
<h3>Главное уравнение</h3>
<div class="fbox">n = m ÷ M        количество (моль) = масса (г) ÷ молярная масса (г/моль)        число частиц = n × 6,022 × 10²³</div>
${AXEG("РАЗБОР 1","Сколько молей и молекул в 36 г воды?<br>n = 36 ÷ 18 = <b>2 моль</b>. Молекул = 2 × 6,022 × 10²³ = <b>1,2 × 10²⁴</b>.")}
${AXEG("РАЗБОР 2","Какова масса 0,25 моль углекислого газа?<br>m = n × M = 0,25 × 44 = <b>11 г</b>.")}
${QCH("ru","Сколько молей в 117 г хлорида натрия (M = 58,5 г/моль)?",["2 моль","0,5 моль","6844 моль","58,5 моль"],0,"117 ÷ 58,5 = 2.")}
<h3>Концентрация растворов</h3>
<p>Большая часть химии — и почти вся биохимия — происходит в растворах. <b>Концентрация</b> показывает, сколько вещества растворено в данном объёме:</p>
<div class="fbox">c = n ÷ V        концентрация (моль/л) = количество (моль) ÷ объём (л)        помни: 1 л = 1000 мл = 1 дм³</div>
${AXEG("РАЗБОР 3","4,0 г гидроксида натрия (NaOH, M = 23 + 16 + 1 = 40 г/моль) растворили и довели объём до 500 мл.<br>n = 4,0 ÷ 40 = 0,10 моль;  V = 0,500 л;  c = 0,10 ÷ 0,500 = <b>0,20 моль/л</b>.")}
<p>Глюкоза крови 5 ммоль/л (из биологии и биохимии) — именно такая концентрация: 0,005 моля глюкозы в каждом литре крови.</p>
<h3>Газы</h3>
<p>Для газов есть упрощение: при комнатной температуре и давлении (около 20–25 °C и 1 атмосфера) один моль <b>любого</b> газа занимает около <b>24 литров</b>, какой бы это ни был газ. Значит, 0,5 моль кислорода или 0,5 моль углекислого газа занимают по 12 л. Так происходит потому, что частицы газа так далеко друг от друга, что их собственный размер почти не важен.</p>
<div class="trap"><b>Ловушка.</b> «Моль любого вещества имеет одинаковую массу». У моля одинаково <b>число частиц</b>; масса зависит от того, насколько тяжела каждая частица. Моль водорода (H₂) весит 2 г; моль сахара (C₁₂H₂₂O₁₁) — 342 г.</div>
${QCH("ru","0,5 моль вещества растворили и получили 250 мл раствора. Какова концентрация?",["2 моль/л","0,125 моль/л","125 моль/л","0,5 моль/л"],0,"250 мл = 0,25 л; 0,5 ÷ 0,25 = 2.")}
<h3>Итоги</h3>
<ul><li>1 моль = 6,022 × 10²³ частиц (постоянная Авогадро).</li><li>Молярная масса M = сумма Ar, в г/моль (H₂O 18, CO₂ 44, NaCl 58,5).</li><li>n = m ÷ M; число частиц = n × 6,022 × 10²³.</li><li>Концентрация c = n ÷ V (моль/л), объём в литрах.</li><li>При комнатных условиях 1 моль любого газа ≈ 24 л.</li></ul>`)});

AXLESSON("chemistry","ch-zero",{id:"l6",t:t("Chemical equations: writing, balancing and calculating","Химические уравнения: запись, уравнивание и расчёты","Kimyoviy tenglamalar: yozish, tenglashtirish va hisoblash"),mins:20,h:AXH(
`<p>A chemical equation is a sentence in the language of chemistry. It says which substances react, what they turn into, and — once balanced — in exactly what proportions. With the mole from the last lesson, it becomes a recipe you can calculate with.</p>
<h3>From words to symbols</h3>
<div class="fbox">methane + oxygen → carbon dioxide + water<br>CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)</div>
<p>Substances on the left are <b>reactants</b>; on the right, <b>products</b>. <b>State symbols</b> show each one's state: (s) solid, (l) liquid, (g) gas, (aq) aqueous — dissolved in water.</p>
<h3>Balancing: the rule and the method</h3>
<p>Because atoms are neither created nor destroyed (Lavoisier, lesson 1), every kind of atom must appear in the same number on both sides. You balance an equation by changing only the <b>big numbers in front</b> of formulas (coefficients), <b>never the small numbers inside</b> formulas — changing H₂O to H₂O₂ would turn water into hydrogen peroxide, a different substance.</p>
<ol><li>Write correct formulas for every reactant and product.</li><li>Count each type of atom on each side.</li><li>Balance elements that appear in only one substance on each side first; leave single elements (O₂, H₂) for last.</li><li>Recount everything; make sure the coefficients are the smallest whole numbers.</li></ol>
${AXEG("WORKED EXAMPLE","Balance: Fe + O₂ → Fe₂O₃.<br>Oxygen: 2 on the left, 3 on the right → make both 6: Fe + <b>3</b>O₂ → <b>2</b>Fe₂O₃.<br>Iron: now 4 on the right → <b>4</b>Fe + 3O₂ → 2Fe₂O₃. Check: Fe 4 = 4, O 6 = 6 ✓")}
<div class="nxv nxv-fig" data-v="balance"></div>
${QCH("en","Which is the correctly balanced equation?",["CH₄ + 2O₂ → CO₂ + 2H₂O","CH₄ + O₂ → CO₂ + H₂O","CH₄ + 2O₂ → CO₂ + H₄O₂","2CH₄ + O₂ → 2CO₂ + H₂O"],0,"C 1 = 1, H 4 = 4, O 4 = 4.")}
<h3>Five reaction types to recognise</h3>
<ul><li><b>Combustion</b> — burning in oxygen. Fuels containing carbon and hydrogen give CO₂ and H₂O: CH₄ + 2O₂ → CO₂ + 2H₂O. Releases heat.</li><li><b>Neutralisation</b> — acid + base → salt + water: HCl + NaOH → NaCl + H₂O. (In ionic form, simply H⁺ + OH⁻ → H₂O.)</li><li><b>Thermal decomposition</b> — one substance broken apart by heat: CaCO₃ → CaO + CO₂ (how lime for cement is made from limestone).</li><li><b>Displacement</b> — a more reactive element pushes a less reactive one out of its compound: Zn + CuSO₄ → ZnSO₄ + Cu (the zinc gets coated in pink copper; the blue colour fades).</li><li><b>Precipitation</b> — two solutions make an insoluble solid: AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq) (a white cloud of silver chloride — a test for chloride ions).</li></ul>
<p>Reactions that release heat to the surroundings are <b>exothermic</b> (combustion, neutralisation, respiration); those that absorb heat are <b>endothermic</b> (thermal decomposition, photosynthesis, the instant cold packs used for sports injuries).</p>
<h3>Reacting masses: equations as recipes</h3>
<p>The coefficients tell you the ratio of <b>moles</b> that react. Combined with n = m ÷ M, you can predict masses:</p>
<ol><li>Write the balanced equation.</li><li>Convert the mass you know into moles (n = m ÷ M).</li><li>Use the coefficients to find moles of the substance you want.</li><li>Convert back to mass (m = n × M).</li></ol>
${AXEG("WORKED EXAMPLE 1","What mass of water forms when 4 g of hydrogen burns? 2H₂ + O₂ → 2H₂O.<br>n(H₂) = 4 ÷ 2 = 2 mol. Ratio H₂ : H₂O = 2 : 2, so n(H₂O) = 2 mol. m = 2 × 18 = <b>36 g</b>.")}
${AXEG("WORKED EXAMPLE 2","Heating 100 g of limestone: CaCO₃ → CaO + CO₂.<br>n(CaCO₃) = 100 ÷ 100 = 1 mol → 1 mol CaO (56 g) + 1 mol CO₂ (44 g). Check: 56 + 44 = 100 g — mass is conserved ✓")}
<h3>Percentage yield</h3>
<p>In real experiments you rarely get the full amount predicted: some product sticks to equipment, reactions may not finish, or side reactions happen.</p>
<div class="fbox">percentage yield = actual mass obtained ÷ theoretical (predicted) mass × 100%</div>
${AXEG("WORKED EXAMPLE 3","From 100 g of CaCO₃ you predicted 56 g of CaO but collected 42 g. Yield = 42 ÷ 56 × 100 = <b>75%</b>.")}
<div class="trap"><b>Trap.</b> "Coefficients tell you the mass ratio." They give the <b>mole</b> ratio. In 2H₂ + O₂ → 2H₂O, 2 mol of hydrogen (4 g) reacts with 1 mol of oxygen (32 g) — not twice the mass of oxygen. Always go through moles.</div>
${QCH("en","How many grams of CO₂ form when 50 g of CaCO₃ is heated completely? (CaCO₃ 100, CO₂ 44)",["22 g","44 g","50 g","11 g"],0,"0.5 mol → 0.5 mol CO₂ × 44.")}
<h3>Summary</h3>
<ul><li>Equations list reactants → products with state symbols (s), (l), (g), (aq).</li><li>Balance by changing coefficients only, never formulas.</li><li>Recognise combustion, neutralisation, thermal decomposition, displacement and precipitation.</li><li>Exothermic reactions release heat; endothermic ones absorb it.</li><li>Reacting masses: mass → moles → mole ratio → moles → mass.</li><li>Percentage yield = actual ÷ theoretical × 100%.</li></ul>
<div class="tip"><b>You've finished Chemistry from zero.</b> You now have everything the rest of Chemistry — and the Biochemistry planet — builds on.</div>`,
`<p>Химическое уравнение — предложение на языке химии. Оно говорит, какие вещества реагируют, во что превращаются и — после уравнивания — в каких точных соотношениях. С молем из прошлого урока оно становится рецептом, по которому можно считать.</p>
<h3>От слов к символам</h3>
<div class="fbox">метан + кислород → углекислый газ + вода<br>CH₄(г) + 2O₂(г) → CO₂(г) + 2H₂O(ж)</div>
<p>Вещества слева — <b>реагенты</b>, справа — <b>продукты</b>. <b>Индексы состояния</b> показывают состояние каждого: (тв) твёрдое, (ж) жидкое, (г) газ, (р-р) водный раствор.</p>
<h3>Уравнивание: правило и способ</h3>
<p>Поскольку атомы не возникают и не исчезают (Лавуазье, урок 1), атомы каждого вида должны встречаться в одинаковом числе с обеих сторон. Уравнение уравнивают, меняя только <b>большие числа перед формулами</b> (коэффициенты), <b>никогда не меняя маленькие числа внутри</b> формул: заменив H₂O на H₂O₂, ты превратишь воду в пероксид водорода — другое вещество.</p>
<ol><li>Запиши правильные формулы всех реагентов и продуктов.</li><li>Посчитай атомы каждого вида с каждой стороны.</li><li>Сначала уравнивай элементы, которые входят только в одно вещество с каждой стороны; простые вещества (O₂, H₂) — напоследок.</li><li>Пересчитай всё; убедись, что коэффициенты — наименьшие целые числа.</li></ol>
${AXEG("РАЗБОР","Уравняй: Fe + O₂ → Fe₂O₃.<br>Кислород: 2 слева, 3 справа → делаем по 6: Fe + <b>3</b>O₂ → <b>2</b>Fe₂O₃.<br>Железо: теперь 4 справа → <b>4</b>Fe + 3O₂ → 2Fe₂O₃. Проверка: Fe 4 = 4, O 6 = 6 ✓")}
<div class="nxv nxv-fig" data-v="balance"></div>
${QCH("ru","Какое уравнение уравнено правильно?",["CH₄ + 2O₂ → CO₂ + 2H₂O","CH₄ + O₂ → CO₂ + H₂O","CH₄ + 2O₂ → CO₂ + H₄O₂","2CH₄ + O₂ → 2CO₂ + H₂O"],0,"C 1 = 1, H 4 = 4, O 4 = 4.")}
<h3>Пять типов реакций</h3>
<ul><li><b>Горение</b> — реакция с кислородом. Топливо из углерода и водорода даёт CO₂ и H₂O: CH₄ + 2O₂ → CO₂ + 2H₂O. Выделяется тепло.</li><li><b>Нейтрализация</b> — кислота + основание → соль + вода: HCl + NaOH → NaCl + H₂O. (В ионном виде просто H⁺ + OH⁻ → H₂O.)</li><li><b>Термическое разложение</b> — вещество распадается при нагревании: CaCO₃ → CaO + CO₂ (так из известняка получают известь для цемента).</li><li><b>Замещение</b> — более активный элемент вытесняет менее активный из соединения: Zn + CuSO₄ → ZnSO₄ + Cu (цинк покрывается розовой медью, синий цвет бледнеет).</li><li><b>Осаждение</b> — два раствора дают нерастворимое твёрдое вещество: AgNO₃(р-р) + NaCl(р-р) → AgCl(тв) + NaNO₃(р-р) (белая муть хлорида серебра — качественная реакция на хлорид-ионы).</li></ul>
<p>Реакции, отдающие тепло окружающей среде, — <b>экзотермические</b> (горение, нейтрализация, дыхание); поглощающие тепло — <b>эндотермические</b> (термическое разложение, фотосинтез, мгновенные охлаждающие пакеты при спортивных травмах).</p>
<h3>Массы реагентов: уравнение как рецепт</h3>
<p>Коэффициенты показывают соотношение <b>молей</b>. Вместе с n = m ÷ M они позволяют предсказывать массы:</p>
<ol><li>Запиши уравненное уравнение.</li><li>Переведи известную массу в моли (n = m ÷ M).</li><li>По коэффициентам найди моли нужного вещества.</li><li>Переведи обратно в массу (m = n × M).</li></ol>
${AXEG("РАЗБОР 1","Сколько воды образуется при сгорании 4 г водорода? 2H₂ + O₂ → 2H₂O.<br>n(H₂) = 4 ÷ 2 = 2 моль. Соотношение H₂ : H₂O = 2 : 2, значит n(H₂O) = 2 моль. m = 2 × 18 = <b>36 г</b>.")}
${AXEG("РАЗБОР 2","Нагревание 100 г известняка: CaCO₃ → CaO + CO₂.<br>n(CaCO₃) = 100 ÷ 100 = 1 моль → 1 моль CaO (56 г) + 1 моль CO₂ (44 г). Проверка: 56 + 44 = 100 г — масса сохраняется ✓")}
<h3>Выход продукта</h3>
<p>В настоящих опытах редко получают всё предсказанное количество: часть продукта остаётся на посуде, реакция может не дойти до конца или идут побочные реакции.</p>
<div class="fbox">выход, % = полученная масса ÷ теоретическая (предсказанная) масса × 100%</div>
${AXEG("РАЗБОР 3","Из 100 г CaCO₃ ты рассчитывал получить 56 г CaO, а собрал 42 г. Выход = 42 ÷ 56 × 100 = <b>75%</b>.")}
<div class="trap"><b>Ловушка.</b> «Коэффициенты показывают соотношение масс». Они показывают соотношение <b>молей</b>. В 2H₂ + O₂ → 2H₂O 2 моль водорода (4 г) реагируют с 1 молем кислорода (32 г) — вовсе не с половиной массы. Всегда считай через моли.</div>
${QCH("ru","Сколько граммов CO₂ образуется при полном разложении 50 г CaCO₃? (CaCO₃ 100, CO₂ 44)",["22 г","44 г","50 г","11 г"],0,"0,5 моль → 0,5 моль CO₂ × 44.")}
<h3>Итоги</h3>
<ul><li>Уравнение: реагенты → продукты с индексами состояния (тв), (ж), (г), (р-р).</li><li>Уравнивают только коэффициентами, никогда не меняя формулы.</li><li>Узнавай горение, нейтрализацию, термическое разложение, замещение и осаждение.</li><li>Экзотермические реакции выделяют тепло; эндотермические — поглощают.</li><li>Массы: масса → моли → соотношение молей → моли → масса.</li><li>Выход, % = полученное ÷ теоретическое × 100%.</li></ul>
<div class="tip"><b>Химия с нуля пройдена.</b> Теперь у тебя есть всё, на чём строится остальная химия — и планета «Биохимия».</div>`)});
})();
