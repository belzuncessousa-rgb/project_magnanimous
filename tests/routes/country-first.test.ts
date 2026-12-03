// Simulation pass, the crises and the absent government (December 2026; author: "the balancing did not use the system
// we made to actually represent decisions into numbers"; "that is not a quiet government, it is a non-operating
// government and probably will face lots of crises and a recession").
//   - services not delivered and files nobody opens hold order and business confidence lower (TUNING.absent);
//   - the Strait reads Mondrath, the river reads Tarev, the Front's meter reads the Front and the powers, the Avros
//     meter reads graft, the vigil reads the Faith Front's opinion.
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { crisisPressure, evaluateCrises } from '../../src/core/crisis';
import { applyEffect } from '../../src/core/effects';
import { num } from '../../src/core/query';
import { TUNING } from '../../src/core/tuning';
import { simulateTurn } from '../../src/core/turn';
import { growthTurn } from '../../src/game/growth';
import { absentTurn, neglectedArcs, upkeepTurn } from '../../src/game/upkeep';
import type { GameState } from '../../src/core/types';

const A = TUNING.absent;
const fresh = (): GameState => Game.newGame(content).state;
const crisis = (id: string) => content.crises.find(c => c.id === id)!;
const meter = (state: GameState, id: string) => crisisPressure(state, crisis(id));
const output = (s: GameState) => Object.values(s.regions).reduce((sum, r) => sum + r.output, 0);
const signed = (tiers: Record<string, string>) => {
  const s = fresh();
  s.flags.first_budget_signed = true;
  for (const [ministry, tier] of Object.entries(tiers)) s.flags['budget.' + ministry] = tier;
  return s;
};

describe('Services not delivered lower order and confidence, and output with them', () => {
  it('a service department below its inherited total holds order and the business sector\'s opinion lower; the inherited totals hold nothing', () => {
    const inherited = signed({});
    const before = { mood: inherited.actors.business!.base.loyalty };
    const heldOn = (s: GameState, region: string) => Number(s.flags['standing.services.stability.' + region] ?? 0);
    upkeepTurn(inherited);
    expect(heldOn(inherited, 'ibicui')).toBe(0);
    expect(inherited.actors.business!.base.loyalty).toBeCloseTo(before.mood);
    // the clinics cut to nothing: one department's whole gap
    const clinics = signed({ health: 'cut' });
    upkeepTurn(clinics);
    for (const region of Object.values(clinics.regions)) expect(region.base.stability).toBeCloseTo(inherited.regions[region.id]!.base.stability + A.serviceOrder);
    expect(clinics.actors.business!.base.loyalty).toBeCloseTo(before.mood + A.serviceConfidence);
    // it is a level, not a sum: a second turn adds nothing more
    upkeepTurn(clinics);
    expect(heldOn(clinics, 'ibicui')).toBeCloseTo(A.serviceOrder);
    // all three: three times as much; paying for them again gives all of it back
    const all = signed({ health: 'cut', education: 'cut', planning: 'cut' });
    upkeepTurn(all);
    expect(heldOn(all, 'tapira')).toBeCloseTo(3 * A.serviceOrder);
    for (const ministry of ['health', 'education', 'planning']) all.flags['budget.' + ministry] = 'regular';
    upkeepTurn(all);
    expect(heldOn(all, 'tapira')).toBe(0);
    expect(all.actors.business!.base.loyalty).toBeCloseTo(before.mood);
  });

  it('a government that cuts every department shrinks within the term, with no event at all', () => {
    const run = (tier: 'cut' | 'low') => {
      const s = signed(Object.fromEntries(content.ministries.map(m => [m.id, tier])));
      const start = output(s);
      const order = Object.values(s.regions).reduce((sum, r) => sum + r.stability * r.population, 0);
      for (let turn = 0; turn < 18; turn++) { upkeepTurn(s); growthTurn(s); simulateTurn(s); }
      return { gdp: output(s) / start - 1, order: Object.values(s.regions).reduce((sum, r) => sum + r.stability * r.population, 0) - order, mood: s.actors.business!.loyalty };
    };
    const cut = run('cut'), inherited = run('low');
    // measured: -10.3% against +10.1% (before this pass the same eighteen turns stood still at +2.5%)
    expect(cut.gdp).toBeLessThan(-0.05);
    expect(inherited.gdp).toBeGreaterThan(0.05);
    expect(cut.order).toBeLessThan(inherited.order);
    expect(cut.mood).toBeLessThan(inherited.mood - 2);
  });
});

