import { it, expect } from 'vitest';
import { writeFileSync } from 'node:fs';
import { termRecord } from '../../src/game/election';
import { runRoute, type Route } from './harness';
import { waterReport } from '../../src/game/conservation';

const dest = process.env.RIVER_OUTCOMES;
const stress = dest ? (await import('./engineered-crisis.test')).engineered : undefined;
const shape = dest ? (await import('./economy-shape.test')).routes : undefined;
it.runIf(dest)('replays the river decisions across the whole term', () => {
  const base = shape!.middle!();
  const mine = { 'term-midterm-allocation': [/keep the balance/i], 'p1-great-project': [/ready to select/i, /develop the rare earths/i],
    'p2-site-taua': [/decide how to proceed/i, /prioritize the existing/i],
    'term-award-1-1': [/full yard/i, /partnership with/i],
    'term-project-second': [/national railway/i, /keep it domestic/i] };
  const clean = { 'env-permit': [/pumps/i, /bring in the engineers/i] };
  const waive = { 'env-permit': [/sign the waiver/i] };
  const landing = { 'region-ibira-landing': [/revised concession/i, /fund the clinic/i, /afternoon boat/i] };
  const cash = { 'env-frontier': [/take the advance/i] };
  const reserve = { 'term-final-allocation': [/keep the balance/i] };
  const corridor = { 'env-frontier': [/give the councils/i] };
  const mills = { 'env-outfalls': [/speak to whoever/i, /let the second shift/i] };
  const noMine = { 'term-project-second': [/national water/i, /water system/i, /housing and sanitation/i, /keep it domestic/i] };
  const routes: Record<string, Route['picks']> = {
    vanguard: {}, vanguardLease: { ...cash }, vanguardMill: { ...mills },
    current: { ...mine }, exempt: { ...mine, ...waive }, recycle: { ...mine, ...clean },
    revisedAccess: { ...mine, ...waive, ...landing },
    revise: { ...mine, ...waive, 'region-ibira-landing': [/revised concession/i] }, exclude: { ...mine, ...waive, 'region-ibira-landing': [/where the government has/i] },
    repair: { ...mine, ...waive, 'env-inspection': [/tauá/i] },
    visitors: { ...mine, ...clean, ...landing, ...corridor, ...reserve },
    clear: { ...mine, ...clean, ...landing, ...cash, ...reserve },
    replant: { ...mine, ...clean, ...landing, ...cash, ...reserve, 'env-inspection': [/buy back/i] },
    forest: { ...mine, ...clean, ...landing, ...reserve },
    downstream: { ...mine, ...waive, ...mills, ...cash },
    filters: { ...mine, ...waive, ...mills, ...cash, 'term-delivery-late': [/filters/i] },
    extraBoats: { ...mine, ...waive, ...mills, ...cash, 'term-delivery-late': [/hire the second/i] },
    town: { ...noMine, ...reserve }, overtime: { ...noMine, ...reserve, ...mills },
    tanks: { ...noMine, ...reserve, 'p2-dry-season': [/here is what we/i, /send the crew/i] },
    pumpLimits: { ...noMine, ...reserve, 'p2-dry-season': [/here is what we/i, /households get/i] },
    combined: { ...noMine, ...reserve, 'term-budget-draft': [/put me on the call/i], 'p2-dry-season': [/here is what we/i, /households get/i] },
    road: { ...mine, 'p2-site-taua': [/decide how to proceed/i, /formal consultation/i], 'term-award-1-1': [/survey road/i,/partnership with/i] },
    safeVisit: { ...noMine, ...reserve, ...corridor, 'term-mandate-defense': [/border staff/i] },
    surveyed: { ...mine, ...clean, ...landing, ...reserve, ...corridor, 'term-budget-draft': [/put me on the call/i] },
    second: { ...waive }, noPollution: { ...clean },
  };
  const rows: Array<ReturnType<typeof termRecord> & {
    name: string; warnings: string[]; share: number; readings: {turn: number; gdp: number; producing: boolean; local: number}[]; fc: number; ending: unknown;
    posts: string[]; choices: Record<string, string[]>; reports: string[]; news: string[];
    states: {id: string; stability: number; col: number}[]; flags: Record<string, unknown>;
  }> = [];
  for (const [name, picks] of Object.entries(routes)) {
    const path = name.startsWith('vanguard') ? stress!(picks) : { ...base, picks: { ...base.picks, ...picks } };
    const readings: { turn: number; load: number; visits: boolean; gdp: number; treasury: number; producing: boolean; local: number }[] = [];
    const {game,warnings,steps} = runRoute({ ...path, seed: 1, setup(g) {
      const close = g.endTurn.bind(g);
      g.endTurn = () => {
        const { flags, turnIndex, resources } = g.state;
        readings.push({turn: turnIndex, load: Number(flags.delta_load ?? 0), visits: !!flags.forest_visits,
          producing: flags.project1_operating === 1 && flags.taua_award_scope !== 'road' && !flags.cartel_war,
          local: g.state.regions.ibira!.output, gdp: termRecord(g.state).gdpPct, treasury: resources.FC });
        return close();
      };
    } });
    const s=game.state, f=s.flags;
    const totals = ['lara','lucas','solano'].map(k => Number(f['election.total.' + k] ?? 0));
    const share = 100 * totals[0]! / (totals.reduce((a,b) => a+b, 0) || 1);
    rows.push({name,warnings,readings,share,...termRecord(s),fc:s.resources.FC,ending:f.term_ending,
      posts: (s.socialIssues ?? []).flatMap(issue => (issue.updates ?? []).flatMap(u => u.posts.filter(k => k.startsWith('river')))),
      choices:Object.fromEntries(steps.filter(x=>/^(env-|term-delivery-late|term-project-second|p2-dry-season|region-ibira-landing|term-budget-draft)/.test(x.scene)).map(x=>[x.scene,x.choices])),
      reports:s.shownPopups.filter(k=>k.startsWith('water-')), news:s.printedNews.filter(k=>k.startsWith('water-')),
      states:Object.values(s.regions).map(r=>({id:r.id,report:waterReport(s,r.id),health:r.health,infra:r.infrastructure,col:r.col-Number(f['baseline.col.'+r.id]),output:r.output,stability:r.stability})),
      flags:Object.fromEntries(Object.entries(f).filter(([k])=>/^(?:water_|outfall|well_|frontier_|bank_|mine_water|taua_|delta_|forest_|project\d_operating|landing_|ibira_landing|veldmoor_terms|river_load)/.test(k))) });
  }
  writeFileSync(dest!,JSON.stringify(rows));
  const row = (name: string) => rows.find(test => test.name === name)!;
  for (const x of rows) expect(x.warnings, x.name).toEqual([]);
  expect(row('road').choices['env-permit']).toBeUndefined();
  const early = (name: string) => row(name).readings.find(r => r.turn === 13)!.gdp;
  const ibira = (name: string) => row(name).states.find(r => r.id === 'ibira')!;
  // Opening sooner is the attraction. The late cost is in welfare and stability.
  // GDP can still finish ahead. It depends on what else this government did.
  const opening = (name: string) => row(name).readings.find(r => r.producing)!.turn;
  expect(opening('exempt')).toBe(opening('recycle') - 1);
  expect(early('exempt') - early('recycle')).toBeGreaterThan(1.5);
  for (const protectedYard of ['current', 'recycle']) {
    expect(early('exempt')).toBeGreaterThan(early(protectedYard));
    expect(ibira('exempt').col).toBeLessThan(ibira(protectedYard).col);
    expect(ibira('exempt').stability).toBeLessThan(ibira(protectedYard).stability);
  }
  expect(row('exempt').col).toBeLessThan(row('current').col);
  expect(row('current').gdpPct).toBeLessThan(row('recycle').gdpPct);
  expect(row('repair').col).toBeGreaterThan(row('exempt').col);
  expect(row('repair').reports).toContain('water-restore');
  expect(row('visitors').flags.forest_visits).toBe(true);
  expect(row('visitors').posts).toContain('riverCanopy');
  expect(row('clear').col).toBeLessThan(row('replant').col);
  expect(row('town').gdpPct).toBeGreaterThan(row('overtime').gdpPct);
  expect(row('overtime').news).toContain('water-delta');
  expect(row('combined').col).toBeGreaterThan(row('pumpLimits').col);
  expect(row('extraBoats').gdpPct).toBeGreaterThan(row('filters').gdpPct);
  expect(row('filters').col).toBeGreaterThan(row('extraBoats').col);
  expect(row('second').col).toBeLessThan(row('noPollution').col);
  expect(row('vanguard').ending).toBe('reelected');
  expect(row('vanguardLease').ending).toBe('defeated');
}, 180000);