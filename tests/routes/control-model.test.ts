import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content, runRoute, type ControlPick, type Route } from './harness';
import { investmentRoute } from './builders';
import {
  concessionPayment, costFactor, growthAmplifier, privateShare, projectForm, projectIncome, projectIncomePerTurn, projectPrice, revenueFactor,
} from '../../src/core/control';
import { TUNING } from '../../src/core/tuning';
import { formulaFC, stateCost, stateIncome, taxRevenue } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';
import { Game } from '../../src/game/game';
import { growthTurn } from '../../src/game/growth';
import { advanceTermRecords, chargeProjectUpkeep, PROJECT_UPKEEP, termTurnsLeft } from '../../src/game/term';

// The control model (author's direction D4, second budget follow-up): who owns, who operates, who pays.
// One assertion block per rule of src/core/control.ts; the shape the rules give a whole term is in economy-shape.test.ts.

const C = TUNING.control;
const fresh = (): GameState => Game.newGame(content).state;
const output = (s: GameState) => Object.values(s.regions).reduce((sum, r) => sum + r.output, 0);
const scenesDir = resolve(__dirname, '../../content/scenes/term');
const awards = readdirSync(scenesDir).filter(f => /^term-award-\d-\d\.md$/.test(f));

/** a state with one project of round 1 operating under a form */
function operating(project: number, form?: 'state' | 'mixed' | 'private'): GameState {
  const state = fresh();
  state.flags.project1_awarded = project;
  state.flags.project1_operating = project;
  if (form) state.flags['control.project1'] = form;
  return state;
}

