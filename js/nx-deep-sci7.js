/* =====================================================================
   AXIOM NEXUS — Biology, further chapters (part B)
   ===================================================================== */
nxDeep("bi-genetics-development/l2",{
 sec:[["Switching genes on and off",[
  "Almost every cell in your body contains the same DNA, yet a nerve cell and a skin cell look and work completely differently. The difference lies in <b>which genes are switched on</b>. Proteins called <b>transcription factors</b> bind near genes and turn their transcription up or down, so each cell type uses its own subset of genes. This is how cells <b>differentiate</b> during development.",
  "The first gene switch was worked out in bacteria. In 1961 François Jacob and Jacques Monod showed that <i>E. coli</i> switches on its lactose-digesting genes (the <b>lac operon</b>) only when lactose is present: normally a repressor protein blocks transcription, but lactose binds the repressor and releases the block. They shared the 1965 Nobel Prize.",
  nxKey("Genes are not just a list of instructions — they are a system of switches. Controlling which genes are used, when and where, is as important as the genes themselves.")]],
 ["Kinds of mutation",[
  nxTab(["Mutation","What changes","Possible effect"],[
   ["Silent substitution","One base changes but the codon still codes the same amino acid","No change to the protein"],
   ["Missense substitution","One base changes, giving a different amino acid","Ranges from harmless to serious (e.g. sickle-cell)"],
   ["Nonsense substitution","A codon becomes a stop codon","A shortened, usually non-working protein"],
   ["Insertion or deletion","Bases are added or removed","If not in multiples of three, a frameshift changes every codon after it"]],"Types of mutation"),
  nxEg("A frameshift","Read a message in three-letter words: THE CAT ATE THE RAT.<br>Delete the first “C”: THE ATA TET HER AT — every word after the deletion is garbled.<br>A single-base deletion in a gene does the same to the codons, usually producing a completely non-functional protein.")]]],
 sum:["Codons are three bases; 64 codons code for 20 amino acids plus start and stop signals.",
  "Transcription happens in the nucleus, translation at ribosomes.",
  "Sickle-cell disease results from a single base change (GAG → GUG) altering one amino acid.",
  "Transcription factors switch genes on and off, letting cells differentiate; the lac operon was the first switch discovered.",
  "Mutations can be silent, missense, nonsense or frameshifts."],
 think:["Why might a frameshift near the start of a gene be more harmful than one near the end?","Why is it useful for bacteria to switch genes off when they're not needed?"],
 qs:[["A deletion of one base early in a gene usually causes…",["a frameshift that changes all following codons","no change at all","a single different amino acid only","a longer protein"],0,"The reading frame shifts."],
  ["Why do nerve cells and skin cells differ despite having the same DNA?",["They switch on different genes","They have different DNA","Skin cells have no genes","Nerve cells lack ribosomes"],0,"Gene regulation drives differentiation."]]});

