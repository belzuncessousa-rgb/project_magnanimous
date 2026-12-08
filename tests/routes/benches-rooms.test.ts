// The benches in person (`party-benches-rooms`, 4.1) and the agreeability rules (author, 2 December 2026): a red line
// is a price and no longer an automatic Against; the bench's goodwill is counted against it, and goodwill is simulated
// state (its opinion of Lara, her compass against its own, the rest of the text); a promise made in a bench's room
// moves that opinion's rest value and the vote reads the opinion, never the promise; a bench already owed is moved
// less and charges more; the side-demands collide; a promise kept or broken at 6.2 moves real variables.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { content, runRoute } from './harness';
import { fixture, play, type Flags } from './play';
import { pec, withPackage, type Package } from './pec-space';
import type { GameState } from '../../src/core/types';
import {
  AGREEABILITY, benchGoodwill, immovableParties, owedBench, projectVote, redLinePrice, sideDemands, swallows, whipOptions, yesSeats,
} from '../../src/game/politics';
import { acceptedSideDemands, benchesStep, SIDE_DEMANDS, SIDES_MAX } from '../../src/game/benches';

const ROOMS = 'party-benches-rooms';
const scene = content.scenes.find(s => s.id === ROOMS)!;
const source = readFileSync('content/scenes/term/party-benches-rooms.md', 'utf8');
const budget = content.bills.find(b => b.id === 'term_budget')!;

/** The state at the sitting of 4.1 with a package filed; `opinion` sets a bench's opinion of Lara, `flags` the rest. */
function sitting(pkg: Package, opinion: Record<string, number> = {}, flags: Flags = {}): GameState {
  const state = withPackage(fixture(4, 1).state, pkg);
  for (const [party, value] of Object.entries(opinion)) state.actors[party]!.loyalty = value;
  Object.assign(state.flags, flags);
  return state;
}
const row = (state: GameState, party: string, deals: Record<string, string> = {}) => projectVote(state, pec, deals).parties.find(p => p.party === party)!;
const START = { pm: 6, opp: 2, cp: -2, nf: -6, fff: -2, ca: -2, cv: 2 };

