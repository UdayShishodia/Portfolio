# Portfolio

Personal portfolio site for **Uday Shishodia** — Software Development student at NBCC (Moncton, NB).

Built as a small multi-page React app with a warm off-white editorial look, a handful of hand-animated UI pieces, and no heavyweight design systems bolted on.

## Tech stack

- **React 19** + **Vite 7** — app shell and build tool
- **React Router 7** — client-side routing across four pages (`/`, `/work`, `/about`, `/contact`)
- **Hand-written CSS** with CSS custom properties for the warm off-white theme (no Tailwind, no CSS-in-JS)
- **GSAP** — page fade-ins via a reusable `FadeContent` wrapper
- **Motion** — spring-driven interactions in the Dock and TiltedCard
- **Lenis** — smooth-scroll behind the Work page's scroll-stack animation
- **React Icons** — icon assets where needed
- **ESLint** (flat config) for linting

## Features

- Four real URL-routed pages — no anchor-scroll SPA tricks
- `Dock` — macOS-style magnifying nav component, retuned with text labels and the site's warm palette
- `TextPressure` — hero headline that responds to cursor proximity (variable font weight / width / italic)
- `TiltedCard` — tilt-on-hover profile card driven by Motion springs
- `ScrollStack` — scroll-pinned stacking cards on the Work page, showing projects and experience
- `FadeContent` — GSAP fade-in that re-plays on every route change, keyed by `location.pathname`

## Project structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx            # BrowserRouter mount
    ├── App.jsx             # <Routes> config
    ├── components/
    │   ├── Layout.jsx      # shared header (Dock) + footer + FadeContent outlet
    │   ├── Dock.jsx
    │   ├── TextPressure.jsx
    │   ├── TiltedCard.jsx
    │   ├── ScrollStack.jsx
    │   └── FadeContent.jsx
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── WorkPage.jsx
    │   ├── AboutPage.jsx
    │   └── ContactPage.jsx
    └── css/
        ├── index.css       # reset, tokens, base typography
        └── app.css         # layout + component rules
```

## Running locally

```bash
cd frontend
npm install
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

## Scripts

| Command         | What it does                          |
| --------------- | -------------------------------------- |
| `npm run dev`   | Start the Vite dev server with HMR     |
| `npm run build` | Production build to `frontend/dist/`   |
| `npm run preview` | Preview the production build locally |
| `npm run lint`  | Run ESLint across the project          |

## Deployment

Client-side routing requires the host to serve `index.html` for any non-asset path (otherwise `/work` → 404 on refresh). Vite's dev server handles this out of the box; for Netlify / Vercel / GitHub Pages add a redirect or rewrite to `index.html`.

## License

Content (copy, photos, résumé details) © Uday Shishodia. Feel free to read the code for reference.

---

## Updated portfolio description

Paste-ready replacement for the current portfolio entry:

> **Project Domain:** Professional Branding / Personal Site
>
> **Description:** A multi-page personal portfolio showcasing my experience, projects, and contact info — including my 1st place finish at Hack4Change 2026 with CommonGround. Built as a React Router app with four dedicated pages (Home, Work, About, Contact), a warm off-white editorial theme, and custom animated UI pieces: a macOS-style Dock nav, a cursor-reactive `TextPressure` hero headline, a tilt-on-hover profile card, and a Lenis-powered scroll-stacking Work page.
>
> **Tools Used:** React 19, Vite 7, React Router 7, hand-written CSS with custom properties, GSAP, Motion, Lenis, React Icons, ESLint. Deployed as a static build.
>
> **Project Outcomes:** A live, updatable portfolio I can hand to employers, and a sandbox for experimenting with scroll-driven animation, routing patterns, and hand-rolled design systems without leaning on a UI kit.
