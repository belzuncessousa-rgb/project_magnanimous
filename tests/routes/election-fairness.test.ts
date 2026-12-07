import { describe, expect, it } from 'vitest';
import { governments, play, type Played } from './election-governments';
import { ELECTION_TUNING as T, closestStates, decideElection, electionField, type ElectionResult, type Omitted } from '../../src/game/election';
import { resolveElection } from '../../src/game/term';
import { integrityStep } from '../../src/game/integrity';
import type { GameState } from '../../src/core/types';

// Is the election fair, readable and tense? The 25 governments of the election dossier
// (docs/story/arcs/mechanics-election.md, sections 4 and 7 and the review's section 4) are played through the real
// calendar, and one more is derived from them: G9x, the corrupt-unexposed record with its case forced to a public
// hearing. Coherent governments should win, careless ones should usually lose, a runoff should be close, the campaign
// should tip some races and make none, no capped input should decide by itself, and what Livia says at 8.1 should be
// what the states then do. Bands are loose: later stages add inputs through the slots and must stay inside them.
// Run with TRACE=1 to print the table.
// Reached at the balance pass of 2 December 2026 (no election constant was changed): coherent governments win 16 of 17
// (G5, reform by population, is third with 28%: a stale fixture, its package no longer passes; review M23), careless ones
// lose 6 of 9 (G14, G16 and G17 win; the author ruled out a coherence rule), Lara's share in the runoffs she wins 50%
// to 62%, the campaign decides 4 of 25, the 8.1 read agrees with the state leader in 125 of 125 states.

const REGIONS = ['ibicui', 'mognagna', 'tekoku', 'tapira', 'ibira'];
/** which bucket a reason belongs to (reasons are written by the count: stateReason in src/game/election.ts) */
const BUCKET_OF: Record<string, string> = {
  fit: 'standing', home: 'standing', col: 'local', approval: 'local', project: 'local', local: 'local', growth: 'national',
  coalition: 'national', national: 'national', scandal: 'liability', foreign: 'foreign', campaign: 'rivals', rival: 'rivals',
  // B75: the Movement's grievance is a rival's gain; `ticket` is the part of the standing another party's programme changes
  movement: 'rivals', ticket: 'standing',
};
/** the capped inputs, left out one at a time; `local` and `national` whole are printed for reference */
const CAPPED: Omitted[] = ['machine', 'liability', 'foreign', 'rivals'];
// (the coalition is the partner parties' opinion of her since December 2026: part of the record, printed like the
// whole buckets)
const WHOLE: Omitted[] = ['local', 'national', 'coalition'];

interface Row {
  name: string;
  kind: Played['kind'];
  ticket: string;
  result: ElectionResult;
  /** the game's own winner, when the government was played (G9x is derived) */
  played?: string;
  closest: string;
  decidedBy: string;
  campaignDecides: boolean;
  flips: Record<string, boolean>;
  read: { agree: number; decided: number; decidedRight: number; states: number };
}

/** The game's rules from the state at the start of 8.3. Between the rounds the routes stand on the programme, as the harness does. */
const decide = (state: GameState, omit: Omitted[] = []) => decideElection(state, { omit, statement: true });

/** The campaign is approval now: `points` are added to each state's approval as the last stops would add them. */
function withCampaign(state: GameState, points: Record<string, number>): GameState {
  const copy = structuredClone(state);
  for (const id of REGIONS) if (copy.regions[id]) copy.regions[id]!.approval = Math.max(0, Math.min(100, copy.regions[id]!.approval + (points[id] ?? 0)));
  return copy;
}

