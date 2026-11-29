// Question bank — Quarter 3 (first option of each multiple-choice question is correct).
QB("projectile-motion", {
  mc: [
    ["A projectile's horizontal velocity (no air resistance)…", ["stays constant", "increases", "decreases", "becomes zero at the top"], "No horizontal force.", "No horizontal force → constant vₓ."],
    ["A projectile's vertical acceleration is…", ["9.8 m/s² downward", "zero", "9.8 m/s² upward", "equal to its speed"], "Gravity.", "a_y = −g throughout the flight."],
    ["At the highest point of its path, a projectile's velocity is…", ["horizontal only (vᵧ = 0)", "zero", "vertical only", "maximum"], "vₓ is still there.", "vᵧ = 0, but vₓ remains."],
    ["On level ground, which angle gives the maximum range (no air)?", ["45°", "30°", "60°", "90°"], "sin(2θ) max.", "sin 90° = 1 → 45°."],
    ["Which pair of launch angles gives the same range?", ["30° and 60°", "30° and 45°", "20° and 40°", "45° and 90°"], "Complementary.", "Angles adding to 90° give equal range."],
    ["A ball rolls off a table and another is dropped at the same moment from the same height. Which lands first?", ["They land at the same time", "The rolling ball", "The dropped ball", "It depends on mass"], "Vertical motion is the same.", "Both start with vᵧ = 0, so they fall equally."],
    ["The path of a projectile is a…", ["parabola", "straight line", "circle", "zigzag"], "Curved.", "Parabolic trajectory."],
    ["A ball launched at 20 m/s at 30° has a horizontal velocity of…", ["17.3 m/s", "10 m/s", "20 m/s", "11.5 m/s"], "v cos θ.", "20 cos 30° = 17.3 m/s."],
    ["The same ball (20 m/s at 30°) has an initial vertical velocity of…", ["10 m/s", "17.3 m/s", "20 m/s", "5 m/s"], "v sin θ.", "20 sin 30° = 10 m/s."],
    ["Horizontal and vertical motions of a projectile are…", ["independent of each other", "always equal", "opposite", "the same motion"], "Treat separately.", "They are independent; time links them."],
    ["Doubling the launch speed (same angle) makes the range…", ["4 times larger", "2 times larger", "the same", "half"], "R ∝ v².", "R = v² sin 2θ / g → 4×."]
  ],
  tf: [
    ["Horizontal velocity changes during projectile motion (no air).", false, "No horizontal force.", "False."],
    ["Time of flight depends on the vertical motion.", true, "How long it is in the air.", "True."],
    ["A projectile launched at 90° has the maximum range.", false, "Straight up.", "False — it lands at the start (range 0)."],
    ["At the top of the path, the vertical velocity is zero.", true, "vᵧ = 0.", "True."],
    ["Mass affects the path of a projectile when air resistance is ignored.", false, "g is the same.", "False."],
    ["Launch angles of 25° and 65° give the same range on level ground.", true, "Add to 90°.", "True."]
  ],
  fib: [
    ["The curved path of a projectile is called its ___.", ["trajectory", "parabola"], "T-…", "Trajectory."],
    ["Maximum range on level ground occurs at ___ degrees.", ["45"], "Half of 90.", "45°."],
    ["The horizontal distance a projectile travels is its ___.", ["range"], "R.", "Range."],
    ["vₓ = v cos θ and vᵧ = v ___ θ.", ["sin", "sine"], "Opposite side.", "sin."]
  ],
  wr: [["Explain why a projectile's horizontal and vertical motions are treated separately.", ["independent|separate", "gravity|vertical", "horizontal|constant"], 2, "Which direction does gravity act?", "They are <b>independent</b>: <b>gravity acts only vertically</b>, so vᵧ changes by g each second, while vₓ stays <b>constant</b>. Time is the only thing they share."]]
});

