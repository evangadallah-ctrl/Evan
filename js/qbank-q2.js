// Question bank — Quarter 2 (first option of each multiple-choice question is correct).
QB("acceleration", {
  mc: [
    ["Acceleration is the rate of change of…", ["velocity", "position", "distance", "mass"], "Δ? / Δt", "a = Δv / Δt."],
    ["The SI unit of acceleration is…", ["m/s²", "m/s", "m", "N"], "(m/s) per s.", "m/s²."],
    ["A car speeds up from 0 to 20 m/s in 5 s. Its acceleration is…", ["4 m/s²", "100 m/s²", "0.25 m/s²", "20 m/s²"], "Δv/t.", "20/5 = 4 m/s²."],
    ["A bike slows from 10 m/s to 4 m/s in 3 s. Its acceleration is…", ["−2 m/s²", "2 m/s²", "−6 m/s²", "4.7 m/s²"], "(4 − 10)/3.", "−6/3 = −2 m/s²."],
    ["Which of these is NOT an example of acceleration?", ["Driving straight at a constant 60 km/h", "Speeding up", "Slowing down", "Turning a corner at constant speed"], "Velocity must change.", "Constant speed in a straight line → no acceleration."],
    ["If acceleration and velocity point in opposite directions, the object…", ["slows down", "speeds up", "stays at constant speed", "stops instantly"], "Like braking.", "Opposite directions → slowing down."],
    ["An acceleration of 3 m/s² means the velocity…", ["increases by 3 m/s every second", "is 3 m/s", "increases by 3 m every second", "triples every second"], "Per second, per second.", "Velocity changes 3 m/s each second."],
    ["A car turning a corner at a constant speed is accelerating because…", ["its direction changes", "its speed changes", "its mass changes", "it isn't accelerating"], "Velocity is a vector.", "Changing direction = changing velocity = acceleration."],
    ["A ball thrown upward has an acceleration at the top of its path of…", ["9.8 m/s² downward", "zero", "9.8 m/s² upward", "it depends on the mass"], "Gravity never turns off.", "Velocity is 0 at the top, but acceleration is still g downward."],
    ["Negative acceleration always means…", ["the acceleration points in the negative direction", "the object is slowing down", "the object is stopped", "the object is moving backward"], "Not always slowing!", "Negative a only gives direction; an object moving negatively speeds up with negative a."]
  ],
  tf: [
    ["An object moving at constant speed in a circle is accelerating.", true, "Direction changes.", "True."],
    ["Deceleration means the speed is decreasing.", true, "Slowing down.", "True."],
    ["An object with zero velocity must have zero acceleration.", false, "Top of a throw.", "False."],
    ["Acceleration is a vector quantity.", true, "Has direction.", "True."],
    ["The gas pedal, the brake and the steering wheel can all cause acceleration.", true, "Speed or direction.", "True."],
    ["Acceleration is measured in m/s.", false, "Squared.", "False. m/s²."]
  ],
  fib: [
    ["Acceleration = change in velocity ÷ change in ___.", ["time"], "Δt.", "Time."],
    ["The unit of acceleration is meters per second ___.", ["squared"], "s².", "Squared."],
    ["Slowing down is sometimes called ___.", ["deceleration", "negative acceleration"], "De-…", "Deceleration."],
    ["A change in speed OR ___ is an acceleration.", ["direction"], "Turning.", "Direction."]
  ],
  wr: [["Explain how a car can be accelerating even when its speedometer reading does not change.", ["direction|turn|curve", "velocity|vector"], 2, "What else is part of velocity?", "Acceleration is a change in <b>velocity</b>, which includes <b>direction</b>. If the car <b>turns</b>, its velocity changes, so it accelerates even at constant speed."]]
});