function measure(name: string, kind: Played['kind'], state: GameState, read81: Record<string, string>, played?: string): Row {
  const result = decide(state);
  // the closest state of the first round and the largest term in Lara's margin there, as the count writes it
  const counted = structuredClone(state);
  resolveElection(counted);
  const closest = closestStates(state, electionField(state))[0] ?? '';
  const decidedBy = BUCKET_OF[String(counted.flags['election.reason.' + closest])] ?? 'none';
  // the campaign's reach: what was said, three more strong stops in the largest states (7.5 points of approval each,
  // "the work people can already use"), three boasts there (3 points lost each)
  const winners = new Set([
    result.winner,
    decide(withCampaign(state, { ibicui: 7.5, mognagna: 7.5, tekoku: 7.5 })).winner, decide(withCampaign(state, { ibicui: -3, mognagna: -3, tekoku: -3 })).winner,
  ]);
  const flips = Object.fromEntries([...CAPPED, ...WHOLE].map(key => [key, decide(state, [key]).winner !== result.winner]));
  const read = { agree: 0, decided: 0, decidedRight: 0, states: 0 };
  for (const [region, leader] of Object.entries(result.first.leaders)) {
    const word = read81[region];
    if (!word) continue;
    read.states++;
    const hers = leader === 'lara';
    if (word === 'close') { read.agree++; continue; }
    read.decided++;
    if ((word === 'ahead') === hers) { read.agree++; read.decidedRight++; }
  }
  return { name, kind, ticket: String(state.flags.candidate), result, played, closest, decidedBy, campaignDecides: winners.size > 1, flips, read };
}

const pct = (x: number) => (100 * x).toFixed(0) + '%';
function table(rows: Row[]): string {
  const shares = (r: ElectionResult) => {
    const total = r.field.reduce((sum, id) => sum + r.first.totals[id], 0) || 1;
    return (['lara', 'lucas', 'solano'] as const).map(id => (r.field.includes(id) ? (r.first.totals[id] % 1 === 0 && total <= 5 ? String(r.first.totals[id]) : pct(r.first.totals[id] / total)) : '—')).join(' / ');
  };
  return ['| Government | Kind | Ticket | First round L / C / N | Round | Winner | Lara in the runoff | Closest state decided by | Campaign decides |',
    '|---|---|---|---|---|---|---|---|---|',
    ...rows.map(r => `| ${r.name} | ${r.kind} | ${r.ticket} | ${shares(r.result)} | ${r.result.runoff ? 2 : 1} | ${r.result.winner} | ${r.result.runoff ? (r.result.qualifiers!.includes('lara') ? pct(r.result.laraShare) : 'out') : '—'} | ${r.closest}: ${r.decidedBy} | ${r.campaignDecides ? 'yes' : ''} |`)].join('\n');
}

