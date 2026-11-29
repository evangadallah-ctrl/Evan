// Question bank — Quarter 1. In every multiple-choice question the FIRST option is correct (options are shuffled on screen).
// mc: [question, [correct, wrong, wrong, wrong], hint, explanation]
// tf: [statement, true/false, hint, explanation]
// fib: [sentence with ___, [accepted answers], hint, explanation]
// wr: [question, ["keyword|synonym", ...], keywords needed, hint, model answer]
const QBANK = {};
const QB = (id, bank) => { QBANK[id] = bank; };

QB("intro-physics", {
  mc: [
    ["Physics is best described as the study of…", ["matter, energy, and how they interact", "living things and their environment", "chemical reactions only", "the history of science"], "Think about forces, motion and energy.", "Physics studies matter and energy and the interactions between them — from atoms to galaxies."],
    ["Which of these is a branch of physics?", ["Mechanics", "Botany", "Geology", "Genetics"], "Which one deals with motion and forces?", "Mechanics (motion and forces) is a major branch of physics. The others are biology or earth science."],
    ["Which topic belongs to mechanics?", ["The motion of a thrown ball", "The structure of DNA", "The pH of a solution", "Cell division"], "Mechanics = motion and forces.", "A thrown ball's motion is described by mechanics."],
    ["Thermodynamics is the branch of physics that studies…", ["heat and temperature", "light and lenses", "electric circuits", "atomic nuclei"], "'Thermo' means heat.", "Thermodynamics deals with heat, temperature and energy transfer."],
    ["Optics is the study of…", ["light", "sound", "magnets", "gravity"], "Think of eyeglasses and lenses.", "Optics studies light: reflection, refraction, lenses and mirrors."],
    ["A physicist builds a model mainly to…", ["explain and predict how something behaves", "replace experiments completely", "prove a theory can never change", "make a problem harder"], "Models simplify reality.", "Models are simplified representations used to explain observations and make predictions."],
    ["Which statement about scientific theories is true?", ["They are well-tested explanations that can change with new evidence", "They are just guesses", "They can never be changed", "They are the same as laws"], "Theories are supported by lots of evidence.", "A theory is a well-supported explanation, but it can be revised if new evidence appears."],
    ["A scientific law…", ["describes what happens, often with a mathematical relationship", "explains why something happens", "is an untested idea", "is a personal opinion"], "Laws describe; theories explain.", "A law describes a pattern in nature (often as an equation). A theory explains why."],
    ["Which is NOT a field that uses physics?", ["None — engineering, medicine and astronomy all use physics", "Engineering", "Medicine", "Astronomy"], "Physics is everywhere.", "Engineering, medicine (X-rays, MRI) and astronomy all rely on physics."],
    ["Electromagnetism studies…", ["electricity and magnetism", "earthquakes", "plants", "weather only"], "Electro + magnetism.", "Electromagnetism covers electric charges, currents and magnetic fields."],
    ["Which of these is a fundamental quantity in physics?", ["Time", "Speed", "Force", "Energy"], "Fundamental quantities are not made from others.", "Time is a fundamental (base) quantity. Speed, force and energy are derived from base quantities."],
    ["Why is mathematics important in physics?", ["It describes relationships precisely and lets us make predictions", "It makes physics look difficult", "It replaces observation", "It is only used for counting"], "Equations describe nature.", "Math gives physics a precise language to express relationships and calculate predictions."],
    ["Which scientist is famous for the laws of motion?", ["Isaac Newton", "Charles Darwin", "Marie Curie", "Gregor Mendel"], "He also described gravity.", "Isaac Newton published the three laws of motion in 1687."],
    ["Nuclear physics studies…", ["the nucleus of the atom", "the motion of planets", "sound waves", "friction"], "Nucleus.", "Nuclear physics studies atomic nuclei, radioactivity, fission and fusion."]
  ],
  tf: [
    ["Physics only applies to things in a laboratory.", false, "Does physics explain a car or a rainbow?", "False. Physics explains everyday things like cars, sports, weather and electronics."],
    ["A scientific theory can be changed if new evidence is found.", true, "Science is self-correcting.", "True. Theories are revised when new evidence contradicts them."],
    ["Mechanics is the study of motion and forces.", true, "Think of Newton's laws.", "True."],
    ["A scientific law explains why something happens.", false, "Law vs theory.", "False. A law describes WHAT happens; a theory explains WHY."],
    ["Models in physics are always perfect copies of reality.", false, "Models simplify.", "False. Models are simplified and have limits."],
    ["Physics is considered the most basic of the natural sciences.", true, "Chemistry and biology build on it.", "True. Chemistry, biology and earth science all rely on physics principles."]
  ],
  fib: [
    ["The branch of physics that studies motion and forces is called ___.", ["mechanics"], "Starts with 'M'.", "Mechanics."],
    ["The study of heat and temperature is called ___.", ["thermodynamics"], "'Thermo' = heat.", "Thermodynamics."],
    ["A well-tested explanation of observations is a scientific ___.", ["theory"], "Not a law.", "Theory."],
    ["A simplified representation of a real system is called a ___.", ["model"], "Like a globe for Earth.", "Model."],
    ["The study of light is called ___.", ["optics"], "Lenses and mirrors.", "Optics."]
  ],
  wr: [
    ["Explain the difference between a scientific law and a scientific theory.", ["describ|what happens", "explain|why"], 2, "One tells WHAT, the other tells WHY.", "A scientific law <b>describes what happens</b> (often with an equation, e.g. F = ma). A scientific theory <b>explains why</b> it happens and is supported by many experiments."],
    ["Give two examples of how physics is used in everyday life.", ["car|vehicle|brake|engine", "phone|electric|light|microwave|computer|sport|ball|bridge|building|medical|x-ray|gps|music|sound"], 2, "Think about transportation, technology and sports.", "Examples: <b>car brakes and seat belts</b> (forces and motion), <b>phones and computers</b> (electricity), <b>microwaves</b> (waves), <b>sports</b> (projectile motion), <b>X-rays</b> in medicine."],
    ["Why do physicists use models?", ["simpl|easier", "predict|explain|understand"], 2, "What does a model help you do?", "Models <b>simplify</b> complex systems so we can <b>explain</b> observations and <b>predict</b> what will happen."],
    ["Name three branches of physics and what each studies.", ["mechanic|motion", "thermo|heat", "optic|light|electric|magnet|nuclear|wave|sound|acoustic"], 2, "Motion, heat, light…", "<b>Mechanics</b> — motion and forces; <b>Thermodynamics</b> — heat; <b>Optics</b> — light; <b>Electromagnetism</b> — electricity and magnetism; <b>Nuclear physics</b> — the nucleus."]
  ]
});

