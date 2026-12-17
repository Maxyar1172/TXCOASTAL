// ─── SOLUNAR (real moon times) ────────────────────────────────────────────────
// Replaces the old estimate (transit = 12:30 + 50 min per day of moon age,
// minors at ±6.2 h) with times computed from the moon's actual position for
// the selected bay.
//
//   Major periods: moon overhead (upper transit) and underfoot (lower transit), ±1 h
//   Minor periods: moonrise and moonset, ±30 min
//
// Moon position uses the same low-precision formulas as the SunCalc library
// (BSD-2, github.com/mourner/suncalc), accurate to a few minutes, which is far
// finer than a 1–2 hour feeding window. No network, no key, no dependency.
//
// The public functions keep the exact names and return shapes of the old ones,
// so every existing call site works unchanged.
//
// All clock times are Texas (Central) time, whatever time zone the phone is in,
// so they line up with NOAA tide times (station local time). Hours are wall-clock
// hours, so they stay right on the two daylight-saving change days.

const rad = Math.PI / 180;
const dayMs = 86400000;
const J1970 = 2440588;
const J2000 = 2451545;
const OBLIQUITY = rad * 23.4397;

// Default: Corpus Christi Bay (the app's default location)
let LAT = 27.8006;
let LON = -97.3964;

// Called by App whenever the selected bay changes.
export function setSolunarLocation(lat, lon) {
  if (typeof lat === "number" && typeof lon === "number") {
    LAT = lat;
    LON = lon;
  }
}

const toDays = (ms) => ms / dayMs - 0.5 + J1970 - J2000;

function moonCoords(d) {
  const L = rad * (218.316 + 13.176396 * d);
  const M = rad * (134.963 + 13.064993 * d);
  const F = rad * (93.272 + 13.22935 * d);
  const l = L + rad * 6.289 * Math.sin(M);
  const b = rad * 5.128 * Math.sin(F);
  return {
    ra: Math.atan2(Math.sin(l) * Math.cos(OBLIQUITY) - Math.tan(b) * Math.sin(OBLIQUITY), Math.cos(l)),
    dec: Math.asin(Math.sin(b) * Math.cos(OBLIQUITY) + Math.cos(b) * Math.sin(OBLIQUITY) * Math.sin(l)),
  };
}

// Hour angle (wrapped to -π..π) and altitude (radians, with refraction) at time ms.
function moonState(ms, lat, lon) {
  const d = toDays(ms);
  const c = moonCoords(d);
  const sidereal = rad * (280.16 + 360.9856235 * d) - rad * -lon;
  let H = (sidereal - c.ra) % (2 * Math.PI);
  if (H > Math.PI) H -= 2 * Math.PI;
  if (H < -Math.PI) H += 2 * Math.PI;
  const phi = rad * lat;
  let h = Math.asin(Math.sin(phi) * Math.sin(c.dec) + Math.cos(phi) * Math.cos(c.dec) * Math.cos(H));
  const hr = Math.max(h, 0);
  h += 0.0002967 / Math.tan(hr + 0.00312536 / (hr + 0.08901179));
  return { H, h };
}

const STEP = 5 * 60000; // 5-minute scan
const H0 = 0.133 * rad; // moon's upper limb on the horizon (SunCalc convention)

// All solunar events between startMs and endMs: [{kind, ms}]
// kind: 'overhead' | 'underfoot' | 'rise' | 'set'
function findEvents(startMs, endMs, lat, lon) {
  const out = [];
  let prevT = startMs;
  let prev = moonState(prevT, lat, lon);
  for (let t = startMs + STEP; t <= endMs; t += STEP) {
    const cur = moonState(t, lat, lon);
    // Upper transit: hour angle goes negative → positive
    if (prev.H < 0 && cur.H >= 0 && cur.H - prev.H < Math.PI) {
      out.push({ kind: "overhead", ms: prevT + (STEP * -prev.H) / (cur.H - prev.H) });
    }
    // Lower transit: hour angle wraps from +π to −π
    if (prev.H > 0 && cur.H < 0 && prev.H - cur.H > Math.PI) {
      const a = Math.PI - prev.H;
      const b = cur.H + Math.PI;
      out.push({ kind: "underfoot", ms: prevT + (STEP * a) / (a + b) });
    }
    // Rise / set: altitude crosses the horizon
    const p = prev.h - H0;
    const q = cur.h - H0;
    if (p < 0 && q >= 0) out.push({ kind: "rise", ms: prevT + (STEP * -p) / (q - p) });
    if (p >= 0 && q < 0) out.push({ kind: "set", ms: prevT + (STEP * p) / (p - q) });
    prev = cur;
    prevT = t;
  }
  return out;
}

