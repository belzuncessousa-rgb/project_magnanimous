/// <reference types="node" />
// The household voice (author, 2 December 2026): one ordinary person in Lara's house, who admires her, and through
// whom the player sees how people live under the decisions made. Five short moments at the residence
// (content/scenes/term/household-*.md), each played inside a private meeting that already exists, and one line of the
// epilogue. She is a placeholder (`household_1`): the tests assert on the slot and on which variant is heard, never on
// a name. Every variant is chosen by the real state of the country (the signed totals, who pays, the port, living
// conditions and order by state, how much the state provides); the moments write nothing, except one flag on the
// first morning: `household_asked`, when Lara sits down and asks about her family (3 December).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { content, runRoute, type Route } from './harness';
import { fixture, play, type Flags } from './play';
import { routes } from './economy-shape.test';
import type { Game } from '../../src/game/game';

const MOMENTS = ['household-first-morning', 'household-quiet-evening', 'household-third-year', 'household-last-winter', 'household-election-eve'];
const HOSTS: Record<string, string[]> = {
  'household-first-morning': ['p1-first-night'], 'household-quiet-evening': ['p3-year-end'], 'household-third-year': ['personal-amanda-crossroads'],
  'household-last-winter': ['personal-amanda-office'], 'household-election-eve': ['term-last-interview', 'term-final-address'],
};
const scene = (id: string) => content.scenes.find(s => s.id === id)!;
const free = { 'budget.health': 'high', 'budget.education': 'high' };
const welfare: Flags = { ...free, project1_awarded: 4, 'control.project1': 'state', project2_awarded: 1, 'control.project2': 'state' };
const charge: Flags = { 'budget.health': 'regular', 'budget.education': 'regular', 'control.health': 'mixed', 'control.education': 'mixed' };
const usersPay: Flags = { 'budget.health': 'regular', 'budget.education': 'regular', 'control.health': 'private', 'control.education': 'private' };
const region = (id: string, values: Record<string, number>) => (g: Game) => Object.assign(g.state.regions[id]!, values);
const both = (...fs: ((g: Game) => void)[]) => (g: Game) => fs.forEach(f => f(g));
const done = (...ids: string[]) => (g: Game) => { g.state.completedScenes.push(...ids); };

