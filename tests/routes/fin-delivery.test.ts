import { expect, it } from 'vitest';
import { Game } from '../../src/game/game';
import { exportTurn } from '../../src/game/exports';
import { content, runRoute } from './harness';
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
    expect(text).toContain(level < 40 ? 'One local pass' : 'two local passes');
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
  const result = runRoute({ ...base,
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
