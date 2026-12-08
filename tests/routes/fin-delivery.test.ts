import { expect, it } from 'vitest';
import { taxRevenue, reinvestShare } from '../../src/core/turn';
import { nationalGrowth } from '../../src/game/growth';
import { Game } from '../../src/game/game';
import { prepareChapterFive } from '../../src/game/chapter-five';
import { exportTurn } from '../../src/game/exports';
import { content, runRoute } from './harness';
import { investmentRoute } from './builders';
import { governments } from './election-governments';

function at(chapter: number, turn: number, flags: Record<string, string | boolean | number>) {
  const g = Game.newGame(content);
  Object.assign(g.state, { chapter, turn, turnIndex: (chapter - 1) * 3 + turn - 1 });
  Object.assign(g.state.flags, flags);
  g.state.resources.FC = 20;
  return g;
}

function read(g: Game, id: string, pick = /^$/) {
  const runner = g.startScene(id);
  const lines: string[] = [];
  const offers: string[] = [];
  for (let i = 0; i < 2000; i++) {
    const item = runner.next();
    if (item.type === 'prose') lines.push(item.prose.text);
    if (item.type === 'choices') {
      const options = item.options.filter(o => o.affordable && !o.locked);
      offers.push(...options.map(o => o.choice.label));
      runner.choose((options.find(o => pick.test(o.choice.label)) ?? options[0])!.index);
    }
    if (item.type === 'end') {
      expect(runner.warnings).toEqual([]);
      g.completeScene(id, item.nextScene);
      return { text: lines.join(' '), options: offers.join(' ') };
    }
  }
  throw Error(id);
}

it('the visit secures a survey, the district needs actual graduates, and relief is possible without them', () => {
  const visit = at(5, 2, { 'initiative.basic_education': true, 'budget.education': 'regular' });
  read(visit, 'institution-school-term', /costed staffing/);
  for (const level of [39.99, 40]) {
    const g = at(7, 2, visit.state.flags);
    const r = g.state.regions.mognagna!;
    r.education = level;
    r.base.education = 45;
    const { text, options } = read(g, 'term-late-services', level < 40 ? /relief teachers/ : /local applicants/);
    expect(options.includes('local applicants')).toBe(level >= 40);
    expect(text).toContain(level < 40 ? 'Only one of the sisters passed' : 'Two women from here passed');
    expect(r.education).toBeCloseTo(level + 1);
    expect(g.state.resources.FC).toBe(level < 40 ? 18 : 20);
    const result = read(at(8, 2, g.state.flags), 'term-campaign-mognagna');
    expect(result.text).toContain(level < 40 ? 'whole term up' : 'notice of appeal');
  }
  const poor = at(7, 2, visit.state.flags);
  poor.state.resources.FC = 0;
  read(poor, 'term-late-services');
  expect(poor.state.flags.hill_schools).toBe('bus');
  expect(read(at(7, 2, {}), 'term-late-services').options).not.toContain('relief teachers');
});

it('the river can sell freight without a mine, while the passenger connection has a separate cost', () => {
  for (const slot of [1, 2, 3, 4]) {
    const g = at(7, 3, { ['project' + slot + '_operating']: 5, 'project.5': 'operating' });
    expect(g.isAvailable(g.scene('term-export-order')!)).toBe(true);
    read(g, 'term-export-order', /connecting bus/);
    expect(g.state.flags.river_freight_agreement).toBe('standard');
    expect(g.state.flags.export_order).toBeUndefined();
    expect(g.state.resources.FC).toBe(16);
    expect(read(at(8, 2, g.state.flags), 'term-campaign-ibira').text).toContain('board in the window');
  }
  const road = at(5, 1, { project1_operating: 1, taua_award_scope: 'road' });
  expect(road.isAvailable(road.scene('term-export-order')!)).toBe(false);
});

