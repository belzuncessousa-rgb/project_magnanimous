import { describe, expect, it } from 'vitest';
import { Game } from '../../src/game/game';
import { regionalBargains } from '../../src/game/bargaining';
import { rememberHighs, termAchievements } from '../../src/game/achievements';
import { paymentOnRecord, scandalRest, integrityStep } from '../../src/game/integrity';
import { finishRecordEncounter, prepareRecordTurn } from '../../src/game/record';
import { termRecord } from '../../src/game/election';
import { upkeepTurn } from '../../src/game/upkeep';
import { sample } from './election-families';
import { approach } from './government-plans';
import { content, runRoute } from './harness';

const fresh = () => Game.newGame(content).state;

describe('Regional bargaining', () => {
  it('charges a dispute once and lets guaranteed credit replace the advance', () => {
    const s = fresh(), t = s.regions.tapira!;
    const start = t.household;
    s.chapter = 6;
    s.flags.farm_title = 'transfer';
    regionalBargains(s);
    regionalBargains(s);
    expect(t.household).toBeCloseTo(start - 2);
    s.flags.farm_registered = true;
    regionalBargains(s);
    expect(t.household).toBeCloseTo(start - 1);
    s.flags.farm_loan = 'pool';
    regionalBargains(s);
    expect(t.household).toBeCloseTo(start);
  });

  it('limits the power of the estate when earlier relief or a public route can cover the stops', () => {
    const s = fresh(), f = s.flags, m = s.regions.mognagna!;
    const start = m.infrastructure;
    s.chapter = 7;
    Object.assign(f, { mognagna_route:'current', mognagna_title:'hearings' });
    regionalBargains(s);
    expect(m.infrastructure).toBeCloseTo(start - 3);
    f.famine_relief = 1;
    regionalBargains(s);
    expect(m.infrastructure).toBeCloseTo(start - 0.4);
    f.mognagna_route = 'municipal';
    regionalBargains(s);
    expect(m.infrastructure).toBeCloseTo(start);
    Object.assign(f, { coronel_pact:true, mognagna_title:'held' });
    regionalBargains(s);
    expect(m.infrastructure).toBeCloseTo(start);
    f.mognagna_route = 'current';
    regionalBargains(s);
    expect(m.infrastructure).toBeCloseTo(start + 1);
    f.regional_water = 'delivered';
    regionalBargains(s);
    expect(m.infrastructure).toBeCloseTo(start);
  });

  it('measures arrears in payment cycles and cannot take the same wages twice', () => {
    const s = fresh(), f = s.flags;
    Object.assign(f, { first_budget_signed:true, 'growth.paused':false, 'budget.justice':'regular',
      'arrears.departments':7, arrears:7 });
    const read = () => Number(f['standing.unpaidContracts.household.ibicui'] ?? 0);
    upkeepTurn(s);
    const one = read();
    expect(one).toBeLessThan(0);
    f['arrears.departments'] = f.arrears = 21;
    upkeepTurn(s);
    upkeepTurn(s);
    expect(read()).toBeCloseTo(one*2);
    f['arrears.departments'] = 0;
    upkeepTurn(s);
    expect(read()).toBe(0);
  });
});

describe('Evidence and consequences', () => {
  it('a quay return only proves the quay case, a subsequent register can link the payment', () => {
    const game = Game.newGame(content), s = game.state, f = s.flags;
    s.chapter = 7;
    s.turn = 3;
    Object.assign(f, { lara_offer:'accepted', lara_benefit:2, port_accounts:'selective' });
    prepareRecordTurn(s);
    expect(f.case_source).toBe('port');
    expect(f.payment_unlinked).toBe(true);
    expect(paymentOnRecord(s)).toBe(false);
    expect(scandalRest(s)).toBe(0);
    f.register_reply = 'full';
    finishRecordEncounter(s,'gov-inquiry');
    expect(f.payment_unlinked).toBe(false);
    expect(scandalRest(s)).toBeGreaterThan(0);
  });

  it.each([false,true])('the actual finding requires evidence of the benefit, published = %s', published => {
    const game = Game.newGame(content), s = game.state, f = s.flags;
    s.chapter = 8;
    s.turn = 2;
    Object.assign(f, { case_source:'port', hearing_answered:true, hearing_review_due:0,
      lara_offer:'accepted', lara_benefit:2, lara_benefit_exposed:published });
    s.actors.opp!.loyalty = 0;
    prepareRecordTurn(s);
    const runner = game.startScene('term-hearing-finding');
    for (let i=0; i<40 && runner.next().type !== 'end'; i++) { /* clerk reads the finding */ }
    expect(runner.warnings).toEqual([]);
    if (published) expect(f.term_ending).toBe('removed');
    else expect(f.hearing_closed).toBe(true);
  });

  it('a single favour costs less than a pattern at a public hearing', () => {
    const cost = (corruption:number) => {
      const s = fresh();
      Object.assign(s.flags,{corruption,hearing_answered:true,own_file:'cooperate'});
      integrityStep(s);
      return s.nation.scandal!;
    };
    expect(cost(1)).toBeGreaterThan(0);
    expect(cost(2)).toBeCloseTo(cost(1)*2);
  });
});

