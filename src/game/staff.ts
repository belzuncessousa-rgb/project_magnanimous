// BAL-03 area 1 (docs/collab/BAL-03.md): staff time to intervene. Two offices, two kinds of information, no votes and
// no outcomes of their own. What they write is data for the scenes and for the player's next decision; the legal
// choices are the same with or without them, and the public warnings of the crisis meters are untouched.
//
// Political coordination (Chief of Staff, `initiative.coalition_office`): Livia's office reads the benches before a
// vote that is still to come. For every bill whose vote scene is dated this turn or within TUNING.staff
// .coalitionLookahead turns, and that has not been voted, it writes the count as it stands without deals:
//   coalition.watch.<bill>        pass | edge | short | fail   (the vote screen's own outlook: politics.ts projectVote)
//   coalition.watch.<bill>.yes    projected yes seats
//   coalition.watch.<bill>.reach  the outlook with the strongest deal each bench offers today (the vote screen's own
//                                 deals and caps), and .reach_ipi / .reach_fc what that set would cost now
//   coalition.watch.<bill>.d<n>   for the tax reform, the outlook of each direction not yet chosen (tax_direction n)
//   coalition.seen.<bill>         the turn index it was first written (kept)
// The office already paid its way elsewhere (once: +1 IPI; each turn: pm and opp opinion +0.2). Nothing here moves an
// opinion, a seat or a resource.
//
// Information quality (Intelligence, scope by initiative): an early lead on a developing crisis, private to the
// President, before the meter's first public note. `initiative.domestic_monitoring` covers domestic meters,
// `initiative.foreign_shielding` foreign ones. A meter not yet live (its `when` does not hold) is read as the pressure
// it would have today, but only where the calendar alone keeps it closed (`chapter >= n`: no lead on a meter that waits
// for an event); a lead is written when that pressure reaches the meter's first public warning level. A live
// meter gives a lead at TUNING.staff.leadShare of that level, while nothing is public yet.
//   intel.lead.<crisis>            turn index of the first lead (kept)
//   intel.lead.<crisis>.share      the meter (or projected pressure) as a share of its threshold, when first seen
//   intel.lead.<crisis>.projected  true when the meter was not live yet
// The meters, their warnings and their firing rules (core/crisis.ts) are not changed.
import { crisisPressure, type CrisisDef } from '../core/crisis';
import { test } from '../core/query';
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';
import type { Bill, ContentBundle } from '../content/schema';
import { dealsCost, projectVote, whipOptions } from './politics';

export const INTEL_SCOPE: Record<'domestic_monitoring' | 'foreign_shielding', string[]> = {
  domestic_monitoring: ['strikes', 'impasse', 'avros', 'civilian_authority', 'cartel_war', 'cartel_dominance', 'nf_mobilization', 'faith_unrest', 'legitimacy'],
  foreign_shielding: ['strait_escalation', 'strait_verification', 'tarev_border'],
};

const OUTLOOK: Record<string, string> = { 'Likely to pass': 'pass', 'On a knife edge': 'edge', 'Short - they may water it down': 'short', 'Likely to fail': 'fail' };
/** bills whose bench positions read a choice made in the vote's own scene: each value is projected separately */
const VARIANTS: Record<string, { flag: string; values: number[] }> = { tax_reform: { flag: 'tax_direction', values: [1, 2, 3] } };

interface VoteDate { bill: string; scene: string; index: number }
const calendars = new WeakMap<ContentBundle, { order: string[]; votes: VoteDate[] }>();

/** The dated vote scenes of the content, in calendar order (a vote opened from an undated crisis scene is not listed). */
export function voteCalendar(content: ContentBundle): { order: string[]; votes: VoteDate[] } {
  const kept = calendars.get(content);
  if (kept) return kept;
  const order = content.chapters.flatMap(ch => ch.turns.map(t => `${ch.id}.${t.turn}`));
  const votes: VoteDate[] = [];
  for (const scene of content.scenes) {
    const { chapter, turn } = scene.meta;
    if (chapter === undefined || turn === undefined) continue;
    const index = order.indexOf(`${chapter}.${turn}`);
    if (index < 0) continue;
    for (const beat of scene.beats) for (const step of beat.steps) {
      if (step.type !== 'choices') continue;
      for (const choice of step.choices) for (const item of choice.effects) {
        const e = item.effect as { type: string; action?: string; arg?: string };
        if (e.type === 'ui' && e.action === 'vote' && e.arg && !votes.some(v => v.bill === e.arg && v.scene === scene.id)) votes.push({ bill: e.arg, scene: scene.id, index });
      }
    }
  }
  const out = { order, votes };
  calendars.set(content, out);
  return out;
}