QB("constant-acceleration", {
  mc: [
    ["With constant acceleration, velocity changes…", ["by the same amount each second", "not at all", "faster and faster each second", "randomly"], "Constant a.", "Equal changes in equal time intervals."],
    ["A car starts from rest with a = 3 m/s². After 4 s, its speed is…", ["12 m/s", "7 m/s", "24 m/s", "0.75 m/s"], "v = at.", "3 × 4 = 12 m/s."],
    ["The same car (rest, 3 m/s², 4 s) travels…", ["24 m", "12 m", "48 m", "6 m"], "½at².", "½(3)(16) = 24 m."],
    ["Which equation relates v, v₀, a and Δx (no time)?", ["v² = v₀² + 2aΔx", "v = v₀ + at", "Δx = v₀t + ½at²", "Δx = vt"], "No t.", "v² = v₀² + 2aΔx."],
    ["A car at 20 m/s brakes at −5 m/s². Its stopping distance is…", ["40 m", "4 m", "100 m", "20 m"], "0 = 20² + 2(−5)Δx.", "Δx = 400/10 = 40 m."],
    ["For an object starting from rest, doubling the time makes the distance…", ["4 times larger", "2 times larger", "the same", "half"], "Δx ∝ t².", "Δx = ½at² → (2t)² = 4t²."],
    ["Doubling the initial speed makes the braking distance…", ["4 times larger", "2 times larger", "the same", "half"], "Δx ∝ v².", "Δx = v²/(2a) → 4×."],
    ["Average velocity with constant acceleration is…", ["(v₀ + v)/2", "v − v₀", "v₀ × v", "2v"], "Midpoint.", "v_avg = (v₀ + v)/2."],
    ["A train goes from 10 m/s to 30 m/s in 10 s. It travels…", ["200 m", "100 m", "300 m", "400 m"], "½(v₀+v)t.", "½(10 + 30)(10) = 200 m."],
    ["Which situation has constant acceleration (approximately)?", ["A ball in free fall (no air)", "A car in stop-and-go traffic", "A runner changing pace", "A bouncing ball during the bounce"], "Gravity.", "Free fall without air has constant a = g."]
  ],
  tf: [
    ["In uniformly accelerated motion, the acceleration is constant.", true, "Uniform.", "True."],
    ["Distance traveled from rest is proportional to time squared.", true, "½at².", "True."],
    ["Braking distance doubles when speed doubles.", false, "v².", "False — it becomes 4 times longer."],
    ["v = v₀ + at only works if acceleration is constant.", true, "Kinematics.", "True."],
    ["A car with constant acceleration covers equal distances in equal times.", false, "Gets faster.", "False — it covers more distance each second."],
    ["Average velocity equals (v₀ + v)/2 when acceleration is constant.", true, "Linear change.", "True."]
  ],
  fib: [
    ["Constant acceleration is also called ___ acceleration.", ["uniform"], "U-…", "Uniform."],
    ["From rest, distance = ½ × acceleration × time ___.", ["squared"], "t².", "Squared."],
    ["The equation v² = v₀² + 2aΔx is useful when ___ is unknown.", ["time", "t"], "No t.", "Time."],
    ["If speed doubles, braking distance becomes ___ times larger.", ["4", "four"], "v².", "4."]
  ],
  wr: [["Why does doubling a car's speed make its braking distance four times longer?", ["square|squared|v²|v\\^2", "four|4"], 2, "Look at v² = v₀² + 2aΔx.", "Braking distance Δx = v₀²/(2a) depends on speed <b>squared</b>, so 2× speed → 2² = <b>4×</b> distance."]]
});

