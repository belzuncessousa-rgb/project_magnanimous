// BAL-02 (docs/collab/BAL-02.md): the route harness can fix the world seed, and a fixed seed replays a whole term
// exactly. Two governments drew different story outcomes between BAL-01 replays: G11 the Veldra council (5.2, the
// party-veldra-record answer follows it) and G20 the Opposition leadership (8.1, Livia's departure and scenes).
import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';
import { governments } from './election-governments';

const gov = (name: string) => governments().find(g => g.name.startsWith(name + ' '))!.route;
const labels = (seed: number, name: string) => runRoute({ ...gov(name), seed }).steps.filter(s => s.choices.length).map(s => `${s.at} ${s.scene}: ${s.choices.join(' / ')}`);

describe('BAL-02 diagnostic accounting: the world seed', () => {
  it('a route can fix the seed before any story roll, and the trace reports it', () => {
    const trace = runRoute({ seed: 4, until: 1.1 });
    expect(trace.seed).toBe(4);
    expect(trace.game.state.seed).toBe(4);
    expect(Object.keys(trace.game.state.flags).filter(k => k.startsWith('roll.'))).toEqual([]);
  });

  it('the same seed replays G11 exactly; seeds on either side of the Veldra council draw change the 5.2 answer', () => {
    expect(labels(1, 'G11')).toEqual(labels(1, 'G11'));
    const passed = runRoute({ ...gov('G11'), seed: 1 }).game.state.flags, held = runRoute({ ...gov('G11'), seed: 4 }).game.state.flags;
    expect([passed.veldra_council_result, held.veldra_council_result]).toEqual(['passed', 'held']);
    expect(labels(1, 'G11').find(l => l.includes('party-veldra-record'))).not.toEqual(labels(4, 'G11').find(l => l.includes('party-veldra-record')));
  }, 60000);

  it('G20 differs between seeds only through the Opposition leadership draw', () => {
    const a = runRoute({ ...gov('G20'), seed: 1 }).game.state.flags, b = runRoute({ ...gov('G20'), seed: 4 }).game.state.flags;
    expect([a.opp_ballot_result, b.opp_ballot_result]).toEqual(['deferred', 'livia']);
    expect(b.acting_chief_of_staff).toBe(true);
    expect(a.election_winner).toBe(b.election_winner);
  }, 60000);
});