QB("scientific-method", {
  mc: [
    ["What is usually the FIRST step of the scientific method?", ["Make an observation / ask a question", "Draw a conclusion", "Analyze data", "Publish results"], "You need something to investigate.", "Science starts with observing something and asking a question about it."],
    ["A hypothesis is…", ["a testable prediction or explanation", "a proven fact", "the final conclusion", "a list of materials"], "It can be tested.", "A hypothesis is a testable statement, often written as 'If… then…'."],
    ["The variable that the scientist deliberately changes is the…", ["independent variable", "dependent variable", "controlled variable", "constant"], "It is changed on purpose.", "The independent (manipulated) variable is changed by the experimenter."],
    ["The variable that is measured as the result is the…", ["dependent variable", "independent variable", "control group", "constant"], "It 'depends' on the change.", "The dependent (responding) variable is what you measure."],
    ["Factors kept the same during an experiment are called…", ["controlled variables (constants)", "dependent variables", "hypotheses", "conclusions"], "They are 'controlled'.", "Controlled variables are kept constant so the test is fair."],
    ["A student tests how ramp height affects a cart's speed. The independent variable is…", ["ramp height", "the cart's speed", "the cart's mass", "the stopwatch"], "What does the student change?", "Ramp height is changed on purpose → independent variable."],
    ["In the same ramp experiment, the dependent variable is…", ["the cart's speed", "ramp height", "the type of cart", "the room temperature"], "What is measured?", "The speed is measured → dependent variable."],
    ["Why should an experiment be repeated several times?", ["To make results more reliable", "To get the answer you want", "To use more materials", "To avoid writing a conclusion"], "One trial might be a fluke.", "Repeated trials reduce the effect of random errors and make results reliable."],
    ["Which hypothesis is written correctly?", ["If the ramp is higher, then the cart will roll faster", "Carts are fun", "The ramp is 1 m long", "What makes carts roll?"], "Look for If…then…", "A good hypothesis is testable and predicts a relationship: 'If…, then…'."],
    ["On a graph, the independent variable is usually plotted on the…", ["x-axis", "y-axis", "title", "legend"], "Horizontal axis.", "Independent variable → x-axis; dependent variable → y-axis."],
    ["If the data do NOT support the hypothesis, the scientist should…", ["revise the hypothesis and test again", "change the data", "ignore the results", "stop doing science"], "Honesty matters.", "Unsupported hypotheses are revised and tested again — this is normal science."],
    ["A control group is used to…", ["provide a baseline for comparison", "change two variables at once", "replace measurements", "make the experiment longer"], "Compare with no change.", "The control group is not changed, so results can be compared against it."],
    ["Qualitative data are…", ["descriptions, like color or texture", "numbers with units", "always graphs", "only measurements of time"], "Quality vs quantity.", "Qualitative = descriptive; quantitative = numerical."],
    ["Which is quantitative data?", ["The cart traveled 2.4 m", "The cart is red", "The cart was loud", "The ramp looked smooth"], "Look for a number.", "2.4 m is a measured number → quantitative."]
  ],
  tf: [
    ["A hypothesis must be testable.", true, "Can you do an experiment on it?", "True."],
    ["You should change many variables at once to save time.", false, "Fair test.", "False. Change only ONE independent variable so you know what caused the result."],
    ["The dependent variable is plotted on the y-axis.", true, "Vertical axis.", "True."],
    ["If an experiment does not support the hypothesis, it was a failure.", false, "You still learn something.", "False. Results that disprove a hypothesis are still valuable."],
    ["Other scientists should be able to repeat your experiment and get similar results.", true, "Reproducibility.", "True — this is called reproducibility."],
    ["A conclusion should be based on the data collected.", true, "Evidence!", "True."]
  ],
  fib: [
    ["A testable prediction is called a ___.", ["hypothesis"], "If…then…", "Hypothesis."],
    ["The variable you change on purpose is the ___ variable.", ["independent", "manipulated"], "Not dependent.", "Independent (manipulated) variable."],
    ["The variable you measure is the ___ variable.", ["dependent", "responding"], "It depends.", "Dependent (responding) variable."],
    ["Variables kept the same are called ___ variables.", ["controlled", "control", "constant"], "Kept constant.", "Controlled variables."],
    ["Data that use numbers are called ___ data.", ["quantitative"], "Quantity.", "Quantitative data."]
  ],
  wr: [
    ["List the main steps of the scientific method in order.", ["observ|question", "hypothes", "experiment|test", "data|analy|result", "conclu"], 4, "Question → … → conclusion.", "1) <b>Observe / ask a question</b> 2) Research 3) Form a <b>hypothesis</b> 4) <b>Experiment</b> 5) Collect & <b>analyze data</b> 6) Draw a <b>conclusion</b> 7) Communicate results."],
    ["A student tests whether the mass of a pendulum affects its period. Identify the independent variable, the dependent variable and one controlled variable.", ["mass", "period|time", "length|angle|string"], 3, "Changed? Measured? Kept the same?", "Independent: <b>mass</b>. Dependent: <b>period</b> (time for one swing). Controlled: <b>string length</b>, release <b>angle</b>, location."],
    ["Why is it important to change only one variable at a time?", ["cause|caused|responsible|effect", "fair|one|only|single"], 2, "How would you know what caused the change?", "If only <b>one variable</b> changes, you know that variable <b>caused</b> the effect — it is a <b>fair test</b>."],
    ["Write a hypothesis for an experiment testing how the height of a ramp affects how far a ball rolls.", ["if", "then"], 2, "Use If… then…", "<b>If</b> the ramp height increases, <b>then</b> the ball will roll farther, because it gains more speed."]
  ]
});

