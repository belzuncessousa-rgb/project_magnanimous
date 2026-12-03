import { describe, expect, it } from 'vitest';
import { collect, sample } from './election-families';
import { ELECTION_TUNING, decideElection, submission, termRecord, thirdCandidate, type Candidate, type ElectionTuning } from '../../src/game/election';
import { vanguardRecord } from '../../src/game/record';
import { runRoute } from './harness';
import type { GameState } from '../../src/core/types';

// Election calibration by route family. Targets for the pass of 2026-11-30 (after the economy stage, the five buckets,
// package VF and the per-axis response of the states): good 85-100 %, regular 55-75 %, coalition 65-85 %, hidden
// 50-70 %, submission 55-75 %, Capital Party ticket 30-60 %, scandal and cuts low.
// 2026-12-01 (author's decision): the Capital Party ticket lost its flat penalty; Lucas Belzens is her running mate and
// the Popular Movement's own candidate holds the middle slot (src/game/election.ts, "the Movement's candidate"). Target
// for that family 40-60 %: measured 50 % before and after (four of eight: the terms with clinics and schools win the
// runoff against Solano, the inherited budgets lose it to the Movement's candidate). No other family reads the change.
// Each route is played once to the start of 8.3 and its state saved; the tally is then evaluated offline with the
// game's own count. The families' routes are in ./election-families.
// A family here is few distinct terms: the project chosen does not change the result on these routes, so each family
// has three terms (one per tax reform) and "good" has six, and a rate moves in steps of a third or a sixth.
// Reached: regular, coalition, hidden and submission 67 %, the Capital Party ticket 50 %, scandal 17 %. Not reached:
// good is 83 % (five of six: transfers with the progressive tax loses its runoff to Lucas 48-52, and anything that
// lifts it makes the do-nothing government win); cuts is 0 % (its best term is third in the first round by a wide margin).
// 2026-12-01, review round 2 (one retune, noted in src/game/election.ts). Author's decisions:
//   D5  a coherent communist government on the Vanguard ticket wins clearly more often than not: cvStrong 60-75 %
//       (the family now has three shapes: clinics and schools, the same with state-run works, transfers and schools;
//       measured 67 %: the two with clinics win, transfers with the progressive tax loses, as it does on the
//       Movement's ticket). Careless Vanguard runs still lose: cv and cvCuts 0 %.
//   D7  submissive to Zharan usually loses, not always: 35-55 %, and the wins are the terms where its money visibly
//       raised living conditions (half of the family funds clinics and schools; measured 50 %: those six win, the six
//       inherited budgets lose).
//   D9  no arrears term and no coherence rule were added; austerity stays where it was.
// The Capital Party family is still 40-60 % (measured 50 %) after the Movement's grievance became the forum's charge
// sheet (M19) and the OPP turned against the ticket (D2).
// 2026-12-02, balance pass. No election constant was changed; the economy, crisis and debt changes of the pass moved no
// family. Reached: good 100 % (24 of 24), regular, coalition and hidden 67 %, submission 50 % (the six wins are the
// terms that funded clinics and schools), Capital Party ticket 50 %, cvStrong 67 %, cv and cvCuts 0 %, cuts 0 %,
// scandal 8 %, austerity 100 % (accepted for now by the author). The two "not reached" lines above are out of date:
// good is 100 % since the fairness package.
// 2026-12-03, simulation pass (consequences through rest values and inputs). No election constant was changed.
// Reached: good 100 % (24 of 24; 83 % after the economy pass), austerity 50 % (0 % after the economy pass, when a
// Planning total cut to nothing was charged twice; 100 % before it), every other family where it was: regular,
// coalition and hidden 67 %, submission 50 %, Capital Party 50 %, cvStrong 67 %, scandal 8 %, cuts, cv and cvCuts 0 %.
type C = Candidate;
/** The game's own rules (decideElection in src/game/election.ts), with a tuning override. */
export function decide(state: GameState, t: ElectionTuning): { winner: C; runoff: boolean; share: number } {
  // between the rounds the routes stand on the programme, as the harness does in term-runoff
  const result = decideElection(state, { t, statement: true });
  return { winner: result.winner, runoff: result.runoff, share: result.laraShare };
}

