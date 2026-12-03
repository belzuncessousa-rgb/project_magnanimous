import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';
import { investmentRoute, tekokuRoute } from './builders';
import type { GameState } from '../../src/core/types';

// Term-end GDP (sum of regional output) against the author's targets (memory: project-gdp-target, revised 2026-11-29):
// a regular good term ≈ +20%; a min-max economy term (loans, concession exports, low taxes, high Planning) ≈ 2×,
// at least +70%, at a social or sovereignty cost. Growth engine: src/game/growth.ts; exports: src/game/exports.ts.
const output = (s: GameState) => Object.values(s.regions).reduce((sum, r) => sum + r.output, 0);
const weighted = (s: GameState, key: 'col' | 'approval') => {
  const regions = Object.values(s.regions);
  const pop = regions.reduce((sum, r) => sum + r.population, 0);
  return regions.reduce((sum, r) => sum + r[key] * r.population, 0) / pop;
};

interface Sample { name: string; growth: number; col: number; approval: number }

function measure(name: string, route: Route): Sample {
  let start = 0, col0 = 0;
  const { game } = runRoute({ ...route, setup: g => { route.setup?.(g); start = output(g.state); col0 = weighted(g.state, 'col'); } });
  return { name, growth: output(game.state) / start - 1, col: weighted(game.state, 'col') - col0, approval: weighted(game.state, 'approval') };
}

describe('Term-end GDP distribution', () => {
  it('across the investment and Tekoku route families', () => {
    const samples: Sample[] = [];
    for (const p1 of ['mine', 'rail', 'sanitation'] as const)
      for (const a1 of ['sign', 'hold'] as const)
        for (const p2 of ['mine', 'water', 'rail', 'river', 'sanitation', 'none'] as const)
          samples.push(measure(`invest ${p1}/${a1} → ${p2}`, investmentRoute(p1, a1, p2, 'sign')));
    for (const rep of ['equal', 'population', 'independent'] as const)
      for (const state of [false, true])
        for (const vote of ['call', 'lessaOppose', 'stand'] as const)
          samples.push(measure(`tekoku ${rep}${state ? '+state' : ''}/${vote}`, tekokuRoute(rep, state, vote, {})));
    for (const [d, deals] of Object.entries({ none: {}, small: { opp: 'small' }, growth: { opp: 'medium-ipi' }, large: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } }))
      for (const tier of ['low', 'regular'] as const)
        // without a deal the ceiling is unchanged (D4): the two raises are paid by a swap, three departments cut
        samples.push(measure(`budget ${d}, ministries ${tier}`, { deals: { term_budget: deals as Record<string, string> }, budget: { first: tier === 'low' ? {}
          : d === 'none' ? { planning: 'regular', education: 'regular', defense: 'cut', intelligence: 'cut', chief_of_staff: 'cut' } : { planning: 'regular', education: 'regular' } } }));
    // the strongest economic levers: tax direction (whipped through with the OPP's ministry deal) × budget settlement × investments
    const tax = { progressive: /higher taxes on high incomes/i, lower: /lower and simpler taxes/i, loopholes: /close the loopholes/i, none: /no reform this year/i };
    for (const [t, re] of Object.entries(tax))
      for (const [p1, p2] of [['rail', 'water'], ['sanitation', 'rail'], ['mine', 'none']] as const)
        samples.push(measure(`tax ${t}, ${p1} → ${p2}, growth budget`, investmentRoute(p1, 'sign', p2, 'sign', {
          deals: { term_budget: { opp: 'medium-ipi' }, tax_reform: { opp: 'high' } },
          picks: { 'p3-tax-reform': [/here's what we'll propose/i, re] },
        })));
    samples.sort((a, b) => b.growth - a.growth);
    const pct = (q: number) => samples[Math.min(samples.length - 1, Math.floor(q * samples.length))]!.growth;
    if (process.env.TRACE) {
      const f = (x: number) => `${(100 * x).toFixed(1)}%`;
      console.log(`samples ${samples.length}; best ${f(samples[0]!.growth)}; top 2% ${f(pct(0.02))}; top 10% ${f(pct(0.1))}; median ${f(pct(0.5))}; worst ${f(samples[samples.length - 1]!.growth)}`);
      console.log('| Route | GDP growth | Δ living conditions | approval |\n|---|---|---|---|');
      for (const s of [...samples.slice(0, 6), ...samples.slice(-3)]) console.log(`| ${s.name} | ${f(s.growth)} | ${s.col.toFixed(1)} | ${s.approval.toFixed(1)} |`);
    }
    expect(samples.length).toBeGreaterThan(50);
  });
});

