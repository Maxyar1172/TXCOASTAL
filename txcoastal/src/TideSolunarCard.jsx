// ─── TIDE CURVE + SOLUNAR TIMELINE + BITE WINDOW (Forecast tab) ──────────────
// Brief items 3.4 and 3.5:
//   • NOAA tide predictions for the selected bay, cached in sessionStorage for the day
//   • Tide curve (Recharts) with high/low times and heights
//   • 24-hour solunar timeline: majors (moon overhead/underfoot) and minors (rise/set)
//   • Bite window score per hour from solunar strength (0–1), tide movement
//     (rising/falling/slack) and first/last light
import React, { useEffect, useMemo, useState } from "react";
import {
  ComposedChart, Area, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceArea, ReferenceLine, ResponsiveContainer,
} from "recharts";
import { getSolunarHourly, getSolunarWindows, getSunTimes, texasISO, texasHour, isTexasTimeZone } from "./solunar.js";

// Same palette as the app
const C = {
  card: "#0f2040", border: "#1e3a5f", accent: "#0ea5e9", teal: "#14b8a6",
  green: "#10b981", yellow: "#f59e0b", orange: "#f97316", purple: "#c084fc",
  text: "#f0f9ff", textSec: "#94a3b8", textMut: "#64748b",
};

// How much each factor counts in the bite score (adds to 1)
const BITE_WEIGHTS = { solunar: 0.4, tide: 0.45, light: 0.15 }; // set by Max 2026-12-17
const SLACK_FT_PER_HR = 0.05; // slower than this = slack water
const FULL_FLOW_FT_PER_HR = 0.2; // at least this fast = full tide credit, so a near-still day can't score high
const NOAA_TIMEOUT_MS = 15000;

