import { expect, it } from 'vitest';
import { governments } from './election-governments';
import { runRoute, type Route } from './harness';

const bases = governments();
const base = (id: string) => bases.find(g => g.name.split(' ')[0] === id)!.route;
const patronage: Route = {
  skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
  first: ['term-mandate-justice', 'p1-justice-briefing', 'p1-treasury-briefing', 'p3-crisis-avros', 'term-case'],
  deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } },
  budget: { first: { justice: 'regular' } },
  picks: {
    'p1-great-project': [/national railway/i],
    'p1-avros-bench': [/they come back\. quietly/i],
    'p1-justice-briefing': [/open it/i],
    'p1-treasury-briefing': [/send it to renata salgado/i],
    'term-mandate-justice': [/staff the anti-corruption department/i],
    'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i],
    'term-case': [/submit the authorized records/i],
    'term-hearing': [/answer the evidence/i],
  },
};

it('reads contrasting first terms through a single effective ending', () => {
  const routes: Record<string, Route> = {
    reduced: {
      picks: { 'p1-panorama': [/i'm ready to decide/i, /no political appointments/i], 'term-port': [/independent shortlist/i],
        'term-budget-bargain': [/keep the money in the national programme/i], 'p1-great-project': [/housing and sanitation/i],
        'term-nomination': [/seek the popular movement/i, /file the popular movement/i] },
      budget: { first: { defense: 'cut', intelligence: 'cut' } },
    },
    drift: base('G18'), works: base('G4'), reform: base('G7b'), cuts: base('G15'),
    services: base('G1'), neglect: base('G14'), patronage,
    retirement: { picks: { 'p1-great-project': [/rare earths/i], 'term-nomination': [/finish the term without standing/i] } },
    early: { strike: 'refuse', budget: { first: { defense: 'cut', health: 'cut', education: 'cut' } },
      picks: { 'p1-defense-jaguars': [/disband them/i], 'p1-justice-briefing': [/receive her myself/i] } },
  };
  const budgets = new Set(), projects = new Set();
  for (const [name, route] of Object.entries(routes)) {
    const { game, warnings, played, steps } = runRoute({ ...route, hear: /./ });
    const f = game.state.flags;
    if (process.env.TRACE) console.log('ROUTE', name, f.budget_outcome, f.great_project, f.project1_operating, f.project2_operating, f.pec_electoral_effective, f.runoff, f.crisis_avros, played.includes('term-case'), f.term_ending, f.election_winner, played.length, warnings);
    budgets.add(f.budget_outcome);
    projects.add(f.great_project);
    expect(warnings, name).toEqual([]);
    if (name === 'patronage') {
      expect(f.budget_outcome).toBe('large');
      expect(played).toContain('term-case');
      expect(f.crisis_avros).toBe(true);
    }
    if (name === 'reform') {
      expect(f.pec_electoral_effective).toBe(true);
      expect(played).toContain('term-runoff');
    }
    if (name === 'works') {
      expect(f.great_project).toBe(4);
      expect(f.project1_operating).toBeUndefined();
      expect(f.project2_operating).toBe(3);
    }
    if (name === 'cuts') expect(f.term_ending).toBe('defeated');
    if (name === 'retirement') {
      expect(f.retired).toBe(true);
      expect(f.term_ending).toBe('handover');
      expect(played).not.toContain('term-election');
    }
    if (name === 'early') {
      expect(f.term_ending).toBe('coup');
      expect(played).not.toContain('term-nomination');
    } else {
      expect(new Set(steps.map(s => s.at)).size, name).toBe(24);
      expect(f.election_winner, name).toBeTruthy();
    }
    expect(game.state.ended, name).toBe(true);
    expect(played.filter(id => ['term-epilogue', 'term-memorial', 'term-strait-bulletin'].includes(id)), name).toEqual(['term-epilogue']);
    expect(played[played.length - 1], name).toBe('term-epilogue');
    expect(steps.flatMap(s => s.heard).filter(line => /\[if:|\[flag:|PLACEHOLDER|\u2699|\bNaN\b/.test(line)), name).toEqual([]);
  }
  expect(budgets).toEqual(new Set(['reduced', 'flat', 'growth', 'large']));
  expect(projects).toEqual(new Set([1, 4, 6]));
}, 30000);
