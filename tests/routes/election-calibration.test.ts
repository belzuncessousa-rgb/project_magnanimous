import { describe, expect, it } from 'vitest';
import { runRoute, type Route } from './harness';
import { ELECTION_TUNING, regionScores, type ElectionTuning } from '../../src/game/election';
import { domesticRegions } from '../../src/core/query';
import type { GameState } from '../../src/core/types';

// Election calibration against the author's targets (memory: project-election-target):
//   regular routes that improved living conditions ≈ 70% reelection; coalition builders similar;
//   unique alignments (CV) ≈ 20–25%; cuts and scandal low; the campaign only tips close races.
// Each route is played once to the start of 8.3 and its state saved; the tally is then evaluated offline.
// neutral answers to the great powers unless a family is about submission (the harness's default picks are deferential)
const stand = {
  'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i],
  'p2-pryce': [/here is our position/i, /we'll talk to everyone/i], 'p2-fund-mission': [/i'll give you our position/i, /we need easier terms/i],
};
const project = { sanitation: /housing and sanitation/i, rail: /national railway/i, mine: /rare earths/i, none: /leave the capital uncommitted/i };
const tax = { lower: /lower and simpler taxes/i, none: /no reform this year/i, progressive: /higher taxes on high incomes/i };
const services = { 'term-mandate-health': [/staff additional clinics/i], 'term-mandate-education': [/expand basic education/i] };
const transfers = { 'term-mandate-health': [/expand household transfers/i], 'term-mandate-education': [/expand basic education/i] };

