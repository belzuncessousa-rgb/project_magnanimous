// The fiscal rules over whole terms (economy pass, December 2026; author's direction of 30 November): the debt meter
// and the debt crisis, unpaid bills, federalism in the formulas, idle cash and the government that does not operate.
// Run with TRACE=1 to print the tables; TRACE=2 adds the turn-by-turn table of every line.
import { describe, expect, it } from 'vitest';
import { debtLines, federal, lineTable, measureLine, nonOperating, nonOperatingCut, quietKeeps, turnTable, unfunded, unfundedBorrowed, unfundedTaxCut, type FiscalLine } from './fiscal-lines';
import { routes } from './economy-shape.test';
import { governments } from './election-governments';
import { sample } from './election-families';

const show = (lines: FiscalLine[]) => {
  if (process.env.TRACE) console.log(lineTable(lines));
  if (process.env.TRACE === '2') for (const l of lines) console.log(turnTable(l));
};

describe('Fiscal rules over a term', () => {
  it('measure', () => {
    const lines = [
      ...Object.entries(debtLines).map(([name, route]) => measureLine(name, route())),
      measureLine('unfunded provision', unfunded()),
      measureLine('unfunded provision, tax cut', unfundedTaxCut()),
      measureLine('unfunded, tax cut, borrowed', unfundedBorrowed()),
      measureLine('careless: state companies and a tax cut', routes['careless: state companies and a tax cut']!()),
      measureLine('quiet keeps', quietKeeps()),
      measureLine('does not operate', nonOperating()),
      measureLine('does not operate, lowest totals', nonOperatingCut()),
      measureLine('current', federal('current')),
      measureLine('retention', federal('retention')),
      measureLine('retention + state authority', federal('retention', 'state')),
      measureLine('equalization', federal('equalization')),
    ];
    show(lines);
    if (process.env.TRACE) for (const l of lines.slice(-4)) console.log(l.name, JSON.stringify(Object.fromEntries(Object.entries(l.states).map(([k, v]) => [k, v.toFixed(1) + '% / ' + l.statesCol[k]!.toFixed(1)]))));
    if (process.env.TRACE) for (const l of lines) if (l.warnings.length) console.log(l.name, [...new Set(l.warnings)].join(' | '));
    expect(lines.length).toBeGreaterThan(0);
  }, 600000);

  // measurement only (GOV=1 TRACE=1): the 25 governments and the election families under the fiscal rules
  it.skipIf(!process.env.GOV)('the governments and the families, measured', () => {
    const lines = [...governments().map(g => measureLine(g.kind + ' ' + g.name, g.route)), ...(process.env.GOV === '2' ? sample().map(f => measureLine(f.family + ': ' + f.name, f.route)) : [])];
    console.log(lineTable(lines));
  }, 1200000);
});
