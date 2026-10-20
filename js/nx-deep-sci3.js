/* =====================================================================
   AXIOM NEXUS — Physics, further chapters (part B)
   ===================================================================== */
nxDeep("ph-forces-energy/l2",{
 sec:[["Tension and pulleys",[
  "When objects are connected by a string, the string pulls on each of them with a <b>tension</b> force. For a light string over a frictionless pulley, the tension is the same on both sides.",
  nxEg("Two masses over a pulley","A 3 kg mass and a 2 kg mass hang on either side of a frictionless pulley.<br>The heavier side wins: net force on the system = (3 − 2) × 9.8 = 9.8 N, acting on a total mass of 5 kg.<br>Acceleration a = 9.8 ÷ 5 = <b>1.96 m/s²</b> (3 kg down, 2 kg up).<br>For the 2 kg mass: T − 2 × 9.8 = 2 × 1.96 → T = 19.6 + 3.92 ≈ <b>23.5 N</b>.<br>Check with the 3 kg mass: 3 × 9.8 − T = 3 × 1.96 → T = 29.4 − 5.88 ≈ 23.5 N ✓")]],
 ["Friction in the real world",[
  nxTab(["Surfaces","Typical coefficient of friction (approx.)"],[["Rubber tyre on dry asphalt","0.7–0.9"],["Rubber tyre on wet asphalt","0.4–0.6"],["Wood on wood","0.25–0.5"],["Steel on ice (skate)","about 0.01–0.03"],["PTFE (non-stick coating) on PTFE","about 0.04"]],"Approximate friction coefficients — real values vary with conditions"),
  "Static friction (before sliding starts) is usually a little larger than kinetic friction (once sliding). That's why <b>anti-lock brakes (ABS)</b> help: they stop the wheels locking and skidding, keeping the tyres gripping with static friction, which shortens stopping distances on many surfaces and lets the driver keep steering.",
  nxMyth("“Friction is always bad.” Without friction you couldn't walk, drive, hold a pencil or tie a knot. Engineers increase friction where it helps (tyre treads, shoe soles) and reduce it where it wastes energy (bearings, lubricants).")]]],
 sum:["Resolve weight on a slope into m·g·sin θ (down the slope) and m·g·cos θ (into the slope); N = m·g·cos θ.",
  "On a frictionless slope a = g·sin θ; friction (up to μN) can hold a block still.",
  "A light string over a frictionless pulley has equal tension on both sides; solve each mass with F = ma.",
  "Friction coefficients depend on the surfaces and conditions; static friction exceeds kinetic friction.",
  "ABS keeps tyres rolling with static friction for shorter stops and steering control."],
 think:["Draw a free-body diagram for a person standing on an escalator moving at constant speed.","Why do racing cars use very wide, smooth tyres in dry weather but treaded tyres in rain?"],
 qs:[["A 4 kg and a 1 kg mass hang over a frictionless pulley. What is the acceleration? (g = 9.8 m/s²)",["5.88 m/s²","9.8 m/s²","2.45 m/s²","3.92 m/s²"],0,"a = (4 − 1) × 9.8 ÷ 5 = 5.88 m/s²."],
  ["Why do anti-lock brakes shorten stopping distances on many roads?",["They keep tyres gripping with static friction instead of skidding","They make the car lighter","They remove all friction","They increase the car's speed"],0,"Static friction is usually larger than kinetic friction."]]});

