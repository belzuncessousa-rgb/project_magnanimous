// BAL-01 (docs/collab/BAL-01.md): a whole-term recorder for the balance diagnostics. Measurement only: it plays a route
// through the real calendar with tests/routes/harness.ts and reads the state at every turn end. Nothing in src/ is
// changed or patched beyond the same endTurn/startScene wrappers the other route builders use. Builders only: the
// gated runner is tests/routes/bal01.test.ts.
import { content, runRoute, type Route, type Step } from './harness';
import { arrearsRatio, debtBurden, debtExcess } from '../../src/core/fiscal';
import { debtInterestDue, interestRate, scheduledDebtPrincipal, stateIncome } from '../../src/core/turn';
import { submissionParts } from '../../src/game/election';
import { graft, scandal } from '../../src/game/integrity';
import type { Game } from '../../src/game/game';
import type { GameState } from '../../src/core/types';

const REGIONS = ['ibicui', 'mognagna', 'tekoku', 'tapira', 'ibira'] as const;
const r1 = (x: number) => Math.round(x * 10) / 10;
const r2 = (x: number) => Math.round(x * 100) / 100;

const totalOutput = (s: GameState) => Object.values(s.regions).reduce((sum, r) => sum + r.output, 0);
const weighted = (s: GameState, index: 'col' | 'approval' | 'stability' | 'health' | 'household') => {
  const regions = Object.values(s.regions);
  return regions.reduce((sum, r) => sum + r[index] * r.population, 0) / regions.reduce((sum, r) => sum + r.population, 0);
};

export interface TurnRecord {
  /** chapter.turn of the turn end; the figures are read after the turn end resolved (so the last row is the outcome) */
  at: string;
  turnIndex: number;
  gdpPct: number;
  /** turn-on-turn change in national output, % */
  gdpStep: number;
  col: number; approval: number; order: number; health: number; household: number;
  states: Record<string, { col: number; approval: number; order: number; outputPct: number }>;
  cash: number; debt: number;
  /** what the turn end actually paid on the debt (nation.debtPaid) and what the next one is scheduled to pay */
  debtPaid: number; debtServiceDue: number;
  arrears: number; arrearsRatio: number; meter: number; meterExcess: number; rate: number;
  income: number;
  graft: number; scandal: number;
  crisesFired: string[];
  /** crisis warning steps or signals newly published at this turn end */
  warningsPublished: string[];
  /** crisis meters at or above half of their threshold, as a fraction of it */
  hotMeters: Record<string, number>;
  /** BAL-02 experiment A: the shortfall forecast written for the next turn (turns of cash left; 99 none) and the net */
  shortfallIn?: number; netTurn?: number;
}

