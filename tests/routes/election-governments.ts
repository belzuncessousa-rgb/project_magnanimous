// The 25 governments of the election dossier (docs/story/arcs/mechanics-election.md, appendix), kept as a permanent
// set: each is a whole term played through the real calendar. `coherent` governments follow one line and should be
// reelected; `careless` ones drift, cut or contradict themselves and should usually lose. Builders only: no tests here.
import { runRoute, type Route } from './harness';
import { investmentRoute, tekokuRoute } from './builders';
import type { GameState } from '../../src/core/types';

const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] };
const neutral = { 'p2-pryce': [/here is our position/i, /we'll talk to everyone/i], 'p2-fund-mission': [/i'll give you our position/i, /we need easier terms/i] };
const services = { 'term-mandate-health': [/staff additional clinics/i], 'term-mandate-education': [/expand basic education/i] };
const tax = { lower: /lower and simpler taxes/i, none: /no reform this year/i, progressive: /higher taxes on high incomes/i, loopholes: /close the loopholes/i };
const taxPick = (t: RegExp) => ({ 'p3-tax-reform': [/here's what we'll propose/i, t] });
// economy pass, December 2026: a tax cut that is not paid for ends in unpaid bills and a debt crisis (core/fiscal.ts).
// A coherent government that cuts taxes takes Fontes's answer after the reform (institution-tax-notice, 4.3): a smaller
// state and the port authority sold. The careless ones (G16, G17) still carry the gap.
const paidFor = { 'institution-tax-notice': [/district offices/i, /cut procurement and payroll/i, /sell the katana. port authority/i] };

export interface Government { name: string; kind: 'coherent' | 'careless'; route: Route }

function mergeRoute(a: Route, b: Route): Route {
  return { ...a, ...b, deals: { ...a.deals, ...b.deals }, picks: { ...b.picks, ...a.picks } };
}