nxDeep("ph-forces-energy/l3",{
 sec:[["Work when force and motion point different ways",[
  nxF("W = F × d × cos θ    (θ = angle between the force and the displacement)"),
  "Only the part of a force along the motion does work. If a force is <b>perpendicular</b> to the motion (θ = 90°, cos θ = 0), it does <b>no work</b> at all.",
  nxUl(["Carrying a bag across a flat room at constant speed: your upward force is perpendicular to the horizontal motion, so in physics terms it does no work on the bag (though your muscles still use energy).","A satellite in a circular orbit: gravity always points toward Earth's centre, at 90° to the motion, so it does no work and the satellite's speed stays constant.","Pulling a suitcase with the handle at 40°: only F cos 40° moves it forward."]),
  nxEg("Pulling a suitcase","You pull a suitcase 50 m with a force of 30 N along a handle angled at 40° to the ground.<br>W = 30 × 50 × cos 40° ≈ 30 × 50 × 0.766 ≈ <b>1,150 J</b>.<br>Pulling horizontally (θ = 0) the same force would do 1,500 J of work — the extra effort at an angle partly lifts the case instead of moving it.")]],
 ["Human power",[
  nxEg("Running up stairs","A 60 kg student climbs a 3.0 m flight of stairs in 4.0 s.<br>Work against gravity = mgh = 60 × 9.8 × 3.0 = <b>1,764 J</b>.<br>Power = 1,764 ÷ 4.0 ≈ <b>441 W</b> — more than half a horsepower (1 hp ≈ 746 W).<br>The same climb taking 8 s needs the same work but only half the power."),
  "A healthy adult can produce a few hundred watts for short bursts; trained cyclists can sustain a few hundred watts for an hour. That's why muscles alone could never replace engines for heavy work — a small car engine produces tens of thousands of watts.",
  nxKey("Work tells you how much energy is transferred; power tells you how fast. Sprinting and walking up the same stairs need the same work but very different power.")]]],
 sum:["The net work on an object equals its change in kinetic energy (work–energy theorem).",
  "Kinetic energy grows with v², so braking distance at the same force grows with v².",
  "W = F·d·cos θ; a force perpendicular to motion does no work.",
  "Power = work ÷ time = F·v; 1 hp ≈ 746 W.",
  "Human power is a few hundred watts; engines produce far more."],
 think:["Calculate your own power running up a flight of stairs at school.","Why doesn't gravity change the speed of a satellite in a circular orbit?"],
 qs:[["A 50 N force pulls a box 10 m along the floor at 60° to the horizontal. How much work is done?",["250 J","500 J","433 J","50 J"],0,"W = 50 × 10 × cos 60° = 50 × 10 × 0.5 = 250 J."],
  ["Two students climb the same stairs; one takes half the time. Compared with the slower one, the faster one…",["does the same work with twice the power","does twice the work","does half the work","uses the same power"],0,"Same mgh, half the time → double the power."]]});

nxDeep("ph-momentum-waves/l1",{
 sec:[["Conservation of momentum in collisions",[
  "In a collision with no outside forces, the <b>total momentum before equals the total momentum after</b>. Kinetic energy, however, is usually not conserved: some becomes heat, sound and deformation. Collisions where kinetic energy is conserved are called <b>elastic</b>; those where it isn't are <b>inelastic</b>, and the most extreme case — objects sticking together — is <b>perfectly inelastic</b>.",
  nxEg("Two cars locking together","A 1,000 kg car at 10 m/s hits a stationary 1,500 kg car, and they move off together.<br>Momentum before = 1,000 × 10 + 1,500 × 0 = 10,000 kg·m/s.<br>After: (1,000 + 1,500) × v = 10,000 → v = <b>4 m/s</b>.<br>Kinetic energy before = ½ × 1,000 × 10² = 50,000 J; after = ½ × 2,500 × 4² = 20,000 J.<br><b>30,000 J</b> became heat, sound and crumpled metal — which is exactly what crumple zones are designed to absorb.")]],
 ["Explosions and recoil",[
  "If a system starts at rest, its total momentum is zero — so after an “explosion” (any push apart), the momenta of the pieces must add up to zero: they move in opposite directions, and lighter pieces move faster.",
  nxEg("Skaters pushing apart","A 50 kg skater and a 70 kg skater stand still on ice and push each other apart. The 70 kg skater moves off at 2.0 m/s.<br>Total momentum = 0, so 50 × v = 70 × 2.0 → v = <b>2.8 m/s</b> in the opposite direction.<br>The lighter skater moves faster, but both have the same size of momentum (140 kg·m/s)."),
  nxLife("A cannon recoils when it fires, and a garden hose pushes back when water rushes out. Jet engines and rockets use the same principle continuously, throwing mass backward to move forward.")]]],
 sum:["Impulse F·Δt equals the change in momentum; longer stopping times mean smaller forces.",
  "Crumple zones, airbags and helmets work by increasing collision time.",
  "In collisions, momentum is conserved; kinetic energy is conserved only in elastic collisions.",
  "Objects that stick together share one final velocity: total momentum ÷ total mass.",
  "In explosions from rest, momenta are equal and opposite; lighter pieces move faster."],
 think:["Why does a gun with a heavier body recoil more gently?","Design an egg-drop container using the idea of impulse."],
 qs:[["A 2 kg ball at 3 m/s sticks to a stationary 4 kg ball. What is their speed afterwards?",["1 m/s","1.5 m/s","3 m/s","0.5 m/s"],0,"Momentum 6 kg·m/s shared by 6 kg → 1 m/s."],
  ["In a perfectly inelastic collision, which quantity is conserved?",["Total momentum","Total kinetic energy","Each object's speed","Nothing"],0,"Momentum is conserved; kinetic energy is not."]]});

