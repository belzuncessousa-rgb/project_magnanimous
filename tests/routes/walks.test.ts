import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route, type Trace } from './harness';
import type { Game } from '../../src/game/game';

// The seven walks of docs/story/production/FIRST-TERM-ROUTE-REVIEW.md, played through the real calendar.
// Each asserts the walk's continuity check and prints outcome, decisive choices, effects and consequences with TRACE=1.

const relevant = /inauguration|panorama|great-project|budget|allocation|port|award|project-second|pec|nomination|campaign$|election|runoff|epilogue|last-afternoon|case|hearing|public-record|delivery/;

function walk(name: string, route: Route): Trace {
  const result = runRoute({ hear: /opened|operating|appointment|unfinished|handover|signed|reelect|resign|count|state votes|record/i, ...route });
  if (process.env.TRACE) {
    const f = result.game.state.flags;
    console.log(`\n### ${name}\n\n${formatTrace(result, s => relevant.test(s.scene))}\n`);
    console.log(`OUTCOME ${name}: ending ${f.term_ending ?? '—'}; winner ${f.election_winner ?? '—'}; budget ${f.budget_outcome ?? '—'}; projects ${f.project1_awarded ?? '—'}/${f.project2_awarded ?? '—'} operating ${f.project1_operating ?? '—'}/${f.project2_operating ?? '—'}; FC ${Math.round(result.game.state.resources.FC)}; debt ${Math.round(result.game.state.nation.debt ?? 0)}; warnings ${result.warnings.length}`);
  }
  return result;
}

const flags = (g: Game) => g.state.flags;

