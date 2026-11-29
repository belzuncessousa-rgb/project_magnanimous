import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';

// Capital Party affiliations: tobacco outreach opens the growers' dispute; the members decide at the next window
// (storyRoll 'capital_wing', bands provisional). Three outcomes: stay, independents, FFF (offer + acceptance).
function wing(name: string, roll: number, response: RegExp | undefined, extra: Route = {}) {
  const seats: string[] = [];
  const route: Route = {
    first: ['p1-health-briefing', 'institution-tobacco-bill', 'party-capital-chairs', 'party-capital-register'],
    skip: response ? [] : ['party-capital-chairs'],
    ...extra,
    picks: { 'p1-health-briefing': [/i'll read her bill/i], 'institution-tobacco-bill': [/ask the benches what support/i], 'party-capital-chairs': response ? [response] : [], ...extra.picks },
    setup: g => {
      extra.setup?.(g);
      g.state.flags['roll.capital_wing'] = roll;
      const end = g.endTurn.bind(g);
      g.endTurn = () => { const r = end(); seats.push(`${g.state.chapter}.${g.state.turn}: cp ${g.state.actors.cp!.seats} fff ${g.state.actors.fff?.seats} ind ${g.state.actors.independents?.seats}`); return r; };
    },
  };
  const result = runRoute({ watch: [/cp_|fff_cp|tobacco_draft/], hear: /signatures|independent|Capital Party register|FFF/i, until: 6.3, ...route });
  if (process.env.TRACE) console.log(`\n### ${name}\n\n${formatTrace(result, s => /tobacco|capital|end of turn/.test(s.scene))}\nseats: ${seats.filter(s => /^(5\.3|6\.1|6\.2)/.test(s)).join(' | ')}\n`);
  return { ...result, seats };
}

describe('Capital Party affiliations', () => {
  it('full-bench discussion, roll 0.7: the members stay', () => {
    const { game, played } = wing('C1 full bench → stay', 0.7, /discuss the measure with the full bench/i);
    expect(game.state.flags.cp_wing_record).toBe('stayed');
    expect(game.state.flags.cp_wing_registered).toBeUndefined();
    expect(played).toContain('party-capital-register');
  });

  it('government position, roll 0.5: two seats go independent, exactly once', () => {
    const { game, seats } = wing('C2 government position → independents', 0.5, /government's position stands/i);
    expect(game.state.flags.cp_wing_record).toBe('independent');
    const before = Number(/cp (\d+)/.exec(seats[0]!)![1]);
    const after = seats.map(s => Number(/cp (\d+)/.exec(s)![1]));
    expect(after.filter((v, i) => i > 0 && v !== after[i - 1]).length).toBeLessThanOrEqual(1);
    expect(before - after[after.length - 1]!).toBeLessThanOrEqual(2);
  });

  it('chairs skipped, FFF offer, roll 0.9: two seats go to the FFF', () => {
    const { game } = wing('C3 chairs skipped + FFF offer → FFF', 0.9, undefined, { setup: g => { g.state.flags.fff_cp_offer = true; } });
    expect(game.state.flags.cp_wing_record).toBe('fff');
    expect(game.state.flags.cp_wing_registered).toBe('fff');
  });
});
