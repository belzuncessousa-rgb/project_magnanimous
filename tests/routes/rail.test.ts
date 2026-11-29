import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';

const watch = [/rail_|great_project|project[12]_(awarded|held|operating|due)|campaign\.tapira/];
const relevant = (scene: string) => /site-rail|award|project-second|campaign-tapira/.test(scene);
const hear = /yard|alignment|loading|maps|lorries|two proposals|Tapira's|unsigned|signed offer/i;

function trace(name: string, route: Route) {
  const result = runRoute({ watch, hear, ...route });
  if (process.env.TRACE) {
    console.log(`\n### ${name}\n\n${formatTrace(result, step => relevant(step.scene))}\n`);
    console.log(`missed: ${result.missed.filter(relevant).join(', ') || '—'}; warnings: ${result.warnings.join(' | ') || '—'}`);
  }
  return result;
}

const alignment = {
  engineers: /use the engineers' alignment/i,
  state: /prioritize the state government's alternative/i,
  hearings: /hold consultations/i,
};

function railRoute(route: keyof typeof alignment, award: RegExp[], extra: Route['picks'] = {}): Route {
  return {
    skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
    first: ['term-campaign-tapira'],
    picks: {
      'p1-great-project': [/national railway/i],
      'p2-site-rail': [/establish the direction/i, alignment[route]],
      'term-award-1-4': award,
      'term-nomination': [/popular movement/i],
      ...extra,
    },
  };
}

describe('Railway: the first order after the site decision', () => {
  it('engineers\' alignment: Tapira\'s option is not offered, the existing yard is signed', () => {
    const { game, steps } = trace('R1 engineers → direct award', railRoute('engineers', [/tapira's alignment/i, /existing yard/i]));
    expect(game.state.flags.project1_awarded).toBe(4);
    expect(game.state.flags.rail_award_alignment).toBe('engineers');
    expect(game.state.flags.project1_operating).toBe(4);
    expect(steps.find(s => s.scene === 'term-award-1-4')?.choices.join()).toMatch(/existing yard/i);
  });

  it.each([['state', 'R2'], ['hearings', 'R3']] as const)('%s alignment: Tapira\'s order with published loading terms', (route, tag) => {
    const { game, steps } = trace(`${tag} ${route} → Tapira alignment`, railRoute(route, [/tapira's alignment/i]));
    expect(game.state.flags.project1_awarded).toBe(4);
    expect(game.state.flags.rail_award_alignment).toBe('tapira');
    const campaign = steps.find(s => s.scene === 'term-campaign-tapira');
    expect(campaign?.heard.join()).toMatch(/same charges posted/i);
  });

  it('hearings, hold, railway again at the second selection, Tapira order in round two', () => {
    const { game, steps } = trace('R4 hearings → hold → second railway → Tapira', railRoute('hearings', [/keep the railway unsigned/i], {
      'term-project-second': [/national railway/i],
      'term-award-2-4': [/tapira's alignment/i],
    }));
    expect(game.state.flags.project1_held).toBe(true);
    expect(game.state.flags.project2_awarded).toBe(4);
    expect(game.state.flags.rail_award_alignment).toBe('tapira');
    expect(steps.find(s => s.scene === 'term-project-second')?.heard.join()).toMatch(/stayed unsigned/i);
  });

  it('engineers, hold, a different second project: the campaign stop reports no order', () => {
    const { game, steps } = trace('R5 engineers → hold → sanitation in round two', railRoute('engineers', [/keep the railway unsigned/i], {
      'term-project-second': [/housing and sanitation/i],
    }));
    expect(game.state.flags.project1_held).toBe(true);
    expect(game.state.flags.project2_awarded).not.toBe(4);
    expect(steps.find(s => s.scene === 'term-campaign-tapira')?.heard.join()).toMatch(/two maps/i);
  });
});