describe('Agreeability: a red line is a price, and goodwill is simulated state', () => {
  // the text Odel names in his room: a seat change with senators protected
  const text: Package = { seats: 'population', immunity: 'senate' };

  it('the fixture starts every bench at its opinion in content/world.json', () => {
    const state = fixture(4, 1).state;
    for (const [party, value] of Object.entries(START)) expect(state.actors[party]!.loyalty, party).toBe(value);
  });

  it('at the opinions the term starts with, no text alone buys a red line: every bench the text crosses is against', () => {
    const everything: Package[] = [
      { seats: 'population', immunity: 'both', veto: 'restricted', authority: 'state', finance: 'retention' },
      { seats: 'output', immunity: 'both', veto: 'line_item', decrees: 'restricted', finance: 'equalization', service: 'merit' },
      { seats: 'equal', count: true, authority: 'state', finance: 'retention', veto: 'line_item', immunity: 'both', service: 'merit', decrees: 'restricted' },
    ];
    for (const pkg of everything) {
      const state = sitting(pkg);
      const red = projectVote(state, pec).parties.filter(p => p.reason);
      expect(red.length).toBeGreaterThan(1);
      for (const p of red) {
        expect(p, p.party).toMatchObject({ immovable: true, stance: 'against', position: -1 });
        expect(whipOptions(pec, p.party, state), p.party).toEqual([]);
      }
    }
  });

  it('the author\'s case: "should the rest meet their demands". The OPP, at the opinion it starts with and given every clause it asks for, votes a seat change', () => {
    const all = sitting({ seats: 'population', immunity: 'both', veto: 'restricted', decrees: 'restricted' });
    expect(row(all, 'opp')).toMatchObject({ swallowed: true, stance: 'leaning' });
    // one clause fewer, or a little less goodwill, and it does not
    expect(swallows(sitting({ seats: 'population', immunity: 'both', veto: 'restricted' }), pec, 'opp')).toBe(false);
    expect(swallows(sitting({ seats: 'population', immunity: 'both', veto: 'restricted', decrees: 'restricted' }, { opp: 1 }), pec, 'opp')).toBe(false);
  });

  it('a red line swallowed: a bench that thinks well of her and finds its clause in the text; three quarters of it vote yes', () => {
    const state = sitting(text, { opp: 8 });
    expect(benchGoodwill(state, pec, 'opp')).toBeCloseTo(0.8 + 0.4, 9);
    expect(redLinePrice(state, pec, 'opp')).toBeCloseTo(1, 9);
    expect(swallows(state, pec, 'opp')).toBe(true);
    const opp = row(state, 'opp');
    expect(opp).toMatchObject({ stance: 'leaning', swallowed: true, reason: 'swallows the seat change' });
    expect(opp.immovable).toBeUndefined();
    expect(immovableParties(state, pec)).not.toContain('opp');
    // Mantel's count: fifteen of the twenty
    expect(yesSeats([opp])).toBe(15);
    // it never does better than "Leaning for", however much is added
    const more = sitting({ seats: 'population', immunity: 'both', veto: 'restricted' }, { opp: 10 });
    expect(row(more, 'opp', { opp: 'high' }).stance).toBe('leaning');
    // the bench can be dealt with again
    expect(whipOptions(pec, 'opp', state).map(d => d.id)).toEqual(['medium-ipi', 'high']);
    expect(opp.why).toBe('It votes a text that crosses its red line (the seat change). Part of the bench stays home. It thinks very well of the government. It likes the clauses on immunity.');
  });

  it('a red line not swallowed: the same goodwill beside a clause the bench dislikes, or the same text from a president it likes less', () => {
    // Mantel: with the veto on separable lines beside it, one promise does not bring them
    const loaded = sitting({ ...text, veto: 'line_item' }, { opp: 8 });
    expect(swallows(loaded, pec, 'opp')).toBe(false);
    expect(row(loaded, 'opp')).toMatchObject({ stance: 'against', immovable: true, reason: 'the seat change', position: -1 });
    expect(row(loaded, 'opp').why).toMatch(/^Its red line: the seat change\. It thinks very well of the government\. It likes the clauses on immunity\. It dislikes the clauses on veto\. It is close to voting the text anyway/);
    const cool = sitting(text, { opp: 5 });
    expect(swallows(cool, pec, 'opp')).toBe(false);
    expect(row(sitting(text), 'opp').why).toMatch(/It would need to think better of the government, or to find more of its clauses in the text\.$/);
    expect(row(sitting({ seats: 'population' }, { nf: -8 }), 'nf').why).toMatch(/It thinks very poorly of the government\. It is far from crossing that line\.$/);
  });

  it('no promise flag reaches the vote: the same state with and without the flags counts the same', () => {
    const plain = sitting({ ...text, authority: 'state' });
    const flagged = sitting({ ...text, authority: 'state' }, {}, { 'side.opp.works': true, 'side.nf.road': true, 'side.nf.statement': true, 'side.fff.centres': true, sides_taken: 3 });
    const positions = (state: GameState) => projectVote(state, pec).parties.map(p => [p.party, p.position, p.stance]);
    expect(positions(flagged)).toEqual(positions(plain));
    expect(projectVote(flagged, pec).yes).toBe(projectVote(plain, pec).yes);
    // the flags are for words only
    expect(row(flagged, 'fff').why).toMatch(/^A promise was made to it\./);
    expect(row(flagged, 'nf').why).toMatch(/Two promises were made to it\./);
  });

  it('capacity: a weakened bench holds its line less firmly, a strengthened one more', () => {
    const state = sitting(text, { opp: 5 });
    expect(swallows(state, pec, 'opp')).toBe(false);
    state.actors.opp!.capacity = 40;
    expect(redLinePrice(state, pec, 'opp')).toBeCloseTo(0.8, 9);
    expect(swallows(state, pec, 'opp')).toBe(true);
    const strong = sitting(text, { opp: 8 });
    strong.actors.opp!.capacity = 70;
    expect(swallows(strong, pec, 'opp')).toBe(false);
    strong.actors.opp!.capacity = 5;
    expect(redLinePrice(strong, pec, 'opp')).toBeCloseTo(AGREEABILITY.capacityRange[0]!, 9);
  });

  it('compass: moving toward a party since the term began adds to its goodwill, moving away takes from it', () => {
    const state = sitting({ seats: 'population' });
    const before = benchGoodwill(state, pec, 'nf');
    state.compass.IDEN += 4;
    expect(benchGoodwill(state, pec, 'nf')).toBeGreaterThan(before);
    state.compass.IDEN -= 8;
    expect(benchGoodwill(state, pec, 'nf')).toBeLessThan(before);
  });

  it.each([
    ['cv', 8, { seats: 'output', finance: 'equalization', decrees: 'restricted' }, { seats: 'output', finance: 'equalization' }],
    ['nf', 4, { seats: 'population', finance: 'retention', authority: 'state' }, { seats: 'population', finance: 'retention', authority: 'state', decrees: 'review' }],
    ['cp', 4, { seats: 'equal', count: true, finance: 'retention', authority: 'state' }, { seats: 'equal', count: true, finance: 'retention' }],
    ['ca', 4, { immunity: 'both', service: 'merit', decrees: 'restricted', veto: 'line_item' }, { immunity: 'both', service: 'merit', decrees: 'restricted' }],
    ['ca', 4, { seats: 'output', immunity: 'both', decrees: 'restricted', veto: 'line_item', service: 'merit' }, { seats: 'output', immunity: 'both', decrees: 'restricted' }],
  ] as [string, number, Package, Package][])('%s at opinion %i swallows its red line on the terms it names in its room, and not on less', (party, opinion, enough, short) => {
    expect(swallows(sitting(enough, { [party]: opinion }), pec, party), 'enough').toBe(true);
    expect(row(sitting(enough, { [party]: opinion }), party)).toMatchObject({ swallowed: true, stance: 'leaning' });
    expect(swallows(sitting(short, { [party]: opinion }), pec, party), 'short').toBe(false);
    // ...and not at the opinion the bench starts with
    expect(swallows(sitting(enough), pec, party), 'start').toBe(false);
  });

  it('the screen says why in words, with no figure, and only on a constitutional text', () => {
    const state = sitting({ authority: 'state' });
    expect(row(state, 'cv').why).toBe('It dislikes the clauses on services.');
    expect(row(state, 'pm').why).toBe('It thinks very well of the government. It dislikes the clauses on services.');
    for (const p of projectVote(sitting({ seats: 'output', immunity: 'both', finance: 'retention' }), pec).parties) expect(p.why ?? '').not.toMatch(/\d/);
    expect(projectVote(state, budget).parties.every(p => p.why === undefined)).toBe(true);
  });
});