QB("projectile-applications", {
  mc: [
    ["A ball rolls off a 1.25 m table at 3 m/s. How long is it in the air? (g = 9.8)", ["about 0.5 s", "about 1.25 s", "about 3 s", "about 0.25 s"], "t = √(2h/g).", "√(2.5/9.8) ≈ 0.51 s."],
    ["How far from the table does that ball land?", ["about 1.5 m", "about 3 m", "about 0.5 m", "about 6 m"], "x = vₓt.", "3 × 0.51 ≈ 1.5 m."],
    ["For a horizontally launched object, the initial vertical velocity is…", ["0", "equal to the horizontal velocity", "9.8 m/s", "the launch speed"], "Launched horizontally.", "vᵧ₀ = 0."],
    ["Doubling the horizontal launch speed off a cliff makes the time in the air…", ["the same", "double", "half", "four times"], "Time depends on height.", "Time depends only on height and g."],
    ["Doubling the horizontal launch speed off a cliff makes the horizontal distance…", ["double", "the same", "four times", "half"], "x = vₓt.", "Same t, double vₓ → double x."],
    ["A plane drops a package while flying horizontally. Ignoring air, the package lands…", ["directly below the plane", "behind the plane", "in front of the plane", "where it was released"], "Same horizontal velocity.", "It keeps the plane's vₓ, so it stays under the plane."],
    ["To hit a target farther away with the same angle, you should…", ["increase the launch speed", "decrease the speed", "use more mass", "aim lower only"], "R ∝ v².", "More speed → longer range."],
    ["A basketball shot is a projectile once it…", ["leaves the player's hand", "is held", "is dribbled", "hits the floor"], "Only gravity acts.", "After release, only gravity acts (ignoring air)."],
    ["In real life, air resistance makes the range…", ["shorter", "longer", "unchanged", "infinite"], "Drag.", "Drag slows the projectile → shorter range."],
    ["A long jumper wants maximum distance. Ignoring air and height, the best take-off angle is…", ["45°", "90°", "10°", "60°"], "Max range.", "45° for level ground (in practice a bit less)."]
  ],
  tf: [
    ["An object launched horizontally falls at the same rate as a dropped object.", true, "vᵧ₀ = 0 for both.", "True."],
    ["A higher cliff gives a longer time in the air.", true, "t = √(2h/g).", "True."],
    ["Horizontal speed affects how long a horizontally launched object stays in the air.", false, "Height only.", "False."],
    ["A package dropped from a moving plane falls straight down relative to the ground.", false, "Keeps vₓ.", "False — it follows a parabola relative to the ground."],
    ["Air resistance reduces the range of real projectiles.", true, "Drag.", "True."],
    ["For a horizontal launch, x = vₓt and y = ½gt².", true, "Equations.", "True."]
  ],
  fib: [
    ["For a horizontal launch, the time in the air is t = √(2h / ___).", ["g"], "Gravity.", "g."],
    ["Horizontal distance = horizontal velocity × ___.", ["time"], "x = vₓt.", "Time."],
    ["The initial vertical velocity of a horizontally launched object is ___.", ["0", "zero"], "Horizontal.", "Zero."],
    ["Real projectiles travel less far because of air ___.", ["resistance", "drag"], "Friction with air.", "Resistance."]
  ],
  wr: [["A stone is thrown horizontally at 8 m/s from a 20 m cliff. Explain how to find where it lands.", ["√|sqrt|square root|2h|time", "2\\.0|2 s|2.02", "16"], 2, "Find time from height, then x = vₓt.", "Time from the height: t = √(2h/g) = √(40/9.8) ≈ <b>2.0 s</b>. Distance: x = vₓt = 8 × 2.02 ≈ <b>16 m</b> from the base."]]
});

