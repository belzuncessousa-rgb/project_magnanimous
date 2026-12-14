import { rememberHighs } from './milestones';
import type { Expr } from './expr';
import { isAllRegions, normId, resolveActor, resolveCountry, resolveRegion } from './ids';
import { domesticRegions, test, type ResolveExtra } from './query';
import { AXES, TUNING, clamp, type Axis } from './tuning';
import type { FlagValue, GameState, Region, RegionIndex, ResourceId } from './types';

export type ResourceAmounts = Partial<Record<ResourceId, number>>;

export type Effect =
  | { type: 'compass'; axis: Axis; delta: number }
  /** shock delta on a regional index; `rv` = permanent change of the rest value ("Events" term) */
  | { type: 'region'; index: RegionIndex; delta: number; regions: string[] | 'all'; rv?: boolean }
  | { type: 'actor'; actor: string; stat: 'loyalty' | 'suspicion' | 'capacity' | 'seats'; delta: number; rv?: boolean }
  | { type: 'country'; country: string; stat: 'relation' | 'trade' | 'aggressiveness'; delta: number; rv?: boolean }
  | { type: 'flag'; name: string; op: '=' | '+=' | '-='; value: FlagValue }
  | { type: 'resource'; amounts: ResourceAmounts }
  | { type: 'tax'; which: 'domestic' | 'trade'; delta: number }
  | { type: 'news'; paper?: string; id: string }
  | { type: 'popup'; id: string }
  | { type: 'embargo'; country: string; value: boolean }
  /** a figure of the whole country: `[nation military +0.3]`, `[nation technology +0.2]` */
  | { type: 'nation'; stat: 'military' | 'technology'; delta: number }
  /** UI request: `[open: budget]` → {action:'open', arg:'budget'}, `[vote: bill]` → {action:'vote', arg:'bill'} */
  | { type: 'ui'; action: string; arg: string };

/** An effect gated by an optional `[if: expr]`. */
export interface CondEffect {
  effect: Effect;
  cond?: Expr;
}

export interface ApplyContext extends ResolveExtra {
  /** substitution for the `target` placeholder (free actions) */
  target?: string;
  warn?: (msg: string) => void;
  /** receives `ui` effects (the scene runner turns them into a pause for the UI) */
  onUi?: (action: string, arg: string) => void;
}

const LOYALTY = { min: -10, max: 10 };
/** regional indices that are stocks: what is built, taught or provided stays until something takes it away */
/** what a point of each stock is worth in living conditions (core/turn.ts colFormula) */
const COL_WEIGHT: Record<string, number> = {
  education: TUNING.region.col.education, infrastructure: TUNING.region.col.infrastructure,
  health: TUNING.region.colExtra.health, household: TUNING.region.colExtra.household,
};
const STOCKS: readonly string[] = ['education', 'infrastructure', 'health', 'household', 'population'];

function sub(name: string, ctx: ApplyContext): string {
  if (ctx.target && /^(\$?target|\{target\})$/i.test(name.trim())) return ctx.target;
  return name;
}

/** The education target after a sustained input of `delta` points: gains saturate above TUNING.education
 *  .saturationFrom (none left at 100), losses do not; the target stays in 0..100. A state from before the target
 *  existed (no base) starts from its value. */
export function educationTarget(r: Region, delta: number): number {
  const E = TUNING.education;
  const target = Number.isFinite(r.base.education) ? r.base.education : r.education;
  let gain = delta;
  if (delta > 0 && target + delta > E.saturationFrom) {
    // the part above the threshold is scaled by the room left at its midpoint
    const below = Math.max(0, E.saturationFrom - target);
    const above = delta - below;
    const mid = Math.max(target, E.saturationFrom) + above / 2;
    gain = below + above * Math.max(0, (100 - mid) / (100 - E.saturationFrom));
  }
  return clamp(target + gain, 0, 100);
}

export function regionIds(state: GameState, regions: string[] | 'all', ctx: ApplyContext = {}): string[] {
  if (regions === 'all') return domesticRegions(state).map(region => region.id);
  const out: string[] = [];
  for (const raw of regions) {
    const name = sub(raw, ctx);
    if (isAllRegions(name)) return domesticRegions(state).map(region => region.id);
    const id = resolveRegion(state, name);
    if (id) out.push(id);
    else ctx.warn?.(`Unknown region '${raw}'`);
  }
  return out;
}

