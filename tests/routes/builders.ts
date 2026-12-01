// Route builders shared by several suites (kept out of test files so importing them does not re-run those suites).
import { content, runRoute, type Route } from './harness';
import { debtInterestDue, scheduledDebtPrincipal, taxRevenue } from '../../src/core/turn';
import { budgetCostPerTurn, currentBudget } from '../../src/game/politics';
import type { Game } from '../../src/game/game';

// Reopened investment and the final allocation: first project × first award × second selection × second award.
export const first = { mine: /rare earths/i, rail: /national railway/i, sanitation: /housing and sanitation/i } as const;
const firstAward: Record<keyof typeof first, { sign: RegExp[]; hold: RegExp[] }> = {
  mine: { sign: [/sign the work order/i], hold: [/reserve the capital/i] },
  rail: { sign: [/existing yard/i], hold: [/keep the railway unsigned/i] },
  sanitation: { sign: [/lower blocks/i, /sign the work order/i], hold: [/reserve the capital/i] },
};
export const second = {
  mine: /rare earths/i, hub: /technology and university hub/i, water: /mognagna water/i, rail: /national railway/i,
  river: /ibira river network/i, sanitation: /housing and sanitation/i, none: /leave the capital uncommitted/i,
} as const;
export const ids = { mine: 1, hub: 2, water: 3, rail: 4, river: 5, sanitation: 6, none: 0 } as const;

export interface InvestmentRow {
  route: string; offered: string; second: unknown; award2: string; fc: string; operating: string; finalFC: string; warnings: number;
}

export function investmentRoute(p1: keyof typeof first, a1: 'sign' | 'hold', p2: keyof typeof second, a2: 'sign' | 'hold', extra: Route = {}): Route {
  return {
    skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
    first: ['p2-site-taua', 'region-taua-second-scope', 'term-final-allocation'],
    // these routes measure the whole price of the works against the Treasury: both projects are state companies
    control: { project1: 'state', project2: 'state' },
    ...extra,
    picks: {
      'p1-great-project': [first[p1]],
      'p2-site-taua': [/let's decide how to proceed/i, /continue authorized preparatory work/i],
      [`term-award-1-${ids[p1 as keyof typeof ids]}`]: firstAward[p1][a1],
      'term-project-second': [second[p2]],
      'region-taua-second-scope': [/use the cleared yard/i],
      [`term-award-2-${ids[p2]}`]: a2 === 'sign' ? [/sign the work order|sign tapira|existing yard|lower blocks|agreed landings/i] : [/reserve the capital/i],
      ...extra.picks,
    },
  };
}


export const draft = {
  equal: [/keep the current distribution/i],
  population: [/weight the senate by population/i],
  output: [/weight the senate by gdp/i],
  independent: [/leave the government out of lessa/i],
};
export const port = { accept: /let the opp nominate/i, refuse: /no political appointments/i };
export const floor = {
  call: [/call the vote/i],
  lessaSupport: [/hear lessa's motion/i, /ask our bench to support/i],
  lessaOppose: [/hear lessa's motion/i, /tell the clerk we oppose/i],
  stand: [/let the current rules stand/i],
};

export function tekokuRoute(rep: keyof typeof draft, state: boolean, vote: keyof typeof floor, answers: { petition?: RegExp; status?: RegExp; notice?: RegExp[]; deal?: keyof typeof port } = {}): Route {
  return {
    first: ['p3-crisis-impasse', 'region-tekoku-representation-petition', 'region-tekoku-status', 'region-tekoku-office-notice'],
    picks: {
      'p1-panorama': [/i'm ready to decide/i, port[answers.deal ?? 'accept']],
      'term-pec-draft': [...draft[rep], ...(state ? [/take up local powers/i, /let states administer/i] : []), /file this draft/i],
      'term-pec-vote': [...floor[vote]],
      'region-tekoku-representation-petition': [answers.petition ?? /keep the petition on file/i],
      'region-tekoku-status': [answers.status ?? /negotiated separation/i, /reject the demand/i],
      'region-tekoku-office-notice': answers.notice ?? [/submit the/i, /register the federal|sign and issue/i],
    },
  };
}


// Fiscal ledger: the balance and its components at each turn end, and the whip deals that produce each budget ceiling.
// "Room" at an award window = FC on hand when the award scene opens (3.3 and 6.1).
// The keys name deal sets, not outcomes: since the D4 thresholds (TUNING.budget.ceilingVotes) no deals gives an unchanged
// ceiling on the harness's default port answer, one small favour or a real concession gives 'growth', and the last set 'large'.
export const ceilings: Record<string, Record<string, string>> = {
  reduced: {},
  flat: { opp: 'small' },
  growth: { opp: 'medium-ipi' },
  large: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' },
};

export interface Ledger { at: string; fc: number; revenue: number; fixed: number; interest: number; principal: number; ministries: number }

export function ledger(route: Route): { game: Game; rows: Ledger[] } {
  const rows: Ledger[] = [];
  const { game } = runRoute({
    ...route,
    setup: g => {
      route.setup?.(g);
      const end = g.endTurn.bind(g);
      g.endTurn = () => {
        const s = g.state;
        const pop = Object.values(s.regions).reduce((sum, r) => sum + r.population, 0);
        rows.push({
          at: `${s.chapter}.${s.turn}`, fc: s.resources.FC, revenue: taxRevenue(s), fixed: pop * s.nation.costPerCapita,
          interest: debtInterestDue(s), principal: scheduledDebtPrincipal(s), ministries: budgetCostPerTurn(content.ministries, currentBudget(s, content.ministries)),
        });
        return end();
      };
    },
  });
  return { game, rows };
}