function outlookOf(state: GameState, bill: Bill): { word: string; yes: number } {
  const p = projectVote(state, bill, {});
  return { word: OUTLOOK[p.outlook] ?? 'edge', yes: p.yes };
}

export function coalitionWatch(state: GameState, content: ContentBundle): void {
  const f = state.flags;
  if (!f['initiative.coalition_office'] || f.term_ending) return;
  const { order, votes } = voteCalendar(content);
  const now = order.indexOf(`${state.chapter}.${state.turn}`);
  if (now < 0) return;
  for (const v of votes) {
    if (v.index < now || v.index > now + TUNING.staff.coalitionLookahead) continue;
    if (f['vote.' + v.bill] !== undefined || state.completedScenes.includes(v.scene)) continue;
    const bill = content.bills.find(b => b.id === v.bill);
    if (!bill) continue;
    const base = outlookOf(state, bill);
    f['coalition.watch.' + v.bill] = base.word;
    f['coalition.watch.' + v.bill + '.yes'] = base.yes;
    // what the benches could still be brought to: each bench's strongest deal, as the vote screen would admit them
    const strongest: Record<string, string> = {};
    for (const a of Object.values(state.actors)) {
      if (a.kind !== 'party' || !a.seats) continue;
      const best = [...whipOptions(bill, a.id, state)].sort((x, y) => y.delta - x.delta)[0];
      if (best && best.delta > 0) strongest[a.id] = best.id;
    }
    const reach = projectVote(state, bill, strongest), cost = dealsCost(bill, strongest, state);
    f['coalition.watch.' + v.bill + '.reach'] = OUTLOOK[reach.outlook] ?? 'edge';
    f['coalition.watch.' + v.bill + '.reach_ipi'] = cost.IPI ?? 0;
    f['coalition.watch.' + v.bill + '.reach_fc'] = cost.FC ?? 0;
    f['coalition.seen.' + v.bill] ??= state.turnIndex;
    const variant = VARIANTS[v.bill];
    if (variant && f[variant.flag] === undefined) {
      for (const value of variant.values) {
        f[variant.flag] = value;
        f['coalition.watch.' + v.bill + '.d' + value] = outlookOf(state, bill).word;
      }
      delete f[variant.flag];
    }
  }
}

const CALENDAR_GATE = /^\s*chapter\s*>=\s*\d+\s*$/;

/** The first public warning of a meter, as a share of its threshold: its first step, or its signal. */
export function firstPublicShare(def: CrisisDef): number {
  const steps = (def.steps ?? []).map(s => (s.at <= 1 ? s.at : s.at / def.threshold));
  const signal = def.signalAt === undefined ? TUNING.crisis.signalFraction : def.signalAt <= 1 ? def.signalAt : def.signalAt / def.threshold;
  return Math.min(signal, ...steps);
}

export function intelligenceLeads(state: GameState, defs: CrisisDef[]): void {
  const f = state.flags;
  if (f.term_ending) return;
  for (const [initiative, scope] of Object.entries(INTEL_SCOPE)) {
    if (!f['initiative.' + initiative]) continue;
    for (const id of scope) {
      if (f['intel.lead.' + id] !== undefined) continue;
      const def = defs.find(d => d.id === id);
      const c = state.crisis[id];
      if (!def || def.threshold <= 0 || c?.fired) continue;
      // something is already public: a lead would add nothing
      if (c && (c.signalled || (c.steps ?? []).length > 0)) continue;
      const live = test(state, def.when);
      // a meter not yet live is projected only when the calendar alone keeps it closed (`chapter >= n`): a meter that
      // waits on an event (an escalation, a war, a first warning) has no pressure to see before that event
      if (!live && !CALENDAR_GATE.test(String(def.when ?? ''))) continue;
      const value = live ? c?.meter ?? 0 : crisisPressure(state, def);
      const at = firstPublicShare(def) * (live ? TUNING.staff.leadShare : 1) * def.threshold;
      if (value < at) continue;
      f['intel.lead.' + id] = state.turnIndex;
      f['intel.lead.' + id + '.share'] = Math.round((value / def.threshold) * 100) / 100;
      if (!live) f['intel.lead.' + id + '.projected'] = true;
    }
  }
}

/** At the start of every term turn (game.ts startTurn), after the story's own turn preparation. */
export function staffTurn(state: GameState, content: ContentBundle): void {
  if (!TUNING.staff.enabled) return;
  coalitionWatch(state, content);
  intelligenceLeads(state, content.crises);
}
