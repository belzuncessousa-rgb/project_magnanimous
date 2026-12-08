import { describe, expect, it } from 'vitest';
import { runRoute } from './harness';

function titleRoute(route: RegExp, title: RegExp, until?: number) {
  return runRoute({
    until,
    first: ['term-campaign-mognagna'],
    hear: /corrected boundary|buyer.s name|nothing.s changed in the register|collected water|still need a date|registry has sent/i,
    picks: {
      'region-mognagna-route': [route],
      'region-mognagna-land-register': [title],
      'region-mognagna-title-report': [/publish the permitted findings/i, /send their confirmation/i],
      'term-nomination': [/popular movement/i],
      'term-campaign-mognagna': [/registrar.s public review procedure/i],
    },
  });
}

describe('Mognagna land registry', () => {
  it('takes the hearing appropriation before issuing any order', () => {
    const { game, played, steps } = titleRoute(/transfer the route/i, /fund the registry/i, 6.3);
    expect(game.state.flags.mognagna_title).toBe('hearings');
    expect(game.state.flags.mognagna_title_resolution).toBeUndefined();
    expect(played).not.toContain('region-mognagna-title-report');
    expect(steps.find(step => step.scene === 'region-mognagna-land-register')?.changes).toEqual(
      expect.arrayContaining([expect.stringMatching(/^FC:/)]),
    );
  });

  it('delivers the first water collection when the earlier handover put the route at public offices', () => {
    const { game, steps } = titleRoute(/transfer the route/i, /fund the registry/i);
    expect(game.state.flags.mognagna_title_resolution).toBe('heard');
    expect(game.state.flags.mognagna_title_water).toBe('served');
    expect(steps.find(step => step.scene === 'region-mognagna-title-report')?.heard.join()).toMatch(/corrected boundary/i);
    expect(steps.find(step => step.scene === 'term-campaign-mognagna')?.heard.join()).toMatch(/collected water/i);
    expect(steps.find(step => step.scene === 'term-epilogue')?.heard.join()).toMatch(/registry has sent/i);
  });

  it('registers the voluntary sale while leaving a water referral waiting on the existing dispatch list', () => {
    const { game, steps } = titleRoute(/leave the current arrangement/i, /advance the filed voluntary/i);
    expect(game.state.flags.mognagna_title_resolution).toBe('registered');
    expect(game.state.flags.mognagna_title_water).toBe('waiting');
    expect(steps.find(step => step.scene === 'region-mognagna-title-report')?.heard.join()).toMatch(/buyer.s name/i);
    expect(steps.find(step => step.scene === 'term-campaign-mognagna')?.heard.join()).toMatch(/still need a date/i);
  });

  it('retains the claims and existing ownership if funding waits', () => {
    const { game, steps } = titleRoute(/transfer the route/i, /hold the question/i);
    expect(game.state.flags.mognagna_title_resolution).toBe('held');
    expect(game.state.flags.mognagna_title_water).toBeUndefined();
    expect(steps.find(step => step.scene === 'region-mognagna-title-report')?.heard.join()).toMatch(/nothing.s changed in the register/i);
  });
});
