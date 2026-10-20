/* =====================================================================
   AXIOM NEXUS — Chemistry, further chapters (part B)
   ===================================================================== */
nxDeep("ch-bonding-materials/l2",{
 sec:[["Drawing molecules step by step",[
  "Before predicting a shape, draw how the electrons are arranged. A reliable routine for simple molecules:",
  nxOl(["Count the outer (valence) electrons of every atom.","Join the atoms with single bonds (each bond = one shared pair).","Give the outer atoms full shells (hydrogen 2 electrons, most others 8).","Put any remaining electrons on the central atom as lone pairs.","If the central atom still lacks a full shell, turn lone pairs on neighbours into double or triple bonds."]),
  nxTab(["Molecule","Bonding","Shape"],[["CO₂","O=C=O (two double bonds, no lone pairs on C)","Linear"],["N₂","N≡N (a triple bond)","Linear"],["H₂O","Two O–H bonds, two lone pairs on O","Bent"],["NH₃","Three N–H bonds, one lone pair on N","Trigonal pyramidal"]],"Examples")]],
 ["“Like dissolves like”",[
  "Polarity decides what dissolves in what. <b>Polar</b> solvents such as water dissolve polar and ionic substances (salt, sugar), because the solvent's partial charges attract the solute's charges. <b>Non-polar</b> solvents such as hexane dissolve non-polar substances such as oils and fats. Oil and water don't mix because water molecules attract each other far more strongly than they attract oil.",
  "<b>Soap</b> bridges the gap. Each soap molecule has a polar, water-loving “head” and a long non-polar, oil-loving “tail”. In greasy water, the tails bury themselves in the grease and the heads face outward, forming tiny spheres called <b>micelles</b> that wash away.",
  nxKey("Shape → polarity → which substances dissolve and how molecules interact. Molecular geometry has everyday consequences, from cleaning dishes to how medicines work in the body.")]]],
 sum:["Electron pairs repel and spread out: linear (180°), trigonal planar (120°), tetrahedral (109.5°).",
  "Lone pairs repel more strongly: ammonia ~107°, water ~104.5° (bent).",
  "Polarity depends on bond polarity and shape; symmetrical molecules like CO₂ are non-polar.",
  "Draw structures by counting valence electrons, bonding, completing shells and adding multiple bonds where needed.",
  "Like dissolves like; soap's polar head and non-polar tail form micelles that lift grease."],
 think:["Why does salt dissolve in water but not in cooking oil?","Predict whether CH₂Cl₂ is polar, and explain."],
 qs:[["Why does oil not mix with water?",["Water molecules attract each other much more strongly than they attract non-polar oil","Oil is heavier than water","Water is non-polar","Oil is ionic"],0,"Like dissolves like."],
  ["How many bonds join the two nitrogen atoms in N₂?",["Three (a triple bond)","One","Two","None"],0,"Each N needs three more electrons to complete its shell."]]});

nxDeep("ch-bonding-materials/l3",{
 sec:[["Water's unusual properties",[
  "Hydrogen bonding gives water a set of unusual properties that make life on Earth possible:",
  nxUl(["<b>Ice floats.</b> When water freezes, hydrogen bonds lock molecules into an open, hexagonal lattice that is less dense than liquid water. Most substances are denser as solids.","<b>Lakes freeze from the top down.</b> Water is densest at about 4 °C, so the coldest water floats to the surface and freezes, insulating the liquid below where fish survive the winter.","<b>High specific heat capacity</b> moderates climates and body temperature.","<b>High surface tension</b> lets insects walk on water.","<b>Capillary action</b>: water climbs narrow tubes, helping it rise through plant stems."])]],
 ["Separating mixtures by their forces",[
  "Differences in intermolecular forces let chemists separate mixtures. In <b>distillation</b>, the liquid with the lower boiling point (weaker forces between molecules) evaporates first and is condensed separately. <b>Fractional distillation</b> of crude oil separates hydrocarbons by chain length, because longer chains have stronger dispersion forces and higher boiling points.",
  "In <b>paper chromatography</b>, a solvent moves up paper carrying the substances in a spot of ink. Substances that are more attracted to the solvent travel further; those more attracted to the paper lag behind. Each is identified by its <b>Rf value</b>:",
  nxF("Rf = distance moved by the substance ÷ distance moved by the solvent"),
  nxEg("Calculating Rf","A dye moves 3.0 cm while the solvent front moves 7.5 cm.<br>Rf = 3.0 ÷ 7.5 = <b>0.40</b>.<br>If a known food colouring gives Rf = 0.40 in the same solvent, it may be the same substance — a useful forensic and food-safety test.")]]],
 sum:["Forces between molecules — dispersion, dipole–dipole, hydrogen bonds — decide melting and boiling points.",
  "Hydrogen bonding explains water's high boiling point, DNA's paired strands and high surface tension.",
  "Ice floats because hydrogen bonds hold it in an open lattice; water is densest at about 4 °C.",
  "Distillation separates by boiling point; fractional distillation separates crude oil by chain length.",
  "Chromatography separates by attraction to solvent vs. paper; Rf = substance distance ÷ solvent distance."],
 think:["What would happen to life in lakes if ice sank?","Why do longer hydrocarbon chains have higher boiling points?"],
 qs:[["Why does ice float on water?",["Hydrogen bonds hold ice in an open lattice that is less dense than liquid water","Ice contains air","Ice is a different element","Liquid water is non-polar"],0,"Solid water is less dense than liquid water."],
  ["A spot moves 2.4 cm; the solvent moves 8.0 cm. What is the Rf?",["0.30","3.3","0.24","5.6"],0,"2.4 ÷ 8.0 = 0.30."]]});

