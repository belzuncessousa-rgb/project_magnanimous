// The fiscal rules (economy pass, December 2026; author's direction of 30 November): the debt meter and the debt
// crisis, unpaid bills, federalism in the formulas, idle cash and the government that does not operate. The first
// blocks read the rules on one state; the last plays whole terms through the real calendar.
// Run with TRACE=1 to print the tables (or `sh tools/measure-fiscal.sh`); TRACE=2 adds every line turn by turn;
// GOV=1 (GOV=2 with the election families) prints the governments of the election suite under the same columns.
import { describe, expect, it } from 'vitest';
import { content } from './harness';
import { balanced, debtLines, federal, lineTable, measureLine, nonOperating, nonOperatingCut, output, quietKeeps, turnTable, unfunded, unfundedBorrowed, unfundedTaxCut, type FiscalLine } from './fiscal-lines';
import { routes } from './economy-shape.test';
import { governments } from './election-governments';
import { sample } from './election-families';
import { Game } from '../../src/game/game';
import { chargeObligation } from '../../src/core/arrears';
import { arrearsGrowth, arrearsRatio, debtBurden, debtExcess, debtGrowth, debtMeterWords, debtState, federalCol, federalGrowth, federalTransfers, fiscalApproval, fiscalRevenue, fiscalStability, lendersClosed, lendingRoom, relativeOutput, riskPremium } from '../../src/core/fiscal';
import { test as holds } from '../../src/core/query';
import { TUNING } from '../../src/core/tuning';
import { formulaFC, interestRate, loyaltyRV, regionRV, simulateTurn } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';
import { debtLimits } from '../../src/game/debt';
import { growthTurn } from '../../src/game/growth';
import { upkeepShortfall, upkeepTurn } from '../../src/game/upkeep';

const M = TUNING.debt.meter;
/** a new game, with the meter set to rest where the first turn's growth left it (a new game has already grown once) */
const fresh = () => {
  const s = Game.newGame(content).state;
  s.nation.baseBurden = debtBurden(s);
  return s;
};
/** the same country owing enough more (or less) to stand `points` above (below) the inherited share */
const owing = (points: number): GameState => {
  const s = fresh();
  s.nation.debt = (s.nation.baseBurden! + points / 100) * fiscalRevenue(s) / TUNING.debt.interestRatePerTurn;
  return s;
};
const rest = (s: GameState) => {
  const regions = Object.values(s.regions);
  const mean = (pick: (rv: ReturnType<typeof regionRV>) => number) => regions.reduce((sum, r) => sum + pick(regionRV(s, r)), 0) / regions.length;
  return { approval: mean(rv => rv.approval), stability: mean(rv => rv.stability), business: loyaltyRV(s, s.actors.business!) };
};

