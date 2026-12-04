import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';

const watch = [/promised_|mother_|port_appointed|port_staff|port_assessment|celia_call|stayed_for_dinner/];
const relevant = (scene: string) => /inauguration|first-night|panorama|tamarin|p2-celia|year-end|term-port|public-record|reform-vote/.test(scene);
const hear = /appointment|merit|qualification|visit|before the budget|afternoon|every month|sewer|street|commitment|published/i;

function trace(name: string, route: Route) {
  const result = runRoute({ watch, hear, until: 8.1, ...route });
  if (process.env.TRACE) {
    console.log(`\n### ${name}\n\n${formatTrace(result, step => relevant(step.scene))}\n`);
    console.log(`missed: ${result.missed.filter(relevant).join(', ') || '—'}; warnings: ${result.warnings.join(' | ') || '—'}`);
  }
  return result;
}

const heardIn = (steps: { scene: string; heard: string[] }[], scene: string) => steps.filter(s => s.scene === scene).flatMap(s => s.heard).join(' / ');
const merit = { 'p1-inauguration': [/appointments will be made on merit/i] };
const noMerit = { 'p1-inauguration': [/improve the lives/i] };

describe('Opening promises: the merit pledge', () => {
  it('pledge, independent shortlist, reasons published, read back in the public record', () => {
    const { game, steps } = trace('O1 merit pledge → shortlist → publish', {
      first: ['term-port'],
      picks: {
        ...merit,
        'p1-first-night': [/did anyone mention my commitments/i],
        'term-port': [/independent shortlist/i, /confirm the department/i, /publish the board's reasons/i],
      },
    });
    expect(game.state.flags.promised_integrity).toBe(true);
    expect(game.state.flags.port_assessment_public).toBe(true);
    expect(heardIn(steps, 'term-public-record')).toMatch(/published how its appointments/i);
  });

  it('pledge, acting director kept: no reasons to publish', () => {
    const { game, steps } = trace('O2 merit pledge → acting director', {
      first: ['term-port'],
      picks: { ...merit, 'term-port': [/keep the acting director/i, /hold the department/i] },
    });
    expect(game.state.flags.port_appointed).toBe('acting');
    expect(game.state.flags.port_assessment_public).toBeUndefined();
    expect(steps.find(s => s.scene === 'term-port')?.choices.join()).not.toMatch(/publish the board/i);
  });

  it('no merit pledge: the port record question never appears', () => {
    const { steps } = trace('O3 no merit pledge → shortlist', {
      first: ['term-port'],
      picks: { ...noMerit, 'term-port': [/independent shortlist/i, /confirm the department/i] },
    });
    expect(steps.find(s => s.scene === 'term-port')?.choices.join()).not.toMatch(/publish the board/i);
    expect(heardIn(steps, 'p1-first-night')).not.toMatch(/promise on appointments/i);
  });
});

describe('Chapter 1 calendar', () => {
  it('plays the panorama, the tutorial and the first night', () => {
    const { steps, game } = trace('C1 chapter one', { until: 1.1 });
    const played = steps.map(s => s.scene);
    expect(played).toEqual(expect.arrayContaining(['p1-panorama', 'p1-tutorial', 'p1-first-night']));
    expect(steps.find(s => s.scene === 'p1-panorama')?.choices.length).toBeGreaterThan(0);
    expect(game.state.flags.opp_price_1).toBeDefined();
  });

  it('the intelligence briefing reaches its briefing beat', () => {
    const { steps } = trace('C2 intelligence briefing', { first: ['p2-intelligence-briefing'], until: 3.3 });
    expect(steps.find(s => s.scene === 'p2-intelligence-briefing')?.choices.length).toBeGreaterThan(0);
  });
});

describe('Opening promises: the visit before the budget', () => {
  it('promised and kept at Tamarin', () => {
    const { game, steps } = trace('O4 visit promised → Tamarin visited', {
      picks: { ...noMerit, 'p1-first-night': [/before the budget/i], 'p1-tamarin': [/i said i'd visit/i] },
    });
    expect(game.state.flags.mother_opening_visit).toBe('kept');
    expect(steps.find(s => s.scene === 'p1-tamarin')?.choices.join()).toMatch(/i said i'd visit/i);
    expect(heardIn(steps, 'p2-celia')).not.toMatch(/tell me if you can't come/i);
  });

  it('promised and skipped: Chapter 2 records the miss, Celia says so', () => {
    const { game, steps } = trace('O5 visit promised → Tamarin skipped', {
      skip: ['p1-tamarin'],
      picks: { ...noMerit, 'p1-first-night': [/before the budget/i] },
    });
    expect(game.state.flags.mother_opening_visit).toBe('missed');
    expect(heardIn(steps, 'p2-celia')).toMatch(/tell me if you can't come/i);
  });

  it('declined ("when I can"), visited anyway: no promise recorded', () => {
    const { game, steps } = trace('O6 no promise → Tamarin visited', {
      picks: { ...noMerit, 'p1-first-night': [/try to visit when i can/i] },
    });
    expect(game.state.flags.mother_opening_visit).toBeUndefined();
    expect(steps.find(s => s.scene === 'p1-tamarin')?.choices.join()).toMatch(/free afternoon/i);
  });

  it('declined and skipped: nothing claimed either way', () => {
    const { game, steps } = trace('O7 no promise → Tamarin skipped', {
      skip: ['p1-tamarin'],
      picks: { ...noMerit, 'p1-first-night': [/good night, mum/i] },
    });
    expect(game.state.flags.mother_opening_visit).toBeUndefined();
    expect(heardIn(steps, 'p2-celia')).not.toMatch(/tell me if you can't come/i);
  });

  it('the private sewer guarantee reaches the Tamarin site visit', () => {
    const { game, steps } = trace('O8 sewer guarantee → sanitation site', {
      picks: {
        ...noMerit,
        'p1-first-night': [/before the budget/i],
        'p1-tamarin': [/i said i'd visit/i, /marco's kitchen instead/i],
        'p1-great-project': [/housing and sanitation/i],
        'p2-site-tamarin': [/commitment that the street would be connected/i],
      },
    });
    expect(game.state.flags.mother_street_guaranteed).toBe(true);
    expect(steps.find(s => s.scene === 'p2-site-tamarin')?.choices.join()).toMatch(/commitment that the street/i);
  });
});

describe('The optional inaugural address', () => {
  const shortAddress = [/go straight to the address/i, /continue without making/i, /thank you for entrusting/i];

  it('can close without a pledge or a policy topic', () => {
    const { game, warnings } = runRoute({ until: 1.1, picks: { 'p1-inauguration': shortAddress } });
    expect(warnings).toEqual([]);
    expect(game.state.flags.address_topics ?? 0).toBe(0);
    expect(game.state.flags.promised_integrity).toBeUndefined();
    expect(game.state.flags.promised_CoL).toBeUndefined();
  });

  it('can make more than one distinct public pledge and omit every topic', () => {
    const picks = [/appointments will be made on merit/i, /make a public commitment/i, /substantial economic growth/i, /return to the address/i, /thank you for entrusting/i];
    const { game, warnings } = runRoute({ until: 1.1, picks: { 'p1-inauguration': picks } });
    expect(warnings).toEqual([]);
    expect(game.state.flags.promised_integrity).toBe(true);
    expect(game.state.flags.promised_GDP).toBe(true);
    expect(game.state.flags.address_topics ?? 0).toBe(0);
  });
});