nxDeep("ph-momentum-waves/l2",{
 sec:[["Transverse and longitudinal waves",[
  nxTab(["","Transverse","Longitudinal"],[["Vibration","At right angles to the direction of travel","Along the direction of travel"],["Examples","Light and all EM waves, ripples on water, waves on a string, seismic S-waves","Sound, seismic P-waves, compressions in a spring"],["Features","Crests and troughs","Compressions and rarefactions"],["Can be polarised?","Yes","No"]],"Two kinds of wave"),
  "Earthquakes produce both kinds. <b>P-waves</b> (longitudinal) travel faster and arrive first; <b>S-waves</b> (transverse) arrive later and can't travel through liquids. Seismometers around the world record an “S-wave shadow” on the far side of Earth from a large earthquake — key evidence that Earth's <b>outer core is liquid</b>."]],
 ["Diffraction: waves bending around obstacles",[
  "When a wave passes through a gap or around an obstacle, it spreads out — <b>diffraction</b>. The effect is strongest when the gap is about the same size as the wavelength.",
  "That explains an everyday puzzle: you can hear someone around a corner but can't see them. Sound waves have wavelengths from centimetres to metres, similar to doorways, so they diffract strongly. Visible light has wavelengths of about half a millionth of a metre, so it barely bends around a doorway.",
  nxEg("Radio reception","Long-wave radio (wavelengths of about 1,500 m) diffracts around hills and buildings and can be received behind them. FM radio and TV signals (wavelengths of a few metres or less) diffract much less, so they need a clearer line of sight to the transmitter."),
  nxKey("Interference and diffraction are signatures of waves. Whenever scientists see them — with light, electrons or even molecules — they know wave behaviour is involved.")]]],
 sum:["Waves superpose: constructive interference adds, destructive interference cancels.",
  "Standing waves form fixed nodes and antinodes; a string's lowest note has λ = 2L.",
  "The Doppler effect raises pitch when a source approaches and lowers it as it recedes; redshift reveals the expanding universe.",
  "Transverse waves vibrate across the direction of travel, longitudinal waves along it; S-waves can't cross liquids.",
  "Diffraction is strongest when a gap matches the wavelength — why sound bends around corners and light hardly does."],
 think:["How could seismic waves tell us the size of Earth's liquid core?","Why can you hear music from a room down the corridor but not see the band?"],
 qs:[["Which wave cannot travel through Earth's liquid outer core?",["S-waves","P-waves","Sound waves in air","Radio waves"],0,"Transverse S-waves can't travel through liquids."],
  ["Diffraction through a gap is greatest when the gap is…",["about the same size as the wavelength","much larger than the wavelength","zero","perfectly circular"],0,"Matching sizes produce the most spreading."]]});

