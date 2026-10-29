# CTF Writeups — Frontend

A personal portfolio and CTF writeup tracker for [zoovasoup](https://github.com/zoovasoup), built with React 19 and Vite for the **BAB 6 — React Dasar** assignment. This is the frontend base for the fullstack build in Pekan 11.

## Run

```bash
npm install
npm run dev
```

Open **http://localhost:5173/** for the portfolio home or `/tracker.html` for the tracker.
The pages `/portfolio.html`, `/profile.html`, and `/writeups.html` are
directly loadable React pages. The archive retains the original sample entries
and filters, separate from the editable tracker.

Deploy the entire `dist/` directory together. If you previously served the
archived source folder, redirect `/legacy/index.html` to `/` and the
other three `/legacy/*.html` URLs to their same-named root pages.

The local `legacy` branch contains the standalone HTML/CSS site. To inspect or
redeploy it without changing this checkout, run `git worktree add ../webpro-static legacy`
and serve that directory as static files. No data conversion is needed.

```bash
npm run build    # production build to dist/
npm run preview  # preview the build
```

## What it does

- Stores the writeup list as a state array in `src/App.jsx`.
- Renders the list with `.map()` and a stable `id` key.
- Adds a writeup through a controlled form (title, platform, difficulty, date, status, notes).
- Filters by platform and difficulty; reset restores all.
- Deletes a writeup and shows **"Belum ada data writeup"** when the list is empty.
- Shows live totals in a stats panel: total, solved, in progress, platforms.

Data is in memory, so a refresh restores the four sample writeups. No backend yet.

## Structure

```text
src/
  App.jsx                     state, filters, derived list
  data/writeups.js            initial writeups + option lists
  components/
    AppHeader.jsx             avatar, title, lead, add action
    StatsPanel.jsx            live totals
    WriteupForm.jsx           controlled add form
    FilterBar.jsx             platform/difficulty filters
    WriteupList.jsx           .map() + key
    WriteupCard.jsx           one writeup
    EmptyState.jsx            "Belum ada data writeup"
  index.css                   design tokens + layout
  portfolio/                  React portfolio pages, navigation, clock, archive filters
docs/screenshots/w06/         assignment screenshots
docs/w06/README.md            assignment writeup
```

## Docs

- [React site screenshots (desktop and mobile)](docs/screenshots/react/README.md)
- [Assignment screenshots and notes](docs/w06/README.md)
- [Product context](PRODUCT.md)
- [Design system](DESIGN.md)

## Stack

React 19, Vite 8, JavaScript, plain CSS. No router, state library, or UI dependency.