// The staged export route (src/game/exports.ts). Until the agreement, order and terms scenes exist, these fixtures set
// their flags at plausible points: agreement and signed order at 5.1 (shipping from 5.2), terms decision at 7.1,
// and a two-turn disruption of the producer in Chapter 6.
type Agreement = 'none' | 'standard' | 'concession';
function exportFixture(agreement: Agreement, terms: 'retained' | 'revised', disrupted: boolean): Route['setup'] {
  return g => {
    const start = g.startTurn.bind(g);
    g.startTurn = () => {
      const s = g.state, f = s.flags, at = `${s.chapter}.${s.turn}`;
      if (agreement !== 'none' && at === '5.1') Object.assign(f, { export_agreement: agreement, export_order: 'signed' });
      if (at === '7.1' && agreement === 'concession' && terms === 'revised') f.export_terms = 'revised';
      for (const region of ['tapira', 'ibira']) {
        if (disrupted && s.chapter === 6 && s.turn <= 2) f['export_disrupted.' + region] = true;
        else delete f['export_disrupted.' + region];
      }
      return start();
    };
  };
}

describe('Term-end GDP with the staged export route', () => {
  it('distribution across capacity, agreement, terms and disruption', () => {
    const projects = [['rail', 'mine'], ['mine', 'rail'], ['rail', 'river'], ['rail', 'none'], ['mine', 'none'], ['sanitation', 'water'], ['sanitation', 'rail']] as const;
    const samples: (Sample & { exportTurns: number })[] = [];
    for (const [p1, p2] of projects)
      for (const agreement of ['none', 'standard', 'concession'] as const)
        for (const terms of agreement === 'concession' ? (['retained', 'revised'] as const) : (['retained'] as const))
          for (const disrupted of agreement === 'none' ? [false] : [false, true]) {
            let turns = 0;
            const route = investmentRoute(p1, 'sign', p2, 'sign', { deals: { term_budget: { opp: 'medium-ipi' } } });
            const base = exportFixture(agreement, terms, disrupted);
            const s = measure(`${p1} → ${p2}, ${agreement}${agreement === 'concession' ? ` (${terms})` : ''}${disrupted ? ', disrupted' : ''}`, { ...route, setup: g => { base?.(g); const end = g.endTurn.bind(g); g.endTurn = () => { turns = Number(g.state.flags.export_turns ?? 0); return end(); }; } });
            samples.push({ ...s, exportTurns: turns });
          }
    samples.sort((a, b) => b.growth - a.growth);
    if (process.env.TRACE) {
      const f = (x: number) => `${(100 * x).toFixed(1)}%`;
      console.log('| Route | GDP growth | Δ living conditions | approval | export turns |\n|---|---|---|---|---|');
      for (const s of samples) console.log(`| ${s.name} | ${f(s.growth)} | ${s.col.toFixed(1)} | ${s.approval.toFixed(1)} | ${s.exportTurns} |`);
    }
    const best = samples[0]!;
    expect(best.name).toMatch(/concession \(retained\)/);
    // service-first routes are untouched by the export channel
    expect(samples.filter(s => s.name.startsWith('sanitation → water')).map(s => s.growth.toFixed(4)).every((g, _, a) => g === a[0])).toBe(true);
  });
});

