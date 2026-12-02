import { it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { runRoute, type Route } from './harness';
import { routes } from './economy-shape.test';
const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] };
const hardLine: Route = {
  picks: { ...stand, 'p1-blue-room': [/make it public/i], 'p2-kesht': [/arrest all three/i], 'term-cartel-truce': [/here is the government's line/i, /move now/i],
    'term-cartel-war': [/send the army/i], 'party-nf-solano': [/you'll have my answer/i, /i'll be plain/i], 'power-pryce-return': [/not on the agenda of your congress/i] },
};
// Stops per turn on five routes that open everything: the before/after table of docs/story/arcs/_REVISION.md.
// Run with STOPS=<output file>; skipped otherwise. A star marks a required scene; the number is the choices made.
it.runIf(process.env.STOPS)('prints the scenes played per turn', () => {
  const out: string[] = [];
  const all: Record<string, Record<string, string[]>> = {};
  for (const [name, r] of Object.entries({ quiet: routes.quiet!(), market: routes.market!(), state: routes.state!(), middle: routes.middle!(), hard: hardLine })) {
    // open everything: no skips
    const route = { ...r, skip: [] };
    const req = new Map<string, boolean>();
    const t = runRoute({ ...route, setup: g => { const c = g.completeScene.bind(g); g.completeScene = (id: string, n?: string) => { const sc = g.scene(id); if (sc) req.set(id, g.isRequired(sc)); return c(id, n); }; } });
    const per: Record<string, string[]> = {};
    for (const s of t.steps) if (s.scene !== '(end of turn)') (per[s.at] ??= []).push(s.scene + (req.get(s.scene) ? '*' : '') + `(${s.choices.length})`);
    all[name] = per;
    out.push(`## ${name}: ${t.game.state.flags.term_ending} ${t.game.state.flags.election_winner ?? ''}`);
    for (const [at, list] of Object.entries(per)) out.push(`${at} [${list.length}, req ${list.filter(x => x.includes('*')).length}] ${list.join(' ')}`);
  }
  writeFileSync(process.env.STOPS!, out.join('\n'));
});
