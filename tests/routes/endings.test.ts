import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';

// Early endings and the Strait war stay reachable on deliberate routes (author: all early endings must be reachable).
import { crisisLog } from './crisis-log';
const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] };
describe('Early endings are reachable', () => {
  // The coup is its own ending (`coup`, not the Senate's `removed`), it comes from the one barracks meter and only after
  // the warning was spoken; the details are in chapters-6.test.ts.
  it('a coup: Jaguars disbanded, Defense cut, a weak government', () => {
    const route: Route = { strike: 'refuse', budget: { first: { defense: 'cut', health: 'cut', education: 'cut' } }, picks: { ...stand, 'p1-defense-jaguars': [/disband them/i], 'p1-justice-briefing': [/receive her myself/i] } };
    const f = runRoute(route).game.state.flags;
    expect(f.crisis_civilian_authority).toBe(true);
    expect(f.barracks_warned).toBe(true);
    expect(f.term_ending).toBe('coup');
  });

  it('a fatal palace attempt: cartels provoked, the guard disbanded', () => {
    // the port strike is left unsettled: this president never goes to the port table (region-ibicui-port-gate, chapter 4 skeletons)
    const route: Route = { strike: 'refuse', skip: ['region-ibicui-port-gate'], budget: { first: { health: 'cut', education: 'cut' } }, first: ['p2-kesht'], picks: { ...stand, 'p2-kesht': [/arrest all three/i], 'p1-defense-jaguars': [/disband them/i] } };
    const f = runRoute(route).game.state.flags;
    expect(f.palace_incident_outcome).toBe('fatal');
    expect(f.term_ending).toBe('fatal');
  });

  // The Strait war is the last escalation with Mondrath (author D8): a meter built from decisions, two warned crisis
  // scenes with a de-escalation that works, and the war only in chapter 8, only after both were answered with force.
  // (2 December 2026: an expanded Defense total is strength, and strength deters. The hostile president provokes
  // without arming: the inherited Defense total. The armed one is measured below.)
  const hostile: Route = { deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } },
    picks: { ...stand, 'p2-mondrath': [/let's draft a reply/i, /formal protest/i], 'diplomacy-mondrath-note': [/public rebuke/i, /leave it with the others/i] } };
  const withAnswers = (first: RegExp, second?: RegExp): Route => ({ ...hostile, picks: { ...hostile.picks, 'term-strait-crisis': [first], ...(second ? { 'term-strait-verification': [second] } : {}) } });

  it('the Strait war: a protest, a public rebuke, a standoff and the escort, each step warned, the war in chapter 8', () => {
    const log = crisisLog(withAnswers(/no kunasaian ship stops/i, /navy escorts/i));
    const f = log.trace.game.state.flags;
    const step = (id: string) => log.met.find(m => m.id === id);
    expect(log.met.map(m => m.id)).toEqual(expect.arrayContaining(['strait_escalation', 'strait_verification', 'strait_war']));
    // each ordinary step had its note printed at an earlier turn end; the second comes in chapter 7 at the earliest
    expect(step('strait_escalation')!.warned.length).toBeGreaterThan(0);
    expect(step('strait_verification')!.warned.length).toBeGreaterThan(0);
    expect(Number(step('strait_escalation')!.at)).toBeLessThan(7);
    expect(Number(step('strait_verification')!.at)).toBeGreaterThanOrEqual(7);
    expect(step('strait_verification')!.turnIndex).toBeGreaterThan(step('strait_escalation')!.turnIndex + 1);
    // the war is the last step: chapter 8, after both scenes were played
    expect(step('strait_war')!.at).toMatch(/^8\./);
    expect(f.strait_outcome).toBe('standoff');
    expect(f.strait_second).toBe('held');
    expect(f.term_ending).toBe('war');
    expect(log.trace.played).toEqual(expect.arrayContaining(['term-strait-crisis', 'term-strait-verification', 'term-strait-bulletin']));
    expect(log.trace.played).not.toContain('term-election');
    expect(log.trace.game.state.ended).toBe(true);
  });

  it('de-escalation works at either step: the same hostile record ends in an election, not a war', () => {
    const first = runRoute(withAnswers(/let the port issue its notice/i));
    expect(first.game.state.flags).toMatchObject({ strait_outcome: 'conceded', strait_crisis_resolved: true });
    expect(first.played).not.toContain('term-strait-verification');
    expect(first.game.state.flags.term_ending).not.toBe('war');
    const second = runRoute(withAnswers(/no kunasaian ship stops/i, /pay the harbour charge/i));
    expect(second.played).toContain('term-strait-verification');
    expect(second.game.state.flags).toMatchObject({ strait_second: 'conceded', strait_outcome: 'conceded', strait_crisis_resolved: true });
    expect(second.game.state.flags.crisis_strait_war).toBeUndefined();
    expect(second.game.state.flags.term_ending).not.toBe('war');
    expect(second.played).toContain('term-election');
  });

  it('a president who manages Mondrath even moderately never sees the Strait crisis', () => {
    // a polite acknowledgement at 3.2 and any answer to the note at 5.3, with the same expanded Defense total
    const managed = runRoute({ ...hostile, picks: { ...stand, 'p2-mondrath': [/let's draft a reply/i, /polite acknowledgement/i], 'diplomacy-mondrath-note': [/answer it\. a page/i, /quiet assurance/i] } });
    expect(managed.game.state.flags.crisis_strait_escalation).toBeUndefined();
    expect(managed.played).not.toContain('term-strait-crisis');
    // and a protest alone, without the rebuke, does not reach it either
    const protest = runRoute({ ...hostile, picks: { ...stand, 'p2-mondrath': [/let's draft a reply/i, /formal protest/i], 'diplomacy-mondrath-note': [/answer it\. a page/i, /quiet assurance/i] } });
    expect(protest.game.state.flags.crisis_strait_escalation).toBeUndefined();
  });
});
