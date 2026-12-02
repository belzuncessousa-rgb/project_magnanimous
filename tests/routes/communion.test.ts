import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('Communion meal services', () => {
  it.each([
    [/approve the eligible/i, 'two_kitchens'],
    [/return the proposal/i, 'market_kitchen'],
  ] as const)('records the authorized scope and its later opening (%s)', (choice, scope) => {
    const { game, steps } = runRoute({
      // R1: a programme needs an increased department total, and the total needs room under the ceiling
      deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular' } },
      picks: {
        'term-mandate-health': [/expand household transfers/i],
        'party-fff-centre': [/consider the communion/i, choice, /leave the centre/i],
        'party-fff-service-reply': [/approve the revised agreement/i, /keep the grant and the bill separate/i],
      },
    });
    expect(game.state.flags.communion_service_operating).toBe(scope);
    expect(steps.some(step => step.scene === 'party-fff-service-reply')).toBe(scope === 'market_kitchen');
    const opened = steps.find(step => step.changes.some(change => change.startsWith('communion_service_operating:')));
    expect(opened?.scene).toBe('(end of turn)');
  });
});

describe('Community centre audit', () => {
  it.each([
    [/refer the documented question/i, /issued a recovery notice/i],
    [/ask for the missing records/i, /no recovery notice/i],
  ] as const)('reports what the municipal auditor did after %s', (decision, report) => {
    const { game, steps } = runRoute({
      hear: /recovery notice/,
      // R1: a programme needs an increased department total, and the total needs room under the ceiling
      deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { justice: 'regular' } },
      picks: {
        'term-mandate-justice': [/staff the anti-corruption department/i],
        'party-fff-centre': [/review the records renata/i, decision, /finish the meeting/i],
        'party-centre-audit-reply': [/publish the procedural update/i],
      },
    });
    expect(game.state.flags.centre_audit_substantiated).toBe(true);
    expect(game.state.flags.centre_audit_reply).toBe('published');
    expect(steps.find(step => step.scene === 'party-centre-audit-reply')?.heard.join()).toMatch(report);
  });
});
