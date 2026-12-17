"use strict";

function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef
} = React;
const {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} = Recharts;

// ─── ICON COMPONENTS ──────────────────────────────────────────────────────────
const I = ({
  d,
  size = 16,
  style = {},
  fill = "none"
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: fill,
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: style
}, Array.isArray(d) ? d.map((path, i) => /*#__PURE__*/React.createElement("path", {
  key: i,
  d: path
})) : /*#__PURE__*/React.createElement("path", {
  d: d
}));
const Wind = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: "M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"
}));
const Droplets = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"
}));
const Thermometer = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"]
}));
const Moon = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
  fill: "currentColor"
}));
const MapPin = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z", "M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6"]
}));
const Settings = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6", "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"]
}));
const BookOpen = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z", "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"]
}));
const BarChart2 = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M18 20V10", "M12 20V4", "M6 20v-6"]
}));
const Plus = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M12 5v14", "M5 12h14"]
}));
const X = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M18 6 6 18", "M6 6l12 12"]
}));
const Search = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", "M21 21l-4.35-4.35"]
}));
const ArrowUp = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M12 19V5", "M5 12l7-7 7 7"]
}));
const ArrowDown = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M12 5v14", "M19 12l-7 7-7-7"]
}));
const Minus = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: "M5 12h14"
}));
const RefreshCw = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M23 4v6h-6", "M1 20v-6h6", "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"]
}));
const Filter = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z"
}));
const Fish = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6z", "M18 12v.5", "M16 17.93a9.77 9.77 0 0 1 0-11.86", "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 3.98-.23 7.76 1.34 9.5C5.58 16.03 7 14 7 10.67z"]
}));
const Star = ({
  size = 16,
  style = {},
  fill = "none"
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: fill,
  stroke: "currentColor",
  strokeWidth: "2",
  style: style
}, /*#__PURE__*/React.createElement("polygon", {
  points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
}));
const ChevronDown = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: "M6 9l6 6 6-6"
}));
const ChevronRight = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: "M9 18l6-6-6-6"
}));
const Waves = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1", "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1", "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"]
}));
const Gauge = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M12 2a10 10 0 0 1 7.38 16.75", "M12 2a10 10 0 0 0-7.38 16.75", "M12 8v4", "M12 16h.01"]
}));
const CloudRain = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25", "M8 19v1", "M8 23v1", "M12 21v2", "M12 17v1", "M16 19v1", "M16 23v1"]
}));
const CheckCircle = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "M22 4 12 14.01l-3-3"]
}));
const CalendarDays = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M8 2v3", "M16 2v3", "M3 8h18", "M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z", "M8 13h.01", "M12 13h.01", "M16 13h.01", "M8 17h.01", "M12 17h.01"]
}));
const TrendingUp = p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
  d: ["M22 7 13.5 15.5 8.5 10.5 2 17", "M16 7h6v6"]
}));
const Loader = ({
  size = 16,
  style = {}
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  style: {
    animation: "spin 1s linear infinite",
    ...style
  }
}, /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "2",
  x2: "12",
  y2: "6"
}), /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "18",
  x2: "12",
  y2: "22"
}), /*#__PURE__*/React.createElement("line", {
  x1: "4.93",
  y1: "4.93",
  x2: "7.76",
  y2: "7.76"
}), /*#__PURE__*/React.createElement("line", {
  x1: "16.24",
  y1: "16.24",
  x2: "19.07",
  y2: "19.07"
}), /*#__PURE__*/React.createElement("line", {
  x1: "2",
  y1: "12",
  x2: "6",
  y2: "12"
}), /*#__PURE__*/React.createElement("line", {
  x1: "18",
  y1: "12",
  x2: "22",
  y2: "12"
}), /*#__PURE__*/React.createElement("line", {
  x1: "4.93",
  y1: "19.07",
  x2: "7.76",
  y2: "16.24"
}), /*#__PURE__*/React.createElement("line", {
  x1: "16.24",
  y1: "7.76",
  x2: "19.07",
  y2: "4.93"
}));

// ─── LOCATION CONFIGURATION ────────────────────────────────────────────────
const REGIONS = [{
  region: "Upper Coast — Sabine to Brazosport",
  locations: [{
    id: "sabine-pass",
    name: "Sabine Pass / Sabine Lake",
    shortName: "Sabine Pass",
    noaa: "8770570",
    lat: 29.7272,
    lon: -93.8733,
    gauges: [{
      id: "08041780",
      name: "Sabine River nr Bon Wier"
    }]
  }, {
    id: "port-arthur",
    name: "Port Arthur / Taylor Bayou",
    shortName: "Port Arthur",
    noaa: "8770475",
    lat: 29.8671,
    lon: -93.9304,
    gauges: [{
      id: "08041780",
      name: "Sabine River nr Bon Wier"
    }]
  }, {
    id: "galveston",
    name: "Galveston / West Bay",
    shortName: "Galveston",
    noaa: "8771450",
    lat: 29.3013,
    lon: -94.7977,
    gauges: [{
      id: "08077600",
      name: "Dickinson Bayou"
    }]
  }, {
    id: "eagle-point",
    name: "Upper Galveston Bay / Trinity Bay",
    shortName: "Trinity Bay",
    noaa: "8771013",
    lat: 29.4803,
    lon: -94.9197,
    gauges: [{
      id: "08066500",
      name: "Trinity River nr Liberty"
    }]
  }, {
    id: "san-luis-pass",
    name: "San Luis Pass / Christmas Bay",
    shortName: "San Luis Pass",
    noaa: "8771341",
    lat: 29.0942,
    lon: -95.1142,
    gauges: [{
      id: "08077600",
      name: "Dickinson Bayou"
    }]
  }, {
    id: "freeport",
    name: "Freeport / Brazos River Mouth",
    shortName: "Freeport",
    noaa: "8772447",
    lat: 28.9444,
    lon: -95.3119,
    gauges: [{
      id: "08116650",
      name: "Brazos River at Richmond"
    }]
  }]
}, {
  region: "Middle Upper Coast — Matagorda / Lavaca",
  locations: [{
    id: "sargent",
    name: "East Matagorda Bay / Sargent",
    shortName: "E. Matagorda",
    noaa: "8772985",
    lat: 28.7683,
    lon: -95.6242,
    gauges: [{
      id: "08162500",
      name: "Colorado River at Bay City"
    }]
  }, {
    id: "palacios",
    name: "Matagorda Bay / Palacios",
    shortName: "Palacios",
    noaa: "8773037",
    lat: 28.7072,
    lon: -96.2158,
    gauges: [{
      id: "08162500",
      name: "Colorado River at Bay City"
    }, {
      id: "08164000",
      name: "Lavaca River nr Edna"
    }]
  }, {
    id: "port-lavaca",
    name: "Lavaca Bay / Port Lavaca",
    shortName: "Port Lavaca",
    noaa: "8773037",
    lat: 28.6383,
    lon: -96.6272,
    gauges: [{
      id: "08164000",
      name: "Lavaca River nr Edna"
    }]
  }, {
    id: "port-oconnor",
    name: "Espiritu Santo Bay / Port O'Connor",
    shortName: "Port O'Connor",
    noaa: "8776604",
    lat: 28.4619,
    lon: -96.3997,
    gauges: [{
      id: "08164000",
      name: "Lavaca River nr Edna"
    }, {
      id: "08188500",
      name: "Guadalupe River at Tivoli"
    }]
  }]
}, {
  region: "Middle Coast — San Antonio / Aransas",
  locations: [{
    id: "seadrift",
    name: "San Antonio Bay / Seadrift",
    shortName: "Seadrift",
    noaa: "8775241",
    lat: 28.4083,
    lon: -96.7147,
    gauges: [{
      id: "08188500",
      name: "Guadalupe River at Tivoli"
    }]
  }, {
    id: "rockport",
    name: "Aransas / Copano Bay / Rockport",
    shortName: "Rockport",
    noaa: "8774770",
    lat: 28.0211,
    lon: -97.0472,
    gauges: [{
      id: "08188500",
      name: "Guadalupe River"
    }, {
      id: "08189500",
      name: "Mission River at Refugio"
    }]
  }, {
    id: "aransas-pass",
    name: "Aransas Pass / Port Aransas",
    shortName: "Port Aransas",
    noaa: "8775792",
    lat: 27.8400,
    lon: -97.0611,
    gauges: [{
      id: "08189500",
      name: "Mission River"
    }, {
      id: "08190000",
      name: "Aransas River at Skidmore"
    }]
  }]
}, {
  region: "Corpus Christi Area",
  locations: [{
    id: "corpus-christi",
    name: "Corpus Christi Bay",
    shortName: "Corpus Christi",
    noaa: "8775870",
    lat: 27.8006,
    lon: -97.0647,
    gauges: [{
      id: "08211500",
      name: "Nueces River at Calallen"
    }]
  }, {
    id: "baffin-bay",
    name: "Baffin Bay / Land Cut",
    shortName: "Baffin Bay",
    noaa: "8775870",
    lat: 27.2833,
    lon: -97.3833,
    gauges: [{
      id: "08211500",
      name: "Nueces River at Calallen"
    }]
  }]
}, {
  region: "Lower Coast — Laguna Madre",
  locations: [{
    id: "upper-laguna",
    name: "Upper Laguna Madre / Port Mansfield",
    shortName: "Port Mansfield",
    noaa: "8778490",
    lat: 26.5583,
    lon: -97.4267,
    gauges: [{
      id: "08470400",
      name: "Arroyo Colorado at Harlingen"
    }]
  }, {
    id: "lower-laguna",
    name: "Lower Laguna Madre / South Padre",
    shortName: "South Padre",
    noaa: "8779770",
    lat: 26.0667,
    lon: -97.1667,
    gauges: [{
      id: "08470400",
      name: "Arroyo Colorado at Harlingen"
    }]
  }, {
    id: "port-isabel",
    name: "Brazos Santiago Pass / Port Isabel",
    shortName: "Port Isabel",
    noaa: "8779770",
    lat: 26.0667,
    lon: -97.2167,
    gauges: [{
      id: "08470400",
      name: "Arroyo Colorado at Harlingen"
    }]
  }]
}];
const LOCATION_MAP = {};
REGIONS.forEach(r => r.locations.forEach(l => LOCATION_MAP[l.id] = l));
const DEFAULT_WEIGHTS = {
  windSpeed: 15,
  windTrend: 10,
  tideHeight: 12,
  tideRange: 8,
  precipitation: 10,
  dryStreak: 8,
  waterTemp: 12,
  airTemp: 10,
  baroPressure: 10,
  baroTrend: 12,
  moonPhase: 8,
  gaugeHeight: 8,
  tideTiming: 6,
  salinity: 8,
  sst: 8
};

// ─── BAY-SPECIFIC WEIGHT PRESETS ─────────────────────────────────────────────
// Each preset reflects the dominant environmental drivers for big specks in that bay.
const BAY_PRESETS = {
  "galveston-upper-coast": {
    label: "Galveston / Upper Coast",
    desc: "Tidal bays with strong river inflow. Tide stage, gauge height, and rainfall (salinity) drive fish location.",
    windSpeed: 8,
    windTrend: 8,
    tideHeight: 20,
    tideRange: 18,
    precipitation: 14,
    dryStreak: 14,
    waterTemp: 14,
    airTemp: 12,
    baroPressure: 8,
    baroTrend: 8,
    moonPhase: 12,
    gaugeHeight: 20,
    tideTiming: 18,
    salinity: 14,
    sst: 6 // salinity meaningful — freshwater inflow dilutes quickly after rain
  },
  "matagorda": {
    label: "Matagorda / Lavaca Bay",
    desc: "Colorado River-fed bays. Freshwater inflow, salinity, and tidal movement all matter significantly.",
    windSpeed: 10,
    windTrend: 10,
    tideHeight: 15,
    tideRange: 14,
    precipitation: 12,
    dryStreak: 10,
    waterTemp: 14,
    airTemp: 10,
    baroPressure: 8,
    baroTrend: 10,
    moonPhase: 8,
    gaugeHeight: 16,
    tideTiming: 16,
    salinity: 12,
    sst: 7
  },
  "san-antonio-aransas": {
    label: "San Antonio / Aransas Bay",
    desc: "Guadalupe-fed bays with good tidal flow. Balanced conditions — wind, tide, gauge, and salinity all contribute.",
    windSpeed: 12,
    windTrend: 10,
    tideHeight: 13,
    tideRange: 12,
    precipitation: 10,
    dryStreak: 10,
    waterTemp: 14,
    airTemp: 10,
    baroPressure: 10,
    baroTrend: 12,
    moonPhase: 9,
    gaugeHeight: 12,
    tideTiming: 12,
    salinity: 10,
    sst: 8
  },
  "corpus-christi": {
    label: "Corpus Christi Bay",
    desc: "Open, wind-driven bay with good tidal pass flow. Wind direction and water temperature are the primary fish locators.",
    windSpeed: 17,
    windTrend: 15,
    tideHeight: 10,
    tideRange: 10,
    precipitation: 8,
    dryStreak: 8,
    waterTemp: 17,
    airTemp: 12,
    baroPressure: 10,
    baroTrend: 12,
    moonPhase: 10,
    gaugeHeight: 6,
    tideTiming: 8,
    salinity: 8,
    sst: 8
  },
  "baffin": {
    label: "Baffin Bay",
    desc: "Shallow, hypersaline dead-end bay — salinity drives fish concentration more than any other factor. Wind, water temp, and baro for sight fishing.",
    windSpeed: 20,
    windTrend: 18,
    tideHeight: 4,
    tideRange: 4,
    precipitation: 4,
    dryStreak: 4,
    waterTemp: 18,
    airTemp: 14,
    baroPressure: 14,
    baroTrend: 16,
    moonPhase: 10,
    gaugeHeight: 2,
    tideTiming: 2,
    salinity: 22,
    sst: 10 // HEAVY: Baffin salinity swings are the #1 fish location driver
  },
  "laguna-madre": {
    label: "Laguna Madre",
    desc: "Hypersaline wind-driven lagoon. Salinity concentration and water temp determine fish location; tidal influence is minimal.",
    windSpeed: 20,
    windTrend: 16,
    tideHeight: 3,
    tideRange: 3,
    precipitation: 6,
    dryStreak: 8,
    waterTemp: 18,
    airTemp: 12,
    baroPressure: 12,
    baroTrend: 14,
    moonPhase: 14,
    gaugeHeight: 2,
    tideTiming: 2,
    salinity: 20,
    sst: 10 // HEAVY: Laguna Madre / Port Mansfield salinity is a primary pattern driver
  }
};

// Maps each location ID to its bay preset
const LOCATION_PRESET_MAP = {
  "sabine-pass": "galveston-upper-coast",
  "port-arthur": "galveston-upper-coast",
  "galveston": "galveston-upper-coast",
  "eagle-point": "galveston-upper-coast",
  "san-luis-pass": "galveston-upper-coast",
  "freeport": "galveston-upper-coast",
  "sargent": "matagorda",
  "palacios": "matagorda",
  "port-lavaca": "matagorda",
  "port-oconnor": "matagorda",
  "seadrift": "san-antonio-aransas",
  "rockport": "san-antonio-aransas",
  "aransas-pass": "san-antonio-aransas",
  "corpus-christi": "corpus-christi",
  "baffin-bay": "baffin",
  "upper-laguna": "laguna-madre",
  "lower-laguna": "laguna-madre",
  "port-isabel": "laguna-madre"
};
function getBayPreset(locationId) {
  const key = LOCATION_PRESET_MAP[locationId];
  return key ? BAY_PRESETS[key] : null;
}
function getBayPresetWeights(locationId) {
  const p = getBayPreset(locationId);
  if (!p) return DEFAULT_WEIGHTS;
  const {
    label,
    desc,
    ...weights
  } = p;
  return weights;
}
const MOON_NAMES = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
const MOON_EMOJIS = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];

// ─── UTILITIES ────────────────────────────────────────────────────────────────
const fmtDate = d => {
  if (!d) return "";
  const dt = new Date(d + "T12:00:00");
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
};
const isoToYMD = s => s.replace(/-/g, "");
const addDays = (s, n) => {
  const d = new Date(s + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
const todayISO = () => new Date().toISOString().slice(0, 10);
const avg = arr => {
  const v = (arr || []).filter(x => x != null && !isNaN(x));
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};
const sum = arr => (arr || []).filter(x => x != null && !isNaN(x)).reduce((a, b) => a + b, 0);
const trendVal = arr => {
  const v = (arr || []).filter(x => x != null);
  if (v.length < 2) return 0;
  const h = Math.ceil(v.length / 2);
  const a = avg(v.slice(0, h)),
    b = avg(v.slice(-h));
  return b - a;
};
const dryStreak = arr => {
  let s = 0;
  for (let i = (arr || []).length - 1; i >= 0; i--) {
    if (!arr[i] || arr[i] < 0.01) s++;else break;
  }
  return s;
};
const compassDir = deg => {
  const d = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  return d[Math.round(deg / 22.5) % 16];
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
// Format a decimal hour (0-24) as "6:28 AM"
const fmtHour = h => {
  if (h == null) return '—';
  const n = (h % 24 + 24) % 24;
  const hh = Math.floor(n);
  const mm = Math.round((n - hh) * 60);
  const ap = hh >= 12 ? 'PM' : 'AM';
  return `${hh % 12 || 12}:${String(mm).padStart(2, '0')} ${ap}`;
};
// Format a "HH:MM" 24h string to "h:MM AM/PM"
const fmt24to12 = t => {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};
// Accepts flexible user input: "6:30 AM", "630", "18:30", "6:30pm" → "HH:MM" 24-hour
const normalizeTime = str => {
  if (!str || !str.trim()) return "";
  const s = str.trim().toUpperCase().replace(/\s+/g, " ");
  const m = s.match(/^(\d{1,2}):?(\d{2})?\s*(AM|PM)?$/);
  if (!m) return str.trim();
  let h = parseInt(m[1], 10);
  const mn = parseInt(m[2] || "0", 10);
  const ap = m[3];
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  if (h > 23 || mn > 59) return str.trim();
  return `${String(h).padStart(2, "0")}:${String(mn).padStart(2, "0")}`;
};

// Given a date ("YYYY-MM-DD") and a 24h time string ("07:45"),
// determine which solunar period (if any) is active at that moment.
function getSolunarPeriodAtTime(dateStr, timeStr) {
  if (!dateStr || !timeStr) return null;
  const {
    age
  } = getMoonInfo(dateStr);
  const transitMin = (12.5 * 60 + age * 50) % (24 * 60);
  const antiMin = (transitMin + 12.4 * 60) % (24 * 60);
  const minor1Min = (transitMin - 6.2 * 60 + 24 * 60) % (24 * 60);
  const minor2Min = (transitMin + 6.2 * 60) % (24 * 60);
  const [h, m] = timeStr.split(':').map(Number);
  const tgt = h * 60 + m;
  const dist = (a, b) => {
    let d = Math.abs(a - b);
    return d > 720 ? 1440 - d : d;
  };
  if (dist(transitMin, tgt) <= 60) return {
    type: 'major',
    label: 'Moon Overhead',
    centerMin: transitMin
  };
  if (dist(antiMin, tgt) <= 60) return {
    type: 'major',
    label: 'Moon Underfoot',
    centerMin: antiMin
  };
  if (dist(minor1Min, tgt) <= 30) return {
    type: 'minor',
    label: 'Moonrise period',
    centerMin: minor1Min
  };
  if (dist(minor2Min, tgt) <= 30) return {
    type: 'minor',
    label: 'Moonset period',
    centerMin: minor2Min
  };
  // Not inside a period — show which major is nearest
  const nrst = [{
    label: 'Moon Overhead',
    min: transitMin
  }, {
    label: 'Moon Underfoot',
    min: antiMin
  }].reduce((b, c) => dist(c.min, tgt) < dist(b.min, tgt) ? c : b);
  return {
    type: 'inactive',
    label: `Between periods`,
    nearestLabel: nrst.label,
    nearestMin: Math.round(dist(nrst.min, tgt)),
    centerMin: null
  };
}

// ─── NORMALIZATION RANGES (for sequence comparison) ───────────────────────────
const NORM_RANGES = {
  windSpeed: [0, 55],
  airTemp: [20, 105],
  waterTemp: [45, 95],
  // windSpeed = daily MAX, so higher ceiling
  baroPressure: [975, 1040],
  precip: [0, 4],
  tideAvg: [-1, 3],
  tideRange: [0, 3],
  gaugeHeight: [0, 25],
  moonPhase: [0, 1],
  tideHighHour: [0, 24],
  // hour of first daily high tide (0=midnight, 12=noon)
  salinity: [0, 65],
  // PSU: 0=fresh, 35=normal seawater, 65=extreme hypersaline (Baffin can hit 60+)
  sst: [45, 95] // Sea surface temp °F — same ballpark as waterTemp
};
function normMetric(value, metric) {
  if (value == null) return null;
  const [lo, hi] = NORM_RANGES[metric] || [0, 1];
  return Math.max(0, Math.min(1, (value - lo) / (hi - lo)));
}

// Expected day-over-day delta ranges for each metric (Fahrenheit, mph, inches)
// windSpeed uses daily MAX so swings are larger (front arrival can add 25+ mph to max)
const DELTA_RANGES = {
  windSpeed: [-30, 30],
  airTemp: [-30, 25],
  waterTemp: [-8, 8],
  tideHighHour: [-7, 7],
  // ~50 min/day tidal shift
  baroPressure: [-8, 8],
  precip: [-3, 3],
  tideAvg: [-1, 1],
  tideRange: [-1, 1],
  gaugeHeight: [-5, 5],
  moonPhase: [-0.2, 0.2],
  salinity: [-10, 10],
  // daily PSU swing — fronts/rain can drop salinity fast
  sst: [-5, 5] // SST changes slowly vs. air temp
};

// Per-metric fraction of score that is absolute level vs. day-over-day delta.
// Higher absolute fraction = the actual level of the metric matters more in matching,
// not just the direction/magnitude of change.
// waterTemp is highest: 60°F dropping to 50°F is a very different fishing situation
// than 80°F dropping to 70°F even though both are a 10°F drop.
const METRIC_ABS_FRAC = {
  tideHighHour: 0.70,
  // mostly absolute: whether the flood is morning or afternoon matters more than the drift
  waterTemp: 0.65,
  // absolute water temp level is the #1 fish-behavior driver
  salinity: 0.75,
  // WHERE salinity sits (hypersaline vs. diluted) matters far more than the daily change
  sst: 0.65,
  // absolute SST level important for thermal context, like waterTemp
  tideAvg: 0.55,
  // where tide is sitting matters, not just direction
  gaugeHeight: 0.50,
  // flood vs. drought levels are meaningful absolutely
  moonPhase: 0.55,
  // phase itself (full/new moon) matters, not just change
  airTemp: 0.30,
  // direction of change matters more (fronts = drops)
  windSpeed: 0.25,
  // trend/shift matters more than raw speed
  baroPressure: 0.20,
  // the drop→rise story matters, not where baro sits
  precip: 0.35,
  // heavy vs. light rain matters, but so does timing
  tideRange: 0.40 // daily range level has some absolute meaning
};

// Compute day-over-day deltas; null when either day is missing
function computeDeltas(arr) {
  const result = [];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] != null && arr[i - 1] != null) result.push(arr[i] - arr[i - 1]);else result.push(null);
  }
  return result;
}

// Normalize a delta to 0-1 using expected range for that metric
function normDelta(delta, metric) {
  if (delta == null) return null;
  const [lo, hi] = DELTA_RANGES[metric] || [-1, 1];
  return Math.max(0, Math.min(1, (delta - lo) / (hi - lo)));
}

// ─── MOON & SOLUNAR ──────────────────────────────────────────────────────────
function getMoonInfo(dateStr) {
  const date = new Date(dateStr + "T12:00:00");
  const ref = new Date("2000-01-06T18:14:00Z");
  const cyc = 29.53058867;
  let age = (date - ref) / 86400000 % cyc;
  if (age < 0) age += cyc;
  const phase = age / cyc;
  const idx = Math.round(phase * 8) % 8;
  return {
    age,
    phase,
    name: MOON_NAMES[idx],
    emoji: MOON_EMOJIS[idx],
    illumination: Math.round(50 * (1 - Math.cos(phase * 2 * Math.PI)))
  };
}
function getSolunarTimes(dateStr) {
  const {
    age
  } = getMoonInfo(dateStr);
  const transitMin = (12.5 * 60 + age * 50) % (24 * 60);
  const antiTransitMin = (transitMin + 12.4 * 60) % (24 * 60);
  const minor1Min = (transitMin - 6.2 * 60 + 24 * 60) % (24 * 60);
  const minor2Min = (transitMin + 6.2 * 60) % (24 * 60);
  const toTime = m => {
    const h = Math.floor(m / 60) % 24,
      mn = Math.floor(m % 60),
      ap = h >= 12 ? "PM" : "AM",
      h12 = h % 12 || 12;
    return `${h12}:${String(mn).padStart(2, "0")} ${ap}`;
  };
  const score = age < 2 || age > 27 ? "Excellent" : age < 5 || age > 24 ? "Very Good" : age > 13 && age < 16 ? "Excellent" : age > 11 && age < 18 ? "Good" : "Fair";
  return {
    major: [{
      time: toTime(transitMin),
      label: "Moon Overhead"
    }, {
      time: toTime(antiTransitMin),
      label: "Moon Underfoot"
    }],
    minor: [{
      time: toTime(minor1Min),
      label: "Moonrise"
    }, {
      time: toTime(minor2Min),
      label: "Moonset"
    }],
    score
  };
}

// ─── API FUNCTIONS ────────────────────────────────────────────────────────────
async function fetchNoaa(station, product, begin, end, extra = "") {
  const url = `https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=${product}&application=txfish&begin_date=${begin}&end_date=${end}&station=${station}&time_zone=lst_ldt&units=english&format=json${extra}`;
  try {
    const r = await fetch(url);
    const j = await r.json();
    if (j.error) return null;
    return j;
  } catch (e) {
    return null;
  }
}

// Circular mean of compass degrees (handles 350° + 10° → 0° correctly)
function avgDir(dirs) {
  if (!dirs.length) return 0;
  const sinS = dirs.reduce((a, d) => a + Math.sin(d * Math.PI / 180), 0);
  const cosS = dirs.reduce((a, d) => a + Math.cos(d * Math.PI / 180), 0);
  return (Math.atan2(sinS / dirs.length, cosS / dirs.length) * 180 / Math.PI + 360) % 360;
}

