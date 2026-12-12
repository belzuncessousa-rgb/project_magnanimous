// The epilogue after the night's additions (3 December 2026; the endings reviewer could not run, so the fixer did its
// job for the new material): on the routes that reach the emergency orders, on every outcome of the year's count at
// Sugar Bay and on the housekeeper's six faces, the epilogue prints no two lines that contradict each other, and each
// thing is said once.
import { describe, expect, it } from 'vitest';
import { gameAt, play } from './round2-labour-projects.test';

type Flags = Record<string, string | number | boolean>;
const epilogue = (flags: Flags, more?: (game: ReturnType<typeof gameAt>) => void) => {
  const game = gameAt(8, 3, { term_ending: 'handover', ...flags });
  more?.(game);
  return play(game, 'term-epilogue').lines;
};
const count = (lines: string[], pattern: RegExp) => lines.filter(line => pattern.test(line)).length;

describe('the epilogue and the emergency orders', () => {
  const ORDERS = /The companies you sold were public again|The orders are still in force|had not reached their ninetieth day|The Senate struck the orders/;
  const COUNTRY = /^: The country you leave/;
  const signed: Flags = { emergency_orders: 'signed', 'orders.port': true, 'orders.bank': true, 'record.economy_direction': 'market' };

  it('says once what became of the orders, on every ending and ticket', () => {
    const cases: [string, Flags, RegExp][] = [
      ['renewed, won on the Vanguard\'s ticket', { ...signed, orders_status: 'renewed', candidate: 'cv', term_ending: 'reelected', 'record.country': 'vanguard' }, /public again on the day of the vote/],
      ['renewed, won on the Movement\'s ticket', { ...signed, orders_status: 'renewed', candidate: 'pm', term_ending: 'reelected', 'record.country': 'market' }, /still in force/],
      ['renewed, lost on the Vanguard\'s ticket', { ...signed, orders_status: 'renewed', candidate: 'cv', term_ending: 'defeated', 'record.country': 'vanguard' }, /still in force/],
      ['renewed, did not stand', { ...signed, orders_status: 'renewed', 'record.country': 'market' }, /still in force/],
      ['struck', { ...signed, orders_status: 'struck', 'record.country': 'market' }, /Senate struck the orders/],
      ['the term ended before the ninetieth day', { ...signed, term_ending: 'coup', 'record.country': 'market' }, /had not reached their ninetieth day/],
    ];
    for (const [name, flags, line] of cases) {
      const lines = epilogue(flags);
      expect(count(lines, ORDERS), name).toBe(1);
      expect(count(lines, line), name).toBe(1);
      // the notebook's page is one line, and the kind of country is said at most once
      expect(count(lines, /One page of Amanda's notebook has only an hour of the night/), name).toBe(1);
      expect(count(lines, COUNTRY), name).toBeLessThanOrEqual(1);
    }
    // orders only heard aloud, or never opened: no line about them at all
    expect(count(epilogue({ emergency_orders: 'withdrawn' }), ORDERS)).toBe(0);
    expect(count(epilogue({}), ORDERS)).toBe(0);
  });

  it('a market record that ends with the orders in force is not called a country where the owners decide', () => {
    const renewed = epilogue({ ...signed, orders_status: 'renewed', candidate: 'pm', term_ending: 'reelected', 'record.country': 'market' });
    expect(count(renewed, /more is decided by those who own and invest, and less by the ministries/)).toBe(0);
    expect(count(renewed, /until the night of the orders/)).toBe(1);
    // given back, or never signed: the plain market line
    for (const flags of [{ ...signed, orders_status: 'struck', 'record.country': 'market' }, { 'record.country': 'market' }] as Flags[]) {
      const lines = epilogue(flags);
      expect(count(lines, /more is decided by those who own and invest, and less by the ministries/)).toBe(1);
      expect(count(lines, /until the night of the orders/)).toBe(0);
    }
  });
});

describe('the epilogue and the year\'s count', () => {
  const TABLE = /hall by the bus station with two names|municipal meals pass through the Tabernacle's halls|parishes kept the first line|municipal meal book is one list now|signed one paper together, and you refused it|sack of beans given to a church kitchen|state's trucks are promised|as a witness, under the Archbishop's|chapel cook and the woman from the bus depot|town hall pays for a second sitting/;
  const DEFAULT = /The churches are where they were/;
  const KEPT = /did not hurry that along/, SILENT = /has not asked for an audience/;
  const communion = (opinion: number) => (game: ReturnType<typeof gameAt>) => { game.state.actors.communion!.loyalty = opinion; };

  it('each outcome has one line, and the default line is silent after any outcome that gave something', () => {
    const gave = ['common', 'tabernacle', 'open', 'exempt', 'trucks', 'direct', 'municipal', 'parish'], nothing = ['law', 'witness'];
    for (const table of [...gave, ...nothing]) {
      const lines = epilogue({ faith_table: table });
      expect(count(lines, TABLE), table).toBe(1);
      expect(count(lines, DEFAULT), table).toBe(gave.includes(table) ? 0 : 1);
    }
    const none = epilogue({});
    expect(count(none, TABLE)).toBe(0);
    expect(count(none, DEFAULT)).toBe(1);
  });

  it('the Communion is not both spared and abandoned', () => {
    // signed on Baal's camera by a president the Communion had thought well of: the parishes are in no book
    const camera = epilogue({ faith_table: 'tabernacle', holy_visit: 'state', pulpit_tour: true }, communion(3));
    expect(count(camera, KEPT)).toBe(0);
    // and when its opinion has fallen, the Archbishop's silence is said, also when the camera was her only gift
    expect(count(epilogue({ faith_table: 'tabernacle', fff_deal: 'donations' }, communion(-2)), SILENT)).toBe(1);
    // the common hall after a tour and a break with Baal: the Archbishop signed with her, so he has not gone silent
    const hall = epilogue({ faith_table: 'common', communion_stood: true, muul_bridge: true, fff_baal_hostile: true, pulpit_tour: true, holy_visit: 'pastoral' }, communion(-1));
    expect(count(hall, KEPT)).toBe(1);
    expect(count(hall, SILENT)).toBe(0);
    for (const lines of [camera, hall]) expect(count(lines, KEPT) + count(lines, SILENT)).toBeLessThanOrEqual(1);
    // the hall's makers are not read Solano's name against her: the bridge to Muul is an alliance
    expect(count(hall, /read Solano's name/)).toBe(0);
  });
});

describe('the epilogue and the housekeeper', () => {
  const FACES = [/does not open her door after dark/, /stopped saying at the market where she works/, /say your name the way they say a neighbour's/, /shop by the port gate/, /some of it now has a price/, /as they were on the first morning/];
  const SCHOOL = [/The vacant posts are still vacant/, /finished the year without a mathematics teacher/, /has her mathematics teacher/, /sister pays for her girl/, /takes two buses/];
  const publicSchool = [/vacant posts are still vacant/, /kept teachers on the payroll/, /enrolment forms for the later years/, /schools that lost their final two years/];
  const welfare: Flags = { 'budget.health': 'high', 'budget.education': 'high', state_provision: 4 };

  it('she is in the epilogue only for a president who asked about her family, with exactly one of six faces', () => {
    const cases: [Flags, number, ((game: ReturnType<typeof gameAt>) => void)?][] = [
      [{ cartel_war: true, ...welfare }, 0], [{ 'budget.health': 'cut', state_provision: 4 }, 1], [welfare, 2],
      [{}, 3, game => { game.state.regions.ibicui!.output = 1200; }], [{ state_provision: 2 }, 4], [{}, 5],
    ];
    for (const [flags, face, more] of cases) {
      const asked = epilogue({ ...flags, household_asked: true }, more);
      expect(FACES.map(re => count(asked, re)), JSON.stringify(flags)).toEqual(FACES.map((_, i) => (i === face ? 1 : 0)));
      // the first morning was played, and she took her cup and left: nothing about the housekeeper's people
      const stranger = epilogue(flags, game => { more?.(game); game.state.completedScenes.push('household-first-morning'); });
      expect(count(stranger, /housekeeper/i), JSON.stringify(flags)).toBe(0);
    }
  });

  it('the default line about the schools is said once, and her niece reads the Education total and who pays', () => {
    const cases: [Flags, number][] = [
      [{}, 1], [{ 'budget.education': 'regular' }, 2], [{ 'budget.education': 'high' }, 2],
      [{ 'budget.education': 'regular', 'control.education': 'mixed' }, 3], [{ 'control.education': 'private' }, 3], [{ 'budget.education': 'cut' }, 4],
    ];
    for (const [flags, line] of cases) {
      expect(SCHOOL.map(re => count(epilogue({ ...flags, household_asked: true }), re)), JSON.stringify(flags)).toEqual(SCHOOL.map((_, i) => (i === line ? 1 : 0)));
      const publicEnding = epilogue(flags);
      expect(publicSchool.map(re => count(publicEnding, re)), JSON.stringify(flags)).toEqual(publicSchool.map((_, i) => Number(i === line - 1)));
      expect(count(publicEnding, /housekeeper/i)).toBe(0);
    }
    // where the epilogue already has a line about the schools, the default is silent
    expect(SCHOOL.map(re => count(epilogue({ household_asked: true, 'initiative.basic_education': true }), re))).toEqual([0, 0, 0, 0, 0]);
  });
});
