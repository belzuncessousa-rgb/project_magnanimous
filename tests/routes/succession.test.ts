import { describe, expect, it } from 'vitest';
import { candidateName, candidateOf, candidateWord } from '../../src/game/election';
import { termAchievements } from '../../src/game/achievements';
import { governments } from './election-governments';
import { faithCases } from './faith-policy';
import { office, indexed } from './power-plan';
import { runRoute } from './harness';

function play(id: string, picks: Record<string, RegExp[]>, party = false) {
  const base = governments().find(g => g.name.startsWith(id + ' '))!.route;
  const route = office(base, party, { 'term-certificate': [/put the winner/i], ...picks });
  const result = runRoute({ ...route, hear: /./ });
  expect(result.warnings).toEqual([]);
  const s = result.game.state;
  expect(s.ended).toBe(true);
  const lines = (scene: string) => result.steps.find(x => x.scene === 'term-' + scene)?.heard.join('\n') ?? '';
  return { s, f: s.flags, lines, steps: result.steps };
}

const replace = (who: 'solano' | 'lucas', resist = false) => ({
  'term-rival-ticket': [who === 'solano' ? /discuss edvar/i : /discuss lucas/i, /authorise the killing/i,
    resist ? /office stays/i : /give evidence/i],
});
const wait = { 'term-rival-ticket': [/second round/i] };

describe('Who gets the seat on the ballot', () => {
  it('a close defeat can become a victory, or the founder can win the presidency instead', () => {
    const original = play('G7', {});
    const replacement = play('G7', replace('solano'));
    const defeated = play('G7', replace('solano', true));
    expect(original.f.election_winner).toBe('solano');
    expect(original.f['achievement.die']).toBeUndefined();
    expect(replacement.f.election_winner).toBe('lara');
    expect(replacement.f['election.runner_up']).toBe('daur');
    expect(replacement.f['achievement.die']).toBe(24);
    expect(replacement.f['achievement.certificate']).toBeUndefined();
    expect(replacement.f['legacy.political_inquiry']).toBe('sworn');
    expect(replacement.s.printedNews).toContain('power-rival-daur');
    expect(defeated.f.election_winner).toBe('daur');
    expect(defeated.f['legacy.political_inquiry']).toBe('summons');
    expect(defeated.lines('epilogue')).toMatch(/Henrick Daur signs for the folder/);
    for (const run of [replacement, defeated]) {
      expect(candidateWord(run.s, 'solano')).toBe('daur');
      expect(candidateName(run.s, 'solano')).toBe('Henrick Daur');
      expect(candidateOf('daur')).toBe('solano');
      for (const id of ['election','runoff','epilogue']) {
        expect(run.lines(id)).not.toMatch(/Edvar Solano:|Edvar Solano (calls|speaks|attacks|returns|comes up)|went to Solano/);
      }
    }
  }, 20000);

  it('the Capital ticket can win under Trembolo, and is protected when Lucas stands with Lara', () => {
    const { s, f, lines } = play('G15', replace('lucas'));
    expect(f.rival_dead).toBe('lucas');
    expect(f.election_winner).toBe('vando');
    expect(f['achievement.die']).toBe(24);
    expect(candidateOf('vando')).toBe('lucas');
    expect(candidateName(s, 'lucas')).toBe('Vando Trembolo');
    expect(s.printedNews).toContain('power-rival-vando');
    expect(lines('epilogue')).toContain('Vando Trembolo arrives for the handover');
    for (const id of ['election','runoff','epilogue']) {
      expect(lines(id)).not.toMatch(/Lucas Belzens:|Lucas Belzens (sends|comes up|opposes|has a standing)|went to Lucas/);
    }
    const cp = play('P3', replace('lucas'));
    expect(cp.f.candidate).toBe('cp');
    expect(cp.f.rival_dead).toBeUndefined();
    expect(candidateWord(cp.s, 'lucas')).toBe('pm');
    expect(cp.f['achievement.die']).toBeUndefined();
  }, 20000);

  it('preserves the original qualifiers, names and totals when the second ballot changes', () => {
    const late = play('G7', { ...wait, 'term-runoff': [/stand on the programme/i, /message from solano/i, /authorise the killing/i, /give evidence/i] });
    const same = play('G7', { ...wait, 'term-runoff': [/stand on the programme/i, /ballot as it is/i] });
    expect(late.f.rival_round).toBe('second');
    expect(late.f.runoff_first).toBe('solano');
    expect(late.f['first.total.solano']).toBeGreaterThan(0);
    expect(late.f['first.total.solano']).toBe(same.f['first.total.solano']);
    expect(late.f['first.total.lara']).toBe(same.f['first.total.lara']);
    expect(late.f['election.runner_up']).toBe('daur');
    expect(late.s.printedNews).toContain('power-runoff-daur');
    expect(late.s.printedNews).not.toContain('power-rival-daur');
    expect(same.f.rival_dead).toBeUndefined();
    expect(same.f.election_winner).toBe('solano');
    const restored = JSON.parse(JSON.stringify(late.s));
    expect(candidateName(restored, 'solano')).toBe('Henrick Daur');
    expect(termAchievements(restored)).toContain('die');
  }, 20000);

  it('keeps Lucas on the first return when he qualifies ahead of Solano', () => {
    const base = governments().find(g => g.name.startsWith('G13 '))!.route;
    const route = office(faithCases(base).holiday!, false, {
      ...wait,
      'term-runoff': [/stand on the programme/i, /message from lucas/i, /authorise the killing/i, /give evidence/i],
    });
    const { game, warnings, steps } = runRoute({ ...route, hear: /./ });
    const s = game.state, f = s.flags;
    expect(warnings).toEqual([]);
    expect(s.ended).toBe(true);
    expect(f.runoff_first).toBe('lara');
    expect(f.runoff_second).toBe('lucas');
    expect(f['first.total.lucas']).toBeGreaterThan(Number(f['first.total.solano']));
    expect(f.rival_round).toBe('second');
    expect(f.rival_dead).toBe('lucas');
    expect(f.election_winner).toBe('lara');
    expect(f['election.runner_up']).toBe('vando');
    expect(s.printedNews).toContain('power-runoff-vando');
    const calls = steps.find(x => x.scene === 'term-runoff')!.heard.join('\n');
    expect(calls).toMatch(/Vando Trembolo: I accepted/);
    expect(calls).not.toMatch(/Lucas Belzens:|switchboard puts Lucas/);
  }, 14000);

  it('allows Lara to change her mind and to take a real debate instead', () => {
    const stopped = play('G7', { 'term-rival-ticket': [/discuss edvar/i, /leave solano alone/i, /polls with the names/i] });
    expect(stopped.f.rival_dead).toBeUndefined();
    expect(stopped.f['achievement.die']).toBeUndefined();
    const debate = play('G7', { ...wait, 'term-runoff': [/stand on the programme/i, /message from solano/i, /give him the debate/i, /districts can make/i] });
    expect(debate.f.rival_order).toBe('debate');
    expect(debate.f.service_closed).toBe(true);
    expect(debate.f['achievement.die']).toBeUndefined();
    expect(debate.f.return_pending).toBeUndefined();
  }, 18000);
});

