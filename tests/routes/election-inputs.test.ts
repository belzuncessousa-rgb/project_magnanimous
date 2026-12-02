import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { alignmentPenalty } from '../../src/core/alignment';
import type { GameState } from '../../src/core/types';

// Inputs to the election, per route family: compass fit of Lara and each rival's party per state, change in living
// conditions, approval, coalition breadth and corruption at 8.2 (just before the vote).
const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] };
const mandates = {
  services: { 'term-mandate-health': [/staff additional clinics/i], 'term-mandate-education': [/expand basic education/i] },
  transfers: { 'term-mandate-health': [/expand household transfers/i], 'term-mandate-education': [/expand basic education/i] },
  coalition: { 'term-mandate-chief_of_staff': [/staff the coalition office/i] },
};
export const families: Record<string, Route> = {
  'inherited (flat, no mandates)': { deals: { term_budget: { opp: 'small' } }, picks: { ...stand } },
  'services (growth, clinics + schools, sanitation)': { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...stand, ...mandates.services, 'p1-great-project': [/housing and sanitation/i] } },
  'transfers (growth, transfers + schools)': { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...stand, ...mandates.transfers } },
  'coalition (OPP appointment, private districts, coalition office)': { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { chief_of_staff: 'regular' } }, picks: { ...stand, ...mandates.coalition, 'p1-panorama': [/i'm ready to decide/i, /let the opp nominate/i], 'term-port': [/appoint the qualified opp nominee/i, /confirm the department/i], 'term-budget-bargain': [/leave the requests with the benches/i] } },
  'cuts (reduced, health cut, planning cut)': { budget: { first: { health: 'cut', planning: 'cut' } }, picks: { ...stand, 'term-budget-bargain': [/keep the money in the national programme/i] } },
  'CV candidacy (national districts, progressive tax)': { picks: { 'term-budget-bargain': [/keep the money in the national programme/i], 'p3-tax-reform': [/here's what we'll propose/i, /higher taxes on high incomes/i], 'term-nomination': [/communist vanguard invitation/i, /file the communist vanguard/i], 'term-campaign': stand['term-campaign'] } },
};

const pop = (s: GameState) => Object.values(s.regions).reduce((sum, r) => sum + r.population, 0);
const avg = (s: GameState, f: (r: GameState['regions'][string]) => number) => Object.values(s.regions).reduce((sum, r) => sum + f(r) * r.population, 0) / pop(s);

describe('Election inputs by route family', () => {
  it('measures', () => {
    const rows: string[] = [];
    for (const [name, route] of Object.entries(families)) {
      let snap: Record<string, string> = {};
      let col0 = 0;
      const { game } = runRoute({
        ...route,
        setup: g => {
          col0 = avg(g.state, r => r.col);
          const end = g.endTurn.bind(g);
          g.endTurn = () => {
            const s = g.state;
            if (s.chapter === 8 && s.turn === 2) {
              const party = (id: string) => s.actors[id]!;
              snap = {
                lara: Object.values(s.regions).map(r => `${r.id.slice(0, 3)} ${alignmentPenalty(s.compass, r.compass, r.relevance).toFixed(1)}`).join(' '),
                cp: Object.values(s.regions).map(r => alignmentPenalty(party('cp').compass!, r.compass, r.relevance).toFixed(1)).join(' '),
                nf: Object.values(s.regions).map(r => alignmentPenalty(party('nf').compass!, r.compass, r.relevance).toFixed(1)).join(' '),
                col: (avg(s, r => r.col) - col0).toFixed(1),
                approval: avg(s, r => r.approval).toFixed(1),
                coalition: String(Object.values(s.actors).filter(a => a.kind === 'party' && a.seats && a.loyalty >= 3).length),
                corruption: String(s.flags.corruption ?? 0),
              };
            }
            return end();
          };
        },
      });
      const f = game.state.flags;
      rows.push(`| ${name} | ${snap.col} | ${snap.approval} | ${snap.coalition} | ${snap.corruption} | ${snap.lara} | ${snap.cp} | ${snap.nf} | ${f.election_winner ?? '—'} |`);
    }
    if (process.env.TRACE) console.log('| Family | ΔCoL | approval | parties ≥3 | corruption | Lara penalty by state | CP penalty | NF penalty | winner |\n|---|---|---|---|---|---|---|---|---|\n' + rows.join('\n'));
    expect(rows.length).toBe(Object.keys(families).length);
    void content;
  });
});
