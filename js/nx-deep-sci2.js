/* =====================================================================
   AXIOM NEXUS — Physics, further chapters (part A)
   Adds sections, summaries and checks to the physics deep dives.
   g = 9.8 m/s² unless stated; air resistance ignored unless stated.
   ===================================================================== */
nxDeep("ph-motion/l1",{
 sec:[["Reading a whole journey from a graph",[
  "A velocity–time graph tells the complete story of a journey: the <b>slope</b> of each section is the acceleration, and the <b>area</b> under each section is the distance travelled in that time.",
  nxTab(["Shape on a v–t graph","Meaning"],[["Horizontal line above the axis","Constant velocity"],["Straight line sloping up","Constant (uniform) acceleration"],["Straight line sloping down","Constant deceleration"],["Line on the time axis","At rest"],["Curve getting steeper","Acceleration increasing"]],"Reading v–t graphs"),
  nxEg("A bus between two stops","A bus speeds up evenly from rest to 12 m/s in 10 s, travels at 12 m/s for 30 s, then slows evenly to rest in 10 s.<br>Phase 1 (triangle): ½ × 10 × 12 = 60 m; acceleration = 12 ÷ 10 = 1.2 m/s².<br>Phase 2 (rectangle): 30 × 12 = 360 m.<br>Phase 3 (triangle): ½ × 10 × 12 = 60 m; acceleration = −1.2 m/s².<br>Total distance = <b>480 m</b> in 50 s, so the average speed is 480 ÷ 50 = <b>9.6 m/s</b> — less than the top speed, because of the starting and stopping.")]],
 ["How we came to understand motion",[
  "For almost two thousand years, most scholars followed <b>Aristotle</b>, who taught that heavier objects fall faster and that a moving object naturally comes to rest unless something keeps pushing it. Everyday experience seemed to agree: a stone falls faster than a leaf, and a cart stops when the horse stops pulling.",
  "In the early 1600s <b>Galileo Galilei</b> tested motion carefully. Falling objects were too fast to time, so he rolled balls down gentle ramps, “diluting” gravity. He found that the distances covered in successive equal time intervals increased in the ratio <b>1 : 3 : 5 : 7…</b> — so the total distance grows with the <b>square</b> of the time. (The famous story of dropping balls from the Leaning Tower of Pisa may never have happened, but his ramp experiments did.)",
  "Galileo also realised that friction and air resistance hide the true behaviour: without them, a moving object would keep moving. <b>Isaac Newton</b> built on this to state his laws of motion in 1687.",
  nxKey("Galileo's breakthrough was methodological: slow the phenomenon down so it can be measured, and think about what would happen if disturbing factors such as friction were removed.")]]],
 sum:["The SUVAT equations link u, v, a, t and s when acceleration is constant; choose the one with the three quantities you know.",
  "Free fall near Earth: a ≈ 9.8 m/s² downward for every object, if air resistance is negligible.",
  "Braking distance grows with the square of speed, which makes small speed increases dangerous.",
  "On a v–t graph, slope = acceleration and area = distance; average speed = total distance ÷ total time.",
  "Galileo's ramp experiments showed distance ∝ time², overturning Aristotle's ideas about motion."],
 think:["Sketch the v–t graph of your journey to school. Where are the accelerations?","Why did slowing the motion down with ramps make Galileo's measurements possible?"],
 qs:[["A car accelerates evenly from rest to 20 m/s in 8 s. How far does it travel in that time?",["80 m","160 m","40 m","20 m"],0,"Area of the triangle: ½ × 8 × 20 = 80 m."],
  ["In Galileo's ramp experiments, distances in successive equal times were in the ratio 1 : 3 : 5. What is the total distance after three intervals, in those units?",["9","5","15","6"],0,"1 + 3 + 5 = 9 = 3² — distance grows with time squared."]]});

