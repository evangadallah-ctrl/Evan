// Question bank — Quarter 4 (first option of each multiple-choice question is correct).
QB("work-energy-review", {
  mc: [
    ["Gravitational potential energy depends on…", ["mass, g and height", "speed only", "time", "color"], "PE = mgh.", "PE = mgh."],
    ["A 3 kg box is lifted 2 m. Its gain in PE is about…", ["58.8 J", "6 J", "29.4 J", "5 J"], "mgh.", "3 × 9.8 × 2 = 58.8 J."],
    ["A block slides down a rough ramp. Some of its energy becomes…", ["thermal energy", "mass", "momentum", "nothing"], "Friction heats things.", "Friction converts mechanical energy into thermal energy."],
    ["A 2 kg block starts at 5 m high and slides down with no friction. Its KE at the bottom is…", ["98 J", "10 J", "49 J", "196 J"], "All PE → KE.", "mgh = 2 × 9.8 × 5 = 98 J."],
    ["If 20 J is lost to friction in the slide above, the KE at the bottom is…", ["78 J", "98 J", "118 J", "20 J"], "98 − 20.", "KE = PE − W_friction = 78 J."],
    ["Mechanical energy is…", ["KE + PE", "KE − PE", "only KE", "only thermal energy"], "Sum.", "Mechanical energy = kinetic + potential."],
    ["Which does positive work on a cart rolling down a hill?", ["Gravity", "Friction", "Air resistance", "The normal force"], "Pulls it along.", "Gravity has a component along the motion."],
    ["The normal force on a sliding block does…", ["no work", "positive work", "negative work", "work equal to mgh"], "Perpendicular.", "N ⟂ motion → W = 0."],
    ["When you lift a book at constant speed, your work becomes…", ["gravitational potential energy", "kinetic energy", "thermal energy", "momentum"], "Height increases.", "Work → PE."],
    ["The total energy of a closed system…", ["stays constant", "always increases", "always decreases", "is zero"], "Conservation.", "Energy is conserved; it only changes form."]
  ],
  tf: [
    ["Energy can be created by a machine.", false, "Conservation.", "False."],
    ["Friction turns mechanical energy into thermal energy.", true, "Heat.", "True."],
    ["Potential energy depends on the height above a reference level.", true, "h.", "True."],
    ["With friction, a block at the bottom of a ramp has more KE than the PE it started with.", false, "Energy lost.", "False."],
    ["Work done by friction is usually negative.", true, "Opposes.", "True."],
    ["Lifting an object at constant speed increases its PE.", true, "Height.", "True."]
  ],
  fib: [
    ["Energy stored because of height is gravitational ___ energy.", ["potential"], "PE.", "Potential."],
    ["PE = m × g × ___.", ["h", "height"], "How high.", "Height."],
    ["Energy lost to friction usually becomes ___ energy.", ["thermal", "heat"], "Warm.", "Thermal."],
    ["KE + PE is called ___ energy.", ["mechanical"], "M-…", "Mechanical."]
  ],
  wr: [["A sled slides down a hill and stops at the bottom on flat snow. Describe the energy changes.", ["potential|pe", "kinetic|ke", "thermal|heat|friction"], 3, "PE → KE → ?", "At the top it has <b>potential energy</b>; going down PE becomes <b>kinetic energy</b>; on the flat snow <b>friction</b> turns the KE into <b>thermal energy</b> until it stops."]]
});

