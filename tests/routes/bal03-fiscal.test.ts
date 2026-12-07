// BAL-03 area 3 (docs/collab/BAL-03.md): honest fiscal recovery. A: when the forecast refreshes and what it says before
// the reform vote and at the 4.3 notice; the scene gate that a continuing shortfall keeps closed.
import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';
import { governments } from './election-governments';

const gov = (name: string) => governments().find(g => g.name.startsWith(name + ' '))!.route;

interface Row { at: string; when: 'start' | string; forecast?: unknown; net?: unknown; ifReform?: string; arrears: number; lastShortfall?: unknown; turnIndex: number }
export function forecastPath(route: Route): Row[] {
  const rows: Row[] = [];
  const read = (g: { state: { chapter: number; turn: number; turnIndex: number; flags: Record<string, unknown> } }, when: string) => {
    const f = g.state.flags;
    const ifr = [1, 2, 3].map(d => f['fiscal_shortfall_if_reform.d' + d]).some(v => v !== undefined) ? [1, 2, 3].map(d => f['fiscal_shortfall_if_reform.d' + d] ?? '-').join('/') : undefined;
    rows.push({ at: `${g.state.chapter}.${g.state.turn}`, when, forecast: f.fiscal_shortfall_in, net: f.fiscal_net_turn, ...(ifr ? { ifReform: ifr } : {}), arrears: Math.round(Number(f.arrears ?? 0)), lastShortfall: f.arrears_last_turn, turnIndex: g.state.turnIndex });
  };
  runRoute({ ...route, seed: 1, setup: g => {
    route.setup?.(g);
    const start = g.startTurn.bind(g);
    g.startTurn = () => { start(); read(g, 'start'); };
    const complete = g.completeScene.bind(g);
    g.completeScene = (id: string, next?: string) => { const out = complete(id, next); if (/^(fiscal-|term-debt|p3-tax-reform|institution-tax-notice|term-crisis-debt|term-first-allocation|term-midterm|term-final-allocation|term-project-works-second)/.test(id)) read(g, id); return out; };
  } });
  return rows;
}

describe('BAL-03 fiscal: the forecast before the vote and at the notice', () => {
  it('G17 can read the tax cut\'s effect before voting it, and the 4.3 notice is the first actionable date', () => {
    const rows = forecastPath(gov('G17'));
    if (process.env.TRACE) console.log(rows.map(r => `${r.at} ${r.when}: ${r.forecast ?? '-'}/${r.net ?? '-'}${r.ifReform ? ` if-reform ${r.ifReform}` : ''} overdue ${r.arrears} last ${r.lastShortfall ?? '-'}`).join('\n'));
    const start41 = rows.find(r => r.at === '4.1' && r.when === 'start')!;
    // before the vote: the cut (direction 2) leaves far fewer turns than the course in force
    const [, cut] = String(start41.ifReform).split('/').map(Number);
    expect(cut).toBeLessThan(Number(start41.forecast));
    // the same turn as the first signature, the forecast exists (refreshed after the scene, not at the next start)
    expect(rows.some(r => r.at === '2.3' && r.when === 'term-first-allocation' && r.forecast !== undefined)).toBe(true);
    // the gate of fiscal-arrears-settlement (turnIndex > arrears_last_turn) never opens while the balance grows
    const overdue = rows.filter(r => r.when === 'start' && r.arrears > 0);
    expect(overdue.length).toBeGreaterThan(0);
    expect(overdue.filter(r => r.turnIndex > Number(r.lastShortfall))).toEqual([]);
  }, 120000);

  it('a player who reads the pre-vote forecast proposes another reform: the mistake is recoverable before it is made', async () => {
    const { record } = await import('./bal01-record');
    const g17 = gov('G17');
    let read = false;
    const responder: Route = { ...g17, seed: 1, adapt: s => {
      const cut = Number(s.flags['fiscal_shortfall_if_reform.d2']);
      if (read || !(cut <= 3)) return undefined;
      read = true;
      return { picks: { 'p3-tax-reform': [/here's what we'll propose/i, /close the loopholes/i] }, note: `the cut leaves ${cut} turns of cash (${s.flags.fiscal_shortfall_in} on the course in force): the loopholes instead` };
    } };
    const control = record('G17', 'fiscal', 'nobody acts', '', { ...g17, seed: 1 });
    const acted = record('G17-read', 'fiscal', 'reads the forecast', '', responder);
    if (process.env.TRACE) for (const r of [control, acted]) console.log(r.level, r.end.gdpPct, r.end.arrears, r.election.outcome, r.end.earlyCause ?? '');
    expect(control.end.earlyCause).toBe('coup');
    expect(acted.end.endingKind).toBe('election');
    expect(acted.end.arrears).toBeLessThan(control.end.arrears);
  }, 120000);

});

