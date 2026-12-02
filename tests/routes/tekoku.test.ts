import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';
import { tekokuRoute, draft, floor, port } from './builders';

// Ordinary-play reach of the Tekoku statutory routes. The impasse reads the term's constitutional vote (4.1), so each
// row plays the whole term with one PEC draft (representation, optional state authority) and one floor decision.
interface Row { route: string; pec: unknown; lessa: unknown; meter: number; fired: boolean; branch: string; petition: boolean; status: boolean }

function row(rep: keyof typeof draft, state: boolean, vote: keyof typeof floor, deal: keyof typeof port): Row {
  const { game, steps, played } = runRoute(tekokuRoute(rep, state, vote, { deal }));
  const f = game.state.flags;
  const crisis = steps.find(s => s.scene === 'p3-crisis-impasse');
  return {
    route: `${rep}${state ? '+state' : ''}/${vote}/${deal}`,
    pec: f['vote.term_pec'], lessa: f['vote.term_lessa'],
    meter: Math.round((game.state.crisis.impasse?.meter ?? 0) * 10) / 10,
    fired: !!game.state.crisis.impasse?.fired,
    branch: crisis ? (crisis.choices.join().match(/compensate|avros|won't buy/i) ? 'backlash' : 'blocked') : '—',
    petition: played.includes('region-tekoku-representation-petition'),
    status: played.includes('region-tekoku-status'),
  };
}

describe('Tekoku: reach of the statutory routes under ordinary play', () => {
  it('the impasse fires on ordinary routes, on both branches, and state authority relieves it', () => {
    const rows: Row[] = [];
    for (const rep of Object.keys(draft) as (keyof typeof draft)[])
      for (const state of [false, true])
        for (const vote of Object.keys(floor) as (keyof typeof floor)[])
          for (const deal of Object.keys(port) as (keyof typeof port)[]) rows.push(row(rep, state, vote, deal));
    if (process.env.TRACE) {
      console.log('| Draft / floor | PEC | Lessa | meter | fired | branch | petition | status talks |\n|---|---|---|---|---|---|---|---|');
      for (const r of rows) console.log(`| ${r.route} | ${r.pec ?? '—'} | ${r.lessa ?? '—'} | ${r.meter} | ${r.fired ? 'yes' : '—'} | ${r.branch} | ${r.petition ? 'yes' : '—'} | ${r.status ? 'yes' : '—'} |`);
    }
    if (process.env.TRACE) console.log(`
rows ${rows.length}; fired ${rows.filter(r => r.fired).length}; blocked ${rows.filter(r => r.branch === 'blocked').length}; backlash ${rows.filter(r => r.branch === 'backlash').length}`);
    expect(rows.some(r => r.branch === 'blocked')).toBe(true);
    expect(rows.some(r => r.branch === 'backlash')).toBe(true);
    expect(rows.some(r => !r.fired)).toBe(true);
    expect(rows.some(r => r.petition && r.status)).toBe(true);
  });
});

export const traceTekoku = (name: string, route: Route) => {
  const result = runRoute({ watch: [/tekoku|impasse|vote\.term|constitution\./], ...route });
  if (process.env.TRACE) console.log(`\n### ${name}\n\n${formatTrace(result, s => /tekoku|impasse|pec/.test(s.scene) || s.changes.length > 0)}\n`);
  return result;
};

// The statutory routes, from the impasse to the transfer. "Natural" routes use ordinary choices only; any fixture is named.
const blocked = tekokuRoute('equal', false, 'lessaOppose', {});
const at = (steps: { scene: string; choices: string[] }[], scene: string) => steps.find(s => s.scene === scene)?.choices.join(' / ') ?? '—';

describe('Tekoku: statutory routes', () => {
  it('honours the impasse promise with a separate vote on the refiled schedule', () => {
    const { game } = traceTekoku('promised second sitting', {
      ...blocked,
      deals: { term_lessa_return: { fff: 'favours' } },
      picks: {
        ...blocked.picks,
        'p3-crisis-impasse': [/give her the new vote/i],
        'term-lessa-return': [/keep the promise/i],
      },
    });
    expect(game.state.flags['vote.term_lessa']).toBe('failed');
    expect(game.state.flags['vote.term_lessa_return']).toBe('passed');
    // the refiled motion is the same schedule by GDP
    expect(game.state.flags['constitution.representation']).toBe('output');
    expect(game.state.flags.pec_electoral_effective).not.toBe(true);
  });

  it('quiet cooperation: the package passes with state authority, no impasse, no petition', () => {
    const { game, played } = traceTekoku('K1 cooperation', tekokuRoute('equal', true, 'call', { deal: 'accept' }));
    expect(game.state.crisis.impasse?.fired).toBe(false);
    expect(played).not.toContain('region-tekoku-representation-petition');
    expect(game.state.flags.tekoku_external_jurisdiction).toBeUndefined();
  });

  it('federal settlement: hearing, negotiated powers, the federal return goes to the Senate', () => {
    const { game, steps } = traceTekoku('K2 federal settlement', { ...blocked, picks: { ...blocked.picks, 'region-tekoku-representation-petition': [/give the assembly a date/i], 'region-tekoku-status': [/negotiate powers/i] } });
    expect(game.state.flags.tekoku_assembly_return).toBe('federal');
    if (process.env.TRACE) console.log('K2 notice:', at(steps, 'region-tekoku-office-notice'), '| vote', game.state.flags['vote.tekoku_federal_settlement'], '| effective', game.state.flags.tekoku_federal_settlement_effective);
  });

  it('unresolved authority: petition deferred, demand rejected, sustained dissatisfaction', () => {
    const { game, steps } = traceTekoku('K3 contested', { ...blocked, picks: { ...blocked.picks, 'region-tekoku-status': [/reject the demand/i], 'region-tekoku-office-notice': [/keep contesting/i] } });
    expect(game.state.flags.tekoku_joint_board_suspended).toBe(true);
    expect(game.state.flags.tekoku_assembly_return).toBe('contested');
    expect(game.state.flags.tekoku_status_notice).toBe('contested');
    if (process.env.TRACE) console.log('K3 notice:', at(steps, 'region-tekoku-office-notice'));
  });

  it('independence: petition deferred, board suspended, separation talks, the agreement goes to the Senate', () => {
    const { game, steps } = traceTekoku('K4 independence', blocked);
    expect(game.state.flags.tekoku_assembly_return).toBe('independent');
    if (process.env.TRACE) console.log('K4 notice:', at(steps, 'region-tekoku-office-notice'), '| vote', game.state.flags['vote.tekoku_separation'], '| jurisdiction', game.state.flags.tekoku_external_jurisdiction);
  });

});

describe('Tekoku: transfer with a whip deal', () => {
  it.each([
    ['independence', {}, 'independent'],
    ['union (fixture: Mondrath hostile and armed before the assembly returns)', { mondrath: true }, 'union'],
  ] as const)('%s: personal appeals to the PM, CP and FFF (3 PT) carry the Senate and the transfer takes effect', (_name, opts, form) => {
    const route: Route = {
      ...blocked,
      deals: { tekoku_separation: { pm: 'appeal', cp: 'appeal', fff: 'appeal' } },
      setup: g => {
        if (!('mondrath' in opts)) return;
        const end = g.endTurn.bind(g);
        g.endTurn = () => {
          if (g.state.chapter === 6 && g.state.turn === 3) { const m = g.state.countries.mondrath!; m.base.relation -= m.relation + 8; m.military = Math.max(m.military, 40); }
          return end();
        };
      },
    };
    const { game } = traceTekoku(`K6 ${form} with a whip deal`, route);
    expect(game.state.flags['vote.tekoku_separation']).toBe('passed');
    expect(game.state.flags.tekoku_external_jurisdiction).toBe(form);
  });

  it('Mondrath\'s natural standing at the assembly return', () => {
    const seen: string[] = [];
    traceTekoku('K7 Mondrath probe', { ...blocked, setup: g => { const end = g.endTurn.bind(g); g.endTurn = () => { if (g.state.turn === 3) seen.push(`${g.state.chapter}.3 rel ${g.state.countries.mondrath!.relation} mil ${g.state.countries.mondrath!.military}`); return end(); }; } });
    if (process.env.TRACE) console.log('MONDRATH', seen.join(' | '));
    expect(seen.length).toBeGreaterThan(0);
  });
});

describe('Tekoku: Solano\'s exposure to a transfer', () => {
  it('election totals with and without Tekoku, under both counting rules', async () => {
    const { resolveElection } = await import('../../src/game/term');
    const { game } = runRoute({ ...tekokuRoute('equal', false, 'lessaOppose', {}), picks: { ...tekokuRoute('equal', false, 'lessaOppose', {}).picks, 'term-nomination': [/popular movement/i] }, until: 8.2 });
    const rows: string[] = [];
    const share = (f: Record<string, unknown>, id: string) => Number(f['election.total.' + id] ?? 0);
    for (const rule of ['population', 'equal states'] as const)
      for (const transferred of [false, true]) {
        const state = JSON.parse(JSON.stringify(game.state));
        delete state.flags.election_winner;
        state.flags.candidate ??= 'movement';
        state.flags.pec_electoral_effective = rule === 'equal states';
        if (transferred) state.flags.tekoku_external_jurisdiction = 'independent';
        else delete state.flags.tekoku_external_jurisdiction;
        resolveElection(state);
        const f = state.flags;
        const total = share(f, 'lara') + share(f, 'lucas') + share(f, 'solano');
        rows.push(`| ${rule} | ${transferred ? 'transferred' : 'in Kunasai'} | ${['lara', 'lucas', 'solano'].map(id => (100 * share(f, id) / total).toFixed(1) + '%').join(' | ')} | ${f.election_winner ?? (f.runoff ? `runoff ${f.runoff_first}/${f.runoff_second}` : '—')} |`);
      }
    if (process.env.TRACE) console.log('| Rule | Tekoku | Lara | Lucas | Solano | Result |\n|---|---|---|---|---|---|\n' + rows.join('\n'));
    expect(rows).toHaveLength(4);
  });
});

// Lessa's motion is by GDP (mechanics-pec R5): government backing carries it by two votes with the OPP and the
// Vanguard fixed against, and one appeal to the National Front (1 PT) gives a clear margin. The Capital Party is
// already for, so an appeal there no longer adds votes. Once the schedule by output takes effect, the states that
// lose seats obstruct: the impasse fires on its backlash branch.
describe('Tekoku: Lessa motion with government backing', () => {
  it.each([[{}, 60], [{ nf: 'appeal' }, 65]] as const)('passes with support and deals %j (at least %i votes)', (deals, atLeast) => {
    const { game } = runRoute({ ...tekokuRoute('equal', false, 'lessaSupport'), deals: { term_lessa: deals } });
    const f = game.state.flags;
    expect(f['vote.term_lessa']).toBe('passed');
    expect(Number(f['vote.term_lessa.margin']) + 50).toBeGreaterThanOrEqual(atLeast);
    expect(f['constitution.representation']).toBe('output');
    expect(f.crisis_impasse).toBe(true);
  });
});