function clampRegion(index: RegionIndex, v: number): number {
  if (index === 'output' || index === 'population') return Math.max(0, v);
  return clamp(v, 0, 100);
}

export function applyEffect(state: GameState, e: Effect, ctx: ApplyContext = {}): void {
  switch (e.type) {
    case 'compass': {
      const { min, max } = TUNING.compass;
      state.compass[e.axis] = clamp(state.compass[e.axis] + e.delta, min, max);
      return;
    }
    case 'region': {
      for (const id of regionIds(state, e.regions, ctx)) {
        const r = state.regions[id]!;
        if (e.index === 'education' && e.rv && TUNING.education.enabled) {
          // a sustained input (FIN-01): it moves where schooling is heading; the value follows at the turn's end
          r.base.education = educationTarget(r, e.delta);
        } else if (STOCKS.includes(e.index)) {
          // a stock has no rest value of its own: built or lost, it stays (with or without `rv`)
          const before = r[e.index] ?? TUNING.region.colInputStart;
          r[e.index] = clampRegion(e.index, before + e.delta);
          if (e.index === 'education') {
            const target = Number.isFinite(r.base.education) ? r.base.education : before;
            r.base.education = clampRegion('education', target + e.delta);
          }
          // living conditions follow their formula at once (the turn's end recomputes the whole of it)
          const weight = COL_WEIGHT[e.index];
          if (weight) r.col = clampRegion('col', r.col + (r[e.index] - before) * weight);
        } else if (e.rv) {
          if (e.index in r.base) r.base[e.index as keyof typeof r.base] += e.delta;
          if (e.index === 'col') r.col = clampRegion('col', r.col + e.delta);
        } else {
          r[e.index] = clampRegion(e.index, r[e.index] + e.delta);
          // CoL has no drift: a shock is a lasting change to its formula offset
          if (e.index === 'col') r.base.col += e.delta;
        }
      }
      if (e.index === 'approval' && !e.rv) rememberHighs(state);
      return;
    }
    case 'actor': {
      const id = resolveActor(state, sub(e.actor, ctx));
      if (!id) { ctx.warn?.(`Unknown character/faction '${e.actor}'`); return; }
      const a = state.actors[id]!;
      if (e.stat === 'seats') { a.seats = Math.max(0, (a.seats ?? 0) + e.delta); return; }
      if (e.rv && (e.stat === 'loyalty' || e.stat === 'capacity')) a.base[e.stat] += e.delta;
      if (e.stat === 'loyalty') a.loyalty = clamp(a.loyalty + e.delta, LOYALTY.min, LOYALTY.max);
      else a[e.stat] = clamp(a[e.stat] + e.delta, 0, 100);
      return;
    }
    case 'country': {
      const id = resolveCountry(state, sub(e.country, ctx));
      if (!id) { ctx.warn?.(`Unknown country '${e.country}'`); return; }
      const c = state.countries[id]!;
      if (e.stat === 'relation') {
        // relation has no drift: events change its formula offset
        c.base.relation += e.delta;
        c.relation = clamp(c.relation + e.delta, TUNING.country.relationMin, TUNING.country.relationMax);
      } else if (e.stat === 'aggressiveness') {
        if (e.rv) c.base.aggressiveness += e.delta;
        c.aggressiveness = clamp(c.aggressiveness + e.delta, -10, 10);
      } else {
        c.trade = Math.max(0, c.trade + e.delta);
      }
      return;
    }
    case 'flag': {
      const name = e.name;
      if (e.op === '=') state.flags[name] = e.value;
      else {
        const cur = state.flags[name];
        const n = typeof cur === 'number' ? cur : cur === true ? 1 : 0;
        const d = typeof e.value === 'number' ? e.value : Number(e.value) || 0;
        state.flags[name] = e.op === '+=' ? n + d : n - d;
      }
      return;
    }
    case 'resource': {
      for (const [k, v] of Object.entries(e.amounts)) {
        const key = k as ResourceId;
        state.resources[key] = Math.max(0, state.resources[key] + (v ?? 0));
      }
      return;
    }
    case 'tax': {
      const range = e.which === 'domestic' ? TUNING.taxes.domesticRange : TUNING.taxes.tradeRange;
      if (state.flags.tax_reformed === 2 && e.delta > 0) state.flags.rates_raised_after_cut = true;
      state.taxes[e.which] = clamp(+(state.taxes[e.which] + e.delta).toFixed(4), range[0], range[1]);
      return;
    }
    case 'news':
      state.newsQueue.push({ paper: e.paper, id: e.id });
      return;
    case 'popup':
      if (!state.popupQueue.includes(e.id)) state.popupQueue.push(e.id);
      return;
    case 'ui':
      ctx.onUi?.(e.action, e.arg);
      return;
    case 'nation': {
      const n = state.nation;
      if (e.stat === 'military') n.militaryProwess = clamp((n.militaryProwess ?? 0) + e.delta, 0, 100);
      else n.technology = Math.max(0, (n.technology ?? 0) + e.delta);
      if (e.stat === 'military') rememberHighs(state);
      return;
    }
    case 'embargo': {
      const id = resolveCountry(state, sub(e.country, ctx));
      if (id) {
        state.countries[id]!.embargo = e.value;
        if (e.value) state.countries[id]!.trade = 0;
      }
      return;
    }
  }
}

