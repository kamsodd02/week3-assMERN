# PLP Task Manager

A starter Vite + React + Tailwind project that includes:
- Task manager with add/edit/delete/filter features persisted in localStorage
- Theme (light/dark) switch using context + Tailwind dark mode
- API integration (JSONPlaceholder) with search and pagination
- Reusable components (Button, Card, Navbar, Footer, Layout)
- Routing using React Router

## Quick start (beginner-friendly)

1. Install Node.js (LTS) from https://nodejs.org/
2. Unzip the project archive and open a terminal in the project folder
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open the site (Vite prints the local URL, typically http://localhost:5173)

## Deployment

- To build for production:
  ```bash
  npm run build
  ```
- Deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages)

## Notes for beginners

- `src/hooks/useLocalStorage.js` is a reusable hook that persists state to `localStorage`.
- `ThemeContext` manages the app theme and toggles the `dark` class on `<html>` for Tailwind dark mode.
- Modify components in `src/components/` to customize styling and behavior.

Have fun! If you want, I can also:
- Initialize a Git repo and push to GitHub for you
- Deploy directly to Vercel and share the link