nxDeep("bi-genetics-development/l3",{
 sec:[["Stem cells",[
  "Most body cells are specialised and can't become other cell types. <b>Stem cells</b> are different: they can divide repeatedly and produce specialised cells.",
  nxTab(["Type","Can become","Notes"],[["Embryonic stem cells","Almost any cell type","From early embryos; ethical debates about their use"],["Adult stem cells","A limited range (e.g. bone marrow → blood cells)","Used in bone-marrow transplants for some cancers"],["Induced pluripotent stem cells (iPS)","Almost any cell type","Made by reprogramming adult cells; Shinya Yamanaka, 2006 (Nobel Prize 2012)"],["Plant meristem cells","Any plant cell type, throughout life","Why plant cuttings can grow into whole new plants"]],"Kinds of stem cells"),
  "Researchers hope stem cells will one day repair damaged tissues — for example in spinal injuries or Parkinson's disease. Some treatments are established (bone-marrow transplants); many others are still experimental, and unproven “stem cell clinics” can be dangerous."]],
 ["When chromosome numbers go wrong",[
  "During meiosis, chromosome pairs sometimes fail to separate properly — <b>non-disjunction</b>. A gamete may then carry an extra chromosome or be missing one. If a gamete with an extra copy of chromosome 21 is fertilised, the embryo has 47 chromosomes, with three copies of chromosome 21: <b>Down syndrome</b> (trisomy 21). The chance increases with the mother's age.",
  "A <b>karyotype</b> — a picture of a cell's chromosomes arranged in pairs — can reveal such differences. Many people with Down syndrome lead full, active lives; support and inclusion make a large difference.",
  nxKey("Meiosis is precise but not perfect. Most of the time it produces gametes with exactly one of each chromosome.")]]],
 sum:["Mitosis makes identical cells for growth and repair; meiosis makes four varied gametes with half the chromosomes.",
  "Crossing over and independent assortment create variation (2²³ ≈ 8.4 million chromosome combinations in humans).",
  "Stem cells can produce specialised cells; iPS cells are reprogrammed adult cells.",
  "Plant meristems allow cuttings to regrow whole plants.",
  "Non-disjunction can produce trisomy 21 (Down syndrome)."],
 think:["Why might induced pluripotent stem cells avoid some ethical concerns about embryonic stem cells?","How do crossing over and independent assortment each add variation?"],
 qs:[["How many chromosomes does a person with trisomy 21 usually have?",["47","46","23","45"],0,"An extra copy of chromosome 21."],
  ["What is special about stem cells?",["They can divide and produce specialised cell types","They never divide","They contain no DNA","They are found only in plants"],0,"That is their defining property."]]});

nxDeep("bi-evolution-ecology/l1",{
 sec:[["New species forming",[
  "<b>Speciation</b> is happening around us, though usually too slowly to watch in full. Some vivid examples:",
  nxUl(["<b>Cichlid fish</b> in Africa's Lake Victoria diversified into hundreds of species, with different diets and colours, over a geologically short time.","<b>Apple maggot flies</b> in North America: in the 1800s some flies that laid eggs on hawthorn began using newly introduced apple trees. Apples and hawthorns fruit at different times, so the two groups now mate at different times and are diverging genetically.","<b>Island species</b> such as the Galápagos finches and Hawaiian honeycreepers diversified as populations spread to different islands with different food sources."]),
  "Most speciation begins with <b>isolation</b> — geographical (mountains, rivers, seas) or behavioural (different mating times or signals) — that stops gene flow between groups."]],
 ["Measuring evolution with Hardy–Weinberg",[
  "If a population is not evolving, its allele frequencies stay constant from generation to generation. For a gene with two alleles of frequencies p and q (p + q = 1), the genotype frequencies are:",
  nxF("p² (homozygous dominant) + 2pq (heterozygous) + q² (homozygous recessive) = 1"),
  nxEg("How many carriers?","In a population, 16% of people show a recessive trait, so q² = 0.16 → q = 0.4.<br>Then p = 1 − 0.4 = 0.6.<br>Carriers (heterozygotes) = 2pq = 2 × 0.6 × 0.4 = <b>0.48</b> — almost half the population carries the allele without showing the trait."),
  "The equation assumes no selection, no mutation, no migration, no genetic drift and random mating. Real populations break these conditions — and measuring the departure from Hardy–Weinberg is one way biologists detect evolution in action.",
  nxKey("A recessive allele can hide in carriers for generations, which is why it is rarely removed completely by selection.")]]],
 sum:["Natural selection acts on heritable variation; the Grants measured beak evolution in Galápagos finches.",
  "Genetic drift, gene flow and mutation also change populations.",
  "Speciation usually follows geographical or behavioural isolation (cichlids, apple maggot flies).",
  "Hardy–Weinberg: p² + 2pq + q² = 1 when a population isn't evolving.",
  "Recessive alleles persist in heterozygous carriers."],
 think:["Why does geographical isolation lead to new species over time?","If 1% of a population shows a recessive condition, what fraction are carriers?"],
 qs:[["If q² = 0.25, what is the frequency of carriers (2pq)?",["0.5","0.25","0.75","0.125"],0,"q = 0.5, p = 0.5, 2pq = 0.5."],
  ["Which usually starts speciation?",["Isolation that stops gene flow between groups","A single mutation in one individual","Lamarckian inheritance","Random mating"],0,"Isolated groups evolve separately."]]});

