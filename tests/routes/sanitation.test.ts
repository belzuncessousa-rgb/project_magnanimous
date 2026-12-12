import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';

const promise = {
  'p1-tamarin': [/marco's kitchen instead/i],
  'p1-great-project': [/housing and sanitation/i],
};
const estimate = [/has the report covered/i, /bring me an estimate/i, /decide how to follow up/i];

function sanitationRoute(picks: Route['picks'], extra: Route = {}) {
  return runRoute({
    ...extra,
    first: ['term-campaign-ibicui'],
    hear: /the tank|lower blocks|outstanding connections|next order|put our street/i,
    picks: {
      ...promise,
      'term-nomination': [/popular movement/i],
      'term-campaign-ibicui': [/public handover list/i],
      ...picks,
    },
  });
}

describe('Sanitation work orders', () => {
  it('puts the upper lane into the first phase after a site estimate', () => {
    const { game, steps } = sanitationRoute({
      'p2-site-tamarin': estimate,
      'term-award-1-6': [/work order for tamarin/i],
    });
    expect(game.state.flags.sanitation_first_service).toBe('upper_lane');
    expect(game.state.flags.sanitation_remaining_published).toBe(true);
    expect(steps.find(step => step.scene === 'term-late-family')?.heard.join()).toMatch(/took the tank away/i);
    expect(steps.find(step => step.scene === 'term-campaign-ibicui')?.heard.join()).toMatch(/connection cards on the upper lane/i);
    expect(steps.find(step => step.scene === 'term-epilogue')?.heard.join()).toMatch(/lower blocks' outstanding connections/i);
  });

  it('can leave the promised street waiting when Lara signs for the lower blocks', () => {
    const { game, steps } = sanitationRoute({
      'term-award-1-6': [/work order for the lower blocks/i],
    }, { skip: ['p2-site-tamarin'] });
    expect(game.state.flags.tamarin_first_phase_estimate).toBeUndefined();
    expect(game.state.flags.sanitation_first_service).toBe('lower_blocks');
    expect(steps.find(step => step.scene === 'term-late-family')?.heard.join()).toMatch(/lower blocks.*split the tank bill three ways/i);
    expect(steps.find(step => step.scene === 'term-campaign-ibicui')?.heard.join()).toMatch(/still on the tanks up here/i);
  });

  it('reoffers the upper lane after a reserved first order and a new appraisal', () => {
    const { game, steps } = sanitationRoute({
      'term-award-1-6': [/reserve the capital/i],
      'term-project-second': [/housing and sanitation/i],
      'term-award-2-6': [/work order for tamarin/i],
    }, { skip: ['p2-site-tamarin'] });
    expect(game.state.flags.project1_held).toBe(true);
    expect(game.state.flags.project2_awarded).toBe(6);
    expect(game.state.flags.sanitation_first_service).toBe('upper_lane');
    expect(steps.find(step => step.scene === 'term-campaign-ibicui')?.heard.join()).toMatch(/connection cards on the upper lane/i);
  });
});