describe('The debt meter (core/fiscal.ts)', () => {
  it('starts at rest: 11 of every 100 received go to interest, and nothing is felt', () => {
    const s = fresh();
    // on inauguration day itself the share is the designed 11%; the first turn's growth has moved it by a hair
    expect(Game.newGame(content).state.nation.baseBurden).toBeCloseTo(TUNING.resources.debtInterestShare, 6);
    expect(debtBurden(s)).toBeCloseTo(TUNING.resources.debtInterestShare, 2);
    expect(debtExcess(s)).toBeCloseTo(0, 6);
    expect(riskPremium(s)).toBeCloseTo(0, 9);
    expect(debtGrowth(s)).toBeCloseTo(0, 9);
    expect(debtState(s)).toBe('steady');
    expect(debtMeterWords(s).share).toBe('Of every 100 the Treasury receives, 11 go to interest. On inauguration day it was 11.');
    for (const r of Object.values(s.regions)) {
      expect(fiscalApproval(s, r)).toBeCloseTo(0, 9);
      expect(fiscalStability(s, r)).toBeCloseTo(0, 9);
    }
  });

  it('three levels: at the inherited burden, two points above it and four points above it', () => {
    const base = rest(owing(0)), strained = owing(2), crisis = owing(4);
    expect(debtExcess(strained)).toBeCloseTo(2, 6);
    const felt2 = 2 - M.tolerance, felt4 = 4 - M.tolerance;
    // the rate carries a premium
    expect(interestRate(strained)).toBeCloseTo(TUNING.debt.interestRatePerTurn + felt2 * M.premiumPerPoint, 8);
    expect(interestRate(crisis)).toBeGreaterThan(interestRate(strained));
    // business confidence and private investment fall
    expect(rest(strained).business).toBeCloseTo(base.business + M.business.stress * felt2, 6);
    expect(debtGrowth(strained)).toBeCloseTo(M.growth.stress * felt2, 6);
    expect(debtGrowth(crisis)).toBeLessThan(debtGrowth(strained));
    // every state's order and approval rest lower: about 2.6 points of approval at two points, about 5.6 at four
    expect(rest(strained).approval).toBeCloseTo(base.approval + M.approval.stress * felt2, 6);
    expect(rest(strained).stability).toBeCloseTo(base.stability + M.stability.stress * felt2, 6);
    expect(rest(crisis).approval).toBeCloseTo(base.approval + M.approval.stress * felt4, 6);
    expect(base.approval - rest(crisis).approval).toBeGreaterThan(5);
    // the words on the screens follow
    expect(debtState(owing(0))).toBe('steady');
    expect(debtState(strained)).toBe('strained');
    expect(debtState(owing(3))).toBe('refused');
    expect(debtState(crisis)).toBe('crisis');
    expect(debtMeterWords(strained).share).toMatch(/13 go to interest/);
  });

  it('lenders stop: the debt screen offers only what keeps the meter under their limit, then nothing', () => {
    const s = fresh();
    // at rest the Fund's whole offer (15% of the balance) fits under the limit
    expect(debtLimits(s).borrowMax).toBe(Math.floor(s.nation.debt! * TUNING.debt.borrowMaxShareOfBalance));
    expect(lendersClosed(s)).toBe(false);
    // two points up, what is left is less than the offer
    const strained = owing(2);
    expect(debtLimits(strained).borrowMax).toBeLessThan(Math.floor(strained.nation.debt! * TUNING.debt.borrowMaxShareOfBalance));
    expect(debtLimits(strained).borrowMax).toBeGreaterThan(0);
    expect(debtExcess(strained, debtLimits(strained).borrowMax)).toBeLessThanOrEqual(M.lendLimit + 1e-6);
    // at the limit and beyond, nothing
    const refused = owing(M.lendLimit + 0.2);
    expect(lendingRoom(refused)).toBe(0);
    expect(debtLimits(refused).borrowMax).toBe(0);
    expect(holds(refused, 'fiscal.lenders_closed')).toBe(true);
    expect(holds(s, 'fiscal.lenders_closed')).toBe(false);
  });

  it('paying down is rewarded through the same terms, inside their caps', () => {
    const base = rest(owing(0)), lighter = owing(-2), light = owing(-6);
    expect(interestRate(lighter)).toBe(TUNING.debt.interestRatePerTurn);
    expect(rest(lighter).approval).toBeCloseTo(base.approval + M.approval.relief * (2 - M.tolerance), 6);
    expect(rest(lighter).stability).toBeGreaterThan(base.stability);
    expect(rest(lighter).business).toBeGreaterThan(base.business);
    expect(debtGrowth(lighter)).toBeGreaterThan(0);
    expect(debtState(lighter)).toBe('eased');
    // the reward has a ceiling: a government cannot buy an election by owing nothing
    expect(rest(light).approval).toBeCloseTo(base.approval + M.approval.reliefCap, 6);
    expect(debtGrowth(light)).toBeCloseTo(M.growth.reliefCap, 6);
  });

  it('the creditors chosen in the third year are priced through the meter', () => {
    const at = (flags: Record<string, number | boolean | string>) => { const c = fresh(); Object.assign(c.flags, flags); return debtExcess(c); };
    // Zharan's cheaper money takes less of the receipts; a surcharge from the Fund takes more
    expect(at({ debt_rate_relief: 0.008 })).toBeLessThan(-2);
    expect(at({ fund_surcharge: true })).toBeGreaterThan(1);
    // a clean ledger eases it; a repudiation, and more so a suspension, stay on it for the rest of the term
    expect(at({ clean_ledger_rate: true })).toBeLessThan(-1);
    expect(at({ debt_repudiated: 'odious' })).toBeCloseTo(M.repudiated, 6);
    expect(at({ debt_default: true })).toBeCloseTo(M.suspended, 6);
    for (const flags of [{ debt_repudiated: 'odious' }, { debt_default: true }, { debt_downgrade: true }]) {
      const c = fresh();
      Object.assign(c.flags, flags);
      expect(debtLimits(c).borrowMax, JSON.stringify(flags)).toBe(0);
    }
  });
});

