// ─── FIRST-OPEN SETUP ─────────────────────────────────────────────────────────
// Replaces the <script> that build_html.py put in the page head. Runs before
// the app reads localStorage (imported first in main.jsx).
//
// Public build = Max's "ForBuddy" version: no journal entries, Baffin Bay with
// its tuned weights as the starting bay. Unlike the old ForBuddy script, this
// never deletes a journal: on a hosted site a version bump would otherwise wipe
// everyone's entries.
//
// Max's own entries (SEED_ENTRIES in build_html.py) are personal data and are
// deliberately not in this repo. To load them on a device, use
// Settings → Choose Backup File… with an export from Max's current copy.

export const SEED_VERSION = "vite-1";

const DEFAULT_PREFS = {
  locationId: "baffin-bay",
  weights: {
    windSpeed: 8, windTrend: 8,
    tideHeight: 20, tideRange: 18,
    precipitation: 14, dryStreak: 14,
    waterTemp: 14, airTemp: 12,
    baroPressure: 8, baroTrend: 8,
    moonPhase: 12, gaugeHeight: 20, tideTiming: 18,
    salinity: 14, sst: 6,
  },
};

try {
  if (localStorage.getItem("txfish_seed_version") !== SEED_VERSION) {
    if (!localStorage.getItem("txfish_prefs")) {
      localStorage.setItem("txfish_prefs", JSON.stringify(DEFAULT_PREFS));
    }
    localStorage.setItem("txfish_seed_version", SEED_VERSION);
  }
} catch (e) {
  console.warn("[TXFish] Setup error:", e);
}
