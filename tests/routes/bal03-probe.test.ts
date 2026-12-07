// BAL-03 probes (opt-in, BAL03=votes|meters|watch|intel, output to OUT): the surveys behind the staff design.
// votes: vote results and margins on the 25 governments; meters: when each crisis meter reaches 0.4 and 0.6 of its
// threshold and fires; watch: the coalition office flags; intel: the Intelligence leads by unit.
import { describe, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { content, runRoute } from './harness';
import { governments } from './election-governments';
describe.runIf(process.env.BAL03 === 'votes')('probe', () => {
  it('votes', () => {
    const out: string[] = [];
    for (const g of governments()) {
      const t = runRoute({ ...g.route, seed: 1 });
      const f = t.game.state.flags;
      const v = Object.entries(f).filter(([k]) => /^vote\.[a-z_]+$/.test(k)).map(([k, x]) => `${k.slice(5)}=${x}(${f[k + '.margin']})`).join(' ');
      const at = t.steps.filter(s => s.choices.some(c => /count|vote|Senate/i.test(c))).map(s => s.at + ' ' + s.scene).join(', ');
      out.push(`${g.name.split(' ')[0]} | ${v} | deals: ${JSON.stringify(g.route.deals ?? {})} | ${t.warnings.filter(w => /deal|vote/.test(w)).join('; ')} | ${at}`);
    }
    writeFileSync(process.env.OUT!, out.join('\n'));
  }, 600000);
});
describe.runIf(process.env.BAL03 === 'meters')('probe meters', () => {
  it('meters', () => {
    const out: string[] = [];
    const defs = new Map(content.crises.map(d => [d.id, d]));
    for (const g of governments()) {
      const first: Record<string, Record<string, string>> = {};
      runRoute({ ...g.route, seed: 1, setup: gm => {
        g.route.setup?.(gm);
        const end = gm.endTurn.bind(gm);
        gm.endTurn = () => { const at = `${gm.state.chapter}.${gm.state.turn}`; const r = end();
          for (const [id, c] of Object.entries(gm.state.crisis)) { const d = defs.get(id); if (!d || !d.threshold) continue; const x = c.meter / d.threshold; const f = (first[id] ??= {});
            if (x >= 0.4) f.l ??= at; if (x >= 0.6) f.s ??= at; if (c.fired) f.f ??= at; }
          return r; };
      } });
      out.push(`${g.name.split(' ')[0]} | ` + Object.entries(first).filter(([, f]) => f.l).map(([id, f]) => `${id} 0.4@${f.l} 0.6@${f.s ?? '-'} fire@${f.f ?? '-'}`).join('; '));
    }
    writeFileSync(process.env.OUT!, out.join('\n'));
  }, 600000);
});
describe.runIf(process.env.BAL03 === 'watch')('probe watch', () => {
  it('watch', () => {
    const out: string[] = [];
    for (const name of ['G19', 'G7', 'G5', 'G16', 'G18', 'G20', 'G1']) {
      const g = governments().find(x => x.name.startsWith(name + ' '))!;
      const route = { ...g.route, seed: 1, budget: { ...g.route.budget, first: { ...(g.route.budget?.first as object), chief_of_staff: 'regular' as const } },
        picks: { ...g.route.picks, 'term-mandate-chief_of_staff': [/staff the coalition office/i] } };
      const t = runRoute(route);
      const f = t.game.state.flags;
      out.push(`${name} | ${Object.entries(f).filter(([k]) => /^coalition\.|^vote\.[a-z_]+$|tax_direction|initiative.coalition/.test(k)).map(([k, v]) => `${k}=${v}`).join(' ')} | ${t.warnings.filter(w => /budget|deal/.test(w)).join('; ')}`);
    }
    writeFileSync(process.env.OUT!, out.join('\n'));
  }, 600000);
});
describe.runIf(process.env.BAL03 === 'intel')('probe intel', () => {
  it('intel', () => {
    const out: string[] = [];
    for (const g of governments()) for (const unit of [/domestic monitoring/i, /foreign shielding/i]) {
      const route = { ...g.route, seed: 1, picks: { ...g.route.picks, 'term-mandate-intelligence': [unit] } };
      const fired: string[] = [];
      const t = runRoute({ ...route, setup: gm => { const end = gm.endTurn.bind(gm); gm.endTurn = () => { const at = `${gm.state.chapter}.${gm.state.turn}`; const r = end(); for (const c of r.firedCrises) fired.push(`${c}@${at}`); return r; }; } });
      const f = t.game.state.flags;
      const leads = Object.entries(f).filter(([k]) => /^intel\.lead\.[a-z_]+$/.test(k)).map(([k, v]) => `${k.slice(11)}@${v}${f[k + '.projected'] ? 'p' : ''}(${f[k + '.share']})`);
      out.push(`${g.name.split(' ')[0]} ${unit.source.split(' ')[0]} ${f['initiative.domestic_monitoring'] ? 'DM' : ''}${f['initiative.foreign_shielding'] ? 'FS' : ''} | leads: ${leads.join(' ')} | fired: ${fired.join(' ')}`);
    }
    writeFileSync(process.env.OUT!, out.join('\n'));
  }, 900000);
});
describe.runIf(process.env.BAL03 === 'defer')('probe deferral', () => {
  it('defer', () => {
    const out: string[] = [];
    for (const g of governments()) {
      const seen: string[] = [];
      runRoute({ ...g.route, seed: 1, setup: gm => { const start = gm.startTurn.bind(gm); gm.startTurn = () => { start(); const f = gm.state.flags;
        if (f.fiscal_deferral_options !== undefined) seen.push(`${gm.state.chapter}.${gm.state.turn}:${f.fiscal_deferral_options}${f.fiscal_deferral_options ? `[slot ${f['fiscal_deferral.0.slot']} p${f['fiscal_deferral.0.project']} saves ${f['fiscal_deferral.0.saves']}]` : ''}`); }; } });
      if (seen.length) out.push(`${g.name.split(' ')[0]} | ${seen.join(' ')}`);
    }
    writeFileSync(process.env.OUT!, out.join('\n') || 'none');
  }, 600000);
});
