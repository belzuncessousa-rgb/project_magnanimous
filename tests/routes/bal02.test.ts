// BAL-02 diagnostics (docs/collab/BAL-02.md). Opt-in measurement: nothing runs unless BAL02 is set.
//   BAL02=matched   plays every arm of tests/routes/bal02-routes.ts under its seeds and writes
//                   docs/collab/bal-02/matched.jsonl and matched.md (BAL02_DIR to write elsewhere)
//   BAL02=formula   isolated formula probes on a fresh game (no play): docs/collab/bal-02/formula.md
// Reproduce: BAL02=matched npx vitest run tests/routes/bal02.test.ts
import { describe, expect, it } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { record, type RunRecord } from './bal01-record';
import { capture, experiments } from './bal02-routes';
import { runAll } from './bal01-routes';
import { content } from './harness';
import { Game } from '../../src/game/game';
import { outputMultiplier, regionRV } from '../../src/core/turn';
import { GROWTH_TUNING } from '../../src/game/growth';
import { TUNING } from '../../src/core/tuning';
import { concessionPayment, extraOrderPrice, projectIncomePerTurn, projectPrice } from '../../src/core/control';
import { PROJECT_UPKEEP } from '../../src/game/term';
import type { ShapeRoutes } from './bal01-routes';

const shape: ShapeRoutes | undefined = process.env.BAL02 === 'matched' || process.env.BAL02 === 'compare' ? (await import('./economy-shape.test')).routes : undefined;
const dir = process.env.BAL02_DIR ?? 'docs/collab/bal-02';
const sg = (x: number | undefined) => (x === undefined ? '—' : (x >= 0 ? '+' : '') + (Math.round(x * 10) / 10));

interface ArmRun { experiment: string; arm: string; seed: number; run: RunRecord }

const vote = (r: RunRecord) => r.election.outcome + (r.election.firstRound && r.election.firstRound !== 'no ballot' && r.election.firstRound.lara !== undefined ? ` ${Math.round(100 * r.election.firstRound.lara)}%` : '')
  + (r.election.laraInRunoff === true ? `/${Math.round(100 * (r.election.runoffShare ?? 0))}%` : '');
/** numeric outcomes compared across arms (and the 2x2 interaction) */
function metrics(r: RunRecord): Record<string, number> {
  const c = r.captured as { regions: Record<string, Record<string, number>>; graft: number; scandal: number; technology: number; relation: Record<string, number>; submission: { federation: number; zharan: number } };
  const m: Record<string, number> = {
    'GDP %': r.end.gdpPct, 'living': r.end.col, 'approval': r.end.approval, 'order': r.end.order, 'cash': r.end.cash, 'overdue': r.end.arrears, 'debt': r.end.debt,
    'graft': c.graft, 'scandal': c.scandal, 'technology': c.technology, 'federation': c.relation.federation!, 'zharan': c.relation.zharan!, 'arenza': c.relation.arenza!,
    'submission F': c.submission.federation, 'submission Z': c.submission.zharan,
  };
  for (const [id, x] of Object.entries(c.regions)) for (const k of ['outputPct', 'col', 'health', 'household', 'education', 'infrastructure', 'order', 'approval']) m[`${id}.${k}`] = x[k]!;
  return m;
}

function table(rows: ArmRun[], keys: string[]): string {
  const head = `| Arm | Seed | ${keys.join(' | ')} | Vote | Notes |`;
  const lines = [head, `|${'---|'.repeat(keys.length + 4)}`];
  for (const { arm, seed, run } of rows) {
    const m = metrics(run);
    const notes = [...run.substitutions, ...run.refused.map(x => `refused "${x.wanted}"`), ...run.missedIntent.filter(x => !/term-mandate-justice/.test(x.scene)).map(x => `${x.scene}: request not offered`)].join('; ');
    lines.push(`| ${arm} | ${seed} | ${keys.map(k => sg(m[k])).join(' | ')} | ${vote(run)} | ${notes.slice(0, 300) || ''} |`);
  }
  return lines.join('\n');
}

