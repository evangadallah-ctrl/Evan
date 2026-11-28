// Catalog of lessons. Add a new lesson here and a matching simulation in sims.js.
const SUBJECTS = [
  { id: "physics",   name: "Physics",          color: "#2f7de1", icon: "⚛️" },
  { id: "chemistry", name: "Chemistry",        color: "#8e44ad", icon: "🧪" },
  { id: "math",      name: "Math",             color: "#e67e22", icon: "📐" },
  { id: "biology",   name: "Biology",          color: "#27ae60", icon: "🧬" },
  { id: "earth",     name: "Earth & Space",    color: "#16a085", icon: "🌍" }
];

const LEVELS = ["Elementary", "Middle School", "High School", "University"];

const LESSONS = [
  {
    id: "projectile", title: "Projectile Motion", subject: "physics",
    levels: ["Middle School", "High School", "University"], icon: "🎯", added: 2026,
    summary: "Launch a ball and explore how angle and speed change its path.",
    goals: ["Predict how launch angle affects range", "Explain why 45° gives the longest range (no air)", "Describe horizontal and vertical motion separately"]
  },
  {
    id: "pendulum", title: "Pendulum Lab", subject: "physics",
    levels: ["Middle School", "High School"], icon: "⏱️", added: 2025,
    summary: "Change length and gravity to see what controls a pendulum's swing.",
    goals: ["Find which variables change the period", "Compare gravity on Earth, Moon and Jupiter", "Relate period to length: T = 2π√(L/g)"]
  },
  {
    id: "ohms-law", title: "Ohm's Law", subject: "physics",
    levels: ["Middle School", "High School"], icon: "💡", added: 2026,
    summary: "Adjust voltage and resistance and watch the current change.",
    goals: ["Use V = I × R", "Predict how current changes with voltage", "Predict how current changes with resistance"]
  },
  {
    id: "waves", title: "Waves on a String", subject: "physics",
    levels: ["Elementary", "Middle School", "High School"], icon: "〰️", added: 2024,
    summary: "Make waves and explore amplitude, frequency and wavelength.",
    goals: ["Define amplitude, frequency and wavelength", "See how frequency affects wavelength", "Explore damping"]
  },
  {
    id: "gas", title: "Gas Particles", subject: "chemistry",
    levels: ["Middle School", "High School", "University"], icon: "🎈", added: 2026,
    summary: "Heat or cool a box of gas particles and measure the pressure.",
    goals: ["Connect temperature to particle speed", "Relate collisions to pressure", "Explore the effect of adding particles"]
  },
  {
    id: "ph-scale", title: "pH Scale", subject: "chemistry",
    levels: ["Middle School", "High School"], icon: "🍋", added: 2025,
    summary: "Test everyday liquids and see where they fall on the pH scale.",
    goals: ["Classify liquids as acidic, neutral or basic", "Relate pH to H⁺ concentration", "See what happens when water is added"]
  },
  {
    id: "atom", title: "Build an Atom", subject: "chemistry",
    levels: ["Elementary", "Middle School", "High School"], icon: "🔬", added: 2026,
    summary: "Add protons, neutrons and electrons to build any element.",
    goals: ["Identify an element by its proton count", "Find mass number and charge", "Recognize ions and isotopes"]
  },
  {
    id: "graphing-lines", title: "Graphing Lines", subject: "math",
    levels: ["Middle School", "High School"], icon: "📈", added: 2025,
    summary: "Change slope and intercept to see y = mx + b come to life.",
    goals: ["Interpret slope as rise over run", "Find the y-intercept", "Write the equation of a line from a graph"]
  },
  {
    id: "fractions", title: "Fractions Intro", subject: "math",
    levels: ["Elementary", "Middle School"], icon: "🍕", added: 2024,
    summary: "Build fractions with pies and bars and compare them.",
    goals: ["Represent fractions visually", "Recognize equivalent fractions", "Compare fractions to 1"]
  },
  {
    id: "unit-circle", title: "Trig Unit Circle", subject: "math",
    levels: ["High School", "University"], icon: "⭕", added: 2026,
    summary: "Rotate an angle on the unit circle and watch sine and cosine.",
    goals: ["Connect angles to points on the circle", "Read sin and cos as coordinates", "See the sine wave appear"]
  },
  {
    id: "population", title: "Population Growth", subject: "biology",
    levels: ["Middle School", "High School", "University"], icon: "🐇", added: 2025,
    summary: "Model a rabbit population with birth rate and carrying capacity.",
    goals: ["Compare exponential and logistic growth", "Explain carrying capacity", "Predict effects of birth rate changes"]
  },
  {
    id: "moon-phases", title: "Moon Phases", subject: "earth",
    levels: ["Elementary", "Middle School"], icon: "🌙", added: 2026,
    summary: "Orbit the Moon around Earth and see why its shape changes.",
    goals: ["Explain the cause of Moon phases", "Name the eight phases", "Relate the Moon's position to what we see"]
  },
  {
    id: "greenhouse", title: "Greenhouse Effect", subject: "earth",
    levels: ["Middle School", "High School"], icon: "🌡️", added: 2025,
    summary: "Add greenhouse gases and watch how Earth's temperature responds.",
    goals: ["Describe how sunlight and infrared differ", "Explain how greenhouse gases trap heat", "Link gas levels to temperature"]
  }
];

function subjectById(id) { return SUBJECTS.find(s => s.id === id); }
function lessonById(id) { return LESSONS.find(l => l.id === id); }