it('only an operating ore concession can be revised, and the actual next shipment earns less', () => {
  const run = (pick: RegExp) => {
    const g = at(6, 1, { project1_operating: 1, project1_awarded: 1, 'project.1': 'operating' });
    read(g, 'term-export-order', /whole output/);
    const review = g.scene('term-ore-review')!;
    expect(g.isAvailable(review)).toBe(false);
    exportTurn(g.state);
    g.state.turnIndex++;
    exportTurn(g.state);
    expect(g.isAvailable(review)).toBe(true);
    read(g, review.id, pick);
    const before = g.state.regions.ibira!.output;
    g.state.turnIndex++;
    exportTurn(g.state);
    expect(g.state.flags.rail_export_review).toBeUndefined();
    return g.state.regions.ibira!.output - before;
  };
  expect(run(/full volume/)).toBeGreaterThan(run(/amendment/));
});

it('the same development loan pays wages only with both access and reliable delivery', () => {
  for (const [roads, order, outcome] of [[42, 60, 'orders'], [41, 80, 'freight'], [52, 59, 'insurance']] as const) {
    const g = at(7, 1, { public_credit: true });
    const r = g.state.regions.mognagna!;
    r.infrastructure = roads;
    r.stability = order;
    r.household = 50;
    read(g, 'term-record-review');
    expect(g.state.flags.credit_workshop).toBe(outcome);
    expect(r.household).toBe(outcome === 'orders' ? 52 : 50);
  }
});

it('the Saturday estimate returns only when requested, and moving staff requires an operating programme', () => {
  for (const funded of [false, true]) {
    const visit = at(3, 2, { first_budget_signed: true });
    read(visit, 'institution-health-hours', /costed option/);
    const g = at(7, 2, { ...visit.state.flags, 'initiative.public_health': true, 'budget.health': funded ? 'regular' : 'cut' });
    const result = read(g, 'term-late-services', funded ? /Move the Thursday/ : /Pay for Saturday/);
    expect(result.options.includes('Move the Thursday')).toBe(funded);
    expect(g.state.flags.sugar_bay_saturday).toBe(funded ? 'moved' : 'extra');
    expect(g.state.resources.FC).toBe(funded ? 20 : 18);
  }
  expect(read(at(7, 2, { sugar_bay_hours_response: 'notice' }), 'term-late-services').options).not.toContain('Pay for Saturday');
});

it('a private foreign lead reaches the diplomatic desk before the Strait crisis only', () => {
  const note = (flags: Record<string, string | number>) => read(at(5, 3, flags), 'diplomacy-mondrath-note').text;
  expect(note({ 'intel.lead.strait_escalation': 10 })).toContain('shipping agents');
  expect(note({ 'intel.lead.strait_escalation': 10, strait_outcome: 'mediated' })).not.toContain('shipping agents');
  expect(note({})).not.toContain('shipping agents');
});

it('reaches the new decisions through the calendar without injected capacity', () => {
  const base = governments().find(g => g.name.startsWith('G1 '))!.route;
  const result = runRoute({ ...base, seed: 1,
    first: ['p1-health-briefing', 'institution-health-hours', 'institution-school-term', 'term-late-services', 'term-project-second', 'region-ibira-landing', 'term-award-2-5', 'term-export-order'],
    picks: { ...base.picks, 'institution-health-hours': [/costed option/], 'institution-school-term': [/costed staffing/],
      'term-late-services': [/Move the Thursday/, /local applicants/], 'term-project-second': [/river network/i],
      'region-ibira-landing': [/proceed where the government has authority/i], 'term-award-2-5': [/agreed landings/i, /private operator/i],
      'term-export-order': [/Book the oil/] } });
  const f = result.game.state.flags;
  if (process.env.TRACE) console.log('DELIVERY', JSON.stringify(result.steps.filter(s => /health-hours|school-term|late-services|award-2|ibira-landing|project-second|export-order|mandate-education/.test(s.scene)).map(s => [s.at, s.scene, s.choices])), result.game.state.regions.mognagna!.education, f['project.5']);
  expect(result.warnings).toEqual([]);
  expect(f.hill_schools).toBe('local');
  expect(f.sugar_bay_saturday).toBe('moved');
  expect(f.river_freight_agreement).toBe('standard');
  expect(result.played).toContain('term-epilogue');
});

