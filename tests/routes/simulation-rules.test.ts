// Consequences through the simulation (author, 2 December 2026): a lasting consequence is a term of a rest value or a
// general rule reading a simulated quantity; a one-off event is a shock that drifts back; nothing adds to living
// conditions directly. Each block reads one rule on one state. The whole-term figures are in economy-shape.test.ts
// and fiscal-rules.test.ts.
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import ministryData from '../../content/ministries.json';
import { Game } from '../../src/game/game';
import { applyEffect } from '../../src/core/effects';
import { aggressivenessRV, deterrence } from '../../src/core/deterrence';
import { test as holds } from '../../src/core/query';
import { TUNING } from '../../src/core/tuning';
import { colFormula, regionRV, simulateTurn, technologyFactor } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';
import { outputShock } from '../../src/game/chapter-five';
import { exportTurn, EXPORT_TUNING } from '../../src/game/exports';
import { GROWTH_TUNING, growthTurn, nationalGrowth } from '../../src/game/growth';
import { budgetTurn } from '../../src/game/politics';
import { educationGain, sphereRecord } from '../../src/game/record';
import { SECURITY_TUNING, securityTurn } from '../../src/game/security';
import { hold, held } from '../../src/game/standing';
import { CLAUSE_EFFECTS, PROJECT_OPENING, PROJECT_PAYOFFS, SEAT_SCHEDULES, STANDING_SHARE, advanceTermRecords, applyServiceForms, enactSeatSchedule, openProject } from '../../src/game/term';
import { recordStoryCrises } from '../../src/game/term-story';
import { upkeepTurn } from '../../src/game/upkeep';
import { parseBracket } from '../../src/scene/tokens';

const fresh = (): GameState => Game.newGame(content).state;
const X = TUNING.region.colExtra, W = TUNING.region.col;
/** living conditions as the formula gives them now (the index itself is recomputed at the turn's end) */
const living = (s: GameState, id: string) => s.regions[id]!.base.col + colFormula(s.regions[id]!);
const turns = (s: GameState, n: number) => { for (let i = 0; i < n; i++) simulateTurn(s); };

