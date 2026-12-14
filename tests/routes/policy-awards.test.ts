import { describe, expect, it } from 'vitest';
import type { GameState } from '../../src/core/types';
import { settleAchievements, termAchievements } from '../../src/game/achievements';
import { applyPreferenceCut } from '../../src/game/chapter-four';
import { cutTradePreference } from '../../src/game/chapter-five';
import { conservationTurn } from '../../src/game/conservation';
import { Game } from '../../src/game/game';
import { powerBreaks } from '../../src/game/record';
import { content } from './harness';

function start(flags: GameState['flags'] = {}) {
  const s = Game.newGame(content).state;
  Object.assign(s.flags, flags);
  s.chapter = 5;
  s.turnIndex = 13;
  return s;
}

describe('Policy awards require the result of the order', () => {
  it('credits only full, untreated production and remembers it through a later retrofit', () => {
    const full = { project1_operating: 1, taua_award_scope: 'full', ibira_consent_breach: true,
      taua_water: 'waiver', taua_water_waived: true };
    for (const patch of [{ project1_operating: 0 }, { taua_award_scope: 'road' }, { taua_award_scope: 'yard' },
      { ibira_consent_breach: false }, { taua_water: 'settling' }, { taua_water: 'loop' }]) {
      const s = start({ ...full, ...patch, taua_extra_shifts: 3 });
      expect(termAchievements(s)).not.toContain('trees');
    }
    const s = start(full);
    const tick = () => { s.turnIndex++; conservationTurn(s); settleAchievements(s); };
    tick();
    conservationTurn(s);
    tick();
    s.flags.cartel_war = true;
    tick();
    expect(s.flags.taua_extra_shifts).toBe(2);
    expect(s.flags['achievement.trees']).toBeUndefined();
    s.flags.cartel_war = false;
    tick();
    const first = s.turnIndex;
    expect(s.flags['achievement.trees']).toBe(first);
    s.flags.taua_water = 'loop';
    tick();
    expect(s.flags['achievement.trees']).toBe(first);
    expect(s.flags['achievement.recovered']).toBeUndefined();
  });

  it('keeps damaged relations distinct from unanswered letters, routine refusals and later reconciliation', () => {
    const s = start({ pryce_position: 'refuse', pryce_refused: true, federation_preferences_cut: true,
      zharan_port: 'refused' });
    s.completedScenes.push('power-sadrah-port');
    const a = s.countries.federation!, z = s.countries.zharan!;
    a.relation = z.relation = -1;
    expect(powerBreaks(s)).toEqual({ federation: false, zharan: false });
    a.relation = z.relation = -2;
    expect(powerBreaks(s)).toEqual({ federation: true, zharan: true });
    expect(termAchievements(s)).not.toContain('alone');
    s.flags.term_ending = 'handover';
    expect(termAchievements(s)).toContain('alone');
    s.flags.debt_creditor = 'federation';
    s.flags.zharan_port_unanswered = true;
    expect(powerBreaks(s)).toEqual({ federation: false, zharan: false });
    expect(termAchievements(s)).not.toContain('alone');
  });

  it('does not let refusals cancel an actual concession or count a project that never opened', () => {
    const s = start({ term_ending: 'defeated', project2_financing: 'both', project2_awarded: 1 });
    expect(termAchievements(s)).not.toContain('juggler');
    s.flags.project2_operating = 1;
    expect(termAchievements(s)).toContain('juggler');
    const invalid: GameState['flags'][] = [{ project2_advance_returned: true }, { cartel_war: true },
      { pryce_tone: 2, 'security_coop.federation': 'full' }, { zharan_port: 'refused', zharan_financing: true },
      { 'concession_foreign.project2': true }];
    for (const extra of invalid) {
      expect(termAchievements(start({ ...s.flags, ...extra }))).not.toContain('juggler');
    }
  });

  it('does not withdraw the same trade preference twice', () => {
    for (const order of [[applyPreferenceCut, cutTradePreference], [cutTradePreference, applyPreferenceCut]]) {
      const s = start(), a = s.countries.federation!;
      const trade = a.trade;
      for (const cut of order) cut(s);
      expect(a.trade).toBeCloseTo(trade * 0.75);
    }
  });

  it('distinguishes agreements, a ratified charter, membership, and a university seat', () => {
    const s = start({ arenza_terms: 'signed', arenza_charter_decision: 'ratified', veldmoor_member: true });
    expect(termAchievements(s)).not.toContain('bffs');
    s.flags.arenza_charter_in_force = true;
    expect(termAchievements(s)).toContain('bffs');
    expect(termAchievements(s)).not.toContain('house');
    s.flags.vassel_member = true;
    expect(termAchievements(s)).toContain('house');
    expect(termAchievements(s)).not.toContain('neighbours');
  });
});