QB("acceleration-graphs", {
  mc: [
    ["On a velocity–time graph, the slope is…", ["acceleration", "velocity", "displacement", "position"], "Δv/Δt.", "Slope of v–t = acceleration."],
    ["The area under a velocity–time graph equals…", ["displacement", "acceleration", "speed", "time"], "v × t.", "Area = displacement."],
    ["For constant acceleration, the position–time graph is a…", ["parabola (curve)", "straight line", "horizontal line", "vertical line"], "x ∝ t².", "Parabola."],
    ["For constant acceleration, the velocity–time graph is a…", ["straight sloped line", "parabola", "horizontal line at zero", "circle"], "v = v₀ + at.", "Straight line with slope a."],
    ["For constant acceleration, the acceleration–time graph is a…", ["horizontal line", "sloped line", "parabola", "vertical line"], "a doesn't change.", "Horizontal line."],
    ["A horizontal line on a velocity–time graph (above zero) means…", ["constant velocity", "at rest", "constant acceleration", "slowing down"], "v not changing.", "Constant velocity (a = 0)."],
    ["A v–t graph goes from 0 to 12 m/s in 4 s. The acceleration is…", ["3 m/s²", "48 m/s²", "12 m/s²", "0.33 m/s²"], "Slope.", "12/4 = 3 m/s²."],
    ["The same graph (0 → 12 m/s in 4 s): the displacement is…", ["24 m", "48 m", "12 m", "3 m"], "Triangle area.", "½ × 4 × 12 = 24 m."],
    ["Where a v–t graph crosses the time axis, the object…", ["momentarily stops and changes direction", "has zero acceleration", "is at the origin", "is moving fastest"], "v = 0.", "v = 0 → turning point."],
    ["Area below the time axis on a v–t graph represents…", ["negative displacement", "positive displacement", "acceleration", "nothing"], "Negative velocity.", "Below the axis → negative displacement."]
  ],
  tf: [
    ["The slope of a velocity–time graph is acceleration.", true, "Δv/Δt.", "True."],
    ["The area under an acceleration–time graph is the change in velocity.", true, "a × t.", "True."],
    ["A straight line on a position–time graph means constant acceleration.", false, "Constant velocity.", "False."],
    ["The area under a v–t graph gives displacement.", true, "v × t.", "True."],
    ["A downward-sloping v–t line above the axis means the object is slowing down.", true, "v decreasing.", "True."],
    ["A parabola on an x–t graph means the velocity is constant.", false, "Changing slope.", "False."]
  ],
  fib: [
    ["The slope of a v–t graph equals ___.", ["acceleration"], "Δv/Δt.", "Acceleration."],
    ["The area under a v–t graph equals ___.", ["displacement", "distance"], "v·t.", "Displacement."],
    ["Under constant acceleration, an x–t graph has the shape of a ___.", ["parabola", "curve"], "x ∝ t².", "Parabola."],
    ["A flat line on an a–t graph shows ___ acceleration.", ["constant", "uniform"], "Not changing.", "Constant."]
  ],
  wr: [["Describe how the x–t, v–t and a–t graphs look for a car that speeds up with constant acceleration.", ["curve|parabola", "straight|line|linear", "horizontal|flat|constant"], 3, "One of each shape.", "x–t: an upward <b>curve (parabola)</b>; v–t: a <b>straight</b> upward-sloping line; a–t: a <b>horizontal (flat)</b> line above zero."]]
});

QB("free-fall", {
  mc: [
    ["Near Earth's surface, the acceleration due to gravity is about…", ["9.8 m/s²", "9.8 m/s", "98 m/s²", "1 m/s²"], "g.", "g ≈ 9.8 m/s² downward."],
    ["Without air resistance, a heavy ball and a light ball dropped together…", ["land at the same time", "the heavy ball lands first", "the light ball lands first", "neither falls"], "Galileo.", "All objects fall with the same acceleration in a vacuum."],
    ["An object dropped from rest falls for 2 s. Its speed is about…", ["19.6 m/s", "9.8 m/s", "4.9 m/s", "39.2 m/s"], "v = gt.", "9.8 × 2 = 19.6 m/s."],
    ["An object dropped from rest falls for 2 s. It falls about…", ["19.6 m", "9.8 m", "39.2 m", "4.9 m"], "½gt².", "½(9.8)(4) = 19.6 m."],
    ["A ball is thrown straight up. At the highest point its velocity is…", ["zero", "9.8 m/s", "maximum", "the same as at launch"], "It stops for an instant.", "v = 0 at the top."],
    ["At the top of its path, the ball's acceleration is…", ["9.8 m/s² downward", "zero", "9.8 m/s² upward", "changing direction"], "Gravity still acts.", "g = 9.8 m/s² down throughout the flight."],
    ["A feather falls slower than a hammer on Earth because of…", ["air resistance", "its smaller mass", "weaker gravity on feathers", "magnetism"], "On the Moon they fall together.", "Air resistance affects the feather much more."],
    ["On the Moon, g is about…", ["1.6 m/s²", "9.8 m/s²", "0 m/s²", "25 m/s²"], "About 1/6 of Earth's.", "g_Moon ≈ 1.62 m/s²."],
    ["A ball thrown up at 19.6 m/s takes how long to reach the top?", ["2 s", "1 s", "4 s", "19.6 s"], "t = v/g.", "19.6/9.8 = 2 s."],
    ["Terminal velocity is reached when…", ["air resistance equals the weight", "the object stops", "gravity disappears", "the object hits the ground"], "Forces balance.", "Net force = 0 → constant (terminal) velocity."]
  ],
  tf: [
    ["In free fall, all objects accelerate at the same rate if air resistance is ignored.", true, "Galileo.", "True."],
    ["A ball thrown upward has zero acceleration at its highest point.", false, "g still acts.", "False."],
    ["The time to go up equals the time to come down (same height, no air).", true, "Symmetry.", "True."],
    ["Heavier objects always fall faster.", false, "Not in a vacuum.", "False."],
    ["Each second of free fall, the speed increases by about 9.8 m/s.", true, "g.", "True."],
    ["The distance fallen in each second increases over time.", true, "Speeding up.", "True."]
  ],
  fib: [
    ["The acceleration due to gravity on Earth is about ___ m/s².", ["9.8", "9.81", "10"], "g.", "9.8."],
    ["Motion under the influence of gravity only is called ___ fall.", ["free"], "Free.", "Free fall."],
    ["The maximum constant speed of a falling object in air is ___ velocity.", ["terminal"], "T-…", "Terminal."],
    ["At the top of a vertical throw, the velocity is ___.", ["zero", "0"], "Momentarily.", "Zero."]
  ],
  wr: [["Explain why a hammer and a feather fall at the same rate on the Moon but not on Earth.", ["air|atmosphere", "same|equal|g|gravity"], 2, "What does the Moon not have?", "The Moon has <b>no air</b>, so there is no air resistance and both fall with the <b>same acceleration</b> g. On Earth, air resistance slows the feather much more."]]
});

