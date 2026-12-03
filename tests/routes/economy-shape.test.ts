import { describe, expect, it } from 'vitest';
import { runRoute, type ControlPick, type Route } from './harness';
import { privateShare } from '../../src/core/control';
import { stateIncome } from '../../src/core/turn';
import type { GameState } from '../../src/core/types';

// The shape of the economy over a whole term, against the author's direction D4 and its second budget follow-up
// (docs/story/arcs/_MERGED-PROPOSAL.md). The lines differ by control and taxes, not by how many programmes they fund:
//   state    state companies on both Great Projects, public services, the progressive tax reform, every asset kept;
//   market   concessions on both, services paid by their users, the lower-and-simpler reform with the lean state,
//            the port authority and the development bank sold;
//   middle   partnerships on both, a charge and contracted providers, the loopholes reform, every asset kept;
//   quiet    no project, no reform, nothing changed.
// The three coherent lines build the same two projects (the railway, then the Tauá mine), strike the same ordinary
// agreements at 2.2 and fund the same programmes on the increased ceiling they bring: clinics, basic education and
// municipal works. Two careless lines pull against themselves, and one min-max line shows what the market road gives
// a president who cares about nothing else.
// The moral asserted: state control gives the state more money and less output; the gap in output compounds; neither
// line is the right answer. The assertions are bands; run with TRACE=1 to print the table.
// Election results are printed only: the election stage owns them.

const output = (s: GameState) => Object.values(s.regions).reduce((sum, r) => sum + r.output, 0);
const living = (s: GameState) => {
  const regions = Object.values(s.regions);
  return regions.reduce((sum, r) => sum + r.col * r.population, 0) / regions.reduce((sum, r) => sum + r.population, 0);
};

interface Shape {
  name: string;
  /** the Senate's answer at 2.2: its name, the yes votes and the amount per turn */
  ceiling: string;
  /** GDP growth over the term, % */
  gdp: number;
  /** change in living conditions (population-weighted) when 4.3 ends, and at the end, points */
  colMid: number;
  col: number;
  /** what the Treasury receives in the turn (taxes and the income of what the state operates) at 3.1, 6.1 and 8.1 */
  income: Record<string, number>;
  /** cash when 7.3 ends */
  cash: number;
  arrears: number;
  /** the highest overdue balance at any turn end */
  arrearsPeak: number;
  debt: number;
  /** the private share of the economy at the end, points */
  share: number;
  projects: string;
  election: string;
  warnings: string[];
}

function measure(name: string, route: Route): Shape {
  let gdp0 = 0, col0 = 0, colMid = 0, cash = 0, arrearsPeak = 0;
  const income: Record<string, number> = {};
  const { game, warnings } = runRoute({ ...route, setup: g => {
    gdp0 = output(g.state); col0 = living(g.state);
    const end = g.endTurn.bind(g);
    g.endTurn = () => {
      const s = g.state, at = `${s.chapter}.${s.turn}`;
      if (at === '3.1' || at === '6.1' || at === '8.1') income[at] = stateIncome(s);
      if (at === '4.3') colMid = living(s) - col0;
      if (at === '7.3') cash = s.resources.FC;
      arrearsPeak = Math.max(arrearsPeak, Number(s.flags.arrears ?? 0));
      return end();
    };
  } });
  const s = game.state, f = s.flags;
  const totals = (['lara', 'lucas', 'solano'] as const).map(c => Number(f['election.total.' + c] ?? 0));
  const share = totals[0]! / (totals.reduce((a, b) => a + b, 0) || 1);
  return {
    name, ceiling: `${f.budget_outcome} (${Number(f['vote.term_budget.margin']) + 50}, ${Number(f.budget_ceiling) >= 0 ? '+' : ''}${f.budget_ceiling})`,
    gdp: 100 * (output(s) / gdp0 - 1), colMid, col: living(s) - col0, income, cash,
    arrears: Number(f.arrears ?? 0), arrearsPeak: Math.max(arrearsPeak, Number(f.arrears ?? 0)), debt: s.nation.debt ?? 0,
    share: privateShare(s),
    // the two rounds, then the extra order of each round when one was signed (core/control.ts PROJECT_SLOTS)
    projects: [1, 2].map(r => f['project' + r + '_operating'] ? `${f['project' + r + '_operating']} ${f['control.project' + r]}` : '—').join(' / ')
      + [3, 4].filter(r => f['project' + r + '_awarded']).map(r => ` + ${f['project' + r + '_operating'] ?? `(${f['project' + r + '_awarded']})`} ${f['control.project' + r]}`).join(''),
    election: `${f.election_winner ?? f.term_ending ?? 'none'}, round ${f.runoff ? 2 : 1}, Lara ${(100 * share).toFixed(0)}%`,
    warnings: warnings.filter(w => /budget|deal|unaffordable/.test(w)),
  };
}

