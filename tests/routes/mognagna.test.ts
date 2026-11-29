import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';

// Mognagna, from the regular water route to the land title and back to water service.
const route = { municipal: /transfer the route to the public offices/i, current: /leave the current arrangement/i, review: /keep a municipal review/i, state: /state water office/i };
const title = { hearings: /fund the registry, legal assistance/i, voluntary: /advance the filed voluntary transfer/i, held: /hold the question/i };
const water = { referred: /send their confirmation to the public counter/i, copy: /give the household a copy/i };

function mognagna(r: keyof typeof route, t: keyof typeof title, w: keyof typeof water, extra: Route = {}): Route {
  return {
    first: ['term-regional-water', 'region-mognagna-route', 'region-mognagna-land-register', 'region-mognagna-title-report', 'region-mognagna-route-notice', 'term-campaign-mognagna'],
    ...extra,
    picks: {
      'term-pec-draft': r === 'state' ? [/keep the current distribution/i, /take up local powers/i, /let states administer/i, /file this draft/i] : [],
      'term-pec-vote': r === 'state' ? [/call the vote/i] : [],
      'term-regional-water': [/authorize the temporary delivery order/i, /send the temporary delivery order/i, /fund the delivery order/i],
      'region-mognagna-route': [route[r]],
      'region-mognagna-land-register': [title[t]],
      'region-mognagna-title-report': [/publish the permitted findings/i, water[w]],
      'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
      ...extra.picks,
    },
  };
}

describe('Mognagna: title to water', () => {
  it('matrix', () => {
    const rows: string[] = [];
    const results: Record<string, unknown>[] = [];
    for (const r of Object.keys(route) as (keyof typeof route)[])
      for (const t of Object.keys(title) as (keyof typeof title)[])
        for (const w of Object.keys(water) as (keyof typeof water)[]) {
          const { game, steps, played } = runRoute({ ...mognagna(r, t, w), hear: /registered address|delivery list|collected water|state office|dispatch/i });
          const f = game.state.flags;
          const campaign = steps.find(s => s.scene === 'term-campaign-mognagna');
          results.push({ r, t, w, route: f.mognagna_route, title: f.mognagna_title_resolution, water: f.mognagna_title_water });
          rows.push(`| ${r} / ${t} / ${w} | ${f.mognagna_route ?? '—'} | ${f.mognagna_title_resolution ?? '—'} | ${played.includes('region-mognagna-title-report') ? 'yes' : '—'} | ${f.mognagna_title_water ?? '—'} | ${campaign ? campaign.heard.map(h => h.slice(0, 60)).join(' / ') || '(no line)' : 'not played'} |`);
        }
    if (process.env.TRACE) console.log('| Route / title / referral | mognagna_route | title | report | water | 8.2 campaign |\n|---|---|---|---|---|---|\n' + rows.join('\n'));
    // a referral is served only on a public route, and only when a title was actually resolved
    for (const x of results) {
      if (x.water === 'served') expect(['municipal', 'state']).toContain(x.route);
      if (x.title === 'held') expect(x.water).toBeUndefined();
    }
  });
});
