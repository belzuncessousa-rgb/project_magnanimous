import { describe, expect, it } from 'vitest';
import { content, runRoute } from './harness';
import { Game } from '../../src/game/game';
import {
  ELECTION_TUNING as T, campaignRecord, countVotes, decideElection, electionBreakdown, fieldScores, regionScores, termRecord,
} from '../../src/game/election';
import { marketMeasure, resolveElection, resolveRunoff } from '../../src/game/term';
import type { GameState } from '../../src/core/types';

// Package VF and the rules R1 to R10 of the election dossier (docs/story/arcs/mechanics-election.md, section 7).
function fresh(flags: Record<string, unknown> = {}): Game {
  const game = Game.newGame(content);
  Object.assign(game.state.flags, { candidate: 'pm', ...flags });
  return game;
}
const lara = (state: GameState, region: string) => electionBreakdown(state, state.regions[region]!).lara;

/** Plays one scene, taking the first offered option that matches. Returns the labels offered at the first choice. */
function stop(game: Game, id: string, pick: RegExp): string[] {
  const runner = game.startScene(id);
  let offered: string[] | undefined;
  for (let step = 0; step < 200; step++) {
    const item = runner.next();
    if (item.type === 'end') { game.completeScene(id, item.nextScene); break; }
    if (item.type === 'choices') {
      offered ??= item.options.map(option => option.choice.label);
      runner.choose((item.options.find(option => pick.test(option.choice.label)) ?? item.options[0]!).index);
    }
  }
  return offered ?? [];
}

describe('R1 home base and R3 the project in its state', () => {
  it('the authored starting approvals count lightly: 0.12 per point from 45', () => {
    const { state } = fresh();
    const expected: Record<string, number> = { tekoku: 15, ibicui: 41, mognagna: 80, tapira: 25, ibira: 70 };
    for (const [region, approval] of Object.entries(expected)) expect(lara(state, region).standing.home).toBeCloseTo(T.home * (approval - T.homeReference));
    // the home base reads the approval at inauguration, not today's
    state.regions.mognagna!.approval = 10;
    expect(lara(state, 'mognagna').standing.home).toBeCloseTo(T.home * 35);
  });

  it('an operating Great Project is worth 2 in its own state and nothing elsewhere', () => {
    const { state } = fresh({ project1_operating: 3 });
    expect(lara(state, 'mognagna').local.local).toBe(T.localProject);
    expect(lara(state, 'ibicui').local.local).toBe(0);
    // an awarded project that is not operating counts nothing
    expect(lara(fresh({ project1_awarded: 3 }).state, 'mognagna').local.local).toBe(0);
  });
});

