import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import {
  ELECTION_TUNING as T, coalitionPartners, coalitionTerm, electionBreakdown, exposure, exposureSources, foreignCharge,
  machineTerm, movementGrievance, partyStanding, regionScores, rivalTilt, scandal, scoresOf, submission,
} from '../../src/game/election';
import { graft, graftRest, integrityStep, integrityTurn } from '../../src/game/integrity';
import { applyEffect } from '../../src/core/effects';
import { TUNING } from '../../src/core/tuning';
import type { GameState } from '../../src/core/types';

// The five buckets of the election score (mechanics-election.md). Since the simulation pass of December 2026 every
// term reads a simulated quantity: a state's living conditions and approval, output, a party's opinion and capacity,
// a country's relation, her compass, graft and scandal. A flag that a scene wrote as a bonus moves no score.
const I = TUNING.integrity;
function fresh(flags: Record<string, unknown> = {}): GameState {
  const { state } = Game.newGame(content);
  Object.assign(state.flags, { candidate: 'pm', ...flags });
  return state;
}
const breakdown = (state: GameState, region: string) => electionBreakdown(state, state.regions[region]!);
const scores = (state: GameState) => Object.fromEntries(Object.keys(state.regions).map(id => [id, regionScores(state, state.regions[id]!)]));

describe('No flag that a scene writes as a bonus moves the score', () => {
  it('the old flag terms are gone: popularity, the coalition list, the local and national slots, campaign points, the submission table', () => {
    const plain = fresh();
    const flagged = fresh({
      'popularity.cp': 3, 'popularity.nf': 3, cp_wing_registered: 'independent',
      port_appointed: 'opp', term_districts: 'private', 'initiative.coalition_office': true, labor_compact: true, 'vote.term_pec': 'passed',
      nf_pact: 'tekoku', bench_debts: 'honoured', 'coalition_offer.ca': 'accepted', concession_terms_public: true,
      project1_operating: 3, clean_case: true, files_outcome: 'opened', cartel_dominance: true, rt_status: 'dismantled', bp_status: 'dismantled',
      authority_survived: true, cabinet_departure: 'coalition',
      'campaign.ibicui': 8, 'campaign.mognagna': 8, 'campaign.honest.ibira': true,
      pryce_tone: 1, fund_tone: 1, zharan_financing: true, zharan_in_ibira: true, rail_equipment_loan_drawn: true, rail_export_order: 'reserved', zharan_port: 'lease',
      fff_endorses: 'solano', 'pm_market.tax': true, 'pm_market.veto': true, avros_outcome: 2,
    });
    // the scenes' record still counts those concessions for the epilogue's words
    expect(submission(flagged)).toBeGreaterThanOrEqual(9);
    expect(scores(flagged)).toEqual(scores(plain));
  });
});

describe('Bucket 1: local record', () => {
  it('living conditions and approval keep their caps', () => {
    const state = fresh();
    state.regions.mognagna!.col += 20;
    expect(breakdown(state, 'mognagna').lara.local.col).toBe(T.colCap);
    expect(breakdown(state, 'ibira').lara.local.col).toBe(0);
    state.regions.ibira!.approval += 5;
    expect(breakdown(state, 'ibira').lara.local.approval).toBeCloseTo(5 * T.approval);
  });

  it('where the cartels rule they deliver votes to a government they are content with: opinion times capacity, in the river states, capped', () => {
    const state = fresh();
    // on inauguration day the cartels think ill of the government: nothing
    for (const region of Object.keys(state.regions)) expect(machineTerm(state, region)).toBe(0);
    const cartels = state.actors.cartels!;
    cartels.loyalty = 2;
    cartels.capacity = 80;
    expect(breakdown(state, 'ibira').lara.local.local).toBeCloseTo(2 * 0.8 * T.machinePerOpinion);
    expect(breakdown(state, 'ibicui').lara.local.local).toBeCloseTo(2 * 0.8 * T.machinePerOpinion);
    expect(breakdown(state, 'tapira').lara.local.local).toBe(0);
    // weaker cartels deliver less; the term stops at its cap
    cartels.capacity = 40;
    expect(machineTerm(state, 'ibira')).toBeCloseTo(2 * 0.4 * T.machinePerOpinion);
    cartels.loyalty = 10; cartels.capacity = 100;
    expect(machineTerm(state, 'ibira')).toBe(T.machineCap);
  });
});

