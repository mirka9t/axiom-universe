/* =====================================================================
   AXIOM NEXUS — Chemistry, further chapters (part A)
   ===================================================================== */
nxDeep("ch-atoms/l1",{
 sec:[["Radioactivity",[
  "Some isotopes have unstable nuclei that break down, giving out radiation. This is <b>radioactive decay</b>, and it happens at random — you can't predict when one nucleus will decay, but you can predict how a large number behaves on average.",
  nxTab(["Radiation","What it is","Stopped by","Ionising power"],[["Alpha (α)","2 protons + 2 neutrons (a helium nucleus)","A sheet of paper or a few cm of air","Strongest"],["Beta (β)","A fast electron emitted from the nucleus","A few mm of aluminium","Medium"],["Gamma (γ)","High-energy electromagnetic radiation","Reduced by thick lead or concrete","Weakest"]],"Three types of nuclear radiation"),
  "The <b>half-life</b> is the time for half of the radioactive nuclei in a sample to decay. It ranges from fractions of a second to billions of years.",
  nxEg("Half-life","A sample contains 80 g of an isotope with a half-life of 5 years.<br>After 5 years: 40 g. After 10 years: 20 g. After 15 years: <b>10 g</b>.<br>After three half-lives, one-eighth remains (½ × ½ × ½)."),
  nxLife("Radioactivity is useful when handled safely: smoke detectors use a tiny alpha source (americium-241); hospitals use technetium-99m as a tracer because its gamma rays escape the body and its half-life of about six hours means it doesn't linger; radiotherapy uses targeted radiation to destroy cancer cells.")]],
 ["Calculating relative atomic mass",[
  "Relative atomic mass is the weighted average of the isotopes' masses, using their natural abundances.",
  nxEg("Magnesium","Magnesium's isotopes: ²⁴Mg (79%), ²⁵Mg (10%), ²⁶Mg (11%).<br>Aᵣ = 24 × 0.79 + 25 × 0.10 + 26 × 0.11 = 18.96 + 2.50 + 2.86 = <b>24.32</b>.<br>The periodic table lists magnesium as 24.3 ✓"),
  nxKey("Relative atomic masses are rarely whole numbers because they are averages over isotopes.")]]],
 sum:["Isotopes have the same number of protons but different numbers of neutrons; they react the same way chemically.",
  "The model of the atom developed from Dalton to Thomson, Rutherford, Bohr and quantum mechanics, driven by evidence.",
  "Unstable nuclei emit alpha, beta or gamma radiation, with different penetrating powers.",
  "Half-life is the time for half the nuclei to decay; after n half-lives, (½)ⁿ remains.",
  "Relative atomic mass is an abundance-weighted average of isotope masses."],
 think:["Why is an alpha source safe inside a smoke detector but dangerous if swallowed?","How could half-life help date a wooden object from an archaeological site?"],
 qs:[["A sample of 64 mg has a half-life of 2 days. How much remains after 8 days?",["4 mg","8 mg","16 mg","32 mg"],0,"8 days = 4 half-lives: 64 → 32 → 16 → 8 → 4 mg."],
  ["Which radiation is stopped by a sheet of paper?",["Alpha","Beta","Gamma","All three"],0,"Alpha particles are large and highly ionising but not penetrating."]]});

nxDeep("ch-atoms/l2",{
 sec:[["The transition metals",[
  "The wide central block of the periodic table holds the <b>transition metals</b> — iron, copper, nickel, chromium, gold and many more. Compared with group 1 metals they are:",
  nxUl(["<b>harder, denser</b> and have much <b>higher melting points</b> (iron melts at about 1,538 °C; sodium at about 98 °C);","much <b>less reactive</b> with water and oxygen;","able to form ions with <b>different charges</b> — iron forms Fe²⁺ and Fe³⁺, copper Cu⁺ and Cu²⁺;","famous for <b>coloured compounds</b> — copper(II) sulfate is blue, iron(III) compounds are often orange-brown;","excellent <b>catalysts</b> — iron in the Haber process, platinum and palladium in car catalytic converters, nickel in hydrogenation."])]],
 ["Group 2 and the noble gases",[
  "The <b>group 2</b> metals (alkaline earth metals: beryllium, magnesium, calcium, strontium, barium) have two outer electrons and form 2+ ions. They react with water and acids less vigorously than group 1 metals, but like group 1 they become more reactive down the group.",
  "The <b>noble gases</b> (group 18) have full outer shells and are very unreactive:",
  nxTab(["Gas","Use"],[["Helium","Balloons and airships (much lighter than air and non-flammable); cooling MRI magnets"],["Neon","Glowing advertising signs"],["Argon","Shielding gas in welding; filling some light bulbs (about 0.93% of air)"],["Krypton, xenon","Specialist lamps, camera flashes, some car headlights"]],"Uses of noble gases"),
  nxKey("Position in the table predicts behaviour: groups share outer-electron arrangements, so they share chemical properties.")]]],
 sum:["Groups share outer-electron numbers and similar reactions; periods share the number of occupied shells.",
  "Group 1 reactivity increases down the group; group 17 reactivity decreases down the group.",
  "A more reactive halogen displaces a less reactive one from its compounds.",
  "Transition metals are dense, high-melting, less reactive, form variable ions and coloured compounds, and are good catalysts.",
  "Noble gases have full shells; their unreactivity makes them useful in balloons, signs and welding."],
 think:["Why is helium safer than hydrogen for airships?","Predict how strontium reacts with water compared with calcium."],
 qs:[["Which property is typical of transition metals?",["They form coloured compounds","They are softer than sodium","They react violently with water","They all form only 1+ ions"],0,"Coloured compounds are characteristic."],
  ["Why is argon used in welding?",["It is unreactive, so it shields hot metal from oxygen","It burns hot","It is a good conductor","It is coloured"],0,"Noble gases protect the weld from reacting with air."]]});