// Fetch actual observed wind from NOAA CO-OPS station (knots → mph, hourly → daily)
// Only called for current/recent weeks — never for historical pattern scans.
async function fetchNoaaWind(station, startDate, endDate) {
  const begin = isoToYMD(startDate),
    end = isoToYMD(endDate);
  const raw = await fetchNoaa(station, "wind", begin, end, "&interval=h");
  if (!(raw !== null && raw !== void 0 && raw.data)) return null;
  const byDay = {};
  raw.data.forEach(r => {
    const day = r.t.slice(0, 10);
    const spd = parseFloat(r.s);
    const gst = parseFloat(r.g);
    const dir = parseFloat(r.d);
    if (isNaN(spd) || r.s === "MM") return;
    if (!byDay[day]) byDay[day] = {
      speeds: [],
      gusts: [],
      dirs: []
    };
    byDay[day].speeds.push(spd * 1.15078); // knots → mph
    if (!isNaN(gst) && r.g !== "MM") byDay[day].gusts.push(gst * 1.15078);
    if (!isNaN(dir) && r.d !== "MM") byDay[day].dirs.push(dir);
  });
  const out = {};
  Object.entries(byDay).forEach(([day, v]) => {
    if (!v.speeds.length) return;
    out[day] = {
      obsMax: Math.round(Math.max(...v.speeds)),
      obsMean: Math.round(v.speeds.reduce((a, b) => a + b, 0) / v.speeds.length),
      obsGust: v.gusts.length ? Math.round(Math.max(...v.gusts)) : null,
      obsDir: v.dirs.length ? compassDir(avgDir(v.dirs)) : null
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
  try {
    const r = await fetch(url);
    const j = await r.json();
    return (j === null || j === void 0 ? void 0 : j.daily) || null;
  } catch (e) {
    return null;
  }
}

// Fetch NOAA hourly salinity readings, averaged to daily (PSU / ppt)
// Not all stations have salinity sensors — returns null gracefully if unavailable.
async function fetchSalinity(station, start, end) {
  const begin = isoToYMD(start),
    endStr = isoToYMD(end);
  const url = `https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=salinity&station=${station}&begin_date=${begin}&end_date=${endStr}&time_zone=lst_ldt&interval=h&units=english&application=txfish&format=json`;
  try {
    const r = await fetch(url);
    const j = await r.json();
    if (!(j !== null && j !== void 0 && j.data)) return null;
    const byDay = {};
    j.data.forEach(d => {
      const day = d.t.slice(0, 10);
      const val = parseFloat(d.v);
      // Filter out zeros and fill-value (MM) readings
      if (!isNaN(val) && val > 0.1 && d.v !== "MM") {
        if (!byDay[day]) byDay[day] = [];
        byDay[day].push(val);
      }
    });
    const out = {};
    Object.entries(byDay).forEach(([day, vals]) => {
      if (vals.length >= 3) out[day] = vals.reduce((a, b) => a + b, 0) / vals.length;
    });
    return Object.keys(out).length ? out : null;
  } catch (e) {
    return null;
  }
}

// Fetch Open-Meteo Marine API for sea surface temperature (°F), daily
// Uses single endpoint that serves both historical reanalysis and forecast dates.
async function fetchOpenMeteoMarine(lat, lon, start, end) {
  const url = `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&daily=sea_surface_temperature&start_date=${start}&end_date=${end}&timezone=America%2FChicago&temperature_unit=fahrenheit`;
  try {
    const r = await fetch(url);
    const j = await r.json();
    return (j === null || j === void 0 ? void 0 : j.daily) || null;
  } catch (e) {
    return null;
  }
}
async function fetchUSGS(gaugeId, start, end) {
  const url = `https://waterservices.usgs.gov/nwis/dv/?format=json&sites=${gaugeId}&startDT=${start}&endDT=${end}&parameterCd=00065&siteStatus=all`;
  try {
    var _j$value;
    const r = await fetch(url);
    const j = await r.json();
    const series = j === null || j === void 0 || (_j$value = j.value) === null || _j$value === void 0 || (_j$value = _j$value.timeSeries) === null || _j$value === void 0 || (_j$value = _j$value[0]) === null || _j$value === void 0 || (_j$value = _j$value.values) === null || _j$value === void 0 || (_j$value = _j$value[0]) === null || _j$value === void 0 ? void 0 : _j$value.value;
    if (!series) return null;
    const out = {};
    series.forEach(v => {
      const d = v.dateTime.slice(0, 10);
      const val = parseFloat(v.value);
      if (!isNaN(val)) out[d] = val;
    });
    return out;
  } catch (e) {
    return null;
  }
}
function parseTidePreds(noaaData) {
  if (!(noaaData !== null && noaaData !== void 0 && noaaData.predictions)) return null;
  const byDay = {};
  noaaData.predictions.forEach(p => {
    const day = p.t.slice(0, 10);
    if (!byDay[day]) byDay[day] = [];
    byDay[day].push(parseFloat(p.v));
  });
  const out = {};
  Object.entries(byDay).forEach(([day, vals]) => {
    out[day] = {
      avg: avg(vals),
      max: Math.max(...vals),
      min: Math.min(...vals),
      range: Math.max(...vals) - Math.min(...vals)
    };
  });
  return out;
}
function parseWaterTemp(noaaData) {
  if (!(noaaData !== null && noaaData !== void 0 && noaaData.data)) return null;
  const byDay = {};
  noaaData.data.forEach(d => {
    const day = d.t.slice(0, 10);
    const val = parseFloat(d.v);
    if (!isNaN(val)) {
      if (!byDay[day]) byDay[day] = [];
      byDay[day].push(val);
    }
  });
  const out = {};
  Object.entries(byDay).forEach(([day, vals]) => {
    out[day] = avg(vals);
  });
  return out;
}

// Parse NOAA hilo predictions → { date: [{type:'H'|'L', time, height, hour}] }
function parseTideHiLo(noaaData) {
  if (!(noaaData !== null && noaaData !== void 0 && noaaData.predictions)) return null;
  const byDay = {};
  noaaData.predictions.forEach(p => {
    const day = p.t.slice(0, 10);
    const hour = parseInt(p.t.slice(11, 13));
    const min = parseInt(p.t.slice(14, 16));
    if (!byDay[day]) byDay[day] = [];
    byDay[day].push({
      type: p.type,
      time: p.t.slice(11, 16),
      height: parseFloat(p.v),
      hour: hour + min / 60
    });
  });
  return byDay;
}

// Fetch hourly Open-Meteo for a single day — used by DayDetailPanel on demand
async function fetchHourlyMeteo(lat, lon, date) {
  const today = todayISO();
  const base = date < today ? "https://archive-api.open-meteo.com/v1/archive" : "https://api.open-meteo.com/v1/forecast";
  const hourly = "wind_speed_10m,wind_direction_10m,wind_gusts_10m,temperature_2m,surface_pressure,precipitation";
  const url = `${base}?latitude=${lat}&longitude=${lon}&start_date=${date}&end_date=${date}&hourly=${hourly}&timezone=America%2FChicago&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch`;
  try {
    const r = await fetch(url);
    const j = await r.json();
    return (j === null || j === void 0 ? void 0 : j.hourly) || null;
  } catch (e) {
    return null;
  }
}

// opts.observedWind=true → also fetch NOAA station wind (display only, NOT used for scoring)
async function fetchRangeData(location, startDate, endDate, opts = {}) {
  var _location$gauges;
  const begin = isoToYMD(startDate),
    end = isoToYMD(endDate);
  const fetches = [fetchOpenMeteo(location.lat, location.lon, startDate, endDate),
  // [0] weather
  fetchNoaa(location.noaa, "predictions", begin, end, "&datum=MLLW&interval=h"),
  // [1] tides
  fetchNoaa(location.noaa, "water_temperature", begin, end, "&interval=h"),
  // [2] water temp
  fetchNoaa(location.noaa, "predictions", begin, end, "&datum=MLLW&interval=hilo"),
  // [3] hilo
  fetchSalinity(location.noaa, startDate, endDate),
  // [4] salinity (PSU)
  fetchOpenMeteoMarine(location.lat, location.lon, startDate, endDate) // [5] SST (°F)
  ];
  if (opts.observedWind) fetches.push(fetchNoaaWind(location.noaa, startDate, endDate)); // [6]
  const results = await Promise.all(fetches);
  const [weather, tidePreds, waterTempRaw, tiloRaw, salinityData, marineData] = results;
  const noaaWind = opts.observedWind ? results[6] || null : null;
  let gaugeData = null;
  if ((_location$gauges = location.gauges) !== null && _location$gauges !== void 0 && _location$gauges.length) gaugeData = await fetchUSGS(location.gauges[0].id, startDate, endDate);
  const tides = parseTidePreds(tidePreds);
  const hiLo = parseTideHiLo(tiloRaw);
  const waterTemps = parseWaterTemp(waterTempRaw);
  const days = [];
  let d = startDate;
  while (d <= endDate) {
    var _weather$time, _marineData$time, _tides$d, _tides$d2, _tides$d3, _tides$d4, _gaugeData;
    const wi = (weather === null || weather === void 0 || (_weather$time = weather.time) === null || _weather$time === void 0 ? void 0 : _weather$time.indexOf(d)) ?? -1;
    const w = weather;
    const obs = (noaaWind === null || noaaWind === void 0 ? void 0 : noaaWind[d]) || null;
    const hl = (hiLo === null || hiLo === void 0 ? void 0 : hiLo[d]) || null;
    // Hour of first high tide (for scoring tide timing: morning vs afternoon flood)
    const firstHigh = hl === null || hl === void 0 ? void 0 : hl.find(t => t.type === 'H');
    // SST from Open-Meteo marine — find index by date
    const si = (marineData === null || marineData === void 0 || (_marineData$time = marineData.time) === null || _marineData$time === void 0 ? void 0 : _marineData$time.indexOf(d)) ?? -1;
    days.push({
      date: d,
      windSpeed: wi >= 0 ? w.wind_speed_10m_mean[wi] : null,
      windMax: wi >= 0 ? w.wind_speed_10m_max[wi] : null,
      windGust: wi >= 0 ? w.wind_gusts_10m_max[wi] : null,
      windDir: wi >= 0 ? compassDir(w.wind_direction_10m_dominant[wi]) : null,
      // NOAA observed wind (display only — not used in pattern matching scores)
      obsMax: (obs === null || obs === void 0 ? void 0 : obs.obsMax) ?? null,
      obsMean: (obs === null || obs === void 0 ? void 0 : obs.obsMean) ?? null,
      obsGust: (obs === null || obs === void 0 ? void 0 : obs.obsGust) ?? null,
      obsDir: (obs === null || obs === void 0 ? void 0 : obs.obsDir) ?? null,
      precip: wi >= 0 ? w.precipitation_sum[wi] : null,
      airTempMax: wi >= 0 ? w.temperature_2m_max[wi] : null,
      airTempMin: wi >= 0 ? w.temperature_2m_min[wi] : null,
      airTemp: wi >= 0 ? (w.temperature_2m_max[wi] + w.temperature_2m_min[wi]) / 2 : null,
      baroPressure: wi >= 0 ? w.surface_pressure_mean[wi] : null,
      tideAvg: (tides === null || tides === void 0 || (_tides$d = tides[d]) === null || _tides$d === void 0 ? void 0 : _tides$d.avg) ?? null,
      tideMax: (tides === null || tides === void 0 || (_tides$d2 = tides[d]) === null || _tides$d2 === void 0 ? void 0 : _tides$d2.max) ?? null,
      tideMin: (tides === null || tides === void 0 || (_tides$d3 = tides[d]) === null || _tides$d3 === void 0 ? void 0 : _tides$d3.min) ?? null,
      tideRange: (tides === null || tides === void 0 || (_tides$d4 = tides[d]) === null || _tides$d4 === void 0 ? void 0 : _tides$d4.range) ?? null,
      tideHiLo: hl,
      tideHighHour: (firstHigh === null || firstHigh === void 0 ? void 0 : firstHigh.hour) ?? null,
      waterTemp: (waterTemps === null || waterTemps === void 0 ? void 0 : waterTemps[d]) ?? null,
      gaugeHeight: ((_gaugeData = gaugeData) === null || _gaugeData === void 0 ? void 0 : _gaugeData[d]) ?? null,
      salinity: (salinityData === null || salinityData === void 0 ? void 0 : salinityData[d]) ?? null,
      // NOAA salinity (PSU) — null if station has no sensor
      sst: si >= 0 ? marineData.sea_surface_temperature[si] ?? null : null,
      // Open-Meteo marine SST (°F)
      moon: getMoonInfo(d)
    });
    d = addDays(d, 1);
  }
  return days;
}

// Keep for dashboard use
function computeWeekMetrics(days) {
  var _days$Math$floor;
  if (!days || !days.length) return null;
  const ws = days.map(d => d.windSpeed),
    pr = days.map(d => d.precip),
    ba = days.map(d => d.baroPressure);
  const ti = days.map(d => d.tideAvg),
    wt = days.map(d => d.waterTemp),
    at = days.map(d => d.airTemp),
    gh = days.map(d => d.gaugeHeight);
  return {
    avgWindSpeed: avg(ws),
    windTrend: trendVal(ws),
    avgTideHeight: avg(ti),
    avgTideRange: avg(days.map(d => d.tideRange)),
    totalPrecip: sum(pr),
    dryStreakDays: dryStreak(pr),
    avgWaterTemp: avg(wt),
    avgAirTemp: avg(at),
    avgBaroPressure: avg(ba),
    baroTrend: trendVal(ba),
    moonPhase: ((_days$Math$floor = days[Math.floor(days.length / 2)]) === null || _days$Math$floor === void 0 || (_days$Math$floor = _days$Math$floor.moon) === null || _days$Math$floor === void 0 ? void 0 : _days$Math$floor.phase) ?? 0,
    avgGaugeHeight: avg(gh),
    gaugeHeightTrend: trendVal(gh)
  };
}

// ─── SEQUENCE-BASED PATTERN MATCHING ENGINE ───────────────────────────────────

// Detect key weather events in a sequence of days
function detectEvents(days) {
  // Cold front: largest single-day temperature drop
  let maxDrop = 0,
    frontDay = -1;
  for (let i = 1; i < days.length; i++) {
    const drop = (days[i - 1].airTemp || 0) - (days[i].airTemp || 0);
    if (drop > maxDrop) {
      maxDrop = drop;
      frontDay = i;
    }
  }

  // Pressure trajectory: find where baro starts dropping then rising
  const baros = days.map(d => d.baroPressure);
  let baroDropDay = -1,
    baroRiseDay = -1;
  for (let i = 1; i < baros.length; i++) {
    if (baros[i] && baros[i - 1] && baros[i] < baros[i - 1] - 1 && baroDropDay === -1) baroDropDay = i;
    if (baroDropDay > -1 && baros[i] && baros[i - 1] && baros[i] > baros[i - 1] + 0.5 && baroRiseDay === -1) baroRiseDay = i;
  }

  // Wind shift from southerly to northerly (classic front passage signature)
  let windShiftDay = -1;
  const southerly = ["S", "SSE", "SE", "ESE", "SSW", "SW"];
  const northerly = ["N", "NNW", "NW", "NNE", "NE"];
  for (let i = 1; i < days.length; i++) {
    if (southerly.includes(days[i - 1].windDir || "") && northerly.includes(days[i].windDir || "")) {
      windShiftDay = i;
      break;
    }
  }

  // Rain events: which days had meaningful precip
  const rainDays = days.map((d, i) => ({
    i,
    p: d.precip || 0
  })).filter(x => x.p >= 0.1);
  const totalRain = rainDays.reduce((a, b) => a + b.p, 0);
  const dryStreakCount = dryStreak(days.map(d => d.precip));

  // Warming trend: first day of temp recovery after a front
  let warmingDay = -1;
  if (frontDay > -1) {
    for (let i = frontDay + 1; i < days.length; i++) {
      if ((days[i].airTemp || 0) > (days[i - 1].airTemp || 0) + 2) {
        warmingDay = i;
        break;
      }
    }
  }

  // Temperature swing magnitude across the whole week
  const temps = days.map(d => d.airTemp).filter(x => x != null);
  const tempSwing = temps.length > 1 ? Math.max(...temps) - Math.min(...temps) : 0;

  // NWS override: if any day carries a confirmed NWS front, use that as authoritative.
  // This catches fronts the heuristic misses (e.g. subtle warm fronts, weak northers < 8°F drop).
  const nwsFrontDayIdx = days.findIndex(d => d.nwsFront);
  let resolvedFrontDay = frontDay;
  let resolvedFrontMag = maxDrop;
  let resolvedHasFront = maxDrop >= 8;
  let nwsConfirmedFront = null;
  if (nwsFrontDayIdx >= 0) {
    nwsConfirmedFront = days[nwsFrontDayIdx].nwsFront;
    resolvedHasFront = true; // NWS text is definitive
    // If NWS and heuristic agree within 1 day, keep heuristic day (has temp-drop magnitude).
    // If they disagree by more than 1 day, NWS wins.
    if (Math.abs(nwsFrontDayIdx - frontDay) > 1 || frontDay < 0) {
      resolvedFrontDay = nwsFrontDayIdx;
      resolvedFrontMag = maxDrop; // we still report the measured drop, even if small
    }
    // Recalculate warming trend from NWS front day
    if (warmingDay === -1) {
      for (let i = resolvedFrontDay + 1; i < days.length; i++) {
        if ((days[i].airTemp || 0) > (days[i - 1].airTemp || 0) + 2) {
          warmingDay = i;
          break;
        }
      }
    }
  }
  return {
    frontDay: resolvedFrontDay,
    frontMagnitude: resolvedFrontMag,
    hasFront: resolvedHasFront,
    nwsConfirmedFront,
    nwsFrontDay: nwsFrontDayIdx,
    baroDropDay,
    baroRiseDay,
    hasFrontBaro: baroDropDay > -1 && baroRiseDay > -1,
    windShiftDay,
    hasWindShift: windShiftDay > -1,
    rainDays: rainDays.map(x => x.i),
    totalRain,
    dryStreakCount,
    warmingDay,
    tempSwing
  };
}

// Build a full sequence object for a week of days
function getWeekSequences(days) {
  if (!days || !days.length) return null;
  return {
    windSpeed: days.map(d => d.windMax ?? d.windSpeed),
    // daily MAX wind — captures front gusts
    airTemp: days.map(d => d.airTemp),
    waterTemp: days.map(d => d.waterTemp),
    baroPressure: days.map(d => d.baroPressure),
    precip: days.map(d => d.precip),
    tideAvg: days.map(d => d.tideAvg),
    tideRange: days.map(d => d.tideRange),
    gaugeHeight: days.map(d => d.gaugeHeight),
    moonPhase: days.map(d => {
      var _d$moon;
      return (_d$moon = d.moon) === null || _d$moon === void 0 ? void 0 : _d$moon.phase;
    }),
    tideHighHour: days.map(d => d.tideHighHour),
    salinity: days.map(d => d.salinity),
    // NOAA PSU — null for stations without sensor
    sst: days.map(d => d.sst),
    // Open-Meteo marine SST °F
    days,
    events: detectEvents(days)
  };
}

// Compare two rain-day arrays: how similarly timed were the rain events?
function rainTimingSim(rA, rB) {
  if (!rA.length && !rB.length) return 1.0;
  if (!rA.length || !rB.length) return 0.25; // one had rain, other was dry
  let hits = 0;
  rA.forEach(d => {
    if (rB.some(b => Math.abs(b - d) <= 1)) hits++;
  });
  return hits / Math.max(rA.length, rB.length);
}

// Sharper similarity curve: 0.25 diff → 0.5 score, 0.5 diff → 0.0 score
function sharpSim(diff) {
  return Math.max(0, 1 - 2 * diff);
}

// Core sequence similarity scoring: 65% day-over-day story arc + 35% absolute level + events
function scoreSequenceSimilarity(seqA, seqB, weights) {
  const dayMetrics = [['windSpeed', 'windSpeed'], ['airTemp', 'airTemp'], ['waterTemp', 'waterTemp'], ['baroPressure', 'baroPressure'], ['precip', 'precipitation'], ['tideAvg', 'tideHeight'], ['tideRange', 'tideRange'], ['gaugeHeight', 'gaugeHeight'], ['moonPhase', 'moonPhase'], ['tideHighHour', 'tideTiming'], ['salinity', 'salinity'],
  // NOAA measured salinity (PSU) — skipped automatically when null
  ['sst', 'sst'] // Open-Meteo sea surface temp (°F)
  ];
  let totalWeight = 0,
    totalScore = 0;
  dayMetrics.forEach(([metric, wKey]) => {
    const w = weights[wKey] || 0;
    if (!w) return;
    const a = seqA[metric] || [],
      b = seqB[metric] || [];
    const len = Math.min(a.length, b.length);
    if (!len) return;

    // Per-metric split: how much weight goes to absolute level vs. story arc
    const absFrac = METRIC_ABS_FRAC[metric] ?? 0.35;
    const deltaFrac = 1 - absFrac;

    // ── Absolute level: where each day sits on the scale ────────────────────
    let absScore = 0,
      absDays = 0;
    for (let i = 0; i < len; i++) {
      const na = normMetric(a[i], metric),
        nb = normMetric(b[i], metric);
      if (na == null || nb == null) continue;
      absScore += sharpSim(Math.abs(na - nb));
      absDays++;
    }

    // ── Delta (story arc): day-over-day direction & magnitude ────────────────
    const da = computeDeltas(a),
      db = computeDeltas(b);
    let deltaScore = 0,
      deltaDays = 0;
    for (let i = 0; i < Math.min(da.length, db.length); i++) {
      const na = normDelta(da[i], metric),
        nb = normDelta(db[i], metric);
      if (na == null || nb == null) continue;
      deltaScore += sharpSim(Math.abs(na - nb));
      deltaDays++;
    }
    const hasAbs = absDays > 0,
      hasDelta = deltaDays > 0;
    if (!hasAbs && !hasDelta) return;
    let combined;
    if (hasAbs && hasDelta) {
      combined = absFrac * (absScore / absDays) + deltaFrac * (deltaScore / deltaDays);
    } else if (hasDelta) {
      combined = deltaScore / deltaDays;
    } else {
      combined = absScore / absDays;
    }
    totalScore += w * combined;
    totalWeight += w;
  });

  // ── Event: Cold Front timing + magnitude ────────────────────────────────────
  const frontW = weights.windTrend || 0;
  if (frontW > 0) {
    const evA = seqA.events || {},
      evB = seqB.events || {};
    if (evA.hasFront && evB.hasFront) {
      // Both had a front: score by how closely the front day aligns
      const dayDiff = Math.abs(evA.frontDay - evB.frontDay);
      const daySim = Math.max(0, 1 - dayDiff / 3); // within 3 days = great
      const magA = Math.min(1, evA.frontMagnitude / 30);
      const magB = Math.min(1, evB.frontMagnitude / 30);
      const magSim = sharpSim(Math.abs(magA - magB));
      totalScore += frontW * (daySim * 0.6 + magSim * 0.4);
    } else if (evA.hasFront !== evB.hasFront) {
      totalScore += frontW * 0.0; // strong mismatch: one had front, other didn't
    } else {
      totalScore += frontW * 0.55; // neither had a front — moderate agreement
    }
    totalWeight += frontW;
  }

  // ── Event: Barometric pressure drop→rise curve ──────────────────────────────
  const baroEventW = weights.baroTrend || 0;
  if (baroEventW > 0) {
    const evA = seqA.events || {},
      evB = seqB.events || {};
    if (evA.hasFrontBaro && evB.hasFrontBaro) {
      const dropDiff = Math.abs((evA.baroDropDay || 0) - (evB.baroDropDay || 0));
      const riseDiff = Math.abs((evA.baroRiseDay || 0) - (evB.baroRiseDay || 0));
      totalScore += baroEventW * Math.max(0, 1 - (dropDiff + riseDiff) / 8);
    } else if (!evA.hasFrontBaro && !evB.hasFrontBaro) {
      totalScore += baroEventW * 0.50; // neither had the classic baro curve — neutral
    } else {
      totalScore += baroEventW * 0.0; // mismatch: one had baro drop/rise, other didn't
    }
    totalWeight += baroEventW;
  }

  // ── Event: Rain event timing ─────────────────────────────────────────────────
  const rainEventW = weights.dryStreak || 0;
  if (rainEventW > 0) {
    const evA = seqA.events || {},
      evB = seqB.events || {};
    const rtSim = rainTimingSim(evA.rainDays || [], evB.rainDays || []);
    totalScore += rainEventW * rtSim;
    totalWeight += rainEventW;
  }
  if (!totalWeight) return 0;
  return Math.round(Math.max(0, Math.min(100, totalScore / totalWeight * 100)));
}

// Find top historical weeks that match the target sequence
// Uses a daily sliding window (step=1) across full years to catch matches that
// don't align with arbitrary 7-day grid boundaries, then deduplicates overlapping results.
async function findPatternMatches(location, targetSeq, yearsBack, weights, onProgress) {
  const allMatches = [],
    today = new Date();
  const cacheKey = `txfish_cache_v5_${location.id}`; // v5: added salinity + SST fields
  let cache = {};
  try {
    const s = localStorage.getItem(cacheKey);
    if (s) cache = JSON.parse(s);
  } catch (e) {}
  // Estimate: ~358 windows per year (365 - 7 = 358 daily steps)
  const totalWindows = yearsBack * 358;
  let done = 0;
  for (let yr = 1; yr <= yearsBack; yr++) {
    // Fetch all 4 quarters and concatenate into one full-year day array
    let yearDays = [];
    for (let q = 0; q < 4; q++) {
      const qs = new Date(today.getFullYear() - yr, q * 3, 1);
      const qe = new Date(today.getFullYear() - yr, (q + 1) * 3, 0);
      const startStr = qs.toISOString().slice(0, 10);
      const endStr = qe.toISOString().slice(0, 10);
      const ck = `${startStr}_${endStr}`;
      let days;
      if (cache[ck]) {
        days = cache[ck];
      } else {
        days = await fetchRangeData(location, startStr, endStr);
        cache[ck] = days;
        try {
          localStorage.setItem(cacheKey, JSON.stringify(cache));
        } catch (e) {}
      }
      yearDays = yearDays.concat(days);
      onProgress(Math.round(done / totalWindows * 100), `Loading ${today.getFullYear() - yr} Q${q + 1}…`);
    }

    // Daily sliding window — catches matches regardless of day-of-week alignment
    for (let i = 0; i <= yearDays.length - 7; i++) {
      const week = yearDays.slice(i, i + 7);
      const seq = getWeekSequences(week);
      if (!seq) continue;
      const score = scoreSequenceSimilarity(targetSeq, seq, weights);
      allMatches.push({
        startDate: week[0].date,
        endDate: week[6].date,
        score,
        seq,
        days: week
      });
      done++;
      if (i % 14 === 0) onProgress(Math.round(done / totalWindows * 100), `Scanning ${fmtDate(week[0].date)}`);
    }
  }
  allMatches.sort((a, b) => b.score - a.score);

  // Deduplicate: sliding window produces many overlapping high-scoring results for the same
  // real-world week. Greedily keep a result only if it starts ≥4 days from any kept result.
  const deduped = [];
  for (const m of allMatches) {
    const tooClose = deduped.some(k => Math.abs((new Date(m.startDate) - new Date(k.startDate)) / 86400000) < 4);
    if (!tooClose) deduped.push(m);
    if (deduped.length >= 10) break;
  }
  return deduped;
}

// ─── NWS FRONT TIMING ────────────────────────────────────────────────────────
// Fetches NWS text forecast and parses out frontal passages with timing.
// NWS is authoritative over our heuristic temperature-drop detection.
// Returns { periods, office, fronts: {[dateISO]: {type,timing,detail,periodName}} } or null.

async function fetchNWSForecastText(lat, lon) {
  try {
    var _ptj$properties, _ptj$properties2, _fcj$properties;
    const hdr = {
      'User-Agent': 'TXCoastalFishing/1.0 (txfish@sleeperagents.org)'
    };
    // Step 1: resolve the grid point → get forecast URL for local NWS office
    const ptRes = await fetch(`https://api.weather.gov/points/${lat},${lon}`, {
      headers: hdr
    });
    if (!ptRes.ok) return null;
    const ptj = await ptRes.json();
    const forecastUrl = ptj === null || ptj === void 0 || (_ptj$properties = ptj.properties) === null || _ptj$properties === void 0 ? void 0 : _ptj$properties.forecast;
    const office = (ptj === null || ptj === void 0 || (_ptj$properties2 = ptj.properties) === null || _ptj$properties2 === void 0 ? void 0 : _ptj$properties2.cwa) || "";
    if (!forecastUrl) return null;

    // Step 2: fetch 7-day forecast text
    const fcRes = await fetch(forecastUrl, {
      headers: hdr
    });
    if (!fcRes.ok) return null;
    const fcj = await fcRes.json();
    const periods = (fcj === null || fcj === void 0 || (_fcj$properties = fcj.properties) === null || _fcj$properties === void 0 ? void 0 : _fcj$properties.periods) || [];
    if (!periods.length) return null;
    return {
      periods,
      office,
      fronts: parseNWSFronts(periods)
    };
  } catch (e) {
    return null;
  }
}
function parseNWSFronts(periods) {
  const fronts = {};
  // Keywords that confirm a frontal passage — ordered by specificity
  const frontRe = /\b(cold front|warm front|stationary front|frontal passage|frontal boundary|norther|blue norther)\b/i;
  for (const p of periods) {
    var _p$startTime, _fronts$date;
    const combined = (p.shortForecast || "") + " " + (p.detailedForecast || "");
    if (!frontRe.test(combined)) continue;
    const date = (_p$startTime = p.startTime) === null || _p$startTime === void 0 ? void 0 : _p$startTime.slice(0, 10);
    if (!date) continue;

    // Front type
    let type = "front";
    if (/cold front|norther/i.test(combined)) type = "cold";else if (/warm front/i.test(combined)) type = "warm";else if (/stationary/i.test(combined)) type = "stationary";

    // Timing within the day from period name + text clues
    let timing = p.isDaytime ? "daytime" : "overnight";
    if (/early morning|before sunrise/i.test(combined)) timing = "early morning";else if (/\bmorning\b/i.test(combined) && p.isDaytime) timing = "morning";else if (/afternoon/i.test(combined)) timing = "afternoon";else if (/evening|tonight/i.test(combined)) timing = "evening";else if (/overnight|late night/i.test(combined)) timing = "overnight";
    if (/\blate\b/i.test(p.name || "") && timing === "daytime") timing = "late afternoon";

    // Extract the single sentence that mentions the front
    const sentences = (p.detailedForecast || p.shortForecast || "").split(/\.\s+/);
    const frontSentence = sentences.find(s => frontRe.test(s)) || p.shortForecast || "";

    // First mention per date wins (day period takes priority over night)
    if (!fronts[date] || !p.isDaytime && ((_fronts$date = fronts[date]) === null || _fronts$date === void 0 ? void 0 : _fronts$date.isDaytime) === false) {
      fronts[date] = {
        type,
        timing,
        shortText: p.shortForecast || "",
        detail: frontSentence.trim().replace(/\s+/g, " "),
        periodName: p.name || "",
        isDaytime: p.isDaytime
      };
    }
  }
  return fronts;
}

// ─── FORECAST CALENDAR UTILITIES ─────────────────────────────────────────────

// Approximate local sunrise for Texas coast (Central Time).
// Accuracy ±10 min — sufficient for 1-hour solunar window checks.
function getSunriseHour(lat, lon, dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  const start = new Date(d.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((d - start) / 86400000);
  const declRad = -23.45 * Math.cos(2 * Math.PI / 365 * (dayOfYear + 10)) * Math.PI / 180;
  const latRad = lat * Math.PI / 180;
  const cosHa = -Math.tan(latRad) * Math.tan(declRad);
  const ha = Math.abs(cosHa) <= 1 ? Math.acos(Math.max(-1, Math.min(1, cosHa))) * 180 / Math.PI : 90;
  // Standard meridian for CST = 90°W; each degree west adds 1/15 hour to solar noon
  const lonOffset = (Math.abs(lon) - 90) / 15;
  const month = d.getMonth() + 1;
  const isDST = month >= 3 && month <= 11;
  const solarNoonLocal = (isDST ? 13.0 : 12.0) + lonOffset;
  return solarNoonLocal - ha / 15;
}

// Return the two major solunar period center times (in decimal hours, 0-24)
function getSolunarMajorHours(dateStr) {
  const {
    age
  } = getMoonInfo(dateStr);
  const transitMin = (12.5 * 60 + age * 50) % (24 * 60);
  const antiTransitMin = (transitMin + 12.4 * 60) % (24 * 60);
  return [transitMin / 60, antiTransitMin / 60];
}

// Is the tide rising (incoming) at a given hour of day?
// Returns true/false/null (null = no tide data)
function isTideRisingAtHour(hiLoArr, targetHour) {
  if (!hiLoArr || !hiLoArr.length) return null;
  const sorted = hiLoArr.slice().sort((a, b) => a.hour - b.hour);
  let prevEvent = null,
    nextEvent = null;
  for (const t of sorted) {
    if (t.hour <= targetHour) prevEvent = t;else if (!nextEvent) nextEvent = t;
  }
  if (!prevEvent && nextEvent) return nextEvent.type === 'H';
  if (prevEvent && !nextEvent) return false; // after last tide event
  if (prevEvent && nextEvent) return prevEvent.type === 'L' && nextEvent.type === 'H';
  return null;
}

// Compute prime alignment flags for a single day
function checkPrimeAlignment(dateStr, lat, lon, tideHiLo) {
  const sunriseHour = getSunriseHour(lat, lon, dateStr);
  const majorHours = getSolunarMajorHours(dateStr);
  const tideRising = isTideRisingAtHour(tideHiLo, sunriseHour);
  // Find closest major solunar to sunrise (wrap-around safe)
  const closest = majorHours.reduce((best, h) => {
    let diff = Math.abs(h - sunriseHour);
    if (diff > 12) diff = 24 - diff;
    return diff < best.diff ? {
      h,
      diff
    } : best;
  }, {
    h: majorHours[0],
    diff: 99
  });
  const solunarNearSunrise = closest.diff <= 1.0;
  return {
    sunriseHour,
    majorHours,
    closestMajorHour: closest.h,
    closestMajorDiff: closest.diff,
    tideRising,
    solunarNearSunrise,
    isPrime: solunarNearSunrise && tideRising === true,
    isSolunarOnly: solunarNearSunrise && tideRising !== true,
    isTideOnly: !solunarNearSunrise && tideRising === true
  };
}

// Score a single forecast day (0-100) against an ideal conditions profile
// derived from the user's top-rated journal entries.
function scoreDayVsProfile(day, profile, weights) {
  const dayMetrics = [['windSpeed', 'windSpeed', d => d.windMax ?? d.windSpeed], ['airTemp', 'airTemp', d => d.airTemp], ['waterTemp', 'waterTemp', d => d.waterTemp], ['baroPressure', 'baroPressure', d => d.baroPressure], ['precip', 'precipitation', d => d.precip], ['tideAvg', 'tideHeight', d => d.tideAvg], ['tideRange', 'tideRange', d => d.tideRange], ['moonPhase', 'moonPhase', d => {
    var _d$moon2;
    return (_d$moon2 = d.moon) === null || _d$moon2 === void 0 ? void 0 : _d$moon2.phase;
  }]];
  let totalW = 0,
    totalS = 0;
  dayMetrics.forEach(([key, wKey, getter]) => {
    const w = weights[wKey] || 0;
    if (!w) return;
    const pv = profile[key];
    const dv = getter(day);
    if (pv == null || dv == null) return;
    const na = normMetric(pv, key),
      nb = normMetric(dv, key);
    if (na == null || nb == null) return;
    totalS += w * sharpSim(Math.abs(na - nb));
    totalW += w;
  });
  return totalW > 0 ? Math.round(totalS / totalW * 100) : 50;
}

// Fetch up to 14 forecast days with weather + tide data (for Peak Conditions calendar)
async function fetchForecastDays(location, daysAhead = 14) {
  const start = todayISO(),
    end = addDays(start, daysAhead - 1);
  const begin = isoToYMD(start),
    endStr = isoToYMD(end);
  const daily = "precipitation_sum,wind_speed_10m_max,wind_speed_10m_mean,wind_gusts_10m_max,temperature_2m_max,temperature_2m_min,surface_pressure_mean,wind_direction_10m_dominant";
  const meteoUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&start_date=${start}&end_date=${end}&daily=${daily}&timezone=America%2FChicago&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&forecast_days=${daysAhead}`;
  const [meteoRaw, tidePredRaw, hiloRaw, nwsData] = await Promise.all([fetch(meteoUrl).then(r => r.json()).catch(() => null), fetchNoaa(location.noaa, "predictions", begin, endStr, "&datum=MLLW&interval=h"), fetchNoaa(location.noaa, "predictions", begin, endStr, "&datum=MLLW&interval=hilo"), fetchNWSForecastText(location.lat, location.lon)]);
  const meteo = (meteoRaw === null || meteoRaw === void 0 ? void 0 : meteoRaw.daily) || null;
  const tides = parseTidePreds(tidePredRaw);
  const hiLo = parseTideHiLo(hiloRaw);
  const days = [];
  let d = start;
  while (d <= end) {
    var _meteo$time, _tides$d5, _tides$d6, _nwsData$fronts;
    const wi = (meteo === null || meteo === void 0 || (_meteo$time = meteo.time) === null || _meteo$time === void 0 ? void 0 : _meteo$time.indexOf(d)) ?? -1;
    const hl = (hiLo === null || hiLo === void 0 ? void 0 : hiLo[d]) || null;
    const firstHigh = hl === null || hl === void 0 ? void 0 : hl.find(t => t.type === 'H');
    days.push({
      date: d,
      windSpeed: wi >= 0 ? meteo.wind_speed_10m_mean[wi] : null,
      windMax: wi >= 0 ? meteo.wind_speed_10m_max[wi] : null,
      windGust: wi >= 0 ? meteo.wind_gusts_10m_max[wi] : null,
      windDir: wi >= 0 ? compassDir(meteo.wind_direction_10m_dominant[wi]) : null,
      precip: wi >= 0 ? meteo.precipitation_sum[wi] : null,
      airTempMax: wi >= 0 ? meteo.temperature_2m_max[wi] : null,
      airTempMin: wi >= 0 ? meteo.temperature_2m_min[wi] : null,
      airTemp: wi >= 0 ? (meteo.temperature_2m_max[wi] + meteo.temperature_2m_min[wi]) / 2 : null,
      baroPressure: wi >= 0 ? meteo.surface_pressure_mean[wi] : null,
      tideAvg: (tides === null || tides === void 0 || (_tides$d5 = tides[d]) === null || _tides$d5 === void 0 ? void 0 : _tides$d5.avg) ?? null,
      tideRange: (tides === null || tides === void 0 || (_tides$d6 = tides[d]) === null || _tides$d6 === void 0 ? void 0 : _tides$d6.range) ?? null,
      tideHiLo: hl,
      tideHighHour: (firstHigh === null || firstHigh === void 0 ? void 0 : firstHigh.hour) ?? null,
      waterTemp: null,
      moon: getMoonInfo(d),
      sunriseHour: getSunriseHour(location.lat, location.lon, d),
      nwsFront: (nwsData === null || nwsData === void 0 || (_nwsData$fronts = nwsData.fronts) === null || _nwsData$fronts === void 0 ? void 0 : _nwsData$fronts[d]) || null // NWS-confirmed frontal passage for this date
    });
    d = addDays(d, 1);
  }
  return days;
}

// Fetch 60 days of hilo tide data for Moon-Tide Alignment calendar (no weather needed)
async function fetchMoonTideDays(location, daysAhead = 60) {
  const start = todayISO(),
    end = addDays(start, daysAhead - 1);
  const begin = isoToYMD(start),
    endStr = isoToYMD(end);
  const hiloRaw = await fetchNoaa(location.noaa, "predictions", begin, endStr, "&datum=MLLW&interval=hilo");
  const hiLo = parseTideHiLo(hiloRaw);
  const days = [];
  let d = start;
  while (d <= end) {
    const hl = (hiLo === null || hiLo === void 0 ? void 0 : hiLo[d]) || null;
    const alignment = checkPrimeAlignment(d, location.lat, location.lon, hl);
    days.push({
      date: d,
      moon: getMoonInfo(d),
      tideHiLo: hl,
      ...alignment
    });
    d = addDays(d, 1);
  }
  return days;
}

// ─── PERSISTENCE ──────────────────────────────────────────────────────────────
const loadJournal = () => {
  try {
    return JSON.parse(localStorage.getItem("txfish_journal") || "[]");
  } catch (e) {
    return [];
  }
};
const saveJournal = entries => {
  try {
    const prev = localStorage.getItem("txfish_journal");
    if (prev && prev !== "[]") localStorage.setItem("txfish_journal_backup", prev);
    localStorage.setItem("txfish_journal", JSON.stringify(entries));
  } catch (e) {}
};
const recoverJournal = () => {
  try {
    const b = localStorage.getItem("txfish_journal_backup");
    return b ? JSON.parse(b) : null;
  } catch (e) {
    return null;
  }
};
const loadPrefs = () => {
  try {
    return JSON.parse(localStorage.getItem("txfish_prefs") || "{}");
  } catch (e) {
    return {};
  }
};
const savePrefs = p => {
  try {
    localStorage.setItem("txfish_prefs", JSON.stringify(p));
  } catch (e) {}
};
const loadLastExported = () => {
  try {
    return localStorage.getItem("txfish_last_exported") || null;
  } catch (e) {
    return null;
  }
};
const saveLastExported = () => {
  try {
    localStorage.setItem("txfish_last_exported", new Date().toISOString());
  } catch (e) {}
};
// Mobile devices (iPhone/iPad/Android) get the native share sheet for exports:
// a Blob + <a download> silently does nothing in an iOS home-screen (standalone) app.
const isMobileDevice = () => {
  try {
    const ua = navigator.userAgent || "";
    return /iPad|iPhone|iPod|Android/i.test(ua) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  } catch (e) {
    return false;
  }
};
function downloadText(text, filename) {
  const b = new Blob([text], {
    type: "application/json"
  });
  const u = URL.createObjectURL(b);
  const a = document.createElement("a");
  a.href = u;
  a.download = filename;
  a.rel = "noopener";
  a.style.display = "none";
  // Must be in the DOM for Firefox; harmless elsewhere
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  // Revoke later: Safari aborts the download if the URL is revoked immediately
  setTimeout(() => URL.revokeObjectURL(u), 10000);
}
// Trigger a journal backup download (or share sheet on mobile).
// Returns a Promise<boolean>: true once the backup was handed off, false if cancelled/failed.
// Must be called directly from a click handler (navigator.share needs a user gesture).
function exportJournal() {
  const d = {
    app: "txfish",
    backupVersion: 1,
    exportedAt: new Date().toISOString(),
    journal: loadJournal(),
    prefs: loadPrefs()
  };
  const json = JSON.stringify(d, null, 2);
  const filename = `txfish_backup_${todayISO()}.json`;
  if (isMobileDevice() && navigator.share && navigator.canShare && typeof File === "function") {
    try {
      const file = new File([json], filename, {
        type: "application/json"
      });
      if (navigator.canShare({
        files: [file]
      })) {
        return navigator.share({
          files: [file],
          title: "TX Fishing journal backup"
        }).then(() => {
          saveLastExported();
          return true;
        }).catch(err => {
          // User closed the share sheet: not an error, nothing saved
          if (err && err.name === "AbortError") return false;
          try {
            downloadText(json, filename);
            saveLastExported();
            return true;
          } catch (e2) {
            return false;
          }
        });
      }
    } catch (e) {}
  }
  try {
    downloadText(json, filename);
    saveLastExported();
    return Promise.resolve(true);
  } catch (e) {
    alert("Export failed: " + (e && e.message ? e.message : e));
    return Promise.resolve(false);
  }
}

// Parse and validate backup text (file contents or pasted JSON).
// Accepts the current {journal, prefs} format and older bare-array backups.
// Returns {entries, prefs} or throws an Error with a user-readable message.
function parseBackup(text) {
  const clean = String(text || "").replace(/^\uFEFF/, "").trim();
  if (!clean) throw new Error("The backup is empty.");
  let d;
  try {
    d = JSON.parse(clean);
  } catch (e) {
    throw new Error("That isn't valid backup data. Make sure you picked a txfish_backup .json file, or pasted its full contents.");
  }
  const entries = Array.isArray(d) ? d : d && d.journal;
  if (!Array.isArray(entries)) throw new Error("No journal entries found in that file.");
  const bad = entries.findIndex(e => !e || typeof e !== "object" || Array.isArray(e) || e.id == null || !e.date);
  if (bad !== -1) throw new Error(`Entry ${bad + 1} in that file is missing its id or date, so the backup looks damaged. Nothing was changed.`);
  const prefs = d && !Array.isArray(d) && d.prefs && typeof d.prefs === "object" ? d.prefs : null;
  return {
    entries,
    prefs
  };
}

// Read a File chosen in an <input type="file">. Uses FileReader for older iOS WebKit.
function readFileText(file) {
  if (file && typeof file.text === "function") return file.text();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ""));
    r.onerror = () => reject(r.error || new Error("Could not read the file."));
    r.readAsText(file);
  });
}

// ─── SHARED UI COMPONENTS ─────────────────────────────────────────────────────
const C = {
  bg: "#0a1628",
  card: "#0f2040",
  border: "#1e3a5f",
  accent: "#0ea5e9",
  teal: "#14b8a6",
  green: "#10b981",
  yellow: "#f59e0b",
  orange: "#f97316",
  red: "#ef4444",
  purple: "#c084fc",
  indigo: "#818cf8",
  text: "#f0f9ff",
  textSec: "#94a3b8",
  textMut: "#475569"
};
const Card = ({
  children,
  style = {}
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    background: C.card,
    border: `1px solid ${C.border}`,
    borderRadius: 12,
    padding: 16,
    ...style
  }
}, children);
const Badge = ({
  children,
  color = C.accent
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    background: color + "22",
    color,
    border: `1px solid ${color}44`,
    borderRadius: 20,
    padding: "2px 10px",
    fontSize: 12,
    fontWeight: 600,
    display: "inline-block"
  }
}, children);
const StarRating = ({
  value,
  onChange
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: "flex",
    gap: 3
  }
}, [1, 2, 3, 4, 5].map(s => /*#__PURE__*/React.createElement("span", {
  key: s,
  onClick: () => onChange && onChange(s),
  style: {
    cursor: onChange ? "pointer" : "default",
    lineHeight: 0,
    display: "inline-flex"
  }
}, /*#__PURE__*/React.createElement(Star, {
  size: 16,
  fill: s <= value ? C.yellow : "none",
  style: {
    color: s <= value ? C.yellow : C.textMut
  }
}))));
const TrendIcon = ({
  value,
  threshold = 0.1
}) => value > threshold ? /*#__PURE__*/React.createElement(ArrowUp, {
  size: 13,
  style: {
    color: C.orange
  }
}) : value < -threshold ? /*#__PURE__*/React.createElement(ArrowDown, {
  size: 13,
  style: {
    color: C.accent
  }
}) : /*#__PURE__*/React.createElement(Minus, {
  size: 13,
  style: {
    color: C.textMut
  }
});
const Pill = ({
  icon: Icon,
  label,
  value,
  unit = "",
  trendV,
  color = C.accent
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    background: color + "11",
    border: `1px solid ${color}33`,
    borderRadius: 10,
    padding: "10px 14px",
    minWidth: 95
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    color,
    marginBottom: 4
  }
}, /*#__PURE__*/React.createElement(Icon, {
  size: 13,
  style: {
    color
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 10,
    color: C.textSec,
    textTransform: "uppercase",
    letterSpacing: "0.05em"
  }
}, label)), /*#__PURE__*/React.createElement("div", {
  style: {
    display: "flex",
    alignItems: "center",
    gap: 4
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 20,
    fontWeight: 700,
    color: C.text
  }
}, value ?? '—'), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 11,
    color: C.textSec
  }
}, unit), trendV != null && /*#__PURE__*/React.createElement(TrendIcon, {
  value: trendV
})));
const baroLabel = v => v > 0.5 ? "Rising" : v < -0.5 ? "Falling" : "Steady";
const inputStyle = {
  background: C.bg,
  border: `1px solid ${C.border}`,
  color: C.text,
  borderRadius: 8,
  padding: "8px 12px",
  fontSize: 14,
  width: "100%"
};
const btnStyle = (c = C.teal) => ({
  background: c + "22",
  border: `1px solid ${c}55`,
  color: c,
  borderRadius: 8,
  padding: "9px 18px",
  cursor: "pointer",
  fontSize: 14,
  fontWeight: 700,
  display: "flex",
  alignItems: "center",
  gap: 6
});

// ─── DAY DETAIL PANEL ─────────────────────────────────────────────────────────
function DayDetailPanel({
  day,
  location,
  onClose
}) {
  var _day$waterTemp;
  const [hourly, setHourly] = useState(null);
  const [loading, setLoading] = useState(true);
  const sol = getSolunarTimes(day.date);
  const moon = day.moon;
  useEffect(() => {
    setLoading(true);
    fetchHourlyMeteo(location.lat, location.lon, day.date).then(h => {
      setHourly(h);
      setLoading(false);
    });
  }, [day.date]);

  // Build per-hour rows from Open-Meteo hourly response
  const hrs = useMemo(() => {
    if (!(hourly !== null && hourly !== void 0 && hourly.time)) return [];
    return hourly.time.map((t, i) => {
      var _hourly$wind_speed_, _hourly$wind_gusts_, _hourly$wind_directio, _hourly$temperature_, _hourly$surface_press, _hourly$precipitation;
      return {
        h: parseInt(t.slice(11, 13)),
        label: (() => {
          const hh = parseInt(t.slice(11, 13));
          const ap = hh >= 12 ? "PM" : "AM";
          return `${hh % 12 || 12}${ap}`;
        })(),
        wind: ((_hourly$wind_speed_ = hourly.wind_speed_10m) === null || _hourly$wind_speed_ === void 0 ? void 0 : _hourly$wind_speed_[i]) ?? null,
        gust: ((_hourly$wind_gusts_ = hourly.wind_gusts_10m) === null || _hourly$wind_gusts_ === void 0 ? void 0 : _hourly$wind_gusts_[i]) ?? null,
        dir: ((_hourly$wind_directio = hourly.wind_direction_10m) === null || _hourly$wind_directio === void 0 ? void 0 : _hourly$wind_directio[i]) != null ? compassDir(hourly.wind_direction_10m[i]) : null,
        temp: ((_hourly$temperature_ = hourly.temperature_2m) === null || _hourly$temperature_ === void 0 ? void 0 : _hourly$temperature_[i]) ?? null,
        baro: ((_hourly$surface_press = hourly.surface_pressure) === null || _hourly$surface_press === void 0 ? void 0 : _hourly$surface_press[i]) ?? null,
        rain: ((_hourly$precipitation = hourly.precipitation) === null || _hourly$precipitation === void 0 ? void 0 : _hourly$precipitation[i]) ?? null
      };
    });
  }, [hourly]);
  const peakWindHr = hrs.reduce((mx, r) => r.wind >= ((mx === null || mx === void 0 ? void 0 : mx.wind) ?? 0) ? r : mx, null);
  const minTempHr = hrs.reduce((mn, r) => r.temp <= ((mn === null || mn === void 0 ? void 0 : mn.temp) ?? 999) ? r : mn, null);
  const fmtH = ft => ft >= 0 ? `+${ft.toFixed(2)} ft` : `${ft.toFixed(2)} ft`;
  const hiLoSorted = (day.tideHiLo || []).slice().sort((a, b) => a.hour - b.hour);
  const panelStyle = {
    position: "fixed",
    top: 0,
    right: 0,
    bottom: 0,
    width: "min(420px,100vw)",
    background: "#0f1e35",
    borderLeft: "1px solid rgba(255,255,255,0.1)",
    zIndex: 9999,
    overflowY: "auto",
    padding: "20px 18px",
    boxShadow: "-4px 0 24px rgba(0,0,0,0.5)"
  };
  const secHead = {
    color: C.accent,
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: 8,
    marginTop: 18
  };
  const row = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "5px 0",
    borderBottom: "1px solid rgba(255,255,255,0.05)"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: panelStyle
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontSize: 18,
      fontWeight: 800
    }
  }, fmtDate(day.date)), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12
    }
  }, new Date(day.date + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long"
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: "none",
      border: "none",
      color: C.textMut,
      fontSize: 22,
      cursor: "pointer",
      lineHeight: 1,
      padding: "0 4px"
    }
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap",
      marginBottom: 4
    }
  }, moon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textSec,
      fontSize: 12
    }
  }, moon.emoji, " ", moon.name, " (", moon.illumination, "%)"), day.waterTemp != null && /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.orange,
      fontSize: 12
    }
  }, "\uD83D\uDCA7 ", (_day$waterTemp = day.waterTemp) === null || _day$waterTemp === void 0 ? void 0 : _day$waterTemp.toFixed(1), "\xB0F water"), day.sst != null && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#e879f9",
      fontSize: 12
    }
  }, "\uD83C\uDF0A ", day.sst.toFixed(1), "\xB0F SST"), day.salinity != null && (() => {
    const psu = day.salinity;
    const sc = psu < 10 ? "#60a5fa" : psu < 25 ? "#2dd4bf" : psu < 38 ? "#4ade80" : psu < 50 ? "#fbbf24" : "#f97316";
    return /*#__PURE__*/React.createElement("span", {
      style: {
        color: sc,
        fontSize: 12
      }
    }, "\uD83E\uDDC2 ", psu.toFixed(1), " PSU");
  })()), /*#__PURE__*/React.createElement("div", {
    style: secHead
  }, "\uD83C\uDF0A Tide Schedule"), hiLoSorted.length > 0 ? /*#__PURE__*/React.createElement("div", null, hiLoSorted.map((t, i) => {
    const isHigh = t.type === "H";
    const hh = Math.floor(t.hour),
      mm = Math.round((t.hour - hh) * 60);
    const ap = hh >= 12 ? "PM" : "AM";
    const h12 = hh % 12 || 12;
    const timeStr = `${h12}:${String(mm).padStart(2, "0")} ${ap}`;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        ...row
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 16
      }
    }, isHigh ? "↑" : "↓"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: isHigh ? C.teal : C.textSec,
        fontWeight: 700,
        fontSize: 13
      }
    }, isHigh ? "HIGH" : "LOW"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textMut,
        fontSize: 12
      }
    }, timeStr)), /*#__PURE__*/React.createElement("span", {
      style: {
        color: isHigh ? C.teal : C.textMut,
        fontWeight: 800,
        fontSize: 14
      }
    }, fmtH(t.height)));
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 12
    }
  }, "No tide data available"), /*#__PURE__*/React.createElement("div", {
    style: secHead
  }, "\uD83C\uDF19 Solunar Periods \u2014 ", sol.score), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, sol.major.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: row
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.yellow,
      fontSize: 12,
      fontWeight: 600
    }
  }, "\u2605 Major \u2014 ", p.label), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.text,
      fontSize: 12,
      fontWeight: 700
    }
  }, p.time))), sol.minor.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: row
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textSec,
      fontSize: 12
    }
  }, "\u25E6 Minor \u2014 ", p.label), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textSec,
      fontSize: 12
    }
  }, p.time)))), /*#__PURE__*/React.createElement("div", {
    style: secHead
  }, "\uD83D\uDCA8 Hourly Conditions"), loading ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 12
    }
  }, "Loading hourly data\u2026") : hrs.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 12
    }
  }, "Hourly data unavailable") : /*#__PURE__*/React.createElement(React.Fragment, null, peakWindHr && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.accent,
      fontSize: 11,
      marginBottom: 6
    }
  }, "Peak wind: ", /*#__PURE__*/React.createElement("b", null, Math.round(peakWindHr.wind), " mph ", peakWindHr.dir), " at ", peakWindHr.label, peakWindHr.gust > peakWindHr.wind + 3 ? ` (gust ${Math.round(peakWindHr.gust)} mph)` : ""), minTempHr && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.yellow,
      fontSize: 11,
      marginBottom: 8
    }
  }, "Coldest: ", /*#__PURE__*/React.createElement("b", null, Math.round(minTempHr.temp), "\xB0F"), " at ", minTempHr.label), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: "auto"
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: 11
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      color: C.textMut
    }
  }, /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "left",
      paddingBottom: 4,
      fontWeight: 600
    }
  }, "Time"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "right",
      paddingBottom: 4,
      fontWeight: 600
    }
  }, "Wind"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "right",
      paddingBottom: 4,
      fontWeight: 600
    }
  }, "Dir"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "right",
      paddingBottom: 4,
      fontWeight: 600
    }
  }, "Temp"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "right",
      paddingBottom: 4,
      fontWeight: 600
    }
  }, "Baro"))), /*#__PURE__*/React.createElement("tbody", null, hrs.filter((_, i) => i % 2 === 0).map((r, i) => {
    const isWindPeak = r.h === (peakWindHr === null || peakWindHr === void 0 ? void 0 : peakWindHr.h);
    const isColdest = r.h === (minTempHr === null || minTempHr === void 0 ? void 0 : minTempHr.h);
    return /*#__PURE__*/React.createElement("tr", {
      key: i,
      style: {
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        background: isWindPeak ? "rgba(56,189,248,0.08)" : isColdest ? "rgba(251,191,36,0.08)" : "transparent"
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        color: C.textSec,
        padding: "3px 0"
      }
    }, r.label), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: "right",
        color: r.wind > 25 ? C.red : r.wind > 15 ? C.orange : C.accent,
        fontWeight: isWindPeak ? 700 : 400
      }
    }, r.wind != null ? Math.round(r.wind) + " mph" : "—"), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: "right",
        color: C.textMut
      }
    }, r.dir || "—"), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: "right",
        color: r.temp < 45 ? C.accent : r.temp > 85 ? C.red : C.yellow,
        fontWeight: isColdest ? 700 : 400
      }
    }, r.temp != null ? Math.round(r.temp) + "°" : "—"), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: "right",
        color: C.green
      }
    }, r.baro != null ? r.baro.toFixed(0) : "—"));
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      marginBottom: 4
    }
  }, "Pressure trend (mb)"), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 70
  }, /*#__PURE__*/React.createElement(LineChart, {
    data: hrs,
    margin: {
      top: 2,
      right: 4,
      bottom: 2,
      left: -20
    }
  }, /*#__PURE__*/React.createElement(YAxis, {
    domain: ['dataMin-1', 'dataMax+1'],
    tick: {
      fill: C.textMut,
      fontSize: 9
    },
    width: 34
  }), /*#__PURE__*/React.createElement(Line, {
    type: "monotone",
    dataKey: "baro",
    stroke: C.green,
    dot: false,
    strokeWidth: 1.5,
    isAnimationActive: false
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      marginBottom: 4
    }
  }, "Wind speed (mph)"), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 70
  }, /*#__PURE__*/React.createElement(LineChart, {
    data: hrs,
    margin: {
      top: 2,
      right: 4,
      bottom: 2,
      left: -20
    }
  }, /*#__PURE__*/React.createElement(YAxis, {
    domain: [0, 'dataMax+5'],
    tick: {
      fill: C.textMut,
      fontSize: 9
    },
    width: 34
  }), /*#__PURE__*/React.createElement(Line, {
    type: "monotone",
    dataKey: "wind",
    stroke: C.accent,
    dot: false,
    strokeWidth: 1.5,
    isAnimationActive: false
  }), /*#__PURE__*/React.createElement(Line, {
    type: "monotone",
    dataKey: "gust",
    stroke: C.orange,
    dot: false,
    strokeWidth: 1,
    strokeDasharray: "3 2",
    isAnimationActive: false
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      marginBottom: 4
    }
  }, "Air temp (\xB0F)"), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 70
  }, /*#__PURE__*/React.createElement(LineChart, {
    data: hrs,
    margin: {
      top: 2,
      right: 4,
      bottom: 2,
      left: -20
    }
  }, /*#__PURE__*/React.createElement(YAxis, {
    domain: ['dataMin-2', 'dataMax+2'],
    tick: {
      fill: C.textMut,
      fontSize: 9
    },
    width: 34
  }), /*#__PURE__*/React.createElement(Line, {
    type: "monotone",
    dataKey: "temp",
    stroke: C.yellow,
    dot: false,
    strokeWidth: 1.5,
    isAnimationActive: false
  }))))));
}

// ─── WEEK TIMELINE COMPONENT ──────────────────────────────────────────────────
// Shows each day of a week as a column with all metrics + detected events annotated
function WeekTimeline({
  days,
  events,
  compact = false,
  location = null,
  onDayClick = null
}) {
  var _events$rainDays;
  if (!days || !days.length) return null;

  // Build event annotation badges
  const eventBadges = [];
  if (events !== null && events !== void 0 && events.hasFront) {
    var _events$frontMagnitud;
    const mag = (_events$frontMagnitud = events.frontMagnitude) === null || _events$frontMagnitud === void 0 ? void 0 : _events$frontMagnitud.toFixed(0);
    if (events.nwsConfirmedFront) {
      // NWS-confirmed: show richer label with actual front type and timing
      const ft = events.nwsConfirmedFront;
      const typeLabel = ft.type === "cold" ? "Cold Front" : ft.type === "warm" ? "Warm Front" : ft.type === "stationary" ? "Stationary Front" : "Front";
      const timingStr = ft.timing && ft.timing !== "daytime" ? ` · ${ft.timing}` : "";
      eventBadges.push({
        bg: "#1e3a5f",
        border: C.accent,
        text: C.accent,
        label: `❄️ NWS: ${typeLabel} Day ${events.frontDay + 1}${timingStr} (−${mag}°F${events.hasWindShift ? " + wind shift" : ""})`
      });
    } else {
      eventBadges.push({
        bg: "#1e3a5f",
        border: C.accent,
        text: C.accent,
        label: `❄️ Front Day ${events.frontDay + 1}: −${mag}°F drop${events.hasWindShift ? " + wind shift" : ""}`
      });
    }
  }
  if (events !== null && events !== void 0 && (_events$rainDays = events.rainDays) !== null && _events$rainDays !== void 0 && _events$rainDays.length) {
    var _events$totalRain;
    const rds = events.rainDays.map(d => d + 1).join(", ");
    eventBadges.push({
      bg: "#1e1e5f",
      border: C.indigo,
      text: C.indigo,
      label: `🌧️ Rain Day${events.rainDays.length > 1 ? "s" : ""} ${rds} (${(_events$totalRain = events.totalRain) === null || _events$totalRain === void 0 ? void 0 : _events$totalRain.toFixed(2)}")`
    });
  }
  if (events !== null && events !== void 0 && events.hasFrontBaro && (events === null || events === void 0 ? void 0 : events.baroDropDay) > -1) {
    eventBadges.push({
      bg: "#0f3020",
      border: C.green,
      text: C.green,
      label: `📉 Baro drops Day ${events.baroDropDay + 1}${events.baroRiseDay > -1 ? ` → rises Day ${events.baroRiseDay + 1}` : ""}`
    });
  }
  if ((events === null || events === void 0 ? void 0 : events.warmingDay) > -1) {
    eventBadges.push({
      bg: "#3a1e0f",
      border: C.orange,
      text: C.orange,
      label: `🌡️ Warming trend Day ${events.warmingDay + 1}`
    });
  }
  if ((events === null || events === void 0 ? void 0 : events.dryStreakCount) >= 5) {
    eventBadges.push({
      bg: "#2a1a00",
      border: C.yellow,
      text: C.yellow,
      label: `☀️ ${events.dryStreakCount}-day dry streak`
    });
  }
  return /*#__PURE__*/React.createElement("div", null, eventBadges.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap",
      marginBottom: 10
    }
  }, eventBadges.map((b, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      background: b.bg,
      border: `1px solid ${b.border}`,
      color: b.text,
      borderRadius: 6,
      padding: "4px 10px",
      fontSize: 11,
      fontWeight: 600
    }
  }, b.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4,
      overflowX: "auto"
    }
  }, days.map((d, i) => {
    var _events$rainDays2, _d$precip, _d$baroPressure, _d$waterTemp, _d$tideAvg, _d$gaugeHeight, _d$moon3;
    const isFront = (events === null || events === void 0 ? void 0 : events.frontDay) === i;
    const isRain = events === null || events === void 0 || (_events$rainDays2 = events.rainDays) === null || _events$rainDays2 === void 0 ? void 0 : _events$rainDays2.includes(i);
    const isWarm = (events === null || events === void 0 ? void 0 : events.warmingDay) === i;
    const clickable = !!(onDayClick && location);

    // Air temp: blue (cold) → yellow (mild) → red (hot)
    const tN = normMetric(d.airTemp, "airTemp");
    const tColor = tN < 0.25 ? "#60a5fa" : tN < 0.45 ? "#94a3b8" : tN < 0.65 ? "#f59e0b" : tN < 0.8 ? "#f97316" : "#ef4444";

    // Wind: green (calm) → yellow (moderate) → red (strong)
    const wN = normMetric(d.windMax ?? d.windSpeed, "windSpeed"); // color off MAX wind
    const wColor = wN < 0.2 ? C.green : wN < 0.45 ? C.teal : wN < 0.65 ? C.yellow : wN < 0.8 ? C.orange : C.red;

    // Baro trend arrow vs prev day
    let baroArrow = null;
    if (i > 0 && d.baroPressure && days[i - 1].baroPressure) {
      const diff = d.baroPressure - days[i - 1].baroPressure;
      if (diff > 0.5) baroArrow = "↑";else if (diff < -0.5) baroArrow = "↓";else baroArrow = "→";
    }
    const borderColor = isFront ? C.accent : isRain ? C.indigo : isWarm ? C.orange : C.border;
    const bgColor = isFront ? "#0e2840" : isRain ? "#0e0e38" : C.bg;
    const dayLabel = new Date(d.date + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "short",
      month: "numeric",
      day: "numeric"
    });
    return /*#__PURE__*/React.createElement("div", {
      key: d.date,
      onClick: clickable ? () => onDayClick(d) : undefined,
      style: {
        minWidth: compact ? 78 : 92,
        flexShrink: 0,
        background: bgColor,
        border: `1px solid ${borderColor}`,
        borderRadius: 8,
        padding: compact ? "6px 8px" : "8px 10px",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        cursor: clickable ? "pointer" : "default",
        transition: "box-shadow 0.15s"
      },
      onMouseEnter: e => {
        if (clickable) e.currentTarget.style.boxShadow = `0 0 0 2px ${C.accent}`;
      },
      onMouseLeave: e => {
        e.currentTarget.style.boxShadow = "none";
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 9,
        marginBottom: 2,
        whiteSpace: "nowrap"
      }
    }, dayLabel, clickable && /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.accent,
        fontSize: 8,
        marginLeft: 4
      }
    }, "\u25B8")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: tColor,
        fontWeight: 800,
        fontSize: compact ? 14 : 16,
        lineHeight: 1
      }
    }, d.airTemp != null ? Math.round(d.airTemp) + "°F" : "—"), d.obsMax != null ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: wColor,
        fontSize: 11,
        fontWeight: 700,
        lineHeight: 1.3
      }
    }, d.obsMax, " mph ", d.obsDir || "", " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.teal,
        fontSize: 9,
        fontWeight: 600
      }
    }, "\u25CFNOAA")), d.obsGust != null && d.obsGust > d.obsMax + 3 && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#f97316",
        fontSize: 10,
        fontWeight: 700
      }
    }, "\uD83D\uDCA8 ", d.obsGust, " gust"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 9
      }
    }, "avg ", d.obsMean, " mph")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: wColor,
        fontSize: 11,
        fontWeight: 600,
        lineHeight: 1.3
      }
    }, d.windMax != null ? Math.round(d.windMax) + " mph max" : d.windSpeed != null ? Math.round(d.windSpeed) + " mph" : "", d.windDir ? " " + d.windDir : ""), d.windGust != null && d.windGust > (d.windMax ?? 0) + 3 && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#f97316",
        fontSize: 10,
        fontWeight: 700
      }
    }, "\uD83D\uDCA8 ", Math.round(d.windGust), " gust"), d.windSpeed != null && d.windMax != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 9
      }
    }, "avg ", Math.round(d.windSpeed), " mph")), d.precip >= 0.05 ? /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.indigo,
        fontSize: 10
      }
    }, "\uD83D\uDCA7 ", (_d$precip = d.precip) === null || _d$precip === void 0 ? void 0 : _d$precip.toFixed(2), "\"") : /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 10
      }
    }, "no rain"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.green,
        fontSize: 10
      }
    }, d.baroPressure != null ? ((_d$baroPressure = d.baroPressure) === null || _d$baroPressure === void 0 ? void 0 : _d$baroPressure.toFixed(0)) + " mb" : "", baroArrow ? " " + baroArrow : ""), d.waterTemp != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.orange,
        fontSize: 10
      }
    }, (_d$waterTemp = d.waterTemp) === null || _d$waterTemp === void 0 ? void 0 : _d$waterTemp.toFixed(0), "\xB0W"), d.salinity != null && (() => {
      const psu = d.salinity;
      const sc = psu < 10 ? "#60a5fa" : psu < 25 ? "#2dd4bf" : psu < 38 ? "#4ade80" : psu < 50 ? "#fbbf24" : "#f97316";
      return /*#__PURE__*/React.createElement("div", {
        style: {
          color: sc,
          fontSize: 10,
          fontWeight: 600
        }
      }, psu.toFixed(1), " PSU");
    })(), d.sst != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#e879f9",
        fontSize: 10
      }
    }, d.sst.toFixed(0), "\xB0SST"), d.tideAvg != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.teal,
        fontSize: 10
      }
    }, (_d$tideAvg = d.tideAvg) === null || _d$tideAvg === void 0 ? void 0 : _d$tideAvg.toFixed(2), " ft"), d.gaugeHeight != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.purple,
        fontSize: 10
      }
    }, "\u2B06 ", (_d$gaugeHeight = d.gaugeHeight) === null || _d$gaugeHeight === void 0 ? void 0 : _d$gaugeHeight.toFixed(1), " ft"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        marginTop: 2
      }
    }, (_d$moon3 = d.moon) === null || _d$moon3 === void 0 ? void 0 : _d$moon3.emoji), isFront && d.nwsFront ? /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.accent,
        fontSize: 8,
        fontWeight: 800,
        textTransform: "uppercase",
        marginTop: 2
      }
    }, "\u2744\uFE0F NWS ", d.nwsFront.type === "cold" ? "COLD" : d.nwsFront.type === "warm" ? "WARM" : "", "FRONT") : isFront ? /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.accent,
        fontSize: 8,
        fontWeight: 800,
        textTransform: "uppercase",
        marginTop: 2
      }
    }, "\u2744\uFE0F FRONT") : null, d.nwsFront && !isFront && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.accent,
        fontSize: 8,
        fontWeight: 800,
        textTransform: "uppercase",
        marginTop: 2
      }
    }, "\u2744\uFE0F NWS FRONT"), isRain && !isFront && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.indigo,
        fontSize: 8,
        fontWeight: 800,
        textTransform: "uppercase",
        marginTop: 2
      }
    }, "\uD83C\uDF27\uFE0F RAIN"), isWarm && !isFront && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.orange,
        fontSize: 8,
        fontWeight: 800,
        textTransform: "uppercase",
        marginTop: 2
      }
    }, "\uD83C\uDF21\uFE0F WARMING"));
  })));
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({
  location
}) {
  var _d$windMax, _d$windGust, _d$windSpeed, _d$tideAvg2, _d$tideRange, _d$waterTemp2, _d$sst, _d$salinity, _d$airTemp, _d$baroPressure2, _d$precip2, _d$gaugeHeight2, _wm$totalPrecip, _wm$avgWaterTemp;
  const [days, setDays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selDay, setSelDay] = useState(0);
  const [detailDay, setDetailDay] = useState(null);
  const weekStart = useMemo(() => addDays(todayISO(), -6), []);
  useEffect(() => {
    if (!location) return;
    setLoading(true);
    fetchRangeData(location, weekStart, todayISO(), {
      observedWind: true
    }).then(data => {
      setDays(data);
      setLoading(false);
      setSelDay(data.length - 1);
    });
  }, [location === null || location === void 0 ? void 0 : location.id]);
  const d = days[selDay];
  const sol = d ? getSolunarTimes(d.date) : null;
  const wm = useMemo(() => computeWeekMetrics(days), [days]);
  const weekSeq = useMemo(() => days.length ? getWeekSequences(days) : null, [days]);
  const chartData = days.map(x => {
    var _x$windSpeed, _x$tideAvg, _x$precip, _x$waterTemp, _x$airTemp, _x$gaugeHeight;
    return {
      date: x.date.slice(5),
      Wind: (_x$windSpeed = x.windSpeed) === null || _x$windSpeed === void 0 ? void 0 : _x$windSpeed.toFixed(1),
      Tide: (_x$tideAvg = x.tideAvg) === null || _x$tideAvg === void 0 ? void 0 : _x$tideAvg.toFixed(2),
      Baro: x.baroPressure ? (x.baroPressure - 1000).toFixed(1) : null,
      Rain: (_x$precip = x.precip) === null || _x$precip === void 0 ? void 0 : _x$precip.toFixed(2),
      WTemp: (_x$waterTemp = x.waterTemp) === null || _x$waterTemp === void 0 ? void 0 : _x$waterTemp.toFixed(1),
      ATemp: (_x$airTemp = x.airTemp) === null || _x$airTemp === void 0 ? void 0 : _x$airTemp.toFixed(1),
      Gauge: (_x$gaugeHeight = x.gaugeHeight) === null || _x$gaugeHeight === void 0 ? void 0 : _x$gaugeHeight.toFixed(2)
    };
  });
  if (loading) return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: 300,
      gap: 12,
      color: C.textSec
    }
  }, /*#__PURE__*/React.createElement(Loader, {
    size: 22
  }), /*#__PURE__*/React.createElement("span", null, "Loading ", location === null || location === void 0 ? void 0 : location.name, "\u2026"));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      flexWrap: "wrap",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: C.text,
      fontSize: 22,
      fontWeight: 800,
      margin: 0
    }
  }, "Current Conditions"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: C.textSec,
      fontSize: 13,
      margin: "4px 0 0"
    }
  }, location === null || location === void 0 ? void 0 : location.name, " \u2014 Past 7 days")), d && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 12,
      padding: "10px 16px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 30
    }
  }, d.moon.emoji), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 14
    }
  }, d.moon.name), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12
    }
  }, d.moon.illumination, "% lit")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      overflowX: "auto",
      paddingBottom: 4
    }
  }, days.map((x, i) => {
    const sel = i === selDay;
    const label = new Date(x.date + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "short",
      month: "numeric",
      day: "numeric"
    });
    return /*#__PURE__*/React.createElement("button", {
      key: x.date,
      onClick: () => setSelDay(i),
      style: {
        padding: "7px 12px",
        borderRadius: 8,
        border: `1px solid ${sel ? C.accent : C.border}`,
        background: sel ? C.accent + "22" : "transparent",
        color: sel ? C.accent : C.textSec,
        cursor: "pointer",
        fontSize: 12,
        fontWeight: sel ? 700 : 400,
        whiteSpace: "nowrap",
        flexShrink: 0
      }
    }, label);
  })), d && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 10
    }
  }, d.obsMax != null ? /*#__PURE__*/React.createElement(Pill, {
    icon: Wind,
    label: "Wind Max \u25CFNOAA",
    value: d.obsMax,
    unit: "mph",
    color: C.teal
  }) : /*#__PURE__*/React.createElement(Pill, {
    icon: Wind,
    label: "Wind Max",
    value: (_d$windMax = d.windMax) === null || _d$windMax === void 0 ? void 0 : _d$windMax.toFixed(1),
    unit: "mph",
    color: C.accent
  }), d.obsGust != null && d.obsGust > d.obsMax + 3 ? /*#__PURE__*/React.createElement(Pill, {
    icon: Wind,
    label: "Gust \u25CFNOAA",
    value: d.obsGust,
    unit: "mph",
    color: C.orange
  }) : d.windGust != null && /*#__PURE__*/React.createElement(Pill, {
    icon: Wind,
    label: "Gust",
    value: (_d$windGust = d.windGust) === null || _d$windGust === void 0 ? void 0 : _d$windGust.toFixed(1),
    unit: "mph",
    color: C.orange
  }), (d.obsDir || d.windDir) && /*#__PURE__*/React.createElement(Pill, {
    icon: Wind,
    label: "Direction",
    value: d.obsDir || d.windDir,
    color: C.accent
  }), /*#__PURE__*/React.createElement(Pill, {
    icon: Wind,
    label: "Avg Wind",
    value: d.obsMax != null ? d.obsMean : (_d$windSpeed = d.windSpeed) === null || _d$windSpeed === void 0 ? void 0 : _d$windSpeed.toFixed(1),
    unit: "mph",
    trendV: wm === null || wm === void 0 ? void 0 : wm.windTrend,
    color: C.accent
  }), /*#__PURE__*/React.createElement(Pill, {
    icon: Waves,
    label: "Tide Avg",
    value: (_d$tideAvg2 = d.tideAvg) === null || _d$tideAvg2 === void 0 ? void 0 : _d$tideAvg2.toFixed(2),
    unit: "ft",
    color: C.teal
  }), /*#__PURE__*/React.createElement(Pill, {
    icon: Waves,
    label: "Tide Range",
    value: (_d$tideRange = d.tideRange) === null || _d$tideRange === void 0 ? void 0 : _d$tideRange.toFixed(2),
    unit: "ft",
    color: C.teal
  }), /*#__PURE__*/React.createElement(Pill, {
    icon: Thermometer,
    label: "Water Temp",
    value: (_d$waterTemp2 = d.waterTemp) === null || _d$waterTemp2 === void 0 ? void 0 : _d$waterTemp2.toFixed(1),
    unit: "\xB0F",
    color: C.orange
  }), d.sst != null && /*#__PURE__*/React.createElement(Pill, {
    icon: Thermometer,
    label: "SST (Marine)",
    value: (_d$sst = d.sst) === null || _d$sst === void 0 ? void 0 : _d$sst.toFixed(1),
    unit: "\xB0F",
    color: "#e879f9"
  }), d.salinity != null && /*#__PURE__*/React.createElement(Pill, {
    icon: Droplets,
    label: "Salinity",
    value: (_d$salinity = d.salinity) === null || _d$salinity === void 0 ? void 0 : _d$salinity.toFixed(1),
    unit: "PSU",
    color: d.salinity < 10 ? "#60a5fa" : d.salinity < 25 ? "#2dd4bf" : d.salinity < 38 ? "#4ade80" : d.salinity < 50 ? "#fbbf24" : "#f97316"
  }), /*#__PURE__*/React.createElement(Pill, {
    icon: Thermometer,
    label: "Air Temp",
    value: (_d$airTemp = d.airTemp) === null || _d$airTemp === void 0 ? void 0 : _d$airTemp.toFixed(1),
    unit: "\xB0F",
    color: C.yellow
  }), /*#__PURE__*/React.createElement(Pill, {
    icon: Gauge,
    label: "Barometer",
    value: (_d$baroPressure2 = d.baroPressure) === null || _d$baroPressure2 === void 0 ? void 0 : _d$baroPressure2.toFixed(1),
    unit: "mb",
    trendV: wm === null || wm === void 0 ? void 0 : wm.baroTrend,
    color: C.green
  }), /*#__PURE__*/React.createElement(Pill, {
    icon: CloudRain,
    label: "Precip",
    value: (_d$precip2 = d.precip) === null || _d$precip2 === void 0 ? void 0 : _d$precip2.toFixed(2),
    unit: "in",
    color: C.indigo
  }), d.gaugeHeight != null && /*#__PURE__*/React.createElement(Pill, {
    icon: Droplets,
    label: "Gauge Ht",
    value: (_d$gaugeHeight2 = d.gaugeHeight) === null || _d$gaugeHeight2 === void 0 ? void 0 : _d$gaugeHeight2.toFixed(2),
    unit: "ft",
    trendV: wm === null || wm === void 0 ? void 0 : wm.gaugeHeightTrend,
    color: C.purple
  })), sol && d && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Moon, {
    size: 16,
    style: {
      color: C.yellow
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.text,
      fontWeight: 700
    }
  }, "Solunar Periods \u2014 ", fmtDate(d.date)), /*#__PURE__*/React.createElement(Badge, {
    color: sol.score === "Excellent" ? C.green : sol.score === "Very Good" ? C.teal : C.yellow
  }, sol.score)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 10
    }
  }, sol.major.map(m => /*#__PURE__*/React.createElement("div", {
    key: m.label,
    style: {
      background: C.yellow + "15",
      border: `1px solid ${C.yellow}33`,
      borderRadius: 8,
      padding: "10px 16px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.yellow,
      fontSize: 10,
      fontWeight: 700,
      textTransform: "uppercase"
    }
  }, "\u2B1B Major \u2014 ", m.label), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontSize: 20,
      fontWeight: 800
    }
  }, m.time))), sol.minor.map(m => /*#__PURE__*/React.createElement("div", {
    key: m.label,
    style: {
      background: C.textMut + "22",
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      padding: "10px 16px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 10,
      fontWeight: 700,
      textTransform: "uppercase"
    }
  }, "\u25FB Minor \u2014 ", m.label), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontSize: 20,
      fontWeight: 800
    }
  }, m.time))))), weekSeq && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 15,
      marginBottom: 12
    }
  }, "This Week \u2014 Daily Story"), /*#__PURE__*/React.createElement(WeekTimeline, {
    days: days,
    events: weekSeq.events,
    location: location,
    onDayClick: d => setDetailDay(d)
  }), detailDay && /*#__PURE__*/React.createElement(DayDetailPanel, {
    day: detailDay,
    location: location,
    onClose: () => setDetailDay(null)
  })), wm && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap"
    }
  }, [{
    label: "BARO TREND",
    val: /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, wm.baroTrend > 0.5 ? /*#__PURE__*/React.createElement(ArrowUp, {
      size: 18,
      style: {
        color: C.orange
      }
    }) : wm.baroTrend < -0.5 ? /*#__PURE__*/React.createElement(ArrowDown, {
      size: 18,
      style: {
        color: C.accent
      }
    }) : /*#__PURE__*/React.createElement(Minus, {
      size: 18,
      style: {
        color: C.textMut
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.text,
        fontSize: 18,
        fontWeight: 700
      }
    }, baroLabel(wm.baroTrend)))
  }, {
    label: "DRY STREAK",
    val: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.text,
        fontSize: 24,
        fontWeight: 800
      }
    }, wm.dryStreakDays), /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textSec,
        fontSize: 13
      }
    }, " days"))
  }, {
    label: "WEEK RAIN",
    val: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.text,
        fontSize: 24,
        fontWeight: 800
      }
    }, (_wm$totalPrecip = wm.totalPrecip) === null || _wm$totalPrecip === void 0 ? void 0 : _wm$totalPrecip.toFixed(2)), /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textSec,
        fontSize: 13
      }
    }, " in"))
  }, {
    label: "AVG WATER",
    val: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.text,
        fontSize: 24,
        fontWeight: 800
      }
    }, ((_wm$avgWaterTemp = wm.avgWaterTemp) === null || _wm$avgWaterTemp === void 0 ? void 0 : _wm$avgWaterTemp.toFixed(1)) ?? '—'), /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textSec,
        fontSize: 13
      }
    }, " \xB0F"))
  }].map(s => /*#__PURE__*/React.createElement(Card, {
    key: s.label,
    style: {
      flex: 1,
      minWidth: 130
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      marginBottom: 8
    }
  }, s.label), /*#__PURE__*/React.createElement("div", null, s.val)))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      marginBottom: 16,
      fontSize: 15
    }
  }, "7-Day Trend Charts"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 20
    }
  }, [{
    key: "Wind",
    label: "Wind Speed (mph)",
    color: C.accent
  }, {
    key: "Tide",
    label: "Tide Height (ft)",
    color: C.teal
  }, {
    key: "Baro",
    label: "Pressure offset (mb from 1000)",
    color: C.green
  }, {
    key: "WTemp",
    label: "Water Temp (°F)",
    color: C.orange
  }, {
    key: "ATemp",
    label: "Air Temp (°F)",
    color: C.yellow
  }, {
    key: "Gauge",
    label: "Gauge Height (ft)",
    color: C.purple
  }].map(({
    key,
    label,
    color
  }) => /*#__PURE__*/React.createElement("div", {
    key: key
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 11,
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 90
  }, /*#__PURE__*/React.createElement(AreaChart, {
    data: chartData,
    margin: {
      top: 4,
      right: 4,
      left: -24,
      bottom: 0
    }
  }, /*#__PURE__*/React.createElement(CartesianGrid, {
    strokeDasharray: "3 3",
    stroke: C.border
  }), /*#__PURE__*/React.createElement(XAxis, {
    dataKey: "date",
    tick: {
      fontSize: 9,
      fill: C.textMut
    }
  }), /*#__PURE__*/React.createElement(YAxis, {
    tick: {
      fontSize: 9,
      fill: C.textMut
    }
  }), /*#__PURE__*/React.createElement(Tooltip, {
    contentStyle: {
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      fontSize: 11
    }
  }), /*#__PURE__*/React.createElement(Area, {
    type: "monotone",
    dataKey: key,
    stroke: color,
    fill: color + "22",
    strokeWidth: 2,
    dot: false,
    connectNulls: true
  }))))))));
}