QB("lab-safety", {
  mc: [
    ["What should you do FIRST if you spill a chemical?", ["Tell your teacher immediately", "Clean it with your hands", "Ignore it", "Wipe it with your sleeve"], "Who should know right away?", "Always report spills to the teacher immediately."],
    ["When should safety goggles be worn?", ["Whenever the teacher says or when using chemicals, glass, heat or projectiles", "Only when the teacher is watching", "Never in physics", "Only after an accident"], "Protect your eyes.", "Goggles protect eyes from splashes, flying objects and glass."],
    ["How should you smell a substance in the lab?", ["Waft the vapors toward your nose with your hand", "Put your nose directly over it", "Taste it instead", "Never investigate smells"], "Gently.", "Wafting prevents breathing in a large amount of a dangerous vapor."],
    ["Broken glass should be…", ["reported and put in the broken-glass container", "picked up with bare hands", "thrown in the regular trash", "left on the table"], "Special container.", "Report it; clean it with a brush and dustpan; use the broken-glass box."],
    ["Long hair should be…", ["tied back", "left loose", "covered with water", "it doesn't matter"], "Flames and moving parts.", "Tie back long hair to keep it away from flames and moving equipment."],
    ["Eating or drinking in the laboratory is…", ["never allowed", "allowed if you are careful", "allowed after the experiment", "allowed for water only"], "Contamination.", "Food and drink can become contaminated — never eat or drink in the lab."],
    ["If a chemical splashes in your eyes, you should…", ["use the eyewash station for at least 15 minutes and tell the teacher", "rub your eyes", "wait to see if it hurts", "close your eyes and continue"], "Rinse a long time.", "Rinse eyes at the eyewash station for 15 minutes and notify the teacher."],
    ["Before plugging in electrical equipment you should check…", ["for damaged cords and that your hands are dry", "the color of the cord", "nothing", "that the room is dark"], "Water + electricity.", "Damaged cords or wet hands can cause electric shock."],
    ["When heating a test tube, point the open end…", ["away from yourself and others", "toward your face", "toward your partner", "at the ceiling light"], "Contents may splash.", "Always point it away from people."],
    ["Where should backpacks be kept during a lab?", ["Away from the work area, out of walkways", "On the lab bench", "In the aisle", "On the floor next to the burner"], "Tripping hazard.", "Keep walkways and benches clear."],
    ["What is the purpose of a Safety Data Sheet (SDS)?", ["It gives hazard and handling information for a chemical", "It lists your grades", "It is a lab report template", "It shows the bell schedule"], "Safety information.", "SDS sheets describe hazards, first aid and safe handling."],
    ["When testing launchers or carts, you should…", ["make sure no one is in the path", "aim at a classmate", "stand in front of the launcher", "launch as hard as possible"], "Projectiles can hurt.", "Clear the path and aim projectiles safely."],
    ["What should you do at the end of a lab?", ["Clean up, return equipment and wash your hands", "Leave everything for the next class", "Pour all chemicals in the sink", "Take equipment home"], "Leave it clean.", "Clean the station, return equipment and wash your hands."],
    ["Which shoes are safest in a lab?", ["Closed-toe shoes", "Sandals", "Flip-flops", "No shoes"], "Protect your feet.", "Closed-toe shoes protect from spills and dropped objects."]
  ],
  tf: [
    ["You may begin an experiment before the teacher gives instructions.", false, "Listen first.", "False. Always wait for instructions."],
    ["You should know where the fire extinguisher and eyewash station are.", true, "Emergency equipment.", "True."],
    ["It is OK to taste a substance in the lab if it looks safe.", false, "Never taste.", "False. Never taste anything in a lab."],
    ["All accidents, even small ones, should be reported to the teacher.", true, "Small cuts too.", "True."],
    ["Water and electrical equipment should be kept apart.", true, "Shock hazard.", "True."],
    ["Horseplay is acceptable if the experiment is finished.", false, "Never in a lab.", "False. Horseplay is never allowed in a lab."]
  ],
  fib: [
    ["Always wear safety ___ to protect your eyes.", ["goggles", "glasses"], "Eye protection.", "Goggles."],
    ["To smell a chemical safely, you should ___ the fumes toward your nose.", ["waft"], "Wave gently.", "Waft."],
    ["Report any accident or spill to your ___ immediately.", ["teacher", "instructor"], "Adult in charge.", "Teacher."],
    ["Long hair should be tied ___.", ["back"], "Away from the face.", "Back."],
    ["If a chemical gets in your eyes, use the ___ station.", ["eyewash", "eye wash"], "Rinse eyes.", "Eyewash station."]
  ],
  wr: [
    ["List three safety rules you should follow in a physics lab.", ["goggle|eye", "teacher|instruction|report", "food|drink|eat", "hair|shoe|clothing", "clean|wash", "horseplay|careful|walk"], 3, "Think: eyes, behavior, clothing, cleanup.", "Examples: <b>wear goggles</b>; <b>follow the teacher's instructions</b> and report accidents; <b>no food or drink</b>; tie back <b>hair</b> and wear closed-toe <b>shoes</b>; <b>clean up</b> and wash hands; no horseplay."],
    ["Your partner drops a glass beaker and it breaks. What should you do?", ["teacher|tell|report", "touch|hand|broom|brush|dustpan", "container|box|glass disposal"], 2, "Who do you tell? How do you clean?", "<b>Tell the teacher</b>, keep others away, <b>don't touch it with bare hands</b> — use a brush and dustpan — and put it in the <b>broken-glass container</b>."],
    ["Why should you never eat or drink in the lab?", ["contamin|chemical|poison|toxic"], 1, "What might get into your food?", "Food and drinks can become <b>contaminated with chemicals</b> or other hazardous materials."],
    ["Describe what to do if a small fire starts at your lab station.", ["teacher|tell|alert", "extinguish|blanket|turn off|gas|away|evacuat"], 2, "Alert, then act safely.", "<b>Alert the teacher</b> immediately, turn off the gas/heat if safe, move away and let the teacher use the <b>fire extinguisher or fire blanket</b>; evacuate if told."]
  ]
});