/**
 * Applies one batch of effects: a choice, a line, a programme's start. When the batch moves the president's compass,
 * each move is recorded as a pending impulse for the states to answer (recordCompassImpulse). The states it affects
 * are all of them, unless the same batch carries regional effects (tokens with `@ region`): then only those regions.
 */
export function applyEffects(state: GameState, effects: CondEffect[], ctx: ApplyContext = {}): void {
  const moves: [Axis, number][] = [];
  const scope = new Set<string>();
  for (const ce of effects) {
    if (ce.cond && !test(state, ce.cond, { ...ctx, vars: { ...ctx.vars, ...(ctx.target ? { target: ctx.target } : {}) } })) continue;
    const e = ce.effect;
    if (e.type === 'compass') {
      const before = state.compass[e.axis];
      applyEffect(state, e, ctx);
      // what she actually moved: nothing at the end of the axis
      if (state.compass[e.axis] !== before) moves.push([e.axis, state.compass[e.axis] - before]);
      continue;
    }
    if (e.type === 'region' && e.regions !== 'all') for (const id of regionIds(state, e.regions, { target: ctx.target })) scope.add(id);
    applyEffect(state, e, ctx);
  }
  for (const [axis, delta] of moves) recordCompassImpulse(state, axis, delta, scope.size ? [...scope] : undefined);
}

/** The most impulses kept at once: a game that never resolves them (outside the full term) does not grow without end. */
const IMPULSE_LIMIT = 64;

/**
 * Records a move of the president's compass on one axis as a pending impulse (author direction D5, point 4).
 * `regions` narrows the states it affects; by default it is every state still in the country.
 */
export function recordCompassImpulse(state: GameState, axis: Axis, delta: number, regions?: string[]): void {
  if (!delta) return;
  const domestic = domesticRegions(state).map(region => region.id);
  const ids = regions?.length ? regions.filter(id => domestic.includes(id)) : domestic;
  if (!ids.length) return;
  const start = Object.fromEntries(ids.map(id => [id, { col: state.regions[id]!.col, output: state.regions[id]!.output }]));
  const pending = (state.compassImpulses ??= []);
  pending.push({ axis, delta, turn: state.turnIndex, regions: ids, start });
  if (pending.length > IMPULSE_LIMIT) pending.splice(0, pending.length - IMPULSE_LIMIT);
}

export function canAfford(state: GameState, cost: ResourceAmounts): boolean {
  return Object.entries(cost).every(([k, v]) => state.resources[k as ResourceId] >= (v ?? 0));
}

export function pay(state: GameState, cost: ResourceAmounts): void {
  for (const [k, v] of Object.entries(cost)) state.resources[k as ResourceId] = Math.max(0, state.resources[k as ResourceId] - (v ?? 0));
}

export function isAxis(s: string): s is Axis {
  return (AXES as readonly string[]).includes(s.toUpperCase());
}

export { normId };