// ─── PATTERN MATCHER ──────────────────────────────────────────────────────────
function PatternMatcher({
  location,
  journalEntries,
  weights,
  setWeights
}) {
  const [tStart, setTStart] = useState(addDays(todayISO(), -6));
  const [tEnd, setTEnd] = useState(todayISO());
  const [yearsBack, setYearsBack] = useState(5);
  const [running, setRunning] = useState(false);
  const [pct, setPct] = useState(0);
  const [pLabel, setPLabel] = useState("");
  const [matches, setMatches] = useState([]);
  const [targetDays, setTargetDays] = useState(null);
  const [targetSeq, setTargetSeq] = useState(null);
  const [detailDay, setDetailDay] = useState(null);
  const [showWeights, setShowWeights] = useState(false);
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [loadingTarget, setLoadingTarget] = useState(false);

  // Auto-apply the bay-specific preset whenever the location changes
  useEffect(() => {
    const preset = getBayPreset(location === null || location === void 0 ? void 0 : location.id);
    if (preset) {
      const {
        label,
        desc,
        ...w
      } = preset;
      setWeights(w);
    }
  }, [location === null || location === void 0 ? void 0 : location.id]);
  const bayPreset = getBayPreset(location === null || location === void 0 ? void 0 : location.id);
  async function loadTarget() {
    setLoadingTarget(true);
    const d = await fetchRangeData(location, tStart, tEnd, {
      observedWind: true
    });
    setTargetDays(d);
    setTargetSeq(getWeekSequences(d));
    setLoadingTarget(false);
  }
  async function runSearch() {
    if (!targetSeq) return;
    setRunning(true);
    setPct(0);
    setMatches([]);
    const r = await findPatternMatches(location, targetSeq, yearsBack, weights, (p, l) => {
      setPct(p);
      setPLabel(l);
    });
    setMatches(r);
    setRunning(false);
  }

  // Updated weight labels — reflect sequence meaning, not averages
  const WL = {
    windSpeed: "Daily Wind Speed (sequence)",
    windTrend: "Cold Front / Wind Shift Timing",
    tideHeight: "Daily Tide Height (sequence)",
    tideRange: "Daily Tide Range (sequence)",
    precipitation: "Daily Precipitation (sequence)",
    dryStreak: "Rain Event Timing",
    waterTemp: "Daily Water Temp (sequence)",
    airTemp: "Daily Air Temp / Front Magnitude",
    baroPressure: "Daily Baro Pressure (sequence)",
    baroTrend: "Pressure Curve Shape (drop → rise)",
    moonPhase: "Moon Phase (sequence)",
    gaugeHeight: "Daily Gauge Height (sequence)",
    tideTiming: "Tide Timing (flood morning vs. afternoon)",
    salinity: "Salinity (PSU — NOAA measured)",
    sst: "Sea Surface Temperature (Open-Meteo Marine)"
  };
  const WL_DESC = {
    windSpeed: "How closely daily wind speeds match day-by-day",
    windTrend: "Whether both weeks had a front hit on the same day of the week, and how strong it was",
    tideHeight: "How closely daily tide heights track each other",
    tideRange: "How closely daily high-to-low tide swings compare",
    precipitation: "How closely daily rainfall amounts match",
    dryStreak: "Whether rain fell on the same days of the week",
    waterTemp: "How closely daily water temperatures track",
    airTemp: "How closely daily air temps track, including cold front magnitude",
    baroPressure: "How closely daily barometric pressure values match",
    baroTrend: "Whether the pressure dropped then rose on similar days (front passage shape)",
    moonPhase: "How closely the lunar cycle position matches across the week",
    gaugeHeight: "How closely river/gauge height readings track day by day",
    tideTiming: "Whether the flood tide hits in the morning vs. afternoon on the same days of the week",
    salinity: "How closely daily salinity (PSU) tracks — heavily weighted for Baffin/Laguna Madre where hypersaline conditions concentrate fish",
    sst: "How closely Gulf sea surface temperature tracks day-by-day — provides thermal context beyond the NOAA point gauge"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: C.text,
      fontSize: 22,
      fontWeight: 800,
      margin: 0
    }
  }, "Pattern Matcher"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: C.textSec,
      fontSize: 13,
      margin: "4px 0 0"
    }
  }, "Matches the ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: C.accent
    }
  }, "daily sequence"), " of conditions day-by-day \u2014 not weekly averages. A cold front on Day 3 matches other historical weeks where a front hit Day 3.")), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      marginBottom: 14
    }
  }, "1. Select Target Date Range"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      alignItems: "flex-end"
    }
  }, [["FROM", tStart, setTStart], ["TO", tEnd, setTEnd]].map(([lbl, val, set]) => /*#__PURE__*/React.createElement("div", {
    key: lbl
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, lbl), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: val,
    onChange: e => set(e.target.value),
    style: inputStyle
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: loadTarget,
    disabled: loadingTarget,
    style: btnStyle(C.accent)
  }, loadingTarget ? /*#__PURE__*/React.createElement(Loader, {
    size: 14
  }) : /*#__PURE__*/React.createElement(RefreshCw, {
    size: 14
  }), " Load Daily Conditions")), targetDays && targetSeq && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 10
    }
  }, "Target Week \u2014 Daily Story"), /*#__PURE__*/React.createElement(WeekTimeline, {
    days: targetDays,
    events: targetSeq.events,
    location: location,
    onDayClick: d => setDetailDay(d)
  })), !targetDays && /*#__PURE__*/React.createElement("p", {
    style: {
      color: C.textMut,
      fontSize: 12,
      marginTop: 10
    }
  }, "Select a date range above and click Load to see the daily conditions the matcher will look for.")), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowWeights(!showWeights),
    style: {
      background: "none",
      border: "none",
      color: C.text,
      fontWeight: 700,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 8,
      fontSize: 15,
      padding: 0,
      flex: 1,
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", null, "2. Adjust Match Weights"), showWeights ? /*#__PURE__*/React.createElement(ChevronDown, {
    size: 16
  }) : /*#__PURE__*/React.createElement(ChevronRight, {
    size: 16
  })), bayPreset && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const {
        label,
        desc,
        ...w
      } = bayPreset;
      setWeights(w);
    },
    style: {
      fontSize: 11,
      padding: "4px 10px",
      borderRadius: 6,
      border: `1px solid ${C.accent}`,
      background: "transparent",
      color: C.accent,
      cursor: "pointer",
      whiteSpace: "nowrap",
      fontWeight: 600
    }
  }, "\u21BA Reset to ", bayPreset.label, " Defaults")), bayPreset && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      padding: "7px 10px",
      borderRadius: 6,
      background: "rgba(56,189,248,0.07)",
      border: `1px solid rgba(56,189,248,0.18)`,
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.accent,
      fontSize: 12,
      fontWeight: 700
    }
  }, "\uD83D\uDCCD ", bayPreset.label, " preset active"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textMut,
      fontSize: 11
    }
  }, bayPreset.desc)), /*#__PURE__*/React.createElement("p", {
    style: {
      color: C.textMut,
      fontSize: 12,
      marginTop: 6
    }
  }, "Each slider controls how much that metric's day-by-day pattern influences the match score \u2014 not averages."), showWeights && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, Object.entries(weights).map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 3
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontSize: 13,
      fontWeight: 600
    }
  }, WL[k] || k), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11
    }
  }, WL_DESC[k] || "")), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.accent,
      fontSize: 13,
      fontWeight: 800,
      minWidth: 24,
      textAlign: "right"
    }
  }, v)), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: 0,
    max: 30,
    value: v,
    onChange: e => setWeights(w => ({
      ...w,
      [k]: Number(e.target.value)
    })),
    style: {
      width: "100%",
      accentColor: C.accent
    }
  }))))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      marginBottom: 14
    }
  }, "3. Search Historical Data"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "YEARS BACK"), /*#__PURE__*/React.createElement("select", {
    value: yearsBack,
    onChange: e => setYearsBack(Number(e.target.value)),
    style: inputStyle
  }, [1, 2, 3, 5, 7, 10].map(y => /*#__PURE__*/React.createElement("option", {
    key: y,
    value: y
  }, y, " year", y > 1 ? "s" : "")))), /*#__PURE__*/React.createElement("button", {
    onClick: runSearch,
    disabled: running || !targetSeq,
    style: {
      ...btnStyle(C.teal),
      opacity: running || !targetSeq ? 0.5 : 1,
      cursor: running || !targetSeq ? "not-allowed" : "pointer"
    }
  }, running ? /*#__PURE__*/React.createElement(Loader, {
    size: 16
  }) : /*#__PURE__*/React.createElement(Search, {
    size: 16
  }), running ? `Scanning… ${pct}%` : "Find Pattern Matches")), running && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.bg,
      borderRadius: 6,
      height: 8,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.teal,
      width: `${pct}%`,
      height: "100%",
      borderRadius: 6,
      transition: "width 0.3s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11,
      marginTop: 6
    }
  }, pLabel)), !targetSeq && /*#__PURE__*/React.createElement("p", {
    style: {
      color: C.textMut,
      fontSize: 12,
      marginTop: 10
    }
  }, "\u26A0 Load a target date range first (Step 1)")), matches.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 16,
      marginBottom: 4
    }
  }, "Top ", matches.length, " Historical Pattern Matches"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginBottom: 14
    }
  }, "Ranked by how closely each historical week's daily sequence mirrors your target \u2014 day by day, event by event."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, matches.map((m, i) => {
    var _m$seq, _ev$frontMagnitude, _ev$rainDays, _ev$rainDays2;
    const jw = journalEntries.filter(e => e.date >= m.startDate && e.date <= m.endDate);
    const exp = expandedIdx === i;
    const sc = m.score >= 85 ? C.green : m.score >= 70 ? C.teal : m.score >= 55 ? C.yellow : C.orange;
    const ev = ((_m$seq = m.seq) === null || _m$seq === void 0 ? void 0 : _m$seq.events) || {};
    return /*#__PURE__*/React.createElement(Card, {
      key: m.startDate,
      style: {
        border: `1px solid ${sc}44`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        cursor: "pointer"
      },
      onClick: () => setExpandedIdx(exp ? null : i)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 54,
        height: 54,
        borderRadius: 10,
        background: sc + "22",
        border: `2px solid ${sc}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: sc,
        fontSize: 19,
        fontWeight: 800,
        lineHeight: 1
      }
    }, m.score), /*#__PURE__*/React.createElement("div", {
      style: {
        color: sc,
        fontSize: 9,
        textTransform: "uppercase"
      }
    }, "match")), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.text,
        fontWeight: 700,
        fontSize: 15
      }
    }, fmtDate(m.startDate), " \u2014 ", fmtDate(m.endDate)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        marginTop: 5,
        flexWrap: "wrap"
      }
    }, ev.hasFront && /*#__PURE__*/React.createElement(Badge, {
      color: C.accent
    }, "\u2744\uFE0F Front Day ", ev.frontDay + 1, " (\u2212", (_ev$frontMagnitude = ev.frontMagnitude) === null || _ev$frontMagnitude === void 0 ? void 0 : _ev$frontMagnitude.toFixed(0), "\xB0F)"), ((_ev$rainDays = ev.rainDays) === null || _ev$rainDays === void 0 ? void 0 : _ev$rainDays.length) > 0 && /*#__PURE__*/React.createElement(Badge, {
      color: C.indigo
    }, "\uD83C\uDF27\uFE0F Rain Day", ev.rainDays.length > 1 ? "s" : "", " ", ev.rainDays.map(d => d + 1).join(",")), ev.hasFrontBaro && /*#__PURE__*/React.createElement(Badge, {
      color: C.green
    }, "\uD83D\uDCC9 Baro drop D", ev.baroDropDay + 1, ev.baroRiseDay > -1 ? ` → rise D${ev.baroRiseDay + 1}` : ""), jw.length > 0 && /*#__PURE__*/React.createElement(Badge, {
      color: C.yellow
    }, "\uD83D\uDCD4 ", jw.length, " journal ", jw.length === 1 ? "entry" : "entries"), !ev.hasFront && !((_ev$rainDays2 = ev.rainDays) !== null && _ev$rainDays2 !== void 0 && _ev$rainDays2.length) && /*#__PURE__*/React.createElement(Badge, {
      color: C.textMut
    }, "Calm / stable week")))), exp ? /*#__PURE__*/React.createElement(ChevronDown, {
      size: 18,
      style: {
        color: C.textSec,
        flexShrink: 0,
        marginTop: 4
      }
    }) : /*#__PURE__*/React.createElement(ChevronRight, {
      size: 18,
      style: {
        color: C.textSec,
        flexShrink: 0,
        marginTop: 4
      }
    })), exp && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 16,
        borderTop: `1px solid ${C.border}`,
        paddingTop: 16,
        display: "flex",
        flexDirection: "column",
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textSec,
        fontSize: 11,
        textTransform: "uppercase",
        marginBottom: 8
      }
    }, "Daily Sequence"), /*#__PURE__*/React.createElement(WeekTimeline, {
      days: m.days,
      events: ev,
      compact: true,
      location: location,
      onDayClick: d => setDetailDay(d)
    })), targetDays && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textSec,
        fontSize: 11,
        textTransform: "uppercase",
        marginBottom: 8
      }
    }, "Your Target Week (for comparison)"), /*#__PURE__*/React.createElement(WeekTimeline, {
      days: targetDays,
      events: targetSeq === null || targetSeq === void 0 ? void 0 : targetSeq.events,
      compact: true,
      location: location,
      onDayClick: d => setDetailDay(d)
    })), jw.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.yellow,
        fontWeight: 700,
        fontSize: 13,
        marginBottom: 8
      }
    }, "\uD83D\uDCD4 Journal entries this week:"), jw.map(e => {
      var _e$catch, _e$lures;
      return /*#__PURE__*/React.createElement("div", {
        key: e.id,
        style: {
          background: C.bg,
          borderRadius: 8,
          padding: "10px 12px",
          marginBottom: 6
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.text,
          fontWeight: 600
        }
      }, fmtDate(e.date), " \u2014 ", e.spot || "No spot"), /*#__PURE__*/React.createElement(StarRating, {
        value: e.rating || 0
      })), ((_e$catch = e.catch) === null || _e$catch === void 0 ? void 0 : _e$catch.length) > 0 && /*#__PURE__*/React.createElement("div", {
        style: {
          color: C.teal,
          fontSize: 13,
          marginTop: 4
        }
      }, e.catch.map(c => `${c.count}× ${c.species}`).join(", ")), ((_e$lures = e.lures) === null || _e$lures === void 0 ? void 0 : _e$lures.length) > 0 && /*#__PURE__*/React.createElement("div", {
        style: {
          color: C.textSec,
          fontSize: 12,
          marginTop: 2
        }
      }, "\uD83C\uDFA3 ", e.lures.join(", ")), e.notes && /*#__PURE__*/React.createElement("div", {
        style: {
          color: C.textSec,
          fontSize: 12,
          marginTop: 4,
          lineHeight: 1.5
        }
      }, e.notes));
    }))));
  }))), detailDay && /*#__PURE__*/React.createElement(DayDetailPanel, {
    day: detailDay,
    location: location,
    onClose: () => setDetailDay(null)
  }));
}

// ─── JOURNAL ──────────────────────────────────────────────────────────────────
const CLARITY = ["clear", "lightly stained", "stained", "muddy"];
const ACTIVITY = ["none", "low", "medium", "high", "very high"];
const SPECIES = ["Speckled Trout", "Redfish", "Flounder", "Black Drum", "Sheepshead", "Jack Crevalle", "Spanish Mackerel", "Other"];
const allLocs = REGIONS.flatMap(r => r.locations);
function EntryForm({
  onSave,
  onCancel,
  initial = {}
}) {
  var _conditions$windSpeed, _conditions$tideAvg, _conditions$waterTemp, _conditions$airTemp, _conditions$baroPress, _conditions$precip, _conditions$gaugeHeig;
  const [date, setDate] = useState(initial.date || todayISO());
  const [spot, setSpot] = useState(initial.spot || "");
  const [locId, setLocId] = useState(initial.locationId || "corpus-christi");
  const [rating, setRating] = useState(initial.rating || 3);
  const [notes, setNotes] = useState(initial.notes || "");
  const [waterClarity, setWaterClarity] = useState(initial.waterClarity || "stained");
  const [baitActivity, setBaitActivity] = useState(initial.baitActivity || "medium");
  const [lures, setLures] = useState((initial.lures || []).join(", "));
  const [wadeDepth, setWadeDepth] = useState(initial.wadeDepth || "");
  const [catchItems, setCatchItems] = useState((initial.catch || []).map(c => ({
    ...c,
    time: c.time ? fmt24to12(c.time) : ""
  })));
  const [conditions, setConditions] = useState(initial.conditions || null);
  const [loadingCond, setLoadingCond] = useState(false);
  // ── New timing fields ──────────────────────────────────────────────────────
  const [tripStart, setTripStart] = useState(initial.tripStart ? fmt24to12(initial.tripStart) : "");
  const [tripEnd, setTripEnd] = useState(initial.tripEnd ? fmt24to12(initial.tripEnd) : "");
  const [bestBiteStart, setBestBiteStart] = useState(initial.bestBiteStart ? fmt24to12(initial.bestBiteStart) : "");
  const [bestBiteEnd, setBestBiteEnd] = useState(initial.bestBiteEnd ? fmt24to12(initial.bestBiteEnd) : "");
  async function autoFetch() {
    setLoadingCond(true);
    const loc = LOCATION_MAP[locId];
    const d = (await fetchRangeData(loc, date, date))[0];
    if (d) setConditions({
      windSpeed: d.windSpeed,
      windDir: d.windDir,
      tideAvg: d.tideAvg,
      tideRange: d.tideRange,
      waterTemp: d.waterTemp,
      airTemp: d.airTemp,
      baroPressure: d.baroPressure,
      precip: d.precip,
      moonPhase: d.moon.phase,
      moonName: d.moon.name,
      gaugeHeight: d.gaugeHeight
    });
    setLoadingCond(false);
  }
  function handleSave() {
    // Normalize all time fields before saving
    const ts = normalizeTime(tripStart) || null;
    const te = normalizeTime(tripEnd) || null;
    const bbs = normalizeTime(bestBiteStart) || null;
    const bbe = normalizeTime(bestBiteEnd) || null;
    const savedCatch = catchItems.map(c => ({
      ...c,
      time: normalizeTime(c.time || "") || ""
    }));
    onSave({
      id: initial.id || uid(),
      date,
      spot,
      locationId: locId,
      rating,
      notes,
      waterClarity,
      baitActivity,
      lures: lures.split(",").map(l => l.trim()).filter(Boolean),
      wadeDepth,
      catch: savedCatch,
      conditions,
      tripStart: ts,
      tripEnd: te,
      bestBiteStart: bbs,
      bestBiteEnd: bbe
    });
  }

  // Live solunar preview for the best bite window
  const biteStartSol = useMemo(() => getSolunarPeriodAtTime(date, normalizeTime(bestBiteStart)), [date, bestBiteStart]);
  const biteEndSol = useMemo(() => getSolunarPeriodAtTime(date, normalizeTime(bestBiteEnd)), [date, bestBiteEnd]);
  const solPreview = useMemo(() => {
    if (!bestBiteStart && !bestBiteEnd) return null;
    const p = biteStartSol || biteEndSol;
    if (!p) return null;
    const c = p.type === 'major' ? C.yellow : p.type === 'minor' ? C.purple : C.textMut;
    const icon = p.type === 'major' ? '★' : p.type === 'minor' ? '◦' : '·';
    if (p.type === 'inactive') {
      return /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.textMut,
          fontSize: 11
        }
      }, "Between solunar periods \xB7 ", p.nearestMin, " min from ", p.nearestLabel);
    }
    return /*#__PURE__*/React.createElement("span", {
      style: {
        background: c + '18',
        border: `1px solid ${c}44`,
        color: c,
        borderRadius: 6,
        padding: '2px 8px',
        fontSize: 11,
        fontWeight: 600
      }
    }, icon, " ", p.label, " (solunar)");
  }, [biteStartSol, biteEndSol, bestBiteStart, bestBiteEnd]);
  const timeInp = {
    ...inputStyle,
    width: "auto"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      color: C.text,
      margin: 0,
      fontWeight: 800
    }
  }, initial.id ? "Edit Entry" : "New Journal Entry"), /*#__PURE__*/React.createElement("button", {
    onClick: onCancel,
    style: {
      background: "none",
      border: "none",
      color: C.textSec,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(X, {
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "DATE"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: date,
    onChange: e => setDate(e.target.value),
    style: inputStyle
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "BAY"), /*#__PURE__*/React.createElement("select", {
    value: locId,
    onChange: e => setLocId(e.target.value),
    style: inputStyle
  }, allLocs.map(l => /*#__PURE__*/React.createElement("option", {
    key: l.id,
    value: l.id
  }, l.shortName))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "SPOT / AREA"), /*#__PURE__*/React.createElement("input", {
    value: spot,
    onChange: e => setSpot(e.target.value),
    placeholder: "e.g. North King Ranch shoreline, grass edge...",
    style: inputStyle
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.bg,
      borderRadius: 10,
      padding: "14px 14px",
      border: `1px solid ${C.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.yellow,
      fontWeight: 700,
      fontSize: 13,
      marginBottom: 12
    }
  }, "\u23F1 Trip & Bite Timing"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 10,
      display: "block",
      marginBottom: 4,
      textTransform: "uppercase"
    }
  }, "Trip Start"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "6:30 AM",
    value: tripStart,
    onChange: e => setTripStart(e.target.value),
    onBlur: e => setTripStart(normalizeTime(e.target.value)),
    style: {
      ...timeInp,
      width: 90
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 10,
      display: "block",
      marginBottom: 4,
      textTransform: "uppercase"
    }
  }, "Trip End"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "2:00 PM",
    value: tripEnd,
    onChange: e => setTripEnd(e.target.value),
    onBlur: e => setTripEnd(normalizeTime(e.target.value)),
    style: {
      ...timeInp,
      width: 90
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.teal,
      fontSize: 10,
      display: "block",
      marginBottom: 4,
      textTransform: "uppercase",
      fontWeight: 700
    }
  }, "\uD83D\uDD25 Best Bite \u2014 From"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "6:30 AM",
    value: bestBiteStart,
    onChange: e => setBestBiteStart(e.target.value),
    onBlur: e => setBestBiteStart(normalizeTime(e.target.value)),
    style: {
      ...timeInp,
      width: 90,
      border: `1px solid ${C.teal}66`
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.teal,
      fontSize: 10,
      display: "block",
      marginBottom: 4,
      textTransform: "uppercase",
      fontWeight: 700
    }
  }, "Best Bite \u2014 To"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "8:00 AM",
    value: bestBiteEnd,
    onChange: e => setBestBiteEnd(e.target.value),
    onBlur: e => setBestBiteEnd(normalizeTime(e.target.value)),
    style: {
      ...timeInp,
      width: 90,
      border: `1px solid ${C.teal}66`
    }
  })), solPreview && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      paddingBottom: 2
    }
  }, solPreview)), (bestBiteStart || bestBiteEnd) && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11,
      marginTop: 8
    }
  }, "Solunar periods update automatically as you enter times.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: autoFetch,
    disabled: loadingCond,
    style: btnStyle(C.accent)
  }, loadingCond ? /*#__PURE__*/React.createElement(Loader, {
    size: 13
  }) : /*#__PURE__*/React.createElement(RefreshCw, {
    size: 13
  }), " Auto-Fetch Conditions"), conditions && /*#__PURE__*/React.createElement(CheckCircle, {
    size: 18,
    style: {
      color: C.green
    }
  })), conditions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6
    }
  }, conditions.windSpeed && /*#__PURE__*/React.createElement(Badge, {
    color: C.accent
  }, "Wind ", (_conditions$windSpeed = conditions.windSpeed) === null || _conditions$windSpeed === void 0 ? void 0 : _conditions$windSpeed.toFixed(1), " mph ", conditions.windDir), conditions.tideAvg && /*#__PURE__*/React.createElement(Badge, {
    color: C.teal
  }, "Tide ", (_conditions$tideAvg = conditions.tideAvg) === null || _conditions$tideAvg === void 0 ? void 0 : _conditions$tideAvg.toFixed(2), " ft"), conditions.waterTemp && /*#__PURE__*/React.createElement(Badge, {
    color: C.orange
  }, "Water ", (_conditions$waterTemp = conditions.waterTemp) === null || _conditions$waterTemp === void 0 ? void 0 : _conditions$waterTemp.toFixed(1), "\xB0F"), conditions.airTemp && /*#__PURE__*/React.createElement(Badge, {
    color: C.yellow
  }, "Air ", (_conditions$airTemp = conditions.airTemp) === null || _conditions$airTemp === void 0 ? void 0 : _conditions$airTemp.toFixed(1), "\xB0F"), conditions.baroPressure && /*#__PURE__*/React.createElement(Badge, {
    color: C.green
  }, "Baro ", (_conditions$baroPress = conditions.baroPressure) === null || _conditions$baroPress === void 0 ? void 0 : _conditions$baroPress.toFixed(0), " mb"), conditions.precip != null && /*#__PURE__*/React.createElement(Badge, {
    color: C.indigo
  }, "Rain ", (_conditions$precip = conditions.precip) === null || _conditions$precip === void 0 ? void 0 : _conditions$precip.toFixed(2), "\""), conditions.moonName && /*#__PURE__*/React.createElement(Badge, null, conditions.moonName), conditions.gaugeHeight && /*#__PURE__*/React.createElement(Badge, {
    color: C.purple
  }, "Gauge ", (_conditions$gaugeHeig = conditions.gaugeHeight) === null || _conditions$gaugeHeig === void 0 ? void 0 : _conditions$gaugeHeig.toFixed(1), " ft")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11
    }
  }, "CATCH LOG ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textMut,
      fontWeight: 400
    }
  }, "(species \xB7 # \xB7 avg\" \xB7 best\" \xB7 time of catch)")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setCatchItems([...catchItems, {
      species: "Speckled Trout",
      count: 1,
      avgLength: 18,
      biggest: 20,
      time: ""
    }]),
    style: {
      background: C.green + "22",
      border: `1px solid ${C.green}44`,
      color: C.green,
      borderRadius: 6,
      padding: "4px 10px",
      cursor: "pointer",
      fontSize: 12,
      display: "flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Plus, {
    size: 12
  }), " Add")), catchItems.map((c, i) => {
    const catchSol = getSolunarPeriodAtTime(date, normalizeTime(c.time || ''));
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        marginBottom: 10,
        padding: "10px 12px",
        background: C.bg,
        borderRadius: 8,
        border: `1px solid ${C.border}`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginBottom: 6,
        alignItems: "flex-end",
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 2,
        minWidth: 120
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: {
        color: C.textMut,
        fontSize: 9,
        display: "block",
        marginBottom: 3,
        textTransform: "uppercase"
      }
    }, "Species"), /*#__PURE__*/React.createElement("select", {
      value: c.species,
      onChange: e => {
        const u = [...catchItems];
        u[i] = {
          ...u[i],
          species: e.target.value
        };
        setCatchItems(u);
      },
      style: {
        ...inputStyle,
        width: "100%"
      }
    }, SPECIES.map(s => /*#__PURE__*/React.createElement("option", {
      key: s
    }, s)))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: "none"
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: {
        color: C.textMut,
        fontSize: 9,
        display: "block",
        marginBottom: 3,
        textTransform: "uppercase"
      }
    }, "# Caught"), /*#__PURE__*/React.createElement("input", {
      type: "number",
      value: c.count,
      onChange: e => {
        const u = [...catchItems];
        u[i] = {
          ...u[i],
          count: Number(e.target.value)
        };
        setCatchItems(u);
      },
      placeholder: "0",
      style: {
        ...inputStyle,
        width: 68
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: "none"
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: {
        color: C.textMut,
        fontSize: 9,
        display: "block",
        marginBottom: 3,
        textTransform: "uppercase"
      }
    }, "Avg Length \u2033"), /*#__PURE__*/React.createElement("input", {
      type: "number",
      value: c.avgLength,
      onChange: e => {
        const u = [...catchItems];
        u[i] = {
          ...u[i],
          avgLength: Number(e.target.value)
        };
        setCatchItems(u);
      },
      placeholder: "18",
      style: {
        ...inputStyle,
        width: 80
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: "none"
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: {
        color: C.textMut,
        fontSize: 9,
        display: "block",
        marginBottom: 3,
        textTransform: "uppercase"
      }
    }, "Best Fish \u2033"), /*#__PURE__*/React.createElement("input", {
      type: "number",
      value: c.biggest,
      onChange: e => {
        const u = [...catchItems];
        u[i] = {
          ...u[i],
          biggest: Number(e.target.value)
        };
        setCatchItems(u);
      },
      placeholder: "24",
      style: {
        ...inputStyle,
        width: 80
      }
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => setCatchItems(catchItems.filter((_, j) => j !== i)),
      style: {
        background: "none",
        border: "none",
        color: C.red,
        cursor: "pointer",
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement(X, {
      size: 16
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center",
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: {
        color: C.textMut,
        fontSize: 9,
        display: "block",
        marginBottom: 3,
        textTransform: "uppercase"
      }
    }, "Time of catch"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      placeholder: "7:45 AM",
      value: c.time || '',
      onChange: e => {
        const u = [...catchItems];
        u[i] = {
          ...u[i],
          time: e.target.value
        };
        setCatchItems(u);
      },
      onBlur: e => {
        const t = normalizeTime(e.target.value);
        const u = [...catchItems];
        u[i] = {
          ...u[i],
          time: t
        };
        setCatchItems(u);
      },
      style: {
        ...timeInp,
        fontSize: 13,
        width: 90
      }
    })), c.time && catchSol && /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: 14
      }
    }, catchSol.type !== 'inactive' ? /*#__PURE__*/React.createElement("span", {
      style: {
        background: (catchSol.type === 'major' ? C.yellow : C.purple) + '18',
        border: `1px solid ${catchSol.type === 'major' ? C.yellow : C.purple}44`,
        color: catchSol.type === 'major' ? C.yellow : C.purple,
        borderRadius: 6,
        padding: '2px 8px',
        fontSize: 11,
        fontWeight: 600
      }
    }, catchSol.type === 'major' ? '★' : '◦', " ", catchSol.label) : /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textMut,
        fontSize: 11
      }
    }, catchSol.label, " \xB7 ", catchSol.nearestMin, " min from ", catchSol.nearestLabel))));
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "LURES / BAITS (comma separated)"), /*#__PURE__*/React.createElement("input", {
    value: lures,
    onChange: e => setLures(e.target.value),
    placeholder: "Corky Devil bone, Gulp Shrimp natural, Top Dog Jr...",
    style: inputStyle
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "WATER CLARITY"), /*#__PURE__*/React.createElement("select", {
    value: waterClarity,
    onChange: e => setWaterClarity(e.target.value),
    style: inputStyle
  }, CLARITY.map(c => /*#__PURE__*/React.createElement("option", {
    key: c
  }, c)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "BAIT ACTIVITY"), /*#__PURE__*/React.createElement("select", {
    value: baitActivity,
    onChange: e => setBaitActivity(e.target.value),
    style: inputStyle
  }, ACTIVITY.map(a => /*#__PURE__*/React.createElement("option", {
    key: a
  }, a)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "WADE DEPTH"), /*#__PURE__*/React.createElement("input", {
    value: wadeDepth,
    onChange: e => setWadeDepth(e.target.value),
    placeholder: "2-3ft",
    style: inputStyle
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "TRIP RATING"), /*#__PURE__*/React.createElement(StarRating, {
    value: rating,
    onChange: setRating
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "NOTES"), /*#__PURE__*/React.createElement("textarea", {
    value: notes,
    onChange: e => setNotes(e.target.value),
    rows: 4,
    placeholder: "Where exactly, what the fish were doing, water color, bait present, tides working, what worked/didn't...",
    style: {
      ...inputStyle,
      resize: "vertical",
      fontFamily: "inherit"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleSave,
    style: btnStyle(C.teal)
  }, "Save Entry"), /*#__PURE__*/React.createElement("button", {
    onClick: onCancel,
    style: {
      background: "none",
      border: `1px solid ${C.border}`,
      color: C.textSec,
      borderRadius: 8,
      padding: "9px 18px",
      cursor: "pointer",
      fontSize: 14
    }
  }, "Cancel")));
}

// ─── BITE PATTERN ANALYSIS ───────────────────────────────────────────────────
// Aggregates bite-timing data across all journal entries with time data,
// surfacing patterns like "72% of your best bites happened during major solunar periods."
function BitePatternAnalysis({
  entries
}) {
  if (entries.length === 0) return null;
  const timed = entries.filter(e => {
    var _e$catch2;
    return e.bestBiteStart || ((_e$catch2 = e.catch) === null || _e$catch2 === void 0 ? void 0 : _e$catch2.some(c => c.time));
  });
  const untimed = entries.length - timed.length;

  // Classify each best-bite window against its solunar context
  const biteAnalysis = timed.map(e => {
    var _e$catch3;
    const sol = e.bestBiteStart ? getSolunarPeriodAtTime(e.date, e.bestBiteStart) : null;
    const catchSols = (e.catch || []).filter(c => c.time).map(c => getSolunarPeriodAtTime(e.date, c.time));
    const primarySol = sol || catchSols[0] || null;
    const [h] = (e.bestBiteStart || ((_e$catch3 = e.catch) === null || _e$catch3 === void 0 || (_e$catch3 = _e$catch3.find(c => c.time)) === null || _e$catch3 === void 0 ? void 0 : _e$catch3.time) || '').split(':').map(Number);
    return {
      sol: primarySol,
      hour: isNaN(h) ? null : h,
      rating: e.rating || 0
    };
  });
  const withSol = biteAnalysis.filter(b => b.sol);
  const majorCount = withSol.filter(b => b.sol.type === 'major').length;
  const minorCount = withSol.filter(b => b.sol.type === 'minor').length;
  const inactiveCount = withSol.filter(b => b.sol.type === 'inactive').length;
  const majorPct = withSol.length ? Math.round(majorCount / withSol.length * 100) : null;

  // Time-of-day distribution (2h buckets)
  const hourBuckets = {
    'Early (4-6AM)': 0,
    'Dawn (6-8AM)': 0,
    'Morning (8-10AM)': 0,
    'Mid-Day (10AM-12PM)': 0,
    'Afternoon (12-3PM)': 0,
    'Evening (3-6PM)': 0
  };
  biteAnalysis.forEach(b => {
    if (b.hour == null) return;
    if (b.hour >= 4 && b.hour < 6) hourBuckets['Early (4-6AM)']++;else if (b.hour >= 6 && b.hour < 8) hourBuckets['Dawn (6-8AM)']++;else if (b.hour >= 8 && b.hour < 10) hourBuckets['Morning (8-10AM)']++;else if (b.hour >= 10 && b.hour < 12) hourBuckets['Mid-Day (10AM-12PM)']++;else if (b.hour >= 12 && b.hour < 15) hourBuckets['Afternoon (12-3PM)']++;else if (b.hour >= 15 && b.hour < 18) hourBuckets['Evening (3-6PM)']++;
  });
  const maxBucket = Math.max(...Object.values(hourBuckets), 1);
  const topTimeSlot = Object.entries(hourBuckets).sort((a, b) => b[1] - a[1])[0];

  // Top-rated entries solunar breakdown
  const topEntries = biteAnalysis.filter(b => b.rating >= 4 && b.sol);
  const topMajorPct = topEntries.length ? Math.round(topEntries.filter(b => b.sol.type === 'major').length / topEntries.length * 100) : null;
  return /*#__PURE__*/React.createElement(Card, {
    style: {
      border: `1px solid ${C.yellow}33`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 12,
      marginBottom: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.yellow,
      fontWeight: 800,
      fontSize: 15
    }
  }, "\uD83D\uDCCA Your Bite Pattern"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12
    }
  }, entries.length, " trips logged"), timed.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.teal,
      fontSize: 12
    }
  }, timed.length, " with bite-time data"), untimed > 0 && timed.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 12
    }
  }, untimed, " without times yet")), timed.length < 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 13,
      fontStyle: 'italic',
      marginBottom: 10
    }
  }, "Add best bite window or catch times to your trips to unlock solunar pattern analysis."), timed.length >= 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap',
      marginBottom: 16
    }
  }, withSol.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 180
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      marginBottom: 8
    }
  }, "Solunar Timing (best bite window)"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 5
    }
  }, [{
    label: 'Major period',
    count: majorCount,
    color: C.yellow
  }, {
    label: 'Minor period',
    count: minorCount,
    color: C.purple
  }, {
    label: 'Between periods',
    count: inactiveCount,
    color: C.textMut
  }].map(({
    label,
    count,
    color
  }) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: C.bg,
      borderRadius: 4,
      height: 8,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: withSol.length ? `${count / withSol.length * 100}%` : '0%',
      background: color,
      height: '100%',
      borderRadius: 4,
      transition: 'width 0.4s'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      color,
      fontSize: 11,
      minWidth: 32,
      textAlign: 'right',
      fontWeight: 700
    }
  }, count), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textMut,
      fontSize: 11,
      minWidth: 120
    }
  }, label)))), majorPct != null && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      color: C.yellow,
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("b", null, majorPct, "%"), " of bites during a major solunar period", topMajorPct != null && topEntries.length >= 2 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textSec
    }
  }, " \xB7 ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: C.green
    }
  }, topMajorPct, "%"), " for your 4\u20135\u2605 trips"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 200
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      marginBottom: 8
    }
  }, "Time of Day Distribution"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, Object.entries(hourBuckets).map(([label, count]) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: C.bg,
      borderRadius: 4,
      height: 8,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${count / maxBucket * 100}%`,
      background: count === topTimeSlot[1] ? C.teal : C.accent + '88',
      height: '100%',
      borderRadius: 4
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      color: count === topTimeSlot[1] ? C.teal : C.textMut,
      fontSize: 10,
      minWidth: 24,
      textAlign: 'right',
      fontWeight: count === topTimeSlot[1] ? 700 : 400
    }
  }, count || ''), /*#__PURE__*/React.createElement("span", {
    style: {
      color: count === topTimeSlot[1] ? C.teal : C.textMut,
      fontSize: 10,
      minWidth: 160,
      fontWeight: count === topTimeSlot[1] ? 700 : 400
    }
  }, label)))), topTimeSlot[1] > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      color: C.teal,
      fontSize: 12
    }
  }, "Most bites logged: ", /*#__PURE__*/React.createElement("b", null, topTimeSlot[0])))), timed.length >= 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11,
      fontStyle: 'italic'
    }
  }, "Timing analysis from ", timed.length, " of ", entries.length, " trips", untimed > 0 ? ` · Add bite times to your other ${untimed} trip${untimed !== 1 ? 's' : ''} to sharpen this` : ''));
}
function Journal({
  entries,
  onAdd,
  onEdit,
  onDelete
}) {
  const [showForm, setShowForm] = useState(false);
  const [editEntry, setEditEntry] = useState(null);
  const [search, setSearch] = useState("");
  const [fRating, setFRating] = useState(0);
  const [fClarity, setFClarity] = useState("");
  const [fBay, setFBay] = useState("");
  const [fSpecies, setFSpecies] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const filtered = useMemo(() => {
    return entries.filter(e => {
      var _e$catch4;
      if (fRating && e.rating < fRating) return false;
      if (fClarity && e.waterClarity !== fClarity) return false;
      if (fBay && e.locationId !== fBay) return false;
      if (fSpecies && !((_e$catch4 = e.catch) !== null && _e$catch4 !== void 0 && _e$catch4.some(c => c.species === fSpecies))) return false;
      if (search) {
        const q = search.toLowerCase();
        return (e.spot || "").toLowerCase().includes(q) || (e.notes || "").toLowerCase().includes(q) || (e.lures || []).some(l => l.toLowerCase().includes(q)) || (e.catch || []).some(c => c.species.toLowerCase().includes(q));
      }
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [entries, search, fRating, fClarity, fBay, fSpecies]);
  function handleSave(e) {
    if (editEntry) onEdit(e);else onAdd(e);
    setShowForm(false);
    setEditEntry(null);
  }
  if (showForm || editEntry) return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(EntryForm, {
    key: (editEntry === null || editEntry === void 0 ? void 0 : editEntry.id) || 'new',
    initial: editEntry || {},
    onSave: handleSave,
    onCancel: () => {
      setShowForm(false);
      setEditEntry(null);
    }
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: C.text,
      fontSize: 22,
      fontWeight: 800,
      margin: 0
    }
  }, "Fishing Journal"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: C.textSec,
      fontSize: 13,
      margin: "4px 0 0"
    }
  }, entries.length, " entries \u2014 ", filtered.length, " shown")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowForm(true),
    style: btnStyle(C.teal)
  }, /*#__PURE__*/React.createElement(Plus, {
    size: 16
  }), " Log Trip")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      flex: 1,
      minWidth: 200
    }
  }, /*#__PURE__*/React.createElement(Search, {
    size: 13,
    style: {
      position: "absolute",
      left: 10,
      top: "50%",
      transform: "translateY(-50%)",
      color: C.textMut
    }
  }), /*#__PURE__*/React.createElement("input", {
    value: search,
    onChange: e => setSearch(e.target.value),
    placeholder: "Search spots, lures, notes\u2026",
    style: {
      ...inputStyle,
      paddingLeft: 32
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowFilters(!showFilters),
    style: {
      background: showFilters ? C.accent + "22" : "none",
      border: `1px solid ${showFilters ? C.accent : C.border}`,
      color: showFilters ? C.accent : C.textSec,
      borderRadius: 8,
      padding: "8px 14px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 6,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(Filter, {
    size: 13
  }), " Filters")), showFilters && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      alignItems: "flex-end"
    }
  }, [["MIN RATING", /*#__PURE__*/React.createElement("select", {
    value: fRating,
    onChange: e => setFRating(Number(e.target.value)),
    style: {
      ...inputStyle,
      width: "auto"
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: 0
  }, "Any"), [1, 2, 3, 4, 5].map(r => /*#__PURE__*/React.createElement("option", {
    key: r,
    value: r
  }, r, "+ \u2B50")))], ["BAY", /*#__PURE__*/React.createElement("select", {
    value: fBay,
    onChange: e => setFBay(e.target.value),
    style: {
      ...inputStyle,
      width: "auto"
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "All"), allLocs.map(l => /*#__PURE__*/React.createElement("option", {
    key: l.id,
    value: l.id
  }, l.shortName)))], ["CLARITY", /*#__PURE__*/React.createElement("select", {
    value: fClarity,
    onChange: e => setFClarity(e.target.value),
    style: {
      ...inputStyle,
      width: "auto"
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Any"), CLARITY.map(c => /*#__PURE__*/React.createElement("option", {
    key: c
  }, c)))], ["SPECIES", /*#__PURE__*/React.createElement("select", {
    value: fSpecies,
    onChange: e => setFSpecies(e.target.value),
    style: {
      ...inputStyle,
      width: "auto"
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Any"), SPECIES.map(s => /*#__PURE__*/React.createElement("option", {
    key: s
  }, s)))]].map(([lbl, sel]) => /*#__PURE__*/React.createElement("div", {
    key: lbl
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 10,
      display: "block",
      marginBottom: 4
    }
  }, lbl), sel)), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setFRating(0);
      setFClarity("");
      setFBay("");
      setFSpecies("");
      setSearch("");
    },
    style: {
      background: "none",
      border: `1px solid ${C.border}`,
      color: C.textSec,
      borderRadius: 6,
      padding: "7px 12px",
      cursor: "pointer",
      fontSize: 12
    }
  }, "Clear"))), /*#__PURE__*/React.createElement(BitePatternAnalysis, {
    entries: entries
  }), filtered.length === 0 && /*#__PURE__*/React.createElement(Card, {
    style: {
      textAlign: "center",
      padding: 48
    }
  }, /*#__PURE__*/React.createElement(Fish, {
    size: 40,
    style: {
      color: C.textMut,
      display: "block",
      margin: "0 auto 12px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec
    }
  }, entries.length === 0 ? "No entries yet. Log your first trip!" : "No entries match your filters.")), filtered.map(e => {
    var _LOCATION_MAP$e$locat, _e$catch5, _e$conditions, _e$conditions$windSpe, _e$conditions2, _e$conditions$waterTe;
    const exp = expandedId === e.id;
    const locName = ((_LOCATION_MAP$e$locat = LOCATION_MAP[e.locationId]) === null || _LOCATION_MAP$e$locat === void 0 ? void 0 : _LOCATION_MAP$e$locat.shortName) || e.locationId || "";
    return /*#__PURE__*/React.createElement(Card, {
      key: e.id
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        cursor: "pointer"
      },
      onClick: () => setExpandedId(exp ? null : e.id)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 4,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.text,
        fontWeight: 800,
        fontSize: 16
      }
    }, fmtDate(e.date)), locName && /*#__PURE__*/React.createElement(Badge, {
      color: C.accent
    }, locName), /*#__PURE__*/React.createElement(StarRating, {
      value: e.rating || 0
    })), e.spot && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textSec,
        fontSize: 13,
        marginBottom: 6
      }
    }, "\uD83D\uDCCD ", e.spot), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        flexWrap: "wrap"
      }
    }, (_e$catch5 = e.catch) === null || _e$catch5 === void 0 ? void 0 : _e$catch5.map(c => /*#__PURE__*/React.createElement(Badge, {
      key: c.species,
      color: C.teal
    }, "\uD83D\uDC1F ", c.count, "\xD7 ", c.species, c.biggest ? ` (best ${c.biggest}")` : "")), e.waterClarity && /*#__PURE__*/React.createElement(Badge, {
      color: C.textMut
    }, e.waterClarity), ((_e$conditions = e.conditions) === null || _e$conditions === void 0 ? void 0 : _e$conditions.windSpeed) && /*#__PURE__*/React.createElement(Badge, {
      color: C.accent
    }, (_e$conditions$windSpe = e.conditions.windSpeed) === null || _e$conditions$windSpe === void 0 ? void 0 : _e$conditions$windSpe.toFixed(0), " mph ", e.conditions.windDir), ((_e$conditions2 = e.conditions) === null || _e$conditions2 === void 0 ? void 0 : _e$conditions2.waterTemp) && /*#__PURE__*/React.createElement(Badge, {
      color: C.orange
    }, (_e$conditions$waterTe = e.conditions.waterTemp) === null || _e$conditions$waterTe === void 0 ? void 0 : _e$conditions$waterTe.toFixed(0), "\xB0F water"), (e.bestBiteStart || e.bestBiteEnd) && /*#__PURE__*/React.createElement(Badge, {
      color: C.yellow
    }, "\uD83D\uDD25 ", e.bestBiteStart ? fmt24to12(e.bestBiteStart) : '?', e.bestBiteEnd ? '–' + fmt24to12(e.bestBiteEnd) : ''), e.tripStart && /*#__PURE__*/React.createElement(Badge, {
      color: C.textMut
    }, "\u23F1 ", fmt24to12(e.tripStart), e.tripEnd ? '–' + fmt24to12(e.tripEnd) : ''))), exp ? /*#__PURE__*/React.createElement(ChevronDown, {
      size: 16,
      style: {
        color: C.textSec,
        flexShrink: 0
      }
    }) : /*#__PURE__*/React.createElement(ChevronRight, {
      size: 16,
      style: {
        color: C.textSec,
        flexShrink: 0
      }
    })), exp && ((_e$catch6, _e$catch7, _e$lures2, _e$conditions$windSpe2, _e$conditions$tideAvg, _e$conditions$waterTe2, _e$conditions$airTemp, _e$conditions$baroPre, _e$conditions$precip, _e$conditions$gaugeHe) => {
      // Pre-compute solunar analysis for this entry's timing fields
      const biteStartSol = getSolunarPeriodAtTime(e.date, e.bestBiteStart);
      const moon = getMoonInfo(e.date);
      const sol = getSolunarTimes(e.date);
      const SolBadge = ({
        p
      }) => {
        if (!p) return null;
        const c = p.type === 'major' ? C.yellow : p.type === 'minor' ? C.purple : C.textMut;
        const icon = p.type === 'major' ? '★' : p.type === 'minor' ? '◦' : '·';
        return p.type === 'inactive' ? /*#__PURE__*/React.createElement("span", {
          style: {
            color: C.textMut,
            fontSize: 11
          }
        }, "Between periods \xB7 ", p.nearestMin, " min from ", p.nearestLabel) : /*#__PURE__*/React.createElement("span", {
          style: {
            background: c + '18',
            border: `1px solid ${c}44`,
            color: c,
            borderRadius: 6,
            padding: '2px 8px',
            fontSize: 11,
            fontWeight: 600
          }
        }, icon, " ", p.label);
      };
      return /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 14,
          borderTop: `1px solid ${C.border}`,
          paddingTop: 14,
          display: "flex",
          flexDirection: "column",
          gap: 14
        }
      }, (e.tripStart || e.bestBiteStart || ((_e$catch6 = e.catch) === null || _e$catch6 === void 0 ? void 0 : _e$catch6.some(c => c.time))) && /*#__PURE__*/React.createElement("div", {
        style: {
          background: C.yellow + '0c',
          border: `1px solid ${C.yellow}33`,
          borderRadius: 10,
          padding: '12px 14px'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          color: C.yellow,
          fontWeight: 700,
          fontSize: 12,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: 10
        }
      }, "\u23F1 Bite Timing Analysis"), /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 10,
          fontSize: 12
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.textSec
        }
      }, moon.emoji, " ", moon.name, " \xB7 ", moon.illumination, "% lit"), sol.major.map(p => /*#__PURE__*/React.createElement("span", {
        key: p.label,
        style: {
          color: C.yellow
        }
      }, "\u2605 ", p.label, ": ", /*#__PURE__*/React.createElement("b", null, p.time))), sol.minor.map(p => /*#__PURE__*/React.createElement("span", {
        key: p.label,
        style: {
          color: C.purple
        }
      }, "\u25E6 ", p.label, ": ", p.time))), e.tripStart && /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          marginBottom: 8,
          fontSize: 13
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.textMut,
          fontSize: 10,
          textTransform: 'uppercase',
          minWidth: 90
        }
      }, "Trip Window"), /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.text
        }
      }, fmt24to12(e.tripStart), e.tripEnd ? ' – ' + fmt24to12(e.tripEnd) : '')), (e.bestBiteStart || e.bestBiteEnd) && /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          marginBottom: 8,
          fontSize: 13,
          flexWrap: 'wrap'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.textMut,
          fontSize: 10,
          textTransform: 'uppercase',
          minWidth: 90
        }
      }, "Best Bite"), /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.teal,
          fontWeight: 700
        }
      }, e.bestBiteStart ? fmt24to12(e.bestBiteStart) : '', e.bestBiteEnd ? ' – ' + fmt24to12(e.bestBiteEnd) : ''), biteStartSol && /*#__PURE__*/React.createElement(SolBadge, {
        p: biteStartSol
      })), (_e$catch7 = e.catch) === null || _e$catch7 === void 0 ? void 0 : _e$catch7.filter(c => c.time).map((c, i) => {
        const sp = getSolunarPeriodAtTime(e.date, c.time);
        return /*#__PURE__*/React.createElement("div", {
          key: i,
          style: {
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            marginBottom: 6,
            fontSize: 13,
            flexWrap: 'wrap'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            color: C.textMut,
            fontSize: 10,
            textTransform: 'uppercase',
            minWidth: 90
          }
        }, c.species), /*#__PURE__*/React.createElement("span", {
          style: {
            color: C.text
          }
        }, c.count > 1 ? `${c.count}× ` : '', c.biggest ? `best ${c.biggest}" ` : '', "@ ", fmt24to12(c.time)), sp && /*#__PURE__*/React.createElement(SolBadge, {
          p: sp
        }));
      })), ((_e$lures2 = e.lures) === null || _e$lures2 === void 0 ? void 0 : _e$lures2.length) > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.textSec,
          fontSize: 11
        }
      }, "LURES: "), /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.text,
          fontSize: 13
        }
      }, e.lures.join(", "))), e.wadeDepth && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.textSec,
          fontSize: 11
        }
      }, "WADE DEPTH: "), /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.text,
          fontSize: 13
        }
      }, e.wadeDepth)), e.baitActivity && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.textSec,
          fontSize: 11
        }
      }, "BAIT ACTIVITY: "), /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.text,
          fontSize: 13
        }
      }, e.baitActivity)), e.conditions && /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexWrap: "wrap",
          gap: 6
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          color: C.textSec,
          fontSize: 11,
          width: "100%"
        }
      }, "CONDITIONS:"), e.conditions.windSpeed && /*#__PURE__*/React.createElement(Badge, {
        color: C.accent
      }, "Wind ", (_e$conditions$windSpe2 = e.conditions.windSpeed) === null || _e$conditions$windSpe2 === void 0 ? void 0 : _e$conditions$windSpe2.toFixed(1), " mph ", e.conditions.windDir), e.conditions.tideAvg && /*#__PURE__*/React.createElement(Badge, {
        color: C.teal
      }, "Tide ", (_e$conditions$tideAvg = e.conditions.tideAvg) === null || _e$conditions$tideAvg === void 0 ? void 0 : _e$conditions$tideAvg.toFixed(2), " ft"), e.conditions.waterTemp && /*#__PURE__*/React.createElement(Badge, {
        color: C.orange
      }, "Water ", (_e$conditions$waterTe2 = e.conditions.waterTemp) === null || _e$conditions$waterTe2 === void 0 ? void 0 : _e$conditions$waterTe2.toFixed(1), "\xB0F"), e.conditions.airTemp && /*#__PURE__*/React.createElement(Badge, {
        color: C.yellow
      }, "Air ", (_e$conditions$airTemp = e.conditions.airTemp) === null || _e$conditions$airTemp === void 0 ? void 0 : _e$conditions$airTemp.toFixed(1), "\xB0F"), e.conditions.baroPressure && /*#__PURE__*/React.createElement(Badge, {
        color: C.green
      }, "Baro ", (_e$conditions$baroPre = e.conditions.baroPressure) === null || _e$conditions$baroPre === void 0 ? void 0 : _e$conditions$baroPre.toFixed(0), " mb"), e.conditions.precip != null && /*#__PURE__*/React.createElement(Badge, {
        color: C.indigo
      }, "Rain ", (_e$conditions$precip = e.conditions.precip) === null || _e$conditions$precip === void 0 ? void 0 : _e$conditions$precip.toFixed(2), "\""), e.conditions.moonName && /*#__PURE__*/React.createElement(Badge, null, e.conditions.moonName), e.conditions.gaugeHeight && /*#__PURE__*/React.createElement(Badge, {
        color: C.purple
      }, "Gauge ", (_e$conditions$gaugeHe = e.conditions.gaugeHeight) === null || _e$conditions$gaugeHe === void 0 ? void 0 : _e$conditions$gaugeHe.toFixed(1), " ft")), e.notes && /*#__PURE__*/React.createElement("div", {
        style: {
          color: C.textSec,
          fontSize: 13,
          lineHeight: 1.6,
          background: C.bg,
          borderRadius: 8,
          padding: "10px 12px"
        }
      }, e.notes), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 8
        }
      }, /*#__PURE__*/React.createElement("button", {
        onClick: () => setEditEntry(e),
        style: {
          background: C.accent + "22",
          border: `1px solid ${C.accent}44`,
          color: C.accent,
          borderRadius: 6,
          padding: "6px 14px",
          cursor: "pointer",
          fontSize: 13
        }
      }, "Edit"), /*#__PURE__*/React.createElement("button", {
        onClick: () => {
          if (confirm("Delete this entry?")) onDelete(e.id);
        },
        style: {
          background: C.red + "11",
          border: `1px solid ${C.red}44`,
          color: C.red,
          borderRadius: 6,
          padding: "6px 14px",
          cursor: "pointer",
          fontSize: 13
        }
      }, "Delete")));
    })());
  }));
}

