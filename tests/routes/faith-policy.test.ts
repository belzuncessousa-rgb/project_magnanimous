import { describe, expect, it } from 'vitest';
import type { GameState } from '../../src/core/types';
import { taxRevenue, treasuryFlows } from '../../src/core/turn';
import { finishChapterFourEncounter } from '../../src/game/chapter-four';
import { Game } from '../../src/game/game';
import { electionBreakdown } from '../../src/game/election';
import { settleAchievements, termAchievements } from '../../src/game/achievements';
import { advanceTermRecords } from '../../src/game/term';
import { prepareStoryTurn } from '../../src/game/term-story';
import { content } from './harness';

function fresh(flags: GameState['flags'] = {}) {
  const s = Game.newGame(content).state;
  s.chapter = 4;
  s.turn = 2;
  s.turnIndex = 11;
  Object.assign(s.flags, flags);
  return s;
}

describe('Religion and the Republic', () => {
  it.each(['communion', 'tabernacle', 'secular', 'current'])('waits for %s to take effect', clause => {
    const s = fresh({ pec_due: 12, pec_passed: true, pec_religion: clause });
    settleAchievements(s);
    expect(s.flags['achievement.disturbing']).toBeUndefined();
    s.turnIndex = 12;
    advanceTermRecords(s);
    settleAchievements(s);
    expect(s.flags['constitution.religion']).toBe(clause === 'current' ? undefined : clause);
    expect(s.flags['achievement.disturbing']).toBe(['communion', 'tabernacle'].includes(clause) ? 12 : undefined);
  });

  it('respects an earlier resignation and leaves the history syllabus decision separate', () => {
    const s = fresh({ pec_due: 11, pec_religion: 'secular', faith_concession: 'curriculum',
      curriculum_answer: 'kept', kaval_resigned: true, nf_pact: 'curriculum', syllabus_answer: 'kept' });
    advanceTermRecords(s);
    expect(s.flags).toMatchObject({ family_hour_moved: true, faith_concession: 'after_school', kaval_resigned: true,
      nf_pact: 'curriculum', syllabus_answer: 'kept' });
  });

  it('keeps public friendships distinct from establishment, even after a failed proposal', () => {
    const s = fresh({ term_ending: 'handover', holy_visit: 'state', communion_service_operating: 'two_kitchens',
      faith_table: 'parish' });
    expect(termAchievements(s)).toContain('oldFaith');
    expect(termAchievements(s)).not.toContain('disturbing');
    s.flags['pec_marked.religion'] = true;
    expect(termAchievements(s)).not.toContain('oldFaith');
    Object.assign(s.flags, { faith_table: 'tabernacle', pulpit_tour: true, fff_endorsement_announced: true });
    expect(termAchievements(s)).not.toContain('eleven');
    delete s.flags['pec_marked.religion'];
    expect(termAchievements(s)).toContain('eleven');
    s.flags['cabinet_betrayed.fff'] = true;
    expect(termAchievements(s)).not.toContain('eleven');
  });

  it.each(['party-tabernacle-visit', 'party-tabernacle-rescheduled'])('counts attendance at %s once', id => {
    const s = fresh({ tabernacle_visit_status: 2, tabernacle_reach: 3, 'initiative.basic_education': true });
    finishChapterFourEncounter(s, id);
    expect(s.flags.tabernacle_reach).toBe(2);
    s.chapter = 5;
    s.turn = 1;
    s.turnIndex = 13;
    prepareStoryTurn(s);
    expect(s.flags.tabernacle_reach).toBe(2);
  });

  it('cannot lend the same pulpits to both candidates', () => {
    const s = fresh({ fff_endorsement_announced: true });
    s.actors.fff!.loyalty = -3;
    const support = () => electionBreakdown(s, s.regions.tapira!).solano.faith;
    expect(support()).toBe(0);
    s.flags.fff_endorses = 'solano';
    s.flags['cabinet_betrayed.fff'] = true;
    expect(support()).toBeGreaterThan(0);
    expect(electionBreakdown(s, s.regions.ibicui!).solano.faith).toBe(0);
  });

  it('adds the donation tax to both the cash flow and the ledger, never for a register alone', () => {
    const s = fresh({ church_donations_position: 'register' });
    const before = taxRevenue(s), slip = treasuryFlows(s).in.domestic;
    for (const [result, amount] of [['passed', 0.5], ['watered', 0.25], ['failed', 0]] as const) {
      s.flags['vote.church_donations'] = result;
      expect(taxRevenue(s) - before).toBeCloseTo(amount);
      expect(treasuryFlows(s).in.domestic - slip).toBeCloseTo(amount);
    }
  });

  it('counts the same lunch once and reaches another household when the receipt is accepted', () => {
    const s = fresh({ communion_service_operating: 'two_kitchens', faith_table: 'common' });
    const before = s.regions.mognagna!.health;
    prepareStoryTurn(s);
    expect(s.regions.mognagna!.health - before).toBeCloseTo(1);
    Object.assign(s.flags, { faith_table: 'direct', meal_receipt: 'return' });
    prepareStoryTurn(s);
    prepareStoryTurn(s);
    expect(s.regions.mognagna!.health - before).toBeCloseTo(1.75);
    expect(termAchievements(s)).not.toContain('grace');
  });
});
