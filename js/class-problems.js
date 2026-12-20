// Class problem-solving set, based on the Grade 12 lesson slides 1.3–3.4 (problems re-worded; numbers and methods kept).
// Each problem: { ref, ctx, given: [[symbol, value, meaning]], parts: [...] }
// A part is one of:
//   { q, find, unit, calc: () => number, sf, steps: [[title, html]], hint }      → numeric answer (unit-checked)
//   { q, exact: ["43.8", ...], steps, hint }                                     → exact written answer (rounding / sig figs)
//   { q, mc: [correct, wrong, wrong, wrong], steps, hint }                        → multiple choice
// "{ans}" inside steps is replaced by the correctly rounded answer.
const G_CLASS = 9.81;
const CLASS_PROBLEMS = {};
const CP = (topic, ref, ctx, given, parts) => (CLASS_PROBLEMS[topic] = CLASS_PROBLEMS[topic] || []).push({ ref, ctx, given, parts });
const S = (t, h) => [t, h];

// ======================= 1.3 Units and Dimensions =======================
CP("units-dimensions", "Lesson 1.3 · Quick Example 1.1 & Practice Problem 10", "A tiny E. coli bacterium measures 0.005 mm long.", [["L", "0.005 mm", "length"]], [
  { q: "Express the length in meters.", find: "L", unit: "m", calc: () => 0.005 / 1000, sf: 1, hint: "1 m = 1000 mm. Write the factor so mm cancels.",
    steps: [S("Conversion factor", "0.005 mm × (1 m / 1000 mm)"), S("Answer", "<b>{ans} m</b> — meters are bigger than mm, so the number gets smaller")] },
  { q: "Express the length in kilometers.", find: "L", unit: "km", calc: () => 0.005 / 1000 / 1000, sf: 1, hint: "Convert mm → m, then m → km (1 km = 1000 m).",
    steps: [S("Chain the factors", "0.005 mm × (1 m / 1000 mm) × (1 km / 1000 m)"), S("Answer", "<b>{ans} km</b>")] }
]);
CP("units-dimensions", "Lesson 1.3 · Practice Problem 12", "A honeybee beats its wings 200 times every second.", [["f", "200 beats/s", "beats per second"]], [
  { q: "How long does one wingbeat take, in milliseconds?", find: "T", unit: "ms", calc: () => 1 / 200 * 1000, sf: 1, hint: "Time per beat T = 1/f, then convert s → ms (1 s = 1000 ms).",
    steps: [S("Time for one beat", "T = 1/f = 1/(200 /s) = 0.005 s"), S("Convert to ms", "0.005 s × (1000 ms / 1 s)"), S("Answer", "<b>{ans} ms</b>")] }
]);
CP("units-dimensions", "Lesson 1.3 · Guided Example 1.2 & Practice Problem 13", "A warehouse is measured with different units.", [["W", "1050 cm", "width"], ["H", "495 cm", "height"]], [
  { q: "If the length is 1980 cm, what is the volume in cubic meters?", find: "V", unit: "m³", calc: () => 19.8 * 10.5 * 4.95, sf: 3, hint: "Convert each length to meters first, then V = L × W × H.",
    steps: [S("Convert to meters", "1980 cm = 19.8 m, 1050 cm = 10.5 m, 495 cm = 4.95 m"), S("Multiply", "V = (19.8 m)(10.5 m)(4.95 m)"), S("Answer", "<b>V = {ans} m³</b> (m × m × m = m³)")] },
  { q: "If instead the length is 0.012 km, what is the volume in cubic meters?", find: "V", unit: "m³", calc: () => 12 * 10.5 * 4.95, sf: 3, hint: "0.012 km = 12 m.",
    steps: [S("Convert", "0.012 km = 12 m, 10.5 m, 4.95 m"), S("Multiply", "V = (12 m)(10.5 m)(4.95 m)"), S("Answer", "<b>V ≈ {ans} m³</b>")] }
]);
CP("units-dimensions", "Lesson 1.3 · Practice Problems 14–15", "Volume and mass conversions.", [["V", "1.2 L", "bottle"], ["m", "530.2 carats", "diamond"]], [
  { q: "A bottle holds 1.2 L. Express this volume in milliliters.", find: "V", unit: "mL", calc: () => 1200, sf: 2, hint: "1 L = 1000 mL.",
    steps: [S("Conversion", "1.2 L × (1000 mL / 1 L)"), S("Answer", "<b>{ans} mL</b>")] },
  { q: "A famous diamond has a mass of 530.2 carats. With 1 carat = 0.20 g and 1 kg weighing 2.21 lb, find its weight in pounds.", find: "W", unit: "lb", calc: () => 530.2 * 0.20 / 1000 * 2.21, sf: 2, hint: "Chain carat → g → kg → lb.",
    steps: [S("Chain the factors", "530.2 ct × (0.20 g / 1 ct) × (1 kg / 1000 g) × (2.21 lb / 1 kg)"), S("Calculate", "= 0.234 lb"), S("Answer", "<b>{ans} lb</b> (0.20 has 2 significant figures)")] }
]);
CP("units-dimensions", "Lesson 1.3 · Compound units & Active Example 1.3", "Speeds can be converted with a chain of factors.", [["v", "3.00 m/s / 35.0 cm/s", "speeds"]], [
  { q: "Convert 3.00 m/s to km/h.", find: "v", unit: "km/h", calc: () => 3 * 3.6, sf: 3, hint: "Multiply by (1 km/1000 m) and (3600 s/1 h).",
    steps: [S("Chain", "3.00 m/s × (1 km / 1000 m) × (3600 s / 1 h)"), S("Answer", "<b>{ans} km/h</b>")] },
  { q: "Blood moves through the aorta at 35.0 cm/s. Convert this speed to km/h.", find: "v", unit: "km/h", calc: () => 35 / 100 / 1000 * 3600, sf: 3, hint: "cm → m → km, and per second → per hour (multiply by 3600).",
    steps: [S("Chain", "35.0 cm/s × (1 m/100 cm) × (1 km/1000 m) × (3600 s/1 h)"), S("Answer", "<b>{ans} km/h</b> — multiply by 3600 when going from per-second to per-hour")] },
  { q: "Convert 316 ft to meters (1 ft = 0.3048 m).", find: "d", unit: "m", calc: () => 316 * 0.3048, sf: 3, hint: "Multiply by (0.3048 m / 1 ft).",
    steps: [S("Conversion", "316 ft × (0.3048 m / 1 ft)"), S("Answer", "<b>{ans} m</b>")] },
  { q: "Convert 0.3 Gm/s to m/s.", find: "v", unit: "m/s", calc: () => 0.3e9, sf: 1, hint: "giga = 10⁹.",
    steps: [S("Prefix", "0.3 Gm/s = 0.3 × 10⁹ m/s"), S("Answer", "<b>{ans} m/s</b>")] },
  { q: "Which is faster: 65 mi/h or 65 km/h?", mc: ["65 mi/h", "65 km/h", "They are the same speed", "It depends on the direction"], hint: "1 mi ≈ 1.609 km.",
    steps: [S("Convert", "65 mi/h × 1.609 km/mi ≈ 105 km/h"), S("Compare", "105 km/h > 65 km/h, so <b>65 mi/h is faster</b>")] }
]);
CP("units-dimensions", "Lesson 1.3 · Dimensional consistency (slides 20–21, Lesson Check 22)", "Every term in a correct equation has the same dimensions.", [["[x]", "L", "length"], ["[v]", "L/T", "velocity"], ["[a]", "L/T²", "acceleration"]], [
  { q: "Which equation is dimensionally consistent?", mc: ["x = vt", "x = v + t", "v = at²", "x = v/t"], hint: "Check that both sides reduce to the same dimension.",
    steps: [S("Check x = vt", "[vt] = (L/T)(T) = L ✓"), S("The others", "v + t adds L/T to T ✗; at² = (L/T²)(T²) = L ≠ L/T ✗; v/t = L/T² ≠ L ✗")] },
  { q: "In v_f = v_i + at, what are the dimensions of the term at?", mc: ["L/T", "L/T²", "L", "T"], hint: "(L/T²)(T) = ?",
    steps: [S("Dimensions", "[at] = (L/T²)(T) = L/T"), S("Conclusion", "Every term is L/T, so the equation is consistent ✓")] }
]);