// ─── PEAK CONDITIONS CALENDAR ─────────────────────────────────────────────────
// Scores the next 14 forecast days against the user's best historical trips,
// showing a color-coded heatmap of how well conditions match their ideal window.
function PeakConditionsCalendar({
  location,
  journalEntries,
  weights
}) {
  var _idealProfile$windSpe, _idealProfile$airTemp, _idealProfile$waterTe, _idealProfile$baroPre, _idealProfile$tideAvg;
  const [loading, setLoading] = useState(false);
  const [days, setDays] = useState([]);
  const [scores, setScores] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Pull 4-star+ entries for this location; fall back to 3-star if needed
  const topEntries = useMemo(() => journalEntries.filter(e => e.locationId === (location === null || location === void 0 ? void 0 : location.id) && (e.rating || 0) >= 4), [journalEntries, location === null || location === void 0 ? void 0 : location.id]);
  const fallbackEntries = useMemo(() => journalEntries.filter(e => e.locationId === (location === null || location === void 0 ? void 0 : location.id) && (e.rating || 0) >= 3), [journalEntries, location === null || location === void 0 ? void 0 : location.id]);
  const profileEntries = topEntries.length >= 2 ? topEntries : fallbackEntries.length ? fallbackEntries : [];

  // Build centroid "ideal" conditions profile from top trips
  const idealProfile = useMemo(() => {
    if (!profileEntries.length) return null;
    const pick = k => avg(profileEntries.map(e => {
      var _e$conditions3;
      return (_e$conditions3 = e.conditions) === null || _e$conditions3 === void 0 ? void 0 : _e$conditions3[k];
    }).filter(x => x != null));
    const p = {
      windSpeed: pick('windSpeed'),
      airTemp: pick('airTemp'),
      waterTemp: pick('waterTemp'),
      baroPressure: pick('baroPressure'),
      precip: pick('precip'),
      tideAvg: pick('tideAvg'),
      tideRange: pick('tideRange'),
      moonPhase: pick('moonPhase'),
      gaugeHeight: pick('gaugeHeight')
    };
    return Object.values(p).some(v => v != null) ? p : null;
  }, [profileEntries]);
  useEffect(() => {
    setLoaded(false);
    setDays([]);
    setScores([]);
  }, [location === null || location === void 0 ? void 0 : location.id]);
  async function loadForecast() {
    setLoading(true);
    const fd = await fetchForecastDays(location, 14);
    setDays(fd);
    if (idealProfile) {
      setScores(fd.map(d => scoreDayVsProfile(d, idealProfile, weights)));
    }
    setLoaded(true);
    setLoading(false);
  }

  // Percentile rank among the 14 forecast days (lower = better)
  const pct = useMemo(() => scores.length ? scores.map(s => Math.round(scores.filter(x => x >= s).length / scores.length * 100)) : [], [scores]);
  const scoreColor = s => s >= 75 ? C.green : s >= 60 ? C.teal : s >= 45 ? C.yellow : s >= 30 ? C.orange : C.red;
  const scoreLabel = s => s >= 75 ? 'Excellent' : s >= 60 ? 'Good' : s >= 45 ? 'Fair' : s >= 30 ? 'Poor' : 'Low';
  const totalAtLoc = journalEntries.filter(e => e.locationId === (location === null || location === void 0 ? void 0 : location.id)).length;
  const noDataMsg = totalAtLoc === 0 ? `Log trips at ${location === null || location === void 0 ? void 0 : location.shortName} first to calibrate the Peak Conditions calendar.` : profileEntries.length === 0 ? `Rate your trips 3–5 stars to build a conditions profile for ${location === null || location === void 0 ? void 0 : location.shortName}.` : !idealProfile ? `Use "Auto-Fetch Conditions" when logging trips to capture weather data for scoring.` : null;
  return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: 12,
      flexWrap: 'wrap',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 800,
      fontSize: 16
    }
  }, "\uD83C\uDFAF Peak Conditions Forecast"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginTop: 3
    }
  }, idealProfile ? `Scored against the conditions from your ${profileEntries.length} best trip${profileEntries.length !== 1 ? 's' : ''} at ${location === null || location === void 0 ? void 0 : location.shortName} (${topEntries.length >= 2 ? '4–5' : '3–5'}★)` : `Rate your trips to build a conditions profile`)), /*#__PURE__*/React.createElement("button", {
    onClick: loadForecast,
    disabled: loading || !idealProfile,
    style: {
      ...btnStyle(C.accent),
      opacity: !idealProfile ? 0.4 : 1,
      cursor: !idealProfile ? 'not-allowed' : 'pointer'
    }
  }, loading ? /*#__PURE__*/React.createElement(Loader, {
    size: 14
  }) : /*#__PURE__*/React.createElement(RefreshCw, {
    size: 14
  }), loading ? 'Loading…' : loaded ? 'Refresh' : 'Load Forecast')), noDataMsg && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px',
      background: C.bg,
      borderRadius: 8,
      color: C.textSec,
      fontSize: 13,
      textAlign: 'center',
      border: `1px dashed ${C.border}`,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Fish, {
    size: 22,
    style: {
      color: C.textMut,
      display: 'block',
      margin: '0 auto 8px'
    }
  }), noDataMsg), idealProfile && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginBottom: 12,
      padding: '8px 10px',
      background: C.bg,
      borderRadius: 8,
      border: `1px solid ${C.border}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textMut,
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      width: '100%',
      marginBottom: 2
    }
  }, "Your ideal conditions (", topEntries.length >= 2 ? '4–5' : '3–5', "\u2605 trips)"), idealProfile.windSpeed != null && /*#__PURE__*/React.createElement(Badge, {
    color: C.accent
  }, (_idealProfile$windSpe = idealProfile.windSpeed) === null || _idealProfile$windSpe === void 0 ? void 0 : _idealProfile$windSpe.toFixed(0), " mph wind"), idealProfile.airTemp != null && /*#__PURE__*/React.createElement(Badge, {
    color: C.yellow
  }, (_idealProfile$airTemp = idealProfile.airTemp) === null || _idealProfile$airTemp === void 0 ? void 0 : _idealProfile$airTemp.toFixed(0), "\xB0F air"), idealProfile.waterTemp != null && /*#__PURE__*/React.createElement(Badge, {
    color: C.orange
  }, (_idealProfile$waterTe = idealProfile.waterTemp) === null || _idealProfile$waterTe === void 0 ? void 0 : _idealProfile$waterTe.toFixed(0), "\xB0F water"), idealProfile.baroPressure != null && /*#__PURE__*/React.createElement(Badge, {
    color: C.green
  }, (_idealProfile$baroPre = idealProfile.baroPressure) === null || _idealProfile$baroPre === void 0 ? void 0 : _idealProfile$baroPre.toFixed(0), " mb baro"), idealProfile.tideAvg != null && /*#__PURE__*/React.createElement(Badge, {
    color: C.teal
  }, (_idealProfile$tideAvg = idealProfile.tideAvg) === null || _idealProfile$tideAvg === void 0 ? void 0 : _idealProfile$tideAvg.toFixed(2), " ft tide"), idealProfile.precip != null && /*#__PURE__*/React.createElement(Badge, {
    color: C.indigo
  }, idealProfile.precip < 0.05 ? 'dry conditions' : idealProfile.precip.toFixed(2) + '" rain')), loaded && days.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, days.map((d, i) => {
    var _d$moon4;
    const s = scores[i] ?? 50;
    const sc = scoreColor(s);
    const p = pct[i];
    const dayLabel = new Date(d.date + 'T12:00:00').toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
    const isToday = d.date === todayISO();
    return /*#__PURE__*/React.createElement("div", {
      key: d.date,
      style: {
        minWidth: 108,
        flex: '1 1 108px',
        background: sc + '14',
        border: `2px solid ${sc}${isToday ? 'dd' : '44'}`,
        borderRadius: 10,
        padding: '10px 10px',
        display: 'flex',
        flexDirection: 'column',
        gap: 3
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: isToday ? C.accent : C.textMut,
        fontSize: 10,
        fontWeight: isToday ? 700 : 400
      }
    }, dayLabel, isToday ? ' ←' : ''), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        marginTop: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 42,
        height: 42,
        borderRadius: 8,
        background: sc + '28',
        border: `2px solid ${sc}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: sc,
        fontSize: 16,
        fontWeight: 800,
        lineHeight: 1
      }
    }, s), /*#__PURE__*/React.createElement("div", {
      style: {
        color: sc,
        fontSize: 7,
        textTransform: 'uppercase',
        lineHeight: 1.2
      }
    }, "score")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: sc,
        fontSize: 11,
        fontWeight: 700
      }
    }, scoreLabel(s)), p != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 10
      }
    }, "Top ", p, "%"))), d.airTemp != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.yellow,
        fontSize: 11
      }
    }, "\uD83C\uDF21 ", Math.round(d.airTemp), "\xB0F"), d.windMax != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.accent,
        fontSize: 11
      }
    }, "\uD83D\uDCA8 ", Math.round(d.windMax), " mph ", d.windDir || ''), d.baroPressure != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.green,
        fontSize: 11
      }
    }, "\u2B06 ", d.baroPressure.toFixed(0), " mb"), d.tideAvg != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.teal,
        fontSize: 11
      }
    }, "\uD83C\uDF0A ", d.tideAvg.toFixed(2), " ft"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        marginTop: 2
      }
    }, (_d$moon4 = d.moon) === null || _d$moon4 === void 0 ? void 0 : _d$moon4.emoji));
  })), !loaded && !loading && idealProfile && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 13,
      textAlign: 'center',
      padding: '20px 0'
    }
  }, "Click \"Load Forecast\" to score the next 14 days against your best trips at ", location === null || location === void 0 ? void 0 : location.shortName, "."));
}