describe('R2 runoff consolidation, R5 successor by record, R6 tie-break, R10 the record of the states that remain', () => {
  it('a rival who survives to a runoff against Lara gains 2 in every state; a Lucas-Solano runoff is untouched', () => {
    const { state } = fresh();
    const region = state.regions.ibicui!;
    const open = regionScores(state, region);
    const second = fieldScores(state, region, ['lara', 'lucas'], { runoff: true });
    expect(second.lucas - open.lucas).toBeCloseTo(T.runoffRival);
    expect(second.lara).toBeCloseTo(open.lara);
    const rivals = fieldScores(state, region, ['lucas', 'solano'], { runoff: true });
    expect(rivals.lucas).toBeCloseTo(open.lucas);
    expect(rivals.solano).toBeCloseTo(open.solano);
  });

  it('when Lara is not on the ballot the term\'s record names the successor', () => {
    // a clean record: no tilt either way, the two rivals stand where their parties stand
    const even = fresh({ candidate: undefined, retired: true }).state;
    const base = countVotes(even, ['lucas', 'solano']);
    // arrears are Lucas's charge: counted twice, they move the count toward him
    const arrears = fresh({ candidate: undefined, retired: true, arrears: 40 }).state;
    const a = countVotes(arrears, ['lucas', 'solano']);
    expect(a.votes.lucas - base.votes.lucas).toBeGreaterThan(0);
    const region = arrears.regions.tapira!;
    expect(fieldScores(arrears, region, ['lucas', 'solano']).lucas - regionScores(arrears, region).lucas).toBeCloseTo((T.successorTilt - 1) * 40 * T.tiltArrears);
    // submission is Solano's
    const deferent = fresh({ candidate: undefined, retired: true, zharan_in_ibira: true, rail_equipment_loan_drawn: true }).state;
    const d = countVotes(deferent, ['lucas', 'solano']);
    expect(d.votes.solano - base.votes.solano).toBeGreaterThan(0);
    expect(decideElection(deferent).winner).toBe(d.order[0]);
  });

  it('a tie in states is broken by the population-weighted vote, not by the order of the names', () => {
    // four states after Tekoku's transfer, one vote per state, a runoff between Lara and Solano: 2-2
    const split = (hers: string[], his: string[]) => {
      const { state } = fresh({ tekoku_external_jurisdiction: 'independent', pec_electoral_effective: true, runoff: true, runoff_lara: true, runoff_first: 'lara', runoff_second: 'solano' });
      for (const id of hers) { state.regions[id]!.compass = { ...state.compass }; state.flags['baseline.col.' + id] = state.regions[id]!.col - 10; }
      for (const id of his) state.regions[id]!.compass = { ...state.actors.nf!.compass! };
      return state;
    };
    // Lara carries the two small states, Solano the two large ones: the larger vote wins, although her name comes first
    const small = split(['tapira', 'ibira'], ['ibicui', 'mognagna']);
    const count = countVotes(small, ['lara', 'solano'], { runoff: true });
    expect(count.totals).toMatchObject({ lara: 2, solano: 2 });
    expect(count.votes.solano).toBeGreaterThan(count.votes.lara);
    expect(count.order[0]).toBe('solano');
    resolveRunoff(small);
    expect(small.flags.election_winner).toBe('solano');
    expect(small.flags.term_ending).toBe('defeated');
    // the same 2-2 goes to Lara when the larger states are hers
    const large = split(['ibicui', 'mognagna'], ['tapira', 'ibira']);
    expect(countVotes(large, ['lara', 'solano'], { runoff: true }).totals).toMatchObject({ lara: 2, solano: 2 });
    resolveRunoff(large);
    expect(large.flags.election_winner).toBe('lara');
  });

  it('the national record counts the states still in Kunasai', () => {
    const { state } = fresh();
    state.regions.tekoku!.col -= 30;
    expect(termRecord(state).col).toBeLessThan(0);
    state.flags.tekoku_external_jurisdiction = 'independent';
    expect(termRecord(state).col).toBe(0);
  });

  it('the game writes what the pure count decides', () => {
    const game = fresh();
    const decided = decideElection(game.state);
    resolveElection(game.state);
    if (decided.runoff) {
      expect(game.state.flags.runoff_first).toBe(decided.qualifiers![0]);
      resolveRunoff(game.state);
    }
    expect(game.state.flags.election_winner).toBe(decided.winner);
  });
});

describe('R8 campaign stops read the state\'s record', () => {
  const at82 = (flags: Record<string, unknown> = {}) => {
    const game = fresh({ campaign_active: true, campaign_count: 0, ...flags });
    game.state.chapter = 8; game.state.turn = 2;
    return game;
  };

  it('"promise what is coming" lands where living conditions rose and backfires where they did not', () => {
    const rose = at82();
    rose.state.regions.mognagna!.col += 4;
    campaignRecord(rose.state);
    expect(rose.state.flags['record.col.mognagna']).toBe('rose');
    const offered = stop(rose, 'term-campaign-mognagna', /promise what is coming/i);
    // one option on screen, whatever the record
    expect(offered.filter(label => /promise what is coming/i.test(label))).toHaveLength(1);
    expect(rose.state.flags['campaign.mognagna']).toBe(2);
    expect(rose.state.flags['campaign.boast.mognagna']).toBeUndefined();

    for (const change of [0, 2, -3]) {
      const flat = at82();
      flat.state.regions.mognagna!.col += change;
      campaignRecord(flat.state);
      expect(flat.state.flags['record.col.mognagna']).toBe(change < 0 ? 'fell' : 'flat');
      expect(stop(flat, 'term-campaign-mognagna', /promise what is coming/i).filter(label => /promise what is coming/i.test(label))).toHaveLength(1);
      expect(flat.state.flags['campaign.mognagna']).toBe(-2);
      expect(flat.state.flags['campaign.boast.mognagna']).toBe(true);
      expect(flat.state.flags.campaign_count).toBe(1);
    }
  });

  it('"what is still pending" limits the damage where living conditions fell', () => {
    for (const region of ['ibicui', 'ibira', 'mognagna', 'tapira', 'tekoku']) {
      const game = at82();
      game.state.regions[region]!.col -= 5;
      campaignRecord(game.state);
      const before = lara(game.state, region);
      expect(before.local.col).toBeCloseTo(-5 * T.col);
      stop(game, 'term-campaign-' + region, /what is still pending/i);
      const after = lara(game.state, region);
      expect(after.local.col).toBeCloseTo(-5 * T.col * (1 - T.honestRelief));
      expect(after.campaign.campaign).toBeCloseTo(2 * T.campaign);
    }
    // where conditions rose the honest answer is worth its campaign points and nothing more
    const game = at82();
    game.state.regions.tapira!.col += 5;
    campaignRecord(game.state);
    stop(game, 'term-campaign-tapira', /what is still pending/i);
    expect(lara(game.state, 'tapira').local.col).toBeCloseTo(5 * T.col);
  });

  it('"work people can use" still needs an operating project in the state', () => {
    const none = at82();
    campaignRecord(none.state);
    expect(stop(none, 'term-campaign-tapira', /work people can already use/i).some(label => /work people can already use/i.test(label))).toBe(false);
    const rail = at82({ project1_operating: 4 });
    campaignRecord(rail.state);
    stop(rail, 'term-campaign-tapira', /work people can already use/i);
    expect(rail.state.flags['campaign.tapira']).toBe(5);
  });
});