nxDeep("bi-evolution-ecology/l2",{
 sec:[["The nitrogen cycle",[
  "Living things need nitrogen to build proteins and DNA, and the air is about 78% nitrogen gas — but most organisms can't use N₂ directly. Bacteria do most of the work:",
  nxOl(["<b>Nitrogen fixation</b>: bacteria such as <i>Rhizobium</i>, living in root nodules of legumes (beans, peas, clover), turn N₂ into ammonium. Lightning and the industrial Haber process also fix nitrogen.","<b>Decomposition</b>: decomposers turn proteins in dead matter and waste into ammonium.","<b>Nitrification</b>: nitrifying bacteria convert ammonium into nitrites and then nitrates.","<b>Assimilation</b>: plants absorb nitrates through their roots and build proteins; animals get nitrogen by eating.","<b>Denitrification</b>: in waterlogged, oxygen-poor soil, denitrifying bacteria turn nitrates back into N₂ gas."]),
  nxLife("Farmers rotate crops with legumes such as beans or clover because the bacteria in their roots enrich the soil with nitrogen, reducing the need for artificial fertiliser.")]],
 ["Human impact on ecosystems",[
  "The major threats to biodiversity include <b>habitat loss</b>, <b>invasive species</b>, <b>pollution</b>, <b>overexploitation</b> (overfishing, hunting) and <b>climate change</b>.",
  nxEg("Eutrophication step by step","1. Fertiliser washes from fields into a lake.<br>2. Extra nitrates and phosphates make algae grow rapidly — an algal bloom.<br>3. The bloom blocks light; plants below die.<br>4. Decomposers feeding on dead plants and algae multiply and use up the dissolved oxygen.<br>5. Fish and other animals suffocate.<br>Prevention: apply fertiliser carefully, keep buffer strips of vegetation along rivers, and treat sewage."),
  "Central Asia offers one of the starkest examples of human impact: the Aral Sea, once among the world's largest lakes, shrank dramatically after its feeder rivers were diverted for irrigation from the 1960s, devastating fisheries, local climate and health. Restoration efforts, including a dam that has helped the northern part recover, show that damage can sometimes be partly reversed.",
  nxKey("Ecosystems are connected: a change in one place — fertiliser on a field, water taken from a river — can have effects far away.")]]],
 sum:["Energy flows through ecosystems and is lost as heat; matter such as carbon and nitrogen is recycled.",
  "Decomposers return nutrients to the soil; persistent chemicals like DDT bioaccumulate up food chains.",
  "Nitrogen cycle: fixation, decomposition, nitrification, assimilation, denitrification — driven largely by bacteria.",
  "Threats to biodiversity: habitat loss, invasive species, pollution, overexploitation, climate change.",
  "Eutrophication and the Aral Sea show how human activity can transform ecosystems."],
 think:["Why do farmers plant clover or beans between other crops?","What could your community do to reduce fertiliser runoff into rivers?"],
 qs:[["Which bacteria convert ammonium into nitrates?",["Nitrifying bacteria","Denitrifying bacteria","Rhizobium","Decomposers only"],0,"Nitrification produces nitrites, then nitrates."],
  ["In eutrophication, why do fish die?",["Decomposers use up the oxygen in the water","Algae eat the fish","The water becomes too salty","Fertiliser is poisonous to fish directly"],0,"Decomposing dead algae deplete oxygen."]]});