export function rates(t: ElectionTuning) {
  const out: Record<string, { n: number; wins: number; min: number; max: number; lucas: number; solano: number }> = {};
  for (const { family, state } of collect()) {
    const r = decide(state, t);
    const o = (out[family] ??= { n: 0, wins: 0, min: 1, max: 0, lucas: 0, solano: 0 });
    o.n++; if (r.winner === 'lara') o.wins++; else o[r.winner]++;
    o.min = Math.min(o.min, r.share); o.max = Math.max(o.max, r.share);
  }
  return out;
}

describe('Election calibration', () => {
  it('reelection rate by route family with the current tuning', () => {
    const r = rates(ELECTION_TUNING);
    if (process.env.TRACE) {
      console.log('| Family | routes | reelected | rate | Lara share range |\n|---|---|---|---|---|');
      for (const [fam, o] of Object.entries(r)) console.log(`| ${fam} | ${o.n} | ${o.wins} | ${Math.round(100 * o.wins / o.n)}% | ${(100 * o.min).toFixed(0)}–${(100 * o.max).toFixed(0)}% | ${o.lucas} / ${o.solano} |`);
      for (const { family, name, state } of collect()) {
        const d = decide(state, ELECTION_TUNING);
        console.log(`ROW ${family} | ${name} | ${d.winner}${d.runoff ? ' (runoff)' : ''} | ${(100 * d.share).toFixed(1)}% | candidate ${state.flags.candidate} corruption ${state.flags.corruption ?? 0} crisis_avros ${!!state.flags.crisis_avros}`);
      }
    }
    expect(Object.keys(r).length).toBeGreaterThan(3);
    // loose bands around what the calibration reached, so a later stage that moves a family sees it here
    const rate = (family: string) => r[family]!.wins / r[family]!.n;
    expect(rate('good')).toBeGreaterThanOrEqual(0.8);
    for (const family of ['regular', 'coalition', 'hidden']) {
      expect(rate(family), family).toBeGreaterThanOrEqual(0.5);
      expect(rate(family), family).toBeLessThanOrEqual(0.85);
    }
    // D7: submissive to Zharan usually loses, and wins where living conditions visibly rose
    expect(rate('submission')).toBeGreaterThanOrEqual(0.35);
    expect(rate('submission')).toBeLessThanOrEqual(0.55);
    const zharan = collect().filter(row => row.family === 'submission').map(row => ({ won: decide(row.state, ELECTION_TUNING).winner === 'lara', col: termRecord(row.state).col, degrees: submission(row.state) }));
    expect(Math.min(...zharan.filter(row => row.won).map(row => row.col))).toBeGreaterThan(Math.max(...zharan.filter(row => !row.won).map(row => row.col)));
    for (const row of zharan) expect(row.degrees).toBeGreaterThanOrEqual(6);
    // D5: the coherent communist government wins clearly more often than not; the careless ones lose
    expect(rate('cvStrong')).toBeGreaterThanOrEqual(0.6);
    expect(rate('cvStrong')).toBeLessThanOrEqual(0.75);
    expect(rate('cv')).toBeLessThanOrEqual(0.35);
    for (const row of collect()) if (row.family === 'cvStrong') expect(vanguardRecord(row.state).acted, row.name).toBe(true);
    expect(rate('cp')).toBeGreaterThanOrEqual(0.4);
    expect(rate('cp')).toBeLessThanOrEqual(0.6);
    // on that ticket the field is three and nobody pays for the ticket itself
    for (const { family, state } of collect()) {
      if (family !== 'cp') continue;
      expect(decideElection(state).field).toEqual(['lara', 'lucas', 'solano']);
      expect(thirdCandidate(state)).toBe('pm');
    }
    for (const family of ['cuts', 'scandal', 'cvCuts']) expect(rate(family), family).toBeLessThanOrEqual(0.35);
    // a government that improved living conditions is reelected more often than one that only kept things running,
    // and that one more often than one that cut
    expect(rate('good')).toBeGreaterThan(rate('regular'));
    expect(rate('regular')).toBeGreaterThan(rate('cuts'));
  }, 600000);
});

