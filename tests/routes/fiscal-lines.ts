// Whole terms measured for the fiscal rules (src/core/fiscal.ts): the debt meter, unpaid bills, federalism, idle cash
// and the government that does not operate. Builders only: the tests are in fiscal-rules.test.ts.
import { runRoute, type Route } from './harness';
import { routes } from './economy-shape.test';
import { ignoreEverything } from './crisis-log';
import { arrearsRatio, debtBurden, debtExcess } from '../../src/core/fiscal';
import { interestRate } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';

export const output = (s: GameState) => Object.values(s.regions).reduce((sum, r) => sum + r.output, 0);
const weighted = (s: GameState, index: 'col' | 'approval' | 'stability') => {
  const regions = Object.values(s.regions);
  return regions.reduce((sum, r) => sum + r[index] * r.population, 0) / regions.reduce((sum, r) => sum + r.population, 0);
};

export interface TurnRow { at: string; cash: number; debt: number; arrears: number; burden: number; excess: number; rate: number; approval: number; stability: number; gdp: number; business: number }

export interface FiscalLine {
  name: string;
  rows: TurnRow[];
  /** GDP growth over the term (%), change in living conditions, approval and stability (population-weighted, points) */
  gdp: number; col: number; approval: number; stability: number;
  /** cash when 7.3 ends; arrears and debt at the end; the highest overdue balance */
  cash: number; arrears: number; arrearsPeak: number; debt: number;
  /** the debt meter at its highest and at the end, in points above the inherited share */
  excessPeak: number; excess: number;
  crises: string[];
  election: string;
  won: boolean;
  /** each state's output growth over the term, % */
  states: Record<string, number>;
  statesCol: Record<string, number>;
  state: GameState;
  warnings: string[];
}

export function measureLine(name: string, route: Route): FiscalLine {
  const rows: TurnRow[] = [];
  const crises: string[] = [];
  let gdp0 = 0, col0 = 0, approval0 = 0, stability0 = 0, cash = 0;
  let out0: Record<string, number> = {}, colState0: Record<string, number> = {};
  const { game, warnings } = runRoute({ ...route, setup: g => {
    route.setup?.(g);
    const s0 = g.state;
    gdp0 = output(s0); col0 = weighted(s0, 'col'); approval0 = weighted(s0, 'approval'); stability0 = weighted(s0, 'stability');
    out0 = Object.fromEntries(Object.values(s0.regions).map(r => [r.id, r.output]));
    colState0 = Object.fromEntries(Object.values(s0.regions).map(r => [r.id, r.col]));
    const end = g.endTurn.bind(g);
    g.endTurn = () => {
      const s = g.state, at = `${s.chapter}.${s.turn}`;
      rows.push({ at, cash: s.resources.FC, debt: s.nation.debt ?? 0, arrears: Number(s.flags.arrears ?? 0), burden: debtBurden(s) * 100, excess: debtExcess(s),
        rate: interestRate(s) * 100, approval: weighted(s, 'approval'), stability: weighted(s, 'stability'), gdp: 100 * (output(s) / gdp0 - 1), business: s.actors.business?.loyalty ?? 0 });
      if (at === '7.3') cash = s.resources.FC;
      const result = end();
      for (const id of result.firedCrises) crises.push(`${id} ${at}`);
      return result;
    };
  } });
  const s = game.state, f = s.flags;
  const totals = (['lara', 'lucas', 'solano'] as const).map(c => Number(f['election.total.' + c] ?? 0));
  const share = totals[0]! / (totals.reduce((a, b) => a + b, 0) || 1);
  // Lara's actual place on the ballot: the second round deletes an eliminated candidate's total, and a term that ends
  // before the count has none (BAL-02: these used to print as "Lara 0%")
  const ballot = !f.election_winner ? 'no ballot' : !f.candidate || f.withdrawn ? 'not standing'
    : f.runoff && !f.runoff_lara ? 'eliminated in round 1' : `Lara ${(100 * share).toFixed(0)}%`;
  return {
    name, rows, gdp: 100 * (output(s) / gdp0 - 1), col: weighted(s, 'col') - col0, approval: weighted(s, 'approval') - approval0, stability: weighted(s, 'stability') - stability0,
    cash, arrears: Number(f.arrears ?? 0), arrearsPeak: Math.max(0, Number(f.arrears ?? 0), ...rows.map(r => r.arrears)), debt: s.nation.debt ?? 0,
    excessPeak: Math.max(...rows.map(r => r.excess)), excess: debtExcess(s), crises,
    election: `${f.election_winner ?? f.term_ending ?? 'none'}, round ${f.runoff ? 2 : 1}, ${ballot}`, won: f.term_ending === 'reelected',
    states: Object.fromEntries(Object.values(s.regions).map(r => [r.id, 100 * (r.output / out0[r.id]! - 1)])),
    statesCol: Object.fromEntries(Object.values(s.regions).map(r => [r.id, r.col - colState0[r.id]!])),
    state: s, warnings: warnings.filter(w => /budget|deal|unaffordable/.test(w)),
  };
}

