/* =====================================================================
   AXIOM NEXUS — Biology, further chapters (part A)
   ===================================================================== */
nxDeep("bi-cell/l1",{
 sec:[["A cell's protein production line",[
  "Organelles work together like a factory. Follow a protein hormone such as <b>insulin</b>, made by cells in the pancreas:",
  nxOl(["The <b>nucleus</b> holds the DNA instructions (the gene for insulin) and sends a copy out as mRNA.","<b>Ribosomes</b> on the rough endoplasmic reticulum read the mRNA and build the protein chain.","The <b>endoplasmic reticulum</b> folds and transports the protein.","The <b>Golgi apparatus</b> modifies and packages it into small bags called <b>vesicles</b>.","Vesicles fuse with the <b>cell membrane</b> and release insulin into the blood.","Throughout, <b>mitochondria</b> supply the energy (ATP) the process needs."]),
  "Plant cells add a <b>cellulose cell wall</b> for support, <b>chloroplasts</b> for photosynthesis and a large permanent <b>vacuole</b> filled with cell sap that keeps the cell firm."]],
 ["Why cells are small",[
  "As a cell grows, its volume increases faster than its surface area. Everything the cell needs — oxygen, glucose — must enter through its surface, and wastes must leave the same way. A big enough cell couldn't exchange materials fast enough to supply its insides.",
  nxTab(["Cube side","Surface area","Volume","Surface area : volume"],[["1 cm","6 cm²","1 cm³","6 : 1"],["2 cm","24 cm²","8 cm³","3 : 1"],["3 cm","54 cm²","27 cm³","2 : 1"]],"Surface area to volume ratio falls as size rises"),
  "That's why large organisms are made of many small cells rather than a few giant ones, and why cells with heavy exchange jobs increase their surface area: cells lining the small intestine have tiny folds called <b>microvilli</b>, and root hair cells grow long extensions.",
  nxKey("Small size and folded surfaces are solutions to the same problem: getting enough material across a surface to supply a volume.")]]],
 sum:["Magnification = image size ÷ actual size; electron microscopes reveal far finer detail than light microscopes.",
  "Prokaryotes (bacteria) lack a nucleus and have plasmids; eukaryotes have a nucleus and membrane-bound organelles.",
  "Specialised cells — red blood cells, nerve cells, root hair cells — are shaped for their jobs.",
  "Organelles form a production line: nucleus → ribosomes → ER → Golgi → vesicles → secretion.",
  "Surface area : volume falls as size grows, so cells stay small and exchange surfaces fold."],
 think:["Why can't a single cell grow to the size of a football?","Trace the path of an antibody protein from gene to secretion."],
 qs:[["What is the surface area to volume ratio of a cube with sides of 4 cm?",["1.5 : 1","6 : 1","4 : 1","3 : 1"],0,"SA = 96 cm², V = 64 cm³: 96 ÷ 64 = 1.5."],
  ["Which organelle packages proteins into vesicles for secretion?",["Golgi apparatus","Mitochondrion","Nucleus","Cell wall"],0,"The Golgi modifies and packages proteins."]]});

nxDeep("bi-cell/l2",{
 sec:[["ATP: the cell's energy currency",[
  "The energy released by respiration isn't used directly. It is stored in a molecule called <b>ATP</b> (adenosine triphosphate). When a cell needs energy — to contract a muscle, pump ions in active transport, or build proteins — it breaks ATP into ADP and phosphate, releasing a small, convenient packet of energy. Respiration then rebuilds ATP from ADP.",
  "ATP is recycled so quickly that an adult turns over roughly their own body weight in ATP every day, even though only a few grams exist in the body at any moment.",
  nxKey("Glucose is like money in a bank account; ATP is the small change cells actually spend.")]],
 ["What limits photosynthesis?",[
  "The rate of photosynthesis depends on <b>light intensity</b>, <b>carbon dioxide concentration</b> and <b>temperature</b>. Whichever is in shortest supply is the <b>limiting factor</b>: increasing it raises the rate, while increasing the others does nothing — until a different factor becomes limiting.",
  nxEg("Pondweed and a lamp","Pondweed gives off bubbles of oxygen as it photosynthesises. A student counts bubbles per minute with a lamp at different distances:<br>10 cm: 48 · 20 cm: 13 · 40 cm: 3.<br>Light intensity falls with the square of distance (the inverse-square law): doubling the distance from 10 to 20 cm cuts the light to about a quarter — and the bubbles fell from 48 to 13, about a quarter.<br>Controls: same pondweed, same water temperature (a heat shield or LED avoids warming), same CO₂ (add sodium hydrogencarbonate)."),
  nxLife("Commercial greenhouses use this knowledge: they add artificial lighting, heat, and extra carbon dioxide (sometimes from burning gas) to keep all three factors high and grow crops faster — balancing the extra cost against the higher yield.")]]],
 sum:["Aerobic respiration releases much more energy than anaerobic respiration.",
  "Muscles respiring anaerobically make lactic acid and build an oxygen debt; yeast makes ethanol and CO₂ (fermentation).",
  "Plants respire all the time; in daylight photosynthesis usually outpaces respiration.",
  "ATP carries energy in small packets for muscle contraction, active transport and building molecules.",
  "Light, CO₂ and temperature can each limit photosynthesis; greenhouses raise all three."],
 think:["Design a fair test of how temperature affects the rate of photosynthesis.","Why do you keep breathing hard after a sprint?"],
 qs:[["A plant has plenty of light and warmth but its rate stops rising. What is likely limiting it now?",["Carbon dioxide concentration","Light","Temperature","Nothing"],0,"Once light and temperature are high, CO₂ often becomes limiting."],
  ["What is ATP?",["A molecule that carries usable energy in cells","A type of sugar","A hormone","A gas released by plants"],0,"Cells spend ATP for energy-requiring tasks."]]});