function table(shapes: Shape[]): string {
  const n = (x: number, digits = 0) => x.toFixed(digits);
  const signed = (x: number) => `${x >= 0 ? '+' : ''}${x.toFixed(1)}`;
  return ['| Route | Ceiling (yes, amount) | Projects | GDP | Living conditions 4.3 / end | Income per turn 3.1 / 6.1 / 8.1 | Cash at 7.3 | Arrears, end (peak) | Debt | Private share | Election |', '|---|---|---|---|---|---|---|---|---|---|---|',
    ...shapes.map(s => `| ${s.name} | ${s.ceiling} | ${s.projects} | ${signed(s.gdp)}% | ${signed(s.colMid)} / ${signed(s.col)} | ${n(s.income['3.1'] ?? 0)} / ${n(s.income['6.1'] ?? 0)} / ${n(s.income['8.1'] ?? 0)} | ${n(s.cash)} | ${n(s.arrears)} (${n(s.arrearsPeak)}) | ${n(s.debt)} | ${n(s.share, 1)} | ${s.election} |`)].join('\n');
}

// ---------------------------------------------------------------------------------------------------------- routes

const ministries = ['planning', 'health', 'education', 'justice', 'chief_of_staff', 'defense', 'intelligence'];
/** no programme instruction at any minister's sitting (a route overrides the ones it wants) */
const noProgrammes = Object.fromEntries(ministries.flatMap(m => [[`term-mandate-${m}`, [/keep the current instructions/i]], [`term-mandate-${m}-late`, [/keep the current instructions/i]]]));
const ticket = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] };
const abroad = {
  'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
  'p2-pryce': [/here is our position/i, /talk to everyone/i],
  'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /study it/i],
};
const port = { 'p1-panorama': [/i'm ready to decide/i, /keep the director independent/i], 'term-port': [/independent shortlist/i, /confirm the department/i, /publish the board/i] };
/** the address at 1.1 sets the economic line Lara starts from */
const address = {
  quiet: { 'p1-inauguration': [/nation must come first/i, /speak first of work/i, /promise you an honest one/i, /speak of power/i, /power is a tool/i] },
  market: { 'p1-inauguration': [/nation must come first/i, /speak first of work/i, /unbind the hands/i, /speak of power/i, /small and honest/i] },
  state: { 'p1-inauguration': [/still in this for them/i, /speak first of work/i, /turn that current/i, /not forget the people/i, /no child in this country/i] },
};
/** a constitutional package that closes the question without an impasse: the seats stay, the states administer services */
const settlement = { 'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /let states administer/i, /file this draft/i], 'term-pec-vote': [/call the vote/i] };
const settlementDeals = { opp: 'medium-ipi', cp: 'appeal', independents: 'swing' };
const calm = { 'p3-marco': [/here's what i can do now/i, /free meals/i], 'p2-dry-season': [/here is what we'll do/i, /emergency programme/i] };
/** the ordinary agreements at 2.2 and what the increased ceiling they bring pays for, the same on every coherent line */
const ordinary = { opp: 'medium-ipi', ca: 'deal' };
const programmes = {
  budget: { first: { health: 'regular', education: 'regular', planning: 'regular' } } as Route['budget'],
  picks: {
    'term-mandate-health': [/staff additional clinics/i], 'term-mandate-education': [/expand basic education/i], 'term-mandate-planning': [/municipal works/i],
  },
};
/** the railway at 3.3 and the Tauá mine at 6.1, under the operating forms the route names */
const projects = {
  first: ['p2-site-rail', 'p2-site-taua', 'region-taua-second-scope'],
  picks: {
    'p1-great-project': [/national railway/i], 'p2-site-rail': [/establish the direction/i, /engineers' alignment/i], 'term-award-1-4': [/existing yard/i],
    'p2-contractor': [/hear the options/i, /mixed model/i],
    'term-project-second': [/rare earths/i], 'region-taua-second-scope': [/use the cleared yard/i], 'term-award-2-1': [/sign the work order/i],
    // a mine exports only once a buyer is signed (chapter 5, `term-export-order`): every coherent line sells at the market price
    'term-export-order': [/keep the yard on its current schedule/i, /sell at the market price/i],
  },
};
const noProject = { 'p1-great-project': [/leave the capital uncommitted/i], 'term-project-second': [/leave the capital uncommitted/i] };
const tax = (direction: RegExp) => ({ 'p3-tax-reform': [/here's what we'll propose/i, direction] });
/** who pays for Health and Education, asked at the first sitting of each minister */
const whoPays = {
  mixed: { 'term-mandate-health': [/a charge at the door/i, /staff additional clinics/i], 'term-mandate-education': [/fees for the later years/i, /expand basic education/i] },
  private: { 'term-mandate-health': [/patients and insurers pay/i, /staff additional clinics/i], 'term-mandate-education': [/families pay/i, /expand basic education/i] },
};
const windows = { 'term-midterm-allocation': [/keep the balance/i], 'term-final-allocation': [/keep the balance in reserve/i], 'term-debt': [/keep the existing schedule/i], 'term-budget-bargain': [/keep the money in the national programme/i] };

function line(form: ControlPick, reform: RegExp, speech: keyof typeof address, extra: Route = {}): Route {
  return {
    skip: ['diplomacy-financing-request'],
    control: { project1: form, project2: form },
    budget: programmes.budget,
    ...extra,
    deals: { term_budget: ordinary, tax_reform: { opp: 'small', pm: 'favours' }, term_pec: settlementDeals, strike_package: { opp: 'small', cp: 'favours' }, ...extra.deals },
    first: [...projects.first, ...(extra.first ?? [])],
    picks: { ...ticket, ...abroad, ...port, ...noProgrammes, ...calm, ...address[speech], ...settlement, ...windows, ...programmes.picks, ...projects.picks, ...tax(reform), ...extra.picks },
  };
}

export const routes: Record<string, () => Route> = {
  // Nothing changed: inherited totals, no project, no reform, no programme.
  quiet: () => ({
    skip: ['diplomacy-financing-request'],
    deals: { term_budget: { opp: 'small' }, term_pec: settlementDeals },
    picks: { ...ticket, ...abroad, ...port, ...noProgrammes, ...calm, ...address.quiet, ...settlement, ...windows, ...noProject, ...tax(/no reform this year/i) },
  }),
  // State control: both projects are state companies, the progressive reform pays for a larger state.
  // It pays the whole price of the railway at 3.3, before either the reform or the railway has brought anything in:
  // the Fund's loan carries it (D4: the state line carries its cost as debt).
  state: () => line('state', /higher taxes on high incomes/i, 'state', {
    first: ['p2-fund-mission', 'term-midterm-allocation', 'term-final-allocation'], debt: { policy: 2, amount: 140 },
    // what the larger income is for: from the mid-term window the state line expands its services
    budget: { ...programmes.budget,
      mid: { health: 'high', education: 'high', planning: 'regular' },
      final: { health: 'high', education: 'high', planning: 'high', defense: 'regular' } },
    // the Fund's conditions forbid an expanded total while its loan runs (src/game/fund.ts): at the Treasury sitting of
    // 5.1 the state line sells bonds to its own savers, which repays the Fund's loan and ends the conditions
    picks: { 'term-debt': [/draw on the fund offer/i], 'term-debt-second': [/sell bonds to our own savers/i, /issue the bonds/i], 'term-midterm-allocation': [/open the allocation/i], 'term-final-allocation': [/open the final allocation/i],
      'term-mandate-health-late': [/expand household transfers/i], 'term-mandate-education-late': [/fund research/i], 'term-mandate-planning-late': [/great project works/i] },
  }),
  // The middle: partnerships on both projects, the loopholes closed.
  middle: () => line('mixed', /close the loopholes/i, 'quiet', {
    first: ['term-midterm-allocation', 'term-final-allocation'], deals: { term_budget: { opp: 'small' } },
    // the final window's added headroom (M26) is used: Defense and Justice are raised with what is left under it, and
    // the spare cash of 7.1 goes to the debt
    budget: { ...programmes.budget, mid: { health: 'high', education: 'high', planning: 'regular' }, final: { health: 'high', education: 'high', planning: 'high', defense: 'regular', justice: 'regular' } },
    picks: { ...whoPays.mixed, 'term-treasury-late': [/pay down what we owe/i], 'term-mandate-education-late': [/leave it as it is/i, /fund research/i], 'term-midterm-allocation': [/open the allocation/i], 'term-final-allocation': [/open the final allocation/i],
      'term-mandate-health-late': [/leave it as it is/i, /expand household transfers/i], 'term-mandate-planning-late': [/great project works/i] },
  }),
  // Market: concessions on both projects, lower and simpler taxes, and the smaller state that pays for the cut.
  market: () => line('private', /lower and simpler/i, 'market', {
    first: ['institution-tax-notice', 'term-midterm-allocation', 'term-final-allocation'], deals: { term_budget: { opp: 'medium-ipi' } },
    // what the sales and the cheaper services free goes to public works at the final allocation
    budget: { ...programmes.budget, final: { health: 'regular', education: 'regular', planning: 'high' } },
    picks: { ...whoPays.private, 'term-final-allocation': [/open the final allocation/i], 'term-mandate-planning-late': [/great project works/i],
      'institution-tax-notice': [/district offices/i, /cut procurement and payroll/i, /sell the katanaí port authority/i],
      'term-midterm-allocation': [/what could the state sell/i, /sell the state development bank/i, /keep the balance/i],
      'p2-contractor': [/hear the options/i, /open international tender/i] },
  }),
  // Careless: state companies on both projects, paid for with a tax cut, no smaller state, and the utility sold to
  // cover the gap.
  'careless: state companies and a tax cut': () => line('state', /lower and simpler/i, 'state', {
    first: ['institution-tax-notice'],
    picks: { 'institution-tax-notice': [/district offices/i, /leave the state as it is/i, /sell the national power utility/i] },
  }),
  // Careless: concessions on both projects with a tax rise, and every department raised as far as a loan allows.
  'careless: concessions, a tax rise and borrowed spending': () => line('private', /higher taxes on high incomes/i, 'market', {
    first: ['p2-fund-mission', 'term-midterm-allocation', 'term-final-allocation'],
    debt: { policy: 2, amount: 1000 },
    deals: { term_budget: { opp: 'medium-fc', cv: 'favours', ca: 'appeal', cp: 'appeal', fff: 'appeal' }, tax_reform: { opp: 'small' } },
    budget: {
      first: { planning: 'high', health: 'high', justice: 'regular', defense: 'regular', intelligence: 'regular', chief_of_staff: 'regular' },
      mid: { planning: 'high', health: 'high', justice: 'regular', defense: 'high', intelligence: 'regular', chief_of_staff: 'regular', education: 'high' },
    },
    picks: { ...noProgrammes, 'term-debt': [/draw on the fund offer/i], 'term-midterm-allocation': [/open the allocation/i],
      'p2-fund-mission': [/i'll give you our position/i, /decide what is good for kunasai first/i] },
  }),
  // Min-max: output and nothing else. The projects whose purpose is output (the railway and the mine: extraction and
  // transport, growth.ts GROWTH_TUNING.projects) go to concessions, the first to the foreign partner the open tender
  // brought; the railway ships on reserved export slots; taxes are cut and the state shrunk; the power utility and the
  // development bank are sold; Planning is expanded and every other department left on its inherited total with no
  // programme (so no minister ever asks who pays for the service).
  'min-max: output and nothing else': () => line('private', /lower and simpler/i, 'market', {
    control: { project1: 'foreign', project2: 'private' },
    skip: [],
    first: ['institution-tax-notice', 'p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-dispatch'],
    deals: { term_budget: { opp: 'medium-ipi' } },
    budget: { first: { planning: 'high' } },
    picks: { ...noProgrammes,
      'institution-tax-notice': [/district offices/i, /cut procurement and payroll/i, /sell the national power utility/i], 'p2-contractor': [/hear the options/i, /open international tender/i],
      'term-midterm-allocation': [/what could the state sell/i, /sell the state development bank/i, /keep the balance/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i], 'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
      'diplomacy-financing-return': [/equipment-only offer/i], 'term-award-1-4': [/existing yard with the zharani/i],
      'p3-crisis-strikes': [/here is what we'll do/i, /decree what the treasury can pay/i],
      'term-export-order': [/sign the zharani order/i, /give them the whole output/i, /the ore goes by rail/i], 'term-export-dispatch': [/keep the reserved export schedule/i],
      'term-labor-compact': [/keep the existing rules/i] },
  }),
};

// The min-max line that buys the extra order of each round (author's direction D4: more than one Great Project per
// round if money is left, even at the cost of ministry projects). An extra order gives its full outputs; its limit is
// its cost (revision, December 2026): twice the works' price, in cash the Treasury did not borrow. The min-max line as
// it stands cannot pay for the Tauá mine beside the railway at 4.1 (`minmaxLate` below takes only the late file). To
// have the money a president must go without departments: this line leaves Defense, Justice, Intelligence and the
// Chief of Staff's office unfunded for the whole term and Planning on its increased total. Kept out of `routes`,
// which other tests play as the calibrated lines.
const extraPicks = {
  'p3-project-incident': [/order the tauá mine as well/i, /a private operator runs it/i],
  'term-project-second': [/ibira river network/i],
  'region-ibira-landing': [/proceed where the government has authority/i], 'term-award-2-5': [/sign the work order for agreed landings/i],
  'term-project-works-second': [/order the technology hub as well/i, /order the sanitation works as well/i, /order the mognagna water system as well/i, /a private operator runs it/i] };
export const minmaxExtra = (): Route => {
  const base = routes['min-max: output and nothing else']!();
  return { ...base, budget: { first: { planning: 'regular', defense: 'cut', justice: 'cut', intelligence: 'cut', chief_of_staff: 'cut' } }, picks: { ...base.picks, ...extraPicks } };
};
/** the same picks on the min-max line's own budget: the early file is out of reach, the late one is not */
export const minmaxLate = (): Route => {
  const base = routes['min-max: output and nothing else']!();
  return { ...base, picks: { ...base.picks, ...extraPicks, 'term-project-second': [/rare earths/i] } };
};

// The quiet line again, as a president who changes nothing until the last windows and then spends what they allow: every
// department on its regular total at 6.2 (47.0 a turn, exactly the room the two windows' headroom gives) and the larger
// winter push at 7.1. Printed and banded for cash only: it shows the Senate ceiling no longer leaves a pile (M26).
export const quietSpending = (): Route => {
  const base = routes.quiet!();
  return { ...base, first: ['term-final-allocation'],
    budget: { final: { defense: 'regular', justice: 'regular', intelligence: 'regular', planning: 'regular', health: 'regular', education: 'regular', chief_of_staff: 'regular' } },
    picks: { ...base.picks, 'term-final-allocation': [/open the final allocation/i], 'term-treasury-late': [/the whole list/i, /housing and clinics push/i] } };
};

describe('The shape of the economy (D4)', () => {
  it('state, middle and market differ by control and taxes; careless lines and the min-max line land where they should', () => {
    const shapes = Object.entries(routes).map(([name, route]) => measure(name, route()));
    const extra = measure('min-max with both extra orders, four departments unfunded', minmaxExtra());
    const late = measure('min-max with the late extra order only', minmaxLate());
    const spending = measure('quiet, spending at the last windows', quietSpending());
    if (process.env.TRACE) console.log(table([...shapes, late, extra, spending]) + '\n' + shapes.filter(s => s.warnings.length).map(s => `${s.name}: ${[...new Set(s.warnings)].join(' | ')}`).join('\n'));
    const [quiet, state, middle, market, taxcut, borrow, minmax] = shapes as [Shape, Shape, Shape, Shape, Shape, Shape, Shape];
    const coherent = [quiet, state, middle, market], careless = [taxcut, borrow];

    // every coherent line signs budgets the rules accept and strikes deals it can pay for, and builds both projects
    for (const s of [...coherent, minmax]) expect(s.warnings, s.name).toEqual([]);
    for (const s of [state, middle, market]) {
      expect(s.ceiling, s.name).toMatch(/^growth/);
      expect(s.projects, s.name).toMatch(/^4 \w+ \/ 1 \w+$/);
    }
    expect(state.share).toBeLessThan(middle.share);
    expect(middle.share).toBeLessThan(market.share);

    // growth, on the author's targets as sharpened on 2026-12-01 (D4): a market economy played well about doubles
    // output (85 to 110), the state line about 30 (25 to 35), the middle 50 to 70, quiet lowest (12 to 24)
    expect(market.gdp).toBeGreaterThan(85);
    expect(market.gdp).toBeLessThan(110);
    expect(middle.gdp).toBeGreaterThan(50);
    expect(middle.gdp).toBeLessThan(70);
    expect(state.gdp).toBeGreaterThan(25);
    expect(state.gdp).toBeLessThan(35);
    expect(middle.gdp).toBeGreaterThan(state.gdp + 3);
    expect(middle.gdp).toBeLessThan(market.gdp - 3);
    expect(quiet.gdp).toBeGreaterThan(12);
    expect(quiet.gdp).toBeLessThan(24);
    for (const s of [state, middle, market]) expect(quiet.gdp, `quiet below ${s.name}`).toBeLessThan(s.gdp);

    // the Treasury: state control collects at least a tenth more each turn by 6.1, the middle sits between
    expect(state.income['6.1']!).toBeGreaterThan(1.1 * market.income['6.1']!);
    expect(middle.income['6.1']!).toBeGreaterThan(market.income['6.1']!);
    expect(middle.income['6.1']!).toBeLessThan(state.income['6.1']!);

    // living conditions: the state line leads early (services free at the point of use), by at least 3 at 4.3; the
    // market line closes on it as output compounds, and the state line is still ahead or level at the end
    expect(state.colMid).toBeGreaterThan(market.colMid + 3);
    expect(state.col - market.col).toBeLessThan(state.colMid - market.colMid);
    expect(state.col).toBeGreaterThan(market.col - 0.5);
    expect(middle.colMid).toBeGreaterThan(market.colMid);
    expect(middle.colMid).toBeLessThan(state.colMid);

    // no coherent line lives in arrears or sits on a pile
    for (const s of coherent) {
      expect(s.arrears, s.name).toBeLessThan(30);
      expect(s.arrearsPeak, s.name).toBeLessThan(45);
    }
    // the pile (balance pass, 2 December 2026; before it the middle ended with 217 and the quiet line with 297): every
    // line that spends ends under 150. The final window's headroom takes two more departments on the middle line and
    // the late Treasury sitting (7.1, offered from 120.0 on hand) pays 60.0 off the debt. The quiet line spends nothing
    // by definition and keeps its 297; the same president using the last windows ends with 143, so the Senate's
    // ceiling is no longer what leaves the money there
    for (const s of [state, middle, market]) expect(s.cash, s.name).toBeLessThan(150);
    expect(spending.cash).toBeLessThan(150);
    expect(spending.arrears).toBe(0);
    // the state line's lead in living conditions over the middle is felt (18.8 against 16.8 before the economy pass
    // of December 2026; 18.9 against 17.5 after it, the middle line's larger economy closing a little more of the
    // gap; 24.1 against 22.6 after the simulation pass of 3 December, when both rose with what their totals build): a
    // charge at the door takes health and household income for as long as it stands (TUNING.control.service.access)
    expect(state.col).toBeGreaterThan(middle.col + 1);

    // carelessness shows: below every line that governs on at least two of growth, living conditions and the Treasury.
    // One exception, reported to the author: concessions with a tax rise is below the state line on living conditions
    // only. Concessions lift output whatever the tax rate, and the rise pays for the borrowing, so pulling ownership
    // and taxes in opposite directions is not punished by any rule yet (a coherence rule would be a new system).
    const treasury = (s: Shape) => s.cash - s.arrears - s.debt;
    for (const c of careless) for (const s of [state, middle, market]) {
      const worse = [c.gdp < s.gdp, c.col < s.col, treasury(c) < treasury(s)].filter(Boolean).length;
      expect(worse, `${c.name} against ${s.name}`).toBeGreaterThanOrEqual(c === borrow && s === state ? 1 : 2);
      if (c === borrow) expect(c.col, `${c.name} against ${s.name}`).toBeLessThan(s.col);
    }
    expect(taxcut.arrears).toBeGreaterThan(60);

    // the min-max line: clearly more output than the coherent market line, lower living conditions than the state
    // line, a thin Treasury that still pays its bills
    expect(minmax.gdp).toBeGreaterThan(market.gdp + 15);
    expect(minmax.gdp).toBeGreaterThan(90);
    expect(minmax.col).toBeLessThan(state.col);
    expect(minmax.arrears).toBeLessThan(30);
    expect(minmax.cash).toBeLessThan(150);

    // the extra orders: full outputs, limited by their cost. The min-max line cannot pay for the early one; the late
    // one (the hub beside the mine, at 6.3) takes it from +115.1% to +122.7%, inside the band asked for a min-max
    // player (about 120 to 135). With four departments unfunded all term both are signed and the line reaches +156.5%,
    // with no arrears: the very top, bought with the departments (docs/story/arcs/_REVISION.md)
    expect(late.projects).toMatch(/^[^+]*\+ [^+]*$/);
    expect(late.gdp).toBeGreaterThan(116);
    expect(late.gdp).toBeLessThan(135);
    expect(late.gdp).toBeGreaterThan(minmax.gdp);
    expect(extra.projects).toMatch(/\+ .*\+ /);
    expect(extra.arrears).toBeLessThan(30);
    // Simulation pass, the vote and the absent government (December 2026): services not delivered now hold order and
    // business confidence lower (TUNING.absent). The line that leaves four departments unfunded all term to afford
    // both extra orders reached +159.5%; it now reaches about +97%, below the plain min-max line: the very top can
    // no longer be bought with the departments.
    expect(extra.gdp).toBeGreaterThan(80);
    expect(extra.gdp).toBeLessThan(minmax.gdp);
  }, 600000);
});
