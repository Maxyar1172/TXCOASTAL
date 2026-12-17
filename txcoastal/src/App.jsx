import { getSolunarTimes, getSolunarPeriodAtTime, getSolunarMajorHours, setSolunarLocation, texasISO } from "./solunar.js";
import TideSolunarCard, { prefetchTides } from "./TideSolunarCard.jsx";
import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import {
  LineChart, Line, AreaChart, Area,
  BarChart, Bar, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

// ─── ICON COMPONENTS ──────────────────────────────────────────────────────────
const I = ({ d, size = 16, style = {}, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((path, i) => <path key={i} d={path} />) : <path d={d} />}
  </svg>
);
const Wind = p => <I {...p} d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />;
const Droplets = p => <I {...p} d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />;
const Thermometer = p => <I {...p} d={["M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"]} />;
const Moon = p => <I {...p} d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" />;
const MapPin = p => <I {...p} d={["M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z","M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6"]} />;
const Settings = p => <I {...p} d={["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6","M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"]} />;
const BookOpen = p => <I {...p} d={["M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z","M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"]} />;
const BarChart2 = p => <I {...p} d={["M18 20V10","M12 20V4","M6 20v-6"]} />;
const Plus = p => <I {...p} d={["M12 5v14","M5 12h14"]} />;
const X = p => <I {...p} d={["M18 6 6 18","M6 6l12 12"]} />;
const Search = p => <I {...p} d={["M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12z","M21 21l-4.35-4.35"]} />;
const ArrowUp = p => <I {...p} d={["M12 19V5","M5 12l7-7 7 7"]} />;
const ArrowDown = p => <I {...p} d={["M12 5v14","M19 12l-7 7-7-7"]} />;
const Minus = p => <I {...p} d="M5 12h14" />;
const RefreshCw = p => <I {...p} d={["M23 4v6h-6","M1 20v-6h6","M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"]} />;
const Filter = p => <I {...p} d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />;
const Fish = p => <I {...p} d={["M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6z","M18 12v.5","M16 17.93a9.77 9.77 0 0 1 0-11.86","M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 3.98-.23 7.76 1.34 9.5C5.58 16.03 7 14 7 10.67z"]} />;
const Star = ({ size = 16, style = {}, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" style={style}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const ChevronDown = p => <I {...p} d="M6 9l6 6 6-6" />;
const ChevronRight = p => <I {...p} d="M9 18l6-6-6-6" />;
const Waves = p => <I {...p} d={["M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1","M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1","M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"]} />;
const Gauge = p => <I {...p} d={["M12 2a10 10 0 0 1 7.38 16.75","M12 2a10 10 0 0 0-7.38 16.75","M12 8v4","M12 16h.01"]} />;
const CloudRain = p => <I {...p} d={["M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25","M8 19v1","M8 23v1","M12 21v2","M12 17v1","M16 19v1","M16 23v1"]} />;
const CheckCircle = p => <I {...p} d={["M22 11.08V12a10 10 0 1 1-5.93-9.14","M22 4 12 14.01l-3-3"]} />;
const CalendarDays = p => <I {...p} d={["M8 2v3","M16 2v3","M3 8h18","M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z","M8 13h.01","M12 13h.01","M16 13h.01","M8 17h.01","M12 17h.01"]} />;
const TrendingUp = p => <I {...p} d={["M22 7 13.5 15.5 8.5 10.5 2 17","M16 7h6v6"]} />;
const Loader = ({ size = 16, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: "spin 1s linear infinite", ...style }}>
    <line x1="12" y1="2" x2="12" y2="6" /><line x1="12" y1="18" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" /><line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="6" y2="12" /><line x1="18" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" /><line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
  </svg>
);

// ─── LOCATION CONFIGURATION ────────────────────────────────────────────────
const REGIONS = [
  {
    region: "Upper Coast — Sabine to Brazosport",
    locations: [
      { id:"sabine-pass", name:"Sabine Pass / Sabine Lake", shortName:"Sabine Pass", noaa:"8770570", lat:29.7272, lon:-93.8733, gauges:[{id:"08041780",name:"Sabine River nr Bon Wier"}] },
      { id:"port-arthur", name:"Port Arthur / Taylor Bayou", shortName:"Port Arthur", noaa:"8770475", lat:29.8671, lon:-93.9304, gauges:[{id:"08041780",name:"Sabine River nr Bon Wier"}] },
      { id:"galveston", name:"Galveston / West Bay", shortName:"Galveston", noaa:"8771450", lat:29.3013, lon:-94.7977, gauges:[{id:"08077600",name:"Dickinson Bayou"}] },
      { id:"eagle-point", name:"Upper Galveston Bay / Trinity Bay", shortName:"Trinity Bay", noaa:"8771013", lat:29.4803, lon:-94.9197, gauges:[{id:"08066500",name:"Trinity River nr Liberty"}] },
      { id:"san-luis-pass", name:"San Luis Pass / Christmas Bay", shortName:"San Luis Pass", noaa:"8771341", lat:29.0942, lon:-95.1142, gauges:[{id:"08077600",name:"Dickinson Bayou"}] },
      { id:"freeport", name:"Freeport / Brazos River Mouth", shortName:"Freeport", noaa:"8772447", lat:28.9444, lon:-95.3119, gauges:[{id:"08116650",name:"Brazos River at Richmond"}] },
    ],
  },
  {
    region: "Middle Upper Coast — Matagorda / Lavaca",
    locations: [
      { id:"sargent", name:"East Matagorda Bay / Sargent", shortName:"E. Matagorda", noaa:"8772985", lat:28.7683, lon:-95.6242, gauges:[{id:"08162500",name:"Colorado River at Bay City"}] },
      { id:"palacios", name:"Matagorda Bay / Palacios", shortName:"Palacios", noaa:"8773146", lat:28.7072, lon:-96.2158, gauges:[{id:"08162500",name:"Colorado River at Bay City"},{id:"08164000",name:"Lavaca River nr Edna"}] },
      { id:"port-lavaca", name:"Lavaca Bay / Port Lavaca", shortName:"Port Lavaca", noaa:"8773259", lat:28.6383, lon:-96.6272, gauges:[{id:"08164000",name:"Lavaca River nr Edna"}] },
      { id:"port-oconnor", name:"Espiritu Santo Bay / Port O'Connor", shortName:"Port O'Connor", noaa:"8773701", lat:28.4619, lon:-96.3997, gauges:[{id:"08164000",name:"Lavaca River nr Edna"},{id:"08188500",name:"Guadalupe River at Tivoli"}] },
    ],
  },
  {
    region: "Middle Coast — San Antonio / Aransas",
    locations: [
      { id:"seadrift", name:"San Antonio Bay / Seadrift", shortName:"Seadrift", noaa:"8773037", lat:28.4083, lon:-96.7147, gauges:[{id:"08188500",name:"Guadalupe River at Tivoli"}] },
      { id:"rockport", name:"Aransas / Copano Bay / Rockport", shortName:"Rockport", noaa:"8774770", lat:28.0211, lon:-97.0472, gauges:[{id:"08188500",name:"Guadalupe River"},{id:"08189500",name:"Mission River at Refugio"}] },
      { id:"aransas-pass", name:"Aransas Pass / Port Aransas", shortName:"Port Aransas", noaa:"8775792", lat:27.8400, lon:-97.0611, gauges:[{id:"08189500",name:"Mission River"},{id:"08190000",name:"Aransas River at Skidmore"}] },
    ],
  },
  {
    region: "Corpus Christi Area",
    locations: [
      { id:"corpus-christi", name:"Corpus Christi Bay", shortName:"Corpus Christi", noaa:"8775296", lat:27.8006, lon:-97.0647, gauges:[{id:"08211500",name:"Nueces River at Calallen"}] },
      { id:"baffin-bay", name:"Baffin Bay / Land Cut", shortName:"Baffin Bay", noaa:"8775870", lat:27.2833, lon:-97.3833, gauges:[{id:"08211500",name:"Nueces River at Calallen"}] },
    ],
  },
  {
    region: "Lower Coast — Laguna Madre",
    locations: [
      { id:"upper-laguna", name:"Upper Laguna Madre / Port Mansfield", shortName:"Port Mansfield", noaa:"8779770", lat:26.5583, lon:-97.4267, gauges:[{id:"08470400",name:"Arroyo Colorado at Harlingen"}] },
      { id:"lower-laguna", name:"Lower Laguna Madre / South Padre", shortName:"South Padre", noaa:"8779770", lat:26.0667, lon:-97.1667, gauges:[{id:"08470400",name:"Arroyo Colorado at Harlingen"}] },
      { id:"port-isabel", name:"Brazos Santiago Pass / Port Isabel", shortName:"Port Isabel", noaa:"8779770", lat:26.0667, lon:-97.2167, gauges:[{id:"08470400",name:"Arroyo Colorado at Harlingen"}] },
    ],
  },
];

const LOCATION_MAP = {};
REGIONS.forEach(r => r.locations.forEach(l => LOCATION_MAP[l.id] = l));

const DEFAULT_WEIGHTS = {
  windSpeed:15, windTrend:10, tideHeight:12, tideRange:8,
  precipitation:10, dryStreak:8, waterTemp:12, airTemp:10,
  baroPressure:10, baroTrend:12, moonPhase:8, gaugeHeight:8, tideTiming:6,
  salinity:8, sst:8,
};

// ─── BAY-SPECIFIC WEIGHT PRESETS ─────────────────────────────────────────────
// Each preset reflects the dominant environmental drivers for big specks in that bay.
const BAY_PRESETS = {
  "galveston-upper-coast": {
    label: "Galveston / Upper Coast",
    desc: "Tidal bays with strong river inflow. Tide stage, gauge height, and rainfall (salinity) drive fish location.",
    windSpeed:8,  windTrend:8,
    tideHeight:20, tideRange:18,
    precipitation:14, dryStreak:14,
    waterTemp:14, airTemp:12,
    baroPressure:8, baroTrend:8,
    moonPhase:12, gaugeHeight:20, tideTiming:18,
    salinity:14, sst:6, // salinity meaningful — freshwater inflow dilutes quickly after rain
  },
  "matagorda": {
    label: "Matagorda / Lavaca Bay",
    desc: "Colorado River-fed bays. Freshwater inflow, salinity, and tidal movement all matter significantly.",
    windSpeed:10, windTrend:10,
    tideHeight:15, tideRange:14,
    precipitation:12, dryStreak:10,
    waterTemp:14, airTemp:10,
    baroPressure:8, baroTrend:10,
    moonPhase:8,  gaugeHeight:16, tideTiming:16,
    salinity:12, sst:7,
  },
  "san-antonio-aransas": {
    label: "San Antonio / Aransas Bay",
    desc: "Guadalupe-fed bays with good tidal flow. Balanced conditions — wind, tide, gauge, and salinity all contribute.",
    windSpeed:12, windTrend:10,
    tideHeight:13, tideRange:12,
    precipitation:10, dryStreak:10,
    waterTemp:14, airTemp:10,
    baroPressure:10, baroTrend:12,
    moonPhase:9,  gaugeHeight:12, tideTiming:12,
    salinity:10, sst:8,
  },
  "corpus-christi": {
    label: "Corpus Christi Bay",
    desc: "Open, wind-driven bay with good tidal pass flow. Wind direction and water temperature are the primary fish locators.",
    windSpeed:17, windTrend:15,
    tideHeight:10, tideRange:10,
    precipitation:8,  dryStreak:8,
    waterTemp:17, airTemp:12,
    baroPressure:10, baroTrend:12,
    moonPhase:10, gaugeHeight:6, tideTiming:8,
    salinity:8, sst:8,
  },
  "baffin": {
    label: "Baffin Bay",
    desc: "Shallow, hypersaline dead-end bay — salinity drives fish concentration more than any other factor. Wind, water temp, and baro for sight fishing.",
    windSpeed:20, windTrend:18,
    tideHeight:4,  tideRange:4,
    precipitation:4,  dryStreak:4,
    waterTemp:18, airTemp:14,
    baroPressure:14, baroTrend:16,
    moonPhase:10, gaugeHeight:2, tideTiming:2,
    salinity:22, sst:10, // HEAVY: Baffin salinity swings are the #1 fish location driver
  },
  "laguna-madre": {
    label: "Laguna Madre",
    desc: "Hypersaline wind-driven lagoon. Salinity concentration and water temp determine fish location; tidal influence is minimal.",
    windSpeed:20, windTrend:16,
    tideHeight:3,  tideRange:3,
    precipitation:6,  dryStreak:8,
    waterTemp:18, airTemp:12,
    baroPressure:12, baroTrend:14,
    moonPhase:14, gaugeHeight:2, tideTiming:2,
    salinity:20, sst:10, // HEAVY: Laguna Madre / Port Mansfield salinity is a primary pattern driver
  },
};

// Maps each location ID to its bay preset
const LOCATION_PRESET_MAP = {
  "sabine-pass":"galveston-upper-coast", "port-arthur":"galveston-upper-coast",
  "galveston":"galveston-upper-coast",   "eagle-point":"galveston-upper-coast",
  "san-luis-pass":"galveston-upper-coast","freeport":"galveston-upper-coast",
  "sargent":"matagorda",    "palacios":"matagorda",
  "port-lavaca":"matagorda","port-oconnor":"matagorda",
  "seadrift":"san-antonio-aransas","rockport":"san-antonio-aransas","aransas-pass":"san-antonio-aransas",
  "corpus-christi":"corpus-christi",
  "baffin-bay":"baffin",
  "upper-laguna":"laguna-madre","lower-laguna":"laguna-madre","port-isabel":"laguna-madre",
};

function getBayPreset(locationId) {
  const key = LOCATION_PRESET_MAP[locationId];
  return key ? BAY_PRESETS[key] : null;
}
function getBayPresetWeights(locationId) {
  const p = getBayPreset(locationId);
  if(!p) return DEFAULT_WEIGHTS;
  const {label, desc, ...weights} = p;
  return weights;
}

const MOON_NAMES = ["New Moon","Waxing Crescent","First Quarter","Waxing Gibbous","Full Moon","Waning Gibbous","Last Quarter","Waning Crescent"];
const MOON_EMOJIS = ["🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘"];

// ─── UTILITIES ────────────────────────────────────────────────────────────────
const fmtDate = d => { if(!d) return ""; const dt = new Date(d+"T12:00:00"); return dt.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}); };
const isoToYMD = s => s.replace(/-/g,"");
const addDays = (s,n) => { const d = new Date(s+"T12:00:00"); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); };
// Texas calendar date (not UTC, which flips to tomorrow at 6 PM Central)
const todayISO = () => texasISO();
const avg = arr => { const v=(arr||[]).filter(x=>x!=null&&!isNaN(x)); return v.length?v.reduce((a,b)=>a+b,0)/v.length:null; };
const sum = arr => (arr||[]).filter(x=>x!=null&&!isNaN(x)).reduce((a,b)=>a+b,0);
const trendVal = arr => { const v=(arr||[]).filter(x=>x!=null); if(v.length<2) return 0; const h=Math.ceil(v.length/2); const a=avg(v.slice(0,h)), b=avg(v.slice(-h)); return b-a; };
const dryStreak = arr => { let s=0; for(let i=(arr||[]).length-1;i>=0;i--){ if(!arr[i]||arr[i]<0.01) s++; else break; } return s; };
const compassDir = deg => { const d=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"]; return d[Math.round(deg/22.5)%16]; };
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2);
// Format a decimal hour (0-24) as "6:28 AM"
const fmtHour = h => { if(h==null) return '—'; const n=((h%24)+24)%24; const hh=Math.floor(n); const mm=Math.round((n-hh)*60); const ap=hh>=12?'PM':'AM'; return `${hh%12||12}:${String(mm).padStart(2,'0')} ${ap}`; };
// Format a "HH:MM" 24h string to "h:MM AM/PM"
const fmt24to12 = t => { if(!t) return ''; const [h,m]=t.split(':').map(Number); return `${h%12||12}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`; };
// Accepts flexible user input: "6:30 AM", "630", "18:30", "6:30pm" → "HH:MM" 24-hour
const normalizeTime=str=>{
  if(!str||!str.trim()) return "";
  const s=str.trim().toUpperCase().replace(/\s+/g," ");
  const m=s.match(/^(\d{1,2}):?(\d{2})?\s*(AM|PM)?$/);
  if(!m) return str.trim();
  let h=parseInt(m[1],10); const mn=parseInt(m[2]||"0",10); const ap=m[3];
  if(ap==="PM"&&h!==12) h+=12; if(ap==="AM"&&h===12) h=0;
  if(h>23||mn>59) return str.trim();
  return `${String(h).padStart(2,"0")}:${String(mn).padStart(2,"0")}`;
};

// Given a date ("YYYY-MM-DD") and a 24h time string ("07:45"),
// determine which solunar period (if any) is active at that moment.
/* getSolunarPeriodAtTime: now in src/solunar.js */

// ─── NORMALIZATION RANGES (for sequence comparison) ───────────────────────────
const NORM_RANGES = {
  windSpeed:[0,55], airTemp:[20,105], waterTemp:[45,95], // windSpeed = daily MAX, so higher ceiling
  baroPressure:[975,1040], precip:[0,4],
  tideAvg:[-1,3], tideRange:[0,3], gaugeHeight:[0,25], moonPhase:[0,1],
  tideHighHour:[0,24],  // hour of first daily high tide (0=midnight, 12=noon)
  salinity:[0,65],      // PSU: 0=fresh, 35=normal seawater, 65=extreme hypersaline (Baffin can hit 60+)
  sst:[45,95],          // Sea surface temp °F — same ballpark as waterTemp
};

function normMetric(value, metric) {
  if(value==null) return null;
  const [lo,hi]=NORM_RANGES[metric]||[0,1];
  return Math.max(0, Math.min(1, (value-lo)/(hi-lo)));
}

// Expected day-over-day delta ranges for each metric (Fahrenheit, mph, inches)
// windSpeed uses daily MAX so swings are larger (front arrival can add 25+ mph to max)
const DELTA_RANGES = {
  windSpeed:[-30,30], airTemp:[-30,25], waterTemp:[-8,8],
  tideHighHour:[-7,7], // ~50 min/day tidal shift
  baroPressure:[-8,8], precip:[-3,3],
  tideAvg:[-1,1], tideRange:[-1,1], gaugeHeight:[-5,5], moonPhase:[-0.2,0.2],
  salinity:[-10,10],   // daily PSU swing — fronts/rain can drop salinity fast
  sst:[-5,5],          // SST changes slowly vs. air temp
};

// Per-metric fraction of score that is absolute level vs. day-over-day delta.
// Higher absolute fraction = the actual level of the metric matters more in matching,
// not just the direction/magnitude of change.
// waterTemp is highest: 60°F dropping to 50°F is a very different fishing situation
// than 80°F dropping to 70°F even though both are a 10°F drop.
const METRIC_ABS_FRAC = {
  tideHighHour:0.70, // mostly absolute: whether the flood is morning or afternoon matters more than the drift
  waterTemp:  0.65, // absolute water temp level is the #1 fish-behavior driver
  salinity:   0.75, // WHERE salinity sits (hypersaline vs. diluted) matters far more than the daily change
  sst:        0.65, // absolute SST level important for thermal context, like waterTemp
  tideAvg:    0.55, // where tide is sitting matters, not just direction
  gaugeHeight:0.50, // flood vs. drought levels are meaningful absolutely
  moonPhase:  0.55, // phase itself (full/new moon) matters, not just change
  airTemp:    0.30, // direction of change matters more (fronts = drops)
  windSpeed:  0.25, // trend/shift matters more than raw speed
  baroPressure:0.20,// the drop→rise story matters, not where baro sits
  precip:     0.35, // heavy vs. light rain matters, but so does timing
  tideRange:  0.40, // daily range level has some absolute meaning
};

// Compute day-over-day deltas; null when either day is missing
function computeDeltas(arr) {
  const result=[];
  for(let i=1;i<arr.length;i++){
    if(arr[i]!=null&&arr[i-1]!=null) result.push(arr[i]-arr[i-1]);
    else result.push(null);
  }
  return result;
}

// Normalize a delta to 0-1 using expected range for that metric
function normDelta(delta, metric) {
  if(delta==null) return null;
  const [lo,hi]=DELTA_RANGES[metric]||[-1,1];
  return Math.max(0, Math.min(1, (delta-lo)/(hi-lo)));
}

// ─── MOON & SOLUNAR ──────────────────────────────────────────────────────────
function getMoonInfo(dateStr) {
  const date = new Date(dateStr+"T12:00:00");
  const ref = new Date("2000-01-06T18:14:00Z");
  const cyc = 29.53058867;
  let age = ((date-ref)/(86400000)) % cyc;
  if(age<0) age+=cyc;
  const phase = age/cyc;
  const idx = Math.round(phase*8)%8;
  return { age, phase, name:MOON_NAMES[idx], emoji:MOON_EMOJIS[idx], illumination:Math.round(50*(1-Math.cos(phase*2*Math.PI))) };
}

/* getSolunarTimes: now in src/solunar.js */

// ─── API FUNCTIONS ────────────────────────────────────────────────────────────
async function fetchNoaa(station, product, begin, end, extra="") {
  const url = `https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=${product}&application=txfish&begin_date=${begin}&end_date=${end}&station=${station}&time_zone=lst_ldt&units=english&format=json${extra}`;
  try { const r=await fetch(url); const j=await r.json(); if(j.error) return null; return j; } catch(e) { return null; }
}

// Circular mean of compass degrees (handles 350° + 10° → 0° correctly)
function avgDir(dirs) {
  if(!dirs.length) return 0;
  const sinS=dirs.reduce((a,d)=>a+Math.sin(d*Math.PI/180),0);
  const cosS=dirs.reduce((a,d)=>a+Math.cos(d*Math.PI/180),0);
  return ((Math.atan2(sinS/dirs.length,cosS/dirs.length)*180/Math.PI)+360)%360;
}

// Fetch actual observed wind from NOAA CO-OPS station (knots → mph, hourly → daily)
// Only called for current/recent weeks — never for historical pattern scans.
async function fetchNoaaWind(station, startDate, endDate) {
  const begin=isoToYMD(startDate), end=isoToYMD(endDate);
  const raw = await fetchNoaa(station,"wind",begin,end,"&interval=h");
  if(!raw?.data) return null;
  const byDay={};
  raw.data.forEach(r=>{
    const day=r.t.slice(0,10);
    const spd=parseFloat(r.s); const gst=parseFloat(r.g); const dir=parseFloat(r.d);
    if(isNaN(spd)||r.s==="MM") return;
    if(!byDay[day]) byDay[day]={speeds:[],gusts:[],dirs:[]};
    byDay[day].speeds.push(spd*1.15078);                        // knots → mph
    if(!isNaN(gst)&&r.g!=="MM") byDay[day].gusts.push(gst*1.15078);
    if(!isNaN(dir)&&r.d!=="MM") byDay[day].dirs.push(dir);
  });
  const out={};
  Object.entries(byDay).forEach(([day,v])=>{
    if(!v.speeds.length) return;
    out[day]={
      obsMax:  Math.round(Math.max(...v.speeds)),
      obsMean: Math.round(v.speeds.reduce((a,b)=>a+b,0)/v.speeds.length),
      obsGust: v.gusts.length ? Math.round(Math.max(...v.gusts)) : null,
      obsDir:  v.dirs.length  ? compassDir(avgDir(v.dirs)) : null,
    };
  });
  return Object.keys(out).length ? out : null;
}

async function fetchOpenMeteo(lat, lon, start, end) {
  const today = todayISO();
  const isHist = end < today;
  const base = isHist ? "https://archive-api.open-meteo.com/v1/archive" : "https://api.open-meteo.com/v1/forecast";
  const daily = "precipitation_sum,wind_speed_10m_max,wind_speed_10m_mean,wind_gusts_10m_max,temperature_2m_max,temperature_2m_min,surface_pressure_mean,wind_direction_10m_dominant";
  const url = `${base}?latitude=${lat}&longitude=${lon}&start_date=${start}&end_date=${end}&daily=${daily}&timezone=America%2FChicago&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch`;
  try { const r=await fetch(url); const j=await r.json(); return j?.daily||null; } catch(e) { return null; }
}

// Fetch NOAA hourly salinity readings, averaged to daily (PSU / ppt)
// Not all stations have salinity sensors — returns null gracefully if unavailable.
async function fetchSalinity(station, start, end) {
  const begin=isoToYMD(start), endStr=isoToYMD(end);
  const url=`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=salinity&station=${station}&begin_date=${begin}&end_date=${endStr}&time_zone=lst_ldt&interval=h&units=english&application=txfish&format=json`;
  try {
    const r=await fetch(url); const j=await r.json();
    if(!j?.data) return null;
    const byDay={};
    j.data.forEach(d=>{
      const day=d.t.slice(0,10); const val=parseFloat(d.v);
      // Filter out zeros and fill-value (MM) readings
      if(!isNaN(val)&&val>0.1&&d.v!=="MM"){
        if(!byDay[day]) byDay[day]=[];
        byDay[day].push(val);
      }
    });
    const out={};
    Object.entries(byDay).forEach(([day,vals])=>{ if(vals.length>=3) out[day]=vals.reduce((a,b)=>a+b,0)/vals.length; });
    return Object.keys(out).length ? out : null;
  } catch(e) { return null; }
}

// Fetch Open-Meteo Marine API for sea surface temperature (°F), daily
// Uses single endpoint that serves both historical reanalysis and forecast dates.
async function fetchOpenMeteoMarine(lat, lon, start, end) {
  // Open-Meteo only offers SST hourly (daily=sea_surface_temperature returns HTTP 400), so average per day.
  const url=`https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&hourly=sea_surface_temperature&start_date=${start}&end_date=${end}&timezone=America%2FChicago&temperature_unit=fahrenheit`;
  try {
    const r=await fetch(url); const j=await r.json();
    const h=j?.hourly; if(!h?.time) return null;
    const sums={};
    h.time.forEach((t,i)=>{ const v=h.sea_surface_temperature[i]; if(v==null) return; const d=t.slice(0,10); (sums[d]=sums[d]||[0,0]); sums[d][0]+=v; sums[d][1]++; });
    const time=Object.keys(sums).sort();
    return { time, sea_surface_temperature: time.map(d=>sums[d][0]/sums[d][1]) };
  } catch(e) { return null; }
}

async function fetchUSGS(gaugeId, start, end) {
  const url = `https://waterservices.usgs.gov/nwis/dv/?format=json&sites=${gaugeId}&startDT=${start}&endDT=${end}&parameterCd=00065&siteStatus=all`;
  try {
    const r=await fetch(url); const j=await r.json();
    const series = j?.value?.timeSeries?.[0]?.values?.[0]?.value;
    if(!series) return null;
    const out={};
    series.forEach(v=>{ const d=v.dateTime.slice(0,10); const val=parseFloat(v.value); if(!isNaN(val)) out[d]=val; });
    return out;
  } catch(e) { return null; }
}

function parseTidePreds(noaaData) {
  if(!noaaData?.predictions) return null;
  const byDay={};
  noaaData.predictions.forEach(p=>{ const day=p.t.slice(0,10); if(!byDay[day]) byDay[day]=[]; byDay[day].push(parseFloat(p.v)); });
  const out={};
  Object.entries(byDay).forEach(([day,vals])=>{ out[day]={avg:avg(vals),max:Math.max(...vals),min:Math.min(...vals),range:Math.max(...vals)-Math.min(...vals)}; });
  return out;
}

function parseWaterTemp(noaaData) {
  if(!noaaData?.data) return null;
  const byDay={};
  noaaData.data.forEach(d=>{ const day=d.t.slice(0,10); const val=parseFloat(d.v); if(!isNaN(val)){if(!byDay[day]) byDay[day]=[]; byDay[day].push(val);} });
  const out={};
  Object.entries(byDay).forEach(([day,vals])=>{ out[day]=avg(vals); });
  return out;
}

// Parse NOAA hilo predictions → { date: [{type:'H'|'L', time, height, hour}] }
function parseTideHiLo(noaaData) {
  if(!noaaData?.predictions) return null;
  const byDay={};
  noaaData.predictions.forEach(p=>{
    const day=p.t.slice(0,10);
    const hour=parseInt(p.t.slice(11,13));
    const min=parseInt(p.t.slice(14,16));
    if(!byDay[day]) byDay[day]=[];
    byDay[day].push({ type:p.type, time:p.t.slice(11,16), height:parseFloat(p.v), hour:hour+(min/60) });
  });
  return byDay;
}

// Fetch hourly Open-Meteo for a single day — used by DayDetailPanel on demand
async function fetchHourlyMeteo(lat, lon, date) {
  const today=todayISO();
  const base=date<today?"https://archive-api.open-meteo.com/v1/archive":"https://api.open-meteo.com/v1/forecast";
  const hourly="wind_speed_10m,wind_direction_10m,wind_gusts_10m,temperature_2m,surface_pressure,precipitation";
  const url=`${base}?latitude=${lat}&longitude=${lon}&start_date=${date}&end_date=${date}&hourly=${hourly}&timezone=America%2FChicago&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch`;
  try { const r=await fetch(url); const j=await r.json(); return j?.hourly||null; } catch(e) { return null; }
}

