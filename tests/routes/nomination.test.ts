import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';
import type { Game } from '../../src/game/game';

const districts = { public: /restore district funds/i, private: /leave the requests with the benches/i, national: /keep the money in the national programme/i };

/** Set a party's loyalty for the nomination by moving its base (loyalty is recomputed each turn). */
function atNomination(target: Partial<Record<'pm' | 'cv' | 'cp', number>>): Route['setup'] {
  return (g: Game) => {
    const end = g.endTurn.bind(g);
    g.endTurn = () => {
      const result = end();
      if (g.state.chapter === 8 && g.state.turn === 1) for (const [id, v] of Object.entries(target)) {
        const a = g.state.actors[id]!;
        a.base.loyalty += v! - a.loyalty;
        a.loyalty = v!;
      }
      return result;
    };
  };
}

function nominate(name: string, route: Route) {
  const result = runRoute({ watch: [/nomination|candidate|retired|term_ending|election_winner/], until: 8.3, ...route });
  if (process.env.TRACE) console.log(`\n### ${name}\n\n${formatTrace(result, s => /nomination|election|epilogue|campaign$/.test(s.scene))}\n`);
  return result;
}

describe('Nomination: natural opinions at 8.1', () => {
  it('by district settlement and veto clause', () => {
    const rows: string[] = [];
    for (const [d, re] of Object.entries(districts))
      for (const veto of [false, true]) {
        const opinions: string[] = [];
        runRoute({
          until: 8.1,
          picks: { 'term-budget-bargain': [re], 'term-pec-draft': veto ? [/take up presidential powers/i, /veto on separable lines/i, /file this draft/i] : [] },
          setup: g => { const end = g.endTurn.bind(g); g.endTurn = () => { if (g.state.chapter === 7 && g.state.turn === 3) opinions.push(['pm', 'cv', 'cp'].map(id => `${id} ${Math.round(g.state.actors[id]!.loyalty * 10) / 10}`).join(', ')); return end(); }; },
        });
        rows.push(`| ${d} | ${veto ? 'line-item veto' : '—'} | ${opinions.join('')} |`);
      }
    if (process.env.TRACE) console.log('| Districts | PEC veto | Opinion at 7.3 (PM ≥ −4, CV ≥ 3/4, CP ≥ 4/5) |\n|---|---|---|\n' + rows.join('\n'));
    expect(rows).toHaveLength(6);
  });
});

describe('Nomination: eligible fallbacks', () => {
  it('PM approves: candidate pm', () => {
    const { game } = nominate('N1 PM approves', { setup: atNomination({ pm: 0 }), picks: { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] } });
    expect(game.state.flags.candidate).toBe('pm');
  });

  it('PM refuses, CV invited (national districts) and approves: candidate cv', () => {
    const { game, steps } = nominate('N2 PM refuses → CV', {
      setup: atNomination({ pm: -6, cv: 5 }),
      picks: { 'term-budget-bargain': [districts.national], 'term-nomination': [/seek the popular movement/i, /communist vanguard's invitation/i, /file the communist vanguard/i] },
    });
    expect(steps.find(s => s.scene === 'term-nomination')?.choices.join()).toMatch(/communist vanguard/i);
    expect(game.state.flags.candidate).toBe('cv');
  });

  it('PM refuses, CP invited (private districts) and approves: candidate cp, two-way field', () => {
    const { game } = nominate('N3 PM refuses → CP', {
      setup: atNomination({ pm: -6, cp: 6 }),
      picks: { 'term-budget-bargain': [districts.private], 'term-nomination': [/seek the popular movement/i, /capital party's invitation/i, /file the capital party/i] },
    });
    expect(game.state.flags.candidate).toBe('cp');
  });

  it('CV invites but its selection refuses (opinion 3), then PM approves', () => {
    const { game } = nominate('N4 CV refuses → PM', {
      setup: atNomination({ pm: 0, cv: 3 }),
      picks: { 'term-budget-bargain': [districts.national], 'term-nomination': [/communist vanguard invitation/i, /ask the popular movement/i, /file the popular movement/i] },
    });
    expect(game.state.flags.candidate).toBe('pm');
  });

  it('every party refuses: only the deadline remains, Lara retires', () => {
    const { game, steps } = nominate('N5 all refuse', {
      setup: atNomination({ pm: -6, cv: 0, cp: 0 }),
      picks: { 'term-nomination': [/seek the popular movement/i, /let the filing deadline pass/i] },
    });
    expect(steps.find(s => s.scene === 'term-nomination')?.choices.join()).not.toMatch(/file the/i);
    expect(game.state.flags.retired).toBe(true);
    expect(game.state.flags.candidate).toBeUndefined();
  });
});