QB("energy-conservation", {
  mc: [
    ["The law of conservation of energy says energy…", ["cannot be created or destroyed, only transformed", "is always lost", "can be created by machines", "only exists as heat"], "Changes form.", "Energy is conserved."],
    ["A roller coaster is fastest at…", ["the lowest point", "the highest point", "the start", "halfway up a hill"], "Least PE → most KE.", "Lowest point → maximum KE."],
    ["Without friction, a pendulum at its highest point has…", ["maximum PE and zero KE", "maximum KE", "zero energy", "equal PE and KE always"], "Momentarily stopped.", "v = 0 at the top → all PE."],
    ["A ball dropped from 5 m (no air) hits the ground at about…", ["9.9 m/s", "49 m/s", "5 m/s", "98 m/s"], "v = √(2gh).", "√(2 × 9.8 × 5) ≈ 9.9 m/s."],
    ["The speed at the bottom of a frictionless drop depends on…", ["the height only", "the mass", "the shape of the path", "the color"], "v = √(2gh).", "Mass cancels; path shape doesn't matter."],
    ["A skater with 1000 J of total energy has 400 J of KE. Her PE is…", ["600 J", "1400 J", "400 J", "1000 J"], "E = KE + PE.", "1000 − 400 = 600 J."],
    ["Without friction, can a skater rise higher than the starting point?", ["No — they don't have enough energy", "Yes, always", "Only if heavy", "Only if light"], "Conservation.", "Max height = starting height."],
    ["When friction is present, the total mechanical energy…", ["decreases (becomes thermal energy)", "increases", "stays the same", "becomes mass"], "Losses.", "Mechanical energy decreases; total energy is still conserved."],
    ["Halfway down a frictionless drop, the object has…", ["half PE and half KE (of the total)", "all KE", "all PE", "no energy"], "Linear in height.", "Half the height lost → half the energy is KE."],
    ["Which energy transformation happens in a falling apple?", ["PE → KE", "KE → PE", "thermal → PE", "KE → chemical"], "Getting lower and faster.", "PE converts to KE."]
  ],
  tf: [
    ["Energy can change from one form to another.", true, "Transformation.", "True."],
    ["Heavier objects reach the bottom of a frictionless ramp faster than light ones.", false, "Mass cancels.", "False."],
    ["At the lowest point of a swing, kinetic energy is greatest.", true, "Fastest.", "True."],
    ["Total mechanical energy is constant when only gravity does work.", true, "Conservative.", "True."],
    ["A bouncing ball reaches a lower height each time because energy is destroyed.", false, "Transformed.", "False — it's converted to heat and sound."],
    ["v = √(2gh) gives the speed after falling a height h from rest (no air).", true, "Energy conservation.", "True."]
  ],
  fib: [
    ["Energy cannot be created or ___.", ["destroyed"], "Conservation.", "Destroyed."],
    ["At the highest point of a swing, ___ energy is maximum.", ["potential"], "Height.", "Potential."],
    ["At the lowest point of a swing, ___ energy is maximum.", ["kinetic"], "Speed.", "Kinetic."],
    ["Speed after a drop: v = √(2g___).", ["h"], "Height.", "h."]
  ],
  wr: [["Describe the energy changes of a roller coaster car from the top of the first hill to the bottom and up the next hill.", ["potential|pe", "kinetic|ke", "convert|transform|change", "friction|thermal|heat|conserv"], 3, "PE ↔ KE.", "At the top: mostly <b>PE</b>. Going down: PE <b>converts</b> to <b>KE</b> (fastest at the bottom). Climbing the next hill: KE converts back to PE. Some energy becomes <b>thermal</b> due to friction, so each hill must be lower."]]
});