// ─── MOON-TIDE ALIGNMENT CALENDAR ─────────────────────────────────────────────
// Flags every day in the next 60 days where a major solunar period falls within
// 1 hour of sunrise AND the tide is incoming at dawn — the classic big-trout window.
function MoonTideCalendar({
  location
}) {
  var _days$, _selectedDay$moon, _selectedDay$moon2, _selectedDay$moon3, _selectedDay$moon4, _selectedDay$tideHiLo;
  const [loading, setLoading] = useState(false);
  const [days, setDays] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  useEffect(() => {
    setLoaded(false);
    setDays([]);
    setSelectedDay(null);
  }, [location === null || location === void 0 ? void 0 : location.id]);
  async function loadData() {
    setLoading(true);
    const d = await fetchMoonTideDays(location, 60);
    setDays(d);
    setLoaded(true);
    setLoading(false);
  }

  // Group into calendar months
  const months = useMemo(() => {
    if (!days.length) return [];
    const dayMap = {};
    days.forEach(d => {
      dayMap[d.date] = d;
    });
    const start = new Date(days[0].date + 'T12:00:00');
    const end = new Date(days[days.length - 1].date + 'T12:00:00');
    const result = [];
    let cur = new Date(start.getFullYear(), start.getMonth(), 1);
    while (cur <= end) {
      const yr = cur.getFullYear(),
        mo = cur.getMonth();
      const key = `${yr}-${String(mo + 1).padStart(2, '0')}`;
      const firstDow = new Date(yr, mo, 1).getDay();
      const daysInMonth = new Date(yr, mo + 1, 0).getDate();
      const label = cur.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      });
      const allDays = [];
      for (let day = 1; day <= daysInMonth; day++) {
        const ds = `${key}-${String(day).padStart(2, '0')}`;
        allDays.push({
          date: ds,
          data: dayMap[ds] || null
        });
      }
      result.push({
        key,
        label,
        firstDow,
        allDays
      });
      cur = new Date(yr, mo + 1, 1);
    }
    return result;
  }, [days]);
  const primeCount = days.filter(d => d.isPrime).length;
  const solunarCount = days.filter(d => d.isSolunarOnly).length;
  const today = todayISO();
  return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: 12,
      flexWrap: 'wrap',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 800,
      fontSize: 16
    }
  }, "\uD83C\uDF19 Prime Windows \u2014 Solunar \xD7 Incoming Tide \xD7 First Light"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginTop: 3
    }
  }, "60-day calendar flagging days with a major solunar period within 1 hour of sunrise and tide incoming at dawn")), /*#__PURE__*/React.createElement("button", {
    onClick: loadData,
    disabled: loading,
    style: btnStyle(C.yellow)
  }, loading ? /*#__PURE__*/React.createElement(Loader, {
    size: 14
  }) : /*#__PURE__*/React.createElement(RefreshCw, {
    size: 14
  }), loading ? 'Loading…' : loaded ? 'Refresh' : 'Load 60-Day Calendar')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap',
      marginBottom: 14,
      fontSize: 12,
      color: C.textSec
    }
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.yellow,
      fontWeight: 700
    }
  }, "\u2B50 PRIME"), " \u2014 solunar + incoming tide + near sunrise"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.purple
    }
  }, "\uD83C\uDF19"), " \u2014 solunar near sunrise only"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.teal
    }
  }, "\uD83C\uDF0A"), " \u2014 incoming tide at dawn only")), loaded && primeCount > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14,
      padding: '8px 12px',
      background: C.yellow + '18',
      border: `1px solid ${C.yellow}44`,
      borderRadius: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.yellow,
      fontWeight: 700,
      fontSize: 13
    }
  }, primeCount, " PRIME day", primeCount !== 1 ? 's' : ''), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textSec,
      fontSize: 12
    }
  }, " and ", solunarCount, " solunar-only day", solunarCount !== 1 ? 's' : '', " in the next 60 days")), loaded && primeCount === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14,
      padding: '8px 12px',
      background: C.bg,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      color: C.textMut,
      fontSize: 12
    }
  }, "No perfect PRIME windows in the next 60 days \u2014 check individual ", solunarCount, " solunar and tide days above.", !((_days$ = days[0]) !== null && _days$ !== void 0 && (_days$ = _days$.tideHiLo) !== null && _days$ !== void 0 && _days$.length) && ' Note: tide prediction data unavailable for this station, only solunar alignment shown.'), selectedDay && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14,
      padding: '14px 16px',
      background: C.card,
      border: `2px solid ${selectedDay.isPrime ? C.yellow : selectedDay.isSolunarOnly ? C.purple : C.teal}66`,
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 800,
      fontSize: 14,
      marginBottom: 8
    }
  }, selectedDay.isPrime ? '⭐ PRIME — ' : selectedDay.isSolunarOnly ? '🌙 Solunar — ' : selectedDay.isTideOnly ? '🌊 Tide — ' : '', fmtDate(selectedDay.date), " \xB7 ", (_selectedDay$moon = selectedDay.moon) === null || _selectedDay$moon === void 0 ? void 0 : _selectedDay$moon.emoji, " ", (_selectedDay$moon2 = selectedDay.moon) === null || _selectedDay$moon2 === void 0 ? void 0 : _selectedDay$moon2.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12,
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      textTransform: 'uppercase',
      marginBottom: 2
    }
  }, "Sunrise"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.yellow,
      fontWeight: 700
    }
  }, fmtHour(selectedDay.sunriseHour))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      textTransform: 'uppercase',
      marginBottom: 2
    }
  }, "Nearest Major Solunar"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.purple,
      fontWeight: 700
    }
  }, fmtHour(selectedDay.closestMajorHour), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: selectedDay.closestMajorDiff <= 1 ? C.green : C.textMut
    }
  }, ' ', "(\xB1", Math.round(selectedDay.closestMajorDiff * 60), " min from sunrise)"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      textTransform: 'uppercase',
      marginBottom: 2
    }
  }, "Tide at Dawn"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: selectedDay.tideRising ? C.teal : selectedDay.tideRising === false ? C.textMut : C.textMut,
      fontWeight: 700
    }
  }, selectedDay.tideRising === true ? '↑ Incoming ✓' : selectedDay.tideRising === false ? '↓ Outgoing' : 'No data')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      textTransform: 'uppercase',
      marginBottom: 2
    }
  }, "Moon"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec
    }
  }, (_selectedDay$moon3 = selectedDay.moon) === null || _selectedDay$moon3 === void 0 ? void 0 : _selectedDay$moon3.emoji, " ", (_selectedDay$moon4 = selectedDay.moon) === null || _selectedDay$moon4 === void 0 ? void 0 : _selectedDay$moon4.illumination, "% lit"))), ((_selectedDay$tideHiLo = selectedDay.tideHiLo) === null || _selectedDay$tideHiLo === void 0 ? void 0 : _selectedDay$tideHiLo.length) > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontSize: 11,
      color: C.textMut
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      textTransform: 'uppercase',
      fontSize: 9,
      letterSpacing: '0.06em',
      marginRight: 6
    }
  }, "Tide Schedule:"), selectedDay.tideHiLo.slice().sort((a, b) => a.hour - b.hour).map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      marginRight: 8,
      color: t.type === 'H' ? C.teal : C.textMut
    }
  }, t.type === 'H' ? '↑' : '↓', fmtHour(t.hour), " (", t.height >= 0 ? '+' : '', t.height.toFixed(2), " ft)")))), /*#__PURE__*/React.createElement("button", {
    onClick: () => setSelectedDay(null),
    style: {
      background: 'none',
      border: 'none',
      color: C.textMut,
      cursor: 'pointer',
      fontSize: 18,
      lineHeight: 1,
      padding: '0 4px',
      flexShrink: 0
    }
  }, "\u2715"))), loaded && months.map(month => /*#__PURE__*/React.createElement("div", {
    key: month.key,
    style: {
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.accent,
      fontWeight: 700,
      fontSize: 14,
      marginBottom: 8,
      letterSpacing: '0.02em'
    }
  }, month.label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7,1fr)',
      gap: 3
    }
  }, ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(dow => /*#__PURE__*/React.createElement("div", {
    key: dow,
    style: {
      color: C.textMut,
      fontSize: 9,
      textAlign: 'center',
      paddingBottom: 5,
      fontWeight: 600,
      textTransform: 'uppercase'
    }
  }, dow)), Array.from({
    length: month.firstDow
  }, (_, i) => /*#__PURE__*/React.createElement("div", {
    key: `pad-${i}`
  })), month.allDays.map(({
    date,
    data
  }) => {
    var _data$moon, _data$moon2, _data$moon3, _data$moon4, _data$moon5;
    const dayNum = parseInt(date.slice(8, 10));
    const isToday = date === today;
    const isPast = date < today && !isToday;
    const isSelected = (selectedDay === null || selectedDay === void 0 ? void 0 : selectedDay.date) === date;
    if (!data) {
      return /*#__PURE__*/React.createElement("div", {
        key: date,
        style: {
          borderRadius: 6,
          padding: '4px 2px',
          textAlign: 'center',
          minHeight: 46,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          opacity: isPast ? 0.25 : 0.12
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          color: C.textMut,
          fontSize: 11
        }
      }, dayNum));
    }
    const cellBg = data.isPrime ? C.yellow + '28' : data.isSolunarOnly ? C.purple + '18' : data.isTideOnly ? C.teal + '18' : 'transparent';
    const cellBorder = data.isPrime ? C.yellow + '77' : data.isSolunarOnly ? C.purple + '44' : data.isTideOnly ? C.teal + '44' : isToday ? C.accent + '66' : C.border + '33';
    const numColor = isToday ? C.accent : data.isPrime ? C.yellow : data.isSolunarOnly ? C.purple : data.isTideOnly ? C.teal : C.textMut;
    const icon = data.isPrime ? '⭐' : data.isSolunarOnly ? '🌙' : data.isTideOnly ? '🌊' : ((_data$moon = data.moon) === null || _data$moon === void 0 ? void 0 : _data$moon.phase) < 0.06 || ((_data$moon2 = data.moon) === null || _data$moon2 === void 0 ? void 0 : _data$moon2.phase) > 0.94 ? '🌑' : ((_data$moon3 = data.moon) === null || _data$moon3 === void 0 ? void 0 : _data$moon3.phase) > 0.44 && ((_data$moon4 = data.moon) === null || _data$moon4 === void 0 ? void 0 : _data$moon4.phase) < 0.56 ? '🌕' : '';
    return /*#__PURE__*/React.createElement("div", {
      key: date,
      onClick: () => setSelectedDay(isSelected ? null : data),
      style: {
        background: isSelected ? data.isPrime ? C.yellow + '44' : data.isSolunarOnly ? C.purple + '33' : data.isTideOnly ? C.teal + '33' : C.accent + '22' : cellBg,
        border: `1px solid ${isSelected ? data.isPrime ? C.yellow : data.isSolunarOnly ? C.purple : C.accent : cellBorder}`,
        borderRadius: 6,
        padding: '4px 2px',
        textAlign: 'center',
        minHeight: 46,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: 'pointer',
        opacity: isPast ? 0.5 : 1,
        transition: 'background 0.12s'
      },
      onMouseEnter: e => {
        if (!isSelected) e.currentTarget.style.background = (data.isPrime ? C.yellow : data.isSolunarOnly ? C.purple : data.isTideOnly ? C.teal : C.accent) + '22';
      },
      onMouseLeave: e => {
        if (!isSelected) e.currentTarget.style.background = cellBg;
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: numColor,
        fontSize: 11,
        fontWeight: isToday || data.isPrime ? 800 : 400,
        lineHeight: 1.3
      }
    }, dayNum), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: icon ? 14 : 10,
        lineHeight: 1
      }
    }, icon || ((_data$moon5 = data.moon) === null || _data$moon5 === void 0 ? void 0 : _data$moon5.emoji)), data.isPrime && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.yellow,
        fontSize: 7,
        fontWeight: 800,
        letterSpacing: '0.04em',
        lineHeight: 1.1
      }
    }, "PRIME"));
  })))), !loaded && !loading && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 13,
      textAlign: 'center',
      padding: '20px 0'
    }
  }, "Click \"Load 60-Day Calendar\" to see all upcoming prime fishing windows at ", location === null || location === void 0 ? void 0 : location.shortName, "."));
}