describe('Bucket 2: the coalition is the partner parties\' opinion of her', () => {
  it('the parties that field nobody against her bring their seats times their opinion above zero, under one cap', () => {
    const state = fresh();
    expect(coalitionPartners(state).sort()).toEqual(['ca', 'cv', 'fff', 'independents', 'opp']);
    const seats = (id: string) => state.actors[id]!.seats!;
    const start = coalitionTerm(state);
    expect(start).toBeCloseTo((seats('opp') * state.actors.opp!.loyalty + seats('cv') * state.actors.cv!.loyalty) * T.coalitionPerSeatPoint);
    // a promise kept: the OPP's opinion rests a point higher (the token of the scene)
    applyEffect(state, { type: 'actor', actor: 'opp', stat: 'loyalty', delta: 1, rv: true });
    expect(coalitionTerm(state) - start).toBeCloseTo(seats('opp') * T.coalitionPerSeatPoint);
    for (const region of Object.keys(state.regions)) expect(breakdown(state, region).lara.national.coalition).toBeCloseTo(coalitionTerm(state));
    // a list broken: the opinion falls below zero and the party brings nothing (never less than nothing)
    applyEffect(state, { type: 'actor', actor: 'opp', stat: 'loyalty', delta: -9, rv: true });
    expect(coalitionTerm(state)).toBeCloseTo(seats('cv') * state.actors.cv!.loyalty * T.coalitionPerSeatPoint);
    // every bench delighted is still the cap
    for (const id of coalitionPartners(state)) state.actors[id]!.loyalty = 10;
    expect(coalitionTerm(state)).toBe(T.coalitionCap);
  });

  it('the rivals\' parties are not partners, the party whose ticket she heads is', () => {
    const state = fresh();
    state.actors.cp!.loyalty = 10; state.actors.nf!.loyalty = 10; state.actors.pm!.loyalty = 10;
    const before = coalitionTerm(fresh());
    expect(coalitionTerm(state)).toBeCloseTo(before);
    // the Vanguard, whose ticket she heads, campaigns for her as hard as it thinks well of her
    expect(coalitionPartners(fresh({ candidate: 'cv' })).sort()).toEqual(['ca', 'cv', 'fff', 'independents', 'opp']);
    // on the Capital Party ticket the Movement fields its own candidate, and Lucas's party is hers
    expect(coalitionPartners(fresh({ candidate: 'cp' })).sort()).toEqual(['ca', 'cp', 'cv', 'fff', 'independents', 'opp']);
  });
});