describe('the household voice: Irene at home, free to watch', () => {
  it('the named housekeeper is introduced at home and has no stage portrait', () => {
    expect(content.world.actors.some(a => a.id === 'household_1')).toBe(true);
    const entry = (JSON.parse(readFileSync('content/characters.json', 'utf8')) as Record<string, unknown>[]).find(c => c.id === 'household_1')!;
    expect(scene('household-first-morning').beats.flatMap(b => b.steps).some(step => step.type === 'prose' && step.prose.text.includes(String(entry.name)))).toBe(true);
    expect(entry.group).toBe('personal');
    expect(entry.name).toBe('Irene Mourão');
    for (const s of content.scenes) expect(s.meta.portraits, s.id).not.toContain('household_1');
    expect(content.scenes.some(s => s.id === 'household-first-morning')).toBe(true);
  });

  it('each moment belongs to a private meeting that already exists, is optional, and changes nothing', () => {
    for (const id of MOMENTS) {
      const s = scene(id);
      expect(s, id).toBeDefined();
      expect(s.meta.kind, id).toBe('personal');
      expect(s.meta.required, id).toBe(false);
      expect(s.meta.location, id).toBe('capital');
      const follows = s.meta.extra.follows;
      expect(Array.isArray(follows) ? follows : [follows], id).toEqual(HOSTS[id]);
      for (const host of HOSTS[id]!) expect(scene(host), host).toBeDefined();
      // free to watch: no cost, no effect and no flag on any choice or line, and the first choice offers the way out
      let first = true;
      for (const beat of s.beats) for (const step of beat.steps) {
        // the one flag of the five moments: on the first morning, in the two answers about her family and her street
        const asked = id === 'household-first-morning' && (beat.id === 'family' || beat.id === 'street');
        const flags = (effects: { effect: { type: string; name?: string } }[]) => effects.map(e => `${e.effect.type} ${e.effect.name ?? ''}`.trim());
        if (step.type === 'effects') expect(step.effects, `${id} ${beat.id}`).toEqual([]);
        if (step.type === 'prose') expect(flags(step.prose.effects as never).filter(f => !(asked && f === 'flag household_asked')), `${id} ${beat.id}`).toEqual([]);
        if (step.type !== 'choices') continue;
        for (const choice of step.choices) {
          expect(choice.effects, `${id}: ${choice.label}`).toEqual([]);
          expect(choice.cost, `${id}: ${choice.label}`).toEqual({});
          for (const line of choice.after) expect(line.effects, `${id}: ${choice.label}`).toEqual([]);
          // canon: no figures after a choice
          expect(choice.label, id).not.toMatch(/\d/);
        }
        // two ways in or out at the door; the third year has two more for the night of Celia's funeral, shown in their place
        if (first) { expect(step.choices).toHaveLength(id === 'household-third-year' ? 4 : 2); first = false; }
      }
    }
  });

  it('the first morning sets the baseline whatever was decided, and leaving at once hears none of it', () => {
    const stay = play(fixture(1, 1, {}, done('p1-first-night')), 'household-first-morning', [/sit down/i, /does your family/i, /this house/i, /want from a president/i, /i should go/i]);
    expect(stay.heard).toMatch(/get a number at the clinic/);
    expect(stay.heard).toMatch(/port gate every morning/);
    expect(stay.heard).toMatch(/water from a truck/);
    expect(stay.heard).toMatch(/no mathematics teacher/);
    expect(stay.heard).not.toMatch(/from the balcony/);
    const promised = play(fixture(1, 1, { promised_CoL: true }, done('p1-first-night')), 'household-first-morning', [/sit down/i, /want from a president/i, /i should go/i]);
    expect(promised.heard).toMatch(/from the balcony/);
    const leaving = fixture(1, 1, {}, done('p1-first-night'));
    const go = play(leaving, 'household-first-morning', [/take the cup/i]);
    expect(go.heard).not.toMatch(/clinic/);
    // she is known only to a president who asked: either answer about her people writes the one flag
    expect(leaving.state.flags.household_asked).toBeUndefined();
    for (const question of [/does your family/i, /want from a president/i]) {
      const game = fixture(1, 1, {}, done('p1-first-night'));
      play(game, 'household-first-morning', [/sit down/i, question, /i should go/i]);
      expect(game.state.flags.household_asked, String(question)).toBe(true);
    }
    const house = fixture(1, 1, {}, done('p1-first-night'));
    play(house, 'household-first-morning', [/sit down/i, /this house/i, /i should go/i]);
    expect(house.state.flags.household_asked).toBeUndefined();
    // not on the map before the first night is over, nor on any later turn
    expect(fixture(1, 1).isAvailable(scene('household-first-morning'))).toBe(false);
    expect(fixture(1, 2, {}, done('p1-first-night')).isAvailable(scene('household-first-morning'))).toBe(false);
  });
});