describe('The Capital Party ticket is earned by the record, not bought', () => {
  it('refused for her programme, without the platform and on an inherited budget, she loses to the Movement by more', () => {
    // economy pass, December 2026: the family's inherited rows carry an unpaid tax cut and no longer reach the second
    // round at all (unpaid bills, core/fiscal.ts). This comparison is about the ticket, so both runs pay for the cut
    // with the smaller state and the port authority sold (institution-tax-notice, 4.3)
    const row = sample().find(candidate => candidate.family === 'cp' && /inherited, rail/.test(candidate.name))!;
    const route: typeof row.route = { ...row.route, picks: { ...row.route.picks, 'institution-tax-notice': [/district offices/i, /cut procurement and payroll/i, /sell the katana. port authority/i],
 },
      // simulation pass, December 2026: this government now meets the port strike (each crisis a term meets leaves
      // order resting a little lower). Settled at the port table it would fill the coalition list on both runs and
      // hide the ticket, so neither run goes to that table
      skip: [...(row.route.skip ?? []), 'region-ibicui-port-gate'] };
    const election = (picks: NonNullable<typeof route.picks>) => {
      const { game } = runRoute({ ...route, picks, until: 8.2 });
      expect(game.state.flags.candidate).toBe('cp');
      return { flags: game.state.flags, result: decideElection(game.state, { statement: true }) };
    };
    const earned = election(route.picks!);
    // national districts: the Capital Party's platform is not earned, and her own delegates refuse her first
    const unearned = election({ ...route.picks, 'term-budget-bargain': [/keep the money in the national programme/i],
      'term-nomination': [/seek the popular movement/i, /take up the capital party/i, /file the capital party/i] });
    if (process.env.TRACE) console.log('CP ticket: earned', earned.result.winner, (100 * earned.result.laraShare).toFixed(1), 'unearned', unearned.result.winner, (100 * unearned.result.laraShare).toFixed(1));
    expect(earned.flags.cp_nomination_platform).toBe(true);
    expect(unearned.flags.cp_nomination_platform).toBeUndefined();
    expect(unearned.flags.nomination_refused).toBe('market');
    for (const run of [earned, unearned]) {
      expect(run.flags.running_mate).toBe('lucas');
      expect(run.result.field).toHaveLength(3);
      // she is in the second round on both runs
      expect(run.result.qualifiers).toContain('lara');
    }
    // Simulation pass, the vote (December 2026). What the earned platform is worth at the ballot is no longer an
    // entry on a list: the Capital Party, whose ticket she heads, campaigns for her as hard as it thinks well of
    // her, and a candidate who earned its platform is embraced by it when she files (its opinion of her rests five
    // points higher). Measured: the earned ticket wins the second round with 54.1% (52.4% before); the unearned one
    // loses it with 49.4% (48.8% before), now to Solano: the charge of standing too close to the powers puts him
    // ahead of the Movement's candidate on this route
    expect(earned.result.winner).toBe('lara');
    expect(unearned.result.winner).not.toBe('lara');
    expect(unearned.result.laraShare).toBeLessThan(earned.result.laraShare - 0.02);
    expect(unearned.result.first.votes.lara).toBeLessThan(earned.result.first.votes.lara);
  }, 600000);
});