describe('Bucket 3: liability is the scandal, and the scandal reads graft', () => {
  it('graft rests on the deeds, the Justice total and the cartels; a deed counts at once, the rest drifts', () => {
    const state = fresh();
    expect(graft(state)).toBe(0);
    expect(graftRest(state)).toBe(0);
    state.flags.corruption = 2;
    expect(graft(state)).toBe(2);
    integrityStep(state);
    expect(state.nation.graft).toBe(2);
    // a Justice total cut to nothing: nobody prosecutes, graft drifts up; restored and expanded, it falls again
    Object.assign(state.flags, { first_budget_signed: true, 'budget.justice': 'cut' });
    expect(graftRest(state)).toBe(2 + I.justice.cut!);
    integrityTurn(state);
    expect(state.nation.graft).toBeCloseTo(2 + I.drift);
    for (let i = 0; i < 40; i++) integrityTurn(state);
    expect(state.nation.graft).toBeCloseTo(2 + I.justice.cut!);
    state.flags['budget.justice'] = 'high';
    for (let i = 0; i < 40; i++) integrityTurn(state);
    expect(state.nation.graft).toBeCloseTo(2 + I.justice.high!);
    // the cartels buy officials: stronger than she found them, or content with the government
    const bought = fresh();
    bought.actors.cartels!.capacity += 10;
    bought.actors.cartels!.loyalty = 2;
    expect(graftRest(bought)).toBeCloseTo(10 * I.cartelPerCapacity + 2 * I.cartelPerOpinion);
  });

  it('hidden graft costs nothing; what is seen is the largest source, never the sum', () => {
    const state = fresh({ corruption: 2 });
    expect(scandal(state)).toBe(0);
    expect(breakdown(state, 'ibira').lara.liability.scandal).toBeCloseTo(0);
    Object.assign(state.flags, { avros_notice_public: true, accountant_review: 'audit', press_story: 'published' });
    expect(exposure(state)).toBe(0.5);
    expect(scandal(state)).toBeCloseTo(2 * I.scandalPerGraft * 0.5);
    expect(breakdown(state, 'tekoku').lara.liability.scandal).toBeCloseTo(-2 * I.scandalPerGraft * 0.5);
  });

  it('an exposure is an event: approval takes a shock in every state, and a public hearing shocks the scandal itself; both fade', () => {
    const state = fresh({ corruption: 3 });
    integrityStep(state);
    const approval = (s: GameState) => Object.values(s.regions).map(r => r.approval);
    const before = approval(state);
    state.flags.press_story = 'published';
    integrityStep(state);
    expect(approval(state)).toEqual(before.map(a => a - 0.5 * 3 * I.approvalPerGraft));
    // the same story a second time is not news
    integrityStep(state);
    expect(approval(state)).toEqual(before.map(a => a - 0.5 * 3 * I.approvalPerGraft));
    expect(state.nation.scandal).toBeCloseTo(3 * I.scandalPerGraft * 0.5);
    // a case that implicates her reaches a public hearing
    Object.assign(state.flags, { crisis_avros: true, hearing_requested: true });
    integrityStep(state);
    expect(exposure(state)).toBe(1);
    expect(state.nation.scandal).toBeCloseTo(3 * I.scandalPerGraft + I.hearingShock);
    expect(breakdown(state, 'mognagna').lara.liability.scandal).toBeCloseTo(-(3 * I.scandalPerGraft + I.hearingShock));
    // the shock fades toward what is still in plain sight; the graft itself does not
    for (let i = 0; i < 6; i++) integrityTurn(state);
    expect(state.nation.scandal).toBeCloseTo(3 * I.scandalPerGraft + I.hearingShock - 6 * I.scandalDrift);
    for (let i = 0; i < 60; i++) integrityTurn(state);
    expect(state.nation.scandal).toBeCloseTo(3 * I.scandalPerGraft);
  });

  it('a public case only sinks a president it implicates', () => {
    const clean = fresh({ crisis_avros: true, hearing_requested: true });
    integrityStep(clean);
    expect(scandal(clean)).toBe(0);
    expect(clean.nation.hearingSeen).toBeUndefined();
  });

  it('a charged ally exposes a president who shielded him, not one who lifted his immunity', () => {
    // the clean choice: Avros is charged because the PM voted to lift his immunity; nothing of Lara's is exposed
    const clean = fresh({ corruption: 1, avros_charged: true, avros_outcome: 1, amendments: 1, avros_envelope: 1 });
    expect(exposureSources(clean).charged_ally).toBe(0);
    expect(scandal(clean)).toBe(0);
    for (const complicity of [{ amendments: 2 }, { shielded_avros: true }, { avros_envelope: 2 }, { corvel_held: true }, { impasse_outcome: 6 }]) {
      const state = fresh({ corruption: 2, avros_charged: true, ...complicity });
      expect(exposure(state)).toBe(0.5);
      expect(scandal(state)).toBeCloseTo(2 * I.scandalPerGraft * 0.5);
    }
    // complicity with a man nobody charged stays hidden
    expect(exposure(fresh({ corruption: 2, amendments: 2 }))).toBe(0);
  });

  it('Lara\'s own gain weighs double, the department makes every source below a hearing weigh more, and enough graft is seen without a case', () => {
    const state = fresh({ corruption: 1, lara_benefit: true, accountant_review: 'audit' });
    expect(exposure(state)).toBe(0.25);
    expect(scandal(state)).toBeCloseTo((1 + I.benefit) * I.scandalPerGraft * 0.25);
    state.flags.anticorruption_formed = true;
    expect(exposure(state)).toBe(0.25 * I.exposureDepartment);
    Object.assign(state.flags, { crisis_avros: true, hearing_answered: true });
    expect(exposure(state)).toBe(1);
    // talk: a government that runs on favours is seen to
    expect(exposure(fresh({ corruption: I.talkFrom - 1 }))).toBe(0);
    expect(exposure(fresh({ corruption: I.talkFrom }))).toBe(I.talk);
  });
});