QB("units-dimensions", {
  mc: [
    ["What is the SI base unit of length?", ["meter (m)", "centimeter (cm)", "foot (ft)", "kilometer (km)"], "SI = metric base.", "The meter is the SI base unit of length."],
    ["What is the SI base unit of mass?", ["kilogram (kg)", "gram (g)", "pound (lb)", "newton (N)"], "It has a prefix!", "The kilogram is the SI base unit of mass (the only base unit with a prefix)."],
    ["What is the SI base unit of time?", ["second (s)", "minute (min)", "hour (h)", "millisecond (ms)"], "Short.", "The second."],
    ["The prefix 'kilo-' means…", ["1000 (10³)", "1/1000", "100", "1/100"], "1 km = ? m", "kilo = 10³ = 1000."],
    ["The prefix 'centi-' means…", ["1/100 (10⁻²)", "100", "1/1000", "1000"], "100 cm in a meter.", "centi = 10⁻² = 0.01."],
    ["The prefix 'milli-' means…", ["1/1000 (10⁻³)", "1000", "1/100", "10⁶"], "1000 mm in a meter.", "milli = 10⁻³."],
    ["Which is a derived unit?", ["m/s", "m", "kg", "s"], "Made by combining base units.", "m/s is length ÷ time — a derived unit."],
    ["The newton (N) is equal to…", ["kg·m/s²", "kg·m/s", "kg/m²", "m/s²"], "F = ma.", "F = ma → kg × m/s² = kg·m/s²."],
    ["The joule (J) is equal to…", ["N·m (kg·m²/s²)", "N/m", "kg·m/s", "W·s²"], "Work = force × distance.", "1 J = 1 N·m = 1 kg·m²/s²."],
    ["The dimensions of speed are…", ["[L]/[T]", "[L][T]", "[M][L]", "[L]/[T]²"], "distance ÷ time.", "Speed = length ÷ time → [L][T]⁻¹."],
    ["The dimensions of acceleration are…", ["[L]/[T]²", "[L]/[T]", "[M]/[T]", "[L][T]²"], "m/s².", "Acceleration = m/s² → [L][T]⁻²."],
    ["Which equation is dimensionally correct? (d = distance, v = speed, t = time)", ["d = v·t", "d = v/t", "d = v·t²", "d = t/v"], "Check units: m = ?", "v·t = (m/s)(s) = m ✓."],
    ["How many grams are in 3.5 kg?", ["3500 g", "350 g", "35 g", "0.0035 g"], "1 kg = 1000 g.", "3.5 × 1000 = 3500 g."],
    ["The SI unit of temperature is the…", ["kelvin (K)", "degree Celsius (°C)", "degree Fahrenheit (°F)", "joule (J)"], "Absolute scale.", "The kelvin is the SI base unit of temperature."]
  ],
  tf: [
    ["The kilogram is an SI base unit.", true, "Mass.", "True."],
    ["1 km = 100 m.", false, "kilo = 1000.", "False. 1 km = 1000 m."],
    ["You can only add quantities that have the same units (dimensions).", true, "Can you add meters and seconds?", "True."],
    ["The newton is a base unit.", false, "It's built from kg, m, s.", "False. N = kg·m/s² is a derived unit."],
    ["1 m = 100 cm.", true, "centi = 1/100.", "True."],
    ["Speed has dimensions of length divided by time.", true, "m/s.", "True."]
  ],
  fib: [
    ["The SI unit of length is the ___.", ["meter", "metre", "m"], "Starts with m.", "Meter."],
    ["1 kilometer = ___ meters.", ["1000", "1,000"], "kilo.", "1000."],
    ["1 meter = ___ centimeters.", ["100"], "centi.", "100."],
    ["The SI unit of force, kg·m/s², is called the ___.", ["newton", "n"], "Isaac…", "Newton."],
    ["A unit made by combining base units is called a ___ unit.", ["derived"], "Not base.", "Derived unit."]
  ],
  wr: [
    ["Explain the difference between a base unit and a derived unit. Give an example of each.", ["base", "derived|combin", "meter|kilogram|second|kg|m\\b|s\\b", "m/s|newton|joule|n\\b|j\\b"], 3, "Base = fundamental; derived = combination.", "A <b>base unit</b> is fundamental (meter, kilogram, second). A <b>derived unit</b> is made by <b>combining</b> base units, e.g. m/s, newton (kg·m/s²), joule."],
    ["Why do scientists around the world use the SI system?", ["standard|same|common|consisten|universal", "communicat|share|compare"], 2, "Think about sharing results.", "SI is a <b>standard</b> system so scientists everywhere use the <b>same units</b> and can <b>communicate and compare</b> results easily."]
  ]
});

