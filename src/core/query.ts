import { deterrence } from './deterrence';
import { evalExpr, parseExpr, truthy, toNum, type Expr, type Value } from './expr';
import { isAllRegions, normId, resolveActor, resolveCountry, resolveRegion } from './ids';
import { AXES } from './tuning';
import { arrearsRatio, debtRelief, debtState, debtStress, lendersClosed } from './fiscal';
import type { GameState, Region, RegionIndex } from './types';
import { REGION_INDICES } from './types';

export function domesticRegions(state: GameState): Region[] {
  const regions = Object.values(state.regions);
  return state.flags.tekoku_external_jurisdiction ? regions.filter(region => region.id !== 'tekoku') : regions;
}

/** Population-weighted national average of a regional index. */
export function nationalAvg(state: GameState, index: RegionIndex): number {
  const regions = domesticRegions(state);
  if (regions.length === 0) return 0;
  if (index === 'population') return regions.reduce((s, r) => s + r.population, 0);
  if (index === 'output') return regions.reduce((s, r) => s + r.output, 0);
  const pop = regions.reduce((s, r) => s + r.population, 0);
  if (pop <= 0) return regions.reduce((s, r) => s + r[index], 0) / regions.length;
  return regions.reduce((s, r) => s + r[index] * r.population, 0) / pop;
}

export function nationalApproval(state: GameState): number {
  return nationalAvg(state, 'approval');
}

function regionIndexName(s: string): RegionIndex | undefined {
  const n = normId(s);
  if (n === 'conditions_of_living' || n === 'col') return 'col';
  if (n === 'infra') return 'infrastructure';
  if (n === 'pop') return 'population';
  return (REGION_INDICES as readonly string[]).includes(n) ? (n as RegionIndex) : undefined;
}

export interface ResolveExtra {
  /** extra variables (e.g. `target` inside free actions) */
  vars?: Record<string, Value>;
  /** id of the scene currently being played (for `seen.` shortcuts) */
  sceneId?: string;
}

