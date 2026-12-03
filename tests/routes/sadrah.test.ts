import { gameAt, play } from './round2-labour-projects.test';
import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';

const watch = [/zharan|pryce_financing|project_financing|great_project|project[12]_(awarded|held)|rail_|sadrah/];
const relevant = (scene: string) => /sadrah|pryce|financing|award|project-second|great-project|delivery-late|final|epilogue/.test(scene);

function trace(name: string, route: Route) {
  const result = runRoute({ watch, ...route });
  if (process.env.TRACE) {
    console.log(`\n### ${name}\n\n${formatTrace(result, step => relevant(step.scene) || step.changes.length > 0)}\n`);
    console.log(`missed: ${result.missed.filter(relevant).join(', ') || '—'}; warnings: ${result.warnings.length}`);
  }
  return result;
}

const rail = { 'p1-great-project': [/national railway/i] };

describe('Sadrah: from an agreement in principle to financing', () => {
  it.each([
    [/register the shared window/i, true],
    [/wait for a berth/i, false],
  ] as const)('keeps loads off the export tally until the port clears them (%s)', (choice, registered) => {
    const { game, steps } = runRoute({
      setup: game => {
        game.state.chapter = 5;
        game.state.flags.project1_operating = 4;
        game.state.flags.rail_equipment_loan_drawn = true;
        game.state.flags.strike_unresolved = true;
      },
      picks: {
        'term-export-order': [/sign the zharani order/i],
        'term-export-port-clearance': [choice],
      },
    });
    expect(steps.some(step => step.scene === 'term-export-port-clearance')).toBe(true);
    // waiting is slower, not permanent: the port assigns a berth three turns after the decision
    const f = game.state.flags;
    expect(Boolean(f.rail_export_port_clearance)).toBe(registered);
    expect(Boolean(f.rail_export_berth_assigned)).toBe(!registered);
    expect(f.rail_export_dispatched).toBe(true);
    expect(Number(f.export_turns ?? 0)).toBeGreaterThan(0);
    expect(f.rail_export_suspended).toBe(false);
  });

  it('ships fewer turns after waiting for a berth than after registering the shared window', () => {
    const turns = (choice: RegExp) => Number(runRoute({
      setup: game => { game.state.chapter = 5; Object.assign(game.state.flags, { project1_operating: 4, rail_equipment_loan_drawn: true, strike_unresolved: true }); },
      picks: { 'term-export-order': [/sign the zharani order/i], 'term-export-port-clearance': [choice] },
    }).game.state.flags.export_turns ?? 0);
    expect(turns(/wait for a berth/i)).toBeLessThan(turns(/register the shared window/i));
  });

  it('draws the early equipment loan at award and ships only after the yard opens', () => {
    const { game, steps } = runRoute({
      first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order'],
      picks: {
        ...rail,
        'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
        'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
        'diplomacy-financing-return': [/equipment-only offer/i],
        'term-award-1-4': [/existing yard with the zharani/i],
        'p3-crisis-strikes': [/i'll decree what the treasury can pay/i],
        'term-export-order': [/sign the zharani order/i],
        'term-export-dispatch': [/keep the reserved export schedule/i],
      },
    });
    expect(game.state.flags.rail_equipment_loan_drawn).toBe(true);
    expect(steps.find(step => step.scene === 'diplomacy-financing-return')?.changes.join()).not.toMatch(/debt:|FC:/);
    expect(steps.find(step => step.scene === 'term-award-1-4')?.changes.join()).toMatch(/debt:/);
    const opening = steps.findIndex(step => step.changes.some(change => /^project1_operating:/.test(change)));
    const order = steps.findIndex(step => step.scene === 'term-export-order');
    const shipment = steps.find(step => step.scene === 'term-export-dispatch');
    expect(opening).toBeGreaterThan(-1);
    expect(order).toBeGreaterThan(opening);
    expect(Number(steps[order]?.at)).toBeLessThan(6.1);
    expect(Number(shipment?.at)).toBeGreaterThan(Number(steps[order]?.at));
  });

  it('rail, memorandum, smaller quote, railway again in round two, signed equipment loan', () => {
    const { game } = trace('S1 memorandum → smaller quote → second railway → loan', {
      first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return'],
      picks: {
        ...rail,
        'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
        'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
        'diplomacy-financing-return': [/smaller foreign quote/i],
        'term-project-second': [/national railway/i],
        'term-award-2-4': [/zharani equipment loan/i],
        'p3-crisis-strikes': [/i'll decree what the treasury can pay/i],
        'term-export-order': [/sign the zharani order/i],
        'term-export-dispatch': [/accept one shared departure/i],
      },
    });
    expect(game.state.flags.rail_equipment_loan_drawn).toBe(true);
    expect(game.state.flags.rail_export_dispatched).toBe(true);
    expect(game.state.flags.rail_export_review).toBe('released');
  });

  it('rail, memorandum, domestic estimate to the first award', () => {
    const { game } = trace('S2 memorandum → domestic estimate → first award', {
      first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return'],
      picks: {
        ...rail,
        'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
        'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
        'diplomacy-financing-return': [/send the domestic estimate/i],
        'term-award-1-4': [/existing yard/i],
      },
    });
    expect(game.state.flags.project1_awarded).toBe(4);
  });

  it('lets Lara approach both lenders after meeting Pryce first', () => {
    const { game } = trace('S3 Pryce first, then request both offers', {
      first: ['p2-pryce', 'diplomacy-financing-request', 'p2-sadrah', 'diplomacy-financing-return'],
      picks: {
        ...rail,
        'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
        'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /pryce for the federation/i, /treasury follow up/i],
      },
      until: 6.3,
    });
    expect(game.state.flags.pryce_financing_project).toBe(4);
    expect(game.state.flags.zharan_financing_project).toBe(4);
  });

  it('rail, memorandum, financing closed and capital reserved: no award in round one, no loan offer in round two', () => {
    const { game, steps } = trace('S6 memorandum → close the request → second railway', {
      first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return'],
      picks: {
        ...rail,
        'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
        'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
        'diplomacy-financing-return': [/close the financing request/i],
        'term-project-second': [/national railway/i],
        'term-award-2-4': [/zharani equipment loan/i, /existing yard/i],
      },
    });
    expect(game.state.flags.project1_held).toBe(true);
    expect(game.state.flags.project1_awarded).toBeUndefined();
    expect(steps.some(s => s.scene === 'term-award-1-4')).toBe(false);
    expect(steps.find(s => s.scene === 'term-award-2-4')?.choices.join()).not.toMatch(/zharani/i);
    expect(game.state.flags.rail_equipment_loan_drawn).toBeUndefined();
    expect(game.state.flags.project2_awarded).toBe(4);
  });

  it('mine, memorandum, smaller quote, rare earths again in round two', () => {
    trace('S4 mine memorandum → smaller quote → second mine', {
      first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return'],
      picks: {
        'p1-great-project': [/rare earths/i],
        'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
        'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
        'diplomacy-financing-return': [/smaller foreign quote/i],
        'term-project-second': [/rare earths/i],
      },
      until: 6.3,
    });
  });

});

describe('Sadrah regressions', () => {
  it.each([[/domestic estimate/i, 'domestic'], [/hold the financing decision/i, 'reserve']])('the financing request can end after %s (declined envoy, no Pryce)', (choice, instruction) => {
    const { game } = trace('S5 declined at the envoy meeting', {
      first: ['p2-sadrah', 'diplomacy-financing-request'],
      picks: {
        ...rail,
        'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /finance this itself/i],
        'diplomacy-financing-request': [choice],
      },
      until: 3.3,
    });
    expect(game.state.flags.project_financing_instruction).toBe(instruction);
    expect(game.state.flags.zharan_financing_project).toBeUndefined();
  });
});

describe('The foreign papers at the last interview', () => {
  it('distinguishes an open berth, an active refusal, a skipped meeting and loan collateral', () => {
    function interview(port: string, attended: boolean, refinanced = false) {
      const game = gameAt(8, 2, { candidate: true, campaign_active: true, zharan_port: port });
      if (attended) game.state.completedScenes.push('power-sadrah-port');
      if (refinanced) game.state.flags.debt_second = 'zharan';
      return play(game, 'term-last-interview', [/outstanding requests/i, /reader.s question/i]).lines.join('\n');
    }
    expect(interview('berth', true)).toContain('no place ahead of another customer');
    expect(interview('refused', true)).toContain('without a berth or a lease');
    expect(interview('refused', false)).not.toContain('shipping agent');
    expect(interview('lease', false, true)).toContain('behind those payments');
    expect(interview('berth', true, true)).not.toContain('no place ahead of another customer');
  });
});