it('culture enables the regional broadcast while a live curriculum pact enables the binding rule', () => {
  for (const power of [44.99, 45]) {
    const g = at(7, 2, { mognagna_festival_grant: 'school' });
    g.state.nation.culturalPower = power;
    expect(g.isAvailable(g.scene('institution-songbook')!)).toBe(true);
    const result = read(g, 'institution-songbook', /both voices/);
    expect(result.options.includes('both voices')).toBe(power >= 45);
    expect(result.options).not.toContain('Only the official');
    expect(g.state.flags.songbook).toBe(power >= 45 ? 'exchange' : 'editors');
    expect(read(at(8, 2, g.state.flags), 'term-campaign-mognagna').text).toContain('borrow chairs');
  }
  const other = at(7, 2, { nf_pact: 'curriculum' });
  read(other, 'institution-songbook', /Only the official/);
  expect(other.state.flags.songbook).toBe('rule');
  expect(other.state.flags.nf_course).toBe(-1);
  const left = at(7, 2, { nf_pact: 'curriculum', tekoku_external_jurisdiction: true });
  expect(left.isAvailable(left.scene('institution-songbook')!)).toBe(false);
});

it('an evening laboratory needs supervisors, an operating campus and actual local preparation', () => {
  const prepared = { 'initiative.higher_ed': true, 'budget.education': 'regular', school_term_followup: 'supervisors', 'project.2': 'operating', hub_missing: 'none' };
  for (const level of [79.99, 80]) {
    const g = at(7, 1, prepared);
    g.state.regions.tekoku!.education = level;
    const before = g.state.nation.technology ?? 0;
    const result = read(g, 'term-hub-intake', /evening lab/);
    expect(result.options.includes('evening lab')).toBe(level >= 80);
    expect(g.state.nation.technology).toBe(before + (level >= 80 ? 1 : 0));
  }
  for (const flags of [{ hub_missing: 'training' }, { 'project.2': 'awarded' }, { school_term_followup: 'dates' }]) {
    const g = at(7, 1, { ...prepared, ...flags });
    g.state.regions.tekoku!.education = 90;
    expect(read(g, 'term-hub-intake').options).not.toContain('evening lab');
  }
});

it('can run an evening laboratory and a regional broadcast from a fresh inauguration', () => {
  const result = runRoute(investmentRoute('rail', 'sign', 'hub', 'sign', { seed: 1,
    first: ['term-mandate-education', 'p3-strawberry', 'p2-festival', 'institution-school-term', 'term-hub-intake', 'institution-songbook'],
    deals: { term_budget: { opp: 'medium-ipi', cv: 'favours' } },
    budget: { first: { education: 'regular', chief_of_staff: 'regular' } },
    picks: { 'term-mandate-education': [/fund research and higher education/i], 'p3-strawberry': [/research partnership with the universities/i],
      'term-mandate-chief_of_staff': [/cultural fund/i], 'p2-festival': [/fund the stage/i],
      'institution-school-term': [/have a supervisor/i], 'term-hub-intake': [/evening lab/i], 'institution-songbook': [/both voices/i] },
  }));
  const f = result.game.state.flags;
  if (process.env.TRACE) console.log('CAMPUS', JSON.stringify(result.steps.filter(s => /mandate-chief|festival|hub-intake|songbook|school-term|award-2|project-second/.test(s.scene)).map(s => [s.at, s.scene, s.choices])), f.hub_missing, result.game.state.regions.tekoku!.education, result.game.state.nation.culturalPower);
  expect(result.warnings).toEqual([]);
  expect(f.hub_evening).toBe(true);
  expect(f.songbook).toBe('exchange');
  expect(result.played).toContain('term-epilogue');
});