describe('A promise becomes a number through the simulation: the party\'s opinion, as a rest value', () => {
  const rich = (g: ReturnType<typeof fixture>) => { g.state.resources.IPI = 9; g.state.resources.PT = 9; };

  it('accepting a side-demand raises the opinion and its rest value by six; a second promise to the same bench by four', () => {
    const game = fixture(4, 1, {}, rich);
    const nf = game.state.actors.nf!;
    const base = nf.base.loyalty;
    play(game, ROOMS, [/bring them in/i, /national front/i, /border road/i, /say it in public/i]);
    expect(nf.loyalty).toBe(START.nf + 10);
    expect(nf.base.loyalty).toBe(base + 10);
    // it holds: the opinion rests there at the next turn update instead of drifting back
    game.endTurn();
    expect(nf.loyalty).toBeGreaterThan(START.nf + 9);
  });

  it("Livia's rule in the room: the same promise moves a bench already owed by three", () => {
    const game = fixture(4, 1, { 'bench_debt.nf': 'deal', 'bench_debt_bill.nf': 'term_budget', 'bench_debt.any': true }, rich);
    const r = play(game, ROOMS, [/bring them in/i, /national front/i, /border road/i, /faith and family/i, /family centres get/i]);
    expect(game.state.actors.nf!.loyalty).toBe(START.nf + 3);
    expect(game.state.actors.fff!.loyalty).toBe(START.fff + 6);
    expect(r.heard).toMatch(/Henrick Daur: The bench is also owed from the budget/);
    const f = game.state.flags;
    expect(f['bench_owed_before.nf']).toBe(true);
    expect(f['bench_owed_before.fff']).toBeUndefined();
    expect(owedBench(game.state, 'nf')).toBe(true);
    expect(owedBench(game.state, 'fff')).toBe(false);
  });

  it("Livia's rule at the vote: a favour from an owed bench costs one more point of influence; an appeal does not", () => {
    const fresh = sitting({ authority: 'shared' });
    const owed = sitting({ authority: 'shared' }, {}, { 'bench_debt.cp': 'deal', 'bench_debt_bill.cp': 'term_budget', 'bench_debt.opp': 'money' });
    const cost = (state: GameState, party: string, id: string) => whipOptions(pec, party, state).find(d => d.id === id)!.cost;
    expect(cost(fresh, 'cp', 'favours')).toEqual({ IPI: 1 });
    expect(cost(owed, 'cp', 'favours')).toEqual({ IPI: 1 + AGREEABILITY.owedFavour });
    expect(cost(owed, 'cp', 'appeal')).toEqual({ PT: 1 });
    expect(cost(owed, 'opp', 'medium-ipi')).toEqual({ IPI: 3 });
    expect(cost(owed, 'opp', 'high')).toEqual({});
    expect(cost(owed, 'nf', 'favours')).toEqual({ IPI: 1 });
    // the rule is the package's: the budget's own prices are as they were
    expect(whipOptions(budget, 'cp', owed)).toEqual(whipOptions(budget, 'cp', fresh));
    expect(row(owed, 'cp').why).toMatch(/It is already owed: a favour costs more\.$/);
    // and the positions do not move for it
    expect(row(owed, 'cp').position).toBe(row(fresh, 'cp').position);
  });

  it('played: one promise and its clause bring the OPP across a seat change; the same text without the promise does not', () => {
    const text: Package = { seats: 'population', immunity: 'senate' };
    const game = fixture(4, 1);
    expect(swallows(withPackage(game.state, text), pec, 'opp')).toBe(false);
    play(game, ROOMS, [/bring them in/i, /order and progress/i, /ministry in the next cabinet/i]);
    expect(game.state.actors.opp!.loyalty).toBe(START.opp + 6);
    const filed = withPackage(game.state, text);
    expect(row(filed, 'opp')).toMatchObject({ swallowed: true, stance: 'leaning' });
    // a ministry promised in the room is not promised a second time on the vote screen
    expect(whipOptions(pec, 'opp', filed).map(d => d.id)).toEqual(['medium-ipi']);
  });

  it('played: the Front starts hostile and needs both of its requests; an owed OPP needs both of its own', () => {
    const text: Package = { seats: 'population', finance: 'retention', authority: 'state' };
    const one = fixture(4, 1, {}, rich);
    play(one, ROOMS, [/bring them in/i, /national front/i, /border road/i]);
    expect(swallows(withPackage(one.state, text), pec, 'nf')).toBe(false);
    const both = fixture(4, 1, {}, rich);
    play(both, ROOMS, [/bring them in/i, /national front/i, /border road/i, /say it in public/i]);
    expect(swallows(withPackage(both.state, text), pec, 'nf')).toBe(true);

    const owed = { 'bench_debt.opp': 'money', 'bench_debt.any': true };
    const seat: Package = { seats: 'population', immunity: 'senate' };
    const first = fixture(4, 1, owed, rich);
    play(first, ROOMS, [/bring them in/i, /order and progress/i, /ministry in the next cabinet/i]);
    expect(swallows(withPackage(first.state, seat), pec, 'opp')).toBe(false);
    const second = fixture(4, 1, owed, rich);
    play(second, ROOMS, [/bring them in/i, /order and progress/i, /ministry in the next cabinet/i, /works list in your order/i]);
    expect(swallows(withPackage(second.state, seat), pec, 'opp')).toBe(true);
  });
});

