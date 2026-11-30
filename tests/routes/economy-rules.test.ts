import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { simulateTurn } from '../../src/core/turn';
import { applyEffect } from '../../src/core/effects';
import { Game } from '../../src/game/game';
import { GROWTH_TUNING, nationalGrowth } from '../../src/game/growth';

// Permanent checks for the economy rules of the author's direction D4 (docs/story/arcs/_MERGED-PROPOSAL.md) and of
// economy-state.md / economy-market.md, in the order they were built. The shape they produce over a whole term is
// measured in economy-shape.test.ts.

describe('Business confidence is structure (economy-state T1)', () => {
  const settle = (game: Game, turns = 12) => { for (let i = 0; i < turns; i++) simulateTurn(game.state); };

  it('the business sector and the unions have compasses, on opposite sides of the economic axis', () => {
    const { actors } = Game.newGame(content).state;
    expect(actors.business!.compass!.ECON).toBeLessThan(0);
    expect(actors.unions!.compass!.ECON).toBeGreaterThan(0);
    expect(actors.business!.relevance!.ECON).toBe(1);
  });

  it('their opinion rests where Lara\'s economic line puts it instead of decaying back', () => {
    const still = Game.newGame(content), statist = Game.newGame(content), market = Game.newGame(content);
    const start = still.state.actors.business!.loyalty;
    for (const [game, delta] of [[statist, 3], [market, -3]] as const) {
      applyEffect(game.state, { type: 'compass', axis: 'ECON', delta });
      // a one-time change of opinion, as a scene writes it
      applyEffect(game.state, { type: 'actor', actor: 'business', stat: 'loyalty', delta: delta > 0 ? -2 : 2 });
    }
    for (const game of [still, statist, market]) settle(game);
    expect(still.state.actors.business!.loyalty).toBeCloseTo(start);
    expect(statist.state.actors.business!.loyalty).toBeLessThan(start - 0.5);
    expect(market.state.actors.business!.loyalty).toBeGreaterThan(start + 0.5);
    // the unions move the other way
    expect(statist.state.actors.unions!.loyalty).toBeGreaterThan(market.state.actors.unions!.loyalty);
  });

  it('growth has a confidence part: business opinion against its value at the start of the term, capped', () => {
    const { state } = Game.newGame(content);
    const business = state.actors.business!;
    expect(nationalGrowth(state).parts.confidence).toBe(0);
    const base = nationalGrowth(state).rate;
    business.loyalty -= 3;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(-3 * GROWTH_TUNING.confidence);
    expect(nationalGrowth(state).rate).toBeCloseTo(base - 3 * GROWTH_TUNING.confidence);
    business.loyalty += 5;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(2 * GROWTH_TUNING.confidence);
    business.loyalty = 10;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(GROWTH_TUNING.confidenceCap);
    business.loyalty = -10;
    expect(nationalGrowth(state).parts.confidence).toBeCloseTo(-GROWTH_TUNING.confidenceCap);
  });
});
