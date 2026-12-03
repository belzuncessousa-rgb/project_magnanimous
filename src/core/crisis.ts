// Crisis pressure meters (DECISIONS: "Crisis model APPROVED").
// Each crisis has a hidden meter = Σ weight * value(expr), computed every turn from indices/flags.
// When it reaches its threshold the crisis fires: flag `crisis_<id>` is set and its scene becomes available.
// Before that, crossing `signalAt` queues signal pop-ups / news (the only thing the player sees).
import { num, test } from './query';
import { TUNING } from './tuning';
import type { GameState } from './types';

export interface CrisisTerm {
  expr: string;
  weight?: number;
}

export interface CrisisDef {
  id: string;
  /** scene id that plays when fired */
  scene?: string;
  threshold: number;
  /** only evaluated while this holds */
  when?: string;
  /** the meter is kept and its signals publish as usual, but the crisis fires only while this also holds
   *  (a terminal event that needs a spoken warning first: the coup, the Senate's delegation) */
  fireWhen?: string;
  /** the arc was never engaged (meetings skipped, letters unanswered, "not this year"): while this holds the meter
   *  gains `TUNING.crisis.neglectPerTurn` of its threshold at every turn end (author D6: the war does not stop
   *  because the President is ignoring it). Ordinary crises only; engaging the arc resets the count. */
  neglect?: string;
  terms: CrisisTerm[];
  /** true: meter accumulates Σ each turn (pressure builds); false (default): meter = Σ this turn */
  accumulate?: boolean;
  /** with accumulate: fraction lost per turn */
  decay?: number;
  /** absolute meter value (or fraction of threshold if <= 1) at which signals are queued */
  signalAt?: number;
  signals?: { popups?: string[]; news?: { paper?: string; id: string }[] };
  /** round-2 format: each step publishes readables / news ids when the meter reaches `at`
   *  (absolute meter value, or a fraction of the threshold when ≤ 1) */
  steps?: { at: number; publish: string[] }[];
  /** extra flags set when the crisis fires */
  flags?: Record<string, boolean | number | string>;
  /** can end the term (palace chain, coup, Strait, legitimacy): outranks every ordinary crisis in the queue */
  terminal?: boolean;
  /** later link of a terminal chain: may still fire in chapter 8, where no new chain may start */
  continuation?: boolean;
}

export function crisisPressure(state: GameState, def: CrisisDef): number {
  let sum = 0;
  for (const t of def.terms) sum += (t.weight ?? 1) * num(state, t.expr);
  return sum;
}

export function crisisFlag(id: string): string {
  return `crisis_${id}`;
}

/** Evaluate all crises at end of turn. Returns ids that fired this turn.
 *
 *  Rhythm rules (docs/story/arcs/_MERGED-PROPOSAL.md, draft 2 section B):
 *  - at most `TUNING.crisis.maxPerTurn` crises fire per turn end; the rest wait with their flags unset
 *    and are retested when their turn comes;
 *  - the queue is ordered by meter ÷ threshold, terminal crises first;
 *  - an ordinary crisis needs a quiet turn after the previous one, is capped across chapters 5–7,
 *    and never fires at the turn ends listed in `TUNING.crisis.quietTurnEnds`;
 *  - neglect: a meter whose `neglect` expression holds grows a little every turn end, so an arc nobody attends to
 *    reaches its crisis in the end, passing its warning notes on the way;
 *  - warned first: from `warnedFirstFromChapter` an ordinary crisis that has warning notes fires only when one of
 *    them was published at an earlier turn end;
 *  - no terminal chain starts in chapter 8 (continuations still fire);
 *  - nothing is evaluated once the term has ended. */
export function evaluateCrises(state: GameState, defs: CrisisDef[]): string[] {
  if (state.flags.term_ending) return [];
  const C = TUNING.crisis;
  const ready: { def: CrisisDef; ratio: number }[] = [];
  for (const def of defs) {
    const c = (state.crisis[def.id] ??= { meter: 0, fired: false, signalled: false });
    c.steps ??= [];
    if (c.fired) continue;
    // an arc that is not live yet (or no longer) is not being neglected
    if (!test(state, def.when)) { c.neglect = 0; continue; }
    c.neglect = def.neglect && !def.terminal && test(state, def.neglect) ? (c.neglect ?? 0) + 1 : 0;
    const p = crisisPressure(state, def) + c.neglect * C.neglectPerTurn * def.threshold;
    if (def.accumulate) c.meter = Math.max(0, c.meter * (1 - (def.decay ?? 0)) + p);
    else c.meter = Math.max(0, p);
    const signalAt =
      def.signalAt === undefined
        ? def.threshold * C.signalFraction
        : def.signalAt <= 1
          ? def.threshold * def.signalAt
          : def.signalAt;
    (def.steps ?? []).forEach((st, i) => {
      const at = st.at <= 1 ? st.at * def.threshold : st.at;
      if (c.steps!.includes(i) || c.meter < at) return;
      c.steps!.push(i);
      c.warnedTurn ??= state.turnIndex;
      // an id may be a readable/pop-up or a news item; the game ignores ids unknown to each queue
      for (const id of st.publish) {
        if (!state.popupQueue.includes(id)) state.popupQueue.push(id);
        state.newsQueue.push({ id });
      }
    });
    const unwarned = !def.terminal && (def.steps ?? []).length > 0 && state.chapter >= C.warnedFirstFromChapter
      && !(c.warnedTurn !== undefined && c.warnedTurn < state.turnIndex);
    if (c.meter >= def.threshold && test(state, def.fireWhen) && !unwarned) {
      ready.push({ def, ratio: def.threshold > 0 ? c.meter / def.threshold : c.meter });
    } else if (!c.signalled && c.meter >= signalAt) {
      c.signalled = true;
      for (const p of def.signals?.popups ?? []) if (!state.popupQueue.includes(p)) state.popupQueue.push(p);
      for (const n of def.signals?.news ?? []) state.newsQueue.push(n);
    }
  }
  // stable sort: terminal first, then the fullest meter relative to its threshold, then file order
  ready.sort((a, b) => Number(!!b.def.terminal) - Number(!!a.def.terminal) || b.ratio - a.ratio);
  const slot = `${state.chapter}.${state.turn}`;
  const quietEnd = (C.quietTurnEnds as readonly string[]).includes(slot);
  const last = typeof state.flags['crisis.last_ordinary_turn'] === 'number' ? (state.flags['crisis.last_ordinary_turn'] as number) : -99;
  const late = typeof state.flags['crisis.late_count'] === 'number' ? (state.flags['crisis.late_count'] as number) : 0;
  const inLate = state.chapter >= C.lateFromChapter && state.chapter <= C.lateToChapter;
  const fired: string[] = [];
  for (const { def } of ready) {
    if (fired.length >= C.maxPerTurn) break;
    if (def.terminal) {
      if (state.chapter >= C.noNewTerminalFromChapter && !def.continuation) continue;
    } else {
      if (quietEnd) continue;
      if (state.turnIndex - last <= C.cooldownTurns) continue;
      if (inLate && late >= C.lateMax) continue;
    }
    const c = state.crisis[def.id]!;
    c.fired = true;
    state.flags[crisisFlag(def.id)] = true;
    for (const [k, v] of Object.entries(def.flags ?? {})) state.flags[k] = v;
    if (!def.terminal) {
      state.flags['crisis.last_ordinary_turn'] = state.turnIndex;
      if (inLate) state.flags['crisis.late_count'] = late + 1;
    }
    fired.push(def.id);
  }
  return fired;
}
