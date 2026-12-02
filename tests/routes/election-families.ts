// The route families the election is calibrated against (tests/routes/election-calibration.test.ts): builders only, so
// other suites and measurements can play the same sample without re-running that suite.
import { runRoute, type Route } from './harness';
import type { GameState } from '../../src/core/types';

// neutral answers to the great powers unless a family is about submission (the harness's default picks are deferential)
const stand = {
  'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i],
  'p2-pryce': [/here is our position/i, /we'll talk to everyone/i], 'p2-fund-mission': [/i'll give you our position/i, /we need easier terms/i],
};
const project = { sanitation: /housing and sanitation/i, rail: /national railway/i, mine: /rare earths/i, none: /leave the capital uncommitted/i };
const tax = { lower: /lower and simpler taxes/i, none: /no reform this year/i, progressive: /higher taxes on high incomes/i };
const services = { 'term-mandate-health': [/staff additional clinics/i], 'term-mandate-education': [/expand basic education/i] };
const transfers = { 'term-mandate-health': [/expand household transfers/i], 'term-mandate-education': [/expand basic education/i] };

export type Family = 'good' | 'regular' | 'coalition' | 'cuts' | 'austerity' | 'cv' | 'cvStrong' | 'cvCuts' | 'cp' | 'scandal' | 'hidden' | 'submission';
export function sample(): { family: Family; name: string; route: Route }[] {
  const out: { family: Family; name: string; route: Route }[] = [];
  for (const [p, pre] of Object.entries(project))
    for (const [t, tre] of Object.entries(tax)) {
      const base = { 'p1-great-project': [pre], 'p3-tax-reform': [/here's what we'll propose/i, tre] };
      out.push({ family: 'good', name: `services, ${p}, tax ${t}`, route: { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...stand, ...base, ...services } } });
      out.push({ family: 'good', name: `transfers, ${p}, tax ${t}`, route: { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...stand, ...base, ...transfers } } });
      out.push({ family: 'regular', name: `inherited, ${p}, tax ${t}`, route: { deals: { term_budget: { opp: 'small' } }, picks: { ...stand, ...base } } });
      out.push({ family: 'coalition', name: `coalition, ${p}, tax ${t}`, route: {
        deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { chief_of_staff: 'regular' } },
        picks: { ...stand, ...base, 'term-mandate-chief_of_staff': [/staff the coalition office/i], 'p1-panorama': [/i'm ready to decide/i, /let the opp nominate/i], 'term-port': [/appoint the qualified opp nominee/i, /confirm the department/i], 'term-budget-bargain': [/leave the requests with the benches/i], 'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /let states administer/i, /file this draft/i], 'term-pec-vote': [/call the vote/i] },
      } });
      out.push({ family: 'cuts', name: `cuts, ${p}, tax ${t}`, route: { budget: { first: { health: 'cut', planning: 'cut', education: 'cut' } }, picks: { ...stand, ...base, 'term-budget-bargain': [/keep the money in the national programme/i] } } });
      out.push({ family: 'austerity', name: `planning cut, lower taxes, ${p}, tax lower`, route: { deals: { term_budget: { opp: 'small' } }, budget: { first: { planning: 'cut' } }, picks: { ...stand, ...base, 'p3-tax-reform': [/here's what we'll propose/i, tax.lower] } } });
      out.push({ family: 'hidden', name: `hidden corruption, ${p}, tax ${t}`, route: {
        deals: { term_budget: { opp: 'medium-fc' } },
        picks: { ...stand, ...base, 'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i], 'term-mandate-justice': [/keep the current instructions/i], 'institution-accountant': [/acknowledge receipt/i] },
      } });
      // D7 (review round 2): half of the family spends on clinics and schools, so the family shows whether Zharan's
      // money visibly improved living conditions: those terms should be the ones that win
      const lives = p === 'rail' || p === 'none';
      out.push({ family: 'submission', name: `Zharani loan, reserved export slots, ${lives ? 'clinics + schools' : 'inherited'}, ${p === 'none' ? 'rail' : p}, tax ${t}`, route: {
        ...(lives ? { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular' as const, education: 'regular' as const } } } : {}),
        first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-dispatch'],
        // the Zharani equipment loan is lent to the state: the railway it buys is a state company
        control: { project1: 'state' },
        picks: { ...stand, 'p3-tax-reform': [/here's what we'll propose/i, tre], 'p1-great-project': [/national railway/i], 'p2-pryce': [/here is our position/i, /important partner/i], 'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
          'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i], 'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
          'diplomacy-financing-return': [/equipment-only offer/i], 'term-award-1-4': [/existing yard with the zharani/i], 'p3-crisis-strikes': [/here is what we'll do/i, /decree what the treasury can pay/i],
          'term-export-order': [/sign the zharani order/i], 'term-export-dispatch': [/keep the reserved export schedule/i], ...(lives ? services : {}) },
      } });
      out.push({ family: 'scandal', name: `scandal, ${p}, tax ${t}`, route: {
        deals: { term_budget: { opp: 'medium-fc' } }, first: ['term-mandate-justice', 'p3-crisis-avros', 'term-case'],
        budget: { first: { justice: 'regular' } }, // R1: the anti-corruption department needs an increased Justice total
        picks: { ...stand, ...base, 'term-mandate-justice': [/staff the anti-corruption department/i], 'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i], 'term-case': [/submit the authorized records/i], 'term-hearing': [/answer the evidence/i] },
      } });
    }
  // Communist Vanguard candidacies: the nomination needs national districts and progressive taxes
  const cvBase = { 'term-budget-bargain': [/keep the money in the national programme/i], 'p3-tax-reform': [/here's what we'll propose/i, tax.progressive], 'term-nomination': [/communist vanguard invitation/i, /file the communist vanguard/i], 'term-campaign': stand['term-campaign'], 'p2-pryce': stand['p2-pryce'], 'p2-fund-mission': stand['p2-fund-mission'] };
  for (const [p, pre] of Object.entries(project))
    for (const [d, deals] of Object.entries({ small: { opp: 'small' }, growth: { opp: 'medium-ipi' } })) {
      out.push({ family: 'cv', name: `CV, inherited, ${p}, ${d}`, route: { deals: { term_budget: deals }, picks: { ...cvBase, 'p1-great-project': [pre] } } });
      out.push({ family: 'cvStrong', name: `CV, clinics + schools, ${p}, ${d}`, route: { deals: { term_budget: deals }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...cvBase, ...services, 'p1-great-project': [pre] } } });
      // D5 (review round 2): the coherent communist government has more than one shape, so the family has a rate
      out.push({ family: 'cvStrong', name: `CV, clinics + schools, state-run works, ${p}, ${d}`, route: { deals: { term_budget: deals }, budget: { first: { health: 'regular', education: 'regular' } }, control: { project1: 'state' }, picks: { ...cvBase, ...services, 'p1-great-project': [pre] } } });
      out.push({ family: 'cvStrong', name: `CV, transfers + schools, ${p}, ${d}`, route: { deals: { term_budget: deals }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...cvBase, ...transfers, 'p1-great-project': [pre] } } });
      out.push({ family: 'cvCuts', name: `CV, cuts, ${p}, ${d}`, route: { deals: { term_budget: deals }, budget: { first: { health: 'cut', planning: 'cut', education: 'cut' } }, picks: { ...cvBase, 'p1-great-project': [pre] } } });
    }
  // Capital Party candidacies: the invitation opens on the platform (private districts, revenue retention, line-item veto)
  // economy pass, December 2026: a tax cut that is not paid for ends in unpaid bills and a debt crisis (core/fiscal.ts).
  // The half of the family that funds clinics and schools also pays for its tax cut, with what the Capital Party itself
  // asks for after the reform (institution-tax-notice, 4.3): a smaller state and the port authority sold. The half on
  // the inherited budget carries the gap, and that is the mediocre record that loses
  const paidFor = { 'institution-tax-notice': [/district offices/i, /cut procurement and payroll/i, /sell the katana. port authority/i] };
  const cpPlatform = {
    'p3-tax-reform': [/here's what we'll propose/i, tax.lower], 'term-budget-bargain': [/leave the requests with the benches/i],
    'term-pec-draft': [/keep the current distribution/i, /take up state finance/i, /retain more receipts/i, /take up the veto/i, /allow a veto on separable lines/i, /file this draft/i],
    'term-pec-vote': [/call the vote/i], 'term-nomination': [/capital party/i, /file the capital party/i],
    'term-campaign': stand['term-campaign'], 'p2-pryce': stand['p2-pryce'], 'p2-fund-mission': stand['p2-fund-mission'],
  };
  for (const [p, pre] of Object.entries(project))
    for (const [b, budget] of Object.entries<Record<string, 'regular'>>({ inherited: {}, services: { health: 'regular', education: 'regular' } }))
      out.push({ family: 'cp', name: `CP, ${b}, ${p}`, route: {
        deals: { term_budget: { opp: 'medium-ipi' }, tax_reform: { opp: 'high' }, term_pec: { cp: 'appeal', nf: 'appeal', fff: 'appeal', independents: 'swing' } },
        budget: { first: budget }, picks: { ...cpPlatform, ...(b === 'services' ? { ...services, ...paidFor } : {}), 'p1-great-project': [pre] },
      } });
  return out;
}

/** Election-day snapshots, taken once (the drift and every term effect are already in them). */
let snapshots: { family: Family; name: string; state: GameState }[] | undefined;
export function collect() {
  if (snapshots) return snapshots;
  snapshots = [];
  for (const { family, name, route } of sample()) {
    let snap: GameState | undefined;
    runRoute({ ...route, setup: g => { const start = g.startTurn.bind(g); g.startTurn = () => { const r = start(); if (g.state.chapter === 8 && g.state.turn === 3 && !snap) snap = JSON.parse(JSON.stringify(g.state)); return r; }; } });
    if (snap && snap.flags.candidate && !snap.flags.withdrawn && !snap.flags.term_ending) snapshots.push({ family, name, state: snap });
  }
  return snapshots;
}

