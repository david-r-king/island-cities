"use strict";
/* island-cities.ts
   - cities[] and type City are provided globally by citiesf25.ts via <script src="./citiesf25.js">
   - No import/export. Open DevTools → Console to see the outputs.
*/
/** case-insensitive substring matcher for "kai" (matches Kailua, Kailua Kona, Kaunakakai, …) */
const KAI_RE = /kai/i;
/** Total population of cities containing "kai", grouped by island (case-insensitive).
 *  - Missing island values are grouped under "Unknown".
 *  - No loops; uses filter + reduce.
 */
const populationCitiesKai = (list = cities) => list
    .filter((c) => KAI_RE.test(c.name))
    .reduce((acc, c) => {
    var _a, _b;
    const raw = ((_a = c.island) !== null && _a !== void 0 ? _a : 'Unknown').trim();
    const key = raw ? raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase() : 'Unknown';
    acc[key] = ((_b = acc[key]) !== null && _b !== void 0 ? _b : 0) + c.population;
    return acc;
}, {});
/** True if any city name contains "kai" (uses populationCitiesKai to stay DRY). */
const hasKai = (list) => Object.keys(populationCitiesKai(list)).length > 0;
/* ---------------- Console output (grader checks the browser console) ---------------- */
// eslint-disable-next-line no-console
console.log('[T1] hasKai(all cities):', hasKai(cities)); // expect: true
// eslint-disable-next-line no-console
console.log('[T2] populationCitiesKai(all):', populationCitiesKai(cities));
// eslint-disable-next-line no-console
console.log('[T3] total population w/ "kai":', Object.values(populationCitiesKai(cities)).reduce((sum, n) => sum + n, 0));
// Edge: first 5 cities (none contains "kai") → expect {}
// eslint-disable-next-line no-console
console.log('[Edge] first five only:', populationCitiesKai(cities.slice(0, 5)));
// Edge: example island filter (Oahu) to show partial totals
// eslint-disable-next-line no-console
console.log('[Edge] Oahu only:', populationCitiesKai(cities.filter((c) => { var _a; return ((_a = c.island) !== null && _a !== void 0 ? _a : '').toLowerCase() === 'oahu'; })));