QB("vectors", {
  mc: [
    ["A vector has…", ["magnitude and direction", "magnitude only", "direction only", "neither"], "Arrow.", "Magnitude + direction."],
    ["Which is a vector?", ["Force", "Mass", "Temperature", "Time"], "Has direction.", "Force has magnitude and direction."],
    ["Which is a scalar?", ["Speed", "Velocity", "Displacement", "Acceleration"], "No direction.", "Speed has no direction."],
    ["The x-component of a vector A at angle θ from the x-axis is…", ["A cos θ", "A sin θ", "A tan θ", "A/θ"], "Adjacent side.", "Aₓ = A cos θ."],
    ["The y-component of a vector A at angle θ from the x-axis is…", ["A sin θ", "A cos θ", "A tan θ", "θ/A"], "Opposite side.", "Aᵧ = A sin θ."],
    ["A vector has components Aₓ = 3 and Aᵧ = 4. Its magnitude is…", ["5", "7", "1", "12"], "Pythagorean theorem.", "√(9 + 16) = 5."],
    ["A 10 m/s velocity at 30° above the x-axis has an x-component of about…", ["8.7 m/s", "5.0 m/s", "10 m/s", "17 m/s"], "10 cos 30°.", "10 × 0.866 = 8.66 m/s."],
    ["The same vector (10 m/s at 30°) has a y-component of…", ["5.0 m/s", "8.7 m/s", "10 m/s", "0.5 m/s"], "10 sin 30°.", "10 × 0.5 = 5 m/s."],
    ["A vector pointing in the second quadrant has…", ["negative x and positive y components", "both positive", "both negative", "positive x and negative y"], "Upper left.", "Quadrant II: x < 0, y > 0."],
    ["The direction of a vector from its components is found using…", ["θ = tan⁻¹(Aᵧ/Aₓ)", "θ = Aₓ + Aᵧ", "θ = sin(Aₓ)", "θ = Aᵧ − Aₓ"], "Inverse tangent.", "θ = tan⁻¹(Aᵧ/Aₓ)."],
    ["A vector is drawn as…", ["an arrow whose length shows magnitude", "a dot", "a circle", "a number only"], "Length and direction.", "Arrow: length = magnitude, arrowhead = direction."]
  ],
  tf: [
    ["Velocity is a vector.", true, "Direction.", "True."],
    ["Mass is a vector.", false, "No direction.", "False."],
    ["The magnitude of a vector can never be negative.", true, "Length.", "True."],
    ["Components of a vector can be negative.", true, "Direction on an axis.", "True."],
    ["A vector at 0° has no y-component.", true, "sin 0 = 0.", "True."],
    ["Aₓ = A sin θ when θ is measured from the x-axis.", false, "Cosine.", "False. Aₓ = A cos θ."]
  ],
  fib: [
    ["A quantity with both magnitude and direction is a ___.", ["vector"], "Arrow.", "Vector."],
    ["Breaking a vector into x and y parts is called finding its ___.", ["components", "component"], "Parts.", "Components."],
    ["The magnitude from components uses the ___ theorem.", ["pythagorean", "pythagoras"], "a² + b² = c².", "Pythagorean."],
    ["Aᵧ = A ___ θ.", ["sin", "sine"], "Opposite.", "sin."]
  ],
  wr: [["Explain how to find the x and y components of a 20 N force at 40° above the horizontal.", ["cos", "sin", "15|15.3", "12|12.9|12.8"], 2, "Use cos for x and sin for y.", "Fₓ = 20 <b>cos</b> 40° ≈ <b>15.3 N</b>; Fᵧ = 20 <b>sin</b> 40° ≈ <b>12.9 N</b>."]]
});