nxDeep("bi-gene/l1",{
 sec:[["Beyond simple dominance",[
  nxTab(["Pattern","What happens","Example"],[
   ["Codominance","Both alleles are fully expressed","Blood group AB: both A and B markers on red cells"],
   ["Incomplete dominance","The heterozygote is in between","Red × white snapdragons give pink flowers"],
   ["Multiple alleles","A gene has more than two alleles in the population","ABO blood groups: alleles Iᴬ, Iᴮ and i"],
   ["Sex-linked","The gene is on the X chromosome","Red–green colour blindness, much more common in males"]],"Inheritance patterns"),
  "Sex-linked traits are more common in males because males have one X chromosome (XY) while females have two (XX). A male with one recessive allele on his X has the trait; a female needs two copies, one on each X."]],
 ["Working out blood groups",[
  "In the ABO system, Iᴬ and Iᴮ are codominant, and both are dominant over i.",
  nxTab(["Genotype","Blood group"],[["IᴬIᴬ or Iᴬi","A"],["IᴮIᴮ or Iᴮi","B"],["IᴬIᴮ","AB"],["ii","O"]],"ABO genotypes"),
  nxEg("Two heterozygous parents","Mother: Iᴬi (group A). Father: Iᴮi (group B).<br>Possible combinations: IᴬIᴮ, Iᴬi, Iᴮi, ii.<br>Each child has a 25% chance of each: <b>AB, A, B or O</b>.<br>So two parents with blood groups A and B can have a child with any of the four groups — a classic surprise in genetics problems.")]]],
 sum:["Alleles are versions of a gene; genotype is the allele pair, phenotype the visible trait.",
  "Dominant alleles show with one copy; recessive alleles need two; carriers are heterozygous.",
  "Punnett squares give probabilities for each child independently.",
  "Codominance, incomplete dominance, multiple alleles and sex-linkage extend simple dominance.",
  "ABO blood groups show codominance and multiple alleles."],
 think:["Can two group O parents have a group A child? Explain.","Why is red–green colour blindness much more common in men?"],
 qs:[["A red snapdragon is crossed with a white one, and all offspring are pink. This shows…",["incomplete dominance","codominance","sex-linkage","a mutation"],0,"The heterozygote is intermediate."],
  ["Parents with genotypes IᴬIᴬ and ii have children with which blood group?",["All group A (Iᴬi)","All group O","Half A, half O","All AB"],0,"Every child receives Iᴬ and i."]]});

