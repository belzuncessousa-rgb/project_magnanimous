// BAL-03 area 1 (docs/collab/BAL-03.md): staff time to intervene (src/game/staff.ts). Each chain: what the office sees
// and when, the last action still open, the choice a player who reads it makes, and the outcome, against a control
// who has the same office and does nothing with it, and a government without the office.
import { describe, expect, it } from 'vitest';
import { writeFileSync, mkdirSync } from 'node:fs';
import { runRoute, type Route } from './harness';
import { governments } from './election-governments';

const gov = (name: string) => governments().find(g => g.name.startsWith(name + ' '))!.route;
const withPicks = (r: Route, picks: Record<string, RegExp[]>, more: Partial<Route> = {}): Route => ({ ...r, ...more, picks: { ...r.picks, ...picks } });
const office = (r: Route): Route => withPicks(r, { 'term-mandate-chief_of_staff': [/staff the coalition office/i, /keep the current instructions/i] },
  // the office needs a regular Chief of Staff's total: where the ceiling refuses it, Planning goes down a step to pay for it
  { budget: { ...r.budget, first: [{ ...(r.budget?.first as object), chief_of_staff: 'regular' as const }, { ...(r.budget?.first as object), chief_of_staff: 'regular' as const, planning: 'low' as const },
    { ...(r.budget?.first as object), chief_of_staff: 'regular' as const, planning: 'cut' as const, defense: 'low' as const }] } });
const intel = (r: Route, unit: 'domestic' | 'foreign'): Route => withPicks(r, { 'term-mandate-intelligence': [unit === 'domestic' ? /staff the domestic monitoring unit/i : /staff the foreign shielding unit/i, /keep the current instructions/i] });

interface Line { case: string; arm: string; seen?: string; flags: Record<string, unknown>; adapted: string[]; warnings: string[]; fired: string[]; result: Record<string, unknown> }
const at = (i: unknown) => typeof i === 'number' ? `${Math.floor(i / 3) + 1}.${(i % 3) + 1}` : '—';

function play(caseName: string, arm: string, route: Route, read: (f: Record<string, unknown>) => Record<string, unknown>): Line {
  const fired: string[] = [];
  const t = runRoute({ ...route, seed: 1, setup: g => { route.setup?.(g); const end = g.endTurn.bind(g); g.endTurn = () => { const w = `${g.state.chapter}.${g.state.turn}`; const r = end(); for (const c of r.firedCrises) fired.push(`${c} ${w}`); return r; }; } });
  const f = t.game.state.flags as Record<string, unknown>;
  return { case: caseName, arm, flags: Object.fromEntries(Object.entries(f).filter(([k]) => /^coalition\.|^intel\.lead\./.test(k))), adapted: t.adapted.map(a => `${a.at} ${a.note}`), warnings: t.warnings.filter(w => /deal|budget|vote/.test(w)), fired, result: read(f) };
}

export function staffCases(): Line[] {
  const out: Line[] = [];
  // C1: a binding vote at risk. P1 proposes the progressive reform at 4.2 and gets it amended (half the rates).
  const p1 = office(gov('P1'));
  const taxRead = (f: Record<string, unknown>) => ({ vote: f['vote.tax_reform'], margin: f['vote.tax_reform.margin'], reformed: f.tax_reformed, direction: f.tax_direction });
  out.push(play('C1 binding vote', 'no office', gov('P1'), taxRead));
  out.push(play('C1 binding vote', 'office, nobody acts', p1, taxRead));
  let acted = false;
  out.push(play('C1 binding vote', 'office, deals bought on the warning', { ...p1, adapt: s => {
    if (acted || !['short', 'fail'].includes(String(s.flags['coalition.watch.tax_reform.d1']))) return undefined;
    acted = true;
    return { deals: { tax_reform: { cv: 'appeal', opp: 'small' } }, note: `tax reform (progressive) read ${s.flags['coalition.watch.tax_reform.d1']} at the turn start: deals for the vote` };
  } }, taxRead));
  out.push(play('C1 binding vote', 'no office, deals bought at the vote screen', { ...gov('P1'), deals: { ...gov('P1').deals, tax_reform: { cv: 'appeal', opp: 'small' } } }, taxRead));
  // C3: two votes in two turns and one purse of influence. G6 buys three benches for the constitutional package at 4.1
  // and has the tax reform amended at 4.2. The office reads both at 4.1, with what deals could reach.
  const g5o = office(gov('G6'));
  const twoVotes = (f: Record<string, unknown>) => ({ pec: f['vote.term_pec'], pecMargin: f['vote.term_pec.margin'], tax: f['vote.tax_reform'], taxMargin: f['vote.tax_reform.margin'] });
  out.push(play('C3 two votes, one purse', 'office, nobody acts', g5o, twoVotes));
  let planned = false;
  out.push(play('C3 two votes, one purse', 'office, influence kept for the reform', { ...g5o, adapt: s => {
    const f = s.flags;
    if (planned || f['coalition.watch.tax_reform'] === undefined) return undefined;
    planned = true;
    const pecLost = f['coalition.watch.term_pec.reach'] === 'fail';
    return { deals: { ...(pecLost ? { term_pec: {} } : {}), tax_reform: { cp: 'deal', opp: 'small' } },
      note: `package reach ${f['coalition.watch.term_pec.reach']} (${f['coalition.watch.term_pec.reach_ipi']} IPI); reform ${f['coalition.watch.tax_reform']}, reach ${f['coalition.watch.tax_reform.reach']}: ${pecLost ? 'no deals on the package, ' : ''}deals on the reform` };
  } }, twoVotes));
  out.push(play('C3 two votes, one purse', 'no office, deals bought at the vote screen', { ...gov('G6'), deals: { ...gov('G6').deals, tax_reform: { cp: 'deal', opp: 'small' } } }, twoVotes));
  // C2: a comfortable majority: nothing to act on
  out.push(play('C2 comfortable majority', 'office', office(gov('G3')), taxRead));
  // I1: an unwarned crisis. G5 shares eligible services in the constitutional draft at 4.1; the impasse fires at the end
  // of 4.1 with no public note before it (warned-first applies from chapter 5)
  const impasseRead = (f: Record<string, unknown>) => ({ impasse: !!f.crisis_impasse, authority: f.pec_authority, pec: f['vote.term_pec'] });
  out.push(play('I1 unwarned crisis', 'no unit', gov('G5'), impasseRead));
  out.push(play('I1 unwarned crisis', 'domestic monitoring, nobody acts', intel(gov('G5'), 'domestic'), impasseRead));
  let drafted = false;
  const g5 = intel(gov('G5'), 'domestic');
  out.push(play('I1 unwarned crisis', 'domestic monitoring, the draft leaves services to the states', { ...g5, adapt: s => {
    if (drafted || s.flags['intel.lead.impasse'] === undefined || s.chapter !== 4) return undefined;
    drafted = true;
    const draft = (g5.picks!['term-pec-draft'] ?? []).map(re => (/share eligible services/i.test(re.source) ? /let states administer/i : re));
    return { picks: { 'term-pec-draft': draft }, note: `impasse lead since ${at(s.flags['intel.lead.impasse'])} (share ${s.flags['intel.lead.impasse.share']}): services left to the states in the draft` };
  } }, impasseRead));
  // I2: a foreign lead on a meter that never fires (no foreign crisis fires on the 25 governments)
  out.push(play('I2 foreign lead, nothing to do', 'foreign shielding', intel(gov('G15'), 'foreign'), f => ({ tarev: !!f.crisis_tarev_border, strait: !!f.crisis_strait_escalation })));
  return out;
}