describe('R9 nomination tension', () => {
  it('each market measure costs the Popular Movement\'s opinion for good, once', () => {
    const { state } = fresh();
    const pm = state.actors.pm!;
    const before = { loyalty: pm.loyalty, base: pm.base.loyalty };
    marketMeasure(state, 'tax');
    marketMeasure(state, 'tax');
    expect(pm.loyalty).toBeCloseTo(before.loyalty - T.pmMarketOpinion);
    expect(pm.base.loyalty).toBeCloseTo(before.base - T.pmMarketOpinion);
    marketMeasure(state, 'veto');
    marketMeasure(state, 'retention');
    expect(pm.base.loyalty).toBeCloseTo(before.base - 3 * T.pmMarketOpinion);
  });

  it('the Capital Party ticket costs half when its platform was earned', () => {
    const plain = fresh({ candidate: 'cp' }).state;
    const earned = fresh({ candidate: 'cp', cp_nomination_platform: true }).state;
    expect(lara(plain, 'ibicui').standing.candidacy).toBe(T.candidacy.cp);
    expect(lara(earned, 'ibicui').standing.candidacy).toBe(T.candidacy.cp! * T.cpPlatformShare);
  });

  const platform = {
    'term-pec-draft': [/keep the current distribution/i, /take up state finance/i, /retain more receipts/i, /take up the veto/i, /veto on separable lines/i, /file this draft/i],
    'term-pec-vote': [/call the vote/i],
  };

  it('a president who enacted the whole market platform is refused by her own party and the Capital Party invitation is open', () => {
    const { game, steps } = runRoute({
      until: 8.1, hear: /before you ask the movement|statement names the tax law/i,
      deals: { tax_reform: { opp: 'high' }, term_pec: { pm: 'appeal', cp: 'appeal' } },
      picks: { ...platform, 'term-budget-bargain': [/leave the requests with the benches/i], 'p3-tax-reform': [/here's what we'll propose/i, /lower and simpler/i],
        'term-nomination': [/seek the popular movement/i, /take up the capital party/i, /file the capital party/i] },
    });
    const f = game.state.flags;
    expect(f['pm_market.tax']).toBe(true);
    expect(f['pm_market.veto']).toBe(true);
    expect(f['pm_market.retention']).toBe(true);
    expect(game.state.actors.pm!.loyalty).toBeLessThan(0);
    const scene = steps.find(step => step.scene === 'term-nomination')!;
    // the risk is spoken one turn before she asks, at the record review (7.1), and the refusal names the programme
    expect(steps.find(step => step.scene === 'term-record-review')!.heard.join(' | ')).toMatch(/before you ask the movement/i);
    expect(scene.heard.join(' | ')).toMatch(/statement names the tax law/i);
    expect(f.cp_nomination_platform).toBe(true);
    expect(f.candidate).toBe('cp');
  });

  it('the published district list earns the Capital Party platform as well as the private one', () => {
    const { game } = runRoute({
      until: 8.1, deals: { term_pec: { pm: 'appeal', cp: 'appeal' } },
      picks: { ...platform, 'term-budget-bargain': [/restore district funds/i], 'term-nomination': [/accept the capital party invitation/i, /file the capital party/i] },
    });
    expect(game.state.flags.term_districts).toBe('public');
    expect(game.state.flags['vote.term_pec']).toBe('passed');
    expect(game.state.flags.cp_nomination_platform).toBe(true);
    expect(game.state.flags.candidate).toBe('cp');
  });

  it('one market measure alone leaves the nomination hers; a government with none is not warned', () => {
    const taxOnly = runRoute({
      until: 8.1, hear: /before you ask the movement/i, deals: { tax_reform: { opp: 'high' } },
      picks: { 'p3-tax-reform': [/here's what we'll propose/i, /lower and simpler/i], 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] },
    });
    expect(taxOnly.game.state.flags['pm_market.tax']).toBe(true);
    expect(taxOnly.game.state.actors.pm!.loyalty).toBeGreaterThanOrEqual(0);
    expect(taxOnly.game.state.flags.candidate).toBe('pm');
    const none = runRoute({ until: 8.1, hear: /before you ask the movement/i, picks: { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] } });
    expect(none.steps.flatMap(step => step.heard)).toHaveLength(0);
    expect(none.game.state.flags.candidate).toBe('pm');
  });
});