QB("power", {
  mc: [
    ["Power is…", ["the rate of doing work", "the amount of work", "force × mass", "energy × time"], "How fast.", "P = W/t."],
    ["The SI unit of power is the…", ["watt (W)", "joule (J)", "newton (N)", "horsepower"], "J/s.", "1 W = 1 J/s."],
    ["A motor does 600 J of work in 3 s. Its power is…", ["200 W", "1800 W", "0.005 W", "603 W"], "W/t.", "600/3 = 200 W."],
    ["A 100 W bulb uses how much energy in 10 s?", ["1000 J", "10 J", "0.1 J", "110 J"], "W = Pt.", "100 × 10 = 1000 J."],
    ["Two students climb the same stairs. The one who climbs faster…", ["has more power", "does more work", "has less power", "does less work"], "Same work, less time.", "Same work in less time → more power."],
    ["1 horsepower is about…", ["746 W", "100 W", "1000 W", "10 W"], "hp.", "1 hp ≈ 746 W."],
    ["Power can also be calculated as…", ["P = Fv", "P = mv", "P = F/v", "P = ma"], "Force × velocity.", "P = Fv."],
    ["A 50 kg person climbs 4 m in 8 s. Their power is about…", ["245 W", "25 W", "1960 W", "100 W"], "mgh/t.", "50 × 9.8 × 4 / 8 = 245 W."],
    ["A kilowatt-hour (kWh) is a unit of…", ["energy", "power", "force", "time"], "Power × time.", "kWh = energy (3.6 × 10⁶ J)."],
    ["If the same work is done in half the time, the power…", ["doubles", "halves", "stays the same", "quadruples"], "P = W/t.", "Half t → double P."]
  ],
  tf: [
    ["Power and energy are the same thing.", false, "Rate.", "False."],
    ["1 watt equals 1 joule per second.", true, "J/s.", "True."],
    ["A more powerful motor can do the same work in less time.", true, "P = W/t.", "True."],
    ["Your electricity bill measures energy in kilowatt-hours.", true, "kWh.", "True."],
    ["Power is measured in joules.", false, "Watts.", "False."],
    ["Doing work slowly requires more power.", false, "Less power.", "False."]
  ],
  fib: [
    ["Power = work ÷ ___.", ["time"], "t.", "Time."],
    ["The unit of power is the ___.", ["watt", "w"], "W.", "Watt."],
    ["One horsepower is about ___ watts.", ["746", "745.7", "750"], "hp.", "746."],
    ["Power = force × ___.", ["velocity", "speed"], "P = Fv.", "Velocity."]
  ],
  wr: [["Two people lift identical boxes to the same shelf. One takes 2 s and the other 4 s. Compare their work and power.", ["same|equal", "work", "power|faster|more|twice|double"], 3, "Same work? Different time?", "Both do the <b>same work</b> (same mgh). The person taking 2 s has <b>twice the power</b> because P = W/t."]]
});

QB("momentum", {
  mc: [
    ["Momentum is…", ["mass × velocity", "mass × acceleration", "force × time", "½mv²"], "p = ?", "p = mv."],
    ["The SI unit of momentum is…", ["kg·m/s", "N", "J", "kg·m/s²"], "kg × m/s.", "kg·m/s."],
    ["A 2 kg ball moves at 5 m/s. Its momentum is…", ["10 kg·m/s", "2.5 kg·m/s", "25 kg·m/s", "7 kg·m/s"], "mv.", "2 × 5 = 10 kg·m/s."],
    ["Momentum is a…", ["vector", "scalar", "unit", "force"], "Velocity is a vector.", "Momentum has direction."],
    ["Which has the most momentum?", ["A 1000 kg car at 20 m/s", "A 0.15 kg baseball at 40 m/s", "A 70 kg runner at 8 m/s", "A parked truck"], "Calculate mv.", "Car: 20,000 kg·m/s — the largest."],
    ["A parked truck has momentum of…", ["0", "a lot, because it is heavy", "equal to its weight", "negative"], "v = 0.", "p = m × 0 = 0."],
    ["If velocity doubles, momentum…", ["doubles", "quadruples", "halves", "stays the same"], "p ∝ v.", "Doubles."],
    ["A 0.5 kg ball moving left at 4 m/s has momentum…", ["−2 kg·m/s (if right is positive)", "+2 kg·m/s", "0", "−8 kg·m/s"], "Direction sign.", "0.5 × (−4) = −2 kg·m/s."],
    ["A bowling ball and a tennis ball move at the same speed. Which has more momentum?", ["The bowling ball", "The tennis ball", "Same", "Neither"], "More mass.", "Larger mass → more momentum."],
    ["A 60 kg skater has 300 kg·m/s of momentum. Her speed is…", ["5 m/s", "18,000 m/s", "0.2 m/s", "360 m/s"], "v = p/m.", "300/60 = 5 m/s."]
  ],
  tf: [
    ["Momentum depends on both mass and velocity.", true, "p = mv.", "True."],
    ["An object at rest has zero momentum.", true, "v = 0.", "True."],
    ["Momentum is a scalar.", false, "Direction.", "False."],
    ["A light object can have more momentum than a heavy one if it moves fast enough.", true, "Bullet.", "True."],
    ["Doubling mass and velocity doubles momentum.", false, "2 × 2.", "False — it quadruples."],
    ["The unit kg·m/s is the same as N·s.", true, "Impulse.", "True."]
  ],
  fib: [
    ["Momentum = mass × ___.", ["velocity"], "v.", "Velocity."],
    ["The symbol for momentum is ___.", ["p"], "Not m.", "p."],
    ["The unit of momentum is kg·m/___.", ["s"], "Velocity unit.", "s."],
    ["Momentum is a ___ quantity because it has direction.", ["vector"], "Arrow.", "Vector."]
  ],
  wr: [["Explain how a small bullet can have as much momentum as a slow-moving bowling ball.", ["mass", "velocity|speed|fast", "mv|multiply|product|×|times"], 2, "p = mv.", "Momentum = <b>mass × velocity</b>. The bullet has a tiny mass but a <b>very high speed</b>, so their product can equal the bowling ball's large mass × small speed."]]
});