describe('Election calibration search (run with CALIBRATE=1)', () => {
  it.runIf(!!process.env.CALIBRATE)('coordinate search toward the targets', () => {
    // the middle of each band of the 2026-11-30 pass; families without a band keep the earlier target
    const targets: Record<string, number> = { good: 0.92, coalition: 0.75, regular: 0.65, cuts: 0.1, cv: 0.22, cvStrong: 0.67, cvCuts: 0.02, cp: 0.5, austerity: 0.25, scandal: 0.1, hidden: 0.6, submission: 0.45 };
    const loss = (t: ElectionTuning) => {
      const r = rates(t);
      const fit = Object.entries(targets).reduce((s, [k, v]) => s + (r[k] ? (r[k]!.wins / r[k]!.n - v) ** 2 : 0), 0);
      // soft target: Lara's losses split between the rivals (Lucas share of losses ≈ 0.5)
      const lucas = Object.values(r).reduce((s, o) => s + o.lucas, 0), solano = Object.values(r).reduce((s, o) => s + o.solano, 0);
      return fit + 0.3 * ((lucas + solano ? lucas / (lucas + solano) : 0.5) - 0.5) ** 2;
    };
    let t: ElectionTuning = { ...ELECTION_TUNING, candidacy: { ...ELECTION_TUNING.candidacy } };
    const knobs: [string, number[]][] = [
      ['laraOffset', Array.from({ length: 41 }, (_, i) => -20 + i)],
      ['col', [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.4]],
      ['align', [0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]],
      ['coalitionPerSeatPoint', [0.02, 0.03, 0.04, 0.05, 0.06]],
      ['coalitionCap', [2.5, 3.75, 5]],
      ['colCap', [6, 8, 10, 12, 16, 20]],
      ['approval', [0, 0.2, 0.4, 0.8]],
      ['cv', [-14, -12, -10, -9, -8, -7, -6, -5, -4, -3]],
      ['cvBlend', [0, 0.15, 0.3, 0.45, 0.6]],
      ['cp', [-14, -12, -10, -9, -8, -7, -6, -5, -4, -3, -2, 0]],
      ['cvReliefCol', [0, 0.3, 0.6, 1, 1.5]],
      ['cvReliefCap', [2, 4, 6, 8, 10]],
      ['lucasOffset', [-4, -2, 0, 2, 4, 6, 8, 10]],
      ['solanoOffset', [-6, -4, -2, 0, 2]],
      // the author's rule: a shrinking economy helps Lucas, so this never goes to 0
      ['tiltEconomy', [0.6, 1.2, 2, 3]],
      ['tiltSocial', [0, 0.75, 1.5, 2.5, 4]],
      ['foreignPerRelation', [0.5, 0.8, 1, 1.2, 1.5]],
      ['rivalPerOpinion', [0, 0.1, 0.15, 0.25]],
      ['economy', [0, 0.15, 0.3, 0.5, 0.8, 1.2]],
      ['economyCap', [3, 5, 8, 12]],
      ['economyReference', [0, 3, 6, 9, 12, 15]],
      ['tiltCap', [4, 6, 8, 10]],
    ];
    const set = (t: ElectionTuning, k: string, v: number): ElectionTuning => k === 'cv' || k === 'cp' ? { ...t, candidacy: { ...t.candidacy, [k]: v } } : { ...t, [k]: v };
    let best = loss(t);
    for (let round = 0; round < 6; round++)
      for (const [k, values] of knobs)
        for (const v of values) { const c = set(t, k, v); const l = loss(c); if (l < best - 1e-9) { best = l; t = c; } }
    const r = rates(t);
    console.log('BEST', JSON.stringify({ lucasOffset: t.lucasOffset, solanoOffset: t.solanoOffset, tiltEconomy: t.tiltEconomy, tiltSocial: t.tiltSocial, foreignPerRelation: t.foreignPerRelation, rivalPerOpinion: t.rivalPerOpinion, tiltCap: t.tiltCap, economy: t.economy, economyCap: t.economyCap, economyReference: t.economyReference, laraOffset: t.laraOffset, col: t.col, colCap: t.colCap, approval: t.approval, align: t.align, coalitionPerSeatPoint: t.coalitionPerSeatPoint, coalitionCap: t.coalitionCap, cv: t.candidacy.cv, cp: t.candidacy.cp, cvBlend: t.cvBlend, cvReliefCol: t.cvReliefCol, cvReliefCap: t.cvReliefCap }), 'loss', best.toFixed(4));
    for (const [k, o] of Object.entries(r)) console.log(`RATE ${k} ${o.wins}/${o.n} = ${Math.round(100 * o.wins / o.n)}% (target ${Math.round(100 * (targets[k] ?? 0))}%) share ${(100 * o.min).toFixed(0)}–${(100 * o.max).toFixed(0)}% losses lucas/solano ${o.lucas}/${o.solano}`);
    expect(best).toBeGreaterThanOrEqual(0);
  }, 900000);
});