QB("newtons-laws", {
  mc: [
    ["Newton's first law is also called the law of…", ["inertia", "acceleration", "action–reaction", "gravity"], "Resisting change.", "First law = law of inertia."],
    ["Inertia depends on an object's…", ["mass", "speed", "color", "volume only"], "More mass, more inertia.", "Inertia is measured by mass."],
    ["An object moving with no net force will…", ["keep moving at constant velocity", "slow down and stop", "speed up", "turn"], "First law.", "No net force → constant velocity."],
    ["Newton's second law is…", ["F = ma", "F = mv", "F = m/a", "F = mg only"], "Force, mass, acceleration.", "F_net = ma."],
    ["A 10 kg box gets a net force of 50 N. Its acceleration is…", ["5 m/s²", "500 m/s²", "0.2 m/s²", "60 m/s²"], "a = F/m.", "50/10 = 5 m/s²."],
    ["A 1500 kg car accelerates at 2 m/s². The net force is…", ["3000 N", "750 N", "1502 N", "0.0013 N"], "F = ma.", "1500 × 2 = 3000 N."],
    ["Newton's third law states that…", ["for every action there is an equal and opposite reaction", "F = ma", "objects at rest stay at rest", "gravity pulls everything down"], "Pairs.", "Forces come in equal and opposite pairs."],
    ["When you push on a wall, the wall…", ["pushes back on you with an equal force", "does not push", "pushes back with a smaller force", "pulls you"], "Third law.", "Equal and opposite force on you."],
    ["Action–reaction forces act on…", ["different objects", "the same object", "only moving objects", "only heavy objects"], "That's why they don't cancel.", "They act on different objects, so they don't cancel."],
    ["Passengers lurch forward when a bus stops suddenly because of…", ["inertia", "the third law", "gravity", "friction pushing them"], "Bodies keep moving.", "Their bodies tend to keep moving (inertia)."],
    ["The unit of force, the newton, equals…", ["kg·m/s²", "kg·m/s", "kg/s²", "m/s²"], "F = ma.", "1 N = 1 kg·m/s²."],
    ["Weight on Earth of a 60 kg person is about…", ["588 N", "60 N", "6 N", "60 kg"], "W = mg.", "60 × 9.8 = 588 N."]
  ],
  tf: [
    ["An object at rest stays at rest unless a net force acts on it.", true, "First law.", "True."],
    ["Mass and weight are the same thing.", false, "kg vs N.", "False. Mass (kg) is matter; weight (N) is the force of gravity."],
    ["The same force gives a smaller acceleration to a larger mass.", true, "a = F/m.", "True."],
    ["Action and reaction forces cancel because they are equal and opposite.", false, "Different objects.", "False."],
    ["A rocket moves forward by pushing exhaust gases backward.", true, "Third law.", "True."],
    ["An object moving at constant velocity has zero net force.", true, "First law.", "True."]
  ],
  fib: [
    ["The tendency of an object to resist changes in motion is ___.", ["inertia"], "First law.", "Inertia."],
    ["Newton's second law: net force = mass × ___.", ["acceleration"], "a.", "Acceleration."],
    ["The SI unit of force is the ___.", ["newton", "n"], "Isaac.", "Newton."],
    ["Every action has an equal and ___ reaction.", ["opposite"], "Third law.", "Opposite."],
    ["The force of gravity on an object is its ___.", ["weight"], "W = mg.", "Weight."]
  ],
  wr: [["Use Newton's third law to explain how a swimmer moves forward.", ["push|pushes", "water", "back|backward", "forward|equal|opposite"], 3, "What does the swimmer push on?", "The swimmer <b>pushes the water backward</b>; the water pushes the swimmer <b>forward</b> with an <b>equal and opposite</b> force."]]
});