nxDeep("ph-motion/l2",{
 sec:[["Third-law pairs in everyday life",[
  "Newton's third law explains how anything moves at all. You can't push yourself forward — you push something else backward, and it pushes you forward:",
  nxTab(["Situation","You push…","…and it pushes you"],[["Walking","the ground backward (through friction)","forward"],["Swimming","water backward","forward"],["Jumping","the floor down","up"],["Rowing a boat","water backward with the oar","the boat forward"]],"Action and reaction"),
  "The two forces of a pair always act on <b>different objects</b>, so they never cancel each other. A famous puzzle: if a horse pulls a cart and the cart pulls back equally hard, how does anything move? Look at each object separately. The cart moves forward if the horse's pull on it is greater than the friction on the cart. The horse moves forward if the ground's forward push on its hooves is greater than the cart's backward pull. Each object obeys F = ma on its own."]],
 ["Apparent weight in a lift",[
  "Bathroom scales measure the <b>normal force</b> pushing up on you, not gravity directly. In an accelerating lift that force changes, so the scale reading changes too.",
  nxEg("Scales in a lift","A 50 kg student stands on scales in a lift. Up is positive; N − mg = ma.<br><b>At rest or constant speed</b> (a = 0): N = 50 × 9.8 = 490 N. The scale reads 50 kg.<br><b>Accelerating upward</b> at 2 m/s²: N = 50 × (9.8 + 2) = 590 N. The scale reads about 60 kg — you feel heavier.<br><b>Accelerating downward</b> at 2 m/s²: N = 50 × (9.8 − 2) = 390 N. The scale reads about 40 kg — you feel lighter.<br><b>Free fall</b> (cable snapped, a = −9.8 m/s²): N = 0. The scale reads zero — the same “weightlessness” astronauts feel in orbit."),
  "A newton is defined by the second law: <b>1 N is the force that gives a 1 kg mass an acceleration of 1 m/s²</b>. For scale, the weight of a 100 g apple is about 1 N, and a person's weight is several hundred newtons.",
  nxMyth("“In a lift that's moving upward, you always feel heavier.” You only feel heavier while the lift <i>accelerates</i> upward. Moving upward at a constant speed, the scale reads your normal weight.")]]],
 sum:["Weight W = mg; mass stays the same everywhere, weight depends on gravity.",
  "Friction and drag oppose motion; terminal velocity is reached when drag equals weight.",
  "Third-law pairs act on different objects, so they never cancel; you move by pushing something else.",
  "Scales measure the normal force: more when accelerating upward, less when accelerating downward, zero in free fall.",
  "1 N gives 1 kg an acceleration of 1 m/s²."],
 think:["Explain, using third-law pairs, why it is hard to walk on ice.","Why do astronauts in the International Space Station float, even though gravity there is about 90% of that on the ground?"],
 qs:[["A 60 kg person is in a lift accelerating upward at 1 m/s². What force does the floor exert?",["648 N","588 N","528 N","60 N"],0,"N = m(g + a) = 60 × 10.8 = 648 N."],
  ["Why don't the two forces of a third-law pair cancel out?",["They act on different objects","They are different sizes","One is always friction","They act at different times"],0,"Forces can only cancel if they act on the same object."]]});

