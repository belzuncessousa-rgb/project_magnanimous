// The benches' side-demands (author, 2 December 2026): what each party asks for itself, outside the constitutional
// text, when Lara and Mertens receive it before the drafting table (`party-benches-rooms`, 4.1).
//
// The scene writes `side.<party>.<id> = true` for each demand Lara accepts and counts them in `sides_taken` (Mertens
// carries three promises at most). This file turns an accepted demand into a debt on the existing list
// (`bench_debt.<party>`, collected at the coalition calendar of 6.2) and, when that list is answered, gives each
// demand its own consequence: a visible one when the list was honoured, a harder one when it was broken.
// What a promise is worth on the vote is not here and not a flag: accepting one raises the party's opinion rest
// value in the scene, and the vote reads the opinion (src/game/politics.ts AGREEABILITY).
import { applyEffect, type Effect } from '../core/effects';
import type { GameState } from '../core/types';

export interface SideDemand {
  party: string;
  /** what the bench asked for, as Mertens would write it on his sheet */
  label: string;
  /** the kind of debt it leaves on the list of 6.2; `null` is a deed done on the day (nothing is owed afterwards) */
  debt: 'deal' | 'ministry' | null;
  /** the demand of another bench that asks for the same thing: only one of the two can be accepted */
  conflicts?: string;
  /** applied once when the list is honoured */
  kept: Effect[];
  /** applied once when the list is broken, on top of what the calendar itself costs */
  broken: Effect[];
}

// Every consequence is a move of a simulated variable (author, 2 December 2026: decisions become numbers through the
// simulation). Kept: the thing that was promised exists (infrastructure and living conditions do not drift, so a
// plain move is lasting; opinions move by their rest value). Broken: the party's opinion of Lara falls for good
// (`rv`), below where it stood before the promise, and its home state's approval rests lower.
const built = (regions: string[], delta: number): Effect => ({ type: 'region', index: 'infrastructure', regions, delta });
const living = (regions: string[], delta: number): Effect => ({ type: 'region', index: 'col', regions, delta });
const heard = (regions: string[], delta: number): Effect => ({ type: 'region', index: 'approval', regions, delta, rv: true });
const opinion = (actor: string, delta: number): Effect => ({ type: 'actor', actor, stat: 'loyalty', delta, rv: true });
/** what a broken promise costs in the party's lasting opinion: more than the promise gave */
const BROKEN = -8;

/** Every side-demand, keyed `<party>.<id>` as in the flag `side.<party>.<id>`. The conflicts are pairs over one
 *  scarce thing: the next federal road (Tekoku's border or Tapira's farms), the one new line in Social Programmes
 *  (the Vanguard's housing or Faith and Family's centres), the order of the district works list (the OPP's
 *  districts or the Movement's), and how offices are filled (a ministry promised to the OPP or the Alliance's
 *  audit posts by competition). What accepting one is worth is in the scene: the party's opinion rest value. */
export const SIDE_DEMANDS: Record<string, SideDemand> = {
  'pm.districts': { party: 'pm', label: "the Movement's districts first on the works list", debt: 'deal', conflicts: 'opp.works',
    kept: [built(['mognagna', 'ibira'], 1)], broken: [opinion('pm', BROKEN), heard(['mognagna'], -2)] },
  'opp.ministry': { party: 'opp', label: 'a ministry, later', debt: 'ministry', conflicts: 'ca.audit',
    kept: [], broken: [opinion('opp', BROKEN)] },
  'opp.works': { party: 'opp', label: "the OPP's districts first on the works list", debt: 'deal', conflicts: 'pm.districts',
    kept: [built(['ibicui', 'tekoku'], 1)], broken: [opinion('opp', BROKEN)] },
  'cp.farms': { party: 'cp', label: 'the federal road to the farm districts of Tapira', debt: 'deal', conflicts: 'nf.road',
    kept: [built(['tapira'], 2)], broken: [opinion('cp', BROKEN), heard(['tapira'], -2)] },
  'nf.road': { party: 'nf', label: 'the border road in Tekoku', debt: 'deal', conflicts: 'cp.farms',
    kept: [built(['tekoku'], 2)], broken: [opinion('nf', BROKEN), heard(['tekoku'], -2)] },
  'nf.statement': { party: 'nf', label: 'a public statement that no state is ranked behind another', debt: null, kept: [], broken: [] },
  'fff.centres': { party: 'fff', label: 'the family centres in Social Programmes', debt: 'deal', conflicts: 'cv.housing',
    kept: [living(['mognagna'], 1)], broken: [opinion('fff', BROKEN), heard(['mognagna'], -1)] },
  'ca.audit': { party: 'ca', label: 'the audit office posts filled by competition', debt: 'deal', conflicts: 'opp.ministry',
    kept: [opinion('media', 1)], broken: [opinion('ca', BROKEN), opinion('media', -1)] },
  'cv.housing': { party: 'cv', label: 'the housing line in Social Programmes', debt: 'deal', conflicts: 'fff.centres',
    kept: [living(['ibira'], 1)], broken: [opinion('cv', BROKEN), heard(['ibira'], -2)] },
  'cv.council': { party: 'cv', label: "the Vanguard's seat on the wage council", debt: 'deal',
    kept: [opinion('unions', 1)], broken: [opinion('cv', BROKEN), opinion('unions', -1)] },
};

