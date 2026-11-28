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

## Add a lesson
1. Add an entry to `LESSONS` in `js/data.js`.
2. Add a simulation with the same `id` to `SIMS` in a `sims-q*.js` file. Each simulation has `controls`, `init`, `step` and `draw`, and can optionally have `drag`.