it('reopens the schedule for a new river order in every slot and clears stale shipment states', () => {
  for (const slot of [1, 2, 3, 4]) {
    const g = at(7, 2, { ['project' + slot + '_operating']: 5, 'project.5': 'operating' });
    const s = g.state;
    s.completedScenes.push('term-export-order');
    prepareChapterFive(s);
    expect(g.isAvailable(g.scene('term-export-order')!)).toBe(true);
    const output = () => [s.regions.ibira!.output, s.regions.ibicui!.output];
    const before = output();
    exportTurn(s);
    expect(output()).toEqual(before);
    read(g, 'term-export-order', /Book the oil/);
    prepareChapterFive(s);
    expect(s.completedScenes).toContain('term-export-order');
    exportTurn(s);
    expect(s.flags.river_freight_shipping).toBe(true);
    expect(output().every((v, i) => v > before[i]!)).toBe(true);
    for (const region of ['ibira', 'ibicui']) {
      const blocked = output();
      s.flags['export_disrupted.' + region] = true;
      exportTurn(s);
      expect(output()).toEqual(blocked);
      expect(s.flags.river_freight_shipping).toBeUndefined();
      delete s.flags['export_disrupted.' + region];
    }
  }
});

it('a survey road cannot crowd out a river shipment, an operating ore order shares capacity once', () => {
  const g = at(7, 2, { project1_operating: 1, project2_operating: 5, taua_award_scope: 'road', river_freight_agreement: 'standard',
    export_operating: true, export_agreement: 'standard', ore_offtake: 'standard' });
  const f = g.state.flags;
  exportTurn(g.state);
  expect(f.river_freight_shipping).toBe(true);
  expect(f.ore_shipping).toBeUndefined();
  f.taua_award_scope = 'yard';
  const before = g.state.regions.ibira!.output;
  exportTurn(g.state);
  expect(f.ore_shipping).toBe(true);
  expect(f.river_freight_shipping).toBeUndefined();
  expect(f.river_freight_shared).toBe(true);
  expect(g.state.regions.ibira!.output / before).toBeLessThan(1.05);
  delete f.river_freight_agreement;
  exportTurn(g.state);
  expect(f.river_freight_shared).toBeUndefined();
});

it('rail release does not revise ore, and ore revision does not release a reserved train', () => {
  const run = (ore: string, rail: string) => {
    const g = at(7, 2, { project1_operating: 1, project2_operating: 4, export_operating: true, export_agreement: 'concession',
      ore_offtake: 'concession', rail_export_dispatched: true, rail_export_order: 'reserved', rail_export_review: rail, export_terms: ore });
    exportTurn(g.state);
    return [g.state.regions.ibira!.output, g.state.regions.tapira!.output] as const;
  };
  const full = run('retained', 'retained'), ore = run('revised', 'retained'), train = run('retained', 'released');
  expect(ore[0]).toBeLessThan(full[0]);
  expect(ore[1]).toBe(full[1]);
  expect(train[1]).toBeLessThan(full[1]);
  expect(train[0]).toBe(full[0]);
});

it('a real government without an expansion can request the same survey and recover with relief', () => {
  const base = governments().find(g => g.name.startsWith('G1 '))!.route;
  const result = runRoute({ ...base, seed: 1, first: ['institution-school-term', 'term-late-services'],
    picks: { ...base.picks, 'term-mandate-education': [/Keep the current instructions/i, /fund research and higher education/i],
      'institution-school-term': [/price the vacancies/i], 'term-late-services': [/relief teachers/i] },
    hear: /Only one of the sisters passed|Two women from here passed/ });
  expect(result.warnings).toEqual([]);
  expect(result.steps.find(s => s.scene === 'institution-school-term')!.choices.join()).toMatch(/price the vacancies/i);
  expect(result.steps.find(s => s.scene === 'term-late-services')!.heard.join()).toMatch(/Only one of the sisters passed/);
  expect(result.game.state.flags.hill_schools).toBe('relief');
  expect(result.played).toContain('term-epilogue');
});

it('the same tax decision changes receipts and private investment and the growth rate in opposite directions', () => {
  const s = at(4, 2, {}).state;
  const atRate = (rate: number) => {
    s.taxes.domestic = rate;
    return { revenue: taxRevenue(s), retained: reinvestShare(s), growth: nationalGrowth(s).rate };
  };
  const low = atRate(0.15), high = atRate(0.25);
  expect(low.revenue).toBeLessThan(high.revenue);
  expect(low.retained).toBeGreaterThan(high.retained);
  expect(low.growth).toBeGreaterThan(high.growth);
});