nxDeep("ph-energy/l1",{
 sec:[["Calculating energy changes",[
  nxF("Gravitational potential energy: Eₚ = m·g·h<br>Kinetic energy: Eₖ = ½·m·v²"),
  "When an object falls without air resistance, the potential energy it loses becomes kinetic energy. Setting m·g·h = ½·m·v² gives a neat result: <b>v = √(2gh)</b>. The mass cancels — which is another way of seeing why heavy and light objects fall together.",
  nxEg("A dropped ball","A 0.5 kg ball falls from a height of 5 m.<br>Eₚ lost = 0.5 × 9.8 × 5 = <b>24.5 J</b>.<br>Just before landing, Eₖ = 24.5 J, so ½ × 0.5 × v² = 24.5 → v² = 98 → v ≈ <b>9.9 m/s</b>.<br>Check with v = √(2gh) = √(2 × 9.8 × 5) = √98 ≈ 9.9 m/s ✓"),
  nxEg("A roller coaster with friction","A 500 kg car starts at rest at the top of a 20 m hill. At the bottom it is moving at 18 m/s. How much energy was transferred by friction and air resistance?<br>Eₚ at top = 500 × 9.8 × 20 = 98,000 J.<br>Eₖ at bottom = ½ × 500 × 18² = 81,000 J.<br>Energy “lost” (to heat and sound) = 98,000 − 81,000 = <b>17,000 J</b> — about 17% of the starting energy.")]],
 ["Where our energy comes from",[
  nxTab(["Resource","Renewable?","Advantages","Disadvantages"],[
   ["Fossil fuels (coal, oil, natural gas)","No","Reliable, energy-dense, existing infrastructure","CO₂ emissions and air pollution; will run out"],
   ["Nuclear","No (uranium is finite)","Very low CO₂; large steady output","Radioactive waste; high building costs; accident risk"],
   ["Hydroelectric","Yes","Reliable and controllable","Floods valleys; affects rivers and ecosystems"],
   ["Solar","Yes","No fuel cost; panels getting cheaper","Only works in daylight; needs storage"],
   ["Wind","Yes","No fuel cost; low emissions","Variable output; visual and noise concerns"],
   ["Geothermal","Yes","Steady output","Only practical in suitable geological areas"]],"Energy resources compared"),
  "Uzbekistan generates most of its electricity from natural gas, with hydropower from mountain rivers and a fast-growing share of solar power, helped by its many sunny days. Every country's energy mix balances cost, reliability, emissions and local resources.",
  nxKey("No energy source is perfect. Comparing them means weighing several factors at once — a good example of how physics feeds into real decisions.")]]],
 sum:["Energy is transferred between stores and conserved; “wasted” energy usually ends up as heat in the surroundings.",
  "Efficiency = useful output ÷ total input; power = energy ÷ time; 1 kWh = 3.6 MJ.",
  "Eₚ = mgh and Eₖ = ½mv²; for a falling object, v = √(2gh), independent of mass.",
  "Real systems lose some energy to friction and air resistance.",
  "Energy resources differ in renewability, reliability, emissions and cost."],
 think:["How high would you need to drop something for it to reach 20 m/s (ignoring air resistance)?","Which energy resource would suit your region best? Give two reasons."],
 qs:[["From what height must an object fall (no air resistance) to reach about 14 m/s?",["About 10 m","About 20 m","About 5 m","About 1.4 m"],0,"h = v² ÷ 2g = 196 ÷ 19.6 = 10 m."],
  ["Which energy resource is renewable but has variable output?",["Wind","Coal","Nuclear","Natural gas"],0,"Wind is renewable but depends on the weather."]]});

nxDeep("ph-energy/l2",{
 sec:[["Sound in more depth",[
  "Sound travels at about <b>343 m/s</b> in air at 20 °C, roughly 1,500 m/s in water and about 5,000 m/s in steel. Its <b>pitch</b> depends on frequency and its <b>loudness</b> on amplitude. Humans typically hear from about <b>20 Hz to 20,000 Hz</b>, and the upper limit falls with age.",
  "Frequencies above human hearing are <b>ultrasound</b>. Doctors use it to image babies before birth and to examine organs: pulses reflect from boundaries between tissues, and the time of each echo shows how deep the boundary is. Bats and dolphins use the same principle — echolocation.",
  nxEg("Measuring distance with an echo","You clap facing a cliff and hear the echo 2.0 s later.<br>The sound travels to the cliff <b>and back</b>, so the one-way time is 1.0 s.<br>Distance = speed × time = 343 × 1.0 ≈ <b>343 m</b>.<br>Ships use the same method (sonar) to measure the depth of the sea.")]],
 ["Ohm's law and circuit calculations",[
  nxF("V = I × R    (voltage = current × resistance)"),
  "Voltage is measured in volts (V), current in amperes (A) and resistance in ohms (Ω). Combine Ohm's law with the series and parallel rules to analyse any simple circuit.",
  nxEg("Series","A 9 V battery is connected to 3 Ω and 6 Ω resistors in series.<br>Total resistance = 3 + 6 = 9 Ω, so current I = 9 ÷ 9 = <b>1 A</b> everywhere in the loop.<br>Voltage across 3 Ω = 1 × 3 = 3 V; across 6 Ω = 1 × 6 = 6 V. Check: 3 + 6 = 9 V ✓ — the battery's voltage is shared."),
  nxEg("Parallel","The same resistors are connected in parallel to the 9 V battery.<br>Each branch gets the full 9 V: current through 3 Ω = 9 ÷ 3 = 3 A; through 6 Ω = 9 ÷ 6 = 1.5 A.<br>Total current = 4.5 A, so total resistance = 9 ÷ 4.5 = <b>2 Ω</b> — less than either resistor alone."),
  nxMyth("“A battery pushes out a fixed current.” A battery provides a roughly fixed voltage; the current depends on the resistance of the circuit. Lower resistance means more current — which is why a short circuit can be dangerous.")]]],
 sum:["All electromagnetic waves travel at about 3 × 10⁸ m/s in a vacuum; shorter wavelength means higher frequency and more energy per photon.",
  "Sound is a mechanical longitudinal wave: about 343 m/s in air; humans hear roughly 20 Hz–20 kHz; ultrasound images the body.",
  "Echo distance = speed × (total time ÷ 2).",
  "V = IR; in series, current is shared and voltages add; in parallel, voltage is shared and currents add.",
  "Adding parallel branches lowers total resistance."],
 think:["Why does thunder arrive after lightning? How could you use the delay to estimate the distance of a storm?","Your phone charger runs at 5 V and draws 2 A. What is its power?"],
 qs:[["An echo returns 3 s after a shout. About how far away is the wall (sound at 343 m/s)?",["About 515 m","About 1,029 m","About 343 m","About 114 m"],0,"One way takes 1.5 s: 343 × 1.5 ≈ 515 m."],
  ["A 12 V battery drives current through a 4 Ω resistor. What is the current?",["3 A","48 A","0.33 A","16 A"],0,"I = V ÷ R = 12 ÷ 4 = 3 A."]]});