// The railway export route through the real scenes as soon as rail capacity and an agreement exist.
describe('Term-end GDP through the railway export scenes', () => {
  const zharan = {
    'p3-crisis-strikes': [/i'll decree what the treasury can pay/i],
    'p1-great-project': [/national railway/i],
    'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
    'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
    'diplomacy-financing-return': [/smaller foreign quote/i],
    'term-project-second': [/national railway/i],
    'term-award-2-4': [/zharani equipment loan/i],
  };
  const arenza = {
    'p3-crisis-strikes': [/i'll decree what the treasury can pay/i],
    'p1-great-project': [/national railway/i],
    'term-award-1-4': [/existing yard/i],
    'p2-arguedas': [/yes to the commission/i],
    'term-arenza': [/sign the shared operating arrangements/i],
  };
  const cases: [string, Route][] = [
    ['First rail award → reserved slots, retained', { first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-dispatch'], picks: { ...zharan, 'diplomacy-financing-return': [/equipment-only offer/i], 'term-award-1-4': [/existing yard with the zharani/i], 'term-export-order': [/zharani order with reserved/i], 'term-export-dispatch': [/keep the reserved export schedule/i] } }],
    ['Zharani loan → reserved slots, retained', { first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-dispatch'], picks: { ...zharan, 'term-export-order': [/zharani order with reserved/i], 'term-export-dispatch': [/keep the reserved export schedule/i] } }],
    ['Zharani loan → reserved slots, released after the cooperatives', { first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-dispatch'], picks: { ...zharan, 'term-export-order': [/zharani order with reserved/i], 'term-export-dispatch': [/accept one shared departure/i] } }],
    ['Zharani loan → order declined', { first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order'], picks: { ...zharan, 'term-export-order': [/keep the yard on its current schedule/i] } }],
    ['Arenza terms → shared departures', { first: ['p2-arguedas', 'term-arenza', 'term-export-order', 'term-export-dispatch'], picks: { ...arenza, 'term-export-order': [/arenzan order on the shared schedule/i], 'term-export-dispatch': [/send the shared timetable/i] } }],
  ];
  it('measures each case', () => {
    const rows: string[] = [];
    for (const [name, route] of cases) {
      let turns = 0;
      const s = measure(name, { ...route, setup: g => { const end = g.endTurn.bind(g); g.endTurn = () => { turns = Number(g.state.flags.export_turns ?? 0); return end(); }; } });
      rows.push(`| ${name} | ${(100 * s.growth).toFixed(1)}% | ${s.col.toFixed(1)} | ${s.approval.toFixed(1)} | ${turns} |`);
    }
    if (process.env.TRACE) console.log('| Route | GDP growth | Δ living conditions | approval | export turns |\n|---|---|---|---|---|\n' + rows.join('\n'));
    expect(rows).toHaveLength(5);
  });
});

// Rarity and interrupted growth across the playable export schedules and the port strike.
describe('Export schedules × port strike', () => {
  const early = {
    'p1-great-project': [/national railway/i],
    'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
    'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
    'diplomacy-financing-return': [/equipment-only offer/i],
    'term-award-1-4': [/existing yard with the zharani/i],
    'term-export-order': [/sign the zharani order/i],
  };
  const strike = {
    decree: [/here is what we'll do/i, /decree what the treasury can pay/i],
    force: [/here is what we'll do/i, /reopen the port/i],
    unresolved: [/here is what we'll do/i, /emergency package/i, /keep trying/i],
  };
  const first = ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-port-clearance', 'term-export-dispatch'];
  it('measures each schedule', () => {
    const rows: string[] = [];
    for (const review of ['retain', 'release'] as const)
      for (const [s, picks] of Object.entries(strike))
        for (const clearance of s === 'unresolved' ? (['register', 'wait'] as const) : ([undefined] as const)) {
          const name = `early reserved, ${review}, strike ${s}${clearance ? `, clearance ${clearance}` : ''}`;
          let turns = 0, fired = false, unresolved = false;
          const route: Route = {
            first,
            picks: {
              ...early, 'p3-crisis-strikes': picks,
              'term-export-dispatch': [review === 'retain' ? /keep the reserved export schedule/i : /accept one shared departure/i, /send the shared timetable/i],
              'term-export-port-clearance': [clearance === 'register' ? /register the shared window/i : /wait for a berth/i],
            },
            setup: g => { const end = g.endTurn.bind(g); g.endTurn = () => { turns = Number(g.state.flags.export_turns ?? 0); fired ||= !!g.state.flags.crisis_strikes; unresolved ||= !!g.state.flags.strike_unresolved; return end(); }; },
          };
          const m = measure(name, route);
          rows.push(`| ${name} | ${fired ? 'yes' : '—'} | ${unresolved ? 'yes' : '—'} | ${(100 * m.growth).toFixed(1)}% | ${m.col.toFixed(1)} | ${m.approval.toFixed(1)} | ${turns} |`);
        }
    if (process.env.TRACE) console.log('| Schedule | strike fired | unresolved | GDP | ΔCoL | approval | export turns |\n|---|---|---|---|---|---|---|\n' + rows.join('\n'));
    expect(rows.length).toBe(8);
  });
});

// The author's two anchor routes, with loose bounds so later tuning keeps them in range.
describe('GDP targets: regular good term and min-max economy term', () => {
  const stand = {
    'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i],
    'p2-pryce': [/here is our position/i, /we'll talk to everyone/i], 'p2-fund-mission': [/i'll give you our position/i, /we need easier terms/i],
  };
  const zharan = {
    'p3-crisis-strikes': [/here is what we'll do/i, /decree what the treasury can pay/i], 'p1-great-project': [/national railway/i],
    'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i], 'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
    'diplomacy-financing-return': [/equipment-only offer/i], 'term-award-1-4': [/existing yard with the zharani/i],
    'term-export-order': [/sign the zharani order/i], 'term-export-dispatch': [/keep the reserved export schedule/i],
  };
  const routes: Record<string, Route> = {
    inherited: { deals: { term_budget: { opp: 'small' } }, picks: { ...stand, 'p1-great-project': [/national railway/i], 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i] } },
    good: { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } },
      picks: { ...stand, 'term-mandate-health': [/staff additional clinics/i], 'term-mandate-education': [/expand basic education/i], 'p1-great-project': [/national railway/i], 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i] } },
    // economy pass, December 2026: this anchor used to lean on the Fund's whole offer, which gave growth by itself. A
    // loan now gives nothing unless it is spent on something that grows, and an unpaid tax cut ends in overdue bills
    // (core/fiscal.ts): the min-max president borrows nothing and pays for the cut with a smaller state and a sale
    minmax: { first: ['institution-tax-notice', 'p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-dispatch'],
      deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' }, tax_reform: { opp: 'high' } },
      budget: { first: { planning: 'high', education: 'regular' } },
      picks: { ...stand, ...zharan, 'institution-tax-notice': [/district offices/i, /cut procurement and payroll/i, /sell the national power utility/i],
        'p3-tax-reform': [/here's what we'll propose/i, /lower and simpler taxes/i] } },
  };
  it('lands each anchor in its band', () => {
    const r = Object.fromEntries(Object.entries(routes).map(([name, route]) => [name, measure(name, route)]));
    if (process.env.TRACE) for (const s of Object.values(r)) console.log(`${s.name}: GDP ${(100 * s.growth).toFixed(1)}%, ΔCoL ${s.col.toFixed(1)}`);
    expect(r.good!.growth).toBeGreaterThan(0.12);
    expect(r.good!.growth).toBeLessThan(0.3);
    expect(r.inherited!.growth).toBeLessThan(r.good!.growth);
    expect(r.minmax!.growth).toBeGreaterThan(0.7);
    expect(r.minmax!.growth).toBeLessThan(1.4);
    // Simulation pass, December 2026. Measured before: inherited +10.8% / +3.6, good +14.0% / +11.1, min-max +84.2% /
    // +9.1. Now: inherited +11.6% / +2.7, good +16.7% / +12.3, min-max +87.6% / +12.4. The min-max president signs an
    // expanded Planning total for the whole term, and what Planning builds is infrastructure, which is three tenths
    // of living conditions by the formula: about three points in every state that the old growth figure never gave.
    // Its doubled output and its roads now lift living conditions as far as the good term's services do; it stays far
    // below the state line (economy-shape.test.ts), and the reserved export slots still cost it household income
    expect(r.minmax!.col).toBeLessThan(r.good!.col + 1.5);
    expect(r.good!.col).toBeGreaterThan(3);
  });
});
