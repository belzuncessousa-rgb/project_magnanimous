// Use final electoral outcomes, including a government that leaves office before a vote.
// The plan that asked for more than the ceiling is reported separately from playable runs.
import { writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { termRecord } from '../../src/game/election';
import { graft } from '../../src/game/integrity';
import { nationalAvg } from '../../src/core/query';
import { programme } from './government-plans';
import { sample } from './election-families';
import { runRoute, type Route } from './harness';

const out = process.env.PRESIDENCIES;
const builders = out ? (await import('./economy-shape.test')).routes : undefined;
it.runIf(out)('records what the standard and reform governments can fund, deliver and win', () => {
  const results = [];
  const cases = sample();
  const builds = ['middle','state','market'].flatMap(label =>
    ['existing','audit','reallocate','fund'].flatMap(policy => [
      ['lower', /lower and simpler taxes/i], ['none', /no reform this year/i],
      ['progressive', /higher taxes on high incomes/i], ['close loopholes', /close the loopholes/i],
    ].map(([tax, reform]) => {
      const standard = builders![label]!();
      const name = label + ' / ' + tax;
      if (reform instanceof RegExp) standard.picks = {...standard.picks, 'p3-tax-reform': [/here's what we'll propose/i, reform]};
      if (policy === 'existing') return {family:'works', name, route:standard};
      const route = programme(standard,'audit');
      route.budget = {first: {health:'regular',education:'regular',justice:'regular'},
        mid: {health:'regular',education:'regular',justice:'regular',planning:'regular'},
        final: {health:'regular',education:'regular',justice:'regular',planning:'regular'}};
      route.picks = {...route.picks, 'gov-docket': [policy==='fund' ? /extra team/i :
        policy==='reallocate' ? /procurement review first/i : /back to the districts/i]};
      return {family:'works-'+policy, name, route};
    })));
  for (const {family,name,route} of [...(process.env.BUILDERS_ONLY ? [] : cases), ...builds]) {
    if (process.env.PRESSURE_SHORT && family !== 'good' && !family.startsWith('works')) continue;
    const variants: Record<string,Route> = { [family]:route };
    if (family==='good') for (const line of ['audit','stretch','priorities','borrow'] as const)
      variants[line] = programme(route,line);
    if (family==='good') {
      const review = programme(route,'audit');
      variants.favours = {...review, first:['term-mandate-justice','p3-crisis-avros','term-case'], picks:{
        ...review.picks, 'p1-avros-bench': [/they come back\. quietly/i],
        'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i],
        'term-case': [/submit the authorized records/i], 'term-hearing': [/answer the evidence/i],
      }};
    }
    // A separate paired replay holds committee priorities and contracts fixed and varies only
    // the president's personal acceptance. Keep runs without an offer out of this comparison.
    if (process.env.PERSONAL_OFFER) {
      if (family!=='good') continue;
      for (const key of Object.keys(variants)) if (key!=='audit' && key!=='favours') delete variants[key];
      for (const [key,base] of Object.entries(variants)) {
        variants[key+'-accepted'] = {...base, picks:{...base.picks, 'p3-year-end':[/tell him i accept/i]}};
        variants[key] = {...base, picks:{...base.picks, 'p3-year-end':[/decline it. write him/i]}};
      }
    }
    for (const [plan,r] of Object.entries(variants)) {
      const {game, warnings} = runRoute({...r, seed:1});
      const s=game.state,f=s.flags;
      const rejected = warnings.length > 0;
      if (rejected) {
        results.push({plan,name,warnings,ending:'rejected'});
        continue;
      }
      results.push({plan,name,warnings,ending:f.term_ending,receipts:s.resources.FC,debt:s.nation.debt,
        tax:f.tax_reformed, country:termRecord(s), graft:graft(s),
        votes:[f['election.total.lara'],f['election.total.lucas'],f['election.total.solano']],
        quality:nationalAvg(s,'col'), output:nationalAvg(s,'output'), social:f['record.social'],
        direction:f['record.economy_outcome'], integrity:f['record.corruption'],
        exposure:f.anticorruption_formed, offer:f.lara_offer, benefit:f.lara_benefit, arrears:f.arrears_incurred_total, overdue:f.arrears,
        calendar:f.audit_calendar, departmentalArrears:f['arrears.departments'], growth:f['record.economy_outcome'], cartels:[f.rt_status,f.bp_status],
        initiatives:Object.keys(f).filter(k=>/^initiative\.[^.]+$/.test(k)&&f[k]),
        built:[1,2,3,4].filter(slot=>f['project'+slot+'_operating']).length,
        compass:s.compass, relations:Object.fromEntries(Object.entries(s.countries).map(([k,v])=>[k,v.relation])),
        services:Object.fromEntries(Object.entries(f).filter(([key])=>key.startsWith('budget.')))});
    }
  }
  writeFileSync(out!,JSON.stringify(results));
  for (const row of results) {
    // Never credit a win or a country score to a platform the player could not sign.
    if (row.warnings.length && ['stretch','borrow'].includes(row.plan)) {
      expect(row.warnings).toEqual(['term-first-allocation: budget not signed', 'term-first-allocation: signed the default totals instead']);
    } else if (row.plan.startsWith('works') && row.warnings.length) {
      // The same works plan under a different tax law may no longer fit at the next vote.
      for (const warning of row.warnings) expect(warning).toMatch(/^term-(midterm|final)-allocation: budget not signed$/);
    } else expect(row.warnings, row.plan + ' ' + row.name).toEqual([]);
  }
}, 900000);
