# Offlyn — Host Onboarding Flow

A multi-step host onboarding UI concept built in React.js, inspired by [Offlyn](https://www.offlyn.life) — a platform for curated offline experiences across Indian cities.

> Built as a portfolio project. Not affiliated with or endorsed by Offlyn.

---

## What it does

Guides a new event host from zero to a live listing in four steps:

| Step | What's collected |
|------|-----------------|
| 1 — Basic Info | Host name, city, bio |
| 2 — Event Details | Event name, category/vibe, date & time, capacity, ticket price, description |
| 3 — Payout & Contact | UPI ID, email, phone, Instagram |
| 4 — Preview & Go Live | Full summary before submission |

---

## Features

- **Multi-step form** with `useState` + `useReducer` for clean state management
- **Per-step validation** — won't proceed until required fields are filled
- **Searchable city input** — custom-built dark dropdown across 60+ Indian cities, no library
- **Vibe chips** — tap-to-select category selector (Supper Club, Workshop, Mixer, etc.)
- **Live preview step** — shows all entered data before final submission
- **Success screen** — personalised confirmation with host name and event title
- **Mobile-first** — responsive grid, readable on small screens
- **Zero external dependencies** — vanilla React only, no UI libraries

---

## Tech

- React.js (functional components, hooks)
- `useState`, `useReducer` for form and UI state
- Inline CSS via template literals — no CSS modules or Tailwind
- Google Fonts — DM Sans + Playfair Display

---

## Running locally

```bash
# 1. Create a React app (if you don't have one)
npx create-react-app offlyn-onboarding
cd offlyn-onboarding

# 2. Replace src/App.jsx with offlyn-onboarding.jsx

# 3. Start dev server
npm start
```

Or drop it into an existing Vite project:

```bash
# Replace src/App.jsx, then:
npm run dev
```

---

## Project structure

```
src/
└── App.jsx        # Everything — form state, validation, steps, styles, CitySearch component
```

Single-file intentionally — this is a UI concept, not a production app.

---

## Design decisions

The aesthetic mirrors Offlyn's brand direction — dark, editorial, tactile. Key choices:

- `#0F0F0F` background, `#C8F04D` acid-lime accent
- Playfair Display for headings (cultural/editorial feel), DM Sans for body
- Custom `CitySearch` component instead of a `<select>` — native selects can't be styled consistently across browsers and the white dropdown was a known issue
- `useReducer` over multiple `useState` calls — cleaner for a form with 12+ fields

---

## Author

**Sunidhi** — [github.com/sunidhi-nh](https://github.com/sunidhi-nh)