describe('Route review walks', () => {
  it('1. a government that keeps services open', () => {
    const { game, played } = walk('W1 services open', {
      deals: { term_budget: { opp: 'small' } },
      skip: ['p2-fund-mission', 'diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
      picks: {
        'p1-panorama': [/i'm ready to decide/i, /keep the director independent/i],
        'p1-great-project': [/housing and sanitation/i],
        'term-port': [/independent shortlist/i, /confirm the department/i],
        'term-budget-bargain': [/keep the money in the national programme/i],
        'term-award-1-6': [/lower blocks/i],
        'term-pec-vote': [/let the current rules stand/i],
        'term-project-second': [/leave the capital uncommitted/i],
        'term-final-allocation': [/keep the balance in reserve/i],
        'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
        'term-campaign': [/continue with the public appearances/i],
      },
    });
    const f = flags(game);
    // D4: one small favour to the OPP is ordinary bargaining, and ordinary bargaining lands on an increased ceiling
    expect(f.budget_outcome).toBe('growth');
    expect(f.project1_operating).toBe(6);
    expect(f.great_project2).toBe(0);
    expect(f.second_budget_reserved).toBe(true);
    expect(played).not.toContain('p2-fund-mission');
    expect(game.state.nation.debt ?? 0).toBeLessThanOrEqual(game.state.flags['baseline.debt'] as number ?? Infinity);
    expect(f.candidate).toBe('pm');
  });

  it('2. a large settlement with a price', () => {
    const { game } = walk('W2 large settlement', {
      skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
      deals: { term_budget: { opp: 'medium-fc', cv: 'favours', ca: 'appeal', cp: 'appeal', fff: 'appeal' } },
      // R1: the anti-corruption department needs an increased Justice total. It is paid for by reducing two other
      // departments, so the mine award at 3.3 still fits (a player cannot fund everything)
      budget: { first: { justice: 'regular', defense: 'cut', chief_of_staff: 'cut' } },
      picks: {
        'p1-panorama': [/i'm ready to decide/i, /let the opp nominate/i],
        'p1-great-project': [/rare earths/i],
        'term-port': [/appoint the qualified opp nominee/i, /confirm the department/i],
        'term-budget-bargain': [/leave the requests with the benches/i],
        'term-mandate-justice': [/staff the anti-corruption department/i],
        'p2-contractor': [/the national consortium/i],
        'p2-site-taua': [/let's decide how to proceed/i, /continue authorized preparatory work/i],
        'term-award-1-1': [/cleared yard/i],
        'institution-accountant': [/contact her and refer the records/i],
        'institution-registrar': [/request a certified copy/i],
        'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
      },
    });
    const f = flags(game);
    expect(f.budget_outcome).toBe('large');
    expect(f.port_appointed).toBe('opp');
    expect(f.project1_awarded).toBe(1);
    expect(f.taua_award_scope).toBe('yard');
    expect(f.accountant_review).toBe('referral');
    expect(f.registrar_followup).toBe('copies');
  });

  it('3. an investment that opens in phases', () => {
    const { game, steps } = walk('W3 phases', {
      skip: ['diplomacy-financing-request', 'p2-pryce'],
      deals: { term_budget: { opp: 'medium-ipi', cv: 'favours' } },
      budget: { first: { education: 'regular' } }, // R1: the research programme needs an increased Education total
      first: ['p2-sadrah', 'term-mandate-education', 'p3-strawberry'],
      picks: {
        'p1-great-project': [/national railway/i],
        'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /finance this itself/i],
        'p2-site-rail': [/establish the direction/i, /hold consultations/i],
        'term-award-1-4': [/tapira's alignment/i],
        'p3-project-incident': [/hear what happened/i, /full investigation/i],
        'term-mandate-education': [/fund research and higher education/i],
        'p3-strawberry': [/research partnership with the universities/i],
        'term-project-second': [/technology and university hub/i],
        'term-award-2-2': [/sign the work order/i],
        'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
        'term-campaign': [/continue with the public appearances/i],
        'term-final-address': [/speak about the government's record/i, /tell them what has opened/i],
      },
    });
    const f = flags(game);
    expect(f.rail_award_alignment).toBe('tapira');
    expect(f.budget_outcome).toBe('growth');
    expect(f.project1_operating).toBe(4);
    expect(f.project2_awarded).toBe(2);
    expect(f.zharan_financing_project).toBeUndefined();
    // the project is awarded once per round: one charge at each signature
    expect(steps.filter(s => /^term-award-/.test(s.scene) && s.changes.some(c => c.startsWith('FC:'))).length).toBe(2);
  });

  it('4. the representation bargain changes election night', () => {
    // One vote per state moved to the second reading (5.2): it is offered only after the impasse. Lara promises the
    // Civic Alliance its selection rule at 3.3, lets the rules stand at 4.1, waits out the blocked Senate, and files
    // the count beside equal seats, state authority and the Alliance's clause at the second reading.
    const { game, played, steps } = walk('W4 representation bargain', {
      skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
      deals: { term_pec: { pm: 'favours', ca: 'favours', cv: 'appeal', nf: 'appeal', fff: 'appeal', independents: 'swing' } },
      picks: {
        'p1-panorama': [/i'm ready to decide/i, /no political appointments/i],
        'party-ca-terms': [/selection rule goes in/i],
        'term-pec-vote': [/let the current rules stand/i],
        'p3-crisis-impasse': [/hear the situation/i, /wait them out/i],
        'term-lessa-return': [/open the government's text/i, /consider one presidential vote/i, /include one presidential vote/i,
          /take up the alliance's selection rule/i, /include the selection rule/i, /take up local powers/i, /let states administer/i, /call the vote on this text/i],
        'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
        'term-campaign': [/continue with the public appearances/i],
      },
    });
    const f = flags(game);
    if (process.env.TRACE) console.log('W4 PEC', f['vote.term_pec'], f['vote.term_pec.margin'], 'electoral effective', f.pec_electoral_effective, 'runoff', f.runoff, f.runoff_first, f.runoff_second);
    expect(f.crisis_impasse).toBe(true);
    expect(played).toContain('term-lessa-return');
    expect(steps.find(s => s.scene === 'term-lessa-return')!.at).toBe('5.2');
    expect(f.pec_electoral_proposed).toBe(true);
    expect(f['vote.term_pec']).toBe('passed');
    expect(f.pec_electoral_effective).toBe(true);
    expect(f['constitution.authority']).toBe('state');
    expect(f['constitution.service']).toBe('merit');
    // election night counts states, not people: each candidate's total is a whole number of states (first round)
    const totals = ['lara', 'lucas', 'solano'].map(id => Number(f['election.total.' + id] ?? 0));
    expect(totals.every(Number.isInteger)).toBe(true);
    expect(totals.reduce((a, b) => a + b, 0)).toBe(Object.keys(game.state.regions).length);
  });

  it('5. spending falls and Lara loses', () => {
    const { game } = walk('W5 spending falls', {
      skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
      picks: {
        'p1-panorama': [/i'm ready to decide/i, /no political appointments/i],
        'p1-great-project': [/rare earths/i],
        'term-port': [/independent shortlist/i],
        'term-budget-bargain': [/keep the money in the national programme/i],
        'term-award-1-1': [/reserve the capital/i],
        'term-project-second': [/leave the capital uncommitted/i],
        'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
        'term-campaign': [/continue with the public appearances/i],
      },
      // a hard line takes 6.0 a turn on the graded ceiling: Planning alone (5.0) no longer meets it, and cutting Defense beside it ends the term early
      budget: { first: { planning: 'cut', chief_of_staff: 'cut' } },
    });
    const f = flags(game);
    if (process.env.TRACE) console.log('W5 budget', f.budget_outcome, 'margin', f['vote.term_budget.margin'], 'planning', f['budget.planning']);
    expect(f.budget_outcome).toBe('reduced');
    expect(f.project1_awarded).toBeUndefined();
    expect(f.candidate).toBe('pm');
    expect(f.term_ending).toBe('defeated');
  });

  it('6. Lara hands over without running', () => {
    const { game, played } = walk('W6 handover', {
      skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
      picks: {
        'p3-celia-ill': [/make time for me to go/i, /how are you feeling/i],
        'term-nomination': [/finish the term without standing/i],
        'term-epilogue': [/outstanding requests/i, /go home for lunch/i],
      },
    });
    const f = flags(game);
    expect(f.retired).toBe(true);
    expect(f.term_ending).toBe('handover');
    expect(played.filter(id => /^term-campaign-/.test(id))).toEqual([]);
    expect(played).not.toContain('term-election');
  });

  // D3 (review round 2): she decides whether to run before she files; no scene offers a withdrawal after filing
  it.each([
    [/end the appearances/i, false],
  ] as const)('a stopped campaign keeps her name on the ballot; nothing withdraws it (%s)', (decision, withdrawn) => {
    const { game, played } = walk('W6 registered candidacy', {
      picks: {
        'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
        'term-campaign': [decision],
      },
    });
    const f = flags(game);
    expect(f.candidate).toBe('pm');
    expect(Boolean(f.withdrawn)).toBe(withdrawn);
    expect(played.includes('term-last-afternoon')).toBe(withdrawn);
    expect(played.includes('term-election')).toBe(!withdrawn);
    expect(played.some(id => id.startsWith('term-campaign-'))).toBe(false);
    expect(f.term_ending === 'handover').toBe(withdrawn);
  });

  it('7. the Avros bargain leads to an inquiry and an early resignation', () => {
    const { game, played } = walk('W7 inquiry → resignation', {
      skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
      first: ['term-case'],
      // R1: the anti-corruption department needs an increased Justice total, and the total needs room under the ceiling
      deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { justice: 'regular' } },
      picks: {
        'p1-justice-briefing': [/open it/i],
        'term-mandate-justice': [/staff the anti-corruption department/i],
        'p3-crisis-avros': [/here is the government's position/i, /ask avros to resign as bench leader/i],
        'term-case': [/submit the authorized records/i],
        'term-hearing': [/sign the notice of resignation/i],
      },
    });
    const f = flags(game);
    expect(f.avros_outcome).toBe(3);
    expect(f.term_ending).toBe('resigned');
    expect(played).not.toContain('term-election');
    expect(played).not.toContain('term-nomination');
  });
});
