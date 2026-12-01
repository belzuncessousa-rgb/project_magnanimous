// Lara's course, the tone of "the voice", the per-project state and the skip routes of chapter 3.
// Small derived values the scenes read. None of them is shown to the player.
import { EXTRA_SLOTS } from '../core/control';
import { applyEffect } from '../core/effects';
import type { GameState } from '../core/types';

export type Course = 'open' | 'hold' | 'harden' | 'corrupt';
export type VoiceTone = 'tentative' | 'fluent' | 'bored' | 'hold' | 'harden';

export const COURSE_TUNING = {
  /** the leading counter must be this far ahead of the next one, or the course is still open */
  lead: 2,
  /** from 7.1 a lead this large fixes the course for the rest of the term (the epilogue reads a stable value) */
  lockLead: 3,
  lockFromChapter: 7,
  /** Lara's own gain counts double on the corrupt side (corruption dossier: `lara_benefit`) */
  benefitWeight: 2,
  /** the voice by how often she has used it: up to `fluentFrom - 1` tentative, then fluent, from `boredFrom` bored */
  fluentFrom: 2,
  boredFrom: 5,
  /**
   * Turns a palliative or the operators' wage floor holds the port before it expires (the strike meter reads
   * `strike_palliatives_until` and `port_wage_floor_until`). One lever taken at 3.1 holds through 4.2 and runs out
   * during 4.3 (labour review, round 2: four turns expired it in the very turn the port table opens, so a president who
   * took the table one turn late was struck unwarned). The port table (`region-ibicui-port-gate`, from 4.2) offers the
   * second lever: a signed port deal holds for the term, and a president who stays away from the table for both turns
   * sees the port stop at the end of 4.3. Sena says so at 4.1 (map note `m41-port-season`). The strike face of the same
   * table floats, so every strike has a scene that settles it.
   */
  leverTurns: 5,
  /** the strike decree is legal for ninety days: turns until the Senate must take it up */
  decreeTurns: 2,
};

const n = (value: unknown): number => (typeof value === 'number' ? value : value === true ? 1 : 0);

/** The three counters behind the course: lines held, rules bent or favours taken, outcomes forced. */
export function courseCounters(state: GameState): Record<Exclude<Course, 'open'>, number> {
  const f = state.flags;
  return {
    hold: n(f.path_hold),
    harden: n(f.path_harden),
    corrupt: n(f.path_corrupt) + COURSE_TUNING.benefitWeight * n(f.lara_benefit),
  };
}

function leader(state: GameState): { course: Exclude<Course, 'open'>; lead: number } {
  const rows = (Object.entries(courseCounters(state)) as [Exclude<Course, 'open'>, number][]).sort((a, b) => b[1] - a[1]);
  return { course: rows[0]![0], lead: rows[0]![1] - rows[1]![1] };
}

/** One derived value: the counter that leads by `lead` or more, otherwise `open`. */
export function laraCourse(state: GameState): Course {
  const { course, lead } = leader(state);
  return lead >= COURSE_TUNING.lead ? course : 'open';
}

/**
 * The tone of the voice (personal-arc dossier, "the voice"): a president who holds lines hears it short and dry, one
 * who forces outcomes hears it without "just"; otherwise it follows how often she has used it.
 */
export function voiceTone(state: GameState): VoiceTone {
  const course = state.flags.lara_course;
  if (course === 'hold' || course === 'harden') return course;
  const used = n(state.flags.voice);
  return used >= COURSE_TUNING.boredFrom ? 'bored' : used >= COURSE_TUNING.fluentFrom ? 'fluent' : 'tentative';
}

/**
 * Recomputed at the start of every turn and after every scene: `lara_course` (open / hold / harden / corrupt) and
 * `voice_tone`. From 7.1 a clear lead writes `lara_course_locked`, and the course stops moving.
 * Readers built so far: the voice beats of chapters 1 to 3. Readers still to build: Amanda's reading at 4.3
 * (`p3-year-end`), `personal-amanda-crossroads` (6.3), the epilogue (`record.personal = lara_course_locked ?? lara_course`).
 */
export function updateCourse(state: GameState): void {
  const f = state.flags;
  if (typeof f.lara_course_locked === 'string') f.lara_course = f.lara_course_locked;
  else {
    f.lara_course = laraCourse(state);
    if (state.chapter >= COURSE_TUNING.lockFromChapter && f.lara_course !== 'open' && leader(state).lead >= COURSE_TUNING.lockLead) {
      f.lara_course_locked = f.lara_course;
    }
  }
  f.voice_tone = voiceTone(state);
}

export type ProjectState = 'selected' | 'held' | 'awarded' | 'operating';