describe('Living conditions follow their formula', () => {
  it('starts at rest: the two new inputs are calibrated away, like the four of the design', () => {
    const s = fresh();
    for (const r of Object.values(s.regions)) {
      expect(r.health).toBe(TUNING.region.colInputStart);
      expect(r.household).toBe(TUNING.region.colInputStart);
      // (a new game has already grown one turn: the formula stands a fraction of a point from the printed figure)
      expect(Math.abs(living(s, r.id) - r.col)).toBeLessThan(0.5);
    }
  });

  it('each input is worth its weight, and nothing else moves the index', () => {
    const s = fresh(), before = living(s, 'mognagna');
    applyEffect(s, { type: 'region', regions: ['mognagna'], index: 'health', delta: 4 });
    expect(living(s, 'mognagna') - before).toBeCloseTo(4 * X.health);
    applyEffect(s, { type: 'region', regions: ['mognagna'], index: 'household', delta: 4 });
    expect(living(s, 'mognagna') - before).toBeCloseTo(4 * X.health + 4 * X.household);
    applyEffect(s, { type: 'region', regions: ['mognagna'], index: 'infrastructure', delta: 10 });
    expect(living(s, 'mognagna') - before).toBeCloseTo(4 * X.health + 4 * X.household + 10 * W.infrastructure);
  });

  it('no scene, programme or rule adds to living conditions directly any more', () => {
    for (const scene of Object.values(content.scenes)) {
      const text = JSON.stringify(scene);
      expect(/"index":"col"/.test(text), scene.meta.id).toBe(false);
    }
    expect(JSON.stringify(ministryData)).not.toMatch(/\[col[ _]/);
  });

  it("a Great Project's living conditions arrive through what it builds: the water in Mognagna", () => {
    const s = fresh(), r = s.regions.mognagna!;
    const before = { col: living(s, 'mognagna'), infrastructure: r.infrastructure, health: r.health, baseCol: r.base.col, order: r.base.stability };
    s.flags['control.project2'] = 'state';
    openProject(s, 2, 3, 'mognagna');
    const water = PROJECT_PAYOFFS[3]!.find(e => e.index === 'health')!;
    expect(r.infrastructure - before.infrastructure).toBe(PROJECT_OPENING.infrastructure);
    expect(r.health - before.health).toBe(water.delta);
    // the offset of the formula is untouched: every point came through an input
    expect(r.base.col).toBe(before.baseCol);
    expect(living(s, 'mognagna') - before.col).toBeCloseTo(PROJECT_OPENING.infrastructure * W.infrastructure + water.delta * X.health);
    // jobs and order are a standing gain: the rest value moved
    expect(r.base.stability - before.order).toBe(PROJECT_PAYOFFS[3]!.find(e => e.index === 'stability')!.delta);
    // and output follows the works through its own rest value
    expect(regionRV(s, r).output).toBeGreaterThan(regionRV(fresh(), fresh().regions.mognagna!).output);
  });

  it('a concession charges its users: the works are the same, what reaches households is halved', () => {
    const open = (form: string) => { const s = fresh(); s.flags['control.project2'] = form; s.flags.project2_awarded = 3; openProject(s, 2, 3, 'mognagna'); return s.regions.mognagna!; };
    const state = open('state'), concession = open('private');
    expect(concession.infrastructure).toBe(state.infrastructure);
    expect(concession.health - TUNING.region.colInputStart).toBeCloseTo((state.health - TUNING.region.colInputStart) * TUNING.control.project.payoff.private!);
  });

  it('the welcome on opening day is a shock: approval comes back, the works stay', () => {
    const run = (open: boolean) => {
      const s = fresh(), r = s.regions.tapira!;
      s.flags['growth.paused'] = true;
      const before = { approval: r.approval, infrastructure: r.infrastructure };
      if (open) openProject(s, 1, 4, 'tapira');
      const day = r.approval - before.approval;
      turns(s, 8);
      return { day, approval: r.approval, built: r.infrastructure - before.infrastructure };
    };
    const opened = run(true), control = run(false);
    expect(opened.day).toBe(PROJECT_OPENING.approval);
    expect(opened.built).toBe(PROJECT_OPENING.infrastructure);
    // eight turns on the day's two points are gone; what is left is what the railway's jobs did to order
    expect(opened.approval - control.approval).toBeLessThan(PROJECT_OPENING.approval);
    expect(opened.approval - control.approval).toBeGreaterThan(0);
  });

  it('public health, transfers and the labour compact move health and household income', () => {
    const s = fresh();
    Object.assign(s.flags, { first_budget_signed: true, 'budget.health': 'high', 'budget.justice': 'regular', 'initiative.public_health': true, 'initiative.transfers': true, 'initiative.labor_compact': true, labor_compact: true });
    s.resources.FC = 500;
    const before = structuredClone(s.regions);
    budgetTurn(s, content.ministries, true);
    expect(s.regions.mognagna!.health - before.mognagna!.health).toBeCloseTo(1.6);
    expect(s.regions.mognagna!.household - before.mognagna!.household).toBeCloseTo(2.4);
    expect(s.regions.ibicui!.household - before.ibicui!.household).toBeCloseTo(2);
    for (const r of Object.values(s.regions)) expect(r.base.col, r.id).toBe(before[r.id]!.base.col);
  });

  it('who pays for the clinic is a standing condition on health; changing back returns it', () => {
    const s = fresh(), start = s.regions.mognagna!.health;
    s.flags['control.health'] = 'private';
    applyServiceForms(s, content);
    expect(s.regions.mognagna!.health - start).toBe(TUNING.control.service.access.private!.poor);
    applyServiceForms(s, content);
    expect(s.regions.mognagna!.health - start).toBe(TUNING.control.service.access.private!.poor);
    s.flags['control.health'] = 'state';
    applyServiceForms(s, content);
    expect(s.regions.mognagna!.health).toBe(start);
  });
});

describe('Department totals build or wear the inputs; growth follows from output potential', () => {
  const signed = (tiers: Record<string, string>) => {
    const s = fresh();
    s.flags.first_budget_signed = true;
    for (const [m, tier] of Object.entries(tiers)) s.flags['budget.' + m] = tier;
    return s;
  };

  it('no total carries a growth figure of its own', () => {
    const base = nationalGrowth(fresh());
    for (const tier of ['cut', 'low', 'regular', 'high']) {
      const s = signed({ planning: tier, health: tier, education: tier });
      // (a cut Planning total pauses nothing here: no project is under construction)
      expect(nationalGrowth(s).rate, tier).toBeCloseTo(base.rate);
    }
    expect(Object.keys(base.parts).sort()).toEqual(['arrears', 'confidence', 'construction', 'debt', 'taxes', 'trend']);
  });

  it('an expanded total builds, an increased one builds less, the inherited one wears a little, a cut one wears fast', () => {
    const gain = (tier: string) => { const s = signed({ planning: tier, health: tier, education: tier }); const b = structuredClone(s.regions.ibicui!); upkeepTurn(s); const r = s.regions.ibicui!; // schooling is a sustained input (FIN-01): the target moves now, the value follows at the turn's end
      expect(r.education).toBe(b.education);
      return { infrastructure: r.infrastructure - b.infrastructure, education: r.base.education - b.base.education, health: r.health - b.health }; };
    const B = TUNING.upkeep.build, U = TUNING.upkeep.stock;
    expect(gain('high').infrastructure).toBeCloseTo(B.planning!.high!);
    expect(gain('regular').infrastructure).toBeCloseTo(B.planning!.regular!);
    expect(gain('high').education).toBeCloseTo(B.education!.high!);
    expect(gain('high').health).toBeCloseTo(B.health!.high!);
    for (const index of ['infrastructure', 'education', 'health'] as const) {
      expect(gain('low')[index], index).toBeLessThan(0);
      expect(gain('cut')[index], index).toBeLessThan(gain('low')[index] * 4);
    }
    expect(gain('cut').infrastructure).toBeCloseTo(-U.planning!.perTurn);
    expect(gain('cut').health).toBeCloseTo(-U.health!.perTurn);
  });

  it('output follows: twelve turns of expanded Planning against twelve of a cut one, nothing else different', () => {
    const run = (tier: string) => {
      const s = signed({ planning: tier });
      s.flags['growth.paused'] = true; // only the rest value moves output here
      for (let i = 0; i < 12; i++) { delete s.flags['growth.paused']; upkeepTurn(s); s.flags['growth.paused'] = true; simulateTurn(s); }
      return Object.values(s.regions).reduce((sum, r) => sum + r.output, 0);
    };
    const built = run('high'), kept = run('regular'), inherited = run('low'), cut = run('cut');
    expect(built).toBeGreaterThan(kept);
    expect(kept).toBeGreaterThan(inherited);
    expect(inherited).toBeGreaterThan(cut);
    // about what the old flat figures gave: +0.45% a turn against -0.25% a turn is about 8% over twelve turns
    expect((built / cut - 1) * 100).toBeGreaterThan(5);
    expect((built / cut - 1) * 100).toBeLessThan(14);
  });

  it('technology raises every state\'s potential; the universities build it', () => {
    const s = fresh(), before = regionRV(s, s.regions.ibicui!).output;
    applyEffect(s, { type: 'nation', stat: 'technology', delta: 2 });
    expect(technologyFactor(s)).toBeCloseTo(1 + 2 * TUNING.nationStats.technologyOutput);
    expect(regionRV(s, s.regions.ibicui!).output).toBeGreaterThan(before);
    const higher = content.ministries.find(m => m.id === 'education')!.initiatives.find(i => i.id === 'higher_ed')!;
    expect(higher.perTurn.some(e => e.effect.type === 'nation' && e.effect.stat === 'technology')).toBe(true);
    expect(higher.perTurn.some(e => e.effect.type === 'flag')).toBe(false);
  });
});

describe('A commitment holds, a reaction fades', () => {
  it('the same three points of approval: as a shock they are gone in a few turns, as a rest value they stay', () => {
    const run = (rv: boolean) => {
      const s = fresh();
      s.flags['growth.paused'] = true;
      const start = s.regions.tekoku!.approval;
      applyEffect(s, { type: 'region', regions: ['tekoku'], index: 'approval', delta: 3, rv });
      turns(s, 8);
      return s.regions.tekoku!.approval - start;
    };
    const control = (() => { const s = fresh(); s.flags['growth.paused'] = true; const start = s.regions.tekoku!.approval; turns(s, 8); return s.regions.tekoku!.approval - start; })();
    expect(run(false) - control).toBeCloseTo(0, 1);
    expect(run(true) - control).toBeGreaterThan(2.9);
  });

  it('the scenes mark commitments as lasting: the pact with the Front, the fund written into law, the clinic boat', () => {
    const lasting = (id: string, label: RegExp) => {
      const scene = content.scenes.find(x => x.meta.id === id)!;
      const choice = scene.beats.flatMap(b => b.steps).flatMap(s => s.type === 'choices' ? s.choices : []).find(c => label.test(c.label))!;
      return choice.effects.map(e => e.effect).filter(e => (e.type === 'region' || e.type === 'actor') && e.rv);
    };
    expect(lasting('party-nf-terms', /the port, and the survey/i).length).toBeGreaterThanOrEqual(3);
    expect(lasting('p3-crisis-impasse', /compensate the poorer states/i).some(e => e.type === 'region' && e.index === 'approval')).toBe(true);
    expect(lasting('term-dry-river', /fund the clinic boat/i).some(e => e.type === 'region' && e.index === 'approval')).toBe(true);
    // a speech and a visit stay reactions
    expect(lasting('p1-inauguration', /all that sweat/i)).toEqual([]);
    expect(lasting('term-families-close', /i'll go on thursday/i)).toEqual([]);
  });

  it('a standing condition gives back exactly what it held when it ends', () => {
    const s = fresh(), base = s.regions.ibicui!.base.stability;
    hold(s, 'test', 'ibicui', 'stability', -3);
    hold(s, 'test', 'ibicui', 'stability', -3);
    expect(s.regions.ibicui!.base.stability).toBe(base - 3);
    hold(s, 'test', 'ibicui', 'stability', -1);
    expect(s.regions.ibicui!.base.stability).toBe(base - 1);
    hold(s, 'test', 'ibicui', 'stability', 0);
    expect(s.regions.ibicui!.base.stability).toBe(base);
    expect(held(s, 'test', 'ibicui', 'stability')).toBe(0);
  });

  it('a strike nobody settled holds the port\'s state lower in order, and lets go when it is settled', () => {
    const s = fresh(), base = s.regions.ibicui!.base.stability;
    s.flags.strike_unresolved = true;
    growthTurn(s);
    expect(s.regions.ibicui!.base.stability).toBe(base + TUNING.strike.stability);
    s.flags.strike_unresolved = false;
    growthTurn(s);
    expect(s.regions.ibicui!.base.stability).toBe(base);
  });

  it("the cartels' order deepens turn by turn in Ibira's order, roads and households, and stops deepening", () => {
    const s = fresh(), D = SECURITY_TUNING.dominance, r = s.regions.ibira!;
    const before = { order: r.base.stability, infrastructure: r.infrastructure, household: r.household, output: r.base.output, baseCol: r.base.col };
    s.flags.cartel_dominance = true;
    s.flags['security_coop.federation'] = true;
    for (let i = 0; i < D.turns + 4; i++) { securityTurn(s); s.turnIndex++; }
    expect(r.base.stability - before.order).toBeCloseTo(D.stability.ibira! * D.turns);
    expect(r.infrastructure - before.infrastructure).toBeCloseTo(D.infrastructure.ibira! * D.turns);
    expect(r.household - before.household).toBeCloseTo(D.household.ibira! * D.turns);
    // nothing is taken from output or from living conditions directly
    expect(r.base.output).toBe(before.output);
    expect(r.base.col).toBe(before.baseCol);
    expect(regionRV(s, r).output).toBeLessThan(regionRV(fresh(), fresh().regions.ibira!).output);
    // the order ends: order and income are given back, the roads are not
    s.flags.cartel_dominance = false;
    securityTurn(s);
    expect(r.base.stability).toBeCloseTo(before.order);
    expect(r.household).toBeCloseTo(before.household);
    expect(r.infrastructure).toBeLessThan(before.infrastructure);
  });

  it("a concession's terms hold every state lower in order while they are retained; revised terms give it back", () => {
    const s = fresh(), base = s.regions.tapira!.base.stability, col = s.regions.tapira!.base.col;
    Object.assign(s.flags, { project1_operating: 4, project1_awarded: 4, export_agreement: 'concession', export_operating: true });
    for (let i = 0; i < 3; i++) exportTurn(s);
    expect(s.regions.tapira!.base.stability - base).toBeCloseTo(3 * EXPORT_TUNING.concessionStability);
    expect(s.regions.tapira!.base.col).toBe(col);
    for (let i = 0; i < 40; i++) exportTurn(s);
    expect(s.regions.tapira!.base.stability - base).toBeCloseTo(-EXPORT_TUNING.concessionStabilityCap);
    s.flags.export_terms = 'revised';
    exportTurn(s);
    expect(s.regions.tapira!.base.stability).toBeCloseTo(base);
  });
});

describe('The constitution: standing arrangements hold, the day\'s reaction fades', () => {
  it('a schedule that moves the seats: the day\'s reaction, and half of it held on the rest values; a later schedule replaces what was held', () => {
    const s = fresh(), base = Object.fromEntries(Object.values(s.regions).map(r => [r.id, { approval: r.base.approval, stability: r.base.stability, now: r.approval }]));
    enactSeatSchedule(s, 'output');
    for (const [id, delta] of Object.entries(SEAT_SCHEDULES.output.approval)) {
      expect(s.regions[id]!.base.approval - base[id]!.approval, id).toBe(delta * STANDING_SHARE);
      expect(s.regions[id]!.approval - base[id]!.now, id).toBe(delta);
    }
    expect(s.regions.ibira!.base.stability - base.ibira!.stability).toBe(SEAT_SCHEDULES.output.stability.ibira! * STANDING_SHARE);
    enactSeatSchedule(s, 'population', false);
    for (const r of Object.values(s.regions)) expect(r.base.approval - base[r.id]!.approval, r.id).toBe((SEAT_SCHEDULES.population.approval[r.id] ?? 0) * STANDING_SHARE);
    expect(s.regions.ibira!.base.stability).toBe(base.ibira!.stability);
  });

  it('the equal schedule confirmed is only the day\'s reaction', () => {
    const s = fresh(), base = s.regions.tapira!.base.approval, now = s.regions.tapira!.approval;
    enactSeatSchedule(s, 'equal');
    expect(s.regions.tapira!.base.approval).toBe(base);
    expect(s.regions.tapira!.approval).toBe(now + SEAT_SCHEDULES.equal.approval.tapira!);
  });

  it('the day\'s reaction fades and the standing half stays: Ibira eight turns after seats by output', () => {
    const run = (enact: boolean) => { const s = fresh(); s.flags['growth.paused'] = true; if (enact) enactSeatSchedule(s, 'output'); turns(s, 10); return s.regions.ibira!.approval; };
    const kept = run(true) - run(false);
    expect(kept).toBeLessThan(SEAT_SCHEDULES.output.approval.ibira! * STANDING_SHARE + 0.5);
    expect(kept).toBeGreaterThan(SEAT_SCHEDULES.output.approval.ibira! - 0.5);
  });

  it('federal money follows the seats: the states that lost weight lose roads and clinics chapter by chapter, unless safeguarded', () => {
    const run = (safeguard: boolean) => {
      const s = fresh();
      Object.assign(s.flags, { lessa_motion_due: s.turnIndex, 'growth.paused': true, ...(safeguard ? { transfer_safeguard: true } : {}) });
      advanceTermRecords(s);
      const start = { infrastructure: s.regions.ibira!.infrastructure, health: s.regions.ibira!.health, col: s.regions.ibira!.base.col };
      const from = s.chapter;
      for (let chapter = from + 1; chapter <= from + 3; chapter++) { s.chapter = chapter; s.turn = 2; s.turnIndex += 3; advanceTermRecords(s); }
      return { infrastructure: s.regions.ibira!.infrastructure - start.infrastructure, health: s.regions.ibira!.health - start.health, col: s.regions.ibira!.base.col - start.col, tapira: s.regions.tapira!.infrastructure };
    };
    const M = CLAUSE_EFFECTS.scheduleMoney, lost = run(false), kept = run(true);
    expect(lost.infrastructure).toBeCloseTo(3 * M.infrastructure);
    expect(lost.health).toBeCloseTo(3 * M.health);
    expect(lost.col).toBe(0);
    expect(kept.infrastructure).toBe(0);
    expect(kept.health).toBe(0);
  });
});

describe('A crisis is a shock on the day it fires', () => {
  it('output and order fall that turn and come back; business confidence rests lower for each crisis met', () => {
    const s = fresh();
    s.flags['growth.paused'] = true;
    const before = { output: s.regions.ibicui!.output, rv: s.regions.ibicui!.base.output, order: s.regions.ibicui!.stability, business: s.actors.business!.base.loyalty };
    recordStoryCrises(s, ['strike']);
    expect(s.regions.ibicui!.output).toBeCloseTo(before.output * (1 - TUNING.crisisDay.output / 100));
    expect(s.regions.ibicui!.base.output).toBe(before.rv);
    expect(s.regions.ibicui!.stability).toBeCloseTo(before.order + TUNING.crisisDay.stability);
    expect(s.actors.business!.base.loyalty - before.business).toBeCloseTo(TUNING.crisisDay.confidence);
    recordStoryCrises(s, ['faith_unrest']);
    expect(s.actors.business!.base.loyalty - before.business).toBeCloseTo(2 * TUNING.crisisDay.confidence);
    // and every state's order rests lower for each crisis met: that, not the day's loss, is what output keeps
    expect(s.regions.ibicui!.base.stability).toBeCloseTo(fresh().regions.ibicui!.base.stability + 2 * TUNING.crisisDay.order);
    const day = s.regions.ibicui!.output / before.output;
    turns(s, 12);
    expect(s.regions.ibicui!.output / before.output).toBeGreaterThan(day);
    expect(s.regions.ibicui!.output / before.output).toBeLessThan(1);
  });

  it('a shock to output does not touch its rest value', () => {
    const s = fresh(), rv = regionRV(s, s.regions.tapira!).output, out = s.regions.tapira!.output;
    outputShock(s, 4);
    expect(s.regions.tapira!.output).toBeCloseTo(out * 0.96);
    expect(s.regions.tapira!.base.output).toBe(fresh().regions.tapira!.base.output);
    expect(regionRV(s, s.regions.tapira!).output).toBeLessThan(rv); // only by the reinvestment of a smaller output
    expect(regionRV(s, s.regions.tapira!).output).toBeGreaterThan(rv * 0.98);
  });
});

describe('Strength deters, provocation provokes', () => {
  const mondrath = (s: GameState) => s.countries.mondrath!;
  it('starts at rest', () => {
    const s = fresh();
    expect(s.nation.militaryProwess).toBe(s.nation.baseProwess);
    expect(deterrence(s, mondrath(s))).toBe(0);
    expect(aggressivenessRV(s, mondrath(s))).toBe(mondrath(s).base.aggressiveness);
  });

  it('an expanded Defense total builds strength, and strength lowers where Mondrath\'s aggressiveness rests', () => {
    const s = fresh();
    Object.assign(s.flags, { first_budget_signed: true, 'budget.defense': 'high' });
    s.resources.FC = 5000;
    const before = { strength: s.nation.militaryProwess!, rest: aggressivenessRV(s, mondrath(s)), provoked: mondrath(s).base.aggressiveness };
    for (let i = 0; i < 10; i++) budgetTurn(s, content.ministries, true);
    expect(s.nation.militaryProwess! - before.strength).toBeCloseTo(4);
    expect(deterrence(s, mondrath(s))).toBeGreaterThan(1);
    expect(aggressivenessRV(s, mondrath(s))).toBeLessThan(before.rest - 1);
    // the budget itself provokes nobody any more
    expect(mondrath(s).base.aggressiveness).toBe(before.provoked);
    // and the Strait's meter reads it
    expect(holds(s, 'deterrence.mondrath > 1')).toBe(true);
    expect(holds(fresh(), 'deterrence.mondrath == 0')).toBe(true);
  });

  it('a Defense total cut to nothing invites: Mondrath rests higher', () => {
    const s = fresh();
    Object.assign(s.flags, { first_budget_signed: true, 'budget.defense': 'cut' });
    const rest = aggressivenessRV(s, mondrath(s));
    for (let i = 0; i < 10; i++) budgetTurn(s, content.ministries, true);
    expect(aggressivenessRV(s, mondrath(s))).toBeGreaterThan(rest + 1);
  });

  it('a provocation moves the same rest value the other way, whatever the strength', () => {
    const s = fresh(), rest = aggressivenessRV(s, mondrath(s));
    applyEffect(s, { type: 'country', country: 'mondrath', stat: 'aggressiveness', delta: 2, rv: true });
    expect(aggressivenessRV(s, mondrath(s))).toBe(rest + 2);
    s.nation.militaryProwess! += 100;
    expect(aggressivenessRV(s, mondrath(s))).toBe(rest + 2 - TUNING.nationStats.deterrence.cap);
  });

  it('the Strait\'s meter no longer counts an expanded Defense total as a provocation', () => {
    const strait = content.crises.find(c => c.id === 'strait_escalation')!;
    const text = JSON.stringify(strait);
    expect(text).not.toMatch(/budget\.defense/);
    // it reads Mondrath's own readiness to act, which rests lower as the armed forces grow (deterrence is inside it)
    expect(text).toMatch(/since\.aggressiveness\.mondrath/);
  });
});

describe('Dead ends wired', () => {
  it('culture is a figure of the country: the culture fund raises it and neighbours feel it', () => {
    const s = fresh(), before = s.nation.culturalPower;
    const fund = content.ministries.find(m => m.id === 'chief_of_staff')!.initiatives.find(i => i.id === 'culture_fund')!;
    expect(fund.perTurn.map(e => e.effect)).toEqual([{ type: 'nation', stat: 'culture', delta: 0.5 }]);
    applyEffect(s, fund.perTurn[0]!.effect);
    expect(s.nation.culturalPower).toBe(before + 0.5);
    expect(parseBracket('nation culture +2')).toMatchObject({ kind: 'effect', effect: { type: 'nation', stat: 'culture', delta: 2 } });
  });

  it('nothing writes the flags nobody read', () => {
    const everything = JSON.stringify(ministryData) + Object.values(content.scenes).map(s => JSON.stringify(s)).join('');
    for (const flag of ['cultural_power', 'military_prowess', 'survival_bonus', '"research"']) expect(everything.includes(flag), flag).toBe(false);
  });

  it('the epilogue has a line for the schools', () => {
    const s = fresh();
    for (const r of Object.values(s.regions)) s.flags['baseline.education.' + r.id] = r.education;
    sphereRecord(s);
    expect(s.flags['record.education']).toBe('held');
    for (const r of Object.values(s.regions)) r.education += 3;
    expect(educationGain(s)).toBeCloseTo(3);
    sphereRecord(s);
    expect(s.flags['record.education']).toBe('rose');
    for (const r of Object.values(s.regions)) r.education -= 5;
    sphereRecord(s);
    expect(s.flags['record.education']).toBe('fell');
    expect(JSON.stringify(content.scenes.find(x => x.meta.id === 'term-epilogue'))).toMatch(/record\.education/);
  });

  it('growth still reads the tax rate: a cut is extractive and comes out of household income', () => {
    const s = fresh(), before = s.regions.ibicui!.household;
    s.taxes.domestic = 0.25;
    growthTurn(s);
    expect(s.regions.ibicui!.household - before).toBeCloseTo(-GROWTH_TUNING.extractiveHousehold * 5 * GROWTH_TUNING.taxPerPoint);
  });
});