// opts.observedWind=true → also fetch NOAA station wind (display only, NOT used for scoring)
async function fetchRangeData(location, startDate, endDate, opts={}) {
  const begin = isoToYMD(startDate), end = isoToYMD(endDate);
  const fetches = [
    fetchOpenMeteo(location.lat, location.lon, startDate, endDate),           // [0] weather
    fetchNoaa(location.noaa, "predictions", begin, end, "&datum=MLLW&interval=h"), // [1] tides
    fetchNoaa(location.noaa, "water_temperature", begin, end, "&interval=h"), // [2] water temp
    fetchNoaa(location.noaa, "predictions", begin, end, "&datum=MLLW&interval=hilo"), // [3] hilo
    fetchSalinity(location.noaa, startDate, endDate),                         // [4] salinity (PSU)
    fetchOpenMeteoMarine(location.lat, location.lon, startDate, endDate),     // [5] SST (°F)
  ];
  if(opts.observedWind) fetches.push(fetchNoaaWind(location.noaa, startDate, endDate)); // [6]
  const results = await Promise.all(fetches);
  const [weather, tidePreds, waterTempRaw, tiloRaw, salinityData, marineData] = results;
  const noaaWind = opts.observedWind ? (results[6]||null) : null;
  let gaugeData=null;
  if(location.gauges?.length) gaugeData = await fetchUSGS(location.gauges[0].id, startDate, endDate);
  const tides=parseTidePreds(tidePreds);
  const hiLo=parseTideHiLo(tiloRaw);
  const waterTemps=parseWaterTemp(waterTempRaw);
  const days=[]; let d=startDate;
  while(d<=endDate){
    const wi=weather?.time?.indexOf(d)??-1;
    const w=weather;
    const obs=noaaWind?.[d]||null;
    const hl=hiLo?.[d]||null;
    // Hour of first high tide (for scoring tide timing: morning vs afternoon flood)
    const firstHigh=hl?.find(t=>t.type==='H');
    // SST from Open-Meteo marine — find index by date
    const si=marineData?.time?.indexOf(d)??-1;
    days.push({
      date:d,
      windSpeed:wi>=0?w.wind_speed_10m_mean[wi]:null,
      windMax:wi>=0?w.wind_speed_10m_max[wi]:null,
      windGust:wi>=0?w.wind_gusts_10m_max[wi]:null,
      windDir:wi>=0?compassDir(w.wind_direction_10m_dominant[wi]):null,
      // NOAA observed wind (display only — not used in pattern matching scores)
      obsMax:obs?.obsMax??null,
      obsMean:obs?.obsMean??null,
      obsGust:obs?.obsGust??null,
      obsDir:obs?.obsDir??null,
      precip:wi>=0?w.precipitation_sum[wi]:null,
      airTempMax:wi>=0?w.temperature_2m_max[wi]:null,
      airTempMin:wi>=0?w.temperature_2m_min[wi]:null,
      airTemp:wi>=0?(w.temperature_2m_max[wi]+w.temperature_2m_min[wi])/2:null,
      baroPressure:wi>=0?w.surface_pressure_mean[wi]:null,
      tideAvg:tides?.[d]?.avg??null,
      tideMax:tides?.[d]?.max??null,
      tideMin:tides?.[d]?.min??null,
      tideRange:tides?.[d]?.range??null,
      tideHiLo:hl,
      tideHighHour:firstHigh?.hour??null,
      waterTemp:waterTemps?.[d]??null,
      gaugeHeight:gaugeData?.[d]??null,
      salinity:salinityData?.[d]??null,       // NOAA salinity (PSU) — null if station has no sensor
      sst:si>=0?(marineData.sea_surface_temperature[si]??null):null, // Open-Meteo marine SST (°F)
      moon:getMoonInfo(d),
    });
    d=addDays(d,1);
  }
  return days;
}

// Keep for dashboard use
function computeWeekMetrics(days) {
  if(!days||!days.length) return null;
  const ws=days.map(d=>d.windSpeed), pr=days.map(d=>d.precip), ba=days.map(d=>d.baroPressure);
  const ti=days.map(d=>d.tideAvg), wt=days.map(d=>d.waterTemp), at=days.map(d=>d.airTemp), gh=days.map(d=>d.gaugeHeight);
  return {
    avgWindSpeed:avg(ws), windTrend:trendVal(ws),
    avgTideHeight:avg(ti), avgTideRange:avg(days.map(d=>d.tideRange)),
    totalPrecip:sum(pr), dryStreakDays:dryStreak(pr),
    avgWaterTemp:avg(wt), avgAirTemp:avg(at),
    avgBaroPressure:avg(ba), baroTrend:trendVal(ba),
    moonPhase:days[Math.floor(days.length/2)]?.moon?.phase??0,
    avgGaugeHeight:avg(gh), gaugeHeightTrend:trendVal(gh),
  };
}

// ─── SEQUENCE-BASED PATTERN MATCHING ENGINE ───────────────────────────────────

// Detect key weather events in a sequence of days
function detectEvents(days) {
  // Cold front: largest single-day temperature drop
  let maxDrop=0, frontDay=-1;
  for(let i=1;i<days.length;i++){
    const drop=(days[i-1].airTemp||0)-(days[i].airTemp||0);
    if(drop>maxDrop){ maxDrop=drop; frontDay=i; }
  }

  // Pressure trajectory: find where baro starts dropping then rising
  const baros=days.map(d=>d.baroPressure);
  let baroDropDay=-1, baroRiseDay=-1;
  for(let i=1;i<baros.length;i++){
    if(baros[i]&&baros[i-1]&&baros[i]<baros[i-1]-1&&baroDropDay===-1) baroDropDay=i;
    if(baroDropDay>-1&&baros[i]&&baros[i-1]&&baros[i]>baros[i-1]+0.5&&baroRiseDay===-1) baroRiseDay=i;
  }

  // Wind shift from southerly to northerly (classic front passage signature)
  let windShiftDay=-1;
  const southerly=["S","SSE","SE","ESE","SSW","SW"];
  const northerly=["N","NNW","NW","NNE","NE"];
  for(let i=1;i<days.length;i++){
    if(southerly.includes(days[i-1].windDir||"")&&northerly.includes(days[i].windDir||"")){
      windShiftDay=i; break;
    }
  }

  // Rain events: which days had meaningful precip
  const rainDays=days.map((d,i)=>({i,p:d.precip||0})).filter(x=>x.p>=0.1);
  const totalRain=rainDays.reduce((a,b)=>a+b.p,0);
  const dryStreakCount=dryStreak(days.map(d=>d.precip));

  // Warming trend: first day of temp recovery after a front
  let warmingDay=-1;
  if(frontDay>-1){
    for(let i=frontDay+1;i<days.length;i++){
      if((days[i].airTemp||0)>(days[i-1].airTemp||0)+2){ warmingDay=i; break; }
    }
  }

  // Temperature swing magnitude across the whole week
  const temps=days.map(d=>d.airTemp).filter(x=>x!=null);
  const tempSwing=temps.length>1?Math.max(...temps)-Math.min(...temps):0;

  // NWS override: if any day carries a confirmed NWS front, use that as authoritative.
  // This catches fronts the heuristic misses (e.g. subtle warm fronts, weak northers < 8°F drop).
  const nwsFrontDayIdx = days.findIndex(d=>d.nwsFront);
  let resolvedFrontDay   = frontDay;
  let resolvedFrontMag   = maxDrop;
  let resolvedHasFront   = maxDrop >= 8;
  let nwsConfirmedFront  = null;
  if(nwsFrontDayIdx >= 0) {
    nwsConfirmedFront = days[nwsFrontDayIdx].nwsFront;
    resolvedHasFront  = true; // NWS text is definitive
    // If NWS and heuristic agree within 1 day, keep heuristic day (has temp-drop magnitude).
    // If they disagree by more than 1 day, NWS wins.
    if(Math.abs(nwsFrontDayIdx - frontDay) > 1 || frontDay < 0) {
      resolvedFrontDay = nwsFrontDayIdx;
      resolvedFrontMag = maxDrop; // we still report the measured drop, even if small
    }
    // Recalculate warming trend from NWS front day
    if(warmingDay === -1) {
      for(let i=resolvedFrontDay+1; i<days.length; i++){
        if((days[i].airTemp||0)>(days[i-1].airTemp||0)+2){ warmingDay=i; break; }
      }
    }
  }

  return {
    frontDay:resolvedFrontDay, frontMagnitude:resolvedFrontMag, hasFront:resolvedHasFront,
    nwsConfirmedFront, nwsFrontDay:nwsFrontDayIdx,
    baroDropDay, baroRiseDay, hasFrontBaro:baroDropDay>-1&&baroRiseDay>-1,
    windShiftDay, hasWindShift:windShiftDay>-1,
    rainDays:rainDays.map(x=>x.i), totalRain, dryStreakCount,
    warmingDay, tempSwing,
  };
}

// Build a full sequence object for a week of days
function getWeekSequences(days) {
  if(!days||!days.length) return null;
  return {
    windSpeed:   days.map(d=>d.windMax??d.windSpeed), // daily MAX wind — captures front gusts
    airTemp:     days.map(d=>d.airTemp),
    waterTemp:   days.map(d=>d.waterTemp),
    baroPressure:days.map(d=>d.baroPressure),
    precip:      days.map(d=>d.precip),
    tideAvg:     days.map(d=>d.tideAvg),
    tideRange:   days.map(d=>d.tideRange),
    gaugeHeight: days.map(d=>d.gaugeHeight),
    moonPhase:   days.map(d=>d.moon?.phase),
    tideHighHour:days.map(d=>d.tideHighHour),
    salinity:    days.map(d=>d.salinity),   // NOAA PSU — null for stations without sensor
    sst:         days.map(d=>d.sst),        // Open-Meteo marine SST °F
    days,
    events: detectEvents(days),
  };
}

// Compare two rain-day arrays: how similarly timed were the rain events?
function rainTimingSim(rA, rB) {
  if(!rA.length&&!rB.length) return 1.0;
  if(!rA.length||!rB.length) return 0.25; // one had rain, other was dry
  let hits=0;
  rA.forEach(d=>{ if(rB.some(b=>Math.abs(b-d)<=1)) hits++; });
  return hits/Math.max(rA.length, rB.length);
}

// Sharper similarity curve: 0.25 diff → 0.5 score, 0.5 diff → 0.0 score
function sharpSim(diff) { return Math.max(0, 1 - 2*diff); }

// Core sequence similarity scoring: 65% day-over-day story arc + 35% absolute level + events
function scoreSequenceSimilarity(seqA, seqB, weights) {
  const dayMetrics=[
    ['windSpeed',  'windSpeed'],
    ['airTemp',    'airTemp'],
    ['waterTemp',  'waterTemp'],
    ['baroPressure','baroPressure'],
    ['precip',     'precipitation'],
    ['tideAvg',    'tideHeight'],
    ['tideRange',  'tideRange'],
    ['gaugeHeight','gaugeHeight'],
    ['moonPhase',  'moonPhase'],
    ['tideHighHour','tideTiming'],
    ['salinity',   'salinity'],  // NOAA measured salinity (PSU) — skipped automatically when null
    ['sst',        'sst'],       // Open-Meteo sea surface temp (°F)
  ];

  let totalWeight=0, totalScore=0;

  dayMetrics.forEach(([metric, wKey])=>{
    const w=weights[wKey]||0;
    if(!w) return;
    const a=seqA[metric]||[], b=seqB[metric]||[];
    const len=Math.min(a.length, b.length);
    if(!len) return;

    // Per-metric split: how much weight goes to absolute level vs. story arc
    const absFrac  = METRIC_ABS_FRAC[metric]??0.35;
    const deltaFrac = 1 - absFrac;

    // ── Absolute level: where each day sits on the scale ────────────────────
    let absScore=0, absDays=0;
    for(let i=0;i<len;i++){
      const na=normMetric(a[i],metric), nb=normMetric(b[i],metric);
      if(na==null||nb==null) continue;
      absScore+=sharpSim(Math.abs(na-nb));
      absDays++;
    }

    // ── Delta (story arc): day-over-day direction & magnitude ────────────────
    const da=computeDeltas(a), db=computeDeltas(b);
    let deltaScore=0, deltaDays=0;
    for(let i=0;i<Math.min(da.length,db.length);i++){
      const na=normDelta(da[i],metric), nb=normDelta(db[i],metric);
      if(na==null||nb==null) continue;
      deltaScore+=sharpSim(Math.abs(na-nb));
      deltaDays++;
    }

    const hasAbs=absDays>0, hasDelta=deltaDays>0;
    if(!hasAbs&&!hasDelta) return;

    let combined;
    if(hasAbs&&hasDelta){
      combined=absFrac*(absScore/absDays)+deltaFrac*(deltaScore/deltaDays);
    } else if(hasDelta){
      combined=deltaScore/deltaDays;
    } else {
      combined=absScore/absDays;
    }
    totalScore+=w*combined;
    totalWeight+=w;
  });

  // ── Event: Cold Front timing + magnitude ────────────────────────────────────
  const frontW=weights.windTrend||0;
  if(frontW>0){
    const evA=seqA.events||{}, evB=seqB.events||{};
    if(evA.hasFront&&evB.hasFront){
      // Both had a front: score by how closely the front day aligns
      const dayDiff=Math.abs(evA.frontDay-evB.frontDay);
      const daySim=Math.max(0, 1-(dayDiff/3)); // within 3 days = great
      const magA=Math.min(1,evA.frontMagnitude/30);
      const magB=Math.min(1,evB.frontMagnitude/30);
      const magSim=sharpSim(Math.abs(magA-magB));
      totalScore+=frontW*(daySim*0.6+magSim*0.4);
    } else if(evA.hasFront!==evB.hasFront){
      totalScore+=frontW*0.0; // strong mismatch: one had front, other didn't
    } else {
      totalScore+=frontW*0.55; // neither had a front — moderate agreement
    }
    totalWeight+=frontW;
  }

  // ── Event: Barometric pressure drop→rise curve ──────────────────────────────
  const baroEventW=weights.baroTrend||0;
  if(baroEventW>0){
    const evA=seqA.events||{}, evB=seqB.events||{};
    if(evA.hasFrontBaro&&evB.hasFrontBaro){
      const dropDiff=Math.abs((evA.baroDropDay||0)-(evB.baroDropDay||0));
      const riseDiff=Math.abs((evA.baroRiseDay||0)-(evB.baroRiseDay||0));
      totalScore+=baroEventW*Math.max(0,1-((dropDiff+riseDiff)/8));
    } else if(!evA.hasFrontBaro&&!evB.hasFrontBaro){
      totalScore+=baroEventW*0.50; // neither had the classic baro curve — neutral
    } else {
      totalScore+=baroEventW*0.0; // mismatch: one had baro drop/rise, other didn't
    }
    totalWeight+=baroEventW;
  }

  // ── Event: Rain event timing ─────────────────────────────────────────────────
  const rainEventW=weights.dryStreak||0;
  if(rainEventW>0){
    const evA=seqA.events||{}, evB=seqB.events||{};
    const rtSim=rainTimingSim(evA.rainDays||[], evB.rainDays||[]);
    totalScore+=rainEventW*rtSim;
    totalWeight+=rainEventW;
  }

  if(!totalWeight) return 0;
  return Math.round(Math.max(0, Math.min(100, (totalScore/totalWeight)*100)));
}

// Find top historical weeks that match the target sequence
// Uses a daily sliding window (step=1) across full years to catch matches that
// don't align with arbitrary 7-day grid boundaries, then deduplicates overlapping results.
async function findPatternMatches(location, targetSeq, yearsBack, weights, onProgress) {
  const allMatches=[], today=new Date();
  const cacheKey=`txfish_cache_v5_${location.id}`; // v5: added salinity + SST fields
  let cache={};
  try { const s=localStorage.getItem(cacheKey); if(s) cache=JSON.parse(s); } catch(e) {}
  // Estimate: ~358 windows per year (365 - 7 = 358 daily steps)
  const totalWindows=yearsBack*358;
  let done=0;

  for(let yr=1;yr<=yearsBack;yr++){
    // Fetch all 4 quarters and concatenate into one full-year day array
    let yearDays=[];
    for(let q=0;q<4;q++){
      const qs=new Date(today.getFullYear()-yr,q*3,1);
      const qe=new Date(today.getFullYear()-yr,(q+1)*3,0);
      const startStr=qs.toISOString().slice(0,10);
      const endStr=qe.toISOString().slice(0,10);
      const ck=`${startStr}_${endStr}`;
      let days;
      if(cache[ck]){ days=cache[ck]; }
      else {
        days=await fetchRangeData(location,startStr,endStr);
        cache[ck]=days;
        try { localStorage.setItem(cacheKey,JSON.stringify(cache)); } catch(e) {}
      }
      yearDays=yearDays.concat(days);
      onProgress(Math.round((done/totalWindows)*100),`Loading ${today.getFullYear()-yr} Q${q+1}…`);
    }

    // Daily sliding window — catches matches regardless of day-of-week alignment
    for(let i=0;i<=yearDays.length-7;i++){
      const week=yearDays.slice(i,i+7);
      const seq=getWeekSequences(week);
      if(!seq) continue;
      const score=scoreSequenceSimilarity(targetSeq,seq,weights);
      allMatches.push({startDate:week[0].date,endDate:week[6].date,score,seq,days:week});
      done++;
      if(i%14===0) onProgress(Math.round((done/totalWindows)*100),`Scanning ${fmtDate(week[0].date)}`);
    }
  }

  allMatches.sort((a,b)=>b.score-a.score);

  // Deduplicate: sliding window produces many overlapping high-scoring results for the same
  // real-world week. Greedily keep a result only if it starts ≥4 days from any kept result.
  const deduped=[];
  for(const m of allMatches){
    const tooClose=deduped.some(k=>Math.abs((new Date(m.startDate)-new Date(k.startDate))/86400000)<4);
    if(!tooClose) deduped.push(m);
    if(deduped.length>=10) break;
  }
  return deduped;
}

// ─── NWS FRONT TIMING ────────────────────────────────────────────────────────
// Fetches NWS text forecast and parses out frontal passages with timing.
// NWS is authoritative over our heuristic temperature-drop detection.
// Returns { periods, office, fronts: {[dateISO]: {type,timing,detail,periodName}} } or null.

async function fetchNWSForecastText(lat, lon) {
  try {
    const hdr = { 'User-Agent': 'TXCoastalFishing/1.0 (txfish@sleeperagents.org)' };
    // Step 1: resolve the grid point → get forecast URL for local NWS office
    const ptRes = await fetch(`https://api.weather.gov/points/${lat},${lon}`, { headers: hdr });
    if(!ptRes.ok) return null;
    const ptj = await ptRes.json();
    const forecastUrl = ptj?.properties?.forecast;
    const office = ptj?.properties?.cwa || "";
    if(!forecastUrl) return null;

    // Step 2: fetch 7-day forecast text
    const fcRes = await fetch(forecastUrl, { headers: hdr });
    if(!fcRes.ok) return null;
    const fcj = await fcRes.json();
    const periods = fcj?.properties?.periods || [];
    if(!periods.length) return null;

    return { periods, office, fronts: parseNWSFronts(periods) };
  } catch(e) { return null; }
}

function parseNWSFronts(periods) {
  const fronts = {};
  // Keywords that confirm a frontal passage — ordered by specificity
  const frontRe = /\b(cold front|warm front|stationary front|frontal passage|frontal boundary|norther|blue norther)\b/i;

  for(const p of periods) {
    const combined = (p.shortForecast||"") + " " + (p.detailedForecast||"");
    if(!frontRe.test(combined)) continue;

    const date = p.startTime?.slice(0,10);
    if(!date) continue;

    // Front type
    let type = "front";
    if(/cold front|norther/i.test(combined)) type = "cold";
    else if(/warm front/i.test(combined)) type = "warm";
    else if(/stationary/i.test(combined)) type = "stationary";

    // Timing within the day from period name + text clues
    let timing = p.isDaytime ? "daytime" : "overnight";
    if(/early morning|before sunrise/i.test(combined))   timing = "early morning";
    else if(/\bmorning\b/i.test(combined) && p.isDaytime) timing = "morning";
    else if(/afternoon/i.test(combined))                  timing = "afternoon";
    else if(/evening|tonight/i.test(combined))            timing = "evening";
    else if(/overnight|late night/i.test(combined))       timing = "overnight";
    if(/\blate\b/i.test(p.name||"") && timing==="daytime") timing = "late afternoon";

    // Extract the single sentence that mentions the front
    const sentences = (p.detailedForecast||p.shortForecast||"").split(/\.\s+/);
    const frontSentence = sentences.find(s => frontRe.test(s)) || p.shortForecast || "";

    // First mention per date wins (day period takes priority over night)
    if(!fronts[date] || (!p.isDaytime && fronts[date]?.isDaytime===false)) {
      fronts[date] = {
        type,
        timing,
        shortText: p.shortForecast || "",
        detail: frontSentence.trim().replace(/\s+/g," "),
        periodName: p.name || "",
        isDaytime: p.isDaytime,
      };
    }
  }
  return fronts;
}

// ─── FORECAST CALENDAR UTILITIES ─────────────────────────────────────────────

// Approximate local sunrise for Texas coast (Central Time).
// Accuracy ±10 min — sufficient for 1-hour solunar window checks.
function getSunriseHour(lat, lon, dateStr) {
  const d = new Date(dateStr+'T12:00:00');
  const start = new Date(d.getFullYear(),0,0);
  const dayOfYear = Math.floor((d-start)/86400000);
  const declRad = -23.45*Math.cos(2*Math.PI/365*(dayOfYear+10))*Math.PI/180;
  const latRad = lat*Math.PI/180;
  const cosHa = -Math.tan(latRad)*Math.tan(declRad);
  const ha = Math.abs(cosHa)<=1 ? Math.acos(Math.max(-1,Math.min(1,cosHa)))*180/Math.PI : 90;
  // Standard meridian for CST = 90°W; each degree west adds 1/15 hour to solar noon
  const lonOffset = (Math.abs(lon)-90)/15;
  const month = d.getMonth()+1;
  const isDST = month>=3&&month<=11;
  const solarNoonLocal = (isDST?13.0:12.0)+lonOffset;
  return solarNoonLocal - ha/15;
}

// Return the two major solunar period center times (in decimal hours, 0-24)
/* getSolunarMajorHours: now in src/solunar.js */

// Is the tide rising (incoming) at a given hour of day?
// Returns true/false/null (null = no tide data)
function isTideRisingAtHour(hiLoArr, targetHour) {
  if(!hiLoArr||!hiLoArr.length) return null;
  const sorted = hiLoArr.slice().sort((a,b)=>a.hour-b.hour);
  let prevEvent=null, nextEvent=null;
  for(const t of sorted) {
    if(t.hour<=targetHour) prevEvent=t;
    else if(!nextEvent) nextEvent=t;
  }
  if(!prevEvent&&nextEvent) return nextEvent.type==='H';
  if(prevEvent&&!nextEvent) return false; // after last tide event
  if(prevEvent&&nextEvent) return prevEvent.type==='L'&&nextEvent.type==='H';
  return null;
}

// Compute prime alignment flags for a single day
function checkPrimeAlignment(dateStr, lat, lon, tideHiLo) {
  const sunriseHour = getSunriseHour(lat, lon, dateStr);
  const majorHours = getSolunarMajorHours(dateStr);
  const tideRising = isTideRisingAtHour(tideHiLo, sunriseHour);
  // Find closest major solunar to sunrise (wrap-around safe)
  const closest = majorHours.reduce((best,h)=>{
    let diff=Math.abs(h-sunriseHour); if(diff>12) diff=24-diff;
    return diff<best.diff?{h,diff}:best;
  },{h:majorHours[0],diff:99});
  const solunarNearSunrise = closest.diff<=1.0;
  return {
    sunriseHour,
    majorHours,
    closestMajorHour: closest.h,
    closestMajorDiff: closest.diff,
    tideRising,
    solunarNearSunrise,
    isPrime:      solunarNearSunrise && tideRising===true,
    isSolunarOnly:solunarNearSunrise && tideRising!==true,
    isTideOnly:   !solunarNearSunrise && tideRising===true,
  };
}

// Score a single forecast day (0-100) against an ideal conditions profile
// derived from the user's top-rated journal entries.
function scoreDayVsProfile(day, profile, weights) {
  const dayMetrics = [
    ['windSpeed',   'windSpeed',    d=>d.windMax??d.windSpeed],
    ['airTemp',     'airTemp',      d=>d.airTemp],
    ['waterTemp',   'waterTemp',    d=>d.waterTemp],
    ['baroPressure','baroPressure', d=>d.baroPressure],
    ['precip',      'precipitation',d=>d.precip],
    ['tideAvg',     'tideHeight',   d=>d.tideAvg],
    ['tideRange',   'tideRange',    d=>d.tideRange],
    ['moonPhase',   'moonPhase',    d=>d.moon?.phase],
  ];
  let totalW=0, totalS=0;
  dayMetrics.forEach(([key,wKey,getter])=>{
    const w=weights[wKey]||0;
    if(!w) return;
    const pv=profile[key]; const dv=getter(day);
    if(pv==null||dv==null) return;
    const na=normMetric(pv,key), nb=normMetric(dv,key);
    if(na==null||nb==null) return;
    totalS+=w*sharpSim(Math.abs(na-nb));
    totalW+=w;
  });
  return totalW>0 ? Math.round((totalS/totalW)*100) : 50;
}

// Fetch up to 14 forecast days with weather + tide data (for Peak Conditions calendar)
async function fetchForecastDays(location, daysAhead=14) {
  const start=todayISO(), end=addDays(start,daysAhead-1);
  const begin=isoToYMD(start), endStr=isoToYMD(end);
  const daily="precipitation_sum,wind_speed_10m_max,wind_speed_10m_mean,wind_gusts_10m_max,temperature_2m_max,temperature_2m_min,surface_pressure_mean,wind_direction_10m_dominant";
  const meteoUrl=`https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&start_date=${start}&end_date=${end}&daily=${daily}&timezone=America%2FChicago&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&forecast_days=${daysAhead}`;
  const [meteoRaw,tidePredRaw,hiloRaw,nwsData] = await Promise.all([
    fetch(meteoUrl).then(r=>r.json()).catch(()=>null),
    fetchNoaa(location.noaa,"predictions",begin,endStr,"&datum=MLLW&interval=h"),
    fetchNoaa(location.noaa,"predictions",begin,endStr,"&datum=MLLW&interval=hilo"),
    fetchNWSForecastText(location.lat, location.lon),
  ]);
  const meteo=meteoRaw?.daily||null;
  const tides=parseTidePreds(tidePredRaw);
  const hiLo=parseTideHiLo(hiloRaw);
  const days=[]; let d=start;
  while(d<=end){
    const wi=meteo?.time?.indexOf(d)??-1;
    const hl=hiLo?.[d]||null;
    const firstHigh=hl?.find(t=>t.type==='H');
    days.push({
      date:d,
      windSpeed:wi>=0?meteo.wind_speed_10m_mean[wi]:null,
      windMax:wi>=0?meteo.wind_speed_10m_max[wi]:null,
      windGust:wi>=0?meteo.wind_gusts_10m_max[wi]:null,
      windDir:wi>=0?compassDir(meteo.wind_direction_10m_dominant[wi]):null,
      precip:wi>=0?meteo.precipitation_sum[wi]:null,
      airTempMax:wi>=0?meteo.temperature_2m_max[wi]:null,
      airTempMin:wi>=0?meteo.temperature_2m_min[wi]:null,
      airTemp:wi>=0?(meteo.temperature_2m_max[wi]+meteo.temperature_2m_min[wi])/2:null,
      baroPressure:wi>=0?meteo.surface_pressure_mean[wi]:null,
      tideAvg:tides?.[d]?.avg??null,
      tideRange:tides?.[d]?.range??null,
      tideHiLo:hl,
      tideHighHour:firstHigh?.hour??null,
      waterTemp:null,
      moon:getMoonInfo(d),
      sunriseHour:getSunriseHour(location.lat,location.lon,d),
      nwsFront: nwsData?.fronts?.[d] || null, // NWS-confirmed frontal passage for this date
    });
    d=addDays(d,1);
  }
  return days;
}

// Fetch 60 days of hilo tide data for Moon-Tide Alignment calendar (no weather needed)
async function fetchMoonTideDays(location, daysAhead=60) {
  const start=todayISO(), end=addDays(start,daysAhead-1);
  const begin=isoToYMD(start), endStr=isoToYMD(end);
  const hiloRaw=await fetchNoaa(location.noaa,"predictions",begin,endStr,"&datum=MLLW&interval=hilo");
  const hiLo=parseTideHiLo(hiloRaw);
  const days=[]; let d=start;
  while(d<=end){
    const hl=hiLo?.[d]||null;
    const alignment=checkPrimeAlignment(d,location.lat,location.lon,hl);
    days.push({date:d,moon:getMoonInfo(d),tideHiLo:hl,...alignment});
    d=addDays(d,1);
  }
  return days;
}