/** The most promises Mertens will carry into one text (`party-benches-rooms` hides the rest with `[show if:]`). */
export const SIDES_MAX = 3;

const DEBT_WEIGHT: Record<string, number> = { appeal: 0, deal: 1, money: 2, ministry: 3 };

/** The accepted demands, as `<party>.<id>` keys. */
export function acceptedSideDemands(state: GameState): string[] {
  return Object.keys(SIDE_DEMANDS).filter(key => state.flags['side.' + key] === true);
}

/** Write each newly accepted demand on the list of bench debts. A bench that was owed before it was promised
 *  anything in its room is marked (`bench_owed_before.<party>`): it asks more (politics.ts owedBench). */
export function recordSideDemands(state: GameState): void {
  const f = state.flags;
  for (const key of acceptedSideDemands(state)) {
    if (f['side_recorded.' + key]) continue;
    f['side_recorded.' + key] = true;
    const demand = SIDE_DEMANDS[key]!;
    const party = demand.party;
    const before = f['bench_debt.' + party] as string | undefined;
    const first = !acceptedSideDemands(state).some(other => other !== key && SIDE_DEMANDS[other]!.party === party && f['side_recorded.' + other]);
    if (first && before !== undefined) f['bench_owed_before.' + party] = true;
    if (!demand.debt) continue;
    if (before === undefined || !(before in DEBT_WEIGHT) || DEBT_WEIGHT[demand.debt]! >= DEBT_WEIGHT[before]!) {
      f['bench_debt.' + party] = demand.debt;
      f['bench_debt_bill.' + party] = 'term_pec';
    }
    f['bench_debt.any'] = true;
  }
}

/** When the list of 6.2 has its answer, each side-demand on it has its own: `side_kept.<party>` and the demand's
 *  visible effect when the list was honoured; `side_broken.<party>` and the harder one when it was broken (the
 *  party's opinion rests lower from then on, and every later favour costs more, politics.ts). A list kept open
 *  (`renegotiated`) settles nothing. Runs once. */
export function settleSideDemands(state: GameState): void {
  const f = state.flags;
  if (f.sides_settled || (f.bench_debts !== 'honoured' && f.bench_debts !== 'broken')) return;
  const kept = f.bench_debts === 'honoured';
  for (const key of acceptedSideDemands(state)) {
    const demand = SIDE_DEMANDS[key]!;
    if (!demand.debt) continue;
    // a bench that was promised two things loses its opinion of her once, not twice
    const again = !kept && f['side_broken.' + demand.party] === true;
    for (const effect of kept ? demand.kept : demand.broken) {
      if (again && effect.type === 'actor' && effect.actor === demand.party) continue;
      applyEffect(state, effect);
    }
    f[(kept ? 'side_kept.' : 'side_broken.') + demand.party] = true;
    f[(kept ? 'side_kept.' : 'side_broken.') + key] = true;
  }
  f.sides_settled = true;
}

/** After every scene and at every turn (src/game/term-story.ts). */
export function benchesStep(state: GameState): void {
  recordSideDemands(state);
  settleSideDemands(state);
}