nxDeep("ch-react/l1",{
 sec:[["Writing ionic formulas",[
  "Ionic compounds are neutral overall, so the charges must balance. Some ions contain several atoms — <b>polyatomic ions</b> — and behave as a single unit:",
  nxTab(["Ion","Formula","Charge"],[["Hydroxide","OH⁻","−1"],["Nitrate","NO₃⁻","−1"],["Carbonate","CO₃²⁻","−2"],["Sulfate","SO₄²⁻","−2"],["Ammonium","NH₄⁺","+1"]],"Common polyatomic ions"),
  nxEg("Calcium nitrate","Calcium forms Ca²⁺; nitrate is NO₃⁻.<br>Two nitrate ions balance one calcium ion: (2 × −1) + (+2) = 0.<br>Formula: <b>Ca(NO₃)₂</b>. The brackets show that the whole nitrate group is doubled.<br>Similarly: aluminium sulfate = Al₂(SO₄)₃ (2 × +3 = +6; 3 × −2 = −6).")]],
 ["Carbon's remarkable forms",[
  "Carbon atoms can bond in several ways, giving very different materials. Besides diamond and graphite, two newer forms have changed materials science:",
  nxUl(["<b>Graphene</b> is a single layer of graphite, one atom thick. In 2004 Andre Geim and Konstantin Novoselov isolated it using adhesive tape to peel layers from graphite, and won the 2010 Nobel Prize in Physics. Graphene is extremely strong for its weight, flexible, and an excellent conductor.","<b>Fullerenes</b> are hollow cages or tubes of carbon. The football-shaped C₆₀ molecule was discovered in 1985 (Nobel Prize in Chemistry, 1996). Carbon <b>nanotubes</b> — rolled-up sheets — are very strong and can conduct electricity."]),
  "These are examples of <b>nanomaterials</b> (structures 1–100 nanometres across). At this scale, the huge surface area relative to volume changes how materials behave — useful for catalysts, sunscreens and electronics, though scientists also study possible health and environmental risks.",
  nxMyth("“Graphite and diamond are different elements because they behave so differently.” Both are pure carbon. Their properties differ because of how the atoms are bonded and arranged — structure determines properties.")]]],
 sum:["Ionic lattices: high melting points, conduct when molten or dissolved.",
  "Simple molecules: weak forces between molecules, low melting points; giant covalent structures: very hard, high melting points.",
  "Metals: positive ions in a sea of delocalised electrons — conductive and malleable.",
  "Balance charges to write ionic formulas; brackets group polyatomic ions such as NO₃⁻ and SO₄²⁻.",
  "Graphene, fullerenes and nanotubes show how carbon's structure determines its properties."],
 think:["Write the formulas of magnesium hydroxide and ammonium sulfate.","Why might nanoparticles in sunscreen behave differently from larger particles of the same substance?"],
 qs:[["What is the formula of sodium carbonate?",["Na₂CO₃","NaCO₃","Na(CO₃)₂","Na₃CO₂"],0,"Two Na⁺ (+2) balance one CO₃²⁻ (−2)."],
  ["Graphene is…",["a single layer of carbon atoms from graphite","a metal alloy","a polymer","an ionic compound"],0,"It is one atom thick."]]});