// ======================= 1.4 Basic Math (significant figures) =======================
const sfQ = (n, ans, why) => ({ q: `How many significant figures are in <b>${n}</b>?`, exact: [String(ans)], hint: "Leading zeros never count; captive zeros count; trailing zeros count only with a decimal point.", steps: [S("Rule", why), S("Answer", `<b>${ans} significant figures</b>`)] });
CP("sig-figs", "Lesson 1.4 · Practice: count the significant figures", "Count the significant figures in each measured value.", [], [
  sfQ("274", 3, "All nonzero digits count."), sfQ("25.632", 5, "All nonzero digits count."), sfQ("9.077", 4, "The captive zero between 9 and 7 counts."),
  sfQ("32.0", 3, "The trailing zero after the decimal point counts."), sfQ("19.000", 5, "Trailing zeros after a decimal point count."),
  sfQ("0.0002", 1, "Leading zeros do not count."), sfQ("100.020", 6, "Captive zeros count and the final zero is after a decimal point."),
  sfQ("0.003040", 4, "Leading zeros don't count; 3, 0 (captive), 4 and the final 0 (after the decimal) do."), sfQ("6800.0", 5, "The decimal point makes all the trailing zeros count."),
  sfQ("0.004050", 4, "Leading zeros don't count; 4, 0, 5, 0 do.")
]);
const rQ = (val, how, why, ans, alts = []) => ({ q: `Round <b>${val}</b> to <b>${how}</b>.`, exact: [ans, ...alts], hint: "Mark the last kept digit, then look at what comes after it. An exact 5 (followed by only zeros) rounds to make the kept digit even.", steps: [S("Mark and inspect", why), S("Answer", `<b>${ans}</b>`)] });
CP("sig-figs", "Lesson 1.4 · Practice: rounding (class even-digit rule for an exact 5)", "Round each value as requested. For an exact 5 followed only by zeros, make the kept digit even.", [], [
  rQ("43.82", "3 significant figures", "43.8 | 2 → 2 < 5, keep", "43.8"), rQ("234.87", "4 significant figures", "234.8 | 7 → 7 > 5, round up", "234.9"),
  rQ("0.00299", "1 significant figure", "0.002 | 99 → round up", "0.003"), rQ("135.50", "3 significant figures", "135 | .50 → exact 5; 5 is odd so round up to make it even", "136"),
  rQ("0.000987", "2 significant figures", "0.00098 | 7 → round up", "0.00099"), rQ("78.657", "3 significant figures", "78.6 | 57 → round up", "78.7"),
  rQ("200.99", "3 significant figures", "200 | .99 → round up", "201"), rQ("6.995", "3 significant figures", "6.99 | 5 → exact 5; 9 is odd so carry", "7.00"),
  rQ("1.5050", "3 significant figures", "1.50 | 50 → exact 5; 0 is even so keep", "1.50"), rQ("0.0004501", "3 significant figures", "0.000450 | 1 → 1 < 5, keep (and keep the zero!)", "0.000450"),
  rQ("98.59", "2 significant figures", "98 | .59 → round up", "99"), rQ("0.00299", "2 significant figures", "0.0029 | 9 → round up; the trailing 0 shows 2 SF", "0.0030"),
  rQ("5.050", "2 significant figures", "5.0 | 50 → exact 5; 0 is even so keep", "5.0"), rQ("3.1462", "2 decimal places", "3.14 | 62 → round up", "3.15"),
  rQ("12.845 s", "2 decimal places (even rule)", "12.84 | 5 → exact 5; 4 is even so keep", "12.84", ["12.84 s"]), rQ("2.9979 × 10⁸ m/s", "3 significant figures", "2.99 | 79 → round up → 3.00", "3.00 × 10^8", ["3.00x10^8", "3.00e8", "3.00 x 10^8", "3.00×10^8", "3.00 × 10^8 m/s"])
]);
const sciQ = (val, ans, n) => ({ q: `Write <b>${val}</b> in scientific notation.`, find: "", unit: "", calc: () => ans, sf: n, sci: true, hint: "Move the decimal so the coefficient is between 1 and 10; count the moves.", steps: [S("Move the decimal", `coefficient between 1 and 10`), S("Answer", "<b>{ans}</b>")] });
CP("sig-figs", "Lesson 1.4 · Practice: scientific notation", "Convert each value to scientific notation, then do the operations.", [], [
  sciQ("45 600", 45600, 3), sciQ("3 920 000", 3920000, 3), sciQ("0.00078", 0.00078, 2), sciQ("0.052", 0.052, 2), sciQ("0.0000003", 3e-7, 1),
  { q: "Calculate (3 × 10⁴)(2 × 10³).", find: "", unit: "", calc: () => 6e7, sf: 1, sci: true, hint: "Multiply coefficients, add exponents.", steps: [S("Coefficients", "3 × 2 = 6"), S("Exponents", "10⁴⁺³ = 10⁷"), S("Answer", "<b>{ans}</b>")] },
  { q: "Calculate (6 × 10⁶) ÷ (2 × 10²).", find: "", unit: "", calc: () => 3e4, sf: 1, sci: true, hint: "Divide coefficients, subtract exponents.", steps: [S("Coefficients", "6 ÷ 2 = 3"), S("Exponents", "10⁶⁻² = 10⁴"), S("Answer", "<b>{ans}</b>")] },
  { q: "Calculate (7.5 × 10⁰) ÷ (3 × 10⁻⁵).", find: "", unit: "", calc: () => 2.5e5, sf: 2, sci: true, hint: "Subtracting a negative exponent adds.", steps: [S("Coefficients", "7.5 ÷ 3 = 2.5"), S("Exponents", "10⁰⁻⁽⁻⁵⁾ = 10⁵"), S("Answer", "<b>{ans}</b>")] },
  { q: "Calculate (2.4 × 10⁻⁴)(5 × 10⁵).", find: "", unit: "", calc: () => 120, sf: 2, sci: true, hint: "12 × 10¹ must be normalized.", steps: [S("Multiply", "2.4 × 5 = 12; 10⁻⁴⁺⁵ = 10¹ → 12 × 10¹"), S("Normalize", "<b>{ans}</b>")] }
]);
CP("sig-figs", "Lesson 1.4 · Guided Example 1.4 & Practice Problems 23–27", "Use the calculation rules: × and ÷ → fewest significant figures; + and − → fewest decimal places.", [], [
  { q: "A tortoise moves at 2.51 cm/s for 52.23 s. How far does it go?", find: "d", unit: "cm", calc: () => 2.51 * 52.23, sf: 3, hint: "d = vt; the answer has 3 SF (from 2.51).", steps: [S("Equation", "d = vt"), S("Substitute", "d = (2.51 cm/s)(52.23 s) = 131.097… cm"), S("Round to 3 SF", "<b>d = {ans} cm</b>")] },
  { q: "The same tortoise (2.51 cm/s) walks 17 cm. How long does it take?", find: "t", unit: "s", calc: () => 17 / 2.51, sf: 2, hint: "t = d/v; 17 has only 2 SF.", steps: [S("Rearrange", "t = d / v"), S("Substitute", "t = 17 cm ÷ 2.51 cm/s = 6.77… s"), S("Round to 2 SF", "<b>t = {ans} s</b>")] },
  { q: "Find the area of a circle with radius 12.77 m.", find: "A", unit: "m²", calc: () => Math.PI * 12.77 ** 2, sf: 4, hint: "A = πr². π is exact, so r controls the SF (4).", steps: [S("Equation", "A = πr²"), S("Substitute", "A = π(12.77 m)² = 512.31… m²"), S("Round to 4 SF", "<b>A = {ans} m²</b>")] },
  { q: "A triangular sail has height 4.1 m and base 6.15 m. Find its area.", find: "A", unit: "m²", calc: () => 0.5 * 6.15 * 4.1, sf: 2, hint: "A = ½bh; ½ is exact; 4.1 has 2 SF.", steps: [S("Equation", "A = ½bh"), S("Substitute", "A = ½(6.15 m)(4.1 m) = 12.6 m²"), S("Round to 2 SF", "<b>A = {ans} m²</b>")] },
  { q: "Three fish have masses 1.07 kg, 6.0 kg and 6.05 kg. What is the total mass?", find: "m", unit: "kg", calc: () => 13.1, sf: 3, hint: "Addition: round to the fewest decimal places (6.0 → tenths).", steps: [S("Add", "1.07 + 6.0 + 6.05 = 13.12 kg"), S("Round to tenths", "<b>{ans} kg</b>")] },
  { q: "A sheet of paper is 25.2 cm tall and 18.1 cm wide. What is its perimeter?", find: "P", unit: "cm", calc: () => 2 * (25.2 + 18.1), sf: 3, hint: "P = 2(L + W); the 2 is exact.", steps: [S("Equation", "P = 2(L + W)"), S("Substitute", "P = 2(25.2 cm + 18.1 cm) = 86.6 cm"), S("Answer", "<b>P = {ans} cm</b>")] },
  { q: "Two raspberry flats have masses 5.7 kg and 3.25 kg. Report the total mass correctly.", exact: ["9.0", "9.0 kg"], hint: "5.7 is known only to the tenths place. 8.95 → exact 5: use the even rule.", steps: [S("Add", "5.7 + 3.25 = 8.95 kg"), S("Round to tenths", "8.9 | 5 → exact 5, 9 is odd so round up"), S("Answer", "<b>9.0 kg</b>")] },
  { q: "Add 2.2 m/s + 5.225 m/s and report correctly.", exact: ["7.4", "7.4 m/s"], hint: "Fewest decimal places: 2.2 → tenths.", steps: [S("Add", "7.425 m/s"), S("Round to tenths", "<b>7.4 m/s</b>")] }
]);
CP("sig-figs", "Lesson 1.4 · Powers of ten in context", "Use scientific notation in real problems.", [["c", "3.00 × 10⁸ m/s", "speed of radio waves"]], [
  { q: "The Sun–Earth distance is 1.496 × 10¹¹ m. How long does a radio signal take to travel it?", find: "t", unit: "s", calc: () => 1.496e11 / 3.00e8, sf: 3, hint: "t = d / v.", steps: [S("Equation", "t = d / v"), S("Substitute", "t = (1.496 × 10¹¹ m) ÷ (3.00 × 10⁸ m/s)"), S("Answer", "<b>t = {ans} s</b> (about 8.3 minutes)")] },
  { q: "One sand grain has mass 5.0 × 10⁻⁷ kg. Find the mass of 2.0 × 10⁴ grains.", find: "m", unit: "kg", calc: () => 5.0e-7 * 2.0e4, sf: 2, hint: "Multiply coefficients and add exponents.", steps: [S("Multiply", "(5.0 × 10⁻⁷ kg)(2.0 × 10⁴) = 10 × 10⁻³ kg"), S("Normalize", "<b>{ans} kg</b>")] }
]);

// ======================= 1.5 Problem Solving =======================
CP("graphing-tools", "Lesson 1.5 · We Do: phone battery", "A phone battery stores 1.15 × 10⁴ J and the phone uses 3.4 × 10² J every minute.", [["E", "1.15 × 10⁴ J", "stored energy"], ["rate", "3.4 × 10² J/min", "energy used per minute"]], [
  { q: "Estimate how long the phone can operate.", find: "t", unit: "min", calc: () => 1.15e4 / 3.4e2, sf: 2, hint: "t = E ÷ rate. 3.4 × 10² has 2 SF.", steps: [S("Equation", "t = E / rate"), S("Substitute", "t = (1.15 × 10⁴ J) ÷ (3.4 × 10² J/min) = 33.8… min"), S("Report 2 SF", "<b>t = {ans} min</b>"), S("Check", "10⁴/10² ≈ 10² min — 34 min is reasonable")] }
]);
CP("graphing-tools", "Lesson 1.5 · You Do: average speed", "A car travels 247.85 km in 3.005 h.", [["d", "247.85 km", "distance"], ["t", "3.005 h", "time"]], [
  { q: "Find the average speed to 3 significant figures.", find: "v", unit: "km/h", calc: () => 247.85 / 3.005, sf: 3, hint: "v = d/t; keep all digits, round once at the end.", steps: [S("Equation", "v = d / t"), S("Substitute", "v = 247.85 km ÷ 3.005 h = 82.479… km/h"), S("Round to 3 SF", "<b>v = {ans} km/h</b>")] }
]);
CP("graphing-tools", "Lesson 1.4 · Algebra quick check", "Rearrange each equation for the named variable before substituting numbers.", [], [
  { q: "Rearrange F = ma for a.", mc: ["a = F/m", "a = Fm", "a = m/F", "a = F − m"], hint: "Divide both sides by m.", steps: [S("Undo multiplication", "Divide both sides by m"), S("Answer", "<b>a = F / m</b>")] },
  { q: "Rearrange ρ = m/V for V.", mc: ["V = m/ρ", "V = ρm", "V = ρ/m", "V = m − ρ"], hint: "Multiply by V, then divide by ρ.", steps: [S("Multiply by V", "ρV = m"), S("Divide by ρ", "<b>V = m / ρ</b>")] },
  { q: "Rearrange A = πr² for r.", mc: ["r = √(A/π)", "r = A/π", "r = √(πA)", "r = (A/π)²"], hint: "Divide by π, then take the square root.", steps: [S("Divide by π", "r² = A/π"), S("Square root", "<b>r = √(A/π)</b>")] },
  { q: "Order from least to greatest: 0.035, 41, 2.9, 0.007, 0.12", mc: ["0.007, 0.035, 0.12, 2.9, 41", "0.035, 0.007, 0.12, 2.9, 41", "0.007, 0.12, 0.035, 2.9, 41", "41, 2.9, 0.12, 0.035, 0.007"], hint: "Write them as powers of ten: 7 × 10⁻³, 3.5 × 10⁻², …", steps: [S("Powers of ten", "7×10⁻³ < 3.5×10⁻² < 1.2×10⁻¹ < 2.9×10⁰ < 4.1×10¹")] }
]);