nxDeep("ch-reactions-quantities/l1",{
 sec:[["Types of reaction",[
  nxTab(["Type","Pattern","Example"],[
   ["Synthesis (combination)","A + B → AB","2Mg + O₂ → 2MgO"],
   ["Decomposition","AB → A + B","CaCO₃ → CaO + CO₂ (on heating)"],
   ["Displacement","A + BC → AC + B","Zn + CuSO₄ → ZnSO₄ + Cu"],
   ["Precipitation","Two solutions form an insoluble solid","AgNO₃ + NaCl → AgCl↓ + NaNO₃"],
   ["Neutralisation","Acid + base → salt + water","HCl + NaOH → NaCl + H₂O"],
   ["Combustion","Fuel + oxygen → oxides","CH₄ + 2O₂ → CO₂ + 2H₂O"]],"Common reaction types"),
  "Many reactions belong to more than one category: the displacement of copper by zinc is also a redox reaction, because zinc loses electrons and copper ions gain them."]],
 ["Conservation of mass in real experiments",[
  "In 1789 Antoine Lavoisier stated the <b>law of conservation of mass</b>: in a chemical reaction, mass is neither created nor destroyed. Yet experiments sometimes seem to break the law — until you account for gases.",
  nxUl(["Magnesium ribbon <b>gains</b> mass when it burns in an open crucible, because it combines with oxygen from the air.","Marble chips in acid <b>lose</b> mass on a balance, because carbon dioxide gas escapes.","In a sealed flask, the total mass stays the same in both cases."]),
  nxEg("Finding the mass of oxygen","2.4 g of magnesium burns completely to form 4.0 g of magnesium oxide.<br>Mass of oxygen that combined = 4.0 − 2.4 = <b>1.6 g</b>.<br>Check with moles: Mg = 2.4 ÷ 24 = 0.10 mol; O = 1.6 ÷ 16 = 0.10 mol → ratio 1 : 1 → formula <b>MgO</b> ✓"),
  nxKey("When mass seems to change, look for a gas entering or leaving. Atoms are only rearranged, never lost.")]]],
 sum:["Balance equations by changing coefficients, never subscripts; check atoms and charge.",
  "State symbols (s), (l), (g), (aq) show what you'll observe; ionic equations leave out spectator ions.",
  "Reaction types include synthesis, decomposition, displacement, precipitation, neutralisation and combustion.",
  "Mass is conserved (Lavoisier, 1789); apparent changes come from gases entering or leaving.",
  "Mass data can reveal formulas through mole ratios."],
 think:["Design an experiment to show conservation of mass when marble reacts with acid.","Which reaction types happen when you cook food?"],
 qs:[["Zinc placed in copper sulfate solution becomes coated with copper. This is…",["a displacement (and redox) reaction","a decomposition","a neutralisation","a precipitation"],0,"Zinc displaces the less reactive copper."],
  ["Why does burning magnesium in an open crucible increase its mass?",["It combines with oxygen from the air","Mass is created","The crucible melts","Magnesium absorbs water"],0,"The product includes oxygen atoms."]]});