/** Resolve a variable name used in an expression against the game state. Unknown names are 0/false. */
export function resolveVar(state: GameState, name: string, extra: ResolveExtra = {}): Value | undefined {
  if (extra.vars && name in extra.vars) return extra.vars[name];
  // index@region
  const at = name.indexOf('@');
  if (at > 0) {
    const idx = regionIndexName(name.slice(0, at));
    const reg = name.slice(at + 1);
    if (!idx) return 0;
    if (isAllRegions(reg)) return nationalAvg(state, idx);
    const rid = resolveRegion(state, reg);
    return rid ? (state.regions[rid] as Region)[idx] : 0;
  }
  const low = name.toLowerCase();
  if (low === 'chapter') return state.chapter;
  if (low === 'turn') return state.turn;
  if (low === 'turnindex') return state.turnIndex;
  if (low === 'approval') return nationalApproval(state);
  const dot = name.indexOf('.');
  if (dot > 0) {
    const head = name.slice(0, dot).toLowerCase();
    const rest = name.slice(dot + 1);
    switch (head) {
      case 'flag':
      case 'flags':
        return state.flags[rest] ?? state.flags[normId(rest)];
      case 'seen':
        return state.flags[name];
      case 'compass': {
        const ax = rest.toUpperCase();
        return (AXES as readonly string[]).includes(ax) ? state.compass[ax as keyof typeof state.compass] : 0;
      }
      case 'resource':
      case 'resources':
        return state.resources[rest.toUpperCase() as keyof typeof state.resources] ?? 0;
      case 'loyalty':
      case 'opinion':
      case 'suspicion':
      case 'capacity':
      case 'seats': {
        const id = resolveActor(state, rest);
        if (!id) return 0;
        const a = state.actors[id]!;
        const stat = head === 'opinion' ? 'loyalty' : head;
        return (a[stat as 'loyalty'] as number | undefined) ?? 0;
      }
      case 'relation':
      case 'trade':
      case 'aggressiveness': {
        const id = resolveCountry(state, rest);
        return id ? state.countries[id]![head] : 0;
      }
      case 'deterrence': {
        // what Kunasai's strength takes off this neighbour's readiness to act (core/deterrence.ts)
        const id = resolveCountry(state, rest);
        return id ? deterrence(state, state.countries[id]!) : 0;
      }
      case 'since': {
        // how far a simulated quantity has moved since inauguration day: `since.relation.mondrath`,
        // `since.aggressiveness.tarev`, `since.opinion.nf`, `since.capacity.nf`, and `since.stability` (the
        // country's order, weighted by people, against each state's start of term)
        if (rest === 'stability') {
          const regions = domesticRegions(state);
          const pop = regions.reduce((s, r) => s + r.population, 0) || 1;
          return regions.reduce((s, r) => { const b = state.flags['baseline.stability.' + r.id]; return s + (r.stability - (typeof b === 'number' ? b : r.stability)) * r.population; }, 0) / pop;
        }
        const cut = rest.indexOf('.');
        const stat = rest.slice(0, cut), who = rest.slice(cut + 1);
        if (stat === 'relation' || stat === 'aggressiveness') {
          const id = resolveCountry(state, who);
          const c = id ? state.countries[id]! : undefined;
          if (!c) return 0;
          return stat === 'relation' ? c.relation - (c.relationStart ?? c.relation) : c.aggressiveness - (c.aggressivenessStart ?? c.aggressiveness);
        }
        const id = resolveActor(state, who);
        const a = id ? state.actors[id]! : undefined;
        if (!a) return 0;
        return stat === 'capacity' ? a.capacity - (a.capacityStart ?? a.capacity) : a.loyalty - (a.opinionStart ?? a.loyalty);
      }
      case 'done':
      case 'scene':
        return state.completedScenes.includes(rest);
      case 'crisis': {
        const [cid, field] = rest.split('.');
        const c = state.crisis[cid!];
        if (!c) return 0;
        return field === 'fired' ? c.fired : c.meter;
      }
      case 'national':
      case 'nation': {
        // figures of the whole country (core/turn.ts): strength, culture, technology
        if (rest === 'military') return state.nation.militaryProwess ?? 0;
        if (rest === 'culture') return state.nation.culturalPower;
        if (rest === 'technology') return state.nation.technology ?? 0;
        // graft and scandal (src/game/integrity.ts): a deed recorded since the last step counts already
        if (rest === 'graft') return Math.max(0, (state.nation.graft ?? 0) + (typeof state.flags.corruption === 'number' ? state.flags.corruption : 0) - (state.nation.graftDeeds ?? 0));
        if (rest === 'scandal') return state.nation.scandal ?? 0;
        const idx = regionIndexName(rest);
        return idx ? nationalAvg(state, idx) : 0;
      }
      case 'tax':
        return rest === 'trade' ? state.taxes.trade : state.taxes.domestic;
      case 'fiscal':
        // the debt meter and the unpaid bills, as the crises and the scenes read them (core/fiscal.ts)
        switch (rest) {
          case 'debt_stress': return debtStress(state);
          case 'debt_relief': return debtRelief(state);
          case 'debt_state': return debtState(state);
          case 'lenders_closed': return lendersClosed(state);
          case 'arrears_ratio': return arrearsRatio(state);
          default: return 0;
        }
      default: {
        // <region>.<index>, <country>.<stat>, <actor>.<stat>
        const rid = resolveRegion(state, head);
        const idx = regionIndexName(rest);
        if (rid && idx) return state.regions[rid]![idx];
        const cid = resolveCountry(state, head);
        if (cid && ['relation', 'trade', 'aggressiveness'].includes(rest)) return state.countries[cid]![rest as 'relation'];
        const aid = resolveActor(state, head);
        if (aid) {
          const st = rest === 'opinion' ? 'loyalty' : rest;
          const v = state.actors[aid]![st as 'loyalty'];
          if (typeof v === 'number') return v;
        }
        // dotted flag names
        return state.flags[name];
      }
    }
  }
  if (['PT', 'FC', 'IPI', 'EPI'].includes(name)) return state.resources[name as 'PT'];
  // bare identifier = flag (Notion convention: [show if: fontes_fiscal_pact])
  return state.flags[name] ?? state.flags[normId(name)];
}

const cache = new Map<string, Expr>();
export function compile(src: string): Expr {
  let e = cache.get(src);
  if (!e) {
    e = parseExpr(src);
    cache.set(src, e);
  }
  return e;
}

export function evaluate(state: GameState, expr: Expr | string | undefined, extra: ResolveExtra = {}): Value {
  if (expr === undefined) return true;
  const e = typeof expr === 'string' ? compile(expr) : expr;
  return evalExpr(e, (n) => resolveVar(state, n, extra));
}

export function test(state: GameState, expr: Expr | string | undefined, extra: ResolveExtra = {}): boolean {
  if (expr === undefined || expr === '') return true;
  return truthy(evaluate(state, expr, extra));
}

export function num(state: GameState, expr: Expr | string, extra: ResolveExtra = {}): number {
  return toNum(evaluate(state, expr, extra));
}
