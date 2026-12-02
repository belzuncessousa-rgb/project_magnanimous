// Two clerk scenes rewritten as rooms with people in them (author, 2 December 2026, night: "what is reported instead of
// lived"): the registry queue of Atiaiaba (`term-tekoku`, 5.2) and the first morning of the school term in the sertão
// (`institution-school-term`, 5.2). Same stops, same decisions; who is in the room depends on the route.
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { gameAt, play, type Played } from './round2-labour-projects.test';

const said = (played: Played, pattern: RegExp) => played.lines.some(line => pattern.test(line));
const INSIDE = /bring your table inside/i;

describe('The queue in Tekoku, lived', () => {
  it('Daur is in the room three ways, by what was said in the Atiaiaba office', () => {
    for (const channel of ['tekoku', 'open']) {
      const withFront = play(gameAt(5, 2, { nf_channel: channel }), 'term-tekoku');
      expect(said(withFront, /this is a service/i), channel).toBe(true);
      expect(withFront.offered.some(l => INSIDE.test(l)), channel).toBe(true);
    }
    for (const channel of ['refused', 'declined']) {
      const against = play(gameAt(5, 2, { nf_channel: channel }), 'term-tekoku');
      expect(said(against, /this is the state/i), channel).toBe(true);
      expect(said(against, /rather not say who/i), channel).toBe(true);
      expect(against.offered.some(l => INSIDE.test(l)), channel).toBe(false);
    }
    const unmet = play(gameAt(5, 2), 'term-tekoku');
    expect(unmet.speakers).not.toContain('Henrick Daur');
    expect(said(unmet, /nobody from the capital has asked me anything/i)).toBe(true);
    expect(unmet.offered).toHaveLength(2);
    // the man with the certificate is in every room
    expect(unmet.speakers).toContain('Man in the queue');
  });

  it('asking the Front\'s table inside moves the queue for nothing and gives the Front the credit; it is read twice', () => {
    const game = gameAt(5, 2, { nf_channel: 'tekoku' });
    const fc = game.state.resources.FC, col = game.state.regions.tekoku!.col;
    play(game, 'term-tekoku', [INSIDE]);
    expect(game.state.flags.tekoku_intake).toBe('front');
    expect(game.state.flags['popularity.nf']).toBe(1);
    expect(game.state.resources.FC).toBe(fc);
    expect(game.state.regions.tekoku!.col).toBeGreaterThan(col);
    const news = (id: string) => content.news.find(n => n.id === id)!;
    expect(news('n52-clarion-queue-front').when).toContain("tekoku_intake == 'front'");
    expect(news('n52-clarion-queue-old').when).toContain("tekoku_intake != 'front'");
    expect(JSON.stringify(content.chapters.find(c => c.id === 5)!.turns[1])).toContain('n52-clarion-queue-front');
    expect(said(play(gameAt(8, 2, { campaign_active: true, tekoku_intake: 'front' }), 'term-campaign-tekoku'), /table you let them bring inside/i)).toBe(true);
    expect(said(play(gameAt(8, 2, { campaign_active: true, tekoku_intake: true }), 'term-campaign-tekoku'), /bring inside/i)).toBe(false);
    // the two older answers are unchanged
    const staffed = gameAt(5, 2);
    play(staffed, 'term-tekoku', [/keep the offices open/i]);
    expect(staffed.state.flags.tekoku_intake).toBe(true);
  });
});

describe('The school term, lived', () => {
  it('the classroom is the vacancy list: a teacher, a mother with a reading book, or a locked door', () => {
    const funded = play(gameAt(5, 2, { 'initiative.basic_education': true, 'budget.education': 'regular' }), 'institution-school-term');
    expect(funded.speakers).toContain('Teacher');
    expect(funded.speakers).not.toContain('Woman at the blackboard');
    const quiet = play(gameAt(5, 2), 'institution-school-term');
    expect(quiet.speakers).toContain('Woman at the blackboard');
    expect(quiet.speakers).not.toContain('Teacher');
    expect(said(quiet, /hall across the road/i)).toBe(false);
    expect(said(play(gameAt(5, 2, { tabernacle_reach: 3 }), 'institution-school-term'), /hall across the road/i)).toBe(true);
    expect(said(play(gameAt(5, 2, { tabernacle_reach: 3, 'initiative.basic_education': true }), 'institution-school-term'), /hall across the road/i)).toBe(false);
    const cut = gameAt(5, 2, { 'budget.education': 'cut' });
    const locked = play(cut, 'institution-school-term');
    expect(locked.speakers).toContain('Caretaker');
    expect(locked.speakers).not.toContain('Teacher');
    expect(locked.beats).toEqual(['cut']);
    expect(cut.state.flags.kaval_letter).toBe('held');
  });
});
