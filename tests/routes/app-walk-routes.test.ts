import { it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { content, type Route } from './harness';
import { routes } from './economy-shape.test';
const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] };
const hardLine: Route = {
  picks: { ...stand, 'p1-blue-room': [/make it public/i], 'p2-kesht': [/arrest all three/i], 'term-cartel-truce': [/here is the government's line/i, /move now/i],
    'term-cartel-war': [/send the army/i], 'party-nf-solano': [/you'll have my answer/i, /i'll be plain/i], 'power-pryce-return': [/not on the agenda of your congress/i] },
};
const early: Route = { strike: 'refuse', budget: { first: { defense: 'cut', health: 'cut', education: 'cut' } }, picks: { ...stand, 'p1-defense-jaguars': [/disband them/i], 'p1-justice-briefing': [/receive her myself/i] } };
// Writes the five routes of full-term.test.ts as data for the in-app walker (tools/app-walk/walk.js), which replays
// them through the running game. Run with WALK_ROUTES=1 after changing a route; skipped otherwise.
it.runIf(process.env.WALK_ROUTES)('writes tools/app-walk/routes.json', () => {
  const OP: any = { state: ['a state company runs it', 'not today'], mixed: ['a partnership with a private operator', 'not today'], private: ['a concession to a private operator'], foreign: ['a concession to the foreign partner', 'a concession to a private operator'] };
  const out: any = {};
  for (const [name, r0] of Object.entries({ quiet: routes.quiet!(), market: routes.market!(), state: routes.state!(), hard: hardLine, early })) {
    const r: any = r0;
    const picks: any = {};
    for (const [k, v] of Object.entries(r.picks ?? {})) picks[k] = (v as RegExp[]).map(x => x.source);
    for (const scene of content.scenes) { const a = /^term-award-(1|2)-\d+$/.exec(scene.id); if (a) picks[scene.id] = [...(picks[scene.id] ?? []), ...OP[r.control?.['project' + a[1]] ?? 'mixed']]; }
    if (r.budget?.mid && !picks['term-midterm-allocation']) picks['term-midterm-allocation'] = ['open the allocation'];
    if (r.strike && !picks['p3-marco']) picks['p3-marco'] = ["here's what i can do now", r.strike === 'avert' ? 'temporary housing' : "what's in the budget"];
    out[name] = { picks, skip: r.skip ?? [], first: r.first ?? [], deals: r.deals ?? {}, budget: r.budget ?? {}, debt: r.debt ?? null };
  }
  writeFileSync('tools/app-walk/routes.json', JSON.stringify(out, null, 1));
});