export interface RunRecord {
  id: string;
  family: string;
  level: string;
  goal: string;
  /** the world seed the run was played with, and the named story outcomes it drew (flags roll.*) */
  seed: number;
  rolls: Record<string, number>;
  /** scene → the preferences the route asked for (regex sources) */
  requested: Record<string, string[]>;
  /** requested preferences that never matched an option the scene offered (alternatives included: noisy) */
  unavailable: { scene: string; pref: string }[];
  /** BAL-02: requested options the scene showed locked or unaffordable, and what was taken instead */
  refused: { at: string; scene: string; wanted: string; taken: string }[];
  /** BAL-02: played scenes where none of the route's requests was taken (the whole intent missed: a stale pick) */
  missedIntent: { scene: string; wanted: string[]; taken: string[] }[];
  /** every scene played and the labels taken, in order */
  selected: { at: string; scene: string; choices: string[] }[];
  harnessWarnings: string[];
  /** BAL-02: a plan the game refused or replaced (budget refused and its reason, default totals signed instead, a debt
   *  screen that offered another policy, deals voted without): the run measured a different plan from the one named */
  substitutions: string[];
  /** BAL-02: hashes of the turn-end history and of the executed choices, to find runs that are the same play */
  historyKey: string; choicesKey: string;
  /** BAL-02: a state written into the game by the route's setup rather than reached through play */
  forced: boolean;
  turns: TurnRecord[];
  crises: { id: string; at: string; firstWarning?: string }[];
  election: {
    /** BAL-02: Lara's actual place on the ballot */
    ballot: 'standing' | 'not standing' | 'withdrawn' | 'no ballot';
    /** BAL-02: what the count did to her: won in round 1 or 2, lost in round 1 or 2, eliminated in round 1, or none */
    outcome: 'won round 1' | 'won runoff' | 'lost round 1' | 'lost runoff' | 'eliminated in round 1' | 'not on the ballot' | 'term ended before the vote';
    nominated?: string; candidate?: string; withdrawn: boolean;
    /** first-round shares when Lara was on the ballot; `no ballot` when the term ended before the vote */
    firstRound?: Record<string, number> | 'no ballot';
    runoff: boolean; laraInRunoff?: boolean | 'eliminated'; runoffShare?: number;
    winner?: string; ending?: string;
  };
  end: {
    gdpPct: number; col: number; approval: number; order: number;
    states: Record<string, { col: number; outputPct: number; approval: number }>;
    cash: number; debt: number; arrears: number; arrearsPeak: number; arrearsPeakAt?: string;
    meterPeak: number; meterExcessPeak: number;
    /** the words the record writes (src/game/record.ts sphereRecord), read at the end; missing ⇒ not written on this route */
    record: Record<string, string | number | boolean>;
    legacy: Record<string, string | number | boolean>;
    submission: { federation: number; zharan: number };
    compassMoved: Record<string, number>;
    /** how far each state has travelled on each axis in answer to her (flags response.<region>.<axis>) */
    regionalResponse: Record<string, string | number | boolean>;
    endingAt: string;
    /** BAL-02: how the term ended: at the count, or early and why (coup, resignation and its reason, removal, death) */
    endingKind: 'election' | 'early';
    earlyCause?: string;
  };
  /** shape of output over the term (see classify below) */
  shape: { decliningRuns: number; longestDecline: number; lastQuarterChange: number; label: string };
  missing: string[];
  /** BAL-02: whatever the experiment asked to read from the final state (record(..., { capture })) */
  captured?: Record<string, unknown>;
}

function seenWarnings(before: GameState['crisis'], after: GameState['crisis']): string[] {
  const out: string[] = [];
  for (const [id, c] of Object.entries(after)) {
    const b = before[id];
    const steps = (c.steps ?? []).length, stepsBefore = (b?.steps ?? []).length;
    if (steps > stepsBefore) out.push(`${id}:step${steps}`);
    if (c.signalled && !b?.signalled) out.push(`${id}:signal`);
  }
  return out;
}

function classify(turns: TurnRecord[], endedEarly: boolean): RunRecord['shape'] {
  let runs = 0, longest = 0, cur = 0;
  for (const t of turns) {
    if (t.gdpStep < 0) { cur++; if (cur === 1) runs++; longest = Math.max(longest, cur); } else cur = 0;
  }
  const n = turns.length, q = Math.max(1, Math.floor(n / 4));
  const last = turns[n - 1]?.gdpPct ?? 0, ref = turns[n - 1 - q]?.gdpPct ?? 0;
  const lastQuarterChange = r1(last - ref);
  const lateDeclines = turns.slice(n - q).filter(t => t.gdpStep < 0).length;
  const early = endedEarly;
  // labels: early collapse (the term ended before the calendar); term-long contraction (output ends below inauguration
  // day after a run of two or more declining turns); end-of-term contraction (output fell over the last quarter of the
  // term, with two or more declining turns in it); consecutive declining turns that were recovered; one-turn slumps
  const label = early ? 'early collapse (term ended before the calendar)'
    : last < 0 && longest >= 2 ? 'term-long contraction'
      : lastQuarterChange < 0 && lateDeclines >= 2 ? 'end-of-term contraction'
        : longest >= 2 ? 'consecutive declining turns, recovered'
          : runs > 0 ? 'temporary slump(s), recovered' : 'no declining turn';
  return { decliningRuns: runs, longestDecline: longest, lastQuarterChange, label };
}

const hash = (text: string) => { let h = 0x811c9dc5; for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, '0'); };
const ELECTORAL = ['reelected', 'defeated', 'handover'];