describe('the household voice: what she says is the state of the country', () => {
  const evening = (flags: Flags, more?: (g: Game) => void) =>
    play(fixture(4, 3, { household_asked: true, ...flags }, both(done('p3-year-end', 'household-first-morning'), more ?? (() => {}))), 'household-quiet-evening',
      [/sit a minute/i, /how is your mother/i, /get her teacher/i, /have work/i, /outside the capital/i, /miss your bus/i]).heard;

  it('4.3, the clinic and the school: free and funded is better news than a charge; users paying and cuts are heard as such', () => {
    const lines: [Flags, RegExp, RegExp][] = [
      [{ 'budget.health': 'regular', 'budget.education': 'regular' }, /second room at the clinic/, /mathematics teacher again/],
      [free, /doctor at the clinic every day/, /a second one for the afternoons/],
      [charge, /charge at the clinic door/, /fee for the later years/],
      [usersPay, /takes a card now/, /pays the school every month/],
      [{ 'budget.health': 'cut', 'budget.education': 'cut' }, /closed the clinic's afternoon shift/, /two classes in one room/],
      [{}, /Some days the numbers run out/, /still hasn't got a maths teacher of its own/],
    ];
    const all = lines.flatMap(([, clinic, school]) => [clinic, school]);
    for (const [flags, clinic, school] of lines) {
      const heard = evening(flags);
      // exactly one clinic line and one school line, the right ones
      expect(all.filter(re => re.test(heard)).map(String), JSON.stringify(flags)).toEqual([clinic, school].map(String));
    }
    // a cut total is a cut whoever pays
    expect(evening({ 'budget.health': 'cut', 'control.health': 'private' })).toMatch(/closed the clinic's afternoon shift/);
  });

  it('4.3, the port and the south: the strike, the compact, the settlement; living conditions in Mognagna as they stand', () => {
    // the port, as the labour specialist corrected it (3 December): exactly one line for where the port stands
    const PORT = [/walked out this week/, /working at half/, /Nothing was signed at the port/, /on the register at the port/, /sit in the talks with the Confederation/, /They signed at the port/, /minimum wage at the port now/, /is picked or isn't\. The same as before/];
    const port = (flags: Flags, line: RegExp) => { const heard = evening(flags); expect(PORT.filter(re => re.test(heard)).map(String), JSON.stringify(flags)).toEqual([String(line)]); return heard; };
    const met = { crisis_strikes: true, seen_crisis_strikes: true };
    // an unresolved strike is a port at half capacity, as the crisis scene says, never a stopped one
    expect(port({ ...met, strike_outcome: 4, strike_unresolved: true }, PORT[1]!)).not.toMatch(/still stopped|home since the strike/);
    // after "the port is open and it stays open" nothing is stopped, whatever the unresolved flag says
    port({ ...met, strike_outcome: 4, strike_unresolved: true, port_settlement: 'held_out' }, PORT[2]!);
    // a strike that fired at the last turn end and that she has not met yet: a walk-out, and no "days without pay" in the past tense
    expect(port({ crisis_strikes: true }, PORT[0]!)).not.toMatch(/He was out for the strike|the police reopened/);
    // "on the register" needs the compact registered with the port in its text; the pay register alone is not the port
    port({ labor_compact: true, port_settlement: 'compact' }, PORT[3]!);
    port({ labor_compact: true }, PORT[7]!);
    port({ labor_compact: true, port_settlement: 'wage_floor' }, PORT[6]!);
    port({ port_settlement: 'compact' }, PORT[4]!);
    // the days without pay: only once the strike was met, and not after it was broken by force
    expect(port({ ...met, strike_outcome: 1, port_settlement: 'indexed' }, PORT[5]!)).toMatch(/They signed at the port[^]*He was out for the strike, without a day's pay while it lasted/);
    const force = port({ ...met, strike_outcome: 3, strike_force_used: true }, PORT[7]!);
    expect(force).toMatch(/the morning the police reopened it/);
    expect(force).not.toMatch(/He was out for the strike/);
    expect(evening({ port_settlement: 'wage_floor' })).toMatch(/minimum wage at the port now/);
    expect(evening({})).toMatch(/is picked or isn't\. The same as before/);
    expect(evening({ famine_relief: 1 }, region('mognagna', { col: 48 }))).toMatch(/the trucks came[^]*better in the south than it was/);
    expect(evening({ famine_relief: 3 }, region('mognagna', { col: 35 }))).toMatch(/told to ask the state government[^]*harder in the south/);
    expect(evening({}, region('mognagna', { col: 42 }))).toMatch(/much the same in the south/);
    // a president who never sat down with her is not reminded of a promise, and is still told who these people are
    const stranger = play(fixture(4, 3, {}, done('p3-year-end')), 'household-quiet-evening', [/sit a minute/i, /anyone in your family at school/i, /miss your bus/i]);
    expect(stranger.heard).not.toMatch(/the first morning/);
    expect(stranger.heard).toMatch(/My niece's school/);
  });

  const third = (flags: Flags, more?: (g: Game) => void) =>
    play(fixture(6, 3, flags, more), 'household-third-year', [/sit down while/i, /things at home/i, /is there work/i, /from the south/i, /late bus/i, /^"goodnight\."$/i]).heard;

  it('6.3: a state that delivered, a market boom with its costs, and fear', () => {
    const delivered = third(welfare, region('mognagna', { col: 56 }));
    expect(delivered).toMatch(/doesn't get up in the dark any more/);
    expect(delivered).toMatch(/place at the technical school/);
    expect(delivered).toMatch(/the south is another place/);
    expect(delivered).toMatch(/The driver waits until I'm through my gate/);
    expect(delivered).not.toMatch(/rent went up/);

    const middle = third(charge, both(region('mognagna', { col: 48 }), region('ibicui', { output: 790 })));
    expect(middle).toMatch(/The clinic is better, and it costs/);
    expect(middle).toMatch(/in the years with the fee/);
    expect(middle).toMatch(/A little better, in the south/);
    expect(middle).toMatch(/more days at the port than last year/);

    const boom = third({ ...usersPay, port_authority_sold: true, 'control.port_authority': 'private' }, both(region('ibicui', { output: 870 }), region('mognagna', { col: 39 })));
    expect(boom).toMatch(/more ships than men/);
    expect(boom).toMatch(/rent went up twice/);
    expect(boom).toMatch(/A contractor chooses the men at the port gate/);
    expect(boom).toMatch(/has been inside it once this year/);
    expect(boom).toMatch(/Worse, in the south/);

    expect(third({ labor_compact: true, port_settlement: 'compact' })).toMatch(/on the register at the port\. The same pay every week/);
    expect(third({ labor_compact: true })).not.toMatch(/on the register at the port/);
    // a port authority taken back by an emergency order has no contractor at its gate
    expect(third({ ...usersPay, port_authority_sold: true, 'control.port_authority': 'state', 'orders.port': true }, region('ibicui', { output: 870 }))).not.toMatch(/A contractor chooses the men at the port gate/);
    expect(third({ port_settlement: 'indexed' })).toMatch(/written in the port's agreement now/);
    expect(third({})).toMatch(/Some days\. My brother goes to the port gate/);
    expect(third({ strike_unresolved: true, crisis_strikes: true, seen_crisis_strikes: true }, region('ibicui', { output: 900 }))).toMatch(/still working at half/);
    expect(third({ strike_unresolved: true, port_settlement: 'held_out', crisis_strikes: true, seen_crisis_strikes: true }, region('ibicui', { output: 900 }))).toMatch(/more ships than men/);
    // the state line that skips the port table meets its strike at the end of 6.2: at 6.3 it is under way
    const under = third({ crisis_strikes: true }, region('ibicui', { output: 900 }));
    expect(under).toMatch(/walked out this month/);
    expect(under).not.toMatch(/more ships than men|working at half/);
    expect(third({ 'budget.health': 'cut', 'budget.education': 'cut' })).toMatch(/opens three days a week now[^]*lost its last two years/);

    // the night of Celia's funeral: the candle, one answer, and nothing else (no port, rent or south)
    const funeral = play(fixture(6, 3, { celia_died: true, ...welfare }), 'household-third-year', [/sit down while/i, /things at home/i, /is there work/i]);
    expect(funeral.heard).toMatch(/I lit a candle for your mother/);
    expect(funeral.offered).not.toMatch(/Sit down while she finishes|Don't stay for me/);
    expect(funeral.offered).toMatch(/Thank your mother for me/);
    expect(funeral.heard).not.toMatch(/clinic|port|south|bus/i);
    expect(funeral.chosen).toHaveLength(1);
    // order: one line, by what is happening
    expect(third({ cartel_war: true })).toMatch(/stopped twice last week, by soldiers/);
    expect(third({ cartel_dominance: true })).toMatch(/the men at the landings aren't police/);
    expect(third({}, region('mognagna', { stability: 50 }))).toMatch(/don't walk from the stop any more/);
    expect(third({}, done('term-palace-incident'))).toMatch(/changed the gate lists/);
    const road = [/gate lists/, /by soldiers/, /aren't police/, /walk from the stop/, /driver waits/];
    for (const heard of [third({ cartel_war: true }, done('term-palace-incident')), third({ cartel_dominance: true }, region('mognagna', { stability: 50 })), third({})]) {
      expect(road.filter(re => re.test(heard))).toHaveLength(1);
    }
  });

  it('7.2: the price of food and what her street says', () => {
    const winter = (flags: Flags, more?: (g: Game) => void) => play(fixture(7, 2, flags, more), 'household-last-winter', [/find at the market/i, /say about me/i]);
    const delivered = winter({ ...welfare, 'initiative.transfers': true });
    expect(delivered.heard).toMatch(/buys the month's rice on the first/);
    expect(delivered.heard).toMatch(/Guava jam/);
    expect(delivered.offered).toMatch(/Thank your mother for me/);
    const middle = winter({ ...charge, project1_awarded: 4, 'control.project1': 'mixed', project2_awarded: 1, 'control.project2': 'mixed' });
    expect(middle.heard).toMatch(/They say you did some of it/);
    expect(middle.offered).not.toMatch(/Thank your mother for me/);
    const boom = winter({ ...usersPay, utility_sold: true, rail_export_order: 'reserved' }, region('ibicui', { output: 980 }));
    expect(boom.heard).toMatch(/harvest goes to the port first/);
    expect(boom.heard).toMatch(/light bill/);
    expect(boom.heard).toMatch(/best thing that happened to the port/);
    expect(winter({}, region('ibicui', { output: 980 })).heard).toMatch(/Everybody has money, so everybody pays/);
    expect(winter({ debt_default: true }).heard).toMatch(/stopped giving credit/);
    expect(winter({}).heard).toMatch(/always a little more[^]*They're still waiting/);
    const cuts = winter({ ...welfare, 'budget.education': 'cut' });
    expect(cuts.heard).toMatch(/I don't say where I work any more/);
    expect(cuts.heard).not.toMatch(/Guava/);
    expect(winter({ cartel_war: true }).heard).toMatch(/safest house in the country/);
    // under a Health cut one line links the two mothers, by whether Celia is alive; without the cut, none
    const TWO = /queue for the clinic up on your mother's hill|your mother used to leave for the clinic/;
    expect(winter({ 'budget.health': 'cut' }).heard).toMatch(/My mother keeps asking after yours[^]*queue for the clinic up on your mother's hill/);
    expect(winter({ 'budget.health': 'cut', celia_died: true }).heard).toMatch(/lit a candle for yours[^]*your mother used to leave for the clinic[^]*That's when I go/);
    expect(winter({ 'budget.education': 'cut', celia_died: true }).heard).not.toMatch(TWO);
    expect(winter({ ...welfare, celia_died: true }).heard).not.toMatch(TWO);
    // the port taken back by an emergency order: her brother rang; a port that was never sold, or never taken, no line
    expect(winter({ 'orders.port': true, 'control.port_authority': 'state' }).heard).toMatch(/the port's own clerk reads the rota/);
    expect(winter({ 'control.port_authority': 'private' }).heard).not.toMatch(/own clerk reads the rota/);
    expect(winter({}).heard).not.toMatch(/own clerk reads the rota/);
    // a large provision without a funded clinic is not "the doctor at the clinic"
    expect(winter({ 'budget.education': 'high', project1_awarded: 4, 'control.project1': 'state', project2_awarded: 1, 'control.project2': 'state', labor_compact: true }).heard).not.toMatch(/Guava/);
  });

  const FACES: Record<string, RegExp> = {
    fear: /I thought about my road/, cuts: /I thought you sounded tired/, welfare: /I thought of the first morning in this kitchen/,
    boom: /I thought of my brother/, middle: /I thought it was fair/, quiet: /I thought you spoke well/,
  };
  const eve = (flags: Flags, more?: (g: Game) => void) =>
    play(fixture(8, 2, flags, both(done('term-final-address'), more ?? (() => {}))), 'household-election-eve', [/what did you think/i]);
  const cases: [string, Flags, ((g: Game) => void) | undefined][] = [
    ['welfare', welfare, undefined],
    ['boom', usersPay, region('ibicui', { output: 1160 })],
    ['middle', { ...charge, project1_awarded: 4, 'control.project1': 'mixed', project2_awarded: 1, 'control.project2': 'mixed' }, undefined],
    ['quiet', {}, undefined],
    ['cuts', { ...welfare, 'budget.health': 'cut' }, region('ibicui', { output: 1160 })],
    ['fear', { ...welfare, cartel_war: true }, undefined],
    ['fear', { 'budget.health': 'cut' }, region('mognagna', { stability: 55 })],
  ];

  it('8.2: exactly one of six faces speaks, by the state of the country', () => {
    for (const [face, flags, more] of cases) {
      const { heard, offered } = eve(flags, more);
      expect(Object.keys(FACES).filter(k => FACES[k]!.test(heard)), `${face} ${JSON.stringify(flags)}`).toEqual([face]);
      expect(/room behind the pantry/.test(offered)).toBe(face === 'fear');
      expect(/deserve the dress/.test(offered)).toBe(face === 'welfare');
      expect(/I heard her too/.test(offered)).toBe(face === 'boom' || face === 'cuts');
    }
    // the delivered state hears the four gauges of the first morning answered
    const delivered = eve(welfare).heard;
    expect(delivered).toMatch(/sees a doctor the day she needs one[^]*all voting for you/);
    expect(delivered).not.toMatch(/what a day at the port is worth/);
    expect(eve({ ...welfare, port_settlement: 'indexed' }).heard).toMatch(/knows what a day at the port is worth[^]*all voting for you/);
    expect(eve({ ...welfare, labor_compact: true, port_settlement: 'compact', strike_unresolved: true }).heard).not.toMatch(/what a day at the port is worth/);
    expect(eve({ ...welfare, labor_compact: true, port_settlement: 'compact' }).heard).toMatch(/what a day at the port is worth/);
    // the compact of the pay register alone is not the port's
    expect(eve({ ...welfare, labor_compact: true }).heard).not.toMatch(/what a day at the port is worth/);
    // her sister's girl reads Lara's own Education choices on the faces that did not answer for the school
    const GIRL = [/has her mathematics teacher now/, /My sister pays for it now/, /finished without a mathematics teacher/];
    const girl = (flags: Flags, more?: (g: Game) => void) => GIRL.filter(re => re.test(eve(flags, more).heard)).map(String);
    expect(girl({})).toEqual([String(GIRL[2])]);
    expect(girl({ 'budget.education': 'regular' })).toEqual([String(GIRL[0])]);
    expect(girl({ 'budget.education': 'high' }, region('ibicui', { output: 1160 }))).toEqual([String(GIRL[0])]);
    expect(girl(charge)).toEqual([String(GIRL[1])]);
    expect(girl(usersPay, region('ibicui', { output: 1160 }))).toEqual([String(GIRL[1])]);
    // the delivered face, the cuts and fear already said it: no second line about the school
    expect(girl(welfare)).toEqual([]);
    expect(girl({ 'budget.education': 'cut' })).toEqual([]);
    expect(girl({ 'budget.education': 'regular', cartel_war: true })).toEqual([]);
    // the port under an emergency order, kept or given back
    expect(eve({ 'orders.port': true, 'control.port_authority': 'state', orders_status: 'renewed' }).heard).toMatch(/the gate at the port is the authority's again/);
    expect(eve({ 'orders.port': true, 'control.port_authority': 'private', orders_status: 'struck' }).heard).toMatch(/then the contractor came back/);
    expect(eve({}).heard).not.toMatch(/authority's again|contractor came back/);
    // a president who is not standing hears a different last line
    expect(eve({ retired: true }).heard).toMatch(/now that it isn't you/);
    expect(eve({}).heard).toMatch(/I'll have the house ready/);
    // home only after the address
    expect(fixture(8, 2, welfare).isAvailable(scene('household-election-eve'))).toBe(false);
  });
});

describe('the household voice: played through whole terms', () => {
  const hear = /Irene Mourão|The housekeeper|housekeeper's/;
  const term = (name: string, extra: Route = {}) => {
    const base = routes[name]!();
    const trace = runRoute({ ...base, ...extra, hear, picks: { ...base.picks,
      'household-first-morning': [/sit down/i, /want from a president/i, /i should go/i],
      'household-quiet-evening': [/sit a minute/i, /how is your mother/i, /miss your bus/i],
      'household-third-year': [/sit down while/i, /things at home/i, /is there work/i, /from the south/i, /^"goodnight\."$/i],
      'household-last-winter': [/find at the market/i, /say about me/i],
      'household-election-eve': [/what did you think/i], ...extra.picks } });
    const at = (id: string) => trace.steps.find(s => s.scene === id);
    return { ...trace, at, heard: (id: string) => (at(id)?.heard ?? []).join('\n') };
  };

  it('state, middle, market and quiet lines each hear their own news at home, inside meetings they already hold', () => {
    const state = term('state'), middle = term('middle'), market = term('market'), quiet = term('quiet');
    for (const run of [state, middle, market, quiet]) {
      expect(run.warnings.filter(w => /household/.test(w))).toEqual([]);
      // the first morning, the quiet evening, the third year and the night of the address are never stops of their own
      expect(run.at('household-first-morning')?.after).toBe('p1-first-night');
      expect(run.at('household-quiet-evening')?.after).toBe('p3-year-end');
      expect(run.at('household-third-year')?.after).toBe('personal-amanda-crossroads');
      expect(run.at('household-election-eve')?.after).toBe('term-final-address');
      expect(run.at('household-last-winter')).toBeDefined();
      // nothing she says moves anything (a topic asked once is remembered by the hub's own bookkeeping, `seen.*`)
      // (and the one flag of the first morning: she was asked about her family)
      for (const id of MOMENTS) expect((run.at(id)?.changes ?? []).filter(c => !c.startsWith('seen.') && !(id === 'household-first-morning' && c.startsWith('household_asked:'))), id).toEqual([]);
      expect(run.game.state.flags.household_asked).toBe(true);
    }
    if (process.env.TRACE) for (const [name, run] of Object.entries({ state, middle, market, quiet })) {
      console.log(`\n### ${name}\n` + [...MOMENTS, 'term-epilogue'].map(id => `${run.at(id)?.at} ${id}${run.at(id)?.after ? ` (inside ${run.at(id)!.after})` : ''}:\n  ` + (run.at(id)?.heard ?? []).join('\n  ')).join('\n'));
    }
    // 4.3: the clinic
    expect(state.heard('household-quiet-evening')).toMatch(/second room at the clinic/);
    expect(middle.heard('household-quiet-evening')).toMatch(/charge at the clinic door/);
    expect(market.heard('household-quiet-evening')).toMatch(/takes a card now/);
    expect(quiet.heard('household-quiet-evening')).toMatch(/Some days the numbers run out/);
    // 6.3: home, the port, the south
    expect(state.heard('household-third-year')).toMatch(/doesn't get up in the dark any more/);
    expect(state.heard('household-third-year')).toMatch(/the south is another place/);
    expect(state.heard('household-third-year')).toMatch(/written in the port's agreement now[^]*The state company took him on/);
    expect(state.heard('household-election-eve')).toMatch(/knows what a day at the port is worth/);
    expect(middle.heard('household-third-year')).toMatch(/The clinic is better, and it costs/);
    expect(middle.heard('household-third-year')).toMatch(/A little better, in the south/);
    expect(market.heard('household-third-year')).toMatch(/more ships than men/);
    expect(market.heard('household-third-year')).toMatch(/Worse, in the south/);
    expect(quiet.heard('household-third-year')).toMatch(/as it was when you came/);
    // 7.2: the street
    expect(state.heard('household-last-winter')).toMatch(/Guava jam/);
    expect(middle.heard('household-last-winter')).toMatch(/They say you did some of it/);
    expect(market.heard('household-last-winter')).toMatch(/best thing that happened to the port/);
    expect(quiet.heard('household-last-winter')).toMatch(/They're still waiting/);
    // 8.2: the face
    expect(state.heard('household-election-eve')).toMatch(/I thought of the first morning in this kitchen/);
    expect(middle.heard('household-election-eve')).toMatch(/I thought it was fair/);
    expect(market.heard('household-election-eve')).toMatch(/I thought of my brother/);
    expect(quiet.heard('household-election-eve')).toMatch(/I thought you spoke well/);
    // the epilogue's line about how people live is hers
    expect(state.heard('term-epilogue')).toMatch(/housekeeper's mother sees a doctor on the day she needs one/);
    expect(middle.heard('term-epilogue')).toMatch(/better than when you came, and some of it now has a price/);
    expect(market.heard('term-epilogue')).toMatch(/shop by the port gate/);
    expect(quiet.heard('term-epilogue')).toMatch(/as they were on the first morning/);
    for (const run of [state, middle, market, quiet]) expect(run.heard('term-epilogue').split('\n').filter(l => /housekeeper/.test(l)).length).toBeLessThanOrEqual(2);
  }, 600000);
});