nxDeep("ph-measuring/l1",{
 sec:[["The SI system and significant figures",[
  "Scientists worldwide use the <b>International System of Units (SI)</b>, built on seven base units: the <b>metre</b> (length), <b>kilogram</b> (mass), <b>second</b> (time), <b>ampere</b> (electric current), <b>kelvin</b> (temperature), <b>mole</b> (amount of substance) and <b>candela</b> (luminous intensity). Since 2019, all seven are defined by fixed values of fundamental constants — the kilogram, for example, through the Planck constant, replacing a metal cylinder kept near Paris since 1889.",
  "<b>Significant figures</b> show how precisely a value is known. Non-zero digits are significant; zeros between them are significant (2.05 has 3); leading zeros are not (0.0042 has 2); trailing zeros after a decimal point are (3.50 has 3). Round final answers to the same number of significant figures as the least precise measurement used."]],
 ["Percentage uncertainty",[
  nxF("percentage uncertainty = (absolute uncertainty ÷ measured value) × 100%"),
  "When you multiply or divide measurements, a simple rule is to <b>add their percentage uncertainties</b> to estimate the uncertainty in the result.",
  nxEg("Speed with uncertainty","A trolley travels 2.00 ± 0.01 m in 4.0 ± 0.1 s.<br>Speed = 2.00 ÷ 4.0 = 0.50 m/s.<br>Percentage uncertainty in distance = 0.01 ÷ 2.00 × 100 = 0.5%.<br>Percentage uncertainty in time = 0.1 ÷ 4.0 × 100 = 2.5%.<br>Total ≈ 0.5 + 2.5 = 3% → 3% of 0.50 = 0.015 m/s.<br>Result: <b>0.50 ± 0.02 m/s</b>. The timing dominates the uncertainty, so improving the timing (for example with light gates) would help most."),
  nxKey("The largest percentage uncertainty tells you which measurement to improve first.")]]],
 sum:["Every measurement has an uncertainty; random errors scatter results, systematic errors shift them all one way.",
  "Repeat-and-average reduces random error; timing many oscillations reduces reaction-time error.",
  "The SI system has seven base units, all now defined by fundamental constants.",
  "Report answers to the significant figures justified by the least precise measurement.",
  "When multiplying or dividing, add percentage uncertainties; improve the largest one first."],
 think:["Which measurement in a school experiment you've done had the biggest uncertainty?","Why do you think scientists replaced a physical kilogram object with a definition based on a constant?"],
 qs:[["How many significant figures does 0.00560 have?",["3","2","5","6"],0,"Leading zeros don't count; the trailing zero after the decimal does: 5, 6, 0."],
  ["A length is 50.0 ± 0.5 cm. What is the percentage uncertainty?",["1%","0.5%","5%","10%"],0,"0.5 ÷ 50.0 × 100 = 1%."]]});

