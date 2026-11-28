# SimLab – Interactive Science & Math Simulations

A free, browser-based catalog of interactive simulations for **Physics, Chemistry, Math, Biology and Earth & Space**. It uses plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Features
- **Catalog page** (`index.html`) with subject and grade-level filters, search, sorting and a grid or list view
- **📚 Choose Subject** button: a dropdown in the header to jump to any subject
- **🚀 Go to Lesson** button: a searchable lesson picker that you can filter by subject
- **Lesson pages** (`lesson.html?id=...`), each with a live simulation, learning goals, related lessons and Previous/Next buttons

## Lessons
| Subject | Lessons |
|---|---|
| Physics | Projectile Motion, Pendulum Lab, Ohm's Law, Waves on a String |
| Chemistry | Gas Particles, pH Scale, Build an Atom |
| Math | Graphing Lines, Fractions Intro, Trig Unit Circle |
| Biology | Population Growth |
| Earth & Space | Moon Phases, Greenhouse Effect |

## Run locally
Open `index.html` in a browser, or run:
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Publish with GitHub Pages
In the repository on GitHub, go to **Settings → Pages**. Under **Source**, choose **Deploy from a branch**. Select `main` and `/ (root)`, then click **Save**.

## Add a new lesson
1. Add an entry to `LESSONS` in `js/data.js`.
2. Add a simulation with the same `id` to `SIMS` in `js/sims.js`. Each simulation has `controls`, `init`, `step` and `draw`.
