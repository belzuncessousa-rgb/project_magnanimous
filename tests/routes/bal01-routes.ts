// BAL-01 route families (docs/collab/BAL-01.md): five approaches at five skill levels, built from playable routes.
// Builders only. economy-shape.test.ts is passed in by the gated runner (importing a test file registers its suite).
//
// Every family starts from one calibrated playable route (its "base"), keeps the goal, the opening and every unrelated
// decision of that base, and varies only the isolated mistake and the response to it:
//   L1 excellent     the base, plus one choice that anticipates the constraint and protects a fallback
//   L2 competent     the base as calibrated (visible advice followed, core plan funded)
//   L3 average       the one plausible mistake, corrected at the first window after the first clear warning
//   L4 inexperienced the same mistake, corrected only once the damage is visible (a later window)
//   L5 reckless      the same mistake compounded, warnings ignored, still politically active (stands for election)
// Inputs are classified here, before any outcome is read. Responses are scene choices the game offers; no hidden state is
// edited in a playable case.
import type { Route } from './harness';
import { governments } from './election-governments';
import { investmentRoute } from './builders';
import { ignoreEverything } from './crisis-log';
import { record, summaryRow, SUMMARY_HEAD, type RunRecord } from './bal01-record';

export type ShapeRoutes = Record<string, () => Route>;
type Tier = 'cut' | 'low' | 'regular' | 'high';

const gov = (prefix: string) => () => governments().find(g => g.name.startsWith(prefix + ' '))!.route;

export function baseRoutes(shape?: ShapeRoutes): Record<string, () => Route> {
  return {
    G1: gov('G1'), G2: gov('G2'), G3: gov('G3'), G4: gov('G4'), G12: gov('G12'), G13: gov('G13'), G14: gov('G14'), G17: gov('G17'),
    'invest rail+water': () => investmentRoute('rail', 'sign', 'water', 'sign'),
    absent: ignoreEverything,
    ...(shape ? { 'shape market': shape.market!, 'shape state': shape.state!, 'shape middle': shape.middle!, 'shape careless concessions': shape['careless: concessions, a tax rise and borrowed spending']! } : {}),
    ...(shape ? Object.fromEntries(Object.entries(families(shape)).flatMap(([fam, f]) => Object.entries(f.levels).map(([lvl, r]) => [`${fam} ${lvl}`, () => r]))) : {}),
  };
}

/** picks override: the listed scenes take these preferences instead of the base's */
function withPicks(route: Route, picks: Record<string, RegExp[]>, more: Partial<Route> = {}): Route {
  return { ...route, ...more, picks: { ...route.picks, ...picks }, first: [...new Set([...(route.first ?? []), ...(more.first ?? [])])] };
}
function withBudget(route: Route, budget: Partial<NonNullable<Route['budget']>>): Route {
  return { ...route, budget: { ...route.budget, ...budget } };
}

export interface Family {
  goal: string;
  mistake: string;
  base: string;
  levels: Record<string, Route>;
  /** the paired replay: same route as `error` except the corrective choice or its timing */
  pair: { error: string; corrected: string; differs: string };
  notes: string[];
}