nxDeep("ch-react/l2",{
 sec:[["Titration: finding an unknown concentration",[
  "A <b>titration</b> measures exactly how much of one solution reacts with another. A <b>pipette</b> delivers a precise volume (often 25.0 cm³) of one solution into a flask with a few drops of indicator; a <b>burette</b> adds the other solution drop by drop until the indicator just changes colour — the <b>end point</b>. The titration is repeated until two results agree closely (within about 0.10 cm³).",
  nxEg("Calculating from a titration","25.0 cm³ of sodium hydroxide of unknown concentration is neutralised by 20.0 cm³ of 0.100 mol/dm³ hydrochloric acid.<br>1. Moles of HCl = c × V = 0.100 × (20.0 ÷ 1000) = <b>0.00200 mol</b>.<br>2. HCl + NaOH → NaCl + H₂O (1 : 1), so moles of NaOH = 0.00200 mol.<br>3. Concentration of NaOH = n ÷ V = 0.00200 ÷ (25.0 ÷ 1000) = <b>0.0800 mol/dm³</b>.<br>Remember to convert cm³ to dm³ by dividing by 1000.")]],
 ["The pH scale is logarithmic",[
  "Each step on the pH scale represents a <b>tenfold</b> change in the concentration of hydrogen ions. A solution at pH 3 has ten times more H⁺ than one at pH 4, and a hundred times more than one at pH 5.",
  nxTab(["Substance","Approximate pH"],[["Stomach acid","1–2"],["Lemon juice","2"],["Coffee","5"],["Pure water","7"],["Blood","7.35–7.45"],["Seawater","about 8.1"],["Baking soda solution","about 8–9"],["Household bleach","12–13"]],"Everyday pH values"),
  "Small pH changes matter. Human blood is kept within a narrow range around 7.4; going outside it is a medical emergency. The oceans have become measurably more acidic since the 1800s (surface pH has fallen by about 0.1, roughly a 30% increase in H⁺) as they absorb carbon dioxide — which affects shell-building organisms such as corals.",
  nxKey("Because the scale is logarithmic, a “small” drop of 0.1 in pH is a sizeable chemical change.")]]],
 sum:["Moles: n = m ÷ M; concentration: c = n ÷ V (dm³).",
  "Neutralisation: H⁺ + OH⁻ → H₂O; the acid determines the salt.",
  "Titration uses a pipette, burette and indicator; repeat until results agree.",
  "Titration calculations: moles of known → ratio → concentration of unknown.",
  "pH is logarithmic: each unit is a tenfold change in H⁺."],
 think:["Why do chemists repeat titrations until results agree, instead of trusting the first?","How much more acidic is pH 2 lemon juice than pH 5 coffee?"],
 qs:[["How many times more H⁺ does a pH 3 solution have than a pH 6 solution?",["1,000","3","30","100"],0,"Three pH units = 10 × 10 × 10."],
  ["20.0 cm³ of 0.50 mol/dm³ HCl contains how many moles?",["0.010 mol","10 mol","0.0010 mol","0.10 mol"],0,"0.50 × 0.0200 = 0.010 mol."]]});

nxDeep("ch-electrons-periods/l1",{
 sec:[["Electron configurations",[
  "For the first 20 elements, a simple model fills shells with up to <b>2, 8, 8</b> electrons:",
  nxTab(["Element","Atomic number","Configuration","Group"],[["Carbon","6","2, 4","14"],["Oxygen","8","2, 6","16"],["Sodium","11","2, 8, 1","1"],["Chlorine","17","2, 8, 7","17"],["Argon","18","2, 8, 8","18"],["Calcium","20","2, 8, 8, 2","2"]],"Shell configurations"),
  "More advanced chemistry divides shells into <b>subshells</b> called s, p, d and f. Sodium's full configuration is 1s² 2s² 2p⁶ 3s¹ — the single 3s electron is the one it loses so easily. The d-subshells explain where the transition metals fit, and the f-subshells the lanthanides and actinides."]],
 ["The energy of light from atoms",[
  "The energy of a photon is linked to its frequency by <b>E = h × f</b>, where h (Planck's constant) ≈ 6.63 × 10⁻³⁴ J·s. Since f = c ÷ λ, shorter wavelengths carry more energy.",
  nxEg("Hydrogen's red line","Hydrogen gives a bright red line at a wavelength of 656 nm (656 × 10⁻⁹ m).<br>f = c ÷ λ = (3.00 × 10⁸) ÷ (656 × 10⁻⁹) ≈ 4.57 × 10¹⁴ Hz.<br>E = h × f ≈ 6.63 × 10⁻³⁴ × 4.57 × 10¹⁴ ≈ <b>3.0 × 10⁻¹⁹ J</b> — the exact energy gap between two of hydrogen's electron levels."),
  nxKey("Spectral lines are like a barcode of energy gaps. Measuring them tells us both what an element is and how its electrons are arranged.")]]],
 sum:["Electrons occupy fixed energy levels; falling between them emits light of one exact colour.",
  "Each element has a unique emission spectrum — the basis of flame tests and astronomical spectroscopy.",
  "Helium was found in the Sun's spectrum before it was found on Earth.",
  "Shell configurations follow 2, 8, 8 for the first 20 elements; subshells s, p, d, f refine the model.",
  "Photon energy E = hf; shorter wavelengths carry more energy."],
 think:["Why can astronomers tell what a star is made of without visiting it?","Which group would an element with configuration 2, 8, 3 belong to?"],
 qs:[["An element has the configuration 2, 8, 6. Which group is it in?",["Group 16","Group 6","Group 8","Group 2"],0,"Six outer electrons — group 16 (it's sulfur)."],
  ["Which photon carries more energy?",["Violet light (400 nm)","Red light (700 nm)","They're equal","It depends on brightness"],0,"Shorter wavelength → higher frequency → more energy."]]});