QB("measurement", {
  mc: [
    ["Accuracy describes…", ["how close a measurement is to the true value", "how close measurements are to each other", "the number of digits", "the unit used"], "Close to the TRUE value.", "Accuracy = closeness to the accepted (true) value."],
    ["Precision describes…", ["how close repeated measurements are to each other", "how close a measurement is to the true value", "the size of the unit", "the cost of the instrument"], "Repeatability.", "Precision = closeness of repeated measurements to each other."],
    ["Darts all land close together but far from the bullseye. They are…", ["precise but not accurate", "accurate but not precise", "accurate and precise", "neither"], "Grouped tightly, wrong place.", "Clustered = precise; far from center = not accurate."],
    ["A ruler has 1 mm markings. The uncertainty is about…", ["± 0.5 mm", "± 1 cm", "± 5 mm", "± 0.01 mm"], "Half the smallest division.", "Uncertainty ≈ half the smallest division = 0.5 mm."],
    ["Which instrument gives the most precise length measurement?", ["Ruler with mm marks", "Ruler with cm marks", "Meter stick with only 10 cm marks", "Your hand span"], "Smallest divisions.", "Smaller divisions → more precise."],
    ["Reading a scale from an angle instead of straight on causes…", ["parallax error", "zero error", "random luck", "rounding"], "Line of sight.", "Parallax error happens when you don't view the scale at eye level."],
    ["A scale reads 0.2 kg with nothing on it. This is a…", ["systematic (zero) error", "random error", "parallax error only", "precision"], "It affects every reading the same way.", "A zero error is systematic — it shifts all readings."],
    ["Random errors can be reduced by…", ["repeating measurements and averaging", "using the same wrong method", "rounding more", "ignoring outliers always"], "Many trials.", "Averaging many trials reduces random error."],
    ["The accepted value of g is 9.80 m/s². A student measures 9.60 m/s². The percent error is about…", ["2.0%", "0.2%", "20%", "9.6%"], "|9.60 − 9.80| / 9.80 × 100", "0.20/9.80 × 100 ≈ 2.0%."],
    ["A good measurement includes…", ["a number, a unit and an uncertainty", "only a number", "only a unit", "a guess"], "12.4 ± 0.1 cm", "Number + unit (+ uncertainty)."],
    ["When reading a ruler, you should record…", ["all certain digits plus one estimated digit", "only whole numbers", "as many digits as you want", "only the estimated digit"], "One estimated digit.", "Record certain digits plus one estimated digit."]
  ],
  tf: [
    ["A measurement can be precise without being accurate.", true, "Darts clustered off-center.", "True."],
    ["Percent error compares a measured value to the accepted value.", true, "Formula uses accepted value.", "True."],
    ["Using a more precise instrument always removes all error.", false, "Errors still exist.", "False. It reduces uncertainty but some error always remains."],
    ["Parallax error is caused by reading a scale at an angle.", true, "Eye level.", "True."],
    ["Systematic errors are reduced by averaging many trials.", false, "They shift every value the same way.", "False. Averaging reduces random errors, not systematic ones."],
    ["Every measurement has some uncertainty.", true, "No instrument is perfect.", "True."]
  ],
  fib: [
    ["How close a measurement is to the true value is called ___.", ["accuracy"], "Not precision.", "Accuracy."],
    ["How close repeated measurements are to each other is called ___.", ["precision"], "Repeatability.", "Precision."],
    ["Error caused by viewing a scale at an angle is ___ error.", ["parallax"], "Starts with P.", "Parallax."],
    ["Uncertainty is usually half of the smallest ___ on the instrument.", ["division", "mark", "marking", "increment"], "Tick marks.", "Division."],
    ["An error that shifts all measurements in the same direction is a ___ error.", ["systematic"], "Not random.", "Systematic error."]
  ],
  wr: [["Explain the difference between accuracy and precision using a dartboard example.", ["accura|true|bullseye|target|center", "precis|close together|cluster|grouped"], 2, "Bullseye vs grouping.", "<b>Accuracy</b>: darts near the <b>bullseye</b> (true value). <b>Precision</b>: darts <b>close together</b>, wherever they land."]]
});

QB("sig-figs", {
  mc: [
    ["How many significant figures are in 0.00450?", ["3", "5", "2", "6"], "Leading zeros don't count; trailing zeros after a decimal do.", "4, 5 and the final 0 → 3 sig figs."],
    ["How many significant figures are in 1200 (no decimal point)?", ["2", "4", "3", "1"], "Trailing zeros without a decimal are not significant.", "Only 1 and 2 → 2 sig figs."],
    ["How many significant figures are in 1200. (with a decimal point)?", ["4", "2", "3", "5"], "The decimal makes trailing zeros count.", "The decimal point makes all 4 digits significant."],
    ["How many significant figures are in 3.06?", ["3", "2", "1", "4"], "Zeros between nonzero digits count.", "Captive zero counts → 3."],
    ["3.2 × 10⁴ written in standard form is…", ["32,000", "3,200", "320,000", "0.00032"], "Move the decimal 4 places right.", "3.2 × 10⁴ = 32,000."],
    ["0.00056 in scientific notation is…", ["5.6 × 10⁻⁴", "5.6 × 10⁴", "56 × 10⁻⁵", "0.56 × 10⁻³"], "Coefficient between 1 and 10.", "Move decimal 4 places right → 5.6 × 10⁻⁴."],
    ["4.56 + 1.2 = ? (correct sig figs)", ["5.8", "5.76", "5.760", "6"], "Addition: fewest decimal places.", "5.76 → round to 1 decimal place = 5.8."],
    ["2.5 × 3.42 = ? (correct sig figs)", ["8.6", "8.55", "8.550", "9"], "Multiplication: fewest sig figs.", "8.55 → 2 sig figs = 8.6."],
    ["Which number has 4 significant figures?", ["0.002030", "2030", "0.0203", "203"], "Count carefully.", "0.002030 → 2, 0, 3, 0 → 4 sig figs."],
    ["(6.0 × 10³) × (2.0 × 10²) = ?", ["1.2 × 10⁶", "12 × 10⁵", "1.2 × 10⁵", "8.0 × 10⁵"], "Multiply coefficients, add exponents.", "6.0 × 2.0 = 12; 10³⁺² = 10⁵ → 12 × 10⁵ = 1.2 × 10⁶."],
    ["The speed of light, 300,000,000 m/s, in scientific notation is…", ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "30 × 10⁷ m/s", "3 × 10⁹ m/s"], "Count the zeros.", "8 zeros → 3 × 10⁸ m/s."]
  ],
  tf: [
    ["Leading zeros (like in 0.0045) are significant.", false, "They just place the decimal.", "False."],
    ["Zeros between nonzero digits are always significant.", true, "Captive zeros.", "True."],
    ["In multiplication, the answer has the same number of sig figs as the measurement with the fewest sig figs.", true, "Rule for × and ÷.", "True."],
    ["In scientific notation, the coefficient must be between 1 and 10.", true, "1 ≤ a < 10.", "True."],
    ["Exact numbers, like 12 eggs in a dozen, limit the significant figures in a calculation.", false, "Exact numbers have infinite sig figs.", "False."],
    ["10⁻³ is equal to 0.001.", true, "Negative exponent = small.", "True."]
  ],
  fib: [
    ["In 5.6 × 10⁻⁴, the number 5.6 is called the ___.", ["coefficient", "mantissa"], "The number in front.", "Coefficient."],
    ["When adding or subtracting, round to the fewest ___ places.", ["decimal"], "Not sig figs.", "Decimal places."],
    ["0.0700 has ___ significant figures.", ["3", "three"], "7, 0, 0.", "3."],
    ["A positive exponent in scientific notation means the number is ___ than 1.", ["greater", "larger", "bigger"], "10³ = 1000.", "Greater."]
  ],
  wr: [["Explain the rules for when zeros are significant.", ["leading|before|front", "between|captive|middle", "trailing|end|decimal"], 2, "Leading, captive, trailing.", "<b>Leading zeros</b> are never significant. Zeros <b>between</b> nonzero digits are significant. <b>Trailing zeros</b> are significant only if there is a <b>decimal point</b>."]]
});

