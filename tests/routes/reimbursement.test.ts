import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

describe('District reimbursement correction', () => {
  it.each([
    [/pay the verified district/i, 'paid'],
    [/leave the authorization open/i, 'authorized'],
  ] as const)('distinguishes authority from payment (%s)', (choice, status) => {
    const { game, steps } = runRoute({
      first: ['fiscal-payment-date', 'fiscal-senate-correction'],
      picks: {
        'fiscal-payment-date': [/prepare a funding correction/i],
        'fiscal-senate-correction': [/submit the reimbursement correction/i, choice],
      },
    });
    expect(game.state.flags['vote.fiscal_reimbursement']).toBe('passed');
    expect(game.state.flags.fiscal_reimbursement).toBe(status);
    const changes = steps.find(step => step.scene === 'fiscal-senate-correction')?.changes ?? [];
    expect(changes.some(change => change.startsWith('FC:'))).toBe(status === 'paid');
  });
});