QB("vector-addition", {
  mc: [
    ["When adding vectors graphically, you place them…", ["tip-to-tail", "tail-to-tail", "tip-to-tip", "side by side"], "Head-to-tail.", "Tip-to-tail; the resultant goes from the first tail to the last tip."],
    ["The resultant vector is…", ["the single vector equal to the sum of the vectors", "the largest vector", "always zero", "the first vector"], "Sum.", "The resultant is the vector sum."],
    ["3 m east + 4 m north has a magnitude of…", ["5 m", "7 m", "1 m", "12 m"], "Right triangle.", "√(3² + 4²) = 5 m."],
    ["5 N east + 3 N west equals…", ["2 N east", "8 N east", "2 N west", "8 N west"], "Opposite directions subtract.", "5 − 3 = 2 N east."],
    ["To subtract vector B from A, you…", ["add the negative of B (reverse B) to A", "subtract the magnitudes only", "multiply them", "reverse A"], "A − B = A + (−B).", "Flip B and add."],
    ["Two vectors of 6 and 8 units can have a resultant between…", ["2 and 14 units", "6 and 8 units", "0 and 48 units", "14 and 48 units"], "Same vs opposite directions.", "Min = 8 − 6 = 2, max = 8 + 6 = 14."],
    ["To add vectors by components, you…", ["add all x-components and add all y-components separately", "add magnitudes only", "add angles", "multiply components"], "x with x, y with y.", "Rₓ = Aₓ + Bₓ; Rᵧ = Aᵧ + Bᵧ."],
    ["A = (2, 5) and B = (4, −1). A + B = …", ["(6, 4)", "(−2, 6)", "(8, −5)", "(6, 6)"], "Add components.", "(2 + 4, 5 − 1) = (6, 4)."],
    ["Using A = (2, 5) and B = (4, −1), A − B = …", ["(−2, 6)", "(6, 4)", "(2, 4)", "(−2, 4)"], "Subtract components.", "(2 − 4, 5 − (−1)) = (−2, 6)."],
    ["Adding vectors in a different order gives…", ["the same resultant", "a different resultant", "zero", "a larger resultant"], "Commutative.", "A + B = B + A."]
  ],
  tf: [
    ["The order in which vectors are added does not change the resultant.", true, "Commutative.", "True."],
    ["You can find a resultant by adding magnitudes, even for different directions.", false, "Directions matter.", "False."],
    ["Two equal vectors in opposite directions add to zero.", true, "Cancel.", "True."],
    ["A − B is the same as A + (−B).", true, "Reverse B.", "True."],
    ["The resultant of two perpendicular vectors is found with the Pythagorean theorem.", true, "Right triangle.", "True."],
    ["The resultant is always bigger than each individual vector.", false, "Opposite vectors.", "False."]
  ],
  fib: [
    ["The sum of two or more vectors is the ___.", ["resultant"], "R.", "Resultant."],
    ["Graphical addition places vectors tip-to-___.", ["tail"], "Head-to-…", "Tail."],
    ["To subtract a vector, reverse its ___ and add.", ["direction"], "Flip it.", "Direction."],
    ["Perpendicular vectors are combined using the ___ theorem.", ["pythagorean", "pythagoras"], "a² + b² = c².", "Pythagorean."]
  ],
  wr: [["A hiker walks 6 km east and then 8 km north. Explain how to find the hiker's displacement.", ["pythag|√|square root|sqrt", "10", "tan|angle|53|north of east"], 2, "Right triangle + angle.", "Use the <b>Pythagorean theorem</b>: √(6² + 8²) = <b>10 km</b>. Direction: θ = tan⁻¹(8/6) ≈ <b>53° north of east</b>."]]
});