type Family = 'good' | 'regular' | 'coalition' | 'cuts' | 'austerity' | 'cv' | 'cvStrong' | 'cvCuts' | 'cp' | 'scandal' | 'hidden' | 'submission';
function sample(): { family: Family; name: string; route: Route }[] {
  const out: { family: Family; name: string; route: Route }[] = [];
  for (const [p, pre] of Object.entries(project))
    for (const [t, tre] of Object.entries(tax)) {
      const base = { 'p1-great-project': [pre], 'p3-tax-reform': [/here's what we'll propose/i, tre] };
      out.push({ family: 'good', name: `services, ${p}, tax ${t}`, route: { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...stand, ...base, ...services } } });
      out.push({ family: 'good', name: `transfers, ${p}, tax ${t}`, route: { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...stand, ...base, ...transfers } } });
      out.push({ family: 'regular', name: `inherited, ${p}, tax ${t}`, route: { deals: { term_budget: { opp: 'small' } }, picks: { ...stand, ...base } } });
      out.push({ family: 'coalition', name: `coalition, ${p}, tax ${t}`, route: {
        deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { chief_of_staff: 'regular' } },
        picks: { ...stand, ...base, 'term-mandate-chief_of_staff': [/staff the coalition office/i], 'p1-panorama': [/i'm ready to decide/i, /let the opp nominate/i], 'term-port': [/appoint the qualified opp nominee/i, /confirm the department/i], 'term-budget-bargain': [/leave the requests with the benches/i], 'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /let states administer/i, /file this draft/i], 'term-pec-vote': [/call the vote/i] },
      } });
      out.push({ family: 'cuts', name: `cuts, ${p}, tax ${t}`, route: { budget: { first: { health: 'cut', planning: 'cut', education: 'cut' } }, picks: { ...stand, ...base, 'term-budget-bargain': [/keep the money in the national programme/i] } } });
      out.push({ family: 'austerity', name: `planning cut, lower taxes, ${p}, tax lower`, route: { deals: { term_budget: { opp: 'small' } }, budget: { first: { planning: 'cut' } }, picks: { ...stand, ...base, 'p3-tax-reform': [/here's what we'll propose/i, tax.lower] } } });
      out.push({ family: 'hidden', name: `hidden corruption, ${p}, tax ${t}`, route: {
        deals: { term_budget: { opp: 'medium-fc' } },
        picks: { ...stand, ...base, 'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i], 'term-mandate-justice': [/keep the current instructions/i], 'institution-accountant': [/acknowledge receipt/i] },
      } });
      out.push({ family: 'submission', name: `Zharani loan, reserved export slots, ${p === 'none' ? 'rail' : p}, tax ${t}`, route: {
        first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-dispatch'],
        picks: { ...stand, 'p3-tax-reform': [/here's what we'll propose/i, tre], 'p1-great-project': [/national railway/i], 'p2-pryce': [/here is our position/i, /important partner/i], 'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
          'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i], 'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
          'diplomacy-financing-return': [/equipment-only offer/i], 'term-award-1-4': [/existing yard with the zharani/i], 'p3-crisis-strikes': [/here is what we'll do/i, /decree what the treasury can pay/i],
          'term-export-order': [/sign the zharani order/i], 'term-export-dispatch': [/keep the reserved export schedule/i] },
      } });
      out.push({ family: 'scandal', name: `scandal, ${p}, tax ${t}`, route: {
        deals: { term_budget: { opp: 'medium-fc' } }, first: ['term-mandate-justice', 'p3-crisis-avros', 'term-case'],
        budget: { first: { justice: 'regular' } }, // R1: the anti-corruption department needs an increased Justice total
        picks: { ...stand, ...base, 'term-mandate-justice': [/staff the anti-corruption department/i], 'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i], 'term-case': [/submit the authorized records/i], 'term-hearing': [/answer the evidence/i] },
      } });
    }
  // Communist Vanguard candidacies: the nomination needs national districts and progressive taxes
  const cvBase = { 'term-budget-bargain': [/keep the money in the national programme/i], 'p3-tax-reform': [/here's what we'll propose/i, tax.progressive], 'term-nomination': [/communist vanguard invitation/i, /file the communist vanguard/i], 'term-campaign': stand['term-campaign'], 'p2-pryce': stand['p2-pryce'], 'p2-fund-mission': stand['p2-fund-mission'] };
  for (const [p, pre] of Object.entries(project))
    for (const [d, deals] of Object.entries({ small: { opp: 'small' }, growth: { opp: 'medium-ipi' } })) {
      out.push({ family: 'cv', name: `CV, inherited, ${p}, ${d}`, route: { deals: { term_budget: deals }, picks: { ...cvBase, 'p1-great-project': [pre] } } });
      out.push({ family: 'cvStrong', name: `CV, clinics + schools, ${p}, ${d}`, route: { deals: { term_budget: deals }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...cvBase, ...services, 'p1-great-project': [pre] } } });
      out.push({ family: 'cvCuts', name: `CV, cuts, ${p}, ${d}`, route: { deals: { term_budget: deals }, budget: { first: { health: 'cut', planning: 'cut', education: 'cut' } }, picks: { ...cvBase, 'p1-great-project': [pre] } } });
    }
  // Capital Party candidacies: the invitation opens on the platform (private districts, revenue retention, line-item veto)
  const cpPlatform = {
    'p3-tax-reform': [/here's what we'll propose/i, tax.lower], 'term-budget-bargain': [/leave the requests with the benches/i],
    'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /retain more receipts/i, /take up presidential powers/i, /allow a veto on separable lines/i, /file this draft/i],
    'term-pec-vote': [/call the vote/i], 'term-nomination': [/capital party/i, /file the capital party/i],
    'term-campaign': stand['term-campaign'], 'p2-pryce': stand['p2-pryce'], 'p2-fund-mission': stand['p2-fund-mission'],
  };
  for (const [p, pre] of Object.entries(project))
    for (const [b, budget] of Object.entries<Record<string, 'regular'>>({ inherited: {}, services: { health: 'regular', education: 'regular' } }))
      out.push({ family: 'cp', name: `CP, ${b}, ${p}`, route: {
        deals: { term_budget: { opp: 'medium-ipi' }, tax_reform: { opp: 'high' }, term_pec: { cp: 'appeal', nf: 'appeal', fff: 'appeal', independents: 'swing' } },
        budget: { first: budget }, picks: { ...cpPlatform, ...(b === 'services' ? services : {}), 'p1-great-project': [pre] },
      } });
  return out;
}

