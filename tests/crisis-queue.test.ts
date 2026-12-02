import { describe, expect, it } from 'vitest';
import { evaluateCrises, type CrisisDef } from '../src/core/crisis';
import { TUNING } from '../src/core/tuning';
import { testState } from './helpers';

// Rhythm rules for crises (docs/story/arcs/_MERGED-PROPOSAL.md, draft 2 section B).
const ordinary = (id: string, flag: string, threshold = 1, weight = 1): CrisisDef => ({ id, threshold, terms: [{ expr: `flag.${flag}`, weight }] });
const terminal = (id: string, flag: string, continuation = false): CrisisDef => ({ ...ordinary(id, flag), terminal: true, continuation });

describe('crisis queue', () => {
  it('fires one crisis per turn end, the fullest meter relative to its threshold first', () => {
    const s = testState();
    s.flags.a = true;
    s.flags.b = true;
    const a = ordinary('a', 'a', 5, 6); // 6 of 5
    const b = ordinary('b', 'b', 2, 4); // 4 of 2: fuller
    expect(evaluateCrises(s, [a, b])).toEqual(['b']);
    expect(s.flags.crisis_a).toBeUndefined(); // a waits with its flag unset
  });

  it('leaves a quiet turn after an ordinary crisis, then fires the one that waited if it still holds', () => {
    const s = testState();
    s.flags.a = true;
    s.flags.b = true;
    const defs = [ordinary('a', 'a'), ordinary('b', 'b')];
    expect(evaluateCrises(s, defs)).toEqual(['a']);
    s.turnIndex++;
    expect(evaluateCrises(s, defs)).toEqual([]);
    s.turnIndex++;
    expect(evaluateCrises(s, defs)).toEqual(['b']);
  });

  it('drops a waiting crisis whose meter fell back under the threshold', () => {
    const s = testState();
    s.flags.a = true;
    s.flags.b = true;
    const defs = [ordinary('a', 'a'), ordinary('b', 'b')];
    evaluateCrises(s, defs);
    s.flags.b = false;
    s.turnIndex += 2;
    expect(evaluateCrises(s, defs)).toEqual([]);
    expect(s.flags.crisis_b).toBeUndefined();
  });

  it('a terminal crisis outranks an ordinary one and ignores the quiet turn', () => {
    const s = testState();
    s.flags.a = true;
    s.flags.t = true;
    const defs = [ordinary('a', 'a', 1, 9), terminal('t', 't')];
    expect(evaluateCrises(s, defs)).toEqual(['t']);
    s.turnIndex++;
    expect(evaluateCrises(s, defs)).toEqual(['a']);
  });

  it('caps ordinary crises across chapters 5 to 7 and keeps the 6.1 and 8.2 turn ends quiet', () => {
    const s = testState();
    s.chapter = 5;
    const keys = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
    for (const k of keys) s.flags[k] = true;
    const defs = keys.map((k) => ordinary(k, k));
    const fired: string[] = [];
    for (let i = 0; i < 20; i++) {
      fired.push(...evaluateCrises(s, defs));
      s.turnIndex++;
    }
    // five: what a government that ignored everything can meet in chapters 5 to 7 (author D6)
    expect(TUNING.crisis.lateMax).toBe(5);
    expect(fired).toHaveLength(5);

    const q = testState();
    q.flags.a = true;
    q.chapter = 6;
    q.turn = 1;
    expect(evaluateCrises(q, [ordinary('a', 'a')])).toEqual([]);
    q.turn = 2;
    expect(evaluateCrises(q, [ordinary('a', 'a')])).toEqual(['a']);
  });

  it('starts no terminal chain in chapter 8, but lets a continuation fire', () => {
    const s = testState();
    s.chapter = 8;
    s.flags.t = true;
    s.flags.u = true;
    expect(evaluateCrises(s, [terminal('t', 't')])).toEqual([]);
    expect(evaluateCrises(s, [terminal('u', 'u', true)])).toEqual(['u']);
  });

  // Neglect (author D6, 1 December): an arc nobody attends to fills its own meter, a tenth of the threshold a turn.
  it('a neglected meter grows every turn end until it fires, and engaging the arc resets the count', () => {
    const s = testState();
    const def: CrisisDef = { id: 'n', threshold: 10, neglect: '!flag.met', terms: [{ expr: '5' }] };
    for (let i = 0; i < 4; i++) { expect(evaluateCrises(s, [def])).toEqual([]); s.turnIndex++; }
    expect(s.crisis.n!.meter).toBeCloseTo(9);
    s.flags.met = true;
    expect(evaluateCrises(s, [def])).toEqual([]);
    expect(s.crisis.n!.meter).toBeCloseTo(5);
    expect(s.crisis.n!.neglect).toBe(0);
    s.flags.met = false;
    const fired: string[] = [];
    for (let i = 0; i < 5 && !fired.length; i++) { s.turnIndex++; fired.push(...evaluateCrises(s, [def])); }
    expect(fired).toEqual(['n']);
    expect(s.crisis.n!.neglect).toBe(5);
  });

  it('neglect never fills a terminal meter: the coup and the delegation are not made easier', () => {
    const s = testState();
    const def: CrisisDef = { id: 't', threshold: 10, neglect: 'true', terminal: true, terms: [{ expr: '5' }] };
    for (let i = 0; i < 12; i++) { expect(evaluateCrises(s, [def])).toEqual([]); s.turnIndex++; }
    expect(s.crisis.t!.meter).toBe(5);
  });

  it('from chapter 5 an ordinary crisis with warning notes fires only after a note was printed at an earlier turn end', () => {
    const s = testState();
    s.chapter = 5;
    s.flags.a = true;
    const def: CrisisDef = { ...ordinary('a', 'a', 4, 6), steps: [{ at: 0.5, publish: ['note-a'] }] };
    expect(evaluateCrises(s, [def])).toEqual([]); // the meter jumped past its threshold: the note first
    expect(s.popupQueue).toContain('note-a');
    s.turnIndex++;
    expect(evaluateCrises(s, [def])).toEqual(['a']);
    // before chapter 5 the old rhythm holds (the port strike and the seat impasse are warned in their scenes)
    const early = testState();
    early.chapter = 4;
    early.flags.a = true;
    expect(evaluateCrises(early, [def])).toEqual(['a']);
  });

  it('evaluates nothing once the term has ended', () => {
    const s = testState();
    s.flags.a = true;
    s.flags.term_ending = 'resigned';
    expect(evaluateCrises(s, [ordinary('a', 'a')])).toEqual([]);
  });
});