describe('BAL-03 fiscal: the scoped deferral (src/game/deferral.ts)', () => {
  function openings(route: Route, order?: { at: string; slot: number; turns: number }) {
    const rows: { at: string; options?: unknown; unavailable?: unknown; fallback?: unknown; due?: unknown; deferred?: unknown; saved?: unknown; outstanding?: unknown; operating?: unknown; offer?: unknown }[] = [];
    const t = runRoute({ ...route, seed: 1, setup: g => {
      route.setup?.(g);
      const start = g.startTurn.bind(g);
      g.startTurn = () => {
        start();
        const f = g.state.flags, at = `${g.state.chapter}.${g.state.turn}`;
        // the scene contract: a scene that offers the deferral writes defer_opening.<slot> = <turns>
        if (order && at === order.at && Number(f.fiscal_deferral_options) > 0) f['defer_opening.' + order.slot] = order.turns;
        const s = order?.slot ?? 1;
        rows.push({ at, options: f.fiscal_deferral_options, unavailable: f.fiscal_deferral_unavailable, fallback: f.fiscal_deferral_fallback, due: f['project' + s + '_due'],
          deferred: f['deferred_opening.' + s], saved: f['deferred_opening.' + s + '.saved'], outstanding: f['deferred_opening.' + s + '.outstanding'], operating: f['project' + s + '_operating'], offer: f.fund_deferral_offer });
      };
    } });
    return { rows, state: t.game.state };
  }

  it('an unrecoverable deficit with nothing to defer: an explicit unavailable state and the standing order, no rescue', () => {
    const { rows, state } = openings(gov('G17'));
    const near = rows.filter(r => r.options !== undefined);
    expect(near[0]!.at).toBe('4.3');
    expect(near.every(r => r.options === 0 && r.unavailable === 'no_unstarted_commitment' && r.fallback === 'standing_order')).toBe(true);
    // the Fund's deferral is a separate thing, and a borrower with no principal scheduled has none
    expect(state.flags.debt_policy === 1).toBe(false);
  }, 120000);

  it('a solvent government is never offered a deferral', () => {
    const { rows } = openings(gov('G1'));
    expect(rows.filter(r => r.options !== undefined)).toEqual([]);
  }, 120000);

  it('G2 defers its railway opening two turns at 4.3: the upkeep is saved, the benefits wait, nothing is paid twice', async () => {
    const { record } = await import('./bal01-record');
    const plain = openings(gov('G2'));
    const deferred = openings(gov('G2'), { at: '4.3', slot: 1, turns: 2 });
    if (process.env.TRACE) for (const r of deferred.rows.filter(x => /^[4-6]\./.test(x.at))) console.log(JSON.stringify(r));
    const opened = (rows: typeof plain.rows) => rows.find(r => r.operating)!.at;
    expect(plain.rows.find(r => r.at === '4.3')!.options).toBe(1);
    expect(opened(deferred.rows)).not.toBe(opened(plain.rows));
    const last = deferred.rows[deferred.rows.length - 1]!;
    expect(last.deferred).toBe(2);
    expect(last.saved).toBe(2);
    // the partnership's railway earns 3 a turn for the Treasury: the delay costs more than it saves
    expect(deferred.state.flags['deferred_opening.1.income_forgone']).toBe(6);
    expect(last.outstanding).toBeUndefined();
    // the cost of the delay is in the output, not in a penalty
    const order = { at: '4.3', slot: 1, turns: 2 };
    const a = record('G2', 'fiscal', 'plain', '', { ...gov('G2'), seed: 1 });
    const b = record('G2d', 'fiscal', 'deferred', '', { ...gov('G2'), seed: 1, setup: g => { const st = g.startTurn.bind(g); g.startTurn = () => { st(); if (`${g.state.chapter}.${g.state.turn}` === order.at) g.state.flags['defer_opening.1'] = 2; }; } });
    if (process.env.TRACE) console.log('G2 plain', a.end.gdpPct, a.end.cash, a.election.outcome, '| deferred', b.end.gdpPct, b.end.cash, b.election.outcome);
    expect(b.end.gdpPct).toBeLessThan(a.end.gdpPct);
  }, 180000);
});

