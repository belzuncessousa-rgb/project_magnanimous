// FIN-01 diagnostics (docs/collab/FIN-01.md): the route sample, an observer that reads the state at the start of
// every turn (what the scenes of that turn read), and the campus routes. Used by tests/routes/fin01.test.ts.
import type { Game } from '../../src/game/game';
import type { GameState } from '../../src/core/types';
import { paidShare } from '../../src/core/fiscal';
import { hubDelivery, hubInputs, hubLocalEducation, hubReadiness, hubStaff, hubOperating } from '../../src/game/hub';
import { runRoute, type Route } from './harness';
import { families, type ShapeRoutes } from './bal01-routes';
import { governments } from './election-governments';
import { investmentRoute } from './builders';
import { nationalAvg } from '../../src/core/query';
import { ignoreEverything } from './crisis-log';

export const STATES = ['tekoku', 'ibicui', 'mognagna', 'tapira', 'ibira'] as const;
/** the turns ChatGPT gates decisions on (FIN-01 area 1) */
export const CHECKPOINTS = ['3.2', '4.1', '5.3', '6.3', '7.1', '7.3', '8.2'] as const;

export interface TurnView {
  at: string;
  education: Record<string, number>;
  target: Record<string, number>;
  policy: string;
  paid: number;
  hub?: { delivery: number; staff: number; readiness: number; partner: boolean; local: number };
}

export interface Observed {
  id: string;
  family: string;
  seed: number;
  turns: TurnView[];
  end: { gdpPct: number; winner: string; ending: string; educationRecord: string; oreTerms?: string; household: number; approval: number };
}

const r1 = (x: number) => Math.round(x * 10) / 10;
const r3 = (x: number) => Math.round(x * 1000) / 1000;

/** What Education is running: the total, the programmes, who pays. */
export function educationPolicy(s: GameState): string {
  const f = s.flags;
  const progs = [f['initiative.basic_education'] ? 'basic' : '', f['initiative.higher_ed'] ? 'higher' : '', f['initiative.ballistics_institute'] ? 'institute' : ''].filter(Boolean);
  return `${f['budget.education'] ?? (f.first_budget_signed ? '?' : 'inherited')}${progs.length ? '+' + progs.join('+') : ''}${f['control.education'] && f['control.education'] !== 'state' ? ' (' + f['control.education'] + ')' : ''}`;
}

function view(s: GameState): TurnView {
  const at = `${s.chapter}.${s.turn}`;
  const education: Record<string, number> = {}, target: Record<string, number> = {};
  for (const id of STATES) { education[id] = r1(s.regions[id]!.education); target[id] = r1(s.regions[id]!.base.education); }
  const out: TurnView = { at, education, target, policy: educationPolicy(s), paid: r3(paidShare(s)) };
  if (hubOperating(s)) out.hub = { delivery: r3(hubDelivery(s)), staff: r3(hubStaff(s)), readiness: r3(hubReadiness(s)), partner: hubInputs(s).partner, local: r1(hubLocalEducation(s)) };
  return out;
}

const output = (s: GameState) => Object.values(s.regions).reduce((a, r) => a + r.output, 0);

/** Play a route and read the state at the start of every turn (after the turn's preparation, as its scenes see it). */
export function observe(id: string, family: string, route: Route, seed: number): Observed {
  const turns: TurnView[] = [];
  let out0 = 0;
  const trace = runRoute({ ...route, seed, setup: (g: Game) => {
    route.setup?.(g);
    out0 = output(g.state);
    turns.push(view(g.state));
    const start = g.startTurn.bind(g);
    g.startTurn = () => { start(); if (!g.state.ended) turns.push(view(g.state)); };
  } });
  const s = trace.game.state, f = s.flags;
  return { id, family, seed, turns, end: { oreTerms: f.export_terms ? String(f.export_terms) : undefined,
    household: r1(nationalAvg(s, 'household')), approval: r1(nationalAvg(s, 'approval')), gdpPct: r1((output(s) / out0 - 1) * 100), winner: String(f.election_winner ?? '—'), ending: String(f.term_ending ?? '—'), educationRecord: String(f['record.education'] ?? '—') } };
}