describe('The benches in person: the rooms', () => {
  const ALL = [/bring them in/i, /order and progress/i, /capital party/i, /national front/i, /faith and family/i, /civic alliance/i, /communist vanguard/i, /your own bench/i];

  it('follows the bench round at 4.1 with no stop of its own, and a president who receives nobody changes nothing', () => {
    expect(scene.meta.extra.follows).toBe('p2-reform-push');
    const { steps, game, warnings } = runRoute({ until: 4.1 });
    const step = steps.find(s => s.scene === ROOMS)!;
    expect(step, 'the rooms were not played').toBeDefined();
    expect(step.after).toBe('p2-reform-push');
    expect(step.choices).toHaveLength(1);
    expect(step.choices[0]).toMatch(/^.Not today\./);
    expect(steps.findIndex(s => s.scene === ROOMS)).toBeLessThan(steps.findIndex(s => s.scene === 'term-pec-draft'));
    expect(Object.keys(game.state.flags).filter(key => /^(side|room|sides_taken)/.test(key))).toEqual([]);
    expect(warnings.filter(w => w.startsWith(ROOMS))).toEqual([]);
  });

  it('all seven benches can be received: each leader and each bench leader speaks, and Mertens conducts', () => {
    const game = fixture(4, 1);
    const loyalty = Object.fromEntries(Object.keys(START).map(party => [party, game.state.actors[party]!.loyalty]));
    const r = play(game, ROOMS, ALL);
    for (const party of Object.keys(START)) expect(game.state.flags['room.' + party], party).toBe(true);
    for (const name of ['Odel Harvan', 'Mantel Harvan', 'Lucas Belzens', 'Vando Trembolo', 'Edvar Solano', 'Henrick Daur', 'Suren Baal', 'Kerner Muul',
      'Roan Telves', 'Maria Curite', 'Ziara Keln', 'Amber Babau', 'Pelan Avros']) expect(r.heard, name).toContain(`\n${name}: `);
    // Mertens opens every room
    expect(r.heard.match(/\nCaio Mertens: /g)!.length).toBeGreaterThanOrEqual(7);
    // listening costs nothing, promises nothing and moves no opinion
    expect(acceptedSideDemands(game.state)).toEqual([]);
    expect(game.state.flags.sides_taken).toBeUndefined();
    for (const party of Object.keys(START)) expect(game.state.actors[party]!.loyalty, party).toBe(loyalty[party]);
    // nothing is summarised for a bench that spoke for itself
    expect(r.heard).not.toMatch(/Caio Mertens: (Odel, in one line|The Front:|The Capital Party:|The Alliance:|The Vanguard:|Faith and Family:)/);
  });

  it('every speaker of the scene is a character of the cast, and the three new voices are among them', () => {
    const cast = new Set(Object.values(fixture(4, 1).state.actors).map(a => a.name));
    const speakers = new Set<string>();
    for (const beat of scene.beats) for (const step of beat.steps) {
      if (step.type === 'prose' && step.prose.speaker) speakers.add(step.prose.speaker);
      if (step.type === 'choices') for (const c of step.choices) for (const p of c.after) if (p.speaker) speakers.add(p.speaker);
    }
    expect([...speakers].filter(name => !cast.has(name))).toEqual([]);
    for (const name of ['Mantel Harvan', 'Amber Babau', 'Maria Curite']) expect(speakers, name).toContain(name);
  });

  it('the rooms read the state: debts, the port, Solano refused, the Alliance at 3.3, the bench round', () => {
    const plain = play(fixture(4, 1), ROOMS, ALL).heard;
    expect(plain).not.toMatch(/You already owe my party|Senator Solano is not coming|You told us the selection rule/);
    expect(plain).toMatch(/Henrick Daur: This is the first time your government has asked the Front into a room/);

    const told = play(fixture(4, 1, {
      'bench_debt.opp': 'money', 'bench_debt.any': true, 'nominee.opp_port': 'refused', nf_channel: 'refused', ca_terms: 'merit',
      reform_position: 1, 'rival.lucas.charge': 'taxes', great_project: 6, avros_outcome: 2,
    }), ROOMS, ALL).heard;
    expect(told).toMatch(/Livia Harvan: Some of them are already owed/);
    expect(told).toMatch(/Odel Harvan: You already owe my party for the budget/);
    expect(told).toMatch(/Odel Harvan: In your first year you asked for my name for the port/);
    expect(told).toMatch(/Mantel Harvan: An hour ago the government supported the motion by output/);
    expect(told).toMatch(/Henrick Daur: Senator Solano is not coming/);
    expect(told).not.toMatch(/Edvar Solano: /);
    expect(told).toMatch(/Roan Telves: You told us the selection rule would be in the government's text/);
    expect(told).toMatch(/Vando Trembolo: You told us the Treasury cannot give up those receipts/);
    expect(told).toMatch(/Ziara Keln: You chose the housing and sanitation works/);
    expect(told).toMatch(/Pelan Avros: The government took no position when the Senate voted on my immunity/);
  });

  it("the Movement's room exists only while Avros leads the bench", () => {
    for (const outcome of [1, 3]) {
      const r = play(fixture(4, 1, { avros_outcome: outcome }), ROOMS, ALL);
      expect(r.offered).not.toMatch(/your own bench/i);
      expect(r.heard).toMatch(/Caio Mertens: Your own bench has no leader to send this week/);
    }
  });

  it('Mertens summarises only the benches she neither received nor asked about in the bench round', () => {
    const none = play(fixture(4, 1), ROOMS).heard;
    for (const line of [/Odel, in one line/, /The Front: retention/, /The Capital Party: retention first/, /The Alliance: the selection rule/, /The Vanguard: equalization/, /Faith and Family: the states/]) expect(none).toMatch(line);
    // she heard Mertens on his party and the Front in the bench round, and receives the Alliance here
    const some = play(fixture(4, 1, { 'seen.p2-reform-push.round.1': true }), ROOMS, [/bring them in/i, /civic alliance/i]).heard;
    expect(some).not.toMatch(/Odel, in one line|The Front: retention|The Alliance: the selection rule/);
    expect(some).toMatch(/The Vanguard: equalization/);
  });

  it('the drafting table repeats a red line only for a bench she did not receive', () => {
    const picks = [/weight the senate by population/i, /file this draft/i];
    const unheard = play(fixture(4, 1), 'term-pec-draft', [...picks]).heard;
    expect(unheard).toMatch(/Caio Mertens: Odel's party is against any seat change/);
    expect(unheard).toMatch(/Caio Mertens: The Front is against a text that puts Tekoku behind Mognagna/);
    const heard = play(fixture(4, 1, { 'room.opp': true, 'room.nf': true }), 'term-pec-draft', [...picks]).heard;
    expect(heard).not.toMatch(/Odel's party is against|The Front is against/);
    expect(heard).toMatch(/Caio Mertens: That’s thirty-two votes against us unless we can come to terms with both parties/);
  });
});

describe('Side-demands collide: not every bench can be bought', () => {
  it('the table of demands: every conflict is a pair, and each demand has one accept option that the rival and the cap hide', () => {
    for (const [key, demand] of Object.entries(SIDE_DEMANDS)) {
      expect(key.startsWith(demand.party + '.'), key).toBe(true);
      if (demand.conflicts) expect(SIDE_DEMANDS[demand.conflicts]!.conflicts, key).toBe(key);
      const lines = source.split(/\r?\n/).filter(line => line.includes(`[flag: side.${key} = true]`));
      expect(lines, key).toHaveLength(1);
      // hidden, never greyed, once the rival demand is taken or three promises are made
      expect(lines[0], key).toContain(`flag.sides_taken < ${SIDES_MAX}`);
      expect(lines[0], key).not.toContain('[lock if');
      if (demand.conflicts) expect(lines[0], key).toContain('!flag.side.' + demand.conflicts);
      // the promise is carried by the party's opinion rest value
      expect(lines[0], key).toContain(`[${demand.party} opinion_rv +6]`);
    }
  });

  it.each([
    ['the federal road', [/national front/i, /border road/i, /capital party/i], /road to the farm districts/i, /Vando Trembolo: I am told the road money went to Tekoku/],
    ['the federal road, the other way', [/capital party/i, /road to the farm districts/i, /national front/i], /border road/i, /Henrick Daur: The road has gone to Tapira's farms/],
    ['the line in Social Programmes', [/faith and family/i, /family centres get/i, /communist vanguard/i], /housing line/i, /Ziara Keln: The pastors have the new line/],
    ['the works list', [/order and progress/i, /works list in your order/i, /your own bench/i], /districts first/i, /Pelan Avros: Odel has the works list/],
    ['how offices are filled', [/order and progress/i, /ministry in the next cabinet/i, /civic alliance/i], /audit posts/i, /Maria Curite: We are told a ministry was promised/],
    ['how offices are filled, the other way', [/civic alliance/i, /audit posts/i, /order and progress/i], /ministry in the next cabinet/i, /Mantel Harvan: We hear the Alliance was promised examinations/],
  ] as [string, RegExp[], RegExp, RegExp][])('%s is given once: the second bench is told why and is not offered it', (_what, picks, hidden, line) => {
    const game = fixture(4, 1, {}, g => { g.state.resources.IPI = 9; g.state.resources.PT = 9; });
    const r = play(game, ROOMS, [/bring them in/i, ...picks, hidden]);
    expect(r.chosen.some(label => hidden.test(label))).toBe(false);
    expect(r.offered.split('\n').filter(label => hidden.test(label))).toEqual([]);
    expect(r.heard).toMatch(line);
    expect(game.state.flags.sides_taken).toBe(1);
  });

  it('Mertens carries three promises: a fourth is not offered, and she can still listen', () => {
    const game = fixture(4, 1, {}, g => { g.state.resources.IPI = 9; g.state.resources.PT = 9; });
    const r = play(game, ROOMS, [/bring them in/i, /order and progress/i, /ministry in the next cabinet/i, /national front/i, /border road/i, /say it in public/i,
      /communist vanguard/i, /housing line/i, /professor babau sits/i, /faith and family/i, /family centres get/i]);
    expect(game.state.flags.sides_taken).toBe(SIDES_MAX);
    expect(acceptedSideDemands(game.state).sort()).toEqual(['nf.road', 'nf.statement', 'opp.ministry']);
    expect(r.heard).toMatch(/Caio Mertens: You have made three promises/);
    expect(game.state.flags['room.cv']).toBe(true);
    expect(r.chosen.filter(label => /housing line|babau sits|family centres/i.test(label))).toEqual([]);
  });

  it('a promise costs something on the day: influence, money or time', () => {
    const game = fixture(4, 1, {}, g => { g.state.resources.IPI = 5; g.state.resources.PT = 5; });
    const before = { ...game.state.resources };
    const tekoku = game.state.regions.tekoku!.approval, mognagna = game.state.regions.mognagna!.approval;
    play(game, ROOMS, [/bring them in/i, /national front/i, /border road/i, /say it in public/i, /civic alliance/i, /audit posts/i]);
    expect(game.state.resources.FC).toBeCloseTo(before.FC - 3, 9);
    expect(game.state.resources.PT).toBe(before.PT - 1);
    expect(game.state.resources.IPI).toBe(before.IPI - 1);
    expect(game.state.regions.tekoku!.approval).toBe(tekoku + 1);
    expect(game.state.regions.mognagna!.approval).toBe(mognagna - 1);
  });
});

describe('A side-demand is a debt: kept or broken at the coalition calendar', () => {
  const promised = () => {
    const game = fixture(4, 1, {}, g => { g.state.resources.IPI = 9; });
    play(game, ROOMS, [/bring them in/i, /order and progress/i, /ministry in the next cabinet/i, /national front/i, /border road/i, /communist vanguard/i, /professor babau sits/i]);
    return game;
  };
  /** the flags of a played state, carried into a later fixture */
  const later = (state: GameState, chapter: number, turn: number, more: Flags = {}) => fixture(chapter, turn, { ...(state.flags as Flags), ...more });

  it('each accepted demand is on the list of 6.2 when the room closes; a public statement is a deed and leaves no debt', () => {
    const f = promised().state.flags;
    expect(f['bench_debt.opp']).toBe('ministry');
    expect(f['bench_debt.nf']).toBe('deal');
    expect(f['bench_debt.cv']).toBe('deal');
    expect(f['bench_debt_bill.nf']).toBe('term_pec');
    expect(f['bench_debt.any']).toBe(true);
    const deed = fixture(4, 1);
    play(deed, ROOMS, [/bring them in/i, /national front/i, /say it in public/i]);
    expect(deed.state.flags['side.nf.statement']).toBe(true);
    expect(deed.state.flags['bench_debt.nf']).toBeUndefined();
    expect(deed.state.flags['bench_debt.any']).toBeUndefined();
    expect(sideDemands(deed.state, 'nf')).toEqual(['statement']);
    expect(deed.state.actors.nf!.loyalty).toBe(START.nf + 6);
  });

  it('kept: the thing exists (a road is infrastructure, a council seat is the unions\' opinion), and Mertens and a resident say so later', () => {
    const game = promised();
    const s = game.state;
    const road = s.regions.tekoku!.infrastructure, unions = s.actors.unions!.base.loyalty, nf = s.actors.nf!.loyalty;
    s.flags.bench_debts = 'honoured';
    benchesStep(s);
    expect(s.flags['side_kept.nf']).toBe(true);
    expect(s.flags['side_kept.nf.road']).toBe(true);
    expect(s.flags['side_kept.cv.council']).toBe(true);
    expect(s.regions.tekoku!.infrastructure).toBe(road + 2);
    expect(s.actors.unions!.base.loyalty).toBe(unions + 1);
    // the party keeps the opinion the promise gave it
    expect(s.actors.nf!.loyalty).toBe(nf);
    // once
    benchesStep(s);
    expect(s.regions.tekoku!.infrastructure).toBe(road + 2);
    const review = play(later(s, 7, 1), 'term-record-review').heard;
    expect(review).toMatch(/Caio Mertens: Work’s started on the border road in Tekoku/);
    expect(review).toMatch(/Caio Mertens: Professor Babau sits on the wage council/);
    const stop = play(later(s, 8, 2, { campaign_active: true }), 'term-campaign-tekoku').heard;
    expect(stop).toMatch(/Resident: There are crews on the border road/);
  });

  it('broken: the party\'s opinion falls for good, below where it stood before the promise, and its state hears of it', () => {
    const game = promised();
    const s = game.state;
    const approval = s.regions.tekoku!.base.approval;
    const base = { nf: s.actors.nf!.base.loyalty, cv: s.actors.cv!.base.loyalty, opp: s.actors.opp!.base.loyalty };
    s.flags.bench_debts = 'broken';
    benchesStep(s);
    expect(s.flags['side_broken.nf']).toBe(true);
    expect(s.flags['side_broken.nf.road']).toBe(true);
    for (const party of ['nf', 'cv', 'opp'] as const) expect(s.actors[party]!.base.loyalty, party).toBe(base[party] - 8);
    expect(s.actors.nf!.loyalty).toBe(Math.max(-10, START.nf + 6 - 8));
    expect(s.actors.cv!.loyalty).toBe(START.cv + 6 - 8);
    expect(s.regions.tekoku!.base.approval).toBe(approval - 2);
    // so the red line holds again on a later text, through the opinion and not through a flag
    const text = withPackage(s, { seats: 'population', finance: 'retention', authority: 'state' });
    expect(swallows(text, pec, 'nf')).toBe(false);
    expect(row(text, 'nf').why).toMatch(/A promise to it was broken\. It thinks very poorly of the government\./);
    // every later favour costs that bench more, on any bill
    expect(owedBench(s, 'cv')).toBe(true);
    expect(whipOptions(budget, 'cv', s).find(d => d.id === 'favours')!.cost).toEqual({ IPI: 2 });
    const review = play(later(s, 7, 1), 'term-record-review').heard;
    expect(review).toMatch(/Caio Mertens: The road you promised in February was never built/);
    const stop = play(later(s, 8, 2, { campaign_active: true }), 'term-campaign-tekoku').heard;
    expect(stop).toMatch(/Resident: The Front says you promised a border road/);
  });

  it('two promises to one bench, broken: its opinion falls once', () => {
    const game = fixture(4, 1, {}, g => { g.state.resources.IPI = 9; g.state.resources.PT = 9; });
    play(game, ROOMS, [/bring them in/i, /communist vanguard/i, /housing line/i, /professor babau sits/i]);
    const s = game.state;
    expect(s.actors.cv!.loyalty).toBe(10);
    const base = s.actors.cv!.base.loyalty;
    s.flags.bench_debts = 'broken';
    benchesStep(s);
    expect(s.actors.cv!.base.loyalty).toBe(base - 8);
  });

  it('a list kept open settles nothing', () => {
    const open = promised().state;
    const nf = open.actors.nf!.loyalty;
    open.flags.bench_debts = 'renegotiated';
    benchesStep(open);
    expect(open.flags.sides_settled).toBeUndefined();
    expect(open.actors.nf!.loyalty).toBe(nf);
  });

  it('the calendar names the promises of February', () => {
    const calendar = play(later(promised().state, 6, 2), 'party-coalition-calendar').heard;
    expect(calendar).toMatch(/Caio Mertens: .*meetings we had here in February/);
    expect(calendar).toMatch(/Caio Mertens: Daur, for the Front: the border road/);
    expect(calendar).toMatch(/Caio Mertens: Keln again: the seat on the wage council/);
    expect(calendar).not.toMatch(/the housing line you promised/);
    expect(calendar).toMatch(/Odel Harvan: When I asked you about a ministry for my party, you said we'd settle it later/);
  });
});

describe('The rooms on a played route: a seat change that fails without promises and carries with them', () => {
  // a Senate by population with what the OPP and the Front asked for in their rooms
  const draft = [/weight the senate by population/i, /take up local powers/i, /let states administer/i, /take up state finance/i, /retain more receipts/i,
    /take up immunity/i, /protect sitting senators/i, /file this draft/i];

  // one personal appeal to the Capital Party in both runs, so that the only difference is the three promises
  const deals = { term_pec: { cp: 'appeal' } };

  it('without promises the two red lines hold and the text fails; with three promises both benches swallow and it passes', () => {
    const without = runRoute({ until: 4.1, deals, picks: { 'term-pec-draft': [...draft], 'term-pec-vote': [/call the vote/i] } }).game.state;
    expect(without.flags['vote.term_pec']).toBe('failed');

    const promised = runRoute({
      until: 4.1, deals,
      picks: { 'term-pec-draft': [...draft], 'term-pec-vote': [/call the vote/i],
        [ROOMS]: [/bring them in/i, /order and progress/i, /ministry in the next cabinet/i, /national front/i, /border road/i, /say it in public/i] },
    });
    const f = promised.game.state.flags;
    expect(promised.warnings.filter(w => /party-benches-rooms|term-pec/.test(w))).toEqual([]);
    expect(f['side.opp.ministry']).toBe(true);
    expect(f['side.nf.road']).toBe(true);
    console.log(`population with three promises: ${Number(f['vote.term_pec.margin']) + 50} yes; without: ${Number(without.flags['vote.term_pec.margin']) + 50} yes; opp ${promised.game.state.actors.opp!.loyalty.toFixed(2)}, nf ${promised.game.state.actors.nf!.loyalty.toFixed(2)}`);
    const rows = projectVote(promised.game.state, pec).parties;
    console.log(rows.map(p => `${p.party} ${p.stance} ${p.position.toFixed(2)} ${p.seats}`).join(' | '));
    expect(rows.find(p => p.party === 'opp')).toMatchObject({ swallowed: true, stance: 'leaning' });
    expect(rows.find(p => p.party === 'nf')).toMatchObject({ swallowed: true, stance: 'leaning' });
    expect(f['vote.term_pec']).toBe('passed');
    expect(f['bench_debt.opp']).toBe('ministry');
    expect(f['bench_debt_bill.opp']).toBe('term_pec');
  });
});