/** (both - Y) - (X - neither), per metric, for a 2x2 at one seed */
function interaction(rows: ArmRun[], seed: number, keys: string[]): string {
  const at = (arm: string) => rows.find(r => r.arm === arm && r.seed === seed);
  const [n, x, y, b] = ['neither', 'X', 'Y', 'both'].map(at);
  if (!n || !x || !y || !b) return '';
  const [mn, mx, my, mb] = [n, x, y, b].map(r => metrics(r.run));
  const cells = keys.map(k => `${sg(mx![k]! - mn![k]!)} / ${sg(my![k]! - mn![k]!)} / ${sg(mb![k]! - mn![k]!)} / **${sg((mb![k]! - my![k]!) - (mx![k]! - mn![k]!))}**`);
  return `| seed ${seed}: X alone / Y alone / both, against neither / **extra value of X under Y** | ${cells.join(' | ')} |`;
}

const KEYS: Record<string, string[]> = {
  services: ['GDP %', 'living', 'cash', 'mognagna.health', 'ibira.health', 'ibicui.health', 'tekoku.health', 'mognagna.col', 'tekoku.col'],
  'school-roads': ['GDP %', 'living', 'mognagna.education', 'mognagna.infrastructure', 'mognagna.outputPct', 'ibira.outputPct', 'ibicui.outputPct', 'mognagna.col', 'ibira.col'],
  'second-project': ['GDP %', 'living', 'cash', 'debt', 'ibira.outputPct', 'mognagna.outputPct', 'ibicui.outputPct', 'tapira.outputPct', 'mognagna.health', 'ibicui.health', 'ibira.household'],
  'hub-preparation': ['GDP %', 'living', 'cash', 'technology', 'tekoku.outputPct', 'tekoku.education', 'ibicui.education', 'tekoku.col', 'ibira.outputPct'],
  reform: ['GDP %', 'living', 'approval', 'cash'],
  institutions: ['GDP %', 'approval', 'graft', 'scandal', 'ibicui.health', 'ibicui.approval'],
  'justice-room': ['GDP %', 'approval', 'order', 'graft', 'ibira.order', 'ibicui.household', 'mognagna.household', 'ibira.outputPct'],
  abroad: ['GDP %', 'living', 'federation', 'zharan', 'arenza', 'submission F', 'submission Z', 'tapira.outputPct', 'tapira.approval', 'debt'],
  'abroad-both-zharani': ['GDP %', 'living', 'federation', 'zharan', 'arenza', 'submission F', 'submission Z', 'tapira.outputPct', 'tapira.approval', 'debt'],
  regions: ['GDP %', 'living', 'approval', 'ibicui.col', 'mognagna.col', 'tekoku.col', 'ibicui.household', 'ibicui.order', 'tapira.col'],
  land: ['GDP %', 'living', 'mognagna.household', 'mognagna.health', 'mognagna.col', 'mognagna.approval', 'ibira.household', 'ibira.outputPct'],
  administration: ['GDP %', 'living', 'approval', 'order', 'cash'],
  financing: ['GDP %', 'living', 'approval', 'order', 'overdue', 'debt'],
  'financing-prevention': ['GDP %', 'living', 'approval', 'order', 'overdue', 'debt'],
  named: ['GDP %', 'living', 'tapira.col', 'ibicui.col', 'tekoku.col', 'ibira.col', 'mognagna.col', 'mognagna.health', 'mognagna.household', 'submission F', 'submission Z'],
  deferral: ['GDP %', 'living', 'approval', 'cash', 'overdue', 'debt'],
};