export function lineTable(lines: FiscalLine[]): string {
  const n = (x: number, d = 0) => x.toFixed(d), sg = (x: number, d = 1) => `${x >= 0 ? '+' : ''}${x.toFixed(d)}`;
  return ['| Line | GDP | Living | Approval | Order | Cash 7.3 | Arrears end (peak) | Debt | Meter peak / end | Crises | Election |', '|---|---|---|---|---|---|---|---|---|---|---|',
    ...lines.map(l => `| ${l.name} | ${sg(l.gdp)}% | ${sg(l.col)} | ${sg(l.approval)} | ${sg(l.stability)} | ${n(l.cash)} | ${n(l.arrears)} (${n(l.arrearsPeak)}) | ${n(l.debt)} | ${sg(l.excessPeak)} / ${sg(l.excess)} | ${l.crises.join(', ') || 'none'} | ${l.election} |`)].join('\n');
}

export function turnTable(line: FiscalLine): string {
  return [`${line.name}`, '| Turn | Cash | Debt | Overdue | Meter | Rate % | Approval | Order | GDP % | Business |', '|---|---|---|---|---|---|---|---|---|---|',
    ...line.rows.map(r => `| ${r.at} | ${r.cash.toFixed(0)} | ${r.debt.toFixed(0)} | ${r.arrears.toFixed(0)} | ${r.burden.toFixed(1)} (${r.excess >= 0 ? '+' : ''}${r.excess.toFixed(1)}) | ${r.rate.toFixed(2)} | ${r.approval.toFixed(1)} | ${r.stability.toFixed(1)} | ${r.gdp.toFixed(1)} | ${r.business.toFixed(1)} |`)].join('\n');
}

// ---------------------------------------------------------------------------------------------------------- lines

const quiet = () => routes.quiet!();
const ministries = ['planning', 'health', 'education', 'justice', 'chief_of_staff', 'defense', 'intelligence'];
const all = (tier: 'cut' | 'low' | 'regular' | 'high') => Object.fromEntries(ministries.map(m => [m, tier])) as Record<string, 'cut' | 'low' | 'regular' | 'high'>;

