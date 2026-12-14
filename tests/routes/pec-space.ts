// The package space of the constitutional vote: every package a draft can file, and for each the cheapest set of whip
// deals that carries it (ported from docs/story/arcs/mechanics-pec.md, appendix A.2 and A.5). Shared by
// pec-package.test.ts; kept out of the test file so the walks can import it without re-running that suite.
import { content, runRoute, type Route } from './harness';
import { canAfford, type ResourceAmounts } from '../../src/core/effects';
import type { GameState } from '../../src/core/types';
import { CONSTITUTIONAL, dealsCost, projectVote, whipOptions, yesSeats } from '../../src/game/politics';

export const pec = content.bills.find(b => b.id === 'term_pec')!;

/** A package as the draft flags the scenes write (see the note on `term_pec` in content/bills.json). */
export interface Package {
  seats?: 'equal' | 'output' | 'population';
  count?: boolean;
  authority?: 'shared' | 'state';
  finance?: 'retention' | 'equalization';
  veto?: 'line_item' | 'restricted';
  decrees?: 'review' | 'restricted';
  immunity?: 'senate' | 'president' | 'both';
  religion?: 'communion' | 'tabernacle' | 'secular';
  service?: 'merit';
}

export function withPackage(state: GameState, p: Package): GameState {
  const s: GameState = JSON.parse(JSON.stringify(state));
  for (const key of Object.keys(s.flags)) if (/^pec_/.test(key)) delete s.flags[key];
  s.flags.pec_representation = p.seats ?? 'equal';
  if (p.count) s.flags.pec_electoral_proposed = true;
  if (p.authority) s.flags.pec_authority = p.authority;
  if (p.finance) s.flags.pec_finance = p.finance;
  if (p.veto) s.flags.pec_veto = p.veto;
  if (p.decrees) s.flags.pec_emergency = p.decrees;
  if (p.immunity) s.flags.pec_immunity = p.immunity;
  if (p.religion) s.flags.pec_religion = p.religion;
  if (p.service) s.flags.pec_service = p.service;
  s.flags.pec_ready = true;
  return s;
}

/** The four outcomes the author asked about. One vote per state is only ever filed beside equal seats. */
export type Outcome = 'equal' | 'output' | 'population' | 'count';
export const OUTCOMES: Outcome[] = ['equal', 'output', 'population', 'count'];

const opt = <T>(...values: T[]): (T | undefined)[] => [undefined, ...values];

/** Every package of one outcome: 2592 each (authority 3 x finance 3 x veto 3 x decrees 3 x immunity 4 x service 2 x religion 4). */
export function packagesOf(outcome: Outcome): Package[] {
  const out: Package[] = [];
  for (const authority of opt<'shared' | 'state'>('shared', 'state'))
    for (const finance of opt<'retention' | 'equalization'>('retention', 'equalization'))
      for (const veto of opt<'line_item' | 'restricted'>('line_item', 'restricted'))
        for (const decrees of opt<'review' | 'restricted'>('review', 'restricted'))
          for (const immunity of opt<'senate' | 'president' | 'both'>('senate', 'president', 'both'))
            for (const service of opt<'merit'>('merit'))
              for (const religion of opt<'communion' | 'tabernacle' | 'secular'>('communion', 'tabernacle', 'secular'))
                out.push({ religion, seats: outcome === 'count' ? 'equal' : outcome, count: outcome === 'count' || undefined, authority, finance, veto, decrees, immunity, service });
  return out;
}

export interface Carried {
  deals: Record<string, string>;
  yes: number;
  /** influence and time spent (IPI + PT), plus one for each promise that costs nothing now ("a ministry, later") */
  cost: number;
  price: ResourceAmounts;
}

/**
 * The cheapest affordable set of deals that carries the filed package, or null when none does. Exhaustive over every
 * bench's menu with the favours cap. Price each bench in the engine before combining its choices.
 */