describe('BAL-02 matched investigations (measurement only)', () => {
  it.runIf(process.env.BAL02 === 'matched')('plays every arm and writes the tables', () => {
    mkdirSync(dir, { recursive: true });
    const all: ArmRun[] = [];
    const md: string[] = ['# BAL-02 matched investigations', '', 'Generated by `BAL02=matched npx vitest run tests/routes/bal02.test.ts`. Deltas against inauguration day; GDP in % of national output; regions as `state.measure`. The 2x2 rows give each change against "neither" and, in bold, the extra value of X under Y: (both − Y alone) − (X alone − neither).', ''];
    for (const e of experiments(shape!)) {
      const rows: ArmRun[] = [];
      for (const seed of e.seeds) for (const [arm, route] of Object.entries(e.arms)) {
        const run = record(`${e.id}:${arm}:${seed}`, e.id, arm, e.question, { ...route, seed }, { capture });
        rows.push({ experiment: e.id, arm, seed, run });
      }
      all.push(...rows);
      const keys = KEYS[e.id] ?? ['GDP %', 'living', 'approval', 'order', 'cash'];
      md.push(`## ${e.id}: ${e.question}`, '', `Goal: ${e.goal}.${e.x ? ` X = ${e.x}; Y = ${e.y}.` : ''}${e.note ? ' ' + e.note : ''}`, '', table(rows, keys), '');
      if (e.x) {
        md.push(`| 2x2 | ${keys.join(' | ')} |`, `|${'---|'.repeat(keys.length + 1)}`);
        for (const seed of e.seeds) md.push(interaction(rows, seed, keys));
        md.push('');
      }
      // what the arms did differently, in executed choices (first divergence from the first arm, same seed)
      const ref = rows[0]!;
      md.push('First executed difference from the first arm:', '');
      for (const r of rows.filter(x => x.seed === ref.seed && x !== ref)) {
        const a = ref.run.selected, b = r.run.selected;
        let i = 0; while (i < Math.max(a.length, b.length) && JSON.stringify(a[i]) === JSON.stringify(b[i])) i++;
        md.push(`- ${r.arm}: ${b[i] ? `${b[i]!.at} ${b[i]!.scene}: ${b[i]!.choices.join(' / ').slice(0, 160)}` : 'none'}${a[i] ? ` (first arm: ${a[i]!.choices.join(' / ').slice(0, 120)})` : ''}`);
      }
      md.push('');
    }
    writeFileSync(`${dir}/matched.jsonl`, all.map(x => JSON.stringify({ ...x.run, experiment: x.experiment, arm: x.arm, selected: x.run.selected, turns: x.run.turns.map(t => ({ at: t.at, gdpPct: t.gdpPct, col: t.col, approval: t.approval, cash: t.cash, arrears: t.arrears, debt: t.debt, crisesFired: t.crisesFired, warningsPublished: t.warningsPublished })) })).join('\n') + '\n');
    writeFileSync(`${dir}/matched.md`, md.join('\n'));
    expect(all.length).toBeGreaterThan(0);
  }, 3600000);

  it.runIf(process.env.BAL02 === 'formula')('isolated formula probes', () => {
    mkdirSync(dir, { recursive: true });
    const game = Game.newGame(content);
    const s = game.state;
    const lines: string[] = ['# BAL-02 formula probes (no play: a fresh game, one input moved at a time)', ''];
    // potential x efficiency: infrastructure and order are added inside efficiency; education multiplies the potential
    lines.push('## Output target: efficiency = (infrastructure + order) / 200, potential = (1 + education/100)(1 + ln(pop)/10) x workforce', '');
    lines.push('| State | infra | order | educ | multiplier | +5 infra | +5 order | +5 educ | +5 infra +5 educ | educ gain with the infra (complementarity) |', '|---|---|---|---|---|---|---|---|---|---|');
    for (const id of ['ibira', 'mognagna', 'ibicui', 'tekoku', 'tapira']) {
      const r = s.regions[id]!;
      const at = (d: { infrastructure?: number; stability?: number; education?: number }) => outputMultiplier({ ...r, infrastructure: r.infrastructure + (d.infrastructure ?? 0), stability: r.stability + (d.stability ?? 0), education: r.education + (d.education ?? 0) });
      const m0 = at({}), mi = at({ infrastructure: 5 }), ms = at({ stability: 5 }), me = at({ education: 5 }), mb = at({ infrastructure: 5, education: 5 });
      lines.push(`| ${id} | ${r.infrastructure.toFixed(0)} | ${r.stability.toFixed(0)} | ${r.education.toFixed(0)} | ${m0.toFixed(4)} | ${(mi - m0).toFixed(4)} | ${(ms - m0).toFixed(4)} | ${(me - m0).toFixed(4)} | ${(mb - m0).toFixed(4)} | ${((mb - mi) - (me - m0)).toFixed(5)} |`);
    }
    // the brief's example: Ibira at 15/30 and at 15/10
    const ib = s.regions.ibira!;
    const eff = (i: number, o: number) => (i + o) / 200;
    lines.push('', `Brief example (efficiency only): 15/30 -> ${eff(15, 30)}, 20/30 -> ${eff(20, 30)} (+${(eff(20, 30) - eff(15, 30)).toFixed(3)}); 15/10 -> ${eff(15, 10)}, 20/10 -> ${eff(20, 10)} (+${(eff(20, 10) - eff(15, 10)).toFixed(3)}). Ibira today: infrastructure ${ib.infrastructure.toFixed(1)}, order ${ib.stability.toFixed(1)}.`);
    const rv = regionRV(s, ib).output;
    lines.push('', `Ibira output ${ib.output.toFixed(1)}, rest value ${rv.toFixed(1)}; output closes ${TUNING.drift.outputFraction} of the gap a turn (core/turn.ts).`, '');
    // Great Projects: price, income, upkeep, growth terms, opening
    lines.push('## Great Projects: what each costs and returns (core/control.ts, term.ts, growth.ts)', '');
    lines.push('| Project | Round-2 price state / mixed / concession | Extra order (round 2) | Income a turn state / mixed | Upkeep a turn state / mixed | Concession payment (round 2) | Growth local / spillover, % a turn (x form 0.7 / 1 / 1.5) |', '|---|---|---|---|---|---|---|');
    for (const id of [1, 2, 3, 4, 5, 6]) {
      const g = GROWTH_TUNING.projects[id]!;
      lines.push(`| ${id} | ${projectPrice(2, id, 'state')} / ${Math.round(projectPrice(2, id, 'mixed') * 10) / 10} / ${projectPrice(2, id, 'private')} | ${extraOrderPrice(4, id)} | ${projectIncomePerTurn(id, 'state')} / ${projectIncomePerTurn(id, 'mixed')} | ${PROJECT_UPKEEP[id]} / ${PROJECT_UPKEEP[id]! * 0.5} | ${concessionPayment(2, id)} | ${g.local} / ${g.spillover} |`);
    }
    writeFileSync(`${dir}/formula.md`, lines.join('\n') + '\n');
    expect(lines.length).toBeGreaterThan(5);
  });

  // BAL02=compare: the BAL-01 sample and the matched arms played with each experiment switched on, against off
  it.runIf(process.env.BAL02 === 'compare')('plays the sample with each experiment on and writes the comparison', () => {
    mkdirSync(dir, { recursive: true });
    const T = TUNING as unknown as { arrears: { austerityStep: number }; budget: { lowerWhenOverdue: boolean } };
    const play = (b: number, c: boolean) => {
      const was = [T.arrears.austerityStep, T.budget.lowerWhenOverdue] as const;
      T.arrears.austerityStep = b; T.budget.lowerWhenOverdue = c;
      try {
        const sample = runAll(shape!).runs;
        const arms: RunRecord[] = [];
        for (const e of experiments(shape!).filter(x => ['financing', 'financing-prevention', 'named', 'deferral'].includes(x.id))) {
          for (const [arm, route] of Object.entries(e.arms)) arms.push(record(`${e.id}:${arm}`, e.id, arm, e.question, { ...route, seed: 1 }, { capture }));
        }
        return [...sample, ...arms];
      } finally { T.arrears.austerityStep = was[0]; T.budget.lowerWhenOverdue = was[1]; }
    };
    const base = play(0, false), withB = play(1, false), withC = play(0, true), withBC = play(1, true);
    const by = (rs: RunRecord[]) => Object.fromEntries(rs.map(r => [r.id, r]));
    const B = by(withB), C = by(withC), BC = by(withBC);
    const cell = (r?: RunRecord) => r ? `${sg(r.end.gdpPct)}%, ${vote(r)}${r.end.earlyCause ? ` (${r.end.earlyCause} ${r.end.endingAt})` : ''}, overdue ${r.end.arrears}` : '—';
    const lines = ['# BAL-02 experiments against the baseline', '', 'Generated by `BAL02=compare npx vitest run tests/routes/bal02.test.ts` with ROUTE_SEED=1. B = TUNING.arrears.austerityStep 1; C = TUNING.budget.lowerWhenOverdue. Only runs whose turn history changes under an experiment are listed.', '',
      '| Run | Baseline | B: austerity cuts | C: lower when overdue | B + C |', '|---|---|---|---|---|'];
    let changed = 0;
    for (const r of base) {
      const others = [B[r.id], C[r.id], BC[r.id]];
      if (others.every(o => o && o.historyKey === r.historyKey)) continue;
      changed++;
      lines.push(`| ${r.id} | ${cell(r)} | ${cell(B[r.id])} | ${cell(C[r.id])} | ${cell(BC[r.id])} |`);
    }
    lines.push('', `${changed} of ${base.length} runs change under at least one experiment; every other run has the same turn history.`);
    writeFileSync(`${dir}/experiments.md`, lines.join(String.fromCharCode(10)) + String.fromCharCode(10));
    writeFileSync(`${dir}/experiments-base-keys.json`, JSON.stringify(Object.fromEntries(base.map(r => [r.id, r.historyKey]))));
    expect(base.length).toBeGreaterThan(0);
  }, 3600000);
});