QB("graphing-tools", {
  mc: [
    ["On a graph, the independent variable goes on the…", ["x-axis", "y-axis", "title", "key"], "Horizontal.", "Independent → x-axis."],
    ["The slope of a straight line is…", ["rise over run (Δy/Δx)", "run over rise", "the y-intercept", "the area under the line"], "Rise/run.", "Slope = Δy / Δx."],
    ["A straight line through the origin shows that y is…", ["directly proportional to x", "inversely proportional to x", "constant", "not related to x"], "y = kx.", "A straight line through (0,0) means y ∝ x."],
    ["A graph that curves downward like y = k/x shows…", ["an inverse relationship", "a direct relationship", "a linear relationship", "no relationship"], "As x increases, y decreases.", "y = k/x is an inverse relationship."],
    ["The y-intercept is where the line…", ["crosses the y-axis (x = 0)", "crosses the x-axis", "reaches its maximum", "has zero slope"], "x = 0.", "y-intercept = value of y when x = 0."],
    ["A line passes through (1, 3) and (4, 12). Its slope is…", ["3", "4", "9", "1/3"], "(12 − 3)/(4 − 1).", "9/3 = 3."],
    ["The best-fit line should…", ["follow the trend, with points balanced on both sides", "connect every dot", "start at the first point only", "always go through the origin"], "It shows the trend.", "A best-fit line follows the overall trend of the data."],
    ["When solving physics problems, the FIRST step is usually to…", ["list the known and unknown quantities", "write the answer", "guess a number", "draw a graph of everything"], "GUESS method: Given…", "Start by listing givens and unknowns (GUESS: Given, Unknown, Equation, Substitute, Solve)."],
    ["The shape y = kx² on a graph is a…", ["parabola", "straight line", "horizontal line", "hyperbola"], "Squared.", "y ∝ x² makes a parabola."],
    ["A horizontal line on a graph has a slope of…", ["zero", "one", "infinity", "negative one"], "No rise.", "Δy = 0 → slope 0."],
    ["Which should every graph have?", ["a title, labeled axes with units and a scale", "only data points", "colors only", "no labels"], "Labels.", "Title, labeled axes with units, even scale."]
  ],
  tf: [
    ["The dependent variable is plotted on the y-axis.", true, "Vertical.", "True."],
    ["A best-fit line must pass through every data point.", false, "Trend line.", "False."],
    ["A negative slope means y decreases as x increases.", true, "Down to the right.", "True."],
    ["The units of slope are the y-units divided by the x-units.", true, "Rise/run.", "True. e.g. m/s on a position-time graph."],
    ["The scale on an axis can skip numbers unevenly.", false, "Even intervals.", "False. Scales must use even intervals."],
    ["Drawing a diagram is a useful problem-solving step.", true, "Visualize.", "True."]
  ],
  fib: [
    ["Slope is calculated as rise over ___.", ["run"], "Rise/…", "Run."],
    ["The point where a line crosses the y-axis is the y-___.", ["intercept"], "y-…", "Intercept."],
    ["A line that best represents the trend of data is called a line of best ___.", ["fit"], "Best-…", "Fit."],
    ["If y doubles when x doubles, y is directly ___ to x.", ["proportional"], "Direct…", "Proportional."]
  ]
});

