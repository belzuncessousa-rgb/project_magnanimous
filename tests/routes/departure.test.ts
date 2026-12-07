import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';

const watch = [/personal_|epilogue_personal|amanda_travel|term_ending/];
const hear = /statement|rental|lease|key|Amanda|first week|cleared|ferry|Celia/i;

function trace(name: string, route: Route) {
  const result = runRoute({ watch, hear, ...route });
  if (process.env.TRACE) {
    console.log(`\n### ${name}\n\n${formatTrace(result, step => /declaration|epilogue/.test(step.scene) || step.changes.length > 0)}\n`);
    console.log(`warnings: ${result.warnings.join(' | ') || '—'}`);
  }
  return result;
}

/** Epilogue fixture: a living, eligible ending with the given private state. */
const epilogue = (flags: Record<string, unknown>): Route['setup'] => game => {
  game.state.chapter = 8;
  game.state.turn = 3;
  Object.assign(game.state.flags, { term_ending: 'handover', election_winner: 'lucas', personal_balance: 6, ...flags });
};
const heardIn = (steps: { scene: string; heard: string[] }[]) => steps.filter(s => s.scene === 'term-epilogue').flatMap(s => s.heard).join(' / ');

describe('Private means: the declaration and the buyback', () => {
  it('filed, buyback accepted: the payment counts only when it clears', () => {
    const { game, steps } = trace('D1 declaration filed → buyback', {
      first: ['personal-declaration'],
      picks: { 'personal-declaration': [/file the declaration/i, /accept the sale/i] },
      until: 2.3,
    });
    const at = (scene: string) => steps.findIndex(s => s.scene === scene);
    expect(at('personal-declaration')).toBeGreaterThanOrEqual(0);
    expect(game.state.flags.personal_sale_received).toBe(true);
    expect(game.state.flags.personal_balance).toBe(14);
  });

  it('review requested: no buyback is offered', () => {
    const { game } = trace('D2 private page reviewed', {
      first: ['personal-declaration'],
      picks: { 'personal-declaration': [/review the private page/i] },
      until: 2.3,
    });
    expect(game.state.flags.personal_sale_authorized).toBeUndefined();
    expect(game.state.flags.personal_balance).toBe(6);
  });
});