nxDeep("ch-electrons-periods/l2",{
 sec:[["Ionisation energy patterns",[
  "The <b>first ionisation energy</b> is the energy needed to remove one electron from each atom in a mole of gaseous atoms. Plotted against atomic number, it shows a saw-tooth pattern: it rises across each period and drops sharply at the start of the next, when a new shell begins. Small dips within a period (for example from beryllium to boron, and from nitrogen to oxygen) revealed the existence of subshells.",
  "<b>Successive ionisation energies</b> — removing a first, second, third electron — tell you which group an element is in. Each removal needs more energy, but there's a huge jump when an electron must be removed from an inner shell.",
  nxEg("Reading successive ionisation energies","An element's first four ionisation energies (kJ/mol) are: 738, 1,451, 7,733, 10,543.<br>The big jump comes between the 2nd and 3rd electrons, so the atom has <b>2 outer electrons</b>: it's in <b>group 2</b>.<br>(These are magnesium's values.)")]],
 ["Metals, non-metals and their oxides",[
  "Metallic character increases toward the bottom left of the table and decreases toward the top right. The oxides show it clearly:",
  nxTab(["Type of oxide","Typical elements","Behaviour","Example"],[["Basic","Metals","React with acids to form salts; some dissolve to form alkalis","Na₂O, CaO, MgO"],["Acidic","Non-metals","Dissolve in water to form acids","CO₂ (carbonic acid), SO₂ (contributes to acid rain)"],["Amphoteric","Some metals near the boundary","React with both acids and bases","Al₂O₃, ZnO"]],"Oxides across the table"),
  nxLife("Sulfur dioxide from burning coal and oil dissolves in rainwater to make acid rain, which damaged forests and buildings in the 20th century. Removing sulfur from fuels and emissions has greatly reduced the problem in many countries.")]]],
 sum:["Trends come from a tug-of-war between nuclear charge and shielding.",
  "Across a period: atoms shrink, ionisation energy and electronegativity rise; down a group: the reverse.",
  "First ionisation energy rises across periods with small dips that reveal subshells.",
  "A big jump in successive ionisation energies shows how many outer electrons an atom has.",
  "Metal oxides are basic, non-metal oxides acidic, and some (Al₂O₃) amphoteric."],
 think:["Why does removing an electron from an inner shell need so much more energy?","Where on the periodic table would you look for an element whose oxide forms an acid?"],
 qs:[["Successive ionisation energies jump hugely after the 1st electron. Which group is the element in?",["Group 1","Group 2","Group 17","Group 18"],0,"One outer electron, then an inner shell."],
  ["Carbon dioxide dissolved in water forms…",["an acidic solution","an alkaline solution","a neutral salt","a metal"],0,"Non-metal oxides are acidic."]]});