// ======================= 2.1 Describing Motion =======================
CP("describing-motion", "Lesson 2.1 · Quick Example 2.1 & Practice Problem 1", "Along a straight road: your friend's house is the origin (0 km), your house is at 2.1 km and the grocery store is at 6.4 km.", [["x_friend", "0 km", "origin"], ["x_house", "2.1 km", "your house"], ["x_store", "6.4 km", "grocery store"]], [
  { q: "What distance do you travel going from the grocery store to your friend's house?", find: "d", unit: "km", calc: () => 6.4, sf: 2, hint: "Distance is always positive, even when you travel in the negative direction.", steps: [S("Path", "store (6.4 km) → friend (0 km)"), S("Answer", "<b>d = {ans} km</b> (positive)")] },
  { q: "What is your displacement for that same trip (store → friend's house)?", find: "Δx", unit: "km", calc: () => 0 - 6.4, sf: 2, hint: "Δx = final − initial.", steps: [S("Displacement", "Δx = x_f − x_i = 0 km − 6.4 km"), S("Answer", "<b>Δx = {ans} km</b> (negative direction)")] },
  { q: "Trip: your house → grocery store → friend's house → back to your house. What is the total distance?", find: "d", unit: "km", calc: () => 4.3 + 6.4 + 2.1, sf: 3, hint: "List the three legs and add their lengths.", steps: [S("Legs", "house→store 4.3 km, store→friend 6.4 km, friend→house 2.1 km"), S("Add", "<b>d = {ans} km</b>")] },
  { q: "For the same round trip, what is your displacement?", find: "Δx", unit: "km", calc: () => 0, sf: 1, hint: "Where do you finish compared with where you started?", steps: [S("Start and finish", "Both at your house (2.1 km)"), S("Answer", "<b>Δx = 0 km</b>")] }
]);
CP("describing-motion", "Lesson 2.1 · Lesson Check 7 (golfer)", "A golf ball is putted from 5.0 m away from the hole. It rolls straight in the + direction, overshoots by 1.2 m, and is then putted back into the hole.", [["d_hole", "5.0 m", "start to hole"], ["overshoot", "1.2 m", "past the hole"]], [
  { q: "What total distance does the ball travel?", find: "d", unit: "m", calc: () => 5.0 + 1.2 + 1.2, sf: 2, hint: "Out past the hole, then back.", steps: [S("Path", "(5.0 m + 1.2 m) + 1.2 m"), S("Answer", "<b>d = {ans} m</b>")] },
  { q: "What is the ball's displacement?", find: "Δx", unit: "m", calc: () => 5.0, sf: 2, hint: "Only the start and the final position (the hole) matter.", steps: [S("Displacement", "Δx = x_hole − x_start"), S("Answer", "<b>Δx = +{ans} m</b>")] }
]);
CP("describing-motion", "Lesson 2.1 · Lesson Check 8 (billiard ball)", "A billiard ball rolls 22 cm in the + direction, rebounds off the cushion, and stops 7.5 cm behind where it started.", [["out", "22 cm", "forward"], ["behind", "7.5 cm", "behind the start"]], [
  { q: "What distance does the ball cover?", find: "d", unit: "cm", calc: () => 22 + 22 + 7.5, sf: 2, hint: "The return trip passes the start and continues 7.5 cm.", steps: [S("Return leg", "22 cm + 7.5 cm = 29.5 cm"), S("Total", "22 cm + 29.5 cm = 51.5 cm"), S("Answer", "<b>d ≈ {ans} cm</b>")] },
  { q: "What is the ball's displacement?", find: "Δx", unit: "cm", calc: () => -7.5, sf: 2, hint: "It ends 7.5 cm behind the start.", steps: [S("Displacement", "final − initial = −7.5 cm − 0"), S("Answer", "<b>Δx = {ans} cm</b>")] }
]);
CP("describing-motion", "Lesson 2.1 · Lesson Check 9 (train) & Exit Ticket", "Straight-line trips with a turn-around.", [], [
  { q: "A train goes 5.9 km in the + direction, then backs up 3.8 km. What distance does it cover?", find: "d", unit: "km", calc: () => 5.9 + 3.8, sf: 2, hint: "Distance adds both legs.", steps: [S("Add", "5.9 km + 3.8 km"), S("Answer", "<b>d = {ans} km</b>")] },
  { q: "For the same train, what is its displacement?", find: "Δx", unit: "km", calc: () => 5.9 - 3.8, sf: 2, hint: "Displacement subtracts the backward leg.", steps: [S("Subtract", "5.9 km − 3.8 km"), S("Answer", "<b>Δx = +{ans} km</b> — smaller than the distance")] },
  { q: "A student walks 6 m east, then 2 m west. What is the displacement (east = +)?", find: "Δx", unit: "m", calc: () => 4, sf: 1, hint: "+6 m + (−2 m).", steps: [S("Add with signs", "+6 m − 2 m"), S("Answer", "<b>Δx = +{ans} m</b> (4 m east). Distance = 8 m")] }
]);

