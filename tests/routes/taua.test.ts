import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';

const watch = [/taua|great_project|project[12]_(awarded|held|operating)/];
const relevant = (scene: string) => /taua|award|project-second|campaign-ibira|delivery-late/.test(scene);
const hear = /yard|landing|hearing|signed|unsigned|boundary|communit/i;

function trace(name: string, route: Route) {
  const result = runRoute({ watch, hear, ...route });
  if (process.env.TRACE) {
    console.log(`\n### ${name}\n\n${formatTrace(result, step => relevant(step.scene))}\n`);
    console.log(`missed: ${result.missed.filter(relevant).join(', ') || '—'}; warnings: ${result.warnings.join(' | ') || '—'}`);
  }
  return result;
}

// Railway first (held), rare earths reopened in round two.
function secondMine(scope: RegExp | undefined): Route {
  return {
    skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce', ...(scope ? [] : ['region-taua-second-scope'])],
    first: ['region-taua-second-scope', 'term-campaign-ibira'],
    picks: {
      'p1-great-project': [/national railway/i],
      'term-award-1-4': [/keep the railway unsigned/i],
      'term-project-second': [/rare earths/i],
      'region-taua-second-scope': scope ? [scope] : [],
      'term-award-2-1': [/cleared yard/i],
      'term-nomination': [/popular movement/i],
    },
  };
}

describe('Tauá: the second-round scope', () => {
  it('cleared yard as the limit, then the round-two order', () => {
    const { game } = trace('T1 rail held → mine in round two → cleared yard', secondMine(/use the cleared yard/i));
    expect(game.state.flags.taua_second_scope).toBe('yard');
    expect(game.state.flags.project2_awarded).toBe(1);
    expect(game.state.flags.taua_award_scope).toBe('yard');
  });

  it('hold for the third landing\'s hearing', () => {
    const { game, steps } = trace('T2 rail held → mine in round two → hearing', secondMine(/third landing's hearing/i));
    expect(game.state.flags.project2_held).toBe(true);
    expect(steps.some(s => s.scene === 'term-award-2-1')).toBe(false);
    expect(steps.find(s => s.scene === 'term-delivery-late')?.heard.join()).toMatch(/third landing/i);
  });

  it('scope scene never opened', () => {
    const { game, steps } = trace('T3 rail held → mine in round two → scope skipped', secondMine(undefined));
    expect(steps.some(s => s.scene === 'term-award-2-1')).toBe(false);
    expect(game.state.flags.project2_held).toBe(true);
    expect(game.state.flags.taua_second_scope).toBe('unreviewed');
    expect(steps.find(s => s.scene === 'term-delivery-late')?.heard.join()).toMatch(/deadline we still hadn't heard from the palace how much of it to include/i);
    if (process.env.TRACE) console.log('project2 flags', game.state.flags.project2_awarded, game.state.flags.project2_held, steps.find(s => s.scene === 'term-delivery-late')?.heard);
  });
});