// ── dates & formatting ───────────────────────────────────────────────────────
// Dates and times here are Texas (Central) time, to match NOAA's station-local tide times.
const todayISO = () => texasISO(Date.now());
const addDays = (s, n) => { const [y, m, d] = s.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
const ymd = (s) => s.replace(/-/g, "");
export const fmtHr = (h) => {
  if (h == null || isNaN(h)) return "—";
  const n = ((h % 24) + 24) % 24;
  let hh = Math.floor(n), mm = Math.round((n - hh) * 60);
  if (mm === 60) { hh = (hh + 1) % 24; mm = 0; }
  return `${hh % 12 || 12}:${String(mm).padStart(2, "0")} ${hh >= 12 ? "PM" : "AM"}`;
};
const shortHr = (h) => { const n = ((Math.round(h) % 24) + 24) % 24; return n === 0 ? "12a" : n === 12 ? "12p" : n < 12 ? `${n}a` : `${n - 12}p`; };

// ── NOAA tide predictions ────────────────────────────────────────────────────
// Cached for the day in sessionStorage (brief), plus the last good copy in
// localStorage so the card still works offline, even after the app was closed.
// Returns { curve: {date:[{hour,ft}]}, hilo: {date:[{type,hour,ft}]}, fetched, stale }
async function loadTides(station) {
  const start = todayISO();
  const dayKey = `txfish_tides_${station}_${start}`;
  const lastKey = `txfish_tides_last_${station}`;
  try {
    const hit = sessionStorage.getItem(dayKey);
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const saved = () => {
    try { const s = JSON.parse(localStorage.getItem(lastKey) || "null"); return s ? { ...s, stale: true } : null; } catch (e) { return null; }
  };
  const end = addDays(start, 7); // 7 days + the following midnight
  const base = `https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&application=txfish&station=${station}` +
    `&begin_date=${ymd(start)}&end_date=${ymd(end)}&datum=MLLW&time_zone=lst_ldt&units=english&format=json`;
  let curveRaw, hiloRaw;
  const ctrl = typeof AbortController === "function" ? new AbortController() : null;
  const timer = ctrl && setTimeout(() => ctrl.abort(), NOAA_TIMEOUT_MS);
  const get = (u) => fetch(u, ctrl ? { signal: ctrl.signal } : undefined).then((r) => {
    if (!r.ok) throw new Error("http");
    return r.json();
  });
  try {
    [curveRaw, hiloRaw] = await Promise.all([get(base + "&interval=30"), get(base + "&interval=hilo")]);
  } catch (e) {
    const s = saved();
    if (s) return s;
    throw new Error(navigator.onLine === false ? "offline" : e && e.name === "AbortError" ? "slow" : "network");
  } finally {
    if (timer) clearTimeout(timer);
  }
  if (!curveRaw?.predictions) {
    // NOAA answers 200 with {error:{message:"No Predictions data was found…"}} for stations without predictions
    if (/no predictions/i.test(curveRaw?.error?.message || "")) throw new Error("nopredictions");
    const s = saved();
    if (s) return s;
    throw new Error("network");
  }
  const curve = {}, hilo = {};
  const put = (obj, date, v) => (obj[date] = obj[date] || []).push(v);
  const hourOf = (t) => +t.slice(11, 13) + +t.slice(14, 16) / 60;
  for (const p of curveRaw.predictions) {
    const date = p.t.slice(0, 10), h = hourOf(p.t), ft = +p.v;
    put(curve, date, { hour: h, ft });
    // also keep 00:00 of the next day as hour 24 of this day, so the curve closes
    if (h === 0) put(curve, addDays(date, -1), { hour: 24, ft });
  }
  for (const p of hiloRaw?.predictions || []) put(hilo, p.t.slice(0, 10), { type: p.type, hour: hourOf(p.t), ft: +p.v });
  const out = { curve, hilo, station, fetched: new Date().toISOString() };
  try { sessionStorage.setItem(dayKey, JSON.stringify(out)); } catch (e) {}
  try { localStorage.setItem(lastKey, JSON.stringify(out)); } catch (e) {}
  return out;
}

// Called by App on every load / bay change, so tides are saved for offline use
// even if the Forecast tab is never opened. Runs once per station per session.
const prefetched = new Set();
export function prefetchTides(station) {
  const key = `${station}|${todayISO()}`; // once per station per Texas day
  if (!station || prefetched.has(key)) return;
  prefetched.add(key);
  setTimeout(() => loadTides(station).catch(() => prefetched.delete(key)), 1500);
}

// Tide height at hour h (linear between 30-min points)
function heightAt(curve, h) {
  if (!curve?.length) return null;
  for (let i = 1; i < curve.length; i++) {
    const a = curve[i - 1], b = curve[i];
    if (h >= a.hour && h <= b.hour) return a.ft + ((b.ft - a.ft) * (h - a.hour)) / (b.hour - a.hour || 1);
  }
  return null;
}

// Rising / falling / slack for each hour, plus how fast (0–1)
function tideStates(curve, peak) {
  const out = [];
  for (let hr = 0; hr < 24; hr++) {
    const a = heightAt(curve, hr + 0.25), b = heightAt(curve, hr + 0.75);
    if (a == null || b == null) { out.push({ state: null, move: null, rate: null }); continue; }
    const rate = (b - a) * 2; // ft per hour
    const state = Math.abs(rate) < SLACK_FT_PER_HR ? "slack" : rate > 0 ? "rising" : "falling";
    // Moving water feeds fish; incoming water gets a small edge on Texas flats
    let move = Math.min(1, Math.abs(rate) / Math.max(peak || 0, FULL_FLOW_FT_PER_HR));
    if (state === "rising") move = Math.min(1, move * 1.1);
    if (state === "slack") move *= 0.5;
    out.push({ state, move, rate });
  }
  return out;
}

// Light bonus: 1 at sunrise/sunset, fading to 0 two hours away
function lightScore(hr, sun) {
  const mid = hr + 0.5;
  const near = [sun.sunrise, sun.sunset].filter((x) => x != null).map((x) => Math.abs(mid - x));
  if (!near.length) return 0;
  return Math.max(0, 1 - Math.min(...near) / 2);
}

// Hourly bite score (0–100) and the reasons behind it
export function computeBiteHours(dateStr, curve) {
  const sol = getSolunarHourly(dateStr);
  const sun = getSunTimes(dateStr);
  let peak = 0;
  for (let hr = 0; hr < 24; hr++) {
    const a = heightAt(curve, hr + 0.25), b = heightAt(curve, hr + 0.75);
    if (a != null && b != null) peak = Math.max(peak, Math.abs(b - a) * 2);
  }
  const tides = tideStates(curve, peak);
  const haveTide = tides.some((t) => t.move != null);
  return sol.map(({ hour, score }, i) => {
    const t = tides[i];
    const light = lightScore(hour, sun);
    const w = haveTide ? BITE_WEIGHTS : { solunar: 0.75, tide: 0, light: 0.25 };
    const total = w.solunar * score + w.tide * (t.move ?? 0) + w.light * light;
    return { hour, mid: hour + 0.5, score: Math.round(total * 100), solunar: score, tide: t.state, tideMove: t.move, light };
  });
}

// Best 2-hour windows (non-overlapping), best first
function bestWindows(hours, n = 2) {
  const pairs = hours.slice(0, 23).map((h, i) => ({ start: i, avg: (h.score + hours[i + 1].score) / 2 }));
  const picked = [];
  for (const p of pairs.sort((a, b) => b.avg - a.avg)) {
    if (picked.length >= n) break;
    if (picked.some((q) => Math.abs(q.start - p.start) < 2)) continue;
    picked.push(p);
  }
  return picked.map((p) => {
    const hs = [hours[p.start], hours[p.start + 1]];
    const why = [];
    if (Math.max(...hs.map((h) => h.solunar)) >= 0.6) why.push("major solunar");
    else if (Math.max(...hs.map((h) => h.solunar)) >= 0.25) why.push("minor solunar");
    const st = hs.map((h) => h.tide).find((s) => s && s !== "slack");
    if (st) why.push(`${st} tide`);
    if (Math.max(...hs.map((h) => h.light)) >= 0.5) why.push(hs[0].hour < 12 ? "first light" : "last light");
    return { start: p.start, end: p.start + 2, score: Math.round(p.avg), why };
  });
}

const scoreColor = (s) => (s >= 70 ? C.green : s >= 45 ? C.yellow : s >= 25 ? C.accent : C.textMut);

// ── 24-hour solunar strip ────────────────────────────────────────────────────
function SolunarTimeline({ windows, sun, nowHr }) {
  const pct = (h) => `${(Math.max(0, Math.min(24, h)) / 24) * 100}%`;
  return (
    <div>
      <div style={{ position: "relative", height: 34, background: "#0a1628", border: `1px solid ${C.border}`, borderRadius: 8, overflow: "hidden" }}>
        {sun.sunrise != null && sun.sunset != null && (
          <div title="Daylight" style={{ position: "absolute", top: 0, bottom: 0, left: pct(sun.sunrise), width: `calc(${pct(sun.sunset)} - ${pct(sun.sunrise)})`, background: "#ffffff0a" }} />
        )}
        {windows.map((w, i) => (
          <div key={i} title={`${w.label}: ${fmtHr(w.start)} – ${fmtHr(w.end)}`}
            style={{
              position: "absolute", top: w.type === "major" ? 4 : 9, bottom: w.type === "major" ? 4 : 9,
              left: pct(w.start), width: `calc(${pct(w.end)} - ${pct(w.start)})`,
              background: w.type === "major" ? C.yellow : C.teal, opacity: w.type === "major" ? 0.85 : 0.6, borderRadius: 4,
            }} />
        ))}
        {[sun.sunrise, sun.sunset].map((h, i) => h != null && (
          <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: pct(h), width: 2, background: C.orange }} />
        ))}
        {nowHr != null && <div style={{ position: "absolute", top: 0, bottom: 0, left: pct(nowHr), width: 2, background: C.text }} />}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", color: C.textMut, fontSize: 10, marginTop: 4 }}>
        {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => <span key={h}>{shortHr(h)}</span>)}
      </div>
    </div>
  );
}