// ── Texas (Central) wall-clock helpers ──────────────────────────────────────
export const TEXAS_TZ = "America/Chicago";
const fmtParts = new Intl.DateTimeFormat("en-US", {
  timeZone: TEXAS_TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit",
});
function texasParts(ms) {
  const o = {};
  for (const p of fmtParts.formatToParts(new Date(ms))) o[p.type] = p.value;
  return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second };
}
// "YYYY-MM-DD" of an instant, in Texas
export function texasISO(ms = Date.now()) {
  const p = texasParts(ms);
  return `${p.y}-${String(p.mo).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`;
}
// Decimal wall-clock hour (0–24) of an instant, in Texas
export function texasHour(ms = Date.now()) {
  const p = texasParts(ms);
  return p.h + p.mi / 60 + p.s / 3600;
}
// Instant for a Texas wall-clock date + time
export function texasTime(dateStr, h = 0, m = 0) {
  const [Y, M, D] = dateStr.split("-").map(Number);
  const want = Date.UTC(Y, M - 1, D, h, m);
  let ms = want;
  for (let i = 0; i < 3; i++) {
    const p = texasParts(ms);
    const seen = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi);
    ms += want - seen;
  }
  return ms;
}
const dayIndex = (iso) => Date.UTC(...iso.split("-").map((x, i) => (i === 1 ? +x - 1 : +x))) / dayMs;
// Wall-clock hour of an instant relative to dateStr's midnight (can be <0 or >24)
function wallHr(ms, dateStr) {
  return texasHour(ms) + 24 * (dayIndex(texasISO(ms)) - dayIndex(dateStr));
}
export const isTexasTimeZone = () => {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone === TEXAS_TZ; } catch (e) { return true; }
};

const localMidnight = (dateStr) => texasTime(dateStr, 0, 0);

// Events from the day before to the day after, cached per date+location.
const cache = new Map();
function eventsAround(dateStr) {
  const key = `${dateStr}|${LAT}|${LON}`;
  if (cache.has(key)) return cache.get(key);
  const mid = localMidnight(dateStr);
  const ev = findEvents(mid - dayMs, mid + 2 * dayMs, LAT, LON);
  if (cache.size > 400) cache.clear();
  cache.set(key, ev);
  return ev;
}

// The first event of each kind on that calendar date (or null).
function eventsOnDate(dateStr) {
  const mid = localMidnight(dateStr);
  const next = mid + dayMs + 3600000; // DST-safe: compare by date string below
  const res = { overhead: null, underfoot: null, rise: null, set: null };
  for (const e of eventsAround(dateStr)) {
    if (e.ms < mid || e.ms >= next) continue;
    if (isoLocal(e.ms) !== dateStr) continue;
    if (!res[e.kind]) res[e.kind] = e.ms;
  }
  return res;
}

const isoLocal = (ms) => texasISO(ms);

const minOfDay = (ms, dateStr) => wallHr(ms, dateStr) * 60;

