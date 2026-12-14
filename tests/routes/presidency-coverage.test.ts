import { expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { loadContent } from '../../src/content/loader';
import { type Prose } from '../../src/scene/types';
import { meetingPosts, reactions, everyday } from '../../src/game/social';
import { orders, delegate, pendingOrders } from '../../src/game/delegation';
import { prepareStoryTurn, finishStoryEncounter } from '../../src/game/term-story';
import { upkeepTurn } from '../../src/game/upkeep';
import { fiscalRevenue } from '../../src/core/fiscal';
import { graftRest } from '../../src/game/integrity';
import { Game } from '../../src/game/game';
import { runRoute } from './harness';

const content = loadContent();
it('has a disclosed, one-time office decision for every unanswered government request', () => {
  const meetings = content.scenes.filter(s => s.id.startsWith('gov-'));
  expect(meetings.map(s=>s.id).sort()).toEqual(Object.keys(orders).sort());
  for (const meeting of meetings) {
    const s = Game.newGame(content).state;
    const [pending] = pendingOrders(s, [meeting]);
    expect(pending?.notice,meeting.id).toBeTruthy();
    delegate(s,meeting.id);
    expect(s.completedScenes).not.toContain(meeting.id);
    expect(s.flags[orders[meeting.id]!.flag]).toEqual(orders[meeting.id]!.value);
    expect(pendingOrders(s,[meeting])).toHaveLength(0);
    const first = structuredClone(s);
    delegate(s,meeting.id);
    expect(s).toEqual(first);
  }
});
it('can leave the decisions to the offices from an actual calendar', () => {
  const {game,warnings} = runRoute({seed:1,skip:[/^gov-/]});
  expect(warnings).toEqual([]);
  expect(game.state.completedScenes.some(k=>k.startsWith('gov-'))).toBe(false);
  expect(Object.keys(game.state.flags).some(k=>k.startsWith('delegated.gov-'))).toBe(true);
});
it('holds back local purchasing power only for outstanding domestic invoices', () => {
  const s=Game.newGame(content).state;
  s.flags.first_budget_signed=true;
  s.flags['growth.paused']=false;
  const key='standing.unpaidContracts.household.ibicui';
  const due=fiscalRevenue(s)/2;
  expect(due).toBeGreaterThan(0);
  s.flags.arrears=due;
  upkeepTurn(s);
  expect(s.flags[key]).toBeUndefined();
  s.flags['arrears.departments']=due;
  upkeepTurn(s);
  const first=Number(s.flags[key]);
  expect(first).toBeLessThan(0);
  s.flags['arrears.departments']=fiscalRevenue(s)/2;
  upkeepTurn(s);
  expect(Number(s.flags[key])).toBeCloseTo(first);
  s.flags['arrears.departments']=0;
  upkeepTurn(s);
  expect(s.flags[key]).toBeUndefined();
});
it('restores the normal Justice effect when a postponed review is staffed or the year ends', () => {
  const s=Game.newGame(content).state;
  s.chapter=6;
  Object.assign(s.flags,{ first_budget_signed:true, 'budget.justice':'regular', audit_calendar:'team' });
  const normal=graftRest(s);
  s.flags.audit_calendar='defer';
  expect(graftRest(s)).toBeGreaterThan(normal);
  s.flags['initiative.judicial']=true;
  expect(graftRest(s)).toEqual(normal);
  s.flags['initiative.judicial']=false;
  s.chapter=8;
  expect(graftRest(s)).toEqual(normal);
});
it('gives a seed-only order its harvest once, without a food delivery', () => {
  const s=Game.newGame(content).state;
  Object.assign(s, { chapter:4, turn:3, turnIndex:12 });
  s.flags.fiscal_relief_order='seed';
  finishStoryEncounter(s,'fiscal-relief-order');
  expect(s.flags.fiscal_relief_due).toBe(13);
  Object.assign(s,{chapter:5,turn:1,turnIndex:13});
  prepareStoryTurn(s);
  expect(s.flags.fiscal_relief_delivered).toBe('seed');
  expect(s.flags.fiscal_relief_seed_planted).toBeFalsy();
  Object.assign(s,{chapter:6,turnIndex:16});
  const held=structuredClone(s);
  held.flags.fiscal_relief_delivered='food';
  prepareStoryTurn(s); prepareStoryTurn(held);
  expect(s.flags.fiscal_relief_seed_planted).toBe(true);
  const gap=()=>s.regions.mognagna!.household-held.regions.mognagna!.household;
  expect(gap()).toBeCloseTo(4);
  s.turnIndex++; held.turnIndex++;
  prepareStoryTurn(s); prepareStoryTurn(held);
  expect(gap()).toBeCloseTo(4);
});
it.runIf(process.env.RESPONSE_COUNTS)('counts the live script with each piece of writing counted once', () => {
  const rows: Record<string,Set<string>> = {};
  const seen = new Set<string>();
  function add(kind: string, text: string) {
    const key=text.replace(/\s+/g,' ').trim();
    if(!key || seen.has(key)) return;
    (rows[kind] ??= new Set()).add(key);
    seen.add(key);
  }
  const prose = (a: Prose, gated: boolean) => {
    if (a.cond) add(a.role==='speech'?'conditional speech':'conditional narration or thought', a.text);
    else if(gated) add('responses behind a conditional choice',a.text);
  };
  for(const scene of content.scenes) for(const beat of scene.beats) for(const step of beat.steps) {
    if(step.type==='prose')prose(step.prose,false);
    if(step.type==='choices')for(const c of step.choices){
      const gated=!!(c.show||c.lock||c.req.length);
      if(gated)add('conditional options',c.label);
      for(const line of c.after)prose(line,gated);
    }
  }
  for(const scene of content.scenes) if(scene.meta.when) for(const beat of scene.beats) for(const step of beat.steps)
    if(step.type==='prose'&&!step.prose.cond)add('other prose inside conditional scenes',step.prose.text);
  for(const n of content.news) if(n.when||n.afterScene||n.queuedOnly) {
    add('conditional news',n.text);
    if(n.post)add('paper social teasers',n.post);
  }
  for(const r of content.popups) if(r.when||r.afterScene)add('conditional map or correspondence',r.text);
  for(const entry of Object.values(meetingPosts))add('meeting posts',entry.post.body);
  for(const post of [...Object.values(reactions),...Object.values(everyday)])add('article reactions',post.body);
  writeFileSync(process.env.RESPONSE_COUNTS!, JSON.stringify({total:seen.size,counts:Object.fromEntries(Object.entries(rows).map(([k,v])=>[k,v.size]))},null,2));
});