QB("describing-motion", {
  mc: [
    ["Distance is a…", ["scalar (magnitude only)", "vector (magnitude and direction)", "force", "unit"], "No direction.", "Distance has only magnitude → scalar."],
    ["Displacement is a…", ["vector (magnitude and direction)", "scalar", "speed", "time"], "Has direction.", "Displacement is a vector."],
    ["You walk 5 m east and then 5 m west. Your displacement is…", ["0 m", "10 m", "5 m east", "10 m west"], "You end where you started.", "Final position = initial → Δx = 0."],
    ["In the same walk (5 m east, 5 m west), the distance traveled is…", ["10 m", "0 m", "5 m", "25 m"], "Total path length.", "5 + 5 = 10 m."],
    ["A frame of reference is…", ["a viewpoint (coordinate system) used to describe motion", "a type of force", "a unit of time", "a measuring tape"], "Motion relative to what?", "A frame of reference is the point of view from which motion is measured."],
    ["Position is measured from…", ["a chosen origin (reference point)", "the fastest object", "the sun only", "the end of the path"], "Zero point.", "Position is distance and direction from the origin."],
    ["A runner goes once around a 400 m track. The displacement is…", ["0 m", "400 m", "200 m", "800 m"], "Back to the start.", "Same start and finish → 0 displacement."],
    ["Which quantity can be negative?", ["Displacement", "Distance", "Time interval", "Mass"], "Direction.", "Displacement can be negative (direction)."],
    ["A car moves from x = 20 m to x = 5 m. Its displacement is…", ["−15 m", "15 m", "25 m", "−25 m"], "Δx = x_f − x_i.", "5 − 20 = −15 m."],
    ["An object is in motion if its…", ["position changes relative to a reference point", "mass changes", "color changes", "temperature changes"], "Reference point.", "Motion = change in position over time."]
  ],
  tf: [
    ["Distance can never be less than the size of the displacement.", true, "Path vs straight line.", "True."],
    ["Displacement depends only on the start and end positions.", true, "Not the path.", "True."],
    ["Distance is a vector.", false, "No direction.", "False."],
    ["Whether an object is moving depends on the frame of reference.", true, "Passenger on a train.", "True."],
    ["Displacement of −5 m means the object moved 5 m in the negative direction.", true, "Sign = direction.", "True."],
    ["If distance is 20 m, displacement must also be 20 m.", false, "Could turn around.", "False."]
  ],
  fib: [
    ["The total length of the path traveled is the ___.", ["distance"], "Scalar.", "Distance."],
    ["The change in position is called ___.", ["displacement"], "Vector.", "Displacement."],
    ["A quantity with magnitude and direction is a ___.", ["vector"], "Not scalar.", "Vector."],
    ["A quantity with magnitude only is a ___.", ["scalar"], "Not vector.", "Scalar."],
    ["The point chosen as zero position is the ___.", ["origin", "reference point"], "Starting point.", "Origin."]
  ],
  wr: [["Explain why a runner who completes one full lap has a large distance but zero displacement.", ["start|same|back", "path|total|length", "displacement|position"], 2, "Compare start and finish.", "Distance is the <b>total path length</b> (400 m). Displacement is the change in <b>position</b>; the runner ends at the <b>same place they started</b>, so displacement = 0."]]
});

QB("speed-velocity", {
  mc: [
    ["Speed is…", ["distance ÷ time", "displacement ÷ time", "time ÷ distance", "distance × time"], "How fast.", "Speed = distance / time."],
    ["Velocity is…", ["displacement ÷ time (with direction)", "distance ÷ time", "force ÷ mass", "speed × time"], "Has direction.", "Velocity = displacement / time, a vector."],
    ["A car travels 150 km in 3 h. Its average speed is…", ["50 km/h", "450 km/h", "0.02 km/h", "153 km/h"], "d/t.", "150 / 3 = 50 km/h."],
    ["Which is a velocity?", ["25 m/s north", "25 m/s", "25 m north", "25 s"], "Direction.", "Velocity needs magnitude and direction."],
    ["A car's speedometer shows…", ["instantaneous speed", "average velocity", "displacement", "acceleration"], "Right now.", "Speedometers show the speed at that instant."],
    ["A car moves in a circle at constant speed. Its velocity is…", ["changing, because direction changes", "constant", "zero", "increasing in size"], "Direction!", "Velocity changes when direction changes."],
    ["A runner finishes a 400 m lap (back to start) in 80 s. Average velocity is…", ["0 m/s", "5 m/s", "320 m/s", "0.2 m/s"], "Displacement = 0.", "0 m / 80 s = 0 m/s."],
    ["In the same lap, the average speed is…", ["5 m/s", "0 m/s", "320 m/s", "480 m/s"], "400/80.", "400 m / 80 s = 5 m/s."],
    ["The SI unit of velocity is…", ["m/s", "km/h", "m/s²", "mph"], "SI.", "m/s."],
    ["To convert km/h to m/s you…", ["divide by 3.6", "multiply by 3.6", "multiply by 1000", "divide by 60"], "1 km/h = 1000 m / 3600 s.", "1 km/h = 0.2778 m/s → divide by 3.6."]
  ],
  tf: [
    ["Speed is a vector quantity.", false, "No direction.", "False."],
    ["Two cars with the same speed can have different velocities.", true, "Different directions.", "True."],
    ["Average speed can be zero even if the object moved.", false, "Distance > 0.", "False. Average velocity can be zero; average speed cannot."],
    ["Constant velocity means constant speed AND constant direction.", true, "Both.", "True."],
    ["90 km/h is equal to 25 m/s.", true, "90 ÷ 3.6.", "True."],
    ["Instantaneous speed is the speed at a specific moment.", true, "Speedometer.", "True."]
  ],
  fib: [
    ["Speed with a direction is called ___.", ["velocity"], "Vector.", "Velocity."],
    ["The speed at one particular moment is ___ speed.", ["instantaneous"], "Instant.", "Instantaneous."],
    ["Average speed = total distance ÷ total ___.", ["time"], "Seconds.", "Time."],
    ["The SI unit of speed is meters per ___.", ["second"], "m/s.", "Second."]
  ],
  wr: [["Explain why a car going around a curve at a constant 50 km/h is changing velocity.", ["direction", "vector|velocity"], 2, "What else besides speed defines velocity?", "<b>Velocity is a vector</b> — it includes <b>direction</b>. On a curve the direction changes, so velocity changes even though speed stays 50 km/h."]]
});

