// Turns the single-file app (AppCode.jsx, or AppCode.compiled.js until the
// .jsx arrives) into src/App.jsx for Vite.
//
//   node scripts/port.mjs            → uses ../AppCode.jsx if present, else ../AppCode.compiled.js
//   node scripts/port.mjs path/to/file
//
// What it changes (nothing else is touched):
//   1. `const {...} = React;` / `= Recharts;` globals  →  ES imports
//   2. getSolunarTimes / getSolunarPeriodAtTime /
//      getSolunarMajorHours                           →  imported from ./solunar.js (real moon times)
//      TideSolunarCard (Forecast tab)                 →  imported from ./TideSolunarCard.jsx
//   3. Tells solunar.js which bay is selected, and pre-saves its tides for offline
//   4. ReactDOM.createRoot(...) at the bottom          →  `export default App` (main.jsx mounts it)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..", "..");
const src =
  process.argv[2] ||
  [path.join(root, "AppCode.jsx"), path.join(root, "AppCode.compiled.js")].find((p) => fs.existsSync(p));
if (!src) throw new Error("No AppCode.jsx or AppCode.compiled.js found");

let code = fs.readFileSync(src, "utf8");
const must = (cond, what) => {
  if (!cond) throw new Error(`port: could not find ${what} in ${path.basename(src)}`);
};

// 1. Globals → imports
code = code.replace(/^\s*["']use strict["'];?\s*\n/, "");
const reactImp = code.match(/const\s*\{([^}]*)\}\s*=\s*React;/);
must(reactImp, "`const {...} = React;`");
code = code.replace(reactImp[0], `import React, {${reactImp[1]}} from "react";`);
code = code.replace(/const\s*\{([^}]*)\}\s*=\s*Recharts;/, (_, names) => `import {${names}} from "recharts";`);
code = code.replace(/const\s*\{([^}]*)\}\s*=\s*ReactDOM;\s*\n/, "");

// 2. Remove the old solunar estimators (brace-matched)
function removeFunction(name) {
  const start = code.search(new RegExp(`function\\s+${name}\\s*\\(`));
  must(start >= 0, `function ${name}`);
  let i = code.indexOf("{", code.indexOf(")", start));
  let depth = 0;
  for (; i < code.length; i++) {
    if (code[i] === "{") depth++;
    else if (code[i] === "}" && --depth === 0) break;
  }
  code = code.slice(0, start) + `/* ${name}: now in src/solunar.js */` + code.slice(i + 1);
}
removeFunction("getSolunarTimes");
removeFunction("getSolunarPeriodAtTime");
removeFunction("getSolunarMajorHours"); // Prime Windows calendar uses real transits too
code =
  `import { getSolunarTimes, getSolunarPeriodAtTime, getSolunarMajorHours, setSolunarLocation } from "./solunar.js";\n` +
  `import TideSolunarCard, { prefetchTides } from "./TideSolunarCard.jsx";\n` + code;

// 3. Keep solunar.js pointed at the selected bay
const locLine = code.match(/^(\s*)const \[location, *setLocation\] *= *useState\([^\n]*\n/m);
must(locLine, "`const [location, setLocation] = useState(...)` in App");
code = code.replace(locLine[0], `${locLine[0]}${locLine[1]}setSolunarLocation(location.lat, location.lon);\n${locLine[1]}prefetchTides(location.noaa); // save tides for offline even if Forecast is never opened\n`);

// 4. Mounting moves to main.jsx
code = code.replace(/^const root = ReactDOM\.createRoot\([^\n]*\n/m, "");
code = code.replace(/^root\.render\([^\n]*\n?/m, "");
code = code.replace(/^ReactDOM\.createRoot\([^\n]*\n?/m, "");
must(!/ReactDOM\./.test(code), "no leftover ReactDOM usage (check the bottom of the file)");
code += `\nexport default App;\n`;

fs.writeFileSync(path.join(here, "..", "src", "App.jsx"), code);
console.log(`port: ${path.basename(src)} → src/App.jsx (${code.length.toLocaleString()} chars)`);