/**
 * `project.<id>` = selected / held / awarded / operating for each Great Project (1 rare earths, 2 hub, 3 water,
 * 4 railway, 5 river network, 6 housing and sanitation), kept in step with the round flags (`great_project`,
 * `project1_held`, `project1_awarded`, `project1_operating` and the same for round 2). Unset when the project was
 * never selected. New gates read this value; the round flags stay for the scenes that already use them.
 */
export function syncProjectStates(state: GameState): void {
  const f = state.flags;
  const states: Record<number, ProjectState> = {};
  const rounds = [['great_project', 'project1'], ['great_project2', 'project2']] as const;
  for (const [selection, round] of rounds) {
    const selected = Number(f[selection] ?? 0);
    if (selected >= 1 && selected <= 6) states[selected] = f[round + '_held'] ? 'held' : 'selected';
  }
  // the extra order of each round (core/control.ts PROJECT_SLOTS) has no selection: it enters as awarded
  const slots = [...rounds.map(([, round]) => round), ...EXTRA_SLOTS.map(slot => 'project' + slot)];
  for (const round of slots) {
    const awarded = Number(f[round + '_awarded'] ?? 0);
    if (awarded >= 1 && awarded <= 6) states[awarded] = 'awarded';
  }
  for (const round of slots) {
    const operating = Number(f[round + '_operating'] ?? 0);
    if (operating >= 1 && operating <= 6) states[operating] = 'operating';
  }
  for (let id = 1; id <= 6; id++) {
    if (states[id]) f['project.' + id] = states[id]!;
    else delete f['project.' + id];
  }
}

const reached = (state: GameState, chapter: number, turn: number) => state.chapter > chapter || (state.chapter === chapter && state.turn >= turn);

/**
 * What an unplayed meeting of chapter 3 leaves behind, so that skipping is an answer and not a hole.
 * - `p2-arguedas` (3.2) not played: Aroun hosts the visit alone. `np_seed = 0`, `arenza_visit_missed`.
 * - `p2-mondrath` (3.2) not played: the letter goes unanswered. Same effects as "Don't reply at all".
 * - `party-nf-solano` (3.2 to 3.3) not played: `nf_meeting_missed` from 4.1; the Clarion carries Solano's side in the
 *   3.3 edition (content/news/c3t3-clarion-solano.md) and `nf_channel` stays unset. Arguedas's note at 3.3
 *   (readable `n8-arenza-missed`) carries the missed visit.
 * The two required meetings of 3.3 (`p2-files`, `term-cartel-truce`) cannot be skipped: "leave things as they are"
 * and "not this year" are answers inside them.
 */
export function chapterThreeSkips(state: GameState): void {
  const f = state.flags;
  const done = (id: string) => state.completedScenes.includes(id);
  if (reached(state, 3, 3)) {
    if (!done('p2-arguedas') && f.np_seed === undefined) {
      f.np_seed = 0;
      f.arenza_visit_missed = true;
    }
    if (!done('p2-mondrath') && f.mondrath_reply === undefined) {
      f.mondrath_reply = 0;
      f.mondrath_unanswered = true;
      applyEffect(state, { type: 'country', country: 'mondrath', stat: 'relation', delta: -1 });
      applyEffect(state, { type: 'country', country: 'mondrath', stat: 'aggressiveness', delta: 1, rv: true });
    }
  }
  if (reached(state, 4, 1) && !done('party-nf-solano') && !f.nf_channel) f.nf_meeting_missed = true;
}

/** After a scene: the levers taken in the six o'clock kitchen (`p3-marco`) hold for `leverTurns` turns. */
export function finishCourseEncounter(state: GameState, id: string): void {
  const f = state.flags;
  if (id === 'p3-marco') {
    if (f.strike_palliatives && f.strike_palliatives_until === undefined) f.strike_palliatives_until = state.turnIndex + COURSE_TUNING.leverTurns;
    if (f.port_settlement === 'wage_floor' && f.port_wage_floor_until === undefined) f.port_wage_floor_until = state.turnIndex + COURSE_TUNING.leverTurns;
  }
  // the mine signed after consultation is the survey road and the landing only: one turn slower than the cleared yard
  // (great-projects dossier A; the date was just written by recordTermDecision)
  if (id === 'term-award-1-1' && f.taua_award_scope === 'road' && f.project1_awarded === 1 && typeof f.project1_due === 'number') {
    f.project1_due += 1;
  }
  if (id === 'p3-crisis-strikes') {
    // the strike's middle and end are played at the port table (chapter 4 and later): the turn it can open, and the
    // turn the ninety-day decree runs out (labour dossier)
    f.strike_followup_due = state.turnIndex + 1;
    if (f.strike_outcome === 2) f.strike_decree_due = state.turnIndex + COURSE_TUNING.decreeTurns;
  }
  syncProjectStates(state);
  updateCourse(state);
}

/** At the start of every turn. */
export function prepareCourseTurn(state: GameState): void {
  chapterThreeSkips(state);
  syncProjectStates(state);
  updateCourse(state);
}