describe('BAL-03 staff: information, a different action, a different outcome', () => {
  it('runs the cases and checks the chains', () => {
    const lines = staffCases();
    if (process.env.BAL03_DIR) { mkdirSync(process.env.BAL03_DIR, { recursive: true }); writeFileSync(`${process.env.BAL03_DIR}/staff.json`, JSON.stringify(lines, null, 1)); }
    if (process.env.TRACE) for (const l of lines) console.log(`${l.case} | ${l.arm} | ${JSON.stringify(l.result)} | adapted: ${l.adapted.join('; ')} | fired: ${l.fired.join(', ')} | ${l.warnings.join('; ')} | ${JSON.stringify(l.flags).slice(0, 300)}`);
    const get = (c: string, a: string) => lines.find(l => l.case.startsWith(c) && l.arm === a)!.result;
    // C1: the warning leads to the same deals the vote screen sells: the office is not needed to pass it
    expect(get('C1', 'office, nobody acts').vote).toBe('watered');
    expect(get('C1', 'office, deals bought on the warning').vote).toBe('passed');
    expect(get('C1', 'no office, deals bought at the vote screen').vote).toBe('passed');
    // C3: two votes and one purse: only the government that read the reform's count in time could pay for it
    expect(get('C3', 'office, nobody acts').tax).toBe('watered');
    expect(get('C3', 'office, influence kept for the reform').tax).toBe('passed');
    expect(get('C3', 'no office, deals bought at the vote screen').tax).toBe('watered');
    expect(lines.find(l => l.arm === 'no office, deals bought at the vote screen' && l.case.startsWith('C3'))!.warnings.join()).toMatch(/unaffordable/);
    // I1: the impasse has no public note before it fires at 4.1; the lead is seen at 3.3 and the draft avoids it
    expect(get('I1', 'no unit').impasse).toBe(true);
    expect(get('I1', 'domestic monitoring, nobody acts').impasse).toBe(true);
    expect(get('I1', 'domestic monitoring, the draft leaves services to the states').impasse).toBe(false);
    expect(lines.find(l => l.arm === 'no unit')!.flags).toEqual({});
    // I2: leads on foreign meters that never fire: nothing to do, and nothing changes
    expect(get('I2', 'foreign shielding')).toEqual({ tarev: false, strait: false });
  }, 600000);

  it('the offices write data only: switched off, every vote, crisis and outcome is the same', async () => {
    const { TUNING } = await import('../../src/core/tuning');
    const T = TUNING.staff as { enabled: boolean };
    const route = intel(office(gov('G6')), 'domestic');
    const strip = (f: Record<string, unknown>) => JSON.stringify(Object.entries(f).filter(([k]) => !/^coalition\.|^intel\./.test(k)).sort());
    const on = runRoute({ ...route, seed: 1 }).game.state;
    T.enabled = false;
    try {
      const off = runRoute({ ...route, seed: 1 }).game.state;
      expect(strip(off.flags)).toBe(strip(on.flags));
      expect(Object.values(off.regions).map(r => r.output)).toEqual(Object.values(on.regions).map(r => r.output));
    } finally { T.enabled = true; }
  }, 120000);
});
