import { describe, expect, it } from 'vitest';
import { loadContent } from '../src/content/loader';
import { Game } from '../src/game/game';
import { deliveryTurn } from '../src/game/delivery';
import { grainExportTargetMet, grainReport, grainTurn } from '../src/game/grain';
import { earnedNames, settleAchievements, termAchievements } from '../src/game/achievements';
import { delegate } from '../src/game/delegation';

const content = loadContent();
function atHarvest(plan = 'cooperative') {
  const s = Game.newGame(content).state;
  Object.assign(s, {chapter:7, turn:2, turnIndex:20});
  Object.assign(s.flags, {
    grain_plan:plan, planting_order:true, farm_title:plan === 'cooperative' ? 'transfer' : 'lease',
    farm_registered:true, farm_loan:plan === 'cooperative' ? 'pool' : 'private', project1_operating:4,
  });
  Object.assign(s.regions.tapira!, {education:56, stability:80, infrastructure:68});
  deliveryTurn(s);
  return s;
}

type State = ReturnType<typeof atHarvest>;
function step(s: State) {
  if (++s.turn > 3) { s.chapter++; s.turn = 1; }
  s.turnIndex++;
  deliveryTurn(s);
}

describe('Wheat at the exchange', () => {
  it.each(['estates','cooperative','public'])('settles actual shipments exactly once on the %s route', plan => {
    const s = atHarvest(plan), f = s.flags;
    expect(grainReport(s)).toContain('surplus');
    f.grain_buyer = 'federation';
    const trade = s.countries.federation!.trade;
    expect(termAchievements(s)).not.toContain('granary');
    expect(grainReport(s)).toContain('Booked');
    step(s);
    expect(f.grain_shipped).toBe(3_000_000);
    expect(s.countries.federation!.trade).toBeGreaterThan(trade);
    const loaded = structuredClone(s);
    deliveryTurn(s); grainTurn(s);
    expect(s).toEqual(loaded);
    // The balance and each buyer's receipt survive the same JSON round trip as a save.
    const later: State = JSON.parse(JSON.stringify(s));
    later.flags.grain_followup = 'zharan';
    step(later); settleAchievements(later);
    expect(earnedNames(later)).not.toContain('Granary of the World');
    step(later); settleAchievements(later);
    expect(later.flags.grain_milestone).toBe(23);
    expect(earnedNames(later,23)).not.toContain('Granary of the World');
    expect(later.flags.grain_shipped).toBe(9_000_000);
    step(later);
    later.flags.term_ending = 'handover';
    settleAchievements(later);
    expect(later.flags.grain_milestone).toBe(23);
    expect(later.flags['achievement.granary']).toBeUndefined();
    expect(earnedNames(later,24)).not.toContain('Granary of the World');
  });

  it('pays neither a domestic train nor a signature and respects a single guaranteed customer', () => {
    const s = atHarvest(), f = s.flags;
    expect(f.farm_sales_route).toBe('train');
    expect(Number(f.farm_income)).toBeGreaterThan(0);
    f.grain_buyer = 'federation'; f.grain_renewed = true;
    for (let i = 0; i < 4; i++) step(s);
    expect(f.grain_shipped).toBe(12_000_000);
    expect(f.grain_premium).toBe(true);
    expect(grainExportTargetMet(s)).toBe(false);
    f['grain_received.federation'] = 9_000_001;
    f['grain_received.zharan'] = 2_999_999;
    expect(grainExportTargetMet(s)).toBe(false);
  });

  it('finishes a short order before opening another, caps the stock and reserves the domestic balance once', () => {
    const s = atHarvest(), f = s.flags;
    Object.assign(f,{ grain_surplus:4_000_000, grain_buyer:'federation', ore_shipping:true, ore_on_rail:'rail' });
    step(s);
    expect(f.grain_shipped).toBe(2_400_000);
    const home = structuredClone(s), before = home.regions.ibira!.household;
    home.flags.grain_followup = 'home';
    f.grain_followup = 'zharan';
    for (let i = 0; i < 3; i++) { step(s); step(home); }
    expect(f).toMatchObject({ 'grain_received.federation':3_000_000, 'grain_received.zharan':1_000_000, grain_shipped:4_000_000 });
    expect(home.flags).toMatchObject({ grain_shipped:3_000_000, grain_reserve:1_000_000 });
    expect(home.regions.ibira!.household).toBeCloseTo(before + 1/6);
    expect(grainExportTargetMet(s)).toBe(false);
  });

  it('lets good roads replace lost train slots with an extra sailing, while a poor road cannot', () => {
    const good = atHarvest(), poor = atHarvest();
    poor.regions.tapira!.infrastructure = 55;
    for (const s of [good,poor]) {
      Object.assign(s.flags, { grain_buyer:'federation', rail_shipping:true, rail_export_order:'reserved' });
      step(s); s.flags.grain_followup='zharan';
      step(s); step(s);
      expect(grainExportTargetMet(s)).toBe(false);
      step(s);
    }
    expect(grainExportTargetMet(good)).toBe(true);
    expect(good.flags.grain_milestone).toBe(24);
    expect(grainExportTargetMet(poor)).toBe(false);
  });

  it('checks the port and the market before giving credit and has no catch-up payment', () => {
    const s = atHarvest(), f = s.flags, output = s.regions.tapira!.output;
    Object.assign(f, { grain_buyer:'federation', strike_unresolved:true });
    step(s);
    expect(grainReport(s)).toContain('Port closed');
    f.strike_unresolved=false; f.federation_preferences_cut=true;
    step(s);
    expect(grainReport(s)).toContain('Buyer suspended');
    expect(s.regions.tapira!.output).toBe(output);
    f.grain_followup='arenza'; f.arenza_terms='narrow';
    step(s);
    expect(f.grain_shipped).toBe(3_000_000);
    s.countries.arenza!.embargo = true;
    step(s);
    expect(f.grain_shipped).toBe(3_000_000);
    expect(grainExportTargetMet(s)).toBe(false);
  });

  it('lets arrears idle the state fleet and applies pilot limits to every operator', () => {
    const publicFleet=atHarvest('public'), privateFleet=atHarvest('estates');
    for (const s of [publicFleet,privateFleet]) {
      Object.assign(s.flags,{ arrears:5000, grain_buyer:'zharan', delta_restricted:true });
      step(s);
    }
    expect(privateFleet.flags.grain_shipped).toBe(2_100_000);
    expect(Number(publicFleet.flags.grain_shipped)).toBeLessThan(2_100_000);
    expect(grainReport(publicFleet)).toContain('Unpaid crews');
  });

  it('gives growers who skip the export decision a local sale and no overseas receipt', () => {
    const s=atHarvest();
    delegate(s,'gov-orders');
    step(s);
    expect(grainReport(s)).toBe('Surplus sold locally');
    expect(s.flags.grain_shipped).toBe(0);
  });

  it('prices the second bid using relations, with the same physical freight in each case', () => {
    const s=atHarvest();
    s.flags.grain_buyer='federation'; step(s);
    s.flags.grain_followup='zharan';
    const other=structuredClone(s);
    s.countries.zharan!.relation=5;
    other.countries.zharan!.relation=-3;
    step(s); step(other);
    expect(s.flags.grain_shipped).toBe(other.flags.grain_shipped);
    expect(s.regions.tapira!.output).toBeGreaterThan(other.regions.tapira!.output);
    expect(s.regions.tapira!.household).toBeGreaterThan(other.regions.tapira!.household);
    expect(s.countries.zharan!.trade).toBeGreaterThan(other.countries.zharan!.trade);
  });
});