nxDeep("bi-evolution-ecology/l3",{
 sec:[["The kidneys and water balance",[
  "Each kidney contains about a million tiny filtering units called <b>nephrons</b>. Blood is filtered under pressure, and the filtrate contains water, glucose, salts and urea. As it flows along the nephron, useful substances are <b>reabsorbed</b>: all the glucose, most of the water and the salts the body needs. What remains — excess water, excess salts and urea — becomes urine.",
  "Water balance is controlled by negative feedback using <b>ADH</b> (antidiuretic hormone) from the pituitary gland. When you are dehydrated, ADH release increases, making the kidney tubules reabsorb more water — so you produce a small amount of concentrated, darker urine. When you've drunk a lot, ADH falls and you produce more dilute urine.",
  nxLife("Urine colour is a rough everyday guide to hydration: pale straw-coloured usually means well hydrated; dark yellow suggests you need more water (some foods and vitamins also change the colour).")]],
 ["Two control systems",[
  nxTab(["","Nervous system","Hormonal (endocrine) system"],[["Signal","Electrical impulses along neurons","Chemical hormones in the blood"],["Speed","Very fast (milliseconds)","Slower (seconds to hours)"],["Duration","Short-lived","Often longer-lasting"],["Target","Specific muscles or glands","Any cell with the right receptor"],["Example","Pulling your hand from a hot pan","Insulin controlling blood glucose; ADH controlling water"]],"Nervous vs. hormonal control"),
  "The two systems often work together. In a frightening situation, nerves trigger the adrenal glands to release <b>adrenaline</b>, a hormone that raises heart rate and releases glucose — the fast stress response you met in Psychology.",
  nxKey("Homeostasis depends on receptors detecting change, a control centre deciding, and effectors responding — through nerves, hormones or both.")]]],
 sum:["Negative feedback keeps body temperature near 37 °C (sweating, shivering, blood-vessel changes).",
  "Insulin lowers and glucagon raises blood glucose; type 1 and type 2 diabetes disrupt this control.",
  "Nephrons filter blood and reabsorb glucose, water and salts; ADH controls water reabsorption.",
  "Nerves are fast and short-lived; hormones are slower and longer-lasting; adrenaline links both.",
  "Positive feedback amplifies change (e.g. oxytocin during childbirth)."],
 think:["Why does your urine become darker after a long, hot day without drinking?","Give an example of a situation in which nerves and hormones work together."],
 qs:[["When you are dehydrated, ADH levels…",["rise, so the kidneys reabsorb more water","fall, so you make more urine","stay the same","stop completely"],0,"More ADH means more water reabsorbed."],
  ["Which control system acts in milliseconds?",["The nervous system","The hormonal system","The digestive system","The skeletal system"],0,"Electrical impulses travel very fast."]]});