nxDeep("bi-gene/l2",{
 sec:[["Darwin, Wallace and the idea of natural selection",[
  "Charles Darwin sailed around the world on HMS <i>Beagle</i> from 1831 to 1836, collecting specimens and noticing how species varied from place to place — including the finches, tortoises and mockingbirds of the Galápagos Islands. Over the next twenty years he developed the theory of natural selection, gathering evidence carefully.",
  "In 1858 Alfred Russel Wallace, working in South-East Asia, independently reached the same idea and sent Darwin an essay describing it. Their work was presented together at the Linnean Society in London that year, and in 1859 Darwin published <i>On the Origin of Species</i>.",
  "Before Darwin, Jean-Baptiste Lamarck had suggested that organisms pass on characteristics acquired during their lives — a giraffe stretching its neck would have longer-necked offspring. Evidence doesn't support this: traits acquired by use, such as a bodybuilder's muscles, aren't inherited through DNA.",
  nxMyth("“Darwin said humans evolved from monkeys.” Humans and other living apes share common ancestors that lived millions of years ago. Modern monkeys and apes are our evolutionary cousins, not our ancestors.")]],
 ["Classifying life",[
  "In the 1700s Carl Linnaeus introduced the <b>binomial system</b>: each species has a two-part Latin name, genus then species — <i>Homo sapiens</i> for humans, <i>Panthera uncia</i> for the snow leopard. Species are grouped into ever-larger categories: genus, family, order, class, phylum, kingdom.",
  "DNA comparisons have reshaped classification. In 1990 Carl Woese proposed that all life falls into three <b>domains</b>: <b>Bacteria</b>, <b>Archaea</b> (single-celled organisms that look like bacteria but are biochemically very different, often living in extreme environments) and <b>Eukarya</b> (everything with a nucleus — animals, plants, fungi and protists). Evolutionary trees, or <b>cladograms</b>, show how groups branched from common ancestors."]]],
 sum:["Evolution is supported by fossils, comparative anatomy and DNA similarities.",
  "Antibiotic resistance shows natural selection happening now; overuse speeds it up.",
  "Darwin and Wallace independently proposed natural selection (presented 1858; Origin of Species 1859).",
  "Acquired characteristics are not inherited, contrary to Lamarck's idea.",
  "Linnaeus's binomial names and Woese's three domains organise life by relationship."],
 think:["Why was it important that Darwin collected so much evidence before publishing?","Use the binomial system to name an animal that lives in your region."],
 qs:[["Which idea did Darwin and Wallace propose independently?",["Natural selection","Inheritance of acquired characteristics","The three domains","DNA's double helix"],0,"They were presented together in 1858."],
  ["Which domain includes all organisms whose cells have a nucleus?",["Eukarya","Bacteria","Archaea","Prokarya"],0,"Eukaryotes have a nucleus."]]});

nxDeep("bi-molecules-membranes/l1",{
 sec:[["How enzymes work",[
  "Enzymes are proteins that act as biological catalysts. Each has an <b>active site</b> with a specific shape into which its <b>substrate</b> fits. The older <b>lock-and-key</b> model pictured a rigid fit; the modern <b>induced-fit</b> model shows the active site changing shape slightly to grip the substrate more closely.",
  "Because the active site's shape matters, enzymes are sensitive to their conditions:",
  nxUl(["<b>Temperature</b>: rate rises as particles move faster — up to an <b>optimum</b> (around 37 °C for many human enzymes). Above it, bonds holding the protein's shape break; the enzyme is <b>denatured</b> and the rate falls sharply.","<b>pH</b>: each enzyme has an optimum pH. Pepsin, in the acidic stomach, works best around pH 2; salivary amylase works best near pH 7."]),
  nxEg("Reading an enzyme graph","An enzyme's rate rises from 10 °C to 40 °C, peaks at 40 °C, then drops to almost zero by 60 °C.<br>Optimum: 40 °C. Below it, molecules move more slowly and collide less often. Above it, the enzyme denatures — and cooling it down again won't restore it, because the shape has been permanently changed.")]],
 ["Digestion: breaking big molecules into small ones",[
  nxTab(["Enzyme","Breaks down","Into","Made in"],[["Amylase","Starch","Sugars (maltose)","Salivary glands, pancreas"],["Protease (e.g. pepsin)","Proteins","Amino acids","Stomach, pancreas"],["Lipase","Lipids (fats)","Fatty acids and glycerol","Pancreas"]],"Digestive enzymes"),
  "Large food molecules are too big to cross the gut wall. Digestion breaks them into small, soluble molecules that can be absorbed into the blood. <b>Bile</b>, made by the liver, is not an enzyme: it <b>emulsifies</b> fats into small droplets, giving lipase a much larger surface area to work on, and neutralises stomach acid in the small intestine.",
  nxKey("Enzymes are specific, reusable and sensitive to temperature and pH — and nearly every reaction in your body depends on one.")]]],
 sum:["Carbohydrates, lipids, proteins and nucleic acids are the four big molecules of life.",
  "Food tests: iodine (starch), Benedict's (reducing sugars), biuret (protein), ethanol emulsion (lipids).",
  "Enzymes have specific active sites; the induced-fit model refines lock-and-key.",
  "Enzymes have optimum temperatures and pH; above the optimum they denature permanently.",
  "Amylase, proteases and lipases digest starch, proteins and lipids; bile emulsifies fats."],
 think:["Why does a high fever become dangerous?","Why would pepsin stop working in the small intestine?"],
 qs:[["Why does an enzyme stop working at very high temperatures?",["Its active site changes shape — it is denatured","It runs out of energy","It dissolves","It becomes a carbohydrate"],0,"Denaturation alters the shape the substrate needs."],
  ["What does bile do?",["Emulsifies fats into small droplets","Digests proteins","Digests starch","Absorbs water"],0,"Bile increases fats' surface area for lipase."]]});