/** Election-day snapshots, taken once (the drift and every term effect are already in them). */
let snapshots: { family: Family; name: string; state: GameState }[] | undefined;
function collect() {
  if (snapshots) return snapshots;
  snapshots = [];
  for (const { family, name, route } of sample()) {
    let snap: GameState | undefined;
    runRoute({ ...route, setup: g => { const start = g.startTurn.bind(g); g.startTurn = () => { const r = start(); if (g.state.chapter === 8 && g.state.turn === 3 && !snap) snap = JSON.parse(JSON.stringify(g.state)); return r; }; } });
    if (snap && snap.flags.candidate && !snap.flags.withdrawn && !snap.flags.term_ending) snapshots.push({ family, name, state: snap });
  }
  return snapshots;
}

type C = 'lara' | 'lucas' | 'solano';
/** The same rules as resolveElection/resolveRunoff, with a tuning override. */
export function decide(state: GameState, t: ElectionTuning): { winner: C; runoff: boolean; share: number } {
  const field: C[] = state.flags.candidate === 'cp' ? ['lara', 'solano'] : ['lara', 'lucas', 'solano'];
  const count = (cands: C[]) => {
    const totals: Record<C, number> = { lara: 0, lucas: 0, solano: 0 };
    for (const r of domesticRegions(state)) {
      const s = regionScores(state, r, t);
      if (state.flags.pec_electoral_effective) totals[[...cands].sort((a, b) => s[b] - s[a])[0]!] += 1;
      else for (const c of cands) totals[c] += Math.max(1, s[c]) ** 3 / cands.reduce((sum, id) => sum + Math.max(1, s[id]) ** 3, 0) * r.population;
    }
    return totals;
  };
  const first = count(field);
  const order = [...field].sort((a, b) => first[b] - first[a]);
  const total = field.reduce((s, c) => s + first[c], 0);
  if (field.length === 3 && first[order[0]!] <= total / 2) {
    const run = count([order[0]!, order[1]!]);
    const winner = run[order[0]!] >= run[order[1]!] ? order[0]! : order[1]!;
    return { winner, runoff: true, share: run.lara / (run[order[0]!] + run[order[1]!]) };
  }
  return { winner: order[0]!, runoff: false, share: first.lara / total };
}

export function rates(t: ElectionTuning) {
  const out: Record<string, { n: number; wins: number; min: number; max: number; lucas: number; solano: number }> = {};
  for (const { family, state } of collect()) {
    const r = decide(state, t);
    const o = (out[family] ??= { n: 0, wins: 0, min: 1, max: 0, lucas: 0, solano: 0 });
    o.n++; if (r.winner === 'lara') o.wins++; else o[r.winner]++;
    o.min = Math.min(o.min, r.share); o.max = Math.max(o.max, r.share);
  }
  return out;
}

describe('Election calibration', () => {
  it('reelection rate by route family with the current tuning', () => {
    const r = rates(ELECTION_TUNING);
    if (process.env.TRACE) {
      console.log('| Family | routes | reelected | rate | Lara share range |\n|---|---|---|---|---|');
      for (const [fam, o] of Object.entries(r)) console.log(`| ${fam} | ${o.n} | ${o.wins} | ${Math.round(100 * o.wins / o.n)}% | ${(100 * o.min).toFixed(0)}–${(100 * o.max).toFixed(0)}% | ${o.lucas} / ${o.solano} |`);
      for (const { family, name, state } of collect()) {
        const d = decide(state, ELECTION_TUNING);
        console.log(`ROW ${family} | ${name} | ${d.winner}${d.runoff ? ' (runoff)' : ''} | ${(100 * d.share).toFixed(1)}% | candidate ${state.flags.candidate} corruption ${state.flags.corruption ?? 0} crisis_avros ${!!state.flags.crisis_avros}`);
      }
    }
    expect(Object.keys(r).length).toBeGreaterThan(3);
  }, 600000);
});