describe('Voluntary departure at the epilogue', () => {
  it.each([
    [{ mertens_petition_result: 'public_register' }, [/tuesday afternoon/i, /first appointment to the district/i], 'petition'],
    [{ project1_access_reply: 'public' }, [/rather work on the programme/i, /start with the operating notices/i], 'project_record'],
    [{}, [/rather work on the programme/i, /start with the operating notices/i], 'district_register'],
  ] as const)('uses the public record for the first constituency assignment (%s)', (records, choices, expected) => {
    const { game } = trace('Constituency first assignment', {
      setup: epilogue({ ...records, candidate: 'pm', term_ending: 'defeated' }),
      picks: { 'term-epilogue': [/outstanding requests/i, /working at the constituency/i, ...choices] },
    });
    expect(game.state.flags.constituency_first_work).toBe(expected);
  });

  it.each([
    [/my own account/i, false, false],
    [/my sister can cover/i, false, true],
    [/my own account/i, true, true],
  ] as const)('uses the post-ride balance when Lara retires (%s, buyback %s)', (rides, buyback, canTravel) => {
    const { game, steps } = trace('Celia rides to voluntary departure', {
      skip: buyback ? [] : ['personal-declaration'],
      picks: {
        'personal-declaration': [/file the declaration/i, /accept the sale/i],
        'p3-celia-ill': [/make time for me to go/i, /how are you feeling/i, /ask her what she would prefer/i, /offer to pay/i],
        'personal-celia-rides': [rides],
        'term-nomination': [/finish the term without standing/i],
        'term-epilogue': [/outstanding requests/i, /moving abroad/i, /small rental/i],
      },
    });
    expect(game.state.flags.term_ending).toBe('handover');
    expect(Boolean(game.state.flags.personal_sale_received)).toBe(buyback);
    expect(game.state.flags.epilogue_personal === 'abroad_rental').toBe(canTravel);
    if (!canTravel) expect(heardIn(steps)).toMatch(/falls short of the passage/i);
  });

  it.each([
    [{ personal_declaration: 'filed', personal_sale_received: true, personal_balance: 14 }, /transfer from your neighbour/i],
    [{ personal_declaration: 'filed' }, /photograph you kept/i],
    [{ personal_declaration: 'review' }, /registrar used for your private page/i],
  ] as const)('the departure statement recalls the choice about the flat (%s)', (flags, detail) => {
    const { steps } = trace('The flat in Ibicui', {
      setup: epilogue(flags),
      picks: { 'term-epilogue': [/outstanding requests/i, /moving abroad/i, /small rental/i] },
    });
    expect(heardIn(steps)).toMatch(detail);
  });

  it('salary only: the small rental is affordable, the lease is not', () => {
    const { game, steps } = trace('D3 balance 6 → small rental', {
      setup: epilogue({}),
      picks: { 'term-epilogue': [/outstanding requests/i, /moving abroad/i, /longer lease/i, /small rental/i] },
    });
    expect(steps.find(s => s.scene === 'term-epilogue')?.choices.join()).not.toMatch(/longer lease/i);
    expect(game.state.flags.epilogue_personal).toBe('abroad_rental');
    expect(game.state.flags.personal_balance).toBe(1);
  });

  it('cleared buyback: the longer lease', () => {
    const { game, steps } = trace('D4 balance 14 → lease', {
      setup: epilogue({ personal_balance: 14, personal_sale_received: true }),
      picks: { 'term-epilogue': [/outstanding requests/i, /moving abroad/i, /longer lease/i] },
    });
    expect(game.state.flags.epilogue_personal).toBe('abroad_lease');
    expect(heardIn(steps)).toMatch(/cleared receipt/i);
  });

  it('Amanda agrees to the first week, then the rental', () => {
    const { game, steps } = trace('D5 Amanda agrees → rental', {
      setup: epilogue({ amanda_private_contact: true, amanda_lunch_again: true }),
      picks: { 'term-epilogue': [/outstanding requests/i, /moving abroad/i, /ask amanda/i, /confirm the first week/i, /small rental/i] },
    });
    expect(game.state.flags.amanda_travel_answer).toBe('agreed');
    expect(heardIn(steps)).toMatch(/Amanda sets down her bag/);
  });

  it('Amanda agrees, then Lara stays: the trip is called off', () => {
    const { game } = trace('D6 Amanda agrees → stay', {
      setup: epilogue({ amanda_private_contact: true, amanda_lunch_again: true }),
      picks: { 'term-epilogue': [/outstanding requests/i, /moving abroad/i, /ask amanda/i, /confirm the first week/i, /trip is off/i, /leave the folder/i] },
    });
    expect(game.state.flags.amanda_travel_answer).toBe('cancelled');
    expect(String(game.state.flags.epilogue_personal ?? '')).not.toMatch(/abroad/);
  });

  it('a contact without the friendship: Amanda will call instead', () => {
    const { game, steps } = trace('D7 contact only → separate', {
      setup: epilogue({ amanda_private_contact: true }),
      picks: { 'term-epilogue': [/outstanding requests/i, /moving abroad/i, /ask amanda/i, /leave her travel plans/i, /small rental/i] },
    });
    expect(game.state.flags.amanda_travel_answer).toBe('separate');
    expect(heardIn(steps)).toMatch(/call after you arrive/i);
  });

  it('reelected: no departure', () => {
    const { steps } = trace('D8 reelected', {
      setup: epilogue({ term_ending: 'reelected', election_winner: 'lara', personal_balance: 14 }),
      picks: { 'term-epilogue': [/signed papers/i] },
    });
    expect(steps.flatMap(s => s.choices).join()).not.toMatch(/moving abroad/i);
  });

  it('abroad with an open clinic promise: Celia makes other arrangements', () => {
    const { steps } = trace('D9 rental with the clinic promise open', {
      setup: epilogue({ celia_clinic_commitment: 'promised' }),
      picks: { 'term-epilogue': [/outstanding requests/i, /moving abroad/i, /small rental/i] },
    });
    expect(heardIn(steps)).toMatch(/other arrangements/i);
  });
});