describe('Bucket 4: foreign is how much closer the country stands to the powers, and her identity axis', () => {
  it('a relation gained beyond the tolerance is Solano\'s; a relation lost takes the charge from him; it enters his score only', () => {
    const plain = fresh();
    expect(foreignCharge(plain).relations).toBe(0);
    const close = fresh();
    applyEffect(close, { type: 'country', country: 'zharan', stat: 'relation', delta: 3 });
    expect(foreignCharge(close).closer).toBeCloseTo(3 - T.foreignTolerance);
    expect(foreignCharge(close).relations).toBeCloseTo((3 - T.foreignTolerance) * T.foreignPerRelation);
    expect(rivalTilt(close).parts.foreign - rivalTilt(plain).parts.foreign).toBeCloseTo((3 - T.foreignTolerance) * T.foreignPerRelation);
    for (const region of Object.keys(plain.regions)) {
      const a = regionScores(plain, plain.regions[region]!), b = regionScores(close, close.regions[region]!);
      expect(b.lara).toBeCloseTo(a.lara);
      expect(b.lucas).toBeCloseTo(a.lucas);
      expect(b.solano - a.solano).toBeCloseTo((3 - T.foreignTolerance) * T.foreignPerRelation);
    }
    // inside the tolerance nothing is charged
    const polite = fresh();
    applyEffect(polite, { type: 'country', country: 'federation', stat: 'relation', delta: T.foreignTolerance });
    expect(foreignCharge(polite).relations).toBe(0);
    // both powers at once stop at the cap
    const both = fresh();
    applyEffect(both, { type: 'country', country: 'zharan', stat: 'relation', delta: 5 });
    applyEffect(both, { type: 'country', country: 'federation', stat: 'relation', delta: 7 });
    expect(foreignCharge(both).relations).toBe(T.foreignCap);
    // a president who walked away from both has taken his charge, down to the floor
    const defiant = fresh();
    applyEffect(defiant, { type: 'country', country: 'zharan', stat: 'relation', delta: -6 });
    applyEffect(defiant, { type: 'country', country: 'federation', stat: 'relation', delta: -6 });
    expect(foreignCharge(defiant).relations).toBe(-T.foreignDefianceCap);
  });

  it('the sovereignty axis: a president who moved toward the powers is charged, a nationalist is not', () => {
    const state = fresh();
    const base = foreignCharge(state).sovereignty;
    applyEffect(state, { type: 'compass', axis: 'IDEN', delta: -2 });
    expect(foreignCharge(state).sovereignty - base).toBeCloseTo(2 * T.foreignPerIden);
    applyEffect(state, { type: 'compass', axis: 'IDEN', delta: 6 });
    expect(foreignCharge(state).sovereignty).toBeCloseTo(-state.compass.IDEN * T.foreignPerIden);
    expect(foreignCharge(state).sovereignty).toBeLessThan(0);
  });
});

describe('Bucket 5: a rival is as strong as his party', () => {
  it('his party\'s capacity against inauguration day, clamped; a lasting token moves it for good and a shock fades', () => {
    const state = fresh();
    expect(partyStanding(state, 'cp')).toEqual({ capacity: 0, opinion: 0 });
    applyEffect(state, { type: 'actor', actor: 'cp', stat: 'capacity', delta: 4, rv: true });
    expect(breakdown(state, 'tekoku').lucas.capacity).toBeCloseTo(4 * T.rivalPerCapacity);
    expect(breakdown(state, 'tekoku').solano.capacity).toBe(0);
    applyEffect(state, { type: 'actor', actor: 'nf', stat: 'capacity', delta: 40, rv: true });
    applyEffect(state, { type: 'actor', actor: 'cp', stat: 'capacity', delta: -40, rv: true });
    expect(breakdown(state, 'tekoku').solano.capacity).toBe(T.rivalCapacityMax);
    expect(breakdown(state, 'tekoku').lucas.capacity).toBe(T.rivalCapacityMin);
    // a shock: the day's noise drifts back to where the party rests, one point a turn
    const game = Game.newGame(content);
    game.state.flags.candidate = 'pm';
    applyEffect(game.state, { type: 'actor', actor: 'nf', stat: 'capacity', delta: 2 });
    expect(partyStanding(game.state, 'nf').capacity).toBeCloseTo(2 * T.rivalPerCapacity);
    game.endTurn(); game.endTurn();
    expect(partyStanding(game.state, 'nf').capacity).toBeCloseTo(0);
  });

  it('how his party regards her: an opinion that fell since inauguration day is points for him, one that rose takes them away', () => {
    const state = fresh();
    const cp = state.actors.cp!;
    cp.loyalty = cp.opinionStart! - 3;
    expect(breakdown(state, 'tapira').lucas.opinion).toBeCloseTo(3 * T.rivalPerOpinion);
    cp.loyalty = cp.opinionStart! + 2;
    expect(breakdown(state, 'tapira').lucas.opinion).toBeCloseTo(-2 * T.rivalPerOpinion);
    cp.loyalty = cp.opinionStart! - 100;
    expect(breakdown(state, 'tapira').lucas.opinion).toBe(T.rivalOpinionCap);
  });

  it('the pulpits speak for Solano where the Faith Front is strong, by how ill it thinks of her', () => {
    const state = fresh();
    const fff = state.actors.fff!;
    fff.loyalty = -2;
    expect(breakdown(state, 'tapira').solano.faith).toBeCloseTo(2 * T.faithPerOpinion);
    expect(breakdown(state, 'mognagna').solano.faith).toBeCloseTo(2 * T.faithPerOpinion);
    expect(breakdown(state, 'ibicui').solano.faith).toBe(0);
    fff.loyalty = 3;
    expect(breakdown(state, 'tapira').solano.faith).toBe(0);
    fff.loyalty = -10;
    expect(breakdown(state, 'tapira').solano.faith).toBe(T.faithCap);
  });

  it('on the Capital Party ticket the Movement\'s candidate gains by how far the Movement\'s opinion of her fell', () => {
    const state = fresh({ candidate: 'cp' });
    expect(movementGrievance(state)).toBe(0);
    const pm = state.actors.pm!;
    pm.loyalty = pm.opinionStart! - 4;
    expect(breakdown(state, 'mognagna').lucas.grievance).toBeCloseTo(4 * T.movementPerOpinion);
    pm.loyalty = -10;
    expect(movementGrievance(state)).toBe(T.movementCap);
    // an opinion that rose gives him nothing
    pm.loyalty = 10;
    expect(movementGrievance(state)).toBe(0);
  });

  it('a rival never gains more than the cap from his party, the tilt and the pulpits together', () => {
    const state = fresh();
    applyEffect(state, { type: 'actor', actor: 'nf', stat: 'capacity', delta: 40, rv: true });
    applyEffect(state, { type: 'country', country: 'zharan', stat: 'relation', delta: 5 });
    applyEffect(state, { type: 'country', country: 'federation', stat: 'relation', delta: 7 });
    state.actors.fff!.loyalty = -10;
    const tapira = breakdown(state, 'tapira');
    expect(tapira.solano.capacity + tapira.solano.foreign + tapira.solano.faith).toBeGreaterThan(T.rivalCap);
    expect(scoresOf(tapira).solano).toBeCloseTo(tapira.solano.base + tapira.solano.fit + T.rivalCap);
  });
});