/** Three presidents who differ only in what they do with the debt. */
export const debtLines: Record<string, () => Route> = {
  // holds: the inherited schedule, nothing borrowed, nothing repaid
  holds: quiet,
  // borrows the maximum: everything the Fund offers at 2.3 and again at 5.1, kept in the balance
  'borrows the maximum': () => { const base = quiet(); return { ...base, first: ['p2-fund-mission'], debt: { policy: 2, amount: 1000 },
    picks: { ...base.picks, 'term-debt': [/draw on the fund offer/i], 'term-debt-second': [/roll the fund/i, /draw the new credit/i] } }; },
  // borrows the maximum and spends it: every department raised as far as the Senate and the loan allow
  'borrows the maximum and spends it': () => { const base = quiet(); return { ...base, first: ['p2-fund-mission', 'term-midterm-allocation', 'term-final-allocation'], debt: { policy: 2, amount: 1000 },
    deals: { ...base.deals, term_budget: { opp: 'medium-fc', cv: 'favours', ca: 'appeal', cp: 'appeal', fff: 'appeal' } },
    budget: { first: { planning: 'high', health: 'high', education: 'regular' }, mid: { planning: 'high', health: 'high', education: 'high', justice: 'regular', defense: 'regular' } },
    picks: { ...base.picks, 'term-debt': [/draw on the fund offer/i], 'term-debt-second': [/roll the fund/i, /draw the new credit/i], 'term-midterm-allocation': [/open the allocation/i],
      'p2-fund-mission': [/i'll give you our position/i, /decide what is good for kunasai first/i] } }; },
  // pays down: the most principal the debt screen accepts, from 2.3 to the end
  'pays down': () => { const base = quiet(); return { ...base, debt: { policy: 1, amount: 1000 }, picks: { ...base.picks, 'term-debt': [/direct some of the balance/i] } }; },
};

/** Provision promised and not funded: nearly every bench bought for the largest ceiling, the services and the works
 *  on their expanded totals from the first signature, every minister told to start a programme; no loan, no tax, no
 *  project. */
const promise = { planning: 'high', health: 'high', education: 'regular' } as const;
const starts = { 'term-mandate-health': [/staff additional clinics/i], 'term-mandate-education': [/expand basic education/i], 'term-mandate-planning': [/municipal works/i] };
const everyBench = { opp: 'medium-fc', cv: 'favours', ca: 'appeal', cp: 'appeal', fff: 'appeal' };
export const unfunded = (): Route => { const base = quiet(); return { ...base,
  deals: { ...base.deals, term_budget: everyBench },
  budget: { first: { ...promise } }, picks: { ...base.picks, ...starts } }; };

/** The same promise with a tax cut on top (the lower-and-simpler reform, no smaller state). */
export const unfundedTaxCut = (): Route => { const base = unfunded(); return { ...base, deals: { ...base.deals, tax_reform: { opp: 'small', pm: 'favours' } },
  picks: { ...base.picks, 'p3-tax-reform': [/here's what we'll propose/i, /lower and simpler/i] } }; };

/** The same promise, covered by borrowing everything the Fund offers. */
export const unfundedBorrowed = (): Route => { const base = unfundedTaxCut(); return { ...base, first: ['p2-fund-mission'], debt: { policy: 2, amount: 1000 },
  picks: { ...base.picks, 'term-debt': [/draw on the fund offer/i], 'term-debt-second': [/roll the fund/i, /draw the new credit/i], 'p2-fund-mission': [/i'll give you our position/i, /decide what is good for kunasai first/i] } }; };

/** A government that does not operate: no optional meeting, "not now" to everything, and (second line) every
 *  department on its lowest total. */
export const nonOperating = (): Route => ignoreEverything();
export const nonOperatingCut = (): Route => ({ ...ignoreEverything(), budget: { first: all('cut') } });

/** The quiet president who keeps what there is: the three stock departments on their increased totals from 2.3. */
export const quietKeeps = (): Route => { const base = quiet(); return { ...base, budget: { first: { planning: 'regular', health: 'regular', education: 'regular' } } }; };

/** The balanced president who envisions no great change (author, 30 November 2026): she keeps what there is from the
 *  first signature, raises the departments that keep order at the last window, and sends what is spare at 7.1 to the
 *  debt. No project, no reform, no loan. */
export const balanced = (): Route => { const base = quietKeeps(); return { ...base, first: ['term-final-allocation'],
  budget: { ...base.budget, final: { planning: 'regular', health: 'regular', education: 'regular', defense: 'regular', justice: 'regular', intelligence: 'regular', chief_of_staff: 'regular' } },
  picks: { ...base.picks, 'term-final-allocation': [/open the final allocation/i], 'term-treasury-late': [/pay down what we owe/i] } }; };

/** Federalism: the quiet line with the constitution's finance and authority settings written directly from 4.1 on,
 *  so that the lines differ in nothing else: no vote, no bargain, no answer of the benches. */
export const federal = (finance: 'retention' | 'equalization' | 'current', authority: 'state' | 'federal' = 'federal'): Route => {
  const base = quiet();
  return { ...base, setup: g => {
    const end = g.endTurn.bind(g);
    g.endTurn = () => {
      const result = end();
      const f = g.state.flags;
      if (g.state.chapter >= 4) {
        if (finance === 'current') delete f['constitution.finance']; else f['constitution.finance'] = finance;
        if (authority === 'federal') delete f['constitution.authority']; else f['constitution.authority'] = authority;
      }
      return result;
    };
  } };
};