function toTime(ms) {
  if (ms == null) return "—";
  const { h, mi: m } = texasParts(ms);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

// Same moon-age formula as getMoonInfo in the app, so the day rating is unchanged.
function moonAge(dateStr) {
  const date = new Date(dateStr + "T12:00:00");
  const ref = new Date("2000-01-06T18:14:00Z");
  let age = ((date - ref) / dayMs) % 29.53058867;
  if (age < 0) age += 29.53058867;
  return age;
}

function dayScore(age) {
  return age < 2 || age > 27
    ? "Excellent"
    : age < 5 || age > 24
      ? "Very Good"
      : age > 13 && age < 16
        ? "Excellent"
        : age > 11 && age < 18
          ? "Good"
          : "Fair";
}

// ── Public: daily solunar table ──────────────────────────────────────────────
// { major:[{time,label,min}], minor:[{time,label,min}], score }
// `min` = minutes after local midnight (null when the event doesn't happen that
// date: the moon skips one rise, set or transit about once a month).
export function getSolunarTimes(dateStr) {
  const e = eventsOnDate(dateStr);
  const row = (ms, label) => ({ time: toTime(ms), label, min: ms == null ? null : minOfDay(ms, dateStr) });
  return {
    major: [row(e.overhead, "Moon Overhead"), row(e.underfoot, "Moon Underfoot")],
    minor: [row(e.rise, "Moonrise"), row(e.set, "Moonset")],
    score: dayScore(moonAge(dateStr)),
  };
}

// ── Public: which period is active at a given date + "HH:MM" ────────────────
// Looks across midnight too, so an 11:40 PM catch can fall in a 12:20 AM major.
const PERIODS = {
  overhead: { type: "major", label: "Moon Overhead", half: 60 },
  underfoot: { type: "major", label: "Moon Underfoot", half: 60 },
  rise: { type: "minor", label: "Moonrise period", half: 30 },
  set: { type: "minor", label: "Moonset period", half: 30 },
};

export function getSolunarPeriodAtTime(dateStr, timeStr) {
  if (!dateStr || !timeStr || !/^\d{1,2}:\d{2}$/.test(timeStr)) return null;
  const [h, m] = timeStr.split(":").map(Number);
  const t = texasTime(dateStr, h, m);
  const ev = eventsAround(dateStr);
  const center = (ms) => Math.round(minOfDay(ms, dateStr));

  for (const kind of ["overhead", "underfoot", "rise", "set"]) {
    const hit = ev.find((e) => e.kind === kind && Math.abs(e.ms - t) <= PERIODS[kind].half * 60000);
    if (hit) return { type: PERIODS[kind].type, label: PERIODS[kind].label, centerMin: center(hit.ms) };
  }
  // Not inside a period — report the nearest major
  const majors = ev.filter((e) => e.kind === "overhead" || e.kind === "underfoot");
  if (!majors.length) return { type: "inactive", label: "Between periods", nearestLabel: null, nearestMin: null, centerMin: null };
  const n = majors.reduce((b, c) => (Math.abs(c.ms - t) < Math.abs(b.ms - t) ? c : b));
  return {
    type: "inactive",
    label: "Between periods",
    nearestLabel: PERIODS[n.kind].label,
    nearestMin: Math.round(Math.abs(n.ms - t) / 60000),
    centerMin: null,
  };
}

// ── Public: 0–1 solunar strength for each hour of a date (for bite scoring
// and the timeline). 1 = centre of a major, ~0.6 = centre of a minor, with a
// boost near new/full moon.
export function getSolunarHourly(dateStr) {
  const ev = eventsAround(dateStr);
  const age = moonAge(dateStr);
  const phaseBoost = age < 3 || age > 26.5 || (age > 12.5 && age < 17) ? 1 : 0.85;
  const out = [];
  for (let hr = 0; hr < 24; hr++) {
    const t = texasTime(dateStr, hr, 30); // middle of the hour, wall clock
    let s = 0;
    for (const e of ev) {
      const p = PERIODS[e.kind];
      const dist = Math.abs(e.ms - t) / 60000;
      const peak = p.type === "major" ? 1 : 0.6;
      const width = p.half * 1.5;
      if (dist < width) s = Math.max(s, peak * (1 - dist / width));
    }
    out.push({ hour: hr, score: +(s * phaseBoost).toFixed(2) });
  }
  return out;
}

// ── Public: centre hours (0–24) of the two majors, for the Prime Windows
// calendar (replaces the old estimate in the original getSolunarMajorHours).
export function getSolunarMajorHours(dateStr) {
  const mid = localMidnight(dateStr);
  const ev = eventsAround(dateStr);
  const pick = (kind) => {
    // that date's event, else the nearest one to that day's noon
    const noon = mid + dayMs / 2;
    const list = ev.filter((e) => e.kind === kind);
    const on = list.find((e) => isoLocal(e.ms) === dateStr);
    const e = on || list.reduce((b, c) => (!b || Math.abs(c.ms - noon) < Math.abs(b.ms - noon) ? c : b), null);
    return e ? ((wallHr(e.ms, dateStr) % 24) + 24) % 24 : null;
  };
  return [pick("overhead"), pick("underfoot")].filter((h) => h != null);
}

// ── Public: solunar periods touching a date, as hour ranges (can run past
// 0 or 24 at the edges). [{type:'major'|'minor', label, start, end, center}]
export function getSolunarWindows(dateStr) {
  const out = [];
  for (const e of eventsAround(dateStr)) {
    const p = PERIODS[e.kind];
    const c = wallHr(e.ms, dateStr);
    const half = p.half / 60;
    if (c + half < 0 || c - half > 24) continue;
    out.push({ type: p.type, label: p.label.replace(" period", ""), start: c - half, end: c + half, center: c });
  }
  return out.sort((a, b) => a.start - b.start);
}

function isoNextDay(dateStr) {
  const d = new Date(dayIndex(dateStr) * dayMs + dayMs);
  return d.toISOString().slice(0, 10);
}

// ── Sun: sunrise / sunset hours (local, decimal) for the selected bay.
function sunAltitude(ms, lat, lon) {
  const d = toDays(ms);
  const M = rad * (357.5291 + 0.98560028 * d);
  const C = rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  const L = M + C + rad * 102.9372 + Math.PI;
  const dec = Math.asin(Math.sin(OBLIQUITY) * Math.sin(L));
  const ra = Math.atan2(Math.sin(L) * Math.cos(OBLIQUITY), Math.cos(L));
  const H = rad * (280.16 + 360.9856235 * d) - rad * -lon - ra;
  const phi = rad * lat;
  return Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
}
export function getSunTimes(dateStr) {
  const mid = localMidnight(dateStr);
  const end = texasTime(isoNextDay(dateStr), 0, 0);
  const h0 = -0.833 * rad;
  let rise = null, set = null;
  let prev = sunAltitude(mid, LAT, LON) - h0;
  for (let t = mid + STEP; t <= end; t += STEP) {
    const cur = sunAltitude(t, LAT, LON) - h0;
    const at = t - STEP + (STEP * -prev) / (cur - prev);
    if (prev < 0 && cur >= 0 && rise == null) rise = wallHr(at, dateStr);
    if (prev >= 0 && cur < 0 && set == null) set = wallHr(at, dateStr);
    prev = cur;
  }
  return { sunrise: rise, sunset: set };
}