// ─── PERSISTENCE ──────────────────────────────────────────────────────────────
const loadJournal=()=>{ try{return JSON.parse(localStorage.getItem("txfish_journal")||"[]")}catch(e){return []} };
// Keeps the previous journal as an auto-backup. If the browser's storage is too full for both,
// the auto-backup is dropped first; if the journal itself can't be saved, the user is told.
const saveJournal=entries=>{
  try{
    const prev=localStorage.getItem("txfish_journal");
    if(prev&&prev!=="[]"){
      try{ localStorage.setItem("txfish_journal_backup",prev); }
      catch(e){ try{ localStorage.removeItem("txfish_journal_backup"); }catch(e2){} }
    }
    localStorage.setItem("txfish_journal",JSON.stringify(entries));
    return true;
  }catch(e){
    alert("⚠️ Your journal could NOT be saved: this device's storage for the app is full.\n\nExport a backup now (Settings → Export Journal Backup) so nothing is lost.");
    return false;
  }
};
const recoverJournal=()=>{ try{const b=localStorage.getItem("txfish_journal_backup"); return b?JSON.parse(b):null;}catch(e){return null;} };
const loadPrefs=()=>{ try{return JSON.parse(localStorage.getItem("txfish_prefs")||"{}")}catch(e){return {}} };
const savePrefs=p=>{ try{localStorage.setItem("txfish_prefs",JSON.stringify(p))}catch(e){} };
const loadLastExported=()=>{ try{return localStorage.getItem("txfish_last_exported")||null;}catch(e){return null;} };
// Also tells the sidebar BackupWidget, so an export from Settings updates "Never backed up" right away
// Optional t (ISO string) = when that backup was made; used after a restore from a backup file.
const saveLastExported=(t)=>{ try{t=t||new Date().toISOString(); localStorage.setItem("txfish_last_exported",t); window.dispatchEvent(new CustomEvent("txfish-exported",{detail:t}));}catch(e){} };
// Mobile devices (iPhone/iPad/Android) get the native share sheet for exports:
// a Blob + <a download> silently does nothing in an iOS home-screen (standalone) app.
const isMobileDevice=()=>{
  try{
    const ua=navigator.userAgent||"";
    return /iPad|iPhone|iPod|Android/i.test(ua) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
  }catch(e){ return false; }
};
function downloadText(text,filename){
  const b=new Blob([text],{type:"application/json"});
  const u=URL.createObjectURL(b);
  const a=document.createElement("a");
  a.href=u; a.download=filename; a.rel="noopener"; a.style.display="none";
  // Must be in the DOM for Firefox; harmless elsewhere
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  // Revoke later: Safari aborts the download if the URL is revoked immediately
  setTimeout(()=>URL.revokeObjectURL(u),10000);
}
// Trigger a journal backup download (or share sheet on mobile).
// Returns a Promise<boolean>: true once the backup was handed off, false if cancelled/failed.
// Must be called directly from a click handler (navigator.share needs a user gesture).
function exportJournal(){
  const d={app:"txfish",backupVersion:1,exportedAt:new Date().toISOString(),journal:loadJournal(),prefs:loadPrefs()};
  const json=JSON.stringify(d,null,2);
  const filename=`txfish_backup_${todayISO()}.json`;
  if(isMobileDevice() && navigator.share && navigator.canShare && typeof File==="function"){
    try{
      const file=new File([json],filename,{type:"application/json"});
      if(navigator.canShare({files:[file]})){
        return navigator.share({files:[file],title:"TX Fishing journal backup"})
          .then(()=>{ saveLastExported(); return true; })
          .catch(err=>{
            // User closed the share sheet: not an error, nothing saved
            if(err && err.name==="AbortError") return false;
            try{ downloadText(json,filename); saveLastExported(); return true; }catch(e2){ return false; }
          });
      }
    }catch(e){}
  }
  try{
    downloadText(json,filename);
    saveLastExported();
    return Promise.resolve(true);
  }catch(e){
    alert("Export failed: "+(e&&e.message?e.message:e));
    return Promise.resolve(false);
  }
}

// Parse and validate backup text (file contents or pasted JSON).
// Accepts the current {journal, prefs} format and older bare-array backups.
// Returns {entries, prefs} or throws an Error with a user-readable message.
function parseBackup(text){
  const clean=String(text||"").replace(/^\uFEFF/,"").trim();
  if(!clean) throw new Error("The backup is empty.");
  let d;
  try{ d=JSON.parse(clean); }
  catch(e){ throw new Error("That isn't valid backup data. Make sure you picked a txfish_backup .json file, or pasted its full contents."); }
  const entries=Array.isArray(d)?d:(d&&d.journal);
  if(!Array.isArray(entries)) throw new Error("No journal entries found in that file.");
  const bad=entries.findIndex(e=>!e||typeof e!=="object"||Array.isArray(e)||e.id==null||!e.date);
  if(bad!==-1) throw new Error(`Entry ${bad+1} in that file is missing its id or date, so the backup looks damaged. Nothing was changed.`);
  const prefs=(d&&!Array.isArray(d)&&d.prefs&&typeof d.prefs==="object")?d.prefs:null;
  const ts=d&&!Array.isArray(d)&&d.exportedAt?new Date(d.exportedAt):null;
  const exportedAt=ts&&!isNaN(ts)?ts.toISOString():null;
  return {entries,prefs,exportedAt};
}

// Read a File chosen in an <input type="file">. Uses FileReader for older iOS WebKit.
function readFileText(file){
  if(file && typeof file.text==="function") return file.text();
  return new Promise((resolve,reject)=>{
    const r=new FileReader();
    r.onload=()=>resolve(String(r.result||""));
    r.onerror=()=>reject(r.error||new Error("Could not read the file."));
    r.readAsText(file);
  });
}

// ─── SHARED UI COMPONENTS ─────────────────────────────────────────────────────
const C = {
  bg:"#0a1628", card:"#0f2040", border:"#1e3a5f",
  accent:"#0ea5e9", teal:"#14b8a6", green:"#10b981",
  yellow:"#f59e0b", orange:"#f97316", red:"#ef4444",
  purple:"#c084fc", indigo:"#818cf8",
  text:"#f0f9ff", textSec:"#94a3b8", textMut:"#7d8ca3",
};

const Card = ({children,style={}}) => (
  <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:16,...style}}>
    {children}
  </div>
);

const Badge = ({children,color=C.accent}) => (
  <span style={{background:color+"22",color,border:`1px solid ${color}44`,borderRadius:20,padding:"2px 10px",fontSize:12,fontWeight:600,display:"inline-block"}}>
    {children}
  </span>
);

const StarRating = ({value,onChange}) => (
  <div style={{display:"flex",gap:3}}>
    {[1,2,3,4,5].map(s=>(
      <span key={s} onClick={()=>onChange&&onChange(s)} role={onChange?"button":undefined} tabIndex={onChange?0:undefined} onKeyDown={onChange?(e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onChange(s);}}):undefined} aria-label={onChange?`${s} star${s>1?"s":""}`:undefined} style={{cursor:onChange?"pointer":"default",lineHeight:0,display:"inline-flex"}}>
        <Star size={16} fill={s<=value?C.yellow:"none"} style={{color:s<=value?C.yellow:C.textMut}}/>
      </span>
    ))}
  </div>
);

const TrendIcon = ({value,threshold=0.1}) =>
  value>threshold?<ArrowUp size={13} style={{color:C.orange}}/>:
  value<-threshold?<ArrowDown size={13} style={{color:C.accent}}/>:
  <Minus size={13} style={{color:C.textMut}}/>;

const Pill = ({icon:Icon,label,value,unit="",trendV,color=C.accent}) => (
  <div style={{background:color+"11",border:`1px solid ${color}33`,borderRadius:10,padding:"10px 14px",minWidth:95}}>
    <div style={{display:"flex",alignItems:"center",gap:5,color,marginBottom:4}}>
      <Icon size={13} style={{color}} />
      <span style={{fontSize:10,color:C.textSec,textTransform:"uppercase",letterSpacing:"0.05em"}}>{label}</span>
    </div>
    <div style={{display:"flex",alignItems:"center",gap:4}}>
      <span style={{fontSize:20,fontWeight:700,color:C.text}}>{value??'—'}</span>
      <span style={{fontSize:11,color:C.textSec}}>{unit}</span>
      {trendV!=null && <TrendIcon value={trendV} />}
    </div>
  </div>
);

const baroLabel=v=>v>0.5?"Rising":v<-0.5?"Falling":"Steady";
const inputStyle={background:C.bg,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"8px 12px",fontSize:14,width:"100%"};
const btnStyle=(c=C.teal)=>({background:c+"22",border:`1px solid ${c}55`,color:c,borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:14,fontWeight:700,display:"flex",alignItems:"center",gap:6});

