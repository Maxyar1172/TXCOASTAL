# TX Coastal Fishing (Vite build)

```bash
npm install          # first time only
npm run port         # ../AppCode.jsx → src/App.jsx
npm run dev          # live-reload dev server
npm run build        # production build → dist/ (deploy this folder)
npm run preview      # serve dist/ at http://localhost:4173 to test offline/PWA
```

Edit `../AppCode.jsx`, then `npm run port`. Once the move to Vite is final,
edit `src/App.jsx` directly and drop the port step.

- `src/solunar.js`: real moon overhead / underfoot / rise / set for the selected bay.
- `src/TideSolunarCard.jsx`: Forecast tab card: NOAA tide curve (cached per day in
  sessionStorage), 24-hour solunar timeline, hourly bite score and best windows.
  Weights are `BITE_WEIGHTS` at the top of the file.
- `src/UpdateBanner.jsx`: "Update available — tap to reload" after a new deploy.
- `vite.config.js`: PWA manifest + offline cache (NOAA / weather data is network-first).

- `src/seed.js`: replaces build_html.py's head script (Baffin Bay default on first
  open, never deletes a journal). Max's own entries aren't in the repo; load them
  with Settings → Choose Backup File…
