# TX Coastal Fishing (Vite build)

```bash
npm install          # first time only
npm run port         # AppCode.jsx (or AppCode.compiled.js) → src/App.jsx
npm run dev          # live-reload dev server
npm run build        # production build → dist/ (deploy this folder)
npm run preview      # serve dist/ at http://localhost:4173 to test offline/PWA
```

Edit `../AppCode.jsx`, then `npm run port`. Once the move to Vite is final,
edit `src/App.jsx` directly and drop the port step.

- `src/solunar.js`: real moon overhead / underfoot / rise / set for the selected bay.
- `src/UpdateBanner.jsx`: "Update available — tap to reload" after a new deploy.
- `vite.config.js`: PWA manifest + offline cache (NOAA / weather data is network-first).

Still to move over from `build_html.py` once it arrives: the seed-data restore
(`txfish_seed_version`) and any extra meta tags.
