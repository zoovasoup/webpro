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

Writeups come from the local NestJS API in `../webpro-backend` (branch `tugas-11`). Reading is public; the admin login unlocks adding, editing, and deleting.

Search runs 250 ms after the last keystroke, and the list renders six entries at a time with a **Muat lebih banyak** button. Pure filter, summary, and date-format logic lives in `src/lib/writeups.js`.

## Pekan 12 — Testing + optimisasi performa

Pure functions are tested with Vitest in `src/lib/writeups.test.js` (13 tests, Arrange-Act-Assert).

| Function | Contract |
| --- | --- |
| `filterWriteups(writeups, filters)` | `all` disables a dimension; the query matches title or notes, ignoring case and surrounding whitespace; order is preserved; no match returns `[]`. |
| `summarizeWriteups(writeups)` | Counts total, solved, in progress, and distinct platforms; any status other than `Solved` is in progress; empty input returns zeros. |
| `formatDate(value)` | Renders `18 Nov 2026` for a valid `YYYY-MM-DD`; malformed or impossible dates render `—` instead of `Invalid Date`. |
| `statusClass(status)` | Solved maps to the solved badge; every other value maps to in progress. |

Lighthouse (Chrome 161 headless, mobile emulation, production preview of `/tracker.html`, median of three runs):

| Metric | Before | After |
| --- | --- | --- |
| Performance score | 97 | 98 |
| First Contentful Paint | 1.6 s | 0.8 s |
| Largest Contentful Paint | 1.6 s | 0.8 s |
| Total Blocking Time | 10 ms | 0 ms |
| Cumulative Layout Shift | 0.087 | 0.086 |

Lighthouse's top finding was **render-blocking requests — est. 980 ms**, caused by the Google Fonts `@import`. Fixes applied:

1. **Self-hosted fonts.** Figtree and JetBrains Mono now ship from `public/fonts/` with `@font-face`, so no third-party stylesheet blocks first paint. `tracker.html` preloads both files, which keeps the first paint at 0.8 s instead of waiting on `fonts.googleapis.com`.
2. **Debounced search.** The query field updates immediately, but filtering waits 250 ms after the last keystroke (`src/hooks/useDebouncedValue.js`), so typing does not re-filter and re-render the list on every character.
3. **Pagination.** The list renders six cards and appends six more per **Muat lebih banyak** click, so a long collection does not create every card up front.

CLS stays around 0.086 because the footer moves when the API response replaces the loading state; fonts are no longer the cause.

### Evidence

| Step | Screenshot |
| --- | --- |
| Unit tests (13 passed) | [tests.png](docs/screenshots/week-12/tests.png) |
| Lighthouse before (97, render-blocking 980 ms) | [lighthouse-before.png](docs/screenshots/week-12/lighthouse-before.png) |
| Lighthouse after (98, 0.8 s LCP) | [lighthouse-after.png](docs/screenshots/week-12/lighthouse-after.png) |
| Desktop, pagination visible | [desktop.png](docs/screenshots/week-12/desktop.png) |
| Debounced search | [search.png](docs/screenshots/week-12/search.png) |
| Mobile | [mobile.png](docs/screenshots/week-12/mobile.png) |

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

React 19, Vite 8, Vitest 5, JavaScript, plain CSS. No router, state library, or UI dependency.