QB("applying-newtons-laws", {
  mc: [
    ["A free-body diagram shows…", ["all the forces acting on one object", "the object's path", "only the net force", "the object's velocity"], "Forces on ONE object.", "A FBD shows every force acting on a single object."],
    ["The normal force acts…", ["perpendicular to the surface", "parallel to the surface", "always straight down", "in the direction of motion"], "Normal = perpendicular.", "Normal force is perpendicular to the contact surface."],
    ["A 5 kg book rests on a table. The normal force on it is about…", ["49 N", "5 N", "0 N", "98 N"], "Balanced with weight.", "N = mg = 5 × 9.8 = 49 N."],
    ["If the forces on an object are balanced, the object…", ["has zero acceleration", "must be at rest", "speeds up", "slows down"], "Net force = 0.", "Balanced → a = 0 (rest or constant velocity)."],
    ["On a frictionless incline at angle θ, the acceleration is…", ["g sin θ", "g cos θ", "g", "g tan θ"], "Component along the ramp.", "a = g sin θ."],
    ["On an incline, the normal force equals…", ["mg cos θ", "mg sin θ", "mg", "mg tan θ"], "Perpendicular component.", "N = mg cos θ."],
    ["A 20 N push right and 5 N friction left act on a 3 kg box. The acceleration is…", ["5 m/s²", "6.7 m/s²", "8.3 m/s²", "15 m/s²"], "Net force first.", "(20 − 5)/3 = 5 m/s²."],
    ["In an elevator accelerating upward, a scale reads…", ["more than your weight", "less than your weight", "exactly your weight", "zero"], "N = m(g + a).", "The floor must push harder → heavier reading."],
    ["In an elevator moving at constant speed, a scale reads…", ["your normal weight", "more than your weight", "less than your weight", "zero"], "a = 0.", "No acceleration → N = mg."],
    ["Tension is the force…", ["exerted by a rope or string", "of gravity", "of friction", "of the ground"], "Ropes.", "Tension pulls along a rope."],
    ["The steeper the frictionless ramp, the…", ["larger the acceleration", "smaller the acceleration", "same acceleration", "larger the normal force"], "sin θ increases.", "a = g sin θ grows with θ."]
  ],
  tf: [
    ["The normal force is always equal to the weight.", false, "Inclines, elevators.", "False."],
    ["A free-body diagram includes forces the object exerts on others.", false, "Only forces ON it.", "False."],
    ["On a ramp, the weight can be split into components parallel and perpendicular to the ramp.", true, "mg sin θ and mg cos θ.", "True."],
    ["Net force is the vector sum of all the forces.", true, "Add them.", "True."],
    ["In a falling elevator (free fall), you would feel weightless.", true, "N = 0.", "True."],
    ["An object moving at constant velocity can have forces acting on it.", true, "Balanced.", "True."]
  ],
  fib: [
    ["A diagram showing all forces on an object is a ___-body diagram.", ["free"], "F-…", "Free."],
    ["The support force perpendicular to a surface is the ___ force.", ["normal"], "Perpendicular.", "Normal."],
    ["The pulling force in a rope is called ___.", ["tension"], "T.", "Tension."],
    ["On an incline, the force along the ramp is mg ___ θ.", ["sin", "sine"], "Opposite.", "sin."]
  ],
  wr: [["Describe the forces acting on a box sliding down a rough ramp and draw them in words.", ["gravity|weight|mg", "normal", "friction"], 3, "Three forces.", "<b>Weight (mg)</b> straight down, the <b>normal force</b> perpendicular to the ramp, and <b>friction</b> up the ramp (opposing the motion)."]]
});