describe('The debt crisis (content/crises.json debt_crisis)', () => {
  it('fires through the meter: a shock at once, the downgrade for the rest of the term, and its scene', () => {
    const game = Game.newGame(content);
    const s = game.state;
    // chapter 3, a government four points above the inherited burden
    s.chapter = 3; s.turn = 1;
    s.nation.debt = (s.nation.baseBurden! + 0.04) * fiscalRevenue(s) / TUNING.debt.interestRatePerTurn;
    // one crisis fires at a turn end: the port's strike, which a president with no plan meets at 3.1, is set aside
    s.crisis.strikes = { meter: 0, fired: true, signalled: true };
    const approval = Object.fromEntries(Object.values(s.regions).map(r => [r.id, r.approval]));
    const business = s.actors.business!.loyalty;
    const { firedCrises } = game.endTurn();
    expect(firedCrises).toContain('debt_crisis');
    expect(s.flags.crisis_debt_crisis).toBe(true);
    expect(s.flags.debt_downgrade).toBe(true);
    // the shock: every state at once (the turn's own drift is at most a point), and the business sector
    for (const r of Object.values(s.regions)) expect(r.approval, r.id).toBeLessThan(approval[r.id]! + M.crisisShock.approval + 1.01);
    expect(s.actors.business!.loyalty).toBeLessThan(business - 1);
    // what lasts is the meter's: nobody lends, and the meter carries the downgrade
    expect(lendersClosed(s)).toBe(true);
    expect(debtState(s)).toBe('crisis');
    expect(game.availableScenes().map(scene => scene.id)).toContain('term-crisis-debt');
  });

  it('does not fire for a government at rest, or one that only borrowed what lenders allow', () => {
    for (const points of [0, M.lendLimit]) {
      const game = Game.newGame(content);
      game.state.chapter = 3; game.state.turn = 1;
      game.state.crisis.strikes = { meter: 0, fired: true, signalled: true };
      game.state.nation.debt = (game.state.nation.baseBurden! + points / 100) * fiscalRevenue(game.state) / TUNING.debt.interestRatePerTurn;
      expect(game.endTurn().firedCrises, String(points)).not.toContain('debt_crisis');
    }
  });

  it('the rescue lends once against the Fund\'s whole list; the suspension stops the interest and stays on the meter', () => {
    const rescue = Game.newGame(content);
    Object.assign(rescue.state.flags, { crisis_debt_crisis: true, debt_downgrade: true, arrears: 60, 'arrears.departments': 60 });
    const debt = rescue.state.nation.debt!, cash = rescue.state.resources.FC;
    rescue.state.flags.debt_crisis_response = 'rescue';
    rescue.completeScene('term-crisis-debt');
    expect(rescue.state.nation.debt).toBe(debt + 60 + M.rescueCushion);
    expect(rescue.state.resources.FC).toBe(cash + 60 + M.rescueCushion);
    const suspend = Game.newGame(content);
    suspend.state.flags.debt_crisis_response = 'suspend';
    suspend.completeScene('term-crisis-debt');
    expect(suspend.state.flags.debt_default).toBe(true);
    expect(interestRate(suspend.state)).toBe(0);
    expect(debtExcess(suspend.state)).toBeCloseTo(M.suspended, 6);
  });
});