QB("impulse", {
  mc: [
    ["Impulse is…", ["force × time", "mass × velocity", "force × distance", "force ÷ time"], "J = ?", "J = FΔt."],
    ["Impulse equals the change in…", ["momentum", "energy", "position", "mass"], "Impulse–momentum theorem.", "J = Δp."],
    ["A 200 N force acts for 0.1 s. The impulse is…", ["20 N·s", "2000 N·s", "200.1 N·s", "0.0005 N·s"], "FΔt.", "200 × 0.1 = 20 N·s."],
    ["Airbags reduce injury by…", ["increasing the stopping time, which reduces the force", "decreasing the impulse", "increasing the force", "stopping the car faster"], "Same Δp, more time.", "Longer Δt → smaller F for the same impulse."],
    ["Bending your knees when landing from a jump…", ["increases the stopping time and reduces the force", "increases the force", "increases your momentum", "has no effect"], "Δt.", "More time → less force."],
    ["A 0.5 kg ball goes from 0 to 20 m/s when kicked. The impulse is…", ["10 N·s", "40 N·s", "20 N·s", "0.025 N·s"], "mΔv.", "0.5 × 20 = 10 N·s."],
    ["If the kick above lasts 0.05 s, the average force is…", ["200 N", "0.5 N", "10 N", "2000 N"], "F = J/Δt.", "10/0.05 = 200 N."],
    ["Following through in a golf swing…", ["increases contact time, increasing the impulse", "decreases speed", "decreases contact time", "reduces momentum"], "Longer contact.", "Longer contact time → more impulse → more Δp."],
    ["The area under a force–time graph equals…", ["impulse", "work", "power", "acceleration"], "F × t.", "Area = impulse."],
    ["A ball bounces back off a wall. Compared to stopping, the impulse is…", ["larger, because the velocity reverses", "smaller", "the same", "zero"], "Δv bigger.", "Bouncing: Δv = 2v instead of v."]
  ],
  tf: [
    ["Impulse and change in momentum have the same units.", true, "N·s = kg·m/s.", "True."],
    ["For the same change in momentum, a longer time means a smaller force.", true, "F = Δp/Δt.", "True."],
    ["Crumple zones in cars increase the force on passengers.", false, "They reduce it.", "False."],
    ["Impulse is a vector.", true, "Direction of force.", "True."],
    ["Catching an egg with stiff hands reduces the chance it breaks.", false, "Move your hands back.", "False — moving your hands back increases Δt."],
    ["Impulse = Δp is called the impulse–momentum theorem.", true, "Theorem.", "True."]
  ],
  fib: [
    ["Impulse = force × ___.", ["time"], "Δt.", "Time."],
    ["Impulse equals the change in ___.", ["momentum"], "Δp.", "Momentum."],
    ["The unit of impulse is the newton-___.", ["second"], "N·s.", "Second."],
    ["Airbags increase the stopping ___ to reduce the force.", ["time"], "Δt.", "Time."]
  ],
  wr: [["Use impulse to explain why gymnasts land on thick mats.", ["time|longer", "force|smaller|less|reduce", "momentum|impulse|same"], 3, "Same Δp, change Δt.", "The gymnast's <b>change in momentum</b> (impulse) is the same either way. The mat makes the stopping <b>time longer</b>, so the <b>force is smaller</b> (F = Δp/Δt) and injury is less likely."]]
});