export function governments(): Government[] {
  const g: Government[] = [];
  const add = (name: string, kind: Government['kind'], route: Route) => g.push({ name, kind, route });
  add('G1 quiet services', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } },
    picks: { ...stand, ...neutral, ...services, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i] } });
  add('G2 market line', 'coherent', {
    first: ['p2-site-rail', 'p2-pryce', 'p2-sadrah', 'term-arenza', 'term-export-order', 'term-export-dispatch'], skip: ['diplomacy-financing-request'],
    deals: { term_budget: { opp: 'small' }, tax_reform: { cp: 'deal', opp: 'small' } }, budget: { first: { planning: 'regular' } },
    // a market president may be refused by her own party: the route then takes the Capital Party's invitation when one is offered
    picks: { ...stand, 'term-nomination': [/seek the popular movement/i, /file the popular movement/i, /take up the capital party/i, /file the capital party/i],
      'p1-great-project': [/national railway/i], 'term-award-1-4': [/existing yard/i], 'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
      'p2-pryce': [/here is our position/i, /talk to everyone/i], 'term-budget-bargain': [/leave the requests with the benches/i],
      'p3-marco': [/here's what i can do now/i, /temporary housing/i], 'p3-strawberry': [/here's my answer/i, /market stays open/i],
      ...taxPick(tax.lower), ...paidFor, 'term-mandate-education': [/fund research and higher education/i], 'term-arenza': [/sign the shared operating/i, /sign the customs article/i],
      'term-export-order': [/arenzan order/i], 'term-export-dispatch': [/send the shared timetable/i] } });
  add('G3 state-led line', 'coherent', {
    debt: { policy: 2, amount: 1000 }, deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' }, tax_reform: { opp: 'small' } },
    budget: { first: { health: 'regular', education: 'regular', justice: 'regular', planning: 'regular' }, final: { health: 'regular', education: 'regular', justice: 'regular', planning: 'high' } },
    first: ['term-labor-compact', 'term-final-allocation'],
    picks: { ...stand, ...neutral, ...services, 'p1-great-project': [/housing and sanitation/i], 'term-award-1-6': [/lower blocks/i],
      'term-budget-bargain': [/keep the money in the national programme/i], 'term-debt': [/draw on the fund offer/i],
      'term-mandate-justice': [/open compact negotiations/i], 'term-mandate-planning': [/municipal works/i],
      'p3-marco': [/here's what i can do now/i, /temporary housing/i], 'p2-dry-season': [/here is what we'll do/i, /emergency programme/i],
      ...taxPick(tax.progressive), 'term-regional-water': [/authorize the temporary|send the temporary/i, /fund the delivery/i],
      'term-tekoku': [/keep the offices open/i], 'term-tapira': [/support the costed planting/i], 'term-project-second': [/mognagna water/i],
      'term-award-2-3': [/sign the work order/i], 'term-labor-compact': [/register the compact/i], 'term-final-allocation': [/open the final allocation/i] } });
  add('G4 big projects (rail + water, planning high)', 'coherent', investmentRoute('rail', 'sign', 'water', 'sign', {
    deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { planning: 'high' } }, picks: { ...stand, ...taxPick(tax.none) } }));
  // a seat schedule passes only inside a text the other benches can sign (the clause table, mechanics-pec.md R3):
  // by population the price is revenue retention, shared services and the restricted veto and orders; by GDP, shared
  // services and favours on two benches
  const reform = (rep: 'population' | 'output', draft: RegExp[], deals: Record<string, string>): Route => {
    const route = mergeRoute(tekokuRoute(rep, false, 'call'), { deals: { term_pec: deals }, picks: { ...stand, ...neutral } });
    return { ...route, picks: { ...route.picks, 'term-pec-draft': [...draft, /file this draft/i] } };
  };
  add('G5 reform by population', 'coherent', reform('population',
    [/weight the senate by population/i, /take up local powers/i, /share eligible services/i, /take up state finance/i, /retain more receipts/i,
      /take up the veto/i, /override a returned bill/i, /take up temporary orders/i, /end temporary orders/i],
    { cp: 'favours', fff: 'favours', independents: 'swing' }));
  add('G6 reform by GDP', 'coherent', reform('output',
    [/weight the senate by gdp/i, /take up local powers/i, /share eligible services/i], { pm: 'appeal', cp: 'favours', nf: 'favours' }));
  add('G7 status quo package', 'coherent', mergeRoute(tekokuRoute('equal', true, 'call'), { picks: { ...stand, ...neutral } }));
  // one vote per state is offered only at the second reading (5.2), after the impasse: the route of walk 4
  add('G7b equal-state count enacted', 'coherent', {
    skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
    deals: { term_pec: { pm: 'favours', ca: 'favours', cv: 'appeal', nf: 'appeal', fff: 'appeal', independents: 'swing' } },
    picks: { ...stand, 'p1-panorama': [/i'm ready to decide/i, /no political appointments/i], 'party-ca-terms': [/selection rule goes in/i],
      'term-pec-vote': [/let the current rules stand/i], 'p3-crisis-impasse': [/hear the situation/i, /wait them out/i],
      'term-lessa-return': [/open the government's text/i, /consider one presidential vote/i, /include one presidential vote/i,
        /take up the alliance's selection rule/i, /include the selection rule/i, /take up local powers/i, /let states administer/i, /call the vote on this text/i] } });
  // graded ceiling: this plan is +14.0 a turn, which takes three agreements (65 yes, +15.0)
  add('G8 security first', 'coherent', { deals: { term_budget: { opp: 'medium-ipi', ca: 'deal', cv: 'appeal' } }, budget: { first: { defense: 'high', intelligence: 'regular', justice: 'regular' } },
    picks: { ...stand, ...neutral, 'term-mandate-defense': [/border staff/i], 'term-mandate-intelligence': [/domestic monitoring/i], 'term-mandate-justice': [/anti-corruption/i],
      'p2-dry-season': [/here is what we'll do/i, /army can deliver/i], ...taxPick(tax.none) } });
  add('G9 corrupt, unexposed', 'coherent', { deals: { term_budget: { opp: 'medium-fc' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i], 'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i, /pay their prices/i], 'term-mandate-justice': [/keep the current instructions/i], 'institution-accountant': [/acknowledge receipt/i] } });
  add('G10 corrupt, ally charged', 'careless', { deals: { term_budget: { opp: 'medium-fc' } }, first: ['term-mandate-justice', 'p3-crisis-avros', 'term-case'],
    budget: { first: { justice: 'regular' } }, // the anti-corruption department needs an increased Justice total (budget R1)
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i], 'term-mandate-justice': [/staff the anti-corruption department/i], 'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i, /pay their prices/i], 'term-case': [/submit the authorized records/i], 'term-hearing': [/answer the evidence/i] } });
  add('G11 submissive to the Federation', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, first: ['fiscal-bank-reply'],
    picks: { ...stand, ...taxPick(tax.none), 'p2-pryce': [/here is our position/i, /important partner/i], 'p2-fund-mission': [/i'll give you our position/i, /credible plan/i], 'fiscal-bank-reply': [/sign the one-instalment deferral/i], 'p3-strawberry': [/here's my answer/i, /market stays open/i] } });
  add('G12 submissive to Zharan', 'coherent', {
    first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-dispatch'],
    picks: { ...stand, ...taxPick(tax.none), 'p1-great-project': [/national railway/i], 'p2-pryce': [/here is our position/i, /important partner/i], 'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i], 'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
      'diplomacy-financing-return': [/equipment-only offer/i], 'term-award-1-4': [/existing yard with the zharani/i], 'p3-crisis-strikes': [/here is what we'll do/i, /decree what the treasury can pay/i],
      'term-export-order': [/sign the zharani order/i], 'term-export-dispatch': [/keep the reserved export schedule/i] } });
  add('G13 nationalist', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { defense: 'regular' } },
    picks: { ...stand, ...taxPick(tax.none), 'p2-pryce': [/here is our position/i, /on its own terms/i], 'p2-fund-mission': [/i'll give you our position/i, /good for kunasai first/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /decline|no\b/i], 'p3-strawberry': [/here's my answer/i, /import tax on foreign phones/i], 'term-mandate-defense': [/border staff/i] } });
  add('G14 neglect Mognagna', 'careless', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'low' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/national railway/i], 'term-award-1-4': [/existing yard/i],
      'p2-dry-season': [/here is what we'll do/i, /state government must use its own funds/i], 'term-regional-water': [/leave the existing schedule/i], 'term-project-second': [/leave the capital uncommitted/i] } });
  add('G15 cut everything', 'careless', { budget: { first: { health: 'cut', planning: 'cut', education: 'cut', justice: 'cut', chief_of_staff: 'cut' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i], 'term-budget-bargain': [/keep the money in the national programme/i] } });
  add('G16 austerity + tax cut', 'careless', { deals: { term_budget: { opp: 'small' } }, budget: { first: { planning: 'cut' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.lower), 'p1-great-project': [/housing and sanitation/i] } });
  add('G17 borrow-and-spend incoherent', 'careless', {
    first: ['p2-sadrah', 'term-export-order', 'term-export-dispatch'], skip: ['diplomacy-financing-request'], debt: { policy: 2, amount: 1000 },
    deals: { term_budget: { opp: 'medium-fc', cv: 'favours', ca: 'appeal', cp: 'appeal', fff: 'appeal' }, tax_reform: { cp: 'deal', opp: 'small' } },
    budget: { first: { planning: 'high', health: 'regular', justice: 'regular' } },
    picks: { ...stand, 'p1-great-project': [/housing and sanitation/i], 'p2-fund-mission': [/i'll give you our position/i, /good for kunasai first/i],
      'term-budget-bargain': [/restore district funds/i], 'term-debt': [/draw on the fund offer/i], 'term-mandate-health': [/expand household transfers/i],
      'p2-contractor': [/hear the options/i, /pay their prices/i], 'p2-pryce': [/here is our position/i, /on its own terms/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i], 'p3-strawberry': [/here's my answer/i, /import tax on foreign phones/i],
      'term-award-1-6': [/lower blocks/i, /sign the work order/i], ...taxPick(tax.lower), 'term-project-second': [/rare earths/i], 'term-award-2-1': [/sign the work order/i] } });
  add('G18 inherited, progressive tax (drifting)', 'careless', { deals: { term_budget: { opp: 'small' } }, picks: { ...stand, ...neutral, ...taxPick(tax.progressive), 'p1-great-project': [/housing and sanitation/i] } });
  add('G19 do-nothing default (harness defaults)', 'careless', { picks: { ...stand } });
  add('G20 coalition builder', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { chief_of_staff: 'regular' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i], 'term-mandate-chief_of_staff': [/staff the coalition office/i], 'p1-panorama': [/i'm ready to decide/i, /let the opp nominate/i], 'term-port': [/appoint the qualified opp nominee/i, /confirm the department/i], 'term-budget-bargain': [/leave the requests with the benches/i], 'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /let states administer/i, /file this draft/i], 'term-pec-vote': [/call the vote/i], 'term-labor-compact': [/register the compact/i] } });
  // party runs
  const cvBase = { 'term-budget-bargain': [/keep the money in the national programme/i], ...taxPick(tax.progressive), 'term-nomination': [/communist vanguard invitation/i, /file the communist vanguard/i, /seek the popular movement/i, /file the popular movement/i], 'term-campaign': stand['term-campaign'], ...neutral };
  add('P1 CV run, clinics + schools', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...cvBase, ...services, 'p1-great-project': [/housing and sanitation/i] } });
  add('P2 CV run, inherited', 'careless', { deals: { term_budget: { opp: 'small' } }, picks: { ...cvBase, 'p1-great-project': [/housing and sanitation/i] } });
  // the Capital Party platform: private districts, revenue retention and the line-item veto, all enacted
  // economy pass, December 2026: the platform pays for its tax cut (the `paidFor` picks above)
  const cpPlatform = { ...taxPick(tax.lower), ...paidFor, 'term-budget-bargain': [/leave the requests with the benches/i],
    'term-pec-draft': [/keep the current distribution/i, /take up state finance/i, /retain more receipts/i, /take up the veto/i, /allow a veto on separable lines/i, /file this draft/i],
    'term-pec-vote': [/call the vote/i], 'term-nomination': [/capital party/i, /file the capital party/i, /seek the popular movement/i, /file the popular movement/i], 'term-campaign': stand['term-campaign'], ...neutral };
  const cpDeals = { term_budget: { opp: 'medium-ipi' }, tax_reform: { opp: 'high' }, term_pec: { cp: 'appeal', nf: 'appeal', fff: 'appeal', independents: 'swing' } };
  add('P3 CP run, services', 'coherent', { deals: cpDeals, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...cpPlatform, ...services, 'p1-great-project': [/national railway/i] } });
  // the same record asking her own party first: the Popular Movement refuses a president who enacted the whole market
  // platform (election rule R9), and she takes the Capital Party's invitation
  add('P4 same platform, refused by the PM, runs for the CP', 'coherent', { deals: cpDeals, budget: { first: { health: 'regular', education: 'regular' } },
    picks: { ...cpPlatform, ...services, 'p1-great-project': [/national railway/i], 'term-nomination': [/seek the popular movement/i, /file the popular movement/i, /take up the capital party/i, /file the capital party/i] } });
  return g;
}

export interface Played {
  name: string;
  kind: Government['kind'];
  /** the state when 8.3 opens: every decision of the term and of the campaign is in it, nothing is counted yet */
  at83?: GameState;
  /** the read Livia gave at 8.1 (`record.read.<region>` when that turn ended) */
  read81: Record<string, string>;
  final: GameState;
  warnings: string[];
}

/** Plays one government to the end of the term and keeps the states the election is measured from. */
export function play(gov: Government): Played {
  let at83: GameState | undefined;
  const read81: Record<string, string> = {};
  const trace = runRoute({ ...gov.route, setup: g => {
    gov.route.setup?.(g);
    const start = g.startTurn.bind(g);
    g.startTurn = () => {
      const result = start();
      if (g.state.chapter === 8 && g.state.turn === 3 && !at83) at83 = structuredClone(g.state);
      return result;
    };
    const end = g.endTurn.bind(g);
    g.endTurn = () => {
      if (g.state.chapter === 8 && g.state.turn === 1) {
        for (const [key, value] of Object.entries(g.state.flags)) if (key.startsWith('record.read.')) read81[key.slice('record.read.'.length)] = String(value);
      }
      return end();
    };
  } });
  return { name: gov.name, kind: gov.kind, at83, read81, final: trace.game.state, warnings: trace.warnings };
}