nxDeep("ph-momentum-waves/l3",{
 sec:[["What determines resistance?",[
  "A wire's resistance depends on its <b>length</b> (longer → more resistance), its <b>cross-sectional area</b> (thicker → less resistance), its <b>material</b> (copper is low, nichrome is high) and its <b>temperature</b> (most metals resist more when hot).",
  nxTab(["Component","I–V behaviour","Use"],[["Fixed resistor","Straight line through the origin (ohmic): constant R","Controlling current"],["Filament lamp","Curve: resistance rises as the filament heats up","Old-style lighting"],["Diode","Current flows easily in one direction only","Protecting circuits, converting AC to DC"],["Thermistor (NTC)","Resistance falls as temperature rises","Thermostats, fire alarms"],["Light-dependent resistor (LDR)","Resistance falls as light increases","Automatic street lights"]],"Components and their I–V behaviour")]],
 ["Electrical safety at home",[
  "Mains electricity in Uzbekistan is about <b>220 V</b> at 50 Hz (230 V in the UK and much of Europe). A household cable usually has three wires: <b>live</b> (carries the alternating voltage), <b>neutral</b> (completes the circuit) and <b>earth</b> (a safety wire).",
  "If a fault makes the metal case of an appliance live, the earth wire gives the current an easy path to the ground. The large current blows the fuse or trips the circuit breaker, cutting the power before anyone touches the case. A <b>residual current device (RCD)</b> goes further: it compares current in the live and neutral wires and switches off within a fraction of a second if they differ — for example, because current is flowing through a person.",
  nxEg("Why water and electricity don't mix","Dry skin may have a resistance of around 100,000 Ω; wet skin can drop to around 1,000 Ω.<br>At 220 V: dry, I = 220 ÷ 100,000 ≈ 2 mA (a tingle); wet, I = 220 ÷ 1,000 = 220 mA — potentially fatal.<br>That's why bathrooms have special wiring rules and why you should never touch switches with wet hands."),
  nxMyth("“It's the voltage that kills, not the current.” It's the current through the body that causes harm — but voltage is what drives that current, so high voltage combined with low resistance is the danger.")]]],
 sum:["Series resistances add; parallel combinations have a lower total (1/R = 1/R₁ + 1/R₂).",
  "P = VI = I²R = V²/R; high-voltage transmission cuts I²R losses; fuses protect cables.",
  "Resistance depends on length, thickness, material and temperature; components have characteristic I–V graphs.",
  "Live, neutral and earth wires, fuses, breakers and RCDs keep household circuits safe.",
  "Wet skin lowers body resistance dramatically, so current — and danger — rise."],
 think:["Why does a filament lamp's resistance increase as it heats up?","Which component would you use to make a light turn on automatically at dusk?"],
 qs:[["Doubling the length of a wire (same material and thickness) does what to its resistance?",["Doubles it","Halves it","Leaves it unchanged","Quadruples it"],0,"Resistance is proportional to length."],
  ["What does an RCD detect?",["A difference between the current in the live and neutral wires","High temperature","Low voltage","Loud noise"],0,"A difference means current is leaking somewhere, possibly through a person."]]});

