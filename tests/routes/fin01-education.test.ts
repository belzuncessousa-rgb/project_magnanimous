// FIN-01 area 1 (docs/collab/FIN-01.md): education is one percentage with a target. One-off effects move the value and
// its target at once and for good; sustained inputs (programmes, department totals, upkeep wear, `[education RV]`)
// move the target, by their paid and accessible share, and the value follows by TUNING.education.convergence a turn.
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { applyEffect, educationTarget } from '../../src/core/effects';
import { TUNING } from '../../src/core/tuning';
import { simulateTurn } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';
import { applyBudget, budgetTurn } from '../../src/game/politics';
import { upkeepTurn } from '../../src/game/upkeep';

const fresh = (): GameState => Game.newGame(content).state;
const turns = (s: GameState, n: number) => { for (let i = 0; i < n; i++) simulateTurn(s); };
const E = TUNING.education;
const edu = (s: GameState) => Object.fromEntries(Object.values(s.regions).map(r => [r.id, r.education]));

describe('FIN-01: education has a target and converges to it', () => {
  it('bounds immediate changes at both ends and repairs a missing legacy target before a shock', () => {
    const s = fresh(), r = s.regions.mognagna!;
    r.education = 99;
    Reflect.deleteProperty(r.base, 'education');
    const change = (delta: number) => applyEffect(s, { type: 'region', regions: ['mognagna'], index: 'education', delta });
    change(4);
    expect([r.education, r.base.education]).toEqual([100, 100]);
    change(-105);
    expect([r.education, r.base.education]).toEqual([0, 0]);
    change(2);
    turns(s, 1);
    expect([r.education, r.base.education]).toEqual([2, 2]);
  });

  it('opens at rest: every state stands on its target, and turns with nothing done move nothing', () => {
    const s = fresh();
    for (const r of Object.values(s.regions)) expect(r.base.education).toBe(r.education);
    const before = edu(s);
    turns(s, 6);
    expect(edu(s)).toEqual(before);
    // the inherited year (before the first signature) builds and wears nothing either
    const g = Game.newGame(content);
    for (let i = 0; i < 3; i++) budgetTurn(g.state, content.ministries, true);
    upkeepTurn(g.state);
    turns(g.state, 1);
    expect(edu(g.state)).toEqual(before);
  });

  it('a one-off effect is immediate and lasting; it opens no gap to close', () => {
    const s = fresh(), r = s.regions.mognagna!, start = r.education;
    applyEffect(s, { type: 'region', regions: ['mognagna'], index: 'education', delta: 2 });
    expect(r.education).toBe(start + 2);
    expect(r.base.education).toBe(start + 2);
    turns(s, 8);
    expect(r.education).toBeCloseTo(start + 2, 9);
  });

  it('a sustained input moves the target; the value follows over several turns, without overshooting', () => {
    const s = fresh(), r = s.regions.mognagna!, start = r.education;
    applyEffect(s, { type: 'region', regions: ['mognagna'], index: 'education', delta: 4, rv: true });
    expect(r.education).toBe(start);
    expect(r.base.education).toBe(start + 4);
    turns(s, 1);
    expect(r.education).toBeCloseTo(start + 4 * E.convergence, 9);
    turns(s, 2);
    expect(r.education).toBeLessThan(start + 4 * 0.75);       // still on its way after three turns
    turns(s, 20);
    expect(r.education).toBeGreaterThan(start + 3.98);
    expect(r.education).toBeLessThanOrEqual(start + 4);
  });

  it('the target is bounded: gains saturate above the threshold and stop at 100; losses do not saturate', () => {
    const s = fresh(), r = s.regions.tekoku!;
    r.base.education = E.saturationFrom - 1;
    expect(educationTarget(r, 1)).toBe(E.saturationFrom);    // below the threshold: whole
    const top = educationTarget(r, 3);
    expect(top - r.base.education).toBeLessThan(3);
    expect(top - r.base.education).toBeGreaterThan(2);
    r.base.education = 99;
    expect(educationTarget(r, 5)).toBeLessThanOrEqual(100);
    r.base.education = 95;
    expect(educationTarget(r, -2)).toBe(93);
  });

  it('a programme builds only while it is funded and paid; funded again, it resumes without repeating its start', () => {
    const s = fresh(), r = s.regions.ibira!;
    s.flags.first_budget_signed = true;
    const pick = (tier: string, initiative?: string) => Object.fromEntries(content.ministries.map(m => [m.id, m.id === 'education' ? { tier, initiative } : { tier: 'low' }]));
    applyBudget(s, content.ministries, pick('low', 'basic_education') as never);
    const welf = s.compass.WELF;
    const t0 = r.base.education;
    budgetTurn(s, content.ministries, true);
    const step = r.base.education - t0;
    expect(step).toBeCloseTo(0.5, 9);                          // the programme (the upkeep's wear is applied at turn start)
    // cut: nothing built, the wear goes on; the value keeps closing on what was built
    applyBudget(s, content.ministries, pick('cut') as never);
    const t1 = r.base.education;
    budgetTurn(s, content.ministries, true);
    expect(r.base.education).toBe(t1);                         // (the wear is upkeep's, at turn start)
    // funded again: it builds from where it stood; its start effects are not given twice
    applyBudget(s, content.ministries, pick('low', 'basic_education') as never);
    expect(s.compass.WELF).toBe(welf);
    budgetTurn(s, content.ministries, true);
    expect(r.base.education).toBeGreaterThan(t1);
  });

  it('bills overdue: a programme builds its paid share', () => {
    const run = (arrears: number) => {
      const s = fresh();
      s.flags.first_budget_signed = true;
      s.flags['budget.education'] = 'low';
      s.flags['initiative.basic_education'] = true;
      s.flags.arrears = arrears;
      const t0 = s.regions.ibira!.base.education;
      budgetTurn(s, content.ministries, true);
      return s.regions.ibira!.base.education - t0;
    };
    const full = run(0), late = run(5000);
    expect(late).toBeGreaterThanOrEqual(0);
    expect(late).toBeLessThan(full);
  });

  it('a state from before the target (no base) is read at its value; off, every input moves the value at once', () => {
    const s = fresh(), r = s.regions.tapira!, start = r.education;
    (r.base as { education?: number }).education = undefined;
    turns(s, 2);
    expect(r.education).toBe(start);
    expect(r.base.education).toBe(start);
    const T = TUNING.education as { enabled: boolean };
    T.enabled = false;
    try {
      applyEffect(s, { type: 'region', regions: ['tapira'], index: 'education', delta: 1, rv: true });
      expect(r.education).toBe(start + 1);
      turns(s, 2);
      expect(r.education).toBe(start + 1);
    } finally { T.enabled = true; }
  });
});