QB("relative-motion", {
  mc: [
    ["Relative velocity means velocity…", ["measured from a particular frame of reference", "that is always zero", "of light only", "without direction"], "Depends on viewpoint.", "Velocity always depends on the observer's reference frame."],
    ["You walk at 1 m/s toward the front of a train moving at 20 m/s. Relative to the ground you move at…", ["21 m/s", "19 m/s", "20 m/s", "1 m/s"], "Same direction: add.", "20 + 1 = 21 m/s."],
    ["You walk at 1 m/s toward the back of the same train (20 m/s). Relative to the ground you move at…", ["19 m/s forward", "21 m/s", "1 m/s backward", "20 m/s"], "Opposite: subtract.", "20 − 1 = 19 m/s forward."],
    ["Two cars drive toward each other at 25 m/s each. Their relative speed is…", ["50 m/s", "0 m/s", "25 m/s", "625 m/s"], "Approaching.", "25 + 25 = 50 m/s."],
    ["Two cars drive side by side at 25 m/s. Relative to each other they are moving at…", ["0 m/s", "50 m/s", "25 m/s", "12.5 m/s"], "Same speed and direction.", "25 − 25 = 0."],
    ["A boat moves at 4 m/s across a river with a 3 m/s current. Its resultant speed is…", ["5 m/s", "7 m/s", "1 m/s", "12 m/s"], "Perpendicular.", "√(16 + 9) = 5 m/s."],
    ["When a boat heads straight across a river, the current…", ["pushes it downstream but does not change the crossing time", "makes the crossing take longer", "has no effect at all", "stops the boat"], "Perpendicular motions are independent.", "Crossing time = width ÷ boat speed; the current only causes drift."],
    ["To land directly across a river, a boat must head…", ["partly upstream", "straight across", "downstream", "it is impossible"], "Cancel the current.", "Head upstream so part of its velocity cancels the current."],
    ["A plane flies at 200 m/s into a 50 m/s headwind. Its ground speed is…", ["150 m/s", "250 m/s", "200 m/s", "206 m/s"], "Headwind opposes.", "200 − 50 = 150 m/s."],
    ["v_AB (velocity of A relative to B) equals…", ["v_A − v_B", "v_A + v_B", "v_B − v_A", "v_A × v_B"], "Subtract the observer's velocity.", "v_AB = v_A − v_B."]
  ],
  tf: [
    ["Velocity depends on the frame of reference.", true, "Observer.", "True."],
    ["A passenger sitting on a moving bus is at rest relative to the bus.", true, "Same motion.", "True."],
    ["A tailwind decreases a plane's ground speed.", false, "Helps it.", "False. A tailwind increases ground speed."],
    ["Crossing time depends only on the velocity component across the river.", true, "Independent motions.", "True."],
    ["Two objects moving in opposite directions have a relative speed equal to the sum of their speeds.", true, "Approaching.", "True."],
    ["The current affects how long it takes to cross a river when heading straight across.", false, "Only drift.", "False."]
  ],
  fib: [
    ["The point of view from which motion is measured is the frame of ___.", ["reference"], "Viewpoint.", "Reference."],
    ["A wind blowing against a plane's motion is a ___.", ["headwind"], "Head-…", "Headwind."],
    ["A wind blowing in the same direction as the plane is a ___.", ["tailwind"], "Tail-…", "Tailwind."],
    ["For perpendicular velocities, the resultant is found with the ___ theorem.", ["pythagorean", "pythagoras"], "a² + b² = c².", "Pythagorean."]
  ],
  wr: [["A boat heads straight across a river. Explain why it lands downstream, and how the crossing time is found.", ["current|river|flow", "downstream|drift", "width|across"], 2, "Two independent motions.", "The <b>current</b> carries the boat <b>downstream</b> while it crosses. Crossing time = river <b>width</b> ÷ boat speed across; the drift = current speed × time."]]
});