describe('Unpaid bills (core/arrears.ts, core/fiscal.ts)', () => {
  it('a missed payment is felt at once, the overdue balance grows by its late fees, and it weighs double on the debt meter', () => {
    const s = fresh();
    const approval = s.regions.ibicui!.approval, stability = s.regions.ibicui!.stability;
    s.resources.FC = 0;
    const receipts = fiscalRevenue(s);
    chargeObligation(s, receipts / 4, 'departments');
    // a quarter of a turn's receipts unpaid: wages and suppliers
    expect(arrearsRatio(s)).toBeCloseTo(0.25, 6);
    expect(s.regions.ibicui!.approval).toBeCloseTo(approval + TUNING.arrears.missedApproval * 0.25, 6);
    expect(s.regions.ibicui!.stability).toBeCloseTo(stability + TUNING.arrears.missedStability * 0.25, 6);
    // the rest values of the states, the unions and the suppliers; output
    const clean = fresh();
    expect(regionRV(s, s.regions.tapira!).stability).toBeLessThan(regionRV(clean, clean.regions.tapira!).stability - 2);
    expect(loyaltyRV(s, s.actors.unions!)).toBeCloseTo(loyaltyRV(clean, clean.actors.unions!) + TUNING.arrears.unions * 0.25, 6);
    expect(arrearsGrowth(s)).toBeCloseTo(TUNING.arrears.growth * 0.25, 6);
    // the debt meter counts it twice: the same amount borrowed would move it half as far
    const borrowed = fresh();
    borrowed.nation.debt! += receipts / 4;
    expect(debtExcess(s)).toBeCloseTo(2 * debtExcess(borrowed), 6);
    // and it grows while it waits
    const owed = Number(s.flags.arrears);
    s.resources.FC = 0;
    simulateTurn(s);
    expect(Number(s.flags.arrears)).toBeGreaterThanOrEqual(owed * (1 + TUNING.arrears.penaltyRate) - 1e-9);
    expect(Number(s.flags.arrears_penalty_total)).toBeCloseTo(owed * TUNING.arrears.penaltyRate, 6);
    // the port's strike meter reads it
    const strikes = content.crises.find(c => c.id === 'strikes')!;
    expect(strikes.terms.some(t => t.expr === 'fiscal.arrears_ratio')).toBe(true);
  });
});

describe('Federalism in the formulas (core/fiscal.ts)', () => {
  const under = (finance?: string, authority?: string) => {
    const s = fresh();
    if (finance) s.flags['constitution.finance'] = finance;
    if (authority) s.flags['constitution.authority'] = authority;
    return s;
  };

  it('under the inherited rules nothing moves', () => {
    const s = under();
    expect(federalTransfers(s)).toBe(0);
    for (const r of Object.values(s.regions)) { expect(federalGrowth(s, r)).toBe(0); expect(federalCol(s, r)).toBe(0); }
  });

  it('retention: a share of what each state yields stays with it; rich states grow faster and poor states slower, as a share of their own output', () => {
    const s = under('retention');
    // the federal cost is a share of the domestic tax, about 2.0 a turn at the start, and it grows with the economy
    expect(federalTransfers(s)).toBeCloseTo(TUNING.federal.retentionShare * output(s) * s.taxes.domestic, 6);
    expect(formulaFC(under()) - formulaFC(s)).toBeCloseTo(federalTransfers(s), 6);
    const richer = under('retention');
    for (const r of Object.values(richer.regions)) r.output *= 1.5;
    expect(federalTransfers(richer)).toBeCloseTo(1.5 * federalTransfers(s), 6);
    // growth by output per person against the nation's
    const g = (id: string) => federalGrowth(s, s.regions[id]!);
    expect(relativeOutput(s, s.regions.tapira!)).toBeGreaterThan(0.8);
    expect(relativeOutput(s, s.regions.ibira!)).toBeLessThan(-0.6);
    expect(g('tapira')).toBeGreaterThan(0.2);
    expect(g('ibicui')).toBeGreaterThan(0.05);
    expect(g('mognagna')).toBeLessThan(-0.15);
    expect(g('ibira')).toBeLessThan(-0.15);
    // the growth engine applies it to each state's own output
    const plain = under();
    for (const state of [s, plain]) growthTurn(state);
    expect(s.regions.tapira!.output / plain.regions.tapira!.output).toBeGreaterThan(1.002);
    expect(s.regions.ibira!.output / plain.regions.ibira!.output).toBeLessThan(0.9985);
  });

  it('state authority over services pushes the same way; equalization does the reverse at a federal cost', () => {
    const retention = under('retention'), both = under('retention', 'state'), authority = under(undefined, 'state'), equal = under('equalization');
    const tapira = (s: GameState) => federalGrowth(s, s.regions.tapira!), ibira = (s: GameState) => federalGrowth(s, s.regions.ibira!);
    expect(tapira(both)).toBeGreaterThan(tapira(retention));
    expect(tapira(authority)).toBeGreaterThan(0);
    expect(ibira(authority)).toBeLessThan(0);
    expect(tapira(equal)).toBeLessThan(0);
    expect(ibira(equal)).toBeGreaterThan(0);
    expect(federalTransfers(equal)).toBeGreaterThan(0.9);
    expect(federalCol(equal, equal.regions.mognagna!)).toBeGreaterThan(1.5);
    expect(federalCol(equal, equal.regions.tapira!)).toBe(0);
  });
});