describe('Election calibration search (run with CALIBRATE=1)', () => {
  it.runIf(!!process.env.CALIBRATE)('coordinate search toward the targets', () => {
    const targets: Record<string, number> = { good: 0.8, coalition: 0.7, regular: 0.45, cuts: 0.15, cv: 0.22, cvStrong: 0.55, cvCuts: 0.02, cp: 0.22, austerity: 0.25, scandal: 0.05, hidden: 0.45, submission: 0.25 };
    const loss = (t: ElectionTuning) => {
      const r = rates(t);
      const fit = Object.entries(targets).reduce((s, [k, v]) => s + (r[k] ? (r[k]!.wins / r[k]!.n - v) ** 2 : 0), 0);
      // soft target: Lara's losses split between the rivals (Lucas share of losses ≈ 0.5)
      const lucas = Object.values(r).reduce((s, o) => s + o.lucas, 0), solano = Object.values(r).reduce((s, o) => s + o.solano, 0);
      return fit + 0.3 * ((lucas + solano ? lucas / (lucas + solano) : 0.5) - 0.5) ** 2;
    };
    let t: ElectionTuning = { ...ELECTION_TUNING, candidacy: { ...ELECTION_TUNING.candidacy } };
    const knobs: [string, number[]][] = [
      ['laraOffset', Array.from({ length: 41 }, (_, i) => -20 + i)],
      ['col', [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.4]],
      ['align', [0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]],
      ['coalition', [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]],
      ['coalitionMax', [2, 3, 4, 5, 6, 8]],
      ['colCap', [6, 8, 10, 12, 16, 20]],
      ['approval', [0, 0.2, 0.4, 0.8]],
      ['scandalPublic', [4, 6, 8, 10, 12, 16, 20]],
      ['scandalPerCorruption', [0.5, 1, 1.5, 2, 3]],
      ['cv', [-14, -12, -10, -9, -8, -7, -6, -5, -4, -3]],
      ['cvBlend', [0, 0.15, 0.3, 0.45, 0.6]],
      ['cp', [-14, -12, -10, -9, -8, -7, -6, -5, -4, -3, -2, 0]],
      ['cvReliefCol', [0, 0.3, 0.6, 1, 1.5]],
      ['cvReliefCap', [2, 4, 6, 8, 10]],
      ['lucasOffset', [-4, -2, 0, 2, 4, 6, 8, 10]],
      ['solanoOffset', [-6, -4, -2, 0, 2]],
      // the author's rule: a shrinking economy helps Lucas, so this never goes to 0
      ['tiltEconomy', [0.6, 1.2, 2, 3]],
      ['tiltSocial', [0, 0.75, 1.5, 2.5, 4]],
      ['tiltForeign', [0, 0.25, 0.5, 0.75, 1, 1.5]],
      ['economy', [0, 0.15, 0.3, 0.5, 0.8, 1.2]],
      ['economyCap', [3, 5, 8, 12]],
      ['economyReference', [0, 3, 6, 9, 12, 15]],
      ['tiltCap', [4, 6, 8, 10]],
    ];
    const set = (t: ElectionTuning, k: string, v: number): ElectionTuning => k === 'cv' || k === 'cp' ? { ...t, candidacy: { ...t.candidacy, [k]: v } } : { ...t, [k]: v };
    let best = loss(t);
    for (let round = 0; round < 6; round++)
      for (const [k, values] of knobs)
        for (const v of values) { const c = set(t, k, v); const l = loss(c); if (l < best - 1e-9) { best = l; t = c; } }
    const r = rates(t);
    console.log('BEST', JSON.stringify({ lucasOffset: t.lucasOffset, solanoOffset: t.solanoOffset, tiltEconomy: t.tiltEconomy, tiltSocial: t.tiltSocial, tiltForeign: t.tiltForeign, tiltCap: t.tiltCap, economy: t.economy, economyCap: t.economyCap, economyReference: t.economyReference, laraOffset: t.laraOffset, col: t.col, colCap: t.colCap, approval: t.approval, align: t.align, coalition: t.coalition, coalitionMax: t.coalitionMax, scandalPublic: t.scandalPublic, scandalPerCorruption: t.scandalPerCorruption, cv: t.candidacy.cv, cp: t.candidacy.cp, cvBlend: t.cvBlend, cvReliefCol: t.cvReliefCol, cvReliefCap: t.cvReliefCap }), 'loss', best.toFixed(4));
    for (const [k, o] of Object.entries(r)) console.log(`RATE ${k} ${o.wins}/${o.n} = ${Math.round(100 * o.wins / o.n)}% (target ${Math.round(100 * (targets[k] ?? 0))}%) share ${(100 * o.min).toFixed(0)}–${(100 * o.max).toFixed(0)}% losses lucas/solano ${o.lucas}/${o.solano}`);
    expect(best).toBeGreaterThanOrEqual(0);
  }, 900000);
});