describe('Files nobody opens', () => {
  it('each arc being neglected holds order and confidence lower, up to a cap; attending gives it back', () => {
    const s = fresh();
    const before = { order: s.regions.mognagna!.base.stability, mood: s.actors.business!.base.loyalty };
    absentTurn(s);
    expect(s.regions.mognagna!.base.stability).toBe(before.order);
    // the crisis table counts the turn ends an arc was neglected (src/core/crisis.ts)
    s.crisis.nf_mobilization = { meter: 1, fired: false, signalled: false, neglect: 3 };
    s.crisis.faith_unrest = { meter: 1, fired: false, signalled: false, neglect: 1 };
    // an arc whose crisis already fired leaves its own mark and is not counted here
    s.crisis.strikes = { meter: 9, fired: true, signalled: true, neglect: 4 };
    expect(neglectedArcs(s)).toBe(2);
    absentTurn(s);
    for (const region of Object.values(s.regions)) expect(region.base.stability - fresh().regions[region.id]!.base.stability).toBeCloseTo(2 * A.neglectOrder);
    expect(s.actors.business!.base.loyalty).toBeCloseTo(before.mood + 2 * A.neglectConfidence);
    // the meeting is taken: the count starts again from nothing and what was held is returned
    s.crisis.nf_mobilization!.neglect = 0;
    s.crisis.faith_unrest!.neglect = 0;
    absentTurn(s);
    expect(s.regions.mognagna!.base.stability).toBeCloseTo(before.order);
    expect(s.actors.business!.base.loyalty).toBeCloseTo(before.mood);
    // many arcs at once stop at the cap
    for (let i = 0; i < 12; i++) s.crisis['arc' + i] = { meter: 0, fired: false, signalled: false, neglect: 1 };
    absentTurn(s);
    expect(s.regions.mognagna!.base.stability).toBeCloseTo(before.order + A.neglectMax * A.neglectOrder);
  });

  it('an arc that is not live is not being neglected', () => {
    const s = fresh();
    // chapter 1: the Front's meter is kept from chapter 4; its neglect count must not run before that
    s.crisis.nf_mobilization = { meter: 0, fired: false, signalled: false, neglect: 5 };
    evaluateCrises(s, content.crises);
    expect(s.crisis.nf_mobilization!.neglect).toBe(0);
  });
});