describe('First-term achievements', () => {
  it('keeps peaks, honors strict thresholds and separates a removal from a completed term', () => {
    const s = fresh();
    for (const r of Object.values(s.regions)) r.approval = 86;
    s.nation.militaryProwess = 90;
    rememberHighs(s);
    s.flags.term_ending = 'removed';
    for (const r of Object.values(s.regions)) r.approval = 61;
    expect(termAchievements(s)).toEqual(expect.arrayContaining(['wonderful','dura']));
    expect(termAchievements(s)).not.toContain('stick');
    expect(termAchievements(s)).not.toContain('veni');
    s.nation.militaryProwess = 91;
    expect(termAchievements(s)).toContain('stick');
  });

  it('records the choices in Blue Pill even when the bargain ends in dominance', () => {
    const s = fresh();
    Object.assign(s.flags,{term_ending:'defeated',coronel_pact:true,'record.cartels':'dominance'});
    expect(termAchievements(s)).not.toContain('blue');
    s.flags.case_lists = 'accommodation';
    expect(termAchievements(s)).toContain('blue');
  });

  it('requires four different operating projects and an open mine', () => {
    const s = fresh();
    Object.assign(s.flags,{term_ending:'handover',project1_operating:1,project2_operating:4,project3_operating:6,project4_awarded:2});
    expect(termAchievements(s)).not.toContain('great');
    s.flags.project4_operating = 4;
    expect(termAchievements(s)).not.toContain('great');
    s.flags.project4_operating = 2;
    expect(termAchievements(s)).toContain('great');
    s.flags.cartel_war = true;
    expect(termAchievements(s)).not.toContain('great');
  });

  it('does not reward false coalitions, family care or an investigation on its own', () => {
    const s = fresh();
    Object.assign(s.flags,{term_ending:'reelected',candidate:'pm',lara_offer:'care',lara_benefit:1,
      'coalition_offer.cv':'declined',case_source:'port'});
    expect(termAchievements(s).filter(a=>['workers','fair','pockets','books'].includes(a))).toEqual([]);
    s.flags['coalition_offer.cv']='accepted';
    expect(termAchievements(s)).toContain('workers');
  });
});

it('replays real votes and distinguishes a private payment from the same government exposed', () => {
  const plan=sample().find(x=>x.name==='services, rail, tax none')!.route;
  const play=(line:string)=>runRoute({...approach(plan,line),seed:1});
  const rigid=play('rigid'), reform=play('reform');
  expect(rigid.warnings).toContain('term-first-allocation: budget not signed');
  expect(reform.warnings).toEqual([]);
  expect(reform.game.state.flags['record.corruption']).toBe('clean');
  expect(reform.game.state.flags.term_ending).toBe('reelected');
  const base=play('stand').game.state, privateRun=play('private').game.state, reported=play('reported').game.state;
  expect(privateRun.flags.personal_balance).toBe(Number(base.flags.personal_balance)+10);
  expect(privateRun.resources.FC).toBeCloseTo(base.resources.FC);
  expect(termRecord(privateRun)).toEqual(termRecord(base));
  expect(termAchievements(privateRun)).toContain('pockets');
  expect(reported.flags.term_ending).toBe('removed');
}, 30000);