describe('Upkeep (game/upkeep.ts)', () => {
  it('the inherited totals leave half the upkeep unpaid; the increased totals pay it', () => {
    const s = fresh();
    for (const ministry of ['planning', 'health', 'education']) {
      expect(upkeepShortfall(s, ministry), ministry).toBeCloseTo(0.5 ** TUNING.upkeep.steepness, 6);
      s.flags['budget.' + ministry] = 'regular';
      expect(upkeepShortfall(s, ministry), ministry).toBe(0);
      s.flags['budget.' + ministry] = 'cut';
      expect(upkeepShortfall(s, ministry), ministry).toBe(1);
    }
  });

  it('nothing wears before her first signature', () => {
    const s = fresh(), read = () => JSON.stringify(Object.values(s.regions).map(r => [r.infrastructure, r.education, r.col, r.base.stability]));
    const before = read();
    upkeepTurn(s);
    expect(read()).toBe(before);
    s.flags.first_budget_signed = true;
    upkeepTurn(s);
    expect(read()).not.toBe(before);
  });

  it('a government that funds nothing slides into falling output by the rules alone, with no crisis; the inherited totals still grow', () => {
    const run = (tier: 'cut' | 'low' | 'regular') => {
      const s = fresh();
      s.flags.first_budget_signed = true;
      for (const ministry of content.ministries) s.flags['budget.' + ministry.id] = tier;
      const start = output(s), path: number[] = [];
      for (let turn = 0; turn < 18; turn++) { upkeepTurn(s); growthTurn(s); simulateTurn(s); path.push(output(s) / start - 1); }
      return { path, end: path[path.length - 1]!, s };
    };
    const cut = run('cut'), inherited = run('low'), kept = run('regular');
    if (process.env.TRACE) console.log(`18 turns with no event: every department cut ${(100 * cut.end).toFixed(1)}%, inherited totals ${(100 * inherited.end).toFixed(1)}%, increased totals ${(100 * kept.end).toFixed(1)}%`);
    // Simulation pass, December 2026. Before it a total cut to nothing was charged twice, once as a growth figure of
    // its own and once as wear, and eighteen such turns ended at -4.2%. The growth figures are gone: what a total
    // does to output is what it builds or lets wear. Measured now: every department cut +2.5%, inherited +10%,
    // increased +20%. With nothing else happening the country stands still while its roads, schools and clinics go:
    // a fifth of what the inherited totals give, and slowing. The recession is what a term adds to that (below).
    // The absent government (the pass after it): services not delivered now hold order and business confidence lower
    // (TUNING.absent), and the same eighteen turns end at -10.3%: a government that cuts everything shrinks by the
    // rules alone. Inherited +10.1% and increased +20.2% are unchanged
    expect(cut.end).toBeLessThan(-0.05);
    expect(cut.end).toBeLessThan(inherited.end - 0.06);
    expect(cut.path[17]! - cut.path[11]!).toBeLessThan(cut.path[5]!);
    // the inherited totals grow, slower than a government that pays for what the country has
    expect(inherited.end).toBeGreaterThan(0.05);
    expect(kept.end).toBeGreaterThan(inherited.end + 0.03);
    // what wore down: roads and schools
    for (const r of Object.values(cut.s.regions)) {
      expect(r.infrastructure, r.id).toBeLessThan(kept.s.regions[r.id]!.infrastructure - 5);
      expect(r.education, r.id).toBeLessThan(kept.s.regions[r.id]!.education - 3);
    }
  });
});