QB("momentum-conservation", {
  mc: [
    ["The law of conservation of momentum says that in a closed system, total momentum…", ["stays the same", "always increases", "always decreases", "becomes zero"], "Isolated system.", "Total momentum before = total momentum after."],
    ["Momentum is conserved when…", ["no external net force acts on the system", "friction is large", "objects are at rest", "energy is lost"], "Closed/isolated.", "No net external force."],
    ["A gun recoils when fired because…", ["the total momentum must stay zero", "the bullet pulls it", "gravity pushes it", "energy is destroyed"], "Before firing, p = 0.", "Bullet forward → gun backward so total p = 0."],
    ["Two skaters at rest push apart. Afterward, their total momentum is…", ["0", "positive", "negative", "doubled"], "Started at rest.", "Total p stays 0."],
    ["In the push-apart, a 40 kg skater moves at 3 m/s. A 60 kg skater moves at…", ["2 m/s the other way", "3 m/s the other way", "4.5 m/s", "2 m/s the same way"], "40 × 3 = 60 × v.", "120/60 = 2 m/s, opposite direction."],
    ["A rocket accelerates in space by…", ["pushing gas out the back (momentum conservation)", "pushing on the air", "using gravity", "it can't"], "No air in space.", "Exhaust momentum backward = rocket momentum forward."],
    ["A 2 kg cart at 3 m/s hits and sticks to a 1 kg cart at rest. Their final speed is…", ["2 m/s", "3 m/s", "1 m/s", "6 m/s"], "6 / 3.", "(2 × 3)/(2 + 1) = 2 m/s."],
    ["In any collision or explosion (closed system), what is always conserved?", ["Total momentum", "Kinetic energy", "Speed of each object", "Velocity of each object"], "Not KE.", "Momentum is always conserved; KE only in elastic collisions."],
    ["A 0.01 kg bullet leaves a 2 kg rifle at 400 m/s. The rifle recoils at…", ["2 m/s", "400 m/s", "0.05 m/s", "8 m/s"], "0.01 × 400 / 2.", "4/2 = 2 m/s."],
    ["An isolated system is one with…", ["no net external force", "no internal forces", "no motion", "no mass"], "Isolated.", "No net external force acts."]
  ],
  tf: [
    ["Total momentum is conserved in an isolated system.", true, "Law.", "True."],
    ["After an explosion from rest, the pieces' total momentum is zero.", true, "Started at 0.", "True."],
    ["A heavier object recoils faster than a lighter one.", false, "m₁v₁ = m₂v₂.", "False — it recoils slower."],
    ["Momentum conservation explains how rockets work in space.", true, "Exhaust.", "True."],
    ["Kinetic energy is always conserved when momentum is conserved.", false, "Inelastic.", "False."],
    ["Internal forces can change the total momentum of a system.", false, "External only.", "False."]
  ],
  fib: [
    ["In a closed system, total momentum is ___.", ["conserved", "constant"], "Stays the same.", "Conserved."],
    ["A system with no net external force is called ___.", ["isolated", "closed"], "I-…", "Isolated."],
    ["The backward motion of a gun when fired is called ___.", ["recoil"], "Kick.", "Recoil."],
    ["Total momentum before = total momentum ___.", ["after"], "Conservation.", "After."]
  ],
  wr: [["A cannon fires a cannonball. Explain why the cannon moves backward and why it moves slower than the ball.", ["zero|0|conserv", "opposite|backward", "mass|heavier|massive"], 3, "Total momentum before firing?", "Total momentum is <b>zero</b> before and after (<b>conserved</b>). The ball gets forward momentum, so the cannon gets equal momentum in the <b>opposite</b> direction. The cannon has a much larger <b>mass</b>, so its speed is much smaller (m₁v₁ = m₂v₂)."]]
});