QB("position-time", {
  mc: [
    ["On a position–time graph, the slope represents…", ["velocity", "acceleration", "distance", "time"], "Δx/Δt.", "Slope of x–t = velocity."],
    ["A horizontal line on a position–time graph means the object is…", ["at rest", "moving at constant speed", "accelerating", "moving backward"], "Position not changing.", "No change in position → at rest."],
    ["A straight line sloping upward means…", ["constant positive velocity", "speeding up", "at rest", "constant negative velocity"], "Constant slope.", "Constant positive slope → constant positive velocity."],
    ["A straight line sloping downward means…", ["constant negative velocity (moving back toward origin)", "at rest", "speeding up forward", "positive acceleration"], "Negative slope.", "Negative slope → moving in the negative direction."],
    ["A steeper line on a position–time graph means…", ["a greater speed", "a smaller speed", "the object is at rest", "less distance"], "More rise per run.", "Steeper slope = faster."],
    ["A curved line (getting steeper) on a position–time graph means the object is…", ["speeding up (accelerating)", "at rest", "constant velocity", "slowing down"], "Slope increases.", "Increasing slope → increasing velocity."],
    ["An object goes from x = 2 m to x = 14 m in 4 s. Its velocity is…", ["3 m/s", "4 m/s", "12 m/s", "3.5 m/s"], "(14 − 2)/4.", "12/4 = 3 m/s."],
    ["Where two objects' lines cross on a position–time graph, the objects…", ["are at the same position at the same time", "have the same velocity", "stop", "collide only if they have the same mass"], "Same x, same t.", "Intersection = same position at that time."],
    ["The y-intercept of a position–time graph tells you the…", ["starting position", "final velocity", "acceleration", "total time"], "t = 0.", "y-intercept = position at t = 0."],
    ["Which graph shape shows an object slowing down?", ["A curve that gets flatter", "A curve that gets steeper", "A straight sloped line", "A vertical line"], "Slope decreasing.", "Flattening curve → decreasing speed."]
  ],
  tf: [
    ["The slope of a position–time graph is velocity.", true, "Δx/Δt.", "True."],
    ["A vertical line is possible on a position–time graph.", false, "Infinite speed.", "False — it would mean being in two places at once."],
    ["A flat line means the object is not moving.", true, "Horizontal.", "True."],
    ["A negative slope means the object is moving in the negative direction.", true, "Toward origin.", "True."],
    ["A curved position–time graph means constant velocity.", false, "Changing slope.", "False. Curved means changing velocity."],
    ["The units of the slope on a position–time graph are m/s.", true, "m ÷ s.", "True."]
  ],
  fib: [
    ["The slope of a position–time graph gives the ___.", ["velocity"], "Δx/Δt.", "Velocity."],
    ["A horizontal line means the object is at ___.", ["rest"], "Not moving.", "Rest."],
    ["A steeper slope means a ___ speed.", ["greater", "higher", "faster", "larger", "bigger"], "Steep = ?", "Greater."],
    ["The position at t = 0 is shown by the y-___.", ["intercept"], "Where line meets y-axis.", "Intercept."]
  ],
  wr: [["Describe the motion shown by a position–time graph that rises in a straight line, then is flat, then slopes down to zero.", ["constant|steady|forward|away", "rest|stop", "back|return|negative|toward"], 3, "Three parts.", "First the object moves <b>forward at constant velocity</b>, then it is <b>at rest</b>, then it moves <b>back toward the origin</b> at constant velocity until it returns to x = 0."]]
});

QB("equations-motion", {
  mc: [
    ["Which equation gives position with constant acceleration?", ["x = x₀ + v₀t + ½at²", "x = vt²", "x = ma", "x = v/t"], "Has ½at².", "x = x₀ + v₀t + ½at²."],
    ["In x = x₀ + v₀t + ½at², the term v₀ means…", ["initial velocity", "final velocity", "average velocity", "acceleration"], "Subscript 0.", "v₀ = initial velocity."],
    ["If a = 0, the position equation becomes…", ["x = x₀ + v₀t", "x = ½at²", "x = x₀", "x = v₀"], "Remove the a-term.", "½(0)t² = 0 → x = x₀ + v₀t."],
    ["Which equation does NOT contain time?", ["v² = v₀² + 2aΔx", "v = v₀ + at", "x = x₀ + v₀t + ½at²", "Δx = ½(v₀ + v)t"], "Look for t.", "v² = v₀² + 2aΔx has no t."],
    ["A car starts from rest and accelerates at 2 m/s² for 5 s. Its final velocity is…", ["10 m/s", "2.5 m/s", "25 m/s", "7 m/s"], "v = v₀ + at.", "0 + 2(5) = 10 m/s."],
    ["The same car (rest, 2 m/s², 5 s) travels…", ["25 m", "10 m", "50 m", "5 m"], "x = ½at².", "½(2)(5²) = 25 m."],
    ["The kinematic equations only work when…", ["acceleration is constant", "velocity is constant", "the object is at rest", "mass is large"], "Constant something.", "They assume constant acceleration."],
    ["'Starts from rest' means…", ["v₀ = 0", "a = 0", "x₀ = 0", "t = 0"], "Rest = not moving.", "Initial velocity = 0."],
    ["To find stopping distance without knowing time, use…", ["v² = v₀² + 2aΔx", "v = v₀ + at", "x = x₀ + vt", "F = ma"], "No time given.", "The timeless equation."],
    ["The units of ½at² are…", ["m", "m/s", "m/s²", "s"], "(m/s²)(s²).", "m/s² × s² = m."]
  ],
  tf: [
    ["The kinematic equations work for any type of motion.", false, "Constant a only.", "False."],
    ["If an object starts from rest, v₀ = 0.", true, "Rest.", "True."],
    ["v = v₀ + at can be used to find final velocity.", true, "Velocity equation.", "True."],
    ["Doubling the time doubles the distance for an object accelerating from rest.", false, "x ∝ t².", "False — distance becomes 4 times greater."],
    ["Every term in a correct equation has the same units.", true, "Dimensional consistency.", "True."],
    ["A negative acceleration with a positive velocity means the object is slowing down.", true, "Opposite directions.", "True."]
  ],
  fib: [
    ["In v = v₀ + at, the letter a stands for ___.", ["acceleration"], "m/s².", "Acceleration."],
    ["An object that 'starts from rest' has an initial velocity of ___.", ["0", "zero", "0 m/s"], "Not moving.", "0 m/s."],
    ["The kinematic equations require ___ acceleration.", ["constant", "uniform"], "Not changing.", "Constant."],
    ["The equation v² = v₀² + 2aΔx does not include ___.", ["time", "t"], "Timeless.", "Time."]
  ],
  wr: [["A car starts from rest and accelerates at 3 m/s² for 4 s. Explain the steps to find how far it travels.", ["rest|v0|v₀|zero", "½|half|1/2|0.5", "24"], 2, "Use x = x₀ + v₀t + ½at².", "Use x = x₀ + v₀t + ½at² with <b>v₀ = 0</b> (rest): x = <b>½</b>(3)(4)² = <b>24 m</b>."]]
});