describe('The crises read the country', () => {
  it('`since.` reads how far a simulated quantity moved since inauguration day', () => {
    const s = fresh();
    // (a neighbour with no recorded trade settles on the first turn; from then on nothing has moved)
    simulateTurn(s);
    for (const expr of ['since.relation.mondrath', 'since.aggressiveness.tarev', 'since.opinion.nf', 'since.capacity.nf', 'since.stability']) expect(num(s, expr), expr).toBeCloseTo(0);
    applyEffect(s, { type: 'country', country: 'mondrath', stat: 'relation', delta: -2 });
    applyEffect(s, { type: 'country', country: 'tarev', stat: 'aggressiveness', delta: 2, rv: true });
    applyEffect(s, { type: 'actor', actor: 'nf', stat: 'capacity', delta: 4, rv: true });
    applyEffect(s, { type: 'actor', actor: 'nf', stat: 'loyalty', delta: 2, rv: true });
    expect(num(s, 'since.aggressiveness.tarev')).toBeCloseTo(2);
    expect(num(s, 'since.capacity.nf')).toBeCloseTo(4);
    expect(num(s, 'since.opinion.nf')).toBeCloseTo(2);
    expect(num(s, 'since.relation.mondrath')).toBeCloseTo(-2, 0);
  });

  it('the Strait reads Mondrath: his readiness to act and the relation, whatever letter moved them', () => {
    const calm = fresh();
    const base = meter(calm, 'strait_escalation');
    // a protest, as its scene writes it: readiness +2 for good, the relation -1
    const protest = fresh();
    applyEffect(protest, { type: 'country', country: 'mondrath', stat: 'aggressiveness', delta: 2, rv: true });
    applyEffect(protest, { type: 'country', country: 'mondrath', stat: 'relation', delta: -1 });
    expect(meter(protest, 'strait_escalation') - base).toBeCloseTo(3);
    // the flags that say which letter was sent move nothing by themselves
    const flagged = fresh();
    Object.assign(flagged.flags, { mondrath_reply: 2, mondrath_note: 'rebuke' });
    expect(meter(flagged, 'strait_escalation')).toBeCloseTo(base);
    // the trade protocol: the relation +2, readiness -1
    const trade = fresh();
    applyEffect(trade, { type: 'country', country: 'mondrath', stat: 'relation', delta: 2 });
    applyEffect(trade, { type: 'country', country: 'mondrath', stat: 'aggressiveness', delta: -1, rv: true });
    expect(meter(trade, 'strait_escalation') - base).toBeCloseTo(-3);
    // strength deters through his readiness: it rests lower as the armed forces grow, and drifts there
    const armed = fresh();
    armed.nation.militaryProwess! += 10;
    for (let i = 0; i < 12; i++) simulateTurn(armed);
    for (let i = 0; i < 12; i++) simulateTurn(calm);
    expect(meter(armed, 'strait_escalation')).toBeLessThan(meter(calm, 'strait_escalation') - 1);
  });

  it('the river reads Tarev; a joint patrol keeps a term of its own', () => {
    const base = meter(fresh(), 'tarev_border');
    const pressed = fresh();
    applyEffect(pressed, { type: 'country', country: 'tarev', stat: 'aggressiveness', delta: 2, rv: true });
    applyEffect(pressed, { type: 'country', country: 'tarev', stat: 'relation', delta: -2 });
    // (its readiness also weighs by its level, as before: 0.5 a point)
    expect(meter(pressed, 'tarev_border') - base).toBeCloseTo(2 * 1 + 2 * 0.5 + 2 * 0.5);
    const stance = fresh();
    Object.assign(stance.flags, { tarev_stance: 'pressure', tarev_stance_known: true });
    expect(meter(stance, 'tarev_border')).toBeCloseTo(base);
    const joint = fresh();
    Object.assign(joint.flags, { tarev_stance: 'joint', tarev_stance_known: true });
    expect(meter(joint, 'tarev_border')).toBeCloseTo(base - 1.5);
  });

  it('the Front\'s meter reads the Front\'s own standing and Solano\'s charge', () => {
    const base = meter(fresh(), 'nf_mobilization');
    const stronger = fresh();
    applyEffect(stronger, { type: 'actor', actor: 'nf', stat: 'capacity', delta: 4, rv: true });
    expect(meter(stronger, 'nf_mobilization') - base).toBeCloseTo(2);
    // the flag of a refused channel moves nothing by itself any more; the meeting never taken still does
    const refused = fresh();
    refused.flags.nf_channel = 'refused';
    expect(meter(refused, 'nf_mobilization') - base).toBeCloseTo(-2.5);
    const charged = fresh();
    charged.flags.foreign_charge = 4;
    expect(meter(charged, 'nf_mobilization') - base).toBeCloseTo(4 * 0.2);
    // a pact raises the Front's opinion of her by two for good: half of what it takes off is read there
    const pact = fresh();
    pact.flags.nf_pact = 'tekoku';
    pact.flags.nf_channel = 'tekoku';
    applyEffect(pact, { type: 'actor', actor: 'nf', stat: 'loyalty', delta: 2, rv: true });
    expect(meter(pact, 'nf_mobilization') - meter(refused, 'nf_mobilization')).toBeCloseTo(-1.5 - 2 * 0.75 - 2 * 0.15);
  });

  it('the Avros meter reads graft, and the vigil the Faith Front\'s opinion', () => {
    const s = fresh();
    const avros = meter(s, 'avros');
    s.flags.corruption = 2;
    expect(meter(s, 'avros') - avros).toBeCloseTo(2);
    // what Justice leaves unprosecuted weighs on it too
    s.nation.graft = 3.5; s.nation.graftDeeds = 2;
    expect(meter(s, 'avros') - avros).toBeCloseTo(3.5);
    const vigil = fresh();
    const before = meter(vigil, 'faith_unrest');
    applyEffect(vigil, { type: 'actor', actor: 'fff', stat: 'loyalty', delta: 2, rv: true });
    // 0.3 a point of its opinion as before, and 0.35 a point gained since inauguration day
    expect(meter(vigil, 'faith_unrest') - before).toBeCloseTo(-2 * 0.3 - 2 * 0.35);
  });
});