nxDeep("ch-reactions-quantities/l2",{
 sec:[["Atom economy",[
  "Yield measures how much product you actually obtain. <b>Atom economy</b> measures how much of the starting material ends up in the <i>useful</i> product at all, even with a perfect yield:",
  nxF("atom economy = (Mᵣ of desired product ÷ total Mᵣ of all products) × 100%"),
  nxEg("Two ways to make ethanol","<b>Fermentation</b>: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Mᵣ of glucose = 180; 2 ethanol = 92. Atom economy = 92 ÷ 180 × 100 ≈ <b>51%</b> — nearly half the mass leaves as carbon dioxide.<br><b>Hydration of ethene</b>: C₂H₄ + H₂O → C₂H₅OH. Only one product, so atom economy = <b>100%</b>.<br>But fermentation uses renewable sugar, while ethene comes from crude oil. Green chemistry weighs atom economy, energy, raw materials and waste together."),
  nxKey("High atom economy means less waste. Industry and green chemistry aim for reactions where most atoms end up in useful products.")]],
 ["Gas volumes from moles",[
  "At room temperature and pressure (about 20–25 °C and 1 atmosphere), <b>one mole of any gas occupies about 24 dm³</b> — the same for hydrogen, oxygen or carbon dioxide, because gas particles are far apart and their size hardly matters.",
  nxEg("Carbon dioxide from limestone","How much CO₂ is produced when 10 g of calcium carbonate is heated? CaCO₃ → CaO + CO₂<br>Mᵣ(CaCO₃) = 40 + 12 + 3 × 16 = 100, so n = 10 ÷ 100 = 0.10 mol.<br>The ratio is 1 : 1, so 0.10 mol CO₂ forms.<br>Volume = 0.10 × 24 = <b>2.4 dm³</b> (2,400 cm³) at room temperature and pressure.")]]],
 sum:["The limiting reactant runs out first and sets the maximum product; compare moles to the equation's ratio.",
  "Percentage yield = actual ÷ theoretical × 100%.",
  "Atom economy = useful product Mᵣ ÷ total products Mᵣ × 100%; higher means less waste.",
  "One mole of any gas occupies about 24 dm³ at room temperature and pressure.",
  "Green chemistry balances atom economy, renewable materials, energy and waste."],
 think:["Why might a factory choose a reaction with lower atom economy?","How many dm³ of hydrogen would 0.5 mol occupy at room temperature?"],
 qs:[["What volume does 0.25 mol of oxygen gas occupy at room temperature and pressure?",["6 dm³","24 dm³","0.25 dm³","96 dm³"],0,"0.25 × 24 = 6 dm³."],
  ["A reaction makes only the desired product. Its atom economy is…",["100%","50%","0%","impossible to know"],0,"All atoms end up in the useful product."]]});

nxDeep("ch-reactions-quantities/l3",{
 sec:[["Temperature, catalysts and equilibrium",[
  "Changing temperature shifts an equilibrium: <b>heating favours the endothermic direction</b> (which absorbs heat), cooling favours the exothermic direction. A <b>catalyst</b> speeds up both the forward and backward reactions equally, so equilibrium is reached faster but its <b>position doesn't change</b>.",
  nxEg("A colour-change equilibrium","In a solution of cobalt chloride, two forms of cobalt are in equilibrium: a pink complex with water molecules and a blue complex with chloride ions. The change from pink to blue is endothermic.<br>Heat the solution → the equilibrium shifts toward the endothermic (blue) side: it turns <b>blue</b>.<br>Cool it in ice → it shifts back: it turns <b>pink</b>.<br>A visible demonstration of Le Chatelier's principle.")]],
 ["Buffers: resisting change",[
  "A <b>buffer</b> is a solution that resists changes in pH when small amounts of acid or alkali are added. It usually contains a weak acid together with a salt of that acid. Added H⁺ is mopped up by the salt's ions; added OH⁻ is neutralised by the weak acid.",
  "Your blood is buffered, mainly by carbonic acid (H₂CO₃) and hydrogencarbonate ions (HCO₃⁻), keeping its pH close to 7.4 even as cells produce acids during exercise. Breathing helps too: exhaling more carbon dioxide removes acid from the blood.",
  nxMyth("“A catalyst can push an equilibrium toward more product.” Catalysts only help a reaction reach equilibrium sooner; they don't change how much product is present at equilibrium. To change the yield, change conditions such as temperature, pressure or concentration.")]]],
 sum:["Strong acids fully ionise; weak acids partly ionise; strength isn't the same as concentration.",
  "Reversible reactions reach dynamic equilibrium in closed systems; Le Chatelier's principle predicts shifts.",
  "Heating favours the endothermic direction; catalysts change speed, not position.",
  "The Haber process compromises on temperature and pressure to balance yield and rate.",
  "Buffers resist pH change; blood is buffered near pH 7.4."],
 think:["Why do factories use catalysts if they don't increase equilibrium yield?","Which way would the cobalt chloride equilibrium shift if you added extra chloride ions?"],
 qs:[["Heating an equilibrium mixture favours…",["the endothermic direction","the exothermic direction","neither direction","only the catalyst"],0,"The system absorbs the added heat."],
  ["What does a buffer do?",["Resists changes in pH when small amounts of acid or base are added","Speeds up reactions","Makes solutions neutral instantly","Removes all acid"],0,"Buffers keep pH stable."]]});

