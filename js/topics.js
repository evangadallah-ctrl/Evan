// All 33 lessons of the year (used by Practice, Solver and Formulas).
// `sim: true` means the lesson also has an interactive simulation (lesson.html?id=...).
const TOPICS = [
  { id: "intro-physics", q: 1, title: "Introduction to Physics" },
  { id: "scientific-method", q: 1, title: "Scientific Method" },
  { id: "lab-safety", q: 1, title: "Laboratory Safety" },
  { id: "units-dimensions", q: 1, title: "Units and Dimensions" },
  { id: "measurement", q: 1, title: "Measurement and Numerical Precision", sim: true },
  { id: "sig-figs", q: 1, title: "Significant Figures and Scientific Notation" },
  { id: "graphing-tools", q: 1, title: "Graphing and Problem-Solving Tools" },
  { id: "describing-motion", q: 1, title: "Describing Motion", sim: true },
  { id: "speed-velocity", q: 1, title: "Speed and Velocity", sim: true },
  { id: "position-time", q: 1, title: "Position-Time Graphs", sim: true },
  { id: "equations-motion", q: 1, title: "Equations of Motion", sim: true },
  { id: "acceleration", q: 2, title: "Acceleration", sim: true },
  { id: "constant-acceleration", q: 2, title: "Motion with Constant Acceleration", sim: true },
  { id: "acceleration-graphs", q: 2, title: "Graphs for Constant Acceleration", sim: true },
  { id: "free-fall", q: 2, title: "Free Fall", sim: true },
  { id: "vectors", q: 2, title: "Vectors in Physics", sim: true },
  { id: "vector-addition", q: 2, title: "Adding and Subtracting Vectors", sim: true },
  { id: "relative-motion", q: 2, title: "Relative Motion", sim: true },
  { id: "projectile-motion", q: 3, title: "Projectile Motion", sim: true },
  { id: "projectile-applications", q: 3, title: "Projectile Motion Applications", sim: true },
  { id: "newtons-laws", q: 3, title: "Newton's Laws of Motion", sim: true },
  { id: "applying-newtons-laws", q: 3, title: "Applying Newton's Laws", sim: true },
  { id: "friction", q: 3, title: "Friction", sim: true },
  { id: "work", q: 3, title: "Work", sim: true },
  { id: "work-energy", q: 3, title: "Work and Energy", sim: true },
  { id: "work-energy-review", q: 4, title: "Work and Energy Reinforcement", sim: true },
  { id: "energy-conservation", q: 4, title: "Conservation of Energy", sim: true },
  { id: "power", q: 4, title: "Power", sim: true },
  { id: "momentum", q: 4, title: "Momentum", sim: true },
  { id: "impulse", q: 4, title: "Impulse", sim: true },
  { id: "momentum-conservation", q: 4, title: "Conservation of Momentum", sim: true },
  { id: "collisions", q: 4, title: "Collisions", sim: true },
  { id: "momentum-lab", q: 4, title: "Momentum Conservation Laboratory", sim: true }
];
TOPICS.forEach(t => { t.num = TOPICS.filter(x => x.q === t.q).indexOf(t) + 1; });
const topicById = id => TOPICS.find(t => t.id === id);
const Q_COLORS = { 1: "#3b82f6", 2: "#10b981", 3: "#f59e0b", 4: "#8b5cf6" };
const Q_TITLES = { 1: "Foundations of Physics and Motion", 2: "Accelerated Motion and Vectors", 3: "Projectile Motion, Forces, and Work", 4: "Energy, Momentum, and Collisions" };
