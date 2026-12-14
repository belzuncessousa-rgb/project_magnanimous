import { describe, expect, it } from 'vitest';
import { Game } from '../../src/game/game';
import { conservationTurn, waterExpertise, waterReport } from '../../src/game/conservation';
import { content } from './harness';
import type { GameState } from '../../src/core/types';

function start(flags: GameState['flags'] = {}) {
  const state = Game.newGame(content).state;
  state.chapter = 5;
  state.turn = 1;
  state.turnIndex = 13;
  Object.assign(state.flags, flags);
  return state;
}
function advance(s: GameState, times = 1) {
  for (let i = 0; i < times; i++) {
    s.turnIndex++;
    conservationTurn(s);
  }
}

describe('River, forest and dry-season consequences', () => {
  it('delays downstream harm, caps ongoing harm and lets a closed mine recover before restart', () => {
    const s = start({project1_operating: 1, taua_award_scope: 'full', taua_water: 'waiver'});
    const upper = s.regions.ibira!, lower = s.regions.tekoku!;
    const up = upper.health, down = lower.infrastructure;
    conservationTurn(s);
    expect(upper.health).toBeCloseTo(up - 2);
    expect(lower.infrastructure).toBe(down);
    expect(waterReport(s, 'tekoku')).toMatch(/samples due/);
    conservationTurn(s);
    expect(s.flags.mine_water_turns).toBe(1);
    advance(s);
    expect(lower.infrastructure).toBeCloseTo(down - 1.5);
    advance(s, 3);
    expect(upper.health).toBeCloseTo(up - 6);
    expect(lower.infrastructure).toBeCloseTo(down - 4.5);
    s.flags.cartel_war = true;
    advance(s);
    expect(upper.health).toBeCloseTo(up - 4);
    expect(s.flags.taua_discharge).toBe(false);
    advance(s, 3);
    expect(upper.health).toBeCloseTo(up);
    expect(lower.infrastructure).toBeCloseTo(down);
    expect(s.flags.water_recovered).toBe(true);
    s.flags.cartel_war = false;
    advance(s);
    expect(s.flags.mine_water_turns).toBe(1);
    expect(s.flags.water_recovered).toBe(false);
  });

  it('handles every operating slot and excludes survey work, unbuilt orders and external jurisdiction', () => {
    for (const slot of [1, 2, 3, 4]) {
      const s = start({ ['project' + slot + '_awarded']: 1, taua_water: 'waiver', tekoku_external_jurisdiction: 'union' });
      const lower = s.regions.tekoku!.infrastructure;
      advance(s);
      expect(s.flags.taua_discharge).toBe(false);
      s.flags['project' + slot + '_operating'] = 1;
      advance(s, 3);
      expect(s.flags.taua_discharge).toBe(true);
      expect(s.regions.tekoku!.infrastructure).toBe(lower);
      expect(waterReport(s, 'tekoku')).toBe('');
    }
    const road = start({ project1_operating: 1, taua_award_scope: 'road', taua_water: 'waiver' });
    advance(road, 4);
    expect(road.flags.mine_water_turns).toBeUndefined();
  });

  it('keeps consent separate from treatment and makes payment matter after a signature', () => {
    const s = start({ project1_operating: 1, taua_award_scope: 'full', ibira_consent_breach: true, taua_water: 'loop' });
    advance(s);
    expect(s.flags.taua_treated).toBe(true);
    s.flags.arrears = 500;
    advance(s);
    expect(s.flags.taua_discharge).toBe(true);
    s.flags.arrears = 0;
    advance(s, 2);
    expect(s.flags.taua_treated).toBe(true);
    expect(s.flags.ibira_consent_breach).toBe(true);
  });

  it('requires delivery of water works and stops visitor income during cartel violence', () => {
    const s = start({ frontier_order: 'corridor', well_order: 'current', famine_relief: 3,
      outfall_order: 'waiver', project2_awarded: 6, ibira_landing: 'revision', water_register: 'public' });
    const ibira = s.regions.ibira!;
    ibira.stability = 36;
    ibira.infrastructure = 24;
    const income = ibira.household;
    advance(s, 2);
    expect(s.flags.landing_inspected).toBe(true);
    expect(ibira.household).toBeCloseTo(income + 5);
    expect(s.flags.well_short).toBe(true);
    expect(s.flags.outfall_turns).toBe(2);
    Object.assign(s.flags, { project2_operating: 6, project3_operating: 3, cartel_war: true });
    advance(s, 2);
    expect(ibira.household).toBeCloseTo(income);
    expect(s.flags.forest_visits).toBe(false);
    expect(s.flags.well_short).toBe(false);
    expect(s.flags.outfall_turns).toBeUndefined();
  });

  it('lets education substitute for a foreign partnership and registers its diplomatic cost once', () => {
    const s = start({ frontier_order: 'leases' });
    for (const r of Object.values(s.regions)) r.education = 40;
    expect(waterExpertise(s)).toBe(false);
    s.flags['initiative.higher_ed'] = true;
    expect(waterExpertise(s)).toBe(true);
    delete s.flags['initiative.higher_ed'];
    s.flags.veldmoor_terms = 'academy';
    expect(waterExpertise(s)).toBe(true);
    const country = s.countries.veldmoor!;
    const before = country.relation;
    advance(s, 4);
    expect(country.relation).toBeCloseTo(before - 2);
    expect(s.flags.veldmoor_water_objection).toBe(true);
  });
});
