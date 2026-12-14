import { writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { termAchievements } from '../../src/game/achievements';
import { termRecord } from '../../src/game/election';
import { nationalAvg } from '../../src/core/query';
import { approach } from './government-plans';
import { families, stressCases } from './bal01-routes';
import { runRoute, type Route } from './harness';

// Opt in to the built-in economic routes, fiscal stress cases and additional project orders.
const path = process.env.TERM_OUTCOMES;
const shapes = path ? (await import('./economy-shape.test')).routes : undefined;
it.runIf(path)('checks achievement routes against paid-for orders and the actual ending', () => {
  const rows = [];
  const cases: Record<string, Route> = {};
  for (const [name, build] of Object.entries(shapes!)) cases[name] = build();
  for (const [id, family] of Object.entries(families(shapes!))) {
    for (const [name, route] of Object.entries(family.levels)) cases[id + '/' + name] = route;
  }
  Object.assign(cases, stressCases(shapes!));
  for (const label of ['middle', 'state', 'market']) {
    for (const how of ['state company', 'partnership', 'private operator']) {
      const base = shapes![label]!();
      const form = new RegExp(how + ' runs it', 'i');
      cases[label + ' / four / ' + how] = { ...base, picks: { ...base.picks,
        'p3-project-incident': [/order the sanitation works as well/i, form],
        'term-project-works-second': [/order the technology hub as well/i, form] } };
    }
  }
  const mixed = shapes!.middle!();
  const two = shapes!['min-max: output and nothing else']!();
  const three = { ...mixed, control: { ...mixed.control, project1: 'private' as const } };
  const steady = { health:'regular', education:'regular', planning:'regular' } as const;
  const reserve = { ...three, budget: { ...three.budget, mid:steady, final:steady } };
  const restore = { ...three, budget: { ...three.budget, mid:steady, final:{...steady, health:'high' as const} } };
  for (const [name, route] of Object.entries({two, three, reserve, restore, loan:{
    ...mixed, debt:{policy:2 as const,amount:140}, first:['p2-fund-mission',...(mixed.first ?? [])] } })) {
    for (const type of ['state company', 'private operator']) {
      const form = new RegExp(type + ' runs it','i');
      cases[name+' / stretch / '+type]={ ...route, picks:{...route.picks,
        'p3-project-incident': [/order the sanitation works as well/i, form],
        'term-project-works-second': [/order the technology hub as well/i, form] } };
    }
  }
  for (const [name, route] of Object.entries({ mixed, state:shapes!.state!(), market:shapes!.market!() })) {
    for (const line of ['reform','prepared','coalition','private','exchange']) {
      const plan = approach(route, line);
      cases[name + ' / ' + line] = { ...plan, budget: { ...plan.budget, first: {
        ...plan.budget?.first, planning:'low' } } };
    }
  }
  const publicWorks = shapes!.state!();
  cases.headliner = { ...mixed, picks:{ ...mixed.picks, 'p2-festival':[/I'll go/i],
    'term-nomination':[/seek the popular movement/i,/file the popular movement/i,/^Communications$/i,/Offer Communications/i] } };
  const underworld = { ...mixed.picks, 'p1-blue-room':[/reduce the pressure for now/i],
    'term-cartel-truce':[/let the piranhas/i] };
  cases.piranhas = { ...mixed, picks:underworld };
  cases.accommodation = { ...mixed, picks:{ ...underworld, 'region-mognagna-land-register':[/estate stays off/i],
    'term-case-lists':[/arrangement on the river holds/i] } };
  cases.hearings = { ...mixed, budget:{ ...mixed.budget, mid:steady, final:steady },
    picks:{ ...mixed.picks, 'region-mognagna-route':[/transfer the route to the public/i],
      'region-mognagna-land-register':[/independent hearings/i],
      'region-mognagna-title-report':[/offer to send their confirmation/i] } };
  cases.charter = { ...mixed, first:['p2-arguedas','diplomacy-strait-port','term-arenza',
    'diplomacy-arenza-delegation','diplomacy-arenza-charter','diplomacy-vassel-accession',...(mixed.first ?? [])],
    picks:{ ...mixed.picks, 'p2-arguedas':[/give the evening/i,/here.s my answer/i,/yes to the commission/i],
    'p2-mondrath':[/draft a reply/i,/propose talks on the strait/i],
    'diplomacy-arenza-delegation':[/widen the quota/i], 'diplomacy-mondrath-note':[/earlier date/i],
    'diplomacy-strait-port':[/verify alternative capacity|how many crossings/i], 'term-arenza':[/sign the shared/i],
    'diplomacy-arenza-charter':[/senate/i,/register our instrument/i],
    'diplomacy-vassel-accession':[/give kunasai/i] } };
  cases.river = { ...cases.accommodation, budget:{...mixed.budget,mid:steady,final:steady},
    picks:{...cases.accommodation.picks, 'term-cartel-truce':[/keep it quiet/i]} };
  cases.members = cases.charter;
  cases.depots = { ...publicWorks, picks:{ ...publicWorks.picks,
    'p2-dry-season':[/here is what we/i,/emergency programme/i],
    'term-project-second':[/water system/i,/keep it domestic/i], 'term-award-2-3':[/sign the work order/i] } };
  cases.growers = { ...mixed, budget:{...mixed.budget,mid:steady,final:steady}, picks:{ ...mixed.picks, 'term-tapira':[/support the costed/i],
    'gov-titles':[/transfer the recovered/i], 'gov-credit':[/guarantee the cooperative/i] } };
  cases.red = { ...cases.growers, picks:{ ...cases.growers.picks,
    'p1-blue-room':[/make it public that we are/i], 'p2-kesht':[/arrest all three/i],
    'term-cartel-truce':[/move now/i], 'term-cartel-war':[/send the army/i],
    'term-case-lists':[/back both investigations/i], 'region-mognagna-land-register':[/independent hearings/i] } };
  for (const [name, route] of Object.entries(cases)) {
    const seed = name === 'members' ? 17 : 1;
    const { game, warnings } = runRoute({ ...route, seed });
    const s = game.state, f = s.flags;
    rows.push({ name, seed, warnings, ending: f.term_ending, ...termRecord(s), approval: nationalAvg(s,'approval'),
      military: s.nation.militaryProwess, awards: warnings.length ? [] : termAchievements(s),
      completed: [1,2,3,4].map(i => f['project' + i + '_operating']),
      orders: [1,2,3,4].map(i => f['project' + i + '_awarded']),
      programmes:Object.keys(f).filter(k=>/^initiative\.[^.]+$/.test(k) && f[k]),
      checks:[f.cartel_line,f.cartel_backed,f.farm_result,f.mognagna_title_water,f.arenza_terms,f.arenza_scope,f.arenza_government,f.arenza_charter_decision,f.strait_port_terms,f.farm_registered,f.mognagna_title_resolution,f.coronel_pact,f.case_lists,f['record.cartels']],
      closingBalance:f.extra_balance, cash: s.resources.FC, debt: s.nation.debt });
  }
  writeFileSync(path!, JSON.stringify(rows));
  expect(rows.length).toBeGreaterThan(20);
  const witnessed = new Set(rows.flatMap(r => r.awards));
  for (const key of ['veni','great','midas','shot','granary','wood','tanker','drought','blue','bffs','red','secondShift']) expect(witnessed.has(key), key).toBe(true);
}, 600000);