nxDeep("bi-molecules-membranes/l2",{
 sec:[["The fluid mosaic model",[
  "In 1972 Seymour Singer and Garth Nicolson described the cell membrane as a <b>fluid mosaic</b>. Its base is a double layer of <b>phospholipids</b>: each has a water-loving (hydrophilic) head facing outward and two water-fearing (hydrophobic) tails facing inward. Floating in this fluid layer like tiles in a mosaic are <b>proteins</b>:",
  nxUl(["<b>Channel proteins</b> form pores for specific ions or water.","<b>Carrier proteins</b> change shape to move molecules across — some using ATP for active transport.","<b>Receptor proteins</b> detect hormones and other signals.","<b>Glycoproteins</b> (proteins with sugar chains) help cells recognise each other — important for the immune system."]),
  "Small non-polar molecules such as oxygen and carbon dioxide slip straight through the lipid layer; ions and larger polar molecules need proteins to help them across."]],
 ["Exchange surfaces",[
  "Organisms that are large need specialised surfaces to exchange materials quickly. Efficient exchange surfaces share four features: a <b>large surface area</b>, a <b>thin</b> barrier, a <b>good blood supply</b> to keep concentration gradients steep, and (for gases) <b>ventilation</b>.",
  nxTab(["Exchange surface","How it's adapted"],[["Alveoli in the lungs","Hundreds of millions of tiny air sacs giving a total area of roughly 70 m²; walls one cell thick; dense capillary network"],["Villi in the small intestine","Finger-like folds covered in microvilli; thin lining; rich blood supply to absorb digested food"],["Fish gills","Thin filaments with a large area; water flows opposite to blood (countercurrent), keeping gradients steep"],["Leaves","Broad, thin, with stomata and air spaces for gas exchange"]],"Adaptations for exchange"),
  nxKey("Every exchange surface is the surface-area-to-volume idea from cells, scaled up to organs.")]]],
 sum:["Diffusion moves particles down a concentration gradient without energy from the cell.",
  "Osmosis is the diffusion of water across a partially permeable membrane; plant cells become turgid, animal cells may burst or shrivel.",
  "Active transport moves substances against a gradient using ATP and carrier proteins.",
  "The fluid mosaic model: a phospholipid bilayer with channel, carrier and receptor proteins and glycoproteins.",
  "Exchange surfaces have large areas, thin barriers, good blood supply and ventilation."],
 think:["Why does smoking, which damages alveoli, make breathing harder?","How does the countercurrent flow in fish gills keep exchange efficient?"],
 qs:[["Which molecules can pass directly through the lipid layer of a membrane?",["Small non-polar molecules like oxygen","Large proteins","Sodium ions","Glucose"],0,"Non-polar molecules dissolve through the hydrophobic core."],
  ["Which feature helps villi absorb digested food?",["A very large surface area from folds and microvilli","Thick walls","No blood supply","Few cells"],0,"Large area, thin lining and rich blood supply speed absorption."]]});