// ======================= 2.2 Speed and Velocity =======================
CP("speed-velocity", "Lesson 2.2 · Guided Example 2.3 & Practice Problem 10", "A kingfisher dives straight down to catch a fish.", [["d", "7.0 m", "dive height"], ["v", "4.00 m/s", "average speed"]], [
  { q: "If it dives 7.0 m at an average speed of 4.00 m/s, how long does the dive take?", find: "t", unit: "s", calc: () => 7.0 / 4.00, sf: 2, hint: "Rearrange: time = distance ÷ speed.", steps: [S("Rearrange", "t = d / v"), S("Substitute", "t = 7.0 m ÷ 4.00 m/s"), S("Answer", "<b>t = {ans} s</b> (2 SF)")] },
  { q: "Another dive lasts 1.4 s at an average speed of 4.6 m/s. From what height did it dive?", find: "d", unit: "m", calc: () => 4.6 * 1.4, sf: 2, hint: "distance = speed × time.", steps: [S("Equation", "d = v × t"), S("Substitute", "d = (4.6 m/s)(1.4 s) = 6.44 m"), S("Answer", "<b>d = {ans} m</b>")] }
]);
CP("speed-velocity", "Lesson 2.2 · Practice Problems 11–12", "Distance = speed × time problems.", [], [
  { q: "You hear thunder 3.5 s after a lightning flash. Sound travels at 340 m/s. How far away was the strike (in meters)?", find: "d", unit: "m", calc: () => 340 * 3.5, sf: 2, hint: "Light arrives almost instantly — use the sound's travel time.", steps: [S("Equation", "d = v t"), S("Substitute", "d = (340 m/s)(3.5 s) = 1190 m"), S("Answer", "<b>d = {ans} m</b> = 1.2 km")] },
  { q: "A red kangaroo hops at 65 km/h. How far (in km) does it go in 3.2 minutes?", find: "d", unit: "km", calc: () => 65 * 3.2 / 60, sf: 2, hint: "Convert 3.2 min to hours first.", steps: [S("Convert", "3.2 min = 3.2/60 h = 0.0533 h"), S("Multiply", "d = (65 km/h)(0.0533 h)"), S("Answer", "<b>d = {ans} km</b>")] },
  { q: "At 65 km/h, how many seconds does the kangaroo take to hop 0.25 km?", find: "t", unit: "s", calc: () => 0.25 / 65 * 3600, sf: 2, hint: "t = d/v in hours, then × 3600 s/h.", steps: [S("Time in hours", "t = 0.25 km ÷ 65 km/h = 0.003846 h"), S("Convert", "× 3600 s/h"), S("Answer", "<b>t = {ans} s</b>")] },
  { q: "A finch rides a tortoise at 0.060 m/s for 1.2 min, then flies the same direction at 13 m/s for 1.2 min. What is its average speed over the 2.4 min?", find: "v", unit: "m/s", calc: () => (0.060 * 72 + 13 * 72) / 144, sf: 2, hint: "Find both distances (1.2 min = 72 s), add, then divide by the total time.", steps: [S("Stage 1", "d₁ = (0.060 m/s)(72 s) = 4.32 m"), S("Stage 2", "d₂ = (13 m/s)(72 s) = 936 m"), S("Average", "v = (4.32 m + 936 m) ÷ 144 s"), S("Answer", "<b>v = {ans} m/s</b>")] }
]);
CP("speed-velocity", "Lesson 2.2 · Guided Example 2.5 & Practice Problem 14", "An athlete sprints 50.0 m in 6.00 s, stops, and walks back to the start in 40.0 s. The sprint direction is +.", [["Δx_sprint", "+50.0 m", "sprint"], ["t_sprint", "6.00 s", ""], ["t_walk", "40.0 s", "walk back"]], [
  { q: "What is the average sprint velocity?", find: "v_av", unit: "m/s", calc: () => 50 / 6, sf: 3, hint: "v_av = Δx / Δt.", steps: [S("Equation", "v_av = Δx / Δt"), S("Substitute", "v_av = (50.0 m − 0 m) ÷ 6.00 s"), S("Answer", "<b>v_av = +{ans} m/s</b>")] },
  { q: "What is the average walking velocity?", find: "v_av", unit: "m/s", calc: () => -50 / 40, sf: 3, hint: "The walk goes in the − direction.", steps: [S("Substitute", "v_av = (0 m − 50.0 m) ÷ 40.0 s"), S("Answer", "<b>v_av = {ans} m/s</b> (negative = back toward the start)")] },
  { q: "What is the average SPEED for the whole round trip?", find: "v", unit: "m/s", calc: () => 100 / 46, sf: 3, hint: "Total distance ÷ total time.", steps: [S("Totals", "distance = 100.0 m, time = 46.0 s"), S("Answer", "<b>average speed = {ans} m/s</b> (average velocity = 0)")] },
  { q: "If the walking velocity were −1.50 m/s instead, how long would the walk back take?", find: "Δt", unit: "s", calc: () => -50 / -1.5, sf: 3, hint: "Δt = Δx ÷ v_av; both are negative.", steps: [S("Rearrange", "Δt = Δx / v_av"), S("Substitute", "Δt = (−50.0 m) ÷ (−1.50 m/s)"), S("Answer", "<b>Δt = {ans} s</b> — the negatives cancel")] }
]);
CP("speed-velocity", "Lesson 2.2 · Conceptual Example 2.4, Lesson Checks 22–25", "Average speed = total distance ÷ total time.", [], [
  { q: "You bike 1 km at 10 km/h and then 1 km at 30 km/h. What is your average speed?", find: "v", unit: "km/h", calc: () => 2 / (0.1 + 1 / 30), sf: 2, hint: "Find the time for each 1-km part first.", steps: [S("Times", "t₁ = 0.10 h, t₂ = 0.033 h"), S("Average", "2 km ÷ 0.133 h"), S("Answer", "<b>{ans} km/h</b> — less than 20 km/h because more time is spent going slowly")] },
  { q: "A sprinter runs 100 m in 9.58 s. What is the average speed in m/s?", find: "v", unit: "m/s", calc: () => 100 / 9.58, sf: 3, hint: "v = d/t.", steps: [S("Substitute", "v = 100 m ÷ 9.58 s"), S("Answer", "<b>v = {ans} m/s</b> (× 3.6 = 37.6 km/h)")] },
  { q: "Radio waves (3.00 × 10⁸ m/s) travel from Earth to the Moon (384,400 km) and back. How long does that take?", find: "t", unit: "s", calc: () => 2 * 384400 / 300000, sf: 2, hint: "Use twice the Earth–Moon distance.", steps: [S("Round trip", "2 × 384,400 km = 768,800 km"), S("Time", "t = 768,800 km ÷ 300,000 km/s"), S("Answer", "<b>t ≈ {ans} s</b>")] },
  { q: "A train goes 2 km at 20.0 m/s, then 2 km at 30.0 m/s. What is its average speed?", find: "v", unit: "m/s", calc: () => 4000 / (100 + 2000 / 30), sf: 3, hint: "t₁ = 2000 m ÷ 20.0 m/s, t₂ = 2000 m ÷ 30.0 m/s.", steps: [S("Times", "t₁ = 100 s, t₂ = 66.7 s"), S("Average", "4000 m ÷ 166.7 s"), S("Answer", "<b>{ans} m/s</b> — less than 25 m/s")] },
  { q: "A car travels 120 m in 8.0 s. What is its average speed?", find: "v", unit: "m/s", calc: () => 15, sf: 2, hint: "v = d/t.", steps: [S("Substitute", "v = 120 m ÷ 8.0 s"), S("Answer", "<b>v = {ans} m/s</b>")] },
  { q: "Around the world (40,075 km) in 80 days: what is the approximate average speed in km/h?", find: "v", unit: "km/h", calc: () => 40075 / 1920, sf: 2, hint: "80 days × 24 h/day = 1920 h.", steps: [S("Time", "80 × 24 h = 1920 h"), S("Speed", "40,075 km ÷ 1920 h"), S("Answer", "<b>≈ {ans} km/h</b> (average velocity ≈ 0 — it ends where it started)")] },
  { q: "North is +. Train A: north at 10 m/s. Train B: south, 900 m in 1 min. Train C: south at twice A's speed. Train D: north, 24 m in 2 s. Rank by velocity, most negative to most positive.", mc: ["C, B, A, D", "B, C, A, D", "A, D, B, C", "C, B, D, A"], hint: "Convert each to a signed velocity in m/s.", steps: [S("Velocities", "A = +10, B = −15, C = −20, D = +12 (m/s)"), S("Answer", "<b>C < B < A < D</b>")] }
]);

// ======================= 2.3 Position-Time Graphs =======================
CP("position-time", "Lesson 2.3 · Do Now & Table 2.1 worked example", "A cart's position-time data: (0.0 s, 0.0 m), (1.0 s, 0.5 m), (2.0 s, 1.0 m), (3.0 s, 1.5 m), (4.0 s, 2.0 m), (5.0 s, 2.5 m).", [["(t₁, x₁)", "(1.0 s, 0.5 m)", "point 1"], ["(t₂, x₂)", "(4.0 s, 2.0 m)", "point 2"]], [
  { q: "Find the average velocity (the slope) using the two points.", find: "v", unit: "m/s", calc: () => 1.5 / 3, sf: 2, hint: "slope = Δx / Δt.", steps: [S("Slope", "v = (2.0 m − 0.5 m) ÷ (4.0 s − 1.0 s) = 1.5 m ÷ 3.0 s"), S("Answer", "<b>v = +{ans} m/s</b>")] },
  { q: "Interpolate: what is the position at t = 2.5 s?", find: "x", unit: "m", calc: () => 1.25, sf: 3, hint: "Read the line between the measured points (x = 0.50t).", steps: [S("Use the line", "x = (0.50 m/s)(2.5 s)"), S("Answer", "<b>x = {ans} m</b> (inside the data → interpolation)")] },
  { q: "Extrapolate: predict the position at t = 6.0 s.", find: "x", unit: "m", calc: () => 3.0, sf: 2, hint: "Extend the line beyond the data.", steps: [S("Extend the line", "x = (0.50 m/s)(6.0 s)"), S("Answer", "<b>x ≈ {ans} m</b> — valid only if the motion continues the same way")] },
  { q: "A different cart moves from 1.0 m to 4.0 m in 6.0 s. What is its average velocity?", find: "v", unit: "m/s", calc: () => 0.5, sf: 2, hint: "Displacement ÷ time.", steps: [S("Displacement", "Δx = 4.0 m − 1.0 m = 3.0 m"), S("Velocity", "v = 3.0 m ÷ 6.0 s"), S("Answer", "<b>v = +{ans} m/s</b>")] }
]);
CP("position-time", "Lesson 2.3 · Tangent practice, Exit Ticket & Lesson Check 32", "Slopes of lines and tangents on position-time graphs.", [], [
  { q: "A tangent line passes through (1.0 s, 0.0 m) and (4.0 s, 6.0 m). What is the instantaneous velocity at that point?", find: "v", unit: "m/s", calc: () => 2, sf: 2, hint: "The slope of the tangent = instantaneous velocity.", steps: [S("Slope", "(6.0 m − 0.0 m) ÷ (4.0 s − 1.0 s)"), S("Answer", "<b>v = +{ans} m/s</b>")] },
  { q: "A straight line passes through (1.0 s, 5.0 m) and (5.0 s, 1.0 m). What is the velocity?", find: "v", unit: "m/s", calc: () => -1, sf: 2, hint: "Slope = (x₂ − x₁)/(t₂ − t₁).", steps: [S("Slope", "(1.0 m − 5.0 m) ÷ (5.0 s − 1.0 s) = −4.0 m ÷ 4.0 s"), S("Answer", "<b>v = {ans} m/s</b> — moving in the − direction at 1.0 m/s")] },
  { q: "A tennis player's net displacement is −1 m in 5 s. What is the average velocity?", find: "v", unit: "m/s", calc: () => -0.2, sf: 2, hint: "Use only the endpoints.", steps: [S("Velocity", "v = −1 m ÷ 5 s"), S("Answer", "<b>v = {ans} m/s</b>")] }
]);
CP("position-time", "Lesson 2.3 · Practice Problem 26 (parade float)", "A parade float starts at x = 0 at t = 0, moves at 2.0 m/s for 5 s, stops for 5 s, then moves at 1.0 m/s in the same direction.", [["v₁", "2.0 m/s", "0–5 s"], ["v₂", "0 m/s", "5–10 s"], ["v₃", "1.0 m/s", "10–15 s"]], [
  { q: "Where is the float at t = 2 s?", find: "x", unit: "m", calc: () => 4, sf: 1, hint: "x = v t during the first interval.", steps: [S("First interval", "x = (2.0 m/s)(2 s)"), S("Answer", "<b>x = {ans} m</b>")] },
  { q: "Where is the float at t = 11 s?", find: "x", unit: "m", calc: () => 11, sf: 2, hint: "At 5 s it's at 10 m, stays there until 10 s, then moves at 1.0 m/s.", steps: [S("Key points", "(5 s, 10 m) → (10 s, 10 m)"), S("Last interval", "x = 10 m + (1.0 m/s)(1 s)"), S("Answer", "<b>x = {ans} m</b>")] }
]);