nxDeep("ch-rates-redox-organic/l1",{
 sec:[["Energy profiles and activation energy",[
  "An <b>energy profile diagram</b> shows the energy of the reactants, the products and the energy “hill” between them. The height of the hill above the reactants is the <b>activation energy</b> (Eₐ) — the minimum energy colliding particles need to react.",
  nxTab(["","Exothermic","Endothermic"],[["Energy change","Products lower than reactants; energy released to surroundings","Products higher than reactants; energy taken in"],["Temperature of surroundings","Rises","Falls"],["Examples","Combustion, neutralisation, hand warmers","Thermal decomposition, photosynthesis, instant cold packs"]],"Two kinds of energy change"),
  "A catalyst provides a route with a lower hill — a lower Eₐ — without changing the start or end energies."]],
 ["Why temperature matters so much",[
  "In any sample, particles have a range of energies. At a higher temperature, the whole distribution shifts toward higher energies, and the fraction of particles with at least the activation energy rises sharply. As a rough rule of thumb for many reactions near room temperature, a 10 °C rise <b>roughly doubles</b> the rate (real values vary).",
  nxEg("Food in the fridge","Food spoils because of chemical reactions and microbial growth, both of which speed up with temperature.<br>Moving food from a 25 °C room to a 5 °C fridge is a 20 °C drop — by the rough rule, spoilage slows to about ¼ of the rate.<br>Freezing slows it far more, though it doesn't stop it completely."),
  nxKey("Temperature affects rate mainly through the fraction of collisions with enough energy, not just the number of collisions.")]]],
 sum:["Collision theory: particles must collide with at least the activation energy and the right orientation.",
  "Rate rises with temperature, concentration or pressure, surface area, and catalysts.",
  "Rate is measured by following gas volume, mass loss or colour change over time.",
  "Energy profiles show activation energy; exothermic reactions release energy, endothermic ones absorb it.",
  "A 10 °C rise roughly doubles many reaction rates, because more particles exceed Eₐ."],
 think:["Why do instant cold packs feel cold?","Explain why chewing food well helps digestion, using rate ideas."],
 qs:[["In an exothermic reaction, what happens to the temperature of the surroundings?",["It rises","It falls","It stays exactly the same","It drops to zero"],0,"Energy is released to the surroundings."],
  ["What does a catalyst change on an energy profile?",["It lowers the activation energy","It raises the products' energy","It changes the overall energy change","Nothing"],0,"It provides a lower-energy pathway."]]});

nxDeep("ch-rates-redox-organic/l2",{
 sec:[["The reactivity series and extracting metals",[
  nxTab(["Metal (most reactive first)","How it is extracted"],[["Potassium, sodium, calcium, magnesium, aluminium","Electrolysis of the molten compound"],["(carbon)","—"],["Zinc, iron, tin, lead","Heating the oxide with carbon"],["(hydrogen)","—"],["Copper, silver, gold","Reduction with carbon, other methods — or, for gold, found as the pure metal"]],"The reactivity series and extraction"),
  "Carbon can remove oxygen from the oxides of metals <b>below</b> it in the series. In a blast furnace, carbon monoxide reduces iron ore: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Metals <b>above</b> carbon hold oxygen too strongly, so they need <b>electrolysis</b>. Aluminium, for example, is extracted from aluminium oxide dissolved in molten cryolite — a process using enormous amounts of electricity, which is why recycling aluminium saves so much energy.",
  "Gold is so unreactive that it is found as the pure metal, which is why it was among the first metals humans used."]],
 ["Electrolysis in detail",[
  "In electrolysis, an electric current is passed through an ionic compound that is molten or dissolved, so its ions can move. Positive ions travel to the negative electrode (<b>cathode</b>) and <b>gain</b> electrons — reduction. Negative ions travel to the positive electrode (<b>anode</b>) and <b>lose</b> electrons — oxidation.",
  nxEg("Electrolysis of molten lead bromide","At the cathode: Pb²⁺ + 2e⁻ → Pb (molten lead forms).<br>At the anode: 2Br⁻ → Br₂ + 2e⁻ (brown bromine vapour forms).<br>Electrons removed at the anode travel through the circuit to the cathode."),
  nxLife("Electrolysis of salt water (brine) produces three useful chemicals at once: chlorine (for disinfecting water and making plastics), hydrogen, and sodium hydroxide (for soap and paper making).")]]],
 sum:["Oxidation is loss of electrons, reduction is gain (OIL RIG); they always happen together.",
  "Rusting needs oxygen and water; galvanising protects iron sacrificially with zinc.",
  "Cells separate oxidation and reduction to produce a current; electrolysis forces non-spontaneous reactions.",
  "Metals below carbon are extracted by reduction with carbon; those above by electrolysis.",
  "In electrolysis, cations are reduced at the cathode and anions oxidised at the anode."],
 think:["Why is recycling aluminium so much more energy-efficient than extracting it?","Predict the products at each electrode in the electrolysis of molten sodium chloride."],
 qs:[["Which metal must be extracted by electrolysis rather than by heating with carbon?",["Aluminium","Iron","Zinc","Lead"],0,"Aluminium is above carbon in the reactivity series."],
  ["What happens to positive ions at the cathode?",["They gain electrons (reduction)","They lose electrons (oxidation)","They become negative ions","Nothing"],0,"Cations are reduced at the cathode."]]});