nxDeep("ph-thermal-fields/l1",{
 sec:[["Particles in motion: the kinetic model",[
  "The <b>kinetic theory</b> pictures matter as particles in constant random motion. Temperature measures their <b>average kinetic energy</b>. Cool a gas and the particles slow down; at <b>absolute zero</b> — 0 kelvin, or −273.15 °C — they would have the minimum possible energy. Kelvin temperatures are therefore the natural scale for physics: T(K) = T(°C) + 273.",
  "Gas <b>pressure</b> comes from particles colliding with the walls of their container. More collisions, or harder collisions, mean more pressure:",
  nxUl(["<b>Squeeze a gas</b> at constant temperature: same particles in less space → more frequent collisions → higher pressure. For a fixed amount of gas, <b>p × V = constant</b> (Boyle's law).","<b>Heat a gas</b> in a sealed container: faster particles hit harder and more often → pressure rises in proportion to the kelvin temperature. That's why aerosol cans warn you not to heat them."]),
  nxEg("Heating a sealed container","A sealed container of gas is at 200 kPa and 27 °C (300 K). It's heated to 177 °C (450 K).<br>At constant volume, p ∝ T: p = 200 × (450 ÷ 300) = <b>300 kPa</b>.<br>Note: you must use kelvin. Using °C would wrongly give 200 × (177 ÷ 27) ≈ 1,311 kPa.")]],
 ["The laws of thermodynamics",[
  "The <b>first law of thermodynamics</b> is conservation of energy applied to heat: the change in a system's internal energy equals the heat added to it minus the work it does. A gas that is heated can either get hotter or expand and push a piston — or both. That is the principle of every heat engine, from steam engines to car engines.",
  "The <b>second law</b> says heat flows naturally from hot to cold, never the reverse on its own, and that no heat engine can turn all its heat into work: some must always be released to a cooler place. A refrigerator can move heat from cold to hot, but only by using energy — which is why the back of a fridge is warm.",
  nxKey("Energy is always conserved (first law), but it tends to spread out and become less useful (second law). That's why efficiency is always below 100%.")]]],
 sum:["Q = mcΔT; water's high specific heat (about 4,200 J/kg·°C) moderates climates.",
  "During changes of state, energy goes into breaking bonds (latent heat) and temperature stays constant.",
  "Heat moves by conduction, convection and radiation; a vacuum flask blocks all three.",
  "Temperature measures average particle kinetic energy; absolute zero is 0 K = −273.15 °C; gas pressure comes from collisions.",
  "First law: energy is conserved; second law: heat flows hot to cold and no engine is 100% efficient."],
 think:["Why do car tyres look slightly flatter on a cold morning?","Explain, using the second law, why a fridge with its door open would heat the kitchen."],
 qs:[["A sealed gas at 300 K and 100 kPa is heated to 600 K. What is the new pressure?",["200 kPa","100 kPa","50 kPa","600 kPa"],0,"p ∝ T at constant volume: doubling T doubles p."],
  ["What is 0 °C in kelvin (to the nearest whole number)?",["273 K","0 K","−273 K","100 K"],0,"T(K) = T(°C) + 273."]]});

nxDeep("ph-thermal-fields/l2",{
 sec:[["Magnetic fields and the motor effect",[
  "Magnetic field lines run from a magnet's north pole to its south pole; where the lines are closer, the field is stronger. An electric current also creates a magnetic field: circles around a straight wire, and a pattern like a bar magnet's around a coil. Wrapping the coil around an iron core makes a strong <b>electromagnet</b> that can be switched on and off — used in scrapyard cranes, door locks and MRI scanners.",
  "A current-carrying wire in a magnetic field feels a force — the <b>motor effect</b>. Its size is <b>F = B × I × L</b> (field strength × current × length of wire in the field), and its direction is given by <b>Fleming's left-hand rule</b>: First finger = Field, seCond finger = Current, thuMb = Motion. In an electric motor, forces on opposite sides of a coil push in opposite directions, turning it; a device called a commutator reverses the current every half-turn so the coil keeps spinning.",
  nxEg("Force on a wire","A wire carrying 2.0 A lies at right angles across a magnetic field of 0.5 T, with 0.10 m of wire in the field.<br>F = B × I × L = 0.5 × 2.0 × 0.10 = <b>0.1 N</b> — small, but a motor uses many turns of wire to multiply it.")]],
 ["Why power lines use such high voltages",[
  nxEg("Comparing transmission voltages","A power station sends 1 MW (1,000,000 W) through cables with a total resistance of 10 Ω.<br><b>At 10 kV</b>: I = P ÷ V = 1,000,000 ÷ 10,000 = 100 A. Power lost as heat = I²R = 100² × 10 = <b>100,000 W</b> — 10% wasted.<br><b>At 400 kV</b>: I = 1,000,000 ÷ 400,000 = 2.5 A. Power lost = 2.5² × 10 = <b>62.5 W</b> — almost nothing.<br>Raising the voltage 40 times cut the current 40 times and the losses 1,600 times (40²)."),
  "This is why transformers are so important: step-up transformers raise the voltage for long-distance transmission, and step-down transformers lower it again for safe use in homes. And transformers need alternating current — one of the main reasons the world's grids use AC.",
  nxKey("Losses depend on the square of the current, so halving the current cuts losses to a quarter. High voltage means low current.")]]],
 sum:["A changing magnetic field induces a voltage (Faraday, 1831); generators and transformers depend on it.",
  "Transformers need AC; Vₛ ÷ Vₚ = Nₛ ÷ Nₚ.",
  "Currents create magnetic fields; electromagnets can be switched on and off.",
  "The motor effect: F = BIL, direction by Fleming's left-hand rule; motors use a commutator.",
  "High-voltage transmission lowers current and cuts I²R losses dramatically."],
 think:["How is a generator like a motor running in reverse?","Why couldn't a country's grid run efficiently on low-voltage direct current from distant power stations?"],
 qs:[["Transmission voltage is increased 10 times for the same power. Cable losses become…",["100 times smaller","10 times smaller","10 times larger","unchanged"],0,"Current falls 10×; losses ∝ I², so 100× smaller."],
  ["In Fleming's left-hand rule, what does the thumb represent?",["Motion (force)","Field","Current","Voltage"],0,"thuMb = Motion."]]});

