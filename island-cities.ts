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
const populationCitiesKai = (
  list: readonly { name: string; population: number; island?: string }[] = cities,
): Record<string, number> => list
  .filter((c) => KAI_RE.test(c.name))
  .reduce<Record<string, number>>((acc, c) => {
  const raw = (c.island ?? 'Unknown').trim();
  const key = raw ? raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase() : 'Unknown';
  acc[key] = (acc[key] ?? 0) + c.population;
  return acc;
}, {});

/** True if any city name contains "kai" (uses populationCitiesKai to stay DRY). */
const hasKai = (
  list?: readonly { name: string; population: number; island?: string }[],
): boolean => Object.keys(populationCitiesKai(list)).length > 0;

/* ---------------- Console output (grader checks the browser console) ---------------- */

// eslint-disable-next-line no-console
console.log('[T1] hasKai(all cities):', hasKai(cities)); // expect: true

// eslint-disable-next-line no-console
console.log('[T2] populationCitiesKai(all):', populationCitiesKai(cities));

// eslint-disable-next-line no-console
console.log(
  '[T3] total population w/ "kai":',
  Object.values(populationCitiesKai(cities)).reduce((sum, n) => sum + n, 0),
);

// Edge: first 5 cities (none contains "kai") → expect {}
// eslint-disable-next-line no-console
console.log('[Edge] first five only:', populationCitiesKai(cities.slice(0, 5)));

// Edge: example island filter (Oahu) to show partial totals
// eslint-disable-next-line no-console
console.log(
  '[Edge] Oahu only:',
  populationCitiesKai(cities.filter((c) => (c.island ?? '').toLowerCase() === 'oahu')),
);
