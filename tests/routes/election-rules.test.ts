import { describe, expect, it } from 'vitest';
import { content, runRoute } from './harness';
import { Game } from '../../src/game/game';
import {
  ELECTION_TUNING as T, campaignRecord, candidateName, movementGrievance, candidateWord, countVotes, decideElection, electionBreakdown, electionField,
  electionRead, foreignCharge, stateReason, fieldScores, regionScores, rivalTilt, submission, submissionParts, termRecord, thirdCandidate,
} from '../../src/game/election';
import { applyEffect } from '../../src/core/effects';
import { alignmentPenalty } from '../../src/core/alignment';
import { marketMeasure, resolveElection, resolveRunoff } from '../../src/game/term';
import { syncProjectStates } from '../../src/game/course';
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

  it('an operating Great Project has no bonus of its own: what it built is in the state\'s living conditions and approval', () => {
    // simulation pass, December 2026: the project's opening moves infrastructure, health, household income and (for a
    // day) approval in its state (src/game/term.ts PROJECT_PAYOFFS); the vote reads those, and nothing reads the flag
    const { state } = fresh({ project1_operating: 3 });
    expect(lara(state, 'mognagna').local.local).toBe(0);
    expect(regionScores(state, state.regions.mognagna!)).toEqual(regionScores(fresh().state, fresh().state.regions.mognagna!));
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
    const deferent = fresh({ candidate: undefined, retired: true }).state;
    deferent.countries.zharan!.relation += 4;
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

  const START: Record<string, number> = Object.fromEntries(Object.values(fresh().state.regions).map(region => [region.id, region.approval]));
  const approvalBefore = (_game: Game, region = 'mognagna') => START[region]!;

  it('"promise what is coming" lands where living conditions rose and backfires where they did not', () => {
    const rose = at82();
    rose.state.regions.mognagna!.col += 4;
    campaignRecord(rose.state);
    expect(rose.state.flags['record.col.mognagna']).toBe('rose');
    const offered = stop(rose, 'term-campaign-mognagna', /promise what is coming/i);
    // one option on screen, whatever the record
    expect(offered.filter(label => /promise what is coming/i.test(label))).toHaveLength(1);
    // a stop is a shock to approval in its state (1.5 for each old campaign point); nothing is written to a counter
    expect(rose.state.regions.mognagna!.approval).toBeCloseTo(approvalBefore(rose) + 3);
    expect(rose.state.flags['campaign.mognagna']).toBeUndefined();
    expect(rose.state.flags['campaign.boast.mognagna']).toBeUndefined();

    for (const change of [0, 2, -3]) {
      const flat = at82();
      flat.state.regions.mognagna!.col += change;
      campaignRecord(flat.state);
      expect(flat.state.flags['record.col.mognagna']).toBe(change < 0 ? 'fell' : 'flat');
      expect(stop(flat, 'term-campaign-mognagna', /promise what is coming/i).filter(label => /promise what is coming/i.test(label))).toHaveLength(1);
      expect(flat.state.regions.mognagna!.approval).toBeCloseTo(approvalBefore(flat) - 3);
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
      // the living-conditions term is what it was; the honest answer is heard as approval: the stop's own 3 points
      // and 3 more where conditions fell
      expect(after.local.col).toBeCloseTo(before.local.col);
      expect(game.state.regions[region]!.approval).toBeCloseTo(approvalBefore(game, region) + 6);
      expect(after.local.approval - before.local.approval).toBeCloseTo(6 * T.approval);
    }
    // where conditions rose the honest answer is worth the stop and nothing more
    const game = at82();
    game.state.regions.tapira!.col += 5;
    campaignRecord(game.state);
    stop(game, 'term-campaign-tapira', /what is still pending/i);
    expect(lara(game.state, 'tapira').local.col).toBeCloseTo(5 * T.col);
    expect(game.state.regions.tapira!.approval).toBeCloseTo(approvalBefore(game, 'tapira') + 3);
  });

  it('"work people can use" still needs an operating project in the state', () => {
    const none = at82();
    campaignRecord(none.state);
    expect(stop(none, 'term-campaign-tapira', /work people can already use/i).some(label => /work people can already use/i.test(label))).toBe(false);
    // the stops read `project.<id>` (written at every turn start, src/game/course.ts), so an extra order of a round
    // counts like the two selections (balance pass, 2 December 2026)
    for (const flags of [{ project1_operating: 4 }, { project3_awarded: 4, project3_operating: 4 }]) {
      const rail = at82(flags);
      syncProjectStates(rail.state);
      campaignRecord(rail.state);
      stop(rail, 'term-campaign-tapira', /work people can already use/i);
      expect(rail.state.regions.tapira!.approval).toBeCloseTo(approvalBefore(rail, 'tapira') + 7.5);
    }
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

  // Author's decision, 1 December 2026: the Capital Party ticket has no price as such. Lucas Belzens is her running
  // mate and the Popular Movement runs its own candidate, who holds the middle slot of the field and is called `pm`.
  it('the Capital Party ticket has no flat penalty, earned platform or not', () => {
    for (const flags of [{ candidate: 'cp' }, { candidate: 'cp', cp_nomination_platform: true }, { candidate: 'cp', nomination_refused: 'market' }]) {
      const { state } = fresh(flags);
      for (const region of Object.keys(state.regions)) expect(lara(state, region).standing.candidacy).toBe(0);
    }
    expect(T.candidacy.cp).toBe(0);
    // she is still read halfway to the Capital Party's compass
    const pm = fresh().state, cp = fresh({ candidate: 'cp' }).state;
    // (`ticket` holds what the other party's programme changes in the fit, so a lost state can name it)
    expect(lara(pm, 'ibicui').standing.ticket).toBe(0);
    expect(Math.abs(lara(cp, 'ibicui').standing.ticket)).toBeGreaterThan(0.5);
    expect(lara(cp, 'ibicui').standing.fit).toBeCloseTo(lara(pm, 'ibicui').standing.fit);
  });

  it('on the Capital Party ticket the field is three, and the middle slot is the Movement\'s candidate', () => {
    const { state } = fresh({ candidate: 'cp', arrears: 40 });
    // the Capital Party stronger than on inauguration day, and two market measures enacted (each lowers the
    // Movement's opinion of her for good: marketMeasure)
    applyEffect(state, { type: 'actor', actor: 'cp', stat: 'capacity', delta: 8, rv: true });
    marketMeasure(state, 'tax');
    marketMeasure(state, 'veto');
    expect(electionField(state)).toEqual(['lara', 'lucas', 'solano']);
    expect(thirdCandidate(state)).toBe('pm');
    expect(candidateWord(state, 'lucas')).toBe('pm');
    expect(candidateName(state, 'lucas')).toBe('Pelan Avros');
    expect(candidateName({ ...state, flags: { ...state.flags, avros_charged: true } }, 'lucas')).toBe('The Movement\'s bench leader');
    const region = state.regions.mognagna!;
    const slot = electionBreakdown(state, region).lucas;
    // scored as the Movement's candidate: the Movement's compass, nothing from the Capital Party's standing, no tilt
    // from the economy or arrears, and what the Movement's opinion of her lost since inauguration day
    const lucasRun = fresh({ arrears: 40 }).state;
    applyEffect(lucasRun, { type: 'actor', actor: 'cp', stat: 'capacity', delta: 8, rv: true });
    const other = electionBreakdown(lucasRun, region);
    expect(slot.fit).toBeCloseTo(-T.align * alignmentPenalty(state.actors.pm!.compass!, region.compass, region.relevance));
    expect(slot.fit).not.toBeCloseTo(other.lucas.fit);
    expect(slot).toMatchObject({ base: T.base + T.movementOffset, capacity: 0, opinion: 0, economy: 0, arrears: 0 });
    expect(slot.grievance).toBeCloseTo(2 * T.pmMarketOpinion * T.movementPerOpinion);
    expect(other.lucas.capacity).toBeCloseTo(8 * T.rivalPerCapacity);
    expect(other.lucas.arrears).toBeGreaterThan(0);
    expect(other.lucas.grievance).toBe(0);
    // the grievance is the Movement's opinion of her against inauguration day: a third measure lowers it again, a
    // promise kept to its bench raises it, a list broken sinks it; never below 0, never above the cap. The flags the
    // forum's charge sheet reads move nothing by themselves
    marketMeasure(state, 'retention');
    expect(electionBreakdown(state, region).lucas.grievance).toBeCloseTo(Math.min(T.movementCap, 3 * T.pmMarketOpinion * T.movementPerOpinion));
    applyEffect(state, { type: 'actor', actor: 'pm', stat: 'loyalty', delta: 2, rv: true });
    expect(movementGrievance(state)).toBeCloseTo(Math.min(T.movementCap, (3 * T.pmMarketOpinion - 2) * T.movementPerOpinion));
    applyEffect(state, { type: 'actor', actor: 'pm', stat: 'loyalty', delta: -20, rv: true });
    expect(movementGrievance(state)).toBe(T.movementCap);
    expect(movementGrievance(fresh({ candidate: 'cp', bench_debts: 'broken', 'bench_debt.pm': 'deal', avros_outcome: 2, 'pm_market.tax': true }).state)).toBe(0);
    // off that ticket nothing changed: Lucas Belzens holds the slot
    expect(thirdCandidate(fresh().state)).toBe('cp');
    expect(candidateName(fresh().state, 'lucas')).toBe('Lucas Belzens');
    // D3: no scene lets her withdraw after filing. Where a story event forces her name off the ballot (`withdrawn`),
    // the field left behind on the Capital Party route is Lucas Belzens and Edvar Solano: the Movement's filing lapses
    const gone = fresh({ candidate: 'cp', withdrawn: true }).state;
    expect(electionField(gone)).toEqual(['lucas', 'solano']);
    expect(thirdCandidate(gone)).toBe('cp');
    expect(candidateName(gone, 'lucas')).toBe('Lucas Belzens');
  });

  it('the read and the count call the Movement\'s candidate pm, never lucas', () => {
    const game = fresh({ candidate: 'cp' });
    const { state } = game;
    state.chapter = 8; state.turn = 1;
    // the Movement's candidate ahead in Mognagna, Ibira and Tapira, Solano in Tekoku
    for (const id of ['mognagna', 'ibira', 'tapira']) state.regions[id]!.compass = { ...state.actors.pm!.compass! };
    state.regions.tekoku!.compass = { ...state.actors.nf!.compass! };
    electionRead(state);
    expect(state.flags['record.third_candidate']).toBe('pm');
    expect(state.flags['record.main_rival.mognagna']).toBe('pm');
    expect(state.flags['record.main_rival.tekoku']).toBe('solano');
    expect(state.flags['rival.lucas.charge']).toBeUndefined();
    expect(state.flags['rival.solano.charge']).toBeDefined();
    resolveElection(state);
    if (state.flags.runoff) resolveRunoff(state);
    const written = Object.entries(state.flags).filter(([key]) => /^(record\.(main_rival|states_leader|third_candidate)|election\.(leader|runner_up)|election_winner|runoff_(first|second))/.test(key));
    expect(written.length).toBeGreaterThan(8);
    for (const [key, value] of written) expect(value, key).not.toBe('lucas');
    expect(state.flags['election.leader.mognagna']).toBe('pm');
    expect(state.flags.election_winner).toBe('pm');
    expect(state.flags.term_ending).toBe('defeated');
    // on her own party's ticket the same flags say lucas
    const own = fresh();
    own.state.chapter = 8;
    electionRead(own.state);
    expect(own.state.flags['record.third_candidate']).toBe('cp');
    for (const [key, value] of Object.entries(own.state.flags)) if (/^(record|election)\./.test(key)) expect(value, key).not.toBe('pm');
  });

  it('a runoff against the Movement\'s candidate, against Solano, and between the two without her', () => {
    const base = () => {
      const { state } = fresh({ candidate: 'cp' });
      state.regions.tekoku!.compass = { ...state.actors.nf!.compass! };
      return state;
    };
    const hers = (state: GameState, ids: string[]) => { for (const id of ids) { state.regions[id]!.compass = { ...state.compass }; state.flags['baseline.col.' + id] = state.regions[id]!.col - 10; } };
    // Lara against the Movement's candidate: he consolidates the vote against the incumbent like any rival (R2)
    const movement = base();
    hers(movement, ['ibicui', 'mognagna', 'ibira']);
    movement.regions.tapira!.compass = { ...movement.actors.pm!.compass! };
    const decided = decideElection(movement);
    expect(decided.runoff).toBe(true);
    expect([...decided.qualifiers!].sort()).toEqual(['lara', 'lucas']);
    const region = movement.regions.tapira!;
    expect(fieldScores(movement, region, ['lara', 'lucas'], { runoff: true }).lucas - regionScores(movement, region).lucas).toBeCloseTo(T.runoffRival);
    resolveElection(movement);
    expect(movement.flags.runoff).toBe(true);
    expect(movement.flags.runoff_lara).toBe(true);
    expect([movement.flags.runoff_first, movement.flags.runoff_second].sort()).toEqual(['lara', 'pm']);
    resolveRunoff(movement);
    expect(movement.flags.election_winner).toBe(decided.winner === 'lucas' ? 'pm' : decided.winner);
    expect(movement.flags['election.total.solano']).toBeUndefined();
    expect(typeof movement.flags['election.total.lucas']).toBe('number');
    // Lara against Solano: the Movement's candidate is third
    const front = base();
    hers(front, ['ibicui', 'mognagna', 'tapira', 'ibira']);
    const second = decideElection(front);
    expect(second.runoff).toBe(true);
    expect([...second.qualifiers!].sort()).toEqual(['lara', 'solano']);
    // Lara eliminated: Solano against the Movement's candidate, and neither end of the call is "lucas"
    const out = base();
    hers(out, ['ibicui', 'mognagna', 'tapira', 'ibira']);
    out.flags.corruption = 3; out.flags.crisis_avros = true; out.flags.hearing_requested = true;
    const third = decideElection(out);
    expect(third.first.order[2]).toBe('lara');
    expect(third.runoff).toBe(true);
    expect([...third.qualifiers!].sort()).toEqual(['lucas', 'solano']);
    resolveElection(out);
    expect(out.flags.runoff_lara).toBe(false);
    resolveRunoff(out);
    expect(['pm', 'solano']).toContain(out.flags.election_winner);
    expect(['pm', 'solano']).toContain(out.flags['election.runner_up']);
    expect(out.flags.term_ending).toBe('defeated');
  });

  const platform = {
    'term-pec-draft': [/keep the current distribution/i, /take up state finance/i, /retain more receipts/i, /take up the veto/i, /veto on separable lines/i, /file this draft/i],
    'term-pec-vote': [/call the vote/i],
  };

  it('a president who enacted the whole market platform is refused by her own party and the Capital Party invitation is open', () => {
    const { game, steps } = runRoute({
      until: 8.1, hear: /come home without the nomination|statement names the tax law/i,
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
    expect(steps.find(step => step.scene === 'term-record-review')!.heard.join(' | ')).toMatch(/come home without the nomination/i);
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
      until: 8.1, hear: /come home without the nomination/i, deals: { tax_reform: { opp: 'high' } },
      picks: { 'p3-tax-reform': [/here's what we'll propose/i, /lower and simpler/i], 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] },
    });
    expect(taxOnly.game.state.flags['pm_market.tax']).toBe(true);
    expect(taxOnly.game.state.actors.pm!.loyalty).toBeGreaterThanOrEqual(0);
    expect(taxOnly.game.state.flags.candidate).toBe('pm');
    const none = runRoute({ until: 8.1, hear: /come home without the nomination/i, picks: { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i] } });
    expect(none.steps.flatMap(step => step.heard)).toHaveLength(0);
    expect(none.game.state.flags.candidate).toBe('pm');
  });
});