// ======================= 2.4 Equation of Motion (constant velocity) =======================
CP("equations-motion", "Lesson 2.4 · Quick Example 2.6 & Exit Ticket", "Use x_f = x_i + vt for constant velocity.", [], [
  { q: "A skateboarder starts at 1.5 m and moves at a constant 3.0 m/s. Where is she at t = 2.5 s?", find: "x_f", unit: "m", calc: () => 1.5 + 3 * 2.5, sf: 2, hint: "x_f = x_i + vt.", steps: [S("Equation", "x_f = 1.5 m + (3.0 m/s)t"), S("Substitute", "x_f = 1.5 m + (3.0 m/s)(2.5 s) = 1.5 m + 7.5 m"), S("Answer", "<b>x_f = {ans} m</b>")] },
  { q: "An object follows x = 6 m + (−2 m/s)t. Where is it at t = 4 s?", find: "x", unit: "m", calc: () => 6 - 8, sf: 1, hint: "Substitute t = 4 s.", steps: [S("Substitute", "x = 6 m + (−2 m/s)(4 s)"), S("Answer", "<b>x = {ans} m</b> — the negative velocity means it moves toward −x")] },
  { q: "A ball's position is x = 3.0 m + (−5.0 m/s)t. What is its position at 1.5 s?", find: "x", unit: "m", calc: () => 3 - 7.5, sf: 2, hint: "Substitute t = 1.5 s.", steps: [S("Substitute", "x = 3.0 m + (−5.0 m/s)(1.5 s)"), S("Answer", "<b>x = {ans} m</b>")] }
]);
CP("equations-motion", "Lesson 2.4 · Practice Problems 35–36", "Reading and writing position-time equations.", [], [
  { q: "A bunny's motion is x_f = 8.3 m + (2.2 m/s)t. What is its velocity?", find: "v", unit: "m/s", calc: () => 2.2, sf: 2, hint: "The number multiplying t is the velocity.", steps: [S("Match to x_f = x_i + vt", "x_i = 8.3 m, v = 2.2 m/s"), S("Answer", "<b>v = {ans} m/s</b>")] },
  { q: "A bowling ball moves at constant velocity from 1.6 m to 7.8 m in 3.1 s. What is its velocity?", find: "v", unit: "m/s", calc: () => (7.8 - 1.6) / 3.1, sf: 2, hint: "v = Δx / t.", steps: [S("Velocity", "v = (7.8 m − 1.6 m) ÷ 3.1 s"), S("Answer", "<b>v = {ans} m/s</b> → x_f = 1.6 m + (2.0 m/s)t")] },
  { q: "For the same bowling ball, at what time is it at 8.6 m?", find: "t", unit: "s", calc: () => (8.6 - 1.6) / 2.0, sf: 2, hint: "Solve 8.6 = 1.6 + 2.0t for t.", steps: [S("Rearrange", "t = (x_f − x_i) / v"), S("Substitute", "t = (8.6 m − 1.6 m) ÷ 2.0 m/s"), S("Answer", "<b>t = {ans} s</b>")] }
]);
CP("equations-motion", "Lesson 2.4 · Guided Example 2.7 & Practice Problems 38–39", "Two objects meet when their positions are equal at the same time.", [["you", "x = (4.20 m/s)t", "on the walkway"], ["friend", "x = 7.8 m + (2.30 m/s)t", "walking"]], [
  { q: "On the moving walkway (4.20 m/s) you catch your friend (7.8 m ahead, 2.30 m/s) at t = 4.10 s. Where do you meet?", find: "x", unit: "m", calc: () => 4.2 * 4.1, sf: 3, hint: "Substitute t = 4.10 s into either equation.", steps: [S("You", "x = (4.20 m/s)(4.10 s) = 17.2 m"), S("Friend (check)", "x = 7.8 m + (2.30 m/s)(4.10 s) = 17.2 m"), S("Answer", "<b>x = {ans} m</b>")] },
  { q: "If your friend stops walking 2.2 s after you step on, how long does it take you to catch up?", find: "t", unit: "s", calc: () => (7.8 + 2.3 * 2.2) / 4.2, sf: 2, hint: "Find where the friend stops, then t = position ÷ 4.20 m/s.", steps: [S("Friend stops at", "7.8 m + (2.30 m/s)(2.2 s) = 12.9 m"), S("Your time", "t = 12.9 m ÷ 4.20 m/s"), S("Answer", "<b>t ≈ {ans} s</b> after you step on")] },
  { q: "Your car (26 m/s) and an oncoming truck (31 m/s) are 420 m apart at t = 0. When do you pass each other?", find: "t", unit: "s", calc: () => 420 / 57, sf: 2, hint: "Car: x = 26t. Truck: x = 420 − 31t. Set them equal.", steps: [S("Equations", "x_car = (26 m/s)t, x_truck = 420 m − (31 m/s)t"), S("Set equal", "26t = 420 − 31t → 57t = 420"), S("Answer", "<b>t ≈ {ans} s</b>")] }
]);
CP("equations-motion", "Lesson 2.4 · Lesson Checks 42–45", "Two bicycles: x₁ = −4.0 m + (2.5 m/s)t and x₂ = 6.7 m + (−3.5 m/s)t. Two bumper cars: x₁ = −4.0 m + (1.5 m/s)t and x₂ = 8.8 m + (−2.5 m/s)t.", [], [
  { q: "Which bicycle has the greater speed?", mc: ["Bicycle 2 (3.5 m/s)", "Bicycle 1 (2.5 m/s)", "They have the same speed", "You can't tell without a graph"], hint: "Speed is the size of the velocity — ignore the sign.", steps: [S("Speeds", "|2.5| = 2.5 m/s, |−3.5| = 3.5 m/s"), S("Answer", "<b>Bicycle 2</b>")] },
  { q: "How far apart are the bicycles at t = 0?", find: "d", unit: "m", calc: () => 6.7 + 4.0, sf: 3, hint: "Subtract the initial positions.", steps: [S("Separation", "6.7 m − (−4.0 m)"), S("Answer", "<b>{ans} m</b>")] },
  { q: "How far apart are the bicycles at t = 1 s?", find: "d", unit: "m", calc: () => (6.7 - 3.5) - (-4.0 + 2.5), sf: 2, hint: "Find both positions at t = 1 s.", steps: [S("Positions", "x₁ = −1.5 m, x₂ = 3.2 m"), S("Answer", "<b>{ans} m</b>")] },
  { q: "At what time do the bumper cars collide?", find: "t", unit: "s", calc: () => 12.8 / 4.0, sf: 2, hint: "Set x₁ = x₂.", steps: [S("Set equal", "−4.0 + 1.5t = 8.8 − 2.5t"), S("Solve", "4.0t = 12.8"), S("Answer", "<b>t = {ans} s</b>")] }
]);