nxDeep("ph-thermal-fields/l3",{
 sec:[["Snell's law",[
  nxF("n₁ × sin θ₁ = n₂ × sin θ₂"),
  "Angles are measured from the <b>normal</b> — the line at right angles to the surface.",
  nxEg("Light entering glass","Light in air (n = 1.00) hits glass (n = 1.50) at 45° to the normal.<br>sin θ₂ = (1.00 × sin 45°) ÷ 1.50 = 0.707 ÷ 1.50 ≈ 0.471 → θ₂ ≈ <b>28°</b>. The ray bends toward the normal.<br><b>Critical angle</b> for light leaving this glass: sin C = 1 ÷ 1.50 → C ≈ <b>41.8°</b>. Above that angle, light is totally internally reflected.")]],
 ["Lenses and the eye",[
  "A <b>converging</b> (convex) lens bends parallel rays to meet at its <b>focal point</b>; a <b>diverging</b> (concave) lens spreads them out as if they came from a focal point. The <b>power</b> of a lens in dioptres is 1 ÷ focal length in metres, so a lens with f = 0.25 m has a power of +4 D (diverging lenses have negative power).",
  "Your eye works like a camera: the cornea and lens focus light into a real, upside-down image on the retina, and the brain turns it the right way up. Muscles change the lens's shape to focus on near or far objects.",
  nxTab(["Condition","What happens","Correction"],[["Short sight (myopia)","Distant objects focus in front of the retina","Diverging lens"],["Long sight (hyperopia)","Near objects focus behind the retina","Converging lens"],["Presbyopia (with age)","The lens stiffens and can't focus on near objects","Reading glasses (converging)"]],"Correcting vision"),
  nxLife("Myopia has become much more common worldwide. Research suggests that spending more time outdoors in daylight during childhood is associated with a lower risk of developing it.")]]],
 sum:["Refractive index n = c ÷ v; light bends toward the normal when it slows down.",
  "Snell's law: n₁ sin θ₁ = n₂ sin θ₂; the critical angle satisfies sin C = 1 ÷ n.",
  "Total internal reflection traps light in optical fibres; Young's double slits showed light's wave nature.",
  "Converging lenses focus light; power (dioptres) = 1 ÷ focal length (m).",
  "Short sight is corrected with diverging lenses, long sight with converging lenses."],
 think:["Why do diamonds sparkle more than glass cut in the same shape?","A lens has a power of −2 D. What kind of lens is it, and what is its focal length?"],
 qs:[["What is the critical angle for a material with n = 2.0?",["30°","60°","45°","90°"],0,"sin C = 1 ÷ 2 = 0.5, so C = 30°."],
  ["Which lens corrects short sight?",["A diverging lens","A converging lens","A prism","A mirror"],0,"It spreads light so distant images move back onto the retina."]]});
