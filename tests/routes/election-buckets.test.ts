import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import {
  ELECTION_TUNING as T, coalitionCount, corruptionUnits, electionBreakdown, exposure, exposureSources, regionScores, rivalTilt,
  scandal, scoresOf, submission,
} from '../../src/game/election';
import type { GameState } from '../../src/core/types';

// The five buckets of the election score (mechanics-election.md, review section 3): each written once, each with one cap.
function fresh(flags: Record<string, unknown> = {}): GameState {
  const { state } = Game.newGame(content);
  Object.assign(state.flags, { candidate: 'pm', ...flags });
  return state;
}
const breakdown = (state: GameState, region: string) => electionBreakdown(state, state.regions[region]!);

describe('Bucket 1: local record', () => {
  it('the local term holds the arcs\' regional outcomes under one cap of 3 either way', () => {
    const state = fresh();
    expect(breakdown(state, 'ibicui').lara.local.local).toBe(0);
    // slots: an absent flag adds nothing; a present one adds its points in its states only
    state.flags.clean_case = true;
    expect(breakdown(state, 'ibicui').lara.local.local).toBe(1);
    expect(breakdown(state, 'mognagna').lara.local.local).toBe(-1);
    expect(breakdown(state, 'tapira').lara.local.local).toBe(0);
    // stacked inputs stop at the cap: dominance (+3), the clean case (+1) and the files (+1) are still 3 in Ibicuí
    state.flags.cartel_dominance = true;
    state.flags.files_outcome = 'opened';
    expect(breakdown(state, 'ibicui').lara.local.local).toBe(T.localCap);
    expect(breakdown(state, 'tapira').lara.local.local).toBe(-1);
  });

  it('the living conditions term is unchanged and keeps its own cap', () => {
    const state = fresh();
    state.regions.mognagna!.col += 20;
    expect(breakdown(state, 'mognagna').lara.local.col).toBe(T.colCap);
    expect(breakdown(state, 'ibira').lara.local.col).toBe(0);
  });
});

describe('Bucket 2: national record', () => {
  it('every coalition entry is in one list under one cap', () => {
    const state = fresh();
    const before = coalitionCount(state);
    Object.assign(state.flags, { nf_pact: true, bench_debts: 'honoured', 'coalition_offer.ca': 'accepted', concession_terms_public: true, port_settlement: 'compact' });
    expect(coalitionCount(state)).toBe(before + 5);
    expect(breakdown(state, 'tekoku').lara.national.coalition).toBe(T.coalitionMax * T.coalition);
    // a debt renegotiated or broken is not an entry
    state.flags.bench_debts = 'broken';
    expect(coalitionCount(state)).toBe(before + 4);
  });

  it('the national term is the same in every state and capped at 2', () => {
    const state = fresh({ authority_survived: true, cabinet_departure: 'coalition' });
    for (const region of Object.keys(state.regions)) expect(breakdown(state, region).lara.national.national).toBe(T.nationalCap);
    expect(breakdown(fresh(), 'ibira').lara.national.national).toBe(0);
  });
});

describe('Bucket 3: liability', () => {
  it('exposure is the largest source, never the sum', () => {
    const state = fresh({ corruption: 2, avros_notice_public: true, accountant_review: 'audit', press_story: 'published' });
    expect(exposure(state)).toBe(0.5);
    expect(scandal(state)).toBe(2 * T.scandalPerCorruption * 0.5);
    Object.assign(state.flags, { crisis_avros: true, hearing_requested: true });
    expect(exposure(state)).toBe(1);
    expect(scandal(state)).toBe(2 * T.scandalPerCorruption + T.scandalPublic);
  });

  it('a charged ally exposes a president who shielded him, not one who lifted his immunity', () => {
    // the clean choice: Avros is charged because the PM voted to lift his immunity; nothing of Lara's is exposed
    const clean = fresh({ corruption: 1, avros_charged: true, avros_outcome: 1, amendments: 1, avros_envelope: 1 });
    expect(exposureSources(clean).charged_ally).toBe(0);
    expect(scandal(clean)).toBe(0);
    for (const complicity of [{ amendments: 2 }, { shielded_avros: true }, { avros_envelope: 2 }, { corvel_held: true }, { impasse_outcome: 6 }]) {
      const state = fresh({ corruption: 2, avros_charged: true, ...complicity });
      expect(exposure(state)).toBe(0.5);
      expect(scandal(state)).toBe(2 * T.scandalPerCorruption * 0.5);
    }
    // complicity with a man nobody charged stays hidden
    expect(exposure(fresh({ corruption: 2, amendments: 2 }))).toBe(0);
  });

  it('a hidden cartel toll costs nothing; exposed, it counts as corruption', () => {
    const hidden = fresh({ cartel_toll: true, cartel_dominance: true });
    expect(corruptionUnits(hidden)).toBe(2 * T.scandalCartel);
    expect(scandal(hidden)).toBe(0);
    expect(breakdown(hidden, 'ibira').lara.liability.scandal).toBeCloseTo(0);
    const seen = fresh({ cartel_toll: true, avros_notice_public: true });
    expect(scandal(seen)).toBe(T.scandalCartel * T.scandalPerCorruption * 0.5);
  });

  it('Lara\'s own gain weighs double, and the department makes every source below a hearing weigh more', () => {
    const state = fresh({ corruption: 1, lara_benefit: true, accountant_review: 'audit' });
    expect(corruptionUnits(state)).toBe(1 + T.scandalBenefit);
    expect(exposure(state)).toBe(0.25);
    state.flags.anticorruption_formed = true;
    expect(exposure(state)).toBe(0.25 * T.exposureDepartment);
    Object.assign(state.flags, { crisis_avros: true, hearing_answered: true });
    expect(exposure(state)).toBe(1);
  });
});