function Legend({ color, label, box }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: C.textSec, fontSize: 11 }}>
      <span style={{ width: box ? 14 : 2, height: box ? 8 : 12, background: color, borderRadius: 2, display: "inline-block" }} />
      {label}
    </span>
  );
}

export default function TideSolunarCard({ location }) {
  const [today, setToday] = useState(todayISO());
  const [day, setDay] = useState(today);
  const [tides, setTides] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [, tick] = useState(0);

  useEffect(() => {
    if (!location?.noaa) return;
    let live = true;
    setLoading(true); setErr(null); setTides(null); // never show the previous bay's tides
    loadTides(location.noaa)
      .then((t) => live && setTides(t))
      .catch((e) => live && setErr(e.message || String(e)))
      .finally(() => live && setLoading(false));
    return () => { live = false; };
  }, [location?.noaa, today, attempt]);

  // Keep the "now" line moving, and roll over to the new day at midnight
  // (Texas time) if the app is left open.
  useEffect(() => {
    const id = setInterval(() => {
      tick((x) => x + 1);
      const t = todayISO();
      setToday((prev) => {
        if (prev !== t) setDay((d) => (d === prev ? t : d < t ? t : d));
        return t;
      });
    }, 60000);
    return () => clearInterval(id);
  }, []);

  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(today, i)), [today]);
  const curve = tides?.curve?.[day] || [];
  const hilo = tides?.hilo?.[day] || [];
  // location.lat/lon is already applied to solunar.js by App; key on it so we recompute on bay change
  const locKey = `${location?.lat},${location?.lon}`;
  const windows = useMemo(() => getSolunarWindows(day), [day, locKey]);
  const sun = useMemo(() => getSunTimes(day), [day, locKey]);
  const hours = useMemo(() => computeBiteHours(day, curve), [day, curve, locKey]);
  const best = useMemo(() => bestWindows(hours), [hours]);

  const isToday = day === today;
  const nowHr = isToday ? texasHour() : null;
  const nowState = isToday ? hours[Math.floor(nowHr)]?.tide : null;
  const otherZone = !isTexasTimeZone();

  const chartData = useMemo(() => {
    const byHour = new Map(curve.map((p) => [p.hour, p.ft]));
    const pts = new Set([...curve.map((p) => p.hour), ...hours.map((h) => h.mid)]);
    return [...pts].sort((a, b) => a - b).map((h) => {
      const bh = hours.find((x) => x.mid === h);
      return { hour: h, ft: byHour.has(h) ? byHour.get(h) : undefined, bite: bh ? bh.score : undefined };
    });
  }, [curve, hours]);

  const ftVals = curve.map((p) => p.ft);
  const ftMin = ftVals.length ? Math.floor((Math.min(...ftVals) - 0.2) * 10) / 10 : 0;
  const ftMax = ftVals.length ? Math.ceil((Math.max(...ftVals) + 0.2) * 10) / 10 : 2;

  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
        <div>
          <div style={{ color: C.text, fontWeight: 800, fontSize: 16 }}>🌊 Tides, Solunar & Bite Window</div>
          <div style={{ color: C.textSec, fontSize: 12, marginTop: 3 }}>
            {location?.shortName || location?.name} · NOAA station {location?.noaa}
            {otherZone && <> · <span title="Tide, moon and sun times are shown in Texas time, to match NOAA">Times in Texas (Central) time</span></>}
            {isToday && nowState && <> · Tide is <b style={{ color: C.text }}>{nowState}</b> now</>}
          </div>
        </div>
        {best[0] && (
          <div style={{ textAlign: "right" }}>
            <div style={{ color: C.textMut, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Best window</div>
            <div style={{ color: scoreColor(best[0].score), fontWeight: 800, fontSize: 18 }}>{fmtHr(best[0].start)} – {fmtHr(best[0].end)}</div>
          </div>
        )}
      </div>

      {/* Day picker */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {days.map((d, i) => {
          const dt = new Date(d + "T12:00:00");
          const on = d === day;
          return (
            <button key={d} onClick={() => setDay(d)}
              style={{ background: on ? C.accent + "22" : "transparent", border: `1px solid ${on ? C.accent : C.border}`, color: on ? C.accent : C.textSec,
                borderRadius: 8, padding: "6px 10px", fontSize: 12, fontWeight: on ? 700 : 500, cursor: "pointer" }}>
              {i === 0 ? "Today" : dt.toLocaleDateString("en-US", { weekday: "short", month: "numeric", day: "numeric" })}
            </button>
          );
        })}
      </div>

      {loading && <div style={{ color: C.textSec, fontSize: 13, padding: "30px 0", textAlign: "center" }}>Loading NOAA tide predictions…</div>}
      {err && !loading && (
        <div style={{ color: C.orange, fontSize: 13, padding: "10px 0" }}>
          {{
            offline: "Tides unavailable offline. Open the app once with internet to save them.",
            nopredictions: `No tide predictions for this station. NOAA doesn't publish tide forecasts for station ${location?.noaa}.`,
            slow: "NOAA is taking too long to answer.",
            network: "Couldn't reach NOAA for tides.",
          }[err] || "Couldn't load tides."}{" "}
          Solunar times below still work.
          {err !== "nopredictions" && (
            <button onClick={() => setAttempt((a) => a + 1)}
              style={{ marginLeft: 10, background: C.orange + "22", border: `1px solid ${C.orange}66`, color: C.orange, borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
              Retry
            </button>
          )}
        </div>
      )}
      {tides?.stale && !loading && (
        <div style={{ color: C.yellow, fontSize: 12, marginBottom: 8 }}>
          📴 Offline, showing tides saved {new Date(tides.fetched).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
        </div>
      )}

      {!loading && tides && curve.length === 0 && (
        <div style={{ color: C.textSec, fontSize: 13, padding: "10px 0" }}>No saved tides for this day.</div>
      )}
      {!loading && curve.length > 0 && (
        <>
          <div style={{ color: C.textSec, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Tide (ft, MLLW) and bite score</div>
          <div role="img" aria-label={`Tide chart for ${day}: ${hilo.map((t) => `${t.type === "H" ? "high" : "low"} ${t.ft.toFixed(1)} ft at ${fmtHr(t.hour)}`).join(", ")}.${best[0] ? ` Best bite window ${fmtHr(best[0].start)} to ${fmtHr(best[0].end)}.` : ""}`}>
          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={chartData} margin={{ top: 18, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke={C.border} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="hour" type="number" domain={[0, 24]} ticks={[0, 3, 6, 9, 12, 15, 18, 21, 24]} tickFormatter={shortHr} stroke={C.textMut} fontSize={11} />
              <YAxis yAxisId="ft" domain={[ftMin, ftMax]} stroke={C.textMut} fontSize={11} tickFormatter={(v) => v.toFixed(1)} />
              <YAxis yAxisId="bite" orientation="right" domain={[0, 100]} hide />
              {windows.map((w, i) => (
                <ReferenceArea key={i} yAxisId="ft" x1={Math.max(0, w.start)} x2={Math.min(24, w.end)}
                  fill={w.type === "major" ? C.yellow : C.teal} fillOpacity={w.type === "major" ? 0.12 : 0.08} stroke="none" />
              ))}
              <Bar yAxisId="bite" dataKey="bite" barSize={9} isAnimationActive={false}>
                {chartData.map((p, i) => <Cell key={i} fill={p.bite != null ? scoreColor(p.bite) : "transparent"} fillOpacity={0.45} />)}
              </Bar>
              <Area yAxisId="ft" type="monotone" dataKey="ft" baseValue="dataMin" stroke={C.accent} strokeWidth={2} fill={C.accent} fillOpacity={0.15} connectNulls isAnimationActive={false} />
              {[sun.sunrise, sun.sunset].map((h, i) => h != null && <ReferenceLine key={i} yAxisId="ft" x={h} stroke={C.orange} strokeDasharray="4 3" />)}
              {nowHr != null && <ReferenceLine yAxisId="ft" x={nowHr} stroke={C.text} label={{ value: "now", fill: C.text, fontSize: 10, position: "top" }} />}
              <Tooltip
                contentStyle={{ background: "#0a1628", border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12 }}
                labelFormatter={(h) => fmtHr(h)}
                formatter={(v, name) => (name === "ft" ? [`${(+v).toFixed(2)} ft`, "Tide"] : [`${v}/100`, "Bite score"])}
              />
            </ComposedChart>
          </ResponsiveContainer>
          </div>

          {/* High / low list */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "8px 0 16px" }}>
            {hilo.map((t, i) => (
              <div key={i} style={{ background: "#0a1628", border: `1px solid ${C.border}`, borderRadius: 8, padding: "6px 10px" }}>
                <div style={{ color: t.type === "H" ? C.accent : C.textSec, fontSize: 10, fontWeight: 700, textTransform: "uppercase" }}>{t.type === "H" ? "▲ High" : "▼ Low"}</div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 14 }}>{fmtHr(t.hour)} <span style={{ color: C.textSec, fontWeight: 500, fontSize: 12 }}>{t.ft.toFixed(2)} ft</span></div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Solunar timeline */}
      <div style={{ color: C.textSec, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Solunar periods</div>
      <SolunarTimeline windows={windows} sun={sun} nowHr={nowHr} />
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 8 }}>
        <Legend color={C.yellow} label="Major (moon overhead / underfoot, ±1 h)" box />
        <Legend color={C.teal} label="Minor (moonrise / moonset, ±30 min)" box />
        <Legend color={C.orange} label={`Sunrise ${fmtHr(sun.sunrise)} · Sunset ${fmtHr(sun.sunset)}`} />
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
        {windows.filter((w) => w.center >= 0 && w.center < 24).map((w, i) => (
          <div key={i} style={{ border: `1px solid ${(w.type === "major" ? C.yellow : C.teal)}55`, borderRadius: 8, padding: "5px 10px", fontSize: 12 }}>
            <span style={{ color: w.type === "major" ? C.yellow : C.teal, fontWeight: 700 }}>{w.type === "major" ? "MAJOR" : "MINOR"}</span>{" "}
            <span style={{ color: C.textSec }}>{w.label}</span>{" "}
            <span style={{ color: C.text, fontWeight: 700 }}>{fmtHr(w.center)}</span>
          </div>
        ))}
      </div>

      {/* Best windows */}
      {best.length > 0 && (
        <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>
          {best.map((b, i) => (
            <div key={i} style={{ background: scoreColor(b.score) + "11", border: `1px solid ${scoreColor(b.score)}55`, borderRadius: 10, padding: "10px 12px" }}>
              <div style={{ color: C.textMut, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>{i === 0 ? "🔥 Best bite window" : "Next best"}</div>
              <div style={{ color: C.text, fontWeight: 800, fontSize: 16, marginTop: 2 }}>{fmtHr(b.start)} – {fmtHr(b.end)} <span style={{ color: scoreColor(b.score), fontSize: 13 }}>{b.score}/100</span></div>
              <div style={{ color: C.textSec, fontSize: 12, marginTop: 2 }}>{b.why.length ? b.why.join(" · ") : "quiet period"}</div>
            </div>
          ))}
        </div>
      )}
      <div style={{ color: C.textMut, fontSize: 11, marginTop: 10 }}>
        Bite score = solunar strength {Math.round(BITE_WEIGHTS.solunar * 100)}% · moving tide {Math.round(BITE_WEIGHTS.tide * 100)}% (slack scores low, incoming a little higher) · first/last light {Math.round(BITE_WEIGHTS.light * 100)}%. New and full moon days score higher.
      </div>
    </div>
  );
}