nxDeep("bi-microbes-immunity/l1",{
 sec:[["Growing microbes safely",[
  "In school labs, bacteria are grown on <b>agar plates</b> — sterile dishes containing a nutrient jelly. <b>Aseptic technique</b> prevents contamination and protects people:",
  nxUl(["Sterilise the inoculating loop by heating it in a flame until red hot, then let it cool.","Open the Petri dish lid only slightly and briefly.","Tape the lid on with a few strips — not sealed all round, so oxygen can enter and harmful anaerobic bacteria don't thrive.","Incubate at no more than about 25 °C in schools, which reduces the chance of growing microbes that cause human disease (adapted to 37 °C)."]),
  "To test antibiotics or disinfectants, paper discs soaked in each substance are placed on a plate spread with bacteria. A clear <b>zone of inhibition</b> forms around effective substances; its area (π × r²) measures effectiveness.",
  nxEg("Comparing zones","Disc A leaves a clear zone of radius 6 mm; disc B, 9 mm.<br>Area A = π × 6² ≈ 113 mm²; area B = π × 9² ≈ 254 mm².<br>Although B's radius is only 1.5 times larger, its zone area is 2.25 times larger — because area grows with the square of the radius.")]],
 ["Microbes that changed history",[
  nxTab(["Who and when","Discovery"],[["Louis Pasteur, 1860s","Swan-neck flask experiments showed that microbes come from other microbes in the air, not from “spontaneous generation”; developed pasteurisation"],["Robert Koch, 1870s–1880s","Identified the bacteria causing anthrax and tuberculosis; set out criteria (Koch's postulates) for linking a microbe to a disease"],["Alexander Fleming, 1928","Noticed mould killing bacteria on a plate — penicillin"],["Howard Florey and Ernst Chain, 1940s","Purified penicillin and developed it into a mass-produced medicine"]],"Milestones in microbiology"),
  "Fleming, Florey and Chain shared the 1945 Nobel Prize. Penicillin's story shows that a discovery often needs further work by others before it can help millions of people."]]],
 sum:["Bacteria are cells that divide by binary fission; viruses are non-living particles that reproduce inside host cells; fungi range from yeasts to mushrooms.",
  "Antibiotics act on bacteria, not viruses; the gut microbiome helps digestion and immunity.",
  "Aseptic technique, lids taped not sealed, and incubation at ≤25 °C keep school microbiology safe.",
  "Zones of inhibition compare antibiotics; area = πr².",
  "Pasteur, Koch, Fleming, Florey and Chain transformed our understanding and treatment of infection."],
 think:["Why must a loop cool before touching the bacteria?","How did Pasteur's swan-neck flask let air in but keep microbes out?"],
 qs:[["A zone of inhibition has a radius of 10 mm. What is its area (π ≈ 3.14)?",["314 mm²","31.4 mm²","100 mm²","62.8 mm²"],0,"π × 10² ≈ 314 mm²."],
  ["Why are school cultures incubated at no more than about 25 °C?",["To reduce the chance of growing microbes that cause human disease","Because bacteria die above 25 °C","To make agar melt","Because it is faster"],0,"Human pathogens grow best near body temperature."]]});

nxDeep("bi-microbes-immunity/l2",{
 sec:[["How vaccination began",[
  "Long before anyone knew about germs, people in China, India and the Ottoman Empire practised <b>variolation</b>: deliberately infecting healthy people with material from mild smallpox cases, which usually caused a milder illness and lifelong protection. Lady Mary Wortley Montagu promoted it in England in the 1720s.",
  "In 1796 the English doctor <b>Edward Jenner</b> tested a safer idea. Milkmaids who had caught cowpox, a mild disease, seemed protected from smallpox. Jenner infected a boy with cowpox and later exposed him to smallpox; he didn't fall ill. The word <b>vaccine</b> comes from the Latin <i>vacca</i>, “cow”.",
  "Today's vaccines include inactivated pathogens, weakened live pathogens, purified proteins and <b>mRNA vaccines</b>, which give cells temporary instructions to make one harmless viral protein. Katalin Karikó and Drew Weissman won the 2023 Nobel Prize for the research that made mRNA vaccines possible."]],
 ["When the immune system goes wrong",[
  nxTab(["Problem","What happens","Examples"],[["Allergy","The immune system overreacts to a harmless substance; antibodies trigger the release of histamine","Hay fever, peanut allergy; severe cases cause anaphylaxis"],["Autoimmune disease","The immune system attacks the body's own cells","Type 1 diabetes, rheumatoid arthritis, multiple sclerosis"],["Immunodeficiency","The immune system is weakened","HIV infects and destroys helper T cells, causing AIDS if untreated"]],"Immune disorders"),
  "Modern treatment has transformed HIV: with effective antiretroviral therapy, people with HIV can live long, healthy lives, and those with an undetectable viral load do not transmit the virus sexually.",
  nxKey("A healthy immune system is a balance: strong enough to fight pathogens, controlled enough not to attack harmless substances or the body itself.")]]],
 sum:["Innate defences are fast and general; adaptive defences (lymphocytes, antibodies) are specific and form memory.",
  "Vaccines train memory cells safely; herd immunity protects those who can't be vaccinated.",
  "Variolation preceded Jenner's 1796 cowpox vaccine; mRNA vaccines are a modern breakthrough (Nobel 2023).",
  "Allergies are overreactions, autoimmune diseases attack the self, immunodeficiency weakens defences.",
  "HIV destroys helper T cells, but modern treatment allows long, healthy lives."],
 think:["Why did variolation carry more risk than Jenner's vaccine?","Why might a person with an autoimmune disease be treated with drugs that suppress the immune system?"],
 qs:[["Where does the word “vaccine” come from?",["Latin vacca, meaning cow","The name of Jenner's assistant","A type of virus","Greek for ‘protection’"],0,"Jenner used cowpox."],
  ["Which cells does HIV mainly attack?",["Helper T cells","Red blood cells","Platelets","Nerve cells"],0,"Losing helper T cells weakens the whole immune response."]]});