nxDeep("bi-molecules-membranes/l3",{
 sec:[["What plants do with glucose",[
  "The glucose made in photosynthesis isn't only burned for energy. Plants use it in five main ways:",
  nxUl(["<b>Respiration</b> — releasing energy for the plant's own needs.","<b>Starch</b> — an insoluble store in leaves, roots and tubers like potatoes (insoluble, so it doesn't affect osmosis).","<b>Cellulose</b> — building strong cell walls.","<b>Proteins</b> — combined with nitrates absorbed from the soil to make amino acids.","<b>Fats and oils</b> — energy-dense stores in seeds such as sunflower and cotton seeds."])]],
 ["Endosymbiosis: organelles that were once bacteria",[
  "Mitochondria and chloroplasts have a remarkable origin. The <b>endosymbiotic theory</b>, championed by Lynn Margulis from the late 1960s, proposes that they were once free-living bacteria that were engulfed by a larger cell and, instead of being digested, lived on inside it — a partnership that became permanent.",
  "The evidence is strong:",
  nxUl(["They have their own <b>circular DNA</b>, like bacteria.","They have their own <b>ribosomes</b>, similar to bacterial ribosomes.","They are surrounded by a <b>double membrane</b>, consistent with being engulfed.","They <b>divide by splitting</b>, like bacteria, rather than being made from scratch by the cell.","Their DNA sequences are most similar to particular groups of bacteria."]),
  nxKey("Every cell in your body runs on power stations descended from ancient bacteria — cooperation, not just competition, shaped the history of life.")]]],
 sum:["Photosynthesis: light-dependent reactions on thylakoids split water and release O₂; the Calvin cycle in the stroma fixes CO₂ into glucose.",
  "Respiration: glycolysis in the cytoplasm, then the Krebs cycle and electron transport chain in mitochondria — about 30–32 ATP per glucose.",
  "Oxygen-18 experiments showed photosynthetic oxygen comes from water.",
  "Plants use glucose for respiration, starch, cellulose, proteins and oils.",
  "Mitochondria and chloroplasts descend from engulfed bacteria (endosymbiosis)."],
 think:["Why is starch a better storage molecule than glucose for plant cells?","Which piece of evidence for endosymbiosis do you find most convincing?"],
 qs:[["Why do plants store glucose as starch?",["Starch is insoluble, so it doesn't affect osmosis","Starch is sweeter","Starch is a protein","Starch releases oxygen"],0,"Storing soluble glucose would draw water into cells."],
  ["Which is evidence that mitochondria were once bacteria?",["They have their own circular DNA and ribosomes","They contain chlorophyll","They are found only in plants","They have no membranes"],0,"Bacteria-like DNA and ribosomes point to a bacterial origin."]]});

nxDeep("bi-genetics-development/l1",{
 sec:[["Discovering the double helix",[
  "By the early 1950s scientists knew DNA carried genetic information, but not its structure. Erwin Chargaff had found that in any species the amount of adenine equals thymine and cytosine equals guanine (<b>Chargaff's rules</b>). At King's College London, <b>Rosalind Franklin</b> produced exceptionally clear X-ray diffraction images of DNA; her famous “Photo 51” (1952) revealed a helical pattern.",
  "In 1953 James Watson and Francis Crick, at Cambridge, used these clues — including Franklin's data, shown to them without her knowledge — to build their model of the double helix with paired bases. Watson, Crick and Maurice Wilkins received the Nobel Prize in 1962. Franklin had died in 1958, and the prize is not awarded after death; her central contribution is now widely recognised.",
  nxKey("Great discoveries usually combine many people's evidence. The double helix needed chemistry (Chargaff), physics (Franklin's X-ray work) and model-building (Watson and Crick).")]],
 ["Reading and editing genomes",[
  nxTab(["Technology","What it does","Uses"],[["PCR (invented by Kary Mullis, 1983)","Makes millions of copies of a chosen piece of DNA","Forensics, medical diagnosis, many lab tests"],["DNA sequencing","Reads the order of bases","The Human Genome Project (essentially completed in 2003); diagnosing genetic conditions"],["CRISPR–Cas9 (Doudna and Charpentier, Nobel Prize 2020)","Cuts DNA at a precise location so genes can be changed","Research, crop improvement, emerging treatments for some genetic diseases"]],"Genetic technologies"),
  "Gene editing raises serious ethical questions: Should we edit genes in embryos, where changes would be inherited by future generations? How do we ensure treatments are safe and fairly available? Most countries currently restrict or prohibit heritable human gene editing."]]],
 sum:["The human genome has about 3 billion base pairs and about 20,000 protein-coding genes.",
  "DNA replication is semi-conservative: each new helix keeps one old strand.",
  "Mutations are changes in sequence; most are neutral, some harmful, a few beneficial.",
  "Franklin's X-ray images, Chargaff's rules and Watson and Crick's model revealed the double helix (1953).",
  "PCR, sequencing and CRISPR let us copy, read and edit DNA — raising ethical questions."],
 think:["Should CRISPR be used to edit embryos to prevent serious diseases? What safeguards would you require?","Why is it important to recognise all contributors to a scientific discovery?"],
 qs:[["According to Chargaff's rules, if a DNA sample is 30% adenine, what percentage is thymine?",["30%","20%","70%","40%"],0,"A pairs with T, so their amounts are equal."],
  ["What does PCR do?",["Makes many copies of a piece of DNA","Edits genes","Reads proteins","Destroys DNA"],0,"The polymerase chain reaction amplifies DNA."]]});