export function cheapest(state: GameState): Carried | null {
  const rows = projectVote(state, pec, {}).parties;
  // A displayed position is already clamped. Replaying a deal on that number
  // loses opposition below -1 and the ceiling on a swallowed red line.
  const menus = rows.map(row => {
    const base = yesSeats([row]);
    const offers = whipOptions(pec, row.party, state).map(deal => {
      const projected = projectVote(state, pec, { [row.party]: deal.id });
      return { deal, votes: yesSeats(projected.parties.filter(p => p.party === row.party)) };
    });
    return [{ deal: undefined, votes: base }, ...offers.filter(o => o.votes > base)];
  });
  const index = rows.map(() => 0);
  let best: Carried | null = null;
  for (;;) {
    let yes = 0, cost = 0, favours = 0, ipi = 0, pt = 0;
    const deals: Record<string, string> = {};
    rows.forEach((row, i) => {
      const { deal, votes } = menus[i]![index[i]!]!;
      yes += votes;
      if (deal) {
        deals[row.party] = deal.id;
        if (deal.id === 'favours' || deal.id === 'small') favours++;
        ipi += deal.cost.IPI ?? 0; pt += deal.cost.PT ?? 0;
        cost += (deal.cost.IPI ?? 0) + (deal.cost.PT ?? 0) + (Object.keys(deal.cost).length ? 0 : 1);
      }
    });
    if (yes >= CONSTITUTIONAL.required && favours <= CONSTITUTIONAL.favoursMax && (!best || cost < best.cost) &&
        canAfford(state, { IPI: ipi, PT: pt })) best = { deals, yes, cost, price: { IPI: ipi, PT: pt } };
    let k = 0;
    while (k < index.length) { index[k]!++; if (index[k]! < menus[k]!.length) break; index[k] = 0; k++; }
    if (k === index.length) break;
  }
  if (best) {
    const engine = projectVote(state, pec, best.deals).yes;
    if (engine !== best.yes) throw new Error(`replica mismatch: ${best.yes} against the engine's ${engine} for ${JSON.stringify(best.deals)}`);
    if (!canAfford(state, dealsCost(pec, best.deals, state))) throw new Error('replica mismatch: the engine cannot afford the deals');
  }
  return best;
}

export interface OutcomeSummary {
  outcome: Outcome;
  packages: number;
  /** pass with no deal at all */
  free: number;
  /** passable with what Lara holds */
  passable: number;
  cheapest?: { pkg: Package; carried: Carried };
  ceiling: number;
}

export function measure(state: GameState, outcome: Outcome, base: (pkg: Package) => GameState = () => state): OutcomeSummary {
  const summary: OutcomeSummary = { outcome, packages: 0, free: 0, passable: 0, ceiling: 0 };
  for (const pkg of packagesOf(outcome)) {
    const filed = withPackage(base(pkg), pkg);
    summary.packages++;
    const carried = cheapest(filed);
    if (!carried) continue;
    summary.passable++;
    if (carried.cost === 0) summary.free++;
    summary.ceiling = Math.max(summary.ceiling, carried.yes);
    if (!summary.cheapest || carried.cost < summary.cheapest.carried.cost) summary.cheapest = { pkg, carried };
  }
  return summary;
}

/** The picks that file a package at the drafting table (`term-pec-draft`); a merit clause needs the promise at 3.3. */
export function draftPicks(p: Package): Record<string, RegExp[]> {
  const picks: RegExp[] = [p.seats === 'population' ? /weight the senate by population/i : p.seats === 'output' ? /weight the senate by gdp/i : /keep the current distribution/i];
  if (p.authority) picks.push(/take up local powers/i, p.authority === 'state' ? /let states administer/i : /share eligible services/i);
  if (p.finance) picks.push(/take up state finance/i, p.finance === 'retention' ? /retain more receipts/i : /protect equalization/i);
  if (p.veto) picks.push(/take up the veto/i, p.veto === 'line_item' ? /veto on separable lines/i : /override a returned bill/i);
  if (p.decrees) picks.push(/take up temporary orders/i, p.decrees === 'review' ? /require senate review/i : /end temporary orders/i);
  if (p.immunity) picks.push(/take up immunity/i, p.immunity === 'senate' ? /protect sitting senators/i : p.immunity === 'president' ? /protect the president while/i : /protect both/i);
  if (p.religion) picks.push(/take up religion/i, p.religion === 'secular' ? /guarantee a secular/i : new RegExp('name the ' + p.religion, 'i'));
  if (p.service) picks.push(/take up the alliance's selection rule/i, /include the selection rule/i);
  picks.push(/file this draft/i);
  return {
    'party-ca-terms': [p.service ? /selection rule goes in/i : /makes no promise today/i],
    'term-pec-draft': picks,
    'term-pec-vote': [/call the vote/i],
  };
}

/** The state at the moment a scene opens on a played route (the vote screen reads exactly this). */
export function stateAt(scene: string, route: Route): GameState {
  let snapshot: GameState | undefined;
  runRoute({
    ...route,
    setup: game => {
      route.setup?.(game);
      const start = game.startScene.bind(game);
      game.startScene = (id, options) => {
        if (id === scene && !snapshot) snapshot = JSON.parse(JSON.stringify(game.state));
        return start(id, options);
      };
    },
  });
  if (!snapshot) throw new Error(`the route never opened ${scene}`);
  return snapshot;
}
