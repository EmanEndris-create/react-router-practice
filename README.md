# React Routing Portfolio

A portfolio-style React app for practicing client-side routing with React Router. The shared header and footer remain in place while the page content changes between routes.

## Pages

- `/` — home page with an introduction and service cards.
- `/about` — about page.
- `/projects` — project cards loaded from `public/projects.json`.
- `/contact` — contact form UI.

The contact form is a visual example only; it does not currently submit or send messages.

## Available Scripts

- `npm run dev` — start the development server.
- `npm run build` — create a production build in `dist`.
- `npm run preview` — preview the production build locally.
- `npm run lint` — run ESLint.

## Project Structure

- `src/App.jsx` — declares the app routes.
- `src/components/SharedLayout.jsx` — renders the shared header, route content, and footer.
- `src/pages/` — page components for each route.
- `src/hooks/useGetData.js` — fetches the project data.
- `public/projects.json` — project data displayed on the Projects page.