// ======================= 3.1 Acceleration =======================
CP("acceleration", "Lesson 3.1 · Quick Example 3.2 & Study Guide sample", "Average acceleration a_av = (v_f − v_i) / Δt.", [], [
  { q: "A car goes from 0 to 26.8 m/s in 6.2 s. What is its average acceleration?", find: "a_av", unit: "m/s²", calc: () => 26.8 / 6.2, sf: 2, hint: "a_av = Δv / Δt.", steps: [S("Substitute", "a_av = (26.8 m/s − 0 m/s) ÷ 6.2 s"), S("Answer", "<b>a_av = +{ans} m/s²</b>")] },
  { q: "A drag racer slows from 130 m/s to 45 m/s in 3.0 s. What is its acceleration?", find: "a_av", unit: "m/s²", calc: () => (45 - 130) / 3, sf: 2, hint: "Final minus initial — keep the sign.", steps: [S("Substitute", "a_av = (45 m/s − 130 m/s) ÷ 3.0 s"), S("Answer", "<b>a_av = {ans} m/s²</b> — positive velocity, negative acceleration → slowing down")] },
  { q: "A weather probe starts at rest and accelerates upward at 2.50 m/s² for 4.00 s. What is its velocity?", find: "v_f", unit: "m/s", calc: () => 10, sf: 3, hint: "v_f = v_i + at (up is +).", steps: [S("Equation", "v_f = v_i + at"), S("Substitute", "v_f = 0 m/s + (2.50 m/s²)(4.00 s)"), S("Answer", "<b>v_f = +{ans} m/s</b> — speeding up because v and a are both upward")] }
]);
CP("acceleration", "Lesson 3.1 · Practice Problems 2–6", "Use a_av = Δv / Δt and its rearranged forms.", [], [
  { q: "A drag racer starts from rest and reaches 140.3 m/s with an average acceleration of 30.4 m/s². How long does it take?", find: "t", unit: "s", calc: () => 140.3 / 30.4, sf: 3, hint: "Δt = Δv / a.", steps: [S("Rearrange", "Δt = Δv / a_av"), S("Substitute", "Δt = 140.3 m/s ÷ 30.4 m/s²"), S("Answer", "<b>Δt = {ans} s</b>")] },
  { q: "A chameleon's tongue accelerates from rest at 33 m/s² for 0.12 s. What is its speed?", find: "v", unit: "m/s", calc: () => 33 * 0.12, sf: 2, hint: "v = at (from rest).", steps: [S("Substitute", "v = (33 m/s²)(0.12 s) = 3.96 m/s"), S("Answer", "<b>v = {ans} m/s</b>")] },
  { q: "A subway train accelerates at 1.2 m/s². How long until its speed increases by 4.1 m/s?", find: "Δt", unit: "s", calc: () => 4.1 / 1.2, sf: 2, hint: "Δt = Δv / a.", steps: [S("Substitute", "Δt = 4.1 m/s ÷ 1.2 m/s²"), S("Answer", "<b>Δt = {ans} s</b>")] },
  { q: "An airplane starts from rest and accelerates at 8.2 m/s². How long until it reaches its takeoff speed of 77 m/s?", find: "t", unit: "s", calc: () => 77 / 8.2, sf: 2, hint: "Δt = Δv / a.", steps: [S("Substitute", "Δt = 77 m/s ÷ 8.2 m/s²"), S("Answer", "<b>Δt = {ans} s</b>")] },
  { q: "A horse slows from 11 m/s to 5.2 m/s in 3.1 s. What is its average acceleration?", find: "a_av", unit: "m/s²", calc: () => (5.2 - 11) / 3.1, sf: 2, hint: "Keep the sign.", steps: [S("Substitute", "a_av = (5.2 m/s − 11 m/s) ÷ 3.1 s"), S("Answer", "<b>a_av = {ans} m/s²</b>")] },
  { q: "A train reaches 4.7 m/s in 5.0 s from rest. With the same acceleration, what is its speed after 6.0 s more?", find: "v", unit: "m/s", calc: () => 4.7 + 4.7 / 5 * 6, sf: 2, hint: "Find a first (a = 4.7/5.0), then v = 4.7 + a(6.0).", steps: [S("Acceleration", "a = 4.7 m/s ÷ 5.0 s = 0.94 m/s²"), S("Velocity", "v = 4.7 m/s + (0.94 m/s²)(6.0 s)"), S("Answer", "<b>v ≈ {ans} m/s</b>")] }
]);
CP("acceleration", "Lesson 3.1 · Guided Example 3.5 & Practice Problems 8–10", "A ferry moves between Guemes Island (+ direction) and Anacortes (− direction).", [["+", "toward Guemes Island", "positive direction"]], [
  { q: "The ferry approaches Guemes Island at +7.4 m/s and stops in 12.3 s. What is its average acceleration?", find: "a_av", unit: "m/s²", calc: () => -7.4 / 12.3, sf: 2, hint: "v_f = 0.", steps: [S("Substitute", "a_av = (0 − 7.4 m/s) ÷ 12.3 s"), S("Answer", "<b>a_av = {ans} m/s²</b> — opposite the velocity, so slowing down")] },
  { q: "Returning toward Anacortes at −7.3 m/s, it stops in 13.1 s. What is its average acceleration?", find: "a_av", unit: "m/s²", calc: () => 7.3 / 13.1, sf: 2, hint: "0 − (−7.3) is positive.", steps: [S("Substitute", "a_av = [0 − (−7.3 m/s)] ÷ 13.1 s"), S("Answer", "<b>a_av = +{ans} m/s²</b> — still opposite the velocity, so still slowing")] },
  { q: "Leaving Guemes Island toward Anacortes, the ferry speeds up from 0 to 5.8 m/s in 9.25 s. What is its average acceleration?", find: "a_av", unit: "m/s²", calc: () => -5.8 / 9.25, sf: 2, hint: "Toward Anacortes is the − direction, so v_f = −5.8 m/s.", steps: [S("Signs", "v_f = −5.8 m/s"), S("Substitute", "a_av = (−5.8 m/s − 0) ÷ 9.25 s"), S("Answer", "<b>a_av = {ans} m/s²</b> — same sign as v, so speeding up")] },
  { q: "A car moving at 22 m/s slows with a deceleration of 6.1 m/s². How long does it take to stop?", find: "t", unit: "s", calc: () => 22 / 6.1, sf: 2, hint: "Δt = Δv / a with a = −6.1 m/s².", steps: [S("Substitute", "Δt = (0 − 22 m/s) ÷ (−6.1 m/s²)"), S("Answer", "<b>Δt = {ans} s</b>")] },
  { q: "On the Moon (g = 1.62 m/s²), a rock falls from rest for 2.4 s. What is its speed just before landing?", find: "v", unit: "m/s", calc: () => 1.62 * 2.4, sf: 2, hint: "v = at.", steps: [S("Substitute", "v = (1.62 m/s²)(2.4 s)"), S("Answer", "<b>v = {ans} m/s</b>")] }
]);
CP("acceleration", "Lesson 3.1 · Lesson Checks 15, 17, 19 & Exit Ticket", "Acceleration with signs and directions.", [], [
  { q: "A car moving 18 m/s north accelerates 1.5 m/s² north for 7.0 s. What is its velocity (north = +)?", find: "v_f", unit: "m/s", calc: () => 18 + 1.5 * 7, sf: 2, hint: "v_f = v_i + at.", steps: [S("Substitute", "v_f = 18 m/s + (1.5 m/s²)(7.0 s) = 28.5 m/s"), S("Answer", "<b>v_f ≈ {ans} m/s north</b>")] },
  { q: "Same car (18 m/s north) but the acceleration is 1.5 m/s² SOUTH for 7.0 s. What is its velocity?", find: "v_f", unit: "m/s", calc: () => 18 - 1.5 * 7, sf: 2, hint: "a = −1.5 m/s².", steps: [S("Substitute", "v_f = 18 m/s + (−1.5 m/s²)(7.0 s)"), S("Answer", "<b>v_f = +{ans} m/s</b> (still north, but slower)")] },
  { q: "An object accelerates at +6.24 m/s² for 0.300 s and ends at +9.31 m/s. What was its initial velocity?", find: "v_i", unit: "m/s", calc: () => 9.31 - 6.24 * 0.3, sf: 3, hint: "v_i = v_f − at.", steps: [S("Rearrange", "v_i = v_f − a t"), S("Substitute", "v_i = 9.31 m/s − (6.24 m/s²)(0.300 s)"), S("Answer", "<b>v_i = {ans} m/s</b>")] },
  { q: "A car's velocity changes from −6 m/s to −2 m/s in 2.0 s. What is its average acceleration?", find: "a_av", unit: "m/s²", calc: () => 2, sf: 1, hint: "(−2) − (−6) = +4.", steps: [S("Substitute", "a_av = [−2 − (−6)] m/s ÷ 2.0 s"), S("Answer", "<b>a_av = +{ans} m/s²</b> — opposite signs (v −, a +) so it is slowing down")] },
  { q: "Rank by acceleration (most negative → most positive): A 15→5 m/s in 10 s; B 30→25 m/s in 15 s; C 20→25 m/s in 2 s; D −10→−15 m/s in 3 s.", mc: ["D, A, B, C", "A, D, B, C", "D, B, A, C", "C, B, A, D"], hint: "Compute (v_f − v_i)/Δt for each.", steps: [S("Accelerations", "A = −1.0, B = −0.33, C = +2.5, D = −1.67 (m/s²)"), S("Answer", "<b>D < A < B < C</b>")] },
  { q: "Rank the cars (most negative → most positive acceleration): Car 1: 25→35 m/s in 10 s; Car 2: 0→30 m/s in 15 s; Car 3: 32→12 m/s in 5 s.", mc: ["3, 1, 2", "1, 2, 3", "3, 2, 1", "2, 1, 3"], hint: "Car 1 = +1.0, Car 2 = +2.0, Car 3 = −4.0 m/s².", steps: [S("Accelerations", "1: +1.0, 2: +2.0, 3: −4.0 (m/s²)"), S("Answer", "<b>Car 3 < Car 1 < Car 2</b>")] }
]);