export function record(id: string, family: string, level: string, goal: string, route: Route, opts: { forced?: boolean; capture?: (s: GameState, base: GameState) => Record<string, unknown> } = {}): RunRecord {
  const turns: TurnRecord[] = [];
  const crises: RunRecord['crises'] = [];
  const firstWarning: Record<string, string> = {};
  let s0: GameState | undefined;
  let compass0: Record<string, number> = {};
  // the count's totals as each round leaves them (the second round deletes the eliminated candidate's total)
  const counts: Record<string, Record<string, number>> = {};
  const trace = runRoute({ ...route, setup: (g: Game) => {
    route.setup?.(g);
    s0 = structuredClone(g.state);
    compass0 = { ...(g.state.compass as Record<string, number>) };
    const complete = g.completeScene.bind(g);
    g.completeScene = (id: string, next?: string) => {
      const out = complete(id, next);
      if (id === 'term-election' || id === 'term-runoff') {
        const t = Object.fromEntries((['lara', 'lucas', 'solano'] as const).filter(c => g.state.flags['election.total.' + c] !== undefined).map(c => [c, Number(g.state.flags['election.total.' + c])]));
        if (Object.keys(t).length) counts[id] = t;
      }
      return out;
    };
    const end = g.endTurn.bind(g);
    g.endTurn = () => {
      const s = g.state, at = `${s.chapter}.${s.turn}`, turnIndex = s.turnIndex;
      const crisisBefore = structuredClone(s.crisis);
      const prevOut = totalOutput(s);
      const result = end();
      const a = g.state;
      const published = seenWarnings(crisisBefore, a.crisis);
      for (const w of published) { const c = w.split(':')[0]!; firstWarning[c] ??= at; }
      for (const c of result.firedCrises) crises.push({ id: c, at, firstWarning: firstWarning[c] });
      const hot: Record<string, number> = {};
      for (const def of content.crises) {
        const c = a.crisis[def.id];
        if (c && def.threshold > 0 && c.meter / def.threshold >= 0.5) hot[def.id] = r2(c.meter / def.threshold);
      }
      const base = s0!;
      const paid = a.nation.debtPaid;
      turns.push({
        at, turnIndex,
        gdpPct: r1(100 * (totalOutput(a) / totalOutput(base) - 1)), gdpStep: r2(100 * (totalOutput(a) / prevOut - 1)),
        col: r1(weighted(a, 'col')), approval: r1(weighted(a, 'approval')), order: r1(weighted(a, 'stability')),
        health: r1(weighted(a, 'health')), household: r1(weighted(a, 'household')),
        states: Object.fromEntries(REGIONS.map(id => { const r = a.regions[id]!; return [id, { col: r1(r.col), approval: r1(r.approval), order: r1(r.stability), outputPct: r1(100 * (r.output / base.regions[id]!.output - 1)) }]; })),
        cash: r1(a.resources.FC), debt: r1(a.nation.debt ?? 0),
        debtPaid: r1((paid?.interest ?? 0) + (paid?.principal ?? 0)), debtServiceDue: r1(debtInterestDue(a) + scheduledDebtPrincipal(a)),
        arrears: r1(Number(a.flags.arrears ?? 0)), arrearsRatio: r2(arrearsRatio(a)), meter: r1(debtBurden(a) * 100), meterExcess: r1(debtExcess(a)), rate: r2(interestRate(a) * 100),
        income: r1(stateIncome(a)), graft: r2(graft(a)), scandal: r2(scandal(a)),
        crisesFired: result.firedCrises, warningsPublished: published, hotMeters: hot,
        ...(typeof a.flags.fiscal_shortfall_in === 'number' ? { shortfallIn: a.flags.fiscal_shortfall_in, netTurn: Number(a.flags.fiscal_net_turn) } : {}),
      });
      return result;
    };
  } });
  const s = trace.game.state, f = s.flags, base = s0!;
  // what was asked and what the scenes actually offered
  const selected = trace.steps.filter(st => st.choices.length).map(st => ({ at: st.at, scene: st.scene, choices: st.choices }));
  const unavailable: RunRecord['unavailable'] = [];
  const played = new Set(trace.played);
  // what the route asked for in the scenes it played (deduplicated)
  const requested = Object.fromEntries(Object.entries(route.picks ?? {}).filter(([k]) => played.has(k)).map(([k, v]) => [k, [...new Set(v.map(re => re.source))]]));
  for (const [scene, prefs] of Object.entries(route.picks ?? {})) {
    if (!played.has(scene)) continue;
    const taken = trace.steps.filter(st => st.scene === scene).flatMap(st => st.choices);
    for (const source of new Set(prefs.map(re => re.source))) if (!taken.some(label => new RegExp(source, 'i').test(label))) unavailable.push({ scene, pref: source });
  }
  const missedIntent: RunRecord['missedIntent'] = [];
  for (const [scene, prefs] of Object.entries(route.picks ?? {})) {
    if (!played.has(scene) || !prefs.length) continue;
    const taken = trace.steps.filter(st => st.scene === scene).flatMap(st => st.choices);
    if (!prefs.some(re => taken.some(label => new RegExp(re.source, 'i').test(label)))) missedIntent.push({ scene, wanted: [...new Set(prefs.map(re => re.source))], taken });
  }
  // election
  const share = (t: Record<string, number> | undefined) => {
    if (!t) return undefined;
    const sum = Object.values(t).reduce((x, y) => x + y, 0) || 1;
    return Object.fromEntries(Object.entries(t).map(([k, v]) => [k, r2(v / sum)]));
  };
  const first = share(counts['term-election']), second = share(counts['term-runoff']);
  const early = !!f.term_ending && !ELECTORAL.includes(String(f.term_ending));
  const ballot: RunRecord['election']['ballot'] = early || !f.election_winner ? 'no ballot' : f.withdrawn ? 'withdrawn' : f.candidate ? 'standing' : 'not standing';
  const won = f.term_ending === 'reelected';
  const outcome: RunRecord['election']['outcome'] = ballot === 'no ballot' ? 'term ended before the vote' : ballot !== 'standing' ? 'not on the ballot'
    : f.runoff ? (f.runoff_lara ? (won ? 'won runoff' : 'lost runoff') : 'eliminated in round 1') : (won ? 'won round 1' : 'lost round 1');
  const election: RunRecord['election'] = {
    ballot, outcome,
    nominated: typeof f.nomination === 'string' ? f.nomination : undefined,
    candidate: typeof f.candidate === 'string' ? f.candidate : undefined,
    withdrawn: !!f.withdrawn,
    firstRound: first ?? (f.term_ending ? 'no ballot' : undefined),
    runoff: !!f.runoff,
    laraInRunoff: f.runoff ? (f.runoff_lara ? true : 'eliminated') : undefined,
    runoffShare: second?.lara,
    winner: typeof f.election_winner === 'string' ? f.election_winner : undefined,
    ending: typeof f.term_ending === 'string' ? f.term_ending : undefined,
  };
  const pick = (re: RegExp) => Object.fromEntries(Object.entries(f).filter(([k]) => re.test(k)).map(([k, v]) => [k, v as string | number | boolean]));
  // the final balance counts: a scene after the last turn end can still add to it (BAL-02)
  const arrearsPeak = Math.max(0, r1(Number(f.arrears ?? 0)), ...turns.map(t => t.arrears));
  const missing: string[] = [];
  if (!Object.keys(pick(/^record\./)).length) missing.push('record.* words not written (term ended before chapter 7 or record never prepared)');
  if (!election.firstRound) missing.push('first-round shares not recorded (no count flags)');
  return {
    refused: trace.refused, missedIntent,
    substitutions: [...new Set(trace.warnings.filter(w => /budget not signed|default totals|signed preference|offers policy|voting without|unaffordable|no affordable option/.test(w)))],
    historyKey: hash(JSON.stringify(turns.map(({ at: _at, ...t }) => t))),
    choicesKey: hash(JSON.stringify(selected.map(x => [x.scene, x.choices]))),
    forced: !!opts.forced,
    id, family, level, goal, seed: trace.seed,
    rolls: Object.fromEntries(Object.entries(f).filter(([k]) => k.startsWith('roll.')).map(([k, v]) => [k.slice(5), r2(Number(v))])),
    requested, unavailable, selected, harnessWarnings: [...new Set(trace.warnings)], turns, crises,
    election,
    end: {
      gdpPct: r1(100 * (totalOutput(s) / totalOutput(base) - 1)), col: r1(weighted(s, 'col') - weighted(base, 'col')),
      approval: r1(weighted(s, 'approval') - weighted(base, 'approval')), order: r1(weighted(s, 'stability') - weighted(base, 'stability')),
      states: Object.fromEntries(REGIONS.map(id => [id, { col: r1(s.regions[id]!.col - base.regions[id]!.col), outputPct: r1(100 * (s.regions[id]!.output / base.regions[id]!.output - 1)), approval: r1(s.regions[id]!.approval - base.regions[id]!.approval) }])),
      cash: r1(s.resources.FC), debt: r1(s.nation.debt ?? 0), arrears: r1(Number(f.arrears ?? 0)), arrearsPeak,
      arrearsPeakAt: arrearsPeak > 0 ? (turns.find(t => t.arrears === arrearsPeak)?.at ?? `${s.chapter}.${s.turn} (final)`) : undefined,
      meterPeak: Math.max(...turns.map(t => t.meter)), meterExcessPeak: Math.max(...turns.map(t => t.meterExcess)),
      record: pick(/^record\./), legacy: pick(/^legacy\./), submission: submissionParts(s),
      regionalResponse: pick(/^response\./),
      compassMoved: Object.fromEntries(Object.entries(s.compass as Record<string, number>).map(([k, v]) => [k, r2(v - (compass0[k] ?? 0))])),
      endingAt: `${s.chapter}.${s.turn}`,
      endingKind: early ? 'early' : 'election',
      earlyCause: early ? String(f.term_ending) + (f.resignation_reason ? ` (${f.resignation_reason})` : '') : undefined,
    },
    shape: classify(turns, early),
    missing,
    ...(opts.capture ? { captured: opts.capture(s, base) } : {}),
  };
}

