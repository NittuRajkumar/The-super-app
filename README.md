# Super App

A production-ready React frontend built with Vite, Zustand, Tailwind CSS, React Router DOM, and Axios.

## Features

- Registration form with real-time validation
- Category selection with minimum selection enforcement
- Protected routes for registration, categories, dashboard, and movie discovery
- Responsive dashboard with profile, weather, news, notes, and timer widgets
- Movie discovery powered by OMDB with lazy-loaded movie modal details
- Local notes persistence via `localStorage`
- Accessible keyboard navigation, focus states, and semantic HTML

## Project Structure

- `src/components` — reusable UI components
- `src/pages` — route page screens
- `src/routes` — app routing and protected routes
- `src/store` — Zustand global store
- `src/services` — API client modules
- `src/hooks` — data hooks for weather, news, and movies
- `src/utils` — form validation utilities

## Setup

1. Install dependencies
   ```bash
   npm install
   ```

2. Configure API keys

   - `src/services/weatherApi.js` → set `API_KEY` for OpenWeather
   - `src/services/newsApi.js` → set `API_KEY` for NewsAPI
   - `src/services/movieApi.js` → set `API_KEY` for OMDB API

3. Start development server
   ```bash
   npm run dev
   ```

4. Build for production
   ```bash
   npm run build
   ```

5. Preview the production build
   ```bash
   npm run preview
   ```

## Notes

- This app is built from scratch without UI libraries.
- The protected routing ensures users cannot reach dashboard or movies without completing registration and selecting categories.
- The movie modal uses lazy loading to keep initial bundle size optimized.

## Deployment

Deploy to any static site host that supports Vite build output, such as Vercel, Netlify, or GitHub Pages.

### Example: Vercel

```bash
npm install -g vercel
vercel --prod
```

### Example: Netlify

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir dist
```