nxDeep("ch-electrons-periods/l3",{
 sec:[["The modern table's blocks",[
  "The periodic table is organised into <b>blocks</b> according to which subshell is being filled: the <b>s-block</b> (groups 1–2, plus helium), the <b>p-block</b> (groups 13–18), the <b>d-block</b> (transition metals) and the <b>f-block</b> (the lanthanides and actinides, usually shown below the main table to keep it compact).",
  "As of today, <b>118 elements</b> have been confirmed. The four most recent were officially named in 2016: nihonium (113), moscovium (115), tennessine (117) and oganesson (118). The heaviest elements exist only for fractions of a second after being made in particle accelerators."]],
 ["Predicting an element you've never seen",[
  nxEg("Predicting rubidium","Rubidium is in group 1, below potassium.<br><b>Ion</b>: Rb⁺ (one outer electron). <b>Chloride formula</b>: RbCl. <b>Oxide</b>: Rb₂O.<br><b>Reactivity</b>: more reactive than potassium — it reacts explosively with water, forming rubidium hydroxide and hydrogen.<br><b>Melting point</b>: group 1 melting points fall down the group, so lower than potassium's (63 °C) — in fact about 39 °C, so it would melt on a hot day."),
  nxEg("Predicting astatine","Astatine is in group 17, below iodine. It is extremely rare and radioactive, so few of its properties have been measured directly.<br>Prediction from the trend: a dark solid (halogens get darker and less volatile down the group), the least reactive halogen, forming At⁻ ions; iodine would not be displaced by it, but chlorine would displace astatine from its salts."),
  nxKey("Predicting the properties of unknown elements is the same skill Mendeleev used: find the group and follow the trend.")]]],
 sum:["Mendeleev left gaps and predicted gallium and germanium, which were later found with matching properties.",
  "The modern table is ordered by atomic number and divided into s, p, d and f blocks.",
  "118 elements are known; the newest were named in 2016.",
  "Group ion charges predict formulas: balance charges to get Al₂O₃, CaCl₂, Mg₃N₂.",
  "Trends let you predict properties of elements like rubidium and astatine."],
 think:["Predict the formula of barium chloride and the reactivity of barium with water.","Why might the properties of superheavy elements be hard to test?"],
 qs:[["Caesium is below rubidium in group 1. Compared with rubidium, caesium is…",["more reactive with a lower melting point","less reactive with a higher melting point","unreactive","a gas"],0,"Group 1 trends continue down the group."],
  ["In which block are the transition metals?",["d-block","s-block","p-block","f-block"],0,"They fill d-subshells."]]});

nxDeep("ch-bonding-materials/l1",{
 sec:[["Polymers, ceramics and composites",[
  nxTab(["Material class","Structure","Typical properties","Examples"],[["Polymers","Long chains of repeating units","Low density, flexible or tough, usually insulators","Polyethene bags, nylon, PVC pipes"],["Ceramics","Giant ionic or covalent structures","Hard, brittle, high melting points, insulators","Pottery, glass, bricks"],["Composites","Two or more materials combined","Combine the best properties of each","Reinforced concrete, carbon-fibre, fibreglass"],["Metals","Metallic bonding","Strong, ductile, conductive","Steel, copper, aluminium"]],"Families of materials"),
  "Polymers come in two broad types. <b>Thermosoftening</b> plastics (like polyethene) have weak forces between chains, so they melt when heated and can be remoulded. <b>Thermosetting</b> plastics (like those in electrical sockets) have cross-links between chains, so they don't melt — they char instead."]],
 ["Choosing a material",[
  "Engineers choose materials by matching properties to the job:",
  nxEg("Building a bicycle frame","Requirements: strong, stiff, light, affordable, resistant to corrosion.<br><b>Steel</b>: strong and cheap, but heavy and can rust unless protected.<br><b>Aluminium alloy</b>: much lighter, corrosion-resistant, a little more expensive.<br><b>Carbon-fibre composite</b>: lightest and stiffest, but expensive and can crack on sharp impacts.<br>Decision: a racing bike might use carbon fibre; a city bike, aluminium or steel. There's rarely one “best” material — only the best trade-off for a purpose."),
  nxKey("Every material choice is a trade-off between properties, cost and environmental impact.")]]],
 sum:["Bonding lies on a continuum set by electronegativity difference: non-polar, polar covalent, ionic.",
  "Alloys are harder than pure metals because different-sized atoms stop layers sliding.",
  "Conductivity needs mobile charges: electrons in metals, ions in molten or dissolved ionic compounds.",
  "Polymers, ceramics, composites and metals form families with typical properties; thermosoftening and thermosetting plastics differ in cross-links.",
  "Engineers choose materials by matching properties to purpose and cost."],
 think:["Why are electrical plugs made of thermosetting plastic?","Choose a material for a kitchen saucepan handle. Justify it."],
 qs:[["Why do thermosetting plastics not melt when heated?",["Cross-links between chains hold them rigidly","They contain metal","They have no chains","They are ionic"],0,"Cross-links prevent chains from sliding apart."],
  ["Reinforced concrete is an example of…",["a composite","a pure element","a polymer","an alloy"],0,"It combines concrete (strong in compression) and steel (strong in tension)."]]});
