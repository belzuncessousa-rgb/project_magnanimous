// A government that ignores everything has plenty of crises; one that attends to everything has few (author D6,
// 1 December 2026: "the war doesn't stop because you're ignoring it"; the middle ground, a president who juggles and
// manages without a cause, is not ignoring). Every ordinary meter carries a `neglect` expression over flags the scenes
// already write (content/crises.json); while it holds the meter gains a tenth of its threshold at every turn end
// (src/core/crisis.ts, TUNING.crisis.neglectPerTurn). Whole terms through the real calendar. Run with TRACE=1 to print.
import { describe, expect, it } from 'vitest';
import { attentiveMiddle, crisisLog, describeMet, ignoreEverything, type CrisisLog } from './crisis-log';
import { content } from './harness';
import { routes } from './economy-shape.test';
import { governments } from './election-governments';

const between = (log: CrisisLog, from: number, to: number) => log.met.filter(m => Number(m.at) >= from && Number(m.at) <= to);
const trace = (name: string, log: CrisisLog) => { if (process.env.TRACE) console.log(`${name}: ${describeMet(log)}`); };

describe('Neglect and attention (D6)', () => {
  it('every ordinary meter has a neglect expression, and no terminal one does', () => {
    for (const def of content.crises) {
      // the two later steps of the Strait chain follow a choice made in a scene: they are not meters
      if (def.id === 'strait_verification') continue;
      if (def.terminal) expect(def.neglect, def.id).toBeUndefined();
      else expect(def.neglect, def.id).toBeTruthy();
    }
  });

  it('(a) a government that ignores everything meets at least five different crises from chapter 4 to 8.2, each warned first', () => {
    const log = crisisLog(ignoreEverything());
    trace('ignore everything', log);
    const met = between(log, 4.1, 8.2);
    expect(new Set(met.map(m => m.id)).size).toBeGreaterThanOrEqual(5);
    // the warning note of each was printed at an earlier turn end
    for (const m of met) expect(m.warned.length, `${m.id} at ${m.at} was warned`).toBeGreaterThan(0);
    // one crisis a turn, with a quiet turn after each ordinary one
    const turns = met.filter(m => !m.terminal).map(m => m.turnIndex);
    for (let i = 1; i < turns.length; i++) expect(turns[i]! - turns[i - 1]!).toBeGreaterThanOrEqual(2);
    // the arcs it never touched are the ones that came: the river left alone, Solano never met, the pastors never
    // received, both of Mondrath's letters unanswered
    expect(met.map(m => m.id)).toEqual(expect.arrayContaining(['cartel_dominance', 'nf_mobilization', 'faith_unrest', 'strait_escalation']));
    // ignoring is not an ending by itself: the term reaches the vote
    expect(String(log.trace.game.state.flags.term_ending)).toMatch(/^(reelected|defeated|handover)$/);
  }, 120_000);

  it('(b) an attentive middle government, which takes every meeting and answers moderately, meets at most two', () => {
    const log = crisisLog(attentiveMiddle());
    trace('attentive middle', log);
    expect(log.met.length).toBeLessThanOrEqual(2);
    // and no meter of its own is being fed by neglect when the term ends
    const neglected = Object.entries(log.trace.game.state.crisis).filter(([, c]) => (c.neglect ?? 0) > 0).map(([id]) => id);
    expect(neglected).toEqual([]);
  }, 120_000);

  it('(c) the coherent calibrated routes gain no crisis', () => {
    // crises met on each route before the neglect terms (commit 97f0f5b), measured with the same log
    const before: Record<string, number> = {
      'econ quiet': 0, 'econ state': 0, 'econ middle': 0, 'econ market': 1,
      'G1 quiet services': 0, 'G2 market line': 1, 'G3 state-led line': 0, 'G4 big projects (rail + water, planning high)': 0,
      'G5 reform by population': 2, 'G6 reform by GDP': 0, 'G7 status quo package': 0, 'G7b equal-state count enacted': 1,
      'G8 security first': 0, 'G9 corrupt, unexposed': 0,
      // simulation pass, the crises (December 2026): the Front's meter reads how close the country stands to the powers and
      // the Front's own standing. The president submissive to the Federation now meets the Front in the square (7.1),
      // and the vigil after it (8.1): both warned from 4.1
      'G11 submissive to the Federation': 3, 'G12 submissive to Zharan': 2,
      'G13 nationalist': 2, 'G20 coalition builder': 0, 'P1 CV run, clinics + schools': 0, 'P3 CP run, services': 1,
      'P4 same platform, refused by the PM, runs for the CP': 1,
    };
    const runs: [string, CrisisLog][] = [];
    for (const name of ['quiet', 'state', 'middle', 'market']) runs.push(['econ ' + name, crisisLog(routes[name]!())]);
    for (const g of governments()) if (g.kind === 'coherent') runs.push([g.name, crisisLog(g.route)]);
    expect(runs).toHaveLength(Object.keys(before).length);
    for (const [name, log] of runs) {
      trace(name, log);
      expect(before[name], name).toBeDefined();
      expect(log.met.length, `${name}: ${describeMet(log)}`).toBeLessThanOrEqual(before[name]!);
      // no coherent route is being fed by neglect when it fires a crisis in the late chapters
      for (const m of between(log, 5.1, 8.2)) expect(m.warned.length, `${name}: ${m.id} warned`).toBeGreaterThan(0);
    }
  }, 600_000);

  it('a president who never met Solano reaches the square, whatever else she did for Tekoku', () => {
    const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] };
    const cases: [string, ReturnType<typeof crisisLog>][] = [
      ['harness defaults', crisisLog({ skip: ['party-nf-solano'], picks: stand })],
      // the quiet and the middle line pass a package that gives Tekoku state authority (-3 on the meter)
      ['quiet line', crisisLog({ ...routes.quiet!(), skip: ['diplomacy-financing-request', 'party-nf-solano'] })],
      ['middle line', crisisLog({ ...routes.middle!(), skip: ['diplomacy-financing-request', 'party-nf-solano'] })],
    ];
    for (const [name, log] of cases) {
      trace(name + ', Solano never met', log);
      const rally = log.met.find(m => m.id === 'nf_mobilization');
      expect(rally, name).toBeDefined();
      expect(rally!.warned.length, name).toBeGreaterThan(0);
      expect(log.trace.played, name).toContain('term-nf-rally');
    }
    // the same lines with the meeting taken do not
    expect(crisisLog(routes.quiet!()).met.map(m => m.id)).not.toContain('nf_mobilization');
  }, 300_000);
});
