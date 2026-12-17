# TX Coastal Fishing (Vite build)

```bash
npm install          # first time only
npm run dev          # live-reload dev server
npm run build        # production build → dist/ (deploy this folder)
npm run preview      # serve dist/ at http://localhost:4173 to test offline/PWA
```

`src/` is the only source. Edit `src/App.jsx` (the app, formerly AppCode.jsx)
and the files below directly. The old AppCode.jsx, its compiled copy and the
Python HTML build are retired. Pushing to `main` deploys to Netlify
(settings in `../netlify.toml`).

- `src/solunar.js`: real moon overhead / underfoot / rise / set for the selected bay.
- `src/TideSolunarCard.jsx`: Forecast tab card: NOAA tide curve (cached per day in
  sessionStorage), 24-hour solunar timeline, hourly bite score and best windows.
  Weights are `BITE_WEIGHTS` at the top of the file.
- `src/UpdateBanner.jsx`: "Update available — tap to reload" after a new deploy.
- `src/offlineFetch.js`: saves weather / tide replies so the app works offline.
- `src/InstallTip.jsx`: Safari "Add to Home Screen" tip (Safari clears site data after 7 days).
- `vite.config.js`: PWA manifest + offline cache (app files; live data is saved by offlineFetch.js).

- `src/seed.js`: replaces the old Python build's head script (Baffin Bay default on first
  open, never deletes a journal). Max's own entries aren't in the repo; load them
  with Settings → Choose Backup File…