// ─── FORECAST HISTORICAL PATTERN MATCH ────────────────────────────────────────
// Fetches the upcoming 7-day forecast, runs it through the full pattern matching
// engine against years of historical data, and surfaces what happened on the water
// during historically similar conditions.
function ForecastPatternMatch({
  location,
  journalEntries,
  weights
}) {
  var _forecastDays$, _forecastDays, _forecastSeq$events$f, _forecastSeq$events$f2, _forecastSeq$events$r, _forecastSeq$events$r2;
  const [forecastDays, setForecastDays] = useState(null);
  const [forecastSeq, setForecastSeq] = useState(null);
  const [nwsPeriods, setNwsPeriods] = useState([]); // raw NWS forecast period objects
  const [nwsOffice, setNwsOffice] = useState("");
  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);
  const [pct, setPct] = useState(0);
  const [pLabel, setPLabel] = useState("");
  const [matches, setMatches] = useState([]);
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [yearsBack, setYearsBack] = useState(5);
  const [error, setError] = useState(null);

  // Auto-load the 7-day forecast on mount / location change
  // Runs fetchRangeData (weather/tide/salinity/SST) AND fetchNWSForecastText in parallel.
  useEffect(() => {
    if (!location) return;
    setForecastDays(null);
    setForecastSeq(null);
    setMatches([]);
    setError(null);
    setNwsPeriods([]);
    setNwsOffice("");
    setLoading(true);
    const start = todayISO();
    const end = addDays(start, 6);
    Promise.all([fetchRangeData(location, start, end), fetchNWSForecastText(location.lat, location.lon)]).then(([days, nwsData]) => {
      if (!days || days.length < 7) {
        setError("Could not load forecast data.");
        setLoading(false);
        return;
      }
      // Merge NWS front flags onto each day
      const enriched = days.map(d => {
        var _nwsData$fronts2;
        return {
          ...d,
          nwsFront: (nwsData === null || nwsData === void 0 || (_nwsData$fronts2 = nwsData.fronts) === null || _nwsData$fronts2 === void 0 ? void 0 : _nwsData$fronts2[d.date]) || d.nwsFront || null
        };
      });
      setForecastDays(enriched);
      setForecastSeq(getWeekSequences(enriched));
      setNwsPeriods((nwsData === null || nwsData === void 0 ? void 0 : nwsData.periods) || []);
      setNwsOffice((nwsData === null || nwsData === void 0 ? void 0 : nwsData.office) || "");
      setLoading(false);
    }).catch(() => {
      setError("Forecast fetch failed.");
      setLoading(false);
    });
  }, [location === null || location === void 0 ? void 0 : location.id]);
  async function runSearch() {
    if (!forecastSeq) return;
    setRunning(true);
    setPct(0);
    setMatches([]);
    const r = await findPatternMatches(location, forecastSeq, yearsBack, weights, (p, l) => {
      setPct(p);
      setPLabel(l);
    });
    setMatches(r);
    setRunning(false);
  }
  const fmtShort = d => {
    if (!d) return "";
    const dt = new Date(d + "T12:00:00");
    return dt.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });
  };
  return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 8,
      background: C.teal + "22",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Search, {
    size: 18,
    style: {
      color: C.teal
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 16
    }
  }, "Forecast \u2192 Historical Match"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12
    }
  }, "Match this week's forecast against years of historical data to see what fishing was like last time conditions looked like this"))), loading && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      color: C.textMut,
      fontSize: 13,
      padding: "12px 0"
    }
  }, /*#__PURE__*/React.createElement(Loader, {
    size: 14,
    style: {
      animation: "spin 1s linear infinite"
    }
  }), " Loading 7-day forecast\u2026"), error && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.red,
      fontSize: 13,
      padding: "10px 0"
    }
  }, error), forecastDays && forecastSeq && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 8
    }
  }, "This Week's Forecast \u2014 ", fmtShort((_forecastDays$ = forecastDays[0]) === null || _forecastDays$ === void 0 ? void 0 : _forecastDays$.date), " to ", fmtShort((_forecastDays = forecastDays[forecastDays.length - 1]) === null || _forecastDays === void 0 ? void 0 : _forecastDays.date)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: `repeat(${forecastDays.length},1fr)`,
      gap: 4
    }
  }, forecastDays.map((d, i) => {
    var _d$moon5;
    const ev = forecastSeq.events;
    const isFront = ev.frontDay === i;
    const isRain = (ev.rainDays || []).includes(i);
    const baroBg = isFront ? C.accent + "22" : C.bg;
    return /*#__PURE__*/React.createElement("div", {
      key: d.date,
      style: {
        background: baroBg,
        border: `1px solid ${isFront ? C.accent : C.border}`,
        borderRadius: 6,
        padding: "6px 4px",
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 9,
        textTransform: "uppercase"
      }
    }, new Date(d.date + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "short"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textSec,
        fontSize: 10,
        marginBottom: 3
      }
    }, fmtShort(d.date)), d.windMax != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.teal,
        fontSize: 11,
        fontWeight: 600
      }
    }, Math.round(d.windMax), " mph"), d.airTemp != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.yellow,
        fontSize: 10
      }
    }, Math.round(d.airTemp), "\xB0F"), d.baroPressure != null && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 9
      }
    }, Math.round(d.baroPressure), " mb"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        marginTop: 2
      }
    }, isRain ? "🌧️" : isFront ? "❄️" : ((_d$moon5 = d.moon) === null || _d$moon5 === void 0 ? void 0 : _d$moon5.emoji) || ""), d.nwsFront && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.accent,
        fontSize: 8,
        fontWeight: 800,
        marginTop: 1
      }
    }, "NWS \u2744\uFE0F"));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      marginTop: 8
    }
  }, forecastSeq.events.nwsConfirmedFront ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#1e3a5f",
      border: `1px solid ${C.accent}`,
      borderRadius: 8,
      padding: "8px 12px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16
    }
  }, "\u2744\uFE0F"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.accent,
      fontWeight: 700,
      fontSize: 13
    }
  }, "NWS: ", forecastSeq.events.nwsConfirmedFront.type === "cold" ? "Cold Front" : forecastSeq.events.nwsConfirmedFront.type === "warm" ? "Warm Front" : forecastSeq.events.nwsConfirmedFront.type === "stationary" ? "Stationary Front" : "Frontal Passage", " ", "\u2014 ", forecastSeq.events.nwsConfirmedFront.periodName, forecastSeq.events.nwsConfirmedFront.timing && forecastSeq.events.nwsConfirmedFront.timing !== "daytime" ? ` (${forecastSeq.events.nwsConfirmedFront.timing})` : ""), nwsOffice && /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textMut,
      fontSize: 10,
      marginLeft: "auto"
    }
  }, "WFO ", nwsOffice)), forecastSeq.events.nwsConfirmedFront.detail && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      fontStyle: "italic",
      lineHeight: 1.4
    }
  }, "\"", forecastSeq.events.nwsConfirmedFront.detail, "\""), forecastSeq.events.frontMagnitude >= 4 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11,
      marginTop: 3
    }
  }, "Modeled drop: ~", (_forecastSeq$events$f = forecastSeq.events.frontMagnitude) === null || _forecastSeq$events$f === void 0 ? void 0 : _forecastSeq$events$f.toFixed(0), "\xB0F", forecastSeq.events.hasWindShift ? " · wind shift detected" : "")) : forecastSeq.events.hasFront ? /*#__PURE__*/React.createElement(Badge, {
    color: C.accent
  }, "\u2744\uFE0F Front forecast Day ", forecastSeq.events.frontDay + 1, " (\u2212", (_forecastSeq$events$f2 = forecastSeq.events.frontMagnitude) === null || _forecastSeq$events$f2 === void 0 ? void 0 : _forecastSeq$events$f2.toFixed(0), "\xB0F", forecastSeq.events.hasWindShift ? " + wind shift" : "", ")") : null, ((_forecastSeq$events$r = forecastSeq.events.rainDays) === null || _forecastSeq$events$r === void 0 ? void 0 : _forecastSeq$events$r.length) > 0 && /*#__PURE__*/React.createElement(Badge, {
    color: C.indigo
  }, "\uD83C\uDF27\uFE0F Rain expected Day", forecastSeq.events.rainDays.length > 1 ? "s" : "", " ", forecastSeq.events.rainDays.map(d => d + 1).join(", ")), !forecastSeq.events.hasFront && !((_forecastSeq$events$r2 = forecastSeq.events.rainDays) !== null && _forecastSeq$events$r2 !== void 0 && _forecastSeq$events$r2.length) && /*#__PURE__*/React.createElement(Badge, {
    color: C.textMut
  }, "Calm / stable week forecast"))), forecastSeq && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      display: "flex",
      gap: 10,
      alignItems: "flex-end",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      color: C.textSec,
      fontSize: 11,
      display: "block",
      marginBottom: 5
    }
  }, "YEARS OF HISTORY TO SEARCH"), /*#__PURE__*/React.createElement("select", {
    value: yearsBack,
    onChange: e => setYearsBack(Number(e.target.value)),
    style: inputStyle
  }, [1, 2, 3, 5, 7, 10].map(y => /*#__PURE__*/React.createElement("option", {
    key: y,
    value: y
  }, y, " year", y > 1 ? "s" : "")))), /*#__PURE__*/React.createElement("button", {
    onClick: runSearch,
    disabled: running,
    style: {
      ...btnStyle(C.teal),
      opacity: running ? 0.5 : 1,
      cursor: running ? "not-allowed" : "pointer"
    }
  }, running ? /*#__PURE__*/React.createElement(Loader, {
    size: 14
  }) : /*#__PURE__*/React.createElement(Search, {
    size: 14
  }), running ? `Searching… ${pct}%` : "Find Historical Matches")), running && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.bg,
      borderRadius: 6,
      height: 6,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.teal,
      width: `${pct}%`,
      height: "100%",
      borderRadius: 6,
      transition: "width 0.3s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11,
      marginTop: 5
    }
  }, pLabel)), matches.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 14,
      marginBottom: 4
    }
  }, "Top ", matches.length, " Historical Matches for This Forecast"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginBottom: 12
    }
  }, "Weeks in the past where conditions followed a similar pattern to your upcoming forecast"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, matches.map((m, i) => {
    var _m$seq2, _ev$rainDays3, _ev$rainDays4;
    const jw = journalEntries.filter(e => e.date >= m.startDate && e.date <= m.endDate);
    const exp = expandedIdx === i;
    const sc = m.score >= 85 ? C.green : m.score >= 70 ? C.teal : m.score >= 55 ? C.yellow : C.orange;
    const ev = ((_m$seq2 = m.seq) === null || _m$seq2 === void 0 ? void 0 : _m$seq2.events) || {};
    return /*#__PURE__*/React.createElement("div", {
      key: m.startDate,
      style: {
        background: C.bg,
        borderRadius: 10,
        border: `1px solid ${sc}44`,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        padding: "12px 14px",
        cursor: "pointer"
      },
      onClick: () => setExpandedIdx(exp ? null : i)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 48,
        height: 48,
        borderRadius: 8,
        background: sc + "22",
        border: `2px solid ${sc}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: sc,
        fontSize: 17,
        fontWeight: 800,
        lineHeight: 1
      }
    }, m.score), /*#__PURE__*/React.createElement("div", {
      style: {
        color: sc,
        fontSize: 8,
        textTransform: "uppercase"
      }
    }, "match")), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.text,
        fontWeight: 700,
        fontSize: 14
      }
    }, fmtDate(m.startDate), " \u2014 ", fmtDate(m.endDate)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 5,
        marginTop: 5,
        flexWrap: "wrap"
      }
    }, ev.hasFront && /*#__PURE__*/React.createElement(Badge, {
      color: C.accent
    }, "\u2744\uFE0F Front Day ", ev.frontDay + 1), ((_ev$rainDays3 = ev.rainDays) === null || _ev$rainDays3 === void 0 ? void 0 : _ev$rainDays3.length) > 0 && /*#__PURE__*/React.createElement(Badge, {
      color: C.indigo
    }, "\uD83C\uDF27\uFE0F Rain Day", ev.rainDays.length > 1 ? "s" : "", " ", ev.rainDays.map(d => d + 1).join(",")), ev.hasFrontBaro && /*#__PURE__*/React.createElement(Badge, {
      color: C.green
    }, "\uD83D\uDCC9 Baro drop\u2192rise"), jw.length > 0 && /*#__PURE__*/React.createElement(Badge, {
      color: C.yellow
    }, "\uD83D\uDCD4 ", jw.length, " journal ", jw.length === 1 ? "entry" : "entries"), !ev.hasFront && !((_ev$rainDays4 = ev.rainDays) !== null && _ev$rainDays4 !== void 0 && _ev$rainDays4.length) && /*#__PURE__*/React.createElement(Badge, {
      color: C.textMut
    }, "Calm / stable week")))), exp ? /*#__PURE__*/React.createElement(ChevronDown, {
      size: 16,
      style: {
        color: C.textSec,
        flexShrink: 0
      }
    }) : /*#__PURE__*/React.createElement(ChevronRight, {
      size: 16,
      style: {
        color: C.textSec,
        flexShrink: 0
      }
    })), exp && /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: `1px solid ${C.border}`,
        padding: "12px 14px",
        display: "flex",
        flexDirection: "column",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textSec,
        fontSize: 11,
        textTransform: "uppercase",
        marginBottom: 8
      }
    }, "Historical Conditions That Week"), /*#__PURE__*/React.createElement(WeekTimeline, {
      days: m.days,
      events: ev,
      compact: true,
      location: location
    })), jw.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.yellow,
        fontSize: 12,
        fontWeight: 700,
        marginBottom: 8
      }
    }, "\uD83D\uDCD4 Your Journal Entries From This Period"), jw.map(e => {
      var _e$catch8;
      return /*#__PURE__*/React.createElement("div", {
        key: e.id,
        style: {
          background: C.card,
          borderRadius: 8,
          padding: "10px 12px",
          marginBottom: 8,
          border: `1px solid ${C.border}`
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start"
        }
      }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        style: {
          color: C.text,
          fontWeight: 600,
          fontSize: 13
        }
      }, e.spot || "Unnamed spot"), /*#__PURE__*/React.createElement("div", {
        style: {
          color: C.textMut,
          fontSize: 11
        }
      }, fmtDate(e.date))), /*#__PURE__*/React.createElement(StarRating, {
        value: e.rating || 0
      })), ((_e$catch8 = e.catch) === null || _e$catch8 === void 0 ? void 0 : _e$catch8.length) > 0 && /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 6,
          display: "flex",
          gap: 6,
          flexWrap: "wrap"
        }
      }, e.catch.map((c, ci) => /*#__PURE__*/React.createElement(Badge, {
        key: ci,
        color: C.teal
      }, c.count, "\xD7 ", c.species, c.size ? ` (${c.size}")` : ""))), e.notes && /*#__PURE__*/React.createElement("div", {
        style: {
          color: C.textSec,
          fontSize: 12,
          marginTop: 6,
          lineHeight: 1.5
        }
      }, e.notes.slice(0, 200), e.notes.length > 200 ? "…" : ""));
    })), jw.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 12,
        fontStyle: "italic"
      }
    }, "No journal entries for this week \u2014 add one next time conditions look like this!")));
  }))));
}

