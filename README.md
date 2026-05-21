# 🏋️ Kettlebell Encyclopedia

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?logo=github)](https://your-username.github.io/kettlebell-encyclopedia)
[![Exercises](https://img.shields.io/badge/Exercises-60%2B-brightgreen)](#)
[![Muscle Groups](https://img.shields.io/badge/Muscle%20Groups-8-orange)](#)
[![No Dependencies](https://img.shields.io/badge/Dependencies-Zero-lightgrey)](#)

A **complete kettlebell exercise reference** — 60+ movements organized by muscle group, with reference images, difficulty levels, and instant search. Zero frameworks. Zero dependencies. Pure HTML, CSS, and ES Modules.

---

## ✨ Features

- **60+ exercises** across 8 muscle groups: Chest, Back, Legs, Shoulders, Arms, Core, Full Body, Cardio
- **Reference images** for every exercise sourced from the public domain [free-exercise-db](https://github.com/yuhonas/free-exercise-db)
- **Instant search** — filters across all groups simultaneously as you type
- **Skill level tags** — Beginner / Intermediate / Advanced, color-coded at a glance
- **Tab navigation** — jump directly to any muscle group
- **Scroll reveal animations** — cards animate in as you scroll
- **Fully responsive** — works on mobile, tablet, and desktop
- **Zero dependencies** — no npm, no build step, no framework. Just open `index.html`

---

## 🚀 Quick Start

### Option 1 — Open Locally

```bash
git clone https://github.com/your-username/kettlebell-encyclopedia.git
cd kettlebell-encyclopedia
```

Because the JS uses ES Modules (`type="module"`), you need a local server — browsers block module imports from `file://`. The easiest ways:

```bash
# Python (built-in)
python3 -m http.server 8080

# Node (if installed)
npx serve .

# VS Code
# Install the "Live Server" extension, then click "Go Live"
```

Then open [http://localhost:8080](http://localhost:8080).

### Option 2 — Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to **Deploy from a branch → `main` / `/ (root)`**
4. Your site will be live at `https://your-username.github.io/kettlebell-encyclopedia`

> **No build step required.** GitHub Pages serves the files as-is.

---

## 📁 Project Structure

```
kettlebell-encyclopedia/
├── index.html          # Main page — markup and tab structure
├── css/
│   └── styles.css      # All styling — tokens, layout, cards, animations
├── js/
│   ├── data.js         # Exercise data, image map, colors, labels (ES Module)
│   └── main.js         # App logic — render, tabs, search, scroll reveal
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🏗️ Architecture

The app is intentionally **dependency-free** and uses native browser features:

| Feature | Implementation |
|---|---|
| Modules | Native ES Modules (`import`/`export`) |
| Animations | CSS `@keyframes` + `IntersectionObserver` for scroll reveal |
| Search | Live `input` event filtering on `data-*` attributes |
| Images | Lazy-loaded via `loading="lazy"`, shimmer skeleton while loading |
| Layout | CSS Grid with `auto-fill` + `minmax` for responsive columns |
| Fonts | Google Fonts — Bebas Neue (display) + DM Sans (body) |

---

## 📷 Image Credits

Exercise reference images are sourced from **[yuhonas/free-exercise-db](https://github.com/yuhonas/free-exercise-db)** — an open public domain exercise dataset. Images are served directly from GitHub's CDN via `raw.githubusercontent.com`.

Images are in the **Public Domain**. See their repo for full attribution details.

---

## 🧩 Adding or Editing Exercises

All exercise content lives in **`js/data.js`**. To add an exercise:

```js
// js/data.js — add to the appropriate group array
export const DATA = {
  chest: [
    // ... existing exercises ...
    {
      name: "Your Exercise Name",
      desc: "Brief description of how the exercise works and what it targets.",
      tags: ["beginner", "compound"],  // first tag = skill level
    },
  ],
};
```

To add an image, add a matching entry to the `IMGS` map:

```js
export const IMGS = {
  // ... existing entries ...
  "chest-8": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Your_Exercise/0.jpg",
};
```

The key format is `"group-index"` where `index` is the 0-based position in the group's array.

---

## 🛠️ Customization

| What | Where |
|---|---|
| Color palette | CSS custom properties in `css/styles.css` → `:root` |
| Group accent colors | `COLORS` object in `js/data.js` |
| Fonts | `<link>` in `index.html` + `font-family` in CSS |
| Card grid column width | `minmax(300px, 1fr)` in `.grid` rule |
| Animation timing | `transition-delay` in `buildCard()` inside `js/main.js` |

---

## 🤝 Contributing

Contributions are welcome — new exercises, better images, bug fixes, or accessibility improvements.

1. Fork the repository
2. Create your branch: `git checkout -b feat/add-exercises`
3. Commit your changes: `git commit -m 'Add 5 new core exercises'`
4. Push to the branch: `git push origin feat/add-exercises`
5. Open a Pull Request

Please keep exercise descriptions concise (1–2 sentences), accurate, and written in the same active-voice style as existing entries.

---

## 📄 License

**Code:** MIT License — see [LICENSE](./LICENSE)

**Exercise images:** Public Domain via [yuhonas/free-exercise-db](https://github.com/yuhonas/free-exercise-db)