// ─── DAY DETAIL PANEL ─────────────────────────────────────────────────────────
function DayDetailPanel({day, location, onClose}) {
  const [hourly, setHourly] = useState(null);
  const [loading, setLoading] = useState(true);
  const sol = getSolunarTimes(day.date);
  const moon = day.moon;

  useEffect(()=>{
    setLoading(true);
    fetchHourlyMeteo(location.lat, location.lon, day.date).then(h=>{
      setHourly(h); setLoading(false);
    });
  },[day.date]);

  // Build per-hour rows from Open-Meteo hourly response
  const hrs = useMemo(()=>{
    if(!hourly?.time) return [];
    return hourly.time.map((t,i)=>({
      h: parseInt(t.slice(11,13)),
      label: (()=>{ const hh=parseInt(t.slice(11,13)); const ap=hh>=12?"PM":"AM"; return `${hh%12||12}${ap}`; })(),
      wind: hourly.wind_speed_10m?.[i]??null,
      gust: hourly.wind_gusts_10m?.[i]??null,
      dir:  hourly.wind_direction_10m?.[i]!=null?compassDir(hourly.wind_direction_10m[i]):null,
      temp: hourly.temperature_2m?.[i]??null,
      baro: hourly.surface_pressure?.[i]??null,
      rain: hourly.precipitation?.[i]??null,
    }));
  },[hourly]);

  const peakWindHr = hrs.reduce((mx,r)=>r.wind>=(mx?.wind??0)?r:mx, null);
  const minTempHr  = hrs.reduce((mn,r)=>r.temp<=(mn?.temp??999)?r:mn, null);

  const fmtH = ft => ft>=0?`+${ft.toFixed(2)} ft`:`${ft.toFixed(2)} ft`;
  const hiLoSorted = (day.tideHiLo||[]).slice().sort((a,b)=>a.hour-b.hour);

  const panelStyle={
    position:"fixed",top:0,right:0,bottom:0,width:"min(420px,100vw)",
    background:"#0f1e35",borderLeft:"1px solid rgba(255,255,255,0.1)",
    zIndex:9999,overflowY:"auto",padding:"20px 18px",
    boxShadow:"-4px 0 24px rgba(0,0,0,0.5)",
  };
  const secHead={color:C.accent,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:8,marginTop:18};
  const row={display:"flex",justifyContent:"space-between",alignItems:"center",padding:"5px 0",borderBottom:"1px solid rgba(255,255,255,0.05)"};

  return (
    <div style={panelStyle}>
      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
        <div>
          <div style={{color:C.text,fontSize:18,fontWeight:800}}>{fmtDate(day.date)}</div>
          <div style={{color:C.textSec,fontSize:12}}>{new Date(day.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"long"})}</div>
        </div>
        <button onClick={onClose} style={{background:"none",border:"none",color:C.textMut,fontSize:22,cursor:"pointer",lineHeight:1,padding:"0 4px"}}>✕</button>
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:4}}>
        {moon&&<span style={{color:C.textSec,fontSize:12}}>{moon.emoji} {moon.name} ({moon.illumination}%)</span>}
        {day.waterTemp!=null&&<span style={{color:C.orange,fontSize:12}}>💧 {day.waterTemp?.toFixed(1)}°F water</span>}
        {day.sst!=null&&<span style={{color:"#e879f9",fontSize:12}}>🌊 {day.sst.toFixed(1)}°F SST</span>}
        {day.salinity!=null&&(()=>{
          const psu=day.salinity;
          const sc=psu<10?"#60a5fa":psu<25?"#2dd4bf":psu<38?"#4ade80":psu<50?"#fbbf24":"#f97316";
          return <span style={{color:sc,fontSize:12}}>🧂 {psu.toFixed(1)} PSU</span>;
        })()}
      </div>

      {/* Tides */}
      <div style={secHead}>🌊 Tide Schedule</div>
      {hiLoSorted.length>0 ? (
        <div>
          {hiLoSorted.map((t,i)=>{
            const isHigh=t.type==="H";
            const hh=Math.floor(t.hour), mm=Math.round((t.hour-hh)*60);
            const ap=hh>=12?"PM":"AM"; const h12=hh%12||12;
            const timeStr=`${h12}:${String(mm).padStart(2,"0")} ${ap}`;
            return (
              <div key={i} style={{...row}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:16}}>{isHigh?"↑":"↓"}</span>
                  <span style={{color:isHigh?C.teal:C.textSec,fontWeight:700,fontSize:13}}>{isHigh?"HIGH":"LOW"}</span>
                  <span style={{color:C.textMut,fontSize:12}}>{timeStr}</span>
                </div>
                <span style={{color:isHigh?C.teal:C.textMut,fontWeight:800,fontSize:14}}>{fmtH(t.height)}</span>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{color:C.textMut,fontSize:12}}>No tide data available</div>
      )}

      {/* Solunar */}
      <div style={secHead}>🌙 Solunar Periods — {sol.score}</div>
      <div style={{display:"flex",flexDirection:"column",gap:4}}>
        {sol.major.map((p,i)=>(
          <div key={i} style={row}>
            <span style={{color:C.yellow,fontSize:12,fontWeight:600}}>★ Major — {p.label}</span>
            <span style={{color:C.text,fontSize:12,fontWeight:700}}>{p.time}</span>
          </div>
        ))}
        {sol.minor.map((p,i)=>(
          <div key={i} style={row}>
            <span style={{color:C.textSec,fontSize:12}}>◦ Minor — {p.label}</span>
            <span style={{color:C.textSec,fontSize:12}}>{p.time}</span>
          </div>
        ))}
      </div>

      {/* Hourly wind/temp/baro */}
      <div style={secHead}>💨 Hourly Conditions</div>
      {loading ? (
        <div style={{color:C.textMut,fontSize:12}}>Loading hourly data…</div>
      ) : hrs.length===0 ? (
        <div style={{color:C.textMut,fontSize:12}}>Hourly data unavailable</div>
      ) : (
        <>
          {peakWindHr&&<div style={{color:C.accent,fontSize:11,marginBottom:6}}>Peak wind: <b>{Math.round(peakWindHr.wind)} mph {peakWindHr.dir}</b> at {peakWindHr.label}{peakWindHr.gust>peakWindHr.wind+3?` (gust ${Math.round(peakWindHr.gust)} mph)`:""}</div>}
          {minTempHr&&<div style={{color:C.yellow,fontSize:11,marginBottom:8}}>Coldest: <b>{Math.round(minTempHr.temp)}°F</b> at {minTempHr.label}</div>}
          {/* Compact hourly table */}
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
              <thead>
                <tr style={{color:C.textMut}}>
                  <th style={{textAlign:"left",paddingBottom:4,fontWeight:600}}>Time</th>
                  <th style={{textAlign:"right",paddingBottom:4,fontWeight:600}}>Wind</th>
                  <th style={{textAlign:"right",paddingBottom:4,fontWeight:600}}>Dir</th>
                  <th style={{textAlign:"right",paddingBottom:4,fontWeight:600}}>Temp</th>
                  <th style={{textAlign:"right",paddingBottom:4,fontWeight:600}}>Baro</th>
                </tr>
              </thead>
              <tbody>
                {hrs.filter((_,i)=>i%2===0).map((r,i)=>{
                  const isWindPeak=r.h===peakWindHr?.h;
                  const isColdest=r.h===minTempHr?.h;
                  return (
                    <tr key={i} style={{borderBottom:"1px solid rgba(255,255,255,0.04)",background:isWindPeak?"rgba(56,189,248,0.08)":isColdest?"rgba(251,191,36,0.08)":"transparent"}}>
                      <td style={{color:C.textSec,padding:"3px 0"}}>{r.label}</td>
                      <td style={{textAlign:"right",color:r.wind>25?C.red:r.wind>15?C.orange:C.accent,fontWeight:isWindPeak?700:400}}>
                        {r.wind!=null?Math.round(r.wind)+" mph":"—"}
                      </td>
                      <td style={{textAlign:"right",color:C.textMut}}>{r.dir||"—"}</td>
                      <td style={{textAlign:"right",color:r.temp<45?C.accent:r.temp>85?C.red:C.yellow,fontWeight:isColdest?700:400}}>
                        {r.temp!=null?Math.round(r.temp)+"°":"—"}
                      </td>
                      <td style={{textAlign:"right",color:C.green}}>{r.baro!=null?r.baro.toFixed(0):"—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* Baro chart using Recharts */}
          <div style={{marginTop:12}}>
            <div style={{color:C.textMut,fontSize:10,marginBottom:4}}>Pressure trend (mb)</div>
            <ResponsiveContainer width="100%" height={70}>
              <LineChart data={hrs} margin={{top:2,right:4,bottom:2,left:-20}}>
                <YAxis domain={['dataMin-1','dataMax+1']} tick={{fill:C.textMut,fontSize:9}} width={34}/>
                <Line type="monotone" dataKey="baro" stroke={C.green} dot={false} strokeWidth={1.5} isAnimationActive={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          {/* Wind speed chart */}
          <div style={{marginTop:4}}>
            <div style={{color:C.textMut,fontSize:10,marginBottom:4}}>Wind speed (mph)</div>
            <ResponsiveContainer width="100%" height={70}>
              <LineChart data={hrs} margin={{top:2,right:4,bottom:2,left:-20}}>
                <YAxis domain={[0,'dataMax+5']} tick={{fill:C.textMut,fontSize:9}} width={34}/>
                <Line type="monotone" dataKey="wind" stroke={C.accent} dot={false} strokeWidth={1.5} isAnimationActive={false}/>
                <Line type="monotone" dataKey="gust" stroke={C.orange} dot={false} strokeWidth={1} strokeDasharray="3 2" isAnimationActive={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          {/* Temp chart */}
          <div style={{marginTop:4}}>
            <div style={{color:C.textMut,fontSize:10,marginBottom:4}}>Air temp (°F)</div>
            <ResponsiveContainer width="100%" height={70}>
              <LineChart data={hrs} margin={{top:2,right:4,bottom:2,left:-20}}>
                <YAxis domain={['dataMin-2','dataMax+2']} tick={{fill:C.textMut,fontSize:9}} width={34}/>
                <Line type="monotone" dataKey="temp" stroke={C.yellow} dot={false} strokeWidth={1.5} isAnimationActive={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}

// ─── WEEK TIMELINE COMPONENT ──────────────────────────────────────────────────
// Shows each day of a week as a column with all metrics + detected events annotated
function WeekTimeline({ days, events, compact=false, location=null, onDayClick=null }) {
  if(!days||!days.length) return null;

  // Build event annotation badges
  const eventBadges = [];
  if(events?.hasFront){
    const mag=events.frontMagnitude?.toFixed(0);
    if(events.nwsConfirmedFront) {
      // NWS-confirmed: show richer label with actual front type and timing
      const ft=events.nwsConfirmedFront;
      const typeLabel=ft.type==="cold"?"Cold Front":ft.type==="warm"?"Warm Front":ft.type==="stationary"?"Stationary Front":"Front";
      const timingStr=ft.timing&&ft.timing!=="daytime"?` · ${ft.timing}`:"";
      eventBadges.push({
        bg:"#1e3a5f", border:C.accent, text:C.accent,
        label:`❄️ NWS: ${typeLabel} Day ${events.frontDay+1}${timingStr} (−${mag}°F${events.hasWindShift?" + wind shift":""})`
      });
    } else {
      eventBadges.push({
        bg:"#1e3a5f", border:C.accent, text:C.accent,
        label:`❄️ Front Day ${events.frontDay+1}: −${mag}°F drop${events.hasWindShift?" + wind shift":""}`
      });
    }
  }
  if(events?.rainDays?.length){
    const rds=events.rainDays.map(d=>d+1).join(", ");
    eventBadges.push({
      bg:"#1e1e5f", border:C.indigo, text:C.indigo,
      label:`🌧️ Rain Day${events.rainDays.length>1?"s":""} ${rds} (${events.totalRain?.toFixed(2)}")`
    });
  }
  if(events?.hasFrontBaro&&events?.baroDropDay>-1){
    eventBadges.push({
      bg:"#0f3020", border:C.green, text:C.green,
      label:`📉 Baro drops Day ${events.baroDropDay+1}${events.baroRiseDay>-1?` → rises Day ${events.baroRiseDay+1}`:""}`
    });
  }
  if(events?.warmingDay>-1){
    eventBadges.push({
      bg:"#3a1e0f", border:C.orange, text:C.orange,
      label:`🌡️ Warming trend Day ${events.warmingDay+1}`
    });
  }
  if(events?.dryStreakCount>=5){
    eventBadges.push({
      bg:"#2a1a00", border:C.yellow, text:C.yellow,
      label:`☀️ ${events.dryStreakCount}-day dry streak`
    });
  }

  return (
    <div>
      {/* Event badge row */}
      {eventBadges.length>0 && (
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
          {eventBadges.map((b,i)=>(
            <span key={i} style={{background:b.bg,border:`1px solid ${b.border}`,color:b.text,borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:600}}>
              {b.label}
            </span>
          ))}
        </div>
      )}

      {/* Daily grid */}
      <div style={{display:"flex",gap:4,overflowX:"auto"}}>
        {days.map((d,i)=>{
          const isFront=events?.frontDay===i;
          const isRain=events?.rainDays?.includes(i);
          const isWarm=events?.warmingDay===i;
          const clickable=!!(onDayClick&&location);

          // Air temp: blue (cold) → yellow (mild) → red (hot)
          const tN=normMetric(d.airTemp,"airTemp");
          const tColor=tN<0.25?"#60a5fa":tN<0.45?"#94a3b8":tN<0.65?"#f59e0b":tN<0.8?"#f97316":"#ef4444";

          // Wind: green (calm) → yellow (moderate) → red (strong)
          const wN=normMetric(d.windMax??d.windSpeed,"windSpeed"); // color off MAX wind
          const wColor=wN<0.2?C.green:wN<0.45?C.teal:wN<0.65?C.yellow:wN<0.8?C.orange:C.red;

          // Baro trend arrow vs prev day
          let baroArrow=null;
          if(i>0&&d.baroPressure&&days[i-1].baroPressure){
            const diff=d.baroPressure-days[i-1].baroPressure;
            if(diff>0.5) baroArrow="↑";
            else if(diff<-0.5) baroArrow="↓";
            else baroArrow="→";
          }

          const borderColor=isFront?C.accent:isRain?C.indigo:isWarm?C.orange:C.border;
          const bgColor=isFront?"#0e2840":isRain?"#0e0e38":C.bg;

          const dayLabel=new Date(d.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});

          return (
            <div key={d.date}
              onClick={clickable?()=>onDayClick(d):undefined}
              style={{
                minWidth:compact?78:92, flexShrink:0,
                background:bgColor, border:`1px solid ${borderColor}`,
                borderRadius:8, padding:compact?"6px 8px":"8px 10px",
                display:"flex", flexDirection:"column", gap:2,
                cursor:clickable?"pointer":"default",
                transition:"box-shadow 0.15s",
              }}
              onMouseEnter={e=>{if(clickable)e.currentTarget.style.boxShadow=`0 0 0 2px ${C.accent}`;}}
              onMouseLeave={e=>{e.currentTarget.style.boxShadow="none";}}
            >
              {/* Date */}
              <div style={{color:C.textMut,fontSize:9,marginBottom:2,whiteSpace:"nowrap"}}>
                {dayLabel}{clickable&&<span style={{color:C.accent,fontSize:9,marginLeft:4}}>▸</span>}
              </div>

              {/* Air temp */}
              <div style={{color:tColor,fontWeight:800,fontSize:compact?14:16,lineHeight:1}}>
                {d.airTemp!=null?Math.round(d.airTemp)+"°F":"—"}
              </div>

              {/* Wind — NOAA observed takes priority for display; model shown as fallback */}
              {d.obsMax!=null ? (
                <>
                  <div style={{color:wColor,fontSize:11,fontWeight:700,lineHeight:1.3}}>
                    {d.obsMax} mph {d.obsDir||""} <span style={{color:C.teal,fontSize:9,fontWeight:600}}>●NOAA</span>
                  </div>
                  {d.obsGust!=null&&d.obsGust>d.obsMax+3&&(
                    <div style={{color:"#f97316",fontSize:10,fontWeight:700}}>💨 {d.obsGust} gust</div>
                  )}
                  <div style={{color:C.textMut,fontSize:9}}>avg {d.obsMean} mph</div>
                </>
              ) : (
                <>
                  <div style={{color:wColor,fontSize:11,fontWeight:600,lineHeight:1.3}}>
                    {d.windMax!=null?Math.round(d.windMax)+" mph max":d.windSpeed!=null?Math.round(d.windSpeed)+" mph":""}{d.windDir?" "+d.windDir:""}
                  </div>
                  {(d.windGust!=null&&d.windGust>(d.windMax??0)+3)&&(
                    <div style={{color:"#f97316",fontSize:10,fontWeight:700}}>💨 {Math.round(d.windGust)} gust</div>
                  )}
                  {d.windSpeed!=null&&d.windMax!=null&&(
                    <div style={{color:C.textMut,fontSize:9}}>avg {Math.round(d.windSpeed)} mph</div>
                  )}
                </>
              )}

              {/* Precip */}
              {d.precip>=0.05 ? (
                <div style={{color:C.indigo,fontSize:10}}>💧 {d.precip?.toFixed(2)}"</div>
              ) : (
                <div style={{color:C.textMut,fontSize:10}}>no rain</div>
              )}

              {/* Baro */}
              <div style={{color:C.green,fontSize:10}}>
                {d.baroPressure!=null?d.baroPressure?.toFixed(0)+" mb":""}{baroArrow?" "+baroArrow:""}
              </div>

              {/* Water temp */}
              {d.waterTemp!=null && (
                <div style={{color:C.orange,fontSize:10}}>{d.waterTemp?.toFixed(0)}°W</div>
              )}

              {/* Salinity — color-coded: blue(fresh)→teal→green→amber→red(hypersaline) */}
              {d.salinity!=null && (()=>{
                const psu=d.salinity;
                const sc=psu<10?"#60a5fa":psu<25?"#2dd4bf":psu<38?"#4ade80":psu<50?"#fbbf24":"#f97316";
                return <div style={{color:sc,fontSize:10,fontWeight:600}}>{psu.toFixed(1)} PSU</div>;
              })()}

              {/* SST from Open-Meteo Marine */}
              {d.sst!=null && (
                <div style={{color:"#e879f9",fontSize:10}}>{d.sst.toFixed(0)}°SST</div>
              )}

              {/* Tide */}
              {d.tideAvg!=null && (
                <div style={{color:C.teal,fontSize:10}}>{d.tideAvg?.toFixed(2)} ft</div>
              )}

              {/* Gauge */}
              {d.gaugeHeight!=null && (
                <div style={{color:C.purple,fontSize:10}}>⬆ {d.gaugeHeight?.toFixed(1)} ft</div>
              )}

              {/* Moon */}
              <div style={{fontSize:15,marginTop:2}}>{d.moon?.emoji}</div>

              {/* Event tag */}
              {isFront&&d.nwsFront ? (
                <div style={{color:C.accent,fontSize:9,fontWeight:800,textTransform:"uppercase",marginTop:2}}>
                  ❄️ NWS {d.nwsFront.type==="cold"?"COLD":d.nwsFront.type==="warm"?"WARM":""}FRONT
                </div>
              ) : isFront ? (
                <div style={{color:C.accent,fontSize:9,fontWeight:800,textTransform:"uppercase",marginTop:2}}>❄️ FRONT</div>
              ) : null}
              {d.nwsFront&&!isFront&&<div style={{color:C.accent,fontSize:9,fontWeight:800,textTransform:"uppercase",marginTop:2}}>❄️ NWS FRONT</div>}
              {isRain&&!isFront&&<div style={{color:C.indigo,fontSize:9,fontWeight:800,textTransform:"uppercase",marginTop:2}}>🌧️ RAIN</div>}
              {isWarm&&!isFront&&<div style={{color:C.orange,fontSize:9,fontWeight:800,textTransform:"uppercase",marginTop:2}}>🌡️ WARMING</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({location}) {
  const [days,setDays]=useState([]);
  const [loading,setLoading]=useState(true);
  const [selDay,setSelDay]=useState(0);
  const [detailDay,setDetailDay]=useState(null);
  const weekStart=useMemo(()=>addDays(todayISO(),-6),[]);

  useEffect(()=>{
    if(!location) return;
    setLoading(true);
    fetchRangeData(location,weekStart,todayISO(),{observedWind:true}).then(data=>{ setDays(data); setLoading(false); setSelDay(data.length-1); });
  },[location?.id]);

  const d=days[selDay];
  const sol=d?getSolunarTimes(d.date):null;
  const wm=useMemo(()=>computeWeekMetrics(days),[days]);
  const weekSeq=useMemo(()=>days.length?getWeekSequences(days):null,[days]);

  const chartData=days.map(x=>({
    date:x.date.slice(5),
    Wind:x.windSpeed?.toFixed(1),
    Tide:x.tideAvg?.toFixed(2),
    Baro:x.baroPressure?(x.baroPressure-1000).toFixed(1):null,
    Rain:x.precip?.toFixed(2),
    WTemp:x.waterTemp?.toFixed(1),
    ATemp:x.airTemp?.toFixed(1),
    Gauge:x.gaugeHeight?.toFixed(2),
  }));

  if(loading) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:300,gap:12,color:C.textSec}}>
      <Loader size={22} /><span>Loading {location?.name}…</span>
    </div>
  );

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:C.text,fontSize:22,fontWeight:800,margin:0}}>Current Conditions</h2>
          <p style={{color:C.textSec,fontSize:13,margin:"4px 0 0"}}>{location?.name} — Past 7 days</p>
        </div>
        {d&&<div style={{display:"flex",alignItems:"center",gap:10,background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:"10px 16px"}}>
          <span style={{fontSize:30}}>{d.moon.emoji}</span>
          <div><div style={{color:C.text,fontWeight:700,fontSize:14}}>{d.moon.name}</div>
          <div style={{color:C.textSec,fontSize:12}}>{d.moon.illumination}% lit</div></div>
        </div>}
      </div>

      {/* Day picker */}
      <div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:4}}>
        {days.map((x,i)=>{
          const sel=i===selDay;
          const label=new Date(x.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});
          return <button key={x.date} onClick={()=>setSelDay(i)} style={{padding:"7px 12px",borderRadius:8,border:`1px solid ${sel?C.accent:C.border}`,background:sel?C.accent+"22":"transparent",color:sel?C.accent:C.textSec,cursor:"pointer",fontSize:12,fontWeight:sel?700:400,whiteSpace:"nowrap",flexShrink:0}}>{label}</button>;
        })}
      </div>

      {/* Condition pills */}
      {d&&<div style={{display:"flex",flexWrap:"wrap",gap:10}}>
        {d.obsMax!=null
          ? <Pill icon={Wind} label="Wind Max ●NOAA" value={d.obsMax} unit="mph" color={C.teal}/>
          : <Pill icon={Wind} label="Wind Max" value={d.windMax?.toFixed(1)} unit="mph" color={C.accent}/>
        }
        {d.obsGust!=null&&d.obsGust>d.obsMax+3
          ? <Pill icon={Wind} label="Gust ●NOAA" value={d.obsGust} unit="mph" color={C.orange}/>
          : d.windGust!=null&&<Pill icon={Wind} label="Gust" value={d.windGust?.toFixed(1)} unit="mph" color={C.orange}/>
        }
        {(d.obsDir||d.windDir)&&<Pill icon={Wind} label="Direction" value={d.obsDir||d.windDir} color={C.accent}/>}
        <Pill icon={Wind} label="Avg Wind" value={d.obsMax!=null?d.obsMean:d.windSpeed?.toFixed(1)} unit="mph" trendV={wm?.windTrend} color={C.accent}/>
        <Pill icon={Waves} label="Tide Avg" value={d.tideAvg?.toFixed(2)} unit="ft" color={C.teal}/>
        <Pill icon={Waves} label="Tide Range" value={d.tideRange?.toFixed(2)} unit="ft" color={C.teal}/>
        <Pill icon={Thermometer} label="Water Temp" value={d.waterTemp?.toFixed(1)} unit="°F" color={C.orange}/>
        {d.sst!=null&&<Pill icon={Thermometer} label="SST (Marine)" value={d.sst?.toFixed(1)} unit="°F" color="#e879f9"/>}
        {d.salinity!=null&&<Pill icon={Droplets} label="Salinity" value={d.salinity?.toFixed(1)} unit="PSU" color={d.salinity<10?"#60a5fa":d.salinity<25?"#2dd4bf":d.salinity<38?"#4ade80":d.salinity<50?"#fbbf24":"#f97316"}/>}
        <Pill icon={Thermometer} label="Air Temp" value={d.airTemp?.toFixed(1)} unit="°F" color={C.yellow}/>
        <Pill icon={Gauge} label="Barometer" value={d.baroPressure?.toFixed(1)} unit="mb" trendV={wm?.baroTrend} color={C.green}/>
        <Pill icon={CloudRain} label="Precip" value={d.precip?.toFixed(2)} unit="in" color={C.indigo}/>
        {d.gaugeHeight!=null&&<Pill icon={Droplets} label="Gauge Ht" value={d.gaugeHeight?.toFixed(2)} unit="ft" trendV={wm?.gaugeHeightTrend} color={C.purple}/>}
      </div>}

      {/* Solunar */}
      {sol&&d&&<Card>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
          <Moon size={16} style={{color:C.yellow}}/>
          <span style={{color:C.text,fontWeight:700}}>Solunar Periods — {fmtDate(d.date)}</span>
          <Badge color={sol.score==="Excellent"?C.green:sol.score==="Very Good"?C.teal:C.yellow}>{sol.score}</Badge>
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:10}}>
          {sol.major.map(m=>(
            <div key={m.label} style={{background:C.yellow+"15",border:`1px solid ${C.yellow}33`,borderRadius:8,padding:"10px 16px"}}>
              <div style={{color:C.yellow,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>⬛ Major — {m.label}</div>
              <div style={{color:C.text,fontSize:20,fontWeight:800}}>{m.time}</div>
            </div>
          ))}
          {sol.minor.map(m=>(
            <div key={m.label} style={{background:C.textMut+"22",border:`1px solid ${C.border}`,borderRadius:8,padding:"10px 16px"}}>
              <div style={{color:C.textSec,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>◻ Minor — {m.label}</div>
              <div style={{color:C.text,fontSize:20,fontWeight:800}}>{m.time}</div>
            </div>
          ))}
        </div>
      </Card>}

      {/* This week's daily timeline */}
      {weekSeq&&<Card>
        <div style={{color:C.text,fontWeight:700,fontSize:15,marginBottom:12}}>This Week — Daily Story</div>
        <WeekTimeline days={days} events={weekSeq.events} location={location} onDayClick={d=>setDetailDay(d)}/>
        {detailDay&&<DayDetailPanel day={detailDay} location={location} onClose={()=>setDetailDay(null)}/>}
      </Card>}

      {/* Summary row */}
      {wm&&<div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        {[
          {label:"BARO TREND",val:<div style={{display:"flex",alignItems:"center",gap:6}}>{wm.baroTrend>0.5?<ArrowUp size={18} style={{color:C.orange}}/>:wm.baroTrend<-0.5?<ArrowDown size={18} style={{color:C.accent}}/>:<Minus size={18} style={{color:C.textMut}}/>}<span style={{color:C.text,fontSize:18,fontWeight:700}}>{baroLabel(wm.baroTrend)}</span></div>},
          {label:"DRY STREAK",val:<><span style={{color:C.text,fontSize:24,fontWeight:800}}>{wm.dryStreakDays}</span><span style={{color:C.textSec,fontSize:13}}> days</span></>},
          {label:"WEEK RAIN",val:<><span style={{color:C.text,fontSize:24,fontWeight:800}}>{wm.totalPrecip?.toFixed(2)}</span><span style={{color:C.textSec,fontSize:13}}> in</span></>},
          {label:"AVG WATER",val:<><span style={{color:C.text,fontSize:24,fontWeight:800}}>{wm.avgWaterTemp?.toFixed(1)??'—'}</span><span style={{color:C.textSec,fontSize:13}}> °F</span></>},
        ].map(s=>(
          <Card key={s.label} style={{flex:1,minWidth:130}}>
            <div style={{color:C.textSec,fontSize:11,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>{s.label}</div>
            <div>{s.val}</div>
          </Card>
        ))}
      </div>}

      {/* Charts */}
      <Card>
        <div style={{color:C.text,fontWeight:700,marginBottom:16,fontSize:15}}>7-Day Trend Charts</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
          {[
            {key:"Wind",label:"Wind Speed (mph)",color:C.accent},
            {key:"Tide",label:"Tide Height (ft)",color:C.teal},
            {key:"Baro",label:"Pressure offset (mb from 1000)",color:C.green},
            {key:"WTemp",label:"Water Temp (°F)",color:C.orange},
            {key:"ATemp",label:"Air Temp (°F)",color:C.yellow},
            {key:"Gauge",label:"Gauge Height (ft)",color:C.purple},
          ].map(({key,label,color})=>(
            <div key={key}>
              <div style={{color:C.textSec,fontSize:11,marginBottom:6}}>{label}</div>
              <ResponsiveContainer width="100%" height={90}>
                <AreaChart data={chartData} margin={{top:4,right:4,left:-24,bottom:0}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
                  <XAxis dataKey="date" tick={{fontSize:9,fill:C.textMut}}/>
                  <YAxis tick={{fontSize:9,fill:C.textMut}}/>
                  <Tooltip contentStyle={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,fontSize:11}}/>
                  <Area type="monotone" dataKey={key} stroke={color} fill={color+"22"} strokeWidth={2} dot={false} connectNulls/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── PATTERN MATCHER ──────────────────────────────────────────────────────────
function PatternMatcher({location,journalEntries,weights,setWeights}) {
  const [tStart,setTStart]=useState(addDays(todayISO(),-6));
  const [tEnd,setTEnd]=useState(todayISO());
  const [yearsBack,setYearsBack]=useState(5);
  const [running,setRunning]=useState(false);
  const [pct,setPct]=useState(0);
  const [pLabel,setPLabel]=useState("");
  const [matches,setMatches]=useState([]);
  const [targetDays,setTargetDays]=useState(null);
  const [targetSeq,setTargetSeq]=useState(null);
  const [detailDay,setDetailDay]=useState(null);
  const [showWeights,setShowWeights]=useState(false);
  const [expandedIdx,setExpandedIdx]=useState(null);
  const [loadingTarget,setLoadingTarget]=useState(false);

  // Auto-apply the bay-specific preset whenever the location changes
  useEffect(()=>{
    const preset = getBayPreset(location?.id);
    if(preset){ const {label,desc,...w}=preset; setWeights(w); }
  },[location?.id]);

  const bayPreset = getBayPreset(location?.id);

  async function loadTarget(){
    setLoadingTarget(true);
    const d=await fetchRangeData(location,tStart,tEnd,{observedWind:true});
    setTargetDays(d);
    setTargetSeq(getWeekSequences(d));
    setLoadingTarget(false);
  }

  async function runSearch(){
    if(!targetSeq) return;
    setRunning(true); setPct(0); setMatches([]);
    const r=await findPatternMatches(location,targetSeq,yearsBack,weights,(p,l)=>{setPct(p);setPLabel(l);});
    setMatches(r); setRunning(false);
  }

  // Updated weight labels — reflect sequence meaning, not averages
  const WL={
    windSpeed:"Daily Wind Speed (sequence)",
    windTrend:"Cold Front / Wind Shift Timing",
    tideHeight:"Daily Tide Height (sequence)",
    tideRange:"Daily Tide Range (sequence)",
    precipitation:"Daily Precipitation (sequence)",
    dryStreak:"Rain Event Timing",
    waterTemp:"Daily Water Temp (sequence)",
    airTemp:"Daily Air Temp / Front Magnitude",
    baroPressure:"Daily Baro Pressure (sequence)",
    baroTrend:"Pressure Curve Shape (drop → rise)",
    moonPhase:"Moon Phase (sequence)",
    gaugeHeight:"Daily Gauge Height (sequence)",
    tideTiming:"Tide Timing (flood morning vs. afternoon)",
    salinity:"Salinity (PSU — NOAA measured)",
    sst:"Sea Surface Temperature (Open-Meteo Marine)",
  };

  const WL_DESC={
    windSpeed:"How closely daily wind speeds match day-by-day",
    windTrend:"Whether both weeks had a front hit on the same day of the week, and how strong it was",
    tideHeight:"How closely daily tide heights track each other",
    tideRange:"How closely daily high-to-low tide swings compare",
    precipitation:"How closely daily rainfall amounts match",
    dryStreak:"Whether rain fell on the same days of the week",
    waterTemp:"How closely daily water temperatures track",
    airTemp:"How closely daily air temps track, including cold front magnitude",
    baroPressure:"How closely daily barometric pressure values match",
    baroTrend:"Whether the pressure dropped then rose on similar days (front passage shape)",
    moonPhase:"How closely the lunar cycle position matches across the week",
    gaugeHeight:"How closely river/gauge height readings track day by day",
    tideTiming:"Whether the flood tide hits in the morning vs. afternoon on the same days of the week",
    salinity:"How closely daily salinity (PSU) tracks — heavily weighted for Baffin/Laguna Madre where hypersaline conditions concentrate fish",
    sst:"How closely Gulf sea surface temperature tracks day-by-day — provides thermal context beyond the NOAA point gauge",
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div>
        <h2 style={{color:C.text,fontSize:22,fontWeight:800,margin:0}}>Pattern Matcher</h2>
        <p style={{color:C.textSec,fontSize:13,margin:"4px 0 0"}}>
          Matches the <strong style={{color:C.accent}}>daily sequence</strong> of conditions day-by-day — not weekly averages.
          A cold front on Day 3 matches other historical weeks where a front hit Day 3.
        </p>
      </div>

      {/* Step 1: Date range */}
      <Card>
        <div style={{color:C.text,fontWeight:700,marginBottom:14}}>1. Select Target Date Range</div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end"}}>
          {[["FROM",tStart,setTStart],["TO",tEnd,setTEnd]].map(([lbl,val,set])=>(
            <div key={lbl}>
              <label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>{lbl}</label>
              <input type="date" value={val} onChange={e=>set(e.target.value)} style={inputStyle}/>
            </div>
          ))}
          <button onClick={loadTarget} disabled={loadingTarget} style={btnStyle(C.accent)}>
            {loadingTarget?<Loader size={14}/>:<RefreshCw size={14}/>} Load Daily Conditions
          </button>
        </div>

        {/* Target week timeline */}
        {targetDays&&targetSeq&&(
          <div style={{marginTop:16}}>
            <div style={{color:C.textSec,fontSize:11,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:10}}>
              Target Week — Daily Story
            </div>
            <WeekTimeline days={targetDays} events={targetSeq.events} location={location} onDayClick={d=>setDetailDay(d)}/>
          </div>
        )}
        {!targetDays&&(
          <p style={{color:C.textMut,fontSize:12,marginTop:10}}>
            Select a date range above and click Load to see the daily conditions the matcher will look for.
          </p>
        )}
      </Card>

      {/* Step 2: Weights */}
      <Card>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
          <button onClick={()=>setShowWeights(!showWeights)} style={{background:"none",border:"none",color:C.text,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:8,fontSize:15,padding:0,flex:1,textAlign:"left"}}>
            <span>2. Adjust Match Weights</span>
            {showWeights?<ChevronDown size={16}/>:<ChevronRight size={16}/>}
          </button>
          {bayPreset&&(
            <button onClick={()=>{const {label,desc,...w}=bayPreset;setWeights(w);}}
              style={{fontSize:11,padding:"4px 10px",borderRadius:6,border:`1px solid ${C.accent}`,background:"transparent",color:C.accent,cursor:"pointer",whiteSpace:"nowrap",fontWeight:600}}>
              ↺ Reset to {bayPreset.label} Defaults
            </button>
          )}
        </div>
        {bayPreset&&(
          <div style={{marginTop:8,padding:"7px 10px",borderRadius:6,background:"rgba(56,189,248,0.07)",border:`1px solid rgba(56,189,248,0.18)`,display:"flex",flexDirection:"column",gap:2}}>
            <span style={{color:C.accent,fontSize:12,fontWeight:700}}>📍 {bayPreset.label} preset active</span>
            <span style={{color:C.textMut,fontSize:11}}>{bayPreset.desc}</span>
          </div>
        )}
        <p style={{color:C.textMut,fontSize:12,marginTop:6}}>
          Each slider controls how much that metric's day-by-day pattern influences the match score — not averages.
        </p>
        {showWeights&&<div style={{marginTop:14,display:"flex",flexDirection:"column",gap:12}}>
          {Object.entries(weights).map(([k,v])=>(
            <div key={k}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:3}}>
                <div>
                  <div style={{color:C.text,fontSize:13,fontWeight:600}}>{WL[k]||k}</div>
                  <div style={{color:C.textMut,fontSize:11}}>{WL_DESC[k]||""}</div>
                </div>
                <span style={{color:C.accent,fontSize:13,fontWeight:800,minWidth:24,textAlign:"right"}}>{v}</span>
              </div>
              <input type="range" min={0} max={30} value={v}
                onChange={e=>setWeights(w=>({...w,[k]:Number(e.target.value)}))}
                style={{width:"100%",accentColor:C.accent}}/>
            </div>
          ))}
        </div>}
      </Card>

      {/* Step 3: Search */}
      <Card>
        <div style={{color:C.text,fontWeight:700,marginBottom:14}}>3. Search Historical Data</div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end"}}>
          <div>
            <label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>YEARS BACK</label>
            <select value={yearsBack} onChange={e=>setYearsBack(Number(e.target.value))} style={inputStyle}>
              {[1,2,3,5,7,10].map(y=><option key={y} value={y}>{y} year{y>1?"s":""}</option>)}
            </select>
          </div>
          <button onClick={runSearch} disabled={running||!targetSeq}
            style={{...btnStyle(C.teal),opacity:running||!targetSeq?0.5:1,cursor:running||!targetSeq?"not-allowed":"pointer"}}>
            {running?<Loader size={16}/>:<Search size={16}/>}
            {running?`Scanning… ${pct}%`:"Find Pattern Matches"}
          </button>
        </div>
        {running&&<div style={{marginTop:14}}>
          <div style={{background:C.bg,borderRadius:6,height:8,overflow:"hidden"}}>
            <div style={{background:C.teal,width:`${pct}%`,height:"100%",borderRadius:6,transition:"width 0.3s"}}/>
          </div>
          <div style={{color:C.textMut,fontSize:11,marginTop:6}}>{pLabel}</div>
        </div>}
        {!targetSeq&&<p style={{color:C.textMut,fontSize:12,marginTop:10}}>⚠ Load a target date range first (Step 1)</p>}
      </Card>

      {/* Results */}
      {matches.length>0&&(
        <div>
          <div style={{color:C.text,fontWeight:700,fontSize:16,marginBottom:4}}>Top {matches.length} Historical Pattern Matches</div>
          <div style={{color:C.textSec,fontSize:12,marginBottom:14}}>
            Ranked by how closely each historical week's daily sequence mirrors your target — day by day, event by event.
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {matches.map((m,i)=>{
              const jw=journalEntries.filter(e=>e.date>=m.startDate&&e.date<=m.endDate);
              const exp=expandedIdx===i;
              const sc=m.score>=85?C.green:m.score>=70?C.teal:m.score>=55?C.yellow:C.orange;
              const ev=m.seq?.events||{};
              return (
                <Card key={m.startDate} style={{border:`1px solid ${sc}44`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",cursor:"pointer"}} onClick={()=>setExpandedIdx(exp?null:i)} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();(()=>setExpandedIdx(exp?null:i))();}}}>
                    <div style={{display:"flex",alignItems:"flex-start",gap:12,flex:1}}>
                      {/* Score badge */}
                      <div style={{width:54,height:54,borderRadius:10,background:sc+"22",border:`2px solid ${sc}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                        <div style={{color:sc,fontSize:19,fontWeight:800,lineHeight:1}}>{m.score}</div>
                        <div style={{color:sc,fontSize:9,textTransform:"uppercase"}}>match</div>
                      </div>
                      <div style={{flex:1}}>
                        <div style={{color:C.text,fontWeight:700,fontSize:15}}>{fmtDate(m.startDate)} — {fmtDate(m.endDate)}</div>
                        {/* Inline event summary */}
                        <div style={{display:"flex",gap:6,marginTop:5,flexWrap:"wrap"}}>
                          {ev.hasFront&&<Badge color={C.accent}>❄️ Front Day {ev.frontDay+1} (−{ev.frontMagnitude?.toFixed(0)}°F)</Badge>}
                          {ev.rainDays?.length>0&&<Badge color={C.indigo}>🌧️ Rain Day{ev.rainDays.length>1?"s":""} {ev.rainDays.map(d=>d+1).join(",")}</Badge>}
                          {ev.hasFrontBaro&&<Badge color={C.green}>📉 Baro drop D{ev.baroDropDay+1}{ev.baroRiseDay>-1?` → rise D${ev.baroRiseDay+1}`:""}</Badge>}
                          {jw.length>0&&<Badge color={C.yellow}>📔 {jw.length} journal {jw.length===1?"entry":"entries"}</Badge>}
                          {!ev.hasFront&&!ev.rainDays?.length&&<Badge color={C.textMut}>Calm / stable week</Badge>}
                        </div>
                      </div>
                    </div>
                    {exp?<ChevronDown size={18} style={{color:C.textSec,flexShrink:0,marginTop:4}}/>:<ChevronRight size={18} style={{color:C.textSec,flexShrink:0,marginTop:4}}/>}
                  </div>

                  {exp&&(
                    <div style={{marginTop:16,borderTop:`1px solid ${C.border}`,paddingTop:16,display:"flex",flexDirection:"column",gap:14}}>
                      {/* Daily timeline for this match */}
                      <div>
                        <div style={{color:C.textSec,fontSize:11,textTransform:"uppercase",marginBottom:8}}>Daily Sequence</div>
                        <WeekTimeline days={m.days} events={ev} compact={true} location={location} onDayClick={d=>setDetailDay(d)}/>
                      </div>

                      {/* Comparison with target */}
                      {targetDays&&(
                        <div>
                          <div style={{color:C.textSec,fontSize:11,textTransform:"uppercase",marginBottom:8}}>Your Target Week (for comparison)</div>
                          <WeekTimeline days={targetDays} events={targetSeq?.events} compact={true} location={location} onDayClick={d=>setDetailDay(d)}/>
                        </div>
                      )}

                      {/* Journal entries */}
                      {jw.length>0&&(
                        <div>
                          <div style={{color:C.yellow,fontWeight:700,fontSize:13,marginBottom:8}}>📔 Journal entries this week:</div>
                          {jw.map(e=>(
                            <div key={e.id} style={{background:C.bg,borderRadius:8,padding:"10px 12px",marginBottom:6}}>
                              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                                <span style={{color:C.text,fontWeight:600}}>{fmtDate(e.date)} — {e.spot||"No spot"}</span>
                                <StarRating value={e.rating||0}/>
                              </div>
                              {e.catch?.length>0&&<div style={{color:C.teal,fontSize:13,marginTop:4}}>{e.catch.map(c=>`${c.count}× ${c.species}`).join(", ")}</div>}
                              {e.lures?.length>0&&<div style={{color:C.textSec,fontSize:12,marginTop:2}}>🎣 {e.lures.join(", ")}</div>}
                              {e.notes&&<div style={{color:C.textSec,fontSize:12,marginTop:4,lineHeight:1.5}}>{e.notes}</div>}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      )}
      {detailDay&&<DayDetailPanel day={detailDay} location={location} onClose={()=>setDetailDay(null)}/>}
    </div>
  );
}

// ─── JOURNAL ──────────────────────────────────────────────────────────────────
const CLARITY=["clear","lightly stained","stained","muddy"];
const ACTIVITY=["none","low","medium","high","very high"];
const SPECIES=["Speckled Trout","Redfish","Flounder","Black Drum","Sheepshead","Jack Crevalle","Spanish Mackerel","Other"];
const allLocs=REGIONS.flatMap(r=>r.locations);

function EntryForm({onSave,onCancel,initial={}}) {
  const [date,setDate]=useState(initial.date||todayISO());
  const [spot,setSpot]=useState(initial.spot||"");
  const [locId,setLocId]=useState(initial.locationId||"corpus-christi");
  const [rating,setRating]=useState(initial.rating||3);
  const [notes,setNotes]=useState(initial.notes||"");
  const [waterClarity,setWaterClarity]=useState(initial.waterClarity||"stained");
  const [baitActivity,setBaitActivity]=useState(initial.baitActivity||"medium");
  const [lures,setLures]=useState((initial.lures||[]).join(", "));
  const [wadeDepth,setWadeDepth]=useState(initial.wadeDepth||"");
  const [catchItems,setCatchItems]=useState((initial.catch||[]).map(c=>({...c,time:c.time?fmt24to12(c.time):""})));
  const [conditions,setConditions]=useState(initial.conditions||null);
  const [loadingCond,setLoadingCond]=useState(false);
  // ── New timing fields ──────────────────────────────────────────────────────
  const [tripStart,setTripStart]=useState(initial.tripStart?fmt24to12(initial.tripStart):"");
  const [tripEnd,setTripEnd]=useState(initial.tripEnd?fmt24to12(initial.tripEnd):"");
  const [bestBiteStart,setBestBiteStart]=useState(initial.bestBiteStart?fmt24to12(initial.bestBiteStart):"");
  const [bestBiteEnd,setBestBiteEnd]=useState(initial.bestBiteEnd?fmt24to12(initial.bestBiteEnd):"");

  async function autoFetch(){
    setLoadingCond(true);
    const loc=LOCATION_MAP[locId];
    const d=(await fetchRangeData(loc,date,date))[0];
    if(d) setConditions({windSpeed:d.windSpeed,windDir:d.windDir,tideAvg:d.tideAvg,tideRange:d.tideRange,waterTemp:d.waterTemp,airTemp:d.airTemp,baroPressure:d.baroPressure,precip:d.precip,moonPhase:d.moon.phase,moonName:d.moon.name,gaugeHeight:d.gaugeHeight});
    setLoadingCond(false);
  }

  function handleSave(){
    // Normalize all time fields before saving
    const ts=normalizeTime(tripStart)||null;
    const te=normalizeTime(tripEnd)||null;
    const bbs=normalizeTime(bestBiteStart)||null;
    const bbe=normalizeTime(bestBiteEnd)||null;
    const savedCatch=catchItems.map(c=>({...c,time:normalizeTime(c.time||"")||""}));
    onSave({id:initial.id||uid(),date,spot,locationId:locId,rating,notes,waterClarity,baitActivity,
      lures:lures.split(",").map(l=>l.trim()).filter(Boolean),wadeDepth,catch:savedCatch,conditions,
      tripStart:ts,tripEnd:te,bestBiteStart:bbs,bestBiteEnd:bbe});
  }

  // Live solunar preview for the best bite window
  const biteStartSol=useMemo(()=>getSolunarPeriodAtTime(date,normalizeTime(bestBiteStart)),[date,bestBiteStart]);
  const biteEndSol  =useMemo(()=>getSolunarPeriodAtTime(date,normalizeTime(bestBiteEnd)),[date,bestBiteEnd]);
  const solPreview=useMemo(()=>{
    if(!bestBiteStart&&!bestBiteEnd) return null;
    const p=biteStartSol||biteEndSol;
    if(!p) return null;
    const c=p.type==='major'?C.yellow:p.type==='minor'?C.purple:C.textMut;
    const icon=p.type==='major'?'★':p.type==='minor'?'◦':'·';
    if(p.type==='inactive'){
      return <span style={{color:C.textMut,fontSize:11}}>Between solunar periods · {p.nearestMin} min from {p.nearestLabel}</span>;
    }
    return <span style={{background:c+'18',border:`1px solid ${c}44`,color:c,borderRadius:6,padding:'2px 8px',fontSize:11,fontWeight:600}}>{icon} {p.label} (solunar)</span>;
  },[biteStartSol,biteEndSol,bestBiteStart,bestBiteEnd]);

  const timeInp={...inputStyle,width:"auto"};

  return (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <h3 style={{color:C.text,margin:0,fontWeight:800}}>{initial.id?"Edit Entry":"New Journal Entry"}</h3>
        <button onClick={onCancel} style={{background:"none",border:"none",color:C.textSec,cursor:"pointer"}}><X size={20}/></button>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <div><label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>DATE</label><input type="date" value={date} onChange={e=>setDate(e.target.value)} style={inputStyle}/></div>
        <div><label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>BAY</label>
          <select value={locId} onChange={e=>setLocId(e.target.value)} style={inputStyle}>
            {allLocs.map(l=><option key={l.id} value={l.id}>{l.shortName}</option>)}
          </select>
        </div>
      </div>

      <div><label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>SPOT / AREA</label>
        <input value={spot} onChange={e=>setSpot(e.target.value)} placeholder="e.g. North King Ranch shoreline, grass edge..." style={inputStyle}/></div>

      {/* ── Bite Timing ────────────────────────────────────────────────────── */}
      <div style={{background:C.bg,borderRadius:10,padding:"14px 14px",border:`1px solid ${C.border}`}}>
        <div style={{color:C.yellow,fontWeight:700,fontSize:13,marginBottom:12}}>⏱ Trip & Bite Timing</div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:12}}>
          <div>
            <label style={{color:C.textSec,fontSize:10,display:"block",marginBottom:4,textTransform:"uppercase"}}>Trip Start</label>
            <input type="text" placeholder="6:30 AM" value={tripStart} onChange={e=>setTripStart(e.target.value)} onBlur={e=>setTripStart(normalizeTime(e.target.value))} style={{...timeInp,width:90}}/>
          </div>
          <div>
            <label style={{color:C.textSec,fontSize:10,display:"block",marginBottom:4,textTransform:"uppercase"}}>Trip End</label>
            <input type="text" placeholder="2:00 PM" value={tripEnd} onChange={e=>setTripEnd(e.target.value)} onBlur={e=>setTripEnd(normalizeTime(e.target.value))} style={{...timeInp,width:90}}/>
          </div>
        </div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end"}}>
          <div>
            <label style={{color:C.teal,fontSize:10,display:"block",marginBottom:4,textTransform:"uppercase",fontWeight:700}}>🔥 Best Bite — From</label>
            <input type="text" placeholder="6:30 AM" value={bestBiteStart} onChange={e=>setBestBiteStart(e.target.value)} onBlur={e=>setBestBiteStart(normalizeTime(e.target.value))} style={{...timeInp,width:90,border:`1px solid ${C.teal}66`}}/>
          </div>
          <div>
            <label style={{color:C.teal,fontSize:10,display:"block",marginBottom:4,textTransform:"uppercase",fontWeight:700}}>Best Bite — To</label>
            <input type="text" placeholder="8:00 AM" value={bestBiteEnd} onChange={e=>setBestBiteEnd(e.target.value)} onBlur={e=>setBestBiteEnd(normalizeTime(e.target.value))} style={{...timeInp,width:90,border:`1px solid ${C.teal}66`}}/>
          </div>
          {solPreview&&<div style={{display:"flex",alignItems:"flex-end",paddingBottom:2}}>{solPreview}</div>}
        </div>
        {(bestBiteStart||bestBiteEnd)&&<div style={{color:C.textMut,fontSize:11,marginTop:8}}>
          Solunar periods update automatically as you enter times.
        </div>}
      </div>

      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <button onClick={autoFetch} disabled={loadingCond} style={btnStyle(C.accent)}>
          {loadingCond?<Loader size={13}/>:<RefreshCw size={13}/>} Auto-Fetch Conditions
        </button>
        {conditions&&<CheckCircle size={18} style={{color:C.green}}/>}
      </div>
      {conditions&&<div style={{display:"flex",flexWrap:"wrap",gap:6}}>
        {conditions.windSpeed&&<Badge color={C.accent}>Wind {conditions.windSpeed?.toFixed(1)} mph {conditions.windDir}</Badge>}
        {conditions.tideAvg&&<Badge color={C.teal}>Tide {conditions.tideAvg?.toFixed(2)} ft</Badge>}
        {conditions.waterTemp&&<Badge color={C.orange}>Water {conditions.waterTemp?.toFixed(1)}°F</Badge>}
        {conditions.airTemp&&<Badge color={C.yellow}>Air {conditions.airTemp?.toFixed(1)}°F</Badge>}
        {conditions.baroPressure&&<Badge color={C.green}>Baro {conditions.baroPressure?.toFixed(0)} mb</Badge>}
        {conditions.precip!=null&&<Badge color={C.indigo}>Rain {conditions.precip?.toFixed(2)}"</Badge>}
        {conditions.moonName&&<Badge>{conditions.moonName}</Badge>}
        {conditions.gaugeHeight&&<Badge color={C.purple}>Gauge {conditions.gaugeHeight?.toFixed(1)} ft</Badge>}
      </div>}

      {/* ── Catch log ──────────────────────────────────────────────────────── */}
      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <label style={{color:C.textSec,fontSize:11}}>CATCH LOG <span style={{color:C.textMut,fontWeight:400}}>(species · # · avg" · best" · time of catch)</span></label>
          <button onClick={()=>setCatchItems([...catchItems,{species:"Speckled Trout",count:1,avgLength:18,biggest:20,time:""}])}
            style={{background:C.green+"22",border:`1px solid ${C.green}44`,color:C.green,borderRadius:6,padding:"4px 10px",cursor:"pointer",fontSize:12,display:"flex",alignItems:"center",gap:4}}>
            <Plus size={12}/> Add
          </button>
        </div>
        {catchItems.map((c,i)=>{
          const catchSol=getSolunarPeriodAtTime(date,normalizeTime(c.time||''));
          return (
            <div key={i} style={{marginBottom:10,padding:"10px 12px",background:C.bg,borderRadius:8,border:`1px solid ${C.border}`}}>
              <div style={{display:"flex",gap:8,marginBottom:6,alignItems:"flex-end",flexWrap:"wrap"}}>
                <div style={{flex:2,minWidth:120}}>
                  <label style={{color:C.textMut,fontSize:9,display:"block",marginBottom:3,textTransform:"uppercase"}}>Species</label>
                  <select value={c.species} onChange={e=>{const u=[...catchItems];u[i]={...u[i],species:e.target.value};setCatchItems(u);}} style={{...inputStyle,width:"100%"}}>
                    {SPECIES.map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <div style={{flex:"none"}}>
                  <label style={{color:C.textMut,fontSize:9,display:"block",marginBottom:3,textTransform:"uppercase"}}># Caught</label>
                  <input type="number" value={c.count} onChange={e=>{const u=[...catchItems];u[i]={...u[i],count:Number(e.target.value)};setCatchItems(u);}} placeholder="0" style={{...inputStyle,width:68}}/>
                </div>
                <div style={{flex:"none"}}>
                  <label style={{color:C.textMut,fontSize:9,display:"block",marginBottom:3,textTransform:"uppercase"}}>Avg Length ″</label>
                  <input type="number" value={c.avgLength} onChange={e=>{const u=[...catchItems];u[i]={...u[i],avgLength:Number(e.target.value)};setCatchItems(u);}} placeholder="18" style={{...inputStyle,width:80}}/>
                </div>
                <div style={{flex:"none"}}>
                  <label style={{color:C.textMut,fontSize:9,display:"block",marginBottom:3,textTransform:"uppercase"}}>Best Fish ″</label>
                  <input type="number" value={c.biggest} onChange={e=>{const u=[...catchItems];u[i]={...u[i],biggest:Number(e.target.value)};setCatchItems(u);}} placeholder="24" style={{...inputStyle,width:80}}/>
                </div>
                <button onClick={()=>setCatchItems(catchItems.filter((_,j)=>j!==i))} style={{background:"none",border:"none",color:C.red,cursor:"pointer",marginBottom:4}}><X size={16}/></button>
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                <div>
                  <label style={{color:C.textMut,fontSize:9,display:"block",marginBottom:3,textTransform:"uppercase"}}>Time of catch</label>
                  <input type="text" placeholder="7:45 AM" value={c.time||''} onChange={e=>{const u=[...catchItems];u[i]={...u[i],time:e.target.value};setCatchItems(u);}} onBlur={e=>{const t=normalizeTime(e.target.value);const u=[...catchItems];u[i]={...u[i],time:t};setCatchItems(u);}} style={{...timeInp,fontSize:13,width:90}}/>
                </div>
                {c.time&&catchSol&&(
                  <div style={{paddingTop:14}}>
                    {catchSol.type!=='inactive'
                      ?<span style={{background:(catchSol.type==='major'?C.yellow:C.purple)+'18',border:`1px solid ${(catchSol.type==='major'?C.yellow:C.purple)}44`,color:catchSol.type==='major'?C.yellow:C.purple,borderRadius:6,padding:'2px 8px',fontSize:11,fontWeight:600}}>
                        {catchSol.type==='major'?'★':'◦'} {catchSol.label}
                       </span>
                      :<span style={{color:C.textMut,fontSize:11}}>{catchSol.label} · {catchSol.nearestMin} min from {catchSol.nearestLabel}</span>
                    }
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div><label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>LURES / BAITS (comma separated)</label>
        <input value={lures} onChange={e=>setLures(e.target.value)} placeholder="Corky Devil bone, Gulp Shrimp natural, Top Dog Jr..." style={inputStyle}/></div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
        <div><label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>WATER CLARITY</label>
          <select value={waterClarity} onChange={e=>setWaterClarity(e.target.value)} style={inputStyle}>{CLARITY.map(c=><option key={c}>{c}</option>)}</select></div>
        <div><label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>BAIT ACTIVITY</label>
          <select value={baitActivity} onChange={e=>setBaitActivity(e.target.value)} style={inputStyle}>{ACTIVITY.map(a=><option key={a}>{a}</option>)}</select></div>
        <div><label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>WADE DEPTH</label>
          <input value={wadeDepth} onChange={e=>setWadeDepth(e.target.value)} placeholder="2-3ft" style={inputStyle}/></div>
      </div>

      <div><label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>TRIP RATING</label><StarRating value={rating} onChange={setRating}/></div>
      <div><label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>NOTES</label>
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={4}
          placeholder="Where exactly, what the fish were doing, water color, bait present, tides working, what worked/didn't..."
          style={{...inputStyle,resize:"vertical",fontFamily:"inherit"}}/></div>

      <div style={{display:"flex",gap:10}}>
        <button onClick={handleSave} style={btnStyle(C.teal)}>Save Entry</button>
        <button onClick={onCancel} style={{background:"none",border:`1px solid ${C.border}`,color:C.textSec,borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:14}}>Cancel</button>
      </div>
    </div>
  );
}

// ─── BITE PATTERN ANALYSIS ───────────────────────────────────────────────────
// Aggregates bite-timing data across all journal entries with time data,
// surfacing patterns like "72% of your best bites happened during major solunar periods."
function BitePatternAnalysis({entries}) {
  if(entries.length===0) return null;
  const timed=entries.filter(e=>e.bestBiteStart||e.catch?.some(c=>c.time));
  const untimed=entries.length-timed.length;

  // Classify each best-bite window against its solunar context
  const biteAnalysis=timed.map(e=>{
    const sol=e.bestBiteStart?getSolunarPeriodAtTime(e.date,e.bestBiteStart):null;
    const catchSols=(e.catch||[]).filter(c=>c.time).map(c=>getSolunarPeriodAtTime(e.date,c.time));
    const primarySol=sol||catchSols[0]||null;
    const [h]=((e.bestBiteStart||e.catch?.find(c=>c.time)?.time||'')).split(':').map(Number);
    return {sol:primarySol,hour:isNaN(h)?null:h,rating:e.rating||0};
  });

  const withSol=biteAnalysis.filter(b=>b.sol);
  const majorCount=withSol.filter(b=>b.sol.type==='major').length;
  const minorCount=withSol.filter(b=>b.sol.type==='minor').length;
  const inactiveCount=withSol.filter(b=>b.sol.type==='inactive').length;
  const majorPct=withSol.length?Math.round(majorCount/withSol.length*100):null;

  // Time-of-day distribution (2h buckets)
  const hourBuckets={'Early (4-6AM)':0,'Dawn (6-8AM)':0,'Morning (8-10AM)':0,'Mid-Day (10AM-12PM)':0,'Afternoon (12-3PM)':0,'Evening (3-6PM)':0};
  biteAnalysis.forEach(b=>{
    if(b.hour==null) return;
    if(b.hour>=4&&b.hour<6) hourBuckets['Early (4-6AM)']++;
    else if(b.hour>=6&&b.hour<8) hourBuckets['Dawn (6-8AM)']++;
    else if(b.hour>=8&&b.hour<10) hourBuckets['Morning (8-10AM)']++;
    else if(b.hour>=10&&b.hour<12) hourBuckets['Mid-Day (10AM-12PM)']++;
    else if(b.hour>=12&&b.hour<15) hourBuckets['Afternoon (12-3PM)']++;
    else if(b.hour>=15&&b.hour<18) hourBuckets['Evening (3-6PM)']++;
  });
  const maxBucket=Math.max(...Object.values(hourBuckets),1);
  const topTimeSlot=Object.entries(hourBuckets).sort((a,b)=>b[1]-a[1])[0];

  // Top-rated entries solunar breakdown
  const topEntries=biteAnalysis.filter(b=>b.rating>=4&&b.sol);
  const topMajorPct=topEntries.length?Math.round(topEntries.filter(b=>b.sol.type==='major').length/topEntries.length*100):null;

  return (
    <Card style={{border:`1px solid ${C.yellow}33`}}>
      <div style={{display:'flex',alignItems:'baseline',gap:12,marginBottom:14,flexWrap:'wrap'}}>
        <div style={{color:C.yellow,fontWeight:800,fontSize:15}}>📊 Your Bite Pattern</div>
        <div style={{color:C.textSec,fontSize:12}}>{entries.length} trips logged</div>
        {timed.length>0&&<div style={{color:C.teal,fontSize:12}}>{timed.length} with bite-time data</div>}
        {untimed>0&&timed.length>0&&<div style={{color:C.textMut,fontSize:12}}>{untimed} without times yet</div>}
      </div>
      {timed.length<2&&(
        <div style={{color:C.textMut,fontSize:13,fontStyle:'italic',marginBottom:10}}>
          Add best bite window or catch times to your trips to unlock solunar pattern analysis.
        </div>
      )}
      {timed.length>=2&&<div style={{display:'flex',gap:16,flexWrap:'wrap',marginBottom:16}}>
        {/* Solunar breakdown */}
        {withSol.length>0&&(
          <div style={{flex:1,minWidth:180}}>
            <div style={{color:C.textSec,fontSize:10,textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:8}}>Solunar Timing (best bite window)</div>
            <div style={{display:'flex',flexDirection:'column',gap:5}}>
              {[
                {label:'Major period',count:majorCount,color:C.yellow},
                {label:'Minor period',count:minorCount,color:C.purple},
                {label:'Between periods',count:inactiveCount,color:C.textMut},
              ].map(({label,count,color})=>(
                <div key={label} style={{display:'flex',alignItems:'center',gap:8}}>
                  <div style={{flex:1,background:C.bg,borderRadius:4,height:8,overflow:'hidden'}}>
                    <div style={{width:withSol.length?`${(count/withSol.length)*100}%`:'0%',background:color,height:'100%',borderRadius:4,transition:'width 0.4s'}}/>
                  </div>
                  <span style={{color,fontSize:11,minWidth:32,textAlign:'right',fontWeight:700}}>{count}</span>
                  <span style={{color:C.textMut,fontSize:11,minWidth:120}}>{label}</span>
                </div>
              ))}
            </div>
            {majorPct!=null&&<div style={{marginTop:8,color:C.yellow,fontSize:12}}>
              <b>{majorPct}%</b> of bites during a major solunar period
              {topMajorPct!=null&&topEntries.length>=2&&<span style={{color:C.textSec}}> · <b style={{color:C.green}}>{topMajorPct}%</b> for your 4–5★ trips</span>}
            </div>}
          </div>
        )}

        {/* Time-of-day bar chart */}
        <div style={{flex:1,minWidth:200}}>
          <div style={{color:C.textSec,fontSize:10,textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:8}}>Time of Day Distribution</div>
          <div style={{display:'flex',flexDirection:'column',gap:4}}>
            {Object.entries(hourBuckets).map(([label,count])=>(
              <div key={label} style={{display:'flex',alignItems:'center',gap:8}}>
                <div style={{flex:1,background:C.bg,borderRadius:4,height:8,overflow:'hidden'}}>
                  <div style={{width:`${(count/maxBucket)*100}%`,background:count===topTimeSlot[1]?C.teal:C.accent+'88',height:'100%',borderRadius:4}}/>
                </div>
                <span style={{color:count===topTimeSlot[1]?C.teal:C.textMut,fontSize:10,minWidth:24,textAlign:'right',fontWeight:count===topTimeSlot[1]?700:400}}>{count||''}</span>
                <span style={{color:count===topTimeSlot[1]?C.teal:C.textMut,fontSize:10,minWidth:160,fontWeight:count===topTimeSlot[1]?700:400}}>{label}</span>
              </div>
            ))}
          </div>
          {topTimeSlot[1]>0&&<div style={{marginTop:8,color:C.teal,fontSize:12}}>
            Most bites logged: <b>{topTimeSlot[0]}</b>
          </div>}
        </div>
      </div>}
      {timed.length>=2&&<div style={{color:C.textMut,fontSize:11,fontStyle:'italic'}}>
        Timing analysis from {timed.length} of {entries.length} trips{untimed>0?` · Add bite times to your other ${untimed} trip${untimed!==1?'s':''} to sharpen this`:''}
      </div>}
    </Card>
  );
}

function Journal({entries,onAdd,onEdit,onDelete}) {
  const [showCount,setShowCount]=useState(100); // render in pages so big journals open fast
  const [showForm,setShowForm]=useState(false);
  const [editEntry,setEditEntry]=useState(null);
  const [search,setSearch]=useState("");
  const [fRating,setFRating]=useState(0);
  const [fClarity,setFClarity]=useState("");
  const [fBay,setFBay]=useState("");
  const [fSpecies,setFSpecies]=useState("");
  const [expandedId,setExpandedId]=useState(null);
  const [showFilters,setShowFilters]=useState(false);

  const filtered=useMemo(()=>{
    return entries.filter(e=>{
      if(fRating&&e.rating<fRating) return false;
      if(fClarity&&e.waterClarity!==fClarity) return false;
      if(fBay&&e.locationId!==fBay) return false;
      if(fSpecies&&!e.catch?.some(c=>c.species===fSpecies)) return false;
      if(search){const q=search.toLowerCase();return(e.spot||"").toLowerCase().includes(q)||(e.notes||"").toLowerCase().includes(q)||(e.lures||[]).some(l=>l.toLowerCase().includes(q))||(e.catch||[]).some(c=>c.species.toLowerCase().includes(q));}
      return true;
    }).sort((a,b)=>b.date.localeCompare(a.date));
  },[entries,search,fRating,fClarity,fBay,fSpecies]);

  function handleSave(e){ if(editEntry) onEdit(e); else onAdd(e); setShowForm(false); setEditEntry(null); }

  if(showForm||editEntry) return <Card><EntryForm key={editEntry?.id||'new'} initial={editEntry||{}} onSave={handleSave} onCancel={()=>{setShowForm(false);setEditEntry(null);}}/></Card>;

  return (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h2 style={{color:C.text,fontSize:22,fontWeight:800,margin:0}}>Fishing Journal</h2>
          <p style={{color:C.textSec,fontSize:13,margin:"4px 0 0"}}>{entries.length} entries — {filtered.length} shown</p>
        </div>
        <button onClick={()=>setShowForm(true)} style={btnStyle(C.teal)}><Plus size={16}/> Log Trip</button>
      </div>

      <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        <div style={{position:"relative",flex:1,minWidth:200}}>
          <Search size={13} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:C.textMut}}/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search spots, lures, notes…"
            style={{...inputStyle,paddingLeft:32}}/>
        </div>
        <button onClick={()=>setShowFilters(!showFilters)}
          style={{background:showFilters?C.accent+"22":"none",border:`1px solid ${showFilters?C.accent:C.border}`,color:showFilters?C.accent:C.textSec,borderRadius:8,padding:"8px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:6,fontSize:13}}>
          <Filter size={13}/> Filters
        </button>
      </div>

      {showFilters&&<Card>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end"}}>
          {[
            ["MIN RATING",<select value={fRating} onChange={e=>setFRating(Number(e.target.value))} style={{...inputStyle,width:"auto"}}><option value={0}>Any</option>{[1,2,3,4,5].map(r=><option key={r} value={r}>{r}+ ⭐</option>)}</select>],
            ["BAY",<select value={fBay} onChange={e=>setFBay(e.target.value)} style={{...inputStyle,width:"auto"}}><option value="">All</option>{allLocs.map(l=><option key={l.id} value={l.id}>{l.shortName}</option>)}</select>],
            ["CLARITY",<select value={fClarity} onChange={e=>setFClarity(e.target.value)} style={{...inputStyle,width:"auto"}}><option value="">Any</option>{CLARITY.map(c=><option key={c}>{c}</option>)}</select>],
            ["SPECIES",<select value={fSpecies} onChange={e=>setFSpecies(e.target.value)} style={{...inputStyle,width:"auto"}}><option value="">Any</option>{SPECIES.map(s=><option key={s}>{s}</option>)}</select>],
          ].map(([lbl,sel])=>(
            <div key={lbl}><label style={{color:C.textSec,fontSize:10,display:"block",marginBottom:4}}>{lbl}</label>{sel}</div>
          ))}
          <button onClick={()=>{setFRating(0);setFClarity("");setFBay("");setFSpecies("");setSearch("");}}
            style={{background:"none",border:`1px solid ${C.border}`,color:C.textSec,borderRadius:6,padding:"7px 12px",cursor:"pointer",fontSize:12}}>Clear</button>
        </div>
      </Card>}

      <BitePatternAnalysis entries={entries}/>

      {filtered.length===0&&<Card style={{textAlign:"center",padding:48}}>
        <Fish size={40} style={{color:C.textMut,display:"block",margin:"0 auto 12px"}}/>
        <div style={{color:C.textSec}}>{entries.length===0?"No entries yet. Log your first trip!":"No entries match your filters."}</div>
      </Card>}

      {filtered.slice(0,showCount).map(e=>{
        const exp=expandedId===e.id;
        const locName=LOCATION_MAP[e.locationId]?.shortName||e.locationId||"";
        return (
          <Card key={e.id}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",cursor:"pointer"}} onClick={()=>setExpandedId(exp?null:e.id)} role="button" tabIndex={0} onKeyDown={ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();setExpandedId(exp?null:e.id);}}}>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4,flexWrap:"wrap"}}>
                  <span style={{color:C.text,fontWeight:800,fontSize:16}}>{fmtDate(e.date)}</span>
                  {locName&&<Badge color={C.accent}>{locName}</Badge>}
                  <StarRating value={e.rating||0}/>
                </div>
                {e.spot&&<div style={{color:C.textSec,fontSize:13,marginBottom:6}}>📍 {e.spot}</div>}
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {e.catch?.map(c=><Badge key={c.species} color={C.teal}>🐟 {c.count}× {c.species}{c.biggest?` (best ${c.biggest}")`:""}</Badge>)}
                  {e.waterClarity&&<Badge color={C.textMut}>{e.waterClarity}</Badge>}
                  {e.conditions?.windSpeed&&<Badge color={C.accent}>{e.conditions.windSpeed?.toFixed(0)} mph {e.conditions.windDir}</Badge>}
                  {e.conditions?.waterTemp&&<Badge color={C.orange}>{e.conditions.waterTemp?.toFixed(0)}°F water</Badge>}
                  {(e.bestBiteStart||e.bestBiteEnd)&&<Badge color={C.yellow}>🔥 {e.bestBiteStart?fmt24to12(e.bestBiteStart):'?'}{e.bestBiteEnd?'–'+fmt24to12(e.bestBiteEnd):''}</Badge>}
                  {e.tripStart&&<Badge color={C.textMut}>⏱ {fmt24to12(e.tripStart)}{e.tripEnd?'–'+fmt24to12(e.tripEnd):''}</Badge>}
                </div>
              </div>
              {exp?<ChevronDown size={16} style={{color:C.textSec,flexShrink:0}}/>:<ChevronRight size={16} style={{color:C.textSec,flexShrink:0}}/>}
            </div>
            {exp&&(()=>{
              // Pre-compute solunar analysis for this entry's timing fields
              const biteStartSol=getSolunarPeriodAtTime(e.date,e.bestBiteStart);
              const moon=getMoonInfo(e.date);
              const sol=getSolunarTimes(e.date);
              const SolBadge=({p})=>{ if(!p) return null; const c=p.type==='major'?C.yellow:p.type==='minor'?C.purple:C.textMut; const icon=p.type==='major'?'★':p.type==='minor'?'◦':'·'; return p.type==='inactive'?<span style={{color:C.textMut,fontSize:11}}>Between periods · {p.nearestMin} min from {p.nearestLabel}</span>:<span style={{background:c+'18',border:`1px solid ${c}44`,color:c,borderRadius:6,padding:'2px 8px',fontSize:11,fontWeight:600}}>{icon} {p.label}</span>; };
              return (
              <div style={{marginTop:14,borderTop:`1px solid ${C.border}`,paddingTop:14,display:"flex",flexDirection:"column",gap:14}}>

                {/* ── Bite Timing Analysis ─────────────────────────────────── */}
                {(e.tripStart||e.bestBiteStart||e.catch?.some(c=>c.time))&&(
                  <div style={{background:C.yellow+'0c',border:`1px solid ${C.yellow}33`,borderRadius:10,padding:'12px 14px'}}>
                    <div style={{color:C.yellow,fontWeight:700,fontSize:12,textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:10}}>⏱ Bite Timing Analysis</div>

                    {/* Moon + solunar for the day */}
                    <div style={{display:'flex',gap:12,flexWrap:'wrap',marginBottom:10,fontSize:12}}>
                      <span style={{color:C.textSec}}>{moon.emoji} {moon.name} · {moon.illumination}% lit</span>
                      {sol.major.map(p=><span key={p.label} style={{color:C.yellow}}>★ {p.label}: <b>{p.time}</b></span>)}
                      {sol.minor.map(p=><span key={p.label} style={{color:C.purple}}>◦ {p.label}: {p.time}</span>)}
                    </div>

                    {/* Trip window */}
                    {e.tripStart&&<div style={{display:'flex',gap:8,alignItems:'center',marginBottom:8,fontSize:13}}>
                      <span style={{color:C.textMut,fontSize:10,textTransform:'uppercase',minWidth:90}}>Trip Window</span>
                      <span style={{color:C.text}}>{fmt24to12(e.tripStart)}{e.tripEnd?' – '+fmt24to12(e.tripEnd):''}</span>
                    </div>}

                    {/* Best bite window */}
                    {(e.bestBiteStart||e.bestBiteEnd)&&(
                      <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:8,fontSize:13,flexWrap:'wrap'}}>
                        <span style={{color:C.textMut,fontSize:10,textTransform:'uppercase',minWidth:90}}>Best Bite</span>
                        <span style={{color:C.teal,fontWeight:700}}>
                          {e.bestBiteStart?fmt24to12(e.bestBiteStart):''}
                          {e.bestBiteEnd?' – '+fmt24to12(e.bestBiteEnd):''}
                        </span>
                        {biteStartSol&&<SolBadge p={biteStartSol}/>}
                      </div>
                    )}

                    {/* Catch time annotations */}
                    {e.catch?.filter(c=>c.time).map((c,i)=>{
                      const sp=getSolunarPeriodAtTime(e.date,c.time);
                      return (
                        <div key={i} style={{display:'flex',gap:8,alignItems:'center',marginBottom:6,fontSize:13,flexWrap:'wrap'}}>
                          <span style={{color:C.textMut,fontSize:10,textTransform:'uppercase',minWidth:90}}>{c.species}</span>
                          <span style={{color:C.text}}>{c.count>1?`${c.count}× `:''}{c.biggest?`best ${c.biggest}" `:''}@ {fmt24to12(c.time)}</span>
                          {sp&&<SolBadge p={sp}/>}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* ── Standard fields ──────────────────────────────────────── */}
                {e.lures?.length>0&&<div><span style={{color:C.textSec,fontSize:11}}>LURES: </span><span style={{color:C.text,fontSize:13}}>{e.lures.join(", ")}</span></div>}
                {e.wadeDepth&&<div><span style={{color:C.textSec,fontSize:11}}>WADE DEPTH: </span><span style={{color:C.text,fontSize:13}}>{e.wadeDepth}</span></div>}
                {e.baitActivity&&<div><span style={{color:C.textSec,fontSize:11}}>BAIT ACTIVITY: </span><span style={{color:C.text,fontSize:13}}>{e.baitActivity}</span></div>}
                {e.conditions&&<div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  <span style={{color:C.textSec,fontSize:11,width:"100%"}}>CONDITIONS:</span>
                  {e.conditions.windSpeed&&<Badge color={C.accent}>Wind {e.conditions.windSpeed?.toFixed(1)} mph {e.conditions.windDir}</Badge>}
                  {e.conditions.tideAvg&&<Badge color={C.teal}>Tide {e.conditions.tideAvg?.toFixed(2)} ft</Badge>}
                  {e.conditions.waterTemp&&<Badge color={C.orange}>Water {e.conditions.waterTemp?.toFixed(1)}°F</Badge>}
                  {e.conditions.airTemp&&<Badge color={C.yellow}>Air {e.conditions.airTemp?.toFixed(1)}°F</Badge>}
                  {e.conditions.baroPressure&&<Badge color={C.green}>Baro {e.conditions.baroPressure?.toFixed(0)} mb</Badge>}
                  {e.conditions.precip!=null&&<Badge color={C.indigo}>Rain {e.conditions.precip?.toFixed(2)}"</Badge>}
                  {e.conditions.moonName&&<Badge>{e.conditions.moonName}</Badge>}
                  {e.conditions.gaugeHeight&&<Badge color={C.purple}>Gauge {e.conditions.gaugeHeight?.toFixed(1)} ft</Badge>}
                </div>}
                {e.notes&&<div style={{color:C.textSec,fontSize:13,lineHeight:1.6,background:C.bg,borderRadius:8,padding:"10px 12px"}}>{e.notes}</div>}
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>setEditEntry(e)} style={{background:C.accent+"22",border:`1px solid ${C.accent}44`,color:C.accent,borderRadius:6,padding:"6px 14px",cursor:"pointer",fontSize:13}}>Edit</button>
                  <button onClick={()=>{if(confirm("Delete this entry?")) onDelete(e.id);}} style={{background:C.red+"11",border:`1px solid ${C.red}44`,color:C.red,borderRadius:6,padding:"6px 14px",cursor:"pointer",fontSize:13}}>Delete</button>
                </div>
              </div>
              );
            })()}
          </Card>
        );
      })}
      {filtered.length>showCount&&(
        <button onClick={()=>setShowCount(c=>c+100)} style={{...btnStyle(C.accent),alignSelf:"center"}}>
          Show more ({filtered.length-showCount} older trips)
        </button>
      )}
    </div>
  );
}

// ─── PEAK CONDITIONS CALENDAR ─────────────────────────────────────────────────
// Scores the next 14 forecast days against the user's best historical trips,
// showing a color-coded heatmap of how well conditions match their ideal window.
function PeakConditionsCalendar({location, journalEntries, weights}) {
  const [loading,setLoading]=useState(false);
  const [days,setDays]=useState([]);
  const [scores,setScores]=useState([]);
  const [loaded,setLoaded]=useState(false);

  // Pull 4-star+ entries for this location; fall back to 3-star if needed
  const topEntries=useMemo(()=>journalEntries.filter(e=>e.locationId===location?.id&&(e.rating||0)>=4),[journalEntries,location?.id]);
  const fallbackEntries=useMemo(()=>journalEntries.filter(e=>e.locationId===location?.id&&(e.rating||0)>=3),[journalEntries,location?.id]);
  const profileEntries=topEntries.length>=2?topEntries:(fallbackEntries.length?fallbackEntries:[]);

  // Build centroid "ideal" conditions profile from top trips
  const idealProfile=useMemo(()=>{
    if(!profileEntries.length) return null;
    const pick=k=>avg(profileEntries.map(e=>e.conditions?.[k]).filter(x=>x!=null));
    const p={windSpeed:pick('windSpeed'),airTemp:pick('airTemp'),waterTemp:pick('waterTemp'),baroPressure:pick('baroPressure'),precip:pick('precip'),tideAvg:pick('tideAvg'),tideRange:pick('tideRange'),moonPhase:pick('moonPhase'),gaugeHeight:pick('gaugeHeight')};
    return Object.values(p).some(v=>v!=null)?p:null;
  },[profileEntries]);

  useEffect(()=>{setLoaded(false);setDays([]);setScores([]);},[location?.id]);

  async function loadForecast(){
    setLoading(true);
    const fd=await fetchForecastDays(location,14);
    setDays(fd);
    if(idealProfile){
      setScores(fd.map(d=>scoreDayVsProfile(d,idealProfile,weights)));
    }
    setLoaded(true);
    setLoading(false);
  }

  // Percentile rank among the 14 forecast days (lower = better)
  const pct=useMemo(()=>scores.length?scores.map(s=>Math.round((scores.filter(x=>x>=s).length/scores.length)*100)):[],[scores]);

  const scoreColor=s=>s>=75?C.green:s>=60?C.teal:s>=45?C.yellow:s>=30?C.orange:C.red;
  const scoreLabel=s=>s>=75?'Excellent':s>=60?'Good':s>=45?'Fair':s>=30?'Poor':'Low';

  const totalAtLoc=journalEntries.filter(e=>e.locationId===location?.id).length;
  const noDataMsg=totalAtLoc===0
    ?`Log trips at ${location?.shortName} first to calibrate the Peak Conditions calendar.`
    :profileEntries.length===0
    ?`Rate your trips 3–5 stars to build a conditions profile for ${location?.shortName}.`
    :!idealProfile
    ?`Use "Auto-Fetch Conditions" when logging trips to capture weather data for scoring.`
    :null;

  return (
    <Card>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:12,flexWrap:'wrap',gap:8}}>
        <div>
          <div style={{color:C.text,fontWeight:800,fontSize:16}}>🎯 Peak Conditions Forecast</div>
          <div style={{color:C.textSec,fontSize:12,marginTop:3}}>
            {idealProfile
              ?`Scored against the conditions from your ${profileEntries.length} best trip${profileEntries.length!==1?'s':''} at ${location?.shortName} (${topEntries.length>=2?'4–5':'3–5'}★)`
              :`Rate your trips to build a conditions profile`}
          </div>
        </div>
        <button onClick={loadForecast} disabled={loading||!idealProfile}
          style={{...btnStyle(C.accent),opacity:!idealProfile?0.4:1,cursor:!idealProfile?'not-allowed':'pointer'}}>
          {loading?<Loader size={14}/>:<RefreshCw size={14}/>}
          {loading?'Loading…':loaded?'Refresh':'Load Forecast'}
        </button>
      </div>

      {/* No-data message */}
      {noDataMsg&&(
        <div style={{padding:'16px',background:C.bg,borderRadius:8,color:C.textSec,fontSize:13,textAlign:'center',border:`1px dashed ${C.border}`,marginBottom:8}}>
          <Fish size={22} style={{color:C.textMut,display:'block',margin:'0 auto 8px'}}/>
          {noDataMsg}
        </div>
      )}

      {/* Ideal profile summary */}
      {idealProfile&&(
        <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:12,padding:'8px 10px',background:C.bg,borderRadius:8,border:`1px solid ${C.border}`}}>
          <span style={{color:C.textMut,fontSize:10,textTransform:'uppercase',letterSpacing:'0.06em',width:'100%',marginBottom:2}}>
            Your ideal conditions ({topEntries.length>=2?'4–5':'3–5'}★ trips)
          </span>
          {idealProfile.windSpeed!=null&&<Badge color={C.accent}>{idealProfile.windSpeed?.toFixed(0)} mph wind</Badge>}
          {idealProfile.airTemp!=null&&<Badge color={C.yellow}>{idealProfile.airTemp?.toFixed(0)}°F air</Badge>}
          {idealProfile.waterTemp!=null&&<Badge color={C.orange}>{idealProfile.waterTemp?.toFixed(0)}°F water</Badge>}
          {idealProfile.baroPressure!=null&&<Badge color={C.green}>{idealProfile.baroPressure?.toFixed(0)} mb baro</Badge>}
          {idealProfile.tideAvg!=null&&<Badge color={C.teal}>{idealProfile.tideAvg?.toFixed(2)} ft tide</Badge>}
          {idealProfile.precip!=null&&<Badge color={C.indigo}>{idealProfile.precip<0.05?'dry conditions':idealProfile.precip.toFixed(2)+'" rain'}</Badge>}
        </div>
      )}

      {/* Day cards */}
      {loaded&&days.length>0&&(
        <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
          {days.map((d,i)=>{
            const s=scores[i]??50;
            const sc=scoreColor(s);
            const p=pct[i];
            const dayLabel=new Date(d.date+'T12:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
            const isToday=d.date===todayISO();
            return (
              <div key={d.date} style={{
                minWidth:108,flex:'1 1 108px',
                background:sc+'14',border:`2px solid ${sc}${isToday?'dd':'44'}`,
                borderRadius:10,padding:'10px 10px',
                display:'flex',flexDirection:'column',gap:3,
              }}>
                <div style={{color:isToday?C.accent:C.textMut,fontSize:10,fontWeight:isToday?700:400}}>{dayLabel}{isToday?' ←':''}</div>
                <div style={{display:'flex',alignItems:'center',gap:7,marginTop:1}}>
                  <div style={{width:42,height:42,borderRadius:8,background:sc+'28',border:`2px solid ${sc}`,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                    <div style={{color:sc,fontSize:16,fontWeight:800,lineHeight:1}}>{s}</div>
                    <div style={{color:sc,fontSize:9,textTransform:'uppercase',lineHeight:1.2}}>score</div>
                  </div>
                  <div>
                    <div style={{color:sc,fontSize:11,fontWeight:700}}>{scoreLabel(s)}</div>
                    {p!=null&&<div style={{color:C.textMut,fontSize:10}}>Top {p}%</div>}
                  </div>
                </div>
                {d.airTemp!=null&&<div style={{color:C.yellow,fontSize:11}}>🌡 {Math.round(d.airTemp)}°F</div>}
                {d.windMax!=null&&<div style={{color:C.accent,fontSize:11}}>💨 {Math.round(d.windMax)} mph {d.windDir||''}</div>}
                {d.baroPressure!=null&&<div style={{color:C.green,fontSize:11}}>⬆ {d.baroPressure.toFixed(0)} mb</div>}
                {d.tideAvg!=null&&<div style={{color:C.teal,fontSize:11}}>🌊 {d.tideAvg.toFixed(2)} ft</div>}
                <div style={{fontSize:14,marginTop:2}}>{d.moon?.emoji}</div>
              </div>
            );
          })}
        </div>
      )}

      {!loaded&&!loading&&idealProfile&&(
        <div style={{color:C.textMut,fontSize:13,textAlign:'center',padding:'20px 0'}}>
          Click "Load Forecast" to score the next 14 days against your best trips at {location?.shortName}.
        </div>
      )}
    </Card>
  );
}

// ─── MOON-TIDE ALIGNMENT CALENDAR ─────────────────────────────────────────────
// Flags every day in the next 60 days where a major solunar period falls within
// 1 hour of sunrise AND the tide is incoming at dawn — the classic big-trout window.
function MoonTideCalendar({location}) {
  const [loading,setLoading]=useState(false);
  const [days,setDays]=useState([]);
  const [loaded,setLoaded]=useState(false);
  const [selectedDay,setSelectedDay]=useState(null);

  useEffect(()=>{setLoaded(false);setDays([]);setSelectedDay(null);},[location?.id]);

  async function loadData(){
    setLoading(true);
    const d=await fetchMoonTideDays(location,60);
    setDays(d);
    setLoaded(true);
    setLoading(false);
  }

  // Group into calendar months
  const months=useMemo(()=>{
    if(!days.length) return [];
    const dayMap={};
    days.forEach(d=>{dayMap[d.date]=d;});
    const start=new Date(days[0].date+'T12:00:00');
    const end=new Date(days[days.length-1].date+'T12:00:00');
    const result=[]; let cur=new Date(start.getFullYear(),start.getMonth(),1);
    while(cur<=end){
      const yr=cur.getFullYear(), mo=cur.getMonth();
      const key=`${yr}-${String(mo+1).padStart(2,'0')}`;
      const firstDow=new Date(yr,mo,1).getDay();
      const daysInMonth=new Date(yr,mo+1,0).getDate();
      const label=cur.toLocaleDateString('en-US',{month:'long',year:'numeric'});
      const allDays=[];
      for(let day=1;day<=daysInMonth;day++){
        const ds=`${key}-${String(day).padStart(2,'0')}`;
        allDays.push({date:ds,data:dayMap[ds]||null});
      }
      result.push({key,label,firstDow,allDays});
      cur=new Date(yr,mo+1,1);
    }
    return result;
  },[days]);

  const primeCount=days.filter(d=>d.isPrime).length;
  const solunarCount=days.filter(d=>d.isSolunarOnly).length;
  const today=todayISO();

  return (
    <Card>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:12,flexWrap:'wrap',gap:8}}>
        <div>
          <div style={{color:C.text,fontWeight:800,fontSize:16}}>🌙 Prime Windows — Solunar × Incoming Tide × First Light</div>
          <div style={{color:C.textSec,fontSize:12,marginTop:3}}>
            60-day calendar flagging days with a major solunar period within 1 hour of sunrise and tide incoming at dawn
          </div>
        </div>
        <button onClick={loadData} disabled={loading} style={btnStyle(C.yellow)}>
          {loading?<Loader size={14}/>:<RefreshCw size={14}/>}
          {loading?'Loading…':loaded?'Refresh':'Load 60-Day Calendar'}
        </button>
      </div>

      {/* Legend */}
      <div style={{display:'flex',gap:14,flexWrap:'wrap',marginBottom:14,fontSize:12,color:C.textSec}}>
        <span><span style={{color:C.yellow,fontWeight:700}}>⭐ PRIME</span> — solunar + incoming tide + near sunrise</span>
        <span><span style={{color:C.purple}}>🌙</span> — solunar near sunrise only</span>
        <span><span style={{color:C.teal}}>🌊</span> — incoming tide at dawn only</span>
      </div>

      {/* Summary bar */}
      {loaded&&primeCount>0&&(
        <div style={{marginBottom:14,padding:'8px 12px',background:C.yellow+'18',border:`1px solid ${C.yellow}44`,borderRadius:8}}>
          <span style={{color:C.yellow,fontWeight:700,fontSize:13}}>{primeCount} PRIME day{primeCount!==1?'s':''}</span>
          <span style={{color:C.textSec,fontSize:12}}> and {solunarCount} solunar-only day{solunarCount!==1?'s':''} in the next 60 days</span>
        </div>
      )}
      {loaded&&primeCount===0&&(
        <div style={{marginBottom:14,padding:'8px 12px',background:C.bg,border:`1px solid ${C.border}`,borderRadius:8,color:C.textMut,fontSize:12}}>
          No perfect PRIME windows in the next 60 days — check individual {solunarCount} solunar and tide days above.
          {!days[0]?.tideHiLo?.length&&' Note: tide prediction data unavailable for this station, only solunar alignment shown.'}
        </div>
      )}

      {/* Selected day detail popout */}
      {selectedDay&&(
        <div style={{marginBottom:14,padding:'14px 16px',background:C.card,border:`2px solid ${selectedDay.isPrime?C.yellow:selectedDay.isSolunarOnly?C.purple:C.teal}66`,borderRadius:10}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
            <div style={{flex:1}}>
              <div style={{color:C.text,fontWeight:800,fontSize:14,marginBottom:8}}>
                {selectedDay.isPrime?'⭐ PRIME — ':selectedDay.isSolunarOnly?'🌙 Solunar — ':selectedDay.isTideOnly?'🌊 Tide — ':''}
                {fmtDate(selectedDay.date)} · {selectedDay.moon?.emoji} {selectedDay.moon?.name}
              </div>
              <div style={{display:'flex',flexWrap:'wrap',gap:12,fontSize:12}}>
                <div>
                  <div style={{color:C.textMut,fontSize:10,textTransform:'uppercase',marginBottom:2}}>Sunrise</div>
                  <div style={{color:C.yellow,fontWeight:700}}>{fmtHour(selectedDay.sunriseHour)}</div>
                </div>
                <div>
                  <div style={{color:C.textMut,fontSize:10,textTransform:'uppercase',marginBottom:2}}>Nearest Major Solunar</div>
                  <div style={{color:C.purple,fontWeight:700}}>
                    {fmtHour(selectedDay.closestMajorHour)}
                    <span style={{fontWeight:400,color:selectedDay.closestMajorDiff<=1?C.green:C.textMut}}>
                      {' '}(±{Math.round(selectedDay.closestMajorDiff*60)} min from sunrise)
                    </span>
                  </div>
                </div>
                <div>
                  <div style={{color:C.textMut,fontSize:10,textTransform:'uppercase',marginBottom:2}}>Tide at Dawn</div>
                  <div style={{color:selectedDay.tideRising?C.teal:selectedDay.tideRising===false?C.textMut:C.textMut,fontWeight:700}}>
                    {selectedDay.tideRising===true?'↑ Incoming ✓':selectedDay.tideRising===false?'↓ Outgoing':'No data'}
                  </div>
                </div>
                <div>
                  <div style={{color:C.textMut,fontSize:10,textTransform:'uppercase',marginBottom:2}}>Moon</div>
                  <div style={{color:C.textSec}}>{selectedDay.moon?.emoji} {selectedDay.moon?.illumination}% lit</div>
                </div>
              </div>
              {/* Tide schedule */}
              {selectedDay.tideHiLo?.length>0&&(
                <div style={{marginTop:10,fontSize:11,color:C.textMut}}>
                  <span style={{textTransform:'uppercase',fontSize:9,letterSpacing:'0.06em',marginRight:6}}>Tide Schedule:</span>
                  {selectedDay.tideHiLo.slice().sort((a,b)=>a.hour-b.hour).map((t,i)=>(
                    <span key={i} style={{marginRight:8,color:t.type==='H'?C.teal:C.textMut}}>
                      {t.type==='H'?'↑':'↓'}{fmtHour(t.hour)} ({t.height>=0?'+':''}{t.height.toFixed(2)} ft)
                    </span>
                  ))}
                </div>
              )}
            </div>
            <button onClick={()=>setSelectedDay(null)} style={{background:'none',border:'none',color:C.textMut,cursor:'pointer',fontSize:18,lineHeight:1,padding:'0 4px',flexShrink:0}}>✕</button>
          </div>
        </div>
      )}

      {/* Calendar grid */}
      {loaded&&months.map(month=>(
        <div key={month.key} style={{marginBottom:22}}>
          <div style={{color:C.accent,fontWeight:700,fontSize:14,marginBottom:8,letterSpacing:'0.02em'}}>{month.label}</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:3}}>
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(dow=>(
              <div key={dow} style={{color:C.textMut,fontSize:9,textAlign:'center',paddingBottom:5,fontWeight:600,textTransform:'uppercase'}}>{dow}</div>
            ))}
            {Array.from({length:month.firstDow},(_,i)=><div key={`pad-${i}`}/>)}
            {month.allDays.map(({date,data})=>{
              const dayNum=parseInt(date.slice(8,10));
              const isToday=date===today;
              const isPast=date<today&&!isToday;
              const isSelected=selectedDay?.date===date;
              if(!data){
                return (
                  <div key={date} style={{borderRadius:6,padding:'4px 2px',textAlign:'center',minHeight:46,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-start',opacity:isPast?0.25:0.12}}>
                    <div style={{color:C.textMut,fontSize:11}}>{dayNum}</div>
                  </div>
                );
              }
              const cellBg=data.isPrime?C.yellow+'28':data.isSolunarOnly?C.purple+'18':data.isTideOnly?C.teal+'18':'transparent';
              const cellBorder=data.isPrime?C.yellow+'77':data.isSolunarOnly?C.purple+'44':data.isTideOnly?C.teal+'44':isToday?C.accent+'66':C.border+'33';
              const numColor=isToday?C.accent:data.isPrime?C.yellow:data.isSolunarOnly?C.purple:data.isTideOnly?C.teal:C.textMut;
              const icon=data.isPrime?'⭐':data.isSolunarOnly?'🌙':data.isTideOnly?'🌊':(data.moon?.phase<0.06||data.moon?.phase>0.94)?'🌑':data.moon?.phase>0.44&&data.moon?.phase<0.56?'🌕':'';
              return (
                <div key={date}
                  onClick={()=>setSelectedDay(isSelected?null:data)}
                  style={{
                    background:isSelected?(data.isPrime?C.yellow+'44':data.isSolunarOnly?C.purple+'33':data.isTideOnly?C.teal+'33':C.accent+'22'):cellBg,
                    border:`1px solid ${isSelected?(data.isPrime?C.yellow:data.isSolunarOnly?C.purple:C.accent):cellBorder}`,
                    borderRadius:6,padding:'4px 2px',textAlign:'center',
                    minHeight:46,display:'flex',flexDirection:'column',alignItems:'center',
                    justifyContent:'space-between',cursor:'pointer',
                    opacity:isPast?0.5:1,
                    transition:'background 0.12s',
                  }}
                  onMouseEnter={e=>{if(!isSelected)e.currentTarget.style.background=(data.isPrime?C.yellow:data.isSolunarOnly?C.purple:data.isTideOnly?C.teal:C.accent)+'22';}}
                  onMouseLeave={e=>{if(!isSelected)e.currentTarget.style.background=cellBg;}}
                >
                  <div style={{color:numColor,fontSize:11,fontWeight:isToday||data.isPrime?800:400,lineHeight:1.3}}>{dayNum}</div>
                  <div style={{fontSize:icon?14:10,lineHeight:1}}>{icon||data.moon?.emoji}</div>
                  {data.isPrime&&<div style={{color:C.yellow,fontSize:9,fontWeight:800,letterSpacing:'0.04em',lineHeight:1.1}}>PRIME</div>}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {!loaded&&!loading&&(
        <div style={{color:C.textMut,fontSize:13,textAlign:'center',padding:'20px 0'}}>
          Click "Load 60-Day Calendar" to see all upcoming prime fishing windows at {location?.shortName}.
        </div>
      )}
    </Card>
  );
}

// ─── FORECAST HISTORICAL PATTERN MATCH ────────────────────────────────────────
// Fetches the upcoming 7-day forecast, runs it through the full pattern matching
// engine against years of historical data, and surfaces what happened on the water
// during historically similar conditions.
function ForecastPatternMatch({location, journalEntries, weights}) {
  const [forecastDays,setForecastDays]=useState(null);
  const [forecastSeq,setForecastSeq]=useState(null);
  const [nwsPeriods,setNwsPeriods]=useState([]);   // raw NWS forecast period objects
  const [nwsOffice,setNwsOffice]=useState("");
  const [loading,setLoading]=useState(false);
  const [running,setRunning]=useState(false);
  const [pct,setPct]=useState(0);
  const [pLabel,setPLabel]=useState("");
  const [matches,setMatches]=useState([]);
  const [expandedIdx,setExpandedIdx]=useState(null);
  const [yearsBack,setYearsBack]=useState(5);
  const [error,setError]=useState(null);

  // Auto-load the 7-day forecast on mount / location change
  // Runs fetchRangeData (weather/tide/salinity/SST) AND fetchNWSForecastText in parallel.
  useEffect(()=>{
    if(!location) return;
    setForecastDays(null); setForecastSeq(null); setMatches([]); setError(null);
    setNwsPeriods([]); setNwsOffice("");
    setLoading(true);
    const start=todayISO();
    const end=addDays(start,6);
    Promise.all([
      fetchRangeData(location,start,end),
      fetchNWSForecastText(location.lat, location.lon),
    ]).then(([days,nwsData])=>{
      if(!days||days.length<7){ setError("Could not load forecast data."); setLoading(false); return; }
      // Merge NWS front flags onto each day
      const enriched = days.map(d=>({
        ...d,
        nwsFront: nwsData?.fronts?.[d.date] || d.nwsFront || null,
      }));
      setForecastDays(enriched);
      setForecastSeq(getWeekSequences(enriched));
      setNwsPeriods(nwsData?.periods || []);
      setNwsOffice(nwsData?.office || "");
      setLoading(false);
    }).catch(()=>{ setError("Forecast fetch failed."); setLoading(false); });
  },[location?.id]);

  async function runSearch(){
    if(!forecastSeq) return;
    setRunning(true); setPct(0); setMatches([]);
    const r=await findPatternMatches(location,forecastSeq,yearsBack,weights,(p,l)=>{setPct(p);setPLabel(l);});
    setMatches(r); setRunning(false);
  }

  const fmtShort=d=>{if(!d) return ""; const dt=new Date(d+"T12:00:00"); return dt.toLocaleDateString("en-US",{month:"short",day:"numeric"});};

  return (
    <Card>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
        <div style={{width:36,height:36,borderRadius:8,background:C.teal+"22",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <Search size={18} style={{color:C.teal}}/>
        </div>
        <div>
          <div style={{color:C.text,fontWeight:700,fontSize:16}}>Forecast → Historical Match</div>
          <div style={{color:C.textSec,fontSize:12}}>Match this week's forecast against years of historical data to see what fishing was like last time conditions looked like this</div>
        </div>
      </div>

      {/* Upcoming forecast mini-timeline */}
      {loading&&(
        <div style={{display:"flex",alignItems:"center",gap:8,color:C.textMut,fontSize:13,padding:"12px 0"}}>
          <Loader size={14} style={{animation:"spin 1s linear infinite"}}/> Loading 7-day forecast…
        </div>
      )}
      {error&&<div style={{color:C.red,fontSize:13,padding:"10px 0"}}>{error}</div>}
      {forecastDays&&forecastSeq&&(
        <div style={{marginTop:10}}>
          <div style={{color:C.textSec,fontSize:11,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:8}}>
            This Week's Forecast — {fmtShort(forecastDays[0]?.date)} to {fmtShort(forecastDays[forecastDays.length-1]?.date)}
          </div>
          {/* Compact forecast strip */}
          <div style={{display:"grid",gridTemplateColumns:`repeat(${forecastDays.length},1fr)`,gap:4}}>
            {forecastDays.map((d,i)=>{
              const ev=forecastSeq.events;
              const isFront=ev.frontDay===i;
              const isRain=(ev.rainDays||[]).includes(i);
              const baroBg=isFront?C.accent+"22":C.bg;
              return (
                <div key={d.date} style={{background:baroBg,border:`1px solid ${isFront?C.accent:C.border}`,borderRadius:6,padding:"6px 4px",textAlign:"center"}}>
                  <div style={{color:C.textMut,fontSize:9,textTransform:"uppercase"}}>{new Date(d.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"short"})}</div>
                  <div style={{color:C.textSec,fontSize:10,marginBottom:3}}>{fmtShort(d.date)}</div>
                  {d.windMax!=null&&<div style={{color:C.teal,fontSize:11,fontWeight:600}}>{Math.round(d.windMax)} mph</div>}
                  {d.airTemp!=null&&<div style={{color:C.yellow,fontSize:10}}>{Math.round(d.airTemp)}°F</div>}
                  {d.baroPressure!=null&&<div style={{color:C.textMut,fontSize:9}}>{Math.round(d.baroPressure)} mb</div>}
                  <div style={{fontSize:12,marginTop:2}}>{isRain?"🌧️":isFront?"❄️":d.moon?.emoji||""}</div>
                  {d.nwsFront&&<div style={{color:C.accent,fontSize:9,fontWeight:800,marginTop:1}}>NWS ❄️</div>}
                </div>
              );
            })}
          </div>
          {/* Event callouts — NWS-confirmed fronts get a richer card */}
          <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:8}}>
            {forecastSeq.events.nwsConfirmedFront ? (
              <div style={{background:"#1e3a5f",border:`1px solid ${C.accent}`,borderRadius:8,padding:"8px 12px"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                  <span style={{fontSize:16}}>❄️</span>
                  <span style={{color:C.accent,fontWeight:700,fontSize:13}}>
                    NWS: {forecastSeq.events.nwsConfirmedFront.type==="cold"?"Cold Front":
                          forecastSeq.events.nwsConfirmedFront.type==="warm"?"Warm Front":
                          forecastSeq.events.nwsConfirmedFront.type==="stationary"?"Stationary Front":"Frontal Passage"}
                    {" "}— {forecastSeq.events.nwsConfirmedFront.periodName}
                    {forecastSeq.events.nwsConfirmedFront.timing&&forecastSeq.events.nwsConfirmedFront.timing!=="daytime"
                      ? ` (${forecastSeq.events.nwsConfirmedFront.timing})`:""}
                  </span>
                  {nwsOffice&&<span style={{color:C.textMut,fontSize:10,marginLeft:"auto"}}>WFO {nwsOffice}</span>}
                </div>
                {forecastSeq.events.nwsConfirmedFront.detail&&(
                  <div style={{color:C.textSec,fontSize:12,fontStyle:"italic",lineHeight:1.4}}>
                    "{forecastSeq.events.nwsConfirmedFront.detail}"
                  </div>
                )}
                {forecastSeq.events.frontMagnitude>=4&&(
                  <div style={{color:C.textMut,fontSize:11,marginTop:3}}>
                    Modeled drop: ~{forecastSeq.events.frontMagnitude?.toFixed(0)}°F
                    {forecastSeq.events.hasWindShift?" · wind shift detected":""}
                  </div>
                )}
              </div>
            ) : forecastSeq.events.hasFront ? (
              <Badge color={C.accent}>❄️ Front forecast Day {forecastSeq.events.frontDay+1} (−{forecastSeq.events.frontMagnitude?.toFixed(0)}°F{forecastSeq.events.hasWindShift?" + wind shift":""})</Badge>
            ) : null}
            {forecastSeq.events.rainDays?.length>0&&<Badge color={C.indigo}>🌧️ Rain expected Day{forecastSeq.events.rainDays.length>1?"s":""} {forecastSeq.events.rainDays.map(d=>d+1).join(", ")}</Badge>}
            {!forecastSeq.events.hasFront&&!forecastSeq.events.rainDays?.length&&<Badge color={C.textMut}>Calm / stable week forecast</Badge>}
          </div>
        </div>
      )}

      {/* Search controls */}
      {forecastSeq&&(
        <div style={{marginTop:14,display:"flex",gap:10,alignItems:"flex-end",flexWrap:"wrap"}}>
          <div>
            <label style={{color:C.textSec,fontSize:11,display:"block",marginBottom:5}}>YEARS OF HISTORY TO SEARCH</label>
            <select value={yearsBack} onChange={e=>setYearsBack(Number(e.target.value))} style={inputStyle}>
              {[1,2,3,5,7,10].map(y=><option key={y} value={y}>{y} year{y>1?"s":""}</option>)}
            </select>
          </div>
          <button onClick={runSearch} disabled={running}
            style={{...btnStyle(C.teal),opacity:running?0.5:1,cursor:running?"not-allowed":"pointer"}}>
            {running?<Loader size={14}/>:<Search size={14}/>}
            {running?`Searching… ${pct}%`:"Find Historical Matches"}
          </button>
        </div>
      )}
      {running&&(
        <div style={{marginTop:10}}>
          <div style={{background:C.bg,borderRadius:6,height:6,overflow:"hidden"}}>
            <div style={{background:C.teal,width:`${pct}%`,height:"100%",borderRadius:6,transition:"width 0.3s"}}/>
          </div>
          <div style={{color:C.textMut,fontSize:11,marginTop:5}}>{pLabel}</div>
        </div>
      )}

      {/* Results */}
      {matches.length>0&&(
        <div style={{marginTop:16}}>
          <div style={{color:C.text,fontWeight:700,fontSize:14,marginBottom:4}}>Top {matches.length} Historical Matches for This Forecast</div>
          <div style={{color:C.textSec,fontSize:12,marginBottom:12}}>Weeks in the past where conditions followed a similar pattern to your upcoming forecast</div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {matches.map((m,i)=>{
              const jw=journalEntries.filter(e=>e.date>=m.startDate&&e.date<=m.endDate);
              const exp=expandedIdx===i;
              const sc=m.score>=85?C.green:m.score>=70?C.teal:m.score>=55?C.yellow:C.orange;
              const ev=m.seq?.events||{};
              return (
                <div key={m.startDate} style={{background:C.bg,borderRadius:10,border:`1px solid ${sc}44`,overflow:"hidden"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"12px 14px",cursor:"pointer"}} onClick={()=>setExpandedIdx(exp?null:i)} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();(()=>setExpandedIdx(exp?null:i))();}}}>
                    <div style={{display:"flex",gap:12,alignItems:"flex-start",flex:1}}>
                      <div style={{width:48,height:48,borderRadius:8,background:sc+"22",border:`2px solid ${sc}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                        <div style={{color:sc,fontSize:17,fontWeight:800,lineHeight:1}}>{m.score}</div>
                        <div style={{color:sc,fontSize:9,textTransform:"uppercase"}}>match</div>
                      </div>
                      <div style={{flex:1}}>
                        <div style={{color:C.text,fontWeight:700,fontSize:14}}>{fmtDate(m.startDate)} — {fmtDate(m.endDate)}</div>
                        <div style={{display:"flex",gap:5,marginTop:5,flexWrap:"wrap"}}>
                          {ev.hasFront&&<Badge color={C.accent}>❄️ Front Day {ev.frontDay+1}</Badge>}
                          {ev.rainDays?.length>0&&<Badge color={C.indigo}>🌧️ Rain Day{ev.rainDays.length>1?"s":""} {ev.rainDays.map(d=>d+1).join(",")}</Badge>}
                          {ev.hasFrontBaro&&<Badge color={C.green}>📉 Baro drop→rise</Badge>}
                          {jw.length>0&&<Badge color={C.yellow}>📔 {jw.length} journal {jw.length===1?"entry":"entries"}</Badge>}
                          {!ev.hasFront&&!ev.rainDays?.length&&<Badge color={C.textMut}>Calm / stable week</Badge>}
                        </div>
                      </div>
                    </div>
                    {exp?<ChevronDown size={16} style={{color:C.textSec,flexShrink:0}}/>:<ChevronRight size={16} style={{color:C.textSec,flexShrink:0}}/>}
                  </div>

                  {exp&&(
                    <div style={{borderTop:`1px solid ${C.border}`,padding:"12px 14px",display:"flex",flexDirection:"column",gap:12}}>
                      <div>
                        <div style={{color:C.textSec,fontSize:11,textTransform:"uppercase",marginBottom:8}}>Historical Conditions That Week</div>
                        <WeekTimeline days={m.days} events={ev} compact={true} location={location}/>
                      </div>
                      {jw.length>0&&(
                        <div>
                          <div style={{color:C.yellow,fontSize:12,fontWeight:700,marginBottom:8}}>📔 Your Journal Entries From This Period</div>
                          {jw.map(e=>(
                            <div key={e.id} style={{background:C.card,borderRadius:8,padding:"10px 12px",marginBottom:8,border:`1px solid ${C.border}`}}>
                              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                                <div>
                                  <div style={{color:C.text,fontWeight:600,fontSize:13}}>{e.spot||"Unnamed spot"}</div>
                                  <div style={{color:C.textMut,fontSize:11}}>{fmtDate(e.date)}</div>
                                </div>
                                <StarRating value={e.rating||0}/>
                              </div>
                              {e.catch?.length>0&&(
                                <div style={{marginTop:6,display:"flex",gap:6,flexWrap:"wrap"}}>
                                  {e.catch.map((c,ci)=>(
                                    <Badge key={ci} color={C.teal}>{c.count}× {c.species}{c.size?` (${c.size}")`:"" }</Badge>
                                  ))}
                                </div>
                              )}
                              {e.notes&&<div style={{color:C.textSec,fontSize:12,marginTop:6,lineHeight:1.5}}>{e.notes.slice(0,200)}{e.notes.length>200?"…":""}</div>}
                            </div>
                          ))}
                        </div>
                      )}
                      {jw.length===0&&(
                        <div style={{color:C.textMut,fontSize:12,fontStyle:"italic"}}>No journal entries for this week — add one next time conditions look like this!</div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}

// ─── FORECAST TAB ─────────────────────────────────────────────────────────────
function ForecastTab({location, journalEntries, weights}) {
  return (
    <div style={{display:'flex',flexDirection:'column',gap:20}}>
      <div>
        <h2 style={{color:C.text,fontSize:22,fontWeight:800,margin:0}}>Forecast & Planning</h2>
        <p style={{color:C.textSec,fontSize:13,margin:'6px 0 0'}}>
          Match this week's forecast against historical patterns, find your best upcoming days, and surface prime solunar windows weeks in advance.
        </p>
      </div>
      {/* Tide curve, solunar timeline and bite window (brief 3.4/3.5). Lives in txcoastal/src/TideSolunarCard.jsx */}
      <TideSolunarCard location={location}/>
      <ForecastPatternMatch location={location} journalEntries={journalEntries} weights={weights}/>
      <PeakConditionsCalendar location={location} journalEntries={journalEntries} weights={weights}/>
      <MoonTideCalendar location={location}/>
    </div>
  );
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
function SettingsPanel({location,setLocation,onRecover}) {
  const clearCache=()=>{ Object.keys(localStorage).filter(k=>k.startsWith("txfish_cache_v")).forEach(k=>localStorage.removeItem(k)); alert("Cache cleared. Next pattern search will re-fetch fresh data."); };
  const exportData=()=>{ exportJournal(); };
  const [importText,setImportText]=useState("");
  const fileInputRef=useRef(null);
  // Validate, confirm, then replace the journal. Current entries become the auto-backup.
  // fileTime: the file's last-modified time, for older backups that don't record exportedAt
  const restoreFromText=(text,source,fileTime)=>{
    let parsed;
    try{ parsed=parseBackup(text); }
    catch(e){ alert(e.message); return false; }
    const current=loadJournal();
    const n=parsed.entries.length;
    if(n===0){ alert("That backup has no journal entries, so nothing was changed."); return false; }
    if(current.length>0){
      const ok=window.confirm(`Replace your ${current.length} current ${current.length===1?"entry":"entries"} with ${n} ${n===1?"entry":"entries"} from ${source}?\n\nYour current entries will be kept as the auto-backup, so you can undo this from Settings.`);
      if(!ok) return false;
    }
    onRecover(parsed.entries);
    if(loadJournal().length!==n) return false; // save failed; saveJournal already told the user
    // The journal now matches a backup that exists, so don't flip back to "Never backed up"
    const backedUpAt=parsed.exportedAt||fileTime;
    if(backedUpAt) saveLastExported(backedUpAt);
    alert(`✅ Restored ${n} ${n===1?"entry":"entries"}!`);
    return true;
  };
  const handleImport=()=>{ if(restoreFromText(importText,"the pasted backup")) setImportText(""); };
  const handleImportFile=e=>{
    const input=e.target;
    const file=input.files&&input.files[0];
    if(!file) return;
    readFileText(file)
      .then(text=>{ restoreFromText(text,`"${file.name}"`,file.lastModified?new Date(file.lastModified).toISOString():null); })
      .catch(err=>{ alert("Could not read that file: "+(err&&err.message?err.message:err)); })
      .then(()=>{ input.value=""; }); // so picking the same file again still fires onChange
  };
  const backupEntries=recoverJournal();
  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <h2 style={{color:C.text,fontSize:22,fontWeight:800,margin:0}}>Settings</h2>
      <Card>
        <div style={{color:C.text,fontWeight:700,marginBottom:14}}>Default Location</div>
        {REGIONS.map(region=>(
          <div key={region.region}>
            <div style={{color:C.textMut,fontSize:10,textTransform:"uppercase",padding:"8px 0 4px",letterSpacing:"0.06em"}}>{region.region}</div>
            {region.locations.map(loc=>(
              <button key={loc.id} onClick={()=>setLocation(loc)}
                style={{display:"flex",alignItems:"center",gap:10,width:"100%",background:location?.id===loc.id?C.accent+"22":"none",border:`1px solid ${location?.id===loc.id?C.accent:"transparent"}`,borderRadius:8,padding:"10px 12px",cursor:"pointer",marginBottom:4,textAlign:"left"}}>
                <MapPin size={13} style={{color:location?.id===loc.id?C.accent:C.textMut,flexShrink:0}}/>
                <div>
                  <div style={{color:location?.id===loc.id?C.accent:C.text,fontSize:14,fontWeight:600}}>{loc.name}</div>
                  <div style={{color:C.textMut,fontSize:11}}>NOAA {loc.noaa} | {loc.gauges.map(g=>g.name).join(", ")}</div>
                </div>
              </button>
            ))}
          </div>
        ))}
      </Card>
      <Card>
        <div style={{color:C.text,fontWeight:700,marginBottom:14}}>Data Management</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          <button onClick={clearCache} style={btnStyle(C.orange)}>Clear Cached Data</button>
          <button onClick={exportData} style={btnStyle(C.teal)}>Export Journal Backup</button>
        </div>
        {backupEntries&&backupEntries.length>0&&(
          <div style={{marginTop:14,padding:"12px 14px",background:C.green+"11",border:`1px solid ${C.green}44`,borderRadius:8}}>
            <div style={{color:C.green,fontWeight:700,marginBottom:6}}>🔄 Auto-backup found — {backupEntries.length} entries</div>
            <div style={{color:C.textSec,fontSize:12,marginBottom:10}}>The app saved a backup before the last change. Click to restore.</div>
            <button onClick={()=>{const cur=loadJournal().length; if(cur>0&&!window.confirm(`Replace your ${cur} current entries with the ${backupEntries.length} entries in the auto-backup?`)) return; onRecover(backupEntries); alert(`✅ Restored ${backupEntries.length} entries from auto-backup!`);}} style={btnStyle(C.green)}>Restore Auto-Backup</button>
          </div>
        )}
        <div style={{marginTop:14}}>
          <div style={{color:C.textSec,fontSize:12,marginBottom:6}}>Restore from a backup file:</div>
          <input ref={fileInputRef} type="file" onChange={handleImportFile} style={{display:"none"}}/>
          <button onClick={()=>fileInputRef.current&&fileInputRef.current.click()} style={{...btnStyle(C.accent),marginBottom:12}}>Choose Backup File…</button>
          <div style={{color:C.textSec,fontSize:12,marginBottom:6}}>Or paste exported backup JSON:</div>
          <textarea value={importText} onChange={e=>setImportText(e.target.value)} rows={3} placeholder='Paste backup JSON here...' style={{...{background:C.bg,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"8px 12px",fontSize:12,width:"100%",resize:"vertical",fontFamily:"monospace",boxSizing:"border-box"}}}/>
          <button onClick={handleImport} disabled={!importText.trim()} style={{...btnStyle(C.accent),marginTop:8,opacity:importText.trim()?1:0.4}}>Restore from Backup</button>
        </div>
        <p style={{color:C.textMut,fontSize:12,marginTop:10,lineHeight:1.6}}>
          All data is saved locally in your browser — nothing leaves your device.<br/>
          Export regularly to back up your journal. Cached API data speeds up pattern matching.
        </p>
      </Card>
      <Card>
        <div style={{color:C.text,fontWeight:700,marginBottom:10}}>Data Sources</div>
        {[
          {c:C.accent,n:"NOAA CO-OPS",d:"Tide predictions, water temperature — all Texas coast stations"},
          {c:C.teal,n:"Open-Meteo",d:"Wind speed/direction, air temp, precipitation, barometric pressure (historical back to 1940, free)"},
          {c:C.green,n:"USGS NWIS",d:"River & stream gauge heights for inflows into each bay system"},
          {c:C.yellow,n:"Solunar (calculated)",d:"Major/minor feeding periods derived from lunar position math"},
        ].map(s=>(
          <div key={s.n} style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:10}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:s.c,marginTop:5,flexShrink:0}}/>
            <div><div style={{color:C.text,fontSize:14,fontWeight:600}}>{s.n}</div><div style={{color:C.textMut,fontSize:12}}>{s.d}</div></div>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
// ─── CATCH ANALYTICS ──────────────────────────────────────────────────────────
// Analyzes all journal entries and surfaces personal performance stats,
// trophy trout tracking (25"+), species breakdown, top spots, and lure stats.
// Trophy trout = biggest fish in the batch is at least this long (inches). Max confirmed 25" on 2026-12-17.
const TROPHY_MIN_IN = 25;

function CatchAnalytics({ entries }) {
  const [view, setView] = useState("overview"); // overview | trout | species | spots | lures

  // ── Data aggregation ────────────────────────────────────────────────────────
  const data = useMemo(() => {
    if (!entries.length) return null;

    // Flatten every catch item with its parent entry context
    const allItems = [];
    for (const e of entries) {
      for (const c of (e.catch || [])) {
        allItems.push({
          ...c,
          date: e.date,
          spot: e.spot || "Unknown",
          locationId: e.locationId,
          lures: e.lures || [],
          rating: e.rating || 0,
          cond: e.conditions || {},
          waterClarity: e.waterClarity,
          entryId: e.id,
        });
      }
    }

    const totalFish = allItems.reduce((s, c) => s + (c.count || 0), 0);

    // All-time personal best across all species
    let personalBest = null;
    for (const c of allItems) {
      if (c.biggest && (!personalBest || c.biggest > personalBest.biggest)) {
        personalBest = { biggest: c.biggest, species: c.species, spot: c.spot, date: c.date };
      }
    }

    // ── Trout-specific ────────────────────────────────────────────────────────
    const troutItems = allItems.filter(c => /trout/i.test(c.species || ""));
    const totalTrout = troutItems.reduce((s, c) => s + (c.count || 0), 0);
    const trophyItems = troutItems.filter(c => (c.biggest || 0) >= TROPHY_MIN_IN);
    const trophyCount = trophyItems.length; // # of catch batches with a 25"+ fish
    const biggestTrout = troutItems.reduce((mx, c) => (!mx || (c.biggest || 0) > (mx.biggest || 0)) ? c : mx, null);

    // Size distribution buckets (using `biggest` per batch as proxy)
    const buckets = [
      { label: '<18"', min: 0, max: 17.9, color: C.textMut },
      { label: '18–21"', min: 18, max: 21.9, color: C.teal },
      { label: '22–24"', min: 22, max: TROPHY_MIN_IN - 0.1, color: C.green },
      { label: '25–26"', min: TROPHY_MIN_IN, max: 26.9, color: C.yellow }, // trophy groups start here
      { label: '27–29"', min: 27, max: 29.9, color: C.orange },
      { label: '30"+', min: 30, max: 999, color: "#ef4444" },
    ];
    const sizeDistData = buckets.map(b => ({
      label: b.label,
      color: b.color,
      count: troutItems.filter(c => {
        const big = c.biggest || c.avgLength || 0;
        return big >= b.min && big <= b.max;
      }).length,
    }));

    // Spots where 25"+ trout were caught
    const trophyBySpot = {};
    for (const c of trophyItems) {
      trophyBySpot[c.spot] = (trophyBySpot[c.spot] || 0) + 1;
    }
    const topTrophySpots = Object.entries(trophyBySpot)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([spot, count]) => ({ spot, count }));

    // Lures on trophy entries (entries that had at least one 25"+ trout batch)
    const trophyEntryIds = new Set(trophyItems.map(c => c.entryId));
    const trophyLureCounts = {};
    for (const e of entries) {
      if (trophyEntryIds.has(e.id)) {
        for (const l of (e.lures || [])) {
          const key = l.trim();
          if (key) trophyLureCounts[key] = (trophyLureCounts[key] || 0) + 1;
        }
      }
    }
    const topTrophyLures = Object.entries(trophyLureCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7)
      .map(([lure, count]) => ({ lure, count }));

    // Conditions on trophy entries (avg)
    const trophyEntries = entries.filter(e => trophyEntryIds.has(e.id));

    // ── Per-trip conditions table (honest, not averaged) ───────────────────────
    // Classify baro: the absolute level tells you a lot without needing yesterday's reading
    const baroClass = (mb) => {
      if (mb == null) return null;
      if (mb < 1010) return { label: "Low", color: C.red, note: "frontal/storm" };
      if (mb < 1014) return { label: "Mod-Low", color: C.orange, note: "transitional" };
      if (mb < 1020) return { label: "Normal", color: C.green, note: "stable" };
      return { label: "High", color: C.teal, note: "post-front" };
    };
    const trophyCondTable = trophyEntries.map(e => {
      const biggest = Math.max(...(e.catch||[]).filter(c=>/trout/i.test(c.species||"")).map(c=>c.biggest||0), 0);
      return {
        date: e.date, spot: e.spot || "Unknown", rating: e.rating, biggest,
        windSpeed: e.conditions?.windSpeed,
        windDir: e.conditions?.windDir,
        waterTemp: e.conditions?.waterTemp,
        baro: e.conditions?.baroPressure,
        baroClass: baroClass(e.conditions?.baroPressure),
      };
    }).sort((a, b) => b.biggest - a.biggest);

    // ── Wind direction frequency on trophy trips ───────────────────────────────
    const windDirFreq = {};
    for (const e of trophyEntries) {
      const dir = e.conditions?.windDir;
      if (dir) windDirFreq[dir] = (windDirFreq[dir] || 0) + 1;
    }
    const windDirData = Object.entries(windDirFreq).sort((a, b) => b[1] - a[1]).map(([dir, count]) => ({ dir, count }));

    // ── Water temp distribution (buckets, not avg) ─────────────────────────────
    const wtBuckets = [
      { label: "<58°F", min: 0, max: 57.9, color: "#60a5fa" },
      { label: "58–63°F", min: 58, max: 63.9, color: "#2dd4bf" },
      { label: "64–68°F", min: 64, max: 68.9, color: "#4ade80" },
      { label: "69–73°F", min: 69, max: 73.9, color: "#fbbf24" },
      { label: "74–78°F", min: 74, max: 78.9, color: "#f97316" },
      { label: "79°F+", min: 79, max: 999, color: "#ef4444" },
    ];
    const waterTempDist = wtBuckets.map(b => ({
      label: b.label, color: b.color,
      count: trophyEntries.filter(e => { const wt = e.conditions?.waterTemp; return wt != null && wt >= b.min && wt <= b.max; }).length,
    }));

    // ── Time of day + solunar analytics for timed 25"+ catches ────────────────
    const trophyTimedCatches = [];
    for (const e of entries) {
      for (const c of (e.catch || [])) {
        if (!/trout/i.test(c.species || "")) continue;
        if ((c.biggest || 0) < TROPHY_MIN_IN) continue;
        if (!c.time) continue;
        const parts = c.time.split(":");
        const hour = parseInt(parts[0]);
        if (isNaN(hour)) continue;
        const sol = getSolunarPeriodAtTime(e.date, c.time);
        trophyTimedCatches.push({ hour, time: c.time, date: e.date, spot: e.spot, sol, biggest: c.biggest || 0 });
      }
    }

    // 2-hour time buckets — labeled as fishing-friendly AM/PM strings
    const mkHourLabel = h => h === 0 ? "12AM" : h < 12 ? `${h}AM` : h === 12 ? "12PM" : `${h - 12}PM`;
    const hourBuckets = Array.from({ length: 12 }, (_, i) => {
      const h = i * 2;
      return {
        label: mkHourLabel(h),
        count: trophyTimedCatches.filter(t => t.hour >= h && t.hour < h + 2).length,
        peak: false,
      };
    });
    const peakBucket = hourBuckets.reduce((mx, b) => b.count > mx.count ? b : mx, hourBuckets[0]);
    hourBuckets.forEach(b => { b.peak = b.label === peakBucket.label && b.count > 0; });

    // Solunar breakdown
    let solMajor = 0, solMinor = 0, solInactive = 0;
    for (const t of trophyTimedCatches) {
      if (t.sol?.type === "major") solMajor++;
      else if (t.sol?.type === "minor") solMinor++;
      else solInactive++;
    }
    const totalTimed = trophyTimedCatches.length;

    // ── Moon phase distribution for trophy entries ─────────────────────────────
    // Uses getMoonInfo(date) for accuracy — phase is 0 (new) → 0.5 (full) → 1 (new again)
    const MOON_BUCKETS = [
      { label: "New",       emoji: "🌑", min: 0,      max: 0.0625, key: "new",    power: true  }, // excellent solunar
      { label: "Wax Cres",  emoji: "🌒", min: 0.0625, max: 0.1875, key: "wxcr",   power: false },
      { label: "1st Qtr",   emoji: "🌓", min: 0.1875, max: 0.3125, key: "fq",     power: false },
      { label: "Wax Gib",   emoji: "🌔", min: 0.3125, max: 0.4375, key: "wxgib",  power: false },
      { label: "Full",      emoji: "🌕", min: 0.4375, max: 0.5625, key: "full",   power: true  }, // excellent solunar
      { label: "Wan Gib",   emoji: "🌖", min: 0.5625, max: 0.6875, key: "wngib",  power: false },
      { label: "3rd Qtr",   emoji: "🌗", min: 0.6875, max: 0.8125, key: "lq",     power: false },
      { label: "Wan Cres",  emoji: "🌘", min: 0.8125, max: 1.0,    key: "wncr",   power: true  }, // approaching new
    ];
    const moonPhaseDist = MOON_BUCKETS.map(b => ({
      label: b.emoji,       // emoji as X-axis label
      name: b.label,
      emoji: b.emoji,
      power: b.power,
      count: trophyItems.filter(c => {
        const moon = getMoonInfo(c.date);
        const p = moon?.phase ?? 0;
        return p >= b.min && p < b.max;
      }).length,
    }));

    // ── Species breakdown ─────────────────────────────────────────────────────
    const bySpecies = {};
    for (const c of allItems) {
      const sp = c.species || "Unknown";
      if (!bySpecies[sp]) bySpecies[sp] = { species: sp, count: 0, trips: new Set(), biggest: 0, totalLen: 0, lenCount: 0 };
      bySpecies[sp].count += (c.count || 0);
      bySpecies[sp].trips.add(c.entryId);
      if ((c.biggest || 0) > bySpecies[sp].biggest) bySpecies[sp].biggest = c.biggest || 0;
      if (c.avgLength) { bySpecies[sp].totalLen += c.avgLength * (c.count || 1); bySpecies[sp].lenCount += (c.count || 1); }
    }
    const speciesList = Object.values(bySpecies)
      .map(s => ({ ...s, trips: s.trips.size, avgLength: s.lenCount ? s.totalLen / s.lenCount : null }))
      .sort((a, b) => b.count - a.count);

    // ── Top spots (all species) ───────────────────────────────────────────────
    const bySpot = {};
    for (const e of entries) {
      const sp = e.spot || "Unknown";
      if (!bySpot[sp]) bySpot[sp] = { spot: sp, trips: 0, totalFish: 0, ratingSum: 0, ratedTrips: 0, biggestTrout: 0 };
      bySpot[sp].trips++;
      bySpot[sp].totalFish += (e.catch || []).reduce((s, c) => s + (c.count || 0), 0);
      if (e.rating) { bySpot[sp].ratingSum += e.rating; bySpot[sp].ratedTrips++; }
      const troutHere = (e.catch || []).filter(c => /trout/i.test(c.species || ""));
      const bestHere = troutHere.reduce((mx, c) => Math.max(mx, c.biggest || 0), 0);
      if (bestHere > bySpot[sp].biggestTrout) bySpot[sp].biggestTrout = bestHere;
    }
    const topSpots = Object.values(bySpot)
      .map(s => ({ ...s, avgRating: s.ratedTrips ? s.ratingSum / s.ratedTrips : null }))
      .sort((a, b) => b.avgRating - a.avgRating || b.trips - a.trips)
      .slice(0, 8);

    // ── All-lure performance (4+ star trips) ─────────────────────────────────
    const lureCounts = {}, lureTop = {};
    for (const e of entries) {
      for (const l of (e.lures || [])) {
        const key = l.trim(); if (!key) continue;
        lureCounts[key] = (lureCounts[key] || 0) + 1;
        if ((e.rating || 0) >= 4) lureTop[key] = (lureTop[key] || 0) + 1;
      }
    }
    const topLures = Object.entries(lureCounts)
      .map(([lure, count]) => ({ lure, count, topCount: lureTop[lure] || 0 }))
      .sort((a, b) => b.topCount - a.topCount || b.count - a.count)
      .slice(0, 10);

    // ── Monthly trends ────────────────────────────────────────────────────────
    const monthlyMap = {};
    for (const e of entries) {
      const ym = e.date?.slice(0, 7);
      if (!ym) continue;
      if (!monthlyMap[ym]) monthlyMap[ym] = { month: ym, fish: 0, trips: 0, trout: 0 };
      monthlyMap[ym].trips++;
      monthlyMap[ym].fish += (e.catch || []).reduce((s, c) => s + (c.count || 0), 0);
      monthlyMap[ym].trout += (e.catch || []).filter(c => /trout/i.test(c.species || "")).reduce((s, c) => s + (c.count || 0), 0);
    }
    const monthlyData = Object.values(monthlyMap).sort((a, b) => a.month.localeCompare(b.month))
      .map(m => ({ ...m, label: new Date(m.month + "-15").toLocaleDateString("en-US", { month: "short", year: "2-digit" }) }));

    return {
      totalTrips: entries.length, totalFish, personalBest,
      totalTrout, trophyCount, biggestTrout, sizeDistData, topTrophySpots, topTrophyLures,
      trophyCondTable, windDirData, waterTempDist,
      trophyTimedCatches, hourBuckets, solMajor, solMinor, solInactive, totalTimed, moonPhaseDist,
      speciesList, topSpots, topLures, monthlyData,
    };
  }, [entries]);

  const subBtn = (id, label) => (
    <button onClick={() => setView(id)} style={{
      padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: view === id ? 700 : 400,
      border: `1px solid ${view === id ? C.teal : C.border}`,
      background: view === id ? C.teal + "22" : "transparent",
      color: view === id ? C.teal : C.textSec, cursor: "pointer",
    }}>{label}</button>
  );

  if (!entries.length) return (
    <Card><div style={{ color: C.textMut, textAlign: "center", padding: 40, fontSize: 14 }}>
      No journal entries yet. Log your first trip to unlock catch analytics.
    </div></Card>
  );

  if (!data) return null;

  const StarRow = ({ val }) => (
    <span style={{ color: C.yellow, fontSize: 12 }}>
      {"★".repeat(Math.round(val || 0))}{"☆".repeat(5 - Math.round(val || 0))}
    </span>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Header */}
      <div>
        <h2 style={{ color: C.text, fontSize: 22, fontWeight: 800, margin: 0 }}>Catch Analytics</h2>
        <p style={{ color: C.textSec, fontSize: 13, margin: "4px 0 0" }}>
          Personal performance across {data.totalTrips} logged trip{data.totalTrips !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Hero stats */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {[
          { label: "Trips Logged", value: data.totalTrips, color: C.teal },
          { label: "Total Fish", value: data.totalFish, color: C.green },
          { label: "Trophy Trout 25\"+", value: data.trophyCount, color: C.yellow, note: `batches w/ 25"+ fish` },
          { label: "All-Time Best", value: data.personalBest ? `${data.personalBest.biggest}"` : "—",
            color: C.orange, note: data.personalBest ? `${data.personalBest.species}` : "" },
        ].map(s => (
          <div key={s.label} style={{ background: C.card, border: `1px solid ${s.color}33`, borderRadius: 12, padding: "16px 20px", minWidth: 150, flex: 1 }}>
            <div style={{ color: C.textMut, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
            <div style={{ color: s.color, fontSize: 32, fontWeight: 800, lineHeight: 1.1, marginTop: 4 }}>{s.value}</div>
            {s.note && <div style={{ color: C.textMut, fontSize: 10, marginTop: 2 }}>{s.note}</div>}
          </div>
        ))}
      </div>

      {/* Sub-nav */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {subBtn("overview", "🎯 Trophy Trout")}
        {subBtn("species", "🐟 Species")}
        {subBtn("spots", "📍 Top Spots")}
        {subBtn("lures", "🎣 Lures")}
        {subBtn("trends", "📈 Trends")}
      </div>

      {/* ── TROPHY TROUT VIEW ── */}
      {view === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Trophy header */}
          <Card>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 28 }}>🎯</span>
              <div>
                <div style={{ color: C.text, fontWeight: 800, fontSize: 17 }}>Speckled Trout — Trophy Tracker (25"+)</div>
                <div style={{ color: C.textSec, fontSize: 12 }}>Tracks catch batches where the biggest fish was 25" or larger</div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
              {[
                { label: "Total Trout", value: data.totalTrout, color: C.teal },
                { label: "Trophy Batches (25\"+)", value: data.trophyCount, color: C.yellow },
                { label: "Personal Best", value: data.biggestTrout ? `${data.biggestTrout.biggest}"` : "—", color: C.orange, note: data.biggestTrout?.spot },
              ].map(s => (
                <div key={s.label} style={{ background: s.color + "11", border: `1px solid ${s.color}33`, borderRadius: 10, padding: "12px 16px", flex: 1, minWidth: 120 }}>
                  <div style={{ color: C.textMut, fontSize: 10, textTransform: "uppercase" }}>{s.label}</div>
                  <div style={{ color: s.color, fontSize: 26, fontWeight: 800 }}>{s.value}</div>
                  {s.note && <div style={{ color: C.textMut, fontSize: 10 }}>{s.note}</div>}
                </div>
              ))}
            </div>

            {/* Size distribution */}
            <div style={{ color: C.textSec, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
              Size Distribution (biggest fish per batch)
            </div>
            {data.sizeDistData.some(b => b.count > 0) ? (
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={data.sizeDistData} margin={{ top: 4, right: 4, left: -20, bottom: 4 }}>
                  <XAxis dataKey="label" tick={{ fill: C.textSec, fontSize: 11 }} />
                  <YAxis tick={{ fill: C.textMut, fontSize: 10 }} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text, fontSize: 12 }}
                    formatter={(v) => [v, "Batches"]} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {data.sizeDistData.map((b, i) => <Cell key={i} fill={b.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ color: C.textMut, fontSize: 13, padding: "20px 0" }}>
                No trout size data yet — add lengths when logging catches.
              </div>
            )}
          </Card>

          {/* Trophy spots + lures side by side */}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {/* Best spots for 25"+ */}
            <Card style={{ flex: 1, minWidth: 240 }}>
              <div style={{ color: C.text, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>📍 Best Spots for 25"+ Trout</div>
              {data.topTrophySpots.length ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {data.topTrophySpots.map((s, i) => (
                    <div key={s.spot} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: `1px solid ${C.border}` }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ color: C.yellow, fontWeight: 800, fontSize: 13, minWidth: 20 }}>{i + 1}.</span>
                        <span style={{ color: C.text, fontSize: 13 }}>{s.spot}</span>
                      </div>
                      <span style={{ color: C.yellow, fontWeight: 700, fontSize: 13 }}>{s.count} trip{s.count > 1 ? "s" : ""}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ color: C.textMut, fontSize: 12 }}>No 25"+ trout logged yet.</div>
              )}
            </Card>

            {/* Trophy lures */}
            <Card style={{ flex: 1, minWidth: 240 }}>
              <div style={{ color: C.text, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>🎣 Top Lures on Trophy Trips</div>
              {data.topTrophyLures.length ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {data.topTrophyLures.map((l, i) => (
                    <div key={l.lure} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0", borderBottom: `1px solid ${C.border}` }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ color: C.teal, fontWeight: 700, fontSize: 12, minWidth: 20 }}>{i + 1}.</span>
                        <span style={{ color: C.text, fontSize: 13 }}>{l.lure}</span>
                      </div>
                      <span style={{ color: C.teal, fontWeight: 600, fontSize: 12 }}>{l.count}×</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ color: C.textMut, fontSize: 12 }}>Log lures on trophy trips to see patterns.</div>
              )}
            </Card>
          </div>

          {/* ── Time of Day + Solunar ── */}
          {data.trophyCount > 0 && (
            <Card>
              <div style={{ color: C.text, fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                🕐 Time of Day — 25"+ Trout Catches
              </div>
              <div style={{ color: C.textSec, fontSize: 12, marginBottom: 12 }}>
                {data.totalTimed > 0
                  ? `${data.totalTimed} timed 25"+ catch${data.totalTimed !== 1 ? "es" : ""} across your trophy trips`
                  : "Add catch times when logging trips to unlock this analysis"}
              </div>

              {data.totalTimed > 0 ? (
                <>
                  {/* Hour-of-day bar chart */}
                  <ResponsiveContainer width="100%" height={130}>
                    <BarChart data={data.hourBuckets} margin={{ top: 4, right: 4, left: -24, bottom: 4 }}>
                      <XAxis dataKey="label" tick={{ fill: C.textSec, fontSize: 10 }} />
                      <YAxis tick={{ fill: C.textMut, fontSize: 9 }} allowDecimals={false} />
                      <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text, fontSize: 12 }}
                        formatter={v => [v, "25\"+ catches"]} />
                      <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                        {data.hourBuckets.map((b, i) => (
                          <Cell key={i} fill={b.peak ? C.yellow : b.count > 0 ? C.teal : C.border} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>

                  {/* Solunar breakdown */}
                  <div style={{ marginTop: 16, color: C.textSec, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
                    Solunar Period at Time of Catch
                  </div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {[
                      { label: "★ Major Period", count: data.solMajor, color: C.yellow, desc: "Within a major solunar window" },
                      { label: "◦ Minor Period", count: data.solMinor, color: C.purple, desc: "Within a minor solunar window" },
                      { label: "Inactive", count: data.solInactive, color: C.textMut, desc: "Outside solunar windows" },
                    ].map(s => {
                      const pct = data.totalTimed ? Math.round((s.count / data.totalTimed) * 100) : 0;
                      return (
                        <div key={s.label} style={{ flex: 1, minWidth: 110, background: s.color + "11", border: `1px solid ${s.color}33`, borderRadius: 8, padding: "10px 12px" }}>
                          <div style={{ color: s.color, fontSize: 10, fontWeight: 700, textTransform: "uppercase", marginBottom: 2 }}>{s.label}</div>
                          <div style={{ color: s.color, fontSize: 28, fontWeight: 800, lineHeight: 1 }}>{s.count}</div>
                          <div style={{ color: C.textMut, fontSize: 11, marginTop: 2 }}>{pct}% of timed catches</div>
                          {/* Mini proportion bar */}
                          <div style={{ height: 3, background: C.bg, borderRadius: 2, marginTop: 6, overflow: "hidden" }}>
                            <div style={{ width: `${pct}%`, height: "100%", background: s.color, borderRadius: 2 }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Moon phase bar chart — always shown when trophy entries exist */}
                  <div style={{ marginTop: 20 }}>
                    <div style={{ color: C.textSec, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                      Moon Phase — Trophy Trout Caught
                    </div>
                    <div style={{ color: C.textMut, fontSize: 11, marginBottom: 10 }}>
                      🌑 New & 🌕 Full moon = peak solunar power (highlighted)
                    </div>
                    <ResponsiveContainer width="100%" height={140}>
                      <BarChart data={data.moonPhaseDist} margin={{ top: 4, right: 4, left: -24, bottom: 4 }}>
                        <XAxis dataKey="label" tick={{ fill: C.textSec, fontSize: 15 }} />
                        <YAxis tick={{ fill: C.textMut, fontSize: 9 }} allowDecimals={false} />
                        <Tooltip
                          contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text, fontSize: 12 }}
                          labelStyle={{ color: C.text }}
                          itemStyle={{ color: C.text }}
                          formatter={(v, _n, props) => [v, props.payload?.name || "Fish"]}
                        />
                        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                          {data.moonPhaseDist.map((b, i) => (
                            <Cell key={i} fill={b.power ? C.yellow : b.count > 0 ? C.teal : C.border} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ color: C.textMut, fontSize: 12, padding: "8px 0" }}>
                    Log catch times on your trophy trout entries to see hourly and solunar patterns.
                  </div>
                  {/* Moon phase still shown even without times, since it's per-entry data */}
                  {data.moonPhaseDist.some(b => b.count > 0) && (
                    <div style={{ marginTop: 16 }}>
                      <div style={{ color: C.textSec, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                        Moon Phase — Trophy Trout Caught
                      </div>
                      <div style={{ color: C.textMut, fontSize: 11, marginBottom: 10 }}>
                        🌑 New & 🌕 Full moon = peak solunar power (highlighted)
                      </div>
                      <ResponsiveContainer width="100%" height={140}>
                        <BarChart data={data.moonPhaseDist} margin={{ top: 4, right: 4, left: -24, bottom: 4 }}>
                          <XAxis dataKey="label" tick={{ fill: C.textSec, fontSize: 15 }} />
                          <YAxis tick={{ fill: C.textMut, fontSize: 9 }} allowDecimals={false} />
                          <Tooltip
                            contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text, fontSize: 12 }}
                            labelStyle={{ color: C.text }}
                            itemStyle={{ color: C.text }}
                            formatter={(v, _n, props) => [v, props.payload?.name || "Fish"]}
                          />
                          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                            {data.moonPhaseDist.map((b, i) => (
                              <Cell key={i} fill={b.power ? C.yellow : b.count > 0 ? C.teal : C.border} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </>
              )}
            </Card>
          )}

          {/* ── Trophy conditions profile (per-trip, not averaged) ── */}
          {data.trophyCount > 0 && (
            <Card>
              <div style={{ color: C.text, fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                ⚡ Trophy Trip Conditions Profile
              </div>
              <div style={{ color: C.textSec, fontSize: 12, marginBottom: 14 }}>
                Actual conditions on each 25"+ trip — sorted by biggest fish. No averages.
              </div>

              {/* Per-trip conditions table */}
              <div style={{ overflowX: "auto", marginBottom: 20 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr style={{ color: C.textMut, fontSize: 10, textTransform: "uppercase" }}>
                      <th style={{ textAlign: "left", padding: "4px 8px 8px 0", fontWeight: 600 }}>Date / Spot</th>
                      <th style={{ textAlign: "right", padding: "4px 8px 8px", fontWeight: 600 }}>Best</th>
                      <th style={{ textAlign: "right", padding: "4px 8px 8px", fontWeight: 600 }}>Wind</th>
                      <th style={{ textAlign: "right", padding: "4px 8px 8px", fontWeight: 600 }}>Water Temp</th>
                      <th style={{ textAlign: "right", padding: "4px 8px 8px", fontWeight: 600 }}>Baro</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.trophyCondTable.map((row, i) => (
                      <tr key={row.date + i} style={{ borderTop: `1px solid ${C.border}`, background: i % 2 === 0 ? "transparent" : C.bg + "88" }}>
                        <td style={{ padding: "8px 8px 8px 0" }}>
                          <div style={{ color: C.text, fontWeight: 600 }}>{row.spot}</div>
                          <div style={{ color: C.textMut, fontSize: 10 }}>{new Date(row.date + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</div>
                        </td>
                        <td style={{ textAlign: "right", padding: "8px", color: C.yellow, fontWeight: 800, fontSize: 14 }}>
                          {row.biggest ? `${row.biggest}"` : "—"}
                        </td>
                        <td style={{ textAlign: "right", padding: "8px", color: C.accent }}>
                          {row.windSpeed != null ? `${row.windSpeed.toFixed(0)} mph` : "—"}
                          {row.windDir ? <span style={{ color: C.textMut, fontSize: 10, marginLeft: 4 }}>{row.windDir}</span> : null}
                        </td>
                        <td style={{ textAlign: "right", padding: "8px" }}>
                          {row.waterTemp != null ? (
                            <span style={{ color: row.waterTemp < 64 ? "#60a5fa" : row.waterTemp < 72 ? C.green : row.waterTemp < 78 ? C.yellow : C.orange, fontWeight: 600 }}>
                              {row.waterTemp.toFixed(1)}°F
                            </span>
                          ) : <span style={{ color: C.textMut }}>—</span>}
                        </td>
                        <td style={{ textAlign: "right", padding: "8px" }}>
                          {row.baroClass ? (
                            <span style={{ color: row.baroClass.color, fontWeight: 600 }}>
                              {row.baro?.toFixed(0)} <span style={{ fontSize: 10, fontWeight: 400 }}>{row.baroClass.label}</span>
                            </span>
                          ) : <span style={{ color: C.textMut }}>—</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Wind direction frequency + water temp distribution side by side */}
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {/* Wind direction frequency */}
                {data.windDirData.length > 0 && (
                  <div style={{ flex: 1, minWidth: 180 }}>
                    <div style={{ color: C.textSec, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                      Wind Direction on Trophy Trips
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                      {data.windDirData.map(w => {
                        const maxCount = data.windDirData[0].count;
                        const pct = maxCount ? (w.count / maxCount) * 100 : 0;
                        // Color by direction — SE/E/S favorable for TX coast wading
                        const isFav = /^(SE|E|ESE|ENE|S|SSE)$/.test(w.dir);
                        const color = isFav ? C.green : /^(N|NNW|NW|NNE|NE)$/.test(w.dir) ? C.accent : C.teal;
                        return (
                          <div key={w.dir} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ color: C.textSec, fontSize: 11, minWidth: 32, textAlign: "right" }}>{w.dir}</span>
                            <div style={{ flex: 1, height: 12, background: C.bg, borderRadius: 3, overflow: "hidden" }}>
                              <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 3 }} />
                            </div>
                            <span style={{ color: color, fontWeight: 700, fontSize: 11, minWidth: 20 }}>{w.count}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ color: C.textMut, fontSize: 10, marginTop: 6 }}>
                      <span style={{ color: C.green }}>■</span> SE/E/S favorable &nbsp;
                      <span style={{ color: C.accent }}>■</span> N/NW front
                    </div>
                  </div>
                )}

                {/* Water temp distribution */}
                {data.waterTempDist.some(b => b.count > 0) && (
                  <div style={{ flex: 1, minWidth: 180 }}>
                    <div style={{ color: C.textSec, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                      Water Temp on Trophy Trips
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                      {data.waterTempDist.map(b => {
                        const maxCount = Math.max(...data.waterTempDist.map(x => x.count), 1);
                        return (
                          <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ color: C.textSec, fontSize: 10, minWidth: 54, textAlign: "right" }}>{b.label}</span>
                            <div style={{ flex: 1, height: 12, background: C.bg, borderRadius: 3, overflow: "hidden" }}>
                              <div style={{ width: `${(b.count / maxCount) * 100}%`, height: "100%", background: b.color, borderRadius: 3 }} />
                            </div>
                            <span style={{ color: b.count > 0 ? b.color : C.textMut, fontWeight: b.count > 0 ? 700 : 400, fontSize: 11, minWidth: 16 }}>{b.count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>
      )}

      {/* ── SPECIES VIEW ── */}
      {view === "species" && (
        <Card>
          <div style={{ color: C.text, fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Species Breakdown</div>
          {data.speciesList.length ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {/* Header */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 80px 80px 60px", gap: 8, padding: "6px 10px", color: C.textMut, fontSize: 10, textTransform: "uppercase", borderBottom: `1px solid ${C.border}` }}>
                <div>Species</div><div style={{ textAlign: "right" }}>Total</div>
                <div style={{ textAlign: "right" }}>Best</div><div style={{ textAlign: "right" }}>Avg"</div>
                <div style={{ textAlign: "right" }}>Trips</div>
              </div>
              {data.speciesList.map((s, i) => {
                const isTrout = /trout/i.test(s.species);
                return (
                  <div key={s.species} style={{
                    display: "grid", gridTemplateColumns: "1fr 80px 80px 80px 60px", gap: 8,
                    padding: "10px 10px", borderRadius: 8, alignItems: "center",
                    background: isTrout ? C.teal + "0d" : i % 2 === 0 ? "transparent" : C.bg,
                    border: isTrout ? `1px solid ${C.teal}33` : "1px solid transparent",
                  }}>
                    <div style={{ color: C.text, fontWeight: isTrout ? 700 : 400, fontSize: 13 }}>
                      {isTrout ? "🎯 " : "🐟 "}{s.species}
                    </div>
                    <div style={{ textAlign: "right", color: C.green, fontWeight: 700, fontSize: 14 }}>{s.count}</div>
                    <div style={{ textAlign: "right", color: C.orange, fontSize: 13 }}>{s.biggest ? `${s.biggest}"` : "—"}</div>
                    <div style={{ textAlign: "right", color: C.textSec, fontSize: 13 }}>{s.avgLength ? `${s.avgLength.toFixed(1)}"` : "—"}</div>
                    <div style={{ textAlign: "right", color: C.textMut, fontSize: 12 }}>{s.trips}</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ color: C.textMut, fontSize: 13 }}>No catch data yet.</div>
          )}
        </Card>
      )}

      {/* ── SPOTS VIEW ── */}
      {view === "spots" && (
        <Card>
          <div style={{ color: C.text, fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Top Spots — Ranked by Rating</div>
          {data.topSpots.length ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 70px 70px 70px", gap: 8, padding: "6px 10px", color: C.textMut, fontSize: 10, textTransform: "uppercase", borderBottom: `1px solid ${C.border}` }}>
                <div>Spot</div><div style={{ textAlign: "right" }}>Trips</div>
                <div style={{ textAlign: "right" }}>Avg ★</div>
                <div style={{ textAlign: "right" }}>Fish</div>
                <div style={{ textAlign: "right" }}>Best Trout</div>
              </div>
              {data.topSpots.map((s, i) => (
                <div key={s.spot} style={{
                  display: "grid", gridTemplateColumns: "1fr 60px 70px 70px 70px", gap: 8,
                  padding: "10px 10px", borderRadius: 8, alignItems: "center",
                  background: i % 2 === 0 ? "transparent" : C.bg,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ color: C.textMut, fontSize: 11 }}>#{i + 1}</span>
                    <span style={{ color: C.text, fontSize: 13 }}>{s.spot}</span>
                  </div>
                  <div style={{ textAlign: "right", color: C.textSec, fontSize: 13 }}>{s.trips}</div>
                  <div style={{ textAlign: "right", fontSize: 13 }}>
                    {s.avgRating ? <span style={{ color: C.yellow }}>{s.avgRating.toFixed(1)}★</span> : <span style={{ color: C.textMut }}>—</span>}
                  </div>
                  <div style={{ textAlign: "right", color: C.green, fontWeight: 600, fontSize: 13 }}>{s.totalFish || "—"}</div>
                  <div style={{ textAlign: "right", color: C.orange, fontSize: 13 }}>{s.biggestTrout ? `${s.biggestTrout}"` : "—"}</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ color: C.textMut, fontSize: 13 }}>No spot data yet.</div>
          )}
        </Card>
      )}

      {/* ── LURES VIEW ── */}
      {view === "lures" && (
        <Card>
          <div style={{ color: C.text, fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Lure Performance</div>
          <div style={{ color: C.textSec, fontSize: 12, marginBottom: 14 }}>
            "Top trips" = 4★+ rated entries. Sorted by how often a lure appears in your best trips.
          </div>
          {data.topLures.length ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 100px", gap: 8, padding: "6px 10px", color: C.textMut, fontSize: 10, textTransform: "uppercase", borderBottom: `1px solid ${C.border}` }}>
                <div>Lure</div><div style={{ textAlign: "right" }}>All Trips</div><div style={{ textAlign: "right" }}>Top Trips (4★+)</div>
              </div>
              {data.topLures.map((l, i) => {
                const pct = l.count ? l.topCount / l.count : 0;
                return (
                  <div key={l.lure} style={{ padding: "10px 10px", borderRadius: 8, background: i % 2 === 0 ? "transparent" : C.bg }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 100px", gap: 8, alignItems: "center", marginBottom: 4 }}>
                      <span style={{ color: C.text, fontSize: 13 }}>{l.lure}</span>
                      <span style={{ textAlign: "right", color: C.textSec, fontSize: 13 }}>{l.count}</span>
                      <span style={{ textAlign: "right", color: C.yellow, fontWeight: l.topCount > 0 ? 700 : 400, fontSize: 13 }}>
                        {l.topCount > 0 ? `${l.topCount} (${(pct * 100).toFixed(0)}%)` : "—"}
                      </span>
                    </div>
                    {/* Mini bar showing top-trip rate */}
                    <div style={{ height: 3, background: C.bg, borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ width: `${pct * 100}%`, height: "100%", background: pct > 0.5 ? C.green : pct > 0.25 ? C.yellow : C.teal, borderRadius: 2 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ color: C.textMut, fontSize: 13 }}>Log lures on your trips to see performance data.</div>
          )}
        </Card>
      )}

      {/* ── TRENDS VIEW ── */}
      {view === "trends" && (
        <Card>
          <div style={{ color: C.text, fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Monthly Catch Trends</div>
          {data.monthlyData.length >= 2 ? (
            <>
              <div style={{ color: C.textSec, fontSize: 12, marginBottom: 12 }}>
                Fish caught per month across all logged trips
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={data.monthlyData} margin={{ top: 4, right: 4, left: -20, bottom: 4 }}>
                  <XAxis dataKey="label" tick={{ fill: C.textSec, fontSize: 10 }} />
                  <YAxis tick={{ fill: C.textMut, fontSize: 10 }} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text, fontSize: 12 }}
                    formatter={(v, n) => [v, n === "trout" ? "Speckled Trout" : "Total Fish"]} />
                  <Legend wrapperStyle={{ color: C.textSec, fontSize: 11 }} />
                  <Bar dataKey="fish" name="Total Fish" fill={C.teal} radius={[3, 3, 0, 0]} />
                  <Bar dataKey="trout" name="Trout" fill={C.yellow} radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div style={{ marginTop: 16, color: C.textSec, fontSize: 11, textTransform: "uppercase", marginBottom: 8 }}>Trips per month</div>
              <ResponsiveContainer width="100%" height={80}>
                <BarChart data={data.monthlyData} margin={{ top: 2, right: 4, left: -20, bottom: 2 }}>
                  <XAxis dataKey="label" tick={{ fill: C.textMut, fontSize: 9 }} />
                  <YAxis tick={{ fill: C.textMut, fontSize: 9 }} allowDecimals={false} />
                  <Bar dataKey="trips" name="Trips" fill={C.green} radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </>
          ) : (
            <div style={{ color: C.textMut, fontSize: 13, padding: "20px 0" }}>
              Need at least 2 months of entries to show trends. Keep logging!
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

const NAV=[
  {id:"dashboard",label:"Dashboard",Icon:BarChart2},
  {id:"patterns",label:"Pattern Matcher",Icon:Search},
  {id:"forecast",label:"Forecast",Icon:CalendarDays},
  {id:"journal",label:"Journal",Icon:BookOpen},
  {id:"analytics",label:"Analytics",Icon:TrendingUp},
  {id:"settings",label:"Settings",Icon:Settings},
];

// Phone backup reminder: the sidebar BackupWidget isn't shown on phones, and
// Safari can clear a site's data, so remind phone users to export every 7 days.
// "Later" hides it for 3 days. Shown on Dashboard, Journal and Settings.
const BACKUP_EVERY_DAYS=7, BACKUP_SNOOZE_DAYS=3;
function MobileBackupReminder({journalCount}){
  const [lastExp,setLastExp]=useState(loadLastExported);
  const [snoozeUntil,setSnoozeUntil]=useState(()=>{ try{return +localStorage.getItem("txfish_backup_snooze")||0;}catch(e){return 0;} });
  useEffect(()=>{
    const onExp=e=>setLastExp(e.detail||loadLastExported());
    window.addEventListener("txfish-exported",onExp);
    return ()=>window.removeEventListener("txfish-exported",onExp);
  },[]);
  if(!journalCount) return null;
  const daysSince=lastExp?Math.floor((Date.now()-new Date(lastExp).getTime())/86400000):null;
  const due=daysSince===null||daysSince>=BACKUP_EVERY_DAYS;
  if(!due||Date.now()<snoozeUntil) return null;
  const later=()=>{ const t=Date.now()+BACKUP_SNOOZE_DAYS*86400000; try{localStorage.setItem("txfish_backup_snooze",String(t));}catch(e){} setSnoozeUntil(t); };
  return (
    <div role="status" style={{display:"flex",alignItems:"center",gap:10,marginBottom:12,borderRadius:10,border:`1px solid ${C.orange}44`,background:C.orange+"11",padding:"10px 12px"}}>
      <div style={{flex:1,minWidth:0}}>
        <div style={{color:C.orange,fontSize:12,fontWeight:700}}>⚠️ {journalCount} {journalCount===1?"trip":"trips"} · {daysSince===null?"never backed up":`last backup ${daysSince}d ago`}</div>
        <div style={{color:C.textMut,fontSize:11,marginTop:2,lineHeight:1.35}}>Trips live only on this phone. Save a backup to Files.</div>
      </div>
      <button onClick={()=>exportJournal()} style={{background:C.orange+"22",border:`1px solid ${C.orange}55`,color:C.orange,borderRadius:6,padding:"7px 10px",fontSize:12,fontWeight:700,cursor:"pointer",flexShrink:0}}>💾 Export</button>
      <button onClick={later} aria-label="Remind me later" style={{background:"none",border:"none",color:C.textMut,fontSize:11,cursor:"pointer",padding:"7px 2px",flexShrink:0}}>Later</button>
    </div>
  );
}

function BackupWidget({journalCount,sidebarOpen}){
  const [lastExp,setLastExp]=useState(loadLastExported);
  useEffect(()=>{
    const onExp=e=>setLastExp(e.detail||loadLastExported());
    window.addEventListener("txfish-exported",onExp);
    return ()=>window.removeEventListener("txfish-exported",onExp);
  },[]);
  const [justSaved,setJustSaved]=useState(false);

  if(!journalCount||!sidebarOpen) return null;

  // Days since last export
  const daysSince=lastExp
    ? Math.floor((Date.now()-new Date(lastExp).getTime())/86400000)
    : null;
  const neverBacked=daysSince===null;
  const stale=daysSince!==null&&daysSince>7;
  const urgent=neverBacked||stale;
  const borderColor=urgent?C.orange:C.green;
  const bg=urgent?C.orange+"11":C.green+"11";

  function doExport(){
    exportJournal().then(ok=>{
      if(!ok) return;
      setLastExp(new Date().toISOString());
      setJustSaved(true);
      setTimeout(()=>setJustSaved(false),2500);
    });
  }

  return (
    <div style={{marginTop:8,borderRadius:8,border:`1px solid ${borderColor}44`,background:bg,padding:"8px 10px"}}>
      <div style={{color:urgent?C.orange:C.green,fontSize:10,fontWeight:700,marginBottom:4,display:"flex",alignItems:"center",gap:5}}>
        {urgent?"⚠️":"✅"} {journalCount} {journalCount===1?"entry":"entries"}
      </div>
      <div style={{color:C.textMut,fontSize:9,marginBottom:6,lineHeight:1.4}}>
        {neverBacked?"Never backed up"
          :stale?`Last backup ${daysSince}d ago`
          :`Backed up ${daysSince===0?"today":`${daysSince}d ago`}`}
      </div>
      <button onClick={doExport}
        style={{width:"100%",background:urgent?C.orange+"22":C.green+"22",border:`1px solid ${borderColor}55`,color:borderColor,borderRadius:5,padding:"5px 0",fontSize:10,fontWeight:700,cursor:"pointer"}}>
        {justSaved?"✅ Saved!":"💾 Export Backup"}
      </button>
    </div>
  );
}

// ── Mobile detection hook ─────────────────────────────────────────────────────
function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.innerWidth < 700);
  useEffect(() => {
    const fn = () => setMobile(window.innerWidth < 700);
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);
  return mobile;
}

function App() {
  const prefs=useMemo(loadPrefs,[]);
  const [tab,setTab]=useState("dashboard");
  const [location,setLocation]=useState(LOCATION_MAP[prefs.locationId]||LOCATION_MAP["corpus-christi"]);
  setSolunarLocation(location.lat, location.lon);
  prefetchTides(location.noaa); // save tides for offline even if Forecast is never opened
  const [journal,setJournal]=useState(loadJournal);
  const [weights,setWeights]=useState(prefs.weights||getBayPresetWeights(prefs.locationId||"corpus-christi"));
  const [sidebarOpen,setSidebarOpen]=useState(true);
  const isMobile = useIsMobile();

  function handleLocation(loc){ setLocation(loc); savePrefs({...loadPrefs(),locationId:loc.id}); }
  function handleWeights(w){ setWeights(w); savePrefs({...loadPrefs(),weights:w}); }
  function addEntry(e){ const u=[e,...journal]; setJournal(u); saveJournal(u); }
  function editEntry(e){ const u=journal.map(j=>j.id===e.id?e:j); setJournal(u); saveJournal(u); }
  function deleteEntry(id){ const u=journal.filter(j=>j.id!==id); setJournal(u); saveJournal(u); }

  // ── Mobile layout ────────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'Segoe UI',system-ui,sans-serif",color:C.text,display:"flex",flexDirection:"column"}}>
        {/* Mobile top header */}
        <div style={{background:"#07101f",borderBottom:`1px solid ${C.border}`,padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,paddingTop:"calc(env(safe-area-inset-top) + 10px)"}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <Fish size={20} style={{color:C.teal}}/>
            <div>
              <div style={{color:C.text,fontWeight:800,fontSize:14,lineHeight:1}}>TX Coastal</div>
              <div style={{color:C.textMut,fontSize:9,textTransform:"uppercase",letterSpacing:"0.07em"}}>Fishing Intel</div>
            </div>
          </div>
          {location&&<div style={{background:C.accent+"18",border:`1px solid ${C.accent}33`,borderRadius:8,padding:"4px 10px",textAlign:"right"}}>
            <div style={{color:C.textMut,fontSize:9,textTransform:"uppercase"}}>Bay</div>
            <div style={{color:C.accent,fontSize:11,fontWeight:700}}>{location.shortName}</div>
          </div>}
        </div>

        {/* Main scrollable content */}
        <div style={{flex:1,overflowY:"auto",padding:"14px 12px 90px 12px",WebkitOverflowScrolling:"touch"}}>
          {(tab==="dashboard"||tab==="journal"||tab==="settings")&&<MobileBackupReminder journalCount={journal.length}/>}
          {tab==="dashboard"&&<Dashboard location={location}/>}
          {tab==="patterns"&&<PatternMatcher location={location} journalEntries={journal} weights={weights} setWeights={handleWeights}/>}
          {tab==="forecast"&&<ForecastTab location={location} journalEntries={journal} weights={weights}/>}
          {tab==="journal"&&<Journal entries={journal} onAdd={addEntry} onEdit={editEntry} onDelete={deleteEntry}/>}
          {tab==="analytics"&&<CatchAnalytics entries={journal}/>}
          {tab==="settings"&&<SettingsPanel location={location} setLocation={handleLocation} onRecover={entries=>{setJournal(entries);saveJournal(entries);}}/>}
        </div>

        {/* Mobile bottom tab bar */}
        <div style={{
          position:"fixed",bottom:0,left:0,right:0,
          background:"#07101f",
          borderTop:`1px solid ${C.border}`,
          display:"flex",
          paddingBottom:"env(safe-area-inset-bottom)",
          zIndex:1000,
        }}>
          {NAV.map(({id,label,Icon})=>{
            const a=tab===id;
            return (
              <button key={id} onClick={()=>setTab(id)}
                style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"8px 2px",background:"none",border:"none",cursor:"pointer",gap:3,WebkitTapHighlightColor:"transparent",minHeight:56}}>
                <Icon size={22} style={{color:a?C.teal:C.textSec}}/>
                <span style={{fontSize:9,color:a?C.teal:C.textSec,fontWeight:a?700:400,lineHeight:1}}>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Desktop layout (unchanged) ───────────────────────────────────────────────
  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",fontFamily:"'Segoe UI',system-ui,sans-serif",color:C.text}}>
      <div style={{width:sidebarOpen?220:60,background:"#07101f",borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",padding:sidebarOpen?"20px 12px":"20px 8px",transition:"width 0.2s",flexShrink:0,gap:4,position:"sticky",top:0,height:"100vh",overflowY:"auto",boxSizing:"border-box"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20,cursor:"pointer",padding:"4px 4px"}} onClick={()=>setSidebarOpen(!sidebarOpen)} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();(()=>setSidebarOpen(!sidebarOpen))();}}} aria-label={sidebarOpen?"Collapse sidebar":"Expand sidebar"}>
          <Fish size={24} style={{color:C.teal,flexShrink:0}}/>
          {sidebarOpen&&<div><div style={{color:C.text,fontWeight:800,fontSize:14,lineHeight:1}}>TX Coastal</div><div style={{color:C.textMut,fontSize:9,textTransform:"uppercase",letterSpacing:"0.07em"}}>Fishing Intel</div></div>}
        </div>
        {sidebarOpen&&location&&<div style={{background:C.accent+"11",border:`1px solid ${C.accent}22`,borderRadius:8,padding:"8px 10px",marginBottom:12}}>
          <div style={{color:C.textMut,fontSize:9,textTransform:"uppercase"}}>Active</div>
          <div style={{color:C.accent,fontSize:12,fontWeight:700,marginTop:1}}>{location.shortName}</div>
        </div>}
        {NAV.map(({id,label,Icon})=>{
          const a=tab===id;
          return <button key={id} onClick={()=>setTab(id)}
            style={{display:"flex",alignItems:"center",gap:10,background:a?C.teal+"22":"none",border:`1px solid ${a?C.teal+"55":"transparent"}`,borderRadius:8,padding:sidebarOpen?"10px 12px":"10px",cursor:"pointer",width:"100%",justifyContent:sidebarOpen?"flex-start":"center",marginBottom:2}}>
            <Icon size={18} style={{color:a?C.teal:C.textSec,flexShrink:0}}/>
            {sidebarOpen&&<span style={{color:a?C.teal:C.textSec,fontSize:14,fontWeight:a?700:400}}>{label}</span>}
          </button>;
        })}
        <BackupWidget journalCount={journal.length} sidebarOpen={sidebarOpen}/>
        {sidebarOpen&&<div style={{marginTop:"auto",paddingTop:12,color:C.textMut,fontSize:9,textAlign:"center"}}>NOAA · Open-Meteo · USGS</div>}
      </div>

      <div style={{flex:1,padding:28,overflowY:"auto",maxHeight:"100vh"}}>
        {tab==="dashboard"&&<Dashboard location={location}/>}
        {tab==="patterns"&&<PatternMatcher location={location} journalEntries={journal} weights={weights} setWeights={handleWeights}/>}
        {tab==="forecast"&&<ForecastTab location={location} journalEntries={journal} weights={weights}/>}
        {tab==="journal"&&<Journal entries={journal} onAdd={addEntry} onEdit={editEntry} onDelete={deleteEntry}/>}
        {tab==="analytics"&&<CatchAnalytics entries={journal}/>}
        {tab==="settings"&&<SettingsPanel location={location} setLocation={handleLocation} onRecover={entries=>{setJournal(entries);saveJournal(entries);}}/>}
      </div>
    </div>
  );
}


export default App;
