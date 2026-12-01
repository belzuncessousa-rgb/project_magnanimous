import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';

// Early endings and the Strait crisis stay reachable on deliberate routes (author: all early endings must be reachable).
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

  it('the Strait crisis: a formal protest to Mondrath and a high Defense budget', () => {
    const route: Route = { deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } }, budget: { first: { defense: 'high' } }, picks: { ...stand, 'p2-mondrath': [/formal protest/i] } };
    const t = runRoute(route);
    expect(t.game.state.flags.crisis_strait_escalation).toBe(true);
    expect(t.played).toContain('term-strait-crisis');
  });
});