describe('Review round 2: the foreign record (D7, M20) and the read of the second round (T28)', () => {
  it('the record\'s table still counts the concessions of chapters 4 and 5; the vote reads the relations and her compass', () => {
    const parts = (flags: Record<string, string | number | boolean>) => submissionParts(fresh(flags).state);
    expect(parts({})).toEqual({ federation: 0, zharan: 0 });
    // Federation: the ore's first refusal 2, conceding to Pryce 1, full cooperation 1, its technology 1, creditor 1 (+1 granted), the sale list 1
    expect(parts({ ore_offtake: 'concession', pryce_position: 'concede', 'security_coop.federation': 'full', tech_partner: 'federation', debt_creditor: 'federation', creditor_answer: 'granted', fund_privatisation: true }).federation).toBe(8);
    // Zharan: the lease 2, full cooperation 1, its technology 1, the harvest order 1, creditor 1
    expect(parts({ zharan_port: 'lease', 'security_coop.zharan': 'full', tech_partner: 'zharan', zharan_trade: 'mognagna', debt_creditor: 'zharan' }).zharan).toBe(6);
    // the middle is a position: the bargain, the berth and limited cooperation count nothing
    expect(parts({ pryce_position: 'bargain', pryce_bargain: true, zharan_port: 'berth', 'security_coop.federation': 'limited', 'security_coop.zharan': 'limited' })).toEqual({ federation: 0, zharan: 0 });
    // a refusal to one power never cancels a lease to the other
    const mixed = fresh({ pryce_position: 'refuse', pryce_tone: 2, zharan_port: 'lease' }).state;
    expect(submissionParts(mixed)).toEqual({ federation: -2, zharan: 2 });
    expect(submission(mixed)).toBe(2);
    // the table is for the record's words: by itself it moves no vote
    expect(rivalTilt(mixed).parts.foreign).toBeCloseTo(rivalTilt(fresh().state).parts.foreign);
    // the vote: every concession is a relation gained in its scene. The lease (+3 with Zharan, -2 with the Federation,
    // one point down the identity axis), played as the scene writes it
    const leased = fresh().state;
    applyEffect(leased, { type: 'country', country: 'zharan', stat: 'relation', delta: 3 });
    applyEffect(leased, { type: 'country', country: 'federation', stat: 'relation', delta: -2 });
    applyEffect(leased, { type: 'compass', axis: 'IDEN', delta: -1 });
    const charge = foreignCharge(leased);
    expect(charge.closer).toBeCloseTo(3 - T.foreignTolerance);
    expect(charge.further).toBeCloseTo(2 - T.foreignTolerance);
    expect(rivalTilt(leased).parts.foreign).toBeGreaterThan(rivalTilt(fresh().state).parts.foreign + 1);
    // a president who walked away from both powers has taken Solano's charge (his foreign term goes below zero, to the floor)
    const defiant = fresh().state;
    applyEffect(defiant, { type: 'country', country: 'zharan', stat: 'relation', delta: -6 });
    applyEffect(defiant, { type: 'country', country: 'federation', stat: 'relation', delta: -6 });
    applyEffect(defiant, { type: 'compass', axis: 'IDEN', delta: 3 });
    expect(rivalTilt(defiant).parts.foreign).toBeCloseTo(-T.foreignDefianceCap);
    // and one who gave both everything is charged the cap
    const dependent = fresh().state;
    applyEffect(dependent, { type: 'country', country: 'zharan', stat: 'relation', delta: 5 });
    applyEffect(dependent, { type: 'country', country: 'federation', stat: 'relation', delta: 7 });
    expect(rivalTilt(dependent).parts.foreign).toBe(T.foreignCap);
  });

  it('the read says how a second round would go, and against whom', () => {
    const game = fresh({ candidate: 'pm' });
    const { state } = game;
    state.chapter = 8; state.turn = 1;
    electionRead(state);
    const result = decideElection(state);
    if (result.runoff && result.qualifiers!.includes('lara')) {
      expect(['safe', 'close', 'at_risk']).toContain(state.flags['record.runoff_read']);
      expect(state.flags['record.runoff_rival']).toBe(candidateWord(state, result.qualifiers!.find(id => id !== 'lara')!));
      expect(state.flags['record.runoff_read'] === 'at_risk').toBe(result.laraShare < 0.5 - T.runoffReadClose);
    } else {
      expect(state.flags['record.runoff_read']).toBeUndefined();
    }
    // a scandal that sinks her before the second round: no second-round read is kept
    Object.assign(state.flags, { corruption: 6, crisis_avros: true, hearing_requested: true });
    electionRead(state);
    const sunk = decideElection(state);
    if (!sunk.runoff || !sunk.qualifiers!.includes('lara')) expect(state.flags['record.runoff_read']).toBeUndefined();
  });
});

