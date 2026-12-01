// Chapter 6, "What comes due": the small bookkeeping its scenes need. Each rule is the simplest form an existing
// system can carry (a flag stamped with its turn, a default written when a scene was skipped).
//
// The meters themselves are data (content/crises.json): `civilian_authority` is the one barracks meter, `legitimacy`
// the Senate's delegation, `tarev_border` and `brain_drain` the two ordinary crises of the chapter. The coup and the
// delegation carry `fire_when` (src/core/crisis.ts): the meter is kept from chapter 5, but the event fires only after a
// character has said it aloud (`barracks_warned`, `legitimacy_warned`), so the scene plays a turn after the warning at
// the earliest.
import type { GameState } from '../core/types';
import { syncDepartures } from './acting';
import { celiaTurn } from './celia';

const reached = (state: GameState, chapter: number, turn: number) => state.chapter > chapter || (state.chapter === chapter && state.turn >= turn);

/** A warning is stamped with the turn it was spoken in (`barracks_warned_turn`, `legitimacy_warned_turn`). */
function stampWarnings(state: GameState): void {
  const f = state.flags;
  if (f.barracks_warned && typeof f.barracks_warned_turn !== 'number') f.barracks_warned_turn = state.turnIndex;
  if (f.legitimacy_warned && typeof f.legitimacy_warned_turn !== 'number') f.legitimacy_warned_turn = state.turnIndex;
}

/** At the start of every turn (hooked in term-story.ts `prepareStoryTurn`). */
export function prepareChapterSixTurn(state: GameState): void {
  const f = state.flags;
  syncDepartures(state);
  stampWarnings(state);
  celiaTurn(state);
  // the Tarev stance counts on the border meter from the turn after it was taken (foreign-regional review, defect 2)
  if (f.tarev_stance !== undefined) f.tarev_stance_known = true;
  // what an unanswered Strawberry leaves behind (education dossier, review 2): the crisis fired and nobody sat down
  // with Works (`relocated`), or the meter stood over its threshold and never got its turn (`leaving`, announced only)
  if (reached(state, 8, 1) && f.strawberry_status === undefined) {
    const drain = state.crisis.brain_drain;
    if (drain?.fired) f.strawberry_status = 'relocated';
    else if (drain && drain.meter >= BRAIN_DRAIN_THRESHOLD) f.strawberry_status = 'leaving';
  }
  // the families' file: a government that never chose is still waiting when the campaign opens (armed-forces C5)
  if (reached(state, 8, 1) && f.files_outcome === undefined) f.files_outcome = 'waiting';
  // Arguedas's draft left on the desk is a draft left unsigned (`term-arenza`, 6.3, is optional)
  if (reached(state, 7, 1) && f.arenza_terms === undefined) f.arenza_terms = 'held';
  // a list the benches read out and nobody answered is a broken promise by the time of the record review (7.1)
  if (reached(state, 7, 1) && f['bench_debt.any'] && f.bench_debts === undefined) f.bench_debts = 'broken';
}

/** Keep equal to the `brain_drain` threshold in content/crises.json. */
export const BRAIN_DRAIN_THRESHOLD = 6.5;

/** After every scene (hooked in term-story.ts `finishStoryEncounter`). */
export function finishChapterSixEncounter(state: GameState, id: string): void {
  const f = state.flags;
  syncDepartures(state);
  stampWarnings(state);
  // "open the cleared registers now" takes the existing road: the registers open next turn and Voss leaves with them
  if (id === 'term-files-reckoning' && f.files_outcome === 'opened' && !f.archive_military_registers_open &&
      typeof f.archive_military_release_due !== 'number') {
    f.archive_military_release_ordered = true;
    f.archive_military_release_due = state.turnIndex + 1;
  }
}