nxDeep("ph-measuring/l2",{
 sec:[["Splitting a vector into components",[
  "Any vector can be split into two perpendicular <b>components</b>, which is often easier than working with the angle directly:",
  nxF("horizontal component = F·cos θ        vertical component = F·sin θ"),
  nxEg("Pulling a sledge","You pull a sledge with a force of 50 N along a rope at 30° above the horizontal.<br>Horizontal component (moves the sledge forward) = 50 × cos 30° ≈ 50 × 0.866 ≈ <b>43.3 N</b>.<br>Vertical component (lifts it slightly) = 50 × sin 30° = 50 × 0.5 = <b>25 N</b>.<br>Only the horizontal part pulls the sledge along — which is why pulling at a lower angle is more efficient on flat ground, unless the lift reduces friction.")]],
 ["Relative velocity: crossing a river",[
  "A boat's actual velocity is the vector sum of its velocity through the water and the water's velocity. To cross a river straight across, a boat must aim partly <b>upstream</b>, so that the upstream part of its velocity cancels the current.",
  nxEg("Aiming upstream","A boat moves at 5 m/s through the water; the river flows at 3 m/s.<br>To go straight across, the upstream component must equal 3 m/s: 5 × sin θ = 3 → sin θ = 0.6 → θ ≈ <b>37°</b> upstream from straight across.<br>The remaining component carries the boat across: √(5² − 3²) = √16 = <b>4 m/s</b>.<br>Pilots do the same with wind, pointing the aircraft slightly into the wind so the ground track follows the planned route."),
  nxMyth("“If I aim straight across, I'll arrive straight across.” The current carries you downstream while you cross. Aiming straight across gets you across fastest, but you land downstream.")]]],
 sum:["Distance is total path length; displacement is the straight-line change in position, with direction.",
  "Add perpendicular vectors with Pythagoras and find direction with tan⁻¹.",
  "Resolve a vector into components: F cos θ and F sin θ.",
  "Actual velocity = velocity relative to the medium + velocity of the medium.",
  "To cross a current directly, aim upstream so the components cancel."],
 think:["A swimmer wants to cross a river in the shortest time. Should she aim straight across or upstream? What changes if she wants to land directly opposite?","Find an example of vector addition in a sport you play."],
 qs:[["A 100 N force acts at 60° above the horizontal. What is its horizontal component?",["50 N","86.6 N","100 N","60 N"],0,"100 × cos 60° = 100 × 0.5 = 50 N."],
  ["A plane flies north at 300 km/h relative to the air; the wind blows east at 40 km/h. Its ground track is…",["slightly east of north","exactly north","exactly east","south-east"],0,"The eastward wind adds an eastward component."]]});

nxDeep("ph-measuring/l3",{
 sec:[["Acceleration from a data table",[
  "Experiments often produce tables rather than graphs. You can calculate acceleration from the change in velocity between readings:",
  nxTab(["Time (s)","Velocity (m/s)","Change since last reading"],[["0","0.0","—"],["1","2.1","+2.1"],["2","4.0","+1.9"],["3","6.1","+2.1"],["4","7.9","+1.8"]],"A trolley rolling down a ramp"),
  nxEg("Analysing the table","The velocity rises by about 2 m/s every second, so the acceleration is roughly constant: a ≈ 2 m/s².<br>Better: use the whole run — (7.9 − 0.0) ÷ 4 ≈ <b>2.0 m/s²</b>. Using the first and last values reduces the effect of small reading errors.<br>Distance travelled ≈ area under the v–t graph ≈ ½ × 4 × 7.9 ≈ <b>15.8 m</b>.")]],
 ["How motion is measured in the lab",[
  nxTab(["Method","How it works","Strength"],[["Stopwatch","Start and stop by hand","Simple, but reaction time adds about 0.2 s of uncertainty"],["Light gate","A card of known length breaks a light beam; a timer records how long","Precise speeds at a point"],["Ticker tape","A vibrating arm marks dots on a moving tape at fixed intervals","Shows changing speed visually"],["Video analysis","Film the motion and step through frames with a ruler in view","Rich data from a phone camera"],["Motion sensor","Ultrasound pulses measure distance many times per second","Live graphs on a computer"]],"Measuring motion"),
  nxKey("Choose the method whose uncertainty is small compared with what you're measuring. Hand timing is fine for a 60-second run but poor for a 0.5-second fall.")]]],
 sum:["Average velocity is the slope between two points on a position–time graph; instantaneous velocity is the slope of the tangent.",
  "The area under a velocity–time graph is displacement, even when the line curves.",
  "From a data table, acceleration = change in velocity ÷ time; using the full range reduces reading errors.",
  "Light gates, ticker tape, video and motion sensors measure motion more precisely than hand timing.",
  "Draw a line of best fit through real data rather than joining the dots."],
 think:["Which measuring method would you choose to study a falling ball, and why?","How could you use your phone to measure the acceleration of a bicycle?"],
 qs:[["A trolley's velocity goes from 1.0 m/s to 7.0 m/s in 3.0 s. What is its average acceleration?",["2.0 m/s²","2.7 m/s²","6.0 m/s²","3.0 m/s²"],0,"(7.0 − 1.0) ÷ 3.0 = 2.0 m/s²."],
  ["Why are light gates better than hand timing for short, fast events?",["They avoid human reaction time","They are cheaper","They need no electricity","They measure mass too"],0,"Reaction time is about 0.2 s — huge compared with a short event."]]});