describe('Great Projects: the operating form', () => {
  it('a state company pays the whole price, a partnership part of it, a concession nothing', () => {
    for (const [round, prices] of Object.entries(C.project.price)) for (const [project, price] of Object.entries(prices)) {
      expect(projectPrice(Number(round), Number(project), 'state')).toBe(price);
      expect(projectPrice(Number(round), Number(project), 'private')).toBe(0);
      const mixed = projectPrice(Number(round), Number(project), 'mixed');
      expect(mixed).toBeGreaterThan(0);
      expect(mixed).toBeLessThan(price);
    }
  });

  it('the award scenes print the prices and payments of the tuning table, to one decimal', () => {
    expect(awards).toHaveLength(9);
    for (const file of awards) {
      const [, round, project] = /term-award-(\d)-(\d)/.exec(file)!.map(Number) as [number, number, number];
      const text = readFileSync(resolve(scenesDir, file), 'utf8');
      const option = (label: RegExp) => text.split('\n').find(line => /^\d+\. \*\*/.test(line) && label.test(line))!;
      const half = (x: number) => Math.round(x * 2) / 2;
      expect(option(/"A state company runs it\."/), file).toContain(`[cost: ${projectPrice(round, project, 'state')} FC]`);
      expect(option(/"A partnership with a private operator\."/), file).toContain(`[cost: ${half(projectPrice(round, project, 'mixed'))} FC]`);
      expect(option(/"A concession to a private operator\."/), file).toContain(`[gain: ${concessionPayment(round, project)} FC]`);
      expect(option(/"A concession to the foreign partner/), file).toContain(`[gain: ${concessionPayment(round, project, true)} FC]`);
      // Fontes says the same figures; nothing but money is shown
      expect(text).toContain(`We pay the ${projectPrice(round, project, 'state').toFixed(1)} now.`);
      expect(text).toContain(`We pay ${half(projectPrice(round, project, 'mixed')).toFixed(1)}, a private operator pays the rest`);
      expect(text).toContain(`The operator pays us ${concessionPayment(round, project).toFixed(1)} at signature`);
      // each form writes the control flag with the award, and the two ends move the compass by a full step
      expect(option(/"A state company runs it\."/)).toMatch(new RegExp(`\\[flag: project${round}_awarded = ${project}\\].*\\[flag: control\\.project${round} = state\\].*\\[\\+${C.econ.full} ECON\\]`));
      expect(option(/"A concession to a private operator\."/)).toMatch(new RegExp(`\\[flag: control\\.project${round} = private\\].*\\[-${C.econ.full} ECON\\]`));
      expect(option(/"A partnership with a private operator\."/)).not.toMatch(/ECON/);
    }
  });

  it('a state company earns every turn once it operates; a concession earns nothing; a partnership half', () => {
    for (const project of [1, 2, 3, 4, 5, 6]) {
      const income = C.project.income[project]!;
      expect(projectIncome(operating(project, 'state'))).toBe(income);
      expect(projectIncome(operating(project, 'mixed'))).toBe(income / 2);
      expect(projectIncome(operating(project, 'private'))).toBe(0);
    }
    // nothing before it operates
    const building = operating(1, 'state');
    delete building.flags.project1_operating;
    expect(projectIncome(building)).toBe(0);
    // the income reaches the Treasury's turn: income beyond taxes, inside formulaFC
    const mine = operating(1, 'state'), none = fresh();
    none.flags['control.project1'] = 'state'; // the same private share, no project
    none.flags.project1_awarded = 1;
    expect(stateIncome(mine) - taxRevenue(mine)).toBe(C.project.income[1]);
    expect(formulaFC(mine) - formulaFC(none)).toBeCloseTo(C.project.income[1]!);
  });

  it('the concession pays once, clearly less than the state company would earn over the rest of the term (3.3 and 6.1)', () => {
    // an award at 3.3 opens at 4.3 at the earliest (three turns of works, one saved by a fast builder or the works
    // office) and at 6.1 one turn later: the income counted is from the first operating turn to the end of the term
    const turns = content.chapters.reduce((sum, chapter) => sum + chapter.turns.length, 0);
    const index = (chapter: number, turn: number) => (chapter - 1) * 3 + turn;
    expect(turns).toBe(24);
    for (const [round, at, works] of [[1, index(3, 3), 3], [2, index(6, 1), 1]] as const) {
      const operatingTurns = turns - (at + works) + 1;
      for (const project of Object.keys(C.project.price[round]!).map(Number)) {
        const forgone = operatingTurns * projectIncomePerTurn(project, 'state');
        for (const foreign of [false, true]) {
          const payment = concessionPayment(round, project, foreign);
          expect(payment, `round ${round} project ${project}`).toBeGreaterThan(0);
          expect(payment, `round ${round} project ${project}`).toBeLessThan(0.5 * forgone);
        }
        // and net of the upkeep the state company carries, it still earns more than the concession paid
        expect(concessionPayment(round, project)).toBeLessThan(operatingTurns * (projectIncomePerTurn(project, 'state') - PROJECT_UPKEEP[project]!));
      }
    }
  });

  it('played: the same railway under the three forms: what the Treasury pays at 3.3 and receives later', () => {
    const play = (form: ControlPick) => {
      const cash: Record<string, number> = {};
      const { game, steps } = runRoute({ ...investmentRoute('rail', 'sign', 'none', 'hold', { control: { project1: form }, strike: 'avert' }), until: 6.1,
        setup: g => { const end = g.endTurn.bind(g); g.endTurn = () => { cash[`${g.state.chapter}.${g.state.turn}`] = stateIncome(g.state) - taxRevenue(g.state); return end(); }; } });
      const change = steps.find(s => s.scene === 'term-award-1-4')!.changes.find(c => c.startsWith('FC:'))!;
      const [before, after] = change.replace('FC: ', '').split(' → ').map(Number) as [number, number];
      return { paid: before - after, state: game.state, cash };
    };
    const state = play('state'), mixed = play('mixed'), concession = play('private');
    expect(state.paid).toBeCloseTo(65, 0);
    expect(mixed.paid).toBeCloseTo(39, 0);
    expect(concession.paid).toBeCloseTo(-15, 0);
    for (const run of [state, mixed, concession]) expect(run.state.flags.project1_operating).toBe(4);
    expect(projectForm(state.state, 1)).toBe('state');
    expect(state.cash['6.1']).toBe(6);
    expect(mixed.cash['6.1']).toBe(3);
    expect(concession.cash['6.1']).toBe(0);
    // the compass: +2 for the state company, -2 for the concession, nothing for the partnership
    expect(state.state.compass.ECON - mixed.state.compass.ECON).toBe(C.econ.full);
    expect(mixed.state.compass.ECON - concession.state.compass.ECON).toBe(C.econ.full);
    // output: the concession ahead of the partnership, the state company behind, already by 6.1
    expect(output(concession.state)).toBeGreaterThan(output(mixed.state));
    expect(output(mixed.state)).toBeGreaterThan(output(state.state));
  });

  it('the operator carries the upkeep, and a concession charges its users', () => {
    for (const [form, share] of [['state', 1], ['mixed', 0.5], ['private', 0]] as const) {
      const state = operating(4, form);
      chargeProjectUpkeep(state);
      expect(Number(state.flags['projects.upkeep_total'] ?? 0)).toBe(PROJECT_UPKEEP[4]! * share);
    }
    // the water system's living-conditions payoff at opening: whole under a state company, half under a concession
    const opening = (form: 'state' | 'private') => {
      const state = fresh();
      state.flags.project1_awarded = 3;
      state.flags['control.project1'] = form;
      state.flags.project1_due = state.turnIndex;
      const before = state.regions.mognagna!.col;
      advanceTermRecords(state);
      expect(state.flags.project1_operating).toBe(3);
      return state.regions.mognagna!.col - before;
    };
    expect(opening('state')).toBeCloseTo(2.5);
    expect(opening('private')).toBeCloseTo(2.5 * C.project.payoff.private!);
  });

  it('who builds and who operates are separate: a national consortium can build what a private operator runs', () => {
    const { game } = runRoute({ ...investmentRoute('mine', 'sign', 'none', 'hold', { control: { project1: 'private' }, picks: { 'p2-contractor': [/hear the options/i, /national consortium/i] } }), until: 4.1 });
    const f = game.state.flags;
    expect(f.contractor).toBe(1);
    expect(f.project1_awarded).toBe(1);
    expect(f['control.project1']).toBe('private');
    // the builder still sets the pace (one turn faster), the operator the money and the output
    expect(f.project1_due).toBe(9 + 2);
  });

  it('a foreign partner already on the works can take the concession, and pays more for it', () => {
    const run = (contractor: RegExp, form: ControlPick) => runRoute({ ...investmentRoute('rail', 'sign', 'none', 'hold', { control: { project1: form }, picks: { 'p2-contractor': [/hear the options/i, contractor] } }), until: 3.3 });
    const foreign = run(/open international tender/i, 'foreign');
    expect(foreign.game.state.flags['concession_foreign.project1']).toBe(true);
    expect(foreign.game.state.flags['control.project1']).toBe('private');
    expect(foreign.steps.find(s => s.scene === 'term-award-1-4')!.choices.join()).toMatch(/foreign partner/i);
    // without a foreign partner on the works the option is not offered (the harness falls back to the ordinary concession)
    const domestic = run(/direct contracts/i, 'foreign');
    expect(domestic.game.state.flags['concession_foreign.project1']).toBeUndefined();
    expect(concessionPayment(1, 4, true)).toBeGreaterThan(concessionPayment(1, 4));
  });

  it('a project under a concession grows its state most, under a state company least', () => {
    const grown = (form: 'state' | 'mixed' | 'private') => {
      const state = operating(1, form);
      // hold the national lever still so only the project's own terms differ
      state.flags['control.project1'] = form;
      const before = state.regions.ibira!.output;
      const amplifier = growthAmplifier(state);
      growthTurn(state);
      return (state.regions.ibira!.output / before - 1) / amplifier;
    };
    expect(grown('private')).toBeGreaterThan(grown('mixed'));
    expect(grown('mixed')).toBeGreaterThan(grown('state'));
  });
});

describe('The private share of the economy', () => {
  it('starts at the baseline and moves only with the choices that are listed', () => {
    const state = fresh();
    expect(privateShare(state)).toBe(C.privateBaseline);
    expect(growthAmplifier(state)).toBe(1);
    expect(revenueFactor(state)).toBe(1);
    expect(costFactor(state)).toBe(1);
    // funding a department or a programme does not move it
    for (const m of content.ministries) { state.flags['budget.' + m.id] = 'regular'; for (const i of m.initiatives) state.flags['initiative.' + i.id] = true; }
    expect(privateShare(state)).toBe(C.privateBaseline);
    const step = (set: (s: GameState) => void) => { const s = fresh(); set(s); return privateShare(s) - C.privateBaseline; };
    // the operating form of an awarded project (a form without an award counts for nothing)
    expect(step(s => { s.flags['control.project1'] = 'private'; })).toBe(0);
    expect(step(s => { s.flags.project1_awarded = 4; s.flags['control.project1'] = 'private'; })).toBe(C.share.project.private);
    expect(step(s => { s.flags.project2_awarded = 1; s.flags['control.project2'] = 'state'; })).toBe(C.share.project.state);
    expect(step(s => { s.flags.project1_awarded = 4; s.flags['control.project1'] = 'mixed'; })).toBe(0);
    // the tax reform: lower and simpler raises it, progressive lowers it, half when amended
    expect(step(s => { s.flags.tax_reformed = 2; })).toBe(C.share.taxReform[2]);
    expect(step(s => { s.flags.tax_reformed = 1; })).toBe(C.share.taxReform[1]);
    expect(step(s => { s.flags.tax_reformed = 2; s.flags['vote.tax_reform'] = 'watered'; })).toBe(C.share.taxReform[2]! / 2);
    // the lean state, and who builds
    expect(step(s => { s.flags.lean_state = true; })).toBe(C.share.leanState);
    expect(step(s => { s.flags.contractor = 3; })).toBe(C.share.contractor[3]);
    expect(step(s => { s.flags.contractor = 2; })).toBe(0);
    expect(C.share.project.private).toBeGreaterThan(0);
    expect(C.share.project.state).toBeLessThan(0);
    expect(C.share.taxReform[2]).toBeGreaterThan(0);
    expect(C.share.taxReform[1]).toBeLessThan(0);
  });

  const market = (): GameState => { const s = fresh(); s.flags.project1_awarded = 4; s.flags['control.project1'] = 'private'; s.flags.tax_reformed = 2; s.flags.lean_state = true; return s; };
  const statist = (): GameState => { const s = fresh(); s.flags.project1_awarded = 4; s.flags['control.project1'] = 'state'; s.flags.tax_reformed = 1; return s; };

  it('amplifies growth, and the amplification compounds', () => {
    const run = (state: GameState, turns: number) => { const start = output(state); for (let i = 0; i < turns; i++) { state.turnIndex++; growthTurn(state); } return output(state) / start - 1; };
    // the same rates and no project operating: only the lever differs
    const neutral = fresh(); neutral.flags.project1_awarded = 4; neutral.flags['control.project1'] = 'mixed';
    const lines = { market: market(), neutral, statist: statist() };
    for (const s of Object.values(lines)) { s.taxes.domestic = 0.3; delete s.flags.tax_reformed; }
    lines.market.flags.lean_state = true;
    expect(growthAmplifier(lines.market)).toBeGreaterThan(1);
    expect(growthAmplifier(lines.statist)).toBeLessThan(1);
    const early = { market: run(structuredClone(lines.market), 6), neutral: run(structuredClone(lines.neutral), 6), statist: run(structuredClone(lines.statist), 6) };
    const late = { market: run(lines.market, 24), neutral: run(lines.neutral, 24), statist: run(lines.statist, 24) };
    expect(late.market).toBeGreaterThan(late.neutral);
    expect(late.neutral).toBeGreaterThan(late.statist);
    // the gap widens faster than in proportion to time
    expect((late.market - late.statist) / (early.market - early.statist)).toBeGreaterThan(4);
  });

  it('state control gives the state more money each turn from the same output, and a fatter state to pay for', () => {
    const neutral = fresh(), m = market(), s = statist();
    expect(revenueFactor(s)).toBeGreaterThan(1);
    expect(revenueFactor(m)).toBeLessThan(1);
    // the same output and the same rates on all three
    expect(taxRevenue(s)).toBeGreaterThan(taxRevenue(neutral));
    expect(taxRevenue(neutral)).toBeGreaterThan(taxRevenue(m));
    expect(costFactor(s)).toBeGreaterThan(1);
    expect(costFactor(m)).toBeLessThan(1);
    // the statist state's own cost grows faster than its take: what it has left for services comes from its rates and
    // its companies
    const lean = fresh(); lean.flags.lean_state = true;
    expect(stateCost(s) / stateCost(neutral) - 1).toBeGreaterThan(taxRevenue(s) / taxRevenue(neutral) - 1);
    expect(stateCost(lean)).toBeLessThan(stateCost(neutral));
  });
});

describe('The compass moves with control, not with funding', () => {
  it('no ministry tier, programme or minister sitting carries an ECON shift', () => {
    const ministries = readFileSync(resolve(__dirname, '../../content/ministries.json'), 'utf8');
    expect(ministries).not.toMatch(/ECON/);
    for (const file of readdirSync(scenesDir).filter(f => /^term-mandate-/.test(f))) {
      const options = readFileSync(resolve(scenesDir, file), 'utf8').split('\n').filter(line => /^\d+\. \*\*/.test(line) && /\[flag: mandate\./.test(line));
      for (const line of options) expect(line, file).not.toMatch(/ECON/);
    }
    for (const m of content.ministries) for (const i of m.initiatives) {
      expect(JSON.stringify(i.once ?? []), i.id).not.toMatch(/ECON/);
    }
  });

  it('the tax reform is the tax leg of the same direction', () => {
    const text = readFileSync(resolve(__dirname, '../../content/scenes/p3/p3-tax-reform.md'), 'utf8');
    const option = (label: RegExp) => text.split('\n').find(line => /^\d+\. \*\*/.test(line) && label.test(line))!;
    expect(option(/Higher taxes on high incomes/)).toContain(`[+${C.econ.full} ECON]`);
    expect(option(/Lower and simpler taxes/)).toContain(`[-${C.econ.full} ECON]`);
    expect(option(/close the loopholes/)).not.toMatch(/ECON/);
  });
});

// keep the unused import honest: the term has 24 turns, which the concession arithmetic above relies on
describe('fixture', () => {
  it('a new term has 24 turns left', () => { expect(termTurnsLeft(fresh(), content)).toBe(24); });
});

export type { Route };
