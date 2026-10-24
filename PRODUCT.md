# Product
## Platform
web
## Stack
React 19 with Vite 8, JavaScript, and plain CSS. No backend, router, or data layer yet; state lives in memory for the BAB 6 assignment and the frontend is the base for the fullstack build in Pekan 11.
## Users
zoovasoup's personal portfolio. Audience priority is undecided; visitors are people evaluating the work, including recruiters, CTF peers, and potential collaborators. The tracker is also the owner's working index of solved rooms.
## Product Purpose
Present zoovasoup's security work — CTF writeups and projects — as a personal portfolio. Success means a visitor can see the work and judge its credibility. The React tracker makes the writeup list the first working surface.
## Positioning
A security researcher's portfolio where CTF writeups and projects are the proof, not claims.
## Operating Context
A single-page CTF writeup tracker: a header with live stats, a controlled form to add a writeup, platform and difficulty filters, and a list of writeup cards. The list is a React state array in `App.jsx`; adding, filtering, and deleting update it without a reload. Data resets on refresh until the API exists.
## Capabilities and Constraints
- Add a writeup through a controlled form: title, platform, difficulty, date, status, notes.
- Render the list from state with `.map()` and a stable key.
- Filter by platform and difficulty; reset filters.
- Delete a writeup; when the list is empty, show "Belum ada data writeup".
- Show live totals: total, solved, in progress, platforms.
- Frontend only. No persistence, authentication, API, router, or backend; the data is in-memory sample data for the assignment.
- The portfolio runs in React at `/home.html`; the `legacy` Git branch preserves the static site.
## Brand Commitments
- Public handle: zoovasoup.
- Binding visual direction: combine the style of https://tailwindcss.com/ and https://b0f.ru/.
## Evidence on Hand
- Avatar: `public/avatar.webp`.
- Links: https://github.com/zoovasoup and https://instagram.com/zoovasoup.
- Initial sample writeups: BoardLight, Papercut, Web Recon 101, Sau.
- Assignment screenshots in `docs/screenshots/w06/`; writeup in `docs/w06/README.md`.
- Deployment target is not decided.
## Product Principles
- Let the work lead; the writeup list is the main surface.
- Show live state and proof, not static claims.
- Build the smallest frontend that can accept an API later.
## Accessibility & Inclusion
Every form control has a visible label; focus states are visible; the empty and filtered states explain what happened. The app must remain usable at 390px.
## Open Decisions
- Backend/API shape for Pekan 11.
- Authentication for the owner-only add/delete actions.
- Deploy target.
- Whether the public portfolio pages return as React routes after the tracker.