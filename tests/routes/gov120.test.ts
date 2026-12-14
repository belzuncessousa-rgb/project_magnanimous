import { describe, expect, it } from 'vitest';
import { loadContent } from '../../src/content/loader';
import { Game } from '../../src/game/game';
import { deliveryTurn, farmAccess, finishDeliveryDecision } from '../../src/game/delivery';
import { exportTurn } from '../../src/game/exports';
import { growthTurn } from '../../src/game/growth';
import { projectIncome } from '../../src/core/control';
import { parseExpr } from '../../src/core/expr';
import topics from '../../content/briefings.json';

const content = loadContent();
function initial() {
  const s = Game.newGame(content).state;
  Object.assign(s,{chapter:7,turn:1,turnIndex:19});
  return s;
}
const step = (s: ReturnType<typeof initial>) => { s.turnIndex++; s.turn++; deliveryTurn(s); };

describe('GOV-120 regional delivery', () => {
  it.each([1,2,3,4])('suspends a mine in slot %i without charging another opening or catching up', slot => {
    const war = initial(), id = 'project'+slot;
    Object.assign(war.flags,{'budget.planning':'cut',[id+'_awarded']:1,[id+'_operating']:1,['control.'+id]:'state',cartel_war:true,
      export_operating:true,ore_offtake:'standard',export_agreement:'standard'});
    const idle = structuredClone(war); delete idle.flags[id+'_operating'];
    const r = war.regions.ibira!, infrastructure = r.infrastructure;
    for (const s of [war,idle]) {growthTurn(s); exportTurn(s); deliveryTurn(s);}
    expect(projectIncome(war)).toBe(0);
    expect(war.flags.ore_shipping).toBeFalsy();
    expect(r.output).toBeCloseTo(idle.regions.ibira!.output);
    expect(war.regions.ibicui!.output).toBeCloseTo(idle.regions.ibicui!.output);
    expect(war.flags.mine_stoppage).toBe(true);
    Object.assign(war.flags,{cartel_war:'won'});
    const fresh = structuredClone(war); delete fresh.flags.mine_stoppage;
    for (const s of [war,fresh]) { growthTurn(s); exportTurn(s); step(s); }
    expect(r.output).toBeCloseTo(fresh.regions.ibira!.output);
    expect(war.flags.mine_return).toBe(war.turnIndex);
    expect(war.flags.ore_shipping).toBe(true);
    expect(r.infrastructure).toBe(infrastructure);
    expect(projectIncome(war)).toBe(8);
  });

  it('leaves a route for ordinary river freight even with the mine shut', () => {
    const s = initial();
    Object.assign(s.flags,{project1_operating:1,project2_operating:5,cartel_war:true,
      river_freight_agreement:'standard',export_operating:true,export_agreement:'standard'});
    exportTurn(s);
    expect(s.flags.river_freight_shipping).toBe(true);
    expect(s.flags.ore_shipping).toBeFalsy();
  });

  it('counts one displaced harvest even when two contracts use the line', () => {
    const bad = initial();
    Object.assign(bad.flags,{planting_order:true,project1_operating:4,ore_on_rail:'rail',ore_shipping:true});
    bad.regions.tapira!.infrastructure = 59;
    const both = structuredClone(bad), good = structuredClone(bad), free = structuredClone(bad);
    Object.assign(both.flags,{rail_shipping:true,rail_export_order:'reserved'});
    good.regions.tapira!.infrastructure = 70;
    free.flags.ore_on_rail = 'river';
    expect(farmAccess(bad).reserved).toBe(true);
    for (const s of [bad,both,good,free]) step(s);
    expect(bad.flags.farm_result).toBe('freight');
    expect(bad.flags.farm_income).toEqual(both.flags.farm_income);
    expect(good.flags.farm_income).toBeGreaterThan(Number(bad.flags.farm_income));
    expect(free.flags.farm_income).toEqual(good.flags.farm_income);
    const h = good.regions.tapira!.household;
    deliveryTurn(good);
    expect(good.regions.tapira!.household).toBe(h);
  });

  it('keeps the missed season even after registration, and accepts a cooperative guarantee in time', () => {
    const s = initial();
    s.flags.farm_title = 'transfer';
    finishDeliveryDecision(s,'gov-titles');
    const pool = structuredClone(s);
    pool.flags.farm_loan = 'pool';
    finishDeliveryDecision(pool,'gov-credit');
    step(s); step(pool);
    expect(s.flags.farm_result).toBe('late');
    expect(pool.flags.farm_result).not.toBe('late');
    const lost = s.regions.tapira!.household;
    s.flags.farm_appeal = 'register'; step(s);
    expect(s.flags.farm_registered).toBe(true);
    expect(s.regions.tapira!.household).toBe(lost);
  });

  it('requires actual supply, research and a paid order, and delivers only once', () => {
    const s = initial(), t = s.nation.technology!;
    s.regions.ibira!.stability = 45;
    Object.assign(s.flags,{project1_operating:1,taua_award_scope:'road',strawberry_research:true});
    deliveryTurn(s); expect(s.flags.parts_ready).toBe(false);
    Object.assign(s.flags,{taua_award_scope:'yard',parts_order:'trial'});
    finishDeliveryDecision(s,'gov-components');
    s.flags.cartel_war=true; step(s);
    expect(s.nation.technology).toBe(t);
    s.flags.cartel_war='won'; step(s); step(s);
    expect(s.flags.parts_order).toBe('delivered');
    expect(s.nation.technology).toBeCloseTo(t+0.6);
  });

  it('leaves a lease renewal and ordinary private lending out of the harvest calculation', () => {
    const s = initial(), income = s.regions.tapira!.household;
    Object.assign(s.flags, { farm_title: 'lease', farm_loan: 'private' });
    step(s);
    expect(s.flags.farm_result).toBeUndefined();
    expect(s.regions.tapira!.household).toBe(income);
  });

  it('holds a trial and limits clinic hours until the bills are current', () => {
    const s = initial();
    s.regions.ibira!.stability = 50;
    Object.assign(s.flags, { project2_operating: 1, strawberry_research: true, parts_order: 'trial',
      parts_due: s.turnIndex, 'initiative.public_health': true, clinic_hours: 'evening', arrears: 5000 });
    deliveryTurn(s); step(s); step(s);
    expect(s.flags.parts_order).toBe('trial');
    expect(s.flags.clinic_delivery).toBe('limited');
    s.flags.arrears = 0;
    Object.assign(s, {chapter:8, turn:0});
    step(s);
    expect(s.flags.parts_order).toBe('delivered');
  });

  it('applies a smaller principal payment once and leaves the full-payment threshold intact', () => {
    const s = initial();
    s.flags.project4_awarded = 6;
    s.resources.FC = 120;
    const short = structuredClone(s);
    short.resources.FC = 119.9;
    deliveryTurn(s); deliveryTurn(short);
    expect(s.flags.extra_short).toBeFalsy();
    expect(short.flags.extra_short).toBe(true);
    short.nation.debt = 230;
    short.flags.cash_answer = 'small';
    finishDeliveryDecision(short, 'gov-balance');
    finishDeliveryDecision(short, 'gov-balance');
    expect(short.nation.debt).toBe(210);
  });

  it('compiles distinct cases against the actual calendar and keeps every meeting optional', () => {
    const keys = topics.flatMap(t => t.cases.map(c => {
      expect(content.scenes.some(sc=>sc.id===t.scene)).toBe(true);
      expect(parseExpr(c.when)).toBeDefined();
      return t.scene+' '+c.when;
    }));
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys.length).toBeGreaterThanOrEqual(120);
    const meetings = content.scenes.filter(sc=>sc.id.startsWith('gov-'));
    expect(meetings.length).toBeGreaterThanOrEqual(20);
    for (const sc of meetings) {expect(sc.meta.required).toBe(false); expect(sc.warnings).toEqual([]);}
  });
});