export function families(shape: ShapeRoutes): Record<string, Family> {
  const out: Record<string, Family> = {};

  // ---------------------------------------------------------------- A. private investment and trade
  {
    const base = shape.market!();
    // the mistake: the lower-and-simpler reform is passed (3.2) and, at Fontes's notice after it (4.3), nothing replaces
    // the receipts: the state stays as it is and nothing is sold
    const mistake = withPicks(base, { 'institution-tax-notice': [/district offices/i, /leave the state as it is/i, /sell nothing/i] });
    out.A = {
      goal: 'Output, jobs and sustainable receipts (concessions, lower and simpler taxes, a smaller state)',
      mistake: 'Cut revenue before replacement receipts arrive: at institution-tax-notice (4.3) leave the state as it is and sell nothing',
      base: 'economy-shape `market`',
      levels: {
        L1: withPicks(base, { 'term-treasury-late': [/pay down what we owe/i] }),
        L2: base,
        // first clear warning: the overdue bills (fiscal.arrears_ratio) and the debt meter; the first window after it that
        // can change the gap is the mid-term allocation (5.1), which offers a sale ("What could the state sell?")
        L3: withPicks(mistake, { 'term-midterm-allocation': [/what could the state sell/i, /sell the national power utility/i, /keep the balance/i] }, { first: ['term-midterm-allocation'] }),
        // damage visible: the debt crisis scene; pay what is overdue first and cut until it is paid
        L4: withPicks(mistake, { 'term-crisis-debt': [/we pay what is overdue first/i] }),
        // compounded: borrow everything the Fund offers at 2.3, the winter push at 7.1, and change nothing in the crisis
        L5: withPicks(mistake, { 'term-debt': [/draw on the fund offer/i], 'term-crisis-debt': [/change nothing/i], 'term-treasury-late': [/housing and clinics push/i] },
          { first: ['p2-fund-mission'], debt: { policy: 2, amount: 1000 } }),
        'L3-uncorrected': mistake,
      },
      pair: { error: 'L3-uncorrected', corrected: 'L3', differs: 'term-midterm-allocation: sell the power utility (5.1) vs. keep the balance' },
      notes: [],
    };
  }

  // ---------------------------------------------------------------- B. state-led development
  {
    const base = shape.state!();
    // the mistake: the state line's obligations (state companies, expanded services from 5.1 and 6.2) without the
    // progressive reform that pays for them. Finding of the first probe: the allocation windows refuse an expansion
    // the balance cannot pay every remaining turn (term.ts allocationRefusal), so the expansion itself is the warning
    const mistake = withPicks(base, { 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i] });
    out.B = {
      goal: 'Broad living gains and functioning public firms (state companies, progressive tax, expanded services)',
      mistake: 'Expand obligations without financing upkeep: no tax reform at p3-tax-reform (3.2) while the state companies run and the 5.1 and 6.2 expansions are asked for',
      base: 'economy-shape `state`',
      levels: {
        // protects a fallback: the final allocation leaves Defense on its total and keeps that room in reserve
        L1: withBudget(base, { final: { health: 'high', education: 'high', planning: 'high' } }),
        L2: base,
        // first warning: the green case refuses the expansion at 5.1; she signs increased totals instead
        L3: withBudget(mistake, { mid: { health: 'regular', education: 'regular', planning: 'regular' }, final: { health: 'regular', education: 'regular', planning: 'regular' } }),
        // delayed: insists on the expansion at 5.1 (refused, nothing signed) and takes the increased totals only at 6.2
        L4: withBudget(mistake, { final: { health: 'regular', education: 'regular', planning: 'regular' } }),
        // compounded: the opposite tax (lower and simpler), no smaller state, the power utility sold
        // (economy-shape `careless: state companies and a tax cut`)
        L5: shape['careless: state companies and a tax cut']!(),
        'L3-uncorrected': mistake,
      },
      pair: { error: 'L3-uncorrected', corrected: 'L3', differs: 'mid-term and final allocations ask for increased instead of expanded totals' },
      notes: [],
    };
  }

  // ---------------------------------------------------------------- C. schools, clinics and transfers
  {
    // G1 quiet services: Health and Education on increased totals from 2.3, clinics and basic education; the services
    // expand at the mid-term window (Health to its expanded total, household transfers added)
    const g1 = gov('G1')();
    const base: Route = { ...g1, first: ['term-midterm-allocation', 'term-final-allocation'],
      budget: { ...g1.budget, mid: { health: 'high', education: 'regular' }, final: { health: 'high', education: 'regular' } },
      picks: { ...g1.picks, 'term-midterm-allocation': [/open the allocation/i], 'term-final-allocation': [/open the final allocation/i],
        'term-mandate-health-late': [/expand household transfers/i] } };
    // the mistake: the expansion is announced from a one-off loan instead of recurring receipts: she draws the Fund's
    // offer at 2.3 to pay for it. (Measured: on G1's answer to the Fund mission, "we need easier terms", the windows
    // still accept the expansion; the loan adds debt and interest only.)
    const mistake: Route = { ...base, debt: { policy: 2, amount: 1000 }, first: ['p2-fund-mission', ...(base.first ?? [])],
      picks: { ...base.picks, 'term-debt': [/draw on the fund offer/i], 'term-debt-second': [/keep the schedule as it is/i] } };
    out.C = {
      goal: 'Improve household outcomes and narrow regional gaps (clinics, basic education, transfers, sanitation)',
      mistake: 'Announce expansion without continuing funding: the expansion is paid from the Fund draw at 2.3 (term-debt) instead of recurring receipts. (Withdrawing a signed total at a window is refused by the game, so the first-probe design, Health and Education returned to inherited totals at 5.1, was unplayable.)',
      base: 'election-governments G1 with the expansion at the mid-term window',
      levels: {
        L1: withPicks(base, { 'term-treasury-late': [/leave a reserve/i] }),
        L2: base,
        // first window at which the loan can be undone: bonds to her own savers at 5.1 repay the Fund
        L3: withPicks(mistake, { 'term-debt-second': [/sell bonds to our own savers/i, /issue the bonds/i] }),
        // delayed: rolls the Fund over at 5.1 and pays down only at 7.1
        L4: withPicks(mistake, { 'term-debt-second': [/roll the fund/i], 'term-treasury-late': [/pay down what we owe/i] }),
        // compounded: rolls over, draws the new credit, and the winter push
        L5: withPicks(mistake, { 'term-debt-second': [/roll the fund/i, /draw the new credit/i], 'term-treasury-late': [/housing and clinics push/i] }),
        'L3-uncorrected': mistake,
      },
      pair: { error: 'L3-uncorrected', corrected: 'L3', differs: 'term-debt-second (5.1): sell bonds to own savers vs. keep the schedule' },
      notes: [],
    };
  }

  // ---------------------------------------------------------------- D. infrastructure and regional government
  {
    // The first probe used G4 (railway + water, state companies): its balance at 6.3 is below every extra order's price,
    // so the "second commitment" is not offered there. The middle line (partnership railway at 3.3, partnership Tauá
    // mine at 6.1, Planning on its increased total) reaches 6.3 with the cash the extra file asks for.
    const base = shape.middle!();
    const order = (form: RegExp) => ({ 'term-project-works-second': [/order the sanitation works as well/i, form] });
    // the mistake: the sanitation works ordered as well at 6.3 (term-project-works-second, "The Other File"), paid in
    // full from cash after the final allocation, state-run
    const mistake = withPicks(base, order(/a state company runs it/i));
    out.D = {
      goal: 'Finish projects and spread benefits across states (partnership railway and Tauá mine, Planning funded)',
      mistake: 'Start a second commitment while neglecting maintenance or delivery: the sanitation works ordered as well at 6.3 from cash, state-run. (Cutting Planning at a window is refused by the game; on G4 the extra order is never affordable.)',
      base: 'economy-shape `middle`',
      levels: {
        L1: withPicks(base, { 'term-treasury-late': [/leave a reserve/i] }),
        L2: base,
        // corrective form chosen at the same signature: a partnership runs the extra order
        L3: withPicks(base, order(/a partnership runs it/i)),
        // delayed: state-run, and the reserve rebuilt only at 7.1
        L4: withPicks(mistake, { 'term-treasury-late': [/leave a reserve/i] }),
        // compounded: state-run, and the winter push spends what is left at 7.1
        L5: withPicks(mistake, { 'term-treasury-late': [/housing and clinics push/i] }),
        'L3-uncorrected': mistake,
      },
      pair: { error: 'L3-uncorrected', corrected: 'L3', differs: 'extra order operating form: partnership vs. state company' },
      notes: [],
    };
  }

  // ---------------------------------------------------------------- E. autonomy and foreign trade
  {
    const base = shape.middle!();
    // the mistake: the Tauá ore sold whole to one buyer on its terms (term-export-order, ore section)
    const mistake = withPicks(base, { 'term-export-order': [/keep the yard on its current schedule/i, /give them the whole output/i] });
    out.E = {
      goal: 'Gain export income while retaining independence (partnership railway and mine, ore sold at the market price)',
      mistake: 'Concentrate exposure: give one buyer the whole ore output on its terms at term-export-order',
      base: 'economy-shape `middle`',
      levels: {
        // diversifies (the Arenza customs article) and keeps the port on commercial terms
        L1: withPicks(base, { 'term-arenza': [/sign the customs article/i], 'power-sadrah-port': [/and the port/i, /one berth, on commercial terms/i] }),
        L2: base,
        // no scene revises the ore terms (`export_terms` is read in household-last-winter and written nowhere): the
        // closest available response is to refuse the next dependency offered (the port) and the Zharani credit
        L3: withPicks(mistake, { 'power-sadrah-port': [/and the port/i, /katana. is not for lease/i], 'term-debt-second': [/keep the schedule as it is/i] }),
        L4: mistake,
        // compounded: the port lease, the Zharani memorandum and the Zharani credit
        L5: withPicks(mistake, { 'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i], 'power-sadrah-port': [/and the port/i, /thirty years/i],
          'term-debt-second': [/hear zharan's offer/i] }),
        'L3-uncorrected': mistake,
      },
      pair: { error: 'L3-uncorrected', corrected: 'L3', differs: 'refuses the port lease and the Zharani credit after the ore concession (no ore remedy exists)' },
      notes: [],
    };
  }
  return out;
}

const LEVEL_NAME: Record<string, string> = { L1: 'excellent', L2: 'competent', L3: 'average', L4: 'inexperienced', L5: 'reckless', 'L3-uncorrected': 'pair: error kept' };

/** The +51% / 74% case (economy-shape `careless: concessions, a tax rise and borrowed spending`) with one choice removed at a time. */
export function stressCases(shape: ShapeRoutes): Record<string, Route> {
  const full = shape['careless: concessions, a tax rise and borrowed spending']!();
  const middle = shape.middle!();
  return {
    'S0 full case': full,
    // concessions removed: both projects run as partnerships
    'S1 without concessions (partnerships)': { ...full, control: { project1: 'mixed', project2: 'mixed' } },
    // tax rise removed: no reform this year
    'S2 without the tax rise (no reform)': withPicks(full, { 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i] }),
    // borrowing removed: the existing schedule at 2.3, no Fund mission first
    'S3 without the loan': { ...withPicks(full, { 'term-debt': [/keep the existing schedule/i], 'p2-fund-mission': middle.picks!['p2-fund-mission']! }), debt: undefined, first: (full.first ?? []).filter(id => id !== 'p2-fund-mission') },
    // the bought ceiling and the first expansion removed: the ordinary agreements and the calibrated programmes
    'S4 without the bought ceiling and first expansion': { ...full, deals: { ...full.deals, term_budget: middle.deals!.term_budget! }, budget: { first: middle.budget!.first, mid: full.budget!.mid } },
    // the mid-term expansion removed (it is refused in the full case: the Fund's conditions)
    'S5 without the mid-term expansion request': { ...full, budget: { first: full.budget!.first } },
  };
}

export function runAll(shape: ShapeRoutes): { runs: RunRecord[]; summary: string } {
  const runs: RunRecord[] = [];
  const lines: string[] = [];
  const play = (id: string, family: string, level: string, goal: string, route: Route) => { const r = record(id, family, level, goal, route); runs.push(r); lines.push(summaryRow(r)); return r; };
  for (const [id, fam] of Object.entries(families(shape))) {
    lines.push(`\n### ${id}. ${fam.goal}\n\nMistake: ${fam.mistake}. Base: ${fam.base}. Pair: ${fam.pair.error} vs ${fam.pair.corrected} (${fam.pair.differs}).\n\n${SUMMARY_HEAD}`);
    for (const [lvl, route] of Object.entries(fam.levels)) play(`${id}-${lvl}`, id, LEVEL_NAME[lvl] ?? lvl, fam.goal, route);
  }
  lines.push(`\n### Baseline: the 25 governments (G9x is a forced fixture and is not played) and the two non-operating controls\n\n${SUMMARY_HEAD}`);
  for (const g of governments()) play(g.name.split(' ')[0]!, 'baseline', g.kind, g.name, g.route);
  play('N1', 'control', 'non-operating', 'does not operate (inherited totals)', ignoreEverything());
  play('N2', 'control', 'non-operating', 'does not operate, every total cut', { ...ignoreEverything(), budget: { first: Object.fromEntries(['planning', 'health', 'education', 'justice', 'chief_of_staff', 'defense', 'intelligence'].map(m => [m, 'cut' as Tier])) } });
  lines.push(`\n### Stress test: concessions, a tax rise and borrowed spending, one choice removed at a time\n\n${SUMMARY_HEAD}`);
  for (const [name, route] of Object.entries(stressCases(shape))) play(name.split(' ')[0]!, 'stress', name, 'economy-shape careless: concessions, a tax rise and borrowed spending', route);
  lines.push(`\n### Profitable trade vs political submission\n\n${SUMMARY_HEAD}`);
  const g12 = gov('G12')();
  play('T1', 'trade', 'G12 as calibrated (reserved Zharani slots retained)', 'submission to Zharan', g12);
  play('T2', 'trade', 'G12, one shared departure restored at the dispatch review', 'submission to Zharan, released', withPicks(g12, { 'term-export-dispatch': [/accept one shared departure/i] }));
  play('T3', 'trade', 'middle line, ore at the market price (E-L2)', 'export income with independence', shape.middle!());
  // G17's debt spiral: the same route with each answer the game offers, changing one choice at a time
  lines.push(`
### G17 debt spiral: one remedy at a time

${SUMMARY_HEAD}`);
  const g17 = gov('G17')();
  play('R1', 'g17', 'G17, tax notice 4.3: smaller state and the port sold', 'G17 remedies', withPicks(g17, { 'institution-tax-notice': [/district offices/i, /cut procurement and payroll/i, /sell the katana. port authority/i] }));
  play('R2', 'g17', 'G17, debt crisis: Fund rescue', 'G17 remedies', withPicks(g17, { 'term-crisis-debt': [/ask the fund for a rescue/i] }));
  play('R3', 'g17', 'G17, debt crisis: we cannot pay', 'G17 remedies', withPicks(g17, { 'term-crisis-debt': [/we cannot pay/i] }));
  play('R4', 'g17', 'G17, no Fund draw at 2.3', 'G17 remedies', { ...withPicks(g17, { 'term-debt': [/keep the existing schedule/i] }), debt: undefined });
  play('R5', 'g17', 'G17, no tax cut (no reform)', 'G17 remedies', withPicks(g17, { 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i] }));
  return { runs, summary: lines.join('\n') };
}