QB("friction", {
  mc: [
    ["Friction always acts…", ["opposite to the motion (or attempted motion)", "in the direction of motion", "straight up", "toward the center of Earth"], "It resists sliding.", "Friction opposes relative motion."],
    ["Static friction acts when…", ["the surfaces are not sliding", "the object is sliding", "the object is falling", "there is no contact"], "Static = still.", "Static friction prevents sliding from starting."],
    ["Kinetic friction acts when…", ["surfaces are sliding past each other", "the object is at rest", "the object is in the air", "the object is floating"], "Kinetic = moving.", "Kinetic friction acts during sliding."],
    ["Usually, the coefficient of static friction is…", ["greater than the coefficient of kinetic friction", "smaller than the kinetic one", "always zero", "equal to 1"], "Harder to start.", "μₛ > μₖ — it's harder to start sliding."],
    ["The friction force equals…", ["μN", "mg/μ", "μ/N", "N − μ"], "Coefficient × normal force.", "f = μN."],
    ["A 10 kg box on a level floor with μₖ = 0.3 has a kinetic friction force of…", ["29.4 N", "3 N", "98 N", "30 N"], "μmg.", "0.3 × 10 × 9.8 = 29.4 N."],
    ["The coefficient of friction μ has units of…", ["none (it is unitless)", "N", "kg", "m/s²"], "N ÷ N.", "μ = f/N → unitless."],
    ["Which change increases the friction force on a sliding box?", ["Adding mass to the box", "Making the floor smoother", "Adding wheels", "Using oil"], "f = μmg.", "More mass → larger normal force → more friction."],
    ["Rolling friction is usually…", ["much smaller than sliding friction", "larger than sliding friction", "equal to static friction", "zero"], "Why wheels work.", "That's why wheels make moving things easier."],
    ["You push a heavy crate with 50 N but it doesn't move. The static friction force is…", ["50 N", "0 N", "more than 50 N", "less than 50 N"], "Forces balance.", "No motion → friction balances the push: 50 N."],
    ["Friction is useful because it…", ["lets us walk and lets cars brake", "always wastes energy only", "makes things heavier", "stops gravity"], "Shoes on ice.", "Without friction, walking and braking would be impossible."]
  ],
  tf: [
    ["Static friction can have different values up to a maximum.", true, "It matches the push.", "True."],
    ["Friction does not depend on the normal force.", false, "f = μN.", "False."],
    ["Lubricants reduce friction.", true, "Oil.", "True."],
    ["Kinetic friction is usually larger than maximum static friction.", false, "μₛ > μₖ.", "False."],
    ["Friction converts kinetic energy into thermal energy.", true, "Rub your hands.", "True."],
    ["The coefficient of friction depends on the two surfaces in contact.", true, "Rubber vs ice.", "True."]
  ],
  fib: [
    ["Friction between surfaces that are not moving is ___ friction.", ["static"], "Still.", "Static."],
    ["Friction between sliding surfaces is ___ friction.", ["kinetic", "sliding"], "Moving.", "Kinetic."],
    ["The friction force equals μ times the ___ force.", ["normal"], "N.", "Normal."],
    ["The Greek letter μ is called ___.", ["mu"], "Coefficient symbol.", "Mu."]
  ],
  wr: [["Explain why it is harder to start pushing a heavy box than to keep it moving.", ["static", "kinetic|sliding", "greater|larger|more|bigger"], 2, "Compare μₛ and μₖ.", "<b>Static friction</b> (before it moves) has a <b>larger</b> maximum than <b>kinetic friction</b> (while sliding), because μₛ > μₖ."]]
});

QB("work", {
  mc: [
    ["Work is done when…", ["a force moves an object through a displacement", "you hold a heavy box still", "you think hard", "an object is at rest"], "Force AND displacement.", "Work requires a force and a displacement along it."],
    ["The SI unit of work is the…", ["joule (J)", "newton (N)", "watt (W)", "kg·m/s"], "Energy unit.", "1 J = 1 N·m."],
    ["You push a box with 20 N for 5 m in the direction of motion. The work done is…", ["100 J", "4 J", "25 J", "0.25 J"], "W = Fd.", "20 × 5 = 100 J."],
    ["Holding a heavy box still for 10 minutes, the work done on the box is…", ["0 J", "a lot", "depends on the mass", "negative"], "No displacement.", "d = 0 → W = 0."],
    ["Carrying a bag horizontally at constant speed, the work done by your upward force is…", ["0 J", "positive", "negative", "infinite"], "Force ⟂ motion.", "cos 90° = 0 → no work."],
    ["A force at angle θ to the motion does work…", ["W = Fd cos θ", "W = Fd sin θ", "W = F/d", "W = Fd tan θ"], "Component along motion.", "W = Fd cos θ."],
    ["Pulling a sled with 50 N at 60° over 10 m does how much work?", ["250 J", "500 J", "433 J", "50 J"], "cos 60° = 0.5.", "50 × 10 × 0.5 = 250 J."],
    ["Friction on a sliding box does…", ["negative work", "positive work", "no work", "infinite work"], "Opposite to motion.", "θ = 180° → cos = −1 → negative work."],
    ["Lifting a 2 kg book 1.5 m at constant speed requires about…", ["29.4 J", "3 J", "19.6 J", "1.5 J"], "W = mgh.", "2 × 9.8 × 1.5 = 29.4 J."],
    ["Which situation involves positive work by the person?", ["Pushing a cart forward as it moves forward", "Pushing a wall that doesn't move", "Holding a box still", "Walking with a backpack at constant height"], "Force along displacement.", "Force and displacement in the same direction → positive work."]
  ],
  tf: [
    ["Work is a scalar quantity.", true, "No direction.", "True."],
    ["If you push and nothing moves, you do no work on the object.", true, "d = 0.", "True."],
    ["A force perpendicular to the motion does work.", false, "cos 90° = 0.", "False."],
    ["One joule equals one newton-meter.", true, "N·m.", "True."],
    ["Work can be negative.", true, "Friction.", "True."],
    ["The work done depends on how long you push, not how far.", false, "Distance matters.", "False."]
  ],
  fib: [
    ["Work = force × ___ × cos θ.", ["distance", "displacement"], "d.", "Displacement."],
    ["The unit of work is the ___.", ["joule", "j"], "J.", "Joule."],
    ["A force perpendicular to the motion does ___ work.", ["zero", "no", "0"], "cos 90°.", "Zero."],
    ["Friction usually does ___ work on a sliding object.", ["negative"], "Opposes.", "Negative."]
  ],
  wr: [["A waiter carries a tray across a room at constant height. Is work done on the tray by the waiter? Explain.", ["no|zero|0", "perpendicular|90|upward|vertical", "horizontal|motion|displacement"], 2, "Compare force direction with motion direction.", "<b>No</b> work is done by the waiter's upward force, because the force is <b>perpendicular (90°)</b> to the <b>horizontal displacement</b>, so W = Fd cos 90° = 0."]]
});

