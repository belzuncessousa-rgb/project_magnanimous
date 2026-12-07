// BAL-01 diagnostics (docs/collab/BAL-01.md). Opt-in measurement: nothing runs unless BAL01 is set.
//   BAL01=menus  dumps every option offered on the base routes (route design aid) to BAL01_OUT or the scratch path
//   BAL01=run    plays the five families at five skill levels, the paired corrective replays and the stress tests,
//                and writes docs/collab/bal-01/runs.jsonl and docs/collab/bal-01/summary.md
import { describe, expect, it } from 'vitest';
import { writeFileSync, mkdirSync } from 'node:fs';
import { menus } from './bal01-record';
import { baseRoutes, runAll, type ShapeRoutes } from './bal01-routes';

// the calibrated economy lines live in a test file: imported only when a diagnostic is asked for, so that npm test does
// not play that suite twice
const shape: ShapeRoutes | undefined = process.env.BAL01 ? (await import('./economy-shape.test')).routes : undefined;

describe('BAL-01 balance diagnostics (measurement only)', () => {
  it.runIf(process.env.BAL01 === 'menus')('dumps the menus of the base routes', () => {
    const out: Record<string, Record<string, string[][]>> = {};
    for (const [name, route] of Object.entries(baseRoutes(shape))) out[name] = menus(route());
    const path = process.env.BAL01_OUT ?? 'bal01-menus.json';
    writeFileSync(path, JSON.stringify(out, null, 1));
    expect(Object.keys(out).length).toBeGreaterThan(0);
  }, 1200000);

  it.runIf(process.env.BAL01 === 'run')('plays the BAL-01 sample and writes the machine-readable output', () => {
    const dir = process.env.BAL01_DIR ?? 'docs/collab/bal-01';
    mkdirSync(dir, { recursive: true });
    const { runs, summary } = runAll(shape!);
    writeFileSync(`${dir}/runs.jsonl`, runs.map(r => JSON.stringify(r)).join('\n') + '\n');
    writeFileSync(`${dir}/summary.md`, summary);
    expect(runs.length).toBeGreaterThan(0);
  }, 3600000);
});