describe('The campaign is approval', () => {
  it('a stop is a shock to approval in its state: it counts through the approval term and fades a point a turn', () => {
    const game = Game.newGame(content);
    const { state } = game;
    state.flags.candidate = 'pm';
    const region = state.regions.ibicui!;
    const before = breakdown(state, 'ibicui').lara.local.approval;
    applyEffect(state, { type: 'region', regions: ['ibicui'], index: 'approval', delta: 3 });
    expect(breakdown(state, 'ibicui').lara.local.approval - before).toBeCloseTo(3 * T.approval);
    const shocked = region.approval;
    game.endTurn();
    // an early stop is worth less by the vote than a late one
    expect(region.approval).toBeLessThan(shocked);
    expect(region.approval).toBeGreaterThanOrEqual(shocked - 3);
  });
});

describe('The breakdown is the score', () => {
  it('regionScores is the sum of the breakdown, and a bucket can be left out', () => {
    const state = fresh({ corruption: 2, avros_notice_public: true });
    state.regions.mognagna!.col += 3;
    applyEffect(state, { type: 'actor', actor: 'cp', stat: 'capacity', delta: 4, rv: true });
    applyEffect(state, { type: 'country', country: 'federation', stat: 'relation', delta: 3 });
    state.actors.cartels!.loyalty = 2;
    const region = state.regions.ibira!;
    const b = electionBreakdown(state, region);
    const all = regionScores(state, region);
    expect(scoresOf(b)).toEqual(all);
    expect(regionScores(state, region, T, ['liability']).lara - all.lara).toBeCloseTo(-b.lara.liability.scandal);
    expect(all.lara - regionScores(state, region, T, ['local']).lara).toBeCloseTo(b.lara.local.col + b.lara.local.approval + b.lara.local.local);
    expect(all.lara - regionScores(state, region, T, ['machine']).lara).toBeCloseTo(b.lara.local.local);
    expect(all.lara - regionScores(state, region, T, ['coalition']).lara).toBeCloseTo(b.lara.national.coalition);
    expect(all.solano - regionScores(state, region, T, ['foreign']).solano).toBeCloseTo(b.solano.foreign);
    expect(all.lucas - regionScores(state, region, T, ['rivals']).lucas).toBeCloseTo(b.lucas.capacity + b.lucas.opinion);
  });
});