nxDeep("ch-rates-redox-organic/l3",{
 sec:[["Crude oil, fractions and cracking",[
  "Crude oil is a mixture of hydrocarbons formed over millions of years from the remains of ancient marine organisms. Refineries separate it by <b>fractional distillation</b>: the oil is heated and vapours rise up a tall column that is hot at the bottom and cooler at the top. Each fraction condenses at a different height according to its boiling point.",
  nxTab(["Fraction (top to bottom)","Chain length (approx.)","Uses"],[["Refinery gases","C1–C4","Bottled gas for cooking and heating"],["Petrol (gasoline)","C5–C10","Car fuel"],["Kerosene","C10–C16","Jet fuel"],["Diesel","C14–C20","Lorries, buses, trains"],["Fuel oil","C20–C40","Ships, power stations"],["Bitumen","C40+","Road surfaces, roofing"]],"Crude oil fractions"),
  "There's more demand for short-chain fuels than crude oil naturally contains, so long chains are broken into shorter ones by <b>cracking</b>, using heat and a catalyst. Cracking also produces <b>alkenes</b>, the starting materials for plastics."]],
 ["Combustion and its consequences",[
  "With plenty of oxygen, hydrocarbons burn <b>completely</b>, producing carbon dioxide and water: CH₄ + 2O₂ → CO₂ + 2H₂O. With too little oxygen, <b>incomplete combustion</b> produces <b>carbon monoxide</b> and soot.",
  "Carbon monoxide is colourless and odourless, and it binds to haemoglobin in red blood cells far more strongly than oxygen does, reducing the blood's ability to carry oxygen. Faulty gas heaters and stoves in poorly ventilated rooms can be deadly — which is why carbon monoxide detectors save lives.",
  nxKey("Complete combustion releases the most energy and produces CO₂; incomplete combustion wastes fuel and produces dangerous carbon monoxide and soot."),
  nxMyth("“Natural gas is clean, so it doesn't contribute to climate change.” Burning methane produces less CO₂ per unit of energy than coal, but it still releases CO₂ — and methane that leaks unburned is itself a powerful greenhouse gas.")]]],
 sum:["Homologous series share functional groups: alkanes (single bonds), alkenes (C=C), alcohols (–OH), carboxylic acids (–COOH).",
  "Bromine water is decolourised by alkenes; addition polymerisation turns alkenes into plastics.",
  "Fractional distillation separates crude oil by boiling point; cracking makes shorter chains and alkenes.",
  "Complete combustion gives CO₂ and H₂O; incomplete combustion gives toxic CO and soot.",
  "Prefixes meth-, eth-, prop-, but-, pent- give the number of carbon atoms."],
 think:["Why must gas heaters be serviced and rooms ventilated?","Write the equation for the complete combustion of propane, C₃H₈."],
 qs:[["Which crude oil fraction has the shortest chains?",["Refinery gases","Bitumen","Diesel","Fuel oil"],0,"Short chains have the lowest boiling points and rise highest."],
  ["Why is carbon monoxide so dangerous?",["It binds to haemoglobin more strongly than oxygen","It smells very strong","It is a solid","It makes water acidic"],0,"It reduces the blood's oxygen-carrying capacity."]]});
