import { describe, expect, it } from 'vitest';
import { timeline } from '../../src/game/social';
import { Game } from '../../src/game/game';
import { formulaFC, treasuryFlows } from '../../src/core/turn';
import { earnedNames, settleAchievements, termAchievements } from '../../src/game/achievements';
import { contestedReturn, finishPresidency, preparePresidency } from '../../src/game/presidency';
import type { Tally } from '../../src/game/election';
import { governments } from './election-governments';
import { office, indexed, fatalOrder } from './power-plan';
import { content, runRoute, type Route } from './harness';

const base = (id: string) => governments().find(g => g.name.startsWith(id + ' '))!.route;
function play(id: string, party = false, choices: Record<string, RegExp[]> = {}, other: Partial<Route> = {}) {
  const trace = runRoute({ ...office(base(id), party, choices), hear: /budget|congratulations|handover|dead|charge|appointment|appeal/i, ...other });
  expect(trace.warnings).toEqual([]);
  if (!other.until) expect(trace.game.state.ended).toBe(true);
  return { ...trace, s: trace.game.state, f: trace.game.state.flags };
}

describe('Political office and the country', () => {
  it('keeps ordinary monitoring and a negotiated port agreement available without political power', () => {
    const { s, f } = play('G1', false, {
      'term-political-office': [/take my office off/i],
      'term-quay-ballot': [/guarantee the higher/i],
    });
    expect(f['initiative.domestic_monitoring']).toBe(true);
    expect(f.political_service).toBeUndefined();
    expect(f.quay_ratified).toBe(true);
    expect(f['standing.weekendQuay.infrastructure.ibicui']).toBe(3);
    expect(f['standing.weekendRate.household.ibicui']).toBe(2);
    expect(s.printedNews).toContain('power-quay-ballot');
    expect(s.printedNews).not.toContain('power-quay-committee');
    expect(f['achievement.castle']).toBeUndefined();
    expect(f.return_outcome).toBeUndefined();
  });

  it('can pay the crews, lose Marco and later give up control without cancelling the rate', () => {
    const { s, f } = play('G1', true, {
      'term-quay-ballot': [/interim committee/i, /bar the elected.*treasury/i],
      'term-appointments': [/end the office/i],
    });
    expect(f.political_service).toBe('vanguard');
    expect(f['achievement.castle']).toBe(14);
    expect(f.marco_bond).toBe('broken');
    expect(f.service_closed).toBe(true);
    expect(f['standing.weekendQuay.infrastructure.ibicui']).toBeUndefined();
    expect(f['standing.weekendRate.household.ibicui']).toBe(2);
    expect(s.printedNews).toContain('power-quay-committee');
    expect(f.valadares_order).toBeUndefined();
    expect(f.return_commitment).toBeUndefined();
  });

  it('charges the forecast and actual account once and releases the office payroll on dissolution', () => {
    const s = Game.newGame(content).state;
    const net = formulaFC(s), cost = treasuryFlows(s).totalOut;
    Object.assign(s.flags, { political_service: 'presidency', quay_rate: true, quay_voice: 'commission', service_renewal: 'bound' });
    preparePresidency(s);
    const works = s.regions.tapira!.infrastructure;
    preparePresidency(s);
    expect(s.regions.tapira!.infrastructure).toBeCloseTo(works);
    expect(formulaFC(s)).toBeCloseTo(net - 1);
    expect(treasuryFlows(s).totalOut).toBeCloseTo(cost + 1);
    s.flags.service_closed = true;
    preparePresidency(s);
    expect(s.regions.tapira!.infrastructure).toBeCloseTo(works + 2);
    expect(formulaFC(s)).toBeCloseTo(net - 0.4);
    expect(treasuryFlows(s).totalOut).toBeCloseTo(cost + 0.4);
  });

  it('a president can expose the proposal and keep her job, or follow through and face removal', () => {
    const stop = play('G1', false, { 'term-valadares': [/what the district officers/i, /want her dead/i, /right.*hands/i] });
    expect(stop.f.valadares_order).toBe('refer');
    expect(stop.f.term_ending).toBe('reelected');
    expect(stop.f['achievement.die']).toBeUndefined();
    expect(stop.s.printedNews).not.toContain('power-valadares');
    for (const party of [true, false]) {
      const { s, f, steps } = play('G1', party, fatalOrder);
      expect(f.valadares_order).toBe('kill');
      expect(f.valadares_dead).toBe(true);
      expect(f['achievement.die']).toBe(19);
      expect(f.service_charge).toBe(true);
      expect(steps.some(x => x.scene === 'term-hearing')).toBe(true);
      expect(f.term_ending).toBe('removed');
      expect(s.printedNews).toContain('power-valadares');
      expect(f['achievement.certificate']).toBeUndefined();
    }
  }, 25000);

  it('the public can discover the office without a political death', () => {
    const close = play('G8');
    expect(close.f.service_review).toBe('published');
    expect(close.f.service_closed).toBe(true);
    expect(close.s.printedNews).toContain('power-office-closed');
    const defend = play('G8', false, { 'term-papers-review': [/defend the office/i] });
    expect(defend.f.service_charge).toBe(true);
    expect(defend.f['achievement.die']).toBeUndefined();
    expect(defend.f.return_commitment).toBeUndefined();
    expect(defend.s.printedNews).toContain('power-office-exhibits');
  }, 20000);
});

