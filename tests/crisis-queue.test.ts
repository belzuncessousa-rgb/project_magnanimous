import { describe, expect, it } from 'vitest';
import { evaluateCrises, type CrisisDef } from '../src/core/crisis';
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
    for (const k of ['a', 'b', 'c', 'd']) s.flags[k] = true;
    const defs = ['a', 'b', 'c', 'd'].map((k) => ordinary(k, k));
    const fired: string[] = [];
    for (let i = 0; i < 12; i++) {
      fired.push(...evaluateCrises(s, defs));
      s.turnIndex++;
    }
    expect(fired).toHaveLength(3);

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

  it('evaluates nothing once the term has ended', () => {
    const s = testState();
    s.flags.a = true;
    s.flags.term_ending = 'resigned';
    expect(evaluateCrises(s, [ordinary('a', 'a')])).toEqual([]);
  });
});