QB("collisions", {
  mc: [
    ["In an elastic collision…", ["both momentum and kinetic energy are conserved", "only kinetic energy is conserved", "neither is conserved", "objects stick together"], "Bouncy.", "Elastic: p and KE conserved."],
    ["In an inelastic collision…", ["momentum is conserved but kinetic energy is not", "neither is conserved", "kinetic energy is conserved but momentum is not", "objects never move"], "Some KE lost.", "Inelastic: p conserved, KE lost."],
    ["In a perfectly inelastic collision, the objects…", ["stick together", "bounce apart", "stop completely always", "pass through each other"], "Sticky.", "They move together afterward."],
    ["A 1 kg cart at 4 m/s sticks to a 1 kg cart at rest. Final speed:", ["2 m/s", "4 m/s", "1 m/s", "8 m/s"], "4 / 2.", "(1 × 4)/2 = 2 m/s."],
    ["In that sticky collision, the kinetic energy…", ["decreases from 8 J to 4 J", "stays 8 J", "increases", "becomes 0"], "½mv² before and after.", "Before ½(1)(16) = 8 J; after ½(2)(4) = 4 J."],
    ["Equal-mass carts, elastic, one at rest: after the collision…", ["the moving cart stops and the other moves at the original speed", "both stop", "both move together", "the moving cart bounces back at the same speed"], "Newton's cradle.", "Velocities are exchanged."],
    ["Which collision is closest to elastic?", ["Two billiard balls", "A car crash", "Clay hitting the floor", "A dart sticking to a board"], "Little energy lost.", "Billiard balls lose very little KE."],
    ["Where does 'lost' kinetic energy go in an inelastic collision?", ["Heat, sound and deformation", "It is destroyed", "Into momentum", "Into mass"], "Transformed.", "Energy becomes heat, sound and bending."],
    ["A 3 kg ball at 2 m/s hits a 1 kg ball at rest and they stick. Final velocity:", ["1.5 m/s", "2 m/s", "6 m/s", "0.5 m/s"], "6 / 4.", "(3 × 2)/4 = 1.5 m/s."],
    ["A light ball hits a much heavier ball at rest elastically. The light ball…", ["bounces back", "stops", "continues at the same speed", "sticks"], "Like hitting a wall.", "m₁ < m₂ → v₁' is negative (bounces back)."]
  ],
  tf: [
    ["Momentum is conserved in all collisions (closed system).", true, "Always.", "True."],
    ["Kinetic energy is conserved in inelastic collisions.", false, "Lost.", "False."],
    ["Objects that stick together have a perfectly inelastic collision.", true, "Sticky.", "True."],
    ["Car crashes are usually inelastic.", true, "Deformation.", "True."],
    ["In an elastic collision, objects always stick together.", false, "Bounce.", "False."],
    ["Total kinetic energy can increase in a normal collision.", false, "Can't gain without a source.", "False (only in explosions)."]
  ],
  fib: [
    ["A collision in which kinetic energy is conserved is ___.", ["elastic"], "Bouncy.", "Elastic."],
    ["A collision in which objects stick together is perfectly ___.", ["inelastic"], "Sticky.", "Inelastic."],
    ["In every collision, total ___ is conserved.", ["momentum"], "p.", "Momentum."],
    ["Lost kinetic energy often turns into heat and ___.", ["sound", "deformation"], "Bang!", "Sound."]
  ],
  wr: [["Compare elastic and inelastic collisions. Give an example of each.", ["elastic", "inelastic", "kinetic|ke|energy", "momentum"], 3, "What is conserved in each?", "<b>Elastic</b>: momentum and <b>kinetic energy</b> are conserved (billiard balls). <b>Inelastic</b>: <b>momentum</b> is conserved but KE is not (car crash, clay sticking)."]]
});