// ======================= 3.2 Motion with Constant Acceleration =======================
CP("constant-acceleration", "Lesson 3.2 · Quick Examples 3.6–3.7 & Practice Problems 20–21", "Constant-acceleration equations: v_f = v_i + at and x_f = x_i + ½(v_i + v_f)t.", [], [
  { q: "A baseball is thrown straight up at 8.2 m/s (up = +, a = −9.81 m/s²). What is its velocity 1.5 s later?", find: "v_f", unit: "m/s", calc: () => 8.2 - G_CLASS * 1.5, sf: 2, hint: "v_f = v_i + at.", steps: [S("Substitute", "v_f = 8.2 m/s + (−9.81 m/s²)(1.5 s)"), S("Answer", "<b>v_f = {ans} m/s</b> — negative means it is moving down")] },
  { q: "A golf cart's velocity is v_f = (1 m/s) + (−0.5 m/s²)t. What is its acceleration?", find: "a", unit: "m/s²", calc: () => -0.5, sf: 1, hint: "Match to v_f = v_i + at.", steps: [S("Match", "v_i = 1 m/s, a = −0.5 m/s²"), S("Answer", "<b>a = {ans} m/s²</b>")] },
  { q: "An eagle flies at 5.0 m/s with a constant acceleration of 1.3 m/s². What is its velocity at t = 2.0 s?", find: "v_f", unit: "m/s", calc: () => 5 + 1.3 * 2, sf: 2, hint: "v_f = v_i + at.", steps: [S("Substitute", "v_f = 5.0 m/s + (1.3 m/s²)(2.0 s)"), S("Answer", "<b>v_f = {ans} m/s</b>")] },
  { q: "A boat leaves at 1.50 m/s and accelerates at 2.40 m/s² for 5.00 s. What is its final velocity?", find: "v_f", unit: "m/s", calc: () => 1.5 + 2.4 * 5, sf: 3, hint: "v_f = v_i + at.", steps: [S("Substitute", "v_f = 1.50 m/s + (2.40 m/s²)(5.00 s)"), S("Answer", "<b>v_f = {ans} m/s</b>")] },
  { q: "How far does that boat travel in the 5.00 s?", find: "Δx", unit: "m", calc: () => 0.5 * (1.5 + 13.5) * 5, sf: 3, hint: "Δx = ½(v_i + v_f)t.", steps: [S("Average velocity", "v_av = ½(1.50 + 13.5) m/s = 7.50 m/s"), S("Displacement", "Δx = (7.50 m/s)(5.00 s)"), S("Answer", "<b>Δx = {ans} m</b>")] }
]);
CP("constant-acceleration", "Lesson 3.2 · Practice Problems 23–25", "Choose the equation that uses what you know.", [], [
  { q: "A scooter starts from rest at a green light and accelerates at 4.2 m/s². How fast is it moving after 3.0 s?", find: "v_f", unit: "m/s", calc: () => 4.2 * 3, sf: 2, hint: "v_f = v_i + at with v_i = 0.", steps: [S("Substitute", "v_f = 0 + (4.2 m/s²)(3.0 s) = 12.6 m/s"), S("Answer", "<b>v_f ≈ {ans} m/s</b>")] },
  { q: "How far does the scooter travel in those 3.0 s?", find: "Δx", unit: "m", calc: () => 0.5 * 4.2 * 9, sf: 2, hint: "Δx = ½at² (from rest).", steps: [S("Substitute", "Δx = ½(4.2 m/s²)(3.0 s)² = 18.9 m"), S("Answer", "<b>Δx ≈ {ans} m</b>")] },
  { q: "A soccer ball starts from rest and rolls 6.5 m down a hill in 3.1 s. What is its speed just before it hits a tree?", find: "v_f", unit: "m/s", calc: () => 2 * 6.5 / 3.1, sf: 2, hint: "Δx = ½(v_i + v_f)t → v_f = 2Δx/t.", steps: [S("Rearrange", "v_f = 2Δx / t − v_i"), S("Substitute", "v_f = 2(6.5 m) ÷ 3.1 s"), S("Answer", "<b>v_f = {ans} m/s</b>")] },
  { q: "Riding a bike at 6.4 m/s, you brake and stop in 3.8 m. How long does stopping take?", find: "t", unit: "s", calc: () => 2 * 3.8 / 6.4, sf: 2, hint: "t = 2Δx / (v_i + v_f).", steps: [S("Rearrange", "t = 2Δx / (v_i + v_f)"), S("Substitute", "t = 2(3.8 m) ÷ (6.4 m/s + 0)"), S("Answer", "<b>t = {ans} s</b>")] }
]);
CP("constant-acceleration", "Lesson 3.2 · Guided Example 3.8 & Practice Problems 26–29", "Use x_f = x_i + v_i t + ½at².", [], [
  { q: "A drag racer starts from rest at 7.40 m/s². How far does it go in 2.00 s?", find: "Δx", unit: "m", calc: () => 0.5 * 7.4 * 4, sf: 3, hint: "Δx = ½at².", steps: [S("Substitute", "Δx = ½(7.40 m/s²)(2.00 s)²"), S("Answer", "<b>Δx = {ans} m</b> (3.70 m at 1 s, 33.3 m at 3 s)")] },
  { q: "How long does that drag racer take to travel 5.00 m?", find: "t", unit: "s", calc: () => Math.sqrt(2 * 5 / 7.4), sf: 3, hint: "t = √(2Δx/a).", steps: [S("Rearrange", "t = √(2Δx / a)"), S("Substitute", "t = √[2(5.00 m) ÷ 7.40 m/s²]"), S("Answer", "<b>t = {ans} s</b>")] },
  { q: "A toboggan starts with a push of 1.2 m/s and accelerates at 1.8 m/s². How far does it go in 4.0 s?", find: "Δx", unit: "m", calc: () => 1.2 * 4 + 0.5 * 1.8 * 16, sf: 2, hint: "Δx = v_i t + ½at².", steps: [S("Substitute", "Δx = (1.2 m/s)(4.0 s) + ½(1.8 m/s²)(4.0 s)² = 4.8 m + 14.4 m"), S("Answer", "<b>Δx ≈ {ans} m</b>")] },
  { q: "A horse accelerating from rest covers distance D in 1 s. With the same acceleration for 2 s, how far does it go?", mc: ["4D", "2D", "9D", "D"], hint: "Δx = ½at² — distance depends on t².", steps: [S("Ratio", "(2 s)² ÷ (1 s)² = 4"), S("Answer", "<b>4D</b>")] },
  { q: "A cheetah goes from rest to 25.0 m/s in 6.00 s. How far does it run in the first 3.00 s?", find: "Δx", unit: "m", calc: () => 0.5 * (25 / 6) * 9, sf: 3, hint: "Find a first, then Δx = ½at² for 3.00 s.", steps: [S("Acceleration", "a = 25.0 m/s ÷ 6.00 s = 4.17 m/s²"), S("Distance", "Δx = ½(4.17 m/s²)(3.00 s)²"), S("Answer", "<b>Δx = {ans} m</b>")] }
]);
CP("constant-acceleration", "Lesson 3.2 · Guided Example 3.9 & Practice Problems 30–33", "Use v_f² = v_i² + 2aΔx when time is not given.", [], [
  { q: "A ranger driving 11.4 m/s brakes at 3.80 m/s² for a deer 20.0 m ahead. What is the stopping distance?", find: "Δx", unit: "m", calc: () => 11.4 ** 2 / (2 * 3.8), sf: 3, hint: "Δx = (v_f² − v_i²) / 2a with a = −3.80 m/s².", steps: [S("Rearrange", "Δx = (v_f² − v_i²) / (2a)"), S("Substitute", "Δx = [0² − (11.4 m/s)²] ÷ [2(−3.80 m/s²)]"), S("Answer", "<b>Δx = {ans} m</b> — stops 2.9 m before the deer")] },
  { q: "How long does the ranger's vehicle take to stop?", find: "t", unit: "s", calc: () => 11.4 / 3.8, sf: 3, hint: "t = (v_f − v_i)/a.", steps: [S("Substitute", "t = (0 − 11.4 m/s) ÷ (−3.80 m/s²)"), S("Answer", "<b>t = {ans} s</b>")] },
  { q: "A meteorite hits a car at 130 m/s and makes a dent 22 cm deep. What is the magnitude of its deceleration?", find: "a", unit: "m/s²", calc: () => 130 ** 2 / (2 * 0.22), sf: 2, hint: "Convert 22 cm = 0.22 m; a = v_i² / (2Δx).", steps: [S("Rearrange", "|a| = v_i² / (2Δx)"), S("Substitute", "|a| = (130 m/s)² ÷ [2(0.22 m)]"), S("Answer", "<b>|a| ≈ {ans} m/s²</b>")] },
  { q: "A model rocket rises from rest with a = 106 m/s². What is its speed at a height of 3.2 m?", find: "v_f", unit: "m/s", calc: () => Math.sqrt(2 * 106 * 3.2), sf: 2, hint: "v_f = √(2aΔx).", steps: [S("Substitute", "v_f = √[2(106 m/s²)(3.2 m)]"), S("Answer", "<b>v_f = {ans} m/s</b>")] },
  { q: "Biking at 8.4 m/s, you cross a 7.2 m sandy patch and leave it at 6.4 m/s. What is your acceleration in the sand?", find: "a", unit: "m/s²", calc: () => (6.4 ** 2 - 8.4 ** 2) / (2 * 7.2), sf: 2, hint: "a = (v_f² − v_i²) / 2Δx.", steps: [S("Substitute", "a = [(6.4 m/s)² − (8.4 m/s)²] ÷ [2(7.2 m)]"), S("Answer", "<b>a = {ans} m/s²</b>")] }
]);
CP("constant-acceleration", "Lesson 3.2 · Lesson Checks 37–40 & Exit Ticket", "Braking, sliding and sliding-down-a-pole problems.", [], [
  { q: "Braking to a stop from 12 m/s with constant acceleration, what is your average speed?", find: "v_av", unit: "m/s", calc: () => 6, sf: 2, hint: "v_av = ½(v_i + v_f).", steps: [S("Average", "v_av = ½(12 m/s + 0)"), S("Answer", "<b>{ans} m/s</b>")] },
  { q: "A base runner moving 5.8 m/s slides for 1.1 s and stops. What is her acceleration?", find: "a", unit: "m/s²", calc: () => -5.8 / 1.1, sf: 2, hint: "a = (0 − 5.8)/1.1.", steps: [S("Substitute", "a = (0 − 5.8 m/s) ÷ 1.1 s"), S("Answer", "<b>a = {ans} m/s²</b>")] },
  { q: "How far does she slide?", find: "Δx", unit: "m", calc: () => 0.5 * 5.8 * 1.1, sf: 2, hint: "Δx = ½(v_i + v_f)t.", steps: [S("Substitute", "Δx = ½(5.8 m/s + 0)(1.1 s)"), S("Answer", "<b>Δx = {ans} m</b>")] },
  { q: "A firefighter starts from rest and slides 3.7 m down a pole at 6.2 m/s². What is the final speed?", find: "v_f", unit: "m/s", calc: () => Math.sqrt(2 * 6.2 * 3.7), sf: 2, hint: "v_f = √(2aΔx).", steps: [S("Substitute", "v_f = √[2(6.2 m/s²)(3.7 m)]"), S("Answer", "<b>v_f = {ans} m/s</b>")] },
  { q: "If you double your driving speed (same braking), what happens to the stopping DISTANCE?", mc: ["It becomes 4 times longer", "It doubles", "It stays the same", "It halves"], hint: "Δx = v_i² / 2|a|.", steps: [S("Depends on v²", "(2v)² = 4v²"), S("Answer", "<b>4 times longer</b> (the stopping TIME only doubles)")] },
  { q: "A cart at +6.0 m/s accelerates at −2.0 m/s² for 2.0 s. What is its displacement?", find: "Δx", unit: "m", calc: () => 6 * 2 - 0.5 * 2 * 4, sf: 2, hint: "Δx = v_i t + ½at².", steps: [S("Substitute", "Δx = (6.0 m/s)(2.0 s) + ½(−2.0 m/s²)(2.0 s)²"), S("Answer", "<b>Δx = {ans} m</b>; v_f = 2.0 m/s (slowing down)")] }
]);

// ======================= 3.3 Position-Time Graphs for Constant Acceleration =======================
CP("acceleration-graphs", "Lesson 3.3 · Guided Example 3.10 & Practice Problems 43–44", "A speeder passes a parked police car at 18.2 m/s. The police start from rest at that moment with a = 4.50 m/s².", [["v_speeder", "18.2 m/s", "constant"], ["a_police", "4.50 m/s²", "from rest"]], [
  { q: "When does the police car catch the speeder?", find: "t", unit: "s", calc: () => 2 * 18.2 / 4.5, sf: 3, hint: "Set 18.2t = ½(4.50)t² and solve for t (t ≠ 0).", steps: [S("Set equal", "(18.2 m/s)t = ½(4.50 m/s²)t²"), S("Solve", "t = 2(18.2) ÷ 4.50"), S("Answer", "<b>t = {ans} s</b>")] },
  { q: "Where do they meet?", find: "x", unit: "m", calc: () => 18.2 * (2 * 18.2 / 4.5), sf: 3, hint: "x = (18.2 m/s)(8.09 s).", steps: [S("Substitute", "x = (18.2 m/s)(8.09 s)"), S("Answer", "<b>x ≈ {ans} m</b>")] },
  { q: "How fast is the police car going when it catches up?", find: "v", unit: "m/s", calc: () => 2 * 18.2, sf: 3, hint: "v = at = (4.50)(8.09).", steps: [S("Substitute", "v = (4.50 m/s²)(8.09 s)"), S("Answer", "<b>v = {ans} m/s</b> — exactly twice the speeder's speed (its average velocity must equal 18.2 m/s)")] },
  { q: "If the police car accelerated at 5.00 m/s² instead, when would it catch up?", find: "t", unit: "s", calc: () => 2 * 18.2 / 5, sf: 3, hint: "t = 2v / a.", steps: [S("Substitute", "t = 2(18.2 m/s) ÷ 5.00 m/s²"), S("Answer", "<b>t = {ans} s</b> — less than 8.09 s")] }
]);
CP("acceleration-graphs", "Lesson 3.3 · Lesson Checks 49–50", "Catch-up problems with one object accelerating.", [], [
  { q: "A friend rides by at a constant 3.5 m/s. 2.0 s later a cyclist starts from rest at 2.4 m/s². How long after starting does she catch up?", find: "t", unit: "s", calc: () => (3.5 + Math.sqrt(3.5 ** 2 + 4 * 1.2 * 7)) / 2.4, sf: 2, hint: "Friend: x = 7.0 + 3.5t. Cyclist: x = 1.2t². Solve the quadratic.", steps: [S("Equations", "friend: x = 3.5(t + 2.0) = 7.0 + 3.5t; cyclist: x = ½(2.4)t² = 1.2t²"), S("Set equal", "1.2t² − 3.5t − 7.0 = 0 → quadratic formula"), S("Answer", "<b>t ≈ {ans} s</b>")] },
  { q: "How far does the cyclist travel before she catches up?", find: "x", unit: "m", calc: () => 1.2 * ((3.5 + Math.sqrt(3.5 ** 2 + 33.6)) / 2.4) ** 2, sf: 2, hint: "x = 1.2t² with t from part (a).", steps: [S("Substitute", "x = 1.2(4.28 s)²"), S("Answer", "<b>x ≈ {ans} m</b>")] },
  { q: "Motorcycle 1 is at x = 50.0 m moving 6.50 m/s; motorcycle 2 starts from rest at x = 0 and passes it at t = 10.0 s. Where does it pass?", find: "x", unit: "m", calc: () => 50 + 6.5 * 10, sf: 3, hint: "Use motorcycle 1's equation at t = 10.0 s.", steps: [S("Substitute", "x = 50.0 m + (6.50 m/s)(10.0 s)"), S("Answer", "<b>x = {ans} m</b>")] },
  { q: "What is motorcycle 2's acceleration?", find: "a", unit: "m/s²", calc: () => 2 * 115 / 100, sf: 3, hint: "115 m = ½a(10.0 s)².", steps: [S("Rearrange", "a = 2x / t²"), S("Substitute", "a = 2(115 m) ÷ (10.0 s)²"), S("Answer", "<b>a = {ans} m/s²</b>")] },
  { q: "How fast is motorcycle 2 going when it passes?", find: "v", unit: "m/s", calc: () => 2.3 * 10, sf: 3, hint: "v = at.", steps: [S("Substitute", "v = (2.30 m/s²)(10.0 s)"), S("Answer", "<b>v = {ans} m/s</b>")] },
  { q: "A cart's x–t graph starts at +2 m, rises to a smooth maximum and then falls, curving downward throughout. What is its velocity at the maximum?", mc: ["0 m/s", "Its largest positive value", "Its most negative value", "Equal to the acceleration"], hint: "The tangent at a maximum is horizontal.", steps: [S("Tangent", "horizontal tangent → slope 0"), S("Answer", "<b>v = 0</b> (and the acceleration is negative because the curve bends downward)")] }
]);