/** The sample: the 25 governments, the BAL-01 families, the calibrated lines, the two non-operating controls. */
export function sample(shape: ShapeRoutes): { id: string; family: string; route: Route }[] {
  const out: { id: string; family: string; route: Route }[] = [];
  for (const g of governments()) out.push({ id: g.name.split(' ')[0]!, family: 'government', route: g.route });
  for (const [fam, f] of Object.entries(families(shape))) for (const [lvl, route] of Object.entries(f.levels)) out.push({ id: `${fam}-${lvl}`, family: fam, route });
  for (const name of ['market', 'state', 'middle', 'quiet', 'min-max: output and nothing else']) if (shape[name]) out.push({ id: `shape ${name.split(':')[0]}`, family: 'shape', route: shape[name]!() });
  out.push({ id: 'N1', family: 'control', route: ignoreEverything() });
  out.push({ id: 'N2', family: 'control', route: { ...ignoreEverything(), budget: { first: Object.fromEntries(['planning', 'health', 'education', 'justice', 'chief_of_staff', 'defense', 'intelligence'].map(m => [m, 'cut' as const])) } } });
  return out;
}

// ------------------------------------------------------------------------------------------- campus routes

const MANDATE_HIGHER = { 'term-mandate-education': [/fund research and higher education/i] };
const STRAWBERRY = { 'p3-strawberry': [/research partnership with the universities/i] };
const EXTRA_HUB = { 'term-project-works-second': [/order the technology hub as well/i, /a state company runs it/i], 'term-project-second': [/mognagna water system/i] };
const NO_PARTNER = { 'p3-strawberry': [/the market stays open/i], 'diplomacy-veldmoor-academy': [/set their own rules/i], 'term-mandate-education': [/keep it free/i, /not this year/i] };

/** Campus paths, from the investment line of tests/routes/investment.test.ts (rail first, the hub second). Each differs
 *  from the one before in one input or its timing. */
export function campusRoutes(): Record<string, { note: string; route: Route }> {
  const early = (extra: Route) => investmentRoute('rail', 'sign', 'hub', 'sign', { first: ['term-mandate-education', 'p3-strawberry'], deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { education: 'regular' } }, ...extra, picks: { ...MANDATE_HIGHER, ...STRAWBERRY, ...extra.picks } });
  const order = (extra: Route) => investmentRoute('rail', 'sign', 'water', 'sign', { first: ['term-mandate-education', 'term-project-works-second'], deals: { term_budget: { opp: 'medium-ipi' } }, ...extra, picks: { ...EXTRA_HUB, ...extra.picks } });
  return {
    'C1 second round, prepared early': { note: 'research programme from 2.3, Strawberry as partner, the hub chosen at the second selection (5.3), signed at 6.1', route: early({}) },
    'C2 second round, Veldmoor partner': { note: 'research programme from 2.3, Strawberry declined, the Veldmoor academy accepted at 4.2 and given the laboratories', route: early({ picks: { ...MANDATE_HIGHER, 'p3-strawberry': [/the market stays open/i], 'diplomacy-veldmoor-academy': [/accept the academy/i], 'term-project-site-second': [/veldmoor's academy/i], 'term-project-second': [/technology and university hub/i, /science partnership with veldmoor/i] } }) },
    'C3 extra order, prepared early': { note: 'research programme from 2.3 and Strawberry; the hub bought as an extra order at 6.3', route: order({ budget: { first: { education: 'regular' } }, picks: { ...MANDATE_HIGHER, ...STRAWBERRY } }) },
    'C4 extra order, staff only': { note: 'research programme from 2.3; Strawberry and Veldmoor declined, so no partner', route: order({ budget: { first: { education: 'regular' } }, picks: { ...NO_PARTNER, 'term-mandate-education': [/keep it free/i, /not this year/i, /fund research and higher education/i] } }) },
    'C5 extra order, nothing prepared': { note: 'the extra order with the inherited Education total, no programme, Strawberry and Veldmoor declined', route: order({ picks: { ...NO_PARTNER, 'term-mandate-education': [/keep it free/i, /not this year/i, /keep the current instructions/i] } }) },
    'C6 extra order, staff late': { note: 'as C5, the research programme funded at the final allocation (6.2)', route: order({ first: ['term-final-allocation', 'term-mandate-education', 'term-project-works-second'], budget: { final: { education: 'regular' } }, picks: { ...NO_PARTNER, 'term-mandate-education': [/keep it free/i, /not this year/i, /keep the current instructions/i], 'term-final-allocation': [/open the final allocation/i], 'term-mandate-education-late': [/leave it as it is/i, /fund research and higher education/i] } }) },
  };
}

export const r = { r1, r3 };