// ─── FORECAST TAB ─────────────────────────────────────────────────────────────
function ForecastTab({
  location,
  journalEntries,
  weights
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: C.text,
      fontSize: 22,
      fontWeight: 800,
      margin: 0
    }
  }, "Forecast & Planning"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: C.textSec,
      fontSize: 13,
      margin: '6px 0 0'
    }
  }, "Match this week's forecast against historical patterns, find your best upcoming days, and surface prime solunar windows weeks in advance.")), /*#__PURE__*/React.createElement(ForecastPatternMatch, {
    location: location,
    journalEntries: journalEntries,
    weights: weights
  }), /*#__PURE__*/React.createElement(PeakConditionsCalendar, {
    location: location,
    journalEntries: journalEntries,
    weights: weights
  }), /*#__PURE__*/React.createElement(MoonTideCalendar, {
    location: location
  }));
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
function SettingsPanel({
  location,
  setLocation,
  onRecover
}) {
  const clearCache = () => {
    Object.keys(localStorage).filter(k => k.startsWith("txfish_cache_v")).forEach(k => localStorage.removeItem(k));
    alert("Cache cleared. Next pattern search will re-fetch fresh data.");
  };
  const exportData = () => {
    exportJournal();
  };
  const [importText, setImportText] = useState("");
  const fileInputRef = useRef(null);
  // Validate, confirm, then replace the journal. Current entries become the auto-backup.
  const restoreFromText = (text, source) => {
    let parsed;
    try {
      parsed = parseBackup(text);
    } catch (e) {
      alert(e.message);
      return false;
    }
    const current = loadJournal();
    const n = parsed.entries.length;
    if (current.length > 0) {
      const ok = window.confirm(`Replace your ${current.length} current ${current.length === 1 ? "entry" : "entries"} with ${n} ${n === 1 ? "entry" : "entries"} from ${source}?\n\nYour current entries will be kept as the auto-backup, so you can undo this from Settings.`);
      if (!ok) return false;
    }
    onRecover(parsed.entries);
    alert(`✅ Restored ${n} ${n === 1 ? "entry" : "entries"}!`);
    return true;
  };
  const handleImport = () => {
    if (restoreFromText(importText, "the pasted backup")) setImportText("");
  };
  const handleImportFile = e => {
    const input = e.target;
    const file = input.files && input.files[0];
    if (!file) return;
    readFileText(file).then(text => {
      restoreFromText(text, `"${file.name}"`);
    }).catch(err => {
      alert("Could not read that file: " + (err && err.message ? err.message : err));
    }).then(() => {
      // Clear so picking the same file again still fires onChange
      input.value = "";
    });
  };
  const backupEntries = recoverJournal();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: C.text,
      fontSize: 22,
      fontWeight: 800,
      margin: 0
    }
  }, "Settings"), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      marginBottom: 14
    }
  }, "Default Location"), REGIONS.map(region => /*#__PURE__*/React.createElement("div", {
    key: region.region
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      textTransform: "uppercase",
      padding: "8px 0 4px",
      letterSpacing: "0.06em"
    }
  }, region.region), region.locations.map(loc => /*#__PURE__*/React.createElement("button", {
    key: loc.id,
    onClick: () => setLocation(loc),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      width: "100%",
      background: (location === null || location === void 0 ? void 0 : location.id) === loc.id ? C.accent + "22" : "none",
      border: `1px solid ${(location === null || location === void 0 ? void 0 : location.id) === loc.id ? C.accent : "transparent"}`,
      borderRadius: 8,
      padding: "10px 12px",
      cursor: "pointer",
      marginBottom: 4,
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement(MapPin, {
    size: 13,
    style: {
      color: (location === null || location === void 0 ? void 0 : location.id) === loc.id ? C.accent : C.textMut,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: (location === null || location === void 0 ? void 0 : location.id) === loc.id ? C.accent : C.text,
      fontSize: 14,
      fontWeight: 600
    }
  }, loc.name), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11
    }
  }, "NOAA ", loc.noaa, " | ", loc.gauges.map(g => g.name).join(", ")))))))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      marginBottom: 14
    }
  }, "Data Management"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: clearCache,
    style: btnStyle(C.orange)
  }, "Clear Cached Data"), /*#__PURE__*/React.createElement("button", {
    onClick: exportData,
    style: btnStyle(C.teal)
  }, "Export Journal Backup")), backupEntries && backupEntries.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      padding: "12px 14px",
      background: C.green + "11",
      border: `1px solid ${C.green}44`,
      borderRadius: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.green,
      fontWeight: 700,
      marginBottom: 6
    }
  }, "\uD83D\uDD04 Auto-backup found \u2014 ", backupEntries.length, " entries"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginBottom: 10
    }
  }, "The app saved a backup before the last change. Click to restore."), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const cur = loadJournal().length;
      if (cur > 0 && !window.confirm(`Replace your ${cur} current entries with the ${backupEntries.length} entries in the auto-backup?`)) return;
      onRecover(backupEntries);
      alert(`✅ Restored ${backupEntries.length} entries from auto-backup!`);
    },
    style: btnStyle(C.green)
  }, "Restore Auto-Backup")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginBottom: 6
    }
  }, "Restore from a backup file:"), /*#__PURE__*/React.createElement("input", {
    ref: fileInputRef,
    type: "file",
    onChange: handleImportFile,
    style: {
      display: "none"
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => fileInputRef.current && fileInputRef.current.click(),
    style: {
      ...btnStyle(C.accent),
      marginBottom: 12
    }
  }, "Choose Backup File\u2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginBottom: 6
    }
  }, "Or paste exported backup JSON:"), /*#__PURE__*/React.createElement("textarea", {
    value: importText,
    onChange: e => setImportText(e.target.value),
    rows: 3,
    placeholder: "Paste backup JSON here...",
    style: {
      ...{
        background: C.bg,
        border: `1px solid ${C.border}`,
        color: C.text,
        borderRadius: 8,
        padding: "8px 12px",
        fontSize: 12,
        width: "100%",
        resize: "vertical",
        fontFamily: "monospace",
        boxSizing: "border-box"
      }
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: handleImport,
    disabled: !importText.trim(),
    style: {
      ...btnStyle(C.accent),
      marginTop: 8,
      opacity: importText.trim() ? 1 : 0.4
    }
  }, "Restore from Backup")), /*#__PURE__*/React.createElement("p", {
    style: {
      color: C.textMut,
      fontSize: 12,
      marginTop: 10,
      lineHeight: 1.6
    }
  }, "All data is saved locally in your browser \u2014 nothing leaves your device.", /*#__PURE__*/React.createElement("br", null), "Export regularly to back up your journal. Cached API data speeds up pattern matching.")), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      marginBottom: 10
    }
  }, "Data Sources"), [{
    c: C.accent,
    n: "NOAA CO-OPS",
    d: "Tide predictions, water temperature — all Texas coast stations"
  }, {
    c: C.teal,
    n: "Open-Meteo",
    d: "Wind speed/direction, air temp, precipitation, barometric pressure (historical back to 1940, free)"
  }, {
    c: C.green,
    n: "USGS NWIS",
    d: "River & stream gauge heights for inflows into each bay system"
  }, {
    c: C.yellow,
    n: "Solunar (calculated)",
    d: "Major/minor feeding periods derived from lunar position math"
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    style: {
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: s.c,
      marginTop: 5,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontSize: 14,
      fontWeight: 600
    }
  }, s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 12
    }
  }, s.d))))));
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
// ─── CATCH ANALYTICS ──────────────────────────────────────────────────────────
// Analyzes all journal entries and surfaces personal performance stats,
// trophy trout tracking (24"+), species breakdown, top spots, and lure stats.