/** One line per run for the report. */
export function summaryRow(r: RunRecord): string {
  const e = r.election;
  const vote = e.ballot === 'no ballot' ? `no ballot (${r.end.earlyCause ?? 'term ended'})` : e.ballot !== 'standing' ? e.ballot
    : e.firstRound && e.firstRound !== 'no ballot' ? `R1 ${e.firstRound.lara === undefined ? '?' : Math.round(100 * e.firstRound.lara) + '%'}${!e.runoff ? '' : e.laraInRunoff === 'eliminated' ? ', eliminated' : `, runoff ${Math.round(100 * (e.runoffShare ?? 0))}%`}` : e.outcome;
  const crises = r.crises.map(c => `${c.id} ${c.at}${c.firstWarning && c.firstWarning !== c.at ? ` (w ${c.firstWarning})` : ' (no prior warning)'}`).join(', ') || 'none';
  return `| ${r.id} | ${r.level} | ${r.end.gdpPct >= 0 ? '+' : ''}${r.end.gdpPct}% | ${r.end.col >= 0 ? '+' : ''}${r.end.col} | ${r.end.approval >= 0 ? '+' : ''}${r.end.approval} | ${r.end.order >= 0 ? '+' : ''}${r.end.order} | ${r.end.cash} | ${r.end.arrears} (${r.end.arrearsPeak}${r.end.arrearsPeakAt ? ' @' + r.end.arrearsPeakAt : ''}) | ${r.end.debt} | ${r.shape.label} | ${crises} | ${vote} | ${e.ending ?? '—'} @${r.end.endingAt} |`;
}

export const SUMMARY_HEAD = '| Run | Level | GDP | Living | Approval | Order | Cash end | Overdue end (peak) | Debt | Output shape | Crises (first warning) | Vote | Ending |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|';

/** Every option each played scene offered (affordable and unlocked), for designing routes from what the game shows. */
export function menus(route: Route): Record<string, string[][]> {
  const out: Record<string, string[][]> = {};
  runRoute({ ...route, setup: (g: Game) => {
    route.setup?.(g);
    const start = g.startScene.bind(g);
    g.startScene = (id: string, opts?: Parameters<Game['startScene']>[1]) => {
      const runner = start(id, opts);
      const next = runner.next.bind(runner);
      runner.next = () => {
        const item = next();
        if (item.type === 'choices') (out[id] ??= []).push(item.options.map(o => `${o.affordable && !o.locked ? '' : '[x] '}${o.choice.label.replace(/\s+/g, ' ').slice(0, 110)}`));
        return item;
      };
      return runner;
    };
  } });
  return out;
}

export type { Step };
