// GOV120=path is intentionally opt-in. Captures what was shown, including which edition
// actually carried a story and whether the resident's reply survived timeline selection.
import { writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { families } from './bal01-routes';
import { governments } from './election-governments';
import { runRoute, type Route } from './harness';
import { socialIssues, reactions, accounts } from '../../src/game/social';

const dest = process.env.GOV120;
const shape = dest ? (await import('./economy-shape.test')).routes : undefined;

it.runIf(dest)('replays the GOV-120 cases and the comparison governments', () => {
  const levels = families(shape!).D!.levels, middle = levels.L2!;
  const fork = (base: Route, picks: NonNullable<Route['picks']>): Route => ({
    ...base, seed: 1, picks: { ...base.picks, ...picks },
  });
  // Both title routes reserve cash on the same final allocation.
  const plots: Route = { ...middle, budget: { ...middle.budget, final: { health:'high', education:'high', planning:'high' } } };
  const state = shape!.state!();
  const workshop: Route = { ...state, budget: { ...state.budget, final: { health:'high', education:'high', planning:'regular' } } };
  const research: Route = { ...plots, budget: { ...plots.budget, mid: { health:'regular', education:'regular', planning:'regular' } } };
  const transfer = { 'gov-titles': [/transfer the recovered/i] };
  const cases: Record<string, Route> = {
    base: middle, extra: levels.L3!, payment: fork(levels.L3!, { 'gov-balance': [/smaller amount/i] }),
    motor: fork(middle, { 'gov-components': [/trial batch/i], 'gov-licence': [/license the procedure/i] }),
    late: fork(plots, { ...transfer, 'gov-late': [/temporary registry/i] }),
    pool: fork(plots, { ...transfer, 'gov-credit': [/guarantee the cooperative/i] }),
    farm: fork(middle, { 'term-tapira': [/planting measure/i], 'gov-credit': [/seasonal rate/i] }),
    ore: fork(middle, { 'term-tapira': [/planting measure/i], 'gov-credit': [/seasonal rate/i],
      'term-export-order': [/market price/i, /ore goes by rail/i] }),
    clinic: fork(middle, { 'gov-pharmacy': [/follow-up/i], 'gov-hours': [/evening session/i],
      'gov-transfer': [/combine the visits/i], 'gov-rota': [/second team/i], 'gov-fee': [/underwrite/i] }),
    workshop: fork(workshop, {
      'institution-tax-notice': [/go up to the minister/i,/bank will lend/i], 'gov-supplier': [/depot approach/i] }),
    purchase: fork(plots, { 'gov-titles': [/match the cooperative/i] }),
    hearing: fork(plots, { 'term-archives': [/family meeting/i], 'institution-kesht-referral': [/ask justice/i],
      'term-files-reckoning': [/confirm the ledger/i], 'term-families-close': [/thursday/i],
      'region-mognagna-land-register': [/hold the question/i], 'gov-register': [/proof of residence/i] }),
    corridor: fork(plots, { 'term-regional-water': [/authorize the temporary/i],
      'region-mognagna-route': [/public offices/i, /route shared/i], 'term-tapira': [/crews.*back pay/i],
      'gov-credit': [/seasonal rate/i], 'term-files-reckoning': [/truth without trials/i] }),
    research: fork(research, { 'term-mandate-education': [/accept.*send the twenty/i,/research and higher education/i],
      'p3-strawberry': [/research partnership/i], 'term-project-second': [/technology and university/i, /public university/i, /keep it domestic/i] }),
    inquiry: fork(plots, { 'p2-files': [/commission an independent/i], 'term-files-reckoning': [/registers are sealed/i],
      'term-cartel-truce': [/keep building the cases/i], 'p2-kesht': [/move them quietly/i] }),
    conflict: fork(plots, { 'term-cartel-truce': [/move now/i] }),
    alliance: fork(plots, { 'term-cartel-truce': [/let the piranhas/i] }),
    absence: fork(plots, { 'term-cartel-truce': [/where the government's attention/i] }),
    public: shape!.state!(), private: shape!.market!(),
  };
  // Keep stress cases out of the representative chapter mix. They deliberately seek rare outcomes.
  if (process.env.GOV120_PROBES) {
    const named = (prefix: string) => governments().find(g => g.name.startsWith(prefix))!.route;
    for (const name of Object.keys(cases)) delete cases[name];
    cases.freight = fork(named('G12 '), { 'term-tapira': [/planting measure/i], 'gov-credit': [/seasonal rate/i] });
    cases.grant = fork(named('G8 '), { 'party-fff-centre': [/review the records renata/i, /refer the documented/i] });
    cases.vans = fork(named('G14 '), { 'institution-tax-notice': [/go up to the minister/i, /bank will lend/i] });
    cases.stretched = fork(levels.L3!, {
      'term-project-works-second': [/order the technology hub as well/i, /state company runs it/i],
      'gov-balance': [/smaller amount/i], 'gov-components': [/trial batch/i], 'gov-hours': [/evening session/i],
      'gov-fee': [/underwrite/i], 'gov-returns': [/extend the survey/i], 'gov-rota': [/second team/i],
    });
  } else if (!process.env.GOV120_SHORT) for (const {name, route} of governments()) cases[name] = route;
  const output = [];
  for (const [name,route] of Object.entries(cases)) {
    const notices: [string,string,string | undefined,string][] = [];
    const menus: Record<string, string[][]> = {};
    const flags: Record<string, unknown> = {};
    let peakArrears = 0;
    // Rotate campaign visits across the five states within the statutory three-stop limit.
    const stops = [['ibicui','ibira','mognagna'],['tapira','tekoku','mognagna'],['ibicui','tapira','tekoku'],
      ['ibira','mognagna','tapira'],['tekoku','ibira','ibicui']];
    // Hold the three stops fixed within a matched comparison.
    const fixed: Record<string,number> = { late:3, pool:3, base:2, extra:2, payment:2, motor:2, farm:1, ore:1 };
    const visits = stops[fixed[name] ?? output.length % 5]!;
    const first = [...(route.first ?? []), ...visits.map(v => 'term-campaign-' + v)];
    const {game,steps,warnings} = runRoute({ ...route, first, seed: 1, hear: /./, setup: g => {
      route.setup?.(g);
      const open = g.startTurn.bind(g);
      const start = g.startScene.bind(g);
      g.startScene = (id) => {
        const scene = start(id), read = scene.next.bind(scene);
        scene.next = () => {
          const item = read();
          if (item.type === 'choices') (menus[id] ??= []).push(
            item.options.filter(o => o.affordable && !o.locked).map(o => o.choice.label));
          return item;
        };
        return scene;
      };
      g.startTurn = () => {
        open();
        peakArrears = Math.max(peakArrears, Number(g.state.flags.arrears ?? 0));
        if (process.env.GOV120_DETAIL) flags[g.state.chapter + '.' + g.state.turn] = {...g.state.flags};
        for (const p of g.activePopups()) if (p.id.startsWith('gov-'))
          notices.push([g.state.chapter + '.' + g.state.turn, p.id, p.title, p.text]);
      };
    } });
    const s = game.state, f = s.flags;
    const editions = socialIssues(s).filter(i => i.ids.some(k => k.startsWith('gov-'))).map(i => ({
      at: i.slot,
      papers: i.ids.filter(id => id.startsWith('gov-')).map(id => game.content.news.find(n => n.id===id)),
      posts: i.ids.filter(id=>id.startsWith('gov-')).flatMap(id =>
        i.posts.filter(p => p.body === reactions[id]?.body).map(p => [id, accounts[p.author][0],p.body])),
    }));
    const focus = Object.fromEntries(Object.entries(f).filter(([k]) => /^(farm_|parts_|clinic_|extra_|cash_answer|mine_|record\.|credit_workshop|cartel_|project\d_|ore_|strawberry|tapira_|initiative\.|rail_|harvest_|pharmacy|budget\.|gov\.)/.test(k)));
    output.push({name, flags, peakArrears, ending:f.term_ending, notices, editions, focus, warnings, fc:s.resources.FC, debt:s.nation.debt,
      regions:s.regions, tech:s.nation.technology, steps:steps.filter(x=>x.scene[0]!=='(').map(({at,scene,choices,heard})=>({at,scene,choices,heard,menus:menus[scene] ?? []}))});
  }
  writeFileSync(dest!,JSON.stringify(output));
  if (process.env.GOV120_PROBES) {
    const stretched = output.find(r => r.name === 'stretched')!;
    expect(stretched.focus.project4_awarded).toBe(2);
    expect(Number(stretched.focus.extra_balance)).toBeLessThan(10);
    expect(stretched.focus.cash_answer).toBe('schedule');
    for (const id of ['gov-freight','gov-grant','gov-workshop']) {
      expect(output.some(run => run.steps.some(step => step.scene === id)), id).toBe(true);
    }
  } else {
    const byName = new Map(output.map(r => [r.name,r]));
    const run = (id: string) => byName.get(id)!;
    expect(run('motor').tech! - run('base').tech!).toBeCloseTo(0.6);
    expect(run('late').focus.farm_result).toBe('late');
    expect(run('late').focus.farm_registered).toBe(true);
    expect(Number(run('pool').focus.farm_income)).toBeGreaterThan(Number(run('late').focus.farm_income));
    expect(run('extra').debt! - run('base').debt!).toBeCloseTo(60);
    expect(run('extra').debt! - run('payment').debt!).toBeCloseTo(20);
    expect(run('payment').peakArrears).toBe(0);
    for (const [name,notice,ids] of [
      ['late', 'titles', ['deeds','missed']], ['motor','parts',['trial','accepted','licences']],
      ['payment','order',['works','smaller']],
    ] as const) {
      const route = run(name);
      expect(route.notices.some(n => n[1] === 'gov-' + notice)).toBe(true);
      for (const id of ids) expect(route.editions.some(e => e.posts.some(p => p[0] === 'gov-' + id)), id).toBe(true);
    }
  }
  expect(output.filter(x=>x.warnings.length).map(x=>[x.name,x.warnings])).toEqual([]);
}, 600000);