function CatchAnalytics({
  entries
}) {
  var _data$biggestTrout;
  const [view, setView] = useState("overview"); // overview | trout | species | spots | lures

  // ── Data aggregation ────────────────────────────────────────────────────────
  const data = useMemo(() => {
    if (!entries.length) return null;

    // Flatten every catch item with its parent entry context
    const allItems = [];
    for (const e of entries) {
      for (const c of e.catch || []) {
        allItems.push({
          ...c,
          date: e.date,
          spot: e.spot || "Unknown",
          locationId: e.locationId,
          lures: e.lures || [],
          rating: e.rating || 0,
          cond: e.conditions || {},
          waterClarity: e.waterClarity,
          entryId: e.id
        });
      }
    }
    const totalFish = allItems.reduce((s, c) => s + (c.count || 0), 0);

    // All-time personal best across all species
    let personalBest = null;
    for (const c of allItems) {
      if (c.biggest && (!personalBest || c.biggest > personalBest.biggest)) {
        personalBest = {
          biggest: c.biggest,
          species: c.species,
          spot: c.spot,
          date: c.date
        };
      }
    }

    // ── Trout-specific ────────────────────────────────────────────────────────
    const troutItems = allItems.filter(c => /trout/i.test(c.species || ""));
    const totalTrout = troutItems.reduce((s, c) => s + (c.count || 0), 0);
    const trophyItems = troutItems.filter(c => (c.biggest || 0) >= 24);
    const trophyCount = trophyItems.length; // # of catch batches with a 24"+ fish
    const biggestTrout = troutItems.reduce((mx, c) => !mx || (c.biggest || 0) > (mx.biggest || 0) ? c : mx, null);

    // Size distribution buckets (using `biggest` per batch as proxy)
    const buckets = [{
      label: '<18"',
      min: 0,
      max: 17.9,
      color: C.textMut
    }, {
      label: '18–21"',
      min: 18,
      max: 21.9,
      color: C.teal
    }, {
      label: '22–23"',
      min: 22,
      max: 23.9,
      color: C.green
    }, {
      label: '24–26"',
      min: 24,
      max: 26.9,
      color: C.yellow
    }, {
      label: '27–29"',
      min: 27,
      max: 29.9,
      color: C.orange
    }, {
      label: '30"+"',
      min: 30,
      max: 999,
      color: "#ef4444"
    }];
    const sizeDistData = buckets.map(b => ({
      label: b.label,
      color: b.color,
      count: troutItems.filter(c => {
        const big = c.biggest || c.avgLength || 0;
        return big >= b.min && big <= b.max;
      }).length
    }));

    // Spots where 24"+ trout were caught
    const trophyBySpot = {};
    for (const c of trophyItems) {
      trophyBySpot[c.spot] = (trophyBySpot[c.spot] || 0) + 1;
    }
    const topTrophySpots = Object.entries(trophyBySpot).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([spot, count]) => ({
      spot,
      count
    }));

    // Lures on trophy entries (entries that had at least one 24"+ trout batch)
    const trophyEntryIds = new Set(trophyItems.map(c => c.entryId));
    const trophyLureCounts = {};
    for (const e of entries) {
      if (trophyEntryIds.has(e.id)) {
        for (const l of e.lures || []) {
          const key = l.trim();
          if (key) trophyLureCounts[key] = (trophyLureCounts[key] || 0) + 1;
        }
      }
    }
    const topTrophyLures = Object.entries(trophyLureCounts).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([lure, count]) => ({
      lure,
      count
    }));

    // Conditions on trophy entries (avg)
    const trophyEntries = entries.filter(e => trophyEntryIds.has(e.id));

    // ── Per-trip conditions table (honest, not averaged) ───────────────────────
    // Classify baro: the absolute level tells you a lot without needing yesterday's reading
    const baroClass = mb => {
      if (mb == null) return null;
      if (mb < 1010) return {
        label: "Low",
        color: C.red,
        note: "frontal/storm"
      };
      if (mb < 1014) return {
        label: "Mod-Low",
        color: C.orange,
        note: "transitional"
      };
      if (mb < 1020) return {
        label: "Normal",
        color: C.green,
        note: "stable"
      };
      return {
        label: "High",
        color: C.teal,
        note: "post-front"
      };
    };
    const trophyCondTable = trophyEntries.map(e => {
      var _e$conditions4, _e$conditions5, _e$conditions6, _e$conditions7, _e$conditions8;
      const biggest = Math.max(...(e.catch || []).filter(c => /trout/i.test(c.species || "")).map(c => c.biggest || 0), 0);
      return {
        date: e.date,
        spot: e.spot || "Unknown",
        rating: e.rating,
        biggest,
        windSpeed: (_e$conditions4 = e.conditions) === null || _e$conditions4 === void 0 ? void 0 : _e$conditions4.windSpeed,
        windDir: (_e$conditions5 = e.conditions) === null || _e$conditions5 === void 0 ? void 0 : _e$conditions5.windDir,
        waterTemp: (_e$conditions6 = e.conditions) === null || _e$conditions6 === void 0 ? void 0 : _e$conditions6.waterTemp,
        baro: (_e$conditions7 = e.conditions) === null || _e$conditions7 === void 0 ? void 0 : _e$conditions7.baroPressure,
        baroClass: baroClass((_e$conditions8 = e.conditions) === null || _e$conditions8 === void 0 ? void 0 : _e$conditions8.baroPressure)
      };
    }).sort((a, b) => b.biggest - a.biggest);

    // ── Wind direction frequency on trophy trips ───────────────────────────────
    const windDirFreq = {};
    for (const e of trophyEntries) {
      var _e$conditions9;
      const dir = (_e$conditions9 = e.conditions) === null || _e$conditions9 === void 0 ? void 0 : _e$conditions9.windDir;
      if (dir) windDirFreq[dir] = (windDirFreq[dir] || 0) + 1;
    }
    const windDirData = Object.entries(windDirFreq).sort((a, b) => b[1] - a[1]).map(([dir, count]) => ({
      dir,
      count
    }));

    // ── Water temp distribution (buckets, not avg) ─────────────────────────────
    const wtBuckets = [{
      label: "<58°F",
      min: 0,
      max: 57.9,
      color: "#60a5fa"
    }, {
      label: "58–63°F",
      min: 58,
      max: 63.9,
      color: "#2dd4bf"
    }, {
      label: "64–68°F",
      min: 64,
      max: 68.9,
      color: "#4ade80"
    }, {
      label: "69–73°F",
      min: 69,
      max: 73.9,
      color: "#fbbf24"
    }, {
      label: "74–78°F",
      min: 74,
      max: 78.9,
      color: "#f97316"
    }, {
      label: "79°F+",
      min: 79,
      max: 999,
      color: "#ef4444"
    }];
    const waterTempDist = wtBuckets.map(b => ({
      label: b.label,
      color: b.color,
      count: trophyEntries.filter(e => {
        var _e$conditions0;
        const wt = (_e$conditions0 = e.conditions) === null || _e$conditions0 === void 0 ? void 0 : _e$conditions0.waterTemp;
        return wt != null && wt >= b.min && wt <= b.max;
      }).length
    }));

    // ── Time of day + solunar analytics for timed 24"+ catches ────────────────
    const trophyTimedCatches = [];
    for (const e of entries) {
      for (const c of e.catch || []) {
        if (!/trout/i.test(c.species || "")) continue;
        if ((c.biggest || 0) < 24) continue;
        if (!c.time) continue;
        const parts = c.time.split(":");
        const hour = parseInt(parts[0]);
        if (isNaN(hour)) continue;
        const sol = getSolunarPeriodAtTime(e.date, c.time);
        trophyTimedCatches.push({
          hour,
          time: c.time,
          date: e.date,
          spot: e.spot,
          sol,
          biggest: c.biggest || 0
        });
      }
    }

    // 2-hour time buckets — labeled as fishing-friendly AM/PM strings
    const mkHourLabel = h => h === 0 ? "12AM" : h < 12 ? `${h}AM` : h === 12 ? "12PM" : `${h - 12}PM`;
    const hourBuckets = Array.from({
      length: 12
    }, (_, i) => {
      const h = i * 2;
      return {
        label: mkHourLabel(h),
        count: trophyTimedCatches.filter(t => t.hour >= h && t.hour < h + 2).length,
        peak: false
      };
    });
    const peakBucket = hourBuckets.reduce((mx, b) => b.count > mx.count ? b : mx, hourBuckets[0]);
    hourBuckets.forEach(b => {
      b.peak = b.label === peakBucket.label && b.count > 0;
    });

    // Solunar breakdown
    let solMajor = 0,
      solMinor = 0,
      solInactive = 0;
    for (const t of trophyTimedCatches) {
      var _t$sol, _t$sol2;
      if (((_t$sol = t.sol) === null || _t$sol === void 0 ? void 0 : _t$sol.type) === "major") solMajor++;else if (((_t$sol2 = t.sol) === null || _t$sol2 === void 0 ? void 0 : _t$sol2.type) === "minor") solMinor++;else solInactive++;
    }
    const totalTimed = trophyTimedCatches.length;

    // ── Moon phase distribution for trophy entries ─────────────────────────────
    // Uses getMoonInfo(date) for accuracy — phase is 0 (new) → 0.5 (full) → 1 (new again)
    const MOON_BUCKETS = [{
      label: "New",
      emoji: "🌑",
      min: 0,
      max: 0.0625,
      key: "new",
      power: true
    },
    // excellent solunar
    {
      label: "Wax Cres",
      emoji: "🌒",
      min: 0.0625,
      max: 0.1875,
      key: "wxcr",
      power: false
    }, {
      label: "1st Qtr",
      emoji: "🌓",
      min: 0.1875,
      max: 0.3125,
      key: "fq",
      power: false
    }, {
      label: "Wax Gib",
      emoji: "🌔",
      min: 0.3125,
      max: 0.4375,
      key: "wxgib",
      power: false
    }, {
      label: "Full",
      emoji: "🌕",
      min: 0.4375,
      max: 0.5625,
      key: "full",
      power: true
    },
    // excellent solunar
    {
      label: "Wan Gib",
      emoji: "🌖",
      min: 0.5625,
      max: 0.6875,
      key: "wngib",
      power: false
    }, {
      label: "3rd Qtr",
      emoji: "🌗",
      min: 0.6875,
      max: 0.8125,
      key: "lq",
      power: false
    }, {
      label: "Wan Cres",
      emoji: "🌘",
      min: 0.8125,
      max: 1.0,
      key: "wncr",
      power: true
    } // approaching new
    ];
    const moonPhaseDist = MOON_BUCKETS.map(b => ({
      label: b.emoji,
      // emoji as X-axis label
      name: b.label,
      emoji: b.emoji,
      power: b.power,
      count: trophyItems.filter(c => {
        const moon = getMoonInfo(c.date);
        const p = (moon === null || moon === void 0 ? void 0 : moon.phase) ?? 0;
        return p >= b.min && p < b.max;
      }).length
    }));

    // ── Species breakdown ─────────────────────────────────────────────────────
    const bySpecies = {};
    for (const c of allItems) {
      const sp = c.species || "Unknown";
      if (!bySpecies[sp]) bySpecies[sp] = {
        species: sp,
        count: 0,
        trips: new Set(),
        biggest: 0,
        totalLen: 0,
        lenCount: 0
      };
      bySpecies[sp].count += c.count || 0;
      bySpecies[sp].trips.add(c.entryId);
      if ((c.biggest || 0) > bySpecies[sp].biggest) bySpecies[sp].biggest = c.biggest || 0;
      if (c.avgLength) {
        bySpecies[sp].totalLen += c.avgLength * (c.count || 1);
        bySpecies[sp].lenCount += c.count || 1;
      }
    }
    const speciesList = Object.values(bySpecies).map(s => ({
      ...s,
      trips: s.trips.size,
      avgLength: s.lenCount ? s.totalLen / s.lenCount : null
    })).sort((a, b) => b.count - a.count);

    // ── Top spots (all species) ───────────────────────────────────────────────
    const bySpot = {};
    for (const e of entries) {
      const sp = e.spot || "Unknown";
      if (!bySpot[sp]) bySpot[sp] = {
        spot: sp,
        trips: 0,
        totalFish: 0,
        ratingSum: 0,
        ratedTrips: 0,
        biggestTrout: 0
      };
      bySpot[sp].trips++;
      bySpot[sp].totalFish += (e.catch || []).reduce((s, c) => s + (c.count || 0), 0);
      if (e.rating) {
        bySpot[sp].ratingSum += e.rating;
        bySpot[sp].ratedTrips++;
      }
      const troutHere = (e.catch || []).filter(c => /trout/i.test(c.species || ""));
      const bestHere = troutHere.reduce((mx, c) => Math.max(mx, c.biggest || 0), 0);
      if (bestHere > bySpot[sp].biggestTrout) bySpot[sp].biggestTrout = bestHere;
    }
    const topSpots = Object.values(bySpot).map(s => ({
      ...s,
      avgRating: s.ratedTrips ? s.ratingSum / s.ratedTrips : null
    })).sort((a, b) => b.avgRating - a.avgRating || b.trips - a.trips).slice(0, 8);

    // ── All-lure performance (4+ star trips) ─────────────────────────────────
    const lureCounts = {},
      lureTop = {};
    for (const e of entries) {
      for (const l of e.lures || []) {
        const key = l.trim();
        if (!key) continue;
        lureCounts[key] = (lureCounts[key] || 0) + 1;
        if ((e.rating || 0) >= 4) lureTop[key] = (lureTop[key] || 0) + 1;
      }
    }
    const topLures = Object.entries(lureCounts).map(([lure, count]) => ({
      lure,
      count,
      topCount: lureTop[lure] || 0
    })).sort((a, b) => b.topCount - a.topCount || b.count - a.count).slice(0, 10);

    // ── Monthly trends ────────────────────────────────────────────────────────
    const monthlyMap = {};
    for (const e of entries) {
      var _e$date;
      const ym = (_e$date = e.date) === null || _e$date === void 0 ? void 0 : _e$date.slice(0, 7);
      if (!ym) continue;
      if (!monthlyMap[ym]) monthlyMap[ym] = {
        month: ym,
        fish: 0,
        trips: 0,
        trout: 0
      };
      monthlyMap[ym].trips++;
      monthlyMap[ym].fish += (e.catch || []).reduce((s, c) => s + (c.count || 0), 0);
      monthlyMap[ym].trout += (e.catch || []).filter(c => /trout/i.test(c.species || "")).reduce((s, c) => s + (c.count || 0), 0);
    }
    const monthlyData = Object.values(monthlyMap).sort((a, b) => a.month.localeCompare(b.month)).map(m => ({
      ...m,
      label: new Date(m.month + "-15").toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit"
      })
    }));
    return {
      totalTrips: entries.length,
      totalFish,
      personalBest,
      totalTrout,
      trophyCount,
      biggestTrout,
      sizeDistData,
      topTrophySpots,
      topTrophyLures,
      trophyCondTable,
      windDirData,
      waterTempDist,
      trophyTimedCatches,
      hourBuckets,
      solMajor,
      solMinor,
      solInactive,
      totalTimed,
      moonPhaseDist,
      speciesList,
      topSpots,
      topLures,
      monthlyData
    };
  }, [entries]);
  const subBtn = (id, label) => /*#__PURE__*/React.createElement("button", {
    onClick: () => setView(id),
    style: {
      padding: "6px 14px",
      borderRadius: 8,
      fontSize: 12,
      fontWeight: view === id ? 700 : 400,
      border: `1px solid ${view === id ? C.teal : C.border}`,
      background: view === id ? C.teal + "22" : "transparent",
      color: view === id ? C.teal : C.textSec,
      cursor: "pointer"
    }
  }, label);
  if (!entries.length) return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      textAlign: "center",
      padding: 40,
      fontSize: 14
    }
  }, "No journal entries yet. Log your first trip to unlock catch analytics."));
  if (!data) return null;
  const StarRow = ({
    val
  }) => /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.yellow,
      fontSize: 12
    }
  }, "★".repeat(Math.round(val || 0)), "☆".repeat(5 - Math.round(val || 0)));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: C.text,
      fontSize: 22,
      fontWeight: 800,
      margin: 0
    }
  }, "Catch Analytics"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: C.textSec,
      fontSize: 13,
      margin: "4px 0 0"
    }
  }, "Personal performance across ", data.totalTrips, " logged trip", data.totalTrips !== 1 ? "s" : "")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12
    }
  }, [{
    label: "Trips Logged",
    value: data.totalTrips,
    color: C.teal
  }, {
    label: "Total Fish",
    value: data.totalFish,
    color: C.green
  }, {
    label: "Trophy Trout 24\"+",
    value: data.trophyCount,
    color: C.yellow,
    note: `batches w/ 24"+ fish`
  }, {
    label: "All-Time Best",
    value: data.personalBest ? `${data.personalBest.biggest}"` : "—",
    color: C.orange,
    note: data.personalBest ? `${data.personalBest.species}` : ""
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label,
    style: {
      background: C.card,
      border: `1px solid ${s.color}33`,
      borderRadius: 12,
      padding: "16px 20px",
      minWidth: 150,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.06em"
    }
  }, s.label), /*#__PURE__*/React.createElement("div", {
    style: {
      color: s.color,
      fontSize: 32,
      fontWeight: 800,
      lineHeight: 1.1,
      marginTop: 4
    }
  }, s.value), s.note && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      marginTop: 2
    }
  }, s.note)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap"
    }
  }, subBtn("overview", "🎯 Trophy Trout"), subBtn("species", "🐟 Species"), subBtn("spots", "📍 Top Spots"), subBtn("lures", "🎣 Lures"), subBtn("trends", "📈 Trends")), view === "overview" && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 28
    }
  }, "\uD83C\uDFAF"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 800,
      fontSize: 17
    }
  }, "Speckled Trout \u2014 Trophy Tracker (24\"+)"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12
    }
  }, "Tracks catch batches where the biggest fish was 24\" or larger"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
      marginBottom: 20
    }
  }, [{
    label: "Total Trout",
    value: data.totalTrout,
    color: C.teal
  }, {
    label: "Trophy Batches (24\"+)",
    value: data.trophyCount,
    color: C.yellow
  }, {
    label: "Personal Best",
    value: data.biggestTrout ? `${data.biggestTrout.biggest}"` : "—",
    color: C.orange,
    note: (_data$biggestTrout = data.biggestTrout) === null || _data$biggestTrout === void 0 ? void 0 : _data$biggestTrout.spot
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label,
    style: {
      background: s.color + "11",
      border: `1px solid ${s.color}33`,
      borderRadius: 10,
      padding: "12px 16px",
      flex: 1,
      minWidth: 120
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      textTransform: "uppercase"
    }
  }, s.label), /*#__PURE__*/React.createElement("div", {
    style: {
      color: s.color,
      fontSize: 26,
      fontWeight: 800
    }
  }, s.value), s.note && /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10
    }
  }, s.note)))), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 8
    }
  }, "Size Distribution (biggest fish per batch)"), data.sizeDistData.some(b => b.count > 0) ? /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 160
  }, /*#__PURE__*/React.createElement(BarChart, {
    data: data.sizeDistData,
    margin: {
      top: 4,
      right: 4,
      left: -20,
      bottom: 4
    }
  }, /*#__PURE__*/React.createElement(XAxis, {
    dataKey: "label",
    tick: {
      fill: C.textSec,
      fontSize: 11
    }
  }), /*#__PURE__*/React.createElement(YAxis, {
    tick: {
      fill: C.textMut,
      fontSize: 10
    },
    allowDecimals: false
  }), /*#__PURE__*/React.createElement(Tooltip, {
    contentStyle: {
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      color: C.text,
      fontSize: 12
    },
    formatter: v => [v, "Batches"]
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "count",
    radius: [4, 4, 0, 0]
  }, data.sizeDistData.map((b, i) => /*#__PURE__*/React.createElement(Cell, {
    key: i,
    fill: b.color
  }))))) : /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 13,
      padding: "20px 0"
    }
  }, "No trout size data yet \u2014 add lengths when logging catches.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    style: {
      flex: 1,
      minWidth: 240
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 14,
      marginBottom: 12
    }
  }, "\uD83D\uDCCD Best Spots for 24\"+ Trout"), data.topTrophySpots.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, data.topTrophySpots.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.spot,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "6px 0",
      borderBottom: `1px solid ${C.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.yellow,
      fontWeight: 800,
      fontSize: 13,
      minWidth: 20
    }
  }, i + 1, "."), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.text,
      fontSize: 13
    }
  }, s.spot)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.yellow,
      fontWeight: 700,
      fontSize: 13
    }
  }, s.count, " trip", s.count > 1 ? "s" : "")))) : /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 12
    }
  }, "No 24\"+ trout logged yet.")), /*#__PURE__*/React.createElement(Card, {
    style: {
      flex: 1,
      minWidth: 240
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 14,
      marginBottom: 12
    }
  }, "\uD83C\uDFA3 Top Lures on Trophy Trips"), data.topTrophyLures.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, data.topTrophyLures.map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: l.lure,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "5px 0",
      borderBottom: `1px solid ${C.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.teal,
      fontWeight: 700,
      fontSize: 12,
      minWidth: 20
    }
  }, i + 1, "."), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.text,
      fontSize: 13
    }
  }, l.lure)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.teal,
      fontWeight: 600,
      fontSize: 12
    }
  }, l.count, "\xD7")))) : /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 12
    }
  }, "Log lures on trophy trips to see patterns."))), data.trophyCount > 0 && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 14,
      marginBottom: 4
    }
  }, "\uD83D\uDD50 Time of Day \u2014 24\"+ Trout Catches"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginBottom: 12
    }
  }, data.totalTimed > 0 ? `${data.totalTimed} timed 24"+ catch${data.totalTimed !== 1 ? "es" : ""} across your trophy trips` : "Add catch times when logging trips to unlock this analysis"), data.totalTimed > 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 130
  }, /*#__PURE__*/React.createElement(BarChart, {
    data: data.hourBuckets,
    margin: {
      top: 4,
      right: 4,
      left: -24,
      bottom: 4
    }
  }, /*#__PURE__*/React.createElement(XAxis, {
    dataKey: "label",
    tick: {
      fill: C.textSec,
      fontSize: 10
    }
  }), /*#__PURE__*/React.createElement(YAxis, {
    tick: {
      fill: C.textMut,
      fontSize: 9
    },
    allowDecimals: false
  }), /*#__PURE__*/React.createElement(Tooltip, {
    contentStyle: {
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      color: C.text,
      fontSize: 12
    },
    formatter: v => [v, "24\"+ catches"]
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "count",
    radius: [4, 4, 0, 0]
  }, data.hourBuckets.map((b, i) => /*#__PURE__*/React.createElement(Cell, {
    key: i,
    fill: b.peak ? C.yellow : b.count > 0 ? C.teal : C.border
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 10
    }
  }, "Solunar Period at Time of Catch"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap"
    }
  }, [{
    label: "★ Major Period",
    count: data.solMajor,
    color: C.yellow,
    desc: "Within a major solunar window"
  }, {
    label: "◦ Minor Period",
    count: data.solMinor,
    color: C.purple,
    desc: "Within a minor solunar window"
  }, {
    label: "Inactive",
    count: data.solInactive,
    color: C.textMut,
    desc: "Outside solunar windows"
  }].map(s => {
    const pct = data.totalTimed ? Math.round(s.count / data.totalTimed * 100) : 0;
    return /*#__PURE__*/React.createElement("div", {
      key: s.label,
      style: {
        flex: 1,
        minWidth: 110,
        background: s.color + "11",
        border: `1px solid ${s.color}33`,
        borderRadius: 8,
        padding: "10px 12px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: s.color,
        fontSize: 10,
        fontWeight: 700,
        textTransform: "uppercase",
        marginBottom: 2
      }
    }, s.label), /*#__PURE__*/React.createElement("div", {
      style: {
        color: s.color,
        fontSize: 28,
        fontWeight: 800,
        lineHeight: 1
      }
    }, s.count), /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 11,
        marginTop: 2
      }
    }, pct, "% of timed catches"), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 3,
        background: C.bg,
        borderRadius: 2,
        marginTop: 6,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${pct}%`,
        height: "100%",
        background: s.color,
        borderRadius: 2
      }
    })));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 4
    }
  }, "Moon Phase \u2014 Trophy Trout Caught"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11,
      marginBottom: 10
    }
  }, "\uD83C\uDF11 New & \uD83C\uDF15 Full moon = peak solunar power (highlighted)"), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 140
  }, /*#__PURE__*/React.createElement(BarChart, {
    data: data.moonPhaseDist,
    margin: {
      top: 4,
      right: 4,
      left: -24,
      bottom: 4
    }
  }, /*#__PURE__*/React.createElement(XAxis, {
    dataKey: "label",
    tick: {
      fill: C.textSec,
      fontSize: 15
    }
  }), /*#__PURE__*/React.createElement(YAxis, {
    tick: {
      fill: C.textMut,
      fontSize: 9
    },
    allowDecimals: false
  }), /*#__PURE__*/React.createElement(Tooltip, {
    contentStyle: {
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      color: C.text,
      fontSize: 12
    },
    labelStyle: {
      color: C.text
    },
    itemStyle: {
      color: C.text
    },
    formatter: (v, _n, props) => {
      var _props$payload;
      return [v, ((_props$payload = props.payload) === null || _props$payload === void 0 ? void 0 : _props$payload.name) || "Fish"];
    }
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "count",
    radius: [4, 4, 0, 0]
  }, data.moonPhaseDist.map((b, i) => /*#__PURE__*/React.createElement(Cell, {
    key: i,
    fill: b.power ? C.yellow : b.count > 0 ? C.teal : C.border
  }))))))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 12,
      padding: "8px 0"
    }
  }, "Log catch times on your trophy trout entries to see hourly and solunar patterns."), data.moonPhaseDist.some(b => b.count > 0) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 4
    }
  }, "Moon Phase \u2014 Trophy Trout Caught"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 11,
      marginBottom: 10
    }
  }, "\uD83C\uDF11 New & \uD83C\uDF15 Full moon = peak solunar power (highlighted)"), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 140
  }, /*#__PURE__*/React.createElement(BarChart, {
    data: data.moonPhaseDist,
    margin: {
      top: 4,
      right: 4,
      left: -24,
      bottom: 4
    }
  }, /*#__PURE__*/React.createElement(XAxis, {
    dataKey: "label",
    tick: {
      fill: C.textSec,
      fontSize: 15
    }
  }), /*#__PURE__*/React.createElement(YAxis, {
    tick: {
      fill: C.textMut,
      fontSize: 9
    },
    allowDecimals: false
  }), /*#__PURE__*/React.createElement(Tooltip, {
    contentStyle: {
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      color: C.text,
      fontSize: 12
    },
    labelStyle: {
      color: C.text
    },
    itemStyle: {
      color: C.text
    },
    formatter: (v, _n, props) => {
      var _props$payload2;
      return [v, ((_props$payload2 = props.payload) === null || _props$payload2 === void 0 ? void 0 : _props$payload2.name) || "Fish"];
    }
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "count",
    radius: [4, 4, 0, 0]
  }, data.moonPhaseDist.map((b, i) => /*#__PURE__*/React.createElement(Cell, {
    key: i,
    fill: b.power ? C.yellow : b.count > 0 ? C.teal : C.border
  })))))))), data.trophyCount > 0 && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 14,
      marginBottom: 4
    }
  }, "\u26A1 Trophy Trip Conditions Profile"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginBottom: 14
    }
  }, "Actual conditions on each 24\"+ trip \u2014 sorted by biggest fish. No averages."), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: "auto",
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      color: C.textMut,
      fontSize: 10,
      textTransform: "uppercase"
    }
  }, /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "left",
      padding: "4px 8px 8px 0",
      fontWeight: 600
    }
  }, "Date / Spot"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "right",
      padding: "4px 8px 8px",
      fontWeight: 600
    }
  }, "Best"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "right",
      padding: "4px 8px 8px",
      fontWeight: 600
    }
  }, "Wind"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "right",
      padding: "4px 8px 8px",
      fontWeight: 600
    }
  }, "Water Temp"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "right",
      padding: "4px 8px 8px",
      fontWeight: 600
    }
  }, "Baro"))), /*#__PURE__*/React.createElement("tbody", null, data.trophyCondTable.map((row, i) => {
    var _row$baro;
    return /*#__PURE__*/React.createElement("tr", {
      key: row.date + i,
      style: {
        borderTop: `1px solid ${C.border}`,
        background: i % 2 === 0 ? "transparent" : C.bg + "88"
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "8px 8px 8px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.text,
        fontWeight: 600
      }
    }, row.spot), /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 10
      }
    }, new Date(row.date + "T12:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    }))), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: "right",
        padding: "8px",
        color: C.yellow,
        fontWeight: 800,
        fontSize: 14
      }
    }, row.biggest ? `${row.biggest}"` : "—"), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: "right",
        padding: "8px",
        color: C.accent
      }
    }, row.windSpeed != null ? `${row.windSpeed.toFixed(0)} mph` : "—", row.windDir ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textMut,
        fontSize: 10,
        marginLeft: 4
      }
    }, row.windDir) : null), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: "right",
        padding: "8px"
      }
    }, row.waterTemp != null ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: row.waterTemp < 64 ? "#60a5fa" : row.waterTemp < 72 ? C.green : row.waterTemp < 78 ? C.yellow : C.orange,
        fontWeight: 600
      }
    }, row.waterTemp.toFixed(1), "\xB0F") : /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textMut
      }
    }, "\u2014")), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: "right",
        padding: "8px"
      }
    }, row.baroClass ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: row.baroClass.color,
        fontWeight: 600
      }
    }, (_row$baro = row.baro) === null || _row$baro === void 0 ? void 0 : _row$baro.toFixed(0), " ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 400
      }
    }, row.baroClass.label)) : /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textMut
      }
    }, "\u2014")));
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      flexWrap: "wrap"
    }
  }, data.windDirData.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 180
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 8
    }
  }, "Wind Direction on Trophy Trips"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 5
    }
  }, data.windDirData.map(w => {
    const maxCount = data.windDirData[0].count;
    const pct = maxCount ? w.count / maxCount * 100 : 0;
    // Color by direction — SE/E/S favorable for TX coast wading
    const isFav = /^(SE|E|ESE|ENE|S|SSE)$/.test(w.dir);
    const color = isFav ? C.green : /^(N|NNW|NW|NNE|NE)$/.test(w.dir) ? C.accent : C.teal;
    return /*#__PURE__*/React.createElement("div", {
      key: w.dir,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textSec,
        fontSize: 11,
        minWidth: 32,
        textAlign: "right"
      }
    }, w.dir), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 12,
        background: C.bg,
        borderRadius: 3,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${pct}%`,
        height: "100%",
        background: color,
        borderRadius: 3
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        color: color,
        fontWeight: 700,
        fontSize: 11,
        minWidth: 20
      }
    }, w.count));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 10,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.green
    }
  }, "\u25A0"), " SE/E/S favorable \xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.accent
    }
  }, "\u25A0"), " N/NW front")), data.waterTempDist.some(b => b.count > 0) && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 180
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 8
    }
  }, "Water Temp on Trophy Trips"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 5
    }
  }, data.waterTempDist.map(b => {
    const maxCount = Math.max(...data.waterTempDist.map(x => x.count), 1);
    return /*#__PURE__*/React.createElement("div", {
      key: b.label,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.textSec,
        fontSize: 10,
        minWidth: 54,
        textAlign: "right"
      }
    }, b.label), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 12,
        background: C.bg,
        borderRadius: 3,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${b.count / maxCount * 100}%`,
        height: "100%",
        background: b.color,
        borderRadius: 3
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        color: b.count > 0 ? b.color : C.textMut,
        fontWeight: b.count > 0 ? 700 : 400,
        fontSize: 11,
        minWidth: 16
      }
    }, b.count));
  })))))), view === "species" && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 15,
      marginBottom: 14
    }
  }, "Species Breakdown"), data.speciesList.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 80px 80px 80px 60px",
      gap: 8,
      padding: "6px 10px",
      color: C.textMut,
      fontSize: 10,
      textTransform: "uppercase",
      borderBottom: `1px solid ${C.border}`
    }
  }, /*#__PURE__*/React.createElement("div", null, "Species"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "Total"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "Best"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "Avg\""), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "Trips")), data.speciesList.map((s, i) => {
    const isTrout = /trout/i.test(s.species);
    return /*#__PURE__*/React.createElement("div", {
      key: s.species,
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 80px 80px 80px 60px",
        gap: 8,
        padding: "10px 10px",
        borderRadius: 8,
        alignItems: "center",
        background: isTrout ? C.teal + "0d" : i % 2 === 0 ? "transparent" : C.bg,
        border: isTrout ? `1px solid ${C.teal}33` : "1px solid transparent"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.text,
        fontWeight: isTrout ? 700 : 400,
        fontSize: 13
      }
    }, isTrout ? "🎯 " : "🐟 ", s.species), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        color: C.green,
        fontWeight: 700,
        fontSize: 14
      }
    }, s.count), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        color: C.orange,
        fontSize: 13
      }
    }, s.biggest ? `${s.biggest}"` : "—"), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        color: C.textSec,
        fontSize: 13
      }
    }, s.avgLength ? `${s.avgLength.toFixed(1)}"` : "—"), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        color: C.textMut,
        fontSize: 12
      }
    }, s.trips));
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 13
    }
  }, "No catch data yet.")), view === "spots" && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 15,
      marginBottom: 14
    }
  }, "Top Spots \u2014 Ranked by Rating"), data.topSpots.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 60px 70px 70px 70px",
      gap: 8,
      padding: "6px 10px",
      color: C.textMut,
      fontSize: 10,
      textTransform: "uppercase",
      borderBottom: `1px solid ${C.border}`
    }
  }, /*#__PURE__*/React.createElement("div", null, "Spot"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "Trips"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "Avg \u2605"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "Fish"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "Best Trout")), data.topSpots.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.spot,
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 60px 70px 70px 70px",
      gap: 8,
      padding: "10px 10px",
      borderRadius: 8,
      alignItems: "center",
      background: i % 2 === 0 ? "transparent" : C.bg
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textMut,
      fontSize: 11
    }
  }, "#", i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.text,
      fontSize: 13
    }
  }, s.spot)), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right",
      color: C.textSec,
      fontSize: 13
    }
  }, s.trips), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right",
      fontSize: 13
    }
  }, s.avgRating ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.yellow
    }
  }, s.avgRating.toFixed(1), "\u2605") : /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.textMut
    }
  }, "\u2014")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right",
      color: C.green,
      fontWeight: 600,
      fontSize: 13
    }
  }, s.totalFish || "—"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right",
      color: C.orange,
      fontSize: 13
    }
  }, s.biggestTrout ? `${s.biggestTrout}"` : "—")))) : /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 13
    }
  }, "No spot data yet.")), view === "lures" && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 15,
      marginBottom: 4
    }
  }, "Lure Performance"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginBottom: 14
    }
  }, "\"Top trips\" = 4\u2605+ rated entries. Sorted by how often a lure appears in your best trips."), data.topLures.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 80px 100px",
      gap: 8,
      padding: "6px 10px",
      color: C.textMut,
      fontSize: 10,
      textTransform: "uppercase",
      borderBottom: `1px solid ${C.border}`
    }
  }, /*#__PURE__*/React.createElement("div", null, "Lure"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "All Trips"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, "Top Trips (4\u2605+)")), data.topLures.map((l, i) => {
    const pct = l.count ? l.topCount / l.count : 0;
    return /*#__PURE__*/React.createElement("div", {
      key: l.lure,
      style: {
        padding: "10px 10px",
        borderRadius: 8,
        background: i % 2 === 0 ? "transparent" : C.bg
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 80px 100px",
        gap: 8,
        alignItems: "center",
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.text,
        fontSize: 13
      }
    }, l.lure), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: "right",
        color: C.textSec,
        fontSize: 13
      }
    }, l.count), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: "right",
        color: C.yellow,
        fontWeight: l.topCount > 0 ? 700 : 400,
        fontSize: 13
      }
    }, l.topCount > 0 ? `${l.topCount} (${(pct * 100).toFixed(0)}%)` : "—")), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 3,
        background: C.bg,
        borderRadius: 2,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${pct * 100}%`,
        height: "100%",
        background: pct > 0.5 ? C.green : pct > 0.25 ? C.yellow : C.teal,
        borderRadius: 2
      }
    })));
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 13
    }
  }, "Log lures on your trips to see performance data.")), view === "trends" && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 700,
      fontSize: 15,
      marginBottom: 14
    }
  }, "Monthly Catch Trends"), data.monthlyData.length >= 2 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textSec,
      fontSize: 12,
      marginBottom: 12
    }
  }, "Fish caught per month across all logged trips"), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 200
  }, /*#__PURE__*/React.createElement(BarChart, {
    data: data.monthlyData,
    margin: {
      top: 4,
      right: 4,
      left: -20,
      bottom: 4
    }
  }, /*#__PURE__*/React.createElement(XAxis, {
    dataKey: "label",
    tick: {
      fill: C.textSec,
      fontSize: 10
    }
  }), /*#__PURE__*/React.createElement(YAxis, {
    tick: {
      fill: C.textMut,
      fontSize: 10
    },
    allowDecimals: false
  }), /*#__PURE__*/React.createElement(Tooltip, {
    contentStyle: {
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      color: C.text,
      fontSize: 12
    },
    formatter: (v, n) => [v, n === "trout" ? "Speckled Trout" : "Total Fish"]
  }), /*#__PURE__*/React.createElement(Legend, {
    wrapperStyle: {
      color: C.textSec,
      fontSize: 11
    }
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "fish",
    name: "Total Fish",
    fill: C.teal,
    radius: [3, 3, 0, 0]
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "trout",
    name: "Trout",
    fill: C.yellow,
    radius: [3, 3, 0, 0]
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      color: C.textSec,
      fontSize: 11,
      textTransform: "uppercase",
      marginBottom: 8
    }
  }, "Trips per month"), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 80
  }, /*#__PURE__*/React.createElement(BarChart, {
    data: data.monthlyData,
    margin: {
      top: 2,
      right: 4,
      left: -20,
      bottom: 2
    }
  }, /*#__PURE__*/React.createElement(XAxis, {
    dataKey: "label",
    tick: {
      fill: C.textMut,
      fontSize: 9
    }
  }), /*#__PURE__*/React.createElement(YAxis, {
    tick: {
      fill: C.textMut,
      fontSize: 9
    },
    allowDecimals: false
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "trips",
    name: "Trips",
    fill: C.green,
    radius: [3, 3, 0, 0]
  })))) : /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 13,
      padding: "20px 0"
    }
  }, "Need at least 2 months of entries to show trends. Keep logging!")));
}
const NAV = [{
  id: "dashboard",
  label: "Dashboard",
  Icon: BarChart2
}, {
  id: "patterns",
  label: "Pattern Matcher",
  Icon: Search
}, {
  id: "forecast",
  label: "Forecast",
  Icon: CalendarDays
}, {
  id: "journal",
  label: "Journal",
  Icon: BookOpen
}, {
  id: "analytics",
  label: "Analytics",
  Icon: TrendingUp
}, {
  id: "settings",
  label: "Settings",
  Icon: Settings
}];
function BackupWidget({
  journalCount,
  sidebarOpen
}) {
  const [lastExp, setLastExp] = useState(loadLastExported);
  const [justSaved, setJustSaved] = useState(false);
  if (!journalCount || !sidebarOpen) return null;

  // Days since last export
  const daysSince = lastExp ? Math.floor((Date.now() - new Date(lastExp).getTime()) / 86400000) : null;
  const neverBacked = daysSince === null;
  const stale = daysSince !== null && daysSince > 7;
  const urgent = neverBacked || stale;
  const borderColor = urgent ? C.orange : C.green;
  const bg = urgent ? C.orange + "11" : C.green + "11";
  function doExport() {
    exportJournal().then(ok => {
      if (!ok) return;
      setLastExp(new Date().toISOString());
      setJustSaved(true);
      setTimeout(() => setJustSaved(false), 2500);
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      borderRadius: 8,
      border: `1px solid ${borderColor}44`,
      background: bg,
      padding: "8px 10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: urgent ? C.orange : C.green,
      fontSize: 10,
      fontWeight: 700,
      marginBottom: 4,
      display: "flex",
      alignItems: "center",
      gap: 5
    }
  }, urgent ? "⚠️" : "✅", " ", journalCount, " ", journalCount === 1 ? "entry" : "entries"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 9,
      marginBottom: 6,
      lineHeight: 1.4
    }
  }, neverBacked ? "Never backed up" : stale ? `Last backup ${daysSince}d ago` : `Backed up ${daysSince === 0 ? "today" : `${daysSince}d ago`}`), /*#__PURE__*/React.createElement("button", {
    onClick: doExport,
    style: {
      width: "100%",
      background: urgent ? C.orange + "22" : C.green + "22",
      border: `1px solid ${borderColor}55`,
      color: borderColor,
      borderRadius: 5,
      padding: "5px 0",
      fontSize: 10,
      fontWeight: 700,
      cursor: "pointer"
    }
  }, justSaved ? "✅ Saved!" : "💾 Export Backup"));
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
  const prefs = useMemo(loadPrefs, []);
  const [tab, setTab] = useState("dashboard");
  const [location, setLocation] = useState(LOCATION_MAP[prefs.locationId] || LOCATION_MAP["corpus-christi"]);
  const [journal, setJournal] = useState(loadJournal);
  const [weights, setWeights] = useState(prefs.weights || getBayPresetWeights(prefs.locationId || "corpus-christi"));
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isMobile = useIsMobile();
  function handleLocation(loc) {
    setLocation(loc);
    savePrefs({
      ...loadPrefs(),
      locationId: loc.id
    });
  }
  function handleWeights(w) {
    setWeights(w);
    savePrefs({
      ...loadPrefs(),
      weights: w
    });
  }
  function addEntry(e) {
    const u = [e, ...journal];
    setJournal(u);
    saveJournal(u);
  }
  function editEntry(e) {
    const u = journal.map(j => j.id === e.id ? e : j);
    setJournal(u);
    saveJournal(u);
  }
  function deleteEntry(id) {
    const u = journal.filter(j => j.id !== id);
    setJournal(u);
    saveJournal(u);
  }

  // ── Mobile layout ────────────────────────────────────────────────────────────
  if (isMobile) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: "100vh",
        background: C.bg,
        fontFamily: "'Segoe UI',system-ui,sans-serif",
        color: C.text,
        display: "flex",
        flexDirection: "column"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#07101f",
        borderBottom: `1px solid ${C.border}`,
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
        paddingTop: "calc(env(safe-area-inset-top) + 10px)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Fish, {
      size: 20,
      style: {
        color: C.teal
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.text,
        fontWeight: 800,
        fontSize: 14,
        lineHeight: 1
      }
    }, "TX Coastal"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 9,
        textTransform: "uppercase",
        letterSpacing: "0.07em"
      }
    }, "Fishing Intel"))), location && /*#__PURE__*/React.createElement("div", {
      style: {
        background: C.accent + "18",
        border: `1px solid ${C.accent}33`,
        borderRadius: 8,
        padding: "4px 10px",
        textAlign: "right"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.textMut,
        fontSize: 8,
        textTransform: "uppercase"
      }
    }, "Bay"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.accent,
        fontSize: 11,
        fontWeight: 700
      }
    }, location.shortName))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        overflowY: "auto",
        padding: "14px 12px 90px 12px",
        WebkitOverflowScrolling: "touch"
      }
    }, tab === "dashboard" && /*#__PURE__*/React.createElement(Dashboard, {
      location: location
    }), tab === "patterns" && /*#__PURE__*/React.createElement(PatternMatcher, {
      location: location,
      journalEntries: journal,
      weights: weights,
      setWeights: handleWeights
    }), tab === "forecast" && /*#__PURE__*/React.createElement(ForecastTab, {
      location: location,
      journalEntries: journal,
      weights: weights
    }), tab === "journal" && /*#__PURE__*/React.createElement(Journal, {
      entries: journal,
      onAdd: addEntry,
      onEdit: editEntry,
      onDelete: deleteEntry
    }), tab === "analytics" && /*#__PURE__*/React.createElement(CatchAnalytics, {
      entries: journal
    }), tab === "settings" && /*#__PURE__*/React.createElement(SettingsPanel, {
      location: location,
      setLocation: handleLocation,
      onRecover: entries => {
        setJournal(entries);
        saveJournal(entries);
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "#07101f",
        borderTop: `1px solid ${C.border}`,
        display: "flex",
        paddingBottom: "env(safe-area-inset-bottom)",
        zIndex: 1000
      }
    }, NAV.map(({
      id,
      label,
      Icon
    }) => {
      const a = tab === id;
      return /*#__PURE__*/React.createElement("button", {
        key: id,
        onClick: () => setTab(id),
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "8px 2px",
          background: "none",
          border: "none",
          cursor: "pointer",
          gap: 3,
          WebkitTapHighlightColor: "transparent",
          minHeight: 56
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        size: 22,
        style: {
          color: a ? C.teal : C.textSec
        }
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 9,
          color: a ? C.teal : C.textSec,
          fontWeight: a ? 700 : 400,
          lineHeight: 1
        }
      }, label));
    })));
  }

  // ── Desktop layout (unchanged) ───────────────────────────────────────────────
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: C.bg,
      display: "flex",
      fontFamily: "'Segoe UI',system-ui,sans-serif",
      color: C.text
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: sidebarOpen ? 220 : 60,
      background: "#07101f",
      borderRight: `1px solid ${C.border}`,
      display: "flex",
      flexDirection: "column",
      padding: sidebarOpen ? "20px 12px" : "20px 8px",
      transition: "width 0.2s",
      flexShrink: 0,
      gap: 4,
      position: "sticky",
      top: 0,
      height: "100vh",
      overflowY: "auto",
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 20,
      cursor: "pointer",
      padding: "4px 4px"
    },
    onClick: () => setSidebarOpen(!sidebarOpen)
  }, /*#__PURE__*/React.createElement(Fish, {
    size: 24,
    style: {
      color: C.teal,
      flexShrink: 0
    }
  }), sidebarOpen && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.text,
      fontWeight: 800,
      fontSize: 14,
      lineHeight: 1
    }
  }, "TX Coastal"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 9,
      textTransform: "uppercase",
      letterSpacing: "0.07em"
    }
  }, "Fishing Intel"))), sidebarOpen && location && /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.accent + "11",
      border: `1px solid ${C.accent}22`,
      borderRadius: 8,
      padding: "8px 10px",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.textMut,
      fontSize: 9,
      textTransform: "uppercase"
    }
  }, "Active"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: C.accent,
      fontSize: 12,
      fontWeight: 700,
      marginTop: 1
    }
  }, location.shortName)), NAV.map(({
    id,
    label,
    Icon
  }) => {
    const a = tab === id;
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      onClick: () => setTab(id),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: a ? C.teal + "22" : "none",
        border: `1px solid ${a ? C.teal + "55" : "transparent"}`,
        borderRadius: 8,
        padding: sidebarOpen ? "10px 12px" : "10px",
        cursor: "pointer",
        width: "100%",
        justifyContent: sidebarOpen ? "flex-start" : "center",
        marginBottom: 2
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      size: 18,
      style: {
        color: a ? C.teal : C.textSec,
        flexShrink: 0
      }
    }), sidebarOpen && /*#__PURE__*/React.createElement("span", {
      style: {
        color: a ? C.teal : C.textSec,
        fontSize: 14,
        fontWeight: a ? 700 : 400
      }
    }, label));
  }), /*#__PURE__*/React.createElement(BackupWidget, {
    journalCount: journal.length,
    sidebarOpen: sidebarOpen
  }), sidebarOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      paddingTop: 12,
      color: C.textMut,
      fontSize: 9,
      textAlign: "center"
    }
  }, "NOAA \xB7 Open-Meteo \xB7 USGS")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: 28,
      overflowY: "auto",
      maxHeight: "100vh"
    }
  }, tab === "dashboard" && /*#__PURE__*/React.createElement(Dashboard, {
    location: location
  }), tab === "patterns" && /*#__PURE__*/React.createElement(PatternMatcher, {
    location: location,
    journalEntries: journal,
    weights: weights,
    setWeights: handleWeights
  }), tab === "forecast" && /*#__PURE__*/React.createElement(ForecastTab, {
    location: location,
    journalEntries: journal,
    weights: weights
  }), tab === "journal" && /*#__PURE__*/React.createElement(Journal, {
    entries: journal,
    onAdd: addEntry,
    onEdit: editEntry,
    onDelete: deleteEntry
  }), tab === "analytics" && /*#__PURE__*/React.createElement(CatchAnalytics, {
    entries: journal
  }), tab === "settings" && /*#__PURE__*/React.createElement(SettingsPanel, {
    location: location,
    setLocation: handleLocation,
    onRecover: entries => {
      setJournal(entries);
      saveJournal(entries);
    }
  })));
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App, null));