QB("work-energy", {
  mc: [
    ["Kinetic energy is the energy of…", ["motion", "position", "heat only", "light"], "Kinetic = moving.", "KE is energy of motion."],
    ["The formula for kinetic energy is…", ["½mv²", "mgh", "mv", "Fd"], "Half m v squared.", "KE = ½mv²."],
    ["A 2 kg ball moves at 3 m/s. Its KE is…", ["9 J", "6 J", "18 J", "3 J"], "½(2)(9).", "½ × 2 × 3² = 9 J."],
    ["If speed doubles, kinetic energy becomes…", ["4 times larger", "2 times larger", "the same", "half"], "v².", "KE ∝ v² → 4×."],
    ["If mass doubles (same speed), kinetic energy becomes…", ["2 times larger", "4 times larger", "the same", "half"], "KE ∝ m.", "Doubles."],
    ["The work–energy theorem states that net work equals…", ["the change in kinetic energy", "the potential energy", "the force", "power"], "W = ΔKE.", "W_net = KE_f − KE_i."],
    ["100 J of net work is done on a cart at rest. Its final KE is…", ["100 J", "0 J", "50 J", "200 J"], "W = ΔKE.", "0 + 100 = 100 J."],
    ["A 4 kg cart gets 200 J of work from rest. Its final speed is…", ["10 m/s", "50 m/s", "100 m/s", "7.1 m/s"], "v = √(2KE/m).", "√(400/4) = 10 m/s."],
    ["Negative net work on an object…", ["decreases its kinetic energy", "increases its kinetic energy", "does nothing", "increases its mass"], "Braking.", "Negative work → KE decreases (slows down)."],
    ["The unit of kinetic energy is…", ["joule", "watt", "newton", "kg·m/s"], "Energy.", "Joule."]
  ],
  tf: [
    ["Kinetic energy can never be negative.", true, "v² ≥ 0.", "True."],
    ["Doubling speed doubles kinetic energy.", false, "Squared.", "False — it quadruples."],
    ["Work and energy have the same units.", true, "Joules.", "True."],
    ["Positive net work makes an object speed up.", true, "ΔKE > 0.", "True."],
    ["A parked car has kinetic energy.", false, "v = 0.", "False."],
    ["Braking does negative work on a car.", true, "Opposes motion.", "True."]
  ],
  fib: [
    ["The energy of motion is ___ energy.", ["kinetic"], "K.", "Kinetic."],
    ["KE = ½ × mass × speed ___.", ["squared"], "v².", "Squared."],
    ["Net work equals the change in ___ energy.", ["kinetic"], "Work–energy theorem.", "Kinetic."],
    ["The unit of energy is the ___.", ["joule", "j"], "J.", "Joule."]
  ],
  wr: [["Explain the work–energy theorem and give an example.", ["work", "kinetic|ke", "change|increase|decrease|δ|Δ"], 3, "W = ΔKE.", "The net <b>work</b> done on an object equals its <b>change in kinetic energy</b> (W = ΔKE). Example: pushing a cart does positive work, so its KE (speed) increases; brakes do negative work, so KE decreases."]]
});