describe('Power before and after the count', () => {
  it('restoring the delegates can win a ballot, while disregarding Justice reaches the public record', () => {
    const appeal = { 'term-appointments': [/justice can hear/i] };
    const restored = play('G7', { ...appeal, 'term-district-appeal': [/pay the weekend/i] });
    expect(restored.f.appeal_result).toBe('carried');
    expect(restored.f.quay_voice).toBe('ballot');
    expect(restored.f.quay_ratified).toBe(true);
    expect(restored.f['standing.weekendRate.household.ibicui']).toBe(2);
    expect(restored.s.printedNews).toContain('power-chair-returns');
    const ignored = play('G7', { ...appeal, 'term-district-appeal': [/overrule/i] });
    expect(ignored.f.appeal_result).toBe('defied');
    expect(ignored.f.service_review).toBe('published');
    expect(ignored.s.printedNews).toContain('power-chair-defied');
    const settled = play('G7', { 'term-valadares': [/accounts and a hearing/i, /exchange for a settlement/i, /pay the staff/i] });
    expect(settled.f.valadares_sitting).toBe('settlement');
    expect(settled.f.service_closed).toBe(true);
    expect(settled.f.valadares_dead).toBeUndefined();
    expect(settled.f.campaign_petition).toBeUndefined();
    expect(settled.s.printedNews).toContain('power-valadares-payroll');
  }, 20000);

  it.each([['G7',false,'pm'],['G6',true,'cv']] as const)('makes the appointments come due after certification on %s', (id, party, bench) => {
    const r = play(id, { ...(party ? indexed : {}), 'term-certificate': [/false certificate/i],
      'term-epilogue': [/give appointments back/i] }, party);
    expect(r.f.return_outcome).toBe('installed');
    expect(r.f['legacy.appointments']).toBe('revoked');
    expect(r.f['legacy.budget_split']).toBe(bench);
    expect(r.f['legacy.certificate_witnesses']).toBe(true);
    expect(r.f['legacy.disputed']).toBe(true);
  }, 14000);
});