describe('Bucket 4: foreign', () => {
  it('submission is one sum that enters Solano\'s tilt only, under its own cap', () => {
    const plain = fresh();
    const deferent = fresh({ pryce_tone: 1, fund_tone: 1, zharan_financing: true, zharan_in_ibira: true, rail_equipment_loan_drawn: true, rail_export_order: 'reserved' });
    expect(submission(deferent)).toBe(9);
    expect(rivalTilt(deferent).parts.foreign).toBe(T.tiltForeignCap);
    for (const region of Object.keys(plain.regions)) {
      const a = regionScores(plain, plain.regions[region]!), b = regionScores(deferent, deferent.regions[region]!);
      expect(b.lara).toBeCloseTo(a.lara);
      expect(b.lucas).toBeCloseTo(a.lucas);
      expect(b.solano - a.solano).toBeCloseTo(T.tiltForeignCap);
    }
    // defiance offsets deference but the sum never goes below zero
    expect(submission(fresh({ pryce_tone: 2, fund_tone: 2 }))).toBe(0);
  });
});

describe('Bucket 5: rivals and campaign', () => {
  it('popularity is clamped to -2..+3 and a rival never gains more than the cap from popularity and tilt together', () => {
    const state = fresh({ 'popularity.nf': 9, 'popularity.cp': -9 });
    const b = breakdown(state, 'tekoku');
    expect(b.solano.popularity).toBe(T.popularityMax * T.popularity);
    expect(b.lucas.popularity).toBe(T.popularityMin * T.popularity);
    // Solano at the top of his popularity, with full submission and the endorsement, in Tapira
    Object.assign(state.flags, { zharan_in_ibira: true, rail_equipment_loan_drawn: true, rail_export_order: 'reserved', fff_endorses: 'solano' });
    const tapira = breakdown(state, 'tapira');
    expect(tapira.solano.popularity + tapira.solano.foreign + tapira.solano.faith).toBeGreaterThan(T.rivalCap);
    expect(scoresOf(tapira).solano).toBeCloseTo(tapira.solano.base + tapira.solano.fit + T.rivalCap);
  });

  it('every writer of campaign.<region> is summed and clamped to -4..+8', () => {
    const state = fresh({ 'campaign.ibicui': 30, 'campaign.tapira': -30, 'campaign.ibira': 5 });
    expect(breakdown(state, 'ibicui').lara.campaign.campaign).toBe(T.campaignMax * T.campaign);
    expect(breakdown(state, 'tapira').lara.campaign.campaign).toBe(T.campaignMin * T.campaign);
    expect(breakdown(state, 'ibira').lara.campaign.campaign).toBe(5 * T.campaign);
  });
});

describe('The breakdown is the score', () => {
  it('regionScores is the sum of the breakdown, and a bucket can be left out', () => {
    const state = fresh({ corruption: 2, avros_notice_public: true, 'campaign.mognagna': 5, pryce_tone: 1, 'popularity.cp': 1 });
    state.regions.mognagna!.col += 3;
    const region = state.regions.mognagna!;
    const b = electionBreakdown(state, region);
    const all = regionScores(state, region);
    expect(scoresOf(b)).toEqual(all);
    expect(regionScores(state, region, T, ['liability']).lara - all.lara).toBeCloseTo(-b.lara.liability.scandal);
    expect(all.lara - regionScores(state, region, T, ['local']).lara).toBeCloseTo(b.lara.local.col + b.lara.local.approval + b.lara.local.local);
    expect(all.solano - regionScores(state, region, T, ['foreign']).solano).toBeCloseTo(b.solano.foreign);
    expect(all.lucas - regionScores(state, region, T, ['rivals']).lucas).toBeCloseTo(b.lucas.popularity);
    expect(all.lara - regionScores(state, region, T, ['rivals']).lara).toBeCloseTo(b.lara.campaign.campaign);
  });
});