nxDeep("ph-forces-energy/l1",{
 sec:[["Newton's law of universal gravitation",[
  "Newton realised that the force pulling an apple to the ground and the force holding the Moon in orbit are the same thing. Every mass attracts every other mass:",
  nxF("F = G·m₁·m₂ ÷ r²        G ≈ 6.67 × 10⁻¹¹ N·m²/kg²"),
  "Because of the r² in the denominator, gravity follows an <b>inverse-square law</b>: double the distance and the force falls to a quarter; triple it and the force falls to a ninth. G is tiny, which is why you don't feel the pull of a nearby building — gravity only becomes noticeable when at least one mass is enormous, like a planet.",
  "The strength of gravity at a planet's surface is <b>g = G·M ÷ R²</b>. For Earth this gives about 9.8 m/s²; on the Moon about 1.6 m/s²; on Jupiter's cloud tops about 25 m/s².",
  nxEg("Gravity at the space station","The ISS orbits about 400 km above the surface. Earth's radius is about 6,370 km, so the station is 6,770 km from Earth's centre.<br>g at the ISS = 9.8 × (6,370 ÷ 6,770)² ≈ 9.8 × 0.885 ≈ <b>8.7 m/s²</b> — almost 90% of surface gravity.<br>Astronauts float not because gravity is missing but because they are in continuous free fall around Earth.")]],
 ["Kepler's laws: the patterns Newton explained",[
  "Decades before Newton, <b>Johannes Kepler</b> analysed the precise planetary observations of Tycho Brahe and found three laws (published 1609 and 1619):",
  nxOl(["Planets move in <b>ellipses</b>, with the Sun at one focus — not perfect circles.","A line from the Sun to a planet sweeps out <b>equal areas in equal times</b>, so planets move faster when closer to the Sun.","The square of a planet's orbital period is proportional to the cube of its average distance from the Sun: <b>T² ∝ r³</b>."]),
  "Newton showed in 1687 that all three laws follow from his law of gravitation and his laws of motion. One set of principles explained falling apples, tides, the Moon and the planets — one of the greatest unifications in science.",
  nxKey("Kepler found <i>how</i> planets move from data; Newton explained <i>why</i>. Science often advances this way: first the pattern, then the theory that explains it.")]]],
 sum:["Circular motion needs a centripetal force F = mv²/r, supplied by real forces such as friction, tension or gravity.",
  "An orbit is continuous free fall; astronauts feel weightless because they fall with their spacecraft.",
  "Newton's law of gravitation: F = Gm₁m₂/r², an inverse-square law; surface gravity g = GM/R².",
  "Kepler's three laws (ellipses, equal areas, T² ∝ r³) follow from Newton's gravity.",
  "Newton's laws work superbly at everyday scales but give way to relativity and quantum mechanics at extremes."],
 think:["If you could stand on a planet with twice Earth's mass and twice its radius, would you weigh more or less? Work it out.","Why does it make sense that planets move faster when they are closer to the Sun?"],
 qs:[["If the distance between two masses doubles, the gravitational force becomes…",["a quarter as strong","half as strong","twice as strong","unchanged"],0,"Inverse-square law: 1 ÷ 2² = ¼."],
  ["According to Kepler's second law, when is a planet fastest?",["When it is closest to the Sun","When it is farthest from the Sun","Always the same speed","Only in summer"],0,"Equal areas in equal times means faster when closer."]]});