nxDeep("bi-microbes-immunity/l3",{
 sec:[["Blood and blood vessels",[
  nxTab(["Vessel","Structure","Job"],[["Arteries","Thick, muscular, elastic walls; narrow channel","Carry blood away from the heart at high pressure"],["Veins","Thinner walls, wide channel, valves","Return blood to the heart at low pressure; valves stop backflow"],["Capillaries","Walls one cell thick","Exchange substances with tissues"]],"Blood vessels"),
  nxTab(["Component","Role"],[["Red blood cells","Carry oxygen using haemoglobin"],["White blood cells","Defend against infection"],["Platelets","Help blood clot at wounds"],["Plasma","Carries dissolved nutrients, hormones, CO₂, urea and heat"]],"What blood is made of"),
  "Blood pressure is written as two numbers, such as <b>120/80 mmHg</b>: the higher pressure when the heart contracts, and the lower pressure when it relaxes. Long-term high blood pressure strains the heart and blood vessels."]],
 ["Non-communicable diseases and lifestyle",[
  "Diseases that aren't passed between people — <b>non-communicable diseases</b> such as heart disease, stroke, type 2 diabetes, many cancers and chronic lung disease — cause about three-quarters of all deaths worldwide, according to the World Health Organization.",
  "Many share the same <b>risk factors</b>: smoking, physical inactivity, unhealthy diet, harmful use of alcohol and air pollution. A risk factor raises the chance of disease without guaranteeing it, and genes and environment also matter.",
  nxEg("How one habit affects several systems","Regular exercise: strengthens the heart (circulatory system), improves lung capacity and fitness (respiratory system), helps muscles take up glucose (lowering type 2 diabetes risk), helps control weight and blood pressure, and improves mood and sleep.<br>This is why the World Health Organization recommends that adolescents do an average of at least 60 minutes of moderate-to-vigorous physical activity a day."),
  nxKey("The body's systems are connected, so a single healthy habit often benefits many of them at once.")]]],
 sum:["During exercise, nerves raise breathing and heart rate; cardiac output = heart rate × stroke volume.",
  "The heart is a double pump; the left ventricle's thicker wall pumps blood around the body.",
  "Arteries carry high-pressure blood away from the heart, veins return it with valves, capillaries exchange materials.",
  "Blood contains red cells, white cells, platelets and plasma; blood pressure is written like 120/80 mmHg.",
  "Non-communicable diseases cause about three-quarters of global deaths and share lifestyle risk factors."],
 think:["Why do veins need valves but arteries don't?","Which risk factor for non-communicable disease could you most easily reduce in your own life?"],
 qs:[["Which vessels have walls only one cell thick?",["Capillaries","Arteries","Veins","The aorta"],0,"Thin walls allow exchange with tissues."],
  ["What does the WHO recommend for adolescents' physical activity?",["An average of at least 60 minutes a day of moderate-to-vigorous activity","10 minutes a week","None during exam periods","Only competitive sports"],0,"That's the WHO guideline for ages 5–17."]]});