// ======================= 3.4 Free Fall =======================
CP("free-fall", "Lesson 3.4 · Guided Example 3.12 & Practice Problems 51–52", "A boy steps off a diving board (down = +, a = +9.81 m/s², v_i = 0).", [["h", "3.00 m", "board height"], ["g", "9.81 m/s²", "free fall"]], [
  { q: "How long does he take to reach the water from the 3.00-m board?", find: "t", unit: "s", calc: () => Math.sqrt(2 * 3 / G_CLASS), sf: 3, hint: "t = √(2x/g).", steps: [S("Equation", "x_f = ½gt² → t = √(2x_f / g)"), S("Substitute", "t = √[2(3.00 m) ÷ 9.81 m/s²]"), S("Answer", "<b>t = {ans} s</b>")] },
  { q: "What is his speed entering the water?", find: "v_f", unit: "m/s", calc: () => Math.sqrt(2 * G_CLASS * 3), sf: 3, hint: "v_f = gt or v_f = √(2gΔx).", steps: [S("Substitute", "v_f = (9.81 m/s²)(0.782 s)  — or √[2(9.81)(3.00)]"), S("Answer", "<b>v_f = {ans} m/s</b>")] },
  { q: "What would his speed be stepping off a 10.0-m tower?", find: "v_f", unit: "m/s", calc: () => Math.sqrt(2 * G_CLASS * 10), sf: 3, hint: "v_f = √(2gΔx).", steps: [S("Substitute", "v_f = √[2(9.81 m/s²)(10.0 m)]"), S("Answer", "<b>v_f = {ans} m/s</b>")] }
]);
CP("free-fall", "Lesson 3.4 · Practice Problems 53–54 & Lesson Checks 59–61", "Free-fall problems with g = 9.81 m/s².", [], [
  { q: "Students step off a bridge and hit the water 1.5 s later. How high is the bridge?", find: "h", unit: "m", calc: () => 0.5 * G_CLASS * 1.5 ** 2, sf: 2, hint: "h = ½gt².", steps: [S("Substitute", "h = ½(9.81 m/s²)(1.5 s)²"), S("Answer", "<b>h ≈ {ans} m</b>")] },
  { q: "A package dropped from height H lands at speed V. From height 2H, what is its landing speed?", mc: ["√2 V", "2V", "4V", "V"], hint: "v = √(2gh).", steps: [S("Depends on √h", "√(2 · 2H) = √2 · √(2H)"), S("Answer", "<b>√2 V</b>")] },
  { q: "A seagull drops a shell from rest from a height of 14 m. How fast is it moving when it hits the rocks?", find: "v", unit: "m/s", calc: () => Math.sqrt(2 * G_CLASS * 14), sf: 2, hint: "v = √(2gh).", steps: [S("Substitute", "v = √[2(9.81 m/s²)(14 m)]"), S("Answer", "<b>v ≈ {ans} m/s</b>")] },
  { q: "A girl bounces straight up from a trampoline at 4.5 m/s (up = +). What is her velocity when she lands back on it?", find: "v", unit: "m/s", calc: () => -4.5, sf: 2, hint: "Same height → same speed, opposite direction.", steps: [S("Symmetry", "same height → same speed"), S("Answer", "<b>v = {ans} m/s</b> (downward)")] },
  { q: "A lava bomb is launched straight up at 28 m/s (up = +). What is its velocity 2.0 s later?", find: "v", unit: "m/s", calc: () => 28 - G_CLASS * 2, sf: 2, hint: "v = v_i − gt.", steps: [S("Substitute", "v = 28 m/s + (−9.81 m/s²)(2.0 s)"), S("Answer", "<b>v = +{ans} m/s</b> (still moving up)")] },
  { q: "What is the lava bomb's velocity 3.0 s after launch?", find: "v", unit: "m/s", calc: () => 28 - G_CLASS * 3, sf: 2, hint: "v = v_i − gt.", steps: [S("Substitute", "v = 28 m/s + (−9.81 m/s²)(3.0 s)"), S("Answer", "<b>v = {ans} m/s</b> (now moving down)")] }
]);
CP("free-fall", "Lesson 3.4 · Exit Ticket & Lesson Checks 55, 58", "A ball leaves your hand straight up at +6.0 m/s and later returns to the release height (up = +).", [["v_i", "+6.0 m/s", "upward"]], [
  { q: "What is the acceleration during the flight?", find: "a", unit: "m/s²", calc: () => -G_CLASS, sf: 3, hint: "Gravity points down the whole time.", steps: [S("Direction", "up is + so a = −g"), S("Answer", "<b>a = {ans} m/s²</b> — even at the top")] },
  { q: "What is the velocity when it returns to the release height?", find: "v", unit: "m/s", calc: () => -6, sf: 2, hint: "Symmetry.", steps: [S("Symmetry", "same height → same speed, opposite direction"), S("Answer", "<b>v = {ans} m/s</b>")] },
  { q: "Zoe drops her glove; Mickey tosses his upward. While both are in the air, how do their accelerations compare?", mc: ["They are equal (both g downward)", "Zoe's is greater", "Mickey's is greater", "Mickey's is zero at the top"], hint: "Free fall means gravity alone acts.", steps: [S("Free fall", "both have a = 9.81 m/s² downward"), S("Answer", "<b>Equal</b>")] }
]);

// ---------- build questions from the problems ----------
function fmtSF(v, sf, sci) {
  if (v === 0) return "0";
  const sup = e => `10<sup>${e}</sup>`;
  if (sci || Math.abs(v) >= 1e5 || Math.abs(v) < 1e-3) {
    const [m, e] = v.toExponential(sf - 1).split("e");
    return `${m} × ${sup(+e)}`;
  }
  const p = v.toPrecision(sf);
  if (p.includes("e")) { const [m, e] = p.split("e"); return `${m} × ${sup(+e)}`; }
  return p;
}
function classQuestions(topicId) {
  const out = [];
  (CLASS_PROBLEMS[topicId] || []).forEach((p, pi) => {
    p.parts.forEach((pt, ti) => {
      const letter = p.parts.length > 1 ? `(${String.fromCharCode(97 + ti)}) ` : "";
      const given = p.given.length ? `<div class="gf-given"><b>Given</b><div>${p.given.map(([s, v, m]) => `<span class="gv"><i>${s}</i> = ${v}${m ? `<small>${m}</small>` : ""}</span>`).join("")}</div></div>` : "";
      const earlier = ti > 0 ? `<div class="prev-parts"><b>Earlier part${ti > 1 ? "s" : ""} of this problem:</b> ${p.parts.slice(0, ti).map((x, k) => `(${String.fromCharCode(97 + k)}) ${x.q}`).join(" ")}</div>` : "";
      const head = `<div class="cls-ref">📘 ${p.ref}</div><div class="gf-ctx">${p.ctx}</div>${earlier}`;
      const key = `cp${pi}_${ti}`;
      if (pt.mc) {
        const order = seededShuffle([0, 1, 2, 3].slice(0, pt.mc.length), hashStr(topicId + key));
        out.push({ key, type: "mc", cls: true, q: `${head}<div class="cls-q">${letter}${pt.q}</div>`, options: order.map(k => pt.mc[k]), answer: order.indexOf(0), hint: pt.hint,
          solution: `<ol class="steps">${pt.steps.map(([t, h]) => `<li><span>${t}</span><div>${h}</div></li>`).join("")}</ol>` });
        return;
      }
      let ansTxt, q;
      if (pt.exact) { ansTxt = pt.exact[0]; q = { key, type: "num", cls: true, exact: pt.exact, unit: "", ans: NaN }; }
      else { const v = pt.calc(); ansTxt = fmtSF(v, pt.sf, pt.sci); q = { key, type: "num", cls: true, ans: v, unit: pt.unit, sci: pt.sci }; }
      const find = pt.find !== undefined ? `<div class="gf-find"><b>Find</b><span>${pt.find ? `<i>${pt.find}</i>${pt.unit ? ` (in ${pt.unit})` : ""}` : "the answer"}</span></div>` : `<div class="gf-find"><b>Write</b><span>your answer exactly as you would report it</span></div>`;
      q.q = `${head}${given || find ? `<div class="gf">${given}${find}</div>` : ""}<div class="cls-q">${letter}${pt.q}</div>`;
      q.hint = pt.hint;
      q.solution = `<ol class="steps">${pt.steps.map(([t, h]) => `<li><span>${t}</span><div>${h.replace(/\{ans\}/g, ansTxt)}</div></li>`).join("")}</ol>`;
      q.answerText = ansTxt + (q.unit ? " " + q.unit : "");
      out.push(q);
    });
  });
  return out;
}
