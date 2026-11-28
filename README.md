# Nexa Manufacturing | React/Vite Landing Page

Responsive single-page landing page for **Nexa Manufacturing (India)** built with React 18, Vite 5, and CSS Modules.

## Requirements

- Node.js 20+
- npm

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the local registration API (Terminal A, port `4174`):

```bash
npm run api
```

3. Start the Vite development server (Terminal B, port `5173`, proxies `/api` to `:4174`):

```bash
npm run dev
```

## Scripts

- `npm run dev` — Start Vite dev server on `http://localhost:5173`
- `npm run api` — Start local registration fixture server on `http://127.0.0.1:4174`
- `npm run test:api` — Run API validation tests (`node --test tests/api.test.mjs`)
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Component Structure

```
src/
  main.jsx
  App.jsx
  assets/
    nexa_logo.svg
    manufacturing_illustration.svg
  styles/
    global.css
  components/
    Header.jsx            + Header.module.css
    Hero.jsx              + Hero.module.css
    Capabilities.jsx      + Capabilities.module.css
    Approach.jsx          + Approach.module.css
    RegistrationForm.jsx  + RegistrationForm.module.css
    Footer.jsx            + Footer.module.css
```

## Dependencies

- Runtime: `react`, `react-dom`
- Dev: `vite`, `@vitejs/plugin-react`
- No external UI kits, icon libraries, CSS frameworks, or remote fonts.

## Deployment Notes (Vercel)

- `api/register.js` serves as the `/api/register` serverless function on Vercel.
- The registration endpoint validates requests and returns an acknowledgement; it does not persist leads, store personal data, or send emails.
