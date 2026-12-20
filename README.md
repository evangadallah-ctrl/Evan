# PhysicsLab: Interactive Physics Simulations

A full-year physics course with an interactive simulation for every hands-on lesson, organized into four quarters. It uses plain HTML, CSS and JavaScript, with no build step and no dependencies.

**Live site:** https://evangadallah-ctrl.github.io/Evan/ (after you turn on GitHub Pages; see below)

## Features
- **📅 Choose Quarter**: a dropdown in the header to jump to any quarter
- **🚀 Go to Lesson**: a searchable lesson picker, filterable by quarter
- **Live previews** of every simulation on the home page
- **Play / Pause / Reset** and other animation buttons in every simulation
- **Drag with the mouse or a finger** in many simulations: aim the cannon, drag vector tips, walk the person, place the skater, push the crate and more
- Each lesson page has learning goals, "Try this" challenges and Previous/Next buttons

## Simulation lab tools (on every simulation)
- **Toolbar:** ⏸ pause everything (Space), speed ¼× ½× 1× 2× (slow motion and fast forward), 📷 save a picture, ⛶ full screen (F)
- **📓 Lab notebook:** live readings, ● Record (R) or ⏺ Auto-record while the simulation runs, a data table, a graph of any column against any other with a best-fit line, slope and R², ⬇ CSV export, and 🧮 Analyze in Calculator
- **🖩 Floating calculator** (press C) on simulation, practice and tool pages. Click any live reading to insert it. Has ↺ Reset.

## Class problems and the midterm
- **📘 Class problems:** 182 problem parts based on the Grade 12 lesson slides 1.3–3.4 (units, significant figures, motion, acceleration, free fall). They are re-worded, with the numbers and methods kept and the source lesson and problem number cited. Each has a Given/Find layout and worked steps. Rounding answers are checked digit by digit using the class rule (an exact 5 rounds to make the kept digit even). There are clear messages for a wrong sign, the wrong number of significant figures, or an answer not in scientific notation. g = 9.81 m/s².
- **🎯 Midterm (MEX) practice exam** (`practice.html?id=midterm`): the real exam's format (20 MC, 10 T/F, 10 fill-in, 10 short response, 40 points problem solving, 10 points critical thinking = 100 points), with section scores and a 🎲 new version button.
- **Saved work · Reset · Export PDF** bar on every practice page and the calculator. Answers, tries and hints are saved automatically and restored when you come back. Export PDF prints your work, optionally with answers and worked solutions.
- Lessons show their class lesson number (e.g. "📘 Class lesson 3.2").

## Study tools
| Page | What it does |
|---|---|
| **✏️ Practice & Review** (`practice.html`) | All 33 lessons of the year with 1,100+ questions: lots of multiple choice, fill in the blank (fewer than 10 per lesson), true/false and free response (calculation problems laid out as **Given / Find** with a real-world situation, or written answers, depending on the lesson). Buttons: **Previous, Next, Hint, Check Answer, Worked Solution**. A correct answer turns the box **green**; a wrong answer turns it **red**. The worked solution unlocks after **3 incorrect tries** (or a correct answer). A correct number without a unit is counted, with a warning that a quiz or test would mark it wrong. |
| **🧮 Equation Solver** (`solver.html`) | Pick a formula, choose the unknown, enter values in any unit and get step-by-step working, plus practice problems with **Show answer** buttons |
| **🔁 Unit Converter** (`converter.html`) | 16 categories (length, mass, time, speed, acceleration, force, energy, power, momentum, temperature, area, volume, density, pressure, angle, frequency) with quick buttons (cm→m, kg→g, °C→°F…), steps and practice |
| **🖩 Physics Calculator** (`calculator.html`) | 5 tabs, each with a **↺ Reset** button. **Scientific:** memory (M+ M− MR MC), STO into variables A–D, Normal/Sci/Eng/Sig-fig display, DEG/RAD, history, constants. **Graphing:** up to 4 functions, zoom and pan, trace, zeros, max/min, intersections, table of values. **Lab Data:** editable table, paste CSV or load from a simulation, statistics, linear/proportional/quadratic best fit, percent error and difference. **Vectors:** add or subtract up to 6 vectors, with components, a drawing and steps. **Kinematics:** enter any 3 of Δx, v₀, v, a, t and it solves the rest step by step. |
| **📐 Formula Sheet** (`formulas.html`) | Every formula by quarter and lesson, with symbols, units and rearranged forms |
| **📚 Review · All Lessons** button | In the header of every page: jump to Practice or the Simulation for any lesson |

## Lessons
| Quarter | Lessons |
|---|---|
| **1 · Foundations of Physics and Motion** | Measurement and Numerical Precision, Describing Motion, Speed and Velocity, Position-Time Graphs, Equations of Motion |
| **2 · Accelerated Motion and Vectors** | Acceleration, Motion with Constant Acceleration, Graphs for Constant Acceleration, Free Fall, Vectors in Physics, Adding and Subtracting Vectors, Relative Motion |
| **3 · Projectile Motion, Forces, and Work** | Projectile Motion, Projectile Motion Applications, Newton's Laws of Motion, Applying Newton's Laws, Friction, Work, Work and Energy |
| **4 · Energy, Momentum, and Collisions** | Work and Energy Reinforcement, Conservation of Energy, Power, Momentum, Impulse, Conservation of Momentum, Collisions, Momentum Conservation Laboratory |

These lessons have no simulation because they are mostly reading or rules: Introduction to Physics, Scientific Method, Laboratory Safety, Units and Dimensions, Significant Figures and Scientific Notation, and Graphing and Problem-Solving Tools.

## Publish with GitHub Pages
In the repository on GitHub, go to **Settings → Pages**. Under **Source**, choose **Deploy from a branch**. Select `main` and `/ (root)`, then click **Save**.

## Project layout
| File | What it does |
|---|---|
| `js/data.js` | Quarters and lessons (titles, goals, "Try this") |
| `js/engine.js` | Simulation engine, controls, dragging, drawing helpers |
| `js/sims-q1.js` … `js/sims-q4.js` | The simulations for each quarter |
| `js/interactions.js` | Mouse/touch dragging and extra animation buttons |
| `js/nav.js`, `js/home.js`, `js/lesson.js` | Header, home page, lesson page |
| `js/topics.js` | All 33 lessons of the year |
| `js/qbank-q1.js` … `js/qbank-q4.js` | Hand-written questions (MCQ, fill in the blank, true/false, written free response) |
| `js/formulas.js` | Formula library (powers the solver, formula sheet and generated calculation questions) |
| `js/units.js` | Units, conversions and answer/unit checking |
| `js/quiz.js` | Practice engine (question building, checking, worked solutions) |

## Add a lesson
1. Add an entry to `LESSONS` in `js/data.js`.
2. Add a simulation with the same `id` to `SIMS` in a `sims-q*.js` file. Each simulation has `controls`, `init`, `step` and `draw`, and can optionally have `drag`.