describe('Review round 2: a lost state has a reason the scenes can say (T29)', () => {
  it('on another party\'s ticket the part of the fit that ticket changed is named `ticket`, and the count scenes have a line for every losing reason', () => {
    const cp = fresh({ candidate: 'cp' }).state;
    // Mognagna and Tapira are where the Capital Party's programme costs her most
    const b = electionBreakdown(cp, cp.regions.mognagna!);
    expect(b.lara.standing.ticket).toBeLessThan(-2);
    const flat = { ...b, lara: { ...b.lara, standing: { ...b.lara.standing, fit: b.lucas.fit, home: 0 }, local: { col: 0, approval: 0, local: 0 }, national: { growth: 0, coalition: 0, national: 0 } }, lucas: { ...b.lucas, grievance: 0 } };
    expect(stateReason(flat, 'lucas', false)).toBe('ticket');
    // the same breakdown on the Movement's ticket never names it
    const pm = electionBreakdown(fresh({ candidate: 'pm' }).state, cp.regions.mognagna!);
    expect(pm.lara.standing.ticket).toBe(0);
    for (const scene of ['term-election', 'term-runoff']) {
      const text = JSON.stringify(content.scenes.find(row => row.id === scene));
      for (const line of [/couldn't find much that would help them/, /never quite made up the difference/, /worse off than they were four years ago/, /Movement's voters would follow you to the Capital Party/, /lost some of the centre when you went over to the Vanguard/])
        expect(text, scene).toMatch(line);
    }
  });
});