const show = (lines: FiscalLine[]) => {
  if (process.env.TRACE) console.log(lineTable(lines));
  if (process.env.TRACE === '2') for (const l of lines) console.log(turnTable(l));
  if (process.env.TRACE) for (const l of lines) if (l.warnings.length) console.log(l.name, [...new Set(l.warnings)].join(' | '));
};
const row = (line: FiscalLine, at: string) => line.rows.find(r => r.at === at)!;

describe('Fiscal rules over a whole term', () => {
  it('three presidents and the debt: she who holds, she who borrows the maximum, she who pays down', () => {
    const [holdsLine, hoards, spends, pays] = Object.entries(debtLines).map(([name, route]) => measureLine(name, route())) as [FiscalLine, FiscalLine, FiscalLine, FiscalLine];
    show([holdsLine, hoards, spends, pays]);
    // holding: the economy grows out of the debt a little; nothing is felt until late
    expect(holdsLine.debt).toBeCloseTo(row(holdsLine, '1.1').debt, 6);
    expect(holdsLine.excessPeak).toBeLessThan(0.25);
    expect(holdsLine.crises).toEqual([]);
    // borrowing the maximum and keeping it: the meter up at once (2.3), the second loan cut short by the lenders'
    // limit (5.1), dearer money, approval and order down in every state, output below where it started. The borrowed
    // money gave no growth by itself. She loses
    expect(row(hoards, '2.3').excess).toBeGreaterThan(1);
    expect(row(hoards, '5.1').excess).toBeGreaterThan(2);
    expect(hoards.debt - holdsLine.debt).toBeGreaterThan(300);
    expect(hoards.debt - holdsLine.debt).toBeLessThan(0.15 * holdsLine.debt + 0.15 * 1.15 * holdsLine.debt - 5);
    expect(row(hoards, '8.2').rate).toBeGreaterThan(row(holdsLine, '8.2').rate + 0.3);
    expect(hoards.gdp).toBeLessThan(holdsLine.gdp - 10);
    expect(hoards.approval).toBeLessThan(holdsLine.approval - 5);
    expect(hoards.stability).toBeLessThan(holdsLine.stability - 3);
    expect(hoards.won).toBe(false);
    // borrowing alone stops short of the crisis (lenders stop first)
    expect(hoards.crises.some(c => c.startsWith('debt_crisis'))).toBe(false);
    // the same loans spent on services and works: what was bought helps, and the debt still weighs on opinion
    expect(spends.gdp).toBeGreaterThan(hoards.gdp + 15);
    expect(spends.approval).toBeLessThan(holdsLine.approval);
    // paying down: less owed, a cheaper rate once the ledger is clean, more approval and order, more growth
    expect(pays.debt).toBeLessThan(holdsLine.debt - 100);
    expect(pays.excess).toBeLessThan(holdsLine.excess - 1.5);
    expect(row(pays, '8.2').rate).toBeLessThan(row(holdsLine, '8.2').rate);
    expect(pays.approval).toBeGreaterThan(holdsLine.approval + 0.5);
    expect(pays.stability).toBeGreaterThan(holdsLine.stability + 0.5);
    expect(pays.gdp).toBeGreaterThan(holdsLine.gdp + 1);
    expect(pays.won).toBe(true);
  }, 600000);

  it('provision promised and not funded is a deep crisis within a few turns, and loses', () => {
    const funded = measureLine('the promise alone (paid from the ordinary receipts)', unfunded());
    const taxcut = measureLine('the promise and a tax cut', unfundedTaxCut());
    const borrowed = measureLine('the promise, a tax cut and every loan', unfundedBorrowed());
    const careless = measureLine('careless: state companies and a tax cut', routes['careless: state companies and a tax cut']!());
    show([funded, taxcut, borrowed, careless]);
    // the largest ceiling and the expanded services can be paid from what comes in: money binds (no pile) and she wins
    expect(funded.arrearsPeak).toBeLessThan(20);
    expect(funded.cash).toBeLessThan(60);
    expect(funded.won).toBe(true);
    for (const line of [taxcut, borrowed, careless]) {
      const first = line.rows.findIndex(r => r.arrears > 0);
      expect(first, line.name).toBeGreaterThan(0);
      // within four turns of the first unpaid bill: approval and order clearly down, bills compounding
      const then = line.rows[first - 1]!, later = line.rows[Math.min(line.rows.length - 1, first + 4)]!;
      expect(later.approval, line.name).toBeLessThan(then.approval - 4);
      expect(later.stability, line.name).toBeLessThan(then.stability - 3);
      expect(later.arrears, line.name).toBeGreaterThan(100);
      // by the end: a pile of unpaid bills, the debt meter past the crisis mark, and a lost election
      expect(line.arrears, line.name).toBeGreaterThan(250);
      expect(line.excessPeak, line.name).toBeGreaterThan(M.crisisAt);
      expect(line.approval, line.name).toBeLessThan(-10);
      expect(line.won, line.name).toBe(false);
    }
    // the debt crisis comes, and borrowing to cover the gap only walks into it with more owed
    expect(taxcut.crises.some(c => c.startsWith('debt_crisis'))).toBe(true);
    expect(borrowed.crises.some(c => c.startsWith('debt_crisis'))).toBe(true);
    expect(borrowed.debt).toBeGreaterThan(taxcut.debt + 250);
    expect(taxcut.gdp).toBeLessThan(funded.gdp - 20);
  }, 600000);

  it('federalism: with more left to the states the rich ones grow faster and the poor ones slower; equalization does the reverse', () => {
    const current = measureLine('current', federal('current')), retention = measureLine('retention', federal('retention'));
    const both = measureLine('retention and state authority', federal('retention', 'state')), equal = measureLine('equalization', federal('equalization'));
    show([current, retention, both, equal]);
    if (process.env.TRACE) for (const l of [current, retention, both, equal]) console.log(l.name, JSON.stringify(Object.fromEntries(Object.entries(l.states).map(([k, v]) => [k, v.toFixed(1) + '% / ' + l.statesCol[k]!.toFixed(1)]))));
    const growth = (line: FiscalLine, id: string) => line.states[id]! - current.states[id]!;
    const living = (line: FiscalLine, id: string) => line.statesCol[id]! - current.statesCol[id]!;
    // fifteen turns under retention (measured: Tapira +4.8 points of its own output, Ibicui +1.9, Mognagna -2.9, Ibira -2.6)
    expect(growth(retention, 'tapira')).toBeGreaterThan(3);
    expect(growth(retention, 'ibicui')).toBeGreaterThan(1);
    expect(growth(retention, 'mognagna')).toBeLessThan(-1.5);
    expect(growth(retention, 'ibira')).toBeLessThan(-1.5);
    expect(living(retention, 'tapira')).toBeGreaterThan(1.5);
    expect(living(retention, 'ibira')).toBeLessThan(-0.6);
    // the country as a whole grows a little more, and the Treasury has less
    expect(retention.gdp).toBeGreaterThan(current.gdp + 0.5);
    expect(retention.cash).toBeLessThan(current.cash - 10);
    // state authority on top pushes further
    expect(growth(both, 'tapira')).toBeGreaterThan(growth(retention, 'tapira') + 1);
    expect(growth(both, 'ibira')).toBeLessThan(growth(retention, 'ibira') - 0.5);
    // equalization (measured: Mognagna +3.1, Ibira +3.3, Tapira -4.4)
    expect(growth(equal, 'mognagna')).toBeGreaterThan(2);
    expect(growth(equal, 'ibira')).toBeGreaterThan(2);
    expect(growth(equal, 'tapira')).toBeLessThan(-3);
    expect(living(equal, 'mognagna')).toBeGreaterThan(1.5);
    expect(living(equal, 'ibira')).toBeGreaterThan(1.5);
    expect(equal.gdp).toBeLessThan(current.gdp - 0.5);
    expect(equal.cash).toBeLessThan(current.cash - 5);
  }, 600000);

  it('idle cash: a balanced president who changes nothing great has no pile, and the one who spends nothing pays for it', () => {
    const idle = measureLine('quiet, spends nothing', debtLines.holds!()), keeps = measureLine('quiet, keeps what there is', quietKeeps()), even = measureLine('balanced', balanced());
    show([idle, keeps, even]);
    // the balanced president: every window takes what the turn leaves. From the first signature on her cash stays
    // between a thin reserve and about a quarter of one turn's receipts, and ends under 120
    for (const r of even.rows.filter(r => Number(r.at) >= 3.1)) expect(r.cash, r.at).toBeLessThan(125);
    for (const r of even.rows) expect(r.arrears, r.at).toBe(0);
    expect(even.cash).toBeLessThan(120);
    expect(even.won).toBe(true);
    // raising the three departments that keep roads, clinics and schools takes what the first year left over
    expect(row(keeps, '3.3').cash).toBeLessThan(row(idle, '3.3').cash - 25);
    // the president who leaves the money in the Treasury still has her pile (measured 298), and it cost her growth and
    // living conditions: money left idle is no longer free
    expect(idle.cash).toBeGreaterThan(250);
    expect(keeps.gdp).toBeGreaterThan(idle.gdp + 6);
    expect(keeps.col).toBeGreaterThan(idle.col + 1.5);
    expect(even.gdp).toBeGreaterThan(idle.gdp + 6);
  }, 600000);

  it('a government that does not operate slides into a recession', () => {
    const absent = measureLine('does not operate', nonOperating()), lowest = measureLine('does not operate, lowest totals', nonOperatingCut());
    show([absent, lowest]);
    for (const line of [absent, lowest]) {
      // output ends well below where it started, with many crises on the way, and she does not win
      // (simulation pass, December 2026: a crisis no longer takes a flat 3.2% off output for good. It shocks output and
      // order that day, both come back, and each crisis met leaves order and business confidence resting a little
      // lower. Measured: -6.1% with the inherited totals after eight crises, where it was -15.9%; -8.0% with every
      // total cut, which ends in a coup at 6.3, where it was -20.1%. Still a country that produces less than it did)
      // (the absent government, December 2026: files nobody opens and services not delivered hold order and
      // confidence lower. Measured: -11.8% with the inherited totals, -16.2% with every total cut)
      expect(line.gdp, line.name).toBeLessThan(-9);
      expect(line.crises.length, line.name).toBeGreaterThanOrEqual(5);
      expect(line.won, line.name).toBe(false);
      // falling receipts lift the debt meter by themselves: nothing was borrowed
      expect(line.debt, line.name).toBeCloseTo(row(line, '1.1').debt, 6);
      expect(line.excessPeak, line.name).toBeGreaterThan(0.5);
    }
    // with every department on its lowest total the slide is the rules' own: output also falls on turn ends at which
    // no crisis fired and none had fired the turn before (the unit test above shows it with no crisis at all)
    const crisisTurns = new Set(lowest.crises.map(c => c.split(' ')[1]));
    let quietFalls = 0;
    for (let i = 2; i < lowest.rows.length; i++) {
      const [a, b] = [lowest.rows[i - 1]!, lowest.rows[i]!];
      if (!crisisTurns.has(a.at) && !crisisTurns.has(lowest.rows[i - 2]!.at) && b.gdp < a.gdp) quietFalls++;
    }
    // (simulation pass: one such turn now, where there were two or more. A total cut to nothing is no longer charged
    // twice, so with no crisis near the country stands still more often than it shrinks: see the unit test above)
    expect(quietFalls).toBeGreaterThanOrEqual(1);
  }, 600000);

  // measurement only (GOV=1 TRACE=1): the 25 governments and the election families under the fiscal rules
  it.skipIf(!process.env.GOV)('the governments and the families, measured', () => {
    const lines = [...governments().map(g => measureLine(g.kind + ' ' + g.name, g.route)), ...(process.env.GOV === '2' ? sample().map(f => measureLine(f.family + ': ' + f.name, f.route)) : [])];
    console.log(lineTable(lines));
  }, 1200000);
});