QB("momentum-lab", {
  mc: [
    ["An air track is used in momentum labs to…", ["reduce friction", "add friction", "increase mass", "measure temperature"], "Floating gliders.", "Air reduces friction so momentum is nearly conserved."],
    ["Photogates measure…", ["the time an object takes to pass, to find velocity", "mass", "force directly", "temperature"], "Light beam.", "v = length of flag ÷ time blocked."],
    ["A glider's 0.10 m flag blocks a photogate for 0.050 s. Its velocity is…", ["2.0 m/s", "0.005 m/s", "0.5 m/s", "5.0 m/s"], "v = d/t.", "0.10/0.050 = 2.0 m/s."],
    ["To test momentum conservation, compare…", ["total momentum before and after the collision", "only the mass", "the color of the gliders", "the time of day"], "Before vs after.", "Compare Σmv before and after."],
    ["Percent difference is used when…", ["comparing two experimental values", "there is no data", "comparing with an accepted value only", "measuring mass"], "Two measured values.", "Percent difference compares two measured values (e.g. p before vs after)."],
    ["Which is a likely source of error in a momentum lab?", ["Friction on the track", "The law of conservation", "Using the SI unit", "Recording the data"], "Not perfectly isolated.", "Friction and air resistance are external forces."],
    ["p before = 0.50 kg·m/s and p after = 0.48 kg·m/s. The percent difference is about…", ["4.1%", "0.02%", "2%", "40%"], "|a − b| / avg × 100.", "0.02 / 0.49 × 100 ≈ 4.1%."],
    ["A glider of 0.25 kg at 0.80 m/s has momentum…", ["0.20 kg·m/s", "3.2 kg·m/s", "0.31 kg·m/s", "1.05 kg·m/s"], "mv.", "0.25 × 0.80 = 0.20 kg·m/s."],
    ["Why run several trials?", ["To check that results are consistent and reduce random error", "To make the lab longer", "Because the first trial is always wrong", "To use more batteries"], "Reliability.", "Repeated trials improve reliability."],
    ["Velcro bumpers on the gliders create…", ["perfectly inelastic collisions", "elastic collisions", "explosions", "no collision"], "They stick.", "Sticking → perfectly inelastic."]
  ],
  tf: [
    ["A small percent difference supports the law of conservation of momentum.", true, "Close values.", "True."],
    ["Friction on the track can make momentum after the collision slightly smaller.", true, "External force.", "True."],
    ["Velocity can be calculated from photogate time and flag length.", true, "v = d/t.", "True."],
    ["Magnetic bumpers usually make collisions close to elastic.", true, "Repel without touching.", "True."],
    ["You need only one trial to draw a strong conclusion.", false, "Repeat.", "False."],
    ["Mass should be measured with a balance before the lab.", true, "Data needed.", "True."]
  ],
  fib: [
    ["Devices that time a glider passing through a light beam are called ___.", ["photogates", "photogate"], "Photo-…", "Photogates."],
    ["An air track reduces ___.", ["friction"], "Floating.", "Friction."],
    ["Comparing two measured values uses percent ___.", ["difference"], "Not error.", "Difference."],
    ["Momentum = mass × ___.", ["velocity"], "v.", "Velocity."]
  ],
  wr: [["Describe how you would test the law of conservation of momentum using two gliders on an air track.", ["mass|balance", "velocit|photogate|speed", "before", "after", "compare|percent|difference"], 4, "Measure, collide, measure, compare.", "Measure each glider's <b>mass</b>. Use <b>photogates</b> to find <b>velocities before</b> and <b>after</b> the collision. Calculate total momentum before and after and <b>compare</b> them with percent difference; repeat several trials."]]
});
