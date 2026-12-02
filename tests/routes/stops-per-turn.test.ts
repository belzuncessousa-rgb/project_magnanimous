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
    for (const s of t.steps) if (s.scene !== '(end of turn)') {
      const list = (per[s.at] ??= []);
      const label = s.scene + (req.get(s.scene) ? '*' : '') + `(${s.choices.length})`;
      // a scene played inside another scene's meeting is no stop of its own
      if (s.after && list.length) list[list.length - 1] += ' + ' + label; else list.push(label);
    }
    all[name] = per;
    const scenes = Object.values(per).reduce((n, list) => n + list.reduce((m, x) => m + x.split(' + ').length, 0), 0);
    out.push(`## ${name}: ${t.game.state.flags.term_ending} ${t.game.state.flags.election_winner ?? ''}, ${Object.values(per).reduce((n, list) => n + list.length, 0)} stops, ${scenes} scenes, ${t.steps.reduce((n, s) => n + s.choices.length, 0)} choices made`);
    for (const [at, list] of Object.entries(per)) out.push(`${at} [${list.length} stops, required ${list.filter(x => x.split(' + ')[0]!.includes('*')).length}] ${list.join(' | ')}`);
  }
  writeFileSync(process.env.STOPS!, out.join('\n'));
});