describe('Counting votes and certifying office', () => {
  it.each([['G7',false],['G6',true]] as const)('can install the runner-up via %s without credit for actually winning', (id, party) => {
    const { s, f, steps } = play(id, party, party ? indexed : {});
    expect(f.return_outcome).toBe('installed');
    expect(f.term_ending).toBe('reelected');
    expect(f.election_winner).toBe('lara');
    expect(f.return_winner).not.toBe('lara');
    const actual = f.return_winner === 'pm' ? 'lucas' : f.return_winner;
    expect(Number(f['election.total.' + actual])).toBeGreaterThan(Number(f['election.total.lara']));
    expect(f['record.democracy']).toBe('eroded');
    expect(f['legacy.disputed']).toBe(true);
    expect(f['achievement.certificate']).toBe(24);
    expect(f['achievement.workers']).toBeUndefined();
    expect(f['achievement.veni']).toBeUndefined();
    expect(f['achievement.survives']).toBeUndefined();
    expect(f['achievement.lastDay']).toBe(24);
    expect(s.printedNews).toContain('power-certificate-issued');
    const issue = s.socialIssues?.find(issue => issue.slot === '8.3');
    expect(issue?.ids).toContain('power-certificate-issued');
    expect(timeline('8.3', issue!.ids, false).some(p => p.body.includes('new figures'))).toBe(true);
    expect(s.printedNews).not.toContain('power-certificate-refused');
    expect(steps.filter(x => x.scene === 'term-certificate')).toHaveLength(1);
    expect(steps.find(x => x.scene === 'term-certificate')?.heard.join(' ')).toMatch(/budget/i);
    expect(steps.filter(x => ['term-election','term-runoff'].includes(x.scene)).flatMap(x => x.heard).join(' ')).not.toContain('Congratulations');
    const restored = JSON.parse(JSON.stringify(s));
    settleAchievements(restored);
    expect(earnedNames(restored,24).filter(x => x === 'By a Single Signature')).toHaveLength(1);
  }, 15000);

  it('the same losing return permits a concession or an honest recount', () => {
    for (const answer of [/put the winner/i, /commission check/i]) {
      const { f, s } = play('G7', false, { 'term-certificate': [answer] });
      expect(f.return_outcome).toBe('conceded');
      expect(f.term_ending).toBe('defeated');
      expect(f.election_winner).toBe(f.return_winner);
      expect(termAchievements(s)).not.toContain('certificate');
      expect(s.printedNews).not.toContain('power-certificate-refused');
    }
  }, 15000);

  it('a broken political bargain or a wider gap can defeat a claim, and no one needs a claim to win honestly', () => {
    for (const [id, party] of [['G6',true],['G9',false]] as const) {
      const { f, s } = play(id, party);
      expect(f.return_outcome).toBe('refused');
      expect(f.election_winner).toBe(f.return_winner);
      expect(f.term_ending).toBe('defeated');
      expect(s.printedNews).toContain('power-certificate-refused');
      expect(f['achievement.certificate']).toBeUndefined();
    }
    const honest = play('G1');
    expect(honest.f.term_ending).toBe('reelected');
    expect(honest.f.return_outcome).toBeUndefined();
    const wide = play('G5');
    expect(wide.f.term_ending).toBe('defeated');
    expect(wide.f.return_outcome).toBeUndefined();
  }, 25000);

  it('requires a genuine runner-up and a close decisive state under the state vote, even across a save', () => {
    const s = Game.newGame(content).state;
    Object.assign(s.flags, { political_service:'presidency', service_renewal:'bound', return_commitment:'agreed',
      quay_voice:'commission', pec_electoral_effective:true, candidate:'pm', election_winner:'lucas',
      'election.share.ibira.lara':0.48, 'election.share.ibira.lucas':0.52 });
    s.actors.pm!.loyalty = 5;
    const tally: Tally = {totals:{lucas:3, lara:2, solano:0}, votes:{lucas:60,lara:40,solano:0},
      order:['lucas','lara'], leaders:{ibira:'lucas',ibicui:'lara',tapira:'lara',tekoku:'lucas',mognagna:'lucas'}};
    for (const r of ['tekoku','mognagna']) {
      s.flags['election.share.'+r+'.lara'] = 0.3;
      s.flags['election.share.'+r+'.lucas'] = 0.7;
    }
    expect(contestedReturn(s, {...tally,order:['lucas','solano']})).toBe(false);
    s.flags.withdrawn = true;
    expect(contestedReturn(s,tally)).toBe(false);
    delete s.flags.withdrawn;
    expect(contestedReturn(s,tally)).toBe(true);
    expect(s.flags.return_backed).toBe(false);
    delete s.flags.return_pending;
    s.flags['election.share.ibira.lara'] = 0.49;
    s.flags['election.share.ibira.lucas'] = 0.51;
    expect(contestedReturn(s,tally)).toBe(true);
    const restored = JSON.parse(JSON.stringify(s));
    restored.flags.return_request = 'claim';
    finishPresidency(restored,'term-certificate');
    expect(restored.flags.return_outcome).toBe('installed');
    expect(restored.flags.term_ending).toBe('reelected');
  });
});
