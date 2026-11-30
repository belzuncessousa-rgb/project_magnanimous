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
  it('lets Lara turn to an earned Capital Party invitation after her own bench refuses', () => {
    const { game, steps } = nominate('Avros delegates refuse → Capital Party', {
      // the clause table (mechanics-pec R3): retention with the line-item veto no longer passes on its own. Personal
      // appeals to the President's own bench and to the Capital Party carry it
      deals: { term_budget: { opp: 'medium-fc' }, term_pec: { pm: 'appeal', cp: 'appeal' } },
      // R1: the anti-corruption department needs an increased Justice total. It is paid for by reducing two other
      // departments, so the mine award at 3.3 still fits (a player cannot fund everything)
      budget: { first: { justice: 'regular', defense: 'cut', chief_of_staff: 'cut' } },
      hear: /district delegates voted against/i,
      picks: {
        'term-budget-bargain': [districts.private],
        'p1-justice-briefing': [/open it/i],
        'p1-great-project': [/rare earths/i],
        'p2-contractor': [/the national consortium/i],
        'term-award-1-1': [/cleared yard/i],
        'term-mandate-justice': [/staff the anti-corruption department/i],
        'p3-crisis-avros': [/here is the government's position/i, /vote to lift his immunity/i],
        'institution-accountant': [/refer the records/i],
        'term-pec-draft': [
          /keep the current distribution/i, /take up local powers/i, /retain more receipts/i,
          /take up presidential powers/i, /veto on separable lines/i, /file this draft/i,
        ],
        'term-pec-vote': [/call the vote/i],
        'term-nomination': [/seek the popular movement/i, /take up the capital party/i, /file the capital party/i],
      },
    });
    expect(steps.find(step => step.scene === 'term-nomination')?.heard.join()).toMatch(/district delegates voted against/i);
    expect(game.state.flags.candidate).toBe('cp');
  });

  it('earns the Capital Party nomination through enacted fiscal and veto terms', () => {
    const { game } = nominate('Capital Party governing record', {
      // the clause table (mechanics-pec R3): the OPP and the PM lean against this text, so it needs two appeals
      deals: { term_pec: { pm: 'appeal', cp: 'appeal' } },
      picks: {
        'term-budget-bargain': [districts.private],
        'term-pec-draft': [
          /keep the current distribution/i, /take up local powers/i, /retain more receipts/i,
          /take up presidential powers/i, /veto on separable lines/i, /file this draft/i,
        ],
        'term-pec-vote': [/call the vote/i],
        'term-nomination': [/accept the capital party invitation/i, /file the capital party/i],
      },
    });
    expect(game.state.flags['vote.term_pec']).toBe('passed');
    expect(game.state.flags.cp_nomination_platform).toBe(true);
    expect(game.state.flags.candidate).toBe('cp');
  });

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

describe('Nomination: natural fallback rate across varied routes', () => {
  it('PM / CV / CP opinions at 7.3 and which fallbacks the scene would offer', async () => {
    const { investmentRoute, tekokuRoute } = await import('./builders');
    const routes: [string, Route][] = [];
    for (const [p1, p2] of [['rail', 'mine'], ['mine', 'none'], ['sanitation', 'rail']] as const)
      for (const [d, re] of Object.entries(districts))
        routes.push([`invest ${p1}→${p2}, ${d} districts`, investmentRoute(p1, 'sign', p2, 'sign', { picks: { 'term-budget-bargain': [re] } })]);
    for (const rep of ['equal', 'population', 'independent'] as const)
      for (const vote of ['call', 'lessaOppose', 'stand'] as const) routes.push([`tekoku ${rep}/${vote}`, tekokuRoute(rep, false, vote, {})]);
    for (const port of [/let the opp nominate/i, /no political appointments/i])
      for (const tax of [/higher taxes on high incomes/i, /lower and simpler taxes/i])
        routes.push([`port ${port.source.slice(0, 12)}, tax ${tax.source.slice(0, 12)}`, { picks: { 'p1-panorama': [/i'm ready to decide/i, port], 'p3-tax-reform': [/here's what we'll propose/i, tax] } }]);
    const rows: string[] = [];
    let pmRefuses = 0, cvInvites = 0, cvApproves = 0, cpInvites = 0;
    for (const [name, route] of routes) {
      const o: Record<string, number> = {};
      const { game } = runRoute({ ...route, until: 7.3, setup: g => { const end = g.endTurn.bind(g); g.endTurn = () => { if (g.state.chapter === 7 && g.state.turn === 3) for (const id of ['pm', 'cv', 'cp']) o[id] = g.state.actors[id]!.loyalty; return end(); }; } });
      const f = game.state.flags;
      const cvIn = o.cv! >= 3 && (f.term_districts === 'national' || !!f.labor_compact);
      const cpIn = o.cp! >= 4 && (f.term_districts === 'private' || f.pec_veto === 'line_item');
      if (o.pm! < -4) pmRefuses++;
      if (cvIn) cvInvites++;
      if (cvIn && o.cv! >= 4) cvApproves++;
      if (cpIn) cpInvites++;
      rows.push(`| ${name} | ${o.pm!.toFixed(1)} | ${o.cv!.toFixed(1)} | ${o.cp!.toFixed(1)} | ${cvIn ? 'yes' : '—'} | ${cpIn ? 'yes' : '—'} |`);
    }
    if (process.env.TRACE) {
      console.log('| Route | PM | CV | CP | CV invites | CP invites |\n|---|---|---|---|---|---|\n' + rows.join('\n'));
      console.log(`\nroutes ${routes.length}; PM refuses ${pmRefuses}; CV invites ${cvInvites} (approves ${cvApproves}); CP invites ${cpInvites}`);
    }
    expect(routes.length).toBeGreaterThan(20);
  });
});
