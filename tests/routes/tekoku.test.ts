import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';

// Ordinary-play reach of the Tekoku statutory routes. Each row plays the whole term with one combination of the inputs
// the impasse crisis reads: Lara's reform stance (Lessa's visit and the reform push), the port terms, and the Lessa motion.
const stances = {
  open: [/open to changing the distribution/i, /government supports the motion/i],
  concerned: [/concerned about weakening/i, /government opposes it/i],
  regional: [/explore decentralization/i, /propose an alternative/i],
  priorities: [/other priorities/i, /takes no position/i],
};
const port = {
  accept: /let the opp nominate/i,
  merit: /keep the director independent/i,
  refuse: /no political appointments/i,
  defer: /no agreement until/i,
};

interface Row { route: string; meter: number; fired: boolean; approval: string; petition: boolean; status: boolean }

function play(stance: keyof typeof stances, deal: keyof typeof port): Row {
  const approval: string[] = [];
  const route: Route = {
    first: ['region-tekoku-representation-petition', 'region-tekoku-status'],
    picks: {
      'p1-lessa-visit': [stances[stance][0]!],
      'p1-panorama': [/i'm ready to decide/i, port[deal]],
      'p2-reform-push': [stances[stance][1]!],
      'region-tekoku-representation-petition': [/keep the petition on file/i],
      'region-tekoku-status': [/negotiated separation/i, /reject the demand/i],
    },
    setup: game => {
      const end = game.endTurn.bind(game);
      game.endTurn = () => {
        if (game.state.turn === 1 && [3, 5, 6, 7].includes(game.state.chapter)) approval.push(`${game.state.chapter}.1:${Math.round(game.state.regions.tekoku!.approval)}`);
        return end();
      };
    },
  };
  const { game, played } = runRoute(route);
  const crisis = game.state.crisis.impasse;
  return {
    route: `${stance}/${deal}`,
    meter: Math.round((crisis?.meter ?? 0) * 10) / 10,
    fired: !!crisis?.fired,
    approval: approval.join(' '),
    petition: played.includes('region-tekoku-representation-petition'),
    status: played.includes('region-tekoku-status'),
  };
}

describe('Tekoku: reach of the statutory routes under ordinary play', () => {
  // Known finding: the impasse pressure reads reform_result / reform_failed, set only by p2-reform-vote, which no turn lists.
  // Drop `.fails` once the pressure reads the term's Lessa motion / PEC vote (or the vote is rescheduled).
  it.fails('the impasse crisis fires on at least one ordinary route', () => {
    const rows: Row[] = [];
    for (const stance of Object.keys(stances) as (keyof typeof stances)[])
      for (const deal of Object.keys(port) as (keyof typeof port)[]) rows.push(play(stance, deal));
    if (process.env.TRACE) {
      console.log('| Route | impasse meter (threshold 7) | fired | Tekoku approval | petition | status talks |\n|---|---|---|---|---|---|');
      for (const r of rows) console.log(`| ${r.route} | ${r.meter} | ${r.fired ? 'yes' : '—'} | ${r.approval} | ${r.petition ? 'yes' : '—'} | ${r.status ? 'yes' : '—'} |`);
    }
    expect(rows.some(r => r.fired)).toBe(true);
  });
});
