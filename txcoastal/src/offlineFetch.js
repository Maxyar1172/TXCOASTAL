// ─── OFFLINE DATA CACHE ──────────────────────────────────────────────────────
// Every successful NOAA / Open-Meteo / NWS / USGS response is saved in the
// browser's Cache Storage. When a request fails (no signal), the app gets the
// saved copy instead, so the Dashboard and Forecast show the last data seen.
//
// Done in the page rather than only in the service worker because:
//   • it works on the very first visit (the service worker isn't in control yet)
//   • Safari home-screen / Dock apps get their own fresh storage, so their first
//     open is a first visit too
//
// Two copies are kept per request: the exact URL, and a "latest" copy with the
// date parameters removed, so on a new day with no signal the app still shows
// the most recent data it has rather than nothing.

const API = /^https:\/\/(api\.tidesandcurrents\.noaa\.gov|(api|archive-api|marine-api)\.open-meteo\.com|api\.weather\.gov|waterservices\.usgs\.gov)\//;
const CACHE = "txfish-api-v1";
const MAX_ENTRIES = 300; // ~150 requests (2 copies each); oldest dropped first
const MAX_AGE_DAYS = 30; // saved copies older than this are dropped
const DATE_PARAMS = ["begin_date", "end_date", "start_date", "startDT", "endDT", "date"];

const latestKey = (url) => {
  const u = new URL(url);
  DATE_PARAMS.forEach((p) => u.searchParams.delete(p));
  u.searchParams.set("__latest", "1");
  return u.toString();
};

async function fromCache(url) {
  try {
    const c = await caches.open(CACHE);
    const hit = (await c.match(url)) || (await c.match(latestKey(url)));
    if (hit) {
      window.__txfishOfflineHits = (window.__txfishOfflineHits || 0) + 1;
      window.dispatchEvent(new CustomEvent("txfish-offline-data"));
    }
    return hit || null;
  } catch (e) {
    return null;
  }
}

// Keep the cache small: drop anything older than MAX_AGE_DAYS, then the oldest
// entries beyond MAX_ENTRIES. Runs at most once a minute.
let lastPrune = 0;
async function prune(c) {
  if (Date.now() - lastPrune < 60000) return;
  lastPrune = Date.now();
  try {
    const keys = await c.keys();
    const cutoff = Date.now() - MAX_AGE_DAYS * 864e5;
    const old = [];
    for (const req of keys) {
      const r = await c.match(req);
      const t = +(r?.headers.get("x-txfish-saved") || 0);
      if (t && t < cutoff) old.push(req);
    }
    const rest = keys.filter((k) => !old.includes(k));
    const extra = rest.length > MAX_ENTRIES ? rest.slice(0, rest.length - MAX_ENTRIES) : [];
    await Promise.all([...old, ...extra].map((k) => c.delete(k)));
  } catch (e) {}
}

if (typeof window !== "undefined" && "caches" in window && window.fetch) {
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input && input.url;
    if (!url || !API.test(url) || (init && init.method && init.method !== "GET")) return realFetch(input, init);

    if (navigator.onLine === false) {
      const hit = await fromCache(url);
      if (hit) return hit;
    }
    try {
      const res = await realFetch(input, init);
      if (res.ok) {
        // Stamp our own save time (a cross-origin response's Date header isn't readable)
        const stamp = (r) => r.blob().then((b) => new Response(b, {
          status: r.status, statusText: r.statusText,
          headers: { "content-type": r.headers.get("content-type") || "application/json", "x-txfish-saved": String(Date.now()) },
        }));
        const c1 = res.clone(), c2 = res.clone();
        caches.open(CACHE)
          .then(async (c) => {
            const [copy1, copy2] = await Promise.all([stamp(c1), stamp(c2)]);
            // delete first so re-saved requests move to the end (newest)
            await Promise.all([c.delete(url), c.delete(latestKey(url))]);
            await Promise.all([c.put(url, copy1), c.put(latestKey(url), copy2)]);
            prune(c);
          })
          .catch(() => {});
      }
      return res;
    } catch (err) {
      const hit = await fromCache(url);
      if (hit) return hit;
      throw err;
    }
  };
}
