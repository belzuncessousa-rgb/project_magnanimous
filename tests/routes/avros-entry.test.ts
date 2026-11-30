import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';

// Natural entry to the Avros inquiry: crisis_avros (needs the anti-corruption department) and corruption >= 3 open
// term-case. Matrix: anti-corruption mandate × investigative leads (envelope, Corvel) × corrupt choices made.
const corrupt: Record<0 | 1 | 2 | 3, Record<string, RegExp[]>> = {
  0: {},
  1: { 'p1-avros-bench': [/they come back\. quietly/i] },
  2: { 'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i] },
  3: {
    'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i],
    'p3-project-incident': [/hear what happened/i, /come to an arrangement locally/i, /keep it quiet/i],
  },
};

interface Row { route: string; fired: boolean; firedAt: string; meter: number; corruption: number; caseOpened: boolean; ending: unknown }

function avrosRoute(mandate: boolean, leads: boolean, level: keyof typeof corrupt, deal: boolean): Route {
  return {
    skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
    first: ['term-mandate-justice', 'p1-justice-briefing', 'p1-treasury-briefing', 'p3-crisis-avros', 'term-case'],
    // R1: the anti-corruption department needs an increased Justice total; without the FC deal the room for it is
    // bought with the clean concession
    deals: deal ? { term_budget: { opp: 'medium-fc' } } : mandate ? { term_budget: { opp: 'medium-ipi' } } : {},
    budget: mandate ? { first: { justice: 'regular' } } : undefined,
    picks: {
      'p1-great-project': [/national railway/i],
      'term-mandate-justice': mandate ? [/staff the anti-corruption department/i] : [/keep the current instructions/i],
      'p1-justice-briefing': leads ? [/open it/i] : [/keep it closed/i],
      'p1-treasury-briefing': leads ? [/send it to renata salgado/i] : [],
      'term-case': [/submit the authorized records/i],
      'term-hearing': [/answer the evidence/i],
      'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
      ...corrupt[level],
    },
  };
}

describe('Avros inquiry: natural entry', () => {
  it('matrix', () => {
    const rows: Row[] = [];
    for (const mandate of [false, true])
      for (const leads of [false, true])
        for (const level of [0, 1, 2, 3] as const)
          for (const deal of [false, true]) {
            let firedAt = '—';
            const route = avrosRoute(mandate, leads, level, deal);
            const { game, played } = runRoute({ ...route, setup: g => { const end = g.endTurn.bind(g); g.endTurn = () => { const r = end(); if (firedAt === '—' && g.state.flags.crisis_avros) firedAt = `${g.state.chapter}.${g.state.turn}`; return r; }; } });
            const f = game.state.flags;
            rows.push({
              route: `${mandate ? 'mandate' : 'no mandate'} / ${leads ? 'leads followed' : 'leads closed'} / corrupt ${level}${deal ? ' + FC deal' : ''}`,
              fired: !!f.crisis_avros, firedAt, meter: Math.round((game.state.crisis.avros?.meter ?? 0) * 10) / 10,
              corruption: Number(f.corruption ?? 0), caseOpened: played.includes('term-case'), ending: f.term_ending,
            });
          }
    if (process.env.TRACE) {
      console.log('| Route | Avros fired (at) | meter (9) | corruption | case opened | ending |\n|---|---|---|---|---|---|');
      for (const r of rows) console.log(`| ${r.route} | ${r.fired ? `yes (${r.firedAt})` : '—'} | ${r.meter} | ${r.corruption} | ${r.caseOpened ? 'yes' : '—'} | ${r.ending ?? '—'} |`);
      console.log(`\nrows ${rows.length}; fired ${rows.filter(r => r.fired).length}; case opened ${rows.filter(r => r.caseOpened).length}`);
    }
    // without the anti-corruption department the crisis cannot run at all
    expect(rows.filter(r => r.route.startsWith('no mandate')).every(r => !r.fired)).toBe(true);
  });
});
