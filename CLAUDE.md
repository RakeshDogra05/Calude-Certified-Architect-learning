# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Create React App (react-scripts 5) project; there is no separate lint script — ESLint runs via CRA (`react-app` + `react-app/jest` config in `package.json`).

- `npm start` — dev server at http://localhost:3000
- `npm run build` — production build to `build/`
- `npm test` — Jest + React Testing Library in watch mode
- `npm test -- --watchAll=false` — single non-interactive run (use in scripts/CI)
- `npm test -- --watchAll=false -t "logs in"` — run tests matching a name; or pass a file path (e.g. `src/App.test.js`)

## Architecture

Small React 19 + react-router-dom v6 SPA with a client-side-only login gate. No backend, no API calls.

- **Auth** (`src/context/AuthContext.js`): `AuthProvider` holds `isAuthenticated`, `login`, `logout`, consumed via the `useAuth()` hook. Credentials are hardcoded (`admin`/`admin`) and the session flag is persisted in `sessionStorage` under `isAuthenticated`. This is a demo gate, not real security.
- **Routing** (`src/App.js`): `/login` is public. Everything else nests under `/` inside `<ProtectedRoute>` → `<Layout>` (sidebar + `<Outlet />`), so new authenticated pages should be added as child routes there (currently `index` → `Home`, `product` → `Products`). Unknown paths redirect to `/`; unauthenticated users are redirected to `/login` by `ProtectedRoute`.
- **Navigation** (`src/components/Sidebar.js`): menu is driven by the `MENU_ITEMS` array. Items with a `path` render as `NavLink`s; items without one (Profile, Settings, Reports) are non-navigable placeholders. Adding a page requires both a route in `App.js` and a `path` on the menu item.
- **Data**: product listings come from the static `PRODUCTS` array in `src/data/products.js`.
- **Styling**: plain CSS files co-located with each component (e.g. `Products.js` + `Products.css`), imported directly.

## Testing notes

`src/App.test.js` renders the full `<App />` and drives the login flow through the UI. Because auth state lives in `sessionStorage`, it persists between tests in the same file — clear it (`sessionStorage.clear()`) if you add tests that depend on a logged-out start state.

## Claude Code config

`.claude/agents/code-reviewer.md` defines a read-only `code-reviewer` subagent (Read/Grep/Glob only) that reports findings by severity without editing files.