describe('Election fairness across the 25 governments', () => {
  it('coherent governments win, careless ones mostly lose, runoffs are close, and the read is right', () => {
    const rows: Row[] = [];
    // economy pass, December 2026: a careless government can now end before the vote. G17 borrows everything it is
    // offered, cuts taxes and funds every bench's request: its unpaid bills bring the debt crisis and the officers
    // (core/fiscal.ts). A term that ends early is a loss and has no election to measure
    const endedEarly: string[] = [];
    for (const government of governments()) {
      const run = play(government);
      if (!run.at83) {
        expect(government.kind, government.name).toBe('careless');
        expect(run.final.flags.term_ending, government.name).toBeDefined();
        endedEarly.push(government.name);
        continue;
      }
      // every government plays to the vote with Lara on the ballot, and none asks the harness for something the game refuses
      expect(run.warnings, government.name).toEqual([]);
      expect(run.at83, government.name).toBeDefined();
      expect(run.at83!.flags.candidate, government.name).toBeDefined();
      const row = measure(government.name, government.kind, run.at83!, run.read81, String(run.final.flags.election_winner));
      // the measurement is the game: the count from the state at 8.3 names the winner the played game certified
      expect(row.result.winner, government.name).toBe(row.played);
      rows.push(row);
      if (government.name.startsWith('G9 ')) {
        const exposed = structuredClone(run.at83!);
        Object.assign(exposed.flags, { crisis_avros: true, hearing_requested: true });
        // the hearing is an event: approval and the scandal take their shocks (src/game/integrity.ts)
        integrityStep(exposed);
        rows.push(measure('G9x the same record, its case at a public hearing (forced)', 'careless', exposed, {}));
      }
    }
    const played = rows.filter(row => row.played !== undefined);
    // G9x is a forced fixture (the hearing is written into a copy of G9's state), not a played government: it is
    // reported apart and kept out of the careless count, whose denominator includes the governments ended early (BAL-02)
    const forced = rows.filter(row => row.name.startsWith('G9x'));
    const coherent = rows.filter(row => row.kind === 'coherent'), careless = rows.filter(row => row.kind === 'careless' && !forced.includes(row));
    const coherentWins = coherent.filter(row => row.result.winner === 'lara').length;
    const carelessLosses = careless.filter(row => row.result.winner !== 'lara').length + endedEarly.length;
    const runoffWins = rows.filter(row => row.result.runoff && row.result.winner === 'lara').map(row => row.result.laraShare);
    const campaign = played.filter(row => row.campaignDecides).length;
    const flips = Object.fromEntries([...CAPPED, ...WHOLE].map(key => [key, played.filter(row => row.flips[key]).length]));
    const read = played.reduce((sum, row) => ({ agree: sum.agree + row.read.agree, decided: sum.decided + row.read.decided, decidedRight: sum.decidedRight + row.read.decidedRight, states: sum.states + row.read.states }),
      { agree: 0, decided: 0, decidedRight: 0, states: 0 });
    if (process.env.TRACE) {
      console.log(table(rows));
      console.log(`\ncoherent win ${coherentWins}/${coherent.length}; careless lose ${carelessLosses}/${careless.length + endedEarly.length} (${endedEarly.length} ended before the vote; forced G9x ${forced.map(row => row.result.winner === 'lara' ? 'wins' : 'loses').join('') || 'absent'}); Lara's share in the runoffs she wins ${pct(Math.min(...runoffWins))} to ${pct(Math.max(...runoffWins))};`
        + ` the campaign changes the winner in ${campaign}/${played.length}; winners changed by leaving out ${[...CAPPED, ...WHOLE].map(key => `${key} ${flips[key]}`).join(', ')};`
        + ` the 8.1 read agrees with the state leader in ${read.agree}/${read.states} states (${pct(read.agree / read.states)}), ${read.decidedRight}/${read.decided} of the states it called`);
    }

    expect(endedEarly).toEqual(['G17 borrow-and-spend incoherent']);
    expect(played).toHaveLength(25 - endedEarly.length);
    expect(coherent).toHaveLength(17);
    expect(careless).toHaveLength(8 - endedEarly.length);
    expect(forced).toHaveLength(1);
    expect(coherentWins).toBeGreaterThanOrEqual(14);
    expect(carelessLosses).toBeGreaterThanOrEqual(6);
    // tension: no runoff Lara wins is a walkover
    expect(runoffWins.length).toBeGreaterThan(5);
    for (const share of runoffWins) expect(share).toBeLessThanOrEqual(0.64);
    // the campaign tips close races
    expect(campaign).toBeGreaterThanOrEqual(3);
    // no capped input decides by itself: the `local` term, the `national` term, liability, foreign, rivals and campaign.
    // (Living conditions, growth and the coalition are the record the election is meant to turn on; leaving the whole
    // local or national bucket out is printed, not bounded.)
    for (const key of CAPPED) expect(flips[key], key).toBeLessThanOrEqual(6);
    // readable: what Livia says at 8.1 is what the states then do
    expect(read.states).toBeGreaterThanOrEqual(100);
    expect(read.agree / read.states).toBeGreaterThanOrEqual(0.75);
    expect(read.decidedRight / read.decided).toBeGreaterThanOrEqual(0.75);
    expect(T.readClose).toBeGreaterThan(0);
  }, 600000);
});
