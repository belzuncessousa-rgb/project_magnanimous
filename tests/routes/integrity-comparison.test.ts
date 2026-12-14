import { writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { termAchievements } from '../../src/game/achievements';
import { termRecord } from '../../src/game/election';
import { exposure, graft, scandal } from '../../src/game/integrity';
import { nationalAvg } from '../../src/core/query';
import { governments } from './election-governments';
import { sample } from './election-families';
import { approach } from './government-plans';
import { runRoute, type Route } from './harness';

const output=process.env.INTEGRITY_RUN;
it.runIf(output)('compares the same service and tax choices under different political commitments',()=>{
  const rows=[];
  const plans=(process.env.POLICIES??'default,rigid,retrench,bridge,bargain,transparent,stand,exchange,reform,prepared,lean,trading,coalition,estates,private,reported,merchant,exposed,risk,oversight,overreach,triage').split(',');
  for(const seed of (process.env.WORLD_SEEDS??'1').split(',').map(Number))
  for(const {name,route,line} of (process.env.CABINETS ? governments().map(g=>({...g,line:g.kind})) :
    sample().filter(x=>x.family==='good'&&x.name.includes(', rail,')).flatMap(g=>plans.map(line=>({...g,line}))))) {
    const {game,steps,warnings}=runRoute({...(process.env.CABINETS ? route : approach(route,line)),seed});
    const s=game.state,f=s.flags;
    const row={line,seed,name,warnings,awards:warnings.length?[]:termAchievements(s),ending:warnings.length?'refused':f.term_ending,
      ...termRecord(s), approval:nationalAvg(s,'approval'),cash:s.resources.FC,debt:s.nation.debt,
      graft:graft(s),exposure:exposure(s),scandal:scandal(s),compass:s.compass, military:s.nation.militaryProwess,
      actors:Object.fromEntries(Object.entries(s.actors).map(([k,a])=>[k,a.loyalty])),
      flags:Object.fromEntries(Object.entries(f).filter(([k])=>!k.startsWith('baseline.')&&!k.startsWith('response.'))),
      ...(process.env.TRACE_INTEGRITY?{choices:Object.fromEntries(steps.map(x=>[x.scene,x.choices]))}:{})};
    rows.push(row);
  }
  writeFileSync(output!,JSON.stringify(rows));
  expect(rows.length).toBeGreaterThan(0);
  for(const r of rows) for(const w of r.warnings) expect(w).toMatch(/budget not signed|signed the default totals instead/);
},